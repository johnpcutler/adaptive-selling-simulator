import { describe, expect, it } from "vitest";
import {
  applyCurve,
  checkScenarios,
  compareModels,
  conditionActivation,
  defaultProfile,
  evaluate,
  rankMotions,
  registerCurve,
  sensitivity,
  type ModelConfig,
} from "@adaptive-selling/model-engine";
import { defaultConfig } from "../config";

/** A tiny model used to test mechanics independent of the default theory. */
const tiny = (): ModelConfig => ({
  meta: { name: "tiny", version: "0" },
  categories: [{ id: "c", label: "C" }],
  dimensions: [
    { id: "a", label: "A", category: "c", description: "", low: "", high: "" },
    { id: "b", label: "B", category: "c", description: "", low: "", high: "" },
  ],
  motions: [
    { id: "m1", label: "M1", purpose: "", baseline: 50 },
    { id: "m2", label: "M2", purpose: "", baseline: 50 },
    { id: "m3", label: "M3", purpose: "", baseline: 10 },
  ],
  influences: [
    { dimension: "a", motion: "m1", weight: 20 },
    { dimension: "b", motion: "m2", weight: -40 },
  ],
  interactions: [],
  interpretations: { rules: [] },
});

describe("deterministic scoring", () => {
  it("returns identical results for identical input", () => {
    const profile = { objective_clarity: 77, diagnostic_accuracy: 12 };
    expect(evaluate(defaultConfig, profile)).toEqual(evaluate(defaultConfig, profile));
  });

  it("scores a neutral buyer at the configured baselines", () => {
    const { scores } = evaluate(defaultConfig, defaultProfile(defaultConfig));
    for (const m of defaultConfig.motions) expect(scores[m.id]).toBeCloseTo(m.baseline, 6);
  });

  it("fills in missing dimensions with defaults and ignores unknown keys", () => {
    const r = evaluate(defaultConfig, { nonsense: 5 } as never);
    expect(r.profile.objective_clarity).toBe(50);
    expect("nonsense" in r.profile).toBe(false);
  });
});

describe("score boundaries", () => {
  it("bounds every score to 0–100 at every extreme", { timeout: 15_000 }, () => {
    const ids = defaultConfig.dimensions.map((d) => d.id);
    const total = 1 << ids.length;
    // With 18 dimensions exhaustive 2^18 is too slow; sample up to 50 000 random masks plus all-0 and all-1.
    const maxIter = Math.min(total, 50_000);
    const seen = new Set<number>();
    seen.add(0);
    seen.add(total - 1);
    while (seen.size < maxIter) seen.add(Math.floor(Math.random() * total));
    for (const mask of seen) {
      const profile = Object.fromEntries(ids.map((id, i) => [id, mask & (1 << i) ? 100 : 0]));
      const { scores } = evaluate(defaultConfig, profile);
      for (const s of Object.values(scores)) {
        expect(s).toBeGreaterThanOrEqual(0);
        expect(s).toBeLessThanOrEqual(100);
      }
    }
  });

  it("clamps out-of-range inputs and records the unbounded raw score", () => {
    const cfg = tiny();
    const r = evaluate(cfg, { a: 1000, b: -50 });
    expect(r.profile).toEqual({ a: 100, b: 0 });
    expect(r.breakdown.m2.raw).toBe(90);
    expect(r.scores.m2).toBe(90);
    cfg.motions[0].baseline = 95;
    expect(evaluate(cfg, { a: 100 }).breakdown.m1.raw).toBe(115);
    expect(evaluate(cfg, { a: 100 }).scores.m1).toBe(100);
  });
});

