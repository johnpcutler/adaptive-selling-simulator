import { useCallback, useRef } from "react";

interface Props {
  id: string;
  label: string;
  min: number;
  max: number;
  valueLow: number;
  valueHigh: number;
  onChangeLow: (v: number) => void;
  onChangeHigh: (v: number) => void;
}

/**
 * A dual-handle range slider built from two overlaid native range inputs.
 * The low handle can't exceed the high handle and vice versa.
 * A filled track shows between the two handles.
 */
export function RangeSlider({ id, label, min, max, valueLow, valueHigh, onChangeLow, onChangeHigh }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);

  const pct = (v: number) => ((v - min) / (max - min)) * 100;

  const handleLow = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const v = Number(e.target.value);
      onChangeLow(Math.min(v, valueHigh));
    },
    [valueHigh, onChangeLow],
  );

  const handleHigh = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const v = Number(e.target.value);
      onChangeHigh(Math.max(v, valueLow));
    },
    [valueLow, onChangeHigh],
  );

  return (
    <div className="range-slider" ref={containerRef}>
      <div
        className="range-slider-track"
        style={{ left: `${pct(valueLow)}%`, width: `${pct(valueHigh) - pct(valueLow)}%` }}
      />
      <input
        id={`${id}-low`}
        type="range"
        min={min}
        max={max}
        step={1}
        value={valueLow}
        onChange={handleLow}
        className="range-slider-input range-slider-low"
        aria-label={`${label} minimum`}
      />
      <input
        id={`${id}-high`}
        type="range"
        min={min}
        max={max}
        step={1}
        value={valueHigh}
        onChange={handleHigh}
        className="range-slider-input range-slider-high"
        aria-label={`${label} maximum`}
      />
    </div>
  );
}
