// @ts-nocheck — generation script using node:fs/path
import { it, expect } from "vitest";
import * as fs from "node:fs";
import * as path from "node:path";
import {
  evaluate,
  rankMotions,
  activeTactics,
  engagementPosture,
  decisionStateLabel,
  isDecisionStateDimension,
} from "@adaptive-selling/model-engine";
import type { SelectedTactic } from "@adaptive-selling/model-engine";
import { defaultConfig } from "../config";
import { scenarios } from "../scenarios";

function dispositionLabel(t: SelectedTactic): string {
  const marks: string[] = [];
  if (t.deferred) marks.push("deferred");
  if (t.conditional && !t.conditionTest) marks.push("conditional");
  if (t.conditionTest) marks.push("testing hypothesis");
  if (t.availableOnRequest) marks.push("on request");
  if (t.guidance) marks.push("guidance");
  return marks.length > 0 ? ` [${marks.join(", ")}]` : "";
}

/** Run the same greedy selector as NextActionSummary. */
function computeDoNext(
  config: typeof defaultConfig,
  result: ReturnType<typeof evaluate>,
  ranking: string[],
  posture?: string,
) {
  const motionById = new Map(config.motions.map((m) => [m.id, m]));
  const reqSet = new Set(result.tacticEffects.requiredTags);

  const allTactics: {
    id: string; label: string; motion: string; tags: string[];
    score: number; coveredTags: string[]; guidance: boolean;
    deferred: boolean; conditional: boolean; conditionTest: boolean;
    availableOnRequest: boolean;
  }[] = [];

  for (const mid of ranking) {
    const mot = motionById.get(mid)!;
    const score = result.scores[mid];
    const { tactics } = activeTactics(mot, score, result.tacticEffects, config.interpretations?.maxPerRequiredTag);
    for (const t of tactics) {
      const tags = t.tags ?? [];
      allTactics.push({
        id: t.id, label: t.label, motion: mot.label, tags,
        score, coveredTags: tags.filter((tag) => reqSet.has(tag)),
        guidance: !!t.guidance,
        deferred: !!t.deferred, conditional: !!t.conditional,
        conditionTest: !!t.conditionTest, availableOnRequest: !!t.availableOnRequest,
      });
    }
  }

  const actionable = allTactics.filter(
    (t) => !t.deferred && !(t.conditional && !t.conditionTest) && !t.availableOnRequest,
  );
  const guidanceTactics = actionable.filter((t) => t.guidance);
  const actionCandidates = actionable.filter((t) => !t.guidance);

  // Disengagement: suppress all proactive actions
  if (posture === "disengage") {
    const gSeen = new Set<string>();
    const guidanceOut = guidanceTactics.filter((g) => {
      if (gSeen.has(g.label)) return false;
      gSeen.add(g.label);
      return true;
    });
    return { actions: [], guidance: guidanceOut, uncoveredTags: new Set(reqSet) };
  }

  // Phase 1: greedy set-cover
  // Partition required tags: investigate/diagnose first, transaction/commitment later
  const deferredReqTags = new Set(["transaction", "commitment", "minimal"]);
  const investigateFirst = new Set([...reqSet].filter((t) => !deferredReqTags.has(t)));

  const uncovered = new Set(reqSet);
  const selected: typeof actionCandidates = [];
  const seen = new Set<string>();

  // Phase 1a: investigate-first required tags
  const phase1aUncovered = new Set(investigateFirst);
  while (phase1aUncovered.size > 0 && selected.length < 5) {
    let best: (typeof actionCandidates)[number] | null = null;
    let bestNew = 0;
    for (const t of actionCandidates) {
      if (seen.has(t.label)) continue;
      const nc = t.coveredTags.filter((tag) => phase1aUncovered.has(tag)).length;
      if (nc > bestNew || (nc === bestNew && best && t.score > best.score)) {
        best = t;
        bestNew = nc;
      }
    }
    if (!best || bestNew === 0) break;
    seen.add(best.label);
    selected.push(best);
    for (const tag of best.coveredTags) { phase1aUncovered.delete(tag); uncovered.delete(tag); }
  }

  // Phase 1b: remaining required tags (transaction/commitment)
  while (uncovered.size > 0 && selected.length < 5) {
    let best: (typeof actionCandidates)[number] | null = null;
    let bestNew = 0;
    for (const t of actionCandidates) {
      if (seen.has(t.label)) continue;
      const nc = t.coveredTags.filter((tag) => uncovered.has(tag)).length;
      if (nc > bestNew || (nc === bestNew && best && t.score > best.score)) {
        best = t;
        bestNew = nc;
      }
    }
    if (!best || bestNew === 0) break;
    seen.add(best.label);
    selected.push(best);
    for (const tag of best.coveredTags) uncovered.delete(tag);
  }

  // Phase 2: prerequisite-resolving, then high-scoring
  if (selected.length < 5) {
    const prereqTags = new Set<string>();
    for (const obs of result.observations.filter((o) => o.kind === "prerequisite")) {
      if (obs.effects) {
        for (const tag of obs.effects.requireTags ?? []) prereqTags.add(tag);
        for (const tag of obs.effects.emphasizeTags ?? []) prereqTags.add(tag);
      }
    }
    const remaining = actionCandidates
      .filter((t) => !seen.has(t.label))
      .sort((a, b) => {
        const aP = a.tags.some((tag) => prereqTags.has(tag));
        const bP = b.tags.some((tag) => prereqTags.has(tag));
        if (aP !== bP) return aP ? -1 : 1;
        return b.score - a.score;
      });
    for (const t of remaining) {
      if (seen.has(t.label)) continue;
      seen.add(t.label);
      selected.push(t);
      if (selected.length >= 5) break;
    }
  }

  // Deduplicate guidance
  const gSeen = new Set<string>();
  const guidanceOut = guidanceTactics.filter((g) => {
    if (gSeen.has(g.label)) return false;
    gSeen.add(g.label);
    return true;
  });

  return { actions: selected, guidance: guidanceOut, uncoveredTags: uncovered };
}

