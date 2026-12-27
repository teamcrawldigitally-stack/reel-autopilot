// Astro 24x7 "Chart" reel: a big living kundali opens the reel and stays on screen to the end.
// Scenes only change what happens on it: letters or birth dates fly in, planets glide, houses light up or
// drop out, plus a 2027 timeline / cards under it. Used by the name-letter, birth-date, elimination,
// 5-second-test and screenshot-game reels (pipeline/astro-scripts-jan2027b.py).
import React, { useEffect, useMemo, useState } from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, continueRender, delayRender, Easing, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import "../astro/fonts";
import { findWordFrame, W } from "../astro/parts";
import { AIM, barRect, CENTROID, dateLabel, dayX, HOUSES, LABEL, MONTHS, occupancy, PlanetEvent, planetState, Pos, RASHI, slotPos, walkHouses } from "./logic";
import { ChartTheme, FONT, LAYOUT, ThemeName, THEMES } from "./theme";

type Cue = { word?: string | null };
type HouseCue = Cue & { house: number };
export type ChartScene = {
  kind: "chart" | "cta";
  voiceover: string;
  startMs: number;
  endMs: number;
  layout?: "hero" | "tall" | "split" | "mini" | "zoom";
  zoom?: number;
  kicker?: string;
  title?: string;
  accent?: string;
  labels?: "rashi" | "num";
  show?: string[];
  start?: Pos;
  move?: (Cue & { name: string; to: number })[];
  hot?: string[];
  lit?: HouseCue[];
  litAll?: boolean;
  dim?: HouseCue[];
  out?: HouseCue[];
  counter?: boolean;
  tease?: boolean;
  badge?: Cue & { text: string; to: number };
  tiles?: Cue & { items: string[]; into: number | null; planet?: string; words?: string[] };
  stamp?: Cue & { text: string };
  heartAsk?: string;
  links?: (Cue & { a: number; b: number })[];
  tags?: (HouseCue & { text: string })[];
  heart?: string;
  walk?: Cue & { from: number; to: number };
  spin?: { items: string[]; every: number; house?: number; big?: boolean };
  burst?: string;
  rows?: (Cue & { name: string; sub: string; house?: number; icon?: string })[];
  timeline?: (Cue & { from: string; to: string; label: string; tone: string })[];
  big?: Cue & { text: string; sub: string };
  names?: (Cue & { text: string; on?: boolean })[];
  chips?: (Cue & { text: string })[];
  // cta
  typeLabel?: string;
  typeWords?: string[];
  share?: string;
  teaser?: string;
  action?: "comment" | "share" | "save";
  button?: string;
};
export type ChartReelProps = {
  audio: string | null;
  music: string | null;
  musicVolume: number;
  sfx: boolean;
  captions: boolean;
  theme?: ThemeName | null;
  scenes: ChartScene[];
  words: W[];
  durationMs: number;
};

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const OUT = Easing.bezier(0.16, 1, 0.3, 1);
const IO = Easing.bezier(0.65, 0, 0.35, 1);
const prog = (f: number, at: number, dur = 12, easing = OUT) => interpolate(f, [at, at + dur], [0, 1], { ...clamp, easing });
const pop = (f: number, at: number) => interpolate(f, [at, at + 6, at + 11], [0, 1.12, 1], clamp);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

// ---------- text that always fits (measured after the fonts are in) ----------
const FACES = ['800 100px "Baloo 2"', '700 100px "Mukta"', '800 100px "Mukta"', '400 100px "Rozha One"'];
const useFonts = () => {
  const [ok, setOk] = useState(false);
  const [handle] = useState(() => delayRender("chart fonts"));
  useEffect(() => {
    Promise.all(FACES.map((f) => document.fonts.load(f, "राशिफल Aa 24x7")))
      .catch(() => null)
      .then(() => setOk(true));
  }, []);
  useEffect(() => {
    if (ok) continueRender(handle);
  }, [ok, handle]);
  return ok;
};
let ctx: CanvasRenderingContext2D | null = null;
const widths = new Map<string, number>();
const textW = (t: string, font: string, weight: number) => {
  const key = `${weight}|${font}|${t}`;
  const hit = widths.get(key);
  if (hit !== undefined) return hit;
  ctx ??= document.createElement("canvas").getContext("2d");
  if (!ctx) return t.length * 60;
  ctx.font = `${weight} 100px ${font}`;
  const w = ctx.measureText(t).width;
  widths.set(key, w);
  return w;
};
const fit = (t: string, max: number, width: number, font: string = FONT.title, weight = 800) => Math.min(max, (width / Math.max(1, textW(t, font, weight))) * 100);

// ---------- the reel as one timeline ----------
const START: Pos = { गुरु: 4, शनि: 12, राहु: 10, केतु: 4, मंगल: 5, सूर्य: 9 };
const BADGE = "@";

const buildModel = (props: ChartReelProps, fps: number, total: number) => {
  const { scenes, words } = props;
  const starts = scenes.map((s, i) => (i === 0 ? 0 : Math.round((s.startMs / 1000) * fps)));
  const ends = scenes.map((_, i) => starts[i + 1] ?? total);
  const at = (i: number, word?: string | null, fallback = 10) => starts[i] + findWordFrame(words, scenes[i].startMs, word ?? undefined, fallback, fps);
  const init: Pos = { ...START, ...(scenes[0].start ?? {}) };
  const events: PlanetEvent[] = [];
  const cues: number[] = [];
  const badgeScene = scenes.findIndex((s) => s.badge);
  scenes.forEach((s, i) => {
    if (i > 0)
      for (const [name, to] of Object.entries(s.start ?? {})) {
        const seen = (scenes[i - 1].show ?? []).includes(name);
        events.push({ frame: starts[i], name, to, instant: !seen });
      }
    (s.move ?? []).forEach((m, k) => events.push({ frame: at(i, m.word, 16 + k * 10), name: m.name, to: m.to }));
    const list: Cue[] = [...(s.move ?? []), ...(s.lit ?? []), ...(s.rows ?? []), ...(s.timeline ?? []), ...(s.names ?? []), ...(s.chips ?? []), ...(s.out ?? []), ...(s.links ?? []), ...(s.big ? [s.big] : []), ...(s.stamp ? [s.stamp] : []), ...(s.tiles?.words ?? []).map((word) => ({ word }))];
    list.forEach((c) => c.word && cues.push(at(i, c.word)));
  });
  const badgeAt = badgeScene >= 0 ? at(badgeScene, scenes[badgeScene].badge?.word, 60) : -1;
  if (badgeScene >= 0) init[BADGE] = scenes[badgeScene].badge!.to;
  const outAt: Record<number, number> = {};
  scenes.forEach((s, i) => (s.out ?? []).forEach((o) => (outAt[o.house] = at(i, o.word))));
  const pops = [...new Set(cues.map((c) => Math.round(c / 5) * 5))].filter((c) => c > 3).sort((a, b) => a - b);
  return { scenes, starts, ends, at, init, events, pops, badgeScene, badgeAt, outAt, total };
};
type Model = ReturnType<typeof buildModel>;

const sceneAt = (M: Model, f: number) => {
  let i = 0;
  while (i + 1 < M.starts.length && f >= M.starts[i + 1]) i++;
  return i;
};

