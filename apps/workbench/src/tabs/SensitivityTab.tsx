import { useMemo, useState } from "react";
import { sensitivity, type BuyerProfile, type ModelConfig } from "@adaptive-selling/model-engine";
import { SERIES_COLORS } from "@adaptive-selling/shared-ui";

interface Props {
  config: ModelConfig;
  profile: BuyerProfile;
}

export function SensitivityTab({ config, profile }: Props) {
  const [dimId, setDimId] = useState(config.dimensions[0]?.id ?? "");
  const dim = config.dimensions.find((d) => d.id === dimId) ?? config.dimensions[0];
  const points = useMemo(() => (dim ? sensitivity(config, profile, dim.id, 41) : []), [config, profile, dim]);
  if (!dim) return null;

  const W = 640, H = 340, L = 44, R = 16, T = 14, B = 36;
  const x = (v: number) => L + ((W - L - R) * v) / 100;
  const y = (v: number) => T + (H - T - B) * (1 - v / 100);
  const current = profile[dim.id] ?? dim.default ?? 50;

  return (
    <section className="panel">
      <h2>Sensitivity analysis</h2>
      <p className="muted small">Sweeps one dimension from 0 to 100 while holding the rest of the preview profile fixed. Kinks show where interactions switch on.</p>
      <div className="toolbar">
        <select value={dim.id} onChange={(e) => setDimId(e.target.value)} style={{ maxWidth: 320 }}>
          {config.dimensions.map((d) => <option key={d.id} value={d.id}>{d.label}</option>)}
        </select>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Motion scores as ${dim.label} varies from 0 to 100`}>
        {[0, 25, 50, 75, 100].map((t) => (
          <g key={t}>
            <line x1={L} x2={W - R} y1={y(t)} y2={y(t)} className="radar-ring" />
            <text x={L - 8} y={y(t) + 4} textAnchor="end" className="radar-tick">{t}</text>
            <text x={x(t)} y={H - B + 16} textAnchor="middle" className="radar-tick">{t}</text>
          </g>
        ))}
        <line x1={x(current)} x2={x(current)} y1={T} y2={H - B} stroke="#999" strokeDasharray="4 3" />
        <text x={x(current)} y={T - 2} textAnchor="middle" className="radar-tick">current: {Math.round(current)}</text>
        {config.motions.map((m, i) => (
          <polyline key={m.id} fill="none" stroke={SERIES_COLORS[i % SERIES_COLORS.length]} strokeWidth={2} points={points.map((p) => `${x(p.value)},${y(p.scores[m.id])}`).join(" ")} />
        ))}
        <text x={(L + W - R) / 2} y={H - 4} textAnchor="middle" className="radar-label">{dim.label}</text>
      </svg>
      <div className="legend">
        {config.motions.map((m, i) => <span key={m.id}><i style={{ background: SERIES_COLORS[i % SERIES_COLORS.length] }} />{m.label}</span>)}
      </div>
      <table className="plain">
        <thead>
          <tr><th>{dim.label}</th>{config.motions.map((m) => <th key={m.id}>{m.label}</th>)}</tr>
        </thead>
        <tbody>
          {points.filter((_, i) => i % 5 === 0).map((p) => (
            <tr key={p.value}><td>{p.value}</td>{config.motions.map((m) => <td key={m.id}>{Math.round(p.scores[m.id])}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
