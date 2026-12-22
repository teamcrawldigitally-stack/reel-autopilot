// Small flat props shared by the Story 29+ reels (all drawn in code, faceless people, no logos).
import React from "react";
import { useCurrentFrame } from "remotion";
import { C } from "./kit";

/** Cross-legged seated figure (faceless). Base centre at (x, y). */
export const Seated: React.FC<{ x: number; y: number; s?: number; color: string; glow?: number }> = ({ x, y, s = 1, color, glow = 0 }) => {
  const f = useCurrentFrame();
  const breathe = 1 + 0.012 * Math.sin(f / 14);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {glow > 0 && <circle cx={0} cy={-170} r={230} fill={C.sun} opacity={0.18 * glow} />}
      <ellipse cx={0} cy={-30} rx={150} ry={42} fill={color} />
      <g transform={`scale(1 ${breathe})`} style={{ transformOrigin: "0px 0px" }}>
        <path d="M -70 -50 L -58 -200 Q 0 -218 58 -200 L 70 -50 Z" fill={color} />
        <path d="M -56 -190 L -110 -80 L -60 -60 Z" fill={color} />
        <path d="M 56 -190 L 110 -80 L 60 -60 Z" fill={color} />
        <circle cx={0} cy={-250} r={42} fill={color} />
      </g>
    </g>
  );
};

/** Plain smartphone (no brand). Centre (x, y). */
export const Phone: React.FC<{ x: number; y: number; s?: number; rot?: number; glow?: number; children?: React.ReactNode }> = ({ x, y, s = 1, rot = 0, glow = 1, children }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-95} y={-180} width={190} height={360} rx={28} fill="#1b1430" stroke="#4a3d6e" strokeWidth={6} />
    <rect x={-80} y={-160} width={160} height={316} rx={14} fill="#5fb7e6" opacity={0.35 + 0.5 * glow} />
    <rect x={-24} y={-172} width={48} height={8} rx={4} fill="#4a3d6e" />
    {children}
  </g>
);

/** Shopping bag icon. Centre (0,0) at scale 1 ≈ 120 px tall. */
export const Bag: React.FC<{ s?: number; color?: string }> = ({ s = 1, color = C.saffron }) => (
  <g transform={`scale(${s})`}>
    <path d="M -50 -30 L 50 -30 L 60 60 L -60 60 Z" fill={color} />
    <path d="M -25 -30 Q -25 -70 0 -70 Q 25 -70 25 -30" stroke={C.ink} strokeWidth={8} fill="none" />
  </g>
);

/** Round clock face with a sweeping hand; t = 0..1 fraction swept. */
export const ClockFace: React.FC<{ x: number; y: number; r: number; t: number; label?: string }> = ({ x, y, r, t, label }) => {
  const a = -Math.PI / 2 + t * Math.PI * 2;
  const large = t > 0.5 ? 1 : 0;
  const ex = x + Math.cos(a) * r * 0.9, ey = y + Math.sin(a) * r * 0.9;
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={C.cream} />
      {t > 0.001 && t < 0.999 && <path d={`M ${x} ${y} L ${x} ${y - r * 0.9} A ${r * 0.9} ${r * 0.9} 0 ${large} 1 ${ex} ${ey} Z`} fill={C.gold} opacity={0.6} />}
      {t >= 0.999 && <circle cx={x} cy={y} r={r * 0.9} fill={C.gold} opacity={0.6} />}
      <circle cx={x} cy={y} r={r} stroke={C.ink} strokeWidth={10} fill="none" />
      {Array.from({ length: 12 }).map((_, i) => {
        const b = (i / 12) * Math.PI * 2;
        return <line key={i} x1={x + Math.cos(b) * r * 0.8} y1={y + Math.sin(b) * r * 0.8} x2={x + Math.cos(b) * r * 0.92} y2={y + Math.sin(b) * r * 0.92} stroke={C.ink} strokeWidth={6} />;
      })}
      <line x1={x} y1={y} x2={ex} y2={ey} stroke={C.red} strokeWidth={10} strokeLinecap="round" />
      <circle cx={x} cy={y} r={12} fill={C.ink} />
      {label && <text x={x} y={y + r * 0.45} textAnchor="middle" fontFamily="Anton" fontSize={r * 0.36} fill={C.ink}>{label}</text>}
    </g>
  );
};

/** Flowing river: a thick blue path with moving lighter dashes. */
export const River: React.FC<{ d: string; w?: number; speed?: number; op?: number }> = ({ d, w = 26, speed = 4, op = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g opacity={op}>
      <path d={d} stroke="#2f6fc0" strokeWidth={w + 10} fill="none" strokeLinecap="round" />
      <path d={d} stroke="#5fb7e6" strokeWidth={w} fill="none" strokeLinecap="round" />
      <path d={d} stroke="#d8f0ff" strokeWidth={w * 0.3} fill="none" strokeLinecap="round" strokeDasharray="26 44" strokeDashoffset={-f * speed} opacity={0.8} />
    </g>
  );
};
