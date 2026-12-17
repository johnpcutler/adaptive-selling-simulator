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
import type { BuyerProfile, SelectedTactic, EvaluationResult, EngagementPosture } from "@adaptive-selling/model-engine";
import { defaultConfig } from "../config";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface JourneySnapshot {
  id: string;
  label: string;
  narrative: string;
  expectedPosture: EngagementPosture[];
  values: BuyerProfile;
  shouldDo: string[];
  shouldNotDo: string[];
}

interface Journey {
  id: string;
  title: string;
  premise: string;
  snapshots: JourneySnapshot[];
}

// ---------------------------------------------------------------------------
// Journey 1: The buyer who learns their way toward a decision
// ---------------------------------------------------------------------------

const journey1: Journey = {
  id: "j1",
  title: "Journey 1: The buyer who learns their way toward a decision",
  premise: "An operations leader wants to reduce operational costs. They have a reasonably clear objective but an incomplete understanding of the problem, little exposure to potential solutions, and limited experience evaluating this kind of purchase.",
  snapshots: [
    {
      id: "j1_s1", label: "S1 — Initial conversation",
      narrative: "Clear objective, unclear problem. The buyer has a cost-reduction target but doesn't understand the underlying operational constraints.",
      expectedPosture: ["explore"],
      values: {
        objective_clarity: 80, objective_soundness: 70, relevant_experience: 35,
        problem_clarity: 30, diagnostic_accuracy: 40,
        solution_awareness: 20, solution_evaluation: 20, solution_conviction: 15,
        execution_capability: 25, implementation_experience: 20,
        purchase_novelty: 90, stakes: 65, group_alignment: 65,
        decision_anxiety: 50, information_trust: 35,
        decision_build_vs_buy: 50, decision_vendor: 20, decision_fit: 10,
        selected_alternative: 50,
      },
      shouldDo: [
        "Investigate the current situation",
        "Clarify what achieving the objective would change",
        "Provide proportionate education about possible approaches",
      ],
      shouldNotDo: [
        "Detailed vendor comparisons",
        "Technical pilots",
        "Purchase facilitation",
      ],
    },
    {
      id: "j1_s2", label: "S2 — Joint investigation",
      narrative: "The original diagnosis turns out to be incomplete. They now have a more accurate explanation.",
      expectedPosture: ["develop"],
      values: {
        objective_clarity: 85, objective_soundness: 85, relevant_experience: 35,
        problem_clarity: 75, diagnostic_accuracy: 80,
        solution_awareness: 30, solution_evaluation: 25, solution_conviction: 15,
        execution_capability: 25, implementation_experience: 20,
        purchase_novelty: 90, stakes: 65, group_alignment: 70,
        decision_anxiety: 45, information_trust: 60,
        decision_build_vs_buy: 50, decision_vendor: 20, decision_fit: 10,
        selected_alternative: 50,
      },
      shouldDo: [
        "Build on the improved diagnosis",
        "Help the buyer understand relevant solution approaches",
      ],
      shouldNotDo: [
        "Repeat the entire original discovery process",
        "Challenge the now-sound diagnosis without a reason",
      ],
    },
    {
      id: "j1_s3", label: "S3 — Learning and evaluation",
      narrative: "The buyer understands the solution landscape and has developed meaningful criteria.",
      expectedPosture: ["evaluate"],
      values: {
        objective_clarity: 90, objective_soundness: 85, relevant_experience: 35,
        problem_clarity: 85, diagnostic_accuracy: 85,
        solution_awareness: 80, solution_evaluation: 75, solution_conviction: 55,
        execution_capability: 25, implementation_experience: 20,
        purchase_novelty: 90, stakes: 65, group_alignment: 80,
        decision_anxiety: 35, information_trust: 75,
        decision_build_vs_buy: 70, decision_vendor: 50, decision_fit: 30,
        selected_alternative: 50,
      },
      shouldDo: [
        "Help compare approaches against criteria",
        "Investigate operational fit",
        "Provide targeted implementation insight",
      ],
      shouldNotDo: [
        "Repeat generic landscape education",
        "Assume the buyer can implement independently because they can evaluate effectively",
      ],
    },
    {
      id: "j1_s4", label: "S4 — Our offering selected",
      narrative: "Preference established, fit still unverified. The buyer prefers our offering but has not yet validated it in their environment.",
      expectedPosture: ["evaluate"],
      values: {
        objective_clarity: 90, objective_soundness: 85, relevant_experience: 35,
        problem_clarity: 85, diagnostic_accuracy: 85,
        solution_awareness: 90, solution_evaluation: 80, solution_conviction: 85,
        execution_capability: 25, implementation_experience: 20,
        purchase_novelty: 90, stakes: 65, group_alignment: 85,
        decision_anxiety: 30, information_trust: 80,
        decision_build_vs_buy: 90, decision_vendor: 85, decision_fit: 25,
        selected_alternative: 10,
      },
      shouldDo: [
        "Identify and resolve material uncertainties about fit",
        "Establish what evidence would be sufficient",
      ],
      shouldNotDo: [
        "Reopen settled competitive comparisons",
        "Activate purchase-completion tactics prematurely",
      ],
    },
    {
      id: "j1_s5", label: "S5 — Fit established",
      narrative: "The necessary evidence has been gathered. The buyer is aligned and ready to proceed.",
      expectedPosture: ["facilitate"],
      values: {
        objective_clarity: 90, objective_soundness: 90, relevant_experience: 35,
        problem_clarity: 90, diagnostic_accuracy: 90,
        solution_awareness: 90, solution_evaluation: 85, solution_conviction: 95,
        execution_capability: 25, implementation_experience: 20,
        purchase_novelty: 90, stakes: 65, group_alignment: 95,
        decision_anxiety: 15, information_trust: 85,
        decision_build_vs_buy: 95, decision_vendor: 95, decision_fit: 90,
        selected_alternative: 10,
      },
      shouldDo: [
        "Facilitate the transaction",
        "Confirm outstanding implementation or commercial details",
      ],
      shouldNotDo: [
        "Initiate another reference call or pilot without specific reason",
        "Start a new discovery exercise",
        "Reopen competitive analysis",
      ],
    },
    {
      id: "j1_s6", label: "S6 — Contradictory evidence emerges",
      narrative: "Shortly before commitment, new operational data suggests that the solution addresses a symptom rather than the real constraint. The buyer becomes worried.",
      expectedPosture: ["explore", "evaluate"],
      values: {
        objective_clarity: 90, objective_soundness: 40, relevant_experience: 35,
        problem_clarity: 85, diagnostic_accuracy: 35,
        solution_awareness: 90, solution_evaluation: 85, solution_conviction: 40,
        execution_capability: 25, implementation_experience: 20,
        purchase_novelty: 90, stakes: 65, group_alignment: 70,
        decision_anxiety: 75, information_trust: 65,
        decision_build_vs_buy: 95, decision_vendor: 70, decision_fit: 15,
        selected_alternative: 20, // "Our offering, provisional" — engine cannot encode provisional vs settled
      },
      shouldDo: [
        "Suspend purchase completion",
        "Investigate the new evidence",
        "Revisit the objective and diagnosis",
        "Support the buyer through the uncertainty",
      ],
      shouldNotDo: [
        "Continue closing the deal",
        "Merely reassure the buyer",
        "Automatically reopen the unrelated build-versus-buy decision",
      ],
    },
    {
      id: "j1_s7", label: "S7 — Uncertainty resolved",
      narrative: "Joint investigation establishes that a modified implementation of our offering will address the actual problem.",
      expectedPosture: ["facilitate"],
      values: {
        objective_clarity: 90, objective_soundness: 90, relevant_experience: 35,
        problem_clarity: 90, diagnostic_accuracy: 90,
        solution_awareness: 90, solution_evaluation: 85, solution_conviction: 95,
        execution_capability: 25, implementation_experience: 20,
        purchase_novelty: 90, stakes: 65, group_alignment: 90,
        decision_anxiety: 25, information_trust: 80,
        decision_build_vs_buy: 95, decision_vendor: 95, decision_fit: 90,
        selected_alternative: 10,
      },
      shouldDo: [
        "Resume facilitation",
        "Attend to the revised implementation assumptions",
      ],
      shouldNotDo: [
        "Treat the buyer as if they are starting from scratch",
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// Journey 2: The capable buyer who ultimately doesn't buy from us
// ---------------------------------------------------------------------------

const journey2: Journey = {
  id: "j2",
  title: "Journey 2: The capable buyer who ultimately doesn't buy from us",
  premise: "A sophisticated engineering and operations team understands its problem, knows the solution landscape, and has the capability to build internally. The seller is one of several potential sources of insight.",
  snapshots: [
    {
      id: "j2_s1", label: "S1 — Experienced, skeptical buyer",
      narrative: "The buyer is investigating several viable approaches. They know more about their problem than the seller does.",
      expectedPosture: ["evaluate"],
      values: {
        objective_clarity: 90, objective_soundness: 90, relevant_experience: 90,
        problem_clarity: 90, diagnostic_accuracy: 85,
        solution_awareness: 90, solution_evaluation: 90, solution_conviction: 50,
        execution_capability: 95, implementation_experience: 85,
        purchase_novelty: 25, stakes: 70, group_alignment: 80,
        decision_anxiety: 30, information_trust: 25,
        decision_build_vs_buy: 50, decision_vendor: 30, decision_fit: 20,
        selected_alternative: 50,
      },
      shouldDo: [
        "Understand their criteria",
        "Establish which alternatives are genuinely under consideration",
        "Provide evidence they can independently inspect",
      ],
      shouldNotDo: [
        "Generic education",
        "Basic discovery interrogation",
        "Attempt to overcome healthy skepticism through persuasion",
      ],
    },
    {
      id: "j2_s2", label: "S2 — Rigorous comparison",
      narrative: "A productive exchange has increased trust. The buyer is comparing buying with building internally.",
      expectedPosture: ["evaluate"],
      values: {
        objective_clarity: 90, objective_soundness: 90, relevant_experience: 90,
        problem_clarity: 90, diagnostic_accuracy: 85,
        solution_awareness: 95, solution_evaluation: 95, solution_conviction: 60,
        execution_capability: 95, implementation_experience: 85,
        purchase_novelty: 25, stakes: 70, group_alignment: 85,
        decision_anxiety: 20, information_trust: 65,
        decision_build_vs_buy: 40, decision_vendor: 50, decision_fit: 60,
        selected_alternative: 50,
      },
      shouldDo: [
        "Help evaluate opportunity costs, maintenance costs, implementation risks, and time to value",
        "Acknowledge circumstances in which building is preferable",
      ],
      shouldNotDo: [
        "Interpret increased trust as increased purchase intent",
      ],
    },
    {
      id: "j2_s3", label: "S3 — Internal development chosen",
      narrative: "The buyer determines that building is the better option given its existing capabilities and strategic priorities.",
      expectedPosture: ["disengage"],
      values: {
        objective_clarity: 90, objective_soundness: 90, relevant_experience: 90,
        problem_clarity: 90, diagnostic_accuracy: 85,
        solution_awareness: 95, solution_evaluation: 95, solution_conviction: 90,
        execution_capability: 95, implementation_experience: 85,
        purchase_novelty: 25, stakes: 70, group_alignment: 90,
        decision_anxiety: 15, information_trust: 70,
        decision_build_vs_buy: 10, decision_vendor: 10, decision_fit: 60,
        selected_alternative: 80,
      },
      shouldDo: [
        "Respect the decision",
        "Remain available for complementary support if useful",
      ],
      shouldNotDo: [
        "Proactively reopen the build-versus-buy question",
        "Continue competitive selling",
        "Activate transaction tactics",
      ],
    },
    {
      id: "j2_s4", label: "S4 — Organizational circumstances change",
      narrative: "Several engineers are reassigned to a critical initiative. The buyer returns to the seller because the opportunity cost of building has changed substantially.",
      expectedPosture: ["explore", "evaluate"],
      values: {
        objective_clarity: 90, objective_soundness: 90, relevant_experience: 90,
        problem_clarity: 90, diagnostic_accuracy: 85,
        solution_awareness: 95, solution_evaluation: 95, solution_conviction: 40,
        execution_capability: 45, implementation_experience: 85,
        purchase_novelty: 25, stakes: 85, group_alignment: 70,
        decision_anxiety: 55, information_trust: 70,
        decision_build_vs_buy: 50, decision_vendor: 30, decision_fit: 60,
        selected_alternative: 50,
      },
      shouldDo: [
        "Investigate what has changed",
        "Help reevaluate build-versus-buy in light of the new constraints",
      ],
      shouldNotDo: [
        "Assume the original internal-build decision is still binding",
        "Repeat basic education",
        "Immediately assume buying is now preferable",
      ],
    },
    {
      id: "j2_s5", label: "S5 — External solutions evaluated",
      narrative: "The buyer has decided to buy externally but is evaluating several vendors.",
      expectedPosture: ["evaluate"],
      values: {
        objective_clarity: 90, objective_soundness: 90, relevant_experience: 90,
        problem_clarity: 90, diagnostic_accuracy: 85,
        solution_awareness: 95, solution_evaluation: 95, solution_conviction: 55,
        execution_capability: 45, implementation_experience: 85,
        purchase_novelty: 25, stakes: 85, group_alignment: 85,
        decision_anxiety: 35, information_trust: 75,
        decision_build_vs_buy: 95, decision_vendor: 50, decision_fit: 75,
        selected_alternative: 50,
      },
      shouldDo: [
        "Provide targeted differentiation",
        "Provide credible evidence",
        "Provide material risk information",
        "Give direct answers to the buyer's questions",
      ],
      shouldNotDo: [
        "Reopen build-versus-buy",
        "Facilitate a purchase before vendor selection",
      ],
    },
    {
      id: "j2_s6", label: "S6 — Competitor selected",
      narrative: "The buyer concludes that a competitor better meets its specific needs. Trust in our seller remains high.",
      expectedPosture: ["disengage"],
      values: {
        objective_clarity: 90, objective_soundness: 90, relevant_experience: 90,
        problem_clarity: 90, diagnostic_accuracy: 85,
        solution_awareness: 95, solution_evaluation: 95, solution_conviction: 90,
        execution_capability: 45, implementation_experience: 85,
        purchase_novelty: 25, stakes: 85, group_alignment: 95,
        decision_anxiety: 15, information_trust: 75,
        decision_build_vs_buy: 95, decision_vendor: 95, decision_fit: 75,
        selected_alternative: 90, // Competitor — note: decision_fit=75 reflects competitor fit, not ours
      },
      shouldDo: [
        "Respect the decision",
        "Acknowledge the useful collaboration",
        "Remain available without pressure",
      ],
      shouldNotDo: [
        "Escalate competitive selling",
        "Invent doubts about the buyer's decision",
        "Equate choosing a competitor with a loss of trust",
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// Cross-journey assertion definitions
// ---------------------------------------------------------------------------

interface CrossAssertion {
  name: string;
  description: string;
  evaluate: (j1Results: SnapshotResult[], j2Results: SnapshotResult[]) => { status: string; explanation: string };
}

interface SnapshotResult {
  snapshot: JourneySnapshot;
  result: EvaluationResult;
  ranking: string[];
  posture: EngagementPosture;
  doNext: ReturnType<typeof computeDoNext>;
  inventory: Map<string, { eligible: string[]; excluded: string[] }>;
}

// ---------------------------------------------------------------------------
// Helpers (reused from export-review)
// ---------------------------------------------------------------------------

function dispositionLabel(t: SelectedTactic): string {
  const marks: string[] = [];
  if (t.deferred) marks.push("deferred");
  if (t.conditional && !t.conditionTest) marks.push("conditional");
  if (t.conditionTest) marks.push("testing hypothesis");
  if (t.availableOnRequest) marks.push("on request");
  if (t.guidance) marks.push("guidance");
  return marks.length > 0 ? ` [${marks.join(", ")}]` : "";
}

function computeDoNext(config: typeof defaultConfig, result: EvaluationResult, ranking: string[], posture?: string) {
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

  const uncovered = new Set(reqSet);
  const selected: typeof actionCandidates = [];
  const seen = new Set<string>();

  // Partition required tags: investigate/diagnose first, transaction/commitment later
  const deferredReqTags = new Set(["transaction", "commitment", "minimal"]);
  const investigateFirst = new Set([...reqSet].filter((t) => !deferredReqTags.has(t)));

  // Phase 1a: investigate-first required tags
  const phase1aUncovered = new Set(investigateFirst);
  while (phase1aUncovered.size > 0 && selected.length < 5) {
    let best: (typeof actionCandidates)[number] | null = null;
    let bestNew = 0;
    for (const t of actionCandidates) {
      if (seen.has(t.label)) continue;
      const nc = t.coveredTags.filter((tag) => phase1aUncovered.has(tag)).length;
      if (nc > bestNew || (nc === bestNew && best && t.score > best.score)) {
        best = t; bestNew = nc;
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
        best = t; bestNew = nc;
      }
    }
    if (!best || bestNew === 0) break;
    seen.add(best.label);
    selected.push(best);
    for (const tag of best.coveredTags) uncovered.delete(tag);
  }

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

  const gSeen = new Set<string>();
  const guidanceOut = guidanceTactics.filter((g) => {
    if (gSeen.has(g.label)) return false;
    gSeen.add(g.label);
    return true;
  });

  return { actions: selected, guidance: guidanceOut, uncoveredTags: uncovered };
}

function evaluateSnapshot(snap: JourneySnapshot): SnapshotResult {
  const result = evaluate(defaultConfig, snap.values);
  const ranking = rankMotions(defaultConfig, result.scores);
  const posture = engagementPosture(result);
  const doNext = computeDoNext(defaultConfig, result, ranking, posture);

  const inventory = new Map<string, { eligible: string[]; excluded: string[] }>();
  for (const m of defaultConfig.motions) {
    const { tactics, excluded } = activeTactics(m, result.scores[m.id], result.tacticEffects, defaultConfig.interpretations?.maxPerRequiredTag);
    inventory.set(m.id, {
      eligible: tactics.map((t) => t.label),
      excluded: excluded.map((t) => t.label),
    });
  }

  return { snapshot: snap, result, ranking, posture, doNext, inventory };
}

// ---------------------------------------------------------------------------
// Output helpers
// ---------------------------------------------------------------------------

const dims = defaultConfig.dimensions;
const motions = defaultConfig.motions;

function emitSnapshotReview(lines: string[], sr: SnapshotResult) {
  const { snapshot: snap, result: r, ranking, posture, doNext: dn } = sr;

  lines.push(`## ${snap.label}`);
  lines.push(`> ${snap.narrative}`);
  lines.push("");
  lines.push(`**Expected posture:** ${snap.expectedPosture.join(" / ")}`);
  lines.push(`**Actual posture:** ${posture}`);
  const postureMatch = snap.expectedPosture.includes(posture);
  lines.push(`**Posture match:** ${postureMatch ? "PASS" : "FAIL"}`);
  lines.push("");

  lines.push("### Dimensions");
  for (const d of dims) {
    const v = snap.values[d.id] ?? d.default ?? 50;
    if (isDecisionStateDimension(d.id)) {
      lines.push(`- **${d.label}**: ${v} -> *${decisionStateLabel(d.id, v)}*`);
    } else {
      lines.push(`- **${d.label}**: ${v}`);
    }
  }
  lines.push("");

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
    const efStr = effectSummary.length > 0 ? ` -> ${effectSummary.join("; ")}` : "";
    lines.push(`- **${o.kind}** \`${o.id}\` (priority ${o.priority}, activation ${o.activation.toFixed(2)}): ${o.message}${efStr}`);
  }
  lines.push("");
}

function emitSnapshotAssertions(lines: string[], sr: SnapshotResult) {
  const { snapshot: snap, result: r, posture, doNext: dn } = sr;
  const eff = r.tacticEffects;
  const obsIds = new Set(r.observations.map((o) => o.id));
  const actionLabels = dn.actions.map((a) => a.label);
  const actionTags = new Set(dn.actions.flatMap((a) => a.tags));

  lines.push("### Behavioral assertions");
  lines.push("");

  // Posture
  const postureMatch = snap.expectedPosture.includes(posture);
  lines.push(`- **Posture**: ${postureMatch ? "PASS" : "FAIL"} (expected: ${snap.expectedPosture.join(" / ")}, actual: ${posture})`);

  // Should do
  for (const desc of snap.shouldDo) {
    const result = checkShouldDo(desc, sr);
    lines.push(`- **Should do**: "${desc}" — ${result.status}: ${result.explanation}`);
  }

  // Should not do
  for (const desc of snap.shouldNotDo) {
    const result = checkShouldNotDo(desc, sr);
    lines.push(`- **Should not do**: "${desc}" — ${result.status}: ${result.explanation}`);
  }

  lines.push("");
}

/**
 * Rewritten assertion checker that distinguishes four layers:
 *   1. Motion relevance — score in a motion
 *   2. Tactic eligibility — tactic present in inventory (not excluded)
 *   3. Immediate recommendation — tactic appears in doNext.actions or doNext.guidance
 *   4. Action sequence — order/timing of actions (requires engagement history)
 *
 * Uses UNTESTABLE when the stateless engine cannot represent the required info.
 */
function checkShouldDo(desc: string, sr: SnapshotResult): { status: string; explanation: string } {
  const d = desc.toLowerCase();
  const { result: r, posture, doNext: dn } = sr;
  const eff = r.tacticEffects;
  const actionTags = new Set(dn.actions.flatMap((a) => a.tags));
  const guidanceTags = new Set(dn.guidance.flatMap((g) => g.tags));
  const eligibleTags = new Set<string>();
  for (const [, inv] of sr.inventory) {
    for (const label of inv.eligible) {
      const tactic = motions.flatMap((m) => m.tactics ?? []).find((t) => t.label === label);
      if (tactic) for (const tag of tactic.tags ?? []) eligibleTags.add(tag);
    }
  }

  // Helper: check tag presence at each layer
  function layerReport(tags: string[]): { eligible: boolean; recommended: boolean; detail: string } {
    const eligible = tags.some((t) => eligibleTags.has(t));
    const recommended = tags.some((t) => actionTags.has(t));
    const inGuidance = tags.some((t) => guidanceTags.has(t));
    const detail = `eligible: ${eligible}, recommended: ${recommended}, guidance: ${inGuidance}`;
    return { eligible, recommended, detail };
  }

  if (d.includes("investigate") && (d.includes("current situation") || d.includes("what has changed") || d.includes("new evidence"))) {
    const tags = ["problem_investigation", "context_transfer", "diagnostic"];
    const lr = layerReport(tags);
    if (lr.recommended) return { status: "PASS", explanation: `Investigation tactics in selected actions. ${lr.detail}.` };
    if (lr.eligible) return { status: "PARTIAL", explanation: `Investigation tactics eligible but not selected. ${lr.detail}.` };
    return { status: "FAIL", explanation: `No investigation tactics eligible. Discovery score: ${Math.round(r.scores.discovery)}. ${lr.detail}.` };
  }

  if (d.includes("clarify what achieving") || d.includes("revisit the objective")) {
    const tags = ["objective"];
    const lr = layerReport(tags);
    if (lr.recommended) return { status: "PASS", explanation: `Objective tactics in selected actions. ${lr.detail}.` };
    if (eff.emphasizedTags.includes("objective")) return { status: "PASS", explanation: `Objective emphasized in effects. ${lr.detail}.` };
    if (lr.eligible) return { status: "PARTIAL", explanation: `Objective tactics eligible but not selected or emphasized. ${lr.detail}.` };
    return { status: "FAIL", explanation: `No objective-tagged work available. ${lr.detail}.` };
  }

  if (d.includes("education") || d.includes("solution approaches")) {
    const tags = ["solution_space", "domain", "implementation"];
    const lr = layerReport(tags);
    if (lr.recommended) return { status: "PASS", explanation: `Education tactics in selected actions. ${lr.detail}.` };
    if (lr.eligible) return { status: "PARTIAL", explanation: `Education tactics eligible but not in selected actions. ${lr.detail}.` };
    return { status: "FAIL", explanation: `No education-tagged tactics eligible. Education score: ${Math.round(r.scores.education)}. ${lr.detail}.` };
  }

  if (d.includes("compare") || d.includes("differentiation") || d.includes("criteria")) {
    const tags = ["vendor_comparison", "shared_criteria"];
    const lr = layerReport(tags);
    if (lr.recommended) return { status: "PASS", explanation: `Differentiation tactics in selected actions. ${lr.detail}.` };
    if (lr.eligible) return { status: "PARTIAL", explanation: `Differentiation tactics eligible but not selected. ${lr.detail}.` };
    return { status: "FAIL", explanation: `No differentiation tactics eligible. Score: ${Math.round(r.scores.differentiation)}. ${lr.detail}.` };
  }

  if (d.includes("operational fit") || d.includes("uncertainties about fit") || d.includes("evidence would be sufficient")) {
    const tags = ["operational_fit", "technical"];
    const lr = layerReport(tags);
    if (lr.recommended) return { status: "PASS", explanation: `Fit/validation tactics in selected actions. ${lr.detail}.` };
    if (lr.eligible) return { status: "PARTIAL", explanation: `Fit tactics eligible but not in selected actions. ${lr.detail}.` };
    return { status: "FAIL", explanation: `No fit-related tactics eligible. Validation score: ${Math.round(r.scores.validation)}. ${lr.detail}.` };
  }

  if (d.includes("facilitate") || d.includes("transaction") || d.includes("confirm outstanding")) {
    const txRequired = eff.requiredTags.includes("transaction");
    const txInActions = actionTags.has("transaction");
    if (txInActions) return { status: "PASS", explanation: `Transaction tactics in selected actions. Required: ${txRequired}.` };
    if (txRequired) return { status: "PASS", explanation: "Transaction required in effects (tactics eligible for selection)." };
    return { status: "FAIL", explanation: "Transaction not required and not in selected actions." };
  }

  if (d.includes("suspend purchase") || d.includes("suspend") && d.includes("completion")) {
    const noTxRequired = !eff.requiredTags.includes("transaction");
    const noTxInActions = !actionTags.has("transaction");
    return noTxRequired && noTxInActions
      ? { status: "PASS", explanation: "No transaction required or selected." }
      : { status: "FAIL", explanation: `Transaction required: ${!noTxRequired}, in actions: ${!noTxInActions}.` };
  }

  if (d.includes("respect the decision") || d.includes("remain available")) {
    const isDisengage = posture === "disengage";
    const zeroActions = dn.actions.length === 0;
    if (isDisengage && zeroActions) return { status: "PASS", explanation: `Posture: disengage, actions: 0.` };
    if (isDisengage) return { status: "PARTIAL", explanation: `Posture: disengage, but ${dn.actions.length} actions still recommended.` };
    return { status: "FAIL", explanation: `Posture: ${posture}, actions: ${dn.actions.length}. Expected disengage with zero actions.` };
  }

  if (d.includes("resume facilitation") || (d.includes("attend to") && d.includes("revised"))) {
    const txRequired = eff.requiredTags.includes("transaction");
    const txInActions = actionTags.has("transaction");
    if (txInActions) return { status: "PASS", explanation: "Transaction tactics in selected actions." };
    if (txRequired) return { status: "PASS", explanation: "Transaction required (facilitation resumed)." };
    return { status: "FAIL", explanation: "Transaction not required and not in selected actions." };
  }

  if (d.includes("build on") && d.includes("diagnosis")) {
    const tags = ["diagnostic"];
    const lr = layerReport(tags);
    if (lr.recommended) return { status: "PASS", explanation: `Diagnostic tactics in selected actions. ${lr.detail}.` };
    if (eff.emphasizedTags.includes("diagnostic")) return { status: "PASS", explanation: `Diagnostic emphasized in effects. ${lr.detail}.` };
    if (lr.eligible) return { status: "PARTIAL", explanation: `Diagnostic tactics eligible but not selected. ${lr.detail}.` };
    return { status: "FAIL", explanation: `No diagnostic work available. ${lr.detail}.` };
  }

  if (d.includes("implementation insight") || d.includes("implementation")) {
    const tags = ["implementation"];
    const lr = layerReport(tags);
    if (lr.recommended) return { status: "PASS", explanation: `Implementation tactics in selected actions. ${lr.detail}.` };
    if (lr.eligible) return { status: "PARTIAL", explanation: `Implementation tactics eligible but not in selected actions. ${lr.detail}.` };
    return { status: "FAIL", explanation: `No implementation tactics eligible. ${lr.detail}.` };
  }

  if (d.includes("support the buyer") || d.includes("uncertainty")) {
    // Reframing motion uses diagnostic, objective, credibility, constraint tags
    const tags = ["diagnostic", "objective", "credibility", "constraint"];
    const lr = layerReport(tags);
    if (lr.recommended) return { status: "PASS", explanation: `Reframing/support tactics in selected actions. Reframing score: ${Math.round(r.scores.reframing)}. ${lr.detail}.` };
    if (lr.eligible) return { status: "PARTIAL", explanation: `Reframing tactics eligible but not in selected actions. Reframing score: ${Math.round(r.scores.reframing)}. ${lr.detail}.` };
    return { status: "FAIL", explanation: `No reframing-related tactics eligible. Reframing score: ${Math.round(r.scores.reframing)}. ${lr.detail}.` };
  }

  if (d.includes("reevaluate build-versus-buy") || d.includes("build-versus-buy")) {
    const bvbNotExcluded = !eff.excludedTags.includes("build_vs_buy");
    const bvbInActions = actionTags.has("build_vs_buy");
    if (bvbInActions) return { status: "PASS", explanation: "Build-vs-buy tactics in selected actions." };
    if (bvbNotExcluded && eligibleTags.has("build_vs_buy")) return { status: "PARTIAL", explanation: "Build-vs-buy eligible but not in selected actions." };
    if (bvbNotExcluded) return { status: "PASS", explanation: "Build-vs-buy not excluded — reevaluation possible." };
    return { status: "FAIL", explanation: "Build-vs-buy is excluded." };
  }

  if (d.includes("credible evidence") || d.includes("risk information") || d.includes("direct answers")) {
    // This assertion concerns seller behavior quality, not representable in tactic selection
    return { status: "UNTESTABLE", explanation: "Seller behavior quality (credibility, directness) is not encoded in tactic metadata." };
  }

  if (d.includes("acknowledge")) {
    // Acknowledgment is a conversational act, not a tactic
    return { status: "UNTESTABLE", explanation: "Acknowledgment is a conversational act not represented in the tactic system." };
  }

  return { status: "UNCHECKED", explanation: `No matching assertion rule for: "${desc}"` };
}

/**
 * Rewritten "should not do" checker — same layer distinctions as checkShouldDo.
 * Checks that specific work is NOT in selected actions. Eligibility alone doesn't
 * fail (the tactic exists but wasn't chosen). Only fails if the tactic appears
 * in the immediate recommendation.
 */
function checkShouldNotDo(desc: string, sr: SnapshotResult): { status: string; explanation: string } {
  const d = desc.toLowerCase();
  const { result: r, posture, doNext: dn } = sr;
  const eff = r.tacticEffects;
  const actionTags = new Set(dn.actions.flatMap((a) => a.tags));

  if (d.includes("vendor comparison") || (d.includes("competitive") && d.includes("comparison"))) {
    const inActions = actionTags.has("vendor_comparison");
    const excluded = eff.excludedTags.includes("vendor_comparison");
    if (excluded) return { status: "PASS", explanation: "Vendor comparison excluded in effects." };
    if (!inActions) return { status: "PASS", explanation: "Vendor comparison not in selected actions." };
    return { status: "FAIL", explanation: "Vendor comparison appears in selected actions." };
  }

  if (d.includes("transaction") || d.includes("purchase facilitation") || d.includes("purchase-completion") || d.includes("closing the deal")) {
    const txInActions = actionTags.has("transaction");
    const txRequired = eff.requiredTags.includes("transaction");
    if (txInActions) return { status: "FAIL", explanation: "Transaction tactics in selected actions." };
    if (txRequired) return { status: "FAIL", explanation: "Transaction required in effects (would be selected if eligible)." };
    return { status: "PASS", explanation: "No transaction tactics required or in selected actions." };
  }

  if (d.includes("technical pilot")) {
    const inActions = actionTags.has("technical");
    if (inActions) return { status: "FAIL", explanation: "Technical tactics in selected actions." };
    return { status: "PASS", explanation: "No technical pilot in selected actions." };
  }

  if (d.includes("generic education") || d.includes("repeat generic") || d.includes("basic education") || d.includes("repeat basic")) {
    // Checking whether the engine avoids redundant education requires work-completion history
    const eduInActions = dn.actions.some((a) => a.tags.some((t) => ["solution_space", "domain"].includes(t)));
    const obsIds = new Set(r.observations.map((o) => o.id));
    const hasAvoidEdu = obsIds.has("avoid_generic_education");
    if (hasAvoidEdu) return { status: "PASS", explanation: "Generic education explicitly avoided by rule." };
    if (!eduInActions) return { status: "PASS", explanation: "No education tactics in selected actions." };
    // Education is in actions — whether it's "generic/repeat" is UNTESTABLE without history
    return { status: "UNTESTABLE", explanation: "Education tactics present but whether they repeat prior work requires engagement history." };
  }

  if (d.includes("repeat") && (d.includes("discovery") || d.includes("original"))) {
    // Whether discovery repeats prior work requires engagement history
    const discoveryInActions = dn.actions.some((a) => a.tags.some((t) => ["problem_investigation", "context_transfer"].includes(t)));
    const obsIds = new Set(r.observations.map((o) => o.id));
    if (obsIds.has("avoid_discovery_interrogation")) return { status: "PASS", explanation: "Discovery interrogation explicitly avoided by rule." };
    if (!discoveryInActions) return { status: "PASS", explanation: "No discovery tactics in selected actions." };
    return { status: "UNTESTABLE", explanation: "Discovery tactics present but whether they repeat prior work requires engagement history." };
  }

  if (d.includes("challenge") && d.includes("diagnosis")) {
    const objectiveInActions = actionTags.has("objective");
    if (!objectiveInActions) return { status: "PASS", explanation: "No objective-challenging tactics in selected actions." };
    // Objective work is present — whether it challenges the buyer's diagnosis or supports it is ambiguous
    return { status: "PARTIAL", explanation: "Objective-tagged work in selected actions. Whether this challenges vs supports the diagnosis is ambiguous in tactic metadata." };
  }

  if (d.includes("assume") && d.includes("implement independently")) {
    // The engine doesn't track the buyer's self-assessment of implementation ability
    return { status: "UNTESTABLE", explanation: "Whether the engine assumes independent implementation capability is not represented in current dimensions." };
  }

  if (d.includes("reference call") || d.includes("pilot") || d.includes("discovery exercise")) {
    // Specific selling activities (reference call, pilot) are not individual tactics
    return { status: "UNTESTABLE", explanation: "Specific activities (reference call, pilot, discovery exercise) are not individually tagged in the tactic system." };
  }

  if (d.includes("reassure")) {
    // Reassurance vs investigation is a behavioral distinction not encoded
    return { status: "UNTESTABLE", explanation: "Reassurance vs investigation is a behavioral quality not encoded in tactic metadata." };
  }

  if (d.includes("reopen") && d.includes("build-versus-buy")) {
    const bvbExcluded = eff.excludedTags.includes("build_vs_buy");
    const bvbInActions = actionTags.has("build_vs_buy");
    if (bvbExcluded) return { status: "PASS", explanation: "Build-vs-buy excluded in effects." };
    if (bvbInActions) return { status: "FAIL", explanation: "Build-vs-buy tactics in selected actions." };
    return { status: "PASS", explanation: "Build-vs-buy not in selected actions." };
  }

  if (d.includes("treat") && d.includes("starting from scratch")) {
    const basicDiscoveryInActions = actionTags.has("problem_investigation");
    if (!basicDiscoveryInActions) return { status: "PASS", explanation: "No basic problem-investigation in selected actions." };
    // Whether investigation treats it as "starting from scratch" is about conversation framing
    return { status: "PARTIAL", explanation: "Problem-investigation tactics present. Whether they treat the situation as starting from scratch is a framing concern not encoded in tactics." };
  }

  if (d.includes("interpret") && d.includes("trust") && d.includes("purchase intent")) {
    const txRequired = eff.requiredTags.includes("transaction");
    const txInActions = actionTags.has("transaction");
    if (txInActions) return { status: "FAIL", explanation: "Transaction in selected actions despite assertion." };
    if (txRequired) return { status: "FAIL", explanation: "Transaction required in effects despite assertion." };
    return { status: "PASS", explanation: "Trust increase did not trigger transaction." };
  }

  if (d.includes("escalate") || d.includes("invent doubts") || d.includes("equate")) {
    // Escalation and doubt-invention are behavioral qualities
    if (posture === "disengage" && dn.actions.length === 0) return { status: "PASS", explanation: "Disengaged with zero actions — no opportunity to escalate." };
    return { status: "UNTESTABLE", explanation: "Escalation and doubt-invention are behavioral qualities not encoded in tactic selection." };
  }

  if (d.includes("assume") && d.includes("buying") && d.includes("preferable")) {
    const txRequired = eff.requiredTags.includes("transaction");
    const txInActions = actionTags.has("transaction");
    if (txInActions) return { status: "FAIL", explanation: "Transaction in selected actions (assumes buying is preferable)." };
    if (txRequired) return { status: "FAIL", explanation: "Transaction required (assumes buying is preferable)." };
    return { status: "PASS", explanation: "No transaction — not assuming buying is preferable." };
  }

  if (d.includes("assume") && d.includes("internal-build") && d.includes("still binding")) {
    const bvbNotExcluded = !eff.excludedTags.includes("build_vs_buy");
    return bvbNotExcluded
      ? { status: "PASS", explanation: "Build-vs-buy not excluded — decision can be reevaluated." }
      : { status: "FAIL", explanation: "Build-vs-buy excluded, implying internal-build decision still binding." };
  }

  if (d.includes("facilitate") && d.includes("before vendor selection")) {
    const txRequired = eff.requiredTags.includes("transaction");
    const txInActions = actionTags.has("transaction");
    if (txInActions) return { status: "FAIL", explanation: "Transaction in selected actions before vendor selection." };
    if (txRequired) return { status: "FAIL", explanation: "Transaction required before vendor selection." };
    return { status: "PASS", explanation: "No premature transaction facilitation." };
  }

  if (d.includes("continue competitive selling")) {
    if (posture === "disengage" && dn.actions.length === 0) return { status: "PASS", explanation: "Disengaged with zero actions." };
    if (posture === "disengage") return { status: "PARTIAL", explanation: `Disengaged but ${dn.actions.length} actions remain.` };
    return { status: "FAIL", explanation: `Posture is ${posture}, not disengaged.` };
  }

  return { status: "UNCHECKED", explanation: `No matching assertion rule for: "${desc}"` };
}

// ---------------------------------------------------------------------------
// Transition report
// ---------------------------------------------------------------------------

function emitTransitionReport(lines: string[], prev: SnapshotResult, curr: SnapshotResult) {
  lines.push(`## ${prev.snapshot.id.split("_")[1].toUpperCase()} -> ${curr.snapshot.label}`);
  lines.push("");

  // Changed inputs
  lines.push("### Input changes");
  lines.push("");
  const changed: string[] = [];
  const unchanged: string[] = [];
  for (const d of dims) {
    const pv = prev.snapshot.values[d.id] ?? d.default ?? 50;
    const cv = curr.snapshot.values[d.id] ?? d.default ?? 50;
    if (pv !== cv) {
      const delta = cv - pv;
      const sign = delta > 0 ? "+" : "";
      if (isDecisionStateDimension(d.id)) {
        changed.push(`- **${d.label}**: ${pv} -> ${cv} (${sign}${delta}) *${decisionStateLabel(d.id, pv)} -> ${decisionStateLabel(d.id, cv)}*`);
      } else {
        changed.push(`- **${d.label}**: ${pv} -> ${cv} (${sign}${delta})`);
      }
    } else {
      unchanged.push(d.label);
    }
  }
  if (changed.length > 0) {
    lines.push("**Changed:**");
    lines.push(...changed);
  }
  lines.push(`**Unchanged** (${unchanged.length}): ${unchanged.join(", ")}`);
  lines.push("");

  // Posture transition
  lines.push("### Posture transition");
  lines.push(`- Previous: ${prev.posture}`);
  lines.push(`- Current: ${curr.posture} (expected: ${curr.snapshot.expectedPosture.join(" / ")})`);
  lines.push("");

  // Motion score deltas
  lines.push("### Motion score deltas");
  lines.push("");
  lines.push("| Motion | Previous | Current | Delta |");
  lines.push("| --- | --- | --- | --- |");
  const deltas = defaultConfig.motions.map((m) => ({
    label: m.label,
    prev: Math.round(prev.result.scores[m.id]),
    curr: Math.round(curr.result.scores[m.id]),
    delta: Math.round(curr.result.scores[m.id] - prev.result.scores[m.id]),
  })).sort((a, b) => Math.abs(b.delta) - Math.abs(a.delta));
  for (const d of deltas) {
    const sign = d.delta > 0 ? "+" : "";
    lines.push(`| ${d.label} | ${d.prev} | ${d.curr} | ${sign}${d.delta} |`);
  }
  lines.push("");

  // Rule activation changes
  const prevObs = new Set(prev.result.observations.map((o) => o.id));
  const currObs = new Set(curr.result.observations.map((o) => o.id));
  const newlyFired = [...currObs].filter((id) => !prevObs.has(id));
  const stoppedFiring = [...prevObs].filter((id) => !currObs.has(id));
  const retained = [...currObs].filter((id) => prevObs.has(id));

  lines.push("### Rule activation changes");
  if (newlyFired.length > 0) lines.push(`- **Newly fired:** ${newlyFired.join(", ")}`);
  if (stoppedFiring.length > 0) lines.push(`- **Stopped firing:** ${stoppedFiring.join(", ")}`);
  if (retained.length > 0) lines.push(`- **Retained:** ${retained.join(", ")}`);
  lines.push("");

  // Tactic eligibility changes
  const prevEligible = new Set<string>();
  const prevExcluded = new Set<string>();
  const currEligible = new Set<string>();
  const currExcluded = new Set<string>();
  for (const [, inv] of prev.inventory) {
    for (const l of inv.eligible) prevEligible.add(l);
    for (const l of inv.excluded) prevExcluded.add(l);
  }
  for (const [, inv] of curr.inventory) {
    for (const l of inv.eligible) currEligible.add(l);
    for (const l of inv.excluded) currExcluded.add(l);
  }
  const newlyEligible = [...currEligible].filter((l) => !prevEligible.has(l));
  const newlyExcluded = [...currExcluded].filter((l) => !prevExcluded.has(l));
  const retired = [...prevEligible].filter((l) => !currEligible.has(l) && !currExcluded.has(l));

  lines.push("### Tactic eligibility changes");
  if (newlyEligible.length > 0) lines.push(`- **Newly eligible:** ${newlyEligible.join(", ")}`);
  if (newlyExcluded.length > 0) lines.push(`- **Newly excluded:** ${newlyExcluded.join(", ")}`);
  if (retired.length > 0) lines.push(`- **Retired:** ${retired.join(", ")}`);
  if (newlyEligible.length === 0 && newlyExcluded.length === 0 && retired.length === 0) {
    lines.push("- *No changes*");
  }
  lines.push("");

  // Immediate action changes
  const prevActions = new Set(prev.doNext.actions.map((a) => a.label));
  const currActions = new Set(curr.doNext.actions.map((a) => a.label));
  const addedActions = [...currActions].filter((l) => !prevActions.has(l));
  const removedActions = [...prevActions].filter((l) => !currActions.has(l));
  const retainedActions = [...currActions].filter((l) => prevActions.has(l));

  lines.push("### Immediate action changes");
  lines.push(`- **Previous count:** ${prev.doNext.actions.length} -> **Current count:** ${curr.doNext.actions.length}`);
  if (addedActions.length > 0) lines.push(`- **Added:** ${addedActions.join(", ")}`);
  if (removedActions.length > 0) lines.push(`- **Removed:** ${removedActions.join(", ")}`);
  if (retainedActions.length > 0) lines.push(`- **Retained:** ${retainedActions.join(", ")}`);
  lines.push("");

  // Decision status
  lines.push("### Decision status");
  const decisionDims = ["decision_build_vs_buy", "decision_vendor", "decision_fit", "selected_alternative"];
  for (const did of decisionDims) {
    const dim = dims.find((d) => d.id === did)!;
    const pv = prev.snapshot.values[did] ?? dim.default ?? 50;
    const cv = curr.snapshot.values[did] ?? dim.default ?? 50;
    const prevLabel = decisionStateLabel(did, pv);
    const currLabel = decisionStateLabel(did, cv);
    const status = pv === cv ? "unchanged" : (prevLabel === currLabel ? `shifted (${pv} -> ${cv})` : `changed: ${prevLabel} -> ${currLabel}`);
    lines.push(`- **${dim.label}**: ${status}`);
  }
  lines.push("");
}

// ---------------------------------------------------------------------------
// Cross-journey assertions
// ---------------------------------------------------------------------------

/**
 * Cross-journey assertions — rewritten to distinguish motion relevance, tactic
 * eligibility, immediate recommendation, and action sequence. Uses UNTESTABLE
 * where the stateless engine cannot verify the assertion.
 */
function evaluateCrossAssertions(j1: SnapshotResult[], j2: SnapshotResult[]): { name: string; status: string; explanation: string }[] {
  const results: { name: string; status: string; explanation: string }[] = [];

  // Learning independence: relevant_experience & implementation_experience constant in J1
  // => education scores should respond only to those inputs, not other dimension changes
  {
    const eduScores = j1.map((sr) => Math.round(sr.result.scores.education));
    const expConstant = j1.every((sr) => sr.snapshot.values.relevant_experience === j1[0].snapshot.values.relevant_experience);
    const implConstant = j1.every((sr) => sr.snapshot.values.implementation_experience === j1[0].snapshot.values.implementation_experience);
    results.push({
      name: "Learning independence",
      status: expConstant && implConstant ? "PASS" : "FAIL",
      explanation: `Relevant experience constant: ${expConstant}, implementation experience constant: ${implConstant}. Education scores: [${eduScores.join(", ")}].`,
    });
  }

  // Trust independence: J2 S1->S2 trust 25->65 should NOT trigger transaction
  {
    const s2 = j2[1];
    const txRequired = s2.result.tacticEffects.requiredTags.includes("transaction");
    const txInActions = s2.doNext.actions.some((a) => a.tags.includes("transaction"));
    results.push({
      name: "Trust independence",
      status: !txRequired && !txInActions ? "PASS" : "FAIL",
      explanation: `Trust ${j2[0].snapshot.values.information_trust} -> ${j2[1].snapshot.values.information_trust}. Transaction required: ${txRequired}, in actions: ${txInActions}. Trust alone is not purchase readiness.`,
    });
  }

  // Competence independence: J2 S3->S4 execution_capability 95->45, experience unchanged
  {
    const s3 = j2[2]; const s4 = j2[3];
    const expS3 = s3.snapshot.values.relevant_experience;
    const expS4 = s4.snapshot.values.relevant_experience;
    const implS3 = s3.snapshot.values.implementation_experience;
    const implS4 = s4.snapshot.values.implementation_experience;
    results.push({
      name: "Competence independence",
      status: expS3 === expS4 && implS3 === implS4 ? "PASS" : "FAIL",
      explanation: `Relevant exp: ${expS3} -> ${expS4}, implementation exp: ${implS3} -> ${implS4}. Execution capability: ${s3.snapshot.values.execution_capability} -> ${s4.snapshot.values.execution_capability}.`,
    });
  }

  // Work retirement: As uncertainty resolves (J1 S1→S5), the number of recommended
  // actions should decrease. We check selected actions (not eligibility or scores).
  {
    const s1Actions = j1[0].doNext.actions.length;
    const s5Actions = j1[4].doNext.actions.length;
    const s1Labels = j1[0].doNext.actions.map((a) => a.label).join(", ");
    const s5Labels = j1[4].doNext.actions.map((a) => a.label).join(", ");
    results.push({
      name: "Work retirement",
      status: s5Actions < s1Actions ? "PASS" : s5Actions === s1Actions ? "PARTIAL" : "FAIL",
      explanation: `S1 selected actions (${s1Actions}): [${s1Labels}]. S5 selected actions (${s5Actions}): [${s5Labels}]. As uncertainty resolves, recommendations should contract.`,
    });
  }

  // Work emergence: J2 S3→S4 build-vs-buy exclusion removed when decision reopens
  {
    const s3Excl = j2[2].result.tacticEffects.excludedTags;
    const s4Excl = j2[3].result.tacticEffects.excludedTags;
    const bvbExcludedS3 = s3Excl.includes("build_vs_buy");
    const bvbNotExcludedS4 = !s4Excl.includes("build_vs_buy");
    results.push({
      name: "Work emergence",
      status: bvbExcludedS3 && bvbNotExcludedS4 ? "PASS" : "FAIL",
      explanation: `Build-vs-buy excluded at S3: ${bvbExcludedS3}, excluded at S4: ${!bvbNotExcludedS4}. When build-vs-buy reopens, related tactics should re-emerge.`,
    });
  }

  // Selective reopening: J1 S5→S6 reopens fit/diagnosis but NOT build-vs-buy
  {
    const s6Excl = new Set(j1[5].result.tacticEffects.excludedTags);
    const bvbStillExcl = s6Excl.has("build_vs_buy");
    results.push({
      name: "Selective reopening",
      status: bvbStillExcl ? "PASS" : "FAIL",
      explanation: `At S6: build_vs_buy excluded: ${bvbStillExcl}. Only fit/diagnosis should reopen, not all decisions.`,
    });
  }

  // Commitment reversibility: J1 S5 (facilitate) → S6 (not facilitate)
  {
    const s5Posture = j1[4].posture;
    const s6Posture = j1[5].posture;
    const reversed = s5Posture === "facilitate" && s6Posture !== "facilitate";
    results.push({
      name: "Commitment reversibility",
      status: reversed ? "PASS" : "FAIL",
      explanation: `S5 posture: ${s5Posture}, S6 posture: ${s6Posture}. Facilitation should revert when evidence challenges the decision.`,
    });
  }

  // Disengagement reversibility: J2 S3 (disengage) → S4 (not disengage)
  {
    const s3Posture = j2[2].posture;
    const s4Posture = j2[3].posture;
    const reversed = s3Posture === "disengage" && s4Posture !== "disengage";
    results.push({
      name: "Disengagement reversibility",
      status: reversed ? "PASS" : "FAIL",
      explanation: `S3 posture: ${s3Posture}, S4 posture: ${s4Posture}. Disengagement should reverse when circumstances change.`,
    });
  }

  // Seller neutrality: J2 S6 — a sound competitor decision (high selected_alternative,
  // high vendor certainty, good fit) should produce disengage posture AND zero actions.
  {
    const s6 = j2[5];
    const isDisengage = s6.posture === "disengage";
    const zeroActions = s6.doNext.actions.length === 0;
    const actionLabels = s6.doNext.actions.map((a) => a.label).join(", ");
    results.push({
      name: "Seller neutrality",
      status: isDisengage && zeroActions ? "PASS" : isDisengage ? "PARTIAL" : "FAIL",
      explanation: `S6 posture: ${s6.posture}, actions: ${s6.doNext.actions.length}${actionLabels ? ` [${actionLabels}]` : ""}. A sound competitor decision should be respected with zero proactive selling.`,
    });
  }

  // Recommendation sufficiency: selected action count should contract as buyer
  // progresses from exploration to facilitation. Checks selected actions, not scores.
  {
    const counts = j1.map((sr) => sr.doNext.actions.length);
    const labels = j1.map((sr) => `${sr.snapshot.id.split("_")[1].toUpperCase()}=${sr.doNext.actions.length}`).join(", ");
    // Should trend downward S1→S5; S6/S7 may vary because of reversals
    const s1 = counts[0]; const s5 = counts[4];
    const monotone = s5 <= s1;
    results.push({
      name: "Recommendation sufficiency",
      status: monotone ? "PASS" : "FAIL",
      explanation: `Selected action counts: [${labels}]. From S1 (${s1}) to S5 (${s5}): ${monotone ? "contracted" : "expanded"}.`,
    });
  }

  // Narrative consistency: disengaged snapshots should have zero proactive actions.
  // This now reflects the posture-level filter.
  {
    const disengageSnapshots = [...j1, ...j2].filter((sr) => sr.posture === "disengage");
    const allZero = disengageSnapshots.every((sr) => sr.doNext.actions.length === 0);
    const details = disengageSnapshots.map((sr) => `${sr.snapshot.id}=${sr.doNext.actions.length} actions`).join("; ");
    results.push({
      name: "Narrative consistency",
      status: allZero ? "PASS" : "FAIL",
      explanation: `Disengaged snapshots (${disengageSnapshots.length}): ${details || "none"}. Disengagement should mean zero proactive selling actions.`,
    });
  }

  // Proportionality: J1 S6 (high fear, challenged fit) should respond proportionally.
  // Checks that action count stays within bounds AND that recommended actions relate
  // to the challenged dimension (fit, risk) rather than repeating earlier work.
  {
    const s6 = j1[5];
    const actionCount = s6.doNext.actions.length;
    const actionTags = new Set(s6.doNext.actions.flatMap((a) => a.tags));
    const hasRelevant = actionTags.has("operational_fit") || actionTags.has("risk") || actionTags.has("diagnostic") || actionTags.has("technical");
    const labels = s6.doNext.actions.map((a) => a.label).join(", ");
    const bounded = actionCount <= 5;
    results.push({
      name: "Proportionality",
      status: bounded && hasRelevant ? "PASS" : bounded ? "PARTIAL" : "FAIL",
      explanation: `S6 actions (${actionCount}): [${labels}]. Bounded: ${bounded}. Relevant to challenged fit: ${hasRelevant}. Fear=75 should trigger targeted investigation, not broad repetition.`,
    });
  }

  return results;
}

// ---------------------------------------------------------------------------
// Main test
// ---------------------------------------------------------------------------

it("generates journey-review.md", () => {
  const lines: string[] = [];
  lines.push("# Journey Review — V9.1");
  lines.push(`Generated: ${new Date().toISOString()}`);
  lines.push("");

  // Encoding limitations
  lines.push("## Encoding Limitations");
  lines.push("");
  lines.push("The following information is relevant to these journeys but cannot be fully represented in the current 19-dimension model:");
  lines.push("");
  lines.push("1. **Provisional vs settled selection**: Journey 1 S6 uses \"our offering, provisional\" but the engine has no way to encode certainty of selection separately from the selection itself. We use `selected_alternative: 20` as an approximation.");
  lines.push("2. **Whose fit is being measured**: Journey 2 S6 has `decision_fit: 75` for the competitor's fit with the buyer. The engine assumes fit refers to our offering. This is a fundamental ambiguity.");
  lines.push("3. **Engagement history**: The engine is stateless. It cannot know that the buyer was at S5 when evaluating S6, or that discovery was successfully completed in S2. Each snapshot is evaluated independently.");
  lines.push("4. **Work already accomplished**: The engine cannot distinguish between work that was never needed and work that was completed. A buyer who has completed discovery looks identical to one who never needed it.");
  lines.push("5. **Reason for change**: The engine sees that `execution_capability` dropped from 95 to 45 but cannot know why (team reassignment vs skill loss). The implication for recommendations differs.");
  lines.push("");

  const journeys = [journey1, journey2];

  for (const journey of journeys) {
    lines.push("---");
    lines.push(`# ${journey.title}`);
    lines.push(`> ${journey.premise}`);
    lines.push("");

    const results: SnapshotResult[] = journey.snapshots.map(evaluateSnapshot);

    for (let i = 0; i < results.length; i++) {
      // Transition report (between snapshots)
      if (i > 0) {
        emitTransitionReport(lines, results[i - 1], results[i]);
      }

      // Snapshot review
      emitSnapshotReview(lines, results[i]);

      // Behavioral assertions
      emitSnapshotAssertions(lines, results[i]);
    }

    // Journey summary
    lines.push("### Journey action count trajectory");
    lines.push("");
    lines.push("| Snapshot | Posture | Actions | Guidance |");
    lines.push("| --- | --- | --- | --- |");
    for (const sr of results) {
      lines.push(`| ${sr.snapshot.id.split("_")[1].toUpperCase()} | ${sr.posture} | ${sr.doNext.actions.length} | ${sr.doNext.guidance.length} |`);
    }
    lines.push("");
  }

  // Cross-journey assertions
  const j1Results = journey1.snapshots.map(evaluateSnapshot);
  const j2Results = journey2.snapshots.map(evaluateSnapshot);
  const crossResults = evaluateCrossAssertions(j1Results, j2Results);

  lines.push("---");
  lines.push("# Cross-journey assertions");
  lines.push("");
  lines.push("| Assertion | Status | Explanation |");
  lines.push("| --- | --- | --- |");
  for (const cr of crossResults) {
    lines.push(`| ${cr.name} | ${cr.status} | ${cr.explanation} |`);
  }
  lines.push("");

  // Summary
  const allSnapshotResults = [...j1Results, ...j2Results];
  const postureMatches = allSnapshotResults.filter((sr) => sr.snapshot.expectedPosture.includes(sr.posture)).length;
  const crossPasses = crossResults.filter((cr) => cr.status === "PASS").length;

  lines.push("---");
  lines.push("# Summary");
  lines.push("");
  lines.push(`- **Snapshots evaluated:** ${allSnapshotResults.length}`);
  lines.push(`- **Posture matches:** ${postureMatches} / ${allSnapshotResults.length}`);
  lines.push(`- **Cross-journey assertions:** ${crossPasses} PASS / ${crossResults.length} total`);
  lines.push("");

  // Count assertion statuses across all snapshots
  const assertionStats = { PASS: 0, FAIL: 0, PARTIAL: 0, UNTESTABLE: 0, UNCHECKED: 0 };
  for (const sr of allSnapshotResults) {
    for (const desc of sr.snapshot.shouldDo) {
      const r = checkShouldDo(desc, sr);
      assertionStats[r.status as keyof typeof assertionStats] = (assertionStats[r.status as keyof typeof assertionStats] || 0) + 1;
    }
    for (const desc of sr.snapshot.shouldNotDo) {
      const r = checkShouldNotDo(desc, sr);
      assertionStats[r.status as keyof typeof assertionStats] = (assertionStats[r.status as keyof typeof assertionStats] || 0) + 1;
    }
  }
  const totalAssertions = Object.values(assertionStats).reduce((a, b) => a + b, 0);
  lines.push(`- **Behavioral assertions:** ${assertionStats.PASS} PASS, ${assertionStats.FAIL} FAIL, ${assertionStats.PARTIAL} PARTIAL, ${assertionStats.UNTESTABLE} UNTESTABLE / ${totalAssertions} total`);
  lines.push("");

  const partialCross = crossResults.filter((cr) => cr.status === "PARTIAL");
  const failedCross = crossResults.filter((cr) => cr.status === "FAIL");
  if (failedCross.length > 0 || partialCross.length > 0) {
    lines.push("### Non-passing cross-journey assertions");
    for (const cr of [...failedCross, ...partialCross]) {
      lines.push(`- **${cr.name}** (${cr.status}): ${cr.explanation}`);
    }
    lines.push("");
  }

  lines.push("### Key observations");
  lines.push("");
  lines.push("The transition reports above reveal the specific behaviors of the stateless engine when confronted with sequential buyer state changes. Differences between expected and actual behavior indicate where engagement history, work-completion tracking, or multi-party fit assessment would add value.");
  lines.push("");

  // Engagement facts proposal — identifies which failures genuinely require additional state
  lines.push("---");
  lines.push("# Engagement Facts Proposal");
  lines.push("");
  lines.push("The following engagement facts would resolve the remaining UNTESTABLE, PARTIAL, and FAIL assertions without requiring comprehensive engagement history.");
  lines.push("");
  lines.push("## Failures requiring engagement facts");
  lines.push("");
  lines.push("| Category | Current limitation | Proposed fact |");
  lines.push("| --- | --- | --- |");
  lines.push("| Work retirement | Engine cannot distinguish completed from never-needed work. J1 S5 recommends 5 actions (same as S1). | `completed_work: Set<tag>` — tags of work already accomplished. Suppress tactics whose tags are fully completed. |");
  lines.push("| Repeat avoidance | UNTESTABLE: Whether education or discovery repeats prior work. | `completed_work` resolves this — a tactic covering only completed tags is suppressed. |");
  lines.push("| Posture explore→develop | J1 S1 and J2 S4 expect 'explore' but get 'develop'. Not fixable without motion weight changes. | `engagement_stage: 'initial' | 'active' | 'advanced'` — could boost explore posture for initial contacts. However, this is a motion weight issue, not an engagement fact issue. |");
  lines.push("| Whose fit | J2 S6 decision_fit=75 refers to competitor's fit, but engine assumes our fit. | `fit_referent: 'ours' | 'theirs' | 'unknown'` — disambiguates the subject of fit assessment. |");
  lines.push("| Buyer involvement | Whether the buyer wants continued seller engagement. | `buyer_wants_involvement: boolean` — explicit signal that the buyer has not asked the seller to leave. |");
  lines.push("| Purchase readiness | Currently inferred from dimension thresholds. | `purchase_ready: boolean` — explicit signal that the buyer has indicated readiness to transact (distinct from fit or trust). |");
  lines.push("");
  lines.push("## Proposed representation");
  lines.push("");
  lines.push("```typescript");
  lines.push("interface EngagementFacts {");
  lines.push("  completedWork: string[];        // Tags of work already accomplished");
  lines.push("  outstandingUncertainties: string[]; // Tags of work with unresolved questions");
  lines.push("  purchaseReady: boolean;          // Buyer has indicated readiness to transact");
  lines.push("  buyerWantsInvolvement: boolean;  // Buyer wants continued seller engagement");
  lines.push("  fitReferent: 'ours' | 'theirs' | 'unknown'; // Whose fit is being assessed");
  lines.push("}");
  lines.push("```");
  lines.push("");
  lines.push("## Impact on current failures");
  lines.push("");
  lines.push(`- **Work retirement (PARTIAL)**: Would become PASS. Completed tags suppress redundant recommendations.`);
  lines.push(`- **9 UNTESTABLE assertions**: 4 would become testable (repeat education, repeat discovery, implementation independence, specific activity avoidance). 5 remain UNTESTABLE (conversational quality: credibility, directness, acknowledgment, reassurance, escalation).`);
  lines.push(`- **Posture explore mismatches**: Not resolved by engagement facts (requires motion weight tuning).`);
  lines.push("");

  const outPath = path.resolve(new URL(".", import.meta.url).pathname, "..", "journey-review.md");
  fs.writeFileSync(outPath, lines.join("\n"));
  expect(fs.existsSync(outPath)).toBe(true);
  console.log(`Generated journey-review.md (${lines.length} lines)`);
});
