// Story 44 · The last shloka of the Gita (Gita 18.78, Sanjaya). Flat motion graphics.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { Timing } from "../lib/timeline";
import timingJson from "../reels/story44/timing.json";
import { GOLD, Label, Title, TopShade, useQ } from "../story/Story01";
import { C, Coin, Figure, Flag, Stars, lin, pop } from "./kit";
import { ChariotScene, CtaScene, Svg, makeFlatReel } from "./frame";
import { Seated } from "./props";

const timing = timingJson as unknown as Timing;

const Bg: React.FC = () => (
  <>
    <AbsoluteFill style={{ background: "linear-gradient(#140f2e, #2a1d55 60%, #4a2a66)" }} />
    <Stars n={50} maxY={1000} />
  </>
);
/** Open book; pages flip until t = 1, last page glows. */
const Book: React.FC<{ t: number; glow: number }> = ({ t, glow }) => {
  const f = useCurrentFrame();
  const flip = (f % 6) / 6;
  return (
    <g transform="translate(540 1380)">
      <circle r={380} fill={C.sun} opacity={0.12 * glow} />
      <path d="M -420 -200 Q -210 -250 0 -200 L 0 220 Q -210 170 -420 220 Z" fill={C.cream} />
      <path d="M 420 -200 Q 210 -250 0 -200 L 0 220 Q 210 170 420 220 Z" fill="#f3e6c8" />
      {t < 1 && <path d={`M 0 -200 Q ${210 - 420 * flip} -250 ${420 - 840 * flip} -200 L ${420 - 840 * flip} 220 Q ${210 - 420 * flip} 170 0 220 Z`} fill="#fffaf0" opacity={0.9} />}
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={-380} y={-140 + i * 60} width={320} height={12} rx={6} fill="#c9b796" />)}
      {t >= 1 && (
        <g opacity={glow}>
          <text x={210} y={-60} textAnchor="middle" fontFamily="Anton" fontSize={90} fill="#7a1e14">18.78</text>
          <text x={210} y={40} textAnchor="middle" fontFamily="Anton" fontSize={46} fill={C.ink}>THE LAST VERSE</text>
          <text x={210} y={110} textAnchor="middle" fontFamily="Anton" fontSize={46} fill={C.red}>— SANJAYA</text>
        </g>
      )}
      <line x1={0} y1={-200} x2={0} y2={220} stroke="#b8a37a" strokeWidth={6} />
    </g>
  );
};

/* s1 — the last verse, not spoken by Krishna */
const S1: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const t = lin(f, 0, 50);
  return (
    <>
      <Bg />
      <Svg><Book t={t} glow={lin(f, 50, 66)} /></Svg>
      <TopShade h={760} a={0.5} />
      <Title lines={[{ t: "THE GITA'S LAST VERSE" }, { t: "WASN'T KRISHNA'S.", c: GOLD }]} at={0} out="ये-4" size={104} />
      <Title lines={[{ t: "IT'S SANJAYA'S." }, { t: "AND IT HOLDS", c: GOLD }, { t: "THE KEY TO WINNING.", c: GOLD }]} at="ये-2" size={120} />
    </>
  );
};

const S2: React.FC = () => <ChariotScene title={[{ t: "CHAPTER 18," }, { t: "VERSE 78.", c: GOLD }]} chapter="भगवद् गीता · अध्याय 18" />;

/* s3 — where Krishna is, where Arjuna is */
const S3: React.FC = () => (
  <>
    <ChariotScene title={[]} chapter="भगवद् गीता 18.78 · संजय" at="जहाँ" sunset={false} />
    <Label title={"यत्र योगेश्वरः कृष्णो\nयत्र पार्थो धनुर्धरः"} refx="भगवद् गीता 18.78" at={2} out="जहाँ-4" x={60} y={180} rot={-1.5} size={96} seed="a" />
    <Title lines={[{ t: "WHERE KRISHNA IS," }, { t: "WHERE ARJUNA", c: GOLD }, { t: "HOLDS HIS BOW…", c: GOLD }]} at="जहाँ-2" size={125} />
  </>
);

