import type { Scenario } from "@adaptive-selling/model-engine";
import data from "./scenarios.json";

/** Named buyer profiles. They are both examples in the UI and test fixtures. */
export const scenarios = data.scenarios as unknown as Scenario[];
