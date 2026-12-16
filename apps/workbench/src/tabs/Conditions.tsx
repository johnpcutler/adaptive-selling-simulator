import type { Condition, ModelConfig } from "@adaptive-selling/model-engine";
import { NumInput } from "../fields";

interface Props {
  config: ModelConfig;
  conditions: Condition[];
  allowMotion: boolean;
  onChange: (c: Condition[]) => void;
}

/** Edits a fuzzy-AND list of conditions on dimensions (and optionally motion scores). */
export function ConditionsEditor({ config, conditions, allowMotion, onChange }: Props) {
  const set = (i: number, patch: Partial<Condition>) => onChange(conditions.map((c, j) => (j === i ? { ...c, ...patch } : c)));
  const targetOf = (c: Condition) => (c.dimension !== undefined ? `d:${c.dimension}` : `m:${c.motion}`);

  return (
    <div className="conditions">
      {conditions.map((c, i) => (
        <div key={i} className="condition">
          <span className="muted small">{i === 0 ? "when" : "and"}</span>
          <select
            value={targetOf(c)}
            onChange={(e) => {
              const [kind, id] = [e.target.value.slice(0, 1), e.target.value.slice(2)];
              onChange(conditions.map((x, j) => (j === i ? { op: x.op, value: x.value, ramp: x.ramp, ...(kind === "d" ? { dimension: id } : { motion: id }) } : x)));
            }}
          >
            <optgroup label="Buyer dimension">
              {config.dimensions.map((d) => (
                <option key={d.id} value={`d:${d.id}`}>{d.label}</option>
              ))}
            </optgroup>
            {allowMotion && (
              <optgroup label="Motion score">
                {config.motions.map((m) => (
                  <option key={m.id} value={`m:${m.id}`}>{m.label} (score)</option>
                ))}
              </optgroup>
            )}
          </select>
          <select value={c.op} onChange={(e) => set(i, { op: e.target.value as "gte" | "lte" })} aria-label="Comparator">
            <option value="gte">≥ (high)</option>
            <option value="lte">≤ (low)</option>
          </select>
          <NumInput value={c.value} min={0} max={100} onChange={(n) => set(i, { value: n ?? 0 })} />
          <span className="muted small">ramp</span>
          <NumInput value={c.ramp} allowEmpty placeholder="15" min={1} max={100} width={52} onChange={(n) => set(i, { ramp: n })} />
          <button className="btn btn-sm btn-danger" onClick={() => onChange(conditions.filter((_, j) => j !== i))} aria-label="Remove condition">×</button>
        </div>
      ))}
      <button
        className="btn btn-sm"
        onClick={() =>
          onChange([...conditions, { ...(config.dimensions[0] ? { dimension: config.dimensions[0].id } : { motion: config.motions[0]?.id }), op: "gte", value: 65 }])
        }
      >
        + condition
      </button>
    </div>
  );
}
