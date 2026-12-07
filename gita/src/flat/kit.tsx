// Flat-illustration kit for the motion-graphics Gita reels: everything is drawn in code (SVG), no AI pictures or clips.
import React from "react";
import { AbsoluteFill, interpolate, random, spring, useCurrentFrame } from "remotion";

export const C = {
  night: "#140f2e",
  sky1: "#22184a",
  sky2: "#5a2b6b",
  sky3: "#e46f3c",
  sun: "#ffcf6b",
  hillFar: "#4a2a66",
  hillMid: "#33204f",
  hillNear: "#1f1538",
  ink: "#140d24",
  gold: "#f2b84b",
  saffron: "#ff9a3c",
  cream: "#fff4df",
  leaf: "#3f9a55",
  leafDark: "#2c7440",
  leafLight: "#6cc37a",
  krishna: "#3b6fd0",
  krishnaDark: "#2a55a8",
  pitambar: "#f6bb2e",
  red: "#d9432f",
  copper: "#c8743a",
  wood: "#6b3f2a",
};

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const lin = (f: number, a: number, b: number, from = 0, to = 1) => interpolate(f, [a, b], [from, to], clamp);
/** Spring pop 0→1 (with overshoot) that starts at frame `at`. */
export const pop = (f: number, at: number, damping = 11) => spring({ frame: f - at, fps: 30, config: { damping, stiffness: 140, mass: 0.7 } });

/* ---------- sky, sun, hills, clouds, birds, stars ---------- */
export const Sky: React.FC<{ stops?: [string, string, string]; sunY?: number; sunX?: number; sunR?: number; rise?: number; dur?: number }> = ({ stops = [C.sky1, C.sky2, C.sky3], sunY = 1180, sunX = 540, sunR = 230, rise = 60, dur = 150 }) => {
  const f = useCurrentFrame();
  const y = sunY - lin(f, 0, dur, 0, rise);
  const breathe = 1 + 0.03 * Math.sin(f / 14);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: `linear-gradient(${stops[0]} 0%, ${stops[1]} 48%, ${stops[2]} 78%)` }} />
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        {[2.4, 1.8, 1.35].map((k, i) => (
          <circle key={i} cx={sunX} cy={y} r={sunR * k * breathe} fill={C.sun} opacity={0.07 + i * 0.04} />
        ))}
        <circle cx={sunX} cy={y} r={sunR} fill={C.sun} />
      </svg>
    </AbsoluteFill>
  );
};

/** A layered ridge: smooth hill line across the frame, drifting sideways for parallax. */
export const Ridge: React.FC<{ y: number; amp: number; color: string; seed: string; drift?: number; bumps?: number }> = ({ y, amp, color, seed, drift = 0.2, bumps = 4 }) => {
  const f = useCurrentFrame();
  const dx = -f * drift;
  const pts: string[] = [];
  const W = 1600;
  for (let i = 0; i <= 40; i++) {
    const x = (i / 40) * W - 260;
    let h = 0;
    for (let k = 1; k <= 3; k++) h += Math.sin((x / W) * Math.PI * bumps * k + random(seed + k) * 6) * (amp / k);
    pts.push(`${x + dx},${y - h}`);
  }
  return (
    <svg width={1080} height={1920} style={{ position: "absolute" }}>
      <path d={`M -400 1920 L ${pts.join(" L ")} L 1500 1920 Z`} fill={color} />
    </svg>
  );
};

export const Clouds: React.FC<{ n?: number; y0?: number; y1?: number; color?: string; seed?: string; op?: number }> = ({ n = 4, y0 = 380, y1 = 900, color = "#f7b98a", seed = "c", op = 0.35 }) => {
  const f = useCurrentFrame();
  return (
    <svg width={1080} height={1920} style={{ position: "absolute" }}>
      {Array.from({ length: n }).map((_, i) => {
        const r = (k: string) => random(seed + i + k);
        const w = 180 + r("w") * 220;
        const x = ((r("x") * 1400 + f * (0.25 + r("v") * 0.35)) % 1500) - 300;
        const y = y0 + r("y") * (y1 - y0);
        return (
          <g key={i} opacity={op}>
            <rect x={x} y={y} width={w} height={44} rx={22} fill={color} />
            <rect x={x + w * 0.22} y={y - 30} width={w * 0.45} height={50} rx={25} fill={color} />
          </g>
        );
      })}
    </svg>
  );
};

