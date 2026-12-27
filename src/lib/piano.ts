export function frequency(midi: number) {
  return 440 * 2 ** ((midi - 69) / 12);
}

// White key centers are half-integers. Black keys sit on the boundaries.
const centers = [0.5, 1, 1.5, 2, 2.5, 3.5, 4, 4.5, 5, 5.5, 6, 6.5];
export function keyPosition(hz: number) {
  const offset = Math.round(12 * Math.log2(hz / 440)) + 33; // C2 = MIDI 36
  return offset >= 0 && offset < 60
    ? Math.floor(offset / 12) * 7 + centers[offset % 12]!
    : null;
}
export const scale = [0, 2, 4, 5, 7, 9, 11, 12];
