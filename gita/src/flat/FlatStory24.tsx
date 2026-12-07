// Story 24 · The mind is like the wind (Gita 6.34–35). Flat motion graphics.
import React from "react";
import { AbsoluteFill, random, useCurrentFrame } from "remotion";
import type { Timing } from "../lib/timeline";
import timingJson from "../reels/story24/timing.json";
import { GOLD, Label, Title, TopShade, useQ } from "../story/Story01";
import { C, Diya, Halo, Krishna, Stars, lin, pop } from "./kit";
import { ChariotScene, CtaScene, Svg, makeFlatReel } from "./frame";

const timing = timingJson as unknown as Timing;

/* ---------- shared drawings ---------- */
/** Side-profile head (facing right), centred on (x, y). */
const Head: React.FC<{ x: number; y: number; s?: number; fill?: string; stroke?: string; children?: React.ReactNode }> = ({ x, y, s = 1, fill = "#1a1238", stroke = "#6d5fa6", children }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -150 230 L -150 80 Q -205 -30 -175 -140 Q -125 -265 20 -265 Q 165 -255 185 -110 Q 192 -60 178 -20 L 218 42 Q 222 58 196 62 L 188 74 Q 198 88 184 98 Q 192 114 176 124 Q 166 154 120 154 L 64 154 L 64 230 Z" fill={fill} stroke={stroke} strokeWidth={6} />
    {children}
  </g>
);

/** Thought "birds" (little V shapes) flying out of a point in every direction, looping. */
const ThoughtBirds: React.FC<{ x: number; y: number; n?: number; seed?: string; reach?: number }> = ({ x, y, n = 14, seed = "tb", reach = 700 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => {
        const r = (k: string) => random(seed + i + k);
        const per = 50 + r("p") * 40;
        const t = ((f + r("o") * per) % per) / per;
        const a = -Math.PI * (0.05 + 0.9 * r("a"));
        const d = t * reach * (0.6 + 0.4 * r("d"));
        const bx = x + Math.cos(a) * d;
        const by = y + Math.sin(a) * d * 0.9;
        const s = 18 + 22 * t;
        const flap = Math.sin(f / 2.5 + i) * s * 0.6;
        return <path key={i} d={`M ${bx - s} ${by - flap} Q ${bx - s / 2} ${by - 4} ${bx} ${by} Q ${bx + s / 2} ${by - 4} ${bx + s} ${by - flap}`} stroke={C.cream} strokeWidth={7} fill="none" strokeLinecap="round" opacity={Math.sin(t * Math.PI)} />;
      })}
    </g>
  );
};

/** Wind streaks crossing the frame. calm 0 = gusty, 1 = soft breeze. */
const Wind: React.FC<{ n?: number; y0?: number; y1?: number; calm?: number; seed?: string; color?: string }> = ({ n = 16, y0 = 700, y1 = 1800, calm = 0, seed = "w", color = C.cream }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => {
        const r = (k: string) => random(seed + i + k);
        const speed = (22 + r("v") * 20) * (1 - 0.8 * calm);
        const len = 260 + r("l") * 260;
        const x = ((r("x") * 1600 + f * speed) % 1700) - 400;
        const y = y0 + r("y") * (y1 - y0);
        const amp = (40 + r("a") * 50) * (1 - 0.85 * calm);
        const w = Math.sin(f / 6 + i) * amp;
        return <path key={i} d={`M ${x} ${y} C ${x + len * 0.33} ${y - amp + w} ${x + len * 0.66} ${y + amp - w} ${x + len} ${y}`} stroke={color} strokeWidth={5 + r("t") * 4} fill="none" strokeLinecap="round" opacity={(0.25 + 0.35 * r("o")) * (1 - 0.5 * calm)} />;
      })}
    </g>
  );
};

const Leaves: React.FC<{ n?: number; seed?: string }> = ({ n = 10, seed = "lv" }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => {
        const r = (k: string) => random(seed + i + k);
        const x = ((r("x") * 1400 + f * (14 + r("v") * 16)) % 1500) - 200;
        const y = 760 + r("y") * 1000 + Math.sin(f / 8 + i) * 60;
        return <ellipse key={i} cx={x} cy={y} rx={22} ry={10} fill={i % 2 ? C.leafLight : C.leaf} transform={`rotate(${f * (8 + r("s") * 10) + i * 40} ${x} ${y})`} />;
      })}
    </g>
  );
};

