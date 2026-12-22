// Story 42 · God in the taste of water (Gita 7.8). Flat motion graphics.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { Timing } from "../lib/timeline";
import timingJson from "../reels/story42/timing.json";
import { GOLD, Label, Title, TopShade, useQ } from "../story/Story01";
import { C, Figure, Stars, lin, pop } from "./kit";
import { ChariotScene, CtaScene, Svg, makeFlatReel } from "./frame";

const timing = timingJson as unknown as Timing;

const Bg: React.FC = () => (
  <>
    <AbsoluteFill style={{ background: "linear-gradient(#0f1a3a, #1d2a5a 60%, #2a3a72)" }} />
    <Stars n={50} maxY={1000} />
  </>
);
/** Glass of water with an optional falling drop + ripple and inner glow g (0..1). Base centre at (x, y). */
const Glass: React.FC<{ x: number; y: number; s?: number; g?: number; drop?: boolean }> = ({ x, y, s = 1, g = 0, drop }) => {
  const f = useCurrentFrame();
  const t = (f % 45) / 45;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {g > 0 && <circle cx={0} cy={-200} r={300} fill={C.sun} opacity={0.18 * g} />}
      <path d="M -130 -420 L 130 -420 L 105 0 L -105 0 Z" fill="#cfe6ff" opacity={0.18} />
      <path d="M -118 -300 L 118 -300 L 105 0 L -105 0 Z" fill="#5fb7e6" opacity={0.75} />
      <ellipse cx={0} cy={-300} rx={118} ry={16} fill="#9ad6f6" />
      {drop && t < 0.5 && <ellipse cx={0} cy={-700 + t * 2 * 400} rx={14} ry={22} fill="#9ad6f6" />}
      {drop && t >= 0.5 && <ellipse cx={0} cy={-300} rx={20 + (t - 0.5) * 2 * 90} ry={4 + (t - 0.5) * 2 * 12} stroke="#e8f6ff" strokeWidth={4} fill="none" opacity={1 - (t - 0.5) * 2} />}
      <path d="M -130 -420 L -105 0 M 130 -420 L 105 0" stroke="#e8f6ff" strokeWidth={8} opacity={0.8} />
      <path d="M -105 0 L 105 0" stroke="#e8f6ff" strokeWidth={10} opacity={0.8} />
      <path d="M -90 -380 L -75 -40" stroke="#fff" strokeWidth={10} opacity={0.35} strokeLinecap="round" />
    </g>
  );
};
const Moon: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}><circle r={70} fill={C.cream} /><circle cx={30} cy={-20} r={62} fill="#1d2a5a" /></g>
);
const Sun: React.FC<{ s?: number }> = ({ s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`scale(${s}) rotate(${f * 0.6})`}>
      {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={-6} y={-110} width={12} height={34} rx={6} fill={C.sun} transform={`rotate(${i * 30})`} />)}
      <circle r={66} fill={C.sun} />
    </g>
  );
};
const Drop: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <path transform={`scale(${s})`} d="M 0 -80 Q 60 0 50 30 Q 40 80 0 80 Q -40 80 -50 30 Q -60 0 0 -80 Z" fill="#5fb7e6" />
);
const Om: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <text transform={`scale(${s})`} x={0} y={50} textAnchor="middle" fontFamily="TiroSanskrit" fontSize={170} fill={C.gold}>ॐ</text>
);
const Waves: React.FC<{ s?: number }> = ({ s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`scale(${s})`}>
      {[0, 1, 2].map((i) => {
        const t = ((f + i * 10) % 30) / 30;
        return <path key={i} d={`M ${-30 - t * 50} -60 Q ${-60 - t * 60} 0 ${-30 - t * 50} 60 M ${30 + t * 50} -60 Q ${60 + t * 60} 0 ${30 + t * 50} 60`} stroke={C.cream} strokeWidth={8} fill="none" opacity={1 - t} />;
      })}
      <circle r={18} fill={C.cream} />
    </g>
  );
};
/** Round card with an icon and a caption, popping in at cue. */
const Card: React.FC<{ x: number; y: number; at: number; label: string; children: React.ReactNode }> = ({ x, y, at, label, children }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const p = pop(f, at, 11);
  return (
    <g transform={`translate(${x} ${y}) scale(${p})`}>
      <circle r={150} fill="#0f1a3a" stroke={C.gold} strokeWidth={8} />
      <circle r={150} fill={C.sun} opacity={0.06} />
      {children}
      <text x={0} y={215} textAnchor="middle" fontFamily="Anton" fontSize={52} fill={C.cream}>{label}</text>
    </g>
  );
};

