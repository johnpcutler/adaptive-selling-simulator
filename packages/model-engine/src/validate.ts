import { SCORE_BUCKETS } from "./buckets";
import { curveRegistry } from "./curves";
import type { Condition, ModelConfig } from "./types";

export class ConfigValidationError extends Error {
  constructor(public readonly errors: string[]) {
    super(`Invalid model configuration:\n- ${errors.join("\n- ")}`);
    this.name = "ConfigValidationError";
  }
}

const isObj = (x: unknown): x is Record<string, unknown> => typeof x === "object" && x !== null && !Array.isArray(x);
const isNum = (x: unknown): x is number => typeof x === "number" && Number.isFinite(x);
const isStr = (x: unknown): x is string => typeof x === "string" && x.length > 0;

function dupes(ids: string[]): string[] {
  const seen = new Set<string>();
  const dup = new Set<string>();
  for (const id of ids) (seen.has(id) ? dup : seen).add(id);
  return [...dup];
}

/** Return a list of human-readable problems. An empty list means the config is valid. */
export function validateConfig(input: unknown): string[] {
  const errors: string[] = [];
  if (!isObj(input)) return ["Configuration must be an object."];
  const c = input as Record<string, unknown>;

  for (const key of ["categories", "dimensions", "motions", "influences", "interactions"]) {
    if (!Array.isArray(c[key])) errors.push(`"${key}" must be an array.`);
  }
  if (!isObj(c.interpretations) || !Array.isArray((c.interpretations as Record<string, unknown>).rules)) {
    errors.push(`"interpretations.rules" must be an array.`);
  }
  if (errors.length) return errors;

  const config = c as unknown as ModelConfig;
  const catIds = new Set<string>();
  const dimIds = new Set<string>();
  const motionIds = new Set<string>();

  config.categories.forEach((cat, i) => {
    if (!isObj(cat) || !isStr(cat.id) || !isStr(cat.label)) errors.push(`categories[${i}] needs "id" and "label".`);
    else catIds.add(cat.id);
  });
  for (const d of dupes(config.categories.map((x) => x?.id))) errors.push(`Duplicate category id "${d}".`);

  config.dimensions.forEach((d, i) => {
    if (!isObj(d) || !isStr(d.id) || !isStr(d.label)) {
      errors.push(`dimensions[${i}] needs "id" and "label".`);
      return;
    }
    dimIds.add(d.id);
    if (!catIds.has(d.category)) errors.push(`Dimension "${d.id}" references unknown category "${d.category}".`);
    if (d.default !== undefined && (!isNum(d.default) || d.default < 0 || d.default > 100))
      errors.push(`Dimension "${d.id}" default must be between 0 and 100.`);
  });
  for (const d of dupes(config.dimensions.map((x) => x?.id))) errors.push(`Duplicate dimension id "${d}".`);

  config.motions.forEach((m, i) => {
    if (!isObj(m) || !isStr(m.id) || !isStr(m.label)) {
      errors.push(`motions[${i}] needs "id" and "label".`);
      return;
    }
    motionIds.add(m.id);
    if (!isNum(m.baseline) || m.baseline < 0 || m.baseline > 100)
      errors.push(`Motion "${m.id}" baseline must be a number between 0 and 100.`);
  });
  for (const d of dupes(config.motions.map((x) => x?.id))) errors.push(`Duplicate motion id "${d}".`);
  if (config.motions.length < 3) errors.push("At least 3 motions are required to draw a radar chart.");

  const checkConditions = (where: string, conds: Condition[], allowMotion: boolean) => {
    if (!Array.isArray(conds)) {
      errors.push(`${where} "when" must be an array.`);
      return;
    }
    conds.forEach((cond, j) => {
      const w = `${where}.when[${j}]`;
      const hasDim = cond.dimension !== undefined;
      const hasMotion = cond.motion !== undefined;
      if (hasDim === hasMotion) errors.push(`${w} needs exactly one of "dimension" or "motion".`);
      if (hasDim && !dimIds.has(cond.dimension!)) errors.push(`${w} references unknown dimension "${cond.dimension}".`);
      if (hasMotion && !allowMotion) errors.push(`${w} may not reference a motion here.`);
      if (hasMotion && allowMotion && !motionIds.has(cond.motion!))
        errors.push(`${w} references unknown motion "${cond.motion}".`);
      if (cond.op !== "gte" && cond.op !== "lte") errors.push(`${w} op must be "gte" or "lte".`);
      if (!isNum(cond.value)) errors.push(`${w} value must be a number.`);
      if (cond.ramp !== undefined && (!isNum(cond.ramp) || cond.ramp <= 0)) errors.push(`${w} ramp must be > 0.`);
    });
  };

  config.motions.forEach((m) => {
    if (m.tactics === undefined) return;
    if (!Array.isArray(m.tactics)) {
      errors.push(`Motion "${m.id}" tactics must be an array.`);
      return;
    }
    m.tactics.forEach((t, j) => {
      const where = `motions["${m.id}"].tactics[${j}]`;
      if (!isObj(t) || !isStr(t.id) || !isStr(t.label)) {
        errors.push(`${where} needs "id" and "label".`);
        return;
      }
      if (!isStr(t.description)) errors.push(`${where} needs a "description".`);
      if (
        !Array.isArray(t.buckets) ||
        t.buckets.some((b) => !Number.isInteger(b) || b < 0 || b >= SCORE_BUCKETS)
      )
        errors.push(`${where} buckets must be a list of whole numbers from 0 to ${SCORE_BUCKETS - 1} (empty = require-only).`);
    });
    for (const d of dupes(m.tactics.map((x) => x?.id))) errors.push(`Duplicate tactic id "${d}" in motion "${m.id}".`);
  });

  const pairs = new Set<string>();
  config.influences.forEach((inf, i) => {
    const where = `influences[${i}]`;
    if (!dimIds.has(inf.dimension)) errors.push(`${where} references unknown dimension "${inf.dimension}".`);
    if (!motionIds.has(inf.motion)) errors.push(`${where} references unknown motion "${inf.motion}".`);
    if (!isNum(inf.weight)) errors.push(`${where} weight must be a number.`);
    if (inf.curve && !curveRegistry[inf.curve.type]) errors.push(`${where} uses unknown curve "${inf.curve.type}".`);
    if (inf.when !== undefined) checkConditions(where, inf.when, false);
    const curveKey = inf.curve ? `${inf.curve.type}:${inf.curve.direction ?? ""}:${inf.curve.at ?? ""}` : "linear";
    const key = `${inf.dimension}→${inf.motion}[${curveKey}]`;
    if (pairs.has(key)) errors.push(`Duplicate influence for ${inf.dimension}→${inf.motion}.`);
    pairs.add(key);
  });

  config.interactions.forEach((ix, i) => {
    const where = `interactions[${i}] ("${ix.id}")`;
    if (!isStr(ix.id) || !isStr(ix.label)) errors.push(`interactions[${i}] needs "id" and "label".`);
    checkConditions(where, ix.when, false);
    if (!Array.isArray(ix.effects) || ix.effects.length === 0) errors.push(`${where} needs at least one effect.`);
    else
      ix.effects.forEach((e, j) => {
        if (!motionIds.has(e.motion)) errors.push(`${where}.effects[${j}] references unknown motion "${e.motion}".`);
        if (!isNum(e.points)) errors.push(`${where}.effects[${j}] points must be a number.`);
      });
  });
  for (const d of dupes(config.interactions.map((x) => x?.id))) errors.push(`Duplicate interaction id "${d}".`);

  const kinds = ["emphasize", "avoid", "assumption", "watchout", "prerequisite", "signal"];
  config.interpretations.rules.forEach((r, i) => {
    const where = `interpretations.rules[${i}] ("${r.id}")`;
    if (!isStr(r.id)) errors.push(`interpretations.rules[${i}] needs an "id".`);
    if (!kinds.includes(r.kind)) errors.push(`${where} kind must be one of ${kinds.join(", ")}.`);
    if (!isStr(r.message)) errors.push(`${where} needs a "message".`);
    checkConditions(where, r.when, true);
  });
  for (const d of dupes(config.interpretations.rules.map((x) => x?.id)))
    errors.push(`Duplicate interpretation rule id "${d}".`);

  return errors;
}

/** Throws a ConfigValidationError listing every problem found. */
export function assertValidConfig(input: unknown): asserts input is ModelConfig {
  const errors = validateConfig(input);
  if (errors.length) throw new ConfigValidationError(errors);
}
