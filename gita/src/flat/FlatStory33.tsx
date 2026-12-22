// Story 33 · Be like the tortoise (Gita 2.58). Flat motion graphics.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { Timing } from "../lib/timeline";
import timingJson from "../reels/story33/timing.json";
import { GOLD, Label, Title, TopShade, useQ } from "../story/Story01";
import { Birds, C, Coin, Figure, Heart, Ridge, Sky, lin, pop } from "./kit";
import { ChariotScene, CtaScene, Svg, makeFlatReel } from "./frame";
import { Bag, ClockFace, Phone, Seated } from "./props";

const timing = timingJson as unknown as Timing;

/** Side-view tortoise; k = 0 limbs out (walking), 1 = all pulled in. Centre of shell base at (x, y). */
const Tortoise: React.FC<{ x: number; y: number; s?: number; k: number; walk?: boolean }> = ({ x, y, s = 1, k, walk }) => {
  const f = useCurrentFrame();
  const step = walk ? Math.sin(f / 4) * 10 * (1 - k) : 0;
  const out = 1 - k;
  const leg = (lx: number, ph: number) => (
    <rect x={lx - 22} y={-10 + (walk ? Math.sin(f / 4 + ph) * 6 * out : 0)} width={44} height={20 + 60 * out} rx={18} fill="#7a9a4a" />
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={70} rx={260} ry={22} fill="#000" opacity={0.2} />
      {leg(-150 + step, 0)}
      {leg(-60 - step, 1.5)}
      {leg(70 + step, 3)}
      {leg(160 - step, 4.5)}
      {/* tail */}
      <path d={`M ${-230 + 40 * k} -10 L ${-230 - 40 * out} 10 L ${-230 + 40 * k} 18 Z`} fill="#7a9a4a" />
      {/* head on neck */}
      <g transform={`translate(${200 + 110 * out} ${-40 - 30 * out}) scale(${0.4 + 0.6 * out})`}>
        <path d="M -120 40 Q -40 20 0 0 L 10 40 Q -40 60 -120 60 Z" fill="#7a9a4a" />
        <ellipse cx={20} cy={10} rx={60} ry={46} fill="#8aaa5a" />
      </g>
      {/* shell */}
      <path d="M -250 0 Q -240 -230 0 -240 Q 240 -230 250 0 Z" fill="#5a7a3a" />
      <path d="M -250 0 L 250 0" stroke="#3d5a26" strokeWidth={14} />
      {[[-140, -60], [0, -100], [140, -60], [-70, -170], [70, -170]].map(([hx, hy], i) => (
        <path key={i} d={`M ${hx - 50} ${hy} L ${hx - 25} ${hy - 42} L ${hx + 25} ${hy - 42} L ${hx + 50} ${hy} L ${hx + 25} ${hy + 42} L ${hx - 25} ${hy + 42} Z`} fill="#6f9248" stroke="#3d5a26" strokeWidth={8} />
      ))}
    </g>
  );
};

const Land: React.FC = () => (
  <>
    <Sky stops={["#22184a", "#8a3d6a", "#f2a65a"]} sunY={1150} sunR={180} rise={20} />
    <Ridge y={1250} amp={30} color="#6a3a5c" seed="t1" drift={0.1} />
    <Svg><rect x={0} y={1480} width={1080} height={440} fill="#3a2a46" /></Svg>
    <Ridge y={1480} amp={12} color="#3a2a46" seed="t2" drift={0.2} />
  </>
);

/* s1 — a shadow passes, the tortoise pulls everything in */
const S1: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const hide = q("खींच") - 8;
  const k = lin(f, hide, hide + 12);
  const hawk = lin(f, q("खतरा") - 4, hide + 30);
  return (
    <>
      <Land />
      <Birds n={3} seed="t" />
      <Svg>
        <g transform={`translate(${-200 + 1500 * hawk} ${560 + Math.sin(hawk * 6) * 40})`}>
          <path d="M -120 0 Q -60 -50 0 0 Q 60 -50 120 0 Q 60 -20 0 10 Q -60 -20 -120 0 Z" fill={C.ink} />
        </g>
        <Tortoise x={540 - 80 * (1 - k) + lin(f, 0, hide) * 80} y={1560} s={1.1} k={k} walk />
      </Svg>
      <TopShade h={760} a={0.5} />
      <Title lines={[{ t: "DANGER?" }, { t: "IT PULLS EVERYTHING IN.", c: GOLD }]} at={0} out="कृष्ण-4" size={130} />
      <Title lines={[{ t: "KRISHNA'S PICTURE" }, { t: "OF A STEADY MIND.", c: GOLD }]} at="कृष्ण-2" size={125} />
    </>
  );
};

