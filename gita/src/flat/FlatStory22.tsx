// Story 22 · Your job is the work (Gita 2.47). Flat motion graphics, everything drawn in code.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { Timing } from "../lib/timeline";
import timingJson from "../reels/story22/timing.json";
import { GOLD, Label, Title, TopShade, useQ } from "../story/Story01";
import { C, Clouds, Mango, Ridge, Sky, Stars, lin, pop } from "./kit";
import { ChariotScene, CtaScene, Svg, makeFlatReel, useDur } from "./frame";

const timing = timingJson as unknown as Timing;
const DEVA = "Mukta";

/* ---------- s1: 3 AM, a student at the desk, a result paper with a big "?" ---------- */
const Clock: React.FC<{ x: number; y: number; r: number }> = ({ x, y, r }) => {
  const f = useCurrentFrame();
  const sec = Math.floor(f / 30) * 6 + 6 * Math.min(1, (f % 30) / 3);
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r + 10} fill="#120c26" />
      <circle r={r} fill={C.cream} />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return <line key={i} x1={Math.sin(a) * r * 0.8} y1={-Math.cos(a) * r * 0.8} x2={Math.sin(a) * r * 0.92} y2={-Math.cos(a) * r * 0.92} stroke={C.ink} strokeWidth={i % 3 === 0 ? 7 : 3} />;
      })}
      <line x1={0} y1={0} x2={0} y2={-r * 0.72} stroke={C.ink} strokeWidth={8} strokeLinecap="round" />
      <line x1={0} y1={0} x2={r * 0.5} y2={0} stroke={C.ink} strokeWidth={10} strokeLinecap="round" />
      <line x1={0} y1={r * 0.15} x2={0} y2={-r * 0.8} stroke={C.red} strokeWidth={3} transform={`rotate(${sec})`} />
      <circle r={8} fill={C.red} />
    </g>
  );
};
const Student: React.FC<{ f: number }> = ({ f }) => {
  const breathe = Math.sin(f / 18) * 3;
  const body = "#2f2458";
  return (
    <g transform={`translate(0 ${breathe})`}>
      {/* chair back */}
      <rect x={170} y={1250} width={26} height={330} rx={10} fill="#1a1236" />
      {/* torso */}
      <path d="M 220 1560 L 236 1330 Q 300 1270 380 1300 L 420 1560 Z" fill={body} />
      {/* head resting on the hand */}
      <circle cx={392} cy={1236} r={60} fill="#c98a5e" />
      <path d="M 334 1230 Q 330 1166 392 1164 Q 452 1166 452 1214 Q 420 1192 392 1196 Q 352 1196 334 1230 Z" fill="#1b1430" />
      {/* arm: shoulder → elbow on the desk → hand under the chin */}
      <path d="M 350 1320 L 500 1478 L 478 1500 L 330 1350 Z" fill={body} />
      <path d="M 486 1488 L 440 1290 L 468 1282 L 512 1478 Z" fill={body} />
      <ellipse cx={450} cy={1286} rx={30} ry={22} fill="#c98a5e" />
    </g>
  );
};
const ResultPaper: React.FC<{ x: number; y: number; s: number; q: number }> = ({ x, y, s, q }) => {
  const f = useCurrentFrame();
  const beat = 1 + 0.08 * Math.max(0, Math.sin(f / 4.5));
  return (
    <g transform={`translate(${x} ${y}) rotate(-6) scale(${s})`}>
      <rect x={-130} y={-170} width={260} height={340} rx={12} fill={C.cream} />
      <rect x={-130} y={-170} width={260} height={64} rx={12} fill={C.saffron} />
      <text x={0} y={-124} textAnchor="middle" fontFamily="Anton" fontSize={44} fill={C.ink}>RESULT</text>
      {[0, 1, 2].map((i) => <rect key={i} x={-100} y={-80 + i * 34} width={200 - i * 40} height={12} rx={6} fill="#d8cdb6" />)}
      <g transform={`translate(0 90) scale(${beat * q})`}>
        <text x={0} y={52} textAnchor="middle" fontFamily="Anton" fontSize={170} fill={C.red}>?</text>
      </g>
    </g>
  );
};
const S1: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const kr = q("कृष्ण");
  const line = lin(f, q("लाइन") - 4, q("लाइन") + 14);
  const lamp = 1 + 0.04 * Math.sin(f / 3) * Math.sin(f / 7);
  return (
    <>
      <AbsoluteFill style={{ background: "linear-gradient(#120d2a, #231a4a 55%, #2d2154)" }} />
      <Svg>
        {/* window with the night outside */}
        <rect x={640} y={660} width={300} height={290} rx={14} fill="#0d0a24" />
        <circle cx={860} cy={730} r={34} fill={C.cream} />
        <circle cx={878} cy={720} r={32} fill="#0d0a24" />
        {[[690, 720], [740, 860], [800, 790], [900, 900], [700, 920]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3 + (i % 2) * 2} fill={C.cream} opacity={0.5 + 0.5 * Math.sin(f / 7 + i)} />)}
        <rect x={640} y={660} width={300} height={290} rx={14} stroke="#3e3170" strokeWidth={16} fill="none" />
        <line x1={790} y1={660} x2={790} y2={950} stroke="#3e3170" strokeWidth={12} />
        <Clock x={240} y={800} r={96} />
        <text x={240} y={950} textAnchor="middle" fontFamily="Anton" fontSize={46} fill={C.gold} opacity={0.85}>3:00 AM</text>
        {/* lamp light cone */}
        <path d="M 810 1190 L 560 1480 L 1000 1480 Z" fill={C.sun} opacity={0.13 * lamp} />
        <circle cx={790} cy={1460} r={260 * lamp} fill={C.sun} opacity={0.07} />
        <Student f={f} />
        {/* desk */}
        <rect x={90} y={1478} width={940} height={40} rx={8} fill={C.wood} />
        <rect x={110} y={1518} width={900} height={420} fill="#4a2a1e" />
        {/* open book */}
        <path d="M 520 1478 L 560 1430 L 650 1440 L 650 1478 Z" fill="#e9dfc7" />
        <path d="M 650 1478 L 650 1440 L 740 1430 L 770 1478 Z" fill="#f4ecda" />
        {/* lamp */}
        <path d="M 900 1478 L 900 1250 L 820 1180" stroke="#1a1236" strokeWidth={16} fill="none" strokeLinecap="round" />
        <path d="M 760 1150 L 870 1150 L 840 1215 L 790 1215 Z" fill="#1a1236" transform="rotate(-30 815 1180)" />
        <ellipse cx={900} cy={1482} rx={60} ry={14} fill="#1a1236" />
        <ResultPaper x={700} y={1300} s={0.92} q={1} />
        {/* worry marks rising above the head */}
        {[0, 1, 2].map((i) => {
          const t = ((f + i * 28) % 84) / 84;
          return <text key={i} x={300 + i * 70} y={1130 - t * 180} fontFamily="Anton" fontSize={60 + i * 10} fill={C.cream} opacity={Math.sin(t * Math.PI) * 0.8}>?</text>;
        })}
        {/* "one line": a gold line drawn across under the title */}
        <rect x={70} y={652} width={940 * line} height={10} rx={5} fill={GOLD} opacity={kr > 0 && f > kr ? 1 : 0} />
      </Svg>
      <TopShade h={700} a={0.45} />
      <Title lines={[{ t: "CAN'T SLEEP" }, { t: "OVER RESULTS?", c: GOLD }]} at={0} out="कृष्ण-4" size={150} />
      <Title lines={[{ t: "KRISHNA'S" }, { t: "ANSWER:" }, { t: "ONE LINE.", c: GOLD }]} at="कृष्ण-2" size={130} />
    </>
  );
};

