// Story 28 · Don't worry (Gita 18.66). Flat motion graphics.
import React from "react";
import { AbsoluteFill, random, useCurrentFrame } from "remotion";
import type { Timing } from "../lib/timeline";
import timingJson from "../reels/story28/timing.json";
import { GOLD, Label, Title, TopShade, useQ } from "../story/Story01";
import { C, Diya, Figure, Halo, Krishna, Stars, lin, pop } from "./kit";
import { ChariotScene, CtaScene, Svg, makeFlatReel } from "./frame";

const timing = timingJson as unknown as Timing;
const COLS = 20, ROWS = 35; // 700 dots
const dotXY = (i: number) => ({ x: 70 + (i % COLS) * 49.5, y: 720 + Math.floor(i / COLS) * 33 });
const ONE = 437; // the dot that stays

/* s1 — 700 dots, then only one glows */
const S1: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const one = q("एक") - 4;
  const fade = lin(f, one, one + 20);
  const glow = pop(f, one + 8, 9);
  const o = dotXY(ONE);
  return (
    <>
      <AbsoluteFill style={{ background: "linear-gradient(#120d2a, #211846 60%, #2b1f55)" }} />
      <Svg>
        {Array.from({ length: COLS * ROWS }).map((_, i) => {
          const { x, y } = dotXY(i);
          const appear = lin(f, i * 0.05, i * 0.05 + 6);
          if (i === ONE) return null;
          return <circle key={i} cx={x} cy={y} r={7} fill={C.cream} opacity={appear * (0.55 - 0.5 * fade)} />;
        })}
        <circle cx={o.x} cy={o.y} r={9 + 120 * glow} fill={C.sun} opacity={0.18 * glow} />
        <circle cx={o.x} cy={o.y} r={9 + 28 * glow} fill={GOLD} />
      </Svg>
      <TopShade h={700} a={0.5} />
      <Title lines={[{ t: "700 SHLOKAS." }, { t: "ONE STANDS OUT.", c: GOLD }]} at={0} out="जिसे-4" size={140} />
      <Title lines={[{ t: "MANY CALL IT" }, { t: "THE ESSENCE.", c: GOLD }]} at="जिसे-2" size={150} />
    </>
  );
};

const S2: React.FC = () => (
  <ChariotScene title={[{ t: "CHAPTER 18," }, { t: "VERSE 66.", c: GOLD }]} chapter="भगवद् गीता · अध्याय 18" sunset extra={{ title: "THE BIGGEST", red: "PROMISE", at: "सबसे" }} />
);

/* s3 — heavy bags drop off; the figure walks toward Krishna */
const Bag: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <path d="M -60 -50 Q 0 -80 60 -50 L 70 50 Q 0 80 -70 50 Z" fill="#7a4a2a" />
    <path d="M -20 -66 Q 0 -100 20 -66" stroke="#4a2a18" strokeWidth={8} fill="none" />
    <text x={0} y={22} textAnchor="middle" fontFamily="Anton" fontSize={44} fill="#3a1e10">KG</text>
  </g>
);
const S3: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const drops = [q("सब") - 2, q("कुछ") - 2, q("छोड़कर") - 2, q("छोड़कर") + 10];
  const walk = lin(f, q("बस") - 4, q("जाओ") + 10);
  const fx = 260 + 300 * walk;
  const fy = 1600;
  const spots = [[-50, -330], [50, -320], [-70, -250], [60, -230]];
  return (
    <>
      <AbsoluteFill style={{ background: "linear-gradient(#140f30, #251a4e 60%, #3a2464)" }} />
      <Stars n={40} maxY={1000} />
      <Svg>
        <rect x={0} y={1600} width={1080} height={320} fill="#170f30" />
        <Halo cx={820} cy={1000} r={240 + 40 * walk} />
        <Krishna x={820} y={1600} s={0.95} />
        <Figure x={fx} y={fy} s={0.9} color="#5b4c99" lean={10 * (1 - walk) * (1 - lin(f, drops[3], drops[3] + 10))} />
        {spots.map(([dx, dy], i) => {
          const t = lin(f, drops[i], drops[i] + 14);
          const onBody = t === 0;
          const x = onBody ? fx + dx : 260 + dx + 40 * t * (i % 2 ? 1 : -1);
          const y = onBody ? fy + dy : fy + dy + t * t * (1560 - (fy + dy));
          return <Bag key={i} x={x} y={y} r={onBody ? 0 : 30 * t * (i % 2 ? -1 : 1)} />;
        })}
      </Svg>
      <TopShade h={760} a={0.55} />
      <Label title={"सर्वधर्मान्परित्यज्य\nमामेकं शरणं व्रज"} refx="भगवद् गीता 18.66" at={2} out="सब-4" x={60} y={180} rot={-1.5} size={96} seed="b" />
      <Title lines={[{ t: "LET GO OF IT ALL." }, { t: "COME TO ME.", c: GOLD }]} at="सब-2" size={130} />
    </>
  );
};

