interface RangeControlProps {
  id: string;
  label: string;
  value: number;
  displayValue: string;
  min: number;
  max: number;
  step?: number;
  minLabel: string;
  maxLabel: string;
  onChange: (value: number) => void;
}

export default function RangeControl({
  id,
  label,
  value,
  displayValue,
  min,
  max,
  step = 1,
  minLabel,
  maxLabel,
  onChange,
}: RangeControlProps) {
  return (
    <div className="control-group">
      <div className="field-row">
        <label className="field-label" htmlFor={id}>
          {label}
        </label>
        <span className="value-chip">{displayValue}</span>
      </div>
      <input
        id={id}
        className="range-input"
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
      />
      <div className="range-labels">
        <span>{minLabel}</span>
        <span>{maxLabel}</span>
      </div>
    </div>
  );
}
