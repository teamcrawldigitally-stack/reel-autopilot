// Story 38 · No effort is ever wasted (Gita 2.40). Flat motion graphics. Posts on 1 Jan 2027.
import React from "react";
import { AbsoluteFill, random, useCurrentFrame } from "remotion";
import type { Timing } from "../lib/timeline";
import timingJson from "../reels/story38/timing.json";
import { GOLD, Label, Title, TopShade, useQ } from "../story/Story01";
import { C, Diya, Stars, lin, pop } from "./kit";
import { ChariotScene, CtaScene, Svg, makeFlatReel } from "./frame";

const timing = timingJson as unknown as Timing;

const Night: React.FC = () => (
  <>
    <AbsoluteFill style={{ background: "linear-gradient(#0d0a24, #1e1546 60%, #3a2158)" }} />
    <Stars n={70} maxY={1100} />
  </>
);
const Skyline: React.FC = () => (
  <Svg>
    {[[0, 1500, 170], [150, 1380, 140], [290, 1460, 120], [410, 1320, 160], [570, 1420, 130], [700, 1350, 170], [870, 1460, 210]].map(([x, y, w], i) => (
      <g key={i}>
        <rect x={x} y={y} width={w} height={1920 - y} fill={i % 2 ? "#1d1438" : "#181030"} />
        {Array.from({ length: 8 }).map((_, k) => <rect key={k} x={x + 20 + (k % 3) * 40} y={y + 30 + Math.floor(k / 3) * 70} width={22} height={32} fill={GOLD} opacity={random(`b${i}${k}`) > 0.5 ? 0.55 : 0.1} />)}
      </g>
    ))}
  </Svg>
);
const Firework: React.FC<{ x: number; y: number; at: number; color: string }> = ({ x, y, at, color }) => {
  const f = useCurrentFrame();
  const t = ((f - at) % 50 + 50) % 50 / 50;
  if (f < at) return null;
  return (
    <g opacity={1 - t}>
      {Array.from({ length: 14 }).map((_, i) => {
        const a = (i / 14) * Math.PI * 2;
        const r = 40 + t * 150;
        return <line key={i} x1={x + Math.cos(a) * r * 0.6} y1={y + Math.sin(a) * r * 0.6} x2={x + Math.cos(a) * r} y2={y + Math.sin(a) * r} stroke={color} strokeWidth={7} strokeLinecap="round" />;
      })}
    </g>
  );
};

/* s1 — new year, a resolution list tears */
const S1: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const tear = lin(f, q("टूट") - 4, q("टूट") + 14);
  return (
    <>
      <Night />
      <Svg>
        <Firework x={240} y={620} at={0} color={GOLD} />
        <Firework x={820} y={520} at={18} color="#ff7a9a" />
        <Firework x={560} y={760} at={34} color="#7cc8f0" />
      </Svg>
      <Skyline />
      <Svg>
        {[0, 1].map((half) => (
          <g key={half} transform={`translate(${(half ? 1 : -1) * 70 * tear} ${80 * tear}) rotate(${(half ? 1 : -1) * 12 * tear} 540 1200)`}>
            <clipPath id={`h${half}`}><rect x={half ? 540 : 200} y={820} width={340} height={760} /></clipPath>
            <g clipPath={`url(#h${half})`}>
              <rect x={240} y={860} width={600} height={680} rx={14} fill={C.cream} />
              <text x={540} y={960} textAnchor="middle" fontFamily="Anton" fontSize={70} fill={C.red}>2027 RESOLUTIONS</text>
              {["GYM EVERY DAY", "READ 50 BOOKS", "WAKE UP AT 5", "NO SUGAR"].map((t, i) => (
                <g key={t}>
                  <rect x={290} y={1030 + i * 120} width={44} height={44} rx={8} stroke={C.ink} strokeWidth={6} fill="none" />
                  <text x={360} y={1068 + i * 120} fontFamily="Anton" fontSize={54} fill={C.ink}>{t}</text>
                </g>
              ))}
            </g>
          </g>
        ))}
      </Svg>
      <TopShade h={760} a={0.5} />
      <Title lines={[{ t: "BROKE YOUR" }, { t: "RESOLUTION?" }, { t: "ALL WASTED?", c: GOLD }]} at={0} out="गीता-4" size={140} />
      <Title lines={[{ t: "THE GITA SAYS:" }, { t: "NO.", c: GOLD }]} at="गीता-2" size={170} />
    </>
  );
};

const S2: React.FC = () => <ChariotScene title={[{ t: "CHAPTER 2," }, { t: "VERSE 40.", c: GOLD }]} chapter="भगवद् गीता · अध्याय 2" />;

/* s3 — no start on this path is ever lost: bricks that stay */
const S3: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const start = q("इस") - 4;
  return (
    <>
      <Night />
      <Svg>
        {Array.from({ length: 18 }).map((_, i) => {
          const row = Math.floor(i / 3), col = i % 3;
          const at = start + i * 5;
          if (f < at) return null;
          const p = pop(f, at, 12);
          const x = 250 + col * 200 + (row % 2) * 40;
          const y = 1720 - row * 100;
          return <rect key={i} x={x} y={y - 90 * (1 - p)} width={180} height={86} rx={10} fill={i % 2 ? C.copper : "#d98a4a"} stroke="#7a3e1a" strokeWidth={5} opacity={Math.min(1, p)} />;
        })}
      </Svg>
      <TopShade h={800} a={0.55} />
      <Label title={"नेहाभिक्रमनाशोऽस्ति\nप्रत्यवायो न विद्यते"} refx="भगवद् गीता 2.40" at={2} out="इस-4" x={60} y={180} rot={-1.5} size={96} seed="a" />
      <Title lines={[{ t: "NO START ON THIS PATH" }, { t: "IS EVER LOST.", c: GOLD }]} at="इस-2" out="उल्टा-6" size={115} />
      <Title lines={[{ t: "AND NO" }, { t: "HARM EITHER.", c: GOLD }]} at="उल्टा-4" size={150} />
    </>
  );
};

