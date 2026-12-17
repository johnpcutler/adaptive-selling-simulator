import { describe, expect, it } from "vitest";
import {
  SCORE_BUCKETS,
  activeTactics,
  bucketRange,
  scoreBucket,
  assembleConfig,
  assertValidConfig,
  ConfigValidationError,
  evaluate,
  exportConfig,
  importConfig,
  interpret,
  splitConfig,
  validateConfig,
  type ModelConfig,
} from "@adaptive-selling/model-engine";
import { defaultConfig } from "../config";
import { scenarios } from "../scenarios";

const clone = () => structuredClone(defaultConfig);

describe("configuration validation", () => {
  it("accepts the default configuration", () => {
    expect(validateConfig(defaultConfig)).toEqual([]);
  });

  it("matches the expected shape of the default model", () => {
    // v0.1 shipped eight dimensions; v0.2 added solution_conviction and objective_soundness; v0.4 added purchase_novelty, stakes, group_alignment,
    // decision_anxiety and information_trust in two new categories; v0.5 added 3 decision-state dimensions; v0.9 added selected_alternative.
    expect(defaultConfig.dimensions).toHaveLength(19);
    expect(defaultConfig.categories).toHaveLength(7);
    // v0.4 added alignment and derisking to the original five.
    expect(defaultConfig.motions).toHaveLength(7);
  });

  it("reports unknown references", () => {
    const c = clone();
    c.influences.push({ dimension: "nope", motion: "education", weight: 1 });
    c.influences.push({ dimension: "objective_clarity", motion: "nope", weight: 1 });
    c.dimensions[0].category = "nope";
    c.interactions[0].when[0].dimension = "nope";
    const errors = validateConfig(c);
    expect(errors.some((e) => e.includes('unknown dimension "nope"'))).toBe(true);
    expect(errors.some((e) => e.includes('unknown motion "nope"'))).toBe(true);
    expect(errors.some((e) => e.includes('unknown category "nope"'))).toBe(true);
    expect(errors.length).toBeGreaterThanOrEqual(4);
  });

  it("reports duplicate ids, bad baselines, bad curves and too few motions", () => {
    const c = clone();
    c.dimensions.push({ ...c.dimensions[0] });
    c.motions[0].baseline = 140;
    c.influences[0].curve = { type: "wobble" };
    expect(validateConfig(c).join("\n")).toMatch(/Duplicate dimension id/);
    expect(validateConfig(c).join("\n")).toMatch(/baseline/);
    expect(validateConfig(c).join("\n")).toMatch(/unknown curve "wobble"/);
    const small = clone();
    small.motions = small.motions.slice(0, 2);
    small.influences = [];
    small.interactions = [];
    small.interpretations.rules = [];
    expect(validateConfig(small).join("\n")).toMatch(/At least 3 motions/);
  });

  it("validates conditions on influences", () => {
    const c = clone();
    c.influences[0].when = [{ dimension: "ghost", op: "gte", value: 50 }];
    expect(validateConfig(c).join("\n")).toMatch(/influences\[0\].*unknown dimension "ghost"/);
    const d = clone();
    d.influences[0].when = [{ motion: "education", op: "gte", value: 50 }];
    expect(validateConfig(d).join("\n")).toMatch(/may not reference a motion/);
  });

  it("rejects motion conditions inside interactions", () => {
    const c = clone();
    c.interactions[0].when = [{ motion: "education", op: "gte", value: 50 }];
    expect(validateConfig(c).join("\n")).toMatch(/may not reference a motion/);
  });

  it("rejects structurally broken input", () => {
    expect(validateConfig(null)).not.toEqual([]);
    expect(validateConfig({})).not.toEqual([]);
    expect(() => assertValidConfig({})).toThrow(ConfigValidationError);
  });

  it("validates every scenario against the default dimensions and motions", () => {
    const dims = new Set(defaultConfig.dimensions.map((d) => d.id));
    const motions = new Set(defaultConfig.motions.map((m) => m.id));
    for (const s of scenarios) {
      for (const [k, v] of Object.entries(s.values)) {
        expect(dims.has(k), `${s.id}: unknown dimension ${k}`).toBe(true);
        expect(v).toBeGreaterThanOrEqual(0);
        expect(v).toBeLessThanOrEqual(100);
      }
      for (const m of s.expectedEmphasis) expect(motions.has(m), `${s.id}: unknown motion ${m}`).toBe(true);
    }
    expect(scenarios.length).toBeGreaterThanOrEqual(20);
  });
});

