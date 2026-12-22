// Story 30 · The ocean that never overflows (Gita 2.70). Flat motion graphics.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { Timing } from "../lib/timeline";
import timingJson from "../reels/story30/timing.json";
import { GOLD, Label, Title, TopShade, useQ } from "../story/Story01";
import { Birds, C, Coin, Figure, Heart, Sky, lin, pop } from "./kit";
import { ChariotScene, CtaScene, Svg, makeFlatReel } from "./frame";
import { Bag, ClockFace, Phone, River, Seated } from "./props";

const timing = timingJson as unknown as Timing;
const SEA = 1120; // sea surface y

/* ---------- the ocean with rivers pouring in ---------- */
const Ocean: React.FC<{ rivers?: number; dusk?: boolean }> = ({ rivers = 1, dusk }) => {
  const f = useCurrentFrame();
  return (
    <>
      <Sky stops={dusk ? ["#1d1542", "#5a2b6b", "#c25a4c"] : ["#22184a", "#7a3d6a", "#f2a65a"]} sunY={SEA} sunR={170} rise={0} />
      <Birds n={4} seed="o" />
      <Svg>
        <rect x={0} y={SEA} width={1080} height={1920 - SEA} fill="#2a5aa8" />
        <rect x={0} y={SEA} width={1080} height={1920 - SEA} fill="url(#seag)" />
        <defs>
          <linearGradient id="seag" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f2a65a" stopOpacity={0.45} />
            <stop offset="0.25" stopColor="#3b6fd0" stopOpacity={0} />
            <stop offset="1" stopColor="#0f2252" stopOpacity={0.85} />
          </linearGradient>
        </defs>
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <rect key={i} x={((i * 260 + f * (0.5 + (i % 3) * 0.2)) % 1400) - 250} y={SEA + 40 + i * 110} width={180 + (i % 3) * 70} height={7} rx={3} fill="#cfe6ff" opacity={0.22} />
        ))}
        {/* land on both sides */}
        <path d={`M 0 ${SEA - 120} Q 160 ${SEA - 170} 300 ${SEA - 40} Q 360 ${SEA + 60} 260 ${SEA + 260} Q 140 ${SEA + 420} 0 ${SEA + 520} Z`} fill="#3a2a56" />
        <path d={`M 1080 ${SEA - 90} Q 900 ${SEA - 150} 790 ${SEA - 20} Q 740 ${SEA + 80} 830 ${SEA + 300} Q 940 ${SEA + 460} 1080 ${SEA + 560} Z`} fill="#3a2a56" />
        <g opacity={rivers}>
          <River d={`M -30 ${SEA - 60} C 90 ${SEA - 40} 140 ${SEA + 80} 300 ${SEA + 120}`} />
          <River d={`M -30 ${SEA + 300} C 80 ${SEA + 260} 160 ${SEA + 250} 230 ${SEA + 280}`} w={20} />
          <River d={`M 1110 ${SEA - 40} C 990 ${SEA - 20} 930 ${SEA + 90} 790 ${SEA + 140}`} />
          <River d={`M 1110 ${SEA + 360} C 1000 ${SEA + 320} 920 ${SEA + 330} 850 ${SEA + 360}`} w={20} />
        </g>
      </Svg>
    </>
  );
};

/** "LEVEL: SAME" marker on the sea. */
const Level: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  const p = lin(f, at, at + 14);
  return (
    <Svg>
      <line x1={330} y1={SEA + 4} x2={330 + 420 * p} y2={SEA + 4} stroke={C.cream} strokeWidth={6} strokeDasharray="18 14" />
      <g opacity={p} transform={`translate(560 ${SEA - 70})`}>
        <rect x={-150} y={-40} width={300} height={70} rx={16} fill={C.cream} />
        <text x={0} y={14} textAnchor="middle" fontFamily="Anton" fontSize={44} fill={C.ink}>LEVEL: SAME</text>
      </g>
    </Svg>
  );
};

/* s1 — hook */
const S1: React.FC = () => {
  const q = useQ();
  return (
    <>
      <Ocean />
      <Level at={q("फिर") - 2} />
      <TopShade h={760} a={0.5} />
      <Title lines={[{ t: "THOUSANDS OF RIVERS" }, { t: "POUR IN…", c: GOLD }]} at={0} out="फिर-4" size={135} />
      <Title lines={[{ t: "THE OCEAN" }, { t: "NEVER OVERFLOWS.", c: GOLD }]} at="फिर-2" size={140} />
    </>
  );
};

