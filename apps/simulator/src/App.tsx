import { useMemo, useRef, useState } from "react";
import {
  ConfigValidationError,
  defaultProfile,
  evaluate,
  importConfig,
  rankMotions,
  type BuyerProfile,
  type ModelConfig,
} from "@adaptive-selling/model-engine";
import { Breakdown, NextActionSummary, Observations, ProfileControls, RadarChart, RankedMotions, SERIES_COLORS } from "@adaptive-selling/shared-ui";
import { defaultConfig } from "../../../config";
import { scenarios } from "../../../scenarios";

const REPO_URL = "https://github.com/johnpcutler/adaptive-selling-simulator";

export function App() {
  const [config, setConfig] = useState<ModelConfig>(defaultConfig);
  const [customName, setCustomName] = useState<string | null>(null);
  const [profile, setProfile] = useState<BuyerProfile>(() => defaultProfile(defaultConfig));
  const [scenarioId, setScenarioId] = useState("");
  const [error, setError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const result = useMemo(() => evaluate(config, profile), [config, profile]);
  const ranking = useMemo(() => rankMotions(config, result.scores), [config, result]);

  const applyScenario = (id: string) => {
    setScenarioId(id);
    const s = scenarios.find((x) => x.id === id);
    if (s) {
      setProfile({ ...defaultProfile(config), ...s.values });
    }
  };

  const reset = () => {
    setScenarioId("");
    setProfile(defaultProfile(config));
  };

  const loadModel = async (file: File | undefined) => {
    if (!file) return;
    try {
      const next = importConfig(await file.text());
      setConfig(next);
      setCustomName(`${next.meta.name} (${file.name})`);
      setProfile(defaultProfile(next));
      setScenarioId("");
      setError(null);
    } catch (e) {
      setError(e instanceof ConfigValidationError ? e.message : String(e));
    }
    if (fileRef.current) fileRef.current.value = "";
  };

  const useDefaultModel = () => {
    setConfig(defaultConfig);
    setCustomName(null);
    setProfile(defaultProfile(defaultConfig));
    setScenarioId("");
  };

  const activeScenario = scenarios.find((s) => s.id === scenarioId);

  const radarSeries = [{
    id: "buyer",
    label: "Buyer",
    color: SERIES_COLORS[0],
    values: result.scores,
  }];

  return (
    <>
      <header className="app-header">
        <h1>Adaptive Selling Simulator</h1>
        <p className="intro">
          The best sellers adapt their approach almost effortlessly. They don't do one type of selling, and they don't
          just use whatever method the company prescribes (Challenger, SPIN, Sandler…). They read the buyer in front of
          them and shift between educating, diagnosing, reframing, validating and differentiating, often within a single
          conversation.
        </p>
        <p>
            The marketers who create sales collateral do the same thing, whether explicitly or ad hoc: they decide what a
            particular buyer needs to hear and write for that.
        </p>
        <p>
          This tool is my attempt to capture what great sellers do and how they adapt. Buyers aren't simply more or less
          sophisticated; they have different configurations of capabilities. Shape a buyer below and see the blend of
          selling motions that configuration calls for.
        </p>
      </header>

      <main className="layout">
        <section className="panel" aria-label="Buyer profile">
          <h2>Buyer profile</h2>
          <div className="toolbar">
            <select value={scenarioId} onChange={(e) => applyScenario(e.target.value)} aria-label="Example buyer scenarios">
              <option value="">Example scenarios…</option>
              {scenarios.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
            <button className="btn" onClick={reset}>
              Reset
            </button>
          </div>
          {activeScenario && <p className="scenario-desc">{activeScenario.description}</p>}
          <ProfileControls
            config={config}
            profile={profile}
            onChange={(p) => {
              setProfile(p);
              setScenarioId("");
            }}
          />
        </section>

        <div className="results-pane">
          <section className="panel" aria-label="Suggested selling profile">
            <h2>Suggested selling profile</h2>
            <RadarChart motions={config.motions} series={radarSeries} />
            <NextActionSummary config={config} result={result} ranking={ranking} />
            <RankedMotions config={config} scores={result.scores} ranking={ranking} tacticEffects={result.tacticEffects} />
            <p className="muted" style={{ fontSize: "0.82rem", marginBottom: 0 }}>
              Scores are independent intensities from 0 to 100, not shares of a whole. Click a motion to see tactics for its current score.
            </p>
          </section>

          <section className="panel" aria-label="Observations">
            <h2>What this suggests</h2>
            <Observations observations={result.observations} />
          </section>

          <section className="panel" aria-label="Score explanation">
            <h2>Why these scores?</h2>
            <p className="muted" style={{ marginTop: 0, fontSize: "0.88rem" }}>
              Each score is a baseline, plus direct influences from each dimension, plus interaction effects.
            </p>
            <Breakdown config={config} result={result} />
          </section>

          <section className="panel" aria-label="About the model">
            <details className="about">
              <summary>About this model</summary>
              <p>
                The weights, interactions and rules are <strong>provisional hypotheses</strong>, not empirically
                validated findings. The point is to make the assumptions behind different selling approaches explicit
                and debatable, not to prescribe a methodology. Nothing here is sent anywhere: the calculation is
                deterministic and runs in your browser, with no AI involved.
              </p>
              <p>
                Model: <strong>{customName ?? config.meta.name}</strong> v{config.meta.version}
              </p>
              <p style={{ marginBottom: 4 }}>
                <strong>Selling motions</strong>
              </p>
              <ul>
                {config.motions.map((m) => (
                  <li key={m.id}>
                    <strong>{m.label}.</strong> {m.purpose}
                  </li>
                ))}
              </ul>
              <p style={{ marginBottom: 4 }}>
                <strong>Distinctions the model tries to respect</strong>
              </p>
              <ul>
                <li>
                  <strong>Clarity is not accuracy.</strong> A buyer can describe the problem crisply and still be wrong.
                </li>
                <li>
                  <strong>Awareness is not capability.</strong> Knowing the options isn't the same as judging them.
                </li>
                <li>
                  <strong>Experience may not transfer.</strong> Experience pursuing an objective is different from
                  implementing a solution, and from doing either in this context.
                </li>
                <li>
                  <strong>Confidence is not competence.</strong>
                </li>
                <li>
                  <strong>Understanding is not commitment.</strong> A buyer can understand everything and still stall, because the
                  decision feels risky, the group disagrees, or they don't trust what they've been told.
                </li>
              </ul>
              <div className="toolbar">
                <input ref={fileRef} type="file" accept="application/json,.json" hidden onChange={(e) => loadModel(e.target.files?.[0])} />
                <button className="btn" onClick={() => fileRef.current?.click()}>
                  Load a model JSON…
                </button>
                {customName && (
                  <button className="btn" onClick={useDefaultModel}>
                    Back to default model
                  </button>
                )}
              </div>
              {error && <div className="notice notice-error">{error}</div>}
            </details>
          </section>
        </div>
      </main>

      <footer className="app-footer">
        Open source. Fork the software <em>and</em> the underlying theory of selling —{" "}
        <a href={REPO_URL} target="_blank" rel="noreferrer">
          view the repository
        </a>
        .
      </footer>
    </>
  );
}