/* ---------- s2: the chariot ---------- */
const S2: React.FC = () => (
  <ChariotScene title={[{ t: "CHAPTER 2," }, { t: "VERSE 47.", c: GOLD }]} chapter="भगवद् गीता · अध्याय 2" extra={{ title: "ONE OF ITS", red: "MOST FAMOUS", at: "मशहूर" }} />
);

/* ---------- s3: split screen — the seed is yours, the fruit is not ---------- */
const Hand: React.FC<{ x: number; y: number; rot?: number }> = ({ x, y, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <rect x={-260} y={-48} width={250} height={96} rx={40} fill="#d9a070" />
    <rect x={-40} y={-62} width={120} height={124} rx={46} fill="#d9a070" />
    {[0, 1, 2, 3].map((i) => <rect key={i} x={60} y={-56 + i * 30} width={70 - i * 6} height={26} rx={13} fill="#c98a5e" />)}
    <rect x={-330} y={-56} width={90} height={112} rx={20} fill={C.saffron} />
  </g>
);
const S3: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const work = q("कर्म#2");
  const fruit = q("फल#2");
  const drop = lin(f, 40, 70);
  const grow = pop(f, work, 12);
  const fog = lin(f, fruit, fruit + 20);
  return (
    <>
      <Svg>
        <defs>
          <linearGradient id="warm" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f6a65a" />
            <stop offset="0.6" stopColor="#ffd28a" />
            <stop offset="1" stopColor="#ffe6b0" />
          </linearGradient>
          <linearGradient id="dim" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2a2444" />
            <stop offset="1" stopColor="#3d3658" />
          </linearGradient>
        </defs>
        <rect x={0} y={0} width={540} height={1920} fill="url(#warm)" />
        <rect x={540} y={0} width={540} height={1920} fill="url(#dim)" />
        {/* left: sun, soil, hand, seed, sprout */}
        <circle cx={270} cy={980} r={150} fill={C.sun} opacity={0.5} />
        <path d="M 0 1480 Q 270 1400 540 1480 L 540 1920 L 0 1920 Z" fill={C.wood} />
        <path d="M 0 1520 Q 270 1450 540 1520 L 540 1920 L 0 1920 Z" fill="#5a3322" />
        <Hand x={250 - (1 - lin(f, 0, 30)) * 300} y={1180} rot={20} />
        {drop < 1 && <ellipse cx={330} cy={1230 + drop * 210} rx={16} ry={22} fill="#7a4a22" />}
        <g transform={`translate(330 1450) scale(${grow})`}>
          <path d="M 0 0 Q -8 -90 0 -170" stroke={C.leafDark} strokeWidth={14} fill="none" strokeLinecap="round" />
          <path d="M 0 -120 Q -90 -180 -120 -120 Q -60 -90 0 -120 Z" fill={C.leaf} />
          <path d="M 0 -160 Q 90 -230 130 -160 Q 60 -130 0 -160 Z" fill={C.leafLight} />
        </g>
        {/* right: tree with fruit, far away in fog */}
        <g opacity={0.55 - 0.25 * fog}>
          <rect x={790} y={1080} width={40} height={400} fill="#4a4466" />
          <circle cx={810} cy={1030} r={170} fill="#4f4a70" />
          <circle cx={720} cy={1090} r={110} fill="#4f4a70" />
          <circle cx={900} cy={1090} r={110} fill="#4f4a70" />
          {[[740, 1080], [860, 1020], [800, 1140]].map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y})`}><Mango s={0.42} /></g>
          ))}
        </g>
        <path d="M 540 1480 Q 810 1430 1080 1480 L 1080 1920 L 540 1920 Z" fill="#2a2440" />
        {/* divider */}
        <rect x={536} y={0} width={8} height={1920} fill={C.cream} opacity={0.85} />
      </Svg>
      <AbsoluteFill style={{ left: 540, width: 540 }}>
        <Clouds n={6} y0={900} y1={1400} color="#8c86aa" seed="fog" op={0.35 + 0.35 * fog} />
      </AbsoluteFill>
      <TopShade h={760} a={0.6} />
      <Label title={"कर्मण्येवाधिकारस्ते\nमा फलेषु कदाचन"} refx="भगवद् गीता 2.47" at={2} out="तुम्हारा-4" x={60} y={170} rot={-1.5} size={96} seed="b" />
      <Title lines={[{ t: "YOUR RIGHT:" }, { t: "ONLY THE WORK.", c: GOLD }]} at="तुम्हारा-2" size={140} />
      <Label title="कर्म" sub="YOURS" at="कर्म#2" x={70} y={1600} rot={-2} size={88} seed="k" />
      <Label title="फल" sub="NOT YOURS" at="फल#2" x={600} y={1600} rot={2} size={88} seed="p" />
    </>
  );
};

/* ---------- s4: two wrong doors cross out, the middle path lights up ---------- */
const Door: React.FC<{ cx: number; lines: string[]; cross: number; f: number }> = ({ cx, lines, cross, f }) => {
  const k = lin(f, cross, cross + 10);
  const k2 = lin(f, cross + 5, cross + 15);
  return (
    <g>
      {lines.map((t, i) => <text key={i} x={cx} y={830 + i * 64} textAnchor="middle" fontFamily="Anton" fontSize={58} fill={C.cream} opacity={1 - 0.4 * k}>{t}</text>)}
      <path d={`M ${cx - 140} 1500 L ${cx - 140} 1060 Q ${cx} 920 ${cx + 140} 1060 L ${cx + 140} 1500 Z`} fill="#8a6a9a" />
      <path d={`M ${cx - 112} 1500 L ${cx - 112} 1076 Q ${cx} 960 ${cx + 112} 1076 L ${cx + 112} 1500 Z`} fill="#1f1538" opacity={1} />
      <circle cx={cx + 70} cy={1290} r={10} fill={C.gold} />
      <g opacity={1 - 0.45 * k}><rect x={cx - 112} y={1060} width={224} height={440} fill="#000" opacity={0.0001} /></g>
      <line x1={cx - 150} y1={950} x2={cx - 150 + 300 * k} y2={950 + 560 * k} stroke={C.red} strokeWidth={30} strokeLinecap="round" opacity={k > 0 ? 1 : 0} />
      <line x1={cx + 150} y1={950} x2={cx + 150 - 300 * k2} y2={950 + 560 * k2} stroke={C.red} strokeWidth={30} strokeLinecap="round" opacity={k2 > 0 ? 1 : 0} />
    </g>
  );
};
const S4: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const c1 = q("मत");
  const c2 = q("मत#2");
  const lit = lin(f, c2 + 10, c2 + 30);
  const walk = lin(f, c2 + 22, c2 + 90);
  return (
    <>
      <Sky stops={["#1d1542", "#3e2564", "#6a3570"]} sunY={1060} sunR={90} rise={0} />
      <Stars n={30} maxY={800} />
      <Ridge y={1180} amp={20} color="#2c1d4c" seed="d1" drift={0.1} />
      <Svg>
        <rect x={0} y={1500} width={1080} height={420} fill="#1a1234" />
        {/* the middle path */}
        <path d="M 330 1920 L 520 1100 L 560 1100 L 750 1920 Z" fill="#33244f" />
        <path d="M 330 1920 L 520 1100 L 560 1100 L 750 1920 Z" fill={C.gold} opacity={0.85 * lit} />
        <circle cx={540} cy={1080} r={120 + 40 * lit} fill={C.sun} opacity={0.35 * lit} />
        {lit > 0 && (
          <g transform={`translate(540 ${1760 - walk * 560}) scale(${0.55 - walk * 0.3})`}>
            <path d="M -38 0 L -30 -150 L 30 -150 L 38 0 Z" fill={C.ink} />
            <path d="M -42 -150 L -36 -270 Q 0 -285 36 -270 L 42 -150 Z" fill={C.ink} />
            <circle cx={0} cy={-305} r={30} fill={C.ink} />
          </g>
        )}
        <Door cx={220} lines={["ONLY FOR", "THE REWARD"]} cross={c1} f={f} />
        <Door cx={860} lines={["QUIT", "WORKING"]} cross={c2} f={f} />
      </Svg>
      <TopShade h={720} a={0.5} />
      <Label title={"मा कर्मफलहेतुर्भूः\nमा ते सङ्गोऽस्त्वकर्मणि"} refx="भगवद् गीता 2.47" at={2} out="फल-4" x={60} y={170} rot={-1.5} size={92} seed="c" />
      <Title lines={[{ t: "DON'T WORK" }, { t: "FOR THE REWARD.", c: GOLD }]} at="फल-2" out="और-4" size={130} />
      <Title lines={[{ t: "DON'T QUIT" }, { t: "EITHER.", c: GOLD }]} at="और-2" size={150} />
      <Label title="कर्म करो" sub="JUST DO THE WORK" at={c2 + 14} x={330} y={1720} rot={-1.5} size={80} seed="w" />
    </>
  );
};

/* ---------- s5: circle of control ---------- */
const S5: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const g = pop(f, q("मेहनत") - 2, 10);
  const r = pop(f, q("नतीजा") - 2, 12);
  const focus = lin(f, q("जो"), q("जो") + 15);
  const cx = 540, cy = 1190;
  const outer = [
    { t: "पेपर", a: -90 },
    { t: "मार्क्स", a: 200 },
    { t: "दूसरे लोग", a: -20 },
  ];
  const inner = ["पढ़ाई", "नींद", "रिवीज़न"];
  return (
    <>
      <AbsoluteFill style={{ background: "linear-gradient(#170f33, #2a1d55 60%, #3a2464)" }} />
      <Stars n={30} maxY={700} />
      <Svg>
        <g transform={`translate(${cx} ${cy}) scale(${r})`} opacity={1 - 0.6 * focus}>
          <circle r={400} fill="#5b5577" opacity={0.55} />
          <circle r={400} stroke="#8d87ab" strokeWidth={6} fill="none" strokeDasharray="22 16" transform={`rotate(${f * 0.2})`} />
          <text x={0} y={350} textAnchor="middle" fontFamily={DEVA} fontWeight={800} fontSize={46} fill="#d8d3ec">हाथ में नहीं</text>
          {outer.map((o, i) => {
            const a = (o.a * Math.PI) / 180;
            return <text key={i} x={Math.cos(a) * 320} y={Math.sin(a) * 320 + 16} textAnchor="middle" fontFamily={DEVA} fontWeight={700} fontSize={44} fill="#e7e3f5">{o.t}</text>;
          })}
        </g>
        <g transform={`translate(${cx} ${cy}) scale(${g * (1 + 0.14 * focus)})`}>
          <circle r={210 + 60 * focus} fill={C.sun} opacity={0.12 + 0.15 * focus} />
          <circle r={200} fill={C.gold} />
          <circle r={200} stroke={C.cream} strokeWidth={6} fill="none" />
          <text x={0} y={-118} textAnchor="middle" fontFamily={DEVA} fontWeight={800} fontSize={40} fill={C.ink}>आपके हाथ में</text>
          {inner.map((t, i) => <text key={t} x={0} y={-40 + i * 66} textAnchor="middle" fontFamily={DEVA} fontWeight={800} fontSize={54} fill="#3a1d10">{t}</text>)}
        </g>
      </Svg>
      <TopShade h={720} a={0.5} />
      <Title lines={[{ t: "EFFORT:" }, { t: "IN YOUR HANDS.", c: GOLD }]} at={0} out="जो-4" size={150} />
      <Title lines={[{ t: "PUT ALL YOUR FOCUS" }, { t: "ON WHAT'S YOURS.", c: GOLD }]} at="जो-2" size={120} />
    </>
  );
};

/* ---------- s6: notebook — three tasks for tomorrow ---------- */
const TASKS = ["दो चैप्टर पढ़ना", "दस सवाल हल करना", "ग्यारह बजे तक सोना"];
const S6: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const head = q("कल");
  const t0 = q("तीन") - 4;
  const tick0 = q("काम#2");
  const gone = lin(f, q("नतीजा") - 2, q("नतीजा") + 10);
  const writing = TASKS.findIndex((_, i) => f >= t0 + i * 14 && f < t0 + i * 14 + 18);
  return (
    <>
      <AbsoluteFill style={{ background: "#5a3322" }} />
      <Svg>
        {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={0} y={i * 260 - 40} width={1080} height={250} fill={i % 2 ? "#63392a" : "#55301f"} />)}
        <circle cx={880} cy={700} r={520} fill={C.sun} opacity={0.1} />
        <g transform="translate(540 1220) rotate(-3)">
          <rect x={-372} y={-472} width={744} height={924} rx={14} fill="#000" opacity={0.22} />
          <rect x={-380} y={-480} width={744} height={924} rx={14} fill="#fff8e8" />
          {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={-380} y1={-360 + i * 70} x2={364} y2={-360 + i * 70} stroke="#bcd0ea" strokeWidth={3} />)}
          <line x1={-290} y1={-480} x2={-290} y2={444} stroke="#e8a0a0" strokeWidth={4} />
          <text x={-260} y={-390} fontFamily={DEVA} fontWeight={800} fontSize={64} fill="#1d2a6e" opacity={lin(f, head, head + 8)}>कल के 3 काम</text>
          {TASKS.map((t, i) => {
            const a = t0 + i * 14;
            const w = lin(f, a, a + 18);
            const tk = lin(f, tick0 + i * 6, tick0 + i * 6 + 8);
            const y = -230 + i * 150;
            return (
              <g key={t}>
                <rect x={-262} y={y - 48} width={54} height={54} rx={8} stroke="#1d2a6e" strokeWidth={5} fill="none" opacity={w > 0 ? 1 : 0} />
                <clipPath id={`w${i}`}><rect x={-190} y={y - 80} width={560 * w} height={110} /></clipPath>
                <text x={-180} y={y} fontFamily={DEVA} fontWeight={700} fontSize={58} fill="#1d2a6e" clipPath={`url(#w${i})`}>{t}</text>
                <path d={`M ${-256} ${y - 22} L ${-238} ${y - 2} L ${-200} ${y - 58}`} stroke={C.red} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={120} strokeDashoffset={120 * (1 - tk)} />
              </g>
            );
          })}
          {/* the worry "?" from the hook fades away */}
          <g transform={`translate(270 -360) scale(${(1 - gone) * (1 + 0.06 * Math.sin(f / 5))})`} opacity={1 - gone}>
            <text x={0} y={40} textAnchor="middle" fontFamily="Anton" fontSize={120} fill={C.red}>?</text>
          </g>
        </g>
        {/* pen follows the line being written */}
        {writing >= 0 && (() => {
          const a = t0 + writing * 14;
          const w = lin(f, a, a + 18);
          const x = 540 - 180 + 560 * w * 0.98 + Math.sin(f * 1.7) * 4;
          const y = 1220 - 230 + writing * 150 - 10 - (x - 540) * 0.05;
          return (
            <g transform={`translate(${x} ${y}) rotate(35)`}>
              <rect x={-12} y={-190} width={24} height={170} rx={8} fill="#1d2a6e" />
              <path d="M -12 -20 L 12 -20 L 0 6 Z" fill="#c8b28a" />
            </g>
          );
        })()}
      </Svg>
      <TopShade h={720} a={0.55} />
      <Title lines={[{ t: "BEFORE SLEEP," }, { t: "WRITE 3 TASKS.", c: GOLD }]} at={0} out="नतीजा-4" size={140} />
      <Title lines={[{ t: "TASKS," }, { t: "NOT RESULTS.", c: GOLD }]} at="नतीजा-2" size={160} />
    </>
  );
};