// ---------- kundali ----------
const Heart: React.FC<{ s: number; T: ChartTheme }> = ({ s, T }) => (
  <g transform={`scale(${s})`}>
    <path d="M0,17 C-26,-2 -20,-20 -9,-20 C-3,-20 0,-15 0,-12 C0,-15 3,-20 9,-20 C20,-20 26,-2 0,17 Z" fill={T.lit} stroke={T.ink} strokeWidth={2.4} strokeLinejoin="round" />
  </g>
);

const Kundali: React.FC<{ M: Model; f: number; i: number; T: ChartTheme; cx: number; cy: number; size: number }> = ({ M, f, i, T, cx, cy, size }) => {
  const s = M.scenes[i];
  const a = M.starts[i];
  const local = f - a;
  const cta = s.kind === "cta";
  // --- lit / dim / out per house
  const lit: Record<number, number> = {};
  const dim: Record<number, number> = {};
  M.scenes.forEach((sc, k) => {
    if (f < M.starts[k] - 1 || f > M.ends[k] + 8) return;
    const next = M.scenes[k + 1];
    const list = [...(sc.lit ?? []), ...(sc.rows ?? []).filter((r) => r.house).map((r) => ({ house: r.house!, word: r.word }))];
    for (const l of list) {
      const on = l.word ? prog(f, M.at(k, l.word), 8) : k === 0 ? 1 : prog(f, M.starts[k], 6);
      const stays = next?.lit?.some((x) => x.house === l.house && !x.word);
      const off = stays ? 1 : interpolate(f, [M.ends[k] - 1, M.ends[k] + 6], [1, 0], clamp);
      lit[l.house] = Math.max(lit[l.house] ?? 0, on * off);
    }
    for (const d of sc.dim ?? []) dim[d.house] = Math.max(dim[d.house] ?? 0, prog(f, M.at(k, d.word), 8) * interpolate(f, [M.ends[k] - 1, M.ends[k] + 6], [1, 0], clamp));
  });
  const all = s.litAll ? 1 : 0;
  const out = (h: number) => (M.outAt[h] === undefined ? 0 : prog(f, M.outAt[h], 8));
  // --- travelling highlight: tease, game spin, counting walk
  const hl: Record<number, number> = {};
  let walkNum: Record<number, number> = {};
  let teaseHouse = 0;
  const winners = Object.keys(M.outAt).length ? Object.keys(HOUSES).map(Number).filter((h) => !M.outAt[h]) : [];
  if (cta && winners.length) winners.forEach((h) => (hl[h] = 1));
  else if (s.tease || cta) {
    teaseHouse = (Math.floor(f / (cta ? 8 : 6)) % 12) + 1;
    if (!all) hl[teaseHouse] = 1;
  }
  if (M.badgeScene === i && f < M.badgeAt) hl[(Math.floor(f / 4) % 12) + 1] = 0.8;
  if (M.badgeScene === i) lit[s.badge!.to] = Math.max(lit[s.badge!.to] ?? 0, prog(f, M.badgeAt + 15, 6) * interpolate(f, [M.ends[i] - 1, M.ends[i] + 6], [1, 0], clamp));
  if (s.spin) hl[s.spin.house ?? (Math.floor(f / s.spin.every) % 12) + 1] = 1;
  if (s.walk) {
    const w0 = M.at(i, s.walk.word, 12);
    const path = walkHouses(s.walk.from, s.walk.to);
    const step = Math.max(4, Math.min(10, (M.ends[i] - w0 - 14) / path.length));
    path.forEach((h, k) => {
      const p = prog(f, w0 + k * step, 4);
      if (p > 0) walkNum = { ...walkNum, [h]: k + 1 };
      hl[h] = Math.max(hl[h] ?? 0, p * (f < w0 + (k + 1) * step || k === path.length - 1 ? 1 : 0.32));
    });
  }
  // --- planets
  const tk = M.scenes.findIndex((x) => x.tiles?.planet);
  const landed = tk === i && s.tiles?.into ? M.at(tk, s.tiles.word, 70) + 15 : 1e9;
  const show = cta ? [] : [...(f >= landed ? [s.tiles!.planet!] : []), ...(M.badgeScene >= 0 && f >= M.badgeAt ? [BADGE] : []), ...(s.show ?? [])];
  const st = planetState(M.init, M.events, f);
  const pos = s.tease && show.length === 1 && show[0] !== BADGE ? { ...st.cur, [show[0]]: teaseHouse } : st.cur;
  const prevPos = s.tease ? pos : st.prev;
  if (f >= landed) pos[s.tiles!.planet!] = s.tiles!.into!;
  const occ1 = occupancy(pos, show);
  const occ0 = occupancy(prevPos, show);
  const where = (n: string): [number, number] => {
    const o1 = occ1[pos[n]] ?? [n];
    const o0 = occ0[prevPos[n]] ?? [n];
    const p1 = slotPos(pos[n], Math.max(0, o1.indexOf(n)), o1.length);
    const p0 = slotPos(prevPos[n], Math.max(0, o0.indexOf(n)), o0.length);
    const far = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) > 40;
    const bend = far ? 1 - 0.35 * Math.sin(Math.PI * st.t) : 1;
    return [mix(p0[0], p1[0], st.t) * bend, mix(p0[1], p1[1], st.t) * bend];
  };
  const mode = s.labels ?? "rashi";
  const prevMode = i > 0 ? M.scenes[i - 1].labels ?? "rashi" : mode;
  const swap = mode === prevMode ? 1 : prog(f, a, 8);
  const counter = 12 - Object.values(M.outAt).filter((x) => f >= x + 3).length;
  const lastOut = Math.max(-99, ...Object.values(M.outAt).filter((x) => f >= x + 3));
  const breathe = 1 + 0.004 * Math.sin(f / 18);

  // big centre pieces sit over the 7th-house name: hide it instead of cutting it
  const b0 = M.scenes[0];
  const covered = !!s.spin || (M.badgeScene === i && f < M.badgeAt + 8) || (i === 0 && !!b0.tiles && f < (b0.tiles.into ? M.at(0, b0.tiles.word, 70) + 12 : 1e9));
  const label = (h: number, m: "rashi" | "num", o: number) => {
    if (h === 7 && (covered || cta)) return null;
    if ((h === 4 || h === 10) && s.spin && !s.spin.big) return null;
    const [lx, ly] = LABEL[h];
    const on = Math.max(lit[h] ?? 0, (hl[h] ?? 0) > 0.6 ? 1 : 0, all * (1 - out(h))) > 0.5;
    const two = (occ1[h]?.length ?? 0) > 1 && [3, 5, 9, 11].includes(h);
    const faded = Math.max(out(h), dim[h] ?? 0);
    return (
      <text key={m + h} x={lx} y={ly + (m === "num" ? 7 : 4) - (two ? 8 : 0)} textAnchor="middle" fontFamily={m === "num" ? FONT.title : FONT.body} fontWeight={800} fontSize={m === "num" ? 18 : 10.6} fill={on ? "#FFFFFF" : T.ink} opacity={o * (1 - 0.55 * faded)}>
        {m === "num" ? h : RASHI[h]}
      </text>
    );
  };

  return (
    <div style={{ position: "absolute", left: cx - size / 2, top: cy - size / 2, width: size, height: size, transform: `scale(${breathe})` }}>
      <div style={{ position: "absolute", inset: `${size * 0.019}px`, boxShadow: `${size * 0.016}px ${size * 0.016}px 0 ${T.shadow}` }} />
      <svg width={size} height={size} viewBox="-104 -104 208 208" style={{ position: "absolute", inset: 0, overflow: "visible" }} aria-hidden="true">
        <rect x={-100} y={-100} width={200} height={200} fill={T.paper} />
        {Object.keys(HOUSES).map((k) => {
          const h = Number(k);
          const o = out(h);
          const glow = 0.92 + 0.08 * Math.sin(f / 7 + h);
          return (
            <g key={h}>
              {all ? <polygon points={HOUSES[h]} fill={T.lit} opacity={(1 - o) * 0.95} /> : null}
              {o > 0 || dim[h] ? <polygon points={HOUSES[h]} fill={T.out} opacity={Math.max(o, dim[h] ?? 0)} /> : null}
              {hl[h] ? <polygon points={HOUSES[h]} fill={T.lit} opacity={hl[h] * 0.88} /> : null}
              {all && s.tease && h === teaseHouse ? <polygon points={HOUSES[h]} fill={T.ink} opacity={0.72} /> : null}
              {lit[h] ? <polygon points={HOUSES[h]} fill={T.lit} opacity={lit[h] * glow} /> : null}
            </g>
          );
        })}
        <rect x={-100} y={-100} width={200} height={200} fill="none" stroke={T.ink} strokeWidth={4.4} />
        <path d="M-100,-100 L100,100 M100,-100 L-100,100 M0,-100 L100,0 L0,100 L-100,0 Z" fill="none" stroke={T.ink} strokeWidth={2.8} />
        {Object.keys(HOUSES).map((k) => label(Number(k), mode, swap))}
        {swap < 1 ? Object.keys(HOUSES).map((k) => label(Number(k), prevMode, 1 - swap)) : null}
        {/* eliminated houses */}
        {Object.keys(HOUSES).map((k) => {
          const h = Number(k);
          const o = out(h);
          if (o <= 0) return null;
          const [x, y] = slotPos(h, 0, 1);
          const r = 9 * o;
          return <path key={h} d={`M${x - r},${y - r} L${x + r},${y + r} M${x + r},${y - r} L${x - r},${y + r}`} stroke={T.ink} strokeWidth={4} strokeLinecap="round" opacity={0.75} />;
        })}
        {/* counting: number badges on the houses passed */}
        {mode === "rashi"
          ? Object.entries(walkNum).map(([k, n]) => {
              const [x, y] = slotPos(Number(k), 0, 1);
              return (
                <g key={k} transform={`translate(${x} ${y})`}>
                  <circle r={9.5} fill={T.ink} />
                  <text y={5} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={13} fill="#FFFFFF">{n}</text>
                </g>
              );
            })
          : null}
        {/* sight lines */}
        {(s.links ?? []).map((l, k) => {
          const p = prog(f, M.at(i, l.word), 14);
          if (p <= 0) return null;
          const from: [number, number] = s.heart ? [0, -60] : show.includes("गुरु") && pos["गुरु"] === l.a ? where("गुरु") : CENTROID[l.a];
          const end: [number, number] = s.heart ? [0, 23] : AIM[l.b];
          const c: [number, number] = [((from[0] + end[0]) / 2) * 0.7, ((from[1] + end[1]) / 2) * 0.7];
          const ang = (Math.atan2(end[1] - c[1], end[0] - c[0]) * 180) / Math.PI;
          return (
            <g key={k}>
              <path d={`M${from[0]},${from[1]} Q${c[0]},${c[1]} ${end[0]},${end[1]}`} fill="none" stroke={T.ink} strokeWidth={3} strokeLinecap="round" pathLength={1} strokeDasharray={`${p} 1`} />
              {p > 0.95 && !s.heart ? <polygon points="7,0 -4,-6 -4,6" fill={T.ink} transform={`translate(${end[0]} ${end[1]}) rotate(${ang})`} /> : null}
            </g>
          );
        })}
        {(s.tags ?? []).map((t, k) => {
          const p = pop(f, M.at(i, t.word));
          if (p <= 0) return null;
          const [x, y] = slotPos(t.house, 0, 1);
          const w = (textW(t.text, FONT.body, 800) / 100) * 11 + 11;
          return (
            <g key={k} transform={`translate(${x} ${y}) scale(${p})`}>
              <rect x={-w / 2} y={-8.5} width={w} height={17} rx={8.5} fill={(lit[t.house] ?? 0) > 0.5 ? T.ink : T.lit} stroke={(lit[t.house] ?? 0) > 0.5 ? "#FFFFFF" : T.ink} strokeWidth={1.6} />
              <text y={4} textAnchor="middle" fontFamily={FONT.body} fontWeight={800} fontSize={11} fill="#FFFFFF">{t.text}</text>
            </g>
          );
        })}
        {/* planet chips */}
        {show.filter((n) => n !== BADGE).map((n) => {
          const [x, y] = where(n);
          const prevShown = i > 0 && (M.scenes[i - 1].show ?? []).includes(n);
          const o = i === 0 || prevShown ? 1 : prog(f, a, 8);
          const w = Math.max(29, (textW(n, FONT.body, 800) / 100) * 12 + 12);
          const h = pos[n];
          const on = Math.max(lit[h] ?? 0, hl[h] ?? 0, all) > 0.5;
          const hot = (s.hot ?? []).includes(n) && !on;
          return (
            <g key={n} transform={`translate(${x} ${y + Math.sin(f / 13 + x) * 0.7})`} opacity={o}>
              {hot ? <rect x={-w / 2 - 3.4} y={-12} width={w + 6.8} height={24} rx={12} fill="none" stroke={T.lit} strokeWidth={1.8} opacity={0.6} transform={`scale(${1 + 0.07 * Math.sin(f / 5)})`} /> : null}
              <rect x={-w / 2} y={-8.7} width={w} height={17.4} rx={8.7} fill={hot ? T.lit : T.ink} stroke={on ? "#FFFFFF" : T.ink} strokeWidth={on ? 1.3 : 1} />
              <text y={4.2} textAnchor="middle" fontFamily={FONT.body} fontWeight={800} fontSize={12} fill="#FFFFFF">{n}</text>
            </g>
          );
        })}
        {/* name letter: giant in the middle, then flies to its rashi and stays there */}
        {M.badgeScene >= 0 && !cta
          ? (() => {
              const b = M.scenes[M.badgeScene].badge!;
              const t = prog(f, M.badgeAt, 20, IO);
              const [tx, ty] = t >= 1 && show.includes(BADGE) ? where(BADGE) : slotPos(b.to, 0, 1);
              const r = mix(37, 9.6, t);
              const land = interpolate(f, [M.badgeAt + 17, M.badgeAt + 21, M.badgeAt + 27], [1, 1.35, 1], clamp);
              const idle = t === 0 ? 1 + 0.035 * Math.sin(f / 5) : land;
              return (
                <g transform={`translate(${tx * t} ${ty * t - 26 * Math.sin(Math.PI * t)}) scale(${idle})`}>
                  {t < 0.5 ? <circle r={r + 3.4} fill={T.paper} stroke={T.ink} strokeWidth={1.4} /> : null}
                  <circle r={r} fill={t > 0.55 ? T.ink : T.lit} stroke={t > 0.55 ? "#FFFFFF" : T.ink} strokeWidth={mix(3, 1.3, t)} />
                  <text y={r * 0.5} textAnchor="middle" fontFamily={FONT.display} fontSize={r * 1.5} fill="#FFFFFF">{b.text}</text>
                </g>
              );
            })()
          : null}
        {/* birth dates */}
        {(() => {
          const k = M.scenes.findIndex((x) => x.tiles);
          if (k < 0 || i > k) return null;
          const t = M.scenes[k].tiles!;
          const n = t.items.length;
          const w = n === 2 ? 39 : n === 3 ? 33 : 34;
          const hgt = w * 1.08;
          const go = t.into ? M.at(k, t.word, 70) : 1e9;
          return t.items.map((d, j) => {
            const x0 = n === 4 ? (j % 2 ? 1 : -1) * (w / 2 + 1.8) : (j - (n - 1) / 2) * (w + 3.5);
            const y0 = n === 4 ? (j < 2 ? -1 : 1) * (hgt / 2 + 1.8) : 9;
            const p = prog(f, go + j * 3, 18, IO);
            const [tx, ty] = t.into ? slotPos(t.into, 0, 1) : [0, 0];
            const active = n === 2 ? Math.floor(f / 16) % 2 === j : true;
            const said = t.words?.[j] ? M.at(k, t.words[j], -99) : -99;
            const jump = said > -90 ? interpolate(f, [said - 1, said + 4, said + 12], [0, 1, 0], clamp) : 0;
            const sc = mix(1, 0.22, p) * (n === 2 && active ? 1.1 : 1) * (1 + 0.02 * Math.sin(f / 6 + j * 1.7)) * (1 + 0.24 * jump);
            const fade = t.into ? 1 - prog(f, go + j * 3 + 14, 6) : interpolate(f, [M.ends[k] - 5, M.ends[k]], [1, 0], clamp);
            return (
              <g key={j} transform={`translate(${mix(x0, tx, p)} ${mix(y0, ty, p) - 18 * Math.sin(Math.PI * p) - 7 * jump}) rotate(${jump * (j % 2 ? 5 : -5)}) scale(${sc})`} opacity={fade}>
                <rect x={-w / 2 + 1.6} y={-hgt / 2 + 1.8} width={w} height={hgt} rx={4.5} fill={T.ink} />
                <rect x={-w / 2} y={-hgt / 2} width={w} height={hgt} rx={4.5} fill="#FFFFFF" stroke={T.ink} strokeWidth={1.8} />
                <path d={`M${-w / 2},${-hgt / 2 + hgt * 0.24} V${-hgt / 2 + 4.5} a4.5,4.5 0 0 1 4.5,-4.5 H${w / 2 - 4.5} a4.5,4.5 0 0 1 4.5,4.5 V${-hgt / 2 + hgt * 0.24} Z`} fill={active ? T.lit : T.out} stroke={T.ink} strokeWidth={1.8} />
                <text y={hgt * 0.35} textAnchor="middle" fontFamily={FONT.display} fontSize={w * 0.66} fill={active ? T.ink : "#8C8072"}>{d}</text>
              </g>
            );
          });
        })()}
        {/* centre pieces */}
        {s.heart ? <Heart s={(M.at(i, s.heart) <= 6 && i === 0 ? 1 : pop(f, M.at(i, s.heart))) * (0.95 + 0.09 * Math.abs(Math.sin(f / 7)))} T={T} /> : null}
        {s.heart && s.heartAsk ? <text y={8} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={24} fill="#FFFFFF" transform={`scale(${pop(f, M.at(i, s.heartAsk))})`}>?</text> : null}
        {s.stamp && f >= M.at(i, s.stamp.word) - 1
          ? (() => {
              const on = M.at(i, s.stamp.word);
              const sc = interpolate(f, [on - 1, on + 4, on + 8, on + 12], [2.1, 0.92, 1.05, 1], clamp) * (1 + 0.012 * Math.sin(f / 5));
              const size = fit(s.stamp.text, 27, 56);
              return (
                <g transform={`translate(0 -3) rotate(-5) scale(${sc})`} opacity={prog(f, on - 1, 3)}>
                  <rect x={-34.5} y={-18.5} width={74} height={42} rx={7} fill={T.ink} />
                  <rect x={-37} y={-21} width={74} height={42} rx={7} fill={T.lit} stroke={T.ink} strokeWidth={2.6} />
                  <rect x={-33.4} y={-17.4} width={66.8} height={34.8} rx={4.6} fill="none" stroke="#FFFFFF" strokeWidth={1.2} strokeDasharray="3.4 2.4" />
                  <text y={size * 0.36} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={size} fill="#FFFFFF">{s.stamp.text}</text>
                </g>
              );
            })()
          : null}
        {s.counter ? (
          <g transform={`scale(${1 + 0.3 * interpolate(f, [lastOut, lastOut + 4, lastOut + 10], [0, 1, 0], clamp)})`}>
            <circle r={23} fill={T.ink} stroke="#FFFFFF" strokeWidth={2.4} />
            <text y={12.5} textAnchor="middle" fontFamily={FONT.display} fontSize={33} fill="#FFFFFF">{counter}</text>
          </g>
        ) : null}
        {(s.tease && !s.counter) || cta ? (
          <g transform={`scale(${1 + 0.06 * Math.sin(f / 5)})`}>
            <circle r={cta ? 30 : 23} fill={T.ink} stroke="#FFFFFF" strokeWidth={2.4} />
            <text y={cta ? 18 : 14} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={cta ? 50 : 40} fill="#FFC791">{cta && winners.length ? winners.length : "?"}</text>
          </g>
        ) : null}
        {s.spin
          ? (() => {
              const n = Math.floor(f / s.spin.every);
              const text = s.spin.big ? s.spin.items[(n * 7) % s.spin.items.length] : s.spin.items[n % 12];
              return s.spin.big ? (
                <g>
                  <circle r={44} fill={T.paper} stroke={T.ink} strokeWidth={2} />
                  <circle r={39} fill={T.lit} stroke={T.ink} strokeWidth={3} />
                  <text y={21} textAnchor="middle" fontFamily={FONT.display} fontSize={60} fill="#FFFFFF">{text}</text>
                  <text y={66} textAnchor="middle" fontFamily={FONT.body} fontWeight={800} fontSize={11.5} fill="#FFFFFF">{s.spin.house}वाँ घर</text>
                </g>
              ) : (
                <g>
                  <rect x={-73} y={-21} width={150} height={48} rx={9} fill={T.ink} />
                  <rect x={-76} y={-25} width={152} height={49} rx={9} fill="#FFFFFF" stroke={T.ink} strokeWidth={2.6} />
                  <text y={-10} textAnchor="middle" fontFamily={FONT.body} fontWeight={800} fontSize={10} fill="#8C5A35">{`${(n % 12) + 1}वाँ घर`.replace("1वाँ", "पहला").replace("1पहला", "11वाँ").replace(/^2वाँ/, "दूसरा").replace(/^3वाँ/, "तीसरा").replace(/^4वाँ/, "चौथा").replace(/^6वाँ/, "छठा")}</text>
                  <text y={15} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={fit(text, 27, 138)} fill={T.lit}>{text}</text>
                </g>
              );
            })()
          : null}
      </svg>
      {local < 0 ? null : null}
    </div>
  );
};

