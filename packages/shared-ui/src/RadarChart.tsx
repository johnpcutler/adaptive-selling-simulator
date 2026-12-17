import type { Motion, ScoreBounds } from "@adaptive-selling/model-engine";

export interface RadarSeries {
  id: string;
  label: string;
  color: string;
  /** motion id -> 0–100 */
  values: Record<string, number>;
  dashed?: boolean;
  /** Optional score bounds for this series. Draws a shaded band between min and max. */
  band?: ScoreBounds;
}

export const SERIES_COLORS = ["#2f5be7", "#e0572f", "#1f9d73", "#9b51e0", "#c28a00", "#0b8aa6"];

interface Props {
  motions: Pick<Motion, "id" | "label">[];
  series: RadarSeries[];
  size?: number;
  showValues?: boolean;
}

const RINGS = [25, 50, 75, 100];
const MARGIN_X = 70;

/** Wrap a label onto at most two lines, breaking at a space near the middle. */
function wrapLabel(label: string): string[] {
  if (label.length <= 14 || !label.includes(" ")) return [label];
  const words = label.split(" ");
  let best = 1;
  let bestDiff = Infinity;
  for (let i = 1; i < words.length; i++) {
    const diff = Math.abs(words.slice(0, i).join(" ").length - words.slice(i).join(" ").length);
    if (diff < bestDiff) { best = i; bestDiff = diff; }
  }
  return [words.slice(0, best).join(" "), words.slice(best).join(" ")];
}

/** A dependency-free SVG radar chart with any number of axes and overlaid series. */
export function RadarChart({ motions, series, size = 420, showValues = true }: Props) {
  const n = motions.length;
  const pad = 62;
  const c = size / 2;
  const r = size / 2 - pad;
  const point = (i: number, v: number): [number, number] => {
    const a = (Math.PI * 2 * i) / n - Math.PI / 2;
    const d = (r * v) / 100;
    return [c + Math.cos(a) * d, c + Math.sin(a) * d];
  };
  const poly = (fn: (i: number) => number) =>
    motions.map((_, i) => point(i, fn(i)).map((x) => x.toFixed(2)).join(",")).join(" ");

  const bandAriaLabel = (s: RadarSeries) => {
    if (!s.band) return "";
    return ` (range: ${motions.map((m) => `${m.label} ${Math.round(s.band!.min[m.id] ?? 0)}–${Math.round(s.band!.max[m.id] ?? 0)}`).join(", ")})`;
  };

  return (
    <svg
      className="radar"
      viewBox={`${-MARGIN_X} 0 ${size + MARGIN_X * 2} ${size}`}
      role="img"
      aria-label={`Radar chart of selling motions: ${series
        .map((s) => `${s.label}: ${motions.map((m) => `${m.label} ${Math.round(s.values[m.id] ?? 0)}`).join(", ")}${bandAriaLabel(s)}`)
        .join("; ")}`}
    >
      {RINGS.map((ring) => (
        <polygon key={ring} points={poly(() => ring)} className={ring === 100 ? "radar-ring radar-ring-outer" : "radar-ring"} />
      ))}
      {motions.map((m, i) => {
        const [x, y] = point(i, 100);
        const [lx, ly] = point(i, 100 + 17);
        const anchor = Math.abs(lx - c) < 6 ? "middle" : lx > c ? "start" : "end";
        const lines = wrapLabel(m.label);
        return (
          <g key={m.id}>
            <line x1={c} y1={c} x2={x} y2={y} className="radar-axis" />
            <text x={lx} y={ly} textAnchor={anchor} className="radar-label" dominantBaseline="middle">
              {lines.map((line, k) => (
                <tspan key={k} x={lx} dy={k === 0 ? (lines.length > 1 ? "-0.5em" : 0) : "1.1em"}>
                  {line}
                </tspan>
              ))}
            </text>
          </g>
        );
      })}
      {RINGS.slice(0, 3).map((ring) => (
        <text key={ring} x={c + 3} y={c - (r * ring) / 100 - 2} className="radar-tick">
          {ring}
        </text>
      ))}
      {series.map((s) => {
        const hasBand = !!s.band;
        return (
          <g key={s.id}>
            {hasBand && (
              <path
                d={
                  `M ${point(0, s.band!.max[motions[0].id] ?? 0).map((x) => x.toFixed(2)).join(",")} ` +
                  motions.slice(1).map((m, i) => `L ${point(i + 1, s.band!.max[m.id] ?? 0).map((x) => x.toFixed(2)).join(",")}`).join(" ") +
                  " Z " +
                  `M ${point(0, s.band!.min[motions[0].id] ?? 0).map((x) => x.toFixed(2)).join(",")} ` +
                  motions.slice(1).map((m, i) => `L ${point(i + 1, s.band!.min[m.id] ?? 0).map((x) => x.toFixed(2)).join(",")}`).join(" ") +
                  " Z"
                }
                fill={s.color}
                fillOpacity={0.12}
                fillRule="evenodd"
                className="radar-band"
              />
            )}
            {hasBand && (
              <>
                <polygon
                  points={poly((i) => s.band!.max[motions[i].id] ?? 0)}
                  fill="none"
                  stroke={s.color}
                  strokeWidth={1}
                  strokeDasharray="4 3"
                  strokeOpacity={0.5}
                  strokeLinejoin="round"
                />
                <polygon
                  points={poly((i) => s.band!.min[motions[i].id] ?? 0)}
                  fill="none"
                  stroke={s.color}
                  strokeWidth={1}
                  strokeDasharray="4 3"
                  strokeOpacity={0.5}
                  strokeLinejoin="round"
                />
              </>
            )}
            <polygon
              points={poly((i) => s.values[motions[i].id] ?? 0)}
              fill={s.color}
              fillOpacity={hasBand ? 0.06 : s.dashed ? 0.04 : 0.18}
              stroke={s.color}
              strokeWidth={2}
              strokeDasharray={s.dashed ? "6 4" : undefined}
              strokeLinejoin="round"
              className="radar-shape"
            />
            {motions.map((m, i) => {
              const v = s.values[m.id] ?? 0;
              const [x, y] = point(i, v);
              return (
                <g key={m.id}>
                  <circle cx={x} cy={y} r={hasBand ? 3 : 3.5} fill={s.color} />
                  {showValues && series.length === 1 && !hasBand && (
                    <text x={x} y={y - 9} textAnchor="middle" className="radar-value">
                      {Math.round(v)}
                    </text>
                  )}
                </g>
              );
            })}
          </g>
        );
      })}
    </svg>
  );
}