describe("direct influences", () => {
  it("adds weight × centred signal to the baseline", () => {
    const r = evaluate(tiny(), { a: 100, b: 100 });
    expect(r.scores.m1).toBe(70);
    expect(r.scores.m2).toBe(10);
    expect(evaluate(tiny(), { a: 0, b: 50 }).scores.m1).toBe(30);
    expect(evaluate(tiny(), { a: 75 }).scores.m1).toBe(60);
  });

  it("explains each score in terms of its contributions", () => {
    const r = evaluate(tiny(), { a: 100, b: 100 });
    expect(r.breakdown.m1.direct).toHaveLength(1);
    expect(r.breakdown.m1.direct[0]).toMatchObject({ dimension: "a", weight: 20, contribution: 20 });
    const b = r.breakdown.m1;
    expect(b.baseline + b.direct.reduce((s, d) => s + d.contribution, 0)).toBeCloseTo(b.raw);
  });

  it("supports nonlinear curves", () => {
    expect(applyCurve(100, { type: "power", exponent: 2 })).toBe(1);
    expect(applyCurve(75, { type: "power", exponent: 2 })).toBeCloseTo(0.25);
    expect(applyCurve(25, { type: "power", exponent: 2 })).toBeCloseTo(-0.25);
    expect(applyCurve(60, { type: "threshold", at: 70 })).toBe(0);
    expect(applyCurve(85, { type: "threshold", at: 70 })).toBeCloseTo(0.5);
    expect(applyCurve(15, { type: "threshold", at: 30, direction: "below" })).toBeCloseTo(0.5);
    const cfg = tiny();
    cfg.influences[0].curve = { type: "threshold", at: 80 };
    expect(evaluate(cfg, { a: 70 }).scores.m1).toBe(50);
    expect(evaluate(cfg, { a: 100 }).scores.m1).toBe(70);
  });

  it("allows registering new curves without engine changes", () => {
    registerCurve("always_half", () => 0.5);
    const cfg = tiny();
    cfg.influences[0].curve = { type: "always_half" };
    expect(evaluate(cfg, { a: 0 }).scores.m1).toBe(60);
  });
});

describe("interaction effects", () => {
  it("applies points scaled by activation", () => {
    const cfg = tiny();
    cfg.interactions.push({
      id: "x",
      label: "X",
      when: [
        { dimension: "a", op: "gte", value: 70 },
        { dimension: "b", op: "lte", value: 30 },
      ],
      effects: [{ motion: "m3", points: 40 }],
    });
    expect(evaluate(cfg, { a: 80, b: 20 }).scores.m3).toBe(50);
    // Fully inactive
    expect(evaluate(cfg, { a: 80, b: 50 }).scores.m3).toBe(10);
    // Partially active: min(1, 0.5) → half the points
    const partial = evaluate(cfg, { a: 80, b: 37.5 });
    expect(partial.scores.m3).toBeCloseTo(30);
    expect(partial.breakdown.m3.interactions[0]).toMatchObject({ id: "x", activation: 0.5, contribution: 20 });
  });

  it("captures dynamics a weighted average cannot: confident-but-misguided needs more reframing than either factor alone", () => {
    const base = { problem_clarity: 50, diagnostic_accuracy: 50 };
    const r = (v: Record<string, number>) => evaluate(defaultConfig, { ...base, ...v }).scores.reframing;
    const both = r({ problem_clarity: 90, diagnostic_accuracy: 10 });
    const lowAccuracyOnly = r({ problem_clarity: 50, diagnostic_accuracy: 10 });
    const highClarityOnly = r({ problem_clarity: 90, diagnostic_accuracy: 50 });
    expect(both).toBeGreaterThan(lowAccuracyOnly);
    expect(both).toBeGreaterThan(highClarityOnly);
    expect(both - lowAccuracyOnly).toBeGreaterThan(30);
  });

  it("raises discovery when objective is clear but the problem is not", () => {
    const withIx = evaluate(defaultConfig, { objective_clarity: 90, problem_clarity: 10 });
    const ix = withIx.breakdown.discovery.interactions.find((i) => i.id === "clear_objective_unclear_problem");
    expect(ix?.activation).toBe(1);
  });

  it("increases differentiation when execution capability and implementation experience are both high", () => {
    const both = evaluate(defaultConfig, { execution_capability: 90, implementation_experience: 90 });
    expect(both.breakdown.differentiation.interactions.some((i) => i.id === "can_build_and_has_built")).toBe(true);
  });

  it("computes fuzzy condition activation", () => {
    const p = { a: 55 };
    expect(conditionActivation({ dimension: "a", op: "gte", value: 70 }, p)).toBe(0);
    expect(conditionActivation({ dimension: "a", op: "gte", value: 60 }, p)).toBeCloseTo(2 / 3);
    expect(conditionActivation({ dimension: "a", op: "lte", value: 40, ramp: 30 }, p)).toBeCloseTo(0.5);
    expect(conditionActivation({ dimension: "missing", op: "gte", value: 0 }, p)).toBe(0);
  });
});

