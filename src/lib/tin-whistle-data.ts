/**
 * D 调哨笛（tin whistle / penny whistle）指法表数据——假定高音（soprano）D 调，
 * 音域 D5 起；低音 D 哨笛整体低一个八度、指法相同。
 *
 * 哨笛是六孔乐器：正面 6 个指孔（左手 3 + 右手 3），无背孔。
 * holes 数组从吹嘴端数起（index 0 = 最靠近吹嘴）。
 *
 * 第一/二八度覆盖全部半音（各 12 音）：半音统一用半孔指法——把下一个要
 * 抬开的孔按住约一半（实际 1/2～2/3，因笛而异，靠耳朵微调）；第二八度
 * 半音与第一八度同形、超吹即可。C♮6 用交叉指法（○●●●○○，个别厂牌略有差异）。
 * 第三八度需强气流超吹，实际可用性因厂牌/乐器而异——指法为社区共识
 * （Chiff & Fipple：D7 ○●●○○○、E7 ●●○●●○、F#7 ●○●●●●、G7 ●●●○○○；
 * A7 参考 Woodwind Fingering Guide 12–|––3）。
 *
 * 半音指法经 5 源交叉核对（2026-08）：Woodwind Fingering Guide tin whistle
 * basic chart（tw_bas_1/2）、Clarke 官方 chromatic fingering chart、Grey Larsen
 * half-hole fingering chart、lonnieezell.github.io/whistle-fingering-chart（data.js）、
 * Chiff & Fipple 社区帖。各家对 G#6/C♮7 另有交叉指法备选（whistle-dependent），
 * 本表只收共识主推的半孔指法。
 */

export const whistle = [
  { name: "D5", midi: 74, label: "1", holes: "●●●●●●" },
  { name: "D#5", midi: 75, label: "♯1", holes: "●●●●●◐" },
  { name: "E5", midi: 76, label: "2", holes: "●●●●●○" },
  { name: "F♮5", midi: 77, label: "♭3", holes: "●●●●◐○" },
  { name: "F#5", midi: 78, label: "3", holes: "●●●●○○" },
  { name: "G5", midi: 79, label: "4", holes: "●●●○○○" },
  { name: "G#5", midi: 80, label: "♯4", holes: "●●◐○○○" },
  { name: "A5", midi: 81, label: "5", holes: "●●○○○○" },
  { name: "A#5", midi: 82, label: "♭6", holes: "●◐○○○○" },
  { name: "B5", midi: 83, label: "6", holes: "●○○○○○" },
  { name: "C♮6", midi: 84, label: "♭7", holes: "○●●●○○" },
  { name: "C#6", midi: 85, label: "7", holes: "○○○○○○" },
  { name: "D6", midi: 86, label: "1.", holes: "●●●●●●" },
  { name: "D#6", midi: 87, label: "♯1.", holes: "●●●●●◐" },
  { name: "E6", midi: 88, label: "2.", holes: "●●●●●○" },
  { name: "F♮6", midi: 89, label: "♭3.", holes: "●●●●◐○" },
  { name: "F#6", midi: 90, label: "3.", holes: "●●●●○○" },
  { name: "G6", midi: 91, label: "4.", holes: "●●●○○○" },
  { name: "G#6", midi: 92, label: "♯4.", holes: "●●◐○○○" },
  { name: "A6", midi: 93, label: "5.", holes: "●●○○○○" },
  { name: "A#6", midi: 94, label: "♭6.", holes: "●◐○○○○" },
  { name: "B6", midi: 95, label: "6.", holes: "●○○○○○" },
  { name: "C♮7", midi: 96, label: "♭7.", holes: "◐○○○○○" },
  { name: "C#7", midi: 97, label: "7.", holes: "○○○○○○" },
  { name: "D7", midi: 98, label: "1..", holes: "○●●○○○" },
  { name: "E7", midi: 100, label: "2..", holes: "●●○●●○" },
  { name: "F#7", midi: 102, label: "3..", holes: "●○●●●●" },
  { name: "G7", midi: 103, label: "4..", holes: "●●●○○○" },
  { name: "A7", midi: 105, label: "5..", holes: "●●○○○●" },
];
