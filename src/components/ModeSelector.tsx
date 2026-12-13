import type { Mode } from "../types";

interface ModeSelectorProps {
  mode: Mode;
  onChange: (mode: Mode) => void;
}

export default function ModeSelector({ mode, onChange }: ModeSelectorProps) {
  return (
    <div className="control-group">
      <span className="field-label">MODE</span>
      <div className="segmented">
        <button
          className={mode === "sort" ? "selected" : ""}
          onClick={() => onChange("sort")}
          aria-pressed={mode === "sort"}
        >
          <span aria-hidden="true">↕</span> Sort
        </button>
        <button
          className={mode === "search" ? "selected" : ""}
          onClick={() => onChange("search")}
          aria-pressed={mode === "search"}
        >
          <span aria-hidden="true">⌕</span> Search
        </button>
      </div>
    </div>
  );
}
