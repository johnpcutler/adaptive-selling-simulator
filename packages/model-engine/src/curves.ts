import type { Curve } from "./types";

/**
 * A curve converts a dimension value (0–100) into a signal. The signal is
 * multiplied by an influence weight. Centred curves return -1..1 (0 at a
 * value of 50); one-sided curves such as "threshold" return 0..1.
 */
export type CurveFn = (value: number, curve: Curve) => number;

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

const linear: CurveFn = (value) => (value - 50) / 50;

const power: CurveFn = (value, curve) => {
  const x = linear(value, curve);
  const exponent = curve.exponent ?? 2;
  return Math.sign(x) * Math.pow(Math.abs(x), exponent);
};

const threshold: CurveFn = (value, curve) => {
  const at = curve.at ?? 50;
  if ((curve.direction ?? "above") === "above") {
    return at >= 100 ? 0 : clamp((value - at) / (100 - at), 0, 1);
  }
  return at <= 0 ? 0 : clamp((at - value) / at, 0, 1);
};

/** Registry of curve implementations, keyed by `Curve.type`. */
export const curveRegistry: Record<string, CurveFn> = { linear, power, threshold };

/** Register a custom curve. Configs can then reference it by `type`. */
export function registerCurve(type: string, fn: CurveFn): void {
  curveRegistry[type] = fn;
}

export function applyCurve(value: number, curve?: Curve): number {
  const type = curve?.type ?? "linear";
  const fn = curveRegistry[type];
  if (!fn) throw new Error(`Unknown curve type "${type}"`);
  return fn(value, curve ?? { type });
}

export { clamp };
