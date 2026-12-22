// Gochar kundli for hooks: a North-Indian chart on a Mesh lagna (house n = rashi n) with all 12 rashi
// names, planet chips that can glide from their old rashi to the new one on a cue word, an optional
// वक्री/मार्गी tag that can switch on a cue word, and houses that light up in the accent colour.
import React from "react";
import { interpolate } from "remotion";

export type GocharPlanet = {
  name: string; // chip text, e.g. "गुरु"
  to: number; // house (= rashi number) where it ends
  from?: number; // house where it starts; glides to `to` on moveWord
  moveWord?: string;
  tag?: string; // small label under the chip (e.g. "वक्री")
  tagAfter?: string; // label after tagWord
  tagWord?: string;
  hot?: boolean; // accent chip with a pulse ring
};
export type GocharSpec = {
  planets: GocharPlanet[];
  lit?: { house: number; word?: string }[];
  size?: number;
};

export const RASHI = ["", "मेष", "वृषभ", "मिथुन", "कर्क", "सिंह", "कन्या", "तुला", "वृश्चिक", "धनु", "मकर", "कुंभ", "मीन"];

const HOUSES: Record<number, string> = {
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
// [label x, label y, chip x, chip y] per house
const ANCHOR: Record<number, [number, number, number, number]> = {
  1: [0, -80, 0, -55],
  2: [-50, -90, -50, -72],
  3: [-84, -64, -84, -42],
  4: [-50, -26, -50, 0],
  5: [-84, 34, -84, 56],
  6: [-50, 68, -50, 86],
  7: [0, 26, 0, 50],
  8: [50, 68, 50, 86],
  9: [84, 34, 84, 56],
  10: [50, -26, 50, 0],
  11: [84, -64, 84, -42],
  12: [50, -90, 50, -72],
};

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = (t: number) => 1 - Math.pow(1 - t, 3);

export type GocharColors = { paper: string; ink: string; inkSoft: string; accent: string; accentSoft: string; white: string };

export const GocharKundli: React.FC<{
  spec: GocharSpec;
  frame: number;
  colors: GocharColors;
  moveAt: number[]; // per planet
  tagAt: number[]; // per planet
  litAt: number[]; // per lit entry
  size?: number;
  font?: string;
  shadow?: string;
}> = ({ spec, frame, colors: C, moveAt, tagAt, litAt, size = 560, font = '"Mukta", sans-serif', shadow }) => {
  const lit: Record<number, number> = {};
  (spec.lit ?? []).forEach((l, i) => {
    lit[l.house] = Math.max(lit[l.house] ?? 0, interpolate(frame, [litAt[i], litAt[i] + 10], [0, 1], clamp));
  });
  // every house lists its occupants: planets that stay, planets arriving, planets leaving,
  // so a chip that leaves or arrives never sits on top of one that stays
  const occ: Record<number, number[]> = {};
  const add = (h: number, i: number) => (occ[h] = [...(occ[h] ?? []), i]);
  spec.planets.forEach((p, i) => { if (!p.from || p.from === p.to) add(p.to, i); });
  spec.planets.forEach((p, i) => { if (p.from && p.from !== p.to) add(p.to, i); });
  spec.planets.forEach((p, i) => { if (p.from && p.from !== p.to) add(p.from, i); });
  const total: Record<number, number> = Object.fromEntries(Object.entries(occ).map(([h, l]) => [h, l.length]));
  const slotIn = (h: number, i: number) => occ[h].indexOf(i);
  const hasTag = (h: number) => spec.planets.some((p, i) => occ[h]?.includes(i) && (p.tag || p.tagAfter));
  const pos = (h: number, k: number, n = total[h] ?? 1): [number, number] => {
    const [, , x, y] = ANCHOR[h];
    if (n <= 1) return [x, y];
    if ([1, 4, 7, 10].includes(h)) {
      // wide diamonds: side by side, a third chip goes below
      if (k < 2) return [x + (k === 0 ? -22 : 22), y];
      return [x, y + 22];
    }
    if ([3, 5, 9, 11].includes(h)) {
      const step = hasTag(h) ? 28 : 20;
      return [x, y - step / 2 + k * step];
    }
    // narrow top/bottom triangles
    return [x + (k % 2 ? 22 : -22), y];
  };
  return (
    <div style={{ width: size, height: size, boxShadow: shadow }}>
      <svg width={size} height={size} viewBox="-104 -104 208 208" aria-hidden="true" style={{ display: "block", overflow: "visible" }}>
        <rect x={-100} y={-100} width={200} height={200} fill={C.paper} />
        {Object.entries(lit).map(([h, p]) => (
          <polygon key={h} points={HOUSES[Number(h)]} fill={C.accent} opacity={p} />
        ))}
        <rect x={-100} y={-100} width={200} height={200} fill="none" stroke={C.ink} strokeWidth="4" />
        <line x1={-100} y1={-100} x2={100} y2={100} stroke={C.ink} strokeWidth="2.6" />
        <line x1={100} y1={-100} x2={-100} y2={100} stroke={C.ink} strokeWidth="2.6" />
        <polygon points="0,-100 100,0 0,100 -100,0" fill="none" stroke={C.ink} strokeWidth="2.6" />
        {Array.from({ length: 12 }, (_, i) => i + 1).map((h) => {
          const [lx, ly0] = ANCHOR[h];
          // side triangles holding two chips: lift the rashi name above the upper chip
          const ly = [3, 5, 9, 11].includes(h) && (total[h] ?? 0) > 1 ? ly0 - 10 : ly0;
          const on = (lit[h] ?? 0) > 0.5;
          return (
            <text key={h} x={lx} y={ly + 3} textAnchor="middle" fontFamily={font} fontWeight={700} fontSize={8.6} fill={on ? C.white : C.ink}>
              {RASHI[h]}
            </text>
          );
        })}
        {spec.planets.map((p, i) => {
          const end = pos(p.to, slotIn(p.to, i));
          const start = p.from && p.from !== p.to ? pos(p.from, slotIn(p.from, i)) : end;
          const at = moveAt[i];
          const t = p.from ? ease(interpolate(frame, [at, at + 20], [0, 1], clamp)) : 1;
          // arc through a point pushed towards the centre
          const mx = (start[0] + end[0]) / 2 * 0.55;
          const my = (start[1] + end[1]) / 2 * 0.55;
          const bx = (1 - t) * (1 - t) * start[0] + 2 * (1 - t) * t * mx + t * t * end[0];
          const by = (1 - t) * (1 - t) * start[1] + 2 * (1 - t) * t * my + t * t * end[1];
          const moving = p.from && t > 0 && t < 1;
          const landed = p.from ? interpolate(frame, [at + 18, at + 22, at + 28], [0, 1, 0], clamp) : 0;
          const label = p.tagAfter && frame >= tagAt[i] ? p.tagAfter : p.tag;
          const tagSwap = p.tagAfter ? interpolate(frame, [tagAt[i], tagAt[i] + 4, tagAt[i] + 10], [1, 1.35, 1], clamp) : 1;
          const houseLit = (lit[p.to] ?? 0) > 0.5 && t >= 1;
          // width from visible letters: vowel signs that sit above/below take no space
          const vis = [...p.name].reduce((a, ch) => a + (/[\u0900-\u0902\u093C\u0941-\u0948\u094D\u0951-\u0957\u0962\u0963]/.test(ch) ? 0 : /[\u093E-\u0940\u0949-\u094C]/.test(ch) ? 0.55 : 1), 0);
          const w = Math.max(30, vis * 9 + 13);
          const fill = houseLit ? C.ink : p.hot ? C.accent : C.ink;
          const pulse = p.hot && !houseLit ? 1 + 0.12 * Math.sin(frame / 6) : 1;
          // dotted trail
          const trail = [];
          if (p.from && t > 0) {
            for (let s = 0; s <= 1.0001; s += 0.08) {
              if (s > t) break;
              const x = (1 - s) * (1 - s) * start[0] + 2 * (1 - s) * s * mx + s * s * end[0];
              const y = (1 - s) * (1 - s) * start[1] + 2 * (1 - s) * s * my + s * s * end[1];
              trail.push(<circle key={s} cx={x} cy={y} r={1.6} fill={C.accent} opacity={0.75} />);
            }
          }
          return (
            <g key={i}>
              {trail}
              <g transform={`translate(${bx} ${by}) scale(${1 + landed * 0.25 + (moving ? 0.08 : 0)})`}>
                {p.hot && !houseLit ? (
                  <rect x={-w / 2 - 3} y={-11.5} width={w + 6} height={23} rx={11.5} fill="none" stroke={C.accent} strokeWidth={1.6} opacity={0.55} transform={`scale(${pulse})`} />
                ) : null}
                <rect x={-w / 2} y={-8.5} width={w} height={17} rx={8.5} fill={fill} stroke={houseLit ? C.white : C.ink} strokeWidth={houseLit ? 1.2 : 1} />
                <text x={0} y={4} textAnchor="middle" fontFamily={font} fontWeight={800} fontSize={11.8} fill={C.white}>
                  {p.name}
                </text>
                {label ? (
                  <text x={0} y={17} textAnchor="middle" fontFamily={font} fontWeight={800} fontSize={7.6} fill={houseLit ? C.white : C.accent} transform={`scale(${tagSwap})`}>
                    {label}
                  </text>
                ) : null}
              </g>
            </g>
          );
        })}
      </svg>
    </div>
  );
};