/* ---------- s1: thoughts fly out of the head like birds ---------- */
const S1: React.FC = () => (
  <>
    <AbsoluteFill style={{ background: "linear-gradient(#18123a, #2a1d55 60%, #3a2464)" }} />
    <Stars n={40} maxY={900} />
    <Svg>
      <Head x={520} y={1330} s={1.2} />
      <ThoughtBirds x={540} y={1060} n={24} reach={760} />
    </Svg>
    <TopShade h={700} a={0.45} />
    <Title lines={[{ t: "CAN'T CONTROL" }, { t: "YOUR MIND?", c: GOLD }]} at={0} out="अर्जुन-4" size={150} />
    <Title lines={[{ t: "ARJUNA SAID" }, { t: "THE SAME.", c: GOLD }]} at="अर्जुन-2" size={160} />
  </>
);

const S2: React.FC = () => (
  <ChariotScene title={[{ t: "CHAPTER 6," }, { t: "VERSE 34.", c: GOLD }]} chapter="भगवद् गीता · अध्याय 6" focus="arjun" extra={{ title: "ARJUNA", red: "SPEAKS", at: "अर्जुन" }} />
);

/* ---------- s3: the mind in a storm ---------- */
const S3: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <AbsoluteFill style={{ background: "linear-gradient(#1c1640, #2f2460 55%, #45306e)" }} />
      <Svg>
        <Wind n={18} y0={650} y1={1850} seed="s3" />
        <Head x={520} y={1340} s={1.15}>
          <g transform={`translate(10 -70) rotate(${f * 9})`}>
            {[0, 1, 2].map((k) => <path key={k} d={`M 0 0 m ${-30 - k * 30} 0 a ${30 + k * 30} ${30 + k * 30} 0 1 1 ${60 + k * 60} 0`} stroke={GOLD} strokeWidth={8} fill="none" opacity={0.8 - k * 0.2} transform={`rotate(${k * 70})`} />)}
          </g>
        </Head>
        <Leaves n={12} />
      </Svg>
      <TopShade h={760} a={0.55} />
      <Label title="चञ्चलं हि मनः कृष्ण" refx="भगवद् गीता 6.34 · अर्जुन" at={2} out="मन#2-4" x={60} y={180} rot={-1.5} size={100} seed="b" />
      <Label title="चंचल" sub="RESTLESS" at="चंचल-2" x={70} y={190} rot={-2} size={88} seed="r1" />
      <Label title="ज़िद्दी" sub="STUBBORN" at="ज़िद्दी-2" x={360} y={360} rot={1.5} size={88} seed="r2" />
      <Label title="ताकतवर" sub="STRONG" at="ताकतवर-2" x={640} y={190} rot={-1} size={88} seed="r3" />
    </>
  );
};

/* ---------- s4: a hand closes on the wind; the wind slips out ---------- */
const S4: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const close = lin(f, q("मुट्ठी") - 6, q("मुट्ठी") + 8);
  const escape = lin(f, q("मुट्ठी") + 8, q("मुट्ठी") + 40);
  const hx = 540, hy = 1420;
  return (
    <>
      <AbsoluteFill style={{ background: "linear-gradient(#1c1640, #2f2460 55%, #45306e)" }} />
      <Svg>
        <Wind n={14} y0={700} y1={1500} seed="s4" />
        {/* the hand: palm, 4 fingers that fold down, thumb */}
        <g transform={`translate(${hx} ${hy})`}>
          <rect x={-150} y={120} width={300} height={420} rx={40} fill={C.saffron} />
          <rect x={-140} y={-130} width={280} height={300} rx={90} fill="#d9a070" />
          {[0, 1, 2, 3].map((i) => {
            const h = (230 - Math.abs(i - 1.5) * 30) * (1 - 0.72 * close);
            return <rect key={i} x={-132 + i * 68} y={-110 - h} width={58} height={h + 40} rx={29} fill={i % 2 ? "#cf9566" : "#d9a070"} />;
          })}
          <g transform={`translate(-140 30) rotate(${-140 + 110 * close})`}><rect x={0} y={-32} width={180} height={64} rx={32} fill="#c98a5e" /></g>
          {close > 0.5 && <rect x={-130} y={-150} width={260} height={60} rx={28} fill="#c98a5e" opacity={close} />}
        </g>
        {/* wisps escaping between the fingers */}
        {escape > 0 && [0, 1, 2, 3, 4].map((i) => {
          const t = (escape + i * 0.2) % 1;
          const x0 = hx - 100 + i * 50;
          const y0 = hy - 170 - t * 420;
          return <path key={i} d={`M ${x0} ${y0} q 30 -40 0 -80 q -30 -40 0 -80`} stroke={C.cream} strokeWidth={6} fill="none" strokeLinecap="round" opacity={Math.sin(t * Math.PI) * 0.8} />;
        })}
      </Svg>
      <TopShade h={760} a={0.55} />
      <Label title="वायोरिव सुदुष्करम्" refx="भगवद् गीता 6.34 · अर्जुन" at={2} out="इसे-4" x={60} y={180} rot={-1.5} size={100} seed="c" />
      <Title lines={[{ t: "LIKE HOLDING" }, { t: "WIND IN A FIST.", c: GOLD }]} at="इसे-2" size={140} />
    </>
  );
};

