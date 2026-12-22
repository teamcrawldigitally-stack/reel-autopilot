// Story 39 · Your past doesn't decide you (Gita 9.30–31). Flat motion graphics.
import React from "react";
import { AbsoluteFill, random, useCurrentFrame } from "remotion";
import type { Timing } from "../lib/timeline";
import timingJson from "../reels/story39/timing.json";
import { GOLD, Label, Title, TopShade, useQ } from "../story/Story01";
import { C, Diya, Figure, Halo, Ridge, Sky, lin, pop } from "./kit";
import { ChariotScene, CtaScene, Svg, makeFlatReel } from "./frame";

const timing = timingJson as unknown as Timing;

const Dark: React.FC = () => <AbsoluteFill style={{ background: "linear-gradient(#0f0b22, #1d1542 60%, #2a1d50)" }} />;
/** Floating red X marks (mistakes); fade = 0..1 fades them out. */
const Mistakes: React.FC<{ fade?: number }> = ({ fade = 0 }) => {
  const f = useCurrentFrame();
  return (
    <Svg>
      {Array.from({ length: 9 }).map((_, i) => {
        const r = (k: string) => random("x" + i + k);
        const x = 120 + r("x") * 840;
        const y = 820 + r("y") * 760 + Math.sin(f / 12 + i) * 14;
        const s = 0.7 + r("s") * 0.6;
        return (
          <g key={i} transform={`translate(${x} ${y}) scale(${s * (1 - 0.3 * fade)}) rotate(${r("r") * 30 - 15})`} opacity={(1 - fade) * 0.85}>
            <path d="M -36 -36 L 36 36 M 36 -36 L -36 36" stroke={C.red} strokeWidth={16} strokeLinecap="round" />
          </g>
        );
      })}
    </Svg>
  );
};
const Hunched: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx={30} cy={-200} r={34} fill={C.ink} />
    <path d="M -40 -190 Q 20 -200 50 -160 L 40 -60 L -50 -60 Z" fill={C.ink} />
    <path d="M -50 -60 L 70 -60 L 90 0 L 60 0 L 50 -30 L -50 -30 Z" fill={C.ink} />
  </g>
);

/* s1 — too many mistakes, too late? */
const S1: React.FC = () => (
  <>
    <Dark />
    <Mistakes />
    <Svg><Hunched x={540} y={1720} s={1.4} /></Svg>
    <TopShade h={760} a={0.5} />
    <Title lines={[{ t: "MADE TOO MANY" }, { t: "MISTAKES?" }, { t: "TOO LATE NOW?", c: GOLD }]} at={0} out="कृष्ण-4" size={135} />
    <Title lines={[{ t: "HEAR KRISHNA'S" }, { t: "ANSWER.", c: GOLD }]} at="कृष्ण-2" size={160} />
  </>
);

const S2: React.FC = () => <ChariotScene title={[{ t: "CHAPTER 9," }, { t: "VERSES 30–31.", c: GOLD }]} chapter="भगवद् गीता · अध्याय 9" focus="krishna" />;

/* s3 — even one who did great wrong, if he turns to Me fully… */
const S3: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const turn = lin(f, q("पूरे") - 6, q("पूरे") + 10);
  return (
    <>
      <Dark />
      <Mistakes fade={0.3 * turn} />
      <Svg>
        <circle cx={540} cy={760} r={120 + 40 * turn} fill={C.sun} opacity={0.15 + 0.25 * turn} />
        <Halo cx={540} cy={760} r={120} op={0.4 + 0.6 * turn} />
        <g transform={`translate(540 1720) scale(${1 - 2 * turn * 0} 1)`}>
          {turn < 0.5 ? <Hunched x={0} y={0} s={1.3} /> : <Figure x={0} y={0} s={1.2} color={C.ink} armUp={0.6} />}
        </g>
      </Svg>
      <TopShade h={800} a={0.55} />
      <Label title={"अपि चेत्सुदुराचारो\nभजते मामनन्यभाक्"} refx="भगवद् गीता 9.30" at={2} out="अगर-4" x={60} y={180} rot={-1.5} size={96} seed="a" />
      <Title lines={[{ t: "EVEN A WRONGDOER," }, { t: "IF HE TURNS TO ME", c: GOLD }, { t: "WITH HIS WHOLE HEART…", c: GOLD }]} at="अगर-2" size={96} />
    </>
  );
};

