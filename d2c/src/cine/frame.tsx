// Shared frame for the clay-cinema reels: scene order, camera-style cuts, voice, sound effects, series tag, captions,
// film finish, and the "send it to that friend → follow" ending that every reel shares.
import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { createTimeline, type Timing } from "../lib/timeline";
import { C, Cam, Captions, Coin, Cue, Dust, FPS, Glow, H, L, Rays, SceneCtx, TLCtx, TL, Title, TitleLine, W, ei, eo, ez, lin, osc, pic, resolveCue, sp, useF, useQ, World, box } from "./kit";

export type Hit = { at: Cue; s: string; v?: number; scene?: string; dur?: number };
export type Enter = "cut" | "fade" | "whip" | "whipL" | "zoom" | "down" | "up";
export type CineSpec = {
  id: string; no: string; timing: Timing; tag?: string; // tag replaces "BRAND KA RAAZ #n"
  scenes: Record<string, { c: React.FC; enter?: Enter; caps?: boolean }>;
  hits: Hit[]; // `at` cues carry their beat ("b2:sasta"); plain numbers need `scene`
  beds?: { s: string; from: string; to?: string; v: number }[]; // ambience from scene → to scene
};

const LEAD = 7;
const FX = 0.72; // all effects sit under the voice (checked: voice is about 11 dB above music + effects)
const enterStyle = (kind: Enter, t: number): React.CSSProperties => {
  const p = 1 - (1 - t) ** 3;
  switch (kind) {
    case "whip": return { transform: `translateX(${(1 - p) * W}px)` };
    case "whipL": return { transform: `translateX(${-(1 - p) * W}px)` };
    case "down": return { transform: `translateY(${(1 - p) * H}px)` };
    case "up": return { transform: `translateY(${-(1 - p) * H}px)` };
    case "zoom": return { opacity: Math.min(1, t * 1.6), transform: `scale(${1.35 - 0.35 * p})` };
    case "fade": return { opacity: t };
    default: return { opacity: t >= 1 ? 1 : 0 };
  }
};
const leaveStyle = (kind: Enter, t: number): React.CSSProperties => {
  const p = 1 - (1 - t) ** 3;
  switch (kind) {
    case "whip": return { transform: `translateX(${-p * W * 0.7}px)` };
    case "whipL": return { transform: `translateX(${p * W * 0.7}px)` };
    case "down": return { transform: `translateY(${-p * H * 0.7}px)` };
    case "up": return { transform: `translateY(${p * H * 0.7}px)` };
    case "zoom": return { transform: `scale(${1 + 0.5 * t * t})`, opacity: 1 - t * 0.6 };
    default: return {};
  }
};

const Shell: React.FC<{ dur: number; lead: number; tail: number; enter: Enter; leave: Enter; children: React.ReactNode }> = ({ dur, lead, tail, enter, leave, children }) => {
  const f = useCurrentFrame();
  const a = lead > 0 && f < lead ? enterStyle(enter, (f + 1) / lead) : {};
  const outAt = lead + dur - LEAD;
  const b = tail > 0 && f >= outAt ? leaveStyle(leave, Math.min(1, (f - outAt + 1) / LEAD)) : {};
  return <AbsoluteFill style={{ background: C.ink, overflow: "hidden", ...a, ...b }}>{children}</AbsoluteFill>;
};

const SeriesTag: React.FC<{ no: string; tag?: string }> = ({ no, tag }) => (
  <div style={{ position: "absolute", top: 138, left: 0, width: W, textAlign: "center" }}>
    <span style={{ display: "inline-block", padding: "9px 24px 10px", borderRadius: 40, background: "rgba(8,4,32,.66)", border: "2px solid rgba(255,201,60,.75)", fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 27, letterSpacing: 5, color: C.cream }}>
      {tag ?? <>BRAND KA RAAZ <span style={{ color: C.gold }}>#{Number(no)}</span></>}
    </span>
  </div>
);
const Finish: React.FC = () => (
  <>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 78% 62% at 50% 47%, transparent 52%, rgba(4,1,20,.62) 100%)" }} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(5,2,24,.62) 0%, rgba(5,2,24,.20) 24%, transparent 34%, transparent 74%, rgba(5,2,24,.50) 88%, rgba(5,2,24,.80) 100%)" }} />
  </>
);
export { Finish };

