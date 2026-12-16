import type { BuyerProfile, ModelConfig } from "@adaptive-selling/model-engine";

interface Props {
  config: ModelConfig;
  profile: BuyerProfile;
  onChange: (profile: BuyerProfile) => void;
}

/** Sliders grouped by category, generated entirely from the model configuration. */
export function ProfileControls({ config, profile, onChange }: Props) {
  return (
    <div className="controls">
      {config.categories.map((cat) => {
        const dims = config.dimensions.filter((d) => d.category === cat.id);
        if (dims.length === 0) return null;
        return (
          <fieldset key={cat.id} className="category">
            <legend>{cat.label}</legend>
            {cat.description && <p className="category-desc">{cat.description}</p>}
            {dims.map((d) => {
              const value = profile[d.id] ?? d.default ?? 50;
              const id = `dim-${d.id}`;
              return (
                <div key={d.id} className="dimension">
                  <div className="dimension-head">
                    <label htmlFor={id}>{d.label}</label>
                    <output htmlFor={id}>{Math.round(value)}</output>
                  </div>
                  <p className="dimension-desc">{d.description}</p>
                  <input
                    id={id}
                    type="range"
                    min={0}
                    max={100}
                    step={1}
                    value={value}
                    onChange={(e) => onChange({ ...profile, [d.id]: Number(e.target.value) })}
                  />
                  <div className="endpoints">
                    <span>{d.low}</span>
                    <span>{d.high}</span>
                  </div>
                </div>
              );
            })}
          </fieldset>
        );
      })}
    </div>
  );
}