const S2: React.FC = () => <ChariotScene title={[{ t: "CHAPTER 2," }, { t: "VERSE 58.", c: GOLD }]} chapter="भगवद् गीता · अध्याय 2" />;

/* s3 — like a tortoise drawing in its limbs */
const S3: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const k = lin(f, q("समेट") - 10, q("समेट") + 12);
  return (
    <>
      <Land />
      <Svg><Tortoise x={540} y={1560} s={1.3} k={k} /></Svg>
      <TopShade h={800} a={0.55} />
      <Label title={"यदा संहरते चायं\nकूर्मोऽङ्गानीव सर्वशः"} refx="भगवद् गीता 2.58" at={2} out="जैसे-4" x={60} y={180} rot={-1.5} size={96} seed="a" />
      <Title lines={[{ t: "AS A TORTOISE" }, { t: "DRAWS IN ITS LIMBS…", c: GOLD }]} at="जैसे-2" size={130} />
    </>
  );
};

/* s4 — the senses reach out to things; the steady one pulls them back */
const OBJ = [
  { a: -150, draw: () => <Phone x={0} y={0} s={0.35} /> },
  { a: -105, draw: () => <Bag s={0.7} /> },
  { a: -60, draw: () => <Coin x={0} y={0} r={42} /> },
  { a: -20, draw: () => <Heart s={0.9} /> },
  { a: 20, draw: () => <g><circle r={36} fill={C.cream} /><path d="M -14 14 L -14 -24 L 22 -30 L 22 8" stroke={C.ink} strokeWidth={8} fill="none" /></g> },
];
const S4: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const back = lin(f, q("वापस") - 4, q("वापस") + 16);
  const steady = lin(f, q("स्थिर") - 4, q("स्थिर") + 14);
  const cx = 540, cy = 1300;
  return (
    <>
      <AbsoluteFill style={{ background: "linear-gradient(#1d1542, #2a1d55 60%, #3a2464)" }} />
      <Svg>
        {OBJ.map((o, i) => {
          const ang = ((o.a - 65) * Math.PI) / 180;
          const R = 400;
          const ox = cx + Math.cos(ang) * R, oy = cy - 120 + Math.sin(ang) * R * 0.9;
          const reach = 1 - back;
          const tx = cx + (ox - cx) * reach * 0.82, ty = cy - 170 + (oy - cy + 170) * reach * 0.82;
          return (
            <g key={i}>
              <g transform={`translate(${ox} ${oy}) scale(${0.9 + 0.08 * Math.sin(f / 8 + i)})`} opacity={1 - 0.5 * back}>{o.draw()}</g>
              {reach > 0.02 && <line x1={cx} y1={cy - 170} x2={tx} y2={ty} stroke={C.gold} strokeWidth={10} strokeLinecap="round" opacity={0.8} />}
              {reach > 0.02 && <circle cx={tx} cy={ty} r={14} fill={C.gold} />}
            </g>
          );
        })}
        <Seated x={cx} y={cy + 230} s={1.1} color={C.ink} glow={steady} />
      </Svg>
      <TopShade h={800} a={0.55} />
      <Label title={"इन्द्रियाणीन्द्रियार्थेभ्यस्\nतस्य प्रज्ञा प्रतिष्ठिता"} refx="भगवद् गीता 2.58" at={2} out="वैसे-4" x={50} y={180} rot={1.5} size={90} seed="b" />
      <Title lines={[{ t: "PULL THE SENSES BACK…" }, { t: "THE MIND GOES STEADY.", c: GOLD }]} at="वैसे-2" size={104} />
    </>
  );
};

