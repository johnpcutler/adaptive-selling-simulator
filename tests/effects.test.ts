import { describe, expect, it } from "vitest";
import { evaluate, rankMotions, activeTactics, collectEffects } from "@adaptive-selling/model-engine";
import { defaultConfig } from "../config";
import { scenarios } from "../scenarios";

describe("tactic-tag consistency", () => {
  it("when a rule requires a tag, at least one tactic with that tag appears in some motion", () => {
    for (const s of scenarios) {
      const r = evaluate(defaultConfig, s.values);
      const effects = r.tacticEffects;
      if (effects.requiredTags.length === 0) continue;
      
      const required = new Set(effects.requiredTags);
      const foundTags = new Set<string>();
      
      for (const m of defaultConfig.motions) {
        const { tactics } = activeTactics(m, r.scores[m.id], effects);
        for (const t of tactics) {
          for (const tag of (t.tags ?? [])) {
            if (required.has(tag)) foundTags.add(tag);
          }
        }
      }
      
      for (const tag of effects.requiredTags) {
        expect(foundTags.has(tag), `${s.id}: required tag "${tag}" not found in any active tactic`).toBe(true);
      }
    }
  });

  it("emphasized tags appear before deprioritized tags in tactic ordering", () => {
    for (const s of scenarios) {
      const r = evaluate(defaultConfig, s.values);
      const effects = r.tacticEffects;
      if (effects.emphasizedTags.length === 0 || effects.deprioritizedTags.length === 0) continue;
      
      const emph = new Set(effects.emphasizedTags);
      const depr = new Set(effects.deprioritizedTags);
      
      for (const m of defaultConfig.motions) {
        const { tactics } = activeTactics(m, r.scores[m.id], effects);
        if (tactics.length < 2) continue;
        
        let lastEmphIdx = -1;
        let firstDeprIdx = tactics.length;
        
        for (let i = 0; i < tactics.length; i++) {
          const tags = tactics[i].tags ?? [];
          if (tags.some(t => emph.has(t))) lastEmphIdx = Math.max(lastEmphIdx, i);
          if (tags.some(t => depr.has(t))) firstDeprIdx = Math.min(firstDeprIdx, i);
        }
        
        if (lastEmphIdx >= 0 && firstDeprIdx < tactics.length) {
          expect(lastEmphIdx, `${s.id}/${m.id}: emphasized should precede deprioritized`).toBeLessThanOrEqual(firstDeprIdx);
        }
      }
    }
  });
  
  it("matched pair: trust B now increases validation instead of decreasing it", () => {
    const skeptical = scenarios.find(s => s.id === "pair_trust_low_eval_low_trust")!;
    const trusting = scenarios.find(s => s.id === "pair_trust_low_eval_high_trust")!;
    const rSkep = evaluate(defaultConfig, skeptical.values);
    const rTrust = evaluate(defaultConfig, trusting.values);
    expect(rTrust.scores.validation).toBeGreaterThan(rSkep.scores.validation);
  });
  
  it("matched pair: high-stakes fearless buyer gets objective_risk tactics", () => {
    const s = scenarios.find(x => x.id === "pair_high_stakes_same_buyer")!;
    const r = evaluate(defaultConfig, s.values);
    const effects = r.tacticEffects;
    expect(effects.requiredTags).toContain("objective_risk");
    
    const derisking = defaultConfig.motions.find(m => m.id === "derisking")!;
    const { tactics } = activeTactics(derisking, r.scores.derisking, effects);
    expect(tactics.some(t => t.tags?.includes("objective_risk"))).toBe(true);
  });
});
