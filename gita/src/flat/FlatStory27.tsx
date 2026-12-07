// Story 27 · The lotus leaf stays dry (Gita 5.10). Flat motion graphics.
import React from "react";
import { AbsoluteFill, random, useCurrentFrame } from "remotion";
import type { Timing } from "../lib/timeline";
import timingJson from "../reels/story27/timing.json";
import { GOLD, Label, Title, TopShade, useQ } from "../story/Story01";
import { C, Figure, Sky, lin, pop } from "./kit";
import { ChariotScene, CtaScene, Svg, makeFlatReel } from "./frame";

const timing = timingJson as unknown as Timing;
const LX = 540, LY = 1440; // lotus leaf centre

/* ---------- pond, leaf, flower, ripples ---------- */
const Pond: React.FC<{ dusk?: boolean }> = ({ dusk }) => {
  const f = useCurrentFrame();
  return (
    <>
      <Sky stops={dusk ? ["#1d1542", "#5a2b6b", "#c25a4c"] : ["#2a1d55", "#8a3d6a", "#f29a52"]} sunY={1010} sunR={150} rise={0} />
      <Svg>
        <rect x={0} y={1040} width={1080} height={880} fill="#2f5aa8" />
        <rect x={0} y={1040} width={1080} height={880} fill="url(#pondg)" />
        <defs>
          <linearGradient id="pondg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f29a52" stopOpacity={0.35} />
            <stop offset="0.3" stopColor="#3b6fd0" stopOpacity={0} />
            <stop offset="1" stopColor="#13285e" stopOpacity={0.7} />
          </linearGradient>
        </defs>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <rect key={i} x={((i * 230 + f * 0.6) % 1300) - 200} y={1090 + i * 120} width={160 + (i % 3) * 60} height={6} rx={3} fill="#cfe6ff" opacity={0.25} />
        ))}
      </Svg>
    </>
  );
};
const Leaf: React.FC<{ s?: number }> = ({ s = 1 }) => {
  const f = useCurrentFrame();
  const bob = Math.sin(f / 20) * 6;
  return (
    <g transform={`translate(${LX} ${LY + bob}) scale(${s})`}>
      <ellipse cx={0} cy={30} rx={360} ry={110} fill="#13285e" opacity={0.45} />
      <path d="M 0 0 L 336 -18 A 340 120 0 1 0 336 18 Z" fill={C.leafDark} />
      <path d="M 0 -6 L 326 -23 A 330 112 0 1 0 326 11 Z" fill={C.leaf} />
      {Array.from({ length: 9 }).map((_, i) => {
        const a = (i / 9) * Math.PI * 2 + 0.5;
        return <line key={i} x1={0} y1={-6} x2={Math.cos(a) * 300} y2={-6 + Math.sin(a) * 100} stroke={C.leafLight} strokeWidth={4} opacity={0.6} />;
      })}
      {/* lotus flower */}
      <g transform="translate(-230 -60)">
        {[-50, -25, 0, 25, 50].map((a, i) => <ellipse key={i} cx={0} cy={-50} rx={26} ry={70} fill={i % 2 ? "#f6a6c4" : "#f48fb6"} transform={`rotate(${a} 0 0)`} />)}
        <circle cx={0} cy={-14} r={18} fill={C.gold} />
      </g>
    </g>
  );
};
const Ripple: React.FC<{ x: number; y: number; at: number; f: number }> = ({ x, y, at, f }) => {
  const t = lin(f, at, at + 40);
  if (t <= 0 || t >= 1) return null;
  return (
    <g>
      {[0, 1].map((k) => <ellipse key={k} cx={x} cy={y} rx={40 + t * 160 - k * 40} ry={12 + t * 40 - k * 10} stroke="#cfe6ff" strokeWidth={5} fill="none" opacity={(1 - t) * 0.8} />)}
    </g>
  );
};
/** A water bead that lands on the leaf, rolls to the edge and drops off. */
const Bead: React.FC<{ at: number; x0: number; f: number; r?: number; dir?: 1 | -1 }> = ({ at, x0, f, r = 18, dir = 1 }) => {
  const t = f - at;
  if (t < 0) return null;
  const fallT = Math.min(1, t / 14);
  const landY = LY - 20;
  if (t < 14) return <ellipse cx={x0} cy={landY - 500 * (1 - fallT)} rx={r * 0.7} ry={r * 1.1} fill="#d8eeff" opacity={0.9} />;
  const roll = Math.min(1, (t - 14) / 30);
  const edge = dir > 0 ? LX + 330 : LX - 340;
  const x = x0 + (edge - x0) * roll * roll;
  if (roll < 1) {
    return (
      <g>
        <ellipse cx={x} cy={landY - 2} rx={r} ry={r * 0.85} fill="#d8eeff" opacity={0.95} />
        <ellipse cx={x - r * 0.3} cy={landY - r * 0.4} rx={r * 0.3} ry={r * 0.2} fill="#fff" />
      </g>
    );
  }
  const d = Math.min(1, (t - 44) / 10);
  return <ellipse cx={edge + dir * 20} cy={landY + 60 * d} rx={r * 0.8} ry={r} fill="#d8eeff" opacity={1 - d} />;
};

