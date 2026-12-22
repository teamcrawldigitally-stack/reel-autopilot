// Story 35 · Three kinds of food (Gita 17.8–10). Flat motion graphics.
import React from "react";
import { AbsoluteFill, random, useCurrentFrame } from "remotion";
import type { Timing } from "../lib/timeline";
import timingJson from "../reels/story35/timing.json";
import { GOLD, Label, Title, TopShade, useQ } from "../story/Story01";
import { C, Mango, lin, pop } from "./kit";
import { ChariotScene, CtaScene, Svg, makeFlatReel } from "./frame";

const timing = timingJson as unknown as Timing;

/* ---------- food drawn flat ---------- */
const Thali: React.FC<{ x: number; y: number; r: number }> = ({ x, y, r }) => (
  <g>
    <circle cx={x} cy={y + 14} r={r} fill="#000" opacity={0.25} />
    <circle cx={x} cy={y} r={r} fill="#b9bdc9" />
    <circle cx={x} cy={y} r={r * 0.88} fill="#d6d9e2" />
  </g>
);
const Katori: React.FC<{ x: number; y: number; r: number; fill: string }> = ({ x, y, r, fill }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill="#9da2b0" />
    <circle cx={x} cy={y} r={r * 0.84} fill={fill} />
  </g>
);
const Chilli: React.FC<{ x: number; y: number; rot: number; s?: number }> = ({ x, y, rot, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -10 -60 Q 30 -10 0 70 Q -30 20 -10 -60 Z" fill="#d9302a" />
    <path d="M -10 -60 Q -6 -80 6 -84" stroke={C.leafDark} strokeWidth={8} fill="none" strokeLinecap="round" />
  </g>
);
const Steam: React.FC<{ x: number; y: number; color?: string; n?: number }> = ({ x, y, color = C.cream, n = 3 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => {
        const t = ((f + i * 14) % 42) / 42;
        return <path key={i} d={`M ${x - 40 + i * 40} ${y - t * 120} q 16 -20 0 -40 q -16 -20 0 -40`} stroke={color} strokeWidth={8} fill="none" opacity={Math.sin(t * Math.PI) * 0.8} strokeLinecap="round" />;
      })}
    </g>
  );
};
const Flies: React.FC<{ x: number; y: number }> = ({ x, y }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {[0, 1, 2, 3].map((i) => {
        const a = f / (6 + i) + i * 2;
        return <circle key={i} cx={x + Math.cos(a) * (70 + i * 14)} cy={y - 80 + Math.sin(a * 1.3) * 40} r={7} fill="#111" />;
      })}
    </g>
  );
};
const Chip: React.FC<{ text: string; at: string; x: number; y: number; color: string; dark?: boolean }> = ({ text, at, x, y, color, dark }) => {
  const f = useCurrentFrame();
  const q = useQ();
  const a = q(at) - 2;
  if (f < a) return null;
  const p = pop(f, a, 11);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `scale(${p}) rotate(${(x % 7) - 3}deg)`, background: color, color: dark ? C.ink : C.cream, fontFamily: "Anton", fontSize: 58, padding: "8px 24px", borderRadius: 14, boxShadow: "0 8px 16px rgba(0,0,0,0.35)" }}>{text}</div>
  );
};
const Tag: React.FC<{ text: string; color: string }> = ({ text, color }) => {
  const f = useCurrentFrame();
  return <div style={{ position: "absolute", right: 60, top: 1720, transform: `scale(${pop(f, 6, 10)}) rotate(-4deg)`, background: color, color: C.cream, fontFamily: "Anton", fontSize: 76, padding: "6px 30px", borderRadius: 16 }}>{text}</div>;
};
const Bg: React.FC<{ tint: string }> = ({ tint }) => <AbsoluteFill style={{ background: `linear-gradient(#1d1542, #2a1d55 55%, ${tint})` }} />;

