import type { SearchAlgorithm } from "../algorithms";

interface SearchSettingsProps {
  algorithm: SearchAlgorithm;
  target: number;
  onAlgorithmChange: (algorithm: SearchAlgorithm) => void;
  onTargetChange: (target: number) => void;
}

export default function SearchSettings({
  algorithm,
  target,
  onAlgorithmChange,
  onTargetChange,
}: SearchSettingsProps) {
  return (
    <>
      <div className="control-group">
        <label className="field-label" htmlFor="search-algorithm">
          ALGORITHM
        </label>
        <select
          id="search-algorithm"
          value={algorithm}
          onChange={(event) =>
            onAlgorithmChange(event.target.value as SearchAlgorithm)
          }
        >
          <option value="linear">Linear Search</option>
          <option value="binary">Binary Search</option>
        </select>
      </div>
      <div className="control-group">
        <label className="field-label" htmlFor="target-value">
          TARGET VALUE
        </label>
        <input
          id="target-value"
          type="number"
          min="5"
          max="100"
          value={target}
          onChange={(event) => onTargetChange(Number(event.target.value))}
        />
      </div>
    </>
  );
}
