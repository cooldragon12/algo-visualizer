import type { AlgorithmStep } from "../algorithms";

interface BarChartProps {
  values: number[];
  currentStep?: AlgorithmStep;
}

export default function BarChart({ values, currentStep }: BarChartProps) {
  const maxValue = Math.max(...values, 1);
  const activeIndices = new Set(currentStep?.activeIndices ?? []);

  return (
    <div
      className={`chart ${values.length > 48 ? "dense" : ""}`}
      role="img"
      aria-label={`${values.length} values shown as bars`}
    >
      {values.map((value, index) => {
        const isActive = activeIndices.has(index);
        const isFound = isActive && currentStep?.kind === "found";
        const isSwapped = isActive && currentStep?.kind === "swap";
        return (
          <div className="bar-column" key={index}>
            <div
              className={`bar${isActive ? " active" : ""}${isFound ? " found" : ""}${isSwapped ? " swapped" : ""}`}
              style={{ height: `${Math.max(7, (value / maxValue) * 100)}%` }}
              title={`Index ${index}: ${value}`}
            >
              {values.length <= 36 && <span>{value}</span>}
            </div>
            {values.length <= 48 && (
              <span className="bar-index">{index}</span>
            )}
          </div>
        );
      })}
    </div>
  );
}
