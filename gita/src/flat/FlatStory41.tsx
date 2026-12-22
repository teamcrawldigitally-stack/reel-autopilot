// Story 41 · Three kinds of giving (Gita 17.20–22). Flat motion graphics.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { Timing } from "../lib/timeline";
import timingJson from "../reels/story41/timing.json";
import { GOLD, Label, Title, TopShade, useQ } from "../story/Story01";
import { C, Coin, Figure, lin, pop } from "./kit";
import { ChariotScene, CtaScene, Svg, makeFlatReel } from "./frame";
import { Phone } from "./props";

const timing = timingJson as unknown as Timing;

const Bg: React.FC<{ tint?: string }> = ({ tint = "#3b2a66" }) => <AbsoluteFill style={{ background: `linear-gradient(#140f2e, #2a1d55 55%, ${tint})` }} />;

/** Flat hand reaching right (dir 1) or left (dir -1), palm up. Wrist at (x, y). */
const Hand: React.FC<{ x: number; y: number; dir?: 1 | -1; s?: number; sleeve?: string }> = ({ x, y, dir = 1, s = 1, sleeve = C.saffron }) => (
  <g transform={`translate(${x} ${y}) scale(${dir * s} ${s})`}>
    <rect x={-420} y={-40} width={420} height={80} rx={20} fill={sleeve} />
    <path d="M 0 -34 L 120 -34 Q 170 -34 170 0 Q 170 34 120 34 L 0 34 Z" fill="#c98a5a" />
    <path d="M 40 -34 Q 60 -80 100 -70 Q 110 -50 80 -30 Z" fill="#c98a5a" />
  </g>
);
const Gift: React.FC<{ x: number; y: number; s?: number; color?: string; dark?: boolean }> = ({ x, y, s = 1, color = C.red, dark }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={dark ? 0.85 : 1}>
    <rect x={-70} y={-60} width={140} height={110} rx={10} fill={dark ? "#3a3346" : color} />
    <rect x={-80} y={-80} width={160} height={36} rx={8} fill={dark ? "#4a4256" : color} />
    <rect x={-12} y={-80} width={24} height={130} fill={dark ? "#6a6276" : GOLD} />
    <path d="M 0 -80 Q -50 -130 -40 -84 M 0 -80 Q 50 -130 40 -84" stroke={dark ? "#6a6276" : GOLD} strokeWidth={10} fill="none" />
  </g>
);
const Tag: React.FC<{ text: string; color: string }> = ({ text, color }) => {
  const f = useCurrentFrame();
  return <div style={{ position: "absolute", right: 60, top: 1740, transform: `scale(${pop(f, 6, 10)}) rotate(-4deg)`, background: color, color: C.cream, fontFamily: "Anton", fontSize: 76, padding: "6px 30px", borderRadius: 16 }}>{text}</div>;
};

/* s1 — three kinds; one is tamasic */
const S1: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const dark = f >= q("तामसी") - 4;
  return (
    <>
      <Bg />
      <Svg>
        {[{ x: 240, c: C.leafDark, t: "SATTVIC" }, { x: 540, c: C.red, t: "RAJASIC" }, { x: 840, c: "#5e5470", t: "TAMASIC" }].map((g, i) => {
          const p = pop(f, 4 + i * 6, 11);
          const isT = i === 2 && dark;
          return (
            <g key={g.t} transform={`translate(0 ${isT ? 20 * Math.sin(f / 3) * 0.2 : 0})`}>
              <g transform={`translate(${g.x} 1380) scale(${p * (isT ? 1.15 : 1)})`}><Gift x={0} y={0} s={1.3} color={g.c} dark={isT} /></g>
              <text x={g.x} y={1560} textAnchor="middle" fontFamily="Anton" fontSize={58} fill={isT ? C.red : C.cream} opacity={p}>{g.t}</text>
            </g>
          );
        })}
      </Svg>
      <TopShade h={760} a={0.5} />
      <Title lines={[{ t: "GIVING COMES" }, { t: "IN 3 KINDS.", c: GOLD }]} at={0} out="और-4" size={150} />
      <Title lines={[{ t: "ONE KIND IS" }, { t: "TAMASIC.", c: C.red }]} at="और-2" size={160} />
    </>
  );
};

