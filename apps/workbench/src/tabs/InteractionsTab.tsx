import { uniqueId, type ModelConfig } from "@adaptive-selling/model-engine";
import { Field, NumInput } from "../fields";
import { ConditionsEditor } from "./Conditions";

interface Props {
  config: ModelConfig;
  onChange: (c: ModelConfig) => void;
}

export function InteractionsTab({ config, onChange }: Props) {
  const setAll = (interactions: ModelConfig["interactions"]) => onChange({ ...config, interactions });
  const patch = (id: string, p: Partial<ModelConfig["interactions"][number]>) =>
    setAll(config.interactions.map((x) => (x.id === id ? { ...x, ...p } : x)));

  return (
    <section className="panel">
      <h2>Interaction effects</h2>
      <p className="muted small">
        When <em>all</em> conditions hold, each effect adds <code>points × activation</code> to its motion. Activation is
        1 when every condition is fully met and fades linearly to 0 across each condition's ramp (default 15 points), so
        effects switch on gradually rather than at a hard cut-off.
      </p>
      {config.interactions.map((x) => (
        <div key={x.id} className="row-card">
          <div className="row-actions">
            <button className="btn btn-sm btn-danger" onClick={() => setAll(config.interactions.filter((y) => y.id !== x.id))}>Remove</button>
          </div>
          <div className="grid-fields">
            <Field label="Label" wide><input type="text" value={x.label} onChange={(e) => patch(x.id, { label: e.target.value })} /></Field>
            <Field label="Description" wide><input type="text" value={x.description ?? ""} onChange={(e) => patch(x.id, { description: e.target.value })} /></Field>
          </div>
          <ConditionsEditor config={config} conditions={x.when} allowMotion={false} onChange={(when) => patch(x.id, { when })} />
          <div className="effects">
            {x.effects.map((e, i) => (
              <div key={i} className="condition">
                <span className="muted small">then</span>
                <select
                  value={e.motion}
                  onChange={(ev) => patch(x.id, { effects: x.effects.map((y, j) => (j === i ? { ...y, motion: ev.target.value } : y)) })}
                >
                  {config.motions.map((m) => <option key={m.id} value={m.id}>{m.label}</option>)}
                </select>
                <NumInput value={e.points} onChange={(n) => patch(x.id, { effects: x.effects.map((y, j) => (j === i ? { ...y, points: n ?? 0 } : y)) })} />
                <span className="muted small">points</span>
                <button className="btn btn-sm btn-danger" disabled={x.effects.length <= 1} onClick={() => patch(x.id, { effects: x.effects.filter((_, j) => j !== i) })} aria-label="Remove effect">×</button>
              </div>
            ))}
            <button className="btn btn-sm" onClick={() => patch(x.id, { effects: [...x.effects, { motion: config.motions[0].id, points: 10 }] })}>+ effect</button>
          </div>
        </div>
      ))}
      <button
        className="btn"
        onClick={() =>
          setAll([
            ...config.interactions,
            {
              id: uniqueId("new interaction", config.interactions.map((x) => x.id)),
              label: "New interaction",
              when: [{ dimension: config.dimensions[0].id, op: "gte", value: 65 }],
              effects: [{ motion: config.motions[0].id, points: 10 }],
            },
          ])
        }
      >
        + Add interaction
      </button>
    </section>
  );
}
