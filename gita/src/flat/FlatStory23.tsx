// Story 23 · Anger is only step 4 (Gita 2.62–63). A staircase of 8 steps down; the figure walks it as each step is named.
import React from "react";
import { AbsoluteFill, interpolate, random, useCurrentFrame } from "remotion";
import type { Timing } from "../lib/timeline";
import timingJson from "../reels/story23/timing.json";
import { GOLD, Label, Title, TopShade, useQ } from "../story/Story01";
import { C, Figure, Halo, Stars, lin, pop } from "./kit";
import { ChariotScene, CtaScene, Svg, makeFlatReel } from "./frame";

const timing = timingJson as unknown as Timing;
const RED = "#ff5a43";
const STEP_NAMES: string[][] = [["सोचना"], ["लगाव"], ["चाहत"], ["गुस्सा"], ["भ्रम"], ["भूल"], ["बुद्धि", "नाश"], ["पतन"]];
const X0 = 50, W = 122, Y0 = 830, H = 120;
const stepTop = (i: number) => ({ x: X0 + i * W, y: Y0 + i * H });

/** p = step position (0 = step 1); a hop between whole steps. */
const feet = (p: number) => {
  const i = Math.floor(p);
  const fr = p - i;
  const a = stepTop(i), b = stepTop(Math.min(7, i + 1));
  const x = a.x + W / 2 + (b.x - a.x) * fr;
  const y = a.y + (b.y - a.y) * fr - Math.sin(fr * Math.PI) * 34;
  return { x, y };
};

type StairsProps = {
  lit: number; // how many step numbers are lit (0..8)
  hot?: number; // index of the step shown red (-1 none)
  dim?: number; // 0..1 dims steps 2–8
  cracked?: number; // 0..1 cracks across step 7
  heat?: number; // 0..1 red glow on step 4
};
const Stairs: React.FC<StairsProps> = ({ lit, hot = -1, dim = 0, cracked = 0, heat = 0 }) => (
  <>
    {Array.from({ length: 8 }).map((_, i) => {
      const { x, y } = stepTop(i);
      const shade = interpolate(i, [0, 7], [0, 1]);
      const base = `rgb(${Math.round(110 - 80 * shade)}, ${Math.round(84 - 64 * shade)}, ${Math.round(150 - 110 * shade)})`;
      const on = i < lit;
      const isHot = i === hot;
      const op = i > 0 ? 1 - 0.6 * dim : 1;
      return (
        <g key={i} opacity={op}>
          <rect x={x} y={y} width={W + 2} height={1920 - y} fill={isHot ? `rgba(217,67,47,${0.55 + 0.45 * heat})` : base} />
          <rect x={x} y={y} width={W + 2} height={12} fill={isHot ? RED : on ? GOLD : "#8f7fb8"} opacity={on || isHot ? 1 : 0.5} />
          <text x={x + 14} y={y + 76} fontFamily="Anton" fontSize={64} fill={isHot ? C.cream : on ? GOLD : "#cbbfe6"} opacity={on || isHot ? 1 : 0.35}>{i + 1}</text>
          {STEP_NAMES[i].map((t, k) => (
            <text key={k} x={x + 12} y={y + 118 + k * 34} fontFamily="Mukta" fontWeight={800} fontSize={34} fill={isHot ? C.cream : C.cream} opacity={on || isHot ? 0.95 : 0.3}>{t}</text>
          ))}
          {i === 6 && cracked > 0 && (
            <path d={`M ${x + 4} ${y + 6} L ${x + 30} ${y + 40} L ${x + 22} ${y + 70} L ${x + 60} ${y + 96} L ${x + 50} ${y + 140} L ${x + 92} ${y + 170}`} stroke="#0c0818" strokeWidth={6} fill="none" strokeDasharray={260} strokeDashoffset={260 * (1 - cracked)} />
          )}
        </g>
      );
    })}
  </>
);

