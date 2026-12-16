import { evaluate } from "./evaluate";
import type { BuyerProfile, ModelConfig, Scenario } from "./types";

export interface SensitivityPoint {
  value: number;
  scores: Record<string, number>;
}

/**
 * Sweep one dimension across 0–100 (holding the others fixed) and record every
 * motion score at each step.
 */
export function sensitivity(
  config: ModelConfig,
  profile: BuyerProfile,
  dimensionId: string,
  steps = 21,
): SensitivityPoint[] {
  const n = Math.max(2, steps);
  const points: SensitivityPoint[] = [];
  for (let i = 0; i < n; i++) {
    const value = (100 * i) / (n - 1);
    points.push({ value, scores: evaluate(config, { ...profile, [dimensionId]: value }).scores });
  }
  return points;
}

export interface ModelComparison {
  motion: string;
  a: number;
  b: number;
  delta: number;
}

/** Compare two model configurations against the same buyer profile. */
export function compareModels(a: ModelConfig, b: ModelConfig, profile: BuyerProfile): ModelComparison[] {
  const ra = evaluate(a, profile).scores;
  const rb = evaluate(b, profile).scores;
  const ids = [...new Set([...a.motions.map((m) => m.id), ...b.motions.map((m) => m.id)])];
  return ids.map((motion) => ({ motion, a: ra[motion] ?? 0, b: rb[motion] ?? 0, delta: (rb[motion] ?? 0) - (ra[motion] ?? 0) }));
}

export interface ScenarioCheck {
  scenario: Scenario;
  ranking: string[];
  passed: boolean;
  missing: string[];
}

/**
 * Check scenarios against the model: every expected motion must rank in the
 * top `topN` motions. Useful as a plausibility test after changing weights.
 */
export function checkScenarios(config: ModelConfig, scenarios: Scenario[], topN = 3): ScenarioCheck[] {
  return scenarios.map((scenario) => {
    const { scores } = evaluate(config, scenario.values);
    const order = new Map(config.motions.map((m, i) => [m.id, i]));
    const ranking = config.motions
      .map((m) => m.id)
      .sort((x, y) => scores[y] - scores[x] || order.get(x)! - order.get(y)!);
    const top = new Set(ranking.slice(0, topN));
    const missing = scenario.expectedEmphasis.filter((m) => !top.has(m));
    return { scenario, ranking, missing, passed: missing.length === 0 };
  });
}