const Sattvic: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Katori x={-70} y={-60} r={90} fill="#f7f3e8" />
    <g transform="translate(90 -70)"><Mango s={0.7} /></g>
    {[[-110, 70], [-60, 90], [-10, 75]].map(([gx, gy], i) => <ellipse key={i} cx={gx} cy={gy} rx={40} ry={22} fill={C.leaf} transform={`rotate(${-20 + i * 20} ${gx} ${gy})`} />)}
    <circle cx={80} cy={70} r={40} fill="#e5483a" /><circle cx={92} cy={58} r={10} fill="#ff9b8a" />
  </g>
);
const Rajasic: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Katori x={0} y={0} r={130} fill="#c2451f" />
    {[-60, -20, 20, 60].map((cx, i) => <Chilli key={i} x={cx} y={-10 + (i % 2) * 20} rot={-30 + i * 22} s={0.7} />)}
    <Steam x={0} y={-130} color="#ff9a6a" />
  </g>
);
const Tamasic: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Katori x={0} y={0} r={130} fill="#6b6150" />
      {Array.from({ length: 7 }).map((_, i) => <circle key={i} cx={-70 + (random("t" + i) * 140)} cy={-50 + random("u" + i) * 100} r={14 + random("r" + i) * 12} fill="#857a60" />)}
      {[0, 1, 2].map((i) => <path key={i} d={`M ${-50 + i * 50} -130 q 14 -20 0 -40 q -14 -20 0 -40`} stroke="#8fae5a" strokeWidth={8} fill="none" opacity={0.6 + 0.3 * Math.sin(f / 5 + i)} />)}
      <Flies x={0} y={0} />
    </g>
  );
};

/* s1 — a thali with three bowls */
const S1: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Bg tint="#4a2a66" />
      <Svg>
        <g transform={`translate(540 1330) rotate(${f * 0.15}) translate(-540 -1330)`}>
          <Thali x={540} y={1330} r={420} />
          <Sattvic x={540} y={1110} s={0.8} />
          <Rajasic x={360} y={1470} s={0.85} />
          <Tamasic x={720} y={1470} s={0.85} />
        </g>
      </Svg>
      <TopShade h={760} a={0.5} />
      <Title lines={[{ t: "3 KINDS OF FOOD" }, { t: "IN THE GITA.", c: GOLD }]} at={0} out="आपकी-4" size={150} />
      <Title lines={[{ t: "WHICH ONE IS" }, { t: "ON YOUR PLATE?", c: GOLD }]} at="आपकी-2" size={150} />
    </>
  );
};

const S2: React.FC = () => <ChariotScene title={[{ t: "CHAPTER 17," }, { t: "VERSES 8–10.", c: GOLD }]} chapter="भगवद् गीता · अध्याय 17" />;

/* s3 — sattvic: life, strength, health, joy */
const S3: React.FC = () => (
  <>
    <Bg tint="#2c7440" />
    <Svg><Thali x={540} y={1420} r={330} /><Sattvic x={540} y={1420} s={1.4} /></Svg>
    <TopShade h={800} a={0.55} />
    <Label title={"आयुःसत्त्वबलारोग्य\nसुखप्रीतिविवर्धनाः"} refx="भगवद् गीता 17.8" at={2} out="सात्त्विक-4" x={60} y={180} rot={-1.5} size={96} seed="a" />
    <Title lines={[{ t: "SATTVIC FOOD" }, { t: "GROWS…", c: GOLD }]} at="सात्त्विक-2" size={150} />
    <Chip text="↑ LIFE" at="उम्र" x={70} y={600} color={C.leafDark} />
    <Chip text="↑ STRENGTH" at="ताकत" x={430} y={620} color={C.leafDark} />
    <Chip text="↑ HEALTH" at="सेहत" x={90} y={760} color={C.leafDark} />
    <Chip text="↑ JOY" at="खुशी" x={480} y={780} color={C.leafDark} />
    <Tag text="SATTVIC" color={C.leafDark} />
  </>
);

/* s4 — rajasic: too spicy, sour, salty, burning → pain and disease */
const S4: React.FC = () => (
  <>
    <Bg tint="#8a2a1e" />
    <Svg><Thali x={540} y={1420} r={330} /><Rajasic x={540} y={1420} s={1.6} /></Svg>
    <TopShade h={800} a={0.55} />
    <Label title={"कट्वम्ललवणात्युष्ण\nतीक्ष्णरूक्षविदाहिनः"} refx="भगवद् गीता 17.9" at={2} out="राजसी-4" x={60} y={180} rot={1.5} size={96} seed="b" />
    <Title lines={[{ t: "RAJASIC FOOD:" }, { t: "TOO MUCH OF…", c: GOLD }]} at="राजसी-2" size={150} />
    <Chip text="SPICY" at="तीखा" x={70} y={600} color={C.red} />
    <Chip text="SOUR" at="खट्टा" x={360} y={610} color={C.red} />
    <Chip text="SALTY" at="नमकीन" x={620} y={600} color={C.red} />
    <Chip text="BURNING" at="जलन" x={120} y={760} color={C.red} />
    <Chip text="→ PAIN & DISEASE" at="दुख" x={80} y={920} color={C.cream} dark />
    <Tag text="RAJASIC" color={C.red} />
  </>
);