export const makeCineReel = (spec: CineSpec) => {
  const tl = createTimeline(spec.timing);
  const ids = spec.timing.scenes.map((s) => s.id);
  const hitFrames = spec.hits.map((h) => {
    const beat = typeof h.at === "string" ? h.at.slice(0, 2) : (h.scene ?? "b1");
    return { ...h, frame: Math.max(0, tl.sceneFrames(beat).from + resolveCue(tl, h.at)) };
  });
  const Reel: React.FC = () => (
    <TLCtx.Provider value={tl}>
      <AbsoluteFill style={{ background: C.ink }}>
        {ids.map((id, i) => {
          const { from, dur } = tl.sceneFrames(id);
          const sc = spec.scenes[id], next = spec.scenes[ids[i + 1]];
          const lead = i === 0 ? 0 : LEAD, tail = next ? 1 : 0;
          return (
            <Sequence key={id} from={from - lead} durationInFrames={dur + lead + (next ? 0 : 6)} name={id}>{/* the last scene runs a little longer, so rounding never leaves a dark last frame */}
              <SceneCtx.Provider value={{ id, lead, dur }}>
                <Shell dur={dur} lead={lead} tail={tail} enter={sc.enter ?? "zoom"} leave={next?.enter ?? "zoom"}>
                  <sc.c />
                </Shell>
                {sc.caps === false ? null : <Captions />}
              </SceneCtx.Provider>
            </Sequence>
          );
        })}
        <SeriesTag no={spec.no} tag={spec.tag} />
        {spec.timing.scenes.map((s) => s.audio ? (
          <Sequence key={"v" + s.id} from={tl.sceneFrames(s.id).from} name={"voice " + s.id}><Audio src={staticFile(s.audio)} volume={1} /></Sequence>
        ) : null)}
        {hitFrames.map((h, i) => (
          <Sequence key={"h" + i} from={h.frame} durationInFrames={h.dur ?? 90} name={h.s}><Audio src={staticFile(`sfx/${h.s}.wav`)} volume={(h.v ?? 0.4) * FX} /></Sequence>
        ))}
        {(spec.beds ?? []).map((b, i) => {
          const a = tl.sceneFrames(b.from).from, z = b.to ? tl.sceneFrames(b.to) : tl.sceneFrames(b.from), len = z.from + z.dur - a;
          return <Sequence key={"b" + i} from={a} durationInFrames={len} name={b.s}><Audio src={staticFile(`sfx/${b.s}.wav`)} loop volume={(f) => b.v * lin(f, 0, 12) * (1 - lin(f, len - 14, len))} /></Sequence>;
        })}
      </AbsoluteFill>
    </TLCtx.Provider>
  );
  return { Reel, totalFrames: tl.totalFrames, tl };
};