/* ---------- s5: Krishna agrees it's hard; two keys — practice and letting go; the wind calms ---------- */
const Key: React.FC<{ x: number; y: number; p: number; label: string }> = ({ x, y, p, label }) => (
  <g transform={`translate(${x} ${y}) scale(${p})`}>
    <circle r={120} fill={C.sun} opacity={0.15} />
    <circle cx={-50} cy={0} r={46} stroke={GOLD} strokeWidth={22} fill="none" />
    <rect x={-6} y={-11} width={140} height={22} rx={8} fill={GOLD} />
    <rect x={90} y={0} width={18} height={40} fill={GOLD} />
    <rect x={118} y={0} width={18} height={30} fill={GOLD} />
    <text x={20} y={110} textAnchor="middle" fontFamily="Mukta" fontWeight={800} fontSize={52} fill={C.cream}>{label}</text>
  </g>
);
const S5: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const k1 = pop(f, q("अभ्यास#2") - 3, 9);
  const k2 = pop(f, q("मोह") - 3, 9);
  const calm = lin(f, q("मन") - 6, q("मन") + 30);
  return (
    <>
      <AbsoluteFill style={{ background: "linear-gradient(#140f30, #251a4e 60%, #3a2464)" }} />
      <Stars n={50} maxY={1100} />
      <Svg>
        <Halo cx={540} cy={980} r={250 + 40 * calm} />
        <Krishna x={540} y={1560} s={1.15} />
        <Wind n={14} y0={760} y1={1800} calm={calm} seed="s5" color={calm > 0.5 ? C.gold : C.cream} />
        <Key x={170} y={1260} p={k1} label="अभ्यास" />
        <Key x={790} y={1260} p={k2} label="वैराग्य" />
        <Diya x={540} y={1780} s={0.8} glow={0.6 + 0.6 * calm} />
      </Svg>
      <TopShade h={760} a={0.55} />
      <Label title="असंशयं महाबाहो" refx="भगवद् गीता 6.35 · कृष्ण" at={2} out="कृष्ण-4" x={60} y={180} rot={-1.5} size={100} seed="d" />
      <Title lines={[{ t: "YES," }, { t: "IT IS HARD.", c: GOLD }]} at="कृष्ण-2" out="अभ्यासेन-4" size={160} />
      <Label title={"अभ्यासेन तु कौन्तेय\nवैराग्येण च गृह्यते"} refx="भगवद् गीता 6.35" at="अभ्यासेन" out="पर-4" x={60} y={180} rot={-1.5} size={96} seed="e" />
      <Title lines={[{ t: "PRACTICE" }, { t: "+ LETTING GO.", c: GOLD }]} at="पर-2" size={150} />
    </>
  );
};