export const Birds: React.FC<{ n?: number; seed?: string; color?: string }> = ({ n = 5, seed = "b", color = C.ink }) => {
  const f = useCurrentFrame();
  return (
    <svg width={1080} height={1920} style={{ position: "absolute" }}>
      {Array.from({ length: n }).map((_, i) => {
        const r = (k: string) => random(seed + i + k);
        const x = ((r("x") * 900 + f * (1.4 + r("v"))) % 1300) - 100;
        const y = 560 + r("y") * 300 + Math.sin(f / 20 + i) * 10;
        const s = 14 + r("s") * 12;
        const flap = Math.sin(f / 3 + i * 2) * s * 0.55;
        return <path key={i} d={`M ${x - s} ${y - flap} Q ${x - s / 2} ${y - 4} ${x} ${y} Q ${x + s / 2} ${y - 4} ${x + s} ${y - flap}`} stroke={color} strokeWidth={4} fill="none" strokeLinecap="round" />;
      })}
    </svg>
  );
};

export const Stars: React.FC<{ n?: number; seed?: string; maxY?: number }> = ({ n = 70, seed = "s", maxY = 1300 }) => {
  const f = useCurrentFrame();
  return (
    <svg width={1080} height={1920} style={{ position: "absolute" }}>
      {Array.from({ length: n }).map((_, i) => {
        const r = (k: string) => random(seed + i + k);
        const tw = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(f / (6 + r("t") * 10) + r("p") * 6));
        return <circle key={i} cx={r("x") * 1080} cy={r("y") * maxY} r={1.5 + r("r") * 3} fill={C.cream} opacity={tw} />;
      })}
    </svg>
  );
};

/* ---------- objects ---------- */
/** Flag on a pole, waving (flat triangle with a moving edge). */
export const Flag: React.FC<{ x: number; y: number; h: number; color: string; dir?: 1 | -1; phase?: number }> = ({ x, y, h, color, dir = 1, phase = 0 }) => {
  const f = useCurrentFrame();
  const w = h * 0.42;
  const pts: string[] = [];
  for (let i = 0; i <= 8; i++) {
    const t = i / 8;
    pts.push(`${x + dir * w * t},${y + Math.sin(f / 5 + t * 5 + phase) * 9 * t}`);
  }
  const tip = `${x + dir * w},${y + h * 0.13 + Math.sin(f / 5 + 5 + phase) * 9}`;
  const back: string[] = [];
  for (let i = 8; i >= 0; i--) {
    const t = i / 8;
    back.push(`${x + dir * w * t},${y + h * 0.26 + Math.sin(f / 5 + t * 5 + phase) * 9 * t - (t > 0.98 ? h * 0.13 : 0)}`);
  }
  return (
    <g>
      <rect x={x - 3} y={y - 6} width={6} height={h} fill={C.ink} />
      <polygon points={[...pts, tip, ...back].join(" ")} fill={color} />
    </g>
  );
};

/** Chariot wheel: rim, hub and spokes. */
export const Wheel: React.FC<{ cx: number; cy: number; r: number; color: string; rot?: number; spokes?: number; sw?: number }> = ({ cx, cy, r, color, rot = 0, spokes = 8, sw = 10 }) => (
  <g transform={`rotate(${rot} ${cx} ${cy})`}>
    <circle cx={cx} cy={cy} r={r} stroke={color} strokeWidth={sw * 1.6} fill="none" />
    {Array.from({ length: spokes }).map((_, i) => {
      const a = (i / spokes) * Math.PI * 2;
      return <line key={i} x1={cx} y1={cy} x2={cx + Math.cos(a) * r} y2={cy + Math.sin(a) * r} stroke={color} strokeWidth={sw * 0.7} />;
    })}
    <circle cx={cx} cy={cy} r={r * 0.17} fill={color} />
  </g>
);

