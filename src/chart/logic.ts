// Pure helpers for the "chart" look: geometry of the North-Indian kundali (Mesh lagna, house n = rashi n),
// chip placement, 2027 timeline maths and planet tracks. No React here, so node --test can run it.

export const RASHI = ["", "मेष", "वृषभ", "मिथुन", "कर्क", "सिंह", "कन्या", "तुला", "वृश्चिक", "धनु", "मकर", "कुंभ", "मीन"];

// chart units: -100..100 on both axes
export const HOUSES: Record<number, string> = {
  1: "0,-100 50,-50 0,0 -50,-50",
  2: "-100,-100 0,-100 -50,-50",
  3: "-100,-100 -50,-50 -100,0",
  4: "-100,0 -50,-50 0,0 -50,50",
  5: "-100,0 -50,50 -100,100",
  6: "-100,100 -50,50 0,100",
  7: "0,100 -50,50 0,0 50,50",
  8: "0,100 50,50 100,100",
  9: "100,100 50,50 100,0",
  10: "100,0 50,50 0,0 50,-50",
  11: "100,0 50,-50 100,-100",
  12: "100,-100 50,-50 0,-100",
};
export type XY = [number, number];
export const CENTROID: Record<number, XY> = {
  1: [0, -50], 2: [-50, -83], 3: [-83, -50], 4: [-50, 0], 5: [-83, 50], 6: [-50, 83],
  7: [0, 50], 8: [50, 83], 9: [83, 50], 10: [50, 0], 11: [83, -50], 12: [50, -83],
};
// where the rashi name sits, and where a single planet chip sits
export const LABEL: Record<number, XY> = {
  1: [0, -78], 2: [-50, -89], 3: [-83, -64], 4: [-50, -25], 5: [-83, 36], 6: [-50, 69],
  7: [0, 32], 8: [50, 69], 9: [83, 36], 10: [50, -25], 11: [83, -64], 12: [50, -89],
};
const CHIP: Record<number, XY> = {
  1: [0, -54], 2: [-50, -71], 3: [-83, -43], 4: [-50, 1], 5: [-83, 57], 6: [-50, 88],
  7: [0, 51], 8: [50, 88], 9: [83, 57], 10: [50, 1], 11: [83, -43], 12: [50, -71],
};
export const DIAMOND = [1, 4, 7, 10];
export const SIDE = [3, 5, 9, 11];

/** Position of chip k of n inside a house, so chips that share a house never overlap. */
export const slotPos = (house: number, k: number, n: number): XY => {
  const [x, y] = CHIP[house];
  if (n <= 1) return [x, y];
  if (DIAMOND.includes(house)) return k < 2 ? [x + (k === 0 ? -17 : 17), y] : [x, y + 21];
  if (SIDE.includes(house)) return [x, y - 10 + k * 20];
  return [x + (k % 2 ? 17 : -17), y];
};

/** Where a sight line stops: beside the chip or tag of the house it points to, clear of the rashi name. */
export const AIM: Record<number, XY> = {
  1: [0, -41], 2: [-33, -69], 3: [-64, -42], 4: [-33, 1], 5: [-64, 56], 6: [-28, 85],
  7: [0, 40], 8: [28, 85], 9: [64, 56], 10: [33, 1], 11: [64, -42], 12: [33, -69],
};

export type Pos = Record<string, number>;
export const occupancy = (pos: Pos, show: string[]): Record<number, string[]> => {
  const occ: Record<number, string[]> = {};
  for (const n of show) if (pos[n]) (occ[pos[n]] ??= []).push(n);
  return occ;
};

// ---------- 2027 timeline ----------
const DAY = 86400000;
const ms = (iso: string) => {
  const t = Date.parse(iso + "T00:00:00Z");
  if (Number.isNaN(t)) throw new Error(`bad date ${iso}`);
  return t;
};
const Y0 = ms("2027-01-01");
export const dayX = (iso: string, width: number) => ((ms(iso) - Y0) / DAY / 365) * width;
export const barRect = (from: string, to: string, width: number) => {
  if (ms(to) <= ms(from)) throw new Error(`bar ends before it starts: ${from} ${to}`);
  const x = dayX(from, width);
  return { x, w: dayX(to, width) - x };
};
export const MONTHS = ["जन", "फ़र", "मार्च", "अप्रै", "मई", "जून", "जुल", "अग", "सित", "अक्टू", "नवं", "दिसं"];
const dm = (iso: string) => `${Number(iso.slice(8))} ${MONTHS[Number(iso.slice(5, 7)) - 1]}`;
export const dateLabel = (from: string, to: string) => {
  const a = from === "2027-01-01";
  const b = to === "2027-12-31";
  if (a && b) return "पूरे साल";
  if (a) return `${dm(to)} तक`;
  if (b) return `${dm(from)} से`;
  return `${dm(from)} – ${dm(to)}`;
};

// ---------- counting ----------
/** house number `n` counted from `house` (1 = the house itself) */
export const houseAhead = (house: number, n: number) => ((house + n - 2) % 12) + 1;
/** houses passed when counting from one house to another, both ends included */
export const walkHouses = (from: number, to: number) => {
  const out = [from];
  while (out[out.length - 1] !== to) out.push((out[out.length - 1] % 12) + 1);
  return out;
};

// ---------- planet tracks ----------
export type PlanetEvent = { frame: number; name: string; to: number; instant?: boolean };
export const GLIDE = 18;
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
/** Where every planet is at frame f: `prev` → `cur` by `t` (moves cued on the same frame glide together). */
export const planetState = (start: Pos, events: PlanetEvent[], f: number): { prev: Pos; cur: Pos; t: number } => {
  let cur: Pos = { ...start };
  let prev: Pos = cur;
  let t0 = -1e6;
  for (const e of [...events].sort((a, b) => a.frame - b.frame)) {
    if (e.frame > f) break;
    if (e.instant) {
      cur = { ...cur, [e.name]: e.to };
      prev = { ...prev, [e.name]: e.to };
      continue;
    }
    if (e.frame !== t0) {
      prev = cur;
      t0 = e.frame;
    }
    cur = { ...cur, [e.name]: e.to };
  }
  return { prev, cur, t: easeOut(Math.max(0, Math.min(1, (f - t0) / GLIDE))) };
};
