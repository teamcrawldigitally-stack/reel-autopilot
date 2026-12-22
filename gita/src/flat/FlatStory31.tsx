// Story 31 · Nectar first, poison later (Gita 18.37–38). Flat motion graphics.
// A goblet whose drink changes colour over a START → END bar: sweet-then-poison (rajasic) vs bitter-then-nectar (sattvic).
import React from "react";
import { AbsoluteFill, interpolateColors, useCurrentFrame } from "remotion";
import type { Timing } from "../lib/timeline";
import timingJson from "../reels/story31/timing.json";
import { GOLD, Label, Title, TopShade, useQ } from "../story/Story01";
import { C, Figure, Stars, lin, pop } from "./kit";
import { ChariotScene, CtaScene, Svg, makeFlatReel } from "./frame";
import { ClockFace, Phone } from "./props";

const timing = timingJson as unknown as Timing;
const NECTAR = "#f6b22c";
const POISON = "#6b2f9a";
const BITTER = "#4a3a2a";

/** Goblet at (x, y = base). k: 0 = colour a, 1 = colour b. */
const Goblet: React.FC<{ x: number; y: number; s?: number; a: string; b: string; k: number }> = ({ x, y, s = 1, a, b, k }) => {
  const f = useCurrentFrame();
  const col = interpolateColors(k, [0, 1], [a, b]);
  const toxic = b === POISON ? k : a === POISON ? 1 - k : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={0} rx={120} ry={22} fill="#e9dcc4" opacity={0.85} />
      <rect x={-14} y={-150} width={28} height={150} fill="#e9dcc4" opacity={0.85} />
      <path d="M -150 -420 Q -150 -170 0 -150 Q 150 -170 150 -420 Z" fill="#fff4df" opacity={0.22} />
      <path d="M -138 -360 Q -136 -180 0 -164 Q 136 -180 138 -360 Z" fill={col} />
      <ellipse cx={0} cy={-360} rx={138} ry={22} fill={col} />
      <ellipse cx={0} cy={-360} rx={138} ry={22} fill="#fff" opacity={0.15} />
      {Array.from({ length: 7 }).map((_, i) => {
        const t = ((f * (0.8 + (i % 3) * 0.3) + i * 23) % 60) / 60;
        return <circle key={i} cx={-90 + i * 30} cy={-180 - t * 170} r={6 + (i % 3) * 4} fill={toxic > 0.5 ? "#8be04e" : "#fff6c8"} opacity={(1 - t) * (toxic > 0.5 ? 0.9 : 0.5)} />;
      })}
      <path d="M -150 -420 Q -150 -170 0 -150 Q 150 -170 150 -420" stroke="#fff4df" strokeWidth={8} fill="none" opacity={0.8} />
      <ellipse cx={0} cy={-420} rx={150} ry={24} stroke="#fff4df" strokeWidth={8} fill="none" opacity={0.8} />
      <path d="M -110 -380 Q -112 -250 -70 -200" stroke="#fff" strokeWidth={10} fill="none" opacity={0.35} strokeLinecap="round" />
    </g>
  );
};

