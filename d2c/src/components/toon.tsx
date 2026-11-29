// Shared pieces for cartoon-look reels (used by the hisaab → cartoon remakes, 7 Nov 2026).
import React from "react";
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Doctor, PoseKey } from "./Doctor";
import { Camera, Swipes } from "./fx";
import { CtaFlow, LINE, Place } from "./format";
import { Chip, Grade, Grain, Logo, SceneShell, Sfx, Vignette, clamp } from "./kit";
import { Captions, TopBar } from "./overlay";
import { Clinic, Whiteboard } from "./sets";
import { SceneTiming } from "../lib/timeline";
import { C, theme } from "../theme";

export const big = (size: number, color: string = LINE): React.CSSProperties => ({ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: size, lineHeight: 1.05, color, whiteSpace: "nowrap" });
export const body = (size: number, color: string = LINE): React.CSSProperties => ({ fontFamily: theme.fonts.body, fontWeight: 800, fontSize: size, color, whiteSpace: "nowrap" });
export const ramp = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], { ...clamp, easing: theme.ease.out });

type TL = {
  scenes: SceneTiming[];
  sceneFrames: (id: string) => { from: number; dur: number };
  sceneById: (id: string) => SceneTiming;
};

/** Full cartoon reel: scenes + voice, karaoke captions, swipes, top bar, finish. */
export const CartoonReel: React.FC<{ tag: string; ids: string[]; map: Record<string, React.FC<{ dur: number }>>; T: TL; captionTop?: number }> = ({ tag, ids, map, T, captionTop = 1440 }) => {
  const cuts = ids.slice(1).map((id) => T.sceneFrames(id).from);
  return (
    <AbsoluteFill style={{ background: C.paper }}>
      {ids.map((id) => {
        const { from, dur } = T.sceneFrames(id);
        const Comp = map[id];
        const t = T.sceneById(id);
        return (
          <Sequence key={id} from={from} durationInFrames={dur} name={id}>
            <Comp dur={dur} />
            {t.audio && <Audio src={staticFile(t.audio)} />}
          </Sequence>
        );
      })}
      <Captions scenes={T.scenes} karaoke top={captionTop} />
      <Swipes at={cuts} />
      <TopBar tag={tag} />
      <Grade />
      <Grain />
      <Vignette />
    </AbsoluteFill>
  );
};

/** Thick-outline card used across the cartoon reels. */
export const Panel: React.FC<{ style?: React.CSSProperties; children?: React.ReactNode; bg?: string }> = ({ style, children, bg = C.white }) => (
  <div style={{ background: bg, border: `6px solid ${LINE}`, borderRadius: 26, boxShadow: `8px 8px 0 ${LINE}`, boxSizing: "border-box", ...style }}>{children}</div>
);

/** Rises in at `at` (fade + lift + scale). */
export const Pop: React.FC<{ at: number; children: React.ReactNode; style?: React.CSSProperties; dist?: number }> = ({ at, children, style, dist = 40 }) => {
  const f = useCurrentFrame();
  const p = ramp(f, at - 8, at + 4);
  return <div style={{ opacity: p, transform: `translateY(${(1 - p) * dist}px) scale(${0.92 + 0.08 * p})`, ...style }}>{children}</div>;
};

