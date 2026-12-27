// "Film" look for the Gita reels (Story 45+): real moving clips (Google Veo via VeoForge), full screen,
// with clean cinema titles. 24 fps like the clips. All sound is mixed outside Remotion (scripts/film_mix.py).
import React from "react";
import { AbsoluteFill, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { clamp, ease } from "../components/kit";

export const FPS = 24;
export const s2f = (s: number) => Math.round(s * FPS);

export const CREAM = "#fbf1dc";
export const GOLD = "#f6bd4f";
export const RED = "#e2483a";
const DISPLAY = "Anton, Oswald, sans-serif";
const HINDI = "Mukta, sans-serif";
const SANS = "TiroSanskrit, Mukta, serif";
const SMALL = "Inter, Mukta, sans-serif";

/* ---------- one clip, full screen ---------- */
export type Shot = {
  id: string;
  src: string; // inside public/
  at: number; // seconds in the reel
  dur: number; // seconds on screen
  from?: number; // seconds into the clip
  rate?: number;
  zoom?: [number, number];
  origin?: string;
  grade?: string;
  shake?: number;
};
export const ShotView: React.FC<{ s: Shot }> = ({ s }) => {
  const f = useCurrentFrame();
  const d = s2f(s.dur);
  const z = interpolate(f, [0, d], s.zoom ?? [1, 1.03], clamp);
  const k = s.shake ?? 0;
  const x = k ? Math.sin(f * 1.7) * k + Math.sin(f * 2.9) * k * 0.6 : 0;
  const y = k ? Math.cos(f * 2.1) * k * 0.8 : 0;
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#000" }}>
      <OffthreadVideo
        src={staticFile(s.src)}
        muted
        trimBefore={s2f(s.from ?? 0)}
        playbackRate={s.rate ?? 1}
        style={{ width: 1080, height: 1920, objectFit: "cover", transform: `translate(${x}px, ${y}px) scale(${z})`, transformOrigin: s.origin ?? "50% 45%", filter: s.grade }}
      />
    </AbsoluteFill>
  );
};
export const Shots: React.FC<{ shots: Shot[] }> = ({ shots }) => (
  <>
    {shots.map((s) => (
      <Sequence key={s.id} name={s.id} from={s2f(s.at)} durationInFrames={s2f(s.at + s.dur) - s2f(s.at)}>
        <ShotView s={s} />
      </Sequence>
    ))}
  </>
);

/** Shows children from `at` to `out` (seconds in the reel). */
export const On: React.FC<{ at: number; out: number; children: React.ReactNode; name?: string }> = ({ at, out, children, name }) => (
  <Sequence from={s2f(at)} durationInFrames={Math.max(1, s2f(out) - s2f(at))} layout="none" name={name}>
    {children}
  </Sequence>
);

/* ---------- soft dark gradients so text stays readable ---------- */
export const Shade: React.FC<{ len: number; top?: number; bottom?: number; hTop?: number; hBottom?: number }> = ({ len, top = 0.6, bottom = 0, hTop = 820, hBottom = 900 }) => {
  const f = useCurrentFrame();
  const n = s2f(len);
  const o = ease(f, 0, 6) * (1 - ease(f, n - 6, n));
  return (
    <AbsoluteFill style={{ opacity: o }}>
      {top > 0 && <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: hTop, background: `linear-gradient(rgba(6,4,2,${top}), rgba(6,4,2,${top * 0.72}) 45%, rgba(6,4,2,0))` }} />}
      {bottom > 0 && <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: hBottom, background: `linear-gradient(rgba(6,4,2,0), rgba(6,4,2,${bottom * 0.75}) 45%, rgba(6,4,2,${bottom}))` }} />}
    </AbsoluteFill>
  );
};