/* s4 — fortune, victory, growth, steady wisdom */
const Card: React.FC<{ x: number; y: number; at: number; label: string; children: React.ReactNode }> = ({ x, y, at, label, children }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${pop(f, at, 11)})`}>
      <circle r={140} fill="#140f2e" stroke={C.gold} strokeWidth={8} />
      {children}
      <text x={0} y={205} textAnchor="middle" fontFamily="Anton" fontSize={52} fill={C.cream}>{label}</text>
    </g>
  );
};
const S4: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  return (
    <>
      <Bg />
      <Svg>
        <Card x={300} y={940} at={q("लक्ष्मी") - 2} label="FORTUNE">
          {[-40, 0, 40].map((x, i) => <Coin key={i} x={x} y={20 - Math.abs(x) * 0.5} r={40} rot={f * 2 + i * 40} />)}
        </Card>
        <Card x={780} y={940} at={q("जीत") - 2} label="VICTORY"><g transform="translate(0 10)"><path d="M -50 -60 L 50 -60 Q 50 20 0 30 Q -50 20 -50 -60 Z" fill={C.gold} /><rect x={-10} y={30} width={20} height={30} fill={C.gold} /><rect x={-40} y={60} width={80} height={18} fill={C.gold} /></g></Card>
        <Card x={300} y={1420} at={q("तरक्की") - 2} label="GROWTH">
          <path d="M -80 60 L -20 10 L 20 30 L 80 -50" stroke={C.leafLight} strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 50 -60 L 90 -60 L 90 -20" stroke={C.leafLight} strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </Card>
        <Card x={780} y={1420} at={q("नीति#2") - 2} label="STEADY WISDOM">
          <path d="M 0 -80 L 0 70 M -80 -40 L 80 -40 M -80 -40 L -110 20 L -50 20 Z M 80 -40 L 50 20 L 110 20 Z" stroke={C.gold} strokeWidth={10} fill="none" strokeLinejoin="round" />
        </Card>
      </Svg>
      <TopShade h={700} a={0.55} />
      <Label title={"तत्र श्रीर्विजयो भूतिर्\nध्रुवा नीतिर्मतिर्मम"} refx="भगवद् गीता 18.78" at={2} out="ऐसा-4" x={60} y={170} rot={1.5} size={92} seed="b" />
      <Label title="“THAT IS MY BELIEF.”" sub="— SANJAYA" at="ऐसा-2" x={80} y={200} rot={-1.5} size={84} seed="c" />
    </>
  );
};

/* s5 — our reading: Krishna = right understanding, Arjuna = effort → victory */
const S5: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const k = q("कृष्ण") - 2, a = q("अर्जुन") - 2, both = q("दोनों") - 2;
  const row = (y: number, at: number, left: string, right: string, color: string) => f >= at && (
    <div style={{ position: "absolute", left: 60, right: 60, top: y, transform: `scale(${pop(f, at, 11)})`, display: "flex", justifyContent: "center", alignItems: "center", gap: 20, fontFamily: "Anton", fontSize: 62, whiteSpace: "nowrap" }}>
      <span style={{ background: color, color: C.cream, padding: "6px 22px", borderRadius: 14 }}>{left}</span>
      <span style={{ color: GOLD }}>=</span>
      <span style={{ background: C.cream, color: C.ink, padding: "6px 22px", borderRadius: 14 }}>{right}</span>
    </div>
  );
  return (
    <>
      <Bg />
      {row(700, k, "KRISHNA", "RIGHT UNDERSTANDING", C.krishna)}
      {row(880, a, "ARJUNA", "EFFORT", C.saffron)}
      {f >= both && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 1180, textAlign: "center", fontFamily: "Anton", fontSize: 150, color: GOLD, transform: `scale(${pop(f, both, 10)})`, textShadow: "0 8px 0 rgba(0,0,0,0.35)" }}>BOTH = VICTORY</div>
      )}
      <Svg>{f >= both && <g transform={`translate(540 1760) scale(${pop(f, both + 4, 12)})`}><Flag x={-10} y={0} h={240} color={C.saffron} /></g>}</Svg>
      <TopShade h={600} a={0.45} />
      <Title lines={[{ t: "OUR READING:" }]} at={0} size={140} />
    </>
  );
};

/* s6 — think first, then give it everything: aim, then release */
const S6: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const rel = q("फिर") - 2;
  const draw = f < rel ? lin(f, 0, rel) : 0;
  const shot = lin(f, rel, rel + 14);
  return (
    <>
      <Bg />
      <Svg>
        <g transform="translate(260 1500)">
          <path d={`M 0 -260 Q ${-120 - 60 * draw} 0 0 260`} stroke={C.wood} strokeWidth={16} fill="none" />
          <path d={`M 0 -260 L ${-40 - 140 * draw} 0 L 0 260`} stroke={C.cream} strokeWidth={4} fill="none" />
          {f < rel && <path d={`M ${-40 - 140 * draw} 0 L ${180 - 140 * draw} 0`} stroke={C.cream} strokeWidth={8} />}
        </g>
        {f >= rel && <g transform={`translate(${440 + 520 * shot} 1500)`}><path d="M -160 0 L 0 0 M 0 0 L -30 -16 M 0 0 L -30 16" stroke={C.cream} strokeWidth={8} fill="none" /></g>}
        <g transform="translate(900 1500)">
          {[90, 60, 30].map((r, i) => <circle key={r} r={r} fill={i % 2 ? C.cream : C.red} />)}
          {shot >= 1 && <circle r={14} fill={GOLD} />}
        </g>
      </Svg>
      <TopShade h={760} a={0.5} />
      <Title lines={[{ t: "IN EVERY TASK TODAY:" }, { t: "THINK FIRST…", c: GOLD }]} at={0} out="फिर-4" size={125} />
      <Title lines={[{ t: "THEN GIVE IT" }, { t: "EVERYTHING.", c: GOLD }]} at="फिर-2" size={160} />
    </>
  );
};

const S7: React.FC = () => <CtaScene sendSub="WHO YOU WANT TO WIN WITH" comment="जय श्री कृष्ण" next="ONE MORE SHLOKA" nextRef="GITA SHLOK SERIES" />;

const R = makeFlatReel({
  timing,
  n: "44",
  scenes: { s1: S1, s2: S2, s3: S3, s4: S4, s5: S5, s6: S6, s7: S7 },
  beds: [
    { src: "sfx/battlefield.mp3", scenes: ["s2", "s3"], vol: 0.18 },
    { src: "sfx/fields.mp3", scenes: ["s5"], vol: 0.12 },
  ],
  hits: (tl) => {
    const at = (id: string, w: string) => tl.sceneFrames(id).from + tl.cue(id, w);
    return [
      { src: "sfx/swish.wav", at: 4, vol: 0.08, dur: 40 },
      ...["लक्ष्मी", "जीत", "तरक्की"].map((w) => ({ src: "sfx/pop.wav", at: at("s4", w) - 2, vol: 0.08, dur: 12 })),
      { src: "sfx/pop.wav", at: tl.sceneFrames("s4").from + tl.cue("s4", "नीति", 2) - 2, vol: 0.08, dur: 12 },
      { src: "sfx/ding.wav", at: at("s5", "दोनों") - 2, vol: 0.1, dur: 30 },
      { src: "sfx/whoosh.wav", at: at("s6", "फिर") - 2, vol: 0.1, dur: 15 },
      { src: "sfx/stamp.wav", at: at("s6", "फिर") + 12, vol: 0.12, dur: 15 },
    ];
  },
  cover: { scene: "s1", frame: 60 },
});
export const FlatStory44 = R.Reel;
export const FlatStory44Cover = R.Cover;
export const FLATSTORY44_FRAMES = R.frames;