/* s1 — a drop rolls off the leaf without wetting it */
const S1: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Pond />
      <Svg>
        <Leaf />
        <Bead at={10} x0={430} f={f} r={22} />
        <Ripple x={LX + 360} y={LY + 70} at={64} f={f} />
        <Bead at={80} x0={560} f={f} r={18} dir={-1} />
        <Ripple x={LX - 360} y={LY + 70} at={134} f={f} />
      </Svg>
      <TopShade h={700} a={0.5} />
      <Title lines={[{ t: "IN THE WATER." }, { t: "NEVER WET.", c: GOLD }]} at={0} out="कृष्ण-4" size={160} />
      <Title lines={[{ t: "BE LIKE" }, { t: "THE LOTUS LEAF.", c: GOLD }]} at="कृष्ण-2" size={150} />
    </>
  );
};

const S2: React.FC = () => <ChariotScene title={[{ t: "CHAPTER 5," }, { t: "VERSE 10.", c: GOLD }]} chapter="भगवद् गीता · अध्याय 5" />;

/* s3 — work offered up: tasks float up from the desk as gold lights */
const S3: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const offer = q("भगवान") - 6;
  return (
    <>
      <Sky stops={["#2a1d55", "#7a3d6a", "#f2a65a"]} sunY={760} sunX={800} sunR={140} rise={0} />
      <Svg>
        {Array.from({ length: 14 }).map((_, i) => {
          const start = (i < 4 ? 10 + i * 20 : offer + (i - 4) * 8);
          const t = lin(f, start, start + 70);
          if (t <= 0 || t >= 1) return null;
          const x = 520 + (800 - 520) * t + Math.sin(t * 8 + i) * 30;
          const y = 1340 + (760 - 1340) * t;
          return <circle key={i} cx={x} cy={y} r={14 + 6 * (1 - t)} fill={GOLD} opacity={Math.sin(t * Math.PI)} />;
        })}
        <rect x={0} y={1560} width={1080} height={360} fill="#2a1a3e" />
        {/* desk + worker */}
        <rect x={260} y={1430} width={560} height={30} rx={8} fill={C.wood} />
        <rect x={290} y={1460} width={24} height={110} fill={C.wood} />
        <rect x={766} y={1460} width={24} height={110} fill={C.wood} />
        <rect x={520} y={1350} width={170} height={80} rx={8} fill="#2a2050" />
        <rect x={530} y={1360} width={150} height={60} rx={4} fill="#5fb7e6" opacity={0.7} />
        <Figure x={400} y={1570} s={0.8} color="#120b22" armUp={0.3 + 0.1 * Math.sin(f / 6)} />
      </Svg>
      <TopShade h={760} a={0.55} />
      <Label title={"ब्रह्मण्याधाय कर्माणि\nसङ्गं त्यक्त्वा करोति यः"} refx="भगवद् गीता 5.10" at={2} out="जो-4" x={60} y={180} rot={-1.5} size={96} seed="b" />
      <Title lines={[{ t: "WORK, OFFERED UP." }, { t: "NOT CLUNG TO.", c: GOLD }]} at="जो-2" size={130} />
    </>
  );
};