const S2: React.FC = () => <ChariotScene title={[{ t: "CHAPTER 2," }, { t: "VERSE 70.", c: GOLD }]} chapter="भगवद् गीता · अध्याय 2" />;

/* s3 — 2.70 first half: always filling, never moved */
const S3: React.FC = () => {
  const q = useQ();
  return (
    <>
      <Ocean />
      <Level at={q("जैसे") + 6} />
      <TopShade h={800} a={0.55} />
      <Label title={"आपूर्यमाणमचलप्रतिष्ठं\nसमुद्रमापः प्रविशन्ति यद्वत्"} refx="भगवद् गीता 2.70" at={2} out="जैसे-4" x={50} y={180} rot={-1.5} size={88} seed="a" />
      <Title lines={[{ t: "ALWAYS FILLING." }, { t: "NEVER MOVED.", c: GOLD }]} at="जैसे-2" size={140} />
    </>
  );
};

/* s4 — desires flow into a calm person and settle; the chaser runs after them */
const ICONS = [
  (s: number) => <Bag s={s} />,
  (s: number) => <Phone x={0} y={0} s={s * 0.38} />,
  (s: number) => <Coin x={0} y={0} r={46 * s} />,
  (s: number) => <Heart s={s * 0.9} />,
];
const S4: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const calm = q("वैसे") - 4;
  const chase = q("पीछे") - 6;
  const cx = 540, cy = 1500;
  return (
    <>
      <AbsoluteFill style={{ background: "linear-gradient(#1d1542, #2a1d55 50%, #2a5aa8)" }} />
      <Svg>
        <ellipse cx={cx} cy={cy - 20} rx={420} ry={120} fill="#3b6fd0" opacity={0.35} />
        {[0, 1, 2].map((k) => {
          const t = ((f + k * 30) % 90) / 90;
          return <ellipse key={k} cx={cx} cy={cy - 20} rx={160 + t * 280} ry={40 + t * 80} stroke="#cfe6ff" strokeWidth={4} fill="none" opacity={(1 - t) * 0.5} />;
        })}
        {/* desires stream in from the edges and dissolve near the person */}
        {f >= calm - 10 && Array.from({ length: 10 }).map((_, i) => {
          const start = calm - 10 + i * 9;
          const t = lin(f, start, start + 46);
          if (t <= 0 || t >= 1) return null;
          const side = i % 2 ? 1 : -1;
          const x = cx + side * (560 - 470 * t);
          const y = 900 + 520 * t + Math.sin(t * 6 + i) * 30;
          return <g key={i} transform={`translate(${x} ${y})`} opacity={t < 0.8 ? 1 : (1 - t) * 5}>{ICONS[i % 4](0.8 - 0.4 * t)}</g>;
        })}
        <Seated x={cx} y={cy + 40} s={1.1} color={C.ink} glow={lin(f, calm, calm + 30)} />
        {/* the chaser: runs after a bag that keeps moving away */}
        {f >= chase && (
          <g opacity={lin(f, chase, chase + 8)}>
            <g transform={`translate(${900 - lin(f, chase, chase + 90) * 140} 1860)`}>
              <Figure x={0} y={0} s={0.9} color="#0f0a1e" lean={-14} armUp={0.9} />
            </g>
            <g transform={`translate(${700 - lin(f, chase, chase + 90) * 180} ${1640 + Math.sin(f / 4) * 12})`}><Bag s={0.85} /></g>
          </g>
        )}
      </Svg>
      <TopShade h={820} a={0.55} />
      <Label title={"तद्वत्कामा यं प्रविशन्ति सर्वे\nस शान्तिमाप्नोति न कामकामी"} refx="भगवद् गीता 2.70" at={2} out="वैसे-4" x={50} y={180} rot={1.5} size={88} seed="b" />
      <Title lines={[{ t: "DESIRES FLOW IN." }, { t: "HE STAYS AT PEACE.", c: GOLD }]} at="वैसे-2" out="पीछे-6" size={125} />
      <Title lines={[{ t: "NOT THE ONE" }, { t: "WHO CHASES THEM.", c: GOLD }]} at="पीछे-4" size={135} />
    </>
  );
};