it("generates model-review.md", () => {
  const lines: string[] = [];
  const now = new Date().toISOString();
  lines.push("# Model Review Export — V9.1");
  lines.push(`Generated: ${now}`);
  lines.push("");

  const dims = defaultConfig.dimensions;
  const cats = defaultConfig.categories;
  const motions = defaultConfig.motions;
  const rules = defaultConfig.interpretations.rules;
  lines.push(`- ${dims.length} dimensions in ${cats.length} categories`);
  lines.push(`- ${motions.length} motions`);
  lines.push(`- ${rules.length} interpretation rules`);
  lines.push(`- ${scenarios.length} scenarios`);
  lines.push("");

  const allTactics = motions.flatMap((m) => m.tactics ?? []);
  const requireOnly = allTactics.filter((t) => t!.buckets.length === 0);
  const guidanceCount = allTactics.filter((t) => t!.guidance).length;
  const allTags = new Set(allTactics.flatMap((t) => t!.tags ?? []));
  lines.push("## Tactic Coverage");
  lines.push(`- ${allTactics.length} total (${requireOnly.length} require-only, ${guidanceCount} guidance, ${allTactics.length - requireOnly.length - guidanceCount} standard)`);
  lines.push(`- ${allTags.size} unique tags`);
  lines.push("");

  const effectTags = new Set<string>();
  for (const rule of rules) {
    if (!rule.effects) continue;
    for (const t of rule.effects.emphasizeTags ?? []) effectTags.add(t);
    for (const t of rule.effects.deprioritizeTags ?? []) effectTags.add(t);
    for (const t of rule.effects.requireTags ?? []) effectTags.add(t);
    for (const t of rule.effects.deferTags ?? []) effectTags.add(t);
    for (const t of rule.effects.conditionalTags ?? []) effectTags.add(t);
    for (const t of rule.effects.excludeTags ?? []) effectTags.add(t);
    for (const t of rule.effects.availableOnRequestTags ?? []) effectTags.add(t);
    for (const t of rule.effects.conditionTestTags ?? []) effectTags.add(t);
  }
  const missing = [...effectTags].filter((t) => !allTags.has(t));
  lines.push("## Referential Integrity");
  lines.push(`- Effect tags without matching tactics: ${missing.length === 0 ? "none ✅" : missing.join(", ") + " ❌"}`);
  lines.push("");

  // --- Aggregate statistics ---
  let totalActions = 0;
  let totalGuidance = 0;
  let totalSelectedTactics = 0;
  let scenariosWithTransaction = 0;
  let totalDistinctReq = 0;
  let totalCoveredReq = 0;
  const postureCounts: Record<string, number> = {};
  const actionCounts: number[] = [];

  for (const s of scenarios) {
    const r = evaluate(defaultConfig, s.values);
    const ranking = rankMotions(defaultConfig, r.scores);
    const posture = engagementPosture(r);
    postureCounts[posture] = (postureCounts[posture] || 0) + 1;

    const dn = computeDoNext(defaultConfig, r, ranking, posture);
    totalActions += dn.actions.length;
    totalGuidance += dn.guidance.length;
    actionCounts.push(dn.actions.length);

    const distinctReq = new Set(r.tacticEffects.requiredTags);
    totalDistinctReq += distinctReq.size;
    totalCoveredReq += distinctReq.size - dn.uncoveredTags.size;

    if (r.tacticEffects.requiredTags.includes("transaction")) scenariosWithTransaction++;

    for (const m of motions) {
      const { tactics } = activeTactics(m, r.scores[m.id], r.tacticEffects, defaultConfig.interpretations?.maxPerRequiredTag);
      totalSelectedTactics += tactics.length;
    }
  }

  lines.push("## Aggregate Statistics");
  lines.push("");
  lines.push("| Metric | Value |");
  lines.push("| --- | --- |");
  lines.push(`| Total selected tactics | ${totalSelectedTactics} |`);
  lines.push(`| Total immediate actions | ${totalActions} |`);
  lines.push(`| Total guidance items | ${totalGuidance} |`);
  lines.push(`| Avg actions per scenario | ${(totalActions / scenarios.length).toFixed(1)} |`);
  lines.push(`| Min / max actions | ${Math.min(...actionCounts)} / ${Math.max(...actionCounts)} |`);
  lines.push(`| Scenarios with transaction | ${scenariosWithTransaction} / ${scenarios.length} |`);
  lines.push(`| Required coverage | ${totalCoveredReq} / ${totalDistinctReq} distinct requirements |`);

  lines.push("");
  lines.push("### Posture distribution");
  lines.push("");
  for (const [p, c] of Object.entries(postureCounts).sort(([, a], [, b]) => b - a)) {
    lines.push(`- **${p}**: ${c}`);
  }
  lines.push("");

  // --- Per-scenario detail ---
  for (const s of scenarios) {
    const r = evaluate(defaultConfig, s.values);
    const ranking = rankMotions(defaultConfig, r.scores);
    const posture = engagementPosture(r);
    const dn = computeDoNext(defaultConfig, r, ranking, posture);

    lines.push("---");
    lines.push(`## ${s.name}`);
    lines.push(`*ID: ${s.id}*`);
    lines.push(`> ${s.description}`);
    lines.push("");
    lines.push(`**Engagement posture:** ${posture}`);
    lines.push("");

    // Dimensions with categorical labels for decision states
    lines.push("### Dimensions");
    for (const d of dims) {
      const v = s.values[d.id] ?? d.default ?? 50;
      if (isDecisionStateDimension(d.id)) {
        const label = decisionStateLabel(d.id, v);
        lines.push(`- **${d.label}**: ${v} → *${label}*`);
      } else {
        lines.push(`- **${d.label}**: ${v}`);
      }
    }
    lines.push("");

    // All motion scores
    lines.push("### Motion scores");
    lines.push("");
    lines.push("| Motion | Score | Rank |");
    lines.push("| --- | --- | --- |");
    for (let i = 0; i < ranking.length; i++) {
      const mid = ranking[i];
      const mot = motions.find((m) => m.id === mid)!;
      lines.push(`| ${mot.label} | ${Math.round(r.scores[mid])} | ${i + 1} |`);
    }
    lines.push("");

    // Effects summary
    const eff = r.tacticEffects;
    lines.push("### Tactic effects");
    if (eff.requiredTags.length > 0) lines.push(`- **Required:** ${[...new Set(eff.requiredTags)].join(", ")}`);
    if (eff.excludedTags.length > 0) lines.push(`- **Excluded:** ${[...new Set(eff.excludedTags)].join(", ")}`);
    if (eff.emphasizedTags.length > 0) lines.push(`- **Emphasized:** ${[...new Set(eff.emphasizedTags)].join(", ")}`);
    if (eff.deprioritizedTags.length > 0) lines.push(`- **Deprioritized:** ${[...new Set(eff.deprioritizedTags)].join(", ")}`);
    if (eff.deferredTags.length > 0) lines.push(`- **Deferred:** ${[...new Set(eff.deferredTags)].join(", ")}`);
    if (eff.conditionalTags.length > 0) lines.push(`- **Conditional:** ${[...new Set(eff.conditionalTags)].join(", ")}`);
    if (eff.conditionTestTags.length > 0) lines.push(`- **Condition test:** ${[...new Set(eff.conditionTestTags)].join(", ")}`);
    if (eff.availableOnRequestTags.length > 0) lines.push(`- **On request:** ${[...new Set(eff.availableOnRequestTags)].join(", ")}`);
    lines.push("");

    // Immediate recommendations
    const distinctReq = new Set(eff.requiredTags);
    if (dn.actions.length > 0) {
      lines.push("### Immediate actions");
      if (distinctReq.size > 0) {
        const covered = distinctReq.size - dn.uncoveredTags.size;
        lines.push(`Required coverage: ${covered}/${distinctReq.size} distinct requirements`);
        lines.push("");
      }
      for (let i = 0; i < dn.actions.length; i++) {
        const a = dn.actions[i];
        const tagStr = a.tags.length > 0 ? ` \`${a.tags.join("` `")}\`` : "";
        const reqMark = a.coveredTags.length > 0 ? " ★" : "";
        lines.push(`${i + 1}. **${a.label}** (${a.motion})${reqMark}${tagStr}`);
      }
      lines.push("");
    } else {
      lines.push("### Immediate actions");
      lines.push("*No proactive selling actions recommended.*");
      lines.push("");
    }

    if (dn.guidance.length > 0) {
      lines.push("### Behavioral guidance");
      for (const g of dn.guidance) {
        lines.push(`- ${g.label} (${g.motion})`);
      }
      lines.push("");
    }

    // Full tactic inventory per motion
    lines.push("### Tactic inventory");
    lines.push("");
    for (const mid of ranking) {
      const mot = motions.find((m) => m.id === mid)!;
      const score = r.scores[mid];
      const { tactics, excluded } = activeTactics(mot, score, eff, defaultConfig.interpretations?.maxPerRequiredTag);

      lines.push(`**${mot.label}** (${Math.round(score)})`);
      if (tactics.length === 0 && excluded.length === 0) {
        lines.push("- *No eligible tactics*");
      }
      for (const t of tactics) {
        const tagStr = (t.tags ?? []).length > 0 ? ` \`${(t.tags ?? []).join("` `")}\`` : "";
        lines.push(`- ${t.label}${dispositionLabel(t)}${tagStr}`);
      }
      if (excluded.length > 0) {
        lines.push(`- ~~${excluded.map((t) => t.label).join("~~ ~~")}~~ *(excluded)*`);
      }
      lines.push("");
    }

    // Observations with descriptions
    lines.push("### Observations");
    if (r.observations.length === 0) {
      lines.push("*None*");
    }
    for (const o of r.observations) {
      const effectSummary: string[] = [];
      if (o.effects) {
        if (o.effects.requireTags?.length) effectSummary.push(`require: ${o.effects.requireTags.join(", ")}`);
        if (o.effects.excludeTags?.length) effectSummary.push(`exclude: ${o.effects.excludeTags.join(", ")}`);
        if (o.effects.emphasizeTags?.length) effectSummary.push(`emphasize: ${o.effects.emphasizeTags.join(", ")}`);
        if (o.effects.deferTags?.length) effectSummary.push(`defer: ${o.effects.deferTags.join(", ")}`);
        if (o.effects.conditionalTags?.length) effectSummary.push(`conditional: ${o.effects.conditionalTags.join(", ")}`);
        if (o.effects.conditionTestTags?.length) effectSummary.push(`test: ${o.effects.conditionTestTags.join(", ")}`);
        if (o.effects.availableOnRequestTags?.length) effectSummary.push(`on-request: ${o.effects.availableOnRequestTags.join(", ")}`);
        if (o.effects.deprioritizeTags?.length) effectSummary.push(`deprioritize: ${o.effects.deprioritizeTags.join(", ")}`);
      }
      const efStr = effectSummary.length > 0 ? ` → ${effectSummary.join("; ")}` : "";
      lines.push(`- **${o.kind}** \`${o.id}\` (priority ${o.priority}, activation ${o.activation.toFixed(2)}): ${o.message}${efStr}`);
    }
    lines.push("");
  }

  const outPath = path.resolve(new URL(".", import.meta.url).pathname, "..", "model-review.md");
  fs.writeFileSync(outPath, lines.join("\n"));
  expect(fs.existsSync(outPath)).toBe(true);
  console.log(`Generated model-review.md (${lines.length} lines)`);
});
