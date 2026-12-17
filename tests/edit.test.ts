import { describe, expect, it } from "vitest";
import {
  evaluate,
  moveItem,
  removeDimension,
  removeMotion,
  renameDimension,
  renameMotion,
  setInfluence,
  uniqueId,
  validateConfig,
} from "@adaptive-selling/model-engine";
import { defaultConfig } from "../config";
import { scenarios } from "../scenarios";

describe("workbench editing helpers keep the model consistent", () => {
  it("renaming a dimension rewrites every reference and preserves results", () => {
    const next = renameDimension(defaultConfig, "problem_clarity", "problem_articulation");
    expect(validateConfig(next)).toEqual([]);
    const values = Object.fromEntries(
      Object.entries(scenarios[2].values).map(([k, v]) => [k === "problem_clarity" ? "problem_articulation" : k, v]),
    );
    expect(evaluate(next, values).scores).toEqual(evaluate(defaultConfig, scenarios[2].values).scores);
  });

  it("renaming a motion rewrites every reference", () => {
    const next = renameMotion(defaultConfig, "reframing", "challenge");
    expect(validateConfig(next)).toEqual([]);
    expect(JSON.stringify(next)).not.toContain('"reframing"');
  });

  it("removing a dimension or motion cascades and stays valid", () => {
    const a = removeDimension(defaultConfig, "diagnostic_accuracy");
    expect(validateConfig(a)).toEqual([]);
    expect(a.dimensions).toHaveLength(defaultConfig.dimensions.length - 1);
    expect(a.influences.some((i) => i.dimension === "diagnostic_accuracy")).toBe(false);
    const b = removeMotion(defaultConfig, "education");
    expect(validateConfig(b)).toEqual([]);
    expect(Object.keys(evaluate(b, {}).scores)).not.toContain("education");
  });

  it("keeps conditions on influences consistent through renames and removals", () => {
    const withCond = (c: typeof defaultConfig) => c.influences.find((i) => i.dimension === "diagnostic_accuracy" && i.motion === "reframing")!;
    expect(withCond(defaultConfig).when?.[0].dimension).toBe("problem_clarity");

    const renamed = renameDimension(defaultConfig, "problem_clarity", "problem_articulation");
    expect(validateConfig(renamed)).toEqual([]);
    expect(withCond(renamed).when?.[0].dimension).toBe("problem_articulation");

    // Removing the dimension an influence is conditional on removes the influence rather than silently making it unconditional.
    const removed = removeDimension(defaultConfig, "problem_clarity");
    expect(validateConfig(removed)).toEqual([]);
    expect(removed.influences.some((i) => i.dimension === "diagnostic_accuracy" && i.motion === "reframing")).toBe(false);
  });

  it("sets and clears conditions through setInfluence", () => {
    let c = setInfluence(defaultConfig, "objective_clarity", "reframing", { weight: 5, when: [{ dimension: "problem_clarity", op: "gte", value: 60 }] });
    const inf = () => c.influences.find((i) => i.dimension === "objective_clarity" && i.motion === "reframing")!;
    expect(inf().when).toHaveLength(1);
    expect(validateConfig(c)).toEqual([]);
    c = setInfluence(c, "objective_clarity", "reframing", { when: [] });
    expect(inf().when).toBeUndefined();
  });

  it("sets, updates and clears influences", () => {
    let c = setInfluence(defaultConfig, "objective_clarity", "reframing", { weight: 12 });
    expect(c.influences.find((i) => i.dimension === "objective_clarity" && i.motion === "reframing")?.weight).toBe(12);
    c = setInfluence(c, "objective_clarity", "reframing", { curve: { type: "power", exponent: 3 } });
    expect(validateConfig(c)).toEqual([]);
    c = setInfluence(c, "objective_clarity", "reframing", { curve: { type: "linear" }, weight: 0 });
    expect(c.influences.some((i) => i.dimension === "objective_clarity" && i.motion === "reframing")).toBe(false);
  });

  it("moves items and generates unique ids", () => {
    expect(moveItem([1, 2, 3], 0, 1)).toEqual([2, 1, 3]);
    expect(moveItem([1, 2, 3], 0, -1)).toEqual([1, 2, 3]);
    expect(uniqueId("Budget Authority", ["budget_authority"])).toBe("budget_authority_2");
  });
});
