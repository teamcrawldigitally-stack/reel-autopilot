// "Clay cinema" kit for the Brand ka Raaz reels: 3D clay pictures (made in d2c/blender) moved like a small film set,
// big Anton titles, small captions, light, dust and simple effects. Nothing here needs the network.
import React, { createContext, useContext } from "react";
import { AbsoluteFill, Img, random, spring, staticFile, useCurrentFrame, getInputProps } from "remotion";
import type { createTimeline } from "../lib/timeline";
import layersJson from "../../public/cine/layers.json";

export const C = {
  night: "#0B0630", navy: "#12044B", ink: "#080420", violet: "#3618B4", purple: "#6D4AFD", lav: "#DFC8FD", gold: "#FFC93C", amber: "#FF9F2E",
  red: "#FF4D5E", green: "#2FD08A", cream: "#FFF4DF", white: "#FFFFFF", blue: "#5CC8FF",
};
export const W = 1080;
export const H = 1920;
export const FPS = 30;

type Box = { x: number; y: number; w: number; h: number; W: number; H: number };
const LAYERS = layersJson as unknown as Record<string, Box>;
export const box = (n: string): Box => {
  const b = LAYERS[n];
  if (!b && DRAFT) return { x: 0, y: 0, w: 2, h: 2, W: 1080, H: 1920 };
  if (!b) throw new Error(`3D picture ${n} is missing in public/cine/layers.json`);
  return b;
};
/** Only for test stills (scripts/cine.mjs stills): pictures that are still being rendered stay empty instead of stopping the test. */
const DRAFT = (() => { try { return Boolean((getInputProps() as { draft?: boolean }).draft); } catch { return false; } })();
const EMPTY = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
export const pic = (n: string) => (DRAFT && !LAYERS[n] && !n.endsWith("/thumb") ? EMPTY : staticFile(`cine/${n}.webp`));

// ---------- time ----------
export type TL = ReturnType<typeof createTimeline>;
export const TLCtx = createContext<TL>(null as unknown as TL);
export const SceneCtx = createContext<{ id: string; lead: number; dur: number }>({ id: "b1", lead: 0, dur: 100 });
/** Frame counted from the moment this scene's voice starts (negative during the lead-in). */
export const useF = () => useCurrentFrame() - useContext(SceneCtx).lead;
export const useDur = () => useContext(SceneCtx).dur;