/* ---------- s7: CTA ---------- */
const S7: React.FC = () => <CtaScene sendSub="WHOSE RESULT IS COMING" comment="कर्मण्येव" next="“ANGER IS STEP 4”" nextRef="GITA 2.62" />;

const R = makeFlatReel({
  timing,
  n: "22",
  scenes: { s1: S1, s2: S2, s3: S3, s4: S4, s5: S5, s6: S6, s7: S7 },
  beds: [
    { src: "sfx/battlefield.mp3", scenes: ["s2"], vol: 0.2 },
    { src: "sfx/fields.mp3", scenes: ["s3", "s4"], vol: 0.18 },
  ],
  hits: (tl) => {
    const s1 = tl.sceneFrames("s1");
    const s5 = tl.sceneFrames("s5");
    const s6 = tl.sceneFrames("s6");
    const tick = tl.cue("s6", "काम", 2);
    return [
      { src: "sfx/boom.mp3", at: 0, vol: 0.2 },
      ...[0, 1, 2, 3, 4].map((i) => ({ src: "sfx/tick.wav", at: s1.from + 3 + i * 30, vol: 0.08, dur: 20 })),
      { src: "sfx/pop.wav", at: s5.from + tl.cue("s5", "मेहनत") - 2, vol: 0.1, dur: 20 },
      { src: "sfx/flare.mp3", at: s5.from + tl.cue("s5", "जो"), vol: 0.18, dur: 60 },
      ...[0, 1, 2].map((i) => ({ src: "sfx/check.wav", at: s6.from + tick + i * 6, vol: 0.1, dur: 20 })),
    ];
  },
  cover: { scene: "s1", frame: 40 },
});
export const FlatStory22 = R.Reel;
export const FlatStory22Cover = R.Cover;
export const FLATSTORY22_FRAMES = R.frames;