/* s5 — swept away, or the ocean? */
const S5: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const sw = q("बहोगे") - 4;
  const oc = q("समंदर") - 4;
  return (
    <>
      <Ocean dusk rivers={1} />
      <Svg>
        {/* a small boat swept down the left river */}
        <g transform={`translate(${60 + lin(f, sw, sw + 60) * 220} ${SEA - 50 + lin(f, sw, sw + 60) * 150}) rotate(${Math.sin(f / 3) * 14})`} opacity={f >= sw - 4 ? 1 : 0}>
          <path d="M -50 0 L 50 0 L 34 24 L -34 24 Z" fill={C.wood} />
          <Figure x={0} y={0} s={0.22} color={C.ink} armUp={1} />
        </g>
        <circle cx={540} cy={SEA + 330} r={190} stroke={C.gold} strokeWidth={8} strokeDasharray="20 16" fill="none" opacity={lin(f, oc, oc + 10)} />
        <g opacity={lin(f, oc, oc + 10)}><Seated x={540} y={SEA + 430} s={0.75} color={C.ink} glow={1} /></g>
      </Svg>
      <TopShade h={760} a={0.55} />
      <Title lines={[{ t: "DESIRES WILL" }, { t: "COME LIKE RIVERS.", c: GOLD }]} at={0} out="बहोगे-4" size={135} />
      <Title lines={[{ t: "SWEPT AWAY…" }, { t: "OR THE OCEAN?", c: GOLD }]} at="बहोगे-2" size={145} />
    </>
  );
};

/* s6 — the 24-hour rule */
const S6: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const wait = q("चौबीस") - 4;
  const ok = q("कल") - 2;
  const t = lin(f, wait, ok);
  return (
    <>
      <AbsoluteFill style={{ background: "linear-gradient(#22184a, #3a2a5c 60%, #4a2a66)" }} />
      <Svg>
        <Phone x={300} y={1340} s={1.2} rot={-6}>
          <g transform="translate(0 -20)"><Bag s={1.1} /></g>
          <rect x={-70} y={90} width={140} height={46} rx={12} fill={f >= ok ? C.leaf : C.red} />
          <text x={0} y={124} textAnchor="middle" fontFamily="Anton" fontSize={32} fill={C.cream}>{f >= ok ? "BUY" : "WAIT"}</text>
        </Phone>
        <g transform={`scale(1)`} opacity={lin(f, wait - 6, wait + 4)}>
          <ClockFace x={770} y={1300} r={190} t={t} label="24 H" />
        </g>
        {f >= ok && <g transform={`translate(770 1560) scale(${pop(f, ok, 10)})`}><circle r={46} fill={C.leaf} /><path d="M -20 0 L -4 16 L 22 -14" stroke={C.cream} strokeWidth={10} fill="none" strokeLinecap="round" /></g>}
      </Svg>
      <TopShade h={760} a={0.5} />
      <Title lines={[{ t: "WANT TO BUY" }, { t: "SOMETHING?", c: GOLD }]} at={0} out="चौबीस-4" size={150} />
      <Title lines={[{ t: "WAIT" }, { t: "24 HOURS.", c: GOLD }]} at="चौबीस-2" out="कल-4" size={170} />
      <Title lines={[{ t: "STILL NEED IT?" }, { t: "THEN BUY.", c: GOLD }]} at="कल-2" size={150} />
    </>
  );
};

const S7: React.FC = () => <CtaScene sendSub="WHO WANTS EVERYTHING NOW" comment="समंदर" next="“NECTAR OR POISON?”" nextRef="GITA 18.37–38" nextAt="कल" />;

const R = makeFlatReel({
  timing,
  n: "30",
  scenes: { s1: S1, s2: S2, s3: S3, s4: S4, s5: S5, s6: S6, s7: S7 },
  beds: [
    { src: "sfx/storm.mp3", scenes: ["s1"], vol: 0.1 },
    { src: "sfx/battlefield.mp3", scenes: ["s2"], vol: 0.2 },
    { src: "sfx/fields.mp3", scenes: ["s3", "s4", "s5"], vol: 0.13 },
  ],
  hits: (tl) => {
    const at = (id: string, w: string) => tl.sceneFrames(id).from + tl.cue(id, w);
    return [
      { src: "sfx/boom.mp3", at: 0, vol: 0.18 },
      { src: "sfx/swish.wav", at: at("s5", "बहोगे") - 4, vol: 0.1, dur: 30 },
      { src: "sfx/tick.wav", at: at("s6", "चौबीस"), vol: 0.1, dur: 20 },
      { src: "sfx/check.wav", at: at("s6", "कल"), vol: 0.1, dur: 20 },
    ];
  },
  cover: { scene: "s1", frame: 72 },
});
export const FlatStory30 = R.Reel;
export const FlatStory30Cover = R.Cover;
export const FLATSTORY30_FRAMES = R.frames;
