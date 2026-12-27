import { useEffect, useRef, useState } from "react";
import { frequency } from "./piano";

export interface Tone {
  midi: number;
  duration: number;
  gap: number;
}

export function usePlayer() {
  const current = useRef<AudioContext | null>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  function stop() {
    void current.current?.close();
    current.current = null;
    setPlaying(false);
  }

  useEffect(() => {
    window.addEventListener("pagehide", stop);
    return () => {
      window.removeEventListener("pagehide", stop);
      void current.current?.close();
      current.current = null;
    };
  }, []);

  async function play(notes: Tone[], done?: () => void) {
    if (current.current || !notes.length) return;
    setFailed(false);
    let ctx: AudioContext | undefined;
    try {
      ctx = current.current = new AudioContext();
      setPlaying(true);
      await ctx.resume();
      if (current.current !== ctx) return;
      let start = ctx.currentTime;
      for (const [index, { midi, duration, gap }] of notes.entries()) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.value = frequency(midi);
        gain.gain.setValueAtTime(0, start);
        gain.gain.linearRampToValueAtTime(0.3, start + 0.025);
        gain.gain.linearRampToValueAtTime(0.18, start + duration - 0.06);
        gain.gain.linearRampToValueAtTime(0, start + duration);
        osc.connect(gain).connect(ctx.destination);
        if (index === notes.length - 1)
          osc.onended = () => {
            if (current.current !== ctx) return;
            stop();
            done?.();
          };
        osc.start(start);
        osc.stop(start + duration);
        start += duration + gap;
      }
    } catch {
      if (ctx && current.current !== ctx) return;
      stop();
      setFailed(true);
    }
  }
  return { playing, failed, play, stop };
}