/** Doctor at the whiteboard with three fixes ticked on cue. */
export const FixBoard: React.FC<{
  dur: number;
  marks: number[];
  fixes: React.ReactNode[];
  title?: string;
  sub?: React.ReactNode;
  mouth: (f: number) => number;
  tag: string;
  fontSize?: number;
}> = ({ dur, marks, fixes, title = "ILAAJ", sub, mouth, tag, fontSize = 40 }) => {
  const frame = useCurrentFrame();
  const poses: PoseKey[] = [
    { at: -100, pose: "one" },
    { at: marks[1] - 6, pose: "two" },
    { at: marks[2] - 6, pose: "three" },
  ];
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} push={0.02}>
        <Clinic />
        <Whiteboard style={{ left: 230, top: 300, width: 800, height: 640 }}>
          <div style={{ position: "absolute", left: 30, top: 24 }}>
            <Chip size={26} bg={C.green}>
              {title}
            </Chip>
          </div>
          {sub && (
            <div style={{ position: "absolute", left: 30, right: 30, top: 96, display: "flex", justifyContent: "center" }}>
              <div style={{ background: C.lavenderSoft, borderRadius: 14, padding: "10px 16px 6px", ...body(28, C.violetDeep) }}>{sub}</div>
            </div>
          )}
          <div style={{ position: "absolute", left: 40, right: 30, top: sub ? 190 : 120, display: "flex", flexDirection: "column", gap: 30 }}>
            {fixes.map((t, i) => {
              const p = ramp(frame, marks[i] - 6, marks[i] + 4);
              return (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 18, opacity: p, transform: `translateX(${(1 - p) * 60}px)` }}>
                  <div style={{ width: 64, height: 64, borderRadius: 16, background: C.green, border: `5px solid ${LINE}`, display: "flex", alignItems: "center", justifyContent: "center", ...big(40, C.white), paddingTop: 4, boxSizing: "border-box", flexShrink: 0 }}>✓</div>
                  <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize, lineHeight: 1.1, color: LINE }}>{t}</div>
                </div>
              );
            })}
          </div>
        </Whiteboard>
        <Place x={-120} y={930} s={0.92} z={4}>
          <Doctor poses={poses} mouth={mouth} brows={marks} caseTag={tag} />
        </Place>
      </Camera>
      <Sfx at={1} name="whoosh" vol={0.4} />
      {marks.map((m, i) => (
        <Sfx key={i} at={m - 5} name="check" vol={0.4} />
      ))}
    </SceneShell>
  );
};

/** Standard ending scene: Doctor + comment keyword → DM gift → next case → follow. */
export const CtaScene: React.FC<{
  dur: number;
  keyword: string;
  typeAt: number;
  giftAt: number;
  giftTitle: string;
  giftSub: string;
  giftIcon?: React.ReactNode;
  nextAt: number;
  nextNum: string;
  nextLabel: string;
  next: React.ReactNode;
  followAt: number;
  mouth: (f: number) => number;
  tag: string;
}> = ({ dur, keyword, typeAt, giftAt, giftTitle, giftSub, giftIcon, nextAt, nextNum, nextLabel, next, followAt, mouth, tag }) => {
  const poses: PoseKey[] = [
    { at: -100, pose: "point" },
    { at: nextAt - 2, pose: "explain" },
    { at: followAt - 4, pose: "thumbs" },
  ];
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[typeAt + 12]} push={0.02}>
        <Clinic plus={false} />
        <CtaFlow keyword={keyword} typeAt={typeAt} giftAt={giftAt} giftTitle={giftTitle} giftSub={giftSub} giftIcon={giftIcon} nextAt={nextAt} nextNum={nextNum} nextLabel={nextLabel} next={next} followAt={followAt} />
        <Place x={250} y={1010} s={0.96} z={4}>
          <Doctor poses={poses} mouth={mouth} brows={[typeAt + 8, nextAt]} caseTag={tag} />
        </Place>
      </Camera>
      {Array.from({ length: Math.min(8, keyword.length) }).map((_, i) => (
        <Sfx key={i} at={typeAt + i * 2} name="key" vol={0.4} />
      ))}
      <Sfx at={giftAt - 10} name="pop" vol={0.5} />
      <Sfx at={nextAt - 4} name="whoosh" vol={0.45} />
      <Sfx at={followAt + 12} name="pop" vol={0.55} />
      <Sfx at={followAt + 15} name="ding" vol={0.45} />
    </SceneShell>
  );
};