/* ---------- s6: 2 minutes of sitting; a wandering thought is led back ---------- */
const Seated: React.FC<{ x: number; y: number; f: number }> = ({ x, y, f }) => {
  const b = 1 + 0.03 * Math.sin(f / 18);
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle cx={0} cy={-150} r={260 * b} fill={C.sun} opacity={0.08} />
      <ellipse cx={0} cy={60} rx={230} ry={70} fill="#120b22" />
      <path d={`M -110 40 L -96 ${-150 * b} Q 0 ${-190 * b} 96 ${-150 * b} L 110 40 Z`} fill="#120b22" />
      <path d="M -96 -130 L -170 20 L -150 34 L -80 -90 Z" fill="#120b22" />
      <path d="M 96 -130 L 170 20 L 150 34 L 80 -90 Z" fill="#120b22" />
      <circle cx={0} cy={-235} r={56} fill="#120b22" />
    </g>
  );
};
const S6: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const ring = lin(f, 20, 210);
  const out = lin(f, q("भागे") - 4, q("भागे") + 26);
  const back = lin(f, q("वापस") - 6, q("वापस") + 30);
  const cx = 540, cy = 1280;
  const t = out * (1 - back);
  const bx = cx + 40 + t * 330 + Math.sin(f / 7) * 20 * t;
  const by = cy - 260 - t * 360;
  const flap = Math.sin(f / 2.5) * 12;
  const R = 360;
  const circ = 2 * Math.PI * R;
  return (
    <>
      <AbsoluteFill style={{ background: "linear-gradient(#2a1d55, #7a3d6a 60%, #e4874c)" }} />
      <Svg>
        <circle cx={cx} cy={cy - 60} r={R} stroke="#ffffff" strokeOpacity={0.15} strokeWidth={18} fill="none" />
        <circle cx={cx} cy={cy - 60} r={R} stroke={GOLD} strokeWidth={18} fill="none" strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={circ * (1 - ring)} transform={`rotate(-90 ${cx} ${cy - 60})`} />
        <text x={cx} y={cy + 420} textAnchor="middle" fontFamily="Anton" fontSize={90} fill={C.cream}>{`${Math.floor(ring * 2)}:${String(Math.floor((ring * 120) % 60)).padStart(2, "0")}`}</text>
        <Seated x={cx} y={cy + 140} f={f} />
        {back > 0 && <path d={`M ${cx} ${cy - 140} Q ${(cx + bx) / 2 + 80} ${(cy + by) / 2 - 60} ${bx} ${by}`} stroke={GOLD} strokeWidth={4} fill="none" opacity={0.8 * (1 - back * 0.6)} />}
        {out > 0 && <path d={`M ${bx - 22} ${by - flap} Q ${bx - 11} ${by - 4} ${bx} ${by} Q ${bx + 11} ${by - 4} ${bx + 22} ${by - flap}`} stroke={C.cream} strokeWidth={6} fill="none" strokeLinecap="round" opacity={1 - lin(back, 0.85, 1)} />}
      </Svg>
      <TopShade h={720} a={0.5} />
      <Title lines={[{ t: "SIT FOR" }, { t: "2 MINUTES.", c: GOLD }]} at={0} out="यही-4" size={160} />
      <Title lines={[{ t: "THAT IS" }, { t: "PRACTICE.", c: GOLD }]} at="यही-2" size={160} />
    </>
  );
};

const S7: React.FC = () => <CtaScene sendSub="WHO OVERTHINKS ALL NIGHT" comment="अभ्यासेन" next="“STOP COMPARING”" nextRef="GITA 3.35" />;

const R = makeFlatReel({
  timing,
  n: "24",
  scenes: { s1: S1, s2: S2, s3: S3, s4: S4, s5: S5, s6: S6, s7: S7 },
  beds: [
    { src: "sfx/battlefield.mp3", scenes: ["s2"], vol: 0.2 },
    { src: "sfx/storm.mp3", scenes: ["s3", "s4"], vol: 0.16 },
    { src: "sfx/fields.mp3", scenes: ["s6"], vol: 0.16 },
  ],
  hits: (tl) => {
    const s4 = tl.sceneFrames("s4"), s5 = tl.sceneFrames("s5");
    return [
      { src: "sfx/boom.mp3", at: 0, vol: 0.2 },
      { src: "sfx/whoosh-air.mp3", at: s4.from + tl.cue("s4", "मुट्ठी") + 8, vol: 0.14, dur: 40 },
      { src: "sfx/ding.wav", at: s5.from + tl.cue("s5", "अभ्यास", 2) - 3, vol: 0.1, dur: 40 },
      { src: "sfx/ding.wav", at: s5.from + tl.cue("s5", "मोह") - 3, vol: 0.1, dur: 40 },
      { src: "sfx/flare.mp3", at: s5.from + tl.cue("s5", "मन") - 6, vol: 0.16, dur: 60 },
    ];
  },
  cover: { scene: "s1", frame: 60 },
});
export const FlatStory24 = R.Reel;
export const FlatStory24Cover = R.Cover;
export const FLATSTORY24_FRAMES = R.frames;
