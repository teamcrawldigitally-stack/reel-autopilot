// Story 36 · The flame that doesn't flicker (Gita 6.19). Flat motion graphics.
import React from "react";
import { AbsoluteFill, random, useCurrentFrame } from "remotion";
import type { Timing } from "../lib/timeline";
import timingJson from "../reels/story36/timing.json";
import { GOLD, Label, Title, TopShade, useQ } from "../story/Story01";
import { C, lin, pop } from "./kit";
import { ChariotScene, CtaScene, Svg, makeFlatReel } from "./frame";
import { ClockFace, Seated } from "./props";

const timing = timingJson as unknown as Timing;

/** Clay lamp whose flame sways with wind w (0 = perfectly still). Base at (x, y). */
const Lamp: React.FC<{ x: number; y: number; s?: number; w: number }> = ({ x, y, s = 1, w }) => {
  const f = useCurrentFrame();
  const sway = w * (Math.sin(f * 0.9) * 28 + Math.sin(f * 2.3) * 14);
  const h = 1 + w * 0.18 * Math.sin(f * 1.7) - w * 0.15;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx={sway * 0.4} cy={-110} r={260} fill={C.sun} opacity={0.1 * (1 - 0.4 * w)} />
      <circle cx={sway * 0.4} cy={-110} r={140} fill={C.sun} opacity={0.16 * (1 - 0.4 * w)} />
      <path d={`M 0 -14 Q -34 -70 ${sway} ${-170 * h} Q 34 -70 0 -14 Z`} fill={C.saffron} />
      <path d={`M 0 -18 Q -18 -56 ${sway * 0.7} ${-120 * h} Q 18 -56 0 -18 Z`} fill="#ffe08a" />
      <ellipse cx={0} cy={-22} rx={8} ry={14} fill="#fff6d8" />
      <path d="M -130 -6 Q 0 -34 130 -6 Q 84 80 0 84 Q -84 80 -130 -6 Z" fill={C.copper} />
      <path d="M -130 -6 Q 0 -34 130 -6 Q 0 16 -130 -6 Z" fill="#8a4a22" />
    </g>
  );
};
/** Wind streaks blowing left → right, strength w. */
const Wind: React.FC<{ w: number; y0?: number; y1?: number }> = ({ w, y0 = 900, y1 = 1600 }) => {
  const f = useCurrentFrame();
  if (w <= 0) return null;
  return (
    <Svg>
      {Array.from({ length: 12 }).map((_, i) => {
        const r = (k: string) => random("w" + i + k);
        const len = 160 + r("l") * 200;
        const x = ((r("x") * 1400 + f * (22 + r("v") * 16)) % 1500) - 300;
        const y = y0 + r("y") * (y1 - y0);
        return <path key={i} d={`M ${x} ${y} q ${len / 2} -24 ${len} 0`} stroke={C.cream} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.35 * w} />;
      })}
    </Svg>
  );
};
const Room: React.FC = () => (
  <>
    <AbsoluteFill style={{ background: "linear-gradient(#120d28, #1e1546 60%, #2a1d50)" }} />
    <Svg><rect x={0} y={1640} width={1080} height={280} fill="#0f0a22" /></Svg>
  </>
);

/* s1 — hook: a perfectly still flame */
const S1: React.FC = () => (
  <>
    <Room />
    <Svg><Lamp x={540} y={1560} s={1.5} w={0} /></Svg>
    <TopShade h={760} a={0.45} />
    <Title lines={[{ t: "NO WIND?" }, { t: "THE FLAME DOESN'T", c: GOLD }, { t: "EVEN FLICKER.", c: GOLD }]} at={0} out="कृष्ण-4" size={130} />
    <Title lines={[{ t: "KRISHNA'S PICTURE" }, { t: "OF A CALM MIND.", c: GOLD }]} at="कृष्ण-2" size={130} />
  </>
);

const S2: React.FC = () => <ChariotScene title={[{ t: "CHAPTER 6," }, { t: "VERSE 19.", c: GOLD }]} chapter="भगवद् गीता · अध्याय 6" />;

/* s3 — like a lamp in a windless place */
const S3: React.FC = () => {
  const f = useCurrentFrame();
  const w = lin(f, 0, 40, 0.8, 0);
  return (
    <>
      <Room />
      <Wind w={w} />
      <Svg>
        <rect x={720} y={760} width={240} height={300} rx={10} fill="#2a1d50" stroke="#4a3d6e" strokeWidth={10} />
        <rect x={835} y={760} width={10} height={300} fill="#4a3d6e" />
        <Lamp x={540} y={1560} s={1.4} w={w} />
      </Svg>
      <TopShade h={820} a={0.55} />
      <Label title={"यथा दीपो निवातस्थो\nनेङ्गते सोपमा स्मृता"} refx="भगवद् गीता 6.19" at={2} out="जैसे-4" x={60} y={180} rot={-1.5} size={96} seed="a" />
      <Title lines={[{ t: "NO WIND, AND" }, { t: "THE LAMP STAYS STILL…", c: GOLD }]} at="जैसे-2" size={118} />
    </>
  );
};