export type Cue = string | number;
/** "b1:large#2+3" → frame of the 2nd word "large" in b1, plus 3. "b1.end:large" → frame where it ends. Numbers pass through. */
export const resolveCue = (tl: TL, c: Cue): number => {
  if (typeof c === "number") return c;
  const m = c.match(/^(b\d)(\.end)?:(.*?)(?:#(\d+))?([+-]\d+)?$/);
  if (!m) throw new Error(`bad cue "${c}"`);
  const [, beat, end, key, nth, off] = m;
  return (end ? tl.cueEnd(beat, key, Number(nth ?? 1)) : tl.cue(beat, key, Number(nth ?? 1))) + Number(off ?? 0);
};
export const useQ = () => {
  const tl = useContext(TLCtx);
  return (c: Cue) => resolveCue(tl, c);
};

// ---------- easing ----------
const cl = (x: number) => Math.max(0, Math.min(1, x));
export const lin = (f: number, a: number, b: number, from = 0, to = 1) => from + (to - from) * cl((f - a) / Math.max(1e-6, b - a));
export const eo = (f: number, a: number, b: number, from = 0, to = 1) => { const t = 1 - cl((f - a) / Math.max(1e-6, b - a)); return from + (to - from) * (1 - t * t * t); };
export const ei = (f: number, a: number, b: number, from = 0, to = 1) => { const t = cl((f - a) / Math.max(1e-6, b - a)); return from + (to - from) * t * t * t; };
export const ez = (f: number, a: number, b: number, from = 0, to = 1) => { const t = cl((f - a) / Math.max(1e-6, b - a)); return from + (to - from) * (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2); };
/** Springy 0 → 1 with a little overshoot. */
export const sp = (f: number, at: number, stiffness = 170, damping = 13, mass = 0.7) => (f < at ? 0 : spring({ frame: f - at, fps: FPS, config: { stiffness, damping, mass } }));
export const osc = (f: number, period: number, amp = 1, phase = 0) => Math.sin((f / period + phase) * Math.PI * 2) * amp;
/** Several (frame, value) keys joined with ease in-out. */
export const keys = (f: number, ks: [number, number][]) => {
  if (f <= ks[0][0]) return ks[0][1];
  for (let i = 1; i < ks.length; i++) if (f <= ks[i][0]) return ez(f, ks[i - 1][0], ks[i][0], ks[i - 1][1], ks[i][1]);
  return ks[ks.length - 1][1];
};
export const fall = (f: number, at: number, height: number, dur = 9) => (f < at ? 0 : f < at + dur ? height * (1 - ((f - at) / dur) ** 2) : 0);
export const seen = (f: number, a: number, b = 1e9) => f >= a && f < b;

// ---------- camera ----------
type CamV = { x: number; y: number; z: number; r: number };
const CamCtx = createContext<CamV>({ x: 0, y: 0, z: 1, r: 0 });
export const shakeAt = (f: number, hits: { at: number; amp?: number; dur?: number }[]) => {
  let x = 0, y = 0;
  for (const { at, amp = 16, dur = 12 } of hits) if (f >= at && f < at + dur) {
    const k = (1 - (f - at) / dur) ** 2 * amp;
    x += Math.sin((f - at) * 2.6 + 1) * k; y += Math.cos((f - at) * 3.1) * k;
  }
  return { x, y };
};
export const Cam: React.FC<{ x?: number; y?: number; z?: number; r?: number; shake?: { at: number; amp?: number; dur?: number }[]; children: React.ReactNode }> = ({ x = 0, y = 0, z = 1, r = 0, shake = [], children }) => {
  const s = shakeAt(useF(), shake);
  return <CamCtx.Provider value={{ x: x + s.x, y: y + s.y, z, r }}>{children}</CamCtx.Provider>;
};
const camT = (c: CamV, d: number, cx: number, cy: number, plate = false) => {
  const k = Math.max(1 + (c.z - 1) * d, plate ? 1 + 2.03 * Math.max(Math.abs(c.x * d) / W, Math.abs(c.y * d) / H) : 0.01);
  // zoom about the frame centre (540, 960); far layers (d < 1) move less
  return `translate(${(540 - cx) * (1 - k) * 1 - c.x * d}px, ${(960 - cy) * (1 - k) - c.y * d}px) scale(${k})`;
};

type LP = {
  n: string; d?: number; x?: number; y?: number; s?: number; sx?: number; sy?: number; r?: number; o?: number; org?: string;
  blur?: number; bright?: number; sat?: number; hue?: number; at?: [number, number]; w?: number; fr?: [number, number]; fw?: number; flip?: boolean; style?: React.CSSProperties; mask?: string;
};
/** One 3D picture. Without `at` it sits exactly where the 3D camera saw it; with `at` + `w` it is centred there.
 *  `fr` + `fw` place the whole render frame instead, so two poses of the same person stay the same size and spot. */
export const L: React.FC<LP> = ({ n, d = 1, x = 0, y = 0, s = 1, sx = 1, sy = 1, r = 0, o = 1, org, blur = 0, bright = 1, sat = 1, hue = 0, at, w, fr, fw, flip, style, mask }) => {
  const cam = useContext(CamCtx);
  if (o <= 0.001 || s <= 0.001) return null;
  const b = box(n);
  const k = fr ? (fw ?? b.W) / b.W : at ? (w ?? b.w) / b.w : W / b.W;
  const ww = b.w * k, hh = b.h * k;
  const left = fr ? fr[0] + ((flip ? b.W - b.x - b.w : b.x) - b.W / 2) * k : at ? at[0] - ww / 2 : b.x * k, top = fr ? fr[1] + (b.y - b.H / 2) * k : at ? at[1] - hh / 2 : b.y * k;
  const cx = left + ww / 2, cy = top + hh / 2;
  const fl = [blur > 0.2 ? `blur(${blur}px)` : "", bright !== 1 ? `brightness(${bright})` : "", sat !== 1 ? `saturate(${sat})` : "", hue ? `hue-rotate(${hue}deg)` : ""].filter(Boolean).join(" ");
  return (
    <div style={{ position: "absolute", left, top, width: ww, height: hh, transform: camT(cam, d, cx, cy, !at && !fr && b.w === b.W && b.h === b.H), opacity: o, ...style }}>
      <Img src={pic(n)} style={{ width: "100%", height: "100%", display: "block", transformOrigin: org ?? (at ? "50% 50%" : "50% 100%"), transform: `translate(${x}px, ${y}px) rotate(${r}deg) scale(${(flip ? -1 : 1) * s * sx}, ${s * sy})`, filter: fl || undefined, WebkitMaskImage: mask, maskImage: mask }} />
    </div>
  );
};

/** A 3D picture at its own place, without camera moves: for use inside a <World> group that moves as one. */
export const P: React.FC<{ n: string; style?: React.CSSProperties }> = ({ n, style }) => { const b = box(n), k = W / b.W; return <Img src={pic(n)} style={{ position: "absolute", left: b.x * k, top: b.y * k, width: b.w * k, height: b.h * k, display: "block", ...style }} />; };
/** Anything drawn in code, placed in the same camera world. Children use normal 1080×1920 coordinates. */
export const World: React.FC<{ d?: number; o?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ d = 1, o = 1, children, style }) => {
  const cam = useContext(CamCtx);
  if (o <= 0.001) return null;
  return <AbsoluteFill style={{ transform: camT(cam, d, 540, 960), opacity: o, ...style }}>{children}</AbsoluteFill>;
};

export const Svg: React.FC<{ children: React.ReactNode; style?: React.CSSProperties; h?: number }> = ({ children, style, h = H }) => (
  <svg width={W} height={h} viewBox={`0 0 ${W} ${h}`} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", ...style }}>{children}</svg>
);

/** Spinning coin: 16 pictures. turns = full turns so far. */
export const Coin: React.FC<{ at: [number, number]; w: number; turn?: number; n?: "coin" | "coin1"; o?: number; r?: number; d?: number; s?: number; blur?: number }> = ({ at, w, turn = 0, n = "coin", o, r, d, s, blur }) => {
  const i = ((Math.round(turn * 16) % 16) + 16) % 16;
  return <L n={`common/${n}_${String(i).padStart(2, "0")}`} at={at} w={(w * box(`common/${n}_${String(i).padStart(2, "0")}`).w) / box(`common/${n}_00`).w} o={o} r={r} d={d} s={s} blur={blur} />;
};

// ---------- light and air ----------
export const Glow: React.FC<{ x: number; y: number; r: number; c?: string; o?: number; sy?: number; d?: number }> = ({ x, y, r, c = C.gold, o = 0.5, sy = 1, d = 1 }) => (
  o <= 0.001 ? null : (
    <World d={d} style={{ mixBlendMode: "screen" }}>
      <div style={{ position: "absolute", left: x - r, top: y - r * sy, width: r * 2, height: r * 2 * sy, opacity: o, background: `radial-gradient(closest-side, ${c}, ${c}99 25%, ${c}33 58%, transparent)` }} />
    </World>
  )
);
export const Rays: React.FC<{ x: number; y: number; r: number; c?: string; o?: number; n?: number; speed?: number }> = ({ x, y, r, c = C.gold, o = 0.3, n = 14, speed = 0.35 }) => {
  const f = useF();
  if (o <= 0.001) return null;
  const a = 360 / n;
  return (
    <World style={{ mixBlendMode: "screen" }}>
      <div style={{ position: "absolute", left: x - r, top: y - r, width: r * 2, height: r * 2, opacity: o, transform: `rotate(${f * speed}deg)`,
        background: `repeating-conic-gradient(${c} 0deg, ${c}00 ${a * 0.32}deg, ${c}00 ${a * 0.68}deg, ${c} ${a}deg)`,
        WebkitMaskImage: "radial-gradient(closest-side, #000 8%, #0009 40%, transparent)", maskImage: "radial-gradient(closest-side, #000 8%, #0009 40%, transparent)" }} />
    </World>
  );
};
export const Beam: React.FC<{ x: number; y?: number; w1?: number; w2?: number; h?: number; c?: string; o?: number; tilt?: number }> = ({ x, y = -60, w2 = 760, h = 1500, c = "#FFE7B8", o = 0.28, tilt = 0 }) => {
  if (o <= 0.001) return null;
  const m = `url(${pic("common/beam")})`, w = w2 * 1.35;
  return (
    <World d={0.9} style={{ mixBlendMode: "screen" }}>
      <div style={{ position: "absolute", left: x - w / 2, top: y, width: w, height: h * 1.12, opacity: o, background: c, transformOrigin: "50% 0%", transform: `rotate(${tilt}deg)`, WebkitMaskImage: m, maskImage: m, WebkitMaskSize: "100% 100%", maskSize: "100% 100%" }} />
    </World>
  );
};
/** Slow specks floating in the light. */
export const Dust: React.FC<{ n?: number; seed?: string; c?: string; o?: number; up?: number; size?: number; d?: number }> = ({ n = 30, seed = "d", c = "#FFE3B0", o = 0.6, up = 0.5, size = 1, d = 1.15 }) => {
  const f = useF() + 400;
  return (
    <World d={d}>
      <Svg style={{ mixBlendMode: "screen" }}>
        {Array.from({ length: n }).map((_, i) => {
          const a = random(`${seed}x${i}`), b = random(`${seed}y${i}`), z = random(`${seed}z${i}`);
          const y = (((b * H - f * up * (0.4 + z)) % H) + H) % H, x = a * W + Math.sin(f / (50 + z * 60) + i) * 26;
          return <circle key={i} cx={x} cy={y} r={(1.4 + z * 3.4) * size} fill={c} opacity={o * (0.25 + 0.75 * Math.abs(Math.sin(f / (28 + z * 40) + i * 2)))} />;
        })}
      </Svg>
    </World>
  );
};
/** Out-of-focus lights. */
export const Bokeh: React.FC<{ n?: number; seed?: string; cs?: string[]; o?: number; y0?: number; y1?: number; r0?: number; r1?: number; d?: number }> = ({ n = 14, seed = "b", cs = [C.gold, C.purple, C.red], o = 0.35, y0 = 100, y1 = 1100, r0 = 18, r1 = 62, d = 0.5 }) => {
  const f = useF();
  return (
    <World d={d}>
      <Svg style={{ mixBlendMode: "screen" }}>
        {Array.from({ length: n }).map((_, i) => {
          const r = r0 + random(`${seed}r${i}`) * (r1 - r0);
          return <circle key={i} cx={random(`${seed}x${i}`) * W + osc(f, 220, 14, i)} cy={y0 + random(`${seed}y${i}`) * (y1 - y0)} r={r} fill={cs[i % cs.length]} opacity={o * (0.45 + 0.4 * Math.sin(f / 24 + i * 1.7))} />;
        })}
      </Svg>
    </World>
  );
};
export const Steam: React.FC<{ x: number; y: number; w?: number; h?: number; n?: number; o?: number; c?: string }> = ({ x, y, w = 160, h = 420, n = 9, o = 0.35, c = "#FFFFFF" }) => {
  const f = useF() + 300;
  return (
    <World style={{ mixBlendMode: "screen" }}>
      {Array.from({ length: n }).map((_, i) => {
        const t = ((f / 75 + i / n) % 1), r = 60 + t * 130, px = x + (random(`st${i}`) - 0.5) * w + Math.sin(f / 26 + i * 2) * 26 * t;
        return <div key={i} style={{ position: "absolute", left: px - r, top: y - t * h - r, width: r * 2, height: r * 2, opacity: o * Math.sin(Math.PI * t), background: `radial-gradient(closest-side, ${c}AA, ${c}33 50%, transparent)` }} />;
      })}
    </World>
  );
};
/** Soft ring of dust where something lands. */
export const Puff: React.FC<{ at: number; x: number; y: number; r?: number; c?: string }> = ({ at, x, y, r = 170, c = "#E9DCFF" }) => {
  const f = useF();
  if (f < at || f > at + 16) return null;
  const t = (f - at) / 16;
  return (
    <World>
      {Array.from({ length: 10 }).map((_, i) => {
        const a = (i / 10) * Math.PI * 2, rr = 26 + 40 * t, px = x + Math.cos(a) * r * eo(t, 0, 1), py = y + Math.sin(a) * r * 0.22 * eo(t, 0, 1);
        return <div key={i} style={{ position: "absolute", left: px - rr, top: py - rr, width: rr * 2, height: rr * 2, opacity: 0.5 * (1 - t), background: `radial-gradient(closest-side, ${c}, transparent)` }} />;
      })}
    </World>
  );
};
export const Burst: React.FC<{ at: number; x: number; y: number; r?: number; n?: number; c?: string; w?: number }> = ({ at, x, y, r = 260, n = 12, c = C.gold, w = 9 }) => {
  const f = useF();
  if (f < at || f > at + 14) return null;
  const t = (f - at) / 14, a0 = eo(t, 0, 1), a1 = ei(t, 0, 1);
  return (
    <World>
      <Svg>
        {Array.from({ length: n }).map((_, i) => {
          const a = (i / n) * Math.PI * 2 + 0.2, p = (k: number) => [x + Math.cos(a) * r * k, y + Math.sin(a) * r * k];
          const [x1, y1] = p(0.35 + 0.65 * a1), [x2, y2] = p(0.35 + 0.65 * a0);
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={c} strokeWidth={w * (1 - t * 0.7)} strokeLinecap="round" />;
        })}
      </Svg>
    </World>
  );
};
export const Confetti: React.FC<{ at: number; x?: number; y?: number; n?: number; pow?: number; cs?: string[]; spread?: number }> = ({ at, x = 540, y = 900, n = 46, pow = 34, cs = [C.gold, C.purple, C.red, C.green, C.cream], spread = 1 }) => {
  const f = useF() - at;
  if (f < 0 || f > 80) return null;
  return (
    <World d={1.1}>
      <Svg>
        {Array.from({ length: n }).map((_, i) => {
          const a = -Math.PI / 2 + (random(`ca${i}`) - 0.5) * 2.4 * spread, v = pow * (0.45 + random(`cv${i}`) * 0.75);
          const px = x + Math.cos(a) * v * f * 0.93 ** (f * 0.12) + Math.sin(f / 6 + i) * 8, py = y + Math.sin(a) * v * f * 0.93 ** (f * 0.12) + 0.62 * f * f * 0.55;
          const w = 12 + random(`cw${i}`) * 14;
          return <rect key={i} x={-w / 2} y={-w / 3} width={w} height={w * 0.62} rx={2} fill={cs[i % cs.length]} opacity={lin(f, 62, 80, 1, 0)} transform={`translate(${px} ${py}) rotate(${f * (8 + random(`cr${i}`) * 14)}) scale(1 ${Math.cos(f / 4 + i)})`} />;
        })}
      </Svg>
    </World>
  );
};
export const Shadow: React.FC<{ x: number; y: number; w: number; o?: number; h?: number; d?: number }> = ({ x, y, w, o = 0.6, h = 0.16, d = 1 }) => (
  <World d={d}><div style={{ position: "absolute", left: x - w / 2, top: y - (w * h) / 2, width: w, height: w * h, opacity: o, background: "radial-gradient(closest-side, rgba(4,1,18,.95), rgba(4,1,18,.5) 55%, transparent)" }} /></World>
);
export const Flash: React.FC<{ at: number; c?: string; o?: number; dur?: number }> = ({ at, c = "#FFFFFF", o = 0.5, dur = 7 }) => {
  const f = useF();
  return f < at || f > at + dur ? null : <AbsoluteFill style={{ background: c, opacity: o * (1 - (f - at) / dur) }} />;
};
/** Darkens (or tints) the whole picture under the titles. */
export const Dim: React.FC<{ o: number; c?: string }> = ({ o, c = "#060218" }) => (o <= 0.001 ? null : <AbsoluteFill style={{ background: c, opacity: o }} />);

// ---------- type ----------
const AW: Record<string, number> = { A: 994, B: 980, C: 971, D: 1010, E: 843, F: 817, G: 993, H: 1022, I: 464, J: 955, K: 967, L: 814, M: 1528, N: 1020, O: 996, P: 967, Q: 1011, R: 976, S: 945, T: 810, U: 970, V: 961, W: 1458, X: 991, Y: 914, Z: 840, "0": 1012, "1": 677, "2": 1012, "3": 1012, "4": 1012, "5": 1012, "6": 1012, "7": 1012, "8": 1012, "9": 1012, " ": 480, ".": 468, ",": 484, "?": 1008, "!": 469, "%": 2164, "+": 728, "-": 637, "₹": 1000, "=": 760 };
export const antonW = (t: string, size: number, ls = 0) => [...t.toUpperCase()].reduce((a, c) => a + ((AW[c] ?? 900) / 2048) * size + ls, 0);
export const bare = (t: string) => t.replace(/[*~!]{1}(?=\S)|(?<=\S)[*~]/g, "").replace(/\^/g, "");

type Run = { t: string; c: string };
/** *gold*  ~green~  ^red^  inside a title line. */
const runs = (line: string): Run[] => {
  const out: Run[] = [];
  for (const m of line.matchAll(/\*([^*]+)\*|~([^~]+)~|\^([^^]+)\^|([^*~^]+)/g)) {
    const [, g, gr, rd, pl] = m;
    out.push({ t: g ?? gr ?? rd ?? pl ?? "", c: g ? C.gold : gr ? C.green : rd ? C.red : C.cream });
  }
  return out;
};
export type TitleLine = { t: string; at: Cue; size?: number };
/** Big two-line headline. Words pop in one by one from each line's cue; the whole title leaves at `out`. */
export const Title: React.FC<{ lines: TitleLine[]; out?: Cue; top?: number; size?: number; maxW?: number; first?: boolean; gap?: number; align?: "center" | "left" }> = ({ lines, out, top = 236, size = 176, maxW = 930, first, gap = 0.99, align = "center" }) => {
  const f = useF(), q = useQ();
  const o = out === undefined ? 1e9 : q(out) - 2;
  if (f > o + 4 || f < q(lines[0].at) - 1) return null;
  const leave = lin(f, o, o + 4);
  let y = top;
  return (
    <AbsoluteFill style={{ opacity: 1 - leave, transformOrigin: "50% 21%", transform: `translateY(${-30 * leave}px) scale(${first ? 1 + 0.09 * (1 - eo(f, 0, 10)) : 1})` }}>
      {lines.map((ln, li) => {
        const rs = runs(ln.t), plain = rs.map((r) => r.t).join("");
        const sz = Math.min(ln.size ?? size, (maxW / antonW(plain, 100, 1)) * 100);
        const yy = y; y += sz * 1.0 * 1.12 * gap;
        const a = q(ln.at); let k = 0;
        return (
          <div key={li} style={{ position: "absolute", left: align === "center" ? 0 : 70, width: align === "center" ? W : W - 100, top: yy, textAlign: align, whiteSpace: "nowrap", fontFamily: "AntonRupee, Anton, sans-serif", fontSize: sz, lineHeight: 1.12, letterSpacing: 1, textTransform: "uppercase" }}>
            {rs.map((r, ri) => r.t.split(/(\s+)/).filter((w) => w !== "").map((w, wi) => {
              if (/^\s+$/.test(w)) return <span key={`${ri}-${wi}`}>{" "}</span>;
              const d = a + k++ * 2.5, p = first ? 1 : eo(f, d, d + 5), pop = first ? 1 : 1.28 - 0.28 * sp(f, d, 260, 15, 0.6);
              return <span key={`${ri}-${wi}`} style={{ display: "inline-block", color: r.c, opacity: p, transform: `translateY(${(1 - p) * 34}px) scale(${pop})`,
                textShadow: `0 ${sz * 0.035}px 0 rgba(6,2,28,.95), 0 ${sz * 0.06}px ${sz * 0.2}px rgba(4,1,22,.85), 0 0 ${sz * 0.42}px ${r.c === C.cream ? "rgba(4,1,22,.55)" : `${r.c}66`}` }}>{w}</span>;
            }))}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
/** Free Anton text in the picture (numbers on tags, labels on things). */
export const T: React.FC<{ x: number; y: number; size: number; children: string; c?: string; r?: number; s?: number; o?: number; d?: number; shadow?: boolean; sk?: number; font?: string; ls?: number; world?: boolean; maxW?: number }> = ({ x, y, size, children, c = C.cream, r = 0, s = 1, o = 1, d = 1, shadow = true, sk = 0, font = "AntonRupee, Anton, sans-serif", ls = 0.5, world = true, maxW }) => {
  if (o <= 0.001 || s <= 0.001) return null;
  const sz = maxW ? Math.min(size, (maxW / antonW(children, 100, ls)) * 100) : size;
  const el = (
    <div style={{ position: "absolute", left: x - 1000, top: y - sz * 0.75, width: 2000, height: sz * 1.5, display: "flex", alignItems: "center", justifyContent: "center", opacity: o, transform: `rotate(${r}deg) skewX(${sk}deg) scale(${s})` }}>
      <span style={{ fontFamily: font, fontSize: sz, lineHeight: 1, color: c, whiteSpace: "nowrap", letterSpacing: ls, textShadow: shadow ? `0 ${sz * 0.04}px 0 rgba(6,2,28,.9), 0 ${sz * 0.06}px ${sz * 0.25}px rgba(4,1,22,.8)` : undefined }}>{children}</span>
    </div>
  );
  return world ? <World d={d}>{el}</World> : el;
};
/** 3D swing tag with a price on it. Hangs from (x, y - h/2); bump = frame where it jumps. */
export const Tag: React.FC<{ x: number; y: number; t: string; w?: number; bump?: number; c?: "gold" | "red" | "green" | "white"; r?: number; tc?: string; s?: number; o?: number; sway?: number; d?: number; ts?: number }> = ({ x, y, t, w = 190, bump = 1e9, c = "gold", r = 0, tc = "#2A1368", s = 1, o = 1, sway = 2.2, d = 1, ts = 1 }) => {
  const f = useF(), k = s * (1 + 0.22 * sp(f, bump, 300, 8) * (1 - lin(f, bump + 5, bump + 16))), b = box(`common/tag_${c}`), h = (w * b.h) / b.w;
  if (o <= 0.001 || k <= 0.01) return null;
  return (
    <World d={d}>
      <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, opacity: o, transformOrigin: "50% 14%", transform: `rotate(${r + osc(f, 74, sway, x / 300)}deg) scale(${k})` }}>
        <Img src={pic(`common/tag_${c}`)} style={{ width: "100%", height: "100%", display: "block", filter: "drop-shadow(0 10px 14px rgba(4,1,20,.5))" }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: h * 0.24, height: h * 0.72, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "AntonRupee, Anton, sans-serif", fontSize: Math.min(h * 0.60, ((w * 0.84) / antonW(t, 100, 0.5)) * 100) * ts, lineHeight: 1, letterSpacing: 0.5, color: tc, whiteSpace: "nowrap" }}>{t}</div>
      </div>
    </World>
  );
};
/** Rounded glass label. */
export const Pill: React.FC<{ x: number; y: number; children: string; at?: number; c?: string; size?: number; bg?: string; r?: number; d?: number; out?: number; tc?: string; s?: number }> = ({ x, y, children, at = -99, c = C.gold, size = 58, bg = "rgba(10,4,42,.86)", r = 0, d = 1, out = 1e9, tc, s = 1 }) => {
  const f = useF();
  const p = at < -50 ? 1 : sp(f, at, 230, 14), q_ = 1 - ei(f, out, out + 5);
  if (p <= 0.01 || q_ <= 0.01) return null;
  return (
    <World d={d}>
      <div style={{ position: "absolute", left: x - 700, top: y - 100, width: 1400, height: 200, display: "flex", alignItems: "center", justifyContent: "center", transform: `rotate(${r}deg) scale(${p * s})`, opacity: Math.min(1, p * 2) * q_ }}>
        <div style={{ padding: `${size * 0.16}px ${size * 0.5}px ${size * 0.2}px`, borderRadius: size * 0.42, background: bg, border: `${Math.max(3, size * 0.06)}px solid ${c}`, boxShadow: `0 ${size * 0.2}px ${size * 0.6}px rgba(3,0,20,.6), 0 0 ${size * 0.7}px ${c}44` }}>
          <span style={{ fontFamily: "AntonRupee, Anton, sans-serif", fontSize: size, lineHeight: 1.12, color: tc ?? C.cream, whiteSpace: "nowrap", letterSpacing: 0.8, textTransform: "uppercase" }}>{children}</span>
        </div>
      </div>
    </World>
  );
};
/** Rubber stamp that slams down. */
export const Stamp: React.FC<{ x: number; y: number; at: number; children: string; c?: string; size?: number; r?: number; bg?: string; out?: number }> = ({ x, y, at, children, c = C.red, size = 120, r = -8, bg = "rgba(9,3,36,.80)", out = 1e9 }) => {
  const f = useF();
  if (f < at || f > out + 5) return null;
  const s = f < at + 4 ? 2.4 - 1.4 * ei(f, at, at + 4) : 1 + 0.06 * Math.exp(-(f - at - 4) / 3) * Math.cos((f - at) * 1.4);
  return (
    <World>
      <div style={{ position: "absolute", left: x - 700, top: y - 200, width: 1400, height: 400, display: "flex", alignItems: "center", justifyContent: "center", transform: `rotate(${r}deg) scale(${s})`, opacity: lin(f, at, at + 3) * (1 - lin(f, out, out + 5)) }}>
        <div style={{ padding: `${size * 0.1}px ${size * 0.3}px ${size * 0.13}px`, border: `${size * 0.075}px solid ${c}`, borderRadius: size * 0.16, background: bg, boxShadow: `0 18px 60px rgba(3,0,20,.7), 0 0 70px ${c}55` }}>
          <span style={{ fontFamily: "AntonRupee, Anton, sans-serif", fontSize: size, lineHeight: 1.1, color: c, whiteSpace: "nowrap", letterSpacing: 2 }}>{children}</span>
        </div>
      </div>
    </World>
  );
};
export const inr = (v: number) => {
  const n = Math.round(v).toString();
  return n.length <= 3 ? n : n.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ",") + "," + n.slice(-3);
};

// ---------- captions ----------
type Cap = { s: number; e: number; ws: { t: string; hl: boolean; s: number }[] };
const capCache = new Map<string, Cap[]>();
export const capsOf = (tl: TL, id: string): Cap[] => {
  const hit = capCache.get(id + tl.totalFrames);
  if (hit) return hit;
  const out: Cap[] = []; let cur: Cap | null = null; let len = 0;
  const words = tl.sceneById(id).words;
  words.forEach((w) => {
    const t = w.d.replace(/_/g, " ") + (w.p && w.p !== "." ? w.p : "");
    if (!cur || len + t.length > 20) { cur = { s: w.s, e: w.e, ws: [] }; out.push(cur); len = 0; }
    cur.ws.push({ t: /[?]$/.test(w.d) ? w.d : t, hl: w.hl, s: w.s }); cur.e = w.e; len += t.length + 1;
    if (w.p && /[.,?!]/.test(w.p)) cur = null;
  });
  out.forEach((c, i) => { c.e = i + 1 < out.length ? Math.max(c.e, Math.min(out[i + 1].s, c.e + 0.5)) : c.e + 0.35; });
  capCache.set(id + tl.totalFrames, out);
  return out;
};
/** Small, quiet captions so the reel also works on mute. */
export const Captions: React.FC<{ y?: number }> = ({ y = 1482 }) => {
  const tl = useContext(TLCtx), { id } = useContext(SceneCtx), f = useF(), t = f / FPS;
  const c = capsOf(tl, id).find((k) => t >= k.s - 0.03 && t < k.e);
  if (!c) return null;
  const p = eo(f, c.s * FPS - 1, c.s * FPS + 4);
  return (
    <div style={{ position: "absolute", left: 60, right: 60, top: y, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 49, lineHeight: 1.2, whiteSpace: "nowrap", opacity: p, transform: `translateY(${(1 - p) * 12}px)`, color: "#FFFFFF", textShadow: "0 3px 0 rgba(4,1,22,.95), 0 0 18px rgba(4,1,22,.95), 0 0 40px rgba(4,1,22,.8)" }}>
      {c.ws.map((w, i) => <span key={i} style={{ color: w.hl && t >= w.s - 0.03 ? C.gold : "#FFFFFF" }}>{w.t}{i < c.ws.length - 1 ? " " : ""}</span>)}
    </div>
  );
};
