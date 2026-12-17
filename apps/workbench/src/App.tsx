import { useMemo, useRef, useState } from "react";
import {
  defaultProfile,
  evaluate,
  rankMotions,
  validateConfig,
  type BuyerProfile,
  type ModelConfig,
  type Scenario,
} from "@adaptive-selling/model-engine";
import { Breakdown, Observations, ProfileControls, RadarChart, RankedMotions, SERIES_COLORS } from "@adaptive-selling/shared-ui";
import { defaultConfig } from "../../../config";
import { scenarios as defaultScenarios } from "../../../scenarios";
import { usePersistentState } from "./fields";
import { ModelTab } from "./tabs/ModelTab";
import { InfluencesTab } from "./tabs/InfluencesTab";
import { InteractionsTab } from "./tabs/InteractionsTab";
import { RulesTab } from "./tabs/RulesTab";
import { ScenariosTab } from "./tabs/ScenariosTab";
import { SensitivityTab } from "./tabs/SensitivityTab";
import { CompareTab } from "./tabs/CompareTab";
import { IOTab } from "./tabs/IOTab";

const TABS = [
  ["model", "Dimensions & motions"],
  ["influences", "Influences"],
  ["interactions", "Interactions"],
  ["rules", "Interpretation rules"],
  ["scenarios", "Scenarios"],
  ["sensitivity", "Sensitivity"],
  ["compare", "Compare models"],
  ["io", "Import / export"],
] as const;
type TabId = (typeof TABS)[number][0];

export function App() {
  const [draft, setDraft] = usePersistentState<ModelConfig>("asw.workbench.config.v4", defaultConfig);
  const [reference, setReference] = usePersistentState<ModelConfig>("asw.workbench.reference.v4", defaultConfig);
  const [scenarios, setScenarios] = usePersistentState<Scenario[]>("asw.workbench.scenarios.v4", defaultScenarios);
  const [tab, setTab] = useState<TabId>("model");
  const [selected, setSelected] = useState<string[]>([]);

  // The preview keeps using the last valid model while the draft is mid-edit and invalid.
  const errors = useMemo(() => validateConfig(draft), [draft]);
  const lastValid = useRef<ModelConfig>(defaultConfig);
  if (errors.length === 0) lastValid.current = draft;
  const config = lastValid.current;

  const [profile, setProfile] = useState<BuyerProfile>(() => defaultProfile(config));
  const result = useMemo(() => evaluate(config, profile), [config, profile]);
  const ranking = rankMotions(config, result.scores);
  const activeIds = useMemo(() => new Set(result.observations.map((o) => o.id)), [result]);
  const refValid = validateConfig(reference).length === 0;

  const resetAll = () => {
    setDraft(defaultConfig);
    setReference(defaultConfig);
    setScenarios(defaultScenarios);
    setProfile(defaultProfile(defaultConfig));
    lastValid.current = defaultConfig;
  };

  return (
    <>
      <header className="app-header wb-header">
        <div>
          <h1>Model calibration workbench</h1>
          <p>
            Explore, modify and challenge the theory behind the simulator. Editing <strong>{draft.meta.name}</strong> v{draft.meta.version}. Edits are saved in this
            browser; export JSON to keep them.
          </p>
        </div>
      </header>

      <nav className="tabs" aria-label="Workbench sections">
        {TABS.map(([id, label]) => (
          <button key={id} className={tab === id ? "tab tab-active" : "tab"} onClick={() => setTab(id)}>
            {label}
          </button>
        ))}
      </nav>

      {errors.length > 0 && (
        <div className="wb-errors notice notice-error" role="alert">
          The model is currently invalid, so the preview shows the last valid version:{"\n"}- {errors.slice(0, 6).join("\n- ")}
          {errors.length > 6 ? `\n- …and ${errors.length - 6} more` : ""}
        </div>
      )}

      <main className="wb-layout">
        <div className="wb-main">
          {tab === "model" && <ModelTab config={draft} onChange={setDraft} />}
          {tab === "influences" && <InfluencesTab config={draft} onChange={setDraft} />}
          {tab === "interactions" && <InteractionsTab config={draft} onChange={setDraft} />}
          {tab === "rules" && <RulesTab config={draft} activeIds={activeIds} onChange={setDraft} />}
          {tab === "scenarios" && (
            <ScenariosTab config={config} scenarios={scenarios} setScenarios={setScenarios} profile={profile} setProfile={setProfile} selected={selected} setSelected={setSelected} />
          )}
          {tab === "sensitivity" && <SensitivityTab config={config} profile={profile} />}
          {tab === "compare" && refValid && (
            <CompareTab config={config} reference={reference} setReference={setReference} profile={profile} scenarios={scenarios} />
          )}
          {tab === "compare" && !refValid && <p className="notice notice-error">The stored reference model is invalid. Reset in Import / export.</p>}
          {tab === "io" && <IOTab config={draft} errors={errors} onImport={setDraft} onResetToDefault={resetAll} />}
        </div>

        <aside className="wb-preview sticky" aria-label="Live preview">
          <section className="panel">
            <h2>Live preview</h2>
            <div className="toolbar">
              <select
                aria-label="Load a scenario into the preview"
                value=""
                onChange={(e) => {
                  const s = scenarios.find((x) => x.id === e.target.value);
                  if (s) setProfile({ ...defaultProfile(config), ...s.values });
                }}
              >
                <option value="">Load scenario…</option>
                {scenarios.map((s) => (
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))}
              </select>
              <button className="btn" onClick={() => setProfile(defaultProfile(config))}>Reset</button>
            </div>
            <RadarChart motions={config.motions} series={[{ id: "p", label: "Preview", color: SERIES_COLORS[0], values: result.scores }]} size={360} />
            <ol className="rank">
              {ranking.map((id) => (
                <li key={id}>{config.motions.find((m) => m.id === id)?.label}<strong>{result.scores[id].toFixed(1)}</strong></li>
              ))}
            </ol>
          </section>
          <section className="panel">
            <details>
              <summary className="panel-summary">Tactics at these scores</summary>
              <RankedMotions config={config} scores={result.scores} ranking={ranking} />
            </details>
          </section>
          <section className="panel">
            <details open>
              <summary className="panel-summary">Buyer profile</summary>
              <ProfileControls config={config} profile={profile} onChange={setProfile} />
            </details>
          </section>
          <section className="panel">
            <details>
              <summary className="panel-summary">Contributing factors</summary>
              <Breakdown config={config} result={result} />
            </details>
          </section>
          <section className="panel">
            <details>
              <summary className="panel-summary">Observations ({result.observations.length})</summary>
              <Observations observations={result.observations} showRuleIds />
            </details>
          </section>
        </aside>
      </main>
    </>
  );
}
