import { expect, test } from "bun:test";
import { frequency, keyPosition } from "../src/lib/piano";
import { keys, recorderNotes } from "../src/lib/recorder-data";
import { whistle } from "../src/lib/tin-whistle-data";
import en from "../src/locales/en-US.json";
import zh from "../src/locales/zh-CN.json";

test("keyboard maps C2 through B6 and rejects silence and out-of-range notes", () => {
  expect(frequency(69)).toBe(440);
  expect(keyPosition(440)).toBe(19.5);
  expect(keyPosition(0)).toBeNull();
  expect(keyPosition(frequency(35))).toBeNull();
  expect(keyPosition(frequency(96))).toBeNull();
  const positions = Array.from({ length: 60 }, (_, i) =>
    keyPosition(frequency(i + 36)),
  );
  expect(positions[0]).toBe(0.5);
  expect(positions.at(-1)).toBe(34.5);
  expect(new Set(positions).size).toBe(60);
});

test("every recorder key covers 27 unique columns with the right octave", () => {
  expect(keys).toHaveLength(12);
  keys.forEach((_, key) => {
    const notes = recorderNotes(key);
    expect(new Set(notes.map((n) => n.label)).size).toBe(27);
    expect(notes[key]).toEqual({ midi: 60 + key, label: "1" });
    expect(notes[key + 12]?.label).toBe("1.");
    if (key) expect(notes[key - 1]?.label).toBe(".7");
  });
});

test("whistle names, holes and pitches agree across three octaves", () => {
  expect(new Set(whistle.map((n) => n.label)).size).toBe(29);
  for (const { name, midi, holes } of whistle) {
    const step = "C D EF G A B".indexOf(name[0]!) + Number(name.includes("#"));
    expect(midi).toBe(12 * (Number(name.at(-1)) + 1) + step);
    expect(holes).toMatch(/^[○●◐]{6}$/);
  }
});

test("both languages have the same labels", () => {
  for (const key of Object.keys(en) as (keyof typeof en)[]) {
    expect(Object.keys(zh[key]).sort()).toEqual(Object.keys(en[key]).sort());
  }
});
