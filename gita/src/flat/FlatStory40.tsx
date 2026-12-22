// Story 40 · Who is dear to Krishna (Gita 12.13–14). Flat motion graphics.
// Seven qualities pop up one by one and fill a heart; a peacock feather marks Krishna (no human likeness).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { Timing } from "../lib/timeline";
import timingJson from "../reels/story40/timing.json";
import { GOLD, Label, Title, TopShade, useQ } from "../story/Story01";
import { C, Stars, lin, pop } from "./kit";
import { ChariotScene, CtaScene, Svg, makeFlatReel } from "./frame";

const timing = timingJson as unknown as Timing;
const HEART = "M 0 160 C -260 0 -230 -230 0 -120 C 230 -230 260 0 0 160 Z";

const Feather: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot + Math.sin(f / 20) * 3}) scale(${s})`}>
      <path d="M 0 300 L 0 -260" stroke="#c9b26a" strokeWidth={8} />
      {Array.from({ length: 22 }).map((_, i) => {
        const yy = 260 - i * 24;
        const w = 40 + Math.sin((i / 22) * Math.PI) * 90;
        return <g key={i}><path d={`M 0 ${yy} q ${-w * 0.6} -10 ${-w} -40`} stroke="#2f8f6b" strokeWidth={6} fill="none" /><path d={`M 0 ${yy} q ${w * 0.6} -10 ${w} -40`} stroke="#2f8f6b" strokeWidth={6} fill="none" /></g>;
      })}
      <ellipse cx={0} cy={-200} rx={70} ry={96} fill="#1fa3a0" />
      <ellipse cx={0} cy={-190} rx={44} ry={62} fill="#d9a63a" />
      <ellipse cx={0} cy={-184} rx={28} ry={40} fill="#1b3fa0" />
    </g>
  );
};
const Bg: React.FC = () => (
  <>
    <AbsoluteFill style={{ background: "linear-gradient(#140f2e, #2a1d55 60%, #3b2a66)" }} />
    <Stars n={50} maxY={1200} />
  </>
);
/** Heart that fills from the bottom: k = 0..1 */
const FillHeart: React.FC<{ k: number; y?: number; s?: number }> = ({ k, y = 1500, s = 1.3 }) => (
  <Svg>
    <defs>
      <clipPath id="hclip"><path d={HEART} transform={`translate(540 ${y}) scale(${s})`} /></clipPath>
    </defs>
    <path d={HEART} transform={`translate(540 ${y}) scale(${s})`} fill="#2a1d4a" stroke={GOLD} strokeWidth={8} />
    <g clipPath="url(#hclip)">
      <rect x={0} y={y + 160 * s - (390 * s) * k} width={1080} height={400 * s} fill={C.red} />
      <rect x={0} y={y + 160 * s - (390 * s) * k} width={1080} height={14} fill="#ff8a7a" />
    </g>
  </Svg>
);
const Q: React.FC<{ n: number; en: string; at: string; x: number; y: number }> = ({ n, en, at, x, y }) => {
  const f = useCurrentFrame();
  const q = useQ();
  const a = q(at) - 2;
  if (f < a) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `scale(${pop(f, a, 11)}) rotate(${n % 2 ? -2 : 2}deg)`, background: C.cream, color: C.ink, fontFamily: "Anton", fontSize: 60, padding: "8px 24px", borderRadius: 14, boxShadow: "0 8px 16px rgba(0,0,0,0.35)" }}>
      <span style={{ color: C.red }}>{n} ·</span> {en}
    </div>
  );
};
/** how many of these cue words have passed */
const useCount = (words: string[]) => {
  const f = useCurrentFrame();
  const q = useQ();
  return words.filter((w) => f >= q(w) - 2).length;
};

/* s1 — hook */
const S1: React.FC = () => (
  <>
    <Bg />
    <Svg><Feather x={540} y={1450} s={1.2} rot={-8} /></Svg>
    <TopShade h={760} a={0.5} />
    <Title lines={[{ t: "WHO IS DEAREST" }, { t: "TO KRISHNA?", c: GOLD }]} at={0} out="लिस्ट-4" size={150} />
    <Title lines={[{ t: "HE GAVE THE LIST." }, { t: "SHORT. NOT EASY.", c: GOLD }]} at="लिस्ट-2" size={130} />
  </>
);

const S2: React.FC = () => <ChariotScene title={[{ t: "CHAPTER 12," }, { t: "VERSES 13–14.", c: GOLD }]} chapter="भगवद् गीता · अध्याय 12" focus="krishna" />;

/* s3 — 1 no hatred, 2 friendly, 3 kind */
const S3: React.FC = () => {
  const n = useCount(["नफ़रत", "दोस्ती", "दयालु"]);
  return (
    <>
      <Bg />
      <FillHeart k={n / 7} />
      <TopShade h={600} a={0.5} />
      <Label title={"अद्वेष्टा सर्वभूतानां\nमैत्रः करुण एव च"} refx="भगवद् गीता 12.13" at={2} x={60} y={170} rot={-1.5} size={92} seed="a" />
      <Q n={1} en="HATES NO ONE" at="नफ़रत" x={70} y={560} />
      <Q n={2} en="FRIENDLY TO ALL" at="दोस्ती" x={160} y={720} />
      <Q n={3} en="KIND" at="दयालु" x={90} y={880} />
    </>
  );
};

/* s4 — 4 beyond I & mine, 5 same in joy & sorrow, 6 forgiving */
const S4: React.FC = () => {
  const n = useCount(["मैं", "सुख", "माफ़"]);
  return (
    <>
      <Bg />
      <FillHeart k={(3 + n) / 7} />
      <TopShade h={600} a={0.5} />
      <Label title={"निर्ममो निरहङ्कारः\nसमदुःखसुखः क्षमी"} refx="भगवद् गीता 12.13" at={2} x={60} y={170} rot={1.5} size={92} seed="b" />
      <Q n={4} en="BEYOND “I” AND “MINE”" at="मैं" x={60} y={560} />
      <Q n={5} en="SAME IN JOY & SORROW" at="सुख" x={110} y={720} />
      <Q n={6} en="FORGIVING" at="माफ़" x={80} y={880} />
    </>
  );
};

/* s5 — 7 always content; such a devotee is dear to me */
const S5: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const n = useCount(["संतुष्ट"]);
  const dear = q("ऐसा") - 4;
  return (
    <>
      <Bg />
      <FillHeart k={(6 + n) / 7} />
      {f >= dear && <Svg><Feather x={540} y={1430} s={0.55 * pop(f, dear, 10)} /></Svg>}
      <TopShade h={600} a={0.5} />
      <Label title="सन्तुष्टः सततं योगी" refx="भगवद् गीता 12.14" at={2} out="यो#2-4" x={60} y={170} rot={-1.5} size={96} seed="c" />
      <Q n={7} en="ALWAYS CONTENT" at="संतुष्ट" x={90} y={460} />
      <Label title="यो मद्भक्तः स मे प्रियः" refx="भगवद् गीता 12.14" at="यो#2" x={60} y={170} rot={1.5} size={100} seed="d" />
      <Title lines={[{ t: "SUCH A DEVOTEE" }, { t: "IS DEAR TO ME.", c: GOLD }]} at="ऐसा-2" top={600} size={130} />
    </>
  );
};

/* s6 — today, forgive the one you're angry with: a broken heart mends */
const S6: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const mend = lin(f, q("माफ़") - 6, q("माफ़") + 10);
  return (
    <>
      <Bg />
      <Svg>
        {[-1, 1].map((side) => (
          <g key={side} transform={`translate(${540 + side * 90 * (1 - mend)} ${1350}) rotate(${side * 14 * (1 - mend)})`}>
            <clipPath id={`hh${side}`}><rect x={side < 0 ? -400 : 0} y={-400} width={400} height={800} /></clipPath>
            <path d={HEART} transform="scale(1.4)" fill={C.red} clipPath={`url(#hh${side})`} />
          </g>
        ))}
        {mend >= 1 && <path d={HEART} transform={`translate(540 1350) scale(${1.4 + 0.08 * pop(f, q("माफ़") + 10, 8)})`} fill="none" stroke={GOLD} strokeWidth={10} />}
      </Svg>
      <TopShade h={760} a={0.5} />
      <Title lines={[{ t: "TODAY: FORGIVE" }, { t: "THE ONE YOU'RE", c: GOLD }, { t: "ANGRY WITH.", c: GOLD }]} at={0} size={135} />
    </>
  );
};