/** Horizontal stacked bar; each segment grows in at its cue. */
export type Seg = { label: string; amount: string; frac: number; color: string; at: number };
export const StackBar: React.FC<{ segs: Seg[]; w: number; h?: number; total?: string }> = ({ segs, w, h = 120, total }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ width: w }}>
      {total && <div style={{ ...body(30, C.muted), marginBottom: 10 }}>{total}</div>}
      <div style={{ display: "flex", width: w, height: h, border: `6px solid ${LINE}`, borderRadius: 20, overflow: "hidden", background: C.white, boxShadow: `8px 8px 0 ${LINE}` }}>
        {segs.map((s, i) => {
          const p = ramp(f, s.at - 6, s.at + 8);
          return <div key={i} style={{ width: `${s.frac * 100 * p}%`, height: "100%", background: s.color, borderRight: p > 0.05 && i < segs.length - 1 ? `5px solid ${LINE}` : undefined, boxSizing: "border-box" }} />;
        })}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 26 }}>
        {segs.map((s, i) => {
          const p = ramp(f, s.at - 6, s.at + 4);
          return (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 18, opacity: p, transform: `translateX(${(1 - p) * 40}px)` }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: s.color, border: `5px solid ${LINE}`, flexShrink: 0 }} />
              <div style={{ ...big(44), flex: 1 }}>{s.label}</div>
              <div style={big(52, s.color === C.white ? LINE : LINE)}>{s.amount}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/** Half-circle meter 0..max with a red zone below `line`, needle at `value`. */
export const Gauge: React.FC<{ value: number; line: number; max?: number; w?: number; lineLabel?: string; p?: number }> = ({ value, line, max = 5, w = 620, lineLabel, p = 1 }) => {
  const r = 250;
  const ang = (v: number) => Math.PI - (v / max) * Math.PI;
  const pt = (v: number, rr: number) => [300 + Math.cos(ang(v)) * rr, 300 - Math.sin(ang(v)) * rr];
  const arc = (a: number, b: number) => {
    const [x1, y1] = pt(a, r);
    const [x2, y2] = pt(b, r);
    return `M${x1} ${y1} A${r} ${r} 0 0 1 ${x2} ${y2}`;
  };
  const needle = pt(value * p, r - 50);
  const [lx, ly] = pt(line, r + 46);
  return (
    <svg width={w} height={w * 0.62} viewBox="0 0 600 372" style={{ overflow: "visible" }}>
      <path d={arc(0, line)} stroke={C.red} strokeWidth={56} fill="none" />
      <path d={arc(line, max)} stroke={C.green} strokeWidth={56} fill="none" />
      <path d={`M${300 - r - 28} 300 A${r + 28} ${r + 28} 0 0 1 ${300 + r + 28} 300`} stroke={LINE} strokeWidth={6} fill="none" />
      <path d={`M${300 - r + 28} 300 A${r - 28} ${r - 28} 0 0 1 ${300 + r - 28} 300`} stroke={LINE} strokeWidth={6} fill="none" />
      {(() => {
        const [a1, b1] = pt(line, r - 34);
        const [a2, b2] = pt(line, r + 34);
        return <line x1={a1} y1={b1} x2={a2} y2={b2} stroke={LINE} strokeWidth={10} />;
      })()}
      {lineLabel && (
        <text x={lx} y={ly} textAnchor="middle" fontFamily="Poppins" fontWeight={700} fontSize={34} fill={LINE}>
          {lineLabel}
        </text>
      )}
      <line x1={300} y1={300} x2={needle[0]} y2={needle[1]} stroke={LINE} strokeWidth={14} strokeLinecap="round" />
      <circle cx={300} cy={300} r={26} fill={LINE} />
      {[0, max].map((v) => {
        const [x, y] = pt(v, r);
        return (
          <text key={v} x={x} y={y + 64} textAnchor="middle" fontFamily="Poppins" fontWeight={700} fontSize={34} fill={C.muted}>
            {v}
          </text>
        );
      })}
    </svg>
  );
};

/** Cover inside the 3:4 grid crop (y 240–1680): tag + logo, two title boxes, a visual below. */
export const ToonCover: React.FC<{ tag: string; line1: React.ReactNode; line2: React.ReactNode; color?: string; size1?: number; size2?: number; set?: React.ReactNode; children?: React.ReactNode }> = ({ tag, line1, line2, color = C.red, size1 = 86, size2 = 96, set, children }) => (
  <AbsoluteFill style={{ background: C.paper }}>
    {set}
    <div style={{ position: "absolute", top: 290, left: 84, right: 84, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, background: C.white, border: `3px solid ${LINE}`, borderRadius: 999, padding: "12px 24px 12px 20px", fontFamily: theme.fonts.body, fontWeight: 800, fontSize: 32, letterSpacing: "0.1em", color: LINE, boxShadow: `5px 5px 0 ${LINE}` }}>
        <div style={{ width: 18, height: 18, borderRadius: "50%", background: C.red }} />
        {tag}
      </div>
      <div style={{ background: C.white, borderRadius: 18, padding: "8px 12px" }}>
        <Logo width={180} />
      </div>
    </div>
    <div style={{ position: "absolute", top: 430, left: 40, right: 40, display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
      <div style={{ ...big(size1), lineHeight: 1, background: C.white, border: `8px solid ${LINE}`, borderRadius: 30, padding: "22px 36px 4px", boxShadow: `10px 10px 0 ${LINE}`, transform: "rotate(-2deg)" }}>{line1}</div>
      <div style={{ ...big(size2, C.white), lineHeight: 1, background: color, border: `8px solid ${LINE}`, borderRadius: 30, padding: "22px 36px 4px", boxShadow: `10px 10px 0 ${LINE}`, transform: "rotate(2deg)" }}>{line2}</div>
    </div>
    {children}
    <Grade />
    <Grain />
    <Vignette />
  </AbsoluteFill>
);

/** Cartoon phone: thick navy bezel, white screen; children fill the screen (position absolute inside). */
export const ToonPhone: React.FC<{ w?: number; h?: number; children?: React.ReactNode; style?: React.CSSProperties; screen?: string }> = ({ w = 420, h = 760, children, style, screen = C.white }) => (
  <div style={{ position: "relative", width: w, height: h, background: LINE, borderRadius: w * 0.13, padding: w * 0.035, boxSizing: "border-box", boxShadow: `10px 12px 0 rgba(18,4,75,0.18)`, ...style }}>
    <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: w * 0.1, overflow: "hidden", background: screen }}>
      {children}
      <div style={{ position: "absolute", left: "50%", top: w * 0.03, width: w * 0.28, height: w * 0.06, marginLeft: -w * 0.14, borderRadius: 99, background: LINE }} />
    </div>
  </div>
);

/** Round tick / cross chip. */
export const Verdict: React.FC<{ ok: boolean; text: string; size?: number }> = ({ ok, text, size = 34 }) => (
  <Chip size={size} bg={ok ? C.green : C.red} border={LINE}>
    {text} {ok ? "✓" : "✗"}
  </Chip>
);

/** Little person glyph with navy outline. */
export const Folk: React.FC<{ s?: number; color?: string }> = ({ s = 60, color = C.lavender }) => (
  <svg width={s} height={s * 1.25} viewBox="0 0 40 50" style={{ overflow: "visible" }}>
    <circle cx={20} cy={12} r={9} fill={color} stroke={LINE} strokeWidth={3.5} />
    <path d="M4 48 Q4 25 20 25 Q36 25 36 48 Z" fill={color} stroke={LINE} strokeWidth={3.5} strokeLinejoin="round" />
  </svg>
);

/** Loading spinner (navy arc). */
export const ToonSpinner: React.FC<{ s: number; color?: string }> = ({ s, color = LINE }) => {
  const f = useCurrentFrame();
  return (
    <svg width={s} height={s} viewBox="0 0 100 100" style={{ transform: `rotate(${f * 12}deg)` }}>
      <circle cx={50} cy={50} r={38} stroke={C.lavenderSoft} strokeWidth={14} fill="none" />
      <circle cx={50} cy={50} r={38} stroke={color} strokeWidth={14} fill="none" strokeLinecap="round" strokeDasharray="70 200" />
    </svg>
  );
};

/** Stopwatch that fills over `p` (0..1). */
export const Stopwatch: React.FC<{ p: number; s?: number; label?: string; color?: string }> = ({ p, s = 300, label, color = C.red }) => {
  const r = 40;
  const c = 2 * Math.PI * r;
  return (
    <svg width={s} height={s * 1.12} viewBox="0 0 100 112">
      <rect x={42} y={2} width={16} height={10} rx={3} fill={LINE} />
      <circle cx={50} cy={62} r={46} fill={C.white} stroke={LINE} strokeWidth={5} />
      <circle cx={50} cy={62} r={r} fill="none" stroke={color} strokeWidth={10} strokeDasharray={`${c * p} ${c}`} transform="rotate(-90 50 62)" />
      {label && (
        <text x={50} y={72} textAnchor="middle" fontFamily="Poppins" fontWeight={700} fontSize={26} fill={LINE}>
          {label}
        </text>
      )}
    </svg>
  );
};

/* ===== added 29 Nov 2026 for CASE #39–#47 ===== */

/** "MAAN LO · EXAMPLE" chip, centred under the top bar. */
export const MaanLo: React.FC<{ at?: number; top?: number }> = ({ at = 0, top = 292 }) => (
  <div style={{ position: "absolute", left: 0, right: 0, top, display: "flex", justifyContent: "center", zIndex: 9 }}>
    <Pop at={at} dist={20}>
      <Chip size={28} bg={C.violet} color={C.white} border={LINE}>
        MAAN LO · EXAMPLE
      </Chip>
    </Pop>
  </div>
);

/** Swing price tag with a hole and string. */
export const PriceTag: React.FC<{ price: React.ReactNode; w?: number; color?: string; ink?: string; rot?: number; sub?: React.ReactNode }> = ({ price, w = 360, color = "#FFE08A", ink = LINE, rot = -6, sub }) => {
  const f = useCurrentFrame();
  const sway = Math.sin(f / 18) * 2;
  return (
    <div style={{ position: "relative", width: w, transform: `rotate(${rot + sway}deg)`, transformOrigin: "50% 0" }}>
      <div style={{ position: "absolute", left: w / 2 - 3, top: -70, width: 6, height: 80, background: LINE, borderRadius: 3 }} />
      <div style={{ position: "relative", background: color, border: `7px solid ${LINE}`, borderRadius: `${w * 0.08}px ${w * 0.08}px ${w * 0.12}px ${w * 0.12}px`, boxShadow: `8px 8px 0 ${LINE}`, padding: `${w * 0.16}px ${w * 0.06}px ${w * 0.07}px`, display: "flex", flexDirection: "column", alignItems: "center", gap: 6, clipPath: "none" }}>
        <div style={{ position: "absolute", left: w / 2 - w * 0.05, top: w * 0.04, width: w * 0.1, height: w * 0.1, borderRadius: "50%", background: C.paper, border: `5px solid ${LINE}`, boxSizing: "border-box" }} />
        <div style={big(w * 0.27, ink)}>{price}</div>
        {sub && <div style={{ ...body(w * 0.075, LINE), opacity: 0.8 }}>{sub}</div>}
      </div>
    </div>
  );
};

/** Calculation card: rows appear at their cue; optional total row with a rule above it. */
export type MathRow = { at: number; label: React.ReactNode; value: React.ReactNode; color?: string };
export const MathCard: React.FC<{ title?: React.ReactNode; rows: MathRow[]; total?: MathRow; w?: number; size?: number; style?: React.CSSProperties; bg?: string }> = ({ title, rows, total, w = 860, size = 50, style, bg }) => {
  const f = useCurrentFrame();
  const row = (r: MathRow, i: number, isTotal = false) => {
    const p = ramp(f, r.at - 6, r.at + 4);
    return (
      <div key={i} style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 20, opacity: p, transform: `translateX(${(1 - p) * 50}px)`, borderTop: isTotal ? `5px solid ${LINE}` : undefined, paddingTop: isTotal ? 18 : 0, marginTop: isTotal ? 6 : 0 }}>
        <div style={{ ...big(isTotal ? size * 0.9 : size * 0.8), whiteSpace: "nowrap" }}>{r.label}</div>
        <div style={big(isTotal ? size * 1.5 : size, r.color ?? LINE)}>{r.value}</div>
      </div>
    );
  };
  return (
    <Panel bg={bg} style={{ width: w, padding: "30px 40px 34px", display: "flex", flexDirection: "column", gap: 22, ...style }}>
      {title && <div style={{ ...body(30, C.muted), letterSpacing: "0.06em" }}>{title}</div>}
      {rows.map((r, i) => row(r, i))}
      {total && row(total, 99, true)}
    </Panel>
  );
};