const Walker: React.FC<{ p: number; color?: string; ghost?: number; glitch?: number; fall?: number }> = ({ p, color = "#120b22", ghost = 0, glitch = 0, fall = 0 }) => {
  const f = useCurrentFrame();
  const { x, y } = feet(p);
  const jx = glitch > 0 ? (random(`g${Math.floor(f / 2)}`) - 0.5) * 40 * glitch : 0;
  const fx = x + fall * 140 + jx;
  const fy = y + fall * fall * 520;
  return (
    <g>
      {ghost > 0 && <g opacity={0.35 * ghost}><Figure x={fx - 30 * ghost} y={fy} s={0.58} color={color} /></g>}
      {ghost > 0 && <g opacity={0.25 * ghost}><Figure x={fx + 34 * ghost} y={fy + 4} s={0.58} color={color} /></g>}
      <g transform={`rotate(${fall * 80} ${fx} ${fy - 90})`}><Figure x={fx} y={fy} s={0.58} color={color} /></g>
    </g>
  );
};

const Bg: React.FC<{ red?: number }> = ({ red = 0 }) => (
  <>
    <AbsoluteFill style={{ background: "linear-gradient(#2c1f55, #1a1238 55%, #07050f)" }} />
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 70%, rgba(217,67,47,0.6), rgba(217,67,47,0) 60%)", opacity: red }} />
    <Stars n={30} maxY={600} />
  </>
);

/* s1 — the 8 steps light up one by one; step 4 turns red */
const S1: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const eight = q("आठ");
  const lit = Math.min(8, Math.max(0, Math.floor((f - eight + 2) / 4) + 1));
  const four = q("चौथा");
  const hot = f >= four - 2 ? 3 : -1;
  const heat = 0.5 + 0.5 * Math.sin(f / 3);
  return (
    <>
      <Bg red={hot === 3 ? 0.35 : 0} />
      <Svg>
        <Stairs lit={f >= eight - 2 ? lit : 0} hot={hot} heat={heat} />
        <Walker p={0} />
      </Svg>
      <TopShade h={700} a={0.45} />
      <Title lines={[{ t: "8 STEPS" }, { t: "TO RUIN.", c: GOLD }]} at={0} out="गुस्सा-4" size={170} />
      <Title lines={[{ t: "ANGER IS" }, { t: "ONLY STEP 4.", c: RED }]} at="गुस्सा-2" size={160} />
    </>
  );
};

const S2: React.FC = () => <ChariotScene title={[{ t: "CHAPTER 2," }, { t: "VERSES 62–63.", c: GOLD }]} chapter="भगवद् गीता · अध्याय 2" />;

/* s3 — steps 1–3: dwelling, attachment, craving; a glowing phone pulls gold threads around the figure */
const Phone: React.FC<{ x: number; y: number; f: number }> = ({ x, y, f }) => (
  <g transform={`translate(${x} ${y + Math.sin(f / 10) * 10}) rotate(8)`}>
    <circle r={150} fill="#3b82f6" opacity={0.16 + 0.05 * Math.sin(f / 5)} />
    <rect x={-70} y={-130} width={140} height={260} rx={22} fill="#111" />
    <rect x={-60} y={-116} width={120} height={228} rx={12} fill="#3b82f6" />
    {[0, 1, 2].map((i) => <rect key={i} x={-50} y={-100 + i * 70} width={100} height={52} rx={10} fill={C.cream} opacity={0.85} />)}
  </g>
);
const S3: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const s2 = q("लगाव"), s3 = q("चाहत");
  const p = lin(f, s2 - 6, s2 + 8, 0, 1) + lin(f, s3 - 6, s3 + 8, 0, 1);
  const threads = f < s2 ? 2 : f < s3 ? 4 : 7;
  const ft = feet(p);
  const px = 800, py = 900;
  return (
    <>
      <Bg />
      <Svg>
        <Stairs lit={1 + Math.round(p)} />
        <Phone x={px} y={py} f={f} />
        {Array.from({ length: threads }).map((_, i) => {
          const w = lin(f, i * 6, i * 6 + 20);
          const bend = 90 + i * 40;
          return <path key={i} d={`M ${px - 40} ${py + 20 * i - 40} Q ${(px + ft.x) / 2} ${py - bend} ${ft.x + 10 - i * 4} ${ft.y - 110 + i * 10}`} stroke={GOLD} strokeWidth={4} fill="none" opacity={0.85} strokeDasharray={900} strokeDashoffset={900 * (1 - w)} />;
        })}
        <Walker p={p} />
      </Svg>
      <TopShade h={720} a={0.55} />
      <Label title="ध्यायतो विषयान्पुंसः" refx="भगवद् गीता 2.62" at={2} out="पहला-4" x={60} y={180} rot={-1.5} size={100} seed="b" />
      <Title lines={[{ t: "STEP 1:" }, { t: "THINKING OF IT", c: GOLD }, { t: "AGAIN & AGAIN." , c: GOLD }]} at="पहला-2" out="इससे-4" size={120} />
      <Title lines={[{ t: "2: ATTACHMENT." }, { t: "3: CRAVING.", c: GOLD }]} at="इससे-2" size={130} />
    </>
  );
};

