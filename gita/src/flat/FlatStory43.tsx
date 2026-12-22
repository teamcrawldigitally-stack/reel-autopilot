// Story 43 · Who is the greatest yogi (Gita 6.32). Flat motion graphics.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { Timing } from "../lib/timeline";
import timingJson from "../reels/story43/timing.json";
import { GOLD, Label, Title, TopShade, useQ } from "../story/Story01";
import { C, Figure, Heart, Stars, lin, pop } from "./kit";
import { ChariotScene, CtaScene, Svg, makeFlatReel } from "./frame";
import { Seated } from "./props";

const timing = timingJson as unknown as Timing;

const Bg: React.FC = () => (
  <>
    <AbsoluteFill style={{ background: "linear-gradient(#140f2e, #2a1d55 60%, #3b2a66)" }} />
    <Stars n={40} maxY={900} />
  </>
);
const COLORS = ["#5fb7e6", "#e5483a", "#6cc37a", "#f48fb6", "#9a7ad0", "#f2a65a"];

/* s1 — the cave yogi, crossed out */
const S1: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const cross = lin(f, q("जवाब") - 2, q("जवाब") + 10);
  return (
    <>
      <Bg />
      <Svg>
        <path d="M 60 1820 Q 120 1080 540 1000 Q 960 1080 1020 1820 Z" fill="#3a2a56" />
        <path d="M 260 1820 Q 300 1340 540 1300 Q 780 1340 820 1820 Z" fill="#120c24" />
        <Seated x={540} y={1760} s={1.1} color="#2a1d4a" />
        <text x={540} y={1240} textAnchor="middle" fontFamily="Anton" fontSize={200} fill={GOLD} opacity={1 - cross}>?</text>
        <line x1={200} y1={1100} x2={200 + 680 * cross} y2={1100 + 680 * cross} stroke={C.red} strokeWidth={26} strokeLinecap="round" opacity={cross > 0.01 ? 1 : 0} />
        <line x1={880} y1={1100} x2={880 - 680 * cross} y2={1100 + 680 * cross} stroke={C.red} strokeWidth={26} strokeLinecap="round" opacity={cross > 0.01 ? 1 : 0} />
      </Svg>
      <TopShade h={760} a={0.5} />
      <Title lines={[{ t: "WHO IS THE" }, { t: "GREATEST YOGI?", c: GOLD }]} at={0} out="जवाब-4" size={150} />
      <Title lines={[{ t: "NOT ABOUT PENANCE." }, { t: "NOT ABOUT CAVES.", c: GOLD }]} at="जवाब-2" size={112} />
    </>
  );
};

const S2: React.FC = () => <ChariotScene title={[{ t: "CHAPTER 6," }, { t: "VERSE 32.", c: GOLD }]} chapter="भगवद् गीता · अध्याय 6" focus="krishna" />;

/* s3 — sees everyone like himself: the crowd takes on his colour */
const S3: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const same = lin(f, q("सबको") - 4, q("सबको") + 24);
  return (
    <>
      <Bg />
      <Svg>
        {COLORS.map((c, i) => {
          const a = (i / COLORS.length) * Math.PI * 2 - Math.PI / 2;
          const x = 540 + Math.cos(a) * 330, y = 1420 + Math.sin(a) * 220;
          const mix = lin(same, i / 8, i / 8 + 0.3);
          return <g key={i}><Figure x={x} y={y + 160} s={0.55} color={mix > 0.5 ? GOLD : c} /></g>;
        })}
        <circle cx={540} cy={1440} r={130 + 220 * same} fill={GOLD} opacity={0.1 * same} />
        <Figure x={540} y={1620} s={0.75} color={GOLD} />
      </Svg>
      <TopShade h={800} a={0.55} />
      <Label title={"आत्मौपम्येन सर्वत्र\nसमं पश्यति योऽर्जुन"} refx="भगवद् गीता 6.32" at={2} out="अर्जुन-4" x={60} y={180} rot={-1.5} size={96} seed="a" />
      <Title lines={[{ t: "WHO SEES EVERYONE" }, { t: "AS HIMSELF…", c: GOLD }]} at="अर्जुन-2" size={120} />
    </>
  );
};

/* s4 — feels others' joy and sorrow as his own: two hearts linked */
const S4: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const link = lin(f, q("और") - 4, q("और") + 12);
  const sad = f >= q("दुख") - 2 && f < q("वही") - 4;
  const glow = lin(f, q("वही") - 4, q("वही") + 10);
  return (
    <>
      <Bg />
      <Svg>
        {[340, 740].map((x, i) => (
          <g key={x}>
            <Figure x={x} y={1760} s={1.1} color={i ? "#5fb7e6" : C.ink} lean={sad ? (i ? 6 : -6) : 0} />
            <g transform={`translate(${x} ${1500}) scale(${0.9 + 0.1 * Math.sin(f / 6)})`}><Heart s={0.9} color={sad ? "#5e5470" : glow > 0 ? GOLD : C.red} /></g>
          </g>
        ))}
        <path d={`M 340 1500 Q 540 ${1380 - 40 * Math.sin(f / 8)} ${340 + 400 * link} 1500`} stroke={GOLD} strokeWidth={8} fill="none" strokeDasharray="16 12" opacity={link} />
      </Svg>
      <TopShade h={800} a={0.55} />
      <Label title={"सुखं वा यदि वा दुःखं\nस योगी परमो मतः"} refx="भगवद् गीता 6.32" at={2} out="और-4" x={60} y={180} rot={1.5} size={96} seed="b" />
      <Title lines={[{ t: "WHO FEELS OTHERS'" }, { t: "JOY AND PAIN", c: GOLD }, { t: "AS HIS OWN…", c: GOLD }]} at="और-2" out="वही-4" size={120} />
      <Title lines={[{ t: "HE IS THE" }, { t: "GREATEST YOGI.", c: GOLD }]} at="वही-2" size={150} />
    </>
  );
};