/** Thought / speech cloud with a small tail at the bottom-left (or right). */
export const Think: React.FC<{ children: React.ReactNode; w?: number; right?: boolean; style?: React.CSSProperties; bg?: string }> = ({ children, w = 480, right, style, bg = C.white }) => (
  <div style={{ position: "relative", width: w, ...style }}>
    <Panel bg={bg} style={{ borderRadius: 60, padding: "26px 34px 18px", display: "flex", justifyContent: "center", textAlign: "center" }}>{children}</Panel>
    <div style={{ position: "absolute", [right ? "right" : "left"]: 70, bottom: -38, width: 34, height: 34, borderRadius: "50%", background: bg, border: `5px solid ${LINE}` }} />
    <div style={{ position: "absolute", [right ? "right" : "left"]: 46, bottom: -66, width: 20, height: 20, borderRadius: "50%", background: bg, border: `4px solid ${LINE}` }} />
  </div>
);

/** Carton box (godown stock) with a label. */
export const Carton: React.FC<{ w?: number; label?: string; color?: string; dim?: boolean }> = ({ w = 170, label, color = "#D8B98A", dim }) => (
  <div style={{ position: "relative", width: w, height: w * 0.82, background: color, border: `6px solid ${LINE}`, borderRadius: 12, boxSizing: "border-box", opacity: dim ? 0.55 : 1 }}>
    <div style={{ position: "absolute", left: "50%", top: 0, bottom: 0, width: w * 0.16, marginLeft: -w * 0.08, background: "rgba(255,255,255,0.35)", borderLeft: `4px solid ${LINE}`, borderRight: `4px solid ${LINE}` }} />
    {label && (
      <div style={{ position: "absolute", left: 0, right: 0, bottom: w * 0.1, display: "flex", justifyContent: "center" }}>
        <div style={{ background: C.white, border: `4px solid ${LINE}`, borderRadius: 8, padding: "4px 10px 0", ...big(w * 0.16) }}>{label}</div>
      </div>
    )}
  </div>
);