/* ---------- big title, words rise out of a mask ---------- */
export type TLine = { t: string; c?: string; size?: number };
export const Title: React.FC<{ lines: TLine[]; len: number; top?: number; size?: number; instant?: boolean; gap?: number }> = ({ lines, len, top = 236, size = 150, instant, gap = 2 }) => {
  const f = useCurrentFrame();
  const n = s2f(len);
  const out = 1 - ease(f, n - 6, n - 1, "in");
  let k = 0;
  return (
    <div style={{ position: "absolute", left: 66, right: 56, top, opacity: out, filter: "drop-shadow(0 3px 2px rgba(0,0,0,0.55)) drop-shadow(0 6px 18px rgba(0,0,0,0.6))" }}>
      {lines.map((ln, li) => {
        const sz = ln.size ?? size;
        return (
          <div key={li} style={{ display: "flex", flexWrap: "wrap", columnGap: sz * 0.2, lineHeight: 1.0, marginBottom: sz * 0.04 }}>
            {ln.t.split(" ").map((w, wi) => {
              const d = instant ? -20 : k++ * gap;
              const p = ease(f, d, d + 9);
              return (
                <span key={wi} style={{ display: "inline-block", overflow: "hidden", padding: `${sz * 0.05}px ${sz * 0.03}px ${sz * 0.03}px 0`, marginTop: -sz * 0.05 }}>
                  <span style={{ display: "inline-block", fontFamily: DISPLAY, fontSize: sz, color: ln.c ?? CREAM, textTransform: "uppercase", letterSpacing: 1.5, transform: `translateY(${(1 - p) * 105}%)` }}>{w}</span>
                </span>
              );
            })}
          </div>
        );
      })}
    </div>
  );
};

/* ---------- Sanskrit verse: gold, centred, one half-line at a time ---------- */
export const Verse: React.FC<{ lines: { t: string; at: number }[]; refx: string; len: number; y?: number; size?: number }> = ({ lines, refx, len, y = 1180, size = 92 }) => {
  const f = useCurrentFrame();
  const n = s2f(len);
  const out = 1 - ease(f, n - 7, n - 1, "in");
  return (
    <div style={{ position: "absolute", left: 40, right: 40, top: y, textAlign: "center", opacity: out }}>
      {lines.map((l, i) => {
        const a = s2f(l.at);
        const p = ease(f, a, a + 16);
        return (
          <div key={i} style={{ fontFamily: SANS, fontSize: size, lineHeight: 1.36, color: GOLD, opacity: p, filter: `blur(${(1 - p) * 10}px)`, transform: `translateY(${(1 - p) * 16}px)`, textShadow: "0 3px 18px rgba(0,0,0,0.9), 0 0 46px rgba(246,189,79,0.45)" }}>{l.t}</div>
        );
      })}
      <div style={{ margin: "20px auto 0", width: 120 * ease(f, 6, 26), height: 3, background: GOLD, opacity: 0.85 }} />
      <div style={{ marginTop: 12, fontFamily: HINDI, fontWeight: 700, fontSize: 38, letterSpacing: 1, color: CREAM, opacity: ease(f, 8, 22), textShadow: "0 2px 12px rgba(0,0,0,0.9)" }}>{refx}</div>
    </div>
  );
};

