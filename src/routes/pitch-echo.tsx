import { useEffect, useRef, useState } from "react";
import { PitchDetector } from "pitchy";
import { t } from "../lib/i18n";
import { keyPosition } from "../lib/piano";

const whites = Array.from({ length: 35 }, (_, i) => i);
export function PitchEcho() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const threshold = useRef<HTMLInputElement>(null);
  const [db, setDb] = useState(-50);
  const [running, setRunning] = useState(false);
  const [error, setError] = useState(false);
  const [key, setKey] = useState<number | null>(null);

  useEffect(() => {
    if (!running) return;
    let ctx: AudioContext | undefined;
    let stream: MediaStream | undefined;
    let frame = 0;
    let cancelled = false;
    async function listen() {
      const audio = (ctx = new AudioContext());
      await audio.resume();
      if (cancelled) return;
      const mic = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (cancelled) {
        mic.getTracks().forEach((track) => track.stop());
        return;
      }
      stream = mic;
      mic.getAudioTracks()[0]!.onended = () => setRunning(false);
      const analyser = audio.createAnalyser();
      audio.createMediaStreamSource(mic).connect(analyser);
      const detector = PitchDetector.forFloat32Array(analyser.fftSize);
      const input = new Float32Array(analyser.fftSize);
      const view = canvas.current!;
      const draw = view.getContext("2d")!;
      draw.clearRect(0, 0, view.width, view.height);
      draw.fillStyle = "#0f766e";
      let last = 0;
      function update(time: number) {
        frame = requestAnimationFrame(update);
        const rows = Math.floor((time - last) * 0.06);
        if (rows < 1) return;
        last += rows / 0.06;
        analyser.getFloatTimeDomainData(input);
        detector.minVolumeAbsolute =
          10 ** (threshold.current!.valueAsNumber / 20);
        const [hz, clarity] = detector.findPitch(input, audio.sampleRate);
        const position = clarity >= 0.8 ? keyPosition(hz) : null;
        setKey(position);
        draw.globalCompositeOperation = "copy";
        draw.drawImage(view, 0, rows);
        draw.globalCompositeOperation = "source-over";
        if (position !== null)
          draw.fillRect(position * 24 - 3, 0, 6, Math.min(rows, 6));
      }
      last = performance.now();
      frame = requestAnimationFrame(update);
    }
    listen().catch(() => {
      if (!cancelled) {
        setError(true);
        setRunning(false);
      }
    });
    const leave = () => setRunning(false);
    window.addEventListener("pagehide", leave);
    return () => {
      window.removeEventListener("pagehide", leave);
      cancelled = true;
      cancelAnimationFrame(frame);
      stream?.getTracks().forEach((track) => track.stop());
      void ctx?.close();
      setKey(null);
    };
  }, [running]);

  return (
    <section>
      <p>{t.home.pitchEchoDesc}</p>
      <p className="landscape:hidden md:hidden">{t.pitchEcho.landscapeHint}</p>
      <button
        className={running ? "stop" : ""}
        onClick={() => {
          setError(false);
          setRunning(!running);
        }}
      >
        {running ? t.common.stop : t.common.start}
      </button>
      {error && <p role="alert">{t.common.micError}</p>}
      <label className="flex items-center gap-3 text-sm">
        {t.pitchEcho.dbThreshold.replace("{{value}}", String(db))}
        <input
          className="min-w-0 flex-1 accent-teal-700"
          ref={threshold}
          type="range"
          min={-100}
          max={-1}
          value={db}
          onChange={(e) => setDb(e.target.valueAsNumber)}
        />
      </label>
      <div>
        <div className="flex h-28">
          {whites.map((i) => (
            <div
              key={i}
              className="relative flex-1 border border-slate-400"
              style={{ background: key === i + 0.5 ? "#5eead4" : "white" }}
            >
              {i % 7 === 0 && (
                <span className="absolute bottom-0 text-[10px]">
                  C{2 + i / 7}
                </span>
              )}
              {i % 7 !== 2 && i % 7 !== 6 && (
                <div
                  className="absolute -right-[30%] z-10 h-2/3 w-3/5"
                  style={{ background: key === i + 1 ? "#0d9488" : "black" }}
                />
              )}
            </div>
          ))}
        </div>
        <canvas
          ref={canvas}
          width={840}
          height={380}
          className="w-full bg-slate-50"
        />
      </div>
    </section>
  );
}