/* s4 — chains break into gold dust; Krishna's raised hand: मा शुचः */
const S4: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const brk = lin(f, q("मुक्त") - 4, q("मुक्त") + 10);
  const dust = lin(f, q("मुक्त"), q("मुक्त") + 40);
  const hand = pop(f, 6, 12);
  const cx = 540, cy = 1380;
  return (
    <>
      <AbsoluteFill style={{ background: "linear-gradient(#140f30, #251a4e 60%, #3a2464)" }} />
      <Stars n={40} maxY={1000} />
      <Svg>
        {/* blessing hand (abhaya), top right */}
        <g transform={`translate(820 900) scale(${hand})`}>
          <Halo cx={0} cy={0} r={170} />
          <rect x={-70} y={-60} width={140} height={170} rx={50} fill={C.krishna} />
          {[0, 1, 2, 3].map((i) => <rect key={i} x={-68 + i * 36} y={-170 - (i === 1 || i === 2 ? 20 : 0)} width={32} height={130} rx={16} fill={C.krishna} />)}
          <rect x={-120} y={-20} width={70} height={40} rx={20} fill={C.krishna} transform="rotate(-40 -60 0)" />
          <rect x={-50} y={100} width={100} height={160} fill={C.pitambar} />
          <circle cx={0} cy={20} r={16} fill={C.saffron} />
        </g>
        <Figure x={cx} y={cy + 330} s={1.05} color="#5b4c99" />
        {/* chain links around the figure */}
        {Array.from({ length: 14 }).map((_, i) => {
          const a = (i / 14) * Math.PI * 2;
          const r = 230 + brk * 140 * (0.6 + random(`c${i}`) * 0.8);
          const x = cx + Math.cos(a) * r;
          const y = cy + 120 + Math.sin(a) * r * 1.2 + brk * brk * 300 * random(`d${i}`);
          return <ellipse key={i} cx={x} cy={y} rx={34} ry={20} stroke="#9b97b4" strokeWidth={10} fill="none" transform={`rotate(${(a * 180) / Math.PI + 90 + brk * 120} ${x} ${y})`} opacity={1 - brk} />;
        })}
        {dust > 0 && dust < 1 && Array.from({ length: 40 }).map((_, i) => {
          const a = random(`g${i}`) * Math.PI * 2;
          const d = dust * (160 + random(`h${i}`) * 300);
          return <circle key={i} cx={cx + Math.cos(a) * d} cy={cy + 120 + Math.sin(a) * d - dust * 120} r={4 + random(`r${i}`) * 6} fill={GOLD} opacity={1 - dust} />;
        })}
      </Svg>
      <TopShade h={760} a={0.55} />
      <Label title={"अहं त्वा सर्वपापेभ्यो\nमोक्षयिष्यामि मा शुचः"} refx="भगवद् गीता 18.66" at={2} out="मैं-4" x={60} y={180} rot={-1.5} size={96} seed="c" />
      <Title lines={[{ t: "I WILL FREE YOU" }, { t: "FROM ALL SINS.", c: GOLD }]} at="मैं-2" out="चिंता-4" size={140} />
      <Title lines={[{ t: "DON'T" }, { t: "WORRY.", c: GOLD }]} at="चिंता-2" size={210} />
    </>
  );
};

/* s5 — the 700 dots gather into मा शुचः */
const S5: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const gather = lin(f, 6, q("मा") + 6);
  const word = lin(f, q("मा") - 2, q("शुचः") + 10);
  const cx = 540, cy = 1250;
  return (
    <>
      <AbsoluteFill style={{ background: "linear-gradient(#120d2a, #211846 60%, #2b1f55)" }} />
      <Svg>
        {Array.from({ length: 700 }).map((_, i) => {
          if (i % 2) return null; // 350 drawn, enough to read as "the dots"
          const { x, y } = dotXY(i);
          const a = random(`a${i}`) * Math.PI * 2;
          const r = 90 + random(`r${i}`) * 260;
          const tx = cx + Math.cos(a + f / 60) * r * 1.4;
          const ty = cy + Math.sin(a + f / 60) * r * 0.6;
          return <circle key={i} cx={x + (tx - x) * gather} cy={y + (ty - y) * gather} r={5} fill={i % 7 ? C.cream : GOLD} opacity={0.45 * (1 - 0.6 * word)} />;
        })}
        <circle cx={cx} cy={cy} r={300 * word} fill={C.sun} opacity={0.12} />
        <text x={cx} y={cy + 70} textAnchor="middle" fontFamily="TiroSanskrit" fontSize={220} fill={GOLD} opacity={word} transform={`translate(${cx} ${cy}) scale(${0.85 + 0.15 * word}) translate(${-cx} ${-cy})`}>मा शुचः</text>
      </Svg>
      <TopShade h={720} a={0.5} />
      <Title lines={[{ t: "ITS LAST" }, { t: "TWO WORDS:", c: GOLD }]} at={0} out="कई-4" size={160} />
      <Title lines={[{ t: "“DON'T WORRY.”" }, { t: "MANY CALL IT THE ESSENCE.", c: GOLD }]} at="कई-2" size={100} />
    </>
  );
};

