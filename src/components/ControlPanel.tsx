import type {
  SearchAlgorithm,
  SortAlgorithm,
} from "../algorithms";
import type { Mode } from "../types";
import ModeSelector from "./ModeSelector";
import PlaybackControls from "./PlaybackControls";
import RangeControl from "./RangeControl";
import SearchSettings from "./SearchSettings";
import SortSettings from "./SortSettings";

interface ControlPanelProps {
  mode: Mode;
  sortAlgorithm: SortAlgorithm;
  searchAlgorithm: SearchAlgorithm;
  ascending: boolean;
  target: number;
  count: number;
  speed: number;
  isRunning: boolean;
  hasStarted: boolean;
  soundEnabled: boolean;
  onModeChange: (mode: Mode) => void;
  onSortAlgorithmChange: (algorithm: SortAlgorithm) => void;
  onSearchAlgorithmChange: (algorithm: SearchAlgorithm) => void;
  onOrderChange: (ascending: boolean) => void;
  onTargetChange: (target: number) => void;
  onCountChange: (count: number) => void;
  onSpeedChange: (speed: number) => void;
  onSoundChange: (enabled: boolean) => void;
  onTogglePlayback: () => void;
  onGenerate: () => void;
  onRestart: () => void;
}

export default function ControlPanel({
  mode,
  sortAlgorithm,
  searchAlgorithm,
  ascending,
  target,
  count,
  speed,
  isRunning,
  hasStarted,
  soundEnabled,
  onModeChange,
  onSortAlgorithmChange,
  onSearchAlgorithmChange,
  onOrderChange,
  onTargetChange,
  onCountChange,
  onSpeedChange,
  onSoundChange,
  onTogglePlayback,
  onGenerate,
  onRestart,
}: ControlPanelProps) {
  return (
    <div className="control-panel">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">VISUALIZER</p>
          <h2>Controls</h2>
        </div>
        <span className={`mode-badge ${mode}`}>
          {mode === "sort" ? "SORTING" : "SEARCHING"}
        </span>
      </div>

      <ModeSelector mode={mode} onChange={onModeChange} />

      {mode === "sort" ? (
        <SortSettings
          algorithm={sortAlgorithm}
          ascending={ascending}
          onAlgorithmChange={onSortAlgorithmChange}
          onOrderChange={onOrderChange}
        />
      ) : (
        <SearchSettings
          algorithm={searchAlgorithm}
          target={target}
          onAlgorithmChange={onSearchAlgorithmChange}
          onTargetChange={onTargetChange}
        />
      )}

      <RangeControl
        id="array-size"
        label="ARRAY SIZE"
        value={count}
        displayValue={String(count)}
        min={8}
        max={72}
        minLabel="8 items"
        maxLabel="72 items"
        onChange={onCountChange}
      />
      <RangeControl
        id="animation-speed"
        label="ANIMATION SPEED"
        value={speed}
        displayValue={speed <= 40 ? "Fast" : speed <= 100 ? "Normal" : "Slow"}
        min={10}
        max={180}
        step={10}
        minLabel="Fast"
        maxLabel="Slow"
        onChange={onSpeedChange}
      />

      <PlaybackControls
        mode={mode}
        isRunning={isRunning}
        hasStarted={hasStarted}
        soundEnabled={soundEnabled}
        onSoundChange={onSoundChange}
        onTogglePlayback={onTogglePlayback}
        onGenerate={onGenerate}
        onRestart={onRestart}
      />
    </div>
  );
}