/** START → END bar with a moving marker; k = 0..1. */
const TimeBar: React.FC<{ y: number; k: number; a: string; b: string; la: string; lb: string }> = ({ y, k, a, b, la, lb }) => (
  <Svg>
    <defs>
      <linearGradient id={`tb${y}${a}`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor={a} />
        <stop offset="1" stopColor={b} />
      </linearGradient>
    </defs>
    <rect x={120} y={y} width={840} height={26} rx={13} fill={`url(#tb${y}${a})`} />
    <circle cx={120 + 840 * k} cy={y + 13} r={30} fill={C.cream} stroke={C.ink} strokeWidth={6} />
    <text x={120} y={y + 90} fontFamily="Anton" fontSize={54} fill={C.cream}>START · {la}</text>
    <text x={960} y={y + 90} textAnchor="end" fontFamily="Anton" fontSize={54} fill={C.cream}>END · {lb}</text>
  </Svg>
);

const Tag: React.FC<{ text: string; at: number; color: string }> = ({ text, at, color }) => {
  const f = useCurrentFrame();
  const p = pop(f, at, 10);
  return (
    <div style={{ position: "absolute", left: 640, top: 860, transform: `rotate(6deg) scale(${p})`, background: color, color: C.cream, fontFamily: "Anton", fontSize: 64, padding: "8px 26px", borderRadius: 14, boxShadow: "0 8px 18px rgba(0,0,0,0.4)" }}>{text}</div>
  );
};

const Bg: React.FC<{ dark?: boolean }> = ({ dark }) => (
  <AbsoluteFill style={{ background: dark ? "linear-gradient(#140f2e, #2a1d55 60%, #3a2464)" : "linear-gradient(#22184a, #4a2a66 60%, #7a3d6a)" }} />
);

/* s1 — hook: a golden drink turns to poison */
const S1: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const turn = lin(f, q("बाद") - 4, q("बाद") + 26);
  return (
    <>
      <Bg dark />
      <Stars n={50} maxY={900} />
      <Svg><Goblet x={540} y={1720} s={1.5} a={NECTAR} b={POISON} k={turn} /></Svg>
      <TopShade h={760} a={0.5} />
      <Title lines={[{ t: "NECTAR FIRST." }, { t: "POISON LATER.", c: GOLD }]} at={0} out="कृष्ण-4" size={160} />
      <Title lines={[{ t: "KRISHNA'S 2 KINDS" }, { t: "OF HAPPINESS.", c: GOLD }]} at="कृष्ण-2" size={135} />
    </>
  );
};

const S2: React.FC = () => <ChariotScene title={[{ t: "CHAPTER 18," }, { t: "VERSES 37–38.", c: GOLD }]} chapter="भगवद् गीता · अध्याय 18" />;

/* s3 — 18.38 rajasic: sweet at first, poison at the end */
const S3: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const k = lin(f, q("परिणामे") - 4, q("ज़हर") + 10);
  return (
    <>
      <Bg />
      <Svg><Goblet x={540} y={1560} s={1.05} a={NECTAR} b={POISON} k={k} /></Svg>
      <TimeBar y={1640} k={k} a={NECTAR} b={POISON} la="SWEET" lb="POISON" />
      <TopShade h={820} a={0.55} />
      <Label title="विषयेन्द्रियसंयोगाद्यत्तदग्रेऽमृतोपमम्" refx="भगवद् गीता 18.38" at={2} out="इंद्रियों-4" x={40} y={200} rot={-1.5} size={74} seed="a" />
      <Title lines={[{ t: "PLEASURE OF THE SENSES:" }, { t: "SWEET AT FIRST…", c: GOLD }]} at="इंद्रियों-2" out="परिणामे-4" size={110} />
      <Label title="परिणामे विषमिव" refx="भगवद् गीता 18.38" at="परिणामे" x={60} y={200} rot={1.5} size={96} seed="b" />
      <Title lines={[{ t: "POISON" }, { t: "AT THE END.", c: GOLD }]} at="पर#2-2" top={480} size={140} />
      {f >= q("पर", 2) && <Tag text="RAJASIC" at={q("पर", 2)} color={C.red} />}
    </>
  );
};

/* s4 — 18.37 sattvic: bitter at first, nectar at the end */
const S4: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const k = lin(f, q("आख़िर") - 6, q("बने") + 6);
  return (
    <>
      <Bg />
      <Svg><Goblet x={540} y={1560} s={1.05} a={BITTER} b={NECTAR} k={k} /></Svg>
      <TimeBar y={1640} k={k} a={BITTER} b={NECTAR} la="BITTER" lb="NECTAR" />
      <TopShade h={820} a={0.55} />
      <Label title={"यत्तदग्रे विषमिव\nपरिणामेऽमृतोपमम्"} refx="भगवद् गीता 18.37" at={2} out="और-4" x={60} y={190} rot={-1.5} size={92} seed="c" />
      <Title lines={[{ t: "BITTER AT FIRST…" }, { t: "NECTAR AT THE END.", c: GOLD }]} at="और-2" size={125} />
      {f >= q("सात्त्विक") - 4 && <Tag text="SATTVIC" at={q("सात्त्विक") - 4} color={C.leafDark} />}
    </>
  );
};

