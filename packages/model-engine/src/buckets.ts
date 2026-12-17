import type { Motion, Tactic } from "./types";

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

/** The tactics tagged for the bucket the given score falls in, in the order they are defined. */
export function activeTactics(motion: Motion, score: number): { bucket: number; range: string; tactics: Tactic[] } {
  const bucket = scoreBucket(score);
  return {
    bucket,
    range: bucketRange(bucket),
    tactics: (motion.tactics ?? []).filter((t) => t.buckets.includes(bucket)),
  };
}