const S2: React.FC = () => <ChariotScene title={[{ t: "CHAPTER 17," }, { t: "VERSES 20–22.", c: GOLD }]} chapter="भगवद् गीता · अध्याय 17" />;

/* s3 — sattvic: as duty, to one who can't repay */
const S3: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const give = lin(f, q("देना") - 10, q("देना") + 10);
  return (
    <>
      <Bg tint="#2c7440" />
      <Svg>
        <Hand x={380 + 80 * give} y={1380} />
        <g transform={`translate(${520 + 140 * give} 1330)`}><Gift x={0} y={0} s={0.9} color={C.leafDark} /></g>
        <Figure x={880} y={1760} s={1.05} color={C.ink} armUp={0.2 + 0.3 * give} />
        {f >= q("बदले") - 2 && (
          <g transform={`translate(780 1000) scale(${pop(f, q("बदले") - 2, 10)})`}>
            <rect x={-200} y={-50} width={400} height={100} rx={20} fill={C.cream} />
            <text x={0} y={22} textAnchor="middle" fontFamily="Anton" fontSize={52} fill={C.ink}>NOTHING BACK</text>
          </g>
        )}
      </Svg>
      <TopShade h={800} a={0.55} />
      <Label title={"दातव्यमिति यद्दानं\nदीयतेऽनुपकारिणे"} refx="भगवद् गीता 17.20" at={2} out="सात्त्विक-4" x={60} y={180} rot={-1.5} size={96} seed="a" />
      <Title lines={[{ t: "SATTVIC: AS A DUTY," }, { t: "TO ONE WHO", c: GOLD }, { t: "CAN'T REPAY.", c: GOLD }]} at="सात्त्विक-2" size={125} />
      <Tag text="SATTVIC" color={C.leafDark} />
    </>
  );
};

/* s4 — rajasic: for a return, or grudgingly */
const S4: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const give = lin(f, q("बदले") - 10, q("बदले") + 10);
  const grudge = f >= q("मन") - 4;
  return (
    <>
      <Bg tint="#8a2a1e" />
      <Svg>
        <Hand x={380 + 60 * give} y={1380} sleeve={C.red} />
        <g transform={`translate(${520 + 120 * give} 1330) rotate(${grudge ? Math.sin(f / 2) * 6 : 0})`}><Gift x={0} y={0} s={0.9} color={C.red} /></g>
        <path d={`M ${520 + 120 * give} 1260 Q ${450} 1150 380 1340`} stroke={GOLD} strokeWidth={5} fill="none" strokeDasharray="12 10" opacity={give} />
        <Figure x={880} y={1760} s={1.05} color={C.ink} />
        {[0, 1, 2].map((i) => <Coin key={i} x={240 + i * 40} y={1120 - Math.sin(f / 8 + i) * 10} r={34} />)}
        <text x={260} y={1060} textAnchor="middle" fontFamily="Anton" fontSize={46} fill={C.cream} opacity={give}>EXPECTING BACK</text>
      </Svg>
      <TopShade h={800} a={0.55} />
      <Label title={"यत्तु प्रत्युपकारार्थं\nफलमुद्दिश्य वा पुनः"} refx="भगवद् गीता 17.21" at={2} out="राजसी-4" x={60} y={180} rot={1.5} size={96} seed="b" />
      <Title lines={[{ t: "RAJASIC:" }, { t: "FOR A RETURN,", c: GOLD }, { t: "OR GRUDGINGLY.", c: GOLD }]} at="राजसी-2" size={130} />
      <Tag text="RAJASIC" color={C.red} />
    </>
  );
};

