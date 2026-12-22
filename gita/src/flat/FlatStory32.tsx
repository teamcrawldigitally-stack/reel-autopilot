// Story 32 · The snooze button is tamas (Gita 14.8). Flat motion graphics.
import React from "react";
import { AbsoluteFill, random, useCurrentFrame } from "remotion";
import type { Timing } from "../lib/timeline";
import timingJson from "../reels/story32/timing.json";
import { GOLD, Label, Title, TopShade, useQ } from "../story/Story01";
import { C, Figure, Stars, lin, pop } from "./kit";
import { ChariotScene, CtaScene, Svg, makeFlatReel } from "./frame";

const timing = timingJson as unknown as Timing;

/* ---------- bedroom props ---------- */
const Room: React.FC<{ dawn?: number }> = ({ dawn = 0 }) => (
  <>
    <AbsoluteFill style={{ background: "linear-gradient(#1a1336, #2a1d50 60%, #322257)" }} />
    {dawn > 0 && <AbsoluteFill style={{ opacity: dawn, background: "linear-gradient(#f6c97a, #e9955c 60%, #b8664a)" }} />}
    <Svg>
      <rect x={640} y={640} width={320} height={380} rx={12} fill={dawn > 0.3 ? "#ffe2a0" : "#251a48"} />
      <rect x={795} y={640} width={10} height={380} fill="#1a1336" />
      <rect x={640} y={825} width={320} height={10} fill="#1a1336" />
      <rect x={0} y={1700} width={1080} height={220} fill="#140e2a" />
    </Svg>
    {dawn < 0.3 && <Stars n={14} maxY={600} />}
  </>
);
/** Bed with a sleeper; asleep = 1 lying down, 0 = sitting up gone (empty bed). */
const Bed: React.FC<{ sleeper?: boolean }> = ({ sleeper = true }) => {
  const f = useCurrentFrame();
  const breathe = Math.sin(f / 10) * 6;
  return (
    <g>
      <rect x={120} y={1380} width={840} height={70} rx={16} fill={C.wood} />
      <rect x={120} y={1300} width={40} height={360} rx={10} fill={C.wood} />
      <rect x={920} y={1380} width={40} height={280} rx={10} fill={C.wood} />
      <rect x={150} y={1330} width={790} height={60} rx={26} fill="#e9dcc4" />
      <ellipse cx={260} cy={1320} rx={90} ry={40} fill="#fff4df" />
      {sleeper && (
        <>
          <circle cx={280} cy={1290} r={46} fill={C.ink} />
          <path d={`M 320 1340 Q 360 ${1230 - breathe} 560 ${1250 - breathe} Q 800 ${1250 - breathe} 920 1340 Z`} fill="#5a4aa0" />
          <path d={`M 320 1340 Q 360 ${1230 - breathe} 560 ${1250 - breathe}`} stroke="#7a6ac0" strokeWidth={10} fill="none" />
        </>
      )}
    </g>
  );
};
const AlarmClock: React.FC<{ x: number; y: number; s?: number; ring?: boolean }> = ({ x, y, s = 1, ring }) => {
  const f = useCurrentFrame();
  const shake = ring ? Math.sin(f * 2.2) * 8 : 0;
  return (
    <g transform={`translate(${x} ${y}) rotate(${shake}) scale(${s})`}>
      <circle cx={-52} cy={-78} r={30} fill={C.red} />
      <circle cx={52} cy={-78} r={30} fill={C.red} />
      <line x1={-40} y1={70} x2={-60} y2={100} stroke={C.ink} strokeWidth={10} />
      <line x1={40} y1={70} x2={60} y2={100} stroke={C.ink} strokeWidth={10} />
      <circle r={90} fill={C.red} />
      <circle r={72} fill={C.cream} />
      <line x1={0} y1={0} x2={0} y2={-50} stroke={C.ink} strokeWidth={8} strokeLinecap="round" />
      <line x1={0} y1={0} x2={34} y2={10} stroke={C.ink} strokeWidth={8} strokeLinecap="round" />
      {ring && [0, 1, 2].map((k) => {
        const t = ((f + k * 6) % 18) / 18;
        return <g key={k} opacity={1 - t}><path d={`M ${-120 - t * 40} -40 q -20 40 0 80`} stroke={C.gold} strokeWidth={8} fill="none" /><path d={`M ${120 + t * 40} -40 q 20 40 0 80`} stroke={C.gold} strokeWidth={8} fill="none" /></g>;
      })}
    </g>
  );
};
const Zzz: React.FC<{ x: number; y: number; on: boolean }> = ({ x, y, on }) => {
  const f = useCurrentFrame();
  if (!on) return null;
  return (
    <g>
      {[0, 1, 2].map((k) => {
        const t = ((f + k * 20) % 60) / 60;
        return <text key={k} x={x + t * 80 + k * 20} y={y - t * 160} fontFamily="Anton" fontSize={50 + k * 14} fill={C.cream} opacity={Math.sin(t * Math.PI)}>Z</text>;
      })}
    </g>
  );
};
/** Dark tamas fog drifting in. */
const Fog: React.FC<{ k: number }> = ({ k }) => {
  const f = useCurrentFrame();
  return (
    <Svg>
      {Array.from({ length: 9 }).map((_, i) => {
        const r = (s: string) => random("fog" + i + s);
        const x = (r("x") * 1300 + f * (0.6 + r("v"))) % 1400 - 160;
        return <ellipse key={i} cx={x} cy={1150 + r("y") * 500} rx={220 + r("r") * 160} ry={90 + r("q") * 50} fill="#0a0618" opacity={0.55 * k} />;
      })}
    </Svg>
  );
};

