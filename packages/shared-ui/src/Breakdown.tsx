import type { EvaluationResult, ModelConfig } from "@adaptive-selling/model-engine";

interface Props {
  config: ModelConfig;
  result: EvaluationResult;
  /** Only show this motion (otherwise all, as collapsible sections). */
  motionId?: string;
}

const fmt = (n: number) => (n > 0 ? "+" : n < 0 ? "−" : "") + Math.abs(n).toFixed(1);

/** Explains each motion score as baseline + direct influences + interaction effects. */
export function Breakdown({ config, result, motionId }: Props) {
  const motions = config.motions.filter((m) => !motionId || m.id === motionId);
  return (
    <div className="breakdown">
      {motions.map((m) => {
        const b = result.breakdown[m.id];
        if (!b) return null;
        const rows = [
          ...b.direct.map((d) => ({
            key: `d-${d.dimension}`,
            label: `${d.label} (${Math.round(d.value)})${d.activation < 1 ? ` · ${Math.round(d.activation * 100)}% applies` : ""}`,
            value: d.contribution,
          })),
          ...b.interactions.map((i) => ({
            key: `i-${i.id}`,
            label: `${i.label}${i.activation < 1 ? ` · ${Math.round(i.activation * 100)}% active` : ""}`,
            value: i.contribution,
            interaction: true,
          })),
        ]
          .filter((r) => Math.abs(r.value) >= 0.05)
          .sort((a, b) => Math.abs(b.value) - Math.abs(a.value));
        const maxAbs = Math.max(10, ...rows.map((r) => Math.abs(r.value)));
        return (
          <details key={m.id} className="breakdown-motion" open={!!motionId}>
            <summary>
              <span>{m.label}</span>
              <strong>{Math.round(b.score)}</strong>
            </summary>
            <table>
              <tbody>
                <tr>
                  <td>Baseline</td>
                  <td className="num">{b.baseline.toFixed(1)}</td>
                  <td />
                </tr>
                {rows.map((r) => (
                  <tr key={r.key} className={"interaction" in r ? "row-interaction" : undefined}>
                    <td>
                      {"interaction" in r && <span className="tag">interaction</span>}
                      {r.label}
                    </td>
                    <td className="num">{fmt(r.value)}</td>
                    <td className="bar-cell">
                      <span
                        className={r.value >= 0 ? "bar bar-pos" : "bar bar-neg"}
                        style={{ width: `${(Math.abs(r.value) / maxAbs) * 100}%` }}
                      />
                    </td>
                  </tr>
                ))}
                {Math.abs(b.raw - b.score) > 0.05 && (
                  <tr className="row-clamp">
                    <td>Bounded to 0–100 (raw {b.raw.toFixed(1)})</td>
                    <td className="num">{b.score.toFixed(1)}</td>
                    <td />
                  </tr>
                )}
              </tbody>
            </table>
          </details>
        );
      })}
    </div>
  );
}