/* s1 — hook: a glass of water */
const S1: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const g = lin(f, q("इसमें") - 6, q("इसमें") + 14);
  return (
    <>
      <Bg />
      <Svg><Glass x={540} y={1720} s={1.5} g={g} drop /></Svg>
      <TopShade h={760} a={0.5} />
      <Title lines={[{ t: "NEXT TIME YOU" }, { t: "DRINK WATER,", c: GOLD }, { t: "REMEMBER THIS." }]} at={0} out="कृष्ण-4" size={140} />
      <Title lines={[{ t: "KRISHNA SAID:" }, { t: "“I AM IN IT.”", c: GOLD }]} at="कृष्ण-2" size={160} />
    </>
  );
};

const S2: React.FC = () => <ChariotScene title={[{ t: "CHAPTER 7," }, { t: "VERSE 8.", c: GOLD }]} chapter="भगवद् गीता · अध्याय 7" focus="krishna" />;

/* s3 — the taste in water, the light of moon and sun */
const S3: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  return (
    <>
      <Bg />
      <Svg>
        <g opacity={1 - lin(f, q("पानी") - 8, q("पानी"))}><Glass x={540} y={1650} s={1.2} g={0.7} drop /></g>
        <Card x={300} y={1050} at={q("पानी") - 2} label="TASTE OF WATER"><Drop s={1.1} /></Card>
        <Card x={780} y={1050} at={q("चाँद") - 2} label="MOONLIGHT"><Moon s={1.2} /></Card>
        <Card x={540} y={1500} at={q("सूरज") - 2} label="SUNLIGHT"><Sun s={0.95} /></Card>
      </Svg>
      <TopShade h={720} a={0.55} />
      <Label title={"रसोऽहमप्सु कौन्तेय\nप्रभास्मि शशिसूर्ययोः"} refx="भगवद् गीता 7.8" at={2} x={60} y={170} rot={-1.5} size={92} seed="a" />
      <Title lines={[{ t: "“I AM…”", c: GOLD }]} at="अर्जुन-2" top={560} size={120} />
    </>
  );
};

/* s4 — Om in the Vedas, sound in space, ability in people */
const S4: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  return (
    <>
      <Bg />
      <Svg>
        <g opacity={0.9 * (1 - lin(f, q("ओंकार") - 8, q("ओंकार")))} transform={`translate(540 1250) scale(${2.4 + 0.1 * Math.sin(f / 10)})`}><circle r={150} fill={C.sun} opacity={0.12} /><Om /></g>
        <Card x={300} y={1050} at={q("ओंकार") - 2} label="OM IN THE VEDAS"><Om /></Card>
        <Card x={780} y={1050} at={q("आवाज़") - 2} label="SOUND IN SPACE"><Waves s={1.1} /></Card>
        <Card x={540} y={1500} at={q("पुरुषार्थ") - 2} label="STRENGTH IN PEOPLE"><Figure x={0} y={110} s={0.55} color={C.cream} armUp={1} /></Card>
      </Svg>
      <TopShade h={720} a={0.55} />
      <Label title={"प्रणवः सर्ववेदेषु\nशब्दः खे पौरुषं नृषु"} refx="भगवद् गीता 7.8" at={2} x={60} y={170} rot={1.5} size={92} seed="b" />
      <Title lines={[{ t: "“I AM…”", c: GOLD }]} at="सारे-2" top={560} size={120} />
    </>
  );
};