describe("conditional influences", () => {
  const cond = () => {
    const cfg = tiny();
    cfg.influences[0] = { dimension: "a", motion: "m1", weight: 20, when: [{ dimension: "b", op: "gte", value: 50 }] };
    return cfg;
  };

  it("applies fully when the conditions hold and not at all when they don't", () => {
    expect(evaluate(cond(), { a: 100, b: 80 }).scores.m1).toBe(70);
    expect(evaluate(cond(), { a: 100, b: 10 }).scores.m1).toBe(50);
  });

  it("applies in proportion in between, and records the activation in the breakdown", () => {
    const r = evaluate(cond(), { a: 100, b: 42.5 });
    expect(r.breakdown.m1.direct[0].activation).toBeCloseTo(0.5);
    expect(r.scores.m1).toBeCloseTo(60);
  });

  it("leaves unconditional influences at activation 1", () => {
    expect(evaluate(tiny(), { a: 100 }).breakdown.m1.direct[0].activation).toBe(1);
  });

  it("makes diagnostic accuracy irrelevant to reframing when the buyer has no diagnosis", () => {
    const reframing = (v: Record<string, number>) => evaluate(defaultConfig, v).scores.reframing;
    // No diagnosis (low problem clarity): accuracy cannot change anything.
    expect(reframing({ problem_clarity: 10, diagnostic_accuracy: 0 })).toBeCloseTo(
      reframing({ problem_clarity: 10, diagnostic_accuracy: 100 }),
    );
    // With a diagnosis it matters a great deal.
    expect(reframing({ problem_clarity: 60, diagnostic_accuracy: 0 }) - reframing({ problem_clarity: 60, diagnostic_accuracy: 100 })).toBeGreaterThan(50);
  });

  it("keeps a neutral buyer at baseline", () => {
    const { scores } = evaluate(defaultConfig);
    for (const m of defaultConfig.motions) expect(scores[m.id]).toBeCloseTo(m.baseline, 6);
  });
});

describe("belief versus reality: the objective stage", () => {
  const score = (v: Record<string, number>, motion: string) => evaluate(defaultConfig, v).scores[motion];

  it("responds to a clear objective that may be the wrong one, not to clarity alone", () => {
    const clearWrong = score({ objective_clarity: 90, objective_soundness: 15 }, "reframing");
    const clearRight = score({ objective_clarity: 90, objective_soundness: 85 }, "reframing");
    const vagueWrong = score({ objective_clarity: 15, objective_soundness: 15 }, "reframing");
    expect(clearWrong - clearRight).toBeGreaterThanOrEqual(30);
    expect(clearWrong - vagueWrong).toBeGreaterThanOrEqual(30);
  });

  it("calls for more discovery, not less, when a clear objective is probably misplaced", () => {
    const discovery = (v: Record<string, number>) => score(v, "discovery");
    expect(discovery({ objective_clarity: 90, objective_soundness: 15 })).toBeGreaterThan(discovery({}));
    expect(discovery({ objective_clarity: 90, objective_soundness: 85 })).toBeLessThan(discovery({}));
  });

  it("fires the matching observations", () => {
    const ids = evaluate(defaultConfig, { objective_clarity: 90, objective_soundness: 15 }).observations.map((o) => o.id);
    expect(ids).toContain("emph_test_objective");
  });
});

describe("belief versus reality", () => {
  const score = (v: Record<string, number>, motion: string) => evaluate(defaultConfig, v).scores[motion];

  it("responds to the gap between conviction and ability, not to conviction alone", () => {
    const sure = { solution_conviction: 90 };
    const cannotEvaluate = score({ ...sure, solution_evaluation: 20 }, "reframing");
    const canEvaluate = score({ ...sure, solution_evaluation: 80 }, "reframing");
    const unsureCannotEvaluate = score({ solution_conviction: 20, solution_evaluation: 20 }, "reframing");
    expect(cannotEvaluate - canEvaluate).toBeGreaterThanOrEqual(25);
    expect(cannotEvaluate - unsureCannotEvaluate).toBeGreaterThanOrEqual(25);
  });

  it("fires the matching observation for a certain buyer who cannot evaluate", () => {
    const ids = (v: Record<string, number>) => evaluate(defaultConfig, v).observations.map((o) => o.id);
    expect(ids({ solution_conviction: 90, solution_evaluation: 20 })).toContain("emph_test_chosen_solution");
  });
});

