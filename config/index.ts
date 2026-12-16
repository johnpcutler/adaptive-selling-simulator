import { assembleConfig, type ConfigFiles } from "@adaptive-selling/model-engine";
import dimensions from "./dimensions.json";
import motions from "./motions.json";
import influences from "./influences.json";
import interactions from "./interactions.json";
import interpretations from "./interpretations.json";

/**
 * The default model, assembled from the five editable JSON files in this
 * directory. Edit the JSON — no code changes required.
 */
export const defaultConfig = assembleConfig({
  dimensions,
  motions,
  influences,
  interactions,
  interpretations,
} as unknown as ConfigFiles);
