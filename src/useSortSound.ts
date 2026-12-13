import { useCallback, useEffect, useRef } from "react";

export function useSortSound() {
  const audioContextRef = useRef<AudioContext | null>(null);

  const activateAudio = useCallback(() => {
    if (typeof window === "undefined" || !window.AudioContext) return;

    const context =
      audioContextRef.current ?? new window.AudioContext();
    audioContextRef.current = context;
    if (context.state === "suspended") {
      void context.resume();
    }
  }, []);

  const playTone = useCallback((value: number) => {
    const context = audioContextRef.current;
    if (!context || context.state !== "running") return;

    const oscillator = context.createOscillator();
    const gain = context.createGain();
    const startTime = context.currentTime;

    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(180 + value * 6, startTime);
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(0.025, startTime + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.035);

    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start(startTime);
    oscillator.stop(startTime + 0.04);
  }, []);

  useEffect(
    () => () => {
      void audioContextRef.current?.close();
      audioContextRef.current = null;
    },
    [],
  );

  return { activateAudio, playTone };
}
