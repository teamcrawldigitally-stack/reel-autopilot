// Story 26 · Your best friend, your worst enemy (Gita 6.5). Flat motion graphics.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { Timing } from "../lib/timeline";
import timingJson from "../reels/story26/timing.json";
import { GOLD, Label, Title, TopShade, useQ } from "../story/Story01";
import { C, Figure, Halo, Stars, lin, pop } from "./kit";
import { ChariotScene, CtaScene, Svg, makeFlatReel } from "./frame";

const timing = timingJson as unknown as Timing;
const RED = "#ff5a43";

/** Front-facing person (head, shoulders, body). armsCrossed draws a bar across the chest. */
const Person: React.FC<{ x: number; y: number; s?: number; color: string; armsCrossed?: number; turn?: number }> = ({ x, y, s = 1, color, armsCrossed = 0, turn = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s * (1 - 0.5 * turn)} ${s})`}>
    <path d="M -120 0 L -110 -260 Q 0 -310 110 -260 L 120 0 Z" fill={color} />
    <circle cx={0} cy={-340} r={70} fill={color} />
    {armsCrossed > 0 && (
      <g opacity={armsCrossed}>
        <rect x={-130} y={-200} width={260} height={56} rx={28} fill="#000" opacity={0.35} />
        <rect x={-120} y={-170} width={240} height={50} rx={25} fill={color} stroke="#000" strokeOpacity={0.25} strokeWidth={4} />
      </g>
    )}
  </g>
);

/* ---------- s1: a mirror; the reflection folds its arms ---------- */
const Mirror: React.FC<{ x: number; y: number; rx?: number; ry?: number; children?: React.ReactNode; glass?: string; frame?: string }> = ({ x, y, rx = 300, ry = 440, children, glass = "#8f8bb8", frame = GOLD }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse rx={rx + 26} ry={ry + 26} fill={frame} />
    <ellipse rx={rx} ry={ry} fill={glass} />
    <clipPath id={`m${x}`}><ellipse rx={rx} ry={ry} /></clipPath>
    <g clipPath={`url(#m${x})`}>
      {children}
      <path d={`M ${-rx} ${-ry * 0.4} L ${-rx * 0.2} ${-ry} L ${-rx * 0.05} ${-ry} L ${-rx} ${-ry * 0.2} Z`} fill="#fff" opacity={0.12} />
    </g>
  </g>
);
const S1: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const walk = lin(f, 0, 50);
  const fold = lin(f, q("आईने") - 4, q("आईने") + 10);
  return (
    <>
      <AbsoluteFill style={{ background: "linear-gradient(#120d2a, #211846 60%, #2b1f55)" }} />
      <Svg>
        <rect x={0} y={1700} width={1080} height={220} fill="#170f30" />
        <Mirror x={540} y={1180}>
          <Person x={0} y={420} s={1.05 * (0.7 + 0.3 * walk)} color="#2e2358" armsCrossed={fold} />
        </Mirror>
        {/* you, from behind, walking up to the mirror */}
        <g transform={`translate(${200 + 40 * walk} ${1960 - 40 * walk}) scale(${1.25 - 0.2 * walk})`}>
          <path d="M -150 0 L -130 -300 Q 0 -350 130 -300 L 150 0 Z" fill="#0a0716" />
          <circle cx={0} cy={-390} r={82} fill="#0a0716" />
        </g>
      </Svg>
      <TopShade h={700} a={0.55} />
      <Title lines={[{ t: "YOUR BIGGEST" }, { t: "ENEMY?", c: RED }]} at={0} out="कृष्ण-4" size={170} />
      <Title lines={[{ t: "LOOK IN" }, { t: "THE MIRROR.", c: GOLD }]} at="कृष्ण-2" size={170} />
    </>
  );
};

const S2: React.FC = () => <ChariotScene title={[{ t: "CHAPTER 6," }, { t: "VERSE 5.", c: GOLD }]} chapter="भगवद् गीता · अध्याय 6" />;

