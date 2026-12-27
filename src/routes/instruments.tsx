import { useState } from "react";
import { Delete, Trash2, Play, Square } from "lucide-react";
import { t } from "../lib/i18n";
import { usePlayer } from "../lib/audio";
import { keys, recorderNotes } from "../lib/recorder-data";
import { whistle } from "../lib/tin-whistle-data";

const c = t.common;
const major = "1 2 3 4 5 6 7";
const pentatonic = "1 2 3 5 6";

export function Recorder() {
  const [key, setKey] = useState(0);
  return (
    <>
      <section>
        <p>{t.recorder.key}</p>
        <div className="flex flex-wrap gap-2">
          {keys.map((name, i) => (
            <button
              key={name}
              aria-pressed={i === key}
              className={i === key ? "" : "secondary"}
              onClick={() => setKey(i)}
            >
              {name}
            </button>
          ))}
        </div>
      </section>
      <Instrument
        key={key}
        notes={recorderNotes(key)}
        presets={{
          [t.recorder.majorScale]: major,
          [t.recorder.minorScale]: "1 2 s2 4 5 s5 s6",
          [c.pentatonic]: pentatonic,
        }}
      />
    </>
  );
}

export function Whistle() {
  const w = t.tinWhistle;
  return (
    <Instrument
      notes={whistle}
      groups={[w.firstOctave, w.secondOctave, w.thirdOctave]}
      presets={{
        [w.dMajor]: major,
        [w.gMajor]: "4 5 6 ♭7 1. 2. 3.",
        [c.pentatonic]: pentatonic,
        [w.twoOctaveScale]: major + " 1. 2. 3. 4. 5. 6. 7. 1..",
      }}
    />
  );
}

type Note = { label: string; midi: number; holes?: string; name?: string };

function Instrument({
  notes,
  groups,
  presets,
}: {
  notes: Note[];
  groups?: string[];
  presets: Record<string, string>;
}) {
  const [seq, setSeq] = useState<Note[]>([]);
  const { playing, failed, stop, play } = usePlayer();
  function edit(next: Note[]) {
    stop();
    setSeq(next);
  }
  function toggle() {
    if (playing) return stop();
    void play(
      [...seq, ...seq.toReversed()].map(({ midi }) => ({
        midi,
        duration: 0.45,
        gap: 0.08,
      })),
    );
  }
  return (
    <>
      <section>
        <p>{c.solfege}</p>
        {(groups ?? [""]).map((name, i) => (
          <div key={name}>
            {name && <p className="mb-2">{name}</p>}
            <div className="flex flex-wrap gap-2">
              {(groups ? notes.slice(i * 12, i * 12 + 12) : notes).map(
                (note) => (
                  <button
                    className="secondary"
                    key={note.label}
                    onClick={() => edit([...seq, note])}
                  >
                    {note.label}
                  </button>
                ),
              )}
            </div>
          </div>
        ))}
        <div className="flex gap-2">
          <input
            className="min-w-0 flex-1 rounded border border-slate-200 px-2"
            aria-label={c.solfege}
            readOnly
            value={seq.map((n) => n.label).join(" ")}
            placeholder={c.noNotes}
          />
          <button
            className="secondary"
            aria-label={c.backspace}
            disabled={!seq.length}
            onClick={() => edit(seq.slice(0, -1))}
          >
            <Delete size={18} />
          </button>
          <button
            className="secondary"
            aria-label={c.clear}
            disabled={!seq.length}
            onClick={() => edit([])}
          >
            <Trash2 size={18} />
          </button>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <p>{c.presets}</p>
          {Object.entries(presets).map(([name, list]) => (
            <button
              key={name}
              className="secondary"
              onClick={() =>
                edit(
                  list
                    .split(" ")
                    .map((label) => notes.find((n) => n.label === label)!),
                )
              }
            >
              {name}
            </button>
          ))}
        </div>
        <button
          className={playing ? "stop" : ""}
          onClick={toggle}
          disabled={!seq.length}
        >
          {playing ? (
            <>
              <Square size={16} />
              {c.stop}
            </>
          ) : (
            <>
              <Play size={16} />
              {c.play}
            </>
          )}
        </button>
        {failed && <p role="alert">{c.audioError}</p>}
      </section>
      <section>
        {!seq.length ? (
          <p>{c.noNotes}</p>
        ) : (
          <div className="flex gap-2 overflow-x-auto">
            {seq.map(({ midi, label, name, holes }, i) => (
              <figure className="shrink-0 text-center text-sm" key={i}>
                {holes ? (
                  <div className="mx-auto mb-2 flex w-10 flex-col rounded-b-lg border-t-8 border-teal-200 bg-slate-100 py-2 text-lg leading-6">
                    {[...holes].map((hole, j) => (
                      <span key={j}>{hole}</span>
                    ))}
                  </div>
                ) : (
                  <div
                    className="h-[208px] w-[42px]"
                    style={{
                      backgroundImage: "url(/recorder/zhifa.png)",
                      backgroundSize: "1278px 968px",
                      backgroundPosition:
                        "-" + (122 + 42 * (midi - 60)) + "px -56px",
                    }}
                  />
                )}
                <figcaption>
                  {name} {label}
                </figcaption>
              </figure>
            ))}
          </div>
        )}
        {groups && <p>{t.tinWhistle.fingeringLegend}</p>}
      </section>
    </>
  );
}