/* s5 — tamasic: wrong place, time, person, no respect: tossed on the ground */
const S5: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const toss = lin(f, q("बिना") - 8, q("बिना") + 10);
  return (
    <>
      <Bg tint="#3a3a2a" />
      <Svg>
        <rect x={0} y={1700} width={1080} height={220} fill="#1d1530" />
        <Hand x={300} y={1240} sleeve="#5e5470" />
        <g transform={`translate(${480 + 260 * toss} ${1200 + 470 * toss * toss}) rotate(${toss * 160})`}><Gift x={0} y={0} s={0.8} dark /></g>
        <Figure x={880} y={1760} s={1.05} color={C.ink} lean={-6} />
      </Svg>
      <TopShade h={800} a={0.55} />
      <Label title={"अदेशकाले यद्दानम्\nअपात्रेभ्यश्च दीयते"} refx="भगवद् गीता 17.22" at={2} out="तामसी-4" x={60} y={180} rot={-1.5} size={96} seed="c" />
      <Title lines={[{ t: "TAMASIC:" }, { t: "WRONG PLACE, TIME,", c: GOLD }, { t: "WRONG PERSON,", c: GOLD }, { t: "NO RESPECT.", c: C.red }]} at="तामसी-2" size={110} />
      <Tag text="TAMASIC" color="#5e5470" />
    </>
  );
};

/* s6 — give today, no photo, no post, with respect */
const S6: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const cross = lin(f, q("फ़ोटो") - 2, q("फ़ोटो") + 8);
  return (
    <>
      <Bg tint="#2c7440" />
      <Svg>
        <Phone x={300} y={1300} s={1.1} rot={-6}>
          <circle cx={0} cy={-10} r={50} fill="none" stroke={C.cream} strokeWidth={10} />
          <rect x={-60} y={-70} width={120} height={20} rx={6} fill={C.cream} opacity={0.6} />
        </Phone>
        <line x1={160} y1={1100} x2={160 + 280 * cross} y2={1100 + 400 * cross} stroke={C.red} strokeWidth={22} strokeLinecap="round" />
        <Hand x={700} y={1500} s={0.8} sleeve={C.leafDark} />
        <g transform="translate(850 1450)"><Gift x={0} y={0} s={0.7} color={C.leafDark} /></g>
      </Svg>
      <TopShade h={760} a={0.5} />
      <Title lines={[{ t: "GIVE TODAY." }, { t: "NO PHOTO. NO POST.", c: GOLD }]} at={0} out="और-4" size={130} />
      <Title lines={[{ t: "AND GIVE" }, { t: "WITH RESPECT.", c: GOLD }]} at="और-2" size={160} />
    </>
  );
};

const S7: React.FC = () => <CtaScene sendSub="WHO GIVES WITH AN OPEN HEART" comment="सात्त्विक" next="“GOD IN WATER”" nextRef="GITA 7.8" nextAt="कल" />;

const R = makeFlatReel({
  timing,
  n: "41",
  scenes: { s1: S1, s2: S2, s3: S3, s4: S4, s5: S5, s6: S6, s7: S7 },
  beds: [
    { src: "sfx/battlefield.mp3", scenes: ["s2"], vol: 0.2 },
    { src: "sfx/fields.mp3", scenes: ["s3", "s6"], vol: 0.12 },
  ],
  hits: (tl) => {
    const at = (id: string, w: string) => tl.sceneFrames(id).from + tl.cue(id, w);
    return [
      { src: "sfx/pop.wav", at: 4, vol: 0.08, dur: 12 },
      { src: "sfx/pop.wav", at: 10, vol: 0.08, dur: 12 },
      { src: "sfx/pop.wav", at: 16, vol: 0.08, dur: 12 },
      { src: "sfx/error.wav", at: at("s1", "तामसी") - 4, vol: 0.08, dur: 20 },
      { src: "sfx/swish.wav", at: at("s5", "बिना") - 8, vol: 0.1, dur: 25 },
      { src: "sfx/stamp.wav", at: at("s6", "फ़ोटो") - 2, vol: 0.1, dur: 15 },
    ];
  },
  cover: { scene: "s1", frame: 40 },
});
export const FlatStory41 = R.Reel;
export const FlatStory41Cover = R.Cover;
export const FLATSTORY41_FRAMES = R.frames;
