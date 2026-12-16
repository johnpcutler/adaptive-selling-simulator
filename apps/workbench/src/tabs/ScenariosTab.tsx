import { useMemo, useState } from "react";
import {
  checkScenarios,
  defaultProfile,
  evaluate,
  rankMotions,
  uniqueId,
  type BuyerProfile,
  type ModelConfig,
  type Scenario,
} from "@adaptive-selling/model-engine";
import { Observations, RadarChart, SERIES_COLORS } from "@adaptive-selling/shared-ui";
import { download } from "../fields";

interface Props {
  config: ModelConfig;
  scenarios: Scenario[];
  setScenarios: (s: Scenario[]) => void;
  profile: BuyerProfile;
  setProfile: (p: BuyerProfile) => void;
  selected: string[];
  setSelected: (ids: string[]) => void;
}

export function ScenariosTab({ config, scenarios, setScenarios, profile, setProfile, selected, setSelected }: Props) {
  const [name, setName] = useState("");
  const checks = useMemo(() => checkScenarios(config, scenarios, 3), [config, scenarios]);
  const checkById = new Map(checks.map((c) => [c.scenario.id, c]));
  const chosen = scenarios.filter((s) => selected.includes(s.id));
  const patch = (id: string, p: Partial<Scenario>) => setScenarios(scenarios.map((s) => (s.id === id ? { ...s, ...p } : s)));

  const save = () => {
    const n = name.trim();
    if (!n) return;
    const id = uniqueId(n, scenarios.map((s) => s.id));
    setScenarios([...scenarios, { id, name: n, description: "", values: { ...profile }, expectedEmphasis: [] }]);
    setSelected([...selected, id]);
    setName("");
  };

  const toggle = (id: string) => setSelected(selected.includes(id) ? selected.filter((x) => x !== id) : [...selected, id].slice(-6));
  const passing = checks.filter((c) => c.passed || c.scenario.expectedEmphasis.length === 0).length;

  return (
    <div>
      <section className="panel">
        <h2>Scenarios</h2>
        <p className="muted small">
          Scenarios double as plausibility tests: every motion listed under "expected emphasis" should rank in the top
          three. <strong>{passing} of {scenarios.length}</strong> pass under the current model.
        </p>
        <div className="toolbar">
          <input type="text" placeholder="Name for the current preview profile…" value={name} onChange={(e) => setName(e.target.value)} onKeyDown={(e) => e.key === "Enter" && save()} style={{ flex: 1, minWidth: 220 }} />
          <button className="btn btn-primary" disabled={!name.trim()} onClick={save}>Save current profile as scenario</button>
          <button className="btn" onClick={() => download("scenarios.json", JSON.stringify({ scenarios }, null, 2))}>Export scenarios.json</button>
        </div>
        {scenarios.map((s) => {
          const c = checkById.get(s.id)!;
          return (
            <div key={s.id} className="row-card">
              <div className="row-actions">
                <label className="inline"><input type="checkbox" checked={selected.includes(s.id)} onChange={() => toggle(s.id)} /> compare</label>
                <button className="btn btn-sm" onClick={() => setProfile({ ...defaultProfile(config), ...s.values })}>Load into preview</button>
                <button className="btn btn-sm" title="Overwrite this scenario with the preview profile" onClick={() => patch(s.id, { values: { ...profile } })}>Update from preview</button>
                <button className="btn btn-sm btn-danger" onClick={() => { setScenarios(scenarios.filter((x) => x.id !== s.id)); setSelected(selected.filter((x) => x !== s.id)); }}>Delete</button>
              </div>
              <div className="grid-fields">
                <label className="field"><span>Name</span><input type="text" value={s.name} onChange={(e) => patch(s.id, { name: e.target.value })} /></label>
                <label className="field field-wide"><span>Description</span><input type="text" value={s.description} onChange={(e) => patch(s.id, { description: e.target.value })} /></label>
              </div>
              <div className="chips">
                <span className="muted small">Expected emphasis:</span>
                {config.motions.map((m) => {
                  const on = s.expectedEmphasis.includes(m.id);
                  return (
                    <label key={m.id} className={on ? "chip chip-on" : "chip"}>
                      <input type="checkbox" hidden checked={on} onChange={() => patch(s.id, { expectedEmphasis: on ? s.expectedEmphasis.filter((x) => x !== m.id) : [...s.expectedEmphasis, m.id] })} />
                      {m.label}
                    </label>
                  );
                })}
                {s.expectedEmphasis.length > 0 && (
                  <span className={c.passed ? "status status-ok" : "status status-bad"}>
                    {c.passed ? "✓ plausible" : `✗ missing from top 3: ${c.missing.map((m) => config.motions.find((x) => x.id === m)?.label ?? m).join(", ")}`}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </section>

      {chosen.length > 0 && (
        <section className="panel">
          <h2>Side by side</h2>
          {chosen.length > 1 && (
            <>
              <RadarChart
                motions={config.motions}
                series={chosen.map((s, i) => ({ id: s.id, label: s.name, color: SERIES_COLORS[i % SERIES_COLORS.length], values: evaluate(config, s.values).scores }))}
                size={400}
              />
              <div className="legend">
                {chosen.map((s, i) => (
                  <span key={s.id}><i style={{ background: SERIES_COLORS[i % SERIES_COLORS.length] }} />{s.name}</span>
                ))}
              </div>
            </>
          )}
          <div className="compare-grid">
            {chosen.map((s, i) => {
              const r = evaluate(config, s.values);
              const rank = rankMotions(config, r.scores);
              return (
                <div key={s.id} className="compare-card">
                  <h3 style={{ color: SERIES_COLORS[i % SERIES_COLORS.length] }}>{s.name}</h3>
                  <RadarChart motions={config.motions} series={[{ id: s.id, label: s.name, color: SERIES_COLORS[i % SERIES_COLORS.length], values: r.scores }]} size={300} />
                  <ol className="rank">
                    {rank.map((id) => (
                      <li key={id}>{config.motions.find((m) => m.id === id)?.label}<strong>{Math.round(r.scores[id])}</strong></li>
                    ))}
                  </ol>
                  <Observations observations={r.observations} />
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