/* s5 — night reels → heavy head; morning workout → light mind */
const Panel: React.FC<{ y: number; at: number; night?: boolean; children: React.ReactNode }> = ({ y, at, night, children }) => {
  const f = useCurrentFrame();
  const p = lin(f, at, at + 10);
  return (
    <g opacity={p} transform={`translate(0 ${(1 - p) * 40})`}>
      <rect x={60} y={y} width={960} height={520} rx={34} fill={night ? "#1b1438" : "#f3c77a"} />
      {children}
    </g>
  );
};
const S5: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const a = 0, b = q("सुबह", 2) - 4;
  return (
    <>
      <Bg dark />
      <Svg>
        <Panel y={700} at={a} night>
          <circle cx={920} cy={790} r={46} fill={C.cream} />
          <circle cx={942} cy={776} r={42} fill="#1b1438" />
          <Phone x={260} y={960} s={0.7} rot={-8} glow={0.7 + 0.3 * Math.sin(f / 3)} />
          <text x={410} y={900} fontFamily="Anton" fontSize={64} fill={C.cream}>ALL-NIGHT REELS</text>
          <text x={410} y={990} fontFamily="Anton" fontSize={64} fill={C.red}>→ HEAVY HEAD</text>
        </Panel>
        <Panel y={1260} at={b}>
          <circle cx={930} cy={1350} r={56} fill={C.sun} />
          <Figure x={250} y={1720} s={0.75} color={C.ink} armUp={0.5 + 0.5 * Math.sin(f / 5)} />
          <text x={410} y={1460} fontFamily="Anton" fontSize={64} fill={C.ink}>MORNING WORKOUT</text>
          <text x={410} y={1550} fontFamily="Anton" fontSize={64} fill={C.leafDark}>→ LIGHT MIND</text>
        </Panel>
      </Svg>
      <TopShade h={680} a={0.5} />
      <Title lines={[{ t: "WHICH ONE" }, { t: "IS YOURS?", c: GOLD }]} at={0} size={150} />
    </>
  );
};

/* s6 — one "poison-first" task, 10 minutes */
const S6: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const go = q("दस") - 4;
  return (
    <>
      <Bg />
      <Svg><ClockFace x={540} y={1320} r={250} t={lin(f, go, go + 70)} label="10 MIN" /></Svg>
      <TopShade h={760} a={0.5} />
      <Title lines={[{ t: "PICK ONE TASK" }, { t: "THAT FEELS BITTER.", c: GOLD }]} at={0} out="बस-4" size={125} />
      <Title lines={[{ t: "JUST" }, { t: "10 MINUTES.", c: GOLD }]} at="बस-2" size={170} />
    </>
  );
};

const S7: React.FC = () => <CtaScene sendSub="WHO SCROLLS ALL NIGHT" comment="अमृत" next="“WHY WE STAY LAZY”" nextRef="GITA 14.8" nextAt="कल" />;

const R = makeFlatReel({
  timing,
  n: "31",
  scenes: { s1: S1, s2: S2, s3: S3, s4: S4, s5: S5, s6: S6, s7: S7 },
  beds: [
    { src: "sfx/battlefield.mp3", scenes: ["s2"], vol: 0.2 },
    { src: "sfx/fields.mp3", scenes: ["s5", "s6"], vol: 0.12 },
  ],
  hits: (tl) => {
    const at = (id: string, w: string, n = 1) => tl.sceneFrames(id).from + tl.cue(id, w, n);
    return [
      { src: "sfx/boom.mp3", at: 0, vol: 0.16 },
      { src: "sfx/riser.wav", at: at("s1", "बाद") - 6, vol: 0.08, dur: 30 },
      { src: "sfx/error.wav", at: at("s3", "पर", 2), vol: 0.08, dur: 20 },
      { src: "sfx/ding.wav", at: at("s4", "सात्त्विक") - 4, vol: 0.1, dur: 30 },
      { src: "sfx/tick.wav", at: at("s6", "दस"), vol: 0.1, dur: 20 },
    ];
  },
  cover: { scene: "s1", frame: 70 },
});
export const FlatStory31 = R.Reel;
export const FlatStory31Cover = R.Cover;
export const FLATSTORY31_FRAMES = R.frames;
