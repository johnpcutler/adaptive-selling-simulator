import type { Observation, ObservationKind } from "@adaptive-selling/model-engine";

export const KIND_LABELS: Record<ObservationKind, string> = {
  emphasize: "What to emphasize",
  avoid: "What to avoid",
  assumption: "Hypotheses to test",
  watchout: "Watch-outs",
  prerequisite: "Prerequisites",
  signal: "Progress signals",
};

const ORDER: ObservationKind[] = ["emphasize", "avoid", "assumption", "watchout", "prerequisite", "signal"];

interface Props {
  observations: Observation[];
  showRuleIds?: boolean;
}

/** Rule-derived observations, grouped by kind. */
export function Observations({ observations, showRuleIds }: Props) {
  if (observations.length === 0) {
    return (
      <p className="muted">
        No specific guidance fires for this profile. Move the sliders to a more distinctive buyer to see observations.
      </p>
    );
  }
  return (
    <div className="observations">
      {ORDER.map((kind) => {
        const items = observations.filter((o) => o.kind === kind);
        if (items.length === 0) return null;
        return (
          <section key={kind} className={`obs obs-${kind}`}>
            <h3>{KIND_LABELS[kind]}</h3>
            <ul>
              {items.map((o) => (
                <li key={o.id}>
                  {o.message}
                  {showRuleIds && <code className="rule-id">{o.id}</code>}
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