/** Chat bubble inside a ToonPhone, appears at `at`. */
export const ChatLine: React.FC<{ at: number; me?: boolean; children: React.ReactNode; size?: number; color?: string }> = ({ at, me, children, size = 34, color }) => {
  const f = useCurrentFrame();
  const p = ramp(f, at - 4, at + 6);
  if (f < at - 4) return null;
  return (
    <div style={{ display: "flex", justifyContent: me ? "flex-end" : "flex-start", opacity: p, transform: `translateY(${(1 - p) * 20}px) scale(${0.9 + 0.1 * p})`, transformOrigin: me ? "100% 100%" : "0 100%" }}>
      <div style={{ maxWidth: "82%", background: color ?? (me ? C.violet : C.lavenderSoft), color: me ? C.white : LINE, border: `4px solid ${LINE}`, borderRadius: me ? "22px 22px 6px 22px" : "22px 22px 22px 6px", padding: "12px 18px 8px", fontFamily: theme.fonts.body, fontWeight: 800, fontSize: size, lineHeight: 1.2 }}>{children}</div>
    </div>
  );
};

/** Big arrow (→) drawn as SVG. */
export const Arrow: React.FC<{ w?: number; color?: string; rot?: number }> = ({ w = 140, color = LINE, rot = 0 }) => (
  <svg width={w} height={w * 0.6} viewBox="0 0 100 60" style={{ transform: `rotate(${rot}deg)`, overflow: "visible" }}>
    <path d="M4 30 H74" stroke={color} strokeWidth={12} strokeLinecap="round" />
    <path d="M60 8 L94 30 L60 52" stroke={color} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Small document icon for the DM gift card (coloured header + short label). */
export const GiftDoc: React.FC<{ text: string; color?: string }> = ({ text, color = C.violet }) => (
  <svg width={92} height={92} viewBox="0 0 92 92">
    <rect x={14} y={6} width={64} height={80} rx={10} fill={C.white} stroke={LINE} strokeWidth={5} />
    <rect x={14} y={6} width={64} height={22} rx={10} fill={color} stroke={LINE} strokeWidth={5} />
    <text x={46} y={58} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={text.length > 3 ? 18 : 24} fill={LINE}>
      {text}
    </text>
    <rect x={26} y={68} width={40} height={6} rx={3} fill={C.lavender} />
  </svg>
);

/** DM screen for ToonPhone: header with avatar + name, then chat lines (use ChatLine). */
export const ChatScreen: React.FC<{ title: string; children?: React.ReactNode; color?: string; sub?: string }> = ({ title, children, color = C.violet, sub = "Instagram DM" }) => (
  <div style={{ position: "absolute", inset: 0, background: C.white }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 150, background: "#F4F0FF", borderBottom: `4px solid ${LINE}`, display: "flex", alignItems: "flex-end", padding: "0 22px 16px", gap: 14, boxSizing: "border-box" }}>
      <div style={{ width: 56, height: 56, borderRadius: "50%", background: color, border: `4px solid ${LINE}`, flexShrink: 0 }} />
      <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        <div style={big(30)}>{title}</div>
        <div style={body(18, C.muted)}>{sub}</div>
      </div>
    </div>
    <div style={{ position: "absolute", left: 18, right: 18, top: 176, display: "flex", flexDirection: "column", gap: 16 }}>{children}</div>
  </div>
);

/** Old price tag struck out → arrow → new price tag (p: 0..1 reveal). */
export const SwapTags: React.FC<{ from: React.ReactNode; to: React.ReactNode; p: number; w?: number; toColor?: string; fromSub?: React.ReactNode; toSub?: React.ReactNode }> = ({ from, to, p, w = 280, toColor = "#FFE08A", fromSub, toSub }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
    <div style={{ position: "relative" }}>
      <PriceTag price={from} w={w} rot={-6} color={C.white} sub={fromSub} />
      <div style={{ position: "absolute", left: -10, right: -10, top: "58%", height: 12, background: C.red, borderRadius: 6, transform: `rotate(-12deg) scaleX(${p})`, transformOrigin: "0 50%" }} />
    </div>
    <div style={{ opacity: p }}>
      <Arrow w={110} color={LINE} />
    </div>
    <div style={{ opacity: p, transform: `scale(${0.7 + 0.3 * p})` }}>
      <PriceTag price={to} w={w} rot={5} color={toColor} sub={toSub} />
    </div>
  </div>
);