// other reels of the series shown on the page profile at the end
// covers in the profile at the end: reels that are posted just before or after this one (order: c03 c01 c02 c04 c05 … c10)
const NEXT: Record<string, string[]> = { c03: ["c01", "c02", "c04"], c01: ["c03", "c02", "c04"], c02: ["c01", "c03", "c04"], c04: ["c01", "c02", "c05"], c05: ["c02", "c01", "c04"], c06: ["c05", "c01", "c04"], c07: ["c05", "c06", "c01"], c08: ["c07", "c05", "c02"], c09: ["c08", "c07", "c01"], c10: ["c09", "c07", "c06"], c11: ["c03", "c01", "c08"], c12: ["c11", "c02", "c04"] };
// ---------- the ending every reel shares ----------
/** Phone chat: this reel is sent to "that friend", who answers "Ye toh main hoon!", then the page profile with Follow. */
export const makeEnd = (o: { title: TitleLine[]; friend: string; name: string; reply?: string; thumb: string; fx?: number; head?: number; cover?: React.ReactNode; roz?: string; row?: string[] }): React.FC => () => {
  const f = useF(), q = useQ();
  const send = q("b6:bhejo"), fol = q("b6:follow"), roz = q("b6:roz"), reply = Math.min(send + 34, fol - 24);
  const up = sp(f, -4, 90, 14), prof = ez(f, fol - 9, fol + 2), press = fol + 13;
  const fly = eo(f, send - 7, send + 8), tap = f >= press && f < press + 6 ? 0.93 : 1, on = f >= press + 3;
  const sway = osc(f, 110, 1);
  const px = 540 - 178 * (1 - prof), pw = 777, ph = 1431; // the phone picture is 760×1400; at this size its body is 510 px wide
  const py = 1010 + (1 - up) * 900;
  const scr = { w: 454, h: 959 }; // screen inside the phone, px on the final frame
  return (
    <AbsoluteFill>
      <Cam z={1.04 + 0.03 * lin(f, 0, 200)} x={osc(f, 260, 6)}>
        <L n="common/endset" d={0.6} />
        <Glow x={px} y={980} r={760} c={C.purple} o={0.42} />
        <Rays x={540} y={960} r={1000} c="#8E6BFF" o={0.16 + 0.12 * prof} />
        <Dust n={26} seed="end" c={C.lav} />
        <L n={o.friend} at={[816 + (o.fx ?? 0) + prof * 520, 1090 + (1 - sp(f, 2, 110, 13)) * 800]} w={450} r={sway * 1.2} org="50% 100%" s={1 + 0.05 * sp(f, reply, 240, 9) * (1 - lin(f, reply + 6, reply + 20))} />
        <World>
          <div style={{ position: "absolute", left: px - pw / 2, top: py - ph / 2, width: pw, height: ph, transform: `rotate(${-3 * (1 - prof) + sway * 0.5}deg)` }}>
            <Img src={pic("common/phone")} style={{ position: "absolute", ...frameOf("common/phone", pw) }} />
            <div style={{ position: "absolute", left: (pw - scr.w) / 2, top: (ph - scr.h) / 2, width: scr.w, height: scr.h, borderRadius: 58, overflow: "hidden", background: "linear-gradient(180deg,#1F1360,#120944)", fontFamily: "Poppins, sans-serif" }}>
              {/* chat */}
              <AbsoluteFill style={{ width: scr.w, height: scr.h, opacity: 1 - prof, transform: `translateX(${-prof * 160}px)` }}>
                <div style={{ position: "absolute", top: 58, left: 0, right: 0, height: 92, background: "rgba(109,74,253,.34)", display: "flex", alignItems: "center", gap: 16, paddingLeft: 24 }}>
                  <div style={{ width: 66, height: 66, borderRadius: 40, overflow: "hidden", background: C.gold, position: "relative" }}><Img src={pic(o.friend)} style={headCrop(o.friend, o.head)} /></div>
                  <div><div style={{ color: "#fff", fontWeight: 700, fontSize: 30, lineHeight: 1.15 }}>{o.name}</div><div style={{ color: C.green, fontWeight: 500, fontSize: 19 }}>online</div></div>
                </div>
                <div style={{ position: "absolute", right: 22, top: 186 + (1 - fly) * 760, width: 262, padding: 9, borderRadius: 28, background: C.purple, opacity: f < send - 7 ? 0 : 1, transform: `rotate(${(1 - fly) * 14}deg) scale(${0.7 + 0.3 * fly})`, boxShadow: "0 12px 34px rgba(3,0,20,.5)" }}>
                  <div style={{ position: "relative", borderRadius: 21, overflow: "hidden", height: 404 }}>
                    {o.cover ?? <Img src={pic(o.thumb)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />}
                    <svg width={84} height={84} viewBox="0 0 84 84" style={{ position: "absolute", left: 81, top: 160 }}><circle cx={42} cy={42} r={40} fill="rgba(8,4,32,.62)" /><path d="M33 26 L60 42 L33 58 Z" fill="#fff" /></svg>
                  </div>
                  <div style={{ textAlign: "right", color: C.lav, fontSize: 17, fontWeight: 500, padding: "4px 8px 0" }}>{f > send + 14 ? "Seen" : "Sent"}</div>
                </div>
                {f >= reply ? (
                  <div style={{ position: "absolute", left: 22, top: 672, maxWidth: 380, padding: "15px 24px 17px", borderRadius: "28px 28px 28px 8px", background: "#fff", color: "#1A1050", fontWeight: 700, fontSize: 33, lineHeight: 1.2, transformOrigin: "0% 100%", transform: `scale(${sp(f, reply, 260, 13)})` }}>{o.reply ?? "Arre, ye toh main hoon!"}</div>
                ) : null}
                <div style={{ position: "absolute", left: 22, right: 22, bottom: 40, height: 66, borderRadius: 40, background: "rgba(255,255,255,.10)", color: "rgba(255,255,255,.45)", fontSize: 24, lineHeight: "66px", paddingLeft: 28 }}>Message…</div>
              </AbsoluteFill>
              {/* profile */}
              <AbsoluteFill style={{ width: scr.w, height: scr.h, opacity: prof, transform: `translateX(${(1 - prof) * 200}px)`, alignItems: "center" }}>
                <div style={{ marginTop: 92, width: 210, height: 210, borderRadius: 120, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 0 0 8px ${C.purple}, 0 0 60px ${C.purple}` }}><Img src={staticFile("img/logo.png")} style={{ width: 164 }} /></div>
                <div style={{ marginTop: 30, color: "#fff", fontWeight: 700, fontSize: 43 }}>d2cfounders</div>
                <div style={{ marginTop: 2, color: C.lav, fontWeight: 500, fontSize: 24, textAlign: "center" }}>Brands ki asli kahani, roz</div>
                <div style={{ marginTop: 30, width: 372, height: 96, borderRadius: 26, background: on ? "rgba(255,255,255,.14)" : C.purple, color: "#fff", fontWeight: 700, fontSize: 40, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${tap * (1 + (on ? 0 : 0.03 * osc(f, 16)))})`, boxShadow: on ? "none" : `0 0 50px ${C.purple}` }}>{on ? "Following" : "Follow"}</div>
                <div style={{ marginTop: 34, display: "flex", gap: 10 }}>{["#FF9F2E", "#6D4AFD", "#2FD08A"].map((c, i) => <div key={i} style={{ width: 132, height: 214, borderRadius: 14, overflow: "hidden", background: `linear-gradient(160deg, ${c}, #1A1050)`, transform: `translateY(${(1 - sp(f, fol + 2 + i * 4, 170, 14)) * 220}px)` }}>{(o.row ?? NEXT[o.thumb.slice(0, 3)])?.[i] ? <Img src={pic(`${(o.row ?? NEXT[o.thumb.slice(0, 3)])[i]}/thumb`)} style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : null}</div>)}</div>
              </AbsoluteFill>
            </div>
          </div>
        </World>
        <L n="common/hand" at={[px + 80 + (1 - ez(f, fol + 2, press)) * 420, py + 330 + (1 - ez(f, fol + 2, press)) * 700 + (tap < 1 ? -14 : 0)]} w={250} r={-18} o={f > fol ? 1 - lin(f, press + 14, press + 24) : 0} />
        {on ? [0, 1, 2, 3, 4, 5].map((i) => { const t = lin(f, press + 3, press + 30), a = -2.6 + i * 0.42; return <Coin key={i} at={[px + Math.cos(a) * 420 * eo(t, 0, 1), py + 40 + Math.sin(a) * 420 * eo(t, 0, 1) + 300 * t * t]} w={74} turn={t * 2 + i * 0.2} o={1 - ei(t, 0.6, 1)} />; }) : null}
      </Cam>
      <Finish />
      <Title lines={o.title} out={fol - 8} size={150} />
      <Title lines={[{ t: "*Follow* karo", at: "b6:follow-2" }, { t: o.roz ?? "roz ek brand ka raaz", at: roz }]} size={150} />
    </AbsoluteFill>
  );
};

/** Puts a cropped picture back at its place inside its own render frame scaled to `pw` wide. */
const frameOf = (n: string, pw: number): React.CSSProperties => { const b = box(n), k = pw / b.W; return { left: b.x * k, top: b.y * k, width: b.w * k, height: b.h * k }; };
/** Round avatar: zooms on the head of a standing friend picture (head = top ~36 % of the picture). */
const headCrop = (n: string, part = 0.40): React.CSSProperties => { const b = box(n), hh = b.h * part, k = 66 / hh; return { position: "absolute", width: b.w * k, height: b.h * k, left: 33 - (b.w * k) / 2, top: 0 }; };