/* s4 — so is the mind of the yogi who has mastered it */
const S4: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const glow = lin(f, q("वैसा") - 4, q("वैसा") + 20);
  return (
    <>
      <Room />
      <Svg>
        <Seated x={540} y={1700} s={1.3} color={C.ink} glow={glow} />
        <g opacity={glow}><Lamp x={540} y={1830} s={0.55} w={0} /></g>
      </Svg>
      <TopShade h={820} a={0.55} />
      <Label title={"योगिनो यतचित्तस्य\nयुञ्जतो योगमात्मनः"} refx="भगवद् गीता 6.19" at={2} out="वैसा-4" x={60} y={180} rot={1.5} size={96} seed="b" />
      <Title lines={[{ t: "SO IS THE MIND" }, { t: "THAT'S BEEN MASTERED.", c: GOLD }]} at="वैसा-2" size={120} />
    </>
  );
};

/* s5 — the wind = notifications, arguments, worries; the flame = your focus */
const GUSTS = [
  { w: "नोटिफ़िकेशन", en: "NOTIFICATIONS", y: 640 },
  { w: "बहस", en: "ARGUMENTS", y: 800 },
  { w: "चिंता", en: "WORRIES", y: 960 },
];
const S5: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const w = Math.min(1, 0.25 + GUSTS.filter((g) => f >= q(g.w) - 3).length * 0.28);
  return (
    <>
      <Room />
      <Wind w={w} y0={600} y1={1500} />
      <Svg><Lamp x={540} y={1600} s={1.3} w={w} /></Svg>
      {GUSTS.map((g) => {
        const at = q(g.w) - 3;
        if (f < at) return null;
        const t = f - at;
        return (
          <div key={g.w} style={{ position: "absolute", left: 60 + Math.min(220, t * 6) + Math.sin(t / 3) * 8, top: g.y, transform: `scale(${pop(f, at, 10)}) rotate(-3deg)`, background: C.cream, color: C.ink, fontFamily: "Anton", fontSize: 64, padding: "8px 26px", borderRadius: 14, boxShadow: "0 8px 16px rgba(0,0,0,0.35)" }}>
            {g.en}
          </div>
        );
      })}
      <TopShade h={600} a={0.5} />
      <Title lines={[{ t: "THE WIND =" }]} at={0} out="लौ-4" size={150} />
      <Title lines={[{ t: "THE FLAME =" }, { t: "YOUR FOCUS.", c: GOLD }]} at="लौ-2" size={150} />
    </>
  );
};

/* s6 — door shut, 25 minutes, no phone */
const S6: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const shut = lin(f, q("दरवाज़ा") - 6, q("दरवाज़ा") + 8);
  const w = 0.7 * (1 - shut);
  return (
    <>
      <Room />
      <Wind w={w} />
      <Svg>
        <rect x={700} y={900} width={300} height={700} fill="#0a0618" />
        <g transform={`translate(700 900) scale(${0.25 + 0.75 * shut} 1)`}>
          <rect x={0} y={0} width={300} height={700} fill="#5a3a2a" stroke="#3a241a" strokeWidth={10} />
          <circle cx={260} cy={360} r={14} fill={C.gold} />
        </g>
        <Lamp x={360} y={1600} s={1.2} w={w} />
        <ClockFace x={360} y={1000} r={120} t={lin(f, q("पच्चीस"), q("पच्चीस") + 90) * 25 / 60} label="25 MIN" />
      </Svg>
      <TopShade h={760} a={0.5} />
      <Title lines={[{ t: "ONE TASK." }, { t: "25 MIN, NO PHONE.", c: GOLD }]} at={0} out="दरवाज़ा-4" size={140} />
      <Title lines={[{ t: "DOOR SHUT." }, { t: "STEADY FLAME.", c: GOLD }]} at="दरवाज़ा-2" size={150} />
    </>
  );
};

const S7: React.FC = () => <CtaScene sendSub="WHO CAN'T FOCUS ON ANYTHING" comment="दीपक" next="“WHY NO PEACE?”" nextRef="GITA 2.66" nextAt="कल" />;

const R = makeFlatReel({
  timing,
  n: "36",
  scenes: { s1: S1, s2: S2, s3: S3, s4: S4, s5: S5, s6: S6, s7: S7 },
  beds: [
    { src: "sfx/battlefield.mp3", scenes: ["s2"], vol: 0.2 },
    { src: "sfx/whoosh-air.mp3", scenes: ["s5"], vol: 0.1 },
    { src: "sfx/fields.mp3", scenes: ["s4"], vol: 0.1 },
  ],
  hits: (tl) => {
    const at = (id: string, w: string) => tl.sceneFrames(id).from + tl.cue(id, w);
    return [
      { src: "sfx/flare.mp3", at: 0, vol: 0.08, dur: 40 },
      ...["नोटिफ़िकेशन", "बहस", "चिंता"].map((w) => ({ src: "sfx/swish.wav", at: at("s5", w) - 3, vol: 0.08, dur: 20 })),
      { src: "sfx/stamp.wav", at: at("s6", "दरवाज़ा") + 6, vol: 0.12, dur: 15 },
    ];
  },
  cover: { scene: "s1", frame: 60 },
});
export const FlatStory36 = R.Reel;
export const FlatStory36Cover = R.Cover;
export const FLATSTORY36_FRAMES = R.frames;
