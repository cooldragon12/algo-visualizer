interface PlaybackControlsProps {
  mode: "sort" | "search";
  isRunning: boolean;
  hasStarted: boolean;
  soundEnabled: boolean;
  onSoundChange: (enabled: boolean) => void;
  onTogglePlayback: () => void;
  onGenerate: () => void;
  onRestart: () => void;
}

export default function PlaybackControls({
  mode,
  isRunning,
  hasStarted,
  soundEnabled,
  onSoundChange,
  onTogglePlayback,
  onGenerate,
  onRestart,
}: PlaybackControlsProps) {
  return (
    <>
      {mode === "sort" && (
        <label className="sound-toggle">
          <input
            type="checkbox"
            checked={soundEnabled}
            onChange={(event) => onSoundChange(event.target.checked)}
          />
          <span className="sound-icon" aria-hidden="true">♫</span>
          <span>Sorting sounds</span>
        </label>
      )}
      <div className="button-row">
        <button className="primary-button" onClick={onTogglePlayback}>
          <span aria-hidden="true">{isRunning ? "Ⅱ" : "▶"}</span>
          {isRunning ? "Pause" : hasStarted ? "Resume" : "Start"}
        </button>
        <button
          className="icon-button"
          onClick={onGenerate}
          aria-label="Generate a new array"
          title="Generate a new array"
        >
          <span aria-hidden="true">↻</span>
        </button>
        {hasStarted && !isRunning && (
          <button
            className="icon-button"
            onClick={onRestart}
            aria-label="Restart visualization"
            title="Restart"
          >
            <span aria-hidden="true">⟲</span>
          </button>
        )}
      </div>
    </>
  );
}
