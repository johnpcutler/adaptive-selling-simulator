/** A named group of buyer dimensions (e.g. "Objective"). */
export interface Category {
  id: string;
  label: string;
  description?: string;
}

/** A single buyer characteristic, scored 0–100. */
export interface Dimension {
  id: string;
  label: string;
  category: string;
  description: string;
  /** What a score of 0 means. */
  low: string;
  /** What a score of 100 means. */
  high: string;
  /** Value used when a profile does not specify this dimension. Defaults to 50. */
  default?: number;
}

/** A selling motion that receives an independent 0–100 intensity score. */
export interface Motion {
  id: string;
  label: string;
  purpose: string;
  /** Score when every contribution is neutral. */
  baseline: number;
  /**
   * Concrete ways to carry out this motion. Each tactic is tagged with the score
   * buckets where it applies, and the simulator lists the ones tagged for the
   * motion's current bucket.
   */
  tactics?: Tactic[];
}

/** A concrete thing a seller does. Tactics do not affect scores. */
export interface Tactic {
  id: string;
  label: string;
  /** What the seller actually does. */
  description: string;
  /**
   * The score buckets in which this tactic applies. Buckets are numbered from 0
   * and are 20 points wide: 0 = 0–19, 1 = 20–39, 2 = 40–59, 3 = 60–79, 4 = 80–100.
   * A tactic can belong to several buckets.
   */
  buckets: number[];
}

/**
 * Describes how a dimension value (0–100) is converted into a signal that is
 * multiplied by an influence weight. The `type` is looked up in the curve
 * registry, so new curves can be added without changing the engine.
 */
export interface Curve {
  type: string;
  /** For "power": exponent applied to the centred signal. */
  exponent?: number;
  /** For "threshold": the value at which the influence starts. */
  at?: number;
  /** For "threshold": which side of `at` activates the influence. */
  direction?: "above" | "below";
}

/**
 * A direct influence of one dimension on one motion.
 * `weight` is the number of score points contributed when the dimension is at
 * its extreme (100 for centred curves). Negative weights reduce the motion.
 */
export interface Influence {
  dimension: string;
  motion: string;
  weight: number;
  curve?: Curve;
  /**
   * Optional conditions on buyer dimensions. The influence applies in proportion
   * to their fuzzy activation (1 = fully, 0 = not at all), e.g. "diagnostic
   * accuracy only matters when the buyer has a diagnosis at all".
   */
  when?: Condition[];
  note?: string;
}

export type Comparator = "gte" | "lte";

/**
 * A fuzzy condition on a dimension (or, for interpretation rules, a motion
 * score). Activation is 1 when fully satisfied and ramps down linearly to 0
 * across `ramp` points (default 15).
 */
export interface Condition {
  dimension?: string;
  motion?: string;
  op: Comparator;
  value: number;
  ramp?: number;
}

export interface InteractionEffect {
  motion: string;
  points: number;
}

/**
 * When all conditions hold (fuzzy AND = min activation), each effect adds
 * `points * activation` to its motion.
 */
export interface Interaction {
  id: string;
  label: string;
  description?: string;
  when: Condition[];
  effects: InteractionEffect[];
}

export type ObservationKind = "emphasize" | "avoid" | "assumption" | "watchout";

export interface InterpretationRule {
  id: string;
  kind: ObservationKind;
  message: string;
  when: Condition[];
  /** Higher priority rules are shown first. Default 1. */
  priority?: number;
  /** Minimum activation required to show the rule. Default 0.5. */
  minActivation?: number;
}

export interface ModelMeta {
  name: string;
  version: string;
  description?: string;
}

export interface InterpretationsConfig {
  /** Maximum number of observations shown per kind. Default 2. */
  maxPerKind?: number;
  rules: InterpretationRule[];
}

/** A complete, self-contained model definition. */
export interface ModelConfig {
  meta: ModelMeta;
  categories: Category[];
  dimensions: Dimension[];
  motions: Motion[];
  influences: Influence[];
  interactions: Interaction[];
  interpretations: InterpretationsConfig;
}

/** Dimension id -> value (0–100). Missing dimensions fall back to defaults. */
export type BuyerProfile = Record<string, number>;

export interface DirectContribution {
  dimension: string;
  label: string;
  value: number;
  signal: number;
  weight: number;
  /** 1 for unconditional influences; otherwise the fuzzy activation of `when`. */
  activation: number;
  contribution: number;
}

export interface InteractionContribution {
  id: string;
  label: string;
  activation: number;
  points: number;
  contribution: number;
}

export interface MotionBreakdown {
  motion: string;
  baseline: number;
  direct: DirectContribution[];
  interactions: InteractionContribution[];
  /** Score before bounding to 0–100. */
  raw: number;
  /** Bounded score. */
  score: number;
}

export interface Observation {
  id: string;
  kind: ObservationKind;
  message: string;
  activation: number;
  priority: number;
}

export interface EvaluationResult {
  profile: BuyerProfile;
  scores: Record<string, number>;
  breakdown: Record<string, MotionBreakdown>;
  observations: Observation[];
}

/** A named buyer profile; doubles as a model test fixture. */
export interface Scenario {
  id: string;
  name: string;
  description: string;
  values: BuyerProfile;
  /** Motion ids that should rank among the strongest for this scenario. */
  expectedEmphasis: string[];
}