/* s5 — the phone: every notification a hand pulling you out */
const S5: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const hands = q("हर") - 4;
  return (
    <>
      <AbsoluteFill style={{ background: "linear-gradient(#140f2e, #2a1d55 60%, #3a2464)" }} />
      <Svg>
        <Phone x={540} y={1180} s={1.5} glow={0.8 + 0.2 * Math.sin(f / 3)} />
        {Array.from({ length: 6 }).map((_, i) => {
          const at = hands + i * 5;
          const p = pop(f, at, 10);
          if (f < at) return null;
          const side = i % 2 ? 1 : -1;
          const y = 960 + Math.floor(i / 2) * 170;
          const x2 = 540 + side * (260 + 160 * p + Math.sin(f / 5 + i) * 14);
          return (
            <g key={i}>
              <line x1={540 + side * 120} y1={y} x2={x2} y2={y + 30} stroke={C.cream} strokeWidth={14} strokeLinecap="round" />
              <circle cx={x2} cy={y + 30} r={26} fill={C.cream} />
              <circle cx={540 + side * 120} cy={y} r={20} fill={C.red} />
            </g>
          );
        })}
        <g transform={`translate(${540 + Math.sin(f / 4) * 6} 1820)`}><Figure x={0} y={0} s={0.55} color={C.ink} lean={Math.sin(f / 6) * 6} /></g>
      </Svg>
      <TopShade h={720} a={0.5} />
      <Title lines={[{ t: "TODAY'S BIGGEST PULL:" }, { t: "THIS PHONE.", c: GOLD }]} at={0} out="हर-4" size={130} />
      <Title lines={[{ t: "EVERY NOTIFICATION:" }, { t: "A HAND PULLING YOU OUT.", c: GOLD }]} at="हर-2" size={110} />
    </>
  );
};

/* s6 — one hour before sleep, phone in another room */
const S6: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const move = lin(f, q("दूसरे") - 6, q("दूसरे") + 24);
  return (
    <>
      <AbsoluteFill style={{ background: "linear-gradient(#1a1336, #2a1d50 60%, #322257)" }} />
      <Svg>
        <rect x={720} y={1000} width={260} height={560} rx={10} fill="#140e2a" />
        <rect x={730} y={1010} width={240} height={540} rx={8} fill="#3a2a5c" />
        <circle cx={940} cy={1290} r={12} fill={C.gold} />
        <g transform={`translate(${300 + 560 * move} ${1300 - 60 * Math.sin(move * Math.PI)}) rotate(${move * 20}) scale(${1 - 0.5 * move})`}><Phone x={0} y={0} s={0.8} /></g>
        <ClockFace x={260} y={700 + 300} r={120} t={0.92} label="1 HR" />
      </Svg>
      <TopShade h={720} a={0.5} />
      <Title lines={[{ t: "1 HOUR BEFORE SLEEP:" }, { t: "PHONE IN ANOTHER ROOM.", c: GOLD }]} at={0} size={110} />
    </>
  );
};

const S7: React.FC = () => <CtaScene sendSub="WHO SCROLLS IN BED" comment="कछुआ" next="“TRIED AND FAILED?”" nextRef="GITA 6.37–40" nextAt="कल" />;

const R = makeFlatReel({
  timing,
  n: "33",
  scenes: { s1: S1, s2: S2, s3: S3, s4: S4, s5: S5, s6: S6, s7: S7 },
  beds: [
    { src: "sfx/fields.mp3", scenes: ["s1", "s3"], vol: 0.13 },
    { src: "sfx/battlefield.mp3", scenes: ["s2"], vol: 0.2 },
  ],
  hits: (tl) => {
    const at = (id: string, w: string) => tl.sceneFrames(id).from + tl.cue(id, w);
    return [
      { src: "sfx/whoosh-air.mp3", at: at("s1", "खतरा"), vol: 0.1, dur: 30 },
      { src: "sfx/pop.wav", at: at("s1", "खींच") - 6, vol: 0.1, dur: 15 },
      { src: "sfx/swish.wav", at: at("s4", "वापस") - 4, vol: 0.1, dur: 30 },
      ...[0, 5, 10, 15, 20, 25].map((d) => ({ src: "sfx/tick.wav", at: at("s5", "हर") - 4 + d, vol: 0.07, dur: 10 })),
    ];
  },
  cover: { scene: "s1", frame: 70 },
});
export const FlatStory33 = R.Reel;
export const FlatStory33Cover = R.Cover;
export const FLATSTORY33_FRAMES = R.frames;