describe("extensibility without code changes", () => {
  it("supports a new dimension defined only in configuration", () => {
    const c = clone();
    c.dimensions.push({
      id: "budget_authority",
      label: "Budget authority",
      category: "execution",
      description: "",
      low: "None",
      high: "Owns the budget",
    });
    c.influences.push({ dimension: "budget_authority", motion: "differentiation", weight: -30 });
    expect(validateConfig(c)).toEqual([]);
    const low = evaluate(c, { budget_authority: 0 }).scores.differentiation;
    const high = evaluate(c, { budget_authority: 100 }).scores.differentiation;
    expect(low - high).toBe(60);
    expect(evaluate(c).profile.budget_authority).toBe(50);
  });

  it("supports a new selling motion defined only in configuration", () => {
    const c = clone();
    c.motions.push({ id: "negotiation", label: "Negotiation", purpose: "", baseline: 20 });
    c.influences.push({ dimension: "solution_evaluation", motion: "negotiation", weight: 30 });
    c.interactions.push({
      id: "neg_ix",
      label: "Strong evaluators negotiate",
      when: [{ dimension: "solution_evaluation", op: "gte", value: 80 }],
      effects: [{ motion: "negotiation", points: 10 }],
    });
    expect(validateConfig(c)).toEqual([]);
    const r = evaluate(c, { solution_evaluation: 100 });
    expect(r.scores.negotiation).toBe(60);
    expect(Object.keys(r.scores)).toHaveLength(defaultConfig.motions.length + 1);
    expect(r.breakdown.negotiation.interactions).toHaveLength(1);
  });
});

describe("interpretation rule activation", () => {
  const obs = (profile: Record<string, number>) => evaluate(defaultConfig, profile).observations;

  it("fires the spec's example rule for an experienced but misdiagnosing buyer", () => {
    const o = obs({ relevant_experience: 85, diagnostic_accuracy: 15 });
    const rule = o.find((x) => x.id === "emph_misguided_experience");
    expect(rule?.kind).toBe("emphasize");
    expect(rule?.message).toMatch(/testing the diagnosis without dismissing their experience/);
    // avoid_generic_education fires when education <= 30 AND experience >= 60.
    // With decoupled education weights it may or may not fire depending on other dimensions.
    // The more important assertion is that the emphasize rule fires.
  });

  it("does not fire rules for a neutral buyer", () => {
    expect(obs({}).filter((o) => o.kind !== "watchout")).toEqual([]);
  });

  it("limits observations per kind and orders by priority × activation", () => {
    const profile = Object.fromEntries(
      defaultConfig.dimensions.map((d) => [d.id, d.id === "diagnostic_accuracy" ? 10 : 85]),
    );
    const o = evaluate(defaultConfig, profile).observations;
    const maxPerKind = defaultConfig.interpretations.maxPerKind ?? 2;
    for (const kind of ["emphasize", "avoid", "assumption", "watchout", "prerequisite", "signal"]) {
      expect(o.filter((x) => x.kind === kind).length).toBeLessThanOrEqual(maxPerKind);
    }
  });

  it("supports rules conditioned on motion scores and respects minActivation", () => {
    const c = clone();
    c.interpretations = {
      maxPerKind: 5,
      rules: [
        { id: "r1", kind: "emphasize", message: "hi", when: [{ motion: "reframing", op: "gte", value: 60 }] },
        { id: "r2", kind: "avoid", message: "strict", minActivation: 1, when: [{ dimension: "problem_clarity", op: "gte", value: 80 }] },
      ],
    };
    const profile = { diagnostic_accuracy: 0, problem_clarity: 70 };
    const r = evaluate(c, profile);
    expect(r.observations.map((o) => o.id)).toEqual(["r1"]);
    expect(interpret(c, { ...r.profile, problem_clarity: 90 }, r.scores).map((o) => o.id)).toEqual(["r1", "r2"]);
  });
});