describe("scenario evaluation", () => {
  it("ranks motions by score", () => {
    const { scores } = evaluate(defaultConfig, { diagnostic_accuracy: 0, problem_clarity: 100 });
    expect(rankMotions(defaultConfig, scores)[0]).toBe("reframing");
  });

  it("sweeps a dimension for sensitivity analysis", () => {
    const points = sensitivity(defaultConfig, defaultProfile(defaultConfig), "diagnostic_accuracy", 11);
    expect(points).toHaveLength(11);
    expect(points[0].value).toBe(0);
    expect(points[10].value).toBe(100);
    expect(points[0].scores.reframing).toBeGreaterThan(points[10].scores.reframing);
  });

  it("compares two model configurations against the same buyer", () => {
    const b = structuredClone(defaultConfig);
    b.motions.find((m) => m.id === "education")!.baseline = 60;
    const cmp = compareModels(defaultConfig, b, defaultProfile(defaultConfig));
    expect(cmp.find((c) => c.motion === "education")!.delta).toBeCloseTo(20);
    expect(cmp.find((c) => c.motion === "discovery")!.delta).toBe(0);
  });

  it("is deterministic across a dimension grid (no NaNs)", () => {
    for (const v of [0, 17, 50, 83, 100]) {
      const { scores } = evaluate(defaultConfig, Object.fromEntries(defaultConfig.dimensions.map((d) => [d.id, v])));
      for (const s of Object.values(scores)) expect(Number.isNaN(s)).toBe(false);
    }
  });
});

describe("model plausibility (practitioner-facing, separate from correctness)", () => {
  it("the default model reproduces the expected emphasis of every named scenario", async () => {
    const { scenarios } = await import("../scenarios");
    const checks = checkScenarios(defaultConfig, scenarios, 3);
    const failures = checks.filter((c) => !c.passed).map((c) => `${c.scenario.name}: missing ${c.missing.join(", ")}`);
    expect(failures).toEqual([]);
  });
});

describe("situation and decision dimensions", () => {
  const score = (v: Record<string, number>, motion: string) => evaluate(defaultConfig, v).scores[motion];
  const ids = (v: Record<string, number>) => evaluate(defaultConfig, v).observations.map((o) => o.id);

  it("a new kind of purchase calls for education and less differentiation than a routine rebuy", () => {
    expect(score({ purchase_novelty: 90 }, "education") - score({ purchase_novelty: 10 }, "education")).toBeGreaterThanOrEqual(25);
    expect(score({ purchase_novelty: 10 }, "differentiation") - score({ purchase_novelty: 90 }, "differentiation")).toBeGreaterThanOrEqual(15);
  });

  it("a fearful buyer needs risk taken out, and pressure to change backfires", () => {
    const calm = { decision_anxiety: 10 };
    const afraid = { decision_anxiety: 90 };
    expect(score(afraid, "derisking") - score(calm, "derisking")).toBeGreaterThanOrEqual(40);
    expect(score(afraid, "validation") - score(calm, "validation")).toBeGreaterThanOrEqual(15);
    expect(score(calm, "reframing") - score(afraid, "reframing")).toBeGreaterThanOrEqual(2);
    expect(ids(afraid)).toContain("emph_take_risk_off_table");
    expect(ids(afraid)).toContain("avoid_pressure_on_afraid_buyer");
  });

  it("fear on top of high stakes is worse than either alone", () => {
    const both = evaluate(defaultConfig, { stakes: 85, decision_anxiety: 85 }).breakdown.validation.interactions.find((i) => i.id === "high_stakes_and_afraid");
    const onlyStakes = evaluate(defaultConfig, { stakes: 85 }).breakdown.validation.interactions.find((i) => i.id === "high_stakes_and_afraid");
    expect(both?.activation).toBe(1);
    expect(onlyStakes?.activation ?? 0).toBeLessThan(0.5);
  });

  it("a divided group raises discovery and education, and triggers consensus guidance", () => {
    const aligned = { group_alignment: 90, stakes: 75 };
    const divided = { group_alignment: 10, stakes: 75 };
    expect(score(divided, "discovery") - score(aligned, "discovery")).toBeGreaterThanOrEqual(25);
    expect(score(divided, "alignment") - score(aligned, "alignment")).toBeGreaterThanOrEqual(40);
    expect(ids(divided)).toContain("emph_build_group_consensus");
    expect(ids(aligned)).not.toContain("emph_build_group_consensus");
  });

  it("distrust holds reframing back even when the diagnosis looks wrong", () => {
    const misguided = { problem_clarity: 80, diagnostic_accuracy: 20, relevant_experience: 70 };
    const trusting = score({ ...misguided, information_trust: 85 }, "reframing");
    const skeptical = score({ ...misguided, information_trust: 15 }, "reframing");
    expect(trusting - skeptical).toBeGreaterThanOrEqual(30);
    expect(ids({ ...misguided, information_trust: 15 })).toContain("emph_verifiable_evidence");
  });

  it("leaves a buyer with all of the new dimensions at neutral unchanged", () => {
    const base = defaultProfile(defaultConfig);
    expect(evaluate(defaultConfig, base).observations).toEqual([]);
  });
});