/* s4 — consider him good; he has decided rightly */
const S4: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const ok = q("सही") - 4;
  return (
    <>
      <Dark />
      <Svg><circle cx={540} cy={1400} r={420} fill={C.sun} opacity={0.12} /><circle cx={540} cy={1400} r={260} fill={C.sun} opacity={0.12} /></Svg>
      <Mistakes fade={lin(f, 0, 30)} />
      <Svg>
        <Figure x={540} y={1720} s={1.2} color={C.ink} armUp={0.6} />
        {f >= ok && (
          <g transform={`translate(800 1260) rotate(-10) scale(${pop(f, ok, 9)})`}>
            <circle r={120} fill="none" stroke={C.leaf} strokeWidth={14} />
            <path d="M -50 0 L -12 40 L 56 -44" stroke={C.leaf} strokeWidth={18} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}
      </Svg>
      <TopShade h={800} a={0.55} />
      <Label title={"साधुरेव स मन्तव्यः\nसम्यग्व्यवसितो हि सः"} refx="भगवद् गीता 9.30" at={2} out="तो-4" x={60} y={180} rot={1.5} size={96} seed="b" />
      <Title lines={[{ t: "CALL HIM GOOD." }, { t: "HIS DECISION", c: GOLD }, { t: "IS RIGHT.", c: GOLD }]} at="तो-2" size={130} />
    </>
  );
};

/* s5 — my devotee never perishes */
const S5: React.FC = () => {
  const q = useQ();
  return (
    <>
      <Dark />
      <Svg><Diya x={540} y={1620} s={1.6} glow={1.2} /></Svg>
      <TopShade h={800} a={0.55} />
      <Label title={"कौन्तेय प्रतिजानीहि\nन मे भक्तः प्रणश्यति"} refx="भगवद् गीता 9.31" at={2} out="अर्जुन-4" x={60} y={180} rot={-1.5} size={96} seed="c" />
      <Title lines={[{ t: "ARJUNA, SAY IT:" }, { t: "MY DEVOTEE", c: GOLD }, { t: "NEVER PERISHES.", c: GOLD }]} at="अर्जुन-2" size={125} />
    </>
  );
};

/* s6 — yesterday doesn't decide tomorrow; one right choice today */
const S6: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const walk = lin(f, 0, 180);
  return (
    <>
      <Sky stops={["#22184a", "#8a3d6a", "#f2a65a"]} sunY={1160} sunX={860} sunR={150} rise={20} />
      <Ridge y={1300} amp={24} color="#5a2f5a" seed="r1" drift={0.1} />
      <Svg>
        <path d="M 0 1920 L 380 1320 L 520 1320 L 1080 1920 Z" fill="#3a2a46" />
        <g transform="translate(200 1500)">
          <rect x={-8} y={-10} width={16} height={260} fill={C.wood} />
          <path d="M -170 -120 L 20 -120 L 20 -40 L -170 -40 L -210 -80 Z" fill="#5e5470" />
          <text x={-80} y={-66} textAnchor="middle" fontFamily="Anton" fontSize={40} fill={C.cream} opacity={0.7}>YESTERDAY</text>
          <path d="M -20 -20 L 190 -20 L 230 20 L 190 60 L -20 60 Z" fill={C.leafDark} />
          <text x={100} y={36} textAnchor="middle" fontFamily="Anton" fontSize={40} fill={C.cream}>TOMORROW</text>
        </g>
        <Figure x={520 + 160 * walk} y={1720 - 300 * walk} s={1 - 0.5 * walk} color={C.ink} armUp={0.2 + 0.2 * Math.sin(f / 4)} />
      </Svg>
      <TopShade h={760} a={0.5} />
      <Title lines={[{ t: "YESTERDAY DOESN'T" }, { t: "DECIDE TOMORROW.", c: GOLD }]} at={0} out="आज-4" size={116} />
      <Title lines={[{ t: "ONE RIGHT CHOICE" }, { t: "TODAY =" }, { t: "A NEW START.", c: GOLD }]} at="आज-2" size={130} />
    </>
  );
};

const S7: React.FC = () => <CtaScene sendSub="WHO CAN'T FORGIVE THEMSELVES" comment="नई शुरुआत" next="“WHO IS DEAR TO KRISHNA”" nextRef="GITA 12.13–14" nextAt="कल" />;

const R = makeFlatReel({
  timing,
  n: "39",
  scenes: { s1: S1, s2: S2, s3: S3, s4: S4, s5: S5, s6: S6, s7: S7 },
  beds: [
    { src: "sfx/storm.mp3", scenes: ["s1"], vol: 0.08 },
    { src: "sfx/battlefield.mp3", scenes: ["s2"], vol: 0.2 },
    { src: "sfx/fields.mp3", scenes: ["s5", "s6"], vol: 0.12 },
  ],
  hits: (tl) => {
    const at = (id: string, w: string) => tl.sceneFrames(id).from + tl.cue(id, w);
    return [
      { src: "sfx/flare.mp3", at: at("s3", "पूरे") - 6, vol: 0.1, dur: 40 },
      { src: "sfx/check.wav", at: at("s4", "सही") - 4, vol: 0.12, dur: 20 },
      { src: "sfx/riser.wav", at: at("s5", "अर्जुन") - 6, vol: 0.08, dur: 30 },
    ];
  },
  cover: { scene: "s1", frame: 60 },
});
export const FlatStory39 = R.Reel;
export const FlatStory39Cover = R.Cover;
export const FLATSTORY39_FRAMES = R.frames;
