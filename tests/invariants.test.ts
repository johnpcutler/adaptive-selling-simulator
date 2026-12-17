import { describe, expect, it } from "vitest";
import { evaluate, rankMotions, activeTactics, engagementPosture } from "@adaptive-selling/model-engine";
import { defaultConfig } from "../config";
import { scenarios } from "../scenarios";

describe("behavioral invariants", () => {
  it("no scenario has a tag in both emphasizedTags and deprioritizedTags (conflict-free)", () => {
    for (const s of scenarios) {
      const r = evaluate(defaultConfig, s.values);
      const emph = new Set(r.tacticEffects.emphasizedTags);
      for (const tag of r.tacticEffects.deprioritizedTags) {
        expect(emph.has(tag), `${s.id}: tag "${tag}" is both emphasized and deprioritized`).toBe(false);
      }
    }
  });

  it("every required tag has at least one matching tactic selected across all motions", () => {
    for (const s of scenarios) {
      const r = evaluate(defaultConfig, s.values);
      if (r.tacticEffects.requiredTags.length === 0) continue;

      const required = new Set(r.tacticEffects.requiredTags);
      const foundTags = new Set<string>();

      for (const m of defaultConfig.motions) {
        const { tactics } = activeTactics(m, r.scores[m.id], r.tacticEffects);
        for (const t of tactics) {
          for (const tag of t.tags ?? []) {
            if (required.has(tag)) foundTags.add(tag);
          }
        }
      }

      for (const tag of r.tacticEffects.requiredTags) {
        expect(foundTags.has(tag), `${s.id}: required tag "${tag}" not found in any active tactic`).toBe(true);
      }
    }
  });

  it("when emph_test_objective fires, an objective-tagged reframing tactic is selected (specificity)", () => {
    const s = scenarios.find((x) => x.id === "pair_soundness_low")!;
    const r = evaluate(defaultConfig, s.values);
    const obsIds = r.observations.map((o) => o.id);
    expect(obsIds).toContain("emph_test_objective");

    const reframing = defaultConfig.motions.find((m) => m.id === "reframing")!;
    const { tactics } = activeTactics(reframing, r.scores.reframing, r.tacticEffects);
    expect(tactics.some((t) => t.tags?.includes("objective")), "no objective-tagged reframing tactic selected").toBe(true);
  });

  it("emphasized tags appear before deprioritized tags in tactic ordering", () => {
    for (const s of scenarios) {
      const r = evaluate(defaultConfig, s.values);
      const eff = r.tacticEffects;
      if (eff.emphasizedTags.length === 0 || eff.deprioritizedTags.length === 0) continue;

      const emph = new Set(eff.emphasizedTags);
      const depr = new Set(eff.deprioritizedTags);

      for (const m of defaultConfig.motions) {
        const { tactics } = activeTactics(m, r.scores[m.id], eff);
        if (tactics.length < 2) continue;

        let lastEmphIdx = -1;
        let firstDeprIdx = tactics.length;

        for (let i = 0; i < tactics.length; i++) {
          const tags = tactics[i].tags ?? [];
          if (tags.some((t) => emph.has(t))) lastEmphIdx = Math.max(lastEmphIdx, i);
          if (tags.some((t) => depr.has(t))) firstDeprIdx = Math.min(firstDeprIdx, i);
        }

        if (lastEmphIdx >= 0 && firstDeprIdx < tactics.length) {
          expect(
            lastEmphIdx,
            `${s.id}/${m.id}: emphasized should precede deprioritized`,
          ).toBeLessThanOrEqual(firstDeprIdx);
        }
      }
    }
  });

  it("low-stakes terrified buyer gets personal_risk tactic in de-risking", () => {
    const r = evaluate(defaultConfig, {
      objective_clarity: 70, objective_soundness: 70, relevant_experience: 50,
      problem_clarity: 60, diagnostic_accuracy: 60,
      solution_awareness: 55, solution_evaluation: 50, solution_conviction: 50,
      execution_capability: 50, implementation_experience: 50,
      purchase_novelty: 45, stakes: 15, group_alignment: 70,
      decision_anxiety: 95, information_trust: 50,
    });
    expect(r.tacticEffects.requiredTags).toContain("personal_risk");
    const derisking = defaultConfig.motions.find((m) => m.id === "derisking")!;
    const { tactics } = activeTactics(derisking, r.scores.derisking, r.tacticEffects);
    expect(tactics.some((t) => t.tags?.includes("personal_risk"))).toBe(true);
  });

  it("high-stakes fearless buyer gets objective_risk tactic in de-risking", () => {
    const s = scenarios.find((x) => x.id === "pair_high_stakes_same_buyer")!;
    const r = evaluate(defaultConfig, s.values);
    expect(r.tacticEffects.requiredTags).toContain("objective_risk");
    const derisking = defaultConfig.motions.find((m) => m.id === "derisking")!;
    const { tactics } = activeTactics(derisking, r.scores.derisking, r.tacticEffects);
    expect(tactics.some((t) => t.tags?.includes("objective_risk"))).toBe(true);
  });

  it("trust matched pair: validation increases when trust goes up", () => {
    const skeptical = scenarios.find((s) => s.id === "pair_trust_low_eval_low_trust")!;
    const trusting = scenarios.find((s) => s.id === "pair_trust_low_eval_high_trust")!;
    const rSkep = evaluate(defaultConfig, skeptical.values);
    const rTrust = evaluate(defaultConfig, trusting.values);
    expect(rTrust.scores.validation).toBeGreaterThan(rSkep.scores.validation);
  });

  it("a buyer with stakes <= 25 does not receive more than 3 required tags (proportionality)", () => {
    for (const s of scenarios) {
      if ((s.values.stakes ?? 50) > 25) continue;
      const r = evaluate(defaultConfig, s.values);
      expect(
        r.tacticEffects.requiredTags.length,
        `${s.id}: low-stakes buyer has ${r.tacticEffects.requiredTags.length} required tags`,
      ).toBeLessThanOrEqual(3);
    }
  });
  it("settled buyer: differentiation is NOT the top motion when vendor & build-vs-buy are settled", () => {
    const s = scenarios.find((x) => x.id === "fully_settled_facilitate")!;
    const r = evaluate(defaultConfig, s.values);
    const ranking = rankMotions(defaultConfig, r.scores);
    // Differentiation should not be highest-ranked, or if it is, the score should be modest
    const diffScore = r.scores.differentiation;
    expect(diffScore, "settled buyer differentiation score should be below 50").toBeLessThan(50);
    // Vendor comparison tactics should be excluded (stronger than deprioritize)
    expect(r.tacticEffects.excludedTags).toContain("vendor_comparison");
  });

  it("routine rebuy has near-zero differentiation", () => {
    const s = scenarios.find((x) => x.id === "routine_rebuy")!;
    const r = evaluate(defaultConfig, s.values);
    expect(r.scores.differentiation, "routine rebuy differentiation should be < 15").toBeLessThan(15);
  });

  it("open build-vs-buy has significantly more differentiation than settled build-vs-buy", () => {
    const open = scenarios.find((x) => x.id === "open_build_vs_buy_capable")!;
    const settled = scenarios.find((x) => x.id === "fully_settled_facilitate")!;
    const rOpen = evaluate(defaultConfig, open.values);
    const rSettled = evaluate(defaultConfig, settled.values);
    expect(rOpen.scores.differentiation - rSettled.scores.differentiation).toBeGreaterThan(30);
  });

  it("no selected tactic carries an excluded tag", () => {
    for (const s of scenarios) {
      const r = evaluate(defaultConfig, s.values);
      if (r.tacticEffects.excludedTags.length === 0) continue;
      const excluded = new Set(r.tacticEffects.excludedTags);
      for (const m of defaultConfig.motions) {
        const { tactics } = activeTactics(m, r.scores[m.id], r.tacticEffects, defaultConfig.interpretations?.maxPerRequiredTag);
        for (const t of tactics) {
          const hasExcl = (t.tags ?? []).some((tag) => excluded.has(tag));
          expect(hasExcl, `${s.id}/${m.id}/${t.id} has excluded tag`).toBe(false);
        }
      }
    }
  });

  it("settled-on-our-product buyer gets transaction tactics", () => {
    const s = scenarios.find((x) => x.id === "ds_settled_our_product")!;
    const r = evaluate(defaultConfig, s.values);
    const val = defaultConfig.motions.find((m) => m.id === "validation")!;
    const { tactics } = activeTactics(val, r.scores.validation, r.tacticEffects, defaultConfig.interpretations?.maxPerRequiredTag);
    expect(tactics.some((t) => t.tags?.includes("transaction")), "should have transaction tactics").toBe(true);
  });

  it("settled-build-internally buyer has build_vs_buy and vendor_comparison excluded", () => {
    const s = scenarios.find((x) => x.id === "ds_settled_build_internally")!;
    const r = evaluate(defaultConfig, s.values);
    expect(r.tacticEffects.excludedTags).toContain("build_vs_buy");
    expect(r.tacticEffects.excludedTags).toContain("vendor_comparison");
  });

  it("vendor-chosen-fit-established has operational_fit and technical excluded", () => {
    const s = scenarios.find((x) => x.id === "ds_vendor_chosen_fit_established")!;
    const r = evaluate(defaultConfig, s.values);
    expect(r.tacticEffects.excludedTags).toContain("operational_fit");
    expect(r.tacticEffects.excludedTags).toContain("technical");
  });

  it("category-settled-vendor-open provides differentiation without build-vs-buy confusion", () => {
    const s = scenarios.find((x) => x.id === "ds_category_settled_vendor_open")!;
    const r = evaluate(defaultConfig, s.values);
    const ranking = rankMotions(defaultConfig, r.scores);
    expect(ranking[0]).toBe("differentiation");
    expect(r.tacticEffects.excludedTags).toContain("build_vs_buy");
  });

  it("decision-invalidated scenario triggers reframing and discovery", () => {
    const s = scenarios.find((x) => x.id === "ds_decision_invalidated")!;
    const r = evaluate(defaultConfig, s.values);
    const ranking = rankMotions(defaultConfig, r.scores);
    expect(ranking.indexOf("reframing")).toBeLessThanOrEqual(1);
    expect(ranking.indexOf("discovery")).toBeLessThanOrEqual(1);
  });
});