/* ---------- numbered sign (1 of 8) with a filling counter ---------- */
export const Sign: React.FC<{ n: number; of: number; text: string; len: number; y?: number }> = ({ n, of, text, len, y = 1318 }) => {
  const f = useCurrentFrame();
  const L = s2f(len);
  const p = ease(f, 0, 7);
  const out = 1 - ease(f, L - 4, L, "in");
  const pop = 1 + 0.16 * Math.sin(Math.PI * ease(f, 0, 9));
  return (
    <div style={{ position: "absolute", left: 62, right: 130, top: y, opacity: out }}>
      <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
        <div style={{ fontFamily: DISPLAY, fontSize: 214, lineHeight: 0.92, color: GOLD, transform: `scale(${pop})`, transformOrigin: "0% 100%", opacity: p, textShadow: "0 5px 24px rgba(0,0,0,0.8)" }}>{n}</div>
        <div style={{ overflow: "hidden", paddingRight: 14 }}>
          <div style={{ fontFamily: HINDI, fontWeight: 800, fontSize: 92, lineHeight: 1.12, color: CREAM, transform: `translateX(${(1 - p) * -60}px)`, opacity: p, textShadow: "0 4px 22px rgba(0,0,0,0.9), 0 2px 0 rgba(0,0,0,0.5)" }}>{text}</div>
        </div>
      </div>
      <div style={{ display: "flex", gap: 10, marginTop: 24 }}>
        {Array.from({ length: of }).map((_, i) => {
          const on = i < n - 1 ? 1 : i === n - 1 ? ease(f, 2, 12) : 0;
          return (
            <div key={i} style={{ flex: 1, height: 9, borderRadius: 5, background: "rgba(255,255,255,0.28)", overflow: "hidden" }}>
              <div style={{ width: `${on * 100}%`, height: "100%", background: GOLD }} />
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ---------- same sign, but the counter is a row of real cowrie shells (the king is counting) ---------- */
export const ShellSign: React.FC<{ n: number; of: number; text: string; len: number; y?: number }> = ({ n, of, text, len, y = 1300 }) => {
  const f = useCurrentFrame();
  const L = s2f(len);
  const p = ease(f, 0, 6);
  const out = 1 - ease(f, L - 3, L, "in");
  const pop = 1 + 0.16 * Math.sin(Math.PI * ease(f, 0, 9));
  return (
    <div style={{ position: "absolute", left: 62, right: 130, top: y }}>
      <div style={{ display: "flex", alignItems: "center", gap: 30, opacity: out }}>
        <div style={{ fontFamily: DISPLAY, fontSize: 200, lineHeight: 0.92, color: GOLD, transform: `scale(${pop})`, transformOrigin: "0% 100%", opacity: p, textShadow: "0 5px 24px rgba(0,0,0,0.8)" }}>{n}</div>
        <div style={{ overflow: "hidden", paddingRight: 14 }}>
          <div style={{ fontFamily: HINDI, fontWeight: 800, fontSize: 92, lineHeight: 1.12, color: CREAM, transform: `translateX(${(1 - p) * -60}px)`, opacity: p, textShadow: "0 4px 22px rgba(0,0,0,0.9), 0 2px 0 rgba(0,0,0,0.5)" }}>{text}</div>
        </div>
      </div>
      <div style={{ display: "flex", gap: 12, marginTop: 22 }}>
        {Array.from({ length: of }).map((_, i) => {
          const now = i === n - 1;
          const on = i < n - 1 ? 1 : now ? ease(f, 0, 5) : 0;
          const drop = now ? (1 - ease(f, 0, 5, "in")) * -34 : 0;
          return (
            <div key={i} style={{ position: "relative", width: 98, height: 69 }}>
              <Img src={staticFile("film/common/shell.png")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", filter: "brightness(0.34) saturate(0.35)", opacity: 0.6 }} />
              <Img src={staticFile("film/common/shell.png")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: on, transform: `translateY(${drop}px) scale(${now ? 1 + 0.22 * (1 - ease(f, 3, 10)) : 1})`, filter: "drop-shadow(0 5px 7px rgba(0,0,0,0.8))" }} />
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ---------- film subtitle: who speaks (gold) + the line ---------- */
export const Say: React.FC<{ who?: string; text: string; len: number; y?: number; size?: number; gold?: boolean }> = ({ who, text, len, y = 1392, size = 74, gold }) => {
  const f = useCurrentFrame();
  const n = s2f(len);
  const p = ease(f, 0, 5);
  const out = 1 - ease(f, n - 4, n - 1, "in");
  return (
    <div style={{ position: "absolute", left: 70, right: 70, top: y, textAlign: "center", opacity: p * out, transform: `translateY(${(1 - p) * 14}px)` }}>
      {who && <div style={{ fontFamily: HINDI, fontWeight: 700, fontSize: 46, letterSpacing: 2, color: GOLD, marginBottom: 0, textShadow: "0 2px 12px rgba(0,0,0,0.95)" }}>{who}</div>}
      <div style={{ fontFamily: HINDI, fontWeight: 800, fontSize: size, lineHeight: 1.2, color: gold ? GOLD : CREAM, whiteSpace: "pre-line", textShadow: "0 3px 6px rgba(0,0,0,0.9), 0 4px 26px rgba(0,0,0,0.95)" }}>{text}</div>
    </div>
  );
};

/* ---------- one spoken line shown big ---------- */
export const Quote: React.FC<{ text: string; refx?: string; len: number; y?: number; size?: number }> = ({ text, refx, len, y = 1360, size = 150 }) => {
  const f = useCurrentFrame();
  const n = s2f(len);
  const p = ease(f, 0, 9);
  const out = 1 - ease(f, n - 7, n - 1, "in");
  return (
    <div style={{ position: "absolute", left: 40, right: 40, top: y, textAlign: "center", opacity: p * out }}>
      <div style={{ whiteSpace: "pre-line", fontFamily: HINDI, fontWeight: 800, fontSize: size, lineHeight: 1.1, color: GOLD, letterSpacing: interpolate(f, [0, n], [0, 6], clamp), filter: `blur(${(1 - p) * 8}px)`, textShadow: "0 4px 26px rgba(0,0,0,0.9), 0 0 60px rgba(246,189,79,0.4)" }}>{text}</div>
      {refx && <div style={{ marginTop: 8, fontFamily: HINDI, fontWeight: 700, fontSize: 36, color: CREAM, opacity: ease(f, 8, 20), textShadow: "0 2px 12px rgba(0,0,0,0.95)" }}>{refx}</div>}
    </div>
  );
};

/* ---------- call-to-action line: small label + big text ---------- */
export const Ask: React.FC<{ kicker: string; text: string; len: number; y?: number; gold?: boolean; size?: number }> = ({ kicker, text, len, y = 1300, gold, size = 84 }) => {
  const f = useCurrentFrame();
  const n = s2f(len);
  const p = ease(f, 0, 8);
  const out = 1 - ease(f, n - 6, n - 1, "in");
  return (
    <div style={{ position: "absolute", left: 66, right: 130, top: y, opacity: out }}>
      <div style={{ display: "inline-block", fontFamily: DISPLAY, fontSize: 44, letterSpacing: 3, color: "#1a1206", background: GOLD, padding: "4px 20px 8px", transform: `scaleX(${p})`, transformOrigin: "0% 50%", textTransform: "uppercase" }}>{kicker}</div>
      <div style={{ overflow: "hidden", marginTop: 14, paddingBottom: 10 }}>
        <div style={{ fontFamily: /[\u0900-\u097F]/.test(text) ? HINDI : SMALL, fontWeight: 800, fontSize: size, lineHeight: 1.16, color: gold ? GOLD : CREAM, transform: `translateY(${(1 - ease(f, 3, 13)) * 100}%)`, textShadow: "0 4px 22px rgba(0,0,0,0.95), 0 2px 0 rgba(0,0,0,0.5)", whiteSpace: "pre-line" }}>{text}</div>
      </div>
    </div>
  );
};

/* ---------- small series tag, always on ---------- */
export const TagShade: React.FC = () => <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 330, background: "linear-gradient(rgba(6,4,2,0.5), rgba(6,4,2,0.34) 50%, rgba(6,4,2,0))" }} />;
export const Tag: React.FC<{ n: string }> = ({ n }) => (
  <div style={{ position: "absolute", left: 68, top: 168, fontFamily: SMALL, fontWeight: 700, fontSize: 27, letterSpacing: 5, color: CREAM, opacity: 0.92, textShadow: "0 2px 10px rgba(0,0,0,0.9)" }}>
    GITA SHLOK SERIES <span style={{ color: GOLD }}>· {n}</span>
  </div>
);

/* ---------- light film finish ---------- */
export const FilmFinish: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents: "none", background: "radial-gradient(ellipse 85% 70% at 50% 48%, rgba(0,0,0,0) 60%, rgba(8,5,2,0.42) 100%)" }} />
);