/* s4 — rain on the leaf: every drop beads up and slides off */
const S4: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Pond dusk />
      <Svg>
        {Array.from({ length: 40 }).map((_, i) => {
          const r = (k: string) => random("rn" + i + k);
          const x = r("x") * 1080;
          const y = ((r("y") * 1900 + f * (38 + r("v") * 14)) % 1900) - 100;
          return <line key={i} x1={x} y1={y} x2={x - 6} y2={y + 46} stroke="#cfe6ff" strokeWidth={3} opacity={0.45} />;
        })}
        <Leaf />
        {Array.from({ length: 6 }).map((_, i) => (
          <React.Fragment key={i}>
            <Bead at={10 + i * 34} x0={LX - 120 + ((i * 97) % 240)} f={f} r={14 + (i % 3) * 4} dir={i % 2 ? -1 : 1} />
            <Ripple x={i % 2 ? LX - 360 : LX + 360} y={LY + 70} at={10 + i * 34 + 54} f={f} />
          </React.Fragment>
        ))}
      </Svg>
      <TopShade h={760} a={0.55} />
      <Label title={"लिप्यते न स पापेन\nपद्मपत्रमिवाम्भसा"} refx="भगवद् गीता 5.10" at={2} out="उसे-4" x={60} y={180} rot={-1.5} size={96} seed="c" />
      <Title lines={[{ t: "SIN DOESN'T" }, { t: "STICK TO HIM…", c: GOLD }]} at="उसे-2" out="जैसे-4" size={150} />
      <Title lines={[{ t: "LIKE WATER" }, { t: "ON A LOTUS LEAF.", c: GOLD }]} at="जैसे-2" size={140} />
    </>
  );
};

/* s5 — standing on the leaf in a noisy city; the noise bounces off */
const S5: React.FC = () => {
  const f = useCurrentFrame();
  const cx = 540, cy = 1300;
  return (
    <>
      <AbsoluteFill style={{ background: "linear-gradient(#18123a, #2a1d55 55%, #3a2464)" }} />
      <Svg>
        {[[0, 900, 160], [150, 780, 140], [300, 960, 120], [430, 700, 150], [600, 860, 130], [740, 760, 160], [920, 900, 160]].map(([x, y, w], i) => (
          <g key={i}>
            <rect x={x} y={y} width={w} height={1920 - y} fill={i % 2 ? "#2c2150" : "#251b45"} />
            {Array.from({ length: 6 }).map((_, k) => <rect key={k} x={x + 24 + (k % 2) * 56} y={y + 40 + Math.floor(k / 2) * 90} width={34} height={44} fill={GOLD} opacity={random(`w${i}${k}`) > 0.5 ? 0.6 : 0.12} />)}
          </g>
        ))}
        <circle cx={cx} cy={cy - 120} r={280} fill={C.sun} opacity={0.08} />
        <circle cx={cx} cy={cy - 120} r={280} stroke={C.cream} strokeWidth={4} strokeDasharray="14 14" fill="none" opacity={0.6} />
        {Array.from({ length: 10 }).map((_, i) => {
          const per = 40;
          const t = ((f + i * 9) % per) / per;
          const a = (i / 10) * Math.PI * 2;
          const d = t < 0.5 ? 700 - t * 2 * 420 : 280 + (t - 0.5) * 2 * 420;
          const x = cx + Math.cos(a) * d;
          const y = cy - 120 + Math.sin(a) * d * 0.9;
          return (
            <g key={i} transform={`translate(${x} ${y}) rotate(${(a * 180) / Math.PI})`} opacity={0.8}>
              <path d="M -30 0 L -15 -14 L 0 0 L 15 -14 L 30 0" stroke={i % 3 === 0 ? "#ff5a43" : C.cream} strokeWidth={6} fill="none" strokeLinecap="round" />
            </g>
          );
        })}
        <g transform={`translate(0 ${cy - LY + 120})`}><Leaf s={0.7} /></g>
        <Figure x={cx} y={cy + 10} s={0.8} color="#120b22" />
      </Svg>
      <TopShade h={720} a={0.55} />
      <Title lines={[{ t: "LIVE IN THE WORLD." }, { t: "DO THE WORK.", c: GOLD }]} at={0} out="पर-4" size={130} />
      <Title lines={[{ t: "DON'T TAKE" }, { t: "EVERYTHING TO HEART.", c: GOLD }]} at="पर-2" size={115} />
    </>
  );
};