const Icon: React.FC<{ kind: string; size: number; color: string }> = ({ kind, size, color }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.3} strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }} aria-hidden="true">
    {kind === "share" ? <path d="M21.5,3 L2.5,9.6 L10.4,13.2 L14,21.2 Z M21.5,3 L10.4,13.2" /> : kind === "save" ? <path d="M5.5,3 H18.5 V21 L12,15.8 L5.5,21 Z" fill={color} /> : kind === "plus" ? <path d="M12,4.5 V19.5 M4.5,12 H19.5" strokeWidth={3.6} /> : <path d="M20.5,11.5 a8.5,8.2 0 0 1 -12.6,7.2 L3.4,20.4 L4.9,16.2 A8.5,8.2 0 1 1 20.5,11.5 Z" />}
  </svg>
);

// ---------- text blocks ----------
const Title: React.FC<{ s: ChartScene; T: ChartTheme; f: number; first: boolean }> = ({ s, T, f, first }) => {
  const p = first ? 1 : prog(f, 0, 9);
  const hero = s.layout === "hero";
  const cta = s.kind === "cta";
  const t = s.title ?? "";
  const tSize = fit(t, cta ? 128 : hero ? 100 : s.layout === "mini" ? 92 : 80, 950);
  const aSize = s.accent ? fit(s.accent, hero ? 122 : 104, 880) : 0;
  return (
    <div style={{ position: "absolute", left: 0, top: hero ? 212 : cta ? 250 : 230, width: 1080, display: "flex", flexDirection: "column", alignItems: "center", opacity: p, transform: `translateY(${(1 - p) * 26}px)` }}>
      {s.kicker ? <div style={{ fontFamily: FONT.body, fontWeight: 800, fontSize: 38, lineHeight: 1.25, color: T.soft, letterSpacing: 0.5 }}>{s.kicker}</div> : null}
      <div style={{ fontFamily: FONT.title, fontWeight: 800, fontSize: tSize, lineHeight: 1.18, color: T.text, whiteSpace: "nowrap", display: "flex", alignItems: "center", gap: 22 }}>
        {cta && s.action === "save" ? <Icon kind="save" size={92} color={T.lit} /> : null}
        {t}
      </div>
      {s.accent ? (
        <div style={{ marginTop: hero ? 0 : 2, padding: "0 32px", background: T.accentBg, color: T.accentFg, borderRadius: 18, boxShadow: `7px 7px 0 ${T.ink}`, transform: "rotate(-1.2deg)", fontFamily: FONT.title, fontWeight: 800, fontSize: aSize, lineHeight: 1.2, whiteSpace: "nowrap" }}>
          <span style={{ position: "relative", top: aSize * 0.05 }}>{s.accent}</span>
        </div>
      ) : null}
    </div>
  );
};

