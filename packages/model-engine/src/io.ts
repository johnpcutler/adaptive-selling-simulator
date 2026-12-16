import { assertValidConfig, ConfigValidationError } from "./validate";
import type {
  Category,
  Dimension,
  Influence,
  Interaction,
  InterpretationsConfig,
  ModelConfig,
  ModelMeta,
  Motion,
} from "./types";

export const CONFIG_FORMAT = "adaptive-selling-model";
export const CONFIG_SCHEMA_VERSION = 1;

/** The five editable files under /config, as parsed JSON. */
export interface ConfigFiles {
  dimensions: { meta: ModelMeta; categories: Category[]; dimensions: Dimension[] };
  motions: { motions: Motion[] };
  influences: { influences: Influence[] };
  interactions: { interactions: Interaction[] };
  interpretations: InterpretationsConfig;
}

/** Combine the individual config files into a single model. */
export function assembleConfig(files: ConfigFiles): ModelConfig {
  const config: ModelConfig = {
    meta: files.dimensions.meta,
    categories: files.dimensions.categories,
    dimensions: files.dimensions.dimensions,
    motions: files.motions.motions,
    influences: files.influences.influences,
    interactions: files.interactions.interactions,
    interpretations: files.interpretations,
  };
  assertValidConfig(config);
  return config;
}

/** Inverse of assembleConfig: split a model back into the five config files. */
export function splitConfig(config: ModelConfig): ConfigFiles {
  return {
    dimensions: { meta: config.meta, categories: config.categories, dimensions: config.dimensions },
    motions: { motions: config.motions },
    influences: { influences: config.influences },
    interactions: { interactions: config.interactions },
    interpretations: config.interpretations,
  };
}

/** Serialize a model as a single JSON bundle that the simulator can load directly. */
export function exportConfig(config: ModelConfig): string {
  assertValidConfig(config);
  return JSON.stringify({ format: CONFIG_FORMAT, schemaVersion: CONFIG_SCHEMA_VERSION, ...config }, null, 2);
}

/** Parse and validate a JSON bundle (as produced by exportConfig). Throws ConfigValidationError. */
export function importConfig(json: string | unknown): ModelConfig {
  let data: unknown = json;
  if (typeof json === "string") {
    try {
      data = JSON.parse(json);
    } catch (e) {
      throw new ConfigValidationError([`Not valid JSON: ${(e as Error).message}`]);
    }
  }
  if (typeof data !== "object" || data === null) throw new ConfigValidationError(["Configuration must be an object."]);
  const { format, schemaVersion, ...rest } = data as Record<string, unknown>;
  if (format !== undefined && format !== CONFIG_FORMAT)
    throw new ConfigValidationError([`Unexpected format "${String(format)}".`]);
  if (typeof schemaVersion === "number" && schemaVersion > CONFIG_SCHEMA_VERSION)
    throw new ConfigValidationError([`Schema version ${schemaVersion} is newer than supported (${CONFIG_SCHEMA_VERSION}).`]);
  const config = { meta: { name: "Imported model", version: "0.0.0" }, ...rest };
  assertValidConfig(config);
  return config;
}
