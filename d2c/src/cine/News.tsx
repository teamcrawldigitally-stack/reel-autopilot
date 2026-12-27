// Daily news / data reels in the clay-cinema look. Same data as the old FLASH reels ({script, timing}), so a reel is
// still one JSON file and no new code. Used by the `Flash` composition from 28 Dec 2026.
import React, { useMemo } from "react";
import { AbsoluteFill, Freeze } from "remotion";
import type { Beat, FlashProps, FlashScript } from "../flash/Flash";
import { createTimeline } from "../lib/timeline";
import { Finish, Hit, Enter, makeCineReel, makeEnd } from "./frame";
import { Beam, Bokeh, Burst, C, Cam, Coin, Confetti, Dust, Glow, L, Pill, Puff, Rays, SceneCtx, Shadow, Stamp, T, TL, Tag, Title, TitleLine, World, antonW, ei, eo, fall, keys, lin, osc, pic, sp, useDur, useF, box } from "./kit";

const COL: Record<string, string> = { red: C.red, green: "#46F0A2", violet: "#B79BFF", navy: C.cream, orange: C.amber, muted: "#B9B2D8", gold: C.gold };
const col = (c?: string, d = C.gold) => (c ? COL[c] ?? c : d);
const FONT = "AntonRupee, Anton, sans-serif";
const beatsOf = (s: FlashScript): Beat[] => s.beats ?? s.scenes ?? [];

// ---------- background sets ----------
const SETS: Record<string, { n: string; blur: number; dim: number; glow: string }> = {
  money: { n: "c04/room", blur: 0, dim: 1, glow: C.gold }, office: { n: "c08/dawn", blur: 7, dim: 0.62, glow: "#FFB46A" }, dispatch: { n: "c05/inside", blur: 7, dim: 0.62, glow: "#B79BFF" },
  pack: { n: "c02/desk", blur: 7, dim: 0.74, glow: "#FFB46A" }, stage: { n: "common/endset", blur: 0, dim: 1, glow: C.purple }, door: { n: "c05/city", blur: 5, dim: 0.72, glow: "#8F6BFF" }, clinic: { n: "c10/floor", blur: 0, dim: 1, glow: "#8F6BFF" },
};
const Backdrop: React.FC<{ set?: string }> = ({ set }) => {
  const s = SETS[set ?? "money"] ?? SETS.money, f = useF();
  return (<><L n={s.n} d={0.7} blur={s.blur} bright={s.dim} /><Glow x={540} y={940} r={700} c={s.glow} o={0.24 + 0.03 * osc(f, 60)} d={0.8} /><Beam x={540} w2={940} h={1480} o={0.24} /><Bokeh n={7} seed={set ?? "m"} cs={[C.purple, C.gold, "#FF7AA8"]} o={0.10} y0={120} y1={800} d={0.5} /></>);
};

// ---------- headlines ----------
/** Splits a long headline in two lines of about the same length. */
export const twoLines = (t: string): string[] => {
  const w = t.trim().split(/\s+/); if (t.length <= 17 || w.length < 2) return [t.trim()];
  let best = 1, d = 1e9; for (let i = 1; i < w.length; i++) { const a = w.slice(0, i).join(" ").length, b = w.slice(i).join(" ").length; if (Math.abs(a - b) < d) { d = Math.abs(a - b); best = i; } }
  return [w.slice(0, best).join(" "), w.slice(best).join(" ")];
};
const mark = (t: string, kind?: string) => (kind === "green" ? `~${t}~` : kind === "red" || kind === "navy" ? `^${t}^` : kind && kind !== "plain" ? `*${t}*` : t);
export const headline = (b: Beat, first: boolean): TitleLine[] => {
  if (b.hook?.length) return b.hook.slice(0, 3).map((h, i) => ({ t: mark(h.text, h.kind ?? (i > 0 ? "gold" : undefined)), at: first ? 0 : -4 + i * 6 }));
  const v = b.visual; if (!v) return [];
  const raw = v.type === "news" ? v.kicker : v.type === "big" ? v.label ?? "" : v.type === "switch" || v.type === "grid" ? v.label ?? "" : "title" in v ? v.title ?? "" : "";
  if (!raw) return [];
  const parts = raw.includes("·") ? raw.split("·").map((x) => x.trim()).slice(0, 2) : twoLines(raw);
  return parts.map((t, i) => ({ t: i === parts.length - 1 && parts.length > 1 ? `*${t}*` : t, at: first ? 0 : -4 + i * 4 }));
};

