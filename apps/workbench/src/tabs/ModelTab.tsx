import {
  moveItem,
  removeCategory,
  removeDimension,
  removeMotion,
  renameCategory,
  renameDimension,
  renameMotion,
  uniqueId,
  type ModelConfig,
} from "@adaptive-selling/model-engine";
import { Field, NumInput } from "../fields";

interface Props {
  config: ModelConfig;
  onChange: (c: ModelConfig) => void;
}

function IdInput({ value, onCommit }: { value: string; onCommit: (v: string) => void }) {
  return (
    <input
      type="text"
      className="mono"
      defaultValue={value}
      key={value}
      onBlur={(e) => {
        const v = e.target.value.trim().replace(/\s+/g, "_");
        if (v && v !== value) onCommit(v);
        else e.target.value = value;
      }}
      title="Renaming an id updates every reference to it."
    />
  );
}

export function ModelTab({ config, onChange }: Props) {
  const upd = (patch: Partial<ModelConfig>) => onChange({ ...config, ...patch });
  const taken = (xs: { id: string }[]) => xs.map((x) => x.id);

  return (
    <div>
      <section className="panel">
        <h2>Model details</h2>
        <div className="grid-fields">
          <Field label="Name">
            <input type="text" value={config.meta.name} onChange={(e) => upd({ meta: { ...config.meta, name: e.target.value } })} />
          </Field>
          <Field label="Version">
            <input type="text" value={config.meta.version} onChange={(e) => upd({ meta: { ...config.meta, version: e.target.value } })} />
          </Field>
          <Field label="Description" wide>
            <input type="text" value={config.meta.description ?? ""} onChange={(e) => upd({ meta: { ...config.meta, description: e.target.value } })} />
          </Field>
        </div>
      </section>

      <section className="panel">
        <h2>Categories</h2>
        {config.categories.map((c, i) => (
          <div key={c.id} className="row-card">
            <div className="row-actions">
              <button className="btn btn-sm" disabled={i === 0} onClick={() => upd({ categories: moveItem(config.categories, i, -1) })} aria-label="Move up">↑</button>
              <button className="btn btn-sm" disabled={i === config.categories.length - 1} onClick={() => upd({ categories: moveItem(config.categories, i, 1) })} aria-label="Move down">↓</button>
              <button className="btn btn-sm btn-danger" disabled={config.categories.length <= 1} onClick={() => onChange(removeCategory(config, c.id))}>Remove</button>
            </div>
            <div className="grid-fields">
              <Field label="Label">
                <input type="text" value={c.label} onChange={(e) => upd({ categories: config.categories.map((x) => (x.id === c.id ? { ...x, label: e.target.value } : x)) })} />
              </Field>
              <Field label="Id">
                <IdInput value={c.id} onCommit={(v) => onChange(renameCategory(config, c.id, uniqueId(v, taken(config.categories))))} />
              </Field>
              <Field label="Description" wide>
                <input type="text" value={c.description ?? ""} onChange={(e) => upd({ categories: config.categories.map((x) => (x.id === c.id ? { ...x, description: e.target.value } : x)) })} />
              </Field>
            </div>
          </div>
        ))}
        <button
          className="btn"
          onClick={() => upd({ categories: [...config.categories, { id: uniqueId("new category", taken(config.categories)), label: "New category" }] })}
        >
          + Add category
        </button>
      </section>

      <section className="panel">
        <h2>Buyer dimensions</h2>
        {config.dimensions.map((d, i) => {
          const set = (patch: Partial<typeof d>) => upd({ dimensions: config.dimensions.map((x) => (x.id === d.id ? { ...x, ...patch } : x)) });
          return (
            <div key={d.id} className="row-card">
              <div className="row-actions">
                <button className="btn btn-sm" disabled={i === 0} onClick={() => upd({ dimensions: moveItem(config.dimensions, i, -1) })} aria-label="Move up">↑</button>
                <button className="btn btn-sm" disabled={i === config.dimensions.length - 1} onClick={() => upd({ dimensions: moveItem(config.dimensions, i, 1) })} aria-label="Move down">↓</button>
                <button className="btn btn-sm btn-danger" onClick={() => onChange(removeDimension(config, d.id))}>Remove</button>
              </div>
              <div className="grid-fields">
                <Field label="Label"><input type="text" value={d.label} onChange={(e) => set({ label: e.target.value })} /></Field>
                <Field label="Id"><IdInput value={d.id} onCommit={(v) => onChange(renameDimension(config, d.id, uniqueId(v, taken(config.dimensions))))} /></Field>
                <Field label="Category">
                  <select value={d.category} onChange={(e) => set({ category: e.target.value })}>
                    {config.categories.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
                  </select>
                </Field>
                <Field label="Default (0–100)">
                  <NumInput value={d.default ?? 50} min={0} max={100} onChange={(n) => set({ default: n })} />
                </Field>
                <Field label="Description" wide><input type="text" value={d.description} onChange={(e) => set({ description: e.target.value })} /></Field>
                <Field label="Low endpoint (0)"><input type="text" value={d.low} onChange={(e) => set({ low: e.target.value })} /></Field>
                <Field label="High endpoint (100)"><input type="text" value={d.high} onChange={(e) => set({ high: e.target.value })} /></Field>
              </div>
            </div>
          );
        })}
        <button
          className="btn"
          onClick={() =>
            upd({
              dimensions: [
                ...config.dimensions,
                { id: uniqueId("new dimension", taken(config.dimensions)), label: "New dimension", category: config.categories[0]?.id ?? "", description: "", low: "Low", high: "High" },
              ],
            })
          }
        >
          + Add dimension
        </button>
        <p className="muted small">New dimensions appear in the simulator automatically. Give them influences on the Influences tab.</p>
      </section>

      <section className="panel">
        <h2>Selling motions</h2>
        {config.motions.map((m, i) => {
          const set = (patch: Partial<typeof m>) => upd({ motions: config.motions.map((x) => (x.id === m.id ? { ...x, ...patch } : x)) });
          return (
            <div key={m.id} className="row-card">
              <div className="row-actions">
                <button className="btn btn-sm" disabled={i === 0} onClick={() => upd({ motions: moveItem(config.motions, i, -1) })} aria-label="Move up">↑</button>
                <button className="btn btn-sm" disabled={i === config.motions.length - 1} onClick={() => upd({ motions: moveItem(config.motions, i, 1) })} aria-label="Move down">↓</button>
                <button className="btn btn-sm btn-danger" onClick={() => onChange(removeMotion(config, m.id))}>Remove</button>
              </div>
              <div className="grid-fields">
                <Field label="Label"><input type="text" value={m.label} onChange={(e) => set({ label: e.target.value })} /></Field>
                <Field label="Id"><IdInput value={m.id} onCommit={(v) => onChange(renameMotion(config, m.id, uniqueId(v, taken(config.motions))))} /></Field>
                <Field label="Baseline (0–100)"><NumInput value={m.baseline} min={0} max={100} onChange={(n) => set({ baseline: n ?? 0 })} /></Field>
                <Field label="Purpose" wide><input type="text" value={m.purpose} onChange={(e) => set({ purpose: e.target.value })} /></Field>
              </div>
            </div>
          );
        })}
        <button
          className="btn"
          onClick={() => upd({ motions: [...config.motions, { id: uniqueId("new motion", taken(config.motions)), label: "New motion", purpose: "", baseline: 30 }] })}
        >
          + Add motion
        </button>
      </section>
    </div>
  );
}
