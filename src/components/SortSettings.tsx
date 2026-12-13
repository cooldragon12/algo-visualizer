import type { SortAlgorithm } from "../algorithms";

interface SortSettingsProps {
  algorithm: SortAlgorithm;
  ascending: boolean;
  onAlgorithmChange: (algorithm: SortAlgorithm) => void;
  onOrderChange: (ascending: boolean) => void;
}

export default function SortSettings({
  algorithm,
  ascending,
  onAlgorithmChange,
  onOrderChange,
}: SortSettingsProps) {
  return (
    <>
      <div className="control-group">
        <label className="field-label" htmlFor="sort-algorithm">
          ALGORITHM
        </label>
        <select
          id="sort-algorithm"
          value={algorithm}
          onChange={(event) =>
            onAlgorithmChange(event.target.value as SortAlgorithm)
          }
        >
          <option value="bubble">Bubble Sort</option>
          <option value="insertion">Insertion Sort</option>
          <option value="comb">Comb Sort</option>
        </select>
      </div>
      <div className="control-group">
        <span className="field-label">ORDER</span>
        <div className="segmented order-control">
          <button
            className={ascending ? "selected" : ""}
            onClick={() => onOrderChange(true)}
            aria-pressed={ascending}
          >
            Ascending
          </button>
          <button
            className={!ascending ? "selected" : ""}
            onClick={() => onOrderChange(false)}
            aria-pressed={!ascending}
          >
            Descending
          </button>
        </div>
      </div>
    </>
  );
}