/* s1 — hook: alarm rings, gets hit, back to sleep */
const S1: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const off = q("बंद") + 2;
  return (
    <>
      <Room />
      <Svg>
        <Bed />
        <rect x={40} y={1260} width={170} height={20} fill={C.wood} />
        <AlarmClock x={125} y={1160} s={0.8} ring={f < off} />
        {f >= off - 6 && f < off + 8 && <path d={`M 330 1260 L ${200 + (off - f) * 6} 1120`} stroke={C.ink} strokeWidth={34} strokeLinecap="round" />}
        <Zzz x={330} y={1200} on={f > off + 6} />
      </Svg>
      <TopShade h={760} a={0.5} />
      <Title lines={[{ t: "ALARM OFF…" }, { t: "BACK TO SLEEP?", c: GOLD }]} at={0} out="गीता-4" size={150} />
      <Title lines={[{ t: "THE GITA" }, { t: "CALLS IT TAMAS.", c: GOLD }]} at="गीता-2" size={140} />
    </>
  );
};

const S2: React.FC = () => <ChariotScene title={[{ t: "CHAPTER 14," }, { t: "VERSE 8.", c: GOLD }]} chapter="भगवद् गीता · अध्याय 14" />;

/* s3 — born of ignorance, it deludes everyone: dark fog rolls over the bed */
const S3: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Room />
      <Svg><Bed /><Zzz x={330} y={1200} on /></Svg>
      <Fog k={lin(f, 0, 60)} />
      <TopShade h={800} a={0.55} />
      <Label title={"तमस्त्वज्ञानजं विद्धि\nमोहनं सर्वदेहिनाम्"} refx="भगवद् गीता 14.8" at={2} out="तमोगुण-4" x={60} y={180} rot={-1.5} size={96} seed="a" />
      <Title lines={[{ t: "BORN OF IGNORANCE." }, { t: "IT CLOUDS EVERYONE.", c: GOLD }]} at="तमोगुण-2" size={125} />
    </>
  );
};

/* s4 — it binds with three things: carelessness, laziness, sleep */
const ROPES = [
  { w: "लापरवाही", en: "CARELESSNESS", y: 1250 },
  { w: "आलस", en: "LAZINESS", y: 1310 },
  { w: "नींद", en: "SLEEP", y: 1370 },
];
const S4: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  return (
    <>
      <Room />
      <Svg>
        <Bed />
        {ROPES.map((r, i) => {
          const at = q(r.w) - 3;
          const p = lin(f, at, at + 10);
          return (
            <g key={r.w} opacity={p}>
              <path d={`M ${150} ${r.y} Q 540 ${r.y + 40 - 80 * p} 930 ${r.y}`} stroke="#c9a46a" strokeWidth={18} fill="none" strokeLinecap="round" />
              <path d={`M ${150} ${r.y} Q 540 ${r.y + 40 - 80 * p} 930 ${r.y}`} stroke="#8a6a3a" strokeWidth={18} fill="none" strokeDasharray="10 14" />
            </g>
          );
        })}
      </Svg>
      <Fog k={0.6} />
      <TopShade h={760} a={0.55} />
      <Label title={"प्रमादालस्यनिद्राभिस्\nतन्निबध्नाति भारत"} refx="भगवद् गीता 14.8" at={2} out="ये-4" x={60} y={180} rot={1.5} size={96} seed="b" />
      <Title lines={[{ t: "IT BINDS YOU" }, { t: "WITH 3 THINGS:", c: GOLD }]} at="ये-2" size={135} />
      {ROPES.map((r, i) => (
        <Label key={r.w} title={`${i + 1} ·`} red={r.en} sub={r.w} at={`${r.w}-3`} x={70 + (i % 2) * 40} y={560 + i * 190} rot={i % 2 ? 1.5 : -1.5} size={78} seed={`r${i}`} />
      ))}
    </>
  );
};