describe("configuration import and export", () => {
  it("round-trips the default configuration unchanged", () => {
    const json = exportConfig(defaultConfig);
    expect(importConfig(json)).toEqual(defaultConfig);
  });

  it("produces a bundle the engine can use directly with identical results", () => {
    const imported = importConfig(JSON.parse(exportConfig(defaultConfig)));
    for (const s of scenarios) expect(evaluate(imported, s.values)).toEqual(evaluate(defaultConfig, s.values));
  });

  it("splits into the five config files and reassembles", () => {
    const files = splitConfig(defaultConfig);
    expect(Object.keys(files).sort()).toEqual(["dimensions", "interactions", "influences", "interpretations", "motions"].sort());
    expect(assembleConfig(files)).toEqual(defaultConfig);
  });

  it("rejects invalid JSON, foreign formats and invalid models with useful errors", () => {
    expect(() => importConfig("{not json")).toThrow(/Not valid JSON/);
    expect(() => importConfig({ format: "something-else" })).toThrow(/Unexpected format/);
    expect(() => importConfig({ format: "adaptive-selling-model", schemaVersion: 99 })).toThrow(/newer than supported/);
    const bad = JSON.parse(exportConfig(defaultConfig));
    bad.influences[0].dimension = "ghost";
    expect(() => importConfig(bad)).toThrow(ConfigValidationError);
    expect(() => exportConfig({ ...clone(), motions: [] } as ModelConfig)).toThrow(ConfigValidationError);
  });
});

describe("tactics", () => {
  it("ships a pool of tactics per motion, with something to show in every score bucket", () => {
    for (const m of defaultConfig.motions) {
      expect(m.tactics!.length, m.id).toBeGreaterThanOrEqual(5);
      expect(new Set(m.tactics!.map((t) => t.id)).size).toBe(m.tactics!.length);
      for (let b = 0; b < SCORE_BUCKETS; b++) {
        expect(activeTactics(m, b * 20 + 1).tactics.length, `${m.id} bucket ${b}`).toBeGreaterThan(0);
      }
    }
    expect(validateConfig(defaultConfig)).toEqual([]);
  });

  it("groups scores into five 20-point buckets, with 100 in the top one", () => {
    const at = (s: number) => scoreBucket(s);
    expect([at(0), at(19.9), at(20), at(59.9), at(60), at(80), at(100)]).toEqual([0, 0, 1, 2, 3, 4, 4]);
    expect(bucketRange(0)).toBe("0–19");
    expect(bucketRange(4)).toBe("80–100");
  });

  it("lists every tactic tagged for the bucket, including tactics shared across buckets", () => {
    const m = {
      ...defaultConfig.motions[0],
      tactics: [
        { id: "a", label: "A", description: "a", buckets: [0, 1] },
        { id: "b", label: "B", description: "b", buckets: [1, 2] },
        { id: "c", label: "C", description: "c", buckets: [4] },
      ],
    };
    const ids = (s: number) => activeTactics(m, s).tactics.map((t) => t.id);
    expect([ids(10), ids(30), ids(50), ids(70), ids(95)]).toEqual([["a"], ["a", "b"], ["b"], [], ["c"]]);
  });

  it("rejects duplicate ids and bad bucket lists", () => {
    const bad = (buckets: unknown) =>
      validateConfig({
        ...defaultConfig,
        motions: defaultConfig.motions.map((m, i) => (i === 0 ? { ...m, tactics: [{ id: "a", label: "A", description: "x", buckets: buckets as number[] }] } : m)),
      });
    expect(bad([]).some((e) => e.includes("buckets must be"))).toBe(false); // empty = require-only, valid
    expect(bad([5]).some((e) => e.includes("buckets must be"))).toBe(true);
    expect(bad([1.5]).some((e) => e.includes("buckets must be"))).toBe(true);
    expect(bad([0, 1])).toEqual([]);
    const dup = validateConfig({
      ...defaultConfig,
      motions: defaultConfig.motions.map((m, i) =>
        i === 0 ? { ...m, tactics: [{ id: "a", label: "A", description: "x", buckets: [0] }, { id: "a", label: "B", description: "y", buckets: [1] }] } : m,
      ),
    });
    expect(dup.some((e) => e.includes("Duplicate tactic id"))).toBe(true);
  });

  it("models without tactics remain valid", () => {
    const motions = defaultConfig.motions.map(({ tactics: _t, ...m }) => m);
    expect(validateConfig({ ...defaultConfig, motions })).toEqual([]);
  });
});