/* s6 — an angry message drops on the leaf and rolls off into the pond */
const S6: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const drop = q("बहस") - 4;
  const t = f - drop;
  const fall = lin(f, drop, drop + 18);
  const roll = lin(f, q("जवाब") - 4, q("नहीं") + 6);
  const sink = lin(f, q("नहीं") + 6, q("नहीं") + 24);
  const x = LX + 330 * roll * roll + 60 * sink;
  const y = LY - 120 - (1 - fall) * 900 + sink * 160;
  const p = pop(f, drop, 10);
  return (
    <>
      <Pond />
      <Svg>
        <Leaf />
        {t >= 0 && (
          <g transform={`translate(${x} ${y}) rotate(${roll * 70}) scale(${p * (1 - 0.6 * sink)})`} opacity={1 - sink}>
            <rect x={-150} y={-70} width={300} height={130} rx={40} fill="#5e4870" />
            <path d="M -80 50 L -110 100 L -40 56 Z" fill="#5e4870" />
            <text x={0} y={22} textAnchor="middle" fontFamily="Anton" fontSize={76} fill="#ff5a43">!!! ?!</text>
          </g>
        )}
        <Ripple x={LX + 400} y={LY + 90} at={q("नहीं") + 14} f={f} />
        <Bead at={q("बूँद") - 18} x0={LX - 40} f={f} r={18} />
        <Ripple x={LX + 360} y={LY + 70} at={q("बूँद") + 36} f={f} />
      </Svg>
      <TopShade h={720} a={0.5} />
      <Title lines={[{ t: "TODAY, LET" }, { t: "ONE ARGUMENT GO.", c: GOLD }]} at={0} size={140} />
    </>
  );
};

const S7: React.FC = () => <CtaScene sendSub="WHO TAKES EVERYTHING TO HEART" comment="कमल" next="“DON'T WORRY”" nextRef="GITA 18.66" />;

const R = makeFlatReel({
  timing,
  n: "27",
  scenes: { s1: S1, s2: S2, s3: S3, s4: S4, s5: S5, s6: S6, s7: S7 },
  beds: [
    { src: "sfx/fields.mp3", scenes: ["s1"], vol: 0.16 },
    { src: "sfx/battlefield.mp3", scenes: ["s2"], vol: 0.2 },
    { src: "sfx/storm.mp3", scenes: ["s4"], vol: 0.14 },
    { src: "sfx/fields.mp3", scenes: ["s6"], vol: 0.14 },
  ],
  hits: (tl) => {
    const s6 = tl.sceneFrames("s6");
    return [
      { src: "sfx/boom.mp3", at: 0, vol: 0.18 },
      { src: "sfx/pop.wav", at: 64, vol: 0.08, dur: 20 },
      { src: "sfx/swish.wav", at: s6.from + tl.cue("s6", "नहीं") + 6, vol: 0.1, dur: 30 },
    ];
  },
  cover: { scene: "s1", frame: 150 },
});
export const FlatStory27 = R.Reel;
export const FlatStory27Cover = R.Cover;
export const FLATSTORY27_FRAMES = R.frames;
