import { useRef, useState } from "react";
import {
  checkScenarios,
  compareModels,
  ConfigValidationError,
  evaluate,
  importConfig,
  type BuyerProfile,
  type ModelConfig,
  type Scenario,
} from "@adaptive-selling/model-engine";
import { Observations, RadarChart } from "@adaptive-selling/shared-ui";

interface Props {
  config: ModelConfig;
  reference: ModelConfig;
  setReference: (c: ModelConfig) => void;
  profile: BuyerProfile;
  scenarios: Scenario[];
}

export function CompareTab({ config, reference, setReference, profile, scenarios }: Props) {
  const [error, setError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const rows = compareModels(reference, config, profile);
  const a = evaluate(reference, profile);
  const b = evaluate(config, profile);
  const label = (id: string) => (config.motions.find((m) => m.id === id) ?? reference.motions.find((m) => m.id === id))?.label ?? id;
  const checksA = checkScenarios(reference, scenarios, 3);
  const checksB = checkScenarios(config, scenarios, 3);
  const ok = (cs: typeof checksA) => cs.filter((c) => c.passed).length;
  const motions = config.motions;

  return (
    <section className="panel">
      <h2>Compare two model configurations</h2>
      <p className="muted small">
        The reference model (dashed) and your working model (solid), evaluated against the same preview profile.
      </p>
      <div className="toolbar">
        <button className="btn" onClick={() => setReference(structuredClone(config))}>Set reference = working model</button>
        <input ref={fileRef} type="file" accept="application/json,.json" hidden onChange={async (e) => {
          const f = e.target.files?.[0];
          if (!f) return;
          try { setReference(importConfig(await f.text())); setError(null); }
          catch (err) { setError(err instanceof ConfigValidationError ? err.message : String(err)); }
          e.target.value = "";
        }} />
        <button className="btn" onClick={() => fileRef.current?.click()}>Load reference from JSON…</button>
        <span className="muted small">Reference: <strong>{reference.meta.name}</strong> v{reference.meta.version}</span>
      </div>
      {error && <div className="notice notice-error">{error}</div>}
      <RadarChart
        motions={motions}
        series={[
          { id: "ref", label: "Reference", color: "#888", values: a.scores, dashed: true },
          { id: "work", label: "Working", color: "#2f5be7", values: b.scores },
        ]}
        size={400}
      />
      <div className="legend">
        <span><i style={{ background: "#888" }} />Reference</span>
        <span><i style={{ background: "#2f5be7" }} />Working</span>
      </div>
      <table className="plain">
        <thead><tr><th>Motion</th><th>Reference</th><th>Working</th><th>Δ</th></tr></thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.motion}>
              <td>{label(r.motion)}</td>
              <td>{r.a.toFixed(1)}</td>
              <td>{r.b.toFixed(1)}</td>
              <td className={Math.abs(r.delta) < 0.05 ? "" : r.delta > 0 ? "delta-pos" : "delta-neg"}>{r.delta > 0 ? "+" : ""}{r.delta.toFixed(1)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="small">
        Scenario plausibility: reference <strong>{ok(checksA)}/{scenarios.length}</strong> → working <strong>{ok(checksB)}/{scenarios.length}</strong>
      </p>
      <div className="compare-grid">
        <div className="compare-card"><h3>Reference observations</h3><Observations observations={a.observations} /></div>
        <div className="compare-card"><h3>Working observations</h3><Observations observations={b.observations} /></div>
      </div>
    </section>
  );
}
