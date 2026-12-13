import type { AlgorithmStep } from "../algorithms";
import type { Mode } from "../types";
import BarChart from "./BarChart";

interface VisualizationPanelProps {
  mode: Mode;
  isRunning: boolean;
  values: number[];
  currentStep?: AlgorithmStep;
  status: string;
}

export default function VisualizationPanel({
  mode,
  isRunning,
  values,
  currentStep,
  status,
}: VisualizationPanelProps) {
  return (
    <div className="visual-panel">
      <div className="visual-heading">
        <div>
          <p className="eyebrow">LIVE VISUALIZATION</p>
          <h2>{mode === "sort" ? "Sorting array" : "Search the array"}</h2>
        </div>
        <span className="live-indicator">
          <i /> {isRunning ? "RUNNING" : "READY"}
        </span>
      </div>

      <BarChart values={values} currentStep={currentStep} />

      <div className="chart-footer">
        <span className="status-message" aria-live="polite">
          <span
            className={`status-dot ${currentStep?.kind === "found" ? "success" : ""}`}
          />
          {status}
        </span>
        <span className="array-count">{values.length} ELEMENTS</span>
      </div>

      <div className="legend">
        <span>
          <i className="legend-default" /> Unsorted
        </span>
        <span>
          <i className="legend-active" /> Comparing
        </span>
        <span>
          <i className="legend-found" /> Found / swapped
        </span>
      </div>
    </div>
  );
}