/* s5 — that ache is where yoga begins */
const S5: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const prick = lin(f, q("चुभे") - 4, q("चुभे") + 6);
  const glow = lin(f, q("वही") - 4, q("वही") + 14);
  return (
    <>
      <Bg />
      <Svg>
        <circle cx={540} cy={1320} r={260 * glow} fill={GOLD} opacity={0.15} />
        <g transform={`translate(540 1320) scale(${3.2 + 0.15 * prick * Math.sin(f)})`}><Heart s={1} color={glow > 0.5 ? GOLD : C.red} /></g>
        <g transform={`translate(${760 - 120 * prick} ${1120 + 90 * prick}) rotate(35)`}><path d="M 0 0 L 160 -16 L 160 16 Z" fill={C.cream} /></g>
      </Svg>
      <TopShade h={760} a={0.5} />
      <Title lines={[{ t: "SEE SOMEONE'S PAIN." }, { t: "DOES IT STING?", c: GOLD }]} at={0} out="वही-4" size={125} />
      <Title lines={[{ t: "THAT STING IS WHERE" }, { t: "YOGA BEGINS.", c: GOLD }]} at="वही-2" size={120} />
    </>
  );
};

/* s6 — ask one person "are you okay?" and really listen */
const S6: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const ask = pop(f, q("आप") - 4, 10);
  const listen = f >= q("सच") - 4;
  return (
    <>
      <Bg />
      <Svg>
        <Figure x={330} y={1760} s={1.1} color={C.ink} />
        <Figure x={760} y={1760} s={1.1} color="#5fb7e6" />
        <g transform={`translate(420 1120) scale(${ask})`}>
          <rect x={-10} y={-90} width={420} height={140} rx={40} fill={C.cream} />
          <path d="M 40 50 L 20 110 L 100 50 Z" fill={C.cream} />
          <text x={200} y={0} textAnchor="middle" fontFamily="Mukta" fontWeight={800} fontSize={64} fill={C.ink}>आप ठीक हो?</text>
        </g>
        {listen && (
          <g transform={`translate(330 1340) scale(${pop(f, q("सच") - 4, 10)})`}>
            {[0, 1, 2].map((i) => <path key={i} d={`M ${60 + i * 30} -60 Q ${110 + i * 40} 0 ${60 + i * 30} 60`} stroke={GOLD} strokeWidth={8} fill="none" opacity={0.5 + 0.5 * Math.sin(f / 4 + i)} />)}
          </g>
        )}
      </Svg>
      <TopShade h={760} a={0.5} />
      <Title lines={[{ t: "TODAY, ASK ONE PERSON:" }, { t: "ARE YOU OKAY?", c: GOLD }]} at={0} out="और-4" size={115} />
      <Title lines={[{ t: "THEN REALLY" }, { t: "LISTEN.", c: GOLD }]} at="और-2" size={170} />
    </>
  );
};

const S7: React.FC = () => <CtaScene sendSub="WHO FEELS EVERYONE'S PAIN" comment="उसे टैग करो, जो आपका दर्द समझता है" next="“THE GITA'S LAST VERSE”" nextRef="GITA 18.78" nextAt="कल" />;

const R = makeFlatReel({
  timing,
  n: "43",
  scenes: { s1: S1, s2: S2, s3: S3, s4: S4, s5: S5, s6: S6, s7: S7 },
  beds: [
    { src: "sfx/battlefield.mp3", scenes: ["s2"], vol: 0.2 },
    { src: "sfx/fields.mp3", scenes: ["s3", "s4", "s6"], vol: 0.12 },
  ],
  hits: (tl) => {
    const at = (id: string, w: string) => tl.sceneFrames(id).from + tl.cue(id, w);
    return [
      { src: "sfx/error.wav", at: at("s1", "जवाब") - 2, vol: 0.08, dur: 20 },
      { src: "sfx/flare.mp3", at: at("s4", "वही") - 4, vol: 0.1, dur: 40 },
      { src: "sfx/pop.wav", at: at("s5", "चुभे") - 4, vol: 0.1, dur: 12 },
      { src: "sfx/pop.wav", at: at("s6", "आप") - 4, vol: 0.08, dur: 12 },
    ];
  },
  cover: { scene: "s1", frame: 50 },
});
export const FlatStory43 = R.Reel;
export const FlatStory43Cover = R.Cover;
export const FLATSTORY43_FRAMES = R.frames;