/* ---------- s3: in a pit; your own hand pulls you up ---------- */
const S3: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const rope = lin(f, q("खुद") - 4, q("खुद") + 16);
  const rise = lin(f, q("ऊपर") - 4, q("उठाओ") + 14);
  const dark = lin(f, q("नीचे") - 2, q("नीचे") + 14);
  const py = 1720 - rise * 420;
  return (
    <>
      <AbsoluteFill style={{ background: "linear-gradient(#18123a, #2a1d55 55%, #3a2464)" }} />
      <Stars n={30} maxY={800} />
      <Svg>
        {/* ground with a pit */}
        <path d="M 0 1300 L 330 1300 Q 340 1900 540 1900 Q 740 1900 750 1300 L 1080 1300 L 1080 1920 L 0 1920 Z" fill="#120b22" />
        <path d="M 330 1300 Q 340 1900 540 1900 Q 740 1900 750 1300 Z" fill="#07050f" />
        {/* the same you, standing on the edge, lowering a rope of light */}
        <Halo cx={860} cy={1080} r={150} op={rope} />
        <Figure x={860} y={1300} s={0.75} color={GOLD} armUp={-0.4} />
        <path d={`M 820 1150 Q 680 ${1180 + 60 * (1 - rise)} 560 ${py - 230}`} stroke={GOLD} strokeWidth={8} fill="none" strokeLinecap="round" strokeDasharray={800} strokeDashoffset={800 * (1 - rope)} />
        <circle cx={560} cy={py - 230} r={18} fill={GOLD} opacity={rope} />
        <Figure x={540} y={py} s={0.75} color="#8f83c8" armUp={1} />
        {/* the pull down: a shadow hand reaching up from the dark */}
        <g opacity={dark * 0.8} transform={`translate(540 ${1950 - 160 * dark})`}>
          <rect x={-40} y={-120} width={80} height={200} rx={36} fill="#000" />
          {[0, 1, 2, 3].map((i) => <rect key={i} x={-40 + i * 21} y={-190} width={18} height={90} rx={9} fill="#000" />)}
        </g>
      </Svg>
      <TopShade h={760} a={0.55} />
      <Label title={"उद्धरेदात्मनात्मानं\nनात्मानमवसादयेत्"} refx="भगवद् गीता 6.5" at={2} out="खुद-4" x={60} y={180} rot={-1.5} size={100} seed="b" />
      <Title lines={[{ t: "LIFT YOURSELF UP." }, { t: "DON'T PULL", c: GOLD }, { t: "YOURSELF DOWN.", c: GOLD }]} at="खुद-2" size={120} />
    </>
  );
};

/* ---------- s4: the mirror splits — friend (gold) and enemy (grey, turning away) ---------- */
const S4: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const split = lin(f, q("बन्धुः") - 8, q("बन्धुः") + 12);
  const turn = lin(f, q("रिपुरात्मनः") - 2, q("रिपुरात्मनः") + 16);
  const gap = 60 * split;
  return (
    <>
      <AbsoluteFill style={{ background: "linear-gradient(#120d2a, #211846 60%, #2b1f55)" }} />
      <Svg>
        <rect x={0} y={1700} width={1080} height={220} fill="#170f30" />
        <g transform={`translate(${-gap} 0)`}>
          <clipPath id="lhalf"><rect x={0} y={0} width={540} height={1920} /></clipPath>
          <g clipPath="url(#lhalf)">
            <Mirror x={540} y={1180} glass="#f4d27a">
              <Person x={0} y={420} s={1.05} color="#7a4a14" />
            </Mirror>
          </g>
        </g>
        <g transform={`translate(${gap} 0)`}>
          <clipPath id="rhalf"><rect x={540} y={0} width={540} height={1920} /></clipPath>
          <g clipPath="url(#rhalf)">
            <Mirror x={540} y={1180} glass="#9a97b2" frame="#77738f">
              <Person x={0} y={420} s={1.05} color="#2a2840" turn={turn} armsCrossed={turn} />
            </Mirror>
          </g>
        </g>
        {split > 0 && <rect x={536} y={700} width={8} height={1000} fill={C.cream} opacity={0.6 * split} />}
      </Svg>
      <TopShade h={760} a={0.55} />
      <Label title={"आत्मैव ह्यात्मनो बन्धुः\nआत्मैव रिपुरात्मनः"} refx="भगवद् गीता 6.5" at={2} out="आप-4" x={60} y={180} rot={-1.5} size={96} seed="c" />
      <Label title="बन्धु" sub="FRIEND" at="बन्धुः" x={60} y={1640} rot={-2} size={88} seed="k" />
      <Label title="रिपु" sub="ENEMY" at="रिपुरात्मनः" x={700} y={1640} rot={2} size={88} seed="p" />
      <Title lines={[{ t: "YOU ARE YOUR" }, { t: "OWN FRIEND…", c: GOLD }]} at="आप-2" out="और-4" size={150} />
      <Title lines={[{ t: "…AND YOUR" }, { t: "OWN ENEMY.", c: RED }]} at="और-2" size={150} />
    </>
  );
};

