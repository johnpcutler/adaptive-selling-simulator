import type { AggregatedEffects, Motion, SelectedTactic, Tactic } from "./types";

/** Scores are grouped into this many equal buckets (0–19, 20–39, 40–59, 60–79, 80–100). */
export const SCORE_BUCKETS = 5;

/** The bucket (0-based) a score falls in. 100 belongs to the top bucket. */
export function scoreBucket(score: number): number {
  const width = 100 / SCORE_BUCKETS;
  return Math.min(SCORE_BUCKETS - 1, Math.max(0, Math.floor(score / width)));
}

/** Human-readable range for a bucket, e.g. "60–79". */
export function bucketRange(bucket: number): string {
  const width = 100 / SCORE_BUCKETS;
  const lo = bucket * width;
  const hi = bucket === SCORE_BUCKETS - 1 ? 100 : lo + width - 1;
  return `${lo}–${hi}`;
}

function hasTag(tactic: Tactic, tags: Set<string>): boolean {
  return tactic.tags !== undefined && tactic.tags.some((t) => tags.has(t));
}

/**
 * Select tactics for a motion at a given score.
 *
 * Without effects: returns tactics tagged for the current score bucket.
 * With effects:
 *   - `excludedTags`: matching tactics are removed entirely.
 *   - `requiredTags`: tactics with matching tags are included even outside their bucket.
 *   - `emphasizedTags`: matching tactics are sorted first.
 *   - `deprioritizedTags`: matching tactics are sorted last (but not removed).
 *   - `deferredTags`: matching tactics are marked `deferred: true`.
 *   - `conditionalTags`: matching tactics are marked `conditional: true`.
 *   - `availableOnRequestTags`: matching tactics are marked `availableOnRequest: true`.
 */
const DEFAULT_MAX_PER_REQUIRED_TAG = 2;

export function activeTactics(
  motion: Motion,
  score: number,
  effects?: AggregatedEffects,
  maxPerRequiredTag: number = DEFAULT_MAX_PER_REQUIRED_TAG,
): { bucket: number; range: string; tactics: SelectedTactic[]; excluded: Tactic[] } {
  const bucket = scoreBucket(score);
  const pool = motion.tactics ?? [];
  const inBucket = pool.filter((t) => t.buckets.includes(bucket));

  const hasEffects = effects && (
    effects.requiredTags.length > 0 || effects.emphasizedTags.length > 0 ||
    effects.deprioritizedTags.length > 0 || effects.deferredTags.length > 0 ||
    effects.conditionalTags.length > 0 || effects.excludedTags.length > 0 ||
    effects.availableOnRequestTags.length > 0 || effects.conditionTestTags.length > 0
  );

  if (!hasEffects) {
    return { bucket, range: bucketRange(bucket), tactics: inBucket, excluded: [] };
  }

  const excludedSet = new Set(effects!.excludedTags);
  const required = new Set(effects!.requiredTags);
  const emphasized = new Set(effects!.emphasizedTags);
  const deprioritized = new Set(effects!.deprioritizedTags);
  const deferredSet = new Set(effects!.deferredTags);
  const conditionalSet = new Set(effects!.conditionalTags);
  const availableOnRequestSet = new Set(effects!.availableOnRequestTags);
  const conditionTestSet = new Set(effects!.conditionTestTags);

  // Filter out excluded tactics first; track what was excluded
  const excludedTactics = inBucket.filter((t) => hasTag(t, excludedSet));
  const eligible = inBucket.filter((t) => !hasTag(t, excludedSet));

  // Start with eligible bucket tactics, then add required-tag tactics from outside the bucket
  // but limit to maxPerRequiredTag per tag to avoid recommending everything.
  const inBucketIds = new Set(eligible.map((t) => t.id));
  const base: Tactic[] = [...eligible];
  const addedPerTag = new Map<string, number>();
  for (const t of pool) {
    if (inBucketIds.has(t.id)) continue;
    if (hasTag(t, excludedSet)) continue;
    if (!hasTag(t, required)) continue;
    const matchingTags = (t.tags ?? []).filter((tag) => required.has(tag));
    const allFull = matchingTags.every((tag) => (addedPerTag.get(tag) ?? 0) >= maxPerRequiredTag);
    if (allFull) continue;
    base.push(t);
    for (const tag of matchingTags) addedPerTag.set(tag, (addedPerTag.get(tag) ?? 0) + 1);
  }

  // Sort: emphasized first, deprioritized last, others in the middle
  base.sort((a, b) => {
    const aEmph = hasTag(a, emphasized) ? 1 : 0;
    const bEmph = hasTag(b, emphasized) ? 1 : 0;
    const aDepr = hasTag(a, deprioritized) ? 1 : 0;
    const bDepr = hasTag(b, deprioritized) ? 1 : 0;
    return bEmph - aEmph || aDepr - bDepr;
  });

  // Mark disposition states. conditionTest overrides conditional (the test tactic
  // should be eligible, not conditional on its own result).
  const tactics: SelectedTactic[] = base.map((t) => {
    const st: SelectedTactic = { ...t };
    if (hasTag(t, deferredSet)) st.deferred = true;
    const isConditionTest = hasTag(t, conditionTestSet);
    if (hasTag(t, conditionalSet) && !isConditionTest) st.conditional = true;
    if (isConditionTest) st.conditionTest = true;
    if (hasTag(t, availableOnRequestSet)) st.availableOnRequest = true;
    return st;
  });

  return { bucket, range: bucketRange(bucket), tactics, excluded: excludedTactics };
}