/* s4 — step 4: craving not met → anger. The figure lands on step 4, turns red, the screen shakes */
const S4: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const move = q("नहीं") - 4;
  const anger = q("गुस्सा") - 3;
  const p = 2 + lin(f, move, move + 14);
  const red = lin(f, anger, anger + 6);
  const shake = f >= anger && f < anger + 12 ? Math.sin(f * 3.1) * 14 * (1 - (f - anger) / 12) : 0;
  return (
    <AbsoluteFill style={{ transform: `translateX(${shake}px)` }}>
      <Bg red={0.45 * red} />
      <Svg>
        <Stairs lit={3 + (f >= move + 10 ? 1 : 0)} hot={red > 0 ? 3 : -1} heat={red} />
        <Walker p={p} color={red > 0.5 ? C.red : "#120b22"} />
        {red > 0 && [0, 1, 2, 3, 4, 5].map((i) => {
          const ft = feet(p);
          const a = (i / 6) * Math.PI * 2 + f / 10;
          const r = 120 + 30 * Math.sin(f / 2 + i);
          return <line key={i} x1={ft.x + Math.cos(a) * 80} y1={ft.y - 100 + Math.sin(a) * 80} x2={ft.x + Math.cos(a) * r} y2={ft.y - 100 + Math.sin(a) * r} stroke={RED} strokeWidth={8} strokeLinecap="round" opacity={red} />;
        })}
      </Svg>
      <TopShade h={720} a={0.55} />
      <Label title="कामात्क्रोधोऽभिजायते" refx="भगवद् गीता 2.62" at={2} out="चाहत-4" x={60} y={180} rot={-1.5} size={100} seed="c" />
      <Title lines={[{ t: "CRAVING NOT MET?" }, { t: "ANGER.", c: RED }]} at="चाहत-2" size={130} />
    </AbsoluteFill>
  );
};

/* s5 — steps 5–8: double vision, glitch, cracks, the fall */
const S5: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const t5 = q("भ्रम") - 4, t6 = q("याददाश्त") - 4, t7 = q("नाश") - 4, t8 = q("गिर") - 4;
  const p = 3 + lin(f, t5, t5 + 12) + lin(f, t6, t6 + 12) + lin(f, t7, t7 + 12) + lin(f, t8 - 12, t8);
  const ghost = f >= t5 && f < t6 + 10 ? 1 : 0;
  const glitch = f >= t6 && f < t7 ? 1 : 0;
  const cracked = lin(f, t7 + 4, t7 + 18);
  const fall = lin(f, t8 + 2, t8 + 30);
  const lit = 4 + (f >= t5 + 8 ? 1 : 0) + (f >= t6 + 8 ? 1 : 0) + (f >= t7 + 8 ? 1 : 0) + (f >= t8 ? 1 : 0);
  return (
    <>
      <Bg red={0.18} />
      <Svg>
        <Stairs lit={lit} hot={3} heat={0.3} cracked={cracked} />
        <Walker p={Math.min(7, p)} color="#120b22" ghost={ghost} glitch={glitch} fall={fall} />
      </Svg>
      <TopShade h={720} a={0.55} />
      <Label title="क्रोधाद्भवति सम्मोहः" refx="भगवद् गीता 2.63" at={2} out="गुस्से-4" x={60} y={180} rot={-1.5} size={100} seed="d" />
      <Title lines={[{ t: "DELUSION." }, { t: "MEMORY GONE.", c: GOLD }]} at="गुस्से-2" out="फिर-4" size={140} />
      <Title lines={[{ t: "REASON LOST." }, { t: "THE FALL.", c: RED }]} at="फिर-2" size={140} />
    </>
  );
};

