import { useRef, useState } from "react";
import { ConfigValidationError, exportConfig, importConfig, splitConfig, type ModelConfig } from "@adaptive-selling/model-engine";
import { download } from "../fields";

interface Props {
  config: ModelConfig;
  errors: string[];
  onImport: (c: ModelConfig) => void;
  onResetToDefault: () => void;
}

export function IOTab({ config, errors, onImport, onResetToDefault }: Props) {
  const [text, setText] = useState("");
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const tryImport = (source: string) => {
    try {
      onImport(importConfig(source));
      setMsg({ ok: true, text: "Imported. The working model has been replaced." });
      setText("");
    } catch (e) {
      setMsg({ ok: false, text: e instanceof ConfigValidationError ? e.message : String(e) });
    }
  };

  const files = splitConfig(config);

  return (
    <div>
      <section className="panel">
        <h2>Export</h2>
        {errors.length > 0 ? (
          <div className="notice notice-error">Fix these problems before exporting:{"\n"}- {errors.join("\n- ")}</div>
        ) : (
          <>
            <p className="muted small">
              The bundle is a single JSON file the public simulator can load directly (<em>About this model → Load a model JSON</em>).
              To make it the repository default, split it into the five config files and commit them.
            </p>
            <div className="toolbar">
              <button className="btn btn-primary" onClick={() => download("model.json", exportConfig(config))}>Download model.json (bundle)</button>
              <button className="btn" onClick={() => navigator.clipboard.writeText(exportConfig(config))}>Copy JSON</button>
            </div>
            <details>
              <summary>Download as the five repository config files</summary>
              <div className="toolbar" style={{ marginTop: 8 }}>
                {(Object.keys(files) as (keyof typeof files)[]).map((k) => (
                  <button key={k} className="btn btn-sm" onClick={() => download(`${k}.json`, JSON.stringify(files[k], null, 2) + "\n")}>{k}.json</button>
                ))}
              </div>
              <p className="muted small">Or run <code>npm run config:split -- model.json</code> in the repository to write all five into <code>/config</code>.</p>
            </details>
          </>
        )}
      </section>

      <section className="panel">
        <h2>Import</h2>
        <div className="toolbar">
          <input ref={fileRef} type="file" accept="application/json,.json" hidden onChange={async (e) => { const f = e.target.files?.[0]; if (f) tryImport(await f.text()); e.target.value = ""; }} />
          <button className="btn" onClick={() => fileRef.current?.click()}>Import model JSON file…</button>
        </div>
        <textarea rows={6} style={{ width: "100%" }} placeholder="…or paste model JSON here" value={text} onChange={(e) => setText(e.target.value)} />
        <div className="toolbar" style={{ marginTop: 8 }}>
          <button className="btn" disabled={!text.trim()} onClick={() => tryImport(text)}>Import pasted JSON</button>
        </div>
        {msg && <div className={msg.ok ? "notice notice-ok" : "notice notice-error"}>{msg.text}</div>}
      </section>

      <section className="panel">
        <h2>Reset</h2>
        <p className="muted small">Your edits are saved in this browser's local storage. Resetting restores the model and scenarios shipped in the repository.</p>
        <button className="btn btn-danger" onClick={() => { if (confirm("Discard all workbench edits and restore the repository defaults?")) onResetToDefault(); }}>Reset to repository defaults</button>
      </section>
    </div>
  );
}