/* s5 — no need to search far: he is in everyday things */
const S5: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const link = lin(f, q("वो") - 4, q("वो") + 20);
  const items = [
    { x: 260, y: 980, el: <Drop s={0.7} /> }, { x: 540, y: 900, el: <Sun s={0.6} /> }, { x: 820, y: 980, el: <Moon s={0.8} /> },
    { x: 260, y: 1400, el: <Om s={0.7} /> }, { x: 540, y: 1480, el: <Waves s={0.8} /> }, { x: 820, y: 1400, el: <Figure x={0} y={80} s={0.4} color={C.cream} armUp={1} /> },
  ];
  return (
    <>
      <Bg />
      <Svg>
        <circle cx={540} cy={1190} r={110 * link} fill={C.sun} opacity={0.25} />
        {items.map((it, i) => (
          <g key={i}>
            <line x1={540} y1={1190} x2={540 + (it.x - 540) * link} y2={1190 + (it.y - 1190) * link} stroke={C.gold} strokeWidth={6} opacity={0.7} />
            <g transform={`translate(${it.x} ${it.y}) scale(${pop(f, i * 4, 12)})`}>{it.el}</g>
          </g>
        ))}
      </Svg>
      <TopShade h={720} a={0.5} />
      <Title lines={[{ t: "NO NEED TO" }, { t: "SEARCH FAR.", c: GOLD }]} at={0} out="वो-4" size={150} />
      <Title lines={[{ t: "HE'S IN THE" }, { t: "EVERYDAY.", c: GOLD }]} at="वो-2" size={160} />
    </>
  );
};

/* s6 — sip the first glass slowly; say thank you */
const S6: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const tilt = lin(f, q("धीरे") - 6, q("धीरे") + 20);
  return (
    <>
      <Bg />
      <Svg>
        <g transform={`translate(540 1600) rotate(${-30 * tilt}) translate(-540 -1600)`}><Glass x={540} y={1700} s={1.2} g={lin(f, q("धन्यवाद") - 6, q("धन्यवाद") + 14)} /></g>
      </Svg>
      <TopShade h={760} a={0.5} />
      <Title lines={[{ t: "TODAY: SIP YOUR" }, { t: "FIRST WATER SLOWLY.", c: GOLD }]} at={0} out="और-4" size={118} />
      <Title lines={[{ t: "AND SAY:" }, { t: "THANK YOU.", c: GOLD }]} at="और-2" size={170} />
    </>
  );
};

const S7: React.FC = () => <CtaScene sendSub="WHO THINKS GOD IS FAR AWAY" comment="रसोऽहमप्सु" next="“THE GREATEST YOGI”" nextRef="GITA 6.32" nextAt="कल" />;

const R = makeFlatReel({
  timing,
  n: "42",
  scenes: { s1: S1, s2: S2, s3: S3, s4: S4, s5: S5, s6: S6, s7: S7 },
  beds: [
    { src: "sfx/fields.mp3", scenes: ["s1", "s5", "s6"], vol: 0.12 },
    { src: "sfx/battlefield.mp3", scenes: ["s2"], vol: 0.2 },
  ],
  hits: (tl) => {
    const at = (id: string, w: string) => tl.sceneFrames(id).from + tl.cue(id, w);
    return [
      { src: "sfx/pop.wav", at: 15, vol: 0.06, dur: 10 },
      ...[["s3", "पानी"], ["s3", "चाँद"], ["s3", "सूरज"], ["s4", "ओंकार"], ["s4", "आवाज़"], ["s4", "पुरुषार्थ"]].map(([id, w]) => ({ src: "sfx/pop.wav", at: at(id, w) - 2, vol: 0.08, dur: 12 })),
      { src: "sfx/ding.wav", at: at("s6", "धन्यवाद") - 4, vol: 0.1, dur: 30 },
    ];
  },
  cover: { scene: "s1", frame: 50 },
});
export const FlatStory42 = R.Reel;
export const FlatStory42Cover = R.Cover;
export const FLATSTORY42_FRAMES = R.frames;