/* s5 — three gunas in everyone; the one that grows drives you */
const GUNAS = [
  { en: "SATTVA", hi: "सत्त्व", c: GOLD, h: 0.45 },
  { en: "RAJAS", hi: "रज", c: C.red, h: 0.45 },
  { en: "TAMAS", hi: "तम", c: "#6a4aa8", h: 0.45 },
];
const S5: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const grow = lin(f, q("बढ़ता") - 4, q("बढ़ता") + 16);
  return (
    <>
      <AbsoluteFill style={{ background: "linear-gradient(#1a1336, #2a1d50 60%, #3a2464)" }} />
      <Svg>
        {GUNAS.map((g, i) => {
          const at = q(g.hi) - 4;
          const p = pop(f, at, 12);
          const h = 520 * (i === 2 ? g.h + 0.5 * grow : g.h - 0.15 * grow) * Math.min(1, p);
          const x = 190 + i * 260;
          return (
            <g key={g.en}>
              <rect x={x - 80} y={1640 - 520} width={160} height={520} rx={20} fill="#ffffff" opacity={0.08} />
              <rect x={x - 80} y={1640 - h} width={160} height={h} rx={20} fill={g.c} />
              <text x={x} y={1720} textAnchor="middle" fontFamily="Anton" fontSize={64} fill={C.cream} opacity={Math.min(1, p)}>{g.en}</text>
            </g>
          );
        })}
      </Svg>
      <TopShade h={760} a={0.5} />
      <Title lines={[{ t: "3 GUNAS" }, { t: "IN EVERYONE.", c: GOLD }]} at={0} out="जो-4" size={150} />
      <Title lines={[{ t: "WHICHEVER GROWS" }, { t: "DRIVES YOU.", c: GOLD }]} at="जो-2" size={135} />
    </>
  );
};

/* s6 — tomorrow: count 5-4-3-2-1 and get up */
const S6: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const c0 = q("पाँच") - 2;
  const up = q("उठ") - 2;
  const n = 5 - Math.floor(lin(f, c0, up, 0, 5));
  const standing = f >= up;
  return (
    <>
      <Room dawn={lin(f, up, up + 20)} />
      <Svg>
        <Bed sleeper={!standing} />
        {standing && <g transform={`translate(0 ${(1 - pop(f, up, 10)) * 60})`}><Figure x={560} y={1700} s={1.1} color={C.ink} armUp={1} /></g>}
        <AlarmClock x={125} y={1160} s={0.8} ring={!standing && f >= c0 - 10} />
      </Svg>
      {!standing && f >= c0 && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 820, textAlign: "center", fontFamily: "Anton", fontSize: 320, color: GOLD, transform: `scale(${0.8 + 0.2 * pop(f, c0 + (5 - n) * ((up - c0) / 5), 8)})`, textShadow: "0 10px 0 rgba(0,0,0,0.35)" }}>{n}</div>
      )}
      <TopShade h={760} a={0.5} />
      <Title lines={[{ t: "WHEN IT RINGS:" }, { t: "COUNT 5 → 1.", c: GOLD }]} at={0} out="उठ-4" size={150} />
      <Title lines={[{ t: "GET UP." }, { t: "FIRST WIN OF THE DAY.", c: GOLD }]} at="उठ-2" size={125} />
    </>
  );
};

const S7: React.FC = () => <CtaScene sendSub="WHO SNOOZES EVERY MORNING" comment="उत्तिष्ठ" next="“THE TORTOISE LESSON”" nextRef="GITA 2.58" nextAt="कल" />;

const R = makeFlatReel({
  timing,
  n: "32",
  scenes: { s1: S1, s2: S2, s3: S3, s4: S4, s5: S5, s6: S6, s7: S7 },
  beds: [
    { src: "sfx/battlefield.mp3", scenes: ["s2"], vol: 0.2 },
    { src: "sfx/storm.mp3", scenes: ["s3", "s4"], vol: 0.08 },
    { src: "sfx/fields.mp3", scenes: ["s6"], vol: 0.12 },
  ],
  hits: (tl) => {
    const at = (id: string, w: string) => tl.sceneFrames(id).from + tl.cue(id, w);
    return [
      { src: "sfx/ding.wav", at: 0, vol: 0.08, dur: 12 },
      { src: "sfx/ding.wav", at: 8, vol: 0.08, dur: 12 },
      { src: "sfx/ding.wav", at: 16, vol: 0.08, dur: 12 },
      { src: "sfx/stamp.wav", at: at("s1", "बंद") + 2, vol: 0.12, dur: 15 },
      ...["लापरवाही", "आलस", "नींद"].map((w) => ({ src: "sfx/swish.wav", at: at("s4", w) - 3, vol: 0.08, dur: 20 })),
      { src: "sfx/flare.mp3", at: at("s6", "उठ") - 2, vol: 0.12, dur: 40 },
    ];
  },
  cover: { scene: "s1", frame: 90 },
});
export const FlatStory32 = R.Reel;
export const FlatStory32Cover = R.Cover;
export const FLATSTORY32_FRAMES = R.frames;
