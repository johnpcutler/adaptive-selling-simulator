import { applyCurve, clamp } from "./curves";
import type {
  AggregatedEffects,
  BuyerProfile,
  Condition,
  DirectContribution,
  EvaluationResult,
  InteractionContribution,
  ModelConfig,
  MotionBreakdown,
  Observation,
  ObservationKind,
  RuleEffects,
} from "./types";

const DEFAULT_RAMP = 15;
const DEFAULT_MAX_PER_KIND = 2;
const OBSERVATION_ORDER: ObservationKind[] = ["emphasize", "avoid", "assumption", "watchout", "prerequisite", "signal"];

/** Fill in defaults and bound every dimension to 0–100. Unknown keys are dropped. */
export function normalizeProfile(config: ModelConfig, values: BuyerProfile = {}): BuyerProfile {
  const profile: BuyerProfile = {};
  for (const d of config.dimensions) {
    const v = values[d.id];
    profile[d.id] = clamp(Number.isFinite(v) ? v : (d.default ?? 50), 0, 100);
  }
  return profile;
}

/** The default profile: every dimension at its default value. */
export function defaultProfile(config: ModelConfig): BuyerProfile {
  return normalizeProfile(config, {});
}

/**
 * Degree (0–1) to which a condition is satisfied. 1 when fully satisfied,
 * falling linearly to 0 over `ramp` points beyond the threshold.
 */
export function conditionActivation(
  condition: Condition,
  profile: BuyerProfile,
  scores?: Record<string, number>,
): number {
  const ramp = Math.max(condition.ramp ?? DEFAULT_RAMP, 1e-9);
  let v: number | undefined;
  if (condition.dimension !== undefined) v = profile[condition.dimension];
  else if (condition.motion !== undefined) v = scores?.[condition.motion];
  if (v === undefined) return 0;
  const raw =
    condition.op === "gte" ? (v - (condition.value - ramp)) / ramp : (condition.value + ramp - v) / ramp;
  return clamp(raw, 0, 1);
}

/** Fuzzy AND across conditions (minimum activation). An empty list is fully active. */
export function allActivation(
  conditions: Condition[],
  profile: BuyerProfile,
  scores?: Record<string, number>,
): number {
  let a = 1;
  for (const c of conditions) a = Math.min(a, conditionActivation(c, profile, scores));
  return a;
}

/**
 * Score every motion for a buyer profile.
 *
 *   motion score = baseline + direct influences + interaction effects   (bounded to 0–100)
 *
 * The result is deterministic and carries a full breakdown so every number can
 * be explained.
 */
export function evaluate(config: ModelConfig, values: BuyerProfile = {}): EvaluationResult {
  const profile = normalizeProfile(config, values);
  const labels = new Map(config.dimensions.map((d) => [d.id, d.label]));

  const breakdown: Record<string, MotionBreakdown> = {};
  for (const m of config.motions) {
    breakdown[m.id] = { motion: m.id, baseline: m.baseline, direct: [], interactions: [], raw: m.baseline, score: 0 };
  }

  for (const inf of config.influences) {
    const b = breakdown[inf.motion];
    const value = profile[inf.dimension];
    if (!b || value === undefined) continue;
    const signal = applyCurve(value, inf.curve);
    const activation = inf.when && inf.when.length > 0 ? allActivation(inf.when, profile) : 1;
    const contribution = inf.weight * signal * activation;
    const entry: DirectContribution = {
      dimension: inf.dimension,
      label: labels.get(inf.dimension) ?? inf.dimension,
      value,
      signal,
      weight: inf.weight,
      activation,
      contribution,
    };
    b.direct.push(entry);
    b.raw += contribution;
  }

  for (const ix of config.interactions) {
    const activation = allActivation(ix.when, profile);
    if (activation <= 0) continue;
    for (const effect of ix.effects) {
      const b = breakdown[effect.motion];
      if (!b) continue;
      const entry: InteractionContribution = {
        id: ix.id,
        label: ix.label,
        activation,
        points: effect.points,
        contribution: effect.points * activation,
      };
      b.interactions.push(entry);
      b.raw += entry.contribution;
    }
  }

  const scores: Record<string, number> = {};
  for (const m of config.motions) {
    const b = breakdown[m.id];
    b.score = clamp(b.raw, 0, 100);
    scores[m.id] = b.score;
  }

  const observations = interpret(config, profile, scores);
  const tacticEffects = collectEffects(observations);
  return { profile, scores, breakdown, observations, tacticEffects };
}

/** Apply the interpretation rules. Purely rule-driven; no LLM involved. */
export function interpret(config: ModelConfig, profile: BuyerProfile, scores: Record<string, number>): Observation[] {
  const max = config.interpretations.maxPerKind ?? DEFAULT_MAX_PER_KIND;
  const active: Observation[] = [];
  for (const rule of config.interpretations.rules) {
    const activation = allActivation(rule.when, profile, scores);
    if (activation < (rule.minActivation ?? 0.5) || activation <= 0) continue;
    active.push({
      id: rule.id,
      kind: rule.kind,
      message: rule.message,
      activation,
      priority: rule.priority ?? 1,
      effects: rule.effects,
      _group: rule.group,
    } as Observation & { _group?: string });
  }
  const rank = (o: Observation) => o.priority * o.activation;
  const out: Observation[] = [];
  for (const kind of OBSERVATION_ORDER) {
    const pool = active.filter((o) => o.kind === kind).sort((a, b) => rank(b) - rank(a) || a.id.localeCompare(b.id));

    // Group deduplication: within each kind, only the highest-scoring rule per group survives.
    const seenGroups = new Set<string>();
    const deduped: Observation[] = [];
    for (const o of pool) {
      const g = (o as Observation & { _group?: string })._group;
      if (g) {
        if (seenGroups.has(g)) continue;
        seenGroups.add(g);
      }
      deduped.push(o);
    }

    out.push(...deduped.slice(0, max));
  }
  // Strip the internal _group field
  for (const o of out) delete (o as unknown as Record<string, unknown>)._group;
  return out;
}