/* s5 — tamasic: stale, tasteless, smelly, kept overnight */
const S5: React.FC = () => (
  <>
    <Bg tint="#3a3a2a" />
    <Svg><Thali x={540} y={1420} r={330} /><Tamasic x={540} y={1420} s={1.6} /></Svg>
    <TopShade h={800} a={0.55} />
    <Label title={"यातयामं गतरसं\nपूति पर्युषितं च यत्"} refx="भगवद् गीता 17.10" at={2} out="तामसी-4" x={60} y={180} rot={-1.5} size={96} seed="c" />
    <Title lines={[{ t: "TAMASIC FOOD:" }]} at="तामसी-2" size={150} />
    <Chip text="STALE" at="बासी" x={70} y={460} color="#5e5470" />
    <Chip text="TASTELESS" at="बेस्वाद" x={330} y={470} color="#5e5470" />
    <Chip text="SMELLY" at="बदबूदार" x={90} y={620} color="#5e5470" />
    <Chip text="KEPT OVERNIGHT" at="रात" x={370} y={630} color="#5e5470" />
    <Tag text="TAMASIC" color="#5e5470" />
  </>
);

/* s6 — add one fresh thing, remove one stale */
const S6: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const add = lin(f, q("जोड़ो") - 10, q("जोड़ो") + 6);
  const drop = lin(f, q("हटाओ") - 8, q("हटाओ") + 10);
  return (
    <>
      <Bg tint="#2c7440" />
      <Svg>
        <Thali x={540} y={1400} r={380} />
        <Katori x={360} y={1300} r={110} fill="#f7f3e8" />
        <g opacity={1 - drop} transform={`translate(${drop * 500} ${drop * -60})`}><Tamasic x={700} y={1300} s={0.8} /></g>
        <g transform={`translate(${540} ${1560 - (1 - add) * 900}) scale(${0.6 + 0.4 * add})`}><Sattvic x={0} y={0} s={0.9} /></g>
      </Svg>
      <TopShade h={760} a={0.5} />
      <Title lines={[{ t: "TODAY: ADD" }, { t: "ONE FRESH THING.", c: GOLD }]} at={0} out="और-4" size={140} />
      <Title lines={[{ t: "AND DROP" }, { t: "ONE STALE ONE.", c: GOLD }]} at="और-2" size={150} />
    </>
  );
};

const S7: React.FC = () => <CtaScene sendSub="WHO EATS OUT EVERY DAY" comment="आपकी थाली कौन सी है?" next="“THE STILL FLAME”" nextRef="GITA 6.19" nextAt="कल" />;

const R = makeFlatReel({
  timing,
  n: "35",
  scenes: { s1: S1, s2: S2, s3: S3, s4: S4, s5: S5, s6: S6, s7: S7 },
  beds: [
    { src: "sfx/fields.mp3", scenes: ["s1", "s3"], vol: 0.12 },
    { src: "sfx/battlefield.mp3", scenes: ["s2"], vol: 0.2 },
    { src: "sfx/fire-gates.mp3", scenes: ["s4"], vol: 0.08 },
  ],
  hits: (tl) => {
    const at = (id: string, w: string) => tl.sceneFrames(id).from + tl.cue(id, w);
    return [
      ...["उम्र", "ताकत", "सेहत", "खुशी"].map((w) => ({ src: "sfx/pop.wav", at: at("s3", w) - 2, vol: 0.07, dur: 12 })),
      ...["तीखा", "खट्टा", "नमकीन", "जलन"].map((w) => ({ src: "sfx/pop.wav", at: at("s4", w) - 2, vol: 0.07, dur: 12 })),
      ...["बासी", "बेस्वाद", "बदबूदार", "रात"].map((w) => ({ src: "sfx/pop.wav", at: at("s5", w) - 2, vol: 0.07, dur: 12 })),
      { src: "sfx/swish.wav", at: at("s6", "हटाओ") - 8, vol: 0.1, dur: 25 },
    ];
  },
  cover: { scene: "s1", frame: 60 },
});
export const FlatStory35 = R.Reel;
export const FlatStory35Cover = R.Cover;
export const FLATSTORY35_FRAMES = R.frames;