/** Simple standing figure silhouette (faceless). Feet at (x, y). */
export const Figure: React.FC<{ x: number; y: number; s?: number; color: string; crown?: boolean; bow?: boolean; armUp?: number; lean?: number }> = ({ x, y, s = 1, color, crown, bow, armUp = 0, lean = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${lean})`}>
    {/* dhoti / legs */}
    <path d="M -38 0 L -30 -150 L 30 -150 L 38 0 Z" fill={color} />
    {/* torso */}
    <path d="M -42 -150 L -36 -270 Q 0 -285 36 -270 L 42 -150 Z" fill={color} />
    {/* arms */}
    <path d={`M 34 -262 L ${62 + armUp * 10} ${-190 - armUp * 70} L ${50 + armUp * 10} ${-185 - armUp * 72} L 26 -250 Z`} fill={color} />
    <path d="M -34 -262 L -60 -175 L -48 -170 L -26 -250 Z" fill={color} />
    {/* head */}
    <circle cx={0} cy={-305} r={30} fill={color} />
    {crown && (
      <g>
        <path d="M -24 -330 L -18 -362 L -6 -342 L 0 -372 L 6 -342 L 18 -362 L 24 -330 Z" fill={color} />
        <path d="M 10 -360 Q 34 -420 18 -440 Q 4 -410 10 -360 Z" fill={color} />
      </g>
    )}
    {bow && <path d="M -70 -330 Q -140 -200 -70 -60" stroke={color} strokeWidth={9} fill="none" />}
  </g>
);

/** Krishna, flat colour: blue skin, yellow pitambar, peacock feather, flute. Feet at (x, y). */
export const Krishna: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  const sway = Math.sin(f / 22) * 1.2;
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${sway})`}>
      {/* dhoti */}
      <path d="M -70 0 L -52 -250 L 52 -250 L 70 0 Z" fill={C.pitambar} />
      <path d="M -10 -250 L 10 -250 L 18 0 L -18 0 Z" fill="#e2a21d" />
      {/* feet */}
      <ellipse cx={-30} cy={2} rx={26} ry={10} fill={C.krishnaDark} />
      <ellipse cx={30} cy={2} rx={26} ry={10} fill={C.krishnaDark} />
      {/* torso */}
      <path d="M -58 -250 L -50 -420 Q 0 -440 50 -420 L 58 -250 Z" fill={C.krishna} />
      {/* sash */}
      <path d="M -50 -410 L 58 -280 L 58 -250 L -50 -380 Z" fill={C.saffron} />
      {/* necklace */}
      <path d="M -34 -425 Q 0 -360 34 -425" stroke={C.gold} strokeWidth={8} fill="none" />
      {/* arms holding the flute to the right */}
      <path d="M 44 -415 L 120 -360 L 112 -345 L 40 -392 Z" fill={C.krishna} />
      <path d="M -44 -415 L 20 -380 L 16 -364 L -48 -392 Z" fill={C.krishna} />
      <rect x={-6} y={-392} width={190} height={13} rx={6} fill="#8a5a2b" transform="rotate(-12 -6 -392)" />
      {/* head + hair */}
      <circle cx={0} cy={-475} r={46} fill={C.krishna} />
      <path d="M -50 -470 Q -48 -530 0 -528 Q 48 -530 50 -470 Q 30 -500 0 -500 Q -30 -500 -50 -470 Z" fill="#1d1640" />
      {/* crown */}
      <path d="M -40 -510 L -34 -556 L -16 -530 L 0 -570 L 16 -530 L 34 -556 L 40 -510 Z" fill={C.gold} />
      {/* peacock feather */}
      <g transform="rotate(18 10 -560)">
        <path d="M 10 -560 Q 40 -640 14 -680 Q -12 -640 10 -560 Z" fill="#2f8f6b" />
        <ellipse cx={14} cy={-640} rx={13} ry={19} fill="#1fa3a0" />
        <ellipse cx={14} cy={-638} rx={7} ry={10} fill="#1b3fa0" />
      </g>
    </g>
  );
};

/** Halo behind a figure: slow-rotating gold rays + rings. */
export const Halo: React.FC<{ cx: number; cy: number; r: number; op?: number }> = ({ cx, cy, r, op = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g opacity={op}>
      <g transform={`rotate(${f * 0.25} ${cx} ${cy})`}>
        {Array.from({ length: 24 }).map((_, i) => {
          const a = (i / 24) * Math.PI * 2;
          return <line key={i} x1={cx + Math.cos(a) * r * 0.75} y1={cy + Math.sin(a) * r * 0.75} x2={cx + Math.cos(a) * r * 1.25} y2={cy + Math.sin(a) * r * 1.25} stroke={C.gold} strokeWidth={6} strokeLinecap="round" opacity={0.55} />;
        })}
      </g>
      <circle cx={cx} cy={cy} r={r * 0.7} fill={C.gold} opacity={0.18} />
      <circle cx={cx} cy={cy} r={r * 0.7} stroke={C.gold} strokeWidth={5} fill="none" opacity={0.7} />
    </g>
  );
};

/** Clay diya with a living flame. */
export const Diya: React.FC<{ x: number; y: number; s?: number; glow?: number }> = ({ x, y, s = 1, glow = 1 }) => {
  const f = useCurrentFrame();
  const fl = 1 + 0.08 * Math.sin(f / 2.3) + 0.05 * Math.sin(f / 1.3);
  const sway = Math.sin(f / 4) * 3;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx={0} cy={-70} r={170 * glow} fill={C.sun} opacity={0.12} />
      <circle cx={0} cy={-70} r={95 * glow} fill={C.sun} opacity={0.16} />
      <path d={`M 0 -10 Q ${-26 + sway} -60 ${sway} ${-120 * fl} Q ${26 + sway} -60 0 -10 Z`} fill={C.saffron} />
      <path d={`M 0 -14 Q ${-13 + sway} -48 ${sway * 0.7} ${-84 * fl} Q ${13 + sway} -48 0 -14 Z`} fill="#ffe08a" />
      <path d="M -110 -4 Q 0 -30 110 -4 Q 70 70 0 72 Q -70 70 -110 -4 Z" fill={C.copper} />
      <path d="M -110 -4 Q 0 -30 110 -4 Q 0 14 -110 -4 Z" fill="#8a4a22" />
    </g>
  );
};

