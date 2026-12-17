import type { Condition, Curve, Influence, ModelConfig } from "./types";

/**
 * Pure helpers for editing a model while keeping references consistent. Used by
 * the calibration workbench; every function returns a new config.
 */

const mapConditions = (conds: Condition[], key: "dimension" | "motion", from: string, to: string): Condition[] =>
  conds.map((c) => (c[key] === from ? { ...c, [key]: to } : c));

const dropConditions = (conds: Condition[], key: "dimension" | "motion", id: string): Condition[] =>
  conds.filter((c) => c[key] !== id);

export function renameDimension(config: ModelConfig, from: string, to: string): ModelConfig {
  if (from === to) return config;
  return {
    ...config,
    dimensions: config.dimensions.map((d) => (d.id === from ? { ...d, id: to } : d)),
    influences: config.influences.map((i) => {
      const renamed = i.dimension === from ? { ...i, dimension: to } : i;
      return renamed.when ? { ...renamed, when: mapConditions(renamed.when, "dimension", from, to) } : renamed;
    }),
    interactions: config.interactions.map((x) => ({ ...x, when: mapConditions(x.when, "dimension", from, to) })),
    interpretations: {
      ...config.interpretations,
      rules: config.interpretations.rules.map((r) => ({ ...r, when: mapConditions(r.when, "dimension", from, to) })),
    },
  };
}

export function renameMotion(config: ModelConfig, from: string, to: string): ModelConfig {
  if (from === to) return config;
  return {
    ...config,
    motions: config.motions.map((m) => (m.id === from ? { ...m, id: to } : m)),
    influences: config.influences.map((i) => (i.motion === from ? { ...i, motion: to } : i)),
    interactions: config.interactions.map((x) => ({
      ...x,
      effects: x.effects.map((e) => (e.motion === from ? { ...e, motion: to } : e)),
    })),
    interpretations: {
      ...config.interpretations,
      rules: config.interpretations.rules.map((r) => ({ ...r, when: mapConditions(r.when, "motion", from, to) })),
    },
  };
}

/**
 * Remove a dimension and everything that depended on it. Interactions and rules
 * left with no conditions are removed too, since they would otherwise always fire.
 */
export function removeDimension(config: ModelConfig, id: string): ModelConfig {
  return {
    ...config,
    dimensions: config.dimensions.filter((d) => d.id !== id),
    // An influence conditional only on the removed dimension would silently become unconditional, so drop it instead.
    influences: config.influences
      .filter((i) => i.dimension !== id)
      .flatMap((i) => {
        if (!i.when) return [i];
        const when = dropConditions(i.when, "dimension", id);
        return when.length > 0 ? [{ ...i, when }] : [];
      }),
    interactions: config.interactions
      .map((x) => ({ ...x, when: dropConditions(x.when, "dimension", id) }))
      .filter((x) => x.when.length > 0),
    interpretations: {
      ...config.interpretations,
      rules: config.interpretations.rules
        .map((r) => ({ ...r, when: dropConditions(r.when, "dimension", id) }))
        .filter((r) => r.when.length > 0),
    },
  };
}

export function removeMotion(config: ModelConfig, id: string): ModelConfig {
  return {
    ...config,
    motions: config.motions.filter((m) => m.id !== id),
    influences: config.influences.filter((i) => i.motion !== id),
    interactions: config.interactions
      .map((x) => ({ ...x, effects: x.effects.filter((e) => e.motion !== id) }))
      .filter((x) => x.effects.length > 0),
    interpretations: {
      ...config.interpretations,
      rules: config.interpretations.rules
        .map((r) => ({ ...r, when: dropConditions(r.when, "motion", id) }))
        .filter((r) => r.when.length > 0),
    },
  };
}

export function removeCategory(config: ModelConfig, id: string): ModelConfig {
  const fallback = config.categories.find((c) => c.id !== id)?.id;
  return {
    ...config,
    categories: config.categories.filter((c) => c.id !== id),
    dimensions: config.dimensions.map((d) => (d.category === id && fallback ? { ...d, category: fallback } : d)),
  };
}

export function renameCategory(config: ModelConfig, from: string, to: string): ModelConfig {
  if (from === to) return config;
  return {
    ...config,
    categories: config.categories.map((c) => (c.id === from ? { ...c, id: to } : c)),
    dimensions: config.dimensions.map((d) => (d.category === from ? { ...d, category: to } : d)),
  };
}

/** Set (or clear, when weight is 0/undefined and no curve) the influence of a dimension on a motion. */
export function setInfluence(
  config: ModelConfig,
  dimension: string,
  motion: string,
  patch: { weight?: number; curve?: Curve | null; when?: Condition[] | null },
): ModelConfig {
  const existing = config.influences.find((i) => i.dimension === dimension && i.motion === motion);
  const next: Influence = { dimension, motion, weight: 0, ...existing };
  if (patch.weight !== undefined) next.weight = patch.weight;
  if (patch.curve === null || patch.curve?.type === "linear") delete next.curve;
  else if (patch.curve) next.curve = patch.curve;
  if (patch.when === null || (patch.when && patch.when.length === 0)) delete next.when;
  else if (patch.when) next.when = patch.when;
  const rest = config.influences.filter((i) => i !== existing);
  if (next.weight === 0 && !next.curve && !next.note && !next.when) return { ...config, influences: rest };
  const influences = existing ? config.influences.map((i) => (i === existing ? next : i)) : [...rest, next];
  return { ...config, influences };
}

/** Move an item within an array (returns a new array). */
export function moveItem<T>(items: T[], index: number, delta: -1 | 1): T[] {
  const j = index + delta;
  if (j < 0 || j >= items.length) return items;
  const out = [...items];
  [out[index], out[j]] = [out[j], out[index]];
  return out;
}

/** Make an id unique within a set by appending a numeric suffix. */
export function uniqueId(base: string, taken: Iterable<string>): string {
  const set = new Set(taken);
  const slug = base.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "") || "item";
  if (!set.has(slug)) return slug;
  let n = 2;
  while (set.has(`${slug}_${n}`)) n++;
  return `${slug}_${n}`;
}
