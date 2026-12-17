import { describe, expect, it } from "vitest";
import {
  evaluate,
  normalizeRange,
  profileToRange,
  rangeMidpoint,
  scoreBounds,
  type BuyerRange,
  type ModelConfig,
} from "@adaptive-selling/model-engine";
import { defaultConfig } from "../config";

/** Seeded pseudo-random generator (Mulberry32). */
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A tiny model with negative weights, when-conditions, and a threshold curve. */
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
  ],
  influences: [
    { dimension: "a", motion: "m1", weight: 30 },
    { dimension: "b", motion: "m1", weight: -20 },
    {
      dimension: "a",
      motion: "m2",
      weight: 40,
      curve: { type: "threshold", at: 60, direction: "above" },
      when: [{ dimension: "b", op: "gte", value: 50 }],
    },
  ],
  interactions: [
    {
      id: "x1",
      label: "X1",
      when: [
        { dimension: "a", op: "gte", value: 70 },
        { dimension: "b", op: "lte", value: 30 },
      ],
      effects: [{ motion: "m1", points: 25 }],
    },
  ],
  interpretations: { rules: [] },
});

describe("bounds", () => {
  it("degenerate range (min = max) gives bounds equal to evaluate scores", () => {
    const profile = { objective_clarity: 80, problem_clarity: 30, stakes: 70, decision_anxiety: 90 };
    const result = evaluate(defaultConfig, profile);
    const range = profileToRange(defaultConfig, profile);
    const bounds = scoreBounds(defaultConfig, range);
    for (const m of defaultConfig.motions) {
      expect(bounds.min[m.id]).toBeCloseTo(result.scores[m.id], 5);
      expect(bounds.max[m.id]).toBeCloseTo(result.scores[m.id], 5);
    }
  });

  it("random profiles drawn inside random ranges always land inside the bounds (default model)", () => {
    const rng = mulberry32(42);
    const dimIds = defaultConfig.dimensions.map((d) => d.id);

    for (let trial = 0; trial < 2000; trial++) {
      const range: BuyerRange = {};
      for (const id of dimIds) {
        const a = Math.round(rng() * 100);
        const b = Math.round(rng() * 100);
        range[id] = { min: Math.min(a, b), max: Math.max(a, b) };
      }
      const bounds = scoreBounds(defaultConfig, range);

      const profile: Record<string, number> = {};
      for (const id of dimIds) {
        const r = range[id];
        profile[id] = r.min + rng() * (r.max - r.min);
      }
      const result = evaluate(defaultConfig, profile);
      for (const m of defaultConfig.motions) {
        const score = result.scores[m.id];
        expect(score).toBeGreaterThanOrEqual(bounds.min[m.id] - 1e-9);
        expect(score).toBeLessThanOrEqual(bounds.max[m.id] + 1e-9);
      }
    }
  });

  it("widening a range never narrows the bounds", () => {
    const rng = mulberry32(99);
    const dimIds = defaultConfig.dimensions.map((d) => d.id);

    for (let trial = 0; trial < 200; trial++) {
      const narrow: BuyerRange = {};
      const wide: BuyerRange = {};
      for (const id of dimIds) {
        const a = Math.round(rng() * 100);
        const b = Math.round(rng() * 100);
        narrow[id] = { min: Math.min(a, b), max: Math.max(a, b) };
        const extra = Math.round(rng() * 20);
        wide[id] = {
          min: Math.max(0, narrow[id].min - extra),
          max: Math.min(100, narrow[id].max + extra),
        };
      }
      const nb = scoreBounds(defaultConfig, narrow);
      const wb = scoreBounds(defaultConfig, wide);
      for (const m of defaultConfig.motions) {
        expect(wb.min[m.id]).toBeLessThanOrEqual(nb.min[m.id] + 1e-9);
        expect(wb.max[m.id]).toBeGreaterThanOrEqual(nb.max[m.id] - 1e-9);
      }
    }
  });

  it("works on a tiny config with when-conditions, negative weights, and threshold curve", () => {
    const cfg = tiny();
    const range: BuyerRange = { a: { min: 60, max: 90 }, b: { min: 20, max: 60 } };
    const bounds = scoreBounds(cfg, range);

    expect(bounds.min.m1).toBeLessThanOrEqual(bounds.max.m1);
    expect(bounds.min.m2).toBeLessThanOrEqual(bounds.max.m2);

    const rng = mulberry32(7);
    for (let trial = 0; trial < 500; trial++) {
      const a = 60 + rng() * 30;
      const b = 20 + rng() * 40;
      const result = evaluate(cfg, { a, b });
      expect(result.scores.m1).toBeGreaterThanOrEqual(bounds.min.m1 - 1e-9);
      expect(result.scores.m1).toBeLessThanOrEqual(bounds.max.m1 + 1e-9);
      expect(result.scores.m2).toBeGreaterThanOrEqual(bounds.min.m2 - 1e-9);
      expect(result.scores.m2).toBeLessThanOrEqual(bounds.max.m2 + 1e-9);
    }
  });

  it("rangeMidpoint returns a valid BuyerProfile at the center of each range", () => {
    const range: BuyerRange = { objective_clarity: { min: 20, max: 80 } };
    const mid = rangeMidpoint(defaultConfig, range);
    expect(mid.objective_clarity).toBe(50);
    for (const d of defaultConfig.dimensions) {
      expect(mid[d.id]).toBeGreaterThanOrEqual(0);
      expect(mid[d.id]).toBeLessThanOrEqual(100);
    }
  });

  it("normalizeRange fills in defaults and fixes inverted ranges", () => {
    const range: BuyerRange = { objective_clarity: { min: 90, max: 10 } };
    const nr = normalizeRange(defaultConfig, range);
    expect(nr.objective_clarity.min).toBe(10);
    expect(nr.objective_clarity.max).toBe(90);
    expect(nr.problem_clarity.min).toBe(50);
    expect(nr.problem_clarity.max).toBe(50);
  });
});
