import { useEffect, useMemo, useState } from "react";
import {
  createSearchSteps,
  createSortSteps,
  type AlgorithmStep,
  type SearchAlgorithm,
  type SortAlgorithm,
} from "./algorithms";
import AppFooter from "./components/AppFooter";
import AppHeader from "./components/AppHeader";
import ControlPanel from "./components/ControlPanel";
import IntroSection from "./components/IntroSection";
import VisualizationPanel from "./components/VisualizationPanel";
import type { Mode } from "./types";
import { useSortSound } from "./useSortSound";

function generateValues(count: number): number[] {
  return Array.from({ length: count }, () => Math.floor(Math.random() * 96) + 5);
}

function App() {
  const [mode, setMode] = useState<Mode>("sort");
  const [sortAlgorithm, setSortAlgorithm] = useState<SortAlgorithm>("bubble");
  const [searchAlgorithm, setSearchAlgorithm] =
    useState<SearchAlgorithm>("linear");
  const [ascending, setAscending] = useState(true);
  const [count, setCount] = useState(36);
  const [sourceValues, setSourceValues] = useState(() => generateValues(36));
  const [target, setTarget] = useState(() => sourceValues[0] ?? 0);
  const [speed, setSpeed] = useState(55);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [steps, setSteps] = useState<AlgorithmStep[]>([]);
  const [stepIndex, setStepIndex] = useState(-1);
  const [isRunning, setIsRunning] = useState(false);

  const isBinarySearch = mode === "search" && searchAlgorithm === "binary";
  const baseValues = useMemo(
    () =>
      isBinarySearch
        ? [...sourceValues].sort((a, b) => a - b)
        : sourceValues,
    [isBinarySearch, sourceValues],
  );
  const currentStep = steps[stepIndex];
  const displayedValues = currentStep?.values ?? baseValues;
  const { activateAudio, playTone } = useSortSound();

  useEffect(() => {
    if (!isRunning || stepIndex < 0) return;

    const timer = window.setTimeout(() => {
      if (stepIndex >= steps.length - 1) {
        setIsRunning(false);
        if (mode === "sort" && steps.length > 0) {
          setSourceValues(steps[steps.length - 1].values);
        }
      } else {
        setStepIndex((current) => current + 1);
      }
    }, speed);

    return () => window.clearTimeout(timer);
  }, [isRunning, mode, speed, stepIndex, steps]);

  useEffect(() => {
    if (
      !isRunning ||
      mode !== "sort" ||
      !soundEnabled ||
      !currentStep ||
      (currentStep.kind !== "compare" && currentStep.kind !== "swap")
    ) {
      return;
    }

    const value = currentStep.values[currentStep.activeIndices[0]];
    if (value !== undefined) playTone(value);
  }, [currentStep, isRunning, mode, playTone, soundEnabled]);

  function resetPlayback() {
    setIsRunning(false);
    setSteps([]);
    setStepIndex(-1);
  }

  function startPlayback() {
    if (mode === "sort" && soundEnabled) activateAudio();

    const nextSteps =
      mode === "sort"
        ? createSortSteps(sourceValues, sortAlgorithm, ascending)
        : createSearchSteps(baseValues, searchAlgorithm, Number(target));
    setSteps(nextSteps);
    setStepIndex(0);
    setIsRunning(true);
  }

  function togglePlayback() {
    if (isRunning) {
      setIsRunning(false);
    } else if (stepIndex >= 0 && stepIndex < steps.length - 1) {
      if (mode === "sort" && soundEnabled) activateAudio();
      setIsRunning(true);
    } else {
      startPlayback();
    }
  }

  function generateNewList(nextCount = count) {
    const nextValues = generateValues(nextCount);
    resetPlayback();
    setCount(nextCount);
    setSourceValues(nextValues);
    setTarget(nextValues[Math.floor(Math.random() * nextValues.length)] ?? 0);
  }

  function changeMode(nextMode: Mode) {
    resetPlayback();
    setMode(nextMode);
  }

  function changeSortAlgorithm(value: SortAlgorithm) {
    resetPlayback();
    setSortAlgorithm(value);
  }

  function changeSearchAlgorithm(value: SearchAlgorithm) {
    resetPlayback();
    setSearchAlgorithm(value);
  }

  const status =
    currentStep?.message ??
    (isBinarySearch
      ? "Binary search uses a sorted copy of your values."
      : mode === "sort"
        ? "Choose an algorithm, then start the visualization."
        : "Choose a target value, then start the search.");

  return (
    <main className="app-shell">
      <AppHeader />
      <IntroSection />

      <section className="workspace" aria-label="Algorithm visualizer">
        <ControlPanel
          mode={mode}
          sortAlgorithm={sortAlgorithm}
          searchAlgorithm={searchAlgorithm}
          ascending={ascending}
          target={target}
          count={count}
          speed={speed}
          isRunning={isRunning}
          hasStarted={stepIndex >= 0}
          soundEnabled={soundEnabled}
          onModeChange={changeMode}
          onSortAlgorithmChange={changeSortAlgorithm}
          onSearchAlgorithmChange={changeSearchAlgorithm}
          onOrderChange={(value) => {
            resetPlayback();
            setAscending(value);
          }}
          onTargetChange={(value) => {
            resetPlayback();
            setTarget(value);
          }}
          onCountChange={generateNewList}
          onSpeedChange={setSpeed}
          onSoundChange={setSoundEnabled}
          onTogglePlayback={togglePlayback}
          onGenerate={() => generateNewList()}
          onRestart={startPlayback}
        />
        <VisualizationPanel
          mode={mode}
          isRunning={isRunning}
          values={displayedValues}
          currentStep={currentStep}
          status={status}
        />
      </section>

      <AppFooter />
    </main>
  );
}

export default App;
