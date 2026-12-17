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

/** The overall orientation toward the buyer, determined from evaluation results. */
export type EngagementPosture = "explore" | "develop" | "evaluate" | "facilitate" | "pause" | "disengage";

/** A concrete thing a seller does. Tactics do not affect scores. */
export interface Tactic {
  id: string;
  label: string;
  /** What the seller actually does. */
  description: string;
  /** True for behavioral guidance rather than actionable work (e.g. "don't repeat what they know"). */
  guidance?: boolean;
  /**
   * The score buckets in which this tactic applies. Buckets are numbered from 0
   * and are 20 points wide: 0 = 0–19, 1 = 20–39, 2 = 40–59, 3 = 60–79, 4 = 80–100.
   * A tactic can belong to several buckets.
   */
  buckets: number[];
  /**
   * Sub-motion tags describing what kind of work this tactic represents within
   * its motion (e.g. "objective_risk", "solution_space", "prior_attempt").
   * Used for more targeted recommendations. Optional.
   */
  tags?: string[];
}

/** A tactic selected for the current score, possibly annotated with effect markers. */
export interface SelectedTactic extends Tactic {
  /** True when a prerequisite must be met before this work is appropriate. */
  deferred?: boolean;
  /** True when this work is only appropriate if a hypothesis is confirmed. */
  conditional?: boolean;
  /** True when this tactic tests a hypothesis rather than depending on its result. */
  conditionTest?: boolean;
  /** True when potentially useful but should not be proactively initiated. */
  availableOnRequest?: boolean;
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

export type ObservationKind = "emphasize" | "avoid" | "assumption" | "watchout" | "prerequisite" | "signal";

/**
 * Structured effects that connect an interpretation rule to tactic selection.
 * When a rule fires, its effects influence which tactics are shown.
 */
export interface RuleEffects {
  /** Boost tactics tagged with these sub-motion categories. */
  emphasizeTags?: string[];
  /** Suppress tactics tagged with these sub-motion categories. */
  deprioritizeTags?: string[];
  /** Ensure at least one tactic with these tags appears, even outside its score bucket. */
  requireTags?: string[];
  /** Work that matters but should happen after a prerequisite is met. Tactics are included but marked deferred. */
  deferTags?: string[];
  /** Work that becomes appropriate only if a hypothesis is confirmed. Tactics are included but marked conditional. */
  conditionalTags?: string[];
  /** Tactics with these tags are excluded entirely — unnecessary or inappropriate given what is known. Wins over all other effects. */
  excludeTags?: string[];
  /** Tactics with these tags are potentially useful but should not be proactively initiated. */
  availableOnRequestTags?: string[];
  /** Tactics with these tags test a hypothesis rather than depending on the result. Distinct from conditional. */
  conditionTestTags?: string[];
}

export interface InterpretationRule {
  id: string;
  kind: ObservationKind;
  message: string;
  when: Condition[];
  /** Higher priority rules are shown first. Default 1. */
  priority?: number;
  /** Minimum activation required to show the rule. Default 0.5. */
  minActivation?: number;
  /**
   * Semantic group key. Within each kind, only the highest-scoring rule per
   * group is shown. Rules without a group are always eligible.
   */
  group?: string;
  /** Structured effects that influence tactic selection when this rule fires. */
  effects?: RuleEffects;
}

export interface ModelMeta {
  name: string;
  version: string;
  description?: string;
}

export interface InterpretationsConfig {
  /** Maximum number of observations shown per kind. Default 2. */
  maxPerKind?: number;
  /** Maximum tactics pulled from outside the bucket per required tag. Default 2. */
  maxPerRequiredTag?: number;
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

/** Dimension id -> {min, max} range (0–100). Used for confidence / range mode. */
export type BuyerRange = Record<string, { min: number; max: number }>;

/** Per-motion guaranteed score bounds for a buyer range. */
export interface ScoreBounds {
  min: Record<string, number>;
  max: Record<string, number>;
}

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
  /** Structured effects from this observation's rule, if any. */
  effects?: RuleEffects;
}

/**
 * Aggregated tactic effects collected from all fired interpretation rules.
 * Passed to `activeTactics()` to influence tactic selection.
 */
export interface AggregatedEffects {
  emphasizedTags: string[];
  deprioritizedTags: string[];
  requiredTags: string[];
  /** Tags for work that matters but should happen after a prerequisite is met. */
  deferredTags: string[];
  /** Tags for work that becomes appropriate only if a hypothesis is confirmed. */
  conditionalTags: string[];
  /** Tags for tactics that are excluded entirely — unnecessary or inappropriate. */
  excludedTags: string[];
  /** Tags for tactics that are available on request but not proactively recommended. */
  availableOnRequestTags: string[];
  /** Tags for tactics that test a hypothesis rather than depending on the result. */
  conditionTestTags: string[];
}

export interface EvaluationResult {
  profile: BuyerProfile;
  scores: Record<string, number>;
  breakdown: Record<string, MotionBreakdown>;
  observations: Observation[];
  /** Aggregated tactic effects from all fired interpretation rules. */
  tacticEffects: AggregatedEffects;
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