/* s6 — one worry written on paper, folded into a boat, sent toward a diya */
const S6: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const write = lin(f, q("चिंता") - 4, q("लिखो") + 6);
  const fold = lin(f, q("और") - 2, q("और") + 16);
  const sail = lin(f, q("अब") - 4, q("दी") + 12);
  const bx = 360 + 380 * sail;
  const by = 1520 + Math.sin(f / 10) * 8;
  return (
    <>
      <AbsoluteFill style={{ background: "linear-gradient(#0d0a24, #1e1546 55%, #2a1d55)" }} />
      <Stars n={60} maxY={1000} />
      <Svg>
        <rect x={0} y={1420} width={1080} height={500} fill="#1b2c5e" />
        {[0, 1, 2, 3].map((i) => <rect key={i} x={((i * 300 + f * 0.8) % 1300) - 200} y={1460 + i * 90} width={180} height={5} rx={3} fill="#9fc3ff" opacity={0.25} />)}
        <Diya x={820} y={1500} s={0.75} glow={1 + 0.6 * sail} />
        {/* the paper */}
        <g transform={`translate(540 ${1080 + 440 * fold}) scale(${1 - 0.6 * fold})`} opacity={1 - fold}>
          <rect x={-260} y={-180} width={520} height={360} rx={10} fill={C.cream} />
          <text x={0} y={-60} textAnchor="middle" fontFamily="Mukta" fontWeight={800} fontSize={64} fill="#2a1a10">एक चिंता:</text>
          <clipPath id="wr"><rect x={-220} y={-20} width={440 * write} height={160} /></clipPath>
          <g clipPath="url(#wr)">
            {[0, 1].map((i) => <path key={i} d={`M -210 ${30 + i * 70} q 30 -24 60 0 t 60 0 t 60 0 t 60 0 t 60 0 t 60 0 t 60 0`} stroke="#1d2a6e" strokeWidth={8} fill="none" />)}
          </g>
        </g>
        {/* the boat */}
        {fold > 0.5 && (
          <g transform={`translate(${bx} ${by}) scale(${0.5 + 0.5 * lin(fold, 0.5, 1)})`}>
            <path d="M -120 0 L 120 0 L 80 50 L -80 50 Z" fill={C.cream} />
            <path d="M -20 0 L 10 -110 L 60 0 Z" fill="#efe2c6" />
            <path d="M -70 0 L -20 -70 L 0 0 Z" fill="#e6d6b4" />
          </g>
        )}
      </Svg>
      <TopShade h={720} a={0.5} />
      <Title lines={[{ t: "BEFORE SLEEP," }, { t: "WRITE ONE WORRY.", c: GOLD }]} at={0} out="अब-4" size={140} />
      <Title lines={[{ t: "THEN LET IT GO:" }, { t: "“I'VE HANDED IT OVER.”", c: GOLD }]} at="अब-2" size={110} />
    </>
  );
};

const S7: React.FC = () => <CtaScene sendSub="WHO IS WORRIED THESE DAYS" comment="मा शुचः" next="ONE MORE SHLOK" nextRef="STORY 29" />;

const R = makeFlatReel({
  timing,
  n: "28",
  scenes: { s1: S1, s2: S2, s3: S3, s4: S4, s5: S5, s6: S6, s7: S7 },
  beds: [
    { src: "sfx/battlefield.mp3", scenes: ["s2"], vol: 0.18 },
    { src: "sfx/fields.mp3", scenes: ["s6"], vol: 0.14 },
  ],
  hits: (tl) => {
    const s1 = tl.sceneFrames("s1"), s3 = tl.sceneFrames("s3"), s4 = tl.sceneFrames("s4"), s5 = tl.sceneFrames("s5");
    return [
      { src: "sfx/boom.mp3", at: 0, vol: 0.18 },
      { src: "sfx/ding.wav", at: s1.from + tl.cue("s1", "एक") + 4, vol: 0.1, dur: 40 },
      ...["सब", "कुछ", "छोड़कर"].map((w) => ({ src: "sfx/stamp.wav", at: s3.from + tl.cue("s3", w) + 10, vol: 0.08, dur: 20 })),
      { src: "sfx/flare.mp3", at: s4.from + tl.cue("s4", "मुक्त") - 4, vol: 0.18, dur: 60 },
      { src: "sfx/riser.wav", at: s5.from + 6, vol: 0.06, dur: 60 },
    ];
  },
  cover: { scene: "s1", frame: 140 },
});
export const FlatStory28 = R.Reel;
export const FlatStory28Cover = R.Cover;
export const FLATSTORY28_FRAMES = R.frames;