const Panel: React.FC<{ T: ChartTheme; top: number; height: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ T, top, height, children, style }) => (
  <div style={{ position: "absolute", left: 62, top, width: 956, height, boxSizing: "border-box", background: T.card, border: `4px solid ${T.ink}`, borderRadius: 24, boxShadow: `9px 9px 0 ${T.shadow}`, ...style }}>{children}</div>
);

const Timeline: React.FC<{ M: Model; i: number; f: number; T: ChartTheme }> = ({ M, i, f, T }) => {
  const s = M.scenes[i];
  const bars = s.timeline!;
  const had = i > 0 && !!M.scenes[i - 1].timeline;
  const p = had ? 1 : prog(f, M.starts[i], 10);
  const W0 = 908;
  const rowH = bars.length <= 2 ? 98 : 78;
  const fs = bars.length <= 2 ? 37 : 33;
  const ds = bars.length <= 2 ? 26 : 22;
  const h = 56 + bars.length * rowH + 8;
  return (
    <Panel T={T} top={1112} height={h} style={{ opacity: p, transform: `translateY(${(1 - p) * 40}px)` }}>
      <div style={{ position: "absolute", left: 20, top: 8, width: W0, height: h - 24 }}>
        {MONTHS.map((m, k) => {
          const x = dayX(`2027-${String(k + 1).padStart(2, "0")}-01`, W0);
          return (
            <React.Fragment key={m}>
              {k ? <div style={{ position: "absolute", left: x, top: 40, bottom: 2, width: 2, background: "rgba(26,18,12,0.13)" }} /> : null}
              <div style={{ position: "absolute", left: x, top: 0, width: W0 / 12, textAlign: "center", fontFamily: FONT.body, fontWeight: 700, fontSize: 25, lineHeight: "36px", color: "#6E5A48" }}>{m}</div>
            </React.Fragment>
          );
        })}
        {bars.map((b, k) => {
          const r = barRect(b.from, b.to, W0);
          const q = b.word ? prog(f, M.at(i, b.word), 16) : 1;
          if (q <= 0) return null;
          const good = b.tone === "good";
          const date = dateLabel(b.from, b.to);
          const lw = (textW(b.label, FONT.title, 800) / 100) * fs;
          const dw = (textW(date, FONT.body, 700) / 100) * ds;
          const both = lw + dw + 46 < r.w;
          const small = Math.min(bars.length <= 2 ? 36 : 29, ((r.w - 30) / Math.max(1, lw)) * fs);
          const only = both || (small >= 21 && dw + 26 < r.w);
          const right = r.x + r.w + 12 + lw + dw + 18 < W0;
          return (
            <div key={k} style={{ position: "absolute", left: 0, top: 44 + k * rowH, width: W0, height: rowH - 12 }}>
              <div style={{ position: "absolute", left: r.x, top: 0, width: Math.max(18, r.w * q), height: "100%", borderRadius: 14, border: `3px solid ${T.ink}`, boxSizing: "border-box", overflow: "hidden", background: good ? T.lit : `repeating-linear-gradient(-45deg, #3A2A1E 0 12px, #1A120C 12px 24px)` }} />
              <div style={{ position: "absolute", left: only ? r.x + 14 : right ? r.x + r.w + 12 : undefined, right: only || right ? undefined : W0 - r.x + 12, top: 0, height: "100%", display: "flex", flexDirection: both || !only ? "row" : "column", justifyContent: both || !only ? "flex-start" : "center", alignItems: both || !only ? "center" : "flex-start", gap: both || !only ? 14 : 1, opacity: prog(f, b.word ? M.at(i, b.word) + 7 : -99, 8), whiteSpace: "nowrap" }}>
                <span style={{ fontFamily: FONT.title, fontWeight: 800, fontSize: both || !only ? fs : small, lineHeight: 1, position: "relative", top: 3, color: only ? "#FFFFFF" : T.ink }}>{b.label}</span>
                <span style={{ fontFamily: FONT.body, fontWeight: 700, fontSize: ds, lineHeight: 1.05, color: only ? "rgba(255,255,255,0.92)" : "#6E5A48" }}>{date}</span>
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
};

const Cards: React.FC<{ M: Model; i: number; f: number; T: ChartTheme }> = ({ M, i, f, T }) => {
  const rows = M.scenes[i].rows!;
  const n = rows.length;
  const gap = 26;
  const w = (956 - gap * (n - 1)) / n;
  return (
    <>
      {rows.map((r, k) => {
        const on = M.at(i, r.word, 12 + k * 12);
        const q = prog(f, on, 5);
        const sc = f < on ? 1 : interpolate(f, [on, on + 5, on + 10], [0.86, 1.06, 1], clamp);
        const wait = prog(f, M.starts[i] + 2 + k * 3, 10);
        return (
          <div key={k} style={{ position: "absolute", left: 62 + k * (w + gap), top: 1136, width: w, height: 214 }}>
            <div style={{ position: "absolute", inset: 0, boxSizing: "border-box", border: `4px dashed ${T.text}`, borderRadius: 24, opacity: wait * (1 - q) * 0.7, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT.title, fontWeight: 800, fontSize: 96, color: T.text }}>?</div>
            <div style={{ position: "absolute", inset: 0, boxSizing: "border-box", background: T.card, border: `4px solid ${T.ink}`, borderRadius: 24, boxShadow: `9px 9px 0 ${T.shadow}`, opacity: q, transform: `scale(${sc})`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
              {r.icon === "cross" ? (
                <svg width={46} height={46} viewBox="0 0 46 46" style={{ position: "absolute", top: -20, right: -12 }} aria-hidden="true">
                  <circle cx={23} cy={23} r={21} fill={T.lit} stroke={T.ink} strokeWidth={4} />
                  <path d="M15,15 L31,31 M31,15 L15,31" stroke="#FFFFFF" strokeWidth={5.5} strokeLinecap="round" />
                </svg>
              ) : null}
              <div style={{ fontFamily: FONT.title, fontWeight: 800, fontSize: fit(r.name, n === 2 ? 88 : 74, w - 40), lineHeight: 1.2, color: T.ink, whiteSpace: "nowrap" }}>{r.name}</div>
              <div style={{ fontFamily: FONT.body, fontWeight: 800, fontSize: fit(r.sub, 34, w - 36, FONT.body), lineHeight: 1.3, color: "#C93F04", whiteSpace: "nowrap" }}>{r.sub}</div>
            </div>
          </div>
        );
      })}
    </>
  );
};

const Big: React.FC<{ M: Model; i: number; f: number; T: ChartTheme }> = ({ M, i, f, T }) => {
  const b = M.scenes[i].big!;
  const on = M.at(i, b.word, 8);
  const q = prog(f, on, 6);
  if (q <= 0) return null;
  return (
    <Panel T={T} top={1136} height={214} style={{ opacity: q, transform: `scale(${interpolate(f, [on, on + 5, on + 11], [0.88, 1.04, 1], clamp)})`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
      <div style={{ fontFamily: FONT.title, fontWeight: 800, fontSize: fit(b.text, 96, 880), lineHeight: 1.15, color: "#C93F04", whiteSpace: "nowrap" }}>{b.text}</div>
      <div style={{ fontFamily: FONT.body, fontWeight: 800, fontSize: fit(b.sub, 40, 880, FONT.body), lineHeight: 1.35, color: T.ink, whiteSpace: "nowrap" }}>{b.sub}</div>
    </Panel>
  );
};

const Names: React.FC<{ M: Model; i: number; f: number; T: ChartTheme }> = ({ M, i, f, T }) => (
  <>
    {M.scenes[i].names!.map((n, k) => {
      const on = n.on ? -99 : n.word ? M.at(i, n.word) : 1e9;
      const q = prog(f, on, 6);
      const live = f >= on && (M.scenes[i].names![k + 1]?.word ? f < M.at(i, M.scenes[i].names![k + 1].word) : f < on + 40);
      const enter = i > 0 && M.scenes[i - 1].names ? 1 : prog(f, M.starts[i] + (k % 5) * 2, 9);
      return (
        <div key={k} style={{ position: "absolute", left: k < 5 ? 62 : 556, top: 768 + (k % 5) * 122, width: 462, height: 104, boxSizing: "border-box", borderRadius: 20, border: `4px solid ${q > 0.5 ? T.ink : "rgba(26,18,12,0.3)"}`, background: q > 0.5 ? T.card : "rgba(255,255,255,0.45)", boxShadow: q > 0.5 ? `7px 7px 0 ${T.shadow}` : undefined, opacity: enter, transform: `scale(${live && !n.on ? 1.05 : 1})`, display: "flex", alignItems: "center", gap: 18, padding: "0 22px" }}>
          <span style={{ width: 56, height: 56, borderRadius: 28, background: q > 0.5 ? T.lit : "rgba(26,18,12,0.22)", color: "#FFFFFF", fontFamily: FONT.title, fontWeight: 800, fontSize: 34, lineHeight: "60px", textAlign: "center", flexShrink: 0 }}>{k + 1}</span>
          <span style={{ fontFamily: FONT.title, fontWeight: 800, fontSize: fit(n.text, 62, 320), lineHeight: 1.1, position: "relative", top: 5, color: q > 0.5 ? T.ink : "rgba(26,18,12,0.42)", whiteSpace: "nowrap" }}>{n.text}</span>
        </div>
      );
    })}
  </>
);

const Pills: React.FC<{ M: Model; i: number; f: number; T: ChartTheme }> = ({ M, i, f, T }) => (
  <div style={{ position: "absolute", left: 0, top: 1130, width: 1080, display: "flex", justifyContent: "center", gap: 28 }}>
    {M.scenes[i].chips!.map((c, k) => (
      <div key={k} style={{ padding: "4px 40px", background: T.card, border: `4px solid ${T.ink}`, borderRadius: 60, boxShadow: `7px 7px 0 ${T.shadow}`, fontFamily: FONT.title, fontWeight: 800, fontSize: 70, lineHeight: 1.35, color: T.ink, transform: `scale(${pop(f, M.at(i, c.word))})` }}>
        <span style={{ position: "relative", top: 5 }}>{c.text}</span>
      </div>
    ))}
  </div>
);

const Cta: React.FC<{ M: Model; i: number; f: number; T: ChartTheme }> = ({ M, i, f, T }) => {
  const s = M.scenes[i];
  const a = M.starts[i];
  const follow = M.at(i, "फॉलो", 150);
  const list = s.typeWords ?? [];
  const word = list[Math.floor(Math.max(0, f - a - 12) / 17) % Math.max(1, list.length)] ?? "";
  const first = s.action === "share" || s.action === "save";
  const comment = (top: number) => (
    <div style={{ position: "absolute", left: 62, top, width: 956, height: 118, boxSizing: "border-box", background: "#FFFFFF", border: `4px solid ${T.ink}`, borderRadius: 60, boxShadow: `8px 8px 0 ${T.shadow}`, display: "flex", alignItems: "center", padding: "0 34px 0 18px", gap: 20, opacity: prog(f, a + 5, 8), transform: `translateY(${(1 - prog(f, a + 5, 9)) * 30}px)` }}>
      <div style={{ width: 78, height: 78, borderRadius: 39, background: T.lit, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
        <Icon kind="comment" size={46} color="#FFFFFF" />
      </div>
      <span style={{ fontFamily: FONT.body, fontWeight: 700, fontSize: 40, color: "#7A6A5B", whiteSpace: "nowrap" }}>{s.typeLabel}</span>
      <span style={{ fontFamily: FONT.title, fontWeight: 800, fontSize: fit(word, 62, 440), lineHeight: 1, position: "relative", top: 5, color: "#C93F04", whiteSpace: "nowrap" }}>{word}</span>
      <span style={{ width: 5, height: 60, background: T.ink, opacity: Math.floor(f / 8) % 2 ? 0 : 1 }} />
    </div>
  );
  const share = (top: number) => (
    <div style={{ position: "absolute", left: 62, top, width: 956, height: 104, boxSizing: "border-box", background: T.accentBg, border: `4px solid ${T.ink}`, borderRadius: 26, boxShadow: `8px 8px 0 ${T.shadow}`, display: "flex", alignItems: "center", justifyContent: "center", gap: 20, opacity: prog(f, a + 9, 8), transform: `translateY(${(1 - prog(f, a + 9, 9)) * 30}px) scale(${1 + 0.012 * Math.sin(f / 6)})` }}>
      <Icon kind="share" size={52} color={T.accentFg} />
      <span style={{ fontFamily: FONT.title, fontWeight: 800, fontSize: fit(s.share ?? "", 54, 800), lineHeight: 1, position: "relative", top: 5, color: T.accentFg, whiteSpace: "nowrap" }}>{s.share}</span>
    </div>
  );
  const fp = 1 + 0.1 * interpolate(f, [follow, follow + 5, follow + 12], [0, 1, 0], clamp) + (f > follow + 12 ? 0.018 * Math.sin(f / 5) : 0);
  return (
    <>
      {first ? share(770) : comment(770)}
      {first ? comment(908) : share(920)}
      <div style={{ position: "absolute", left: 62, top: 1062, width: 956, height: 112, boxSizing: "border-box", background: T.ink, borderRadius: 26, border: "4px solid rgba(255,255,255,0.25)", display: "flex", alignItems: "center", gap: 24, padding: "0 28px", opacity: prog(f, a + 16, 8), transform: `translateY(${(1 - prog(f, a + 16, 9)) * 30}px)` }}>
        <span style={{ padding: "2px 24px", background: T.lit, borderRadius: 14, fontFamily: FONT.title, fontWeight: 800, fontSize: 42, lineHeight: 1.4, color: "#FFFFFF", flexShrink: 0 }}>आगे</span>
        <span style={{ fontFamily: FONT.title, fontWeight: 800, fontSize: fit(s.teaser ?? "", 50, 740), lineHeight: 1, position: "relative", top: 5, color: "#FFFFFF", whiteSpace: "nowrap" }}>{s.teaser}</span>
      </div>
      <div style={{ position: "absolute", left: 0, top: 1216, width: 1080, display: "flex", justifyContent: "center", opacity: prog(f, a + 22, 8) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, padding: "8px 58px 8px 44px", background: "#FFFFFF", border: `5px solid ${T.ink}`, borderRadius: 70, boxShadow: `9px 9px 0 ${T.shadow}`, transform: `scale(${fp})` }}>
          <Icon kind="plus" size={50} color="#C93F04" />
          <span style={{ fontFamily: FONT.title, fontWeight: 800, fontSize: 66, lineHeight: 1.3, position: "relative", top: 5, color: T.ink }}>{s.button}</span>
        </div>
      </div>
    </>
  );
};

// ---------- frame around everything ----------
const Backdrop: React.FC<{ T: ChartTheme; f: number }> = ({ T, f }) => (
  <AbsoluteFill style={{ background: T.bg, overflow: "hidden" }}>
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }} aria-hidden="true">
      <g transform={`translate(540 930) rotate(${f * 0.12})`} fill="none" stroke={T.ring}>
        <circle r={640} strokeWidth={3} />
        <circle r={760} strokeWidth={3} />
        {Array.from({ length: 12 }, (_, k) => <line key={k} x1={0} y1={-640} x2={0} y2={-760} strokeWidth={3} transform={`rotate(${k * 30})`} />)}
        {Array.from({ length: 24 }, (_, k) => <circle key={k} cx={0} cy={-700} r={k % 2 ? 5 : 11} fill={T.ring} stroke="none" transform={`rotate(${k * 15 + 7.5})`} />)}
      </g>
      {Array.from({ length: 22 }, (_, k) => {
        const x = (k * 379) % 1080;
        const y = ((((k * 613) % 1920) - f * (0.4 + (k % 4) * 0.2)) % 1960 + 1960) % 1960;
        return <circle key={k} cx={x} cy={y} r={2 + (k % 3) * 1.6} fill={T.soft} opacity={0.18 + 0.3 * Math.abs(Math.sin(f / 22 + k))} />;
      })}
    </svg>
  </AbsoluteFill>
);

const TopBar: React.FC<{ M: Model; f: number; T: ChartTheme }> = ({ M, f, T }) => (
  <>
    <div style={{ position: "absolute", left: 62, top: 158, width: 956, height: 9, display: "flex", gap: 8 }}>
      {M.starts.map((a, k) => (
        <div key={k} style={{ flex: M.ends[k] - a, height: 9, borderRadius: 5, background: "rgba(26,18,12,0.16)", overflow: "hidden" }}>
          <div style={{ width: `${interpolate(f, [a, M.ends[k]], [0, 100], clamp)}%`, height: "100%", background: T.lit }} />
        </div>
      ))}
    </div>
    <div style={{ position: "absolute", left: 66, top: 176, width: 948, display: "flex", justifyContent: "space-between", fontFamily: FONT.body, fontWeight: 800, fontSize: 27, lineHeight: "36px", color: T.soft }}>
      <span>एस्ट्रो 24x7</span>
      <span>@astro_24x7</span>
    </div>
  </>
);

const Subtitles: React.FC<{ words: W[]; sceneEnds: number[]; f: number; fps: number; T: ChartTheme }> = ({ words, sceneEnds, f, fps, T }) => {
  const pages = useMemo(() => {
    const out: { from: number; to: number; w: W[] }[] = [];
    let cur: W[] = [];
    const flush = () => {
      if (cur.length) out.push({ from: cur[0].startMs, to: cur[cur.length - 1].endMs, w: cur });
      cur = [];
    };
    words.forEach((w, i) => {
      cur.push(w);
      const next = words[i + 1];
      const sceneOver = sceneEnds.some((e) => w.startMs < e && (!next || next.startMs >= e - 40));
      const chars = cur.reduce((n, x) => n + x.text.length + 1, 0);
      // don't leave one or two words alone on the next line
      let rest = 0;
      for (let j = i + 1; j < words.length && !sceneEnds.some((e) => w.startMs < e && words[j].startMs >= e - 40); j++) {
        rest++;
        if (/[,।?!;]$/.test(words[j].text)) break;
      }
      const full = (cur.length >= 5 || chars > 28) && !(rest > 0 && rest <= 2 && chars < 34);
      if (sceneOver || /[,।?!;]$/.test(w.text) || full) flush();
    });
    flush();
    return out;
  }, [words, sceneEnds]);
  const now = (f / fps) * 1000;
  const k = pages.findIndex((p, j) => now >= p.from - 30 && now < Math.min(pages[j + 1]?.from ?? Infinity, p.to + 450));
  if (k < 0) return null;
  const text = pages[k].w.map((w) => w.text).join(" ");
  return (
    <div style={{ position: "absolute", left: 0, top: 1436, width: 1080, display: "flex", justifyContent: "center" }}>
      <div style={{ padding: "8px 34px", borderRadius: 22, background: T.subBg, fontFamily: FONT.body, fontWeight: 800, fontSize: fit(text, 52, 900, FONT.body), lineHeight: 1.45, whiteSpace: "pre", color: T.subText }}>
        {pages[k].w.map((w, j) => (
          <span key={j} style={{ color: now >= w.startMs && now < w.endMs ? T.subHot : T.subText }}>{(j ? " " : "") + w.text}</span>
        ))}
      </div>
    </div>
  );
};

const Burst: React.FC<{ at: number; f: number; T: ChartTheme }> = ({ at, f, T }) => {
  const t = f - at;
  if (t < 0 || t > 60) return null;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }} aria-hidden="true">
      {Array.from({ length: 34 }, (_, k) => {
        const ang = (k * 137.5 * Math.PI) / 180;
        const v = 9 + (k % 6) * 2.6;
        const x = 540 + Math.cos(ang) * v * t * 0.95;
        const y = 800 + Math.sin(ang) * v * t * 0.7 + 0.24 * t * t;
        return <rect key={k} x={-10} y={-7} width={20} height={14} rx={3} fill={[T.lit, "#FFFFFF", "#FFC791", T.ink][k % 4]} opacity={interpolate(t, [40, 60], [1, 0], clamp)} transform={`translate(${x} ${y}) rotate(${k * 40 + t * 9})`} />;
      })}
    </svg>
  );
};

const Sfx: React.FC<{ at: number; src: string; volume: number; len: number }> = ({ at, src, volume, len }) => {
  const { fps } = useVideoConfig();
  return (
    <Sequence from={Math.max(0, at)} durationInFrames={Math.max(1, Math.round(fps * len))} layout="none">
      <Audio src={staticFile(src)} volume={volume} />
    </Sequence>
  );
};

const place = (s: ChartScene): [number, number, number] => {
  if (s.kind === "cta") return LAYOUT.cta;
  if (s.layout === "zoom" && s.zoom) {
    const size = 1180;
    const u = size / 208;
    const [x, y] = CENTROID[s.zoom];
    return [540 - x * u, 800 - y * u, size];
  }
  return LAYOUT[s.layout ?? "split"];
};

export const ChartReel: React.FC<ChartReelProps> = (props) => {
  const ready = useFonts();
  const f = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const M = useMemo(() => buildModel(props, fps, durationInFrames), [props, fps, durationInFrames]);
  const T = THEMES[props.theme ?? "cream"];
  const sceneEnds = useMemo(() => props.scenes.map((s) => s.endMs), [props.scenes]);
  const i = sceneAt(M, f);
  const s = M.scenes[i];
  const p = i === 0 ? 1 : prog(f, M.starts[i], 15, IO);
  const A = place(M.scenes[Math.max(0, i - 1)]);
  const B = place(s);
  const [cx, cy, size0] = [0, 1, 2].map((k) => mix(A[k], B[k], p));
  const size = size0 * (i === 0 ? 1 + 0.05 * (1 - prog(f, 0, 16)) : 1);
  const zoom = s.layout === "zoom" ? p : i > 0 && M.scenes[i - 1].layout === "zoom" ? 1 - p : 0;
  const spins = M.scenes.map((x, k) => (x.spin ? k : -1)).filter((k) => k >= 0);
  return (
    <AbsoluteFill style={{ background: T.ink }}>
      <Backdrop T={T} f={f} />
      {ready ? (
        <>
          <AbsoluteFill style={zoom > 0 ? { WebkitMaskImage: `linear-gradient(to bottom, transparent ${mix(-200, 470, zoom)}px, #000 ${mix(-100, 560, zoom)}px)`, maskImage: `linear-gradient(to bottom, transparent ${mix(-200, 470, zoom)}px, #000 ${mix(-100, 560, zoom)}px)` } : undefined}>
            <Kundali M={M} f={f} i={i} T={T} cx={cx} cy={cy} size={size} />
          </AbsoluteFill>
          {s.burst ? <Burst at={M.at(i, s.burst)} f={f} T={T} /> : null}
          <Title s={s} T={T} f={f - M.starts[i]} first={i === 0} />
          {s.timeline ? <Timeline M={M} i={i} f={f} T={T} /> : null}
          {s.rows ? <Cards M={M} i={i} f={f} T={T} /> : null}
          {s.big ? <Big M={M} i={i} f={f} T={T} /> : null}
          {s.names ? <Names M={M} i={i} f={f} T={T} /> : null}
          {s.chips ? <Pills M={M} i={i} f={f} T={T} /> : null}
          {s.kind === "cta" ? <Cta M={M} i={i} f={f} T={T} /> : null}
          <TopBar M={M} f={f} T={T} />
          {props.captions && props.words.length ? <Subtitles words={props.words} sceneEnds={sceneEnds} f={f} fps={fps} T={T} /> : null}
        </>
      ) : null}
      {props.audio ? <Audio src={staticFile(props.audio)} /> : null}
      {props.music ? <Audio src={staticFile(props.music)} volume={(k) => props.musicVolume * interpolate(k, [0, 6, durationInFrames - 40, durationInFrames - 1], [0.6, 1, 1, 0], clamp)} /> : null}
      {props.sfx ? (
        <>
          {M.starts.slice(1).map((k, n) => <Sfx key={`w${n}`} at={k - 4} src="sfx/whoosh.wav" volume={0.13} len={0.6} />)}
          {M.pops.map((k, n) => <Sfx key={`p${n}`} at={k} src="sfx/pop.wav" volume={0.15} len={0.4} />)}
          {M.scenes.map((x, k) => (x.stamp ? <Sfx key={`s${k}`} at={M.at(k, x.stamp.word) + 2} src="sfx/hit.wav" volume={0.16} len={0.7} /> : null))}
          {M.badgeAt > 0 ? <Sfx at={M.badgeAt + 16} src="sfx/sparkle.wav" volume={0.2} len={1.2} /> : null}
          {M.scenes.map((x, k) => (x.burst ? <Sfx key={`b${k}`} at={M.at(k, x.burst)} src="sfx/sparkle.wav" volume={0.26} len={1.4} /> : null))}
          {spins.length ? <Sfx at={0} src="sfx/tick-loop.wav" volume={0.22} len={(M.ends[spins[spins.length - 1]] - 4) / fps} /> : null}
        </>
      ) : null}
    </AbsoluteFill>
  );
};
