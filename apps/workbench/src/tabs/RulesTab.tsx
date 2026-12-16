import { uniqueId, type InterpretationRule, type ModelConfig, type ObservationKind } from "@adaptive-selling/model-engine";
import { KIND_LABELS } from "@adaptive-selling/shared-ui";
import { Field, NumInput } from "../fields";
import { ConditionsEditor } from "./Conditions";

interface Props {
  config: ModelConfig;
  activeIds: Set<string>;
  onChange: (c: ModelConfig) => void;
}

export function RulesTab({ config, activeIds, onChange }: Props) {
  const rules = config.interpretations.rules;
  const setRules = (next: InterpretationRule[]) => onChange({ ...config, interpretations: { ...config.interpretations, rules: next } });
  const patch = (id: string, p: Partial<InterpretationRule>) => setRules(rules.map((r) => (r.id === id ? { ...r, ...p } : r)));

  return (
    <section className="panel">
      <h2>Interpretation rules</h2>
      <p className="muted small">
        Rules turn a profile into observations. A rule shows when its activation is at least its minimum (default 0.5).
        Rules can test dimensions or the computed motion scores. At most{" "}
        <NumInput
          width={44}
          min={1}
          value={config.interpretations.maxPerKind ?? 2}
          onChange={(n) => onChange({ ...config, interpretations: { ...config.interpretations, maxPerKind: n ?? 2 } })}
        />{" "}
        observations of each kind are shown, highest priority first. Rules that fire for the preview profile are highlighted.
      </p>
      {rules.map((r) => (
        <div key={r.id} className={activeIds.has(r.id) ? "row-card row-active" : "row-card"}>
          <div className="row-actions">
            {activeIds.has(r.id) && <span className="tag">firing</span>}
            <button className="btn btn-sm btn-danger" onClick={() => setRules(rules.filter((x) => x.id !== r.id))}>Remove</button>
          </div>
          <div className="grid-fields">
            <Field label="Kind">
              <select value={r.kind} onChange={(e) => patch(r.id, { kind: e.target.value as ObservationKind })}>
                {Object.entries(KIND_LABELS).map(([k, label]) => <option key={k} value={k}>{label}</option>)}
              </select>
            </Field>
            <Field label="Priority"><NumInput width={64} step={0.5} value={r.priority ?? 1} onChange={(n) => patch(r.id, { priority: n })} /></Field>
            <Field label="Min activation"><NumInput width={64} step={0.1} min={0} max={1} value={r.minActivation ?? 0.5} onChange={(n) => patch(r.id, { minActivation: n })} /></Field>
            <Field label="Message" wide>
              <textarea rows={2} value={r.message} onChange={(e) => patch(r.id, { message: e.target.value })} />
            </Field>
          </div>
          <ConditionsEditor config={config} conditions={r.when} allowMotion onChange={(when) => patch(r.id, { when })} />
          <code className="rule-id">{r.id}</code>
        </div>
      ))}
      <button
        className="btn"
        onClick={() =>
          setRules([
            ...rules,
            {
              id: uniqueId("new rule", rules.map((r) => r.id)),
              kind: "emphasize",
              message: "Describe what to do or avoid.",
              when: [{ dimension: config.dimensions[0].id, op: "gte", value: 65 }],
            },
          ])
        }
      >
        + Add rule
      </button>
    </section>
  );
}
