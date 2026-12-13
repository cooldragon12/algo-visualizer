import { describe, expect, it } from "vitest";
import {
  createSearchSteps,
  createSortSteps,
  type SearchAlgorithm,
  type SortAlgorithm,
} from "./algorithms";

describe("sorting algorithms", () => {
  const algorithms: SortAlgorithm[] = ["bubble", "insertion", "comb"];

  it.each(algorithms)("sorts with %s in both directions", (algorithm) => {
    const input = [4, 1, 3, 1, 5, 2];
    const ascendingSteps = createSortSteps(input, algorithm, true);
    const descendingSteps = createSortSteps(input, algorithm, false);

    expect(ascendingSteps[ascendingSteps.length - 1]?.values).toEqual([
      1, 1, 2, 3, 4, 5,
    ]);
    expect(descendingSteps[descendingSteps.length - 1]?.values).toEqual([
      5, 4, 3, 2, 1, 1,
    ]);
    expect(input).toEqual([4, 1, 3, 1, 5, 2]);
  });

  it.each(algorithms)("handles a single value with %s", (algorithm) => {
    const steps = createSortSteps([7], algorithm, true);
    expect(steps[steps.length - 1]?.values).toEqual([7]);
  });
});

describe("search algorithms", () => {
  const algorithms: SearchAlgorithm[] = ["linear", "binary"];

  it.each(algorithms)("finds a target with %s", (algorithm) => {
    const values = algorithm === "binary" ? [1, 3, 5, 7, 9] : [9, 1, 5, 3, 7];
    const steps = createSearchSteps(values, algorithm, 5);
    const result = steps[steps.length - 1];

    expect(result.kind).toBe("found");
    expect(result.values[result.activeIndices[0]]).toBe(5);
  });

  it.each(algorithms)("reports a missing target with %s", (algorithm) => {
    const values = algorithm === "binary" ? [1, 3, 5, 7, 9] : [9, 1, 5, 3, 7];

    const steps = createSearchSteps(values, algorithm, 6);
    expect(steps[steps.length - 1]?.kind).toBe("done");
  });
});
