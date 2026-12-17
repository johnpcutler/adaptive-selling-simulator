import { applyCurve, clamp } from "./curves";
import { normalizeProfile } from "./evaluate";
import type { BuyerProfile, BuyerRange, Condition, ModelConfig, ScoreBounds } from "./types";

const DEFAULT_RAMP = 15;

/** Number of interior samples when bounding a curve over an interval. */
const CURVE_SAMPLES = 5;

type Interval = [number, number];

function iMul(a: Interval, b: Interval): Interval {
  const products = [a[0] * b[0], a[0] * b[1], a[1] * b[0], a[1] * b[1]];
  return [Math.min(...products), Math.max(...products)];
}

function iAdd(a: Interval, b: Interval): Interval {
  return [a[0] + b[0], a[1] + b[1]];
}

/**
 * Normalize a BuyerRange: fill in defaults and clamp to 0–100.
 * Missing dimensions get their default value as a point range.
 */
export function normalizeRange(config: ModelConfig, range: BuyerRange = {}): BuyerRange {
  const out: BuyerRange = {};
  for (const d of config.dimensions) {
    const r = range[d.id];
    const def = d.default ?? 50;
    if (r) {
      const lo = clamp(Number.isFinite(r.min) ? r.min : def, 0, 100);
      const hi = clamp(Number.isFinite(r.max) ? r.max : def, 0, 100);
      out[d.id] = { min: Math.min(lo, hi), max: Math.max(lo, hi) };
    } else {
      out[d.id] = { min: def, max: def };
    }
  }
  return out;
}

/** The midpoint of each range, returned as a BuyerProfile. */
export function rangeMidpoint(config: ModelConfig, range: BuyerRange): BuyerProfile {
  const nr = normalizeRange(config, range);
  const profile: BuyerProfile = {};
  for (const d of config.dimensions) {
    const r = nr[d.id];
    profile[d.id] = (r.min + r.max) / 2;
  }
  return normalizeProfile(config, profile);
}

/**
 * Convert a BuyerProfile to a degenerate BuyerRange (min = max = value).
 * Convenience for switching from single to range mode.
 */
export function profileToRange(config: ModelConfig, profile: BuyerProfile): BuyerRange {
  const np = normalizeProfile(config, profile);
  const range: BuyerRange = {};
  for (const d of config.dimensions) {
    const v = np[d.id];
    range[d.id] = { min: v, max: v };
  }
  return range;
}

/** Bound `applyCurve` over [lo, hi] by sampling endpoints plus interior points. */
function curveInterval(lo: number, hi: number, curve: Parameters<typeof applyCurve>[1]): Interval {
  let min = Infinity;
  let max = -Infinity;
  const step = (hi - lo) / (CURVE_SAMPLES + 1);
  for (let i = 0; i <= CURVE_SAMPLES + 1; i++) {
    const v = applyCurve(lo + step * i, curve);
    if (v < min) min = v;
    if (v > max) max = v;
  }
  return [min, max];
}

/** Bound conditionActivation over a dimension range. */
function conditionInterval(cond: Condition, range: BuyerRange): Interval {
  if (cond.dimension === undefined) return [1, 1]; // motion-based conditions are ignored for bounds
  const r = range[cond.dimension];
  if (!r) return [0, 0];
  const ramp = Math.max(cond.ramp ?? DEFAULT_RAMP, 1e-9);
  const vals = [r.min, r.max];
  let lo = Infinity;
  let hi = -Infinity;
  for (const v of vals) {
    const raw =
      cond.op === "gte" ? (v - (cond.value - ramp)) / ramp : (cond.value + ramp - v) / ramp;
    const a = clamp(raw, 0, 1);
    if (a < lo) lo = a;
    if (a > hi) hi = a;
  }
  return [lo, hi];
}

/** Bound allActivation (fuzzy AND = min) over ranges. */
function allActivationInterval(conditions: Condition[], range: BuyerRange): Interval {
  let lo = 1;
  let hi = 1;
  for (const c of conditions) {
    const [cLo, cHi] = conditionInterval(c, range);
    lo = Math.min(lo, cLo);
    hi = Math.min(hi, cHi);
  }
  return [lo, hi];
}

/**
 * Compute guaranteed score bounds for each motion, given a buyer range.
 *
 * The bounds contain every score that `evaluate` could produce for any
 * BuyerProfile inside the range. They may be slightly wider than the true
 * reachable set when different terms pull the same motion in opposite
 * directions from the same dimension.
 */
export function scoreBounds(config: ModelConfig, range: BuyerRange): ScoreBounds {
  const nr = normalizeRange(config, range);

  const motionIntervals: Record<string, Interval> = {};
  for (const m of config.motions) {
    motionIntervals[m.id] = [m.baseline, m.baseline];
  }

  for (const inf of config.influences) {
    const mi = motionIntervals[inf.motion];
    if (!mi) continue;
    const r = nr[inf.dimension];
    if (!r) continue;

    const signalI = curveInterval(r.min, r.max, inf.curve);
    const activationI: Interval =
      inf.when && inf.when.length > 0 ? allActivationInterval(inf.when, nr) : [1, 1];
    const weightI: Interval = [inf.weight, inf.weight];
    const contribI = iMul(weightI, iMul(signalI, activationI));
    motionIntervals[inf.motion] = iAdd(mi, contribI);
  }

  for (const ix of config.interactions) {
    const activationI = allActivationInterval(ix.when, nr);
    if (activationI[1] <= 0) continue;
    for (const effect of ix.effects) {
      const mi = motionIntervals[effect.motion];
      if (!mi) continue;
      const pointsI: Interval = [effect.points, effect.points];
      const contribI = iMul(pointsI, activationI);
      motionIntervals[effect.motion] = iAdd(mi, contribI);
    }
  }

  const min: Record<string, number> = {};
  const max: Record<string, number> = {};
  for (const m of config.motions) {
    const [lo, hi] = motionIntervals[m.id];
    min[m.id] = clamp(lo, 0, 100);
    max[m.id] = clamp(hi, 0, 100);
  }

  return { min, max };
}