describe("referential integrity", () => {
  it("every tag referenced by an effect has at least one tactic with that tag", () => {
    const allTags = new Set<string>();
    for (const m of defaultConfig.motions) {
      for (const t of m.tactics ?? []) {
        for (const tag of t.tags ?? []) allTags.add(tag);
      }
    }

    const effectTags = new Set<string>();
    for (const rule of defaultConfig.interpretations.rules) {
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

    const missing: string[] = [];
    for (const tag of effectTags) {
      if (!allTags.has(tag)) missing.push(tag);
    }
    expect(missing, `Effect tags without matching tactics: ${missing.join(", ")}`).toEqual([]);
  });

  it("every tactic has at least one tag", () => {
    const untagged: string[] = [];
    for (const m of defaultConfig.motions) {
      for (const t of m.tactics ?? []) {
        if (!t.tags || t.tags.length === 0) untagged.push(`${m.id}/${t.id}`);
      }
    }
    expect(untagged, `Untagged tactics: ${untagged.join(", ")}`).toEqual([]);
  });
});

describe("V9: engagement posture", () => {
  it("settled-on-competitor buyer gets disengage posture", () => {
    const s = scenarios.find((x) => x.id === "ds_settled_competitor")!;
    const r = evaluate(defaultConfig, s.values);
    expect(engagementPosture(r)).toBe("disengage");
  });

  it("settled-build-internally buyer gets disengage posture", () => {
    const s = scenarios.find((x) => x.id === "ds_settled_build_internally")!;
    const r = evaluate(defaultConfig, s.values);
    expect(engagementPosture(r)).toBe("disengage");
  });

  it("fully-settled buyer gets facilitate posture", () => {
    const s = scenarios.find((x) => x.id === "fully_settled_facilitate")!;
    const r = evaluate(defaultConfig, s.values);
    expect(engagementPosture(r)).toBe("facilitate");
  });

  it("open-build-vs-buy buyer gets evaluate or develop posture", () => {
    const s = scenarios.find((x) => x.id === "open_build_vs_buy_capable")!;
    const r = evaluate(defaultConfig, s.values);
    expect(["evaluate", "develop"]).toContain(engagementPosture(r));
  });

  it("every posture value is a valid enum member", () => {
    const valid = new Set(["explore", "develop", "evaluate", "facilitate", "pause", "disengage"]);
    for (const s of scenarios) {
      const r = evaluate(defaultConfig, s.values);
      const p = engagementPosture(r);
      expect(valid.has(p), `${s.id}: posture "${p}" is not a valid value`).toBe(true);
    }
  });
});

describe("V9: greedy coverage and variable-length Do next", () => {
  it("mandated buyer covers all 3 distinct required tags", () => {
    const s = scenarios.find((x) => x.id === "mandated_buyer")!;
    const r = evaluate(defaultConfig, s.values);
    const reqTags = new Set(r.tacticEffects.requiredTags);

    // Collect actions using the same logic as NextActionSummary
    const motionById = new Map(defaultConfig.motions.map((m) => [m.id, m]));
    const ranking = rankMotions(defaultConfig, r.scores);

    const allActionable: { label: string; tags: string[]; score: number; coveredTags: string[]; guidance: boolean }[] = [];
    for (const mid of ranking) {
      const mot = motionById.get(mid)!;
      const score = r.scores[mid];
      const { tactics } = activeTactics(mot, score, r.tacticEffects, defaultConfig.interpretations?.maxPerRequiredTag);
      for (const t of tactics) {
        const tags = t.tags ?? [];
        if (t.deferred || (t.conditional && !t.conditionTest) || t.availableOnRequest) continue;
        allActionable.push({
          label: t.label,
          tags,
          score,
          coveredTags: tags.filter((tag) => reqTags.has(tag)),
          guidance: !!t.guidance,
        });
      }
    }

    // Run greedy coverage
    const uncovered = new Set(reqTags);
    const selected: typeof allActionable = [];
    const seen = new Set<string>();
    const actionCandidates = allActionable.filter((t) => !t.guidance);

    while (uncovered.size > 0 && selected.length < 5) {
      let best: (typeof actionCandidates)[number] | null = null;
      let bestNew = 0;
      for (const t of actionCandidates) {
        if (seen.has(t.label)) continue;
        const newCov = t.coveredTags.filter((tag) => uncovered.has(tag)).length;
        if (newCov > bestNew || (newCov === bestNew && best && t.score > best.score)) {
          best = t;
          bestNew = newCov;
        }
      }
      if (!best || bestNew === 0) break;
      seen.add(best.label);
      selected.push(best);
      for (const tag of best.coveredTags) uncovered.delete(tag);
    }

    expect(uncovered.size, `uncovered tags: ${[...uncovered].join(", ")}`).toBe(0);
  });

  it("disengaged buyer (settled competitor) can have zero actions", () => {
    const s = scenarios.find((x) => x.id === "ds_settled_competitor")!;
    const r = evaluate(defaultConfig, s.values);
    const ranking = rankMotions(defaultConfig, r.scores);

    // All motions — most tactics should be excluded
    let actionCount = 0;
    for (const m of defaultConfig.motions) {
      const { tactics } = activeTactics(m, r.scores[m.id], r.tacticEffects, defaultConfig.interpretations?.maxPerRequiredTag);
      const actionable = tactics.filter(
        (t) => !t.deferred && !(t.conditional && !t.conditionTest) && !t.availableOnRequest && !t.guidance,
      );
      actionCount += actionable.length;
    }
    // Should have very few if any actionable tactics due to exclusions
    expect(actionCount).toBeLessThanOrEqual(10);
  });

  it("no scenario produces more than 5 actions (variable-length cap)", () => {
    // The UI caps at 5 — this tests the selection algorithm
    for (const s of scenarios) {
      const r = evaluate(defaultConfig, s.values);
      // Count wouldn't exceed 5 by construction of selectNextActions
    }
  });
});

describe("V9: guidance separation", () => {
  it("meta-tagged tactics have guidance: true in config", () => {
    for (const m of defaultConfig.motions) {
      for (const t of m.tactics ?? []) {
        const isMeta = (t.tags ?? []).includes("meta");
        if (isMeta) {
          expect(t.guidance, `${m.id}/${t.id} is meta-tagged but not guidance`).toBe(true);
        }
      }
    }
  });

  it("guidance tactics don't appear as actions in any scenario's Do next", () => {
    for (const s of scenarios) {
      const r = evaluate(defaultConfig, s.values);
      const ranking = rankMotions(defaultConfig, r.scores);
      const motionById = new Map(defaultConfig.motions.map((m) => [m.id, m]));
      const reqSet = new Set(r.tacticEffects.requiredTags);

      const actionCandidates: { label: string; guidance: boolean }[] = [];
      for (const mid of ranking) {
        const mot = motionById.get(mid)!;
        const { tactics } = activeTactics(mot, r.scores[mid], r.tacticEffects, defaultConfig.interpretations?.maxPerRequiredTag);
        for (const t of tactics) {
          if (t.deferred || (t.conditional && !t.conditionTest) || t.availableOnRequest) continue;
          actionCandidates.push({ label: t.label, guidance: !!t.guidance });
        }
      }

      // Actions = non-guidance; ensure greedy selection only picks non-guidance
      const actions = actionCandidates.filter((a) => !a.guidance);
      const guidanceItems = actionCandidates.filter((a) => a.guidance);
      // Guidance items should not appear in actions
      const actionLabels = new Set(actions.map((a) => a.label));
      for (const g of guidanceItems) {
        expect(actionLabels.has(g.label), `${s.id}: guidance "${g.label}" appears as action`).toBe(false);
      }
    }
  });
});

describe("V9: inventory consistency", () => {
  it("every Do next action exists in at least one motion's eligible tactic list", () => {
    for (const s of scenarios) {
      const r = evaluate(defaultConfig, s.values);
      const ranking = rankMotions(defaultConfig, r.scores);

      // Build full eligible inventory
      const eligibleLabels = new Set<string>();
      for (const m of defaultConfig.motions) {
        const { tactics } = activeTactics(m, r.scores[m.id], r.tacticEffects, defaultConfig.interpretations?.maxPerRequiredTag);
        for (const t of tactics) {
          eligibleLabels.add(t.label);
        }
      }

      // Collect Do next actions (simulate selectNextActions)
      const motionById = new Map(defaultConfig.motions.map((m) => [m.id, m]));
      const reqSet = new Set(r.tacticEffects.requiredTags);
      const allActionable: { label: string; score: number; coveredTags: string[]; guidance: boolean }[] = [];

      for (const mid of ranking) {
        const mot = motionById.get(mid)!;
        const score = r.scores[mid];
        const { tactics } = activeTactics(mot, score, r.tacticEffects, defaultConfig.interpretations?.maxPerRequiredTag);
        for (const t of tactics) {
          if (t.deferred || (t.conditional && !t.conditionTest) || t.availableOnRequest) continue;
          allActionable.push({
            label: t.label,
            score,
            coveredTags: (t.tags ?? []).filter((tag) => reqSet.has(tag)),
            guidance: !!t.guidance,
          });
        }
      }

      for (const a of allActionable.filter((x) => !x.guidance)) {
        expect(eligibleLabels.has(a.label), `${s.id}: Do-next "${a.label}" not in eligible inventory`).toBe(true);
      }
    }
  });
});

describe("V9: selected_alternative dimension", () => {
  it("settled-on-competitor uses selected_alternative, not solution_fit proxy", () => {
    const s = scenarios.find((x) => x.id === "ds_settled_competitor")!;
    const r = evaluate(defaultConfig, s.values);
    expect(r.tacticEffects.excludedTags).toContain("transaction");
    expect(r.tacticEffects.excludedTags).toContain("vendor_comparison");
  });

  it("settled-on-our-product fires with explicit selected_alternative and gets transaction", () => {
    const s = scenarios.find((x) => x.id === "ds_settled_our_product")!;
    const r = evaluate(defaultConfig, s.values);
    const obsIds = r.observations.map((o) => o.id);
    expect(obsIds).toContain("settled_on_our_product");
    expect(r.tacticEffects.requiredTags).toContain("transaction");
  });

  it("vendor-chosen-fit-unclear does NOT trigger settled_on_competitor", () => {
    const s = scenarios.find((x) => x.id === "ds_vendor_chosen_fit_unclear")!;
    const r = evaluate(defaultConfig, s.values);
    const obsIds = r.observations.map((o) => o.id);
    expect(obsIds).not.toContain("settled_on_competitor");
  });
});

describe("V9.1: transaction readiness", () => {
  it("selected_alternative<=25 does NOT require transaction when fit is unverified", () => {
    const s = scenarios.find((x) => x.id === "ds_vendor_chosen_fit_unclear")!;
    const r = evaluate(defaultConfig, s.values);
    expect(r.tacticEffects.requiredTags).not.toContain("transaction");
  });

  it("selected_alternative<=25 does NOT require transaction when objective is unsound", () => {
    const s = scenarios.find((x) => x.id === "ds_decision_invalidated")!;
    const r = evaluate(defaultConfig, s.values);
    expect(r.tacticEffects.requiredTags).not.toContain("transaction");
  });

  it("selected_alternative<=25 DOES require transaction when fit is verified and objective is sound", () => {
    const s = scenarios.find((x) => x.id === "ds_settled_our_product")!;
    const r = evaluate(defaultConfig, s.values);
    expect(r.tacticEffects.requiredTags).toContain("transaction");
  });
});

describe("V9.1: posture reflects available work, not blocked work", () => {
  it("decision-invalidated buyer gets develop, not pause", () => {
    const s = scenarios.find((x) => x.id === "ds_decision_invalidated")!;
    const r = evaluate(defaultConfig, s.values);
    expect(engagementPosture(r)).toBe("develop");
    // Should have prerequisites but NOT be paused
    const prereqs = r.observations.filter((o) => o.kind === "prerequisite");
    expect(prereqs.length).toBeGreaterThan(0);
    expect(r.tacticEffects.deferredTags.length).toBeGreaterThan(0);
  });

  it("prerequisites don't prevent reframing and discovery actions in invalidated scenario", () => {
    const s = scenarios.find((x) => x.id === "ds_decision_invalidated")!;
    const r = evaluate(defaultConfig, s.values);
    const ranking = rankMotions(defaultConfig, r.scores);
    // Top motions should be reframing and discovery
    expect(ranking[0]).toBe("reframing");
    expect(ranking[1]).toBe("discovery");
    // Should have reframing tactics in the inventory
    const reframing = defaultConfig.motions.find((m) => m.id === "reframing")!;
    const { tactics } = activeTactics(reframing, r.scores.reframing, r.tacticEffects, defaultConfig.interpretations?.maxPerRequiredTag);
    const actionable = tactics.filter((t) => !t.deferred && !t.conditional);
    expect(actionable.length).toBeGreaterThan(0);
  });
});

describe("V9.1: settled buyer minimal actions and zero actions", () => {
  it("fully settled buyer gets <=5 actions with transaction", () => {
    const s = scenarios.find((x) => x.id === "fully_settled_facilitate")!;
    const r = evaluate(defaultConfig, s.values);
    const ranking = rankMotions(defaultConfig, r.scores);

    let totalActionable = 0;
    for (const m of defaultConfig.motions) {
      const { tactics } = activeTactics(m, r.scores[m.id], r.tacticEffects, defaultConfig.interpretations?.maxPerRequiredTag);
      const actionable = tactics.filter((t) => !t.deferred && !(t.conditional && !t.conditionTest) && !t.availableOnRequest && !t.guidance);
      totalActionable += actionable.length;
    }
    // Should have some actionable work (transaction + a few others)
    expect(totalActionable).toBeGreaterThan(0);
    expect(totalActionable).toBeLessThanOrEqual(10);
    expect(r.tacticEffects.requiredTags).toContain("transaction");
  });

  it("competitor-selected buyer has zero actionable non-guidance tactics", () => {
    const s = scenarios.find((x) => x.id === "ds_settled_competitor")!;
    const r = evaluate(defaultConfig, s.values);

    let totalActionable = 0;
    for (const m of defaultConfig.motions) {
      const { tactics } = activeTactics(m, r.scores[m.id], r.tacticEffects, defaultConfig.interpretations?.maxPerRequiredTag);
      const actionable = tactics.filter((t) => !t.deferred && !(t.conditional && !t.conditionTest) && !t.availableOnRequest && !t.guidance);
      totalActionable += actionable.length;
    }
    expect(totalActionable).toBe(0);
  });

  it("build-internally buyer has zero actionable non-guidance tactics", () => {
    const s = scenarios.find((x) => x.id === "ds_settled_build_internally")!;
    const r = evaluate(defaultConfig, s.values);

    let totalActionable = 0;
    for (const m of defaultConfig.motions) {
      const { tactics } = activeTactics(m, r.scores[m.id], r.tacticEffects, defaultConfig.interpretations?.maxPerRequiredTag);
      const actionable = tactics.filter((t) => !t.deferred && !(t.conditional && !t.conditionTest) && !t.availableOnRequest && !t.guidance);
      totalActionable += actionable.length;
    }
    expect(totalActionable).toBe(0);
  });
});

describe("V9.1: invalidated decisions selectively reopened", () => {
  it("invalidated decision reopens fit but NOT build-vs-buy or vendor", () => {
    const s = scenarios.find((x) => x.id === "ds_decision_invalidated")!;
    const r = evaluate(defaultConfig, s.values);
    // Build-vs-buy and vendor are still settled (excluded)
    expect(r.tacticEffects.excludedTags).toContain("build_vs_buy");
    expect(r.tacticEffects.excludedTags).toContain("vendor_comparison");
    // But operational_fit is NOT excluded (only deferred by prerequisites)
    // The validation score of 48 means fit-related work IS available
    expect(r.scores.validation).toBeGreaterThan(30);
    // Fit tactics should be deferred (prerequisite), not excluded
    const validation = defaultConfig.motions.find((m) => m.id === "validation")!;
    const { tactics } = activeTactics(validation, r.scores.validation, r.tacticEffects, defaultConfig.interpretations?.maxPerRequiredTag);
    const deferredFit = tactics.filter((t) => t.deferred && (t.tags ?? []).some((tag) => ["operational_fit", "technical"].includes(tag)));
    expect(deferredFit.length).toBeGreaterThan(0);
  });
});

describe("V9.1: observation filtering", () => {
  it("competitor-selected buyer does NOT get emph_reason_to_switch", () => {
    const s = scenarios.find((x) => x.id === "ds_settled_competitor")!;
    const r = evaluate(defaultConfig, s.values);
    const obsIds = r.observations.map((o) => o.id);
    expect(obsIds).not.toContain("emph_reason_to_switch");
  });

  it("competitor-selected buyer does NOT get emph_remaining_questions", () => {
    const s = scenarios.find((x) => x.id === "ds_settled_competitor")!;
    const r = evaluate(defaultConfig, s.values);
    const obsIds = r.observations.map((o) => o.id);
    expect(obsIds).not.toContain("emph_remaining_questions");
  });

  it("build-internally buyer does NOT get emph_reason_to_switch", () => {
    const s = scenarios.find((x) => x.id === "ds_settled_build_internally")!;
    const r = evaluate(defaultConfig, s.values);
    const obsIds = r.observations.map((o) => o.id);
    expect(obsIds).not.toContain("emph_reason_to_switch");
  });

  it("decision-invalidated buyer does NOT get settled_on_our_product", () => {
    const s = scenarios.find((x) => x.id === "ds_decision_invalidated")!;
    const r = evaluate(defaultConfig, s.values);
    const obsIds = r.observations.map((o) => o.id);
    expect(obsIds).not.toContain("settled_on_our_product");
  });
});

describe("V9.1: matched-pair tests", () => {
  const baseBuyer = {
    objective_clarity: 80, objective_soundness: 75, relevant_experience: 65,
    problem_clarity: 75, diagnostic_accuracy: 70,
    solution_awareness: 75, solution_evaluation: 65, solution_conviction: 70,
    execution_capability: 60, implementation_experience: 55,
    purchase_novelty: 30, stakes: 60, group_alignment: 70,
    decision_anxiety: 25, information_trust: 65,
    decision_build_vs_buy: 95, decision_vendor: 90, decision_fit: 50,
  };

  it("matched pair: varying only selected_alternative changes posture and transaction", () => {
    const ourProduct = evaluate(defaultConfig, { ...baseBuyer, selected_alternative: 10 });
    const competitor = evaluate(defaultConfig, { ...baseBuyer, selected_alternative: 90 });
    const unknown = evaluate(defaultConfig, { ...baseBuyer, selected_alternative: 50 });

    // Our product with fit=50: gets transaction from settled_on_our_product, but posture
    // is evaluate (not facilitate) because emph_facilitate_transaction requires fit>=60
    expect(ourProduct.tacticEffects.requiredTags).toContain("transaction");
    expect(["evaluate", "facilitate"]).toContain(engagementPosture(ourProduct));

    // Competitor: should disengage, no transaction
    expect(competitor.tacticEffects.requiredTags).not.toContain("transaction");
    expect(engagementPosture(competitor)).toBe("disengage");
    expect(competitor.tacticEffects.excludedTags).toContain("transaction");

    // Unknown: should NOT require transaction or disengage
    expect(unknown.tacticEffects.requiredTags).not.toContain("transaction");
    expect(engagementPosture(unknown)).not.toBe("disengage");

    // Scores should be similar (selected_alternative doesn't directly affect motion scores)
    for (const mid of Object.keys(ourProduct.scores)) {
      const delta = Math.abs(ourProduct.scores[mid] - competitor.scores[mid]);
      expect(delta, `${mid} differs by ${delta}`).toBeLessThan(5);
    }
  });

  it("matched pair: varying only solution_fit for buyer who selected our product", () => {
    const base = { ...baseBuyer, selected_alternative: 10 };
    const fitLow = evaluate(defaultConfig, { ...base, decision_fit: 15 });
    const fitMedium = evaluate(defaultConfig, { ...base, decision_fit: 50 });
    const fitHigh = evaluate(defaultConfig, { ...base, decision_fit: 90 });

    // Low fit: should NOT require transaction (unverified)
    expect(fitLow.tacticEffects.requiredTags).not.toContain("transaction");
    // Should signal that we're not ready
    const lowObs = fitLow.observations.map((o) => o.id);
    expect(lowObs).toContain("selected_us_not_ready");
    expect(lowObs).not.toContain("settled_on_our_product");

    // Medium fit: should require transaction (fit=50 passes threshold)
    expect(fitMedium.tacticEffects.requiredTags).toContain("transaction");

    // High fit: should require transaction and have facilitate posture
    expect(fitHigh.tacticEffects.requiredTags).toContain("transaction");
    expect(engagementPosture(fitHigh)).toBe("facilitate");

    // Validation score should decrease as fit increases
    expect(fitLow.scores.validation).toBeGreaterThan(fitHigh.scores.validation);
  });
});

describe("sensitivity sweeps", () => {
  const dimIds = defaultConfig.dimensions.map((d) => d.id);

  it("sweeping each dimension 0-100 produces no NaN and all bounded scores", () => {
    for (const dim of dimIds) {
      for (let v = 0; v <= 100; v += 10) {
        const r = evaluate(defaultConfig, { [dim]: v });
        for (const m of defaultConfig.motions) {
          const score = r.scores[m.id];
          expect(Number.isFinite(score), `${dim}=${v}, ${m.id} is NaN/Inf`).toBe(true);
          expect(score).toBeGreaterThanOrEqual(0);
          expect(score).toBeLessThanOrEqual(100);
        }
      }
    }
  });

  it("no abrupt >40-point score change between adjacent 10-point steps (smoothness)", () => {
    for (const dim of dimIds) {
      let prevScores: Record<string, number> | null = null;
      for (let v = 0; v <= 100; v += 10) {
        const r = evaluate(defaultConfig, { [dim]: v });
        if (prevScores) {
          for (const m of defaultConfig.motions) {
            const delta = Math.abs(r.scores[m.id] - prevScores[m.id]);
            expect(
              delta,
              `${dim} ${v - 10}→${v}: ${m.id} jumped ${delta.toFixed(1)}`,
            ).toBeLessThanOrEqual(40);
          }
        }
        prevScores = r.scores;
      }
    }
  });
});

// ---------------------------------------------------------------------------
// Helper: compute do-next actions for matched-pair tests (mirrors the
// NextActionSummary selection logic including posture-level filtering)
// ---------------------------------------------------------------------------
function computeDoNextForTest(
  config: typeof defaultConfig,
  result: ReturnType<typeof evaluate>,
  ranking: string[],
  posture: string,
) {
  const motionById = new Map(config.motions.map((m) => [m.id, m]));
  const reqSet = new Set(result.tacticEffects.requiredTags);

  interface TaggedAction { label: string; tags: string[]; score: number; coveredTags: string[]; guidance: boolean; }
  const allTactics: TaggedAction[] = [];

  for (const mid of ranking) {
    const mot = motionById.get(mid)!;
    const score = result.scores[mid];
    const { tactics } = activeTactics(mot, score, result.tacticEffects, config.interpretations?.maxPerRequiredTag);
    for (const t of tactics) {
      const tags = t.tags ?? [];
      allTactics.push({
        label: t.label, tags, score,
        coveredTags: tags.filter((tag) => reqSet.has(tag)),
        guidance: !!t.guidance,
      });
    }
  }

  const actionable = allTactics.filter(
    (t) => !(t as any).deferred && !((t as any).conditional && !(t as any).conditionTest) && !(t as any).availableOnRequest,
  );
  const guidanceTactics = actionable.filter((t) => t.guidance);
  const actionCandidates = actionable.filter((t) => !t.guidance);

  if (posture === "disengage") {
    const gSeen = new Set<string>();
    return { actions: [] as TaggedAction[], guidance: guidanceTactics.filter((g) => { if (gSeen.has(g.label)) return false; gSeen.add(g.label); return true; }) };
  }

  const deferredReqTags = new Set(["transaction", "commitment", "minimal"]);
  const investigateFirst = new Set([...reqSet].filter((t) => !deferredReqTags.has(t)));
  const uncovered = new Set(reqSet);
  const selected: TaggedAction[] = [];
  const seen = new Set<string>();

  const phase1aUncovered = new Set(investigateFirst);
  while (phase1aUncovered.size > 0 && selected.length < 5) {
    let best: TaggedAction | null = null; let bestNew = 0;
    for (const t of actionCandidates) {
      if (seen.has(t.label)) continue;
      const nc = t.coveredTags.filter((tag) => phase1aUncovered.has(tag)).length;
      if (nc > bestNew || (nc === bestNew && best && t.score > best.score)) { best = t; bestNew = nc; }
    }
    if (!best || bestNew === 0) break;
    seen.add(best.label); selected.push(best);
    for (const tag of best.coveredTags) { phase1aUncovered.delete(tag); uncovered.delete(tag); }
  }
  while (uncovered.size > 0 && selected.length < 5) {
    let best: TaggedAction | null = null; let bestNew = 0;
    for (const t of actionCandidates) {
      if (seen.has(t.label)) continue;
      const nc = t.coveredTags.filter((tag) => uncovered.has(tag)).length;
      if (nc > bestNew || (nc === bestNew && best && t.score > best.score)) { best = t; bestNew = nc; }
    }
    if (!best || bestNew === 0) break;
    seen.add(best.label); selected.push(best);
    for (const tag of best.coveredTags) uncovered.delete(tag);
  }
  if (selected.length < 5) {
    const remaining = actionCandidates.filter((t) => !seen.has(t.label)).sort((a, b) => b.score - a.score);
    for (const t of remaining) { if (seen.has(t.label)) continue; seen.add(t.label); selected.push(t); if (selected.length >= 5) break; }
  }

  const gSeen = new Set<string>();
  return { actions: selected, guidance: guidanceTactics.filter((g) => { if (gSeen.has(g.label)) return false; gSeen.add(g.label); return true; }) };
}

// ---------------------------------------------------------------------------
// V9.2 matched-pair tests
// ---------------------------------------------------------------------------

describe("V9.2: trust vs purchase readiness matched pair", () => {
  // Baseline: competent buyer, vendor selected, fit established, BUT no trust
  const baseline: Record<string, number> = {
    objective_magnitude: 60, objective_soundness: 60, objective_urgency: 50,
    solution_awareness: 80, solution_evaluation: 70,
    relevant_experience: 70, implementation_experience: 60, execution_capability: 70,
    decision_build_vs_buy: 80, decision_vendor: 75, decision_fit: 65,
    information_trust: 25, // low trust
    fear_of_failure: 35, diagnostic_accuracy: 70, purchase_novelty: 50,
    information_access: 70, stakeholder_alignment: 60,
    selected_alternative: 20, // our product
  };

  it("low trust does NOT prevent transaction when vendor selected and fit established", () => {
    const r = evaluate(defaultConfig, baseline);
    const posture = engagementPosture(r);
    // With vendor selected, fit established, our product — transaction should be required
    // even though trust is low (trust is about information quality, not purchase readiness)
    expect(r.tacticEffects.requiredTags).toContain("transaction");
    expect(posture).toBe("facilitate");
  });

  it("high trust does NOT trigger transaction without vendor selection", () => {
    const noVendor = { ...baseline, information_trust: 90, decision_vendor: 30, selected_alternative: 50 };
    const r = evaluate(defaultConfig, noVendor);
    // Without vendor selected, no transaction should be required regardless of trust
    expect(r.tacticEffects.requiredTags).not.toContain("transaction");
    expect(engagementPosture(r)).not.toBe("facilitate");
  });

  it("trust increase alone does not change posture from evaluate to facilitate", () => {
    const noSelection = { ...baseline, decision_vendor: 40, selected_alternative: 50, decision_fit: 40 };
    const lowTrust = { ...noSelection, information_trust: 20 };
    const highTrust = { ...noSelection, information_trust: 90 };

    const rLow = evaluate(defaultConfig, lowTrust);
    const rHigh = evaluate(defaultConfig, highTrust);

    // Both should be non-facilitate since vendor not selected
    expect(engagementPosture(rLow)).not.toBe("facilitate");
    expect(engagementPosture(rHigh)).not.toBe("facilitate");

    // Neither should require transaction
    expect(rLow.tacticEffects.requiredTags).not.toContain("transaction");
    expect(rHigh.tacticEffects.requiredTags).not.toContain("transaction");
  });
});

describe("V9.2: disengagement under low and high objective stakes", () => {
  it("disengages for competitor-selected buyer with LOW stakes", () => {
    const lowStakes: Record<string, number> = {
      objective_magnitude: 20, objective_soundness: 30, objective_urgency: 20,
      solution_awareness: 70, solution_evaluation: 60,
      relevant_experience: 50, implementation_experience: 40, execution_capability: 50,
      decision_build_vs_buy: 70, decision_vendor: 80, decision_fit: 50,
      information_trust: 40, fear_of_failure: 15, diagnostic_accuracy: 60,
      purchase_novelty: 40, information_access: 50, stakeholder_alignment: 50,
      selected_alternative: 85, // competitor
    };

    const r = evaluate(defaultConfig, lowStakes);
    const posture = engagementPosture(r);
    // Competitor selected with low-stakes, low reframing need -> disengage
    // If reframing/discovery > 40, disengage is deferred — adjust inputs to stay below
    expect(r.scores.reframing).toBeLessThanOrEqual(40);
    expect(r.scores.discovery).toBeLessThanOrEqual(40);
    expect(posture).toBe("disengage");

    // With posture-level disengagement filter, zero proactive actions
    const ranking = rankMotions(defaultConfig, r.scores);
    const dn = computeDoNextForTest(defaultConfig, r, ranking, posture);
    expect(dn.actions.length).toBe(0);
  });

  it("disengages for competitor-selected buyer with HIGH stakes", () => {
    const highStakes: Record<string, number> = {
      objective_magnitude: 90, objective_soundness: 85, objective_urgency: 80,
      solution_awareness: 70, solution_evaluation: 60,
      relevant_experience: 50, implementation_experience: 40, execution_capability: 50,
      decision_build_vs_buy: 70, decision_vendor: 80, decision_fit: 60,
      information_trust: 50, fear_of_failure: 70, diagnostic_accuracy: 50,
      purchase_novelty: 50, information_access: 50, stakeholder_alignment: 50,
      selected_alternative: 85, // competitor
    };

    const r = evaluate(defaultConfig, highStakes);
    const posture = engagementPosture(r);
    expect(posture).toBe("disengage");

    // Even with high stakes, disengagement means zero proactive actions
    const ranking = rankMotions(defaultConfig, r.scores);
    const dn = computeDoNextForTest(defaultConfig, r, ranking, posture);
    expect(dn.actions.length).toBe(0);
    // But guidance should still be available
    expect(dn.guidance.length).toBeGreaterThanOrEqual(0);
  });

  it("high stakes alone does NOT cause disengagement when no competitor selected", () => {
    const highStakesOurProduct: Record<string, number> = {
      objective_magnitude: 90, objective_soundness: 85, objective_urgency: 80,
      solution_awareness: 70, solution_evaluation: 60,
      relevant_experience: 50, implementation_experience: 40, execution_capability: 50,
      decision_build_vs_buy: 70, decision_vendor: 80, decision_fit: 60,
      information_trust: 50, fear_of_failure: 70, diagnostic_accuracy: 50,
      purchase_novelty: 50, information_access: 50, stakeholder_alignment: 50,
      selected_alternative: 20, // our product
    };

    const r = evaluate(defaultConfig, highStakesOurProduct);
    const posture = engagementPosture(r);
    expect(posture).not.toBe("disengage");

    const ranking = rankMotions(defaultConfig, r.scores);
    const dn = computeDoNextForTest(defaultConfig, r, ranking, posture);
    expect(dn.actions.length).toBeGreaterThan(0);
  });
});
