import { useState } from "react";
import { setInfluence, type Curve, type ModelConfig } from "@adaptive-selling/model-engine";
import { NumInput } from "../fields";
import { ConditionsEditor } from "./Conditions";

interface Props {
  config: ModelConfig;
  onChange: (c: ModelConfig) => void;
}

const CURVE_TYPES = ["linear", "power", "threshold"];

export function InfluencesTab({ config, onChange }: Props) {
  const [editing, setEditing] = useState<{ d: string; m: string } | null>(null);
  const find = (d: string, m: string) => config.influences.find((i) => i.dimension === d && i.motion === m);

  const setCurveType = (d: string, m: string, type: string) => {
    const curve: Curve | null =
      type === "linear" ? null : type === "power" ? { type, exponent: 2 } : { type, at: 70, direction: "above" };
    onChange(setInfluence(config, d, m, { curve, weight: find(d, m)?.weight ?? 10 }));
  };

  return (
    <section className="panel">
      <h2>Influence matrix</h2>
      <p className="muted small">
        Each cell is the number of score points a dimension contributes to a motion at its extreme. With the default
        linear curve a dimension at 50 contributes nothing, 100 contributes +weight and 0 contributes −weight. Leave a
        cell empty for no influence. Use a nonlinear curve to make an influence kick in only past a threshold, or
        accelerate toward the extremes.
      </p>
      <div className="matrix-wrap">
        <table className="matrix">
          <thead>
            <tr>
              <th />
              {config.motions.map((m) => (
                <th key={m.id}>{m.label}</th>
              ))}
            </tr>
            <tr className="baseline-row">
              <th>Baseline</th>
              {config.motions.map((m) => (
                <td key={m.id}>
                  <NumInput
                    value={m.baseline}
                    min={0}
                    max={100}
                    onChange={(n) => onChange({ ...config, motions: config.motions.map((x) => (x.id === m.id ? { ...x, baseline: n ?? 0 } : x)) })}
                  />
                </td>
              ))}
            </tr>
          </thead>
          <tbody>
            {config.dimensions.map((d) => (
              <tr key={d.id}>
                <th>{d.label}</th>
                {config.motions.map((m) => {
                  const inf = find(d.id, m.id);
                  const type = inf?.curve?.type ?? "linear";
                  const w = inf?.weight;
                  return (
                    <td key={m.id} className={w ? (w > 0 ? "cell-pos" : "cell-neg") : undefined}>
                      <NumInput
                        value={w}
                        allowEmpty
                        placeholder="–"
                        step={1}
                        onChange={(n) => onChange(setInfluence(config, d.id, m.id, { weight: n ?? 0 }))}
                      />
                      {inf && (
                        <div className="curve">
                          <button
                            className={inf.when?.length ? "btn btn-sm cond-btn cond-on" : "btn btn-sm cond-btn"}
                            title="Only apply this influence when other dimensions meet conditions"
                            onClick={() => setEditing(editing?.d === d.id && editing.m === m.id ? null : { d: d.id, m: m.id })}
                          >
                            {inf.when?.length ? `if·${inf.when.length}` : "+if"}
                          </button>
                          <select value={type} onChange={(e) => setCurveType(d.id, m.id, e.target.value)} aria-label="Curve">
                            {[...new Set([...CURVE_TYPES, type])].map((t) => (
                              <option key={t}>{t}</option>
                            ))}
                          </select>
                          {type === "power" && (
                            <NumInput
                              width={46}
                              step={0.5}
                              min={0.1}
                              value={inf.curve?.exponent ?? 2}
                              onChange={(n) => onChange(setInfluence(config, d.id, m.id, { curve: { ...inf.curve!, exponent: n ?? 2 } }))}
                            />
                          )}
                          {type === "threshold" && (
                            <>
                              <select
                                value={inf.curve?.direction ?? "above"}
                                onChange={(e) =>
                                  onChange(setInfluence(config, d.id, m.id, { curve: { ...inf.curve!, direction: e.target.value as "above" | "below" } }))
                                }
                                aria-label="Direction"
                              >
                                <option value="above">≥</option>
                                <option value="below">≤</option>
                              </select>
                              <NumInput
                                width={46}
                                min={0}
                                max={100}
                                value={inf.curve?.at ?? 70}
                                onChange={(n) => onChange(setInfluence(config, d.id, m.id, { curve: { ...inf.curve!, at: n ?? 70 } }))}
                              />
                            </>
                          )}
                        </div>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {editing && find(editing.d, editing.m) && (
        <div className="row-card" style={{ marginTop: 14 }}>
          <strong>
            {config.dimensions.find((x) => x.id === editing.d)?.label} → {config.motions.find((x) => x.id === editing.m)?.label}
          </strong>
          <p className="muted small" style={{ margin: "4px 0 0" }}>
            This influence applies in proportion to how fully the conditions below hold (fuzzy AND). With no conditions it always applies.
            Example: diagnostic accuracy only affects reframing when the buyer has a diagnosis at all (problem clarity ≥ 50).
          </p>
          <ConditionsEditor
            config={config}
            conditions={find(editing.d, editing.m)?.when ?? []}
            allowMotion={false}
            onChange={(when) => onChange(setInfluence(config, editing.d, editing.m, { when }))}
          />
        </div>
      )}
    </section>
  );
}