// ---------- pieces ----------
const Row: React.FC<{ at: number; y: number; h?: number; c?: string; children: React.ReactNode; dir?: number }> = ({ at, y, h = 122, c = "rgba(183,155,255,.55)", children, dir = 1 }) => {
  const f = useF(), s = sp(f, at, 170, 15); if (f < at) return null;
  return <div style={{ position: "absolute", left: 80, top: y - h / 2, width: 920, height: h, borderRadius: 30, background: "rgba(12,6,50,.84)", border: `4px solid ${c}`, boxShadow: "0 16px 44px rgba(3,0,22,.5)", display: "flex", alignItems: "center", padding: "0 34px", gap: 24, transform: `translateX(${(1 - s) * 1100 * dir}px)` }}>{children}</div>;
};
/** Dim slot that waits for its row. A light runs over it, so a scene never starts with an empty, still stage. */
const Ghost: React.FC<{ from: number; to: number; y: number; h?: number; n?: number }> = ({ from, to, y, h = 122, n }) => {
  const f = useF(), o = lin(f, from, from + 7) * (1 - lin(f, to + 3, to + 12));
  if (to <= from + 6 || o <= 0.01) return null;
  return (
    <div style={{ position: "absolute", left: 80, top: y - h / 2, width: 920, height: h, borderRadius: 30, background: "rgba(12,6,50,.46)", border: "4px dashed rgba(183,155,255,.38)", opacity: o, overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(100deg, transparent 38%, rgba(223,200,253,.22) 50%, transparent 62%)", transform: `translateX(${(((f * 22 + y) % 1500) - 750) / 9.2}%)` }} />
      {n ? <div style={{ position: "absolute", left: 23, top: h / 2 - 63, width: 118, height: 118, borderRadius: 70, border: "4px dashed rgba(255,201,60,.55)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT, fontSize: 66, color: "rgba(255,201,60,.6)" }}>{n}</div> : null}
    </div>
  );
};
/** "?" that waits where a number is about to land. */
const Wait: React.FC<{ to: number; x: number; y: number; size: number }> = ({ to, x, y, size }) => {
  const f = useF(), o = lin(f, 1, 7) * (1 - lin(f, to - 1, to + 2));
  return to < 12 || o <= 0.01 ? null : <T x={x} y={y + osc(f, 38, 12)} size={size} c={C.lav} o={o} s={sp(f, 1, 190, 12)} r={osc(f, 54, 6)}>?</T>;
};
const isNum = (w: string) => /^[₹$~+(-]*\d/.test(w); // "₹731", "35.9%", "28", not "D2C"
/** Headline of the news card: the words land one after another, numbers are gold and jump one by one while the voice reads. */
const NewsTitle: React.FC<{ text: string; a: number; end: number; punches: number[] }> = ({ text, a, end, punches }) => {
  const f = useF(), ws = text.split(/\s+/);
  const gold = ws.map((w, i) => isNum(w) || (i > 0 && isNum(ws[i - 1]) && /^(cr|crore|lakh|k|mn|bn|million|billion|%)[,.:+]?$/i.test(w)));
  const group = gold.map((g, i) => (g ? gold.slice(0, i + 1).filter((x, k) => x && !(k > 0 && gold[k - 1])).length - 1 : -1)), n = Math.max(...group) + 1, t0 = a + 16 + ws.length * 2;
  const when = (k: number) => (punches.length === n ? punches[k] : t0 + ((end - t0) * (k + 0.5)) / n);
  return (<>{ws.map((w, i) => { const g = group[i], q = g >= 0 ? when(g) : 1e9, s = sp(f, a + 5 + i * 2.2, 210, 14), jump = sp(f, q, 260, 8) * (1 - lin(f, q + 7, q + 20)); return (
    <span key={i} style={{ display: "inline-block", marginRight: "0.24em", opacity: Math.min(1, s * 2), color: g >= 0 ? C.gold : undefined, transform: `translateY(${(1 - s) * 46}px) scale(${1 + 0.13 * jump})`, transformOrigin: "50% 70%", textShadow: g >= 0 ? `0 5px 0 rgba(6,2,28,.7), 0 0 ${10 + 44 * jump}px rgba(255,201,60,${0.15 + 0.6 * jump})` : undefined }}>{w}</span>); })}</>);
};
const label = (size: number, c = "#FFFFFF"): React.CSSProperties => ({ fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: size, lineHeight: 1.14, color: c });
const anton = (size: number, c: string): React.CSSProperties => ({ fontFamily: FONT, fontSize: size, lineHeight: 1.1, color: c, whiteSpace: "nowrap", letterSpacing: 0.5, textShadow: "0 5px 0 rgba(6,2,28,.7)" });
/** 10×10 clay people; the first `bad` turn red at the cue. */
const Crowd: React.FC<{ at: number; bad: number; y: number; badLabel?: string }> = ({ at, bad, y, badLabel }) => {
  const f = useF();
  return (<>{Array.from({ length: 100 }).map((_, i) => { const r = Math.floor(i / 10), c = i % 10, k = i < bad, t = lin(f, at + i * 0.22, at + 5 + i * 0.22), pop = Math.sin(Math.PI * t) * 26; return <L key={i} n={k && t > 0.5 ? "common/pawn_r" : "common/pawn_v"} at={[540 + (c - 4.5) * (74 + r * 2.2), y + (r - 4.5) * 58 - (k ? pop : 0)]} w={45 + r * 1.1} />; })}
    <T x={884} y={y - 350} size={128} c={C.red} s={sp(f, at + 6, 220, 11)}>{String(Math.round(bad * eo(f, at, at + 24)))}</T>{badLabel ? <Pill x={540} y={y + 352} at={at + 14} size={50} c={C.red}>{badLabel}</Pill> : null}</>);
};
/** Counts the first number inside a value up to its real size ("₹460 Cr" → ₹0 … ₹460 Cr). */
const counted = (v: string, p: number) => v.replace(/\d[\d,]*(\.\d+)?/, (m) => { const n = Number(m.replace(/,/g, "")), dec = m.includes(".") ? m.split(".")[1].length : 0, x = n * p; return dec ? x.toFixed(dec) : m.includes(",") ? Math.round(x).toLocaleString("en-IN") : String(Math.round(x)); });

const PERSON: Record<string, string> = { cheer: "happy", idle: "idle", shrug: "shrug", sad: "sad", wave: "wave", hold: "idle", megaphone: "point" };
const spriteOf = (who: string | undefined, pose?: string, mood?: string) => `common/${who === "priya" ? "pr" : "ro"}_${mood === "shock" || mood === "shout" ? "shock" : mood === "sad" && pose !== "shrug" ? "sad" : PERSON[pose ?? "idle"] ?? "idle"}`;

const BeatScene: React.FC<{ b: Beat; first: boolean; at: (k: string | undefined, fb: number, nth?: number) => number; frozen?: boolean }> = ({ b, first, at }) => {
  const f = useF(), dur = useDur(), v = b.visual, p = b.person, base = first ? -30 : 2;
  const ent = (k: string | undefined, fb: number, nth = 1) => (first ? base : at(k, fb, nth));
  const cueOf = (k: string | undefined, fb: number) => at(k, fb);
  const hl = headline(b, first), y0 = 640, y1 = p ? 1060 : 1400, mid = (y0 + y1) / 2, punches = (b.punch ?? []).map((k) => at(k, -99)).filter((x) => x > 0);
  let node: React.ReactNode = null;
  if (v) switch (v.type) {
    case "big": {
      const a = ent(v.cue, base), c = col(v.color), hit = cueOf(v.cue, 8), txt = first ? v.value : counted(v.value, eo(f, a, a + 16)), size = Math.min(300, (900 / antonW(v.value, 100, 1)) * 100);
      node = (<><Rays x={540} y={mid} r={760} c={c} o={0.42} /><Glow x={540} y={mid} r={430} c={c} o={0.36} />{first ? null : <Wait to={a} x={540} y={mid - 30} size={380} />}<T x={540} y={mid - (v.sub ? 40 : 0)} size={size} c={c} s={sp(f, a, 200, 12) * (1 + 0.10 * sp(f, hit, 260, 8) * (1 - lin(f, hit + 6, hit + 18)))}>{txt}</T><Burst at={hit} x={540} y={mid - 30} r={420} c={c} n={18} />
        {v.sub ? <World o={lin(f, a + 6, a + 12)}><div style={{ position: "absolute", left: 80, width: 920, top: mid + size * 0.42, textAlign: "center", ...label(48), textShadow: "0 4px 0 rgba(4,1,22,.9)" }}>{v.sub}</div></World> : null}
        {/₹/.test(v.value) ? [0, 1, 2, 3, 4].map((i) => { const t = ((f + 40) / 44 + i / 5) % 1; return <Coin key={i} at={[150 + i * 195, mid + 280 - t * 560]} w={74} turn={t * 2} o={0.85 * Math.sin(Math.PI * t)} />; }) : null}</>);
      break;
    }
    case "news": {
      const a = ent(v.cue, base), s = sp(f, a, 150, 15), blink = 0.45 + 0.55 * Math.abs(Math.sin(f / 7));
      node = (<><World o={Math.min(1, s * 2)}><div style={{ position: "absolute", left: 80, top: mid - 250 + (1 - s) * 900, width: 920, borderRadius: 40, background: "linear-gradient(170deg, rgba(40,22,120,.94), rgba(12,6,50,.94))", border: `5px solid ${C.gold}`, boxShadow: "0 34px 100px rgba(2,0,20,.7)", padding: "34px 44px 40px", transform: `rotate(${-1.4 + osc(f, 90, 0.6)}deg)` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}><div style={{ width: 28, height: 28, borderRadius: 20, background: C.red, opacity: blink, boxShadow: `0 0 26px ${C.red}` }} /><div style={{ ...label(34, C.lav), letterSpacing: 5 }}>AAJ KI KHABAR</div></div>
        <div style={{ ...anton(84, C.cream), whiteSpace: "normal", textTransform: "uppercase", marginTop: 20, lineHeight: 1.14 }}><NewsTitle text={v.title} a={a} end={dur - 12} punches={punches} /></div>
        {v.source ? <div style={{ ...label(29, "#B9B2D8"), marginTop: 22, borderTop: "3px dashed rgba(223,200,253,.4)", paddingTop: 18 }}>Source: {v.source}</div> : null}
      </div></World><L n="common/megaphone" at={[892, mid - 262]} w={230} r={10 + osc(f, 14, 3) + 7 * Math.max(0, Math.sin(f / 5)) * lin(f, a + 8, a + 20)} s={sp(f, a + 8, 190, 11)} /></>);
      break;
    }
    case "math": {
      const n = v.rows.length + (v.total ? 1 : 0), gap = Math.min(150, (y1 - y0) / n), t0 = mid - ((n - 1) * gap) / 2, last = v.rows.length;
      const rows = v.rows.map((r, i) => ({ ...r, a: ent(r.cue, base + 4 + i * 12) })), ta = v.total ? ent(v.total.cue, rows[rows.length - 1].a + 14) : 0;
      node = (<><World>{first ? null : rows.map((r, i) => <Ghost key={`g${i}`} from={i * 3} to={r.a} y={t0 + i * gap} h={gap - 22} />)}{first || !v.total ? null : <Ghost from={last * 3} to={ta} y={t0 + last * gap + 10} h={gap} />}{rows.map((r, i) => <Row key={i} at={r.a} y={t0 + i * gap} h={gap - 22} dir={i % 2 ? -1 : 1}><div style={{ ...label(44), flex: 1 }}>{r.label}</div><div style={anton(74, col(r.color, C.cream))}>{r.value}</div></Row>)}
        {v.total ? <Row at={ta} y={t0 + last * gap + 10} h={gap} c={col(v.total.color)}><div style={{ ...label(46, C.cream), flex: 1 }}>{v.total.label}</div><div style={{ ...anton(98, col(v.total.color)), transform: `scale(${1 + 0.16 * sp(f, ta + 4, 260, 8) * (1 - lin(f, ta + 10, ta + 20))})` }}>{v.total.value}</div></Row> : null}</World>
        {v.total ? <Burst at={ta + 4} x={820} y={t0 + last * gap + 10} r={330} c={col(v.total.color)} /> : null}</>);
      break;
    }
    case "bars": {
      const n = v.bars.length, gap = Math.min(230, (y1 - y0) / n), t0 = mid - ((n - 1) * gap) / 2;
      node = (<World>{v.bars.map((r, i) => { const a = ent(r.cue, base + i * 12), k = first ? 1 : eo(f, a, a + 18), c = col(r.color, C.gold), w = Math.max(130, 920 * r.frac * k), wait = !first && f < a; return f < a && first ? null : (
        <div key={i} style={{ position: "absolute", left: 80, top: t0 + i * gap - gap * 0.42, width: 920, opacity: first ? 1 : lin(f, i * 3, i * 3 + 8) * (0.62 + 0.38 * lin(f, a - 3, a + 3)) }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}><div style={{ ...label(46), textShadow: "0 4px 0 rgba(4,1,22,.9)" }}>{r.label}</div><div style={{ ...anton(92, c), transform: `scale(${sp(f, a + 4, 220, 11)})`, transformOrigin: "100% 100%" }}>{r.value}</div></div>
          <div style={{ marginTop: 10, height: 64, borderRadius: 34, background: "rgba(12,6,50,.80)", border: "3px solid rgba(223,200,253,.28)", overflow: "hidden" }}><div style={{ width: wait ? 0 : w, height: "100%", borderRadius: 34, background: `linear-gradient(180deg, #FFFFFF66, transparent 45%), linear-gradient(90deg, ${c}99, ${c})`, boxShadow: `0 0 44px ${c}` }} /></div>
        </div>); })}</World>);
      break;
    }
    case "list": {
      const n = v.items.length, gap = Math.min(170, (y1 - y0) / n), t0 = mid - ((n - 1) * gap) / 2, icon = v.tone === "bad" ? "common/cross" : v.tone === "steps" || v.tone === "plain" ? "" : "common/check";
      node = (<>{v.items.map((it, i) => { const a = ent(it.cue, base + 4 + i * 14, it.nth ?? 1), y = t0 + i * gap, wfit = Math.min(66, (690 / antonW(it.text, 100, 0.5)) * 100); return (<React.Fragment key={i}><World>{first ? null : <Ghost from={i * 3} to={a} y={y} h={gap - 26} n={icon ? undefined : i + 1} />}<Row at={a} y={y} h={gap - 26} c={v.tone === "bad" ? "rgba(255,77,94,.75)" : "rgba(255,201,60,.70)"} dir={i % 2 ? -1 : 1}><div style={{ width: 112 }} /><div style={{ ...anton(Math.max(38, wfit), C.cream), textTransform: "uppercase" }}>{it.text}</div></Row></World>
        {icon ? <L n={icon} at={[166, y]} w={118} s={sp(f, a + 6, 260, 10)} /> : <><Coin at={[166, y]} w={118} turn={0} s={0} /><World><div style={{ position: "absolute", left: 107, top: y - 59, width: 118, height: 118, borderRadius: 70, background: "linear-gradient(160deg,#FFE07A,#F2A51E)", boxShadow: "0 10px 26px rgba(3,0,20,.5), inset 0 -8px 0 rgba(150,84,0,.35)", display: "flex", alignItems: "center", justifyContent: "center", ...anton(70, "#2A1368"), textShadow: "none", transform: `scale(${sp(f, a + 6, 260, 10)})` }}>{i + 1}</div></World></>}</React.Fragment>); })}</>);
      break;
    }
    case "vs": {
      const la = ent(v.left.cue, base), ra = ent(v.right.cue, la + 12), side = (s: { label: string; value: string; sub?: string; color?: string }, x: number, a: number, d: string) => { const on = f >= a, p0 = first ? a : Math.min(a, x > 540 ? 5 : 1), c = on ? col(s.color, d) : "rgba(183,155,255,.55)", k = sp(f, p0, 170, 13) * (on && !first ? 1 + 0.12 * sp(f, a, 260, 8) * (1 - lin(f, a + 6, a + 18)) : 1), sz = Math.min(170, (400 / antonW(s.value, 100, 1)) * 100); return f < p0 ? null : (<React.Fragment key={x}>{on ? <Glow x={x} y={mid} r={330} c={c} o={0.36} /> : null}<World><div style={{ position: "absolute", left: x - 226, top: mid - 200, width: 452, height: 400, borderRadius: 44, background: "linear-gradient(170deg, rgba(48,28,140,.92), rgba(12,6,50,.92))", border: `5px solid ${c}`, boxShadow: "0 26px 80px rgba(2,0,20,.6)", transform: `scale(${k})`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14, textAlign: "center" }}><div style={{ ...label(42), padding: "0 18px" }}>{s.label}</div><div style={anton(on ? sz : 170, on ? c : C.lav)}>{on ? s.value : <span style={{ display: "inline-block", transform: `rotate(${osc(f, 44, 8, x / 900)}deg)` }}>?</span>}</div>{s.sub && on ? <div style={{ ...label(32, "#CFC6EE"), padding: "0 18px" }}>{s.sub}</div> : null}</div></World><Burst at={a + 3} x={x} y={mid} r={330} c={c} /></React.Fragment>); };
      node = (<>{side(v.left, 290, la, C.lav)}{side(v.right, 790, ra, C.gold)}<World><div style={{ position: "absolute", left: 540 - 56, top: mid - 56, width: 112, height: 112, borderRadius: 60, background: C.gold, display: "flex", alignItems: "center", justifyContent: "center", ...anton(58, "#2A1368"), textShadow: "none", transform: `scale(${sp(f, first ? Math.min(la, ra) + 6 : 9, 240, 11)})`, boxShadow: "0 10px 30px rgba(3,0,20,.6)" }}>VS</div></World></>);
      break;
    }
    case "price": {
      const a = cueOf(v.cue, 20), k = lin(f, a - 2, a + 6);
      node = (<><Tag x={540} y={mid - 150 * k} t={v.old} w={560 - 170 * k} c={k > 0.4 ? "red" : "gold"} tc={k > 0.4 ? C.cream : "#2A1368"} /><L n="common/cross" at={[700, mid - 190]} w={150} s={sp(f, a, 260, 10)} /><Tag x={540} y={mid + 130} t={v.now} w={600} c="green" tc="#06331F" s={sp(f, a + 2, 190, 11)} /><Burst at={a + 4} x={540} y={mid + 130} r={430} c="#46F0A2" /><Confetti at={a + 4} x={540} y={mid} n={36} pow={28} /></>);
      break;
    }
    case "grid": node = <Crowd at={cueOf(v.cue, 6)} bad={v.bad} y={(y0 + 1400) / 2 - 20} badLabel={v.badLabel} />; break;
    case "switch": {
      const never = v.cue === "never", a = never ? 1e6 : cueOf(v.cue, 16), on = v.startOn ? 1 - eo(f, a, a + 6) : eo(f, a, a + 6);
      node = (<><Glow x={540} y={mid} r={430} c={on > 0.5 ? "#46F0A2" : C.red} o={0.4} /><World><div style={{ position: "absolute", left: 270, top: mid - 130, width: 540, height: 250, borderRadius: 130, background: on > 0.5 ? "linear-gradient(180deg,#1F9C66,#35E09A)" : "linear-gradient(180deg,#3A3560,#5B5484)", border: "10px solid rgba(255,255,255,.85)", boxShadow: "0 30px 80px rgba(2,0,20,.65), inset 0 12px 30px rgba(0,0,0,.4)" }}><div style={{ position: "absolute", top: 12, left: 14 + on * 288, width: 206, height: 206, borderRadius: 110, background: "radial-gradient(circle at 35% 30%, #fff, #D9D2F2)", boxShadow: "0 12px 26px rgba(0,0,0,.45)" }} /><div style={{ position: "absolute", top: 58, left: on > 0.5 ? 60 : 290, ...anton(96, "#fff") }}>{on > 0.5 ? "ON" : "OFF"}</div></div>{v.sub ? <div style={{ position: "absolute", left: 80, width: 920, top: mid + 170, textAlign: "center", ...label(46), textShadow: "0 4px 0 rgba(4,1,22,.9)" }}>{v.sub}</div> : null}</World>{never ? null : <Burst at={a + 4} x={540} y={mid} r={420} c={on > 0.5 ? "#46F0A2" : C.red} />}</>);
      break;
    }
    case "quote": {
      const cy = p ? mid - 120 : mid, a = ent(v.cue, base), ls = twoLines(v.text).flatMap((x) => (x.length > 20 ? twoLines(x) : [x])), sz = Math.min(170, ...ls.map((t) => (900 / antonW(t, 100, 1)) * 100)), c = col(v.color);
      node = (<><Rays x={540} y={cy} r={760} c={c} o={0.36} />{first ? null : <Wait to={a} x={540} y={cy} size={380} />}{ls.map((t, i) => <T key={i} x={540} y={cy + (i - (ls.length - 1) / 2) * sz * 1.12} size={sz} c={i % 2 ? c : C.cream} s={sp(f, a + i * 5, 200, 12)}>{t.toUpperCase()}</T>)}{v.sub ? <Pill x={540} y={cy + (ls.length / 2) * sz * 1.12 + 70} at={a + 12} size={48} c={c}>{v.sub}</Pill> : null}</>);
      break;
    }
    case "chips": {
      const n = v.items.length, gap = Math.min(150, (y1 - y0) / n), t0 = mid - ((n - 1) * gap) / 2;
      node = <>{v.items.map((it, i) => <Pill key={i} x={540 + (i % 2 ? 1 : -1) * 60} y={t0 + i * gap} at={ent(it.cue, base + 4 + i * 8)} size={74} c={col(it.color)} r={i % 2 ? 2 : -2}>{it.text}</Pill>)}</>;
      break;
    }
    case "chat": {
      const ph = 1.05; const b0 = box("common/phone");
      node = (<World><div style={{ position: "absolute", left: 540 - 388 * ph, top: 1020 - 715 * ph + (1 - sp(f, base, 120, 15)) * 900, width: 777 * ph, height: 1431 * ph }}><img src={pic("common/phone")} style={{ position: "absolute", left: b0.x * 1.0225 * ph, top: b0.y * 1.0225 * ph, width: b0.w * 1.0225 * ph }} />
        <div style={{ position: "absolute", left: 161 * ph, top: 236 * ph, width: 454, height: 959, transform: `scale(${ph})`, transformOrigin: "0 0", borderRadius: 58, overflow: "hidden", background: "linear-gradient(180deg,#20135F,#0E0740)", padding: "70px 22px 0", boxSizing: "border-box" }}><div style={{ ...label(32, C.cream) }}>{v.title}</div>{v.sub ? <div style={label(20, C.lav)}>{v.sub}</div> : null}
          <div style={{ marginTop: 34, display: "flex", flexDirection: "column", gap: 18 }}>{v.msgs.map((m, i) => { const a = ent(m.cue, base + 8 + i * 16); const prev = i ? ent(v.msgs[i - 1].cue, base + 8 + (i - 1) * 16) : 4;
            if (f < a) return !first && f >= prev + 8 ? <div key={i} style={{ alignSelf: m.me ? "flex-end" : "flex-start", padding: "18px 22px", borderRadius: 28, background: m.me ? "#7B5CFF" : "#fff", display: "flex", gap: 9 }}>{[0, 1, 2].map((d) => <div key={d} style={{ width: 15, height: 15, borderRadius: 9, background: m.me ? "#fff" : "#7B5CFF", transform: `translateY(${-7 * Math.max(0, Math.sin(f / 4 - d * 0.8))}px)` }} />)}</div> : null;
            return <div key={i} style={{ alignSelf: m.me ? "flex-end" : "flex-start", maxWidth: 350, padding: "14px 22px 17px", borderRadius: m.me ? "28px 28px 8px 28px" : "28px 28px 28px 8px", background: m.me ? "#7B5CFF" : "#fff", ...label(31, m.me ? "#fff" : "#1A1050"), transform: `scale(${sp(f, a, 240, 13)})`, transformOrigin: m.me ? "100% 100%" : "0 100%" }}>{m.text}</div>; })}</div></div></div></World>);
      break;
    }
  }
  const react = p?.react ? at(p.react.cue, 20) : 1e9, sn = p ? (f >= react ? spriteOf(p.who, p.react?.pose ?? p.pose, p.react?.mood ?? "shock") : spriteOf(p.who, p.pose, p.mood)) : "", side = p ? ((p.x ?? 700) > 540 ? 800 : 280) : 0;
  const exact = hl.length > 2 ? 130 : 170;
  return (
    <AbsoluteFill>
      <Cam z={keys(f, [[-8, first ? 1.06 : 1.02], [dur, 1.09]]) + punches.reduce((a, q) => a + 0.05 * Math.max(0, 1 - Math.abs(f - q - 4) / 8), 0)} shake={b.stamp ? [{ at: at(b.stamp.cue, 20) + 3, amp: 12 }] : []}>
        <Backdrop set={b.set} />
        {node}
        {p ? <><Shadow x={side} y={1446} w={260} /><L n={sn} fr={[side, 1446 - 212 + (1 - sp(f, first ? -30 : 2, 140, 14)) * 600]} fw={416} r={osc(f, 50, 1.4)} s={1 + 0.06 * sp(f, react, 260, 9) * (1 - lin(f, react + 6, react + 16))} /><Puff at={react} x={side} y={1440} r={150} /></> : null}
        {b.stamp ? <Stamp x={v?.type === "news" ? 620 : 540} y={v?.type === "news" ? 1394 : v?.type === "switch" && !p ? 1376 : p ? 1120 : Math.min(1330, b.stamp.y ?? 1200)} at={at(b.stamp.cue, 20)} size={Math.min(b.stamp.size ?? 96, 104)} c={col(b.stamp.color, C.red)} r={b.stamp.rot ?? -7}>{b.stamp.text.toUpperCase()}</Stamp> : null}
        <Dust n={22} seed={b.id} />
      </Cam>
      <Finish />
      {b.maanLo ? <Pill x={540} y={234} size={34} at={first ? -99 : 0}>Maan lo · example</Pill> : null}
      {hl.length ? <Title first={first} lines={hl} size={exact} top={b.maanLo ? 282 : 236} /> : null}
    </AbsoluteFill>
  );
};

const ENTER: Enter[] = ["cut", "zoom", "whip", "zoom", "down", "zoom", "whipL", "zoom"];
export const buildNews = (script: FlashScript, timing: FlashProps["timing"]) => {
  const tl: TL = createTimeline(timing), beats = beatsOf(script), scenes: Record<string, { c: React.FC; enter?: Enter }> = {}, hits: Hit[] = [];
  const cue = (id: string) => (k: string | undefined, fb: number, nth = 1) => { if (!k) return fb; try { return tl.cue(id, k, nth); } catch { return fb; } };
  const cover: React.ReactNode = (
    <Freeze frame={20}><div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transformOrigin: "0 0", transform: `scale(${244 / 1080})` }}><SceneCtx.Provider value={{ id: beats[0].id, lead: 0, dur: tl.sceneFrames(beats[0].id).dur }}><BeatScene b={beats[0]} first at={cue(beats[0].id)} /></SceneCtx.Provider></div></Freeze>
  );
  beats.forEach((b, i) => {
    const at = cue(b.id), v = b.visual, first = i === 0, add = (a: number, s: string, vol: number) => hits.push({ at: Math.max(0, Math.round(a)), scene: b.id, s, v: vol });
    if (v?.type === "cta") {
      const send = twoLines(v.send);
      scenes[b.id] = { enter: "zoom", c: makeEnd({ title: send.map((t, k) => ({ t: k === send.length - 1 ? `*${t}*` : t, at: -5 + k * 5 })), friend: `common/${b.person?.who === "priya" ? "pr" : "ro"}_wave`, name: b.person?.who === "priya" ? "Priya" : "Rohit", thumb: "news", cover, reply: "Kaam ki cheez hai!", roz: "roz ek D2C update", row: ["c03", "c01", "c02"] }) };
      const s = at(v.sendCue ?? "bhejo", 4), fo = at(v.followCue ?? "follow", s + 30); add(s - 6, "c_send", 0.4); add(s + 30, "c_msg", 0.34); add(fo + 13, "key", 0.5); add(fo + 15, "c_coins", 0.17);
      return;
    }
    scenes[b.id] = { enter: ENTER[i % ENTER.length], c: () => <BeatScene b={b} first={first} at={at} /> };
    add(first ? 0 : -5, first ? "bass" : "swish", first ? 0.4 : 0.26);
    const e = (k: string | undefined, fb: number, nth = 1) => (first ? at(k, 6 + fb, nth) : at(k, fb, nth));
    if (v) switch (v.type) {
      case "big": add(e(v.cue, 4), "c_win", 0.3); break;
      case "news": add(e(v.cue, 2), "c_bell", 0.28); break;
      case "math": v.rows.forEach((r, k) => add(e(r.cue, 6 + k * 12), "c_land", 0.36)); v.total && add(e(v.total.cue, 40), "c_cash", 0.34); break;
      case "bars": v.bars.forEach((r, k) => add(e(r.cue, 2 + k * 12), "swish", 0.26)); break;
      case "list": v.items.forEach((r, k) => add(e(r.cue, 6 + k * 14, r.nth ?? 1), v.tone === "bad" ? "error" : "check", 0.26)); break;
      case "vs": add(e(v.left.cue, 2), "c_land", 0.36); add(e(v.right.cue, 14), "c_land", 0.36); break;
      case "price": add(at(v.cue, 20), "c_cash", 0.36); break;
      case "grid": add(at(v.cue, 6), "c_hop", 0.24); add(at(v.cue, 6) + 10, "c_nope", 0.2); break;
      case "switch": v.cue !== "never" && add(at(v.cue, 16), "key", 0.5); break;
      case "quote": add(e(v.cue, 2), "stamp", 0.3); break;
      case "chips": v.items.forEach((r, k) => add(e(r.cue, 6 + k * 8), "pop", 0.28)); break;
      case "chat": v.msgs.forEach((m, k) => add(e(m.cue, 10 + k * 16), "c_msg", 0.3)); break;
    }
    if (b.stamp) add(at(b.stamp.cue, 20), "stamp", 0.4);
  });
  return makeCineReel({ id: script.id, no: "0", tag: script.tag.toUpperCase(), timing, scenes, hits });
};
export const NewsReel: React.FC<FlashProps> = ({ script, timing }) => { const { Reel } = useMemo(() => buildNews(script, timing), [script, timing]); return <Reel />; };
void fall; void ei;
