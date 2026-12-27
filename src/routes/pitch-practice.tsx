import { useState } from "react";
import { usePlayer } from "../lib/audio";
import { scale } from "../lib/piano";
import { t } from "../lib/i18n";

const p = t.pitchPractice;
const names = "CDEFGABC";

export function Practice() {
  const { play, stop, playing, failed } = usePlayer();
  const [answer, setAnswer] = useState<number | null>(null);
  const [visible, setVisible] = useState(false);
  const [scores, setScores] = useState<(number | null)[]>(Array(7).fill(null));

  function start() {
    const index = Math.floor(Math.random() * scale.length);
    setAnswer(null);
    setVisible(false);
    const warmup = scale.map((step, i) => ({
      midi: 72 + step,
      duration: 2.5 / scale.length,
      gap: i === scale.length - 1 ? 0.25 : 0,
    }));
    const question = [0, 0, scale[index]!].map((step) => ({
      midi: 72 + step,
      duration: 0.4,
      gap: 0.25,
    }));
    void play([...warmup, ...question], () => setAnswer(index));
  }

  function score(value: number) {
    if (answer === null) return;
    setScores((prev) =>
      prev.map((x, i) =>
        i !== answer % 7 ? x : x === null ? value : x + 0.07 * (value - x),
      ),
    );
    start();
  }

  return (
    <section>
      <h2 className="font-semibold">{p.title}</h2>
      <p>{p.desc}</p>
      <div
        className="flex min-h-12 items-center justify-center gap-2"
        aria-live="polite"
      >
        {playing ? (
          p.listening
        ) : answer === null ? (
          p.clickToStart
        ) : (
          <>
            {p.current}
            <button className="secondary" onClick={() => setVisible(!visible)}>
              {visible
                ? names[answer]! + (answer === 7 ? "6" : "5")
                : p.clickToReveal}
            </button>
          </>
        )}
      </div>
      <p>{t.common.accuracy}</p>
      <div className="grid grid-cols-7 gap-1">
        {scores.map((value, i) => (
          <div
            className="grid justify-items-center gap-2 rounded border border-slate-200 py-3"
            key={i}
          >
            <b>{names[i]}</b>
            <progress
              className="h-2 w-full min-w-0 accent-teal-700"
              aria-label={names[i]}
              max={100}
              value={value ?? 0}
            />
            <small>{value === null ? "—" : Math.round(value) + "%"}</small>
          </div>
        ))}
      </div>
      <button
        className={playing ? "stop" : ""}
        onClick={playing ? stop : start}
      >
        {playing
          ? t.common.stop
          : answer === null
            ? t.common.start
            : p.nextQuestion}
      </button>
      {failed && <p role="alert">{t.common.audioError}</p>}
      <div className="grid grid-cols-2 gap-3">
        <button disabled={answer === null} onClick={() => score(100)}>
          {p.gotIt}
        </button>
        <button
          disabled={answer === null}
          className="secondary"
          onClick={() => score(0)}
        >
          {p.missedIt}
        </button>
      </div>
    </section>
  );
}