/* s4 — even a little protects from great fear: a small lamp pushes back a big shadow */
const S4: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const push = lin(f, q("इस") - 4, q("बचा") + 10);
  return (
    <>
      <Night />
      <Svg>
        <g transform={`translate(540 ${1250 - 200 * push}) scale(${1.2 - 0.6 * push})`} opacity={1 - 0.6 * push}>
          <path d="M -320 260 Q -360 -120 -160 -260 Q 0 -360 160 -260 Q 360 -120 320 260 Z" fill="#06040f" />
          <ellipse cx={-90} cy={-60} rx={34} ry={20} fill="#ff5a43" opacity={0.7} />
          <ellipse cx={90} cy={-60} rx={34} ry={20} fill="#ff5a43" opacity={0.7} />
        </g>
        <Diya x={540} y={1700} s={0.9 + 0.3 * push} glow={0.6 + push} />
      </Svg>
      <TopShade h={800} a={0.55} />
      <Label title={"स्वल्पमप्यस्य धर्मस्य\nत्रायते महतो भयात्"} refx="भगवद् गीता 2.40" at={2} out="इस-4" x={60} y={180} rot={1.5} size={96} seed="b" />
      <Title lines={[{ t: "EVEN A LITTLE" }, { t: "SAVES YOU FROM", c: GOLD }, { t: "GREAT FEAR.", c: GOLD }]} at="इस-2" size={130} />
    </>
  );
};

/* s5 — big resolutions break, small starts stay */
const S5: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const fall = lin(f, 6, 30);
  const small = q("छोटी") - 4;
  return (
    <>
      <Night />
      <Svg>
        {Array.from({ length: 8 }).map((_, i) => {
          const r = (k: string) => random("t" + i + k);
          const dx = fall * (r("x") - 0.5) * 300;
          const dy = fall * fall * (200 + r("y") * 300);
          return <rect key={i} x={170 + dx} y={1700 - i * 110 + dy} width={240} height={100} rx={10} fill={C.red} stroke="#7a1e14" strokeWidth={5} transform={`rotate(${fall * (r("r") - 0.5) * 80} ${290 + dx} ${1750 - i * 110 + dy})`} />;
        })}
        {Array.from({ length: 6 }).map((_, i) => {
          const at = small + i * 6;
          if (f < at) return null;
          return <rect key={i} x={680} y={1720 - i * 70 - 60 * (1 - pop(f, at, 12))} width={200} height={62} rx={10} fill={C.leaf} stroke={C.leafDark} strokeWidth={5} />;
        })}
      </Svg>
      <TopShade h={760} a={0.5} />
      <Title lines={[{ t: "BIG RESOLUTIONS" }, { t: "BREAK.", c: C.red }]} at={0} out="छोटी-4" size={150} />
      <Title lines={[{ t: "SMALL STARTS" }, { t: "STAY.", c: GOLD }]} at="छोटी-2" size={170} />
    </>
  );
};

/* s6 — this year: 5 minutes a day */
const S6: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Night />
      <Svg>
        <rect x={130} y={820} width={820} height={860} rx={30} fill={C.cream} />
        <rect x={130} y={820} width={820} height={130} rx={30} fill={C.red} />
        <text x={540} y={915} textAnchor="middle" fontFamily="Anton" fontSize={84} fill={C.cream}>2027</text>
        {Array.from({ length: 84 }).map((_, i) => {
          const on = f >= 6 + i * 1.2;
          return <circle key={i} cx={200 + (i % 12) * 62} cy={1010 + Math.floor(i / 12) * 90} r={22} fill={on ? C.leaf : "#d8ccb4"} />;
        })}
      </Svg>
      <TopShade h={760} a={0.5} />
      <Title lines={[{ t: "THIS YEAR:" }, { t: "5 MINUTES A DAY.", c: GOLD }]} at={0} size={128} />
    </>
  );
};

const S7: React.FC = () => <CtaScene sendSub="WHO YOU'RE STARTING THE YEAR WITH" comment="आपका एक छोटा संकल्प" next="“IS THE PAST FORGIVEN?”" nextRef="GITA 9.30–31" nextAt="कल" />;

const R = makeFlatReel({
  timing,
  n: "38",
  scenes: { s1: S1, s2: S2, s3: S3, s4: S4, s5: S5, s6: S6, s7: S7 },
  beds: [
    { src: "sfx/battlefield.mp3", scenes: ["s2"], vol: 0.2 },
    { src: "sfx/fields.mp3", scenes: ["s6"], vol: 0.12 },
  ],
  hits: (tl) => {
    const at = (id: string, w: string) => tl.sceneFrames(id).from + tl.cue(id, w);
    return [
      { src: "sfx/boom.mp3", at: 0, vol: 0.14 },
      { src: "sfx/swish.wav", at: at("s1", "टूट") - 4, vol: 0.12, dur: 25 },
      { src: "sfx/bass.wav", at: tl.sceneFrames("s5").from + 6, vol: 0.1, dur: 30 },
      { src: "sfx/ding.wav", at: at("s5", "छोटी") - 2, vol: 0.1, dur: 30 },
    ];
  },
  cover: { scene: "s1", frame: 50 },
});
export const FlatStory38 = R.Reel;
export const FlatStory38Cover = R.Cover;
export const FLATSTORY38_FRAMES = R.frames;
