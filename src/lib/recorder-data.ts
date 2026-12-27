export const keys = "C D♭ D E♭ E F G♭ G A♭ A B♭ B".split(" ");
const degrees = "1 s1 2 s2 3 4 s4 5 s5 6 s6 7".split(" ");

export function recorderNotes(key: number) {
  return Array.from({ length: 27 }, (_, column) => {
    const offset = column - key;
    const degree = degrees[(offset + 12) % 12]!;
    const label =
      offset < 0 ? "." + degree : degree + ".".repeat(Math.floor(offset / 12));
    return { label, midi: 60 + column };
  });
}
