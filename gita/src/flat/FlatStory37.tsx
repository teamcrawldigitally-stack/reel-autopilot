// Story 37 · No peace, no happiness (Gita 2.66). Flat motion graphics. Posts on 31 Dec.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { Timing } from "../lib/timeline";
import timingJson from "../reels/story37/timing.json";
import { GOLD, Label, Title, TopShade, useQ } from "../story/Story01";
import { C, Coin, Figure, Stars, lin, pop } from "./kit";
import { ChariotScene, CtaScene, Svg, makeFlatReel } from "./frame";
import { ClockFace, Phone, Seated } from "./props";

const timing = timingJson as unknown as Timing;

const Bg: React.FC<{ warm?: boolean }> = ({ warm }) => (
  <AbsoluteFill style={{ background: warm ? "linear-gradient(#22184a, #4a2a66 60%, #7a3d6a)" : "linear-gradient(#140f2e, #241a4a 60%, #33245a)" }} />
);

/** Scribbly storm cloud of a restless mind over (x, y). */
const Restless: React.FC<{ x: number; y: number; k?: number }> = ({ x, y, k = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y})`} opacity={k}>
      {[0, 1, 2].map((i) => <circle key={i} cx={-70 + i * 70} cy={Math.sin(f / 6 + i) * 6} r={60 - Math.abs(i - 1) * 10} fill="#4a3d6e" />)}
      <path d={`M -100 30 ${Array.from({ length: 10 }).map((_, i) => `L ${-90 + i * 20} ${30 + ((i + Math.floor(f / 3)) % 2 ? 30 : -10)}`).join(" ")}`} stroke={C.cream} strokeWidth={6} fill="none" opacity={0.7} />
    </g>
  );
};

/* s1 — has it all, no peace */
const S1: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Bg warm />
      <Svg>
        {/* house, car, trophy, coins around a person */}
        <g transform="translate(200 1300)"><path d="M -90 0 L 0 -80 L 90 0 Z" fill={C.red} /><rect x={-70} y={0} width={140} height={110} fill={C.cream} /><rect x={-20} y={40} width={40} height={70} fill={C.wood} /></g>
        <g transform="translate(880 1360)"><rect x={-110} y={-40} width={220} height={60} rx={20} fill="#3b6fd0" /><rect x={-60} y={-80} width={120} height={50} rx={16} fill="#3b6fd0" /><circle cx={-60} cy={26} r={26} fill={C.ink} /><circle cx={60} cy={26} r={26} fill={C.ink} /></g>
        <g transform="translate(860 1100)"><path d="M -50 -60 L 50 -60 Q 50 20 0 30 Q -50 20 -50 -60 Z" fill={C.gold} /><rect x={-10} y={30} width={20} height={40} fill={C.gold} /><rect x={-40} y={70} width={80} height={20} fill={C.gold} /></g>
        {[0, 1, 2].map((i) => <Coin key={i} x={180 + i * 40} y={1520 - i * 10} r={36} rot={f * 2 + i * 30} />)}
        <Figure x={540} y={1700} s={1.2} color={C.ink} />
        <Restless x={540} y={1180} />
      </Svg>
      <TopShade h={760} a={0.5} />
      <Title lines={[{ t: "HAVE IT ALL…" }, { t: "BUT NO PEACE?", c: GOLD }]} at={0} out="कृष्ण-4" size={160} />
      <Title lines={[{ t: "KRISHNA SAID WHY" }, { t: "IN 3 WORDS.", c: GOLD }]} at="कृष्ण-2" size={130} />
    </>
  );
};

const S2: React.FC = () => <ChariotScene title={[{ t: "CHAPTER 2," }, { t: "VERSE 66.", c: GOLD }]} chapter="भगवद् गीता · अध्याय 2" />;

/* chain: mind not controlled → no steady intellect → no focus → no peace → no happiness */
const CHAIN = ["MIND NOT IN CONTROL", "NO STEADY THINKING", "NO FOCUS", "NO PEACE", "NO HAPPINESS"];
const Chain: React.FC<{ shown: number[] }> = ({ shown }) => {
  const f = useCurrentFrame();
  return (
    <>
      {CHAIN.map((t, i) => {
        const at = shown[i];
        if (at === undefined || f < at) return null;
        const p = pop(f, at, 11);
        const last = i === CHAIN.length - 1;
        return (
          <React.Fragment key={t}>
            {i > 0 && <div style={{ position: "absolute", left: 505, top: 690 + i * 210 - 78, opacity: p }}><svg width="70" height="70" viewBox="-35 -35 70 70"><path d="M 0 -30 L 0 18" stroke="#f2b84b" strokeWidth="12" strokeLinecap="round" /><path d="M -22 4 L 0 28 L 22 4" stroke="#f2b84b" strokeWidth="12" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg></div>}
            <div style={{ position: "absolute", left: 90, right: 90, top: 690 + i * 210, transform: `scale(${p})`, background: last ? C.red : i >= 3 ? "#5e4870" : C.cream, color: i >= 3 ? C.cream : C.ink, textAlign: "center", fontFamily: "Anton", fontSize: 72, padding: "14px 20px", borderRadius: 18, boxShadow: "0 10px 20px rgba(0,0,0,0.35)" }}>{t}</div>
          </React.Fragment>
        );
      })}
    </>
  );
};

/* s3 — no control → no steady intellect → no focus */
const S3: React.FC = () => {
  const q = useQ();
  return (
    <>
      <Bg />
      <Chain shown={[q("जिसका") - 2, q("बुद्धि#2") - 2, q("ध्यान") - 2]} />
      <TopShade h={600} a={0.5} />
      <Label title={"नास्ति बुद्धिरयुक्तस्य\nन चायुक्तस्य भावना"} refx="भगवद् गीता 2.66" at={2} x={60} y={170} rot={-1.5} size={96} seed="a" />
    </>
  );
};

/* s4 — no focus → no peace */
const S4: React.FC = () => {
  const q = useQ();
  return (
    <>
      <Bg />
      <Chain shown={[0, 0, 0, q("शांति") - 2]} />
      <TopShade h={600} a={0.5} />
      <Label title="न चाभावयतः शान्तिः" refx="भगवद् गीता 2.66" at={2} x={60} y={190} rot={1.5} size={100} seed="b" />
    </>
  );
};

/* s5 — the three words; peace first, then happiness */
const S5: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const words = ["अशान्तस्य", "कुतः", "सुखम्"];
  const order = q("बाद") - 4;
  return (
    <>
      <Bg warm />
      <Stars n={40} maxY={700} />
      {f < order - 4 ? (
        <div style={{ position: "absolute", left: 60, right: 60, top: 640, textAlign: "center" }}>
          {words.map((w, i) => {
            const p = pop(f, 2 + i * 8, 11);
            return <div key={w} style={{ fontFamily: "TiroSanskrit", fontSize: 150, color: i === 2 ? GOLD : C.cream, transform: `scale(${p})`, lineHeight: 1.3, textShadow: "0 6px 0 rgba(0,0,0,0.35)" }}>{w}</div>;
          })}
          <div style={{ fontFamily: "Anton", fontSize: 66, color: C.cream, marginTop: 40, opacity: lin(f, q("और") - 4, q("और") + 6) }}>THE RESTLESS — WHERE'S THEIR HAPPINESS?</div>
        </div>
      ) : (
        <div style={{ position: "absolute", left: 60, right: 60, top: 760, textAlign: "center", fontFamily: "Anton" }}>
          <div style={{ fontSize: 150, color: C.cream, transform: `scale(${pop(f, order, 10)})` }}>PEACE</div>
          <div style={{ opacity: lin(f, order + 6, order + 12), margin: "10px 0" }}><svg width="110" height="110" viewBox="-35 -35 70 70"><path d="M 0 -30 L 0 18" stroke="#f2b84b" strokeWidth="12" strokeLinecap="round" /><path d="M -22 4 L 0 28 L 22 4" stroke="#f2b84b" strokeWidth="12" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg></div>
          <div style={{ fontSize: 150, color: GOLD, transform: `scale(${pop(f, order + 10, 10)})` }}>HAPPINESS</div>
        </div>
      )}
      <TopShade h={560} a={0.45} />
      <Title lines={[{ t: "3 WORDS:" }]} at={0} out={order - 6} size={150} />
      <Title lines={[{ t: "FIRST PEACE." }, { t: "THEN HAPPINESS.", c: GOLD }]} at={order - 4} size={140} />
    </>
  );
};

/* s6 — last day of the year: sit quietly 10 minutes */
const S6: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const no = q("बिना") - 2;
  return (
    <>
      <Bg warm />
      <Svg>
        <g transform="translate(820 900) rotate(4)">
          <rect x={-120} y={-140} width={240} height={260} rx={18} fill={C.cream} />
          <rect x={-120} y={-140} width={240} height={70} rx={18} fill={C.red} />
          <text x={0} y={-90} textAnchor="middle" fontFamily="Anton" fontSize={46} fill={C.cream}>DEC</text>
          <text x={0} y={70} textAnchor="middle" fontFamily="Anton" fontSize={130} fill={C.ink}>31</text>
        </g>
        <ClockFace x={240} y={900} r={130} t={lin(f, 0, 150) * 10 / 60} label="10 MIN" />
        <Seated x={540} y={1720} s={1.3} color={C.ink} glow={0.8} />
        <g opacity={lin(f, no, no + 8)} transform="translate(860 1700) rotate(80)"><Phone x={0} y={0} s={0.45} glow={0} /></g>
      </Svg>
      <TopShade h={680} a={0.5} />
      <Title lines={[{ t: "LAST DAY OF THE YEAR:" }, { t: "SIT QUIETLY 10 MIN.", c: GOLD }]} at={0} out="बिना-4" size={120} />
      <Title lines={[{ t: "NO PHONE." }, { t: "NO TASK.", c: GOLD }]} at="बिना-2" size={160} />
    </>
  );
};

const S7: React.FC = () => <CtaScene sendSub="WHO HAS IT ALL BUT IS RESTLESS" comment="शांति" next="“A NEW YEAR PROMISE”" nextRef="GITA 2.40" nextAt="कल" />;

const R = makeFlatReel({
  timing,
  n: "37",
  scenes: { s1: S1, s2: S2, s3: S3, s4: S4, s5: S5, s6: S6, s7: S7 },
  beds: [
    { src: "sfx/battlefield.mp3", scenes: ["s2"], vol: 0.2 },
    { src: "sfx/fields.mp3", scenes: ["s5", "s6"], vol: 0.12 },
  ],
  hits: (tl) => {
    const at = (id: string, w: string, n = 1) => tl.sceneFrames(id).from + tl.cue(id, w, n);
    return [
      { src: "sfx/boom.mp3", at: 0, vol: 0.14 },
      ...[["s3", "जिसका", 1], ["s3", "बुद्धि", 2], ["s3", "ध्यान", 1]].map(([id, w, n]) => ({ src: "sfx/stamp.wav", at: at(id as string, w as string, n as number) - 2, vol: 0.1, dur: 15 })),
      { src: "sfx/stamp.wav", at: at("s4", "शांति") - 2, vol: 0.1, dur: 15 },
      { src: "sfx/ding.wav", at: at("s5", "बाद") - 4, vol: 0.1, dur: 30 },
    ];
  },
  cover: { scene: "s1", frame: 60 },
});
export const FlatStory37 = R.Reel;
export const FlatStory37Cover = R.Cover;
export const FLATSTORY37_FRAMES = R.frames;
