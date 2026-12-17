import { useState } from "react";
import { activeTactics, type ModelConfig } from "@adaptive-selling/model-engine";

interface Props {
  config: ModelConfig;
  scores: Record<string, number>;
  /** Motion ids, strongest first. */
  ranking: string[];
}

/**
 * The ranked motion list. Each motion has a chevron that expands to show the
 * tactics tagged for the bucket its current score falls in.
 */
export function RankedMotions({ config, scores, ranking }: Props) {
  const [open, setOpen] = useState<Set<string>>(new Set());
  const motionById = new Map(config.motions.map((m) => [m.id, m]));

  const toggle = (id: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (!next.delete(id)) next.add(id);
      return next;
    });

  return (
    <ul className="motion-list">
      {ranking.map((id) => {
        const m = motionById.get(id)!;
        const { range, tactics } = activeTactics(m, scores[id]);
        const expandable = tactics.length > 0;
        const isOpen = expandable && open.has(id);
        const panelId = `tactics-${id}`;
        return (
          <li key={id} className={isOpen ? "is-open" : undefined}>
            <button
              type="button"
              className="motion-row"
              title={m.purpose}
              aria-expanded={expandable ? isOpen : undefined}
              aria-controls={expandable ? panelId : undefined}
              disabled={!expandable}
              onClick={() => toggle(id)}
            >
              <svg className="chevron" viewBox="0 0 12 12" width="12" height="12" aria-hidden="true" style={{ visibility: expandable ? "visible" : "hidden" }}>
                <path d="M4 2l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="motion-name">{m.label}</span>
              <strong>{Math.round(scores[id])}</strong>
            </button>
            {isOpen && (
              <div className="tactics" id={panelId}>
                <p className="tactics-note">Tactics for a score of {range}</p>
                <ul>
                  {tactics.map((t) => (
                    <li key={t.id} className="tactic">
                      <span className="tactic-label">{t.label}</span>
                      <p>{t.description}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