const S7: React.FC = () => <CtaScene sendSub="WHO IS DEAR TO KRISHNA" comment="स मे प्रियः" next="“3 KINDS OF GIVING”" nextRef="GITA 17.20–22" nextAt="कल" />;

const R = makeFlatReel({
  timing,
  n: "40",
  scenes: { s1: S1, s2: S2, s3: S3, s4: S4, s5: S5, s6: S6, s7: S7 },
  beds: [
    { src: "sfx/fields.mp3", scenes: ["s1"], vol: 0.12 },
    { src: "sfx/battlefield.mp3", scenes: ["s2"], vol: 0.2 },
    { src: "sfx/fields.mp3", scenes: ["s5", "s6"], vol: 0.12 },
  ],
  hits: (tl) => {
    const at = (id: string, w: string) => tl.sceneFrames(id).from + tl.cue(id, w);
    return [
      ...[["s3", "नफ़रत"], ["s3", "दोस्ती"], ["s3", "दयालु"], ["s4", "मैं"], ["s4", "सुख"], ["s4", "माफ़"], ["s5", "संतुष्ट"]].map(([id, w]) => ({ src: "sfx/pop.wav", at: at(id, w) - 2, vol: 0.08, dur: 12 })),
      { src: "sfx/ding.wav", at: at("s5", "ऐसा") - 4, vol: 0.1, dur: 30 },
      { src: "sfx/check.wav", at: at("s6", "माफ़") + 4, vol: 0.1, dur: 20 },
    ];
  },
  cover: { scene: "s1", frame: 60 },
});
export const FlatStory40 = R.Reel;
export const FlatStory40Cover = R.Cover;
export const FLATSTORY40_FRAMES = R.frames;