/* s6 — rewind to step 1, a gold hand stops the figure there */
const S6: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const stop = q("पहले") - 2;
  const p = interpolate(f, [0, 40], [7, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: (t) => 1 - Math.pow(1 - t, 3) });
  const hand = pop(f, stop, 10);
  const dim = lin(f, stop, stop + 15);
  const ask = q("पूछो") - 4;
  const ft = feet(p);
  return (
    <>
      <Bg />
      <Svg>
        <Stairs lit={1} dim={dim} />
        <Halo cx={ft.x} cy={ft.y - 100} r={150 * hand} op={hand} />
        <Walker p={p} />
        <g transform={`translate(${ft.x + 120} ${ft.y - 110}) scale(${hand})`}>
          <rect x={-30} y={-90} width={60} height={150} rx={26} fill={GOLD} />
          {[0, 1, 2, 3].map((i) => <rect key={i} x={-30 + i * 16} y={-150} width={14} height={80} rx={7} fill={GOLD} />)}
          <rect x={-56} y={-40} width={36} height={70} rx={16} fill={GOLD} transform="rotate(-30 -38 -5)" />
        </g>
      </Svg>
      <TopShade h={720} a={0.55} />
      <Title lines={[{ t: "CATCH IT AT" }, { t: "STEP 1, NOT 4.", c: GOLD }]} at={0} size={150} />
      <Label title="क्या इसे सोचना ज़रूरी है?" at={ask} x={90} y={1390} rot={-1.5} size={84} seed="q" />
    </>
  );
};

const S7: React.FC = () => <CtaScene sendSub="WHO GETS ANGRY FAST" comment="आप कौन से कदम पर अटकते हो?" next="“MIND = WIND?”" nextRef="GITA 6.34" />;

const R = makeFlatReel({
  timing,
  n: "23",
  scenes: { s1: S1, s2: S2, s3: S3, s4: S4, s5: S5, s6: S6, s7: S7 },
  beds: [
    { src: "sfx/battlefield.mp3", scenes: ["s2"], vol: 0.2 },
    { src: "sfx/storm.mp3", scenes: ["s4", "s5"], vol: 0.14 },
  ],
  hits: (tl) => {
    const s1 = tl.sceneFrames("s1"), s4 = tl.sceneFrames("s4"), s5 = tl.sceneFrames("s5"), s6 = tl.sceneFrames("s6");
    return [
      { src: "sfx/boom.mp3", at: 0, vol: 0.2 },
      { src: "sfx/stamp.wav", at: s1.from + tl.cue("s1", "चौथा") - 2, vol: 0.14, dur: 30 },
      { src: "sfx/bass.wav", at: s4.from + tl.cue("s4", "गुस्सा") - 3, vol: 0.2, dur: 40 },
      { src: "sfx/error.wav", at: s5.from + tl.cue("s5", "याददाश्त") - 4, vol: 0.08, dur: 20 },
      { src: "sfx/whoosh.wav", at: s5.from + tl.cue("s5", "गिर"), vol: 0.12, dur: 30 },
      { src: "sfx/flare.mp3", at: s6.from + tl.cue("s6", "पहले") - 2, vol: 0.18, dur: 60 },
    ];
  },
  cover: { scene: "s1", frame: 175 },
});
export const FlatStory23 = R.Reel;
export const FlatStory23Cover = R.Cover;
export const FLATSTORY23_FRAMES = R.frames;
