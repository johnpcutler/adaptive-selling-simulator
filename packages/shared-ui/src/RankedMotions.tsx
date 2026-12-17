import { useState } from "react";
import { activeTactics, type AggregatedEffects, type ModelConfig, type ScoreBounds } from "@adaptive-selling/model-engine";

interface Props {
  config: ModelConfig;
  scores: Record<string, number>;
  /** Motion ids, strongest first. */
  ranking: string[];
  /** Optional score bounds to display a min–max range next to each score. */
  bounds?: ScoreBounds;
  /** Aggregated tactic effects from interpretation rules. When present, influences tactic selection order and inclusion. */
  tacticEffects?: AggregatedEffects;
}

/**
 * The ranked motion list. Each motion has a chevron that expands to show the
 * tactics tagged for the bucket its current score falls in.
 */
export function RankedMotions({ config, scores, ranking, bounds, tacticEffects }: Props) {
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
        const { range, tactics } = activeTactics(m, scores[id], tacticEffects, config.interpretations?.maxPerRequiredTag);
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
              {bounds && (
                <span className="motion-bounds">
                  {Math.round(bounds.min[id])}–{Math.round(bounds.max[id])}
                </span>
              )}
            </button>
            {isOpen && (
              <div className="tactics" id={panelId}>
                <p className="tactics-note">Tactics for a score of {range}</p>
                <ul>
                  {tactics.map((t) => {
                    const cls = [
                      "tactic",
                      t.deferred && "tactic-deferred",
                      t.conditional && "tactic-conditional",
                      t.conditionTest && "tactic-condition-test",
                      t.availableOnRequest && "tactic-on-request",
                    ].filter(Boolean).join(" ");
                    return (
                      <li key={t.id} className={cls}>
                        <span className="tactic-label">{t.label}</span>
                        {t.deferred && <span className="tactic-marker tactic-marker-deferred">after prerequisite</span>}
                        {t.conditional && <span className="tactic-marker tactic-marker-conditional">if confirmed</span>}
                        {t.conditionTest && <span className="tactic-marker tactic-marker-test">tests hypothesis</span>}
                        {t.availableOnRequest && <span className="tactic-marker tactic-marker-on-request">if they ask</span>}
                        {t.tags && t.tags.length > 0 && (
                          <span className="tactic-tags">{t.tags.map((tag) => tag.replace(/_/g, " ")).join(", ")}</span>
                        )}
                        <p>{t.description}</p>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
