import { applyCurve, clamp } from "./curves";
import type {
  BuyerProfile,
  Condition,
  DirectContribution,
  EvaluationResult,
  InteractionContribution,
  ModelConfig,
  MotionBreakdown,
  Observation,
  ObservationKind,
} from "./types";

const DEFAULT_RAMP = 15;
const DEFAULT_MAX_PER_KIND = 2;
const OBSERVATION_ORDER: ObservationKind[] = ["emphasize", "avoid", "assumption", "watchout"];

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

  return { profile, scores, breakdown, observations: interpret(config, profile, scores) };
}

/** Apply the interpretation rules. Purely rule-driven; no LLM involved. */
export function interpret(config: ModelConfig, profile: BuyerProfile, scores: Record<string, number>): Observation[] {
  const max = config.interpretations.maxPerKind ?? DEFAULT_MAX_PER_KIND;
  const active: Observation[] = [];
  for (const rule of config.interpretations.rules) {
    const activation = allActivation(rule.when, profile, scores);
    if (activation < (rule.minActivation ?? 0.5) || activation <= 0) continue;
    active.push({ id: rule.id, kind: rule.kind, message: rule.message, activation, priority: rule.priority ?? 1 });
  }
  const rank = (o: Observation) => o.priority * o.activation;
  const out: Observation[] = [];
  for (const kind of OBSERVATION_ORDER) {
    out.push(
      ...active
        .filter((o) => o.kind === kind)
        .sort((a, b) => rank(b) - rank(a) || a.id.localeCompare(b.id))
        .slice(0, max),
    );
  }
  return out;
}

/** Motion ids sorted from strongest to weakest score (ties broken by config order). */
export function rankMotions(config: ModelConfig, scores: Record<string, number>): string[] {
  const order = new Map(config.motions.map((m, i) => [m.id, i]));
  return [...config.motions]
    .map((m) => m.id)
    .sort((a, b) => scores[b] - scores[a] || order.get(a)! - order.get(b)!);
}