/* ---------- s5: two inner voices ---------- */
const Bubble: React.FC<{ x: number; y: number; p: number; text: string; fill: string; ink: string; tail: "l" | "r"; crack?: number; grow?: number }> = ({ x, y, p, text, fill, ink, tail, crack = 0, grow = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${p * (1 + 0.15 * grow)})`} opacity={1 - 0.6 * crack}>
    <rect x={-250} y={-90} width={500} height={180} rx={90} fill={fill} />
    <path d={tail === "l" ? "M -120 80 L -170 170 L -60 90 Z" : "M 120 80 L 170 170 L 60 90 Z"} fill={fill} />
    <text x={0} y={22} textAnchor="middle" fontFamily="Mukta" fontWeight={800} fontSize={66} fill={ink}>{text}</text>
    {crack > 0 && <path d="M -60 -90 L -30 -30 L -70 10 L -20 60 L -40 90" stroke="#1a1030" strokeWidth={10} fill="none" strokeDasharray={300} strokeDashoffset={300 * (1 - crack)} />}
  </g>
);
const S5: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const b1 = pop(f, q("तुमसे") - 4, 10);
  const cr = lin(f, q("दुश्मन") - 2, q("दुश्मन") + 14);
  const b2 = pop(f, q("एक") - 4, 10);
  const grow = lin(f, q("दोस्त") - 6, q("दोस्त") + 14);
  return (
    <>
      <AbsoluteFill style={{ background: "linear-gradient(#18123a, #2a1d55 60%, #3a2464)" }} />
      <Svg>
        <g transform="translate(540 1720)">
          <path d="M -260 200 L -240 -150 Q 0 -230 240 -150 L 260 200 Z" fill="#0a0716" />
          <circle cx={0} cy={-300} r={150} fill="#0a0716" />
        </g>
        <Bubble x={330} y={1020} p={b1} text="तुमसे नहीं होगा" fill="#5e4870" ink={RED} tail="r" crack={cr} />
        <Bubble x={720} y={1260} p={b2} text="एक बार और" fill={GOLD} ink="#3a1d10" tail="l" grow={grow} />
      </Svg>
      <TopShade h={720} a={0.55} />
      <Title lines={[{ t: "ENEMY:" }, { t: "“YOU CAN'T.”", c: RED }]} at={0} out="जो#2-4" size={160} />
      <Title lines={[{ t: "FRIEND:" }, { t: "“ONE MORE TIME.”", c: GOLD }]} at="जो#2-2" size={140} />
    </>
  );
};

/* ---------- s6: rewrite one sentence ---------- */
const S6: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const strike = lin(f, q("बदल") - 4, q("बदल") + 10);
  const write = lin(f, q("सीख") - 10, q("सीख") + 14);
  return (
    <>
      <AbsoluteFill style={{ background: "#5a3322" }} />
      <Svg>
        {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={0} y={i * 260 - 40} width={1080} height={250} fill={i % 2 ? "#63392a" : "#55301f"} />)}
        <g transform="translate(540 1200) rotate(-3)">
          <rect x={-372} y={-332} width={744} height={664} fill="#000" opacity={0.22} />
          <rect x={-380} y={-340} width={744} height={664} fill="#ffe27a" />
          <rect x={-380} y={-340} width={744} height={70} fill="#f6d158" />
          <text x={-8} y={-70} textAnchor="middle" fontFamily="Mukta" fontWeight={800} fontSize={92} fill="#3a2a10">मैं बेकार हूँ</text>
          <line x1={-290} y1={-100} x2={-290 + 560 * strike} y2={-100} stroke={C.red} strokeWidth={16} strokeLinecap="round" opacity={strike > 0 ? 1 : 0} />
          <clipPath id="rw"><rect x={-330} y={20} width={660 * write} height={200} /></clipPath>
          <text x={-8} y={150} textAnchor="middle" fontFamily="Mukta" fontWeight={800} fontSize={92} fill="#1d5a2a" clipPath="url(#rw)">मैं सीख रहा हूँ</text>
        </g>
      </Svg>
      <TopShade h={720} a={0.55} />
      <Title lines={[{ t: "CHANGE" }, { t: "ONE SENTENCE.", c: GOLD }]} at={0} size={160} />
    </>
  );
};

const S7: React.FC = () => <CtaScene sendSub="WHO IS TOO HARD ON THEMSELVES" comment="मैं सीख रहा हूँ" next="“THE LOTUS LEAF”" nextRef="GITA 5.10" />;

const R = makeFlatReel({
  timing,
  n: "26",
  scenes: { s1: S1, s2: S2, s3: S3, s4: S4, s5: S5, s6: S6, s7: S7 },
  beds: [
    { src: "sfx/battlefield.mp3", scenes: ["s2"], vol: 0.2 },
    { src: "sfx/fields.mp3", scenes: ["s3"], vol: 0.16 },
  ],
  hits: (tl) => {
    const s1 = tl.sceneFrames("s1"), s4 = tl.sceneFrames("s4"), s5 = tl.sceneFrames("s5"), s6 = tl.sceneFrames("s6");
    return [
      { src: "sfx/boom.mp3", at: 0, vol: 0.2 },
      { src: "sfx/swish.wav", at: s1.from + tl.cue("s1", "आईने") - 4, vol: 0.1, dur: 30 },
      { src: "sfx/whoosh.wav", at: s4.from + tl.cue("s4", "बन्धुः") - 8, vol: 0.12, dur: 30 },
      { src: "sfx/error.wav", at: s5.from + tl.cue("s5", "दुश्मन") - 2, vol: 0.07, dur: 20 },
      { src: "sfx/ding.wav", at: s5.from + tl.cue("s5", "एक") - 4, vol: 0.1, dur: 40 },
      { src: "sfx/check.wav", at: s6.from + tl.cue("s6", "सीख") + 10, vol: 0.1, dur: 20 },
    ];
  },
  cover: { scene: "s1", frame: 60 },
});
export const FlatStory26 = R.Reel;
export const FlatStory26Cover = R.Cover;
export const FLATSTORY26_FRAMES = R.frames;