/** Aggregate tactic effects from a list of observations. */
export function collectEffects(observations: Observation[]): AggregatedEffects {
  const emphasized = new Set<string>();
  const deprioritized = new Set<string>();
  const required = new Set<string>();
  const deferred = new Set<string>();
  const conditional = new Set<string>();
  const excluded = new Set<string>();
  const availableOnRequest = new Set<string>();
  const conditionTest = new Set<string>();
  for (const o of observations) {
    if (!o.effects) continue;
    for (const t of o.effects.emphasizeTags ?? []) emphasized.add(t);
    for (const t of o.effects.deprioritizeTags ?? []) deprioritized.add(t);
    for (const t of o.effects.requireTags ?? []) required.add(t);
    for (const t of o.effects.deferTags ?? []) deferred.add(t);
    for (const t of o.effects.conditionalTags ?? []) conditional.add(t);
    for (const t of o.effects.excludeTags ?? []) excluded.add(t);
    for (const t of o.effects.availableOnRequestTags ?? []) availableOnRequest.add(t);
    for (const t of o.effects.conditionTestTags ?? []) conditionTest.add(t);
  }
  // Conflict resolution:
  // 1. exclude wins over everything — remove excluded tags from all other sets
  for (const t of excluded) {
    emphasized.delete(t);
    deprioritized.delete(t);
    required.delete(t);
    deferred.delete(t);
    conditional.delete(t);
    availableOnRequest.delete(t);
  }
  // 2. emphasize and require both win over deprioritize
  for (const t of emphasized) deprioritized.delete(t);
  for (const t of required) deprioritized.delete(t);
  return {
    emphasizedTags: [...emphasized],
    deprioritizedTags: [...deprioritized],
    requiredTags: [...required],
    deferredTags: [...deferred],
    conditionalTags: [...conditional],
    excludedTags: [...excluded],
    availableOnRequestTags: [...availableOnRequest],
    conditionTestTags: [...conditionTest],
  };
}

/** Determine overall engagement posture from the evaluation result. */
export function engagementPosture(result: EvaluationResult): import("./types").EngagementPosture {
  const p = result.profile;
  const obs = result.observations;
  const obsIds = new Set(obs.map((o) => o.id));

  // Disengage: competitor selected or building internally, with no strong reframing/discovery need
  const isCompetitor = (p.selected_alternative ?? 50) >= 75;
  const isBuildInternal = (p.decision_build_vs_buy ?? 50) <= 20;
  if (isCompetitor || isBuildInternal) {
    const hasReframingNeed = result.scores.reframing > 40 || result.scores.discovery > 40;
    if (!hasReframingNeed) return "disengage";
  }

  // Facilitate: only when transaction facilitation rule fires (requires vendor selected, fit verified)
  // emph_minimal_selling alone is not evidence of purchase readiness
  if (obsIds.has("emph_facilitate_transaction")) {
    return "facilitate";
  }

  // Prerequisites pause specific activities (shown via deferred tactic markers),
  // not the overall engagement. The posture reflects what the seller CAN do.
  const sorted = Object.entries(result.scores).sort(([, a], [, b]) => b - a);
  const top2 = sorted.slice(0, 2).map(([id]) => id);

  // Evaluate: differentiation or validation is a top-2 motion
  if (top2.includes("differentiation") || top2.includes("validation")) return "evaluate";

  // Develop: education or reframing is a top-2 motion
  if (top2.includes("education") || top2.includes("reframing")) return "develop";

  // Explore: discovery is top-2 or default
  return "explore";
}

/** Map a decision-state dimension value to a categorical label. */
export function decisionStateLabel(dimensionId: string, value: number): string {
  if (dimensionId === "selected_alternative") {
    if (value <= 25) return "our product";
    if (value >= 75) return "competitor or internal build";
    return "unknown";
  }
  if (dimensionId === "decision_build_vs_buy") {
    if (value <= 15) return "build internally";
    if (value <= 35) return "leaning build";
    if (value <= 65) return "open";
    if (value <= 85) return "leaning buy";
    return "buy externally";
  }
  if (dimensionId === "decision_vendor") {
    if (value <= 25) return "unknown";
    if (value <= 55) return "exploring";
    if (value <= 80) return "leaning";
    return "settled";
  }
  if (dimensionId === "decision_fit") {
    if (value <= 25) return "unverified";
    if (value <= 55) return "partially verified";
    if (value <= 80) return "verified";
    return "established";
  }
  return String(value);
}

const DECISION_STATE_DIMS = new Set(["selected_alternative", "decision_build_vs_buy", "decision_vendor", "decision_fit"]);

/** Whether a dimension is a decision-state dimension with categorical labels. */
export function isDecisionStateDimension(id: string): boolean {
  return DECISION_STATE_DIMS.has(id);
}

/** Motion ids sorted from strongest to weakest score (ties broken by config order). */
export function rankMotions(config: ModelConfig, scores: Record<string, number>): string[] {
  const order = new Map(config.motions.map((m, i) => [m.id, i]));
  return [...config.motions]
    .map((m) => m.id)
    .sort((a, b) => scores[b] - scores[a] || order.get(a)! - order.get(b)!);
}