/* ---------- offering items (s3) ---------- */
export const TulsiLeaf: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <path d="M 0 90 Q -90 0 0 -110 Q 90 0 0 90 Z" fill={C.leafLight} />
    <path d="M 0 90 L 0 -100" stroke={C.leafDark} strokeWidth={6} />
    {[-50, -10, 30].map((y) => (
      <g key={y}>
        <path d={`M 0 ${y + 20} L -40 ${y - 10}`} stroke={C.leafDark} strokeWidth={4} />
        <path d={`M 0 ${y + 20} L 40 ${y - 10}`} stroke={C.leafDark} strokeWidth={4} />
      </g>
    ))}
  </g>
);
export const Marigold: React.FC<{ s?: number; spin?: number }> = ({ s = 1, spin = 0 }) => (
  <g transform={`scale(${s}) rotate(${spin})`}>
    {[0, 1, 2].map((ring) =>
      Array.from({ length: 14 - ring * 3 }).map((_, i, arr) => {
        const a = (i / arr.length) * 360 + ring * 13;
        const r = 70 - ring * 22;
        return <ellipse key={`${ring}-${i}`} cx={0} cy={-r} rx={22 - ring * 3} ry={30 - ring * 5} fill={["#f07f1a", "#f79a22", "#ffb82e"][ring]} transform={`rotate(${a})`} />;
      }),
    )}
    <circle r={18} fill="#c25a0c" />
  </g>
);
export const Mango: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s}) rotate(-20)`}>
    <path d="M 0 -95 Q 85 -70 70 30 Q 55 100 -10 95 Q -80 85 -70 0 Q -60 -85 0 -95 Z" fill="#f6b22c" />
    <path d="M 0 -95 Q 70 -70 64 20 Q 40 -40 0 -95 Z" fill="#e8781f" opacity={0.6} />
    <ellipse cx={-25} cy={-20} rx={14} ry={30} fill="#fff1b0" opacity={0.5} />
    <rect x={-4} y={-118} width={8} height={26} fill={C.wood} />
    <path d="M 4 -110 Q 60 -150 90 -110 Q 50 -95 4 -110 Z" fill={C.leaf} />
  </g>
);
export const Lota: React.FC<{ s?: number; f: number }> = ({ s = 1, f }) => (
  <g transform={`scale(${s})`}>
    <ellipse cx={0} cy={20} rx={85} ry={75} fill={C.copper} />
    <path d="M -40 -60 L 40 -60 L 30 -20 L -30 -20 Z" fill={C.copper} />
    <ellipse cx={0} cy={-62} rx={58} ry={16} fill="#e0955a" />
    <ellipse cx={0} cy={-62} rx={44} ry={10} fill="#5fb7e6" />
    <ellipse cx={-30} cy={10} rx={14} ry={40} fill="#ffd2a8" opacity={0.45} />
    {[0, 1, 2].map((i) => {
      const t = ((f + i * 12) % 36) / 36;
      return <path key={i} d={`M ${60 + i * 14} ${-130 + t * 90} q 9 14 0 22 q -9 -8 0 -22 Z`} fill="#7cc8f0" opacity={1 - t} />;
    })}
  </g>
);

/** Rupee coin. */
export const Coin: React.FC<{ x: number; y: number; r?: number; rot?: number }> = ({ x, y, r = 34, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <circle r={r} fill="#e9a92a" />
    <circle r={r * 0.78} fill="#f7c64c" />
    <text x={0} y={r * 0.38} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={r * 1.05} fill="#b9761a">₹</text>
  </g>
);

export const Heart: React.FC<{ s?: number; color?: string }> = ({ s = 1, color = C.red }) => (
  <path transform={`scale(${s})`} d="M 0 30 C -60 -10 -50 -70 0 -40 C 50 -70 60 -10 0 30 Z" fill={color} />
);

/** Round icon chip (used for the 4 offerings + ₹0). */
export const Chip: React.FC<{ x: number; y: number; p: number; children: React.ReactNode; tag?: string }> = ({ x, y, p, children, tag }) => (
  <g transform={`translate(${x} ${y}) scale(${p})`}>
    <circle r={92} fill={C.cream} />
    <circle r={92} stroke={C.gold} strokeWidth={8} fill="none" />
    <g transform="scale(0.62)">{children}</g>
    {tag && (
      <g transform="translate(52 -70) rotate(12)">
        <rect x={-44} y={-26} width={88} height={52} rx={12} fill={C.red} />
        <text x={0} y={14} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={36} fill={C.cream}>{tag}</text>
      </g>
    )}
  </g>
);
