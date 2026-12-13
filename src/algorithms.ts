export type SortAlgorithm = "bubble" | "insertion" | "comb";
export type SearchAlgorithm = "linear" | "binary";
export type StepKind = "compare" | "swap" | "found" | "done";

export interface AlgorithmStep {
  values: number[];
  activeIndices: number[];
  kind: StepKind;
  message: string;
}

function step(
  values: number[],
  activeIndices: number[],
  kind: StepKind,
  message: string,
): AlgorithmStep {
  return { values: [...values], activeIndices, kind, message };
}

export function createSortSteps(
  input: number[],
  algorithm: SortAlgorithm,
  ascending: boolean,
): AlgorithmStep[] {
  const values = [...input];
  const steps: AlgorithmStep[] = [];
  const outOfOrder = (left: number, right: number) =>
    ascending ? left > right : left < right;

  if (algorithm === "bubble") {
    for (let end = values.length - 1; end > 0; end -= 1) {
      for (let index = 0; index < end; index += 1) {
        if (outOfOrder(values[index], values[index + 1])) {
          [values[index], values[index + 1]] = [
            values[index + 1],
            values[index],
          ];
          steps.push(
            step(values, [index, index + 1], "swap", "Swapping out-of-order values"),
          );
        } else {
          steps.push(
            step(values, [index, index + 1], "compare", "Comparing neighboring values"),
          );
        }
      }
    }
  } else if (algorithm === "insertion") {
    for (let index = 1; index < values.length; index += 1) {
      const current = values[index];
      let cursor = index - 1;
      while (cursor >= 0) {
        if (!outOfOrder(values[cursor], current)) {
          steps.push(
            step(values, [cursor, cursor + 1], "compare", "Value is in the correct position"),
          );
          break;
        }
        values[cursor + 1] = values[cursor];
        steps.push(
          step(values, [cursor, cursor + 1], "swap", "Shifting a value to make room"),
        );
        cursor -= 1;
      }
      values[cursor + 1] = current;
    }
  } else {
    let gap = values.length;
    let swapped = true;
    while (gap > 1 || swapped) {
      gap = Math.max(1, Math.floor((gap * 10) / 13));
      swapped = false;
      for (let index = 0; index + gap < values.length; index += 1) {
        const other = index + gap;
        if (outOfOrder(values[index], values[other])) {
          [values[index], values[other]] = [values[other], values[index]];
          swapped = true;
          steps.push(
            step(values, [index, other], "swap", "Swapping values across the current gap"),
          );
        } else {
          steps.push(
            step(values, [index, other], "compare", "Comparing values across the current gap"),
          );
        }
      }
    }
  }

  steps.push(step(values, [], "done", "Sorting complete"));
  return steps;
}

export function createSearchSteps(
  values: number[],
  algorithm: SearchAlgorithm,
  target: number,
): AlgorithmStep[] {
  const steps: AlgorithmStep[] = [];

  if (algorithm === "linear") {
    for (let index = 0; index < values.length; index += 1) {
      if (values[index] === target) {
        steps.push(
          step(values, [index], "found", `Found ${target} at index ${index}`),
        );
        return steps;
      }
      steps.push(
        step(values, [index], "compare", `Checking index ${index}`),
      );
    }
  } else {
    let low = 0;
    let high = values.length - 1;
    while (low <= high) {
      const middle = low + Math.floor((high - low) / 2);
      if (values[middle] === target) {
        steps.push(
          step(values, [middle], "found", `Found ${target} at index ${middle}`),
        );
        return steps;
      }
      steps.push(
        step(values, [middle], "compare", `Checking the middle value at index ${middle}`),
      );
      if (values[middle] < target) {
        low = middle + 1;
      } else {
        high = middle - 1;
      }
    }
  }

  steps.push(step(values, [], "done", `${target} was not found`));
  return steps;
}
