// Story 29 · Six signs of a demonic nature (Gita 16.4, with 16.5). Flat motion graphics.
// A person stands by a lamp; their shadow on the wall grows horns as the six signs are counted.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { Timing } from "../lib/timeline";
import timingJson from "../reels/story29/timing.json";
import { GOLD, Label, Title, TopShade, useQ } from "../story/Story01";
import { C, Diya, Figure, Halo, lin, pop } from "./kit";
import { ChariotScene, CtaScene, Svg, makeFlatReel } from "./frame";

const timing = timingJson as unknown as Timing;

/* ---------- the room: wall, floor, lamp light ---------- */
const Room: React.FC<{ dawn?: number }> = ({ dawn = 0 }) => (
  <>
    <AbsoluteFill style={{ background: "linear-gradient(#2c1f4a, #3a2a5c 55%, #2a1d45)" }} />
    <AbsoluteFill style={{ background: "radial-gradient(circle at 14% 92%, rgba(242,166,90,0.42), rgba(242,166,90,0) 62%)" }} />
    {dawn > 0 && <AbsoluteFill style={{ opacity: dawn, background: "linear-gradient(#f6c97a, #f0a25e 55%, #c9714e)" }} />}
    <Svg>
      {/* window, lit at dawn */}
      <rect x={700} y={1010} width={250} height={330} rx={10} fill={dawn > 0 ? "#ffe2a0" : "#21173a"} opacity={0.9} />
      <rect x={820} y={1010} width={10} height={330} fill="#2a1d45" />
      <rect x={700} y={1170} width={250} height={10} fill="#2a1d45" />
      <rect x={0} y={1830} width={1080} height={90} fill="#160f2a" />
    </Svg>
  </>
);

/** The wall shadow: same silhouette, bigger, with horns that grow with h (0..1). */
const Shadow: React.FC<{ h: number; s: number; op?: number }> = ({ h, s, op = 0.82 }) => (
  <g transform={`translate(610 1830) scale(${s})`} opacity={op}>
    <Figure x={0} y={0} s={1} color="#0b0716" />
    {h > 0 && (
      <g fill="#0b0716">
        <path d={`M -30 -318 Q ${-30 - 58 * h} ${-322 - 6 * h} ${-30 - 40 * h} ${-330 - 64 * h} Q ${-30 - 16 * h} ${-338 - 22 * h} -10 -334 Z`} />
        <path d={`M 30 -318 Q ${30 + 58 * h} ${-322 - 6 * h} ${30 + 40 * h} ${-330 - 64 * h} Q ${30 + 16 * h} ${-338 - 22 * h} 10 -334 Z`} />
      </g>
    )}
  </g>
);

/** Person + lamp + shadow; count = signs so far (0..6). */
const Scene: React.FC<{ count: number; horn: number; dawn?: number; halo?: number }> = ({ count, horn, dawn = 0, halo = 0 }) => {
  const f = useCurrentFrame();
  return (
    <>
      <Room dawn={dawn} />
      <Svg>
        <Shadow h={horn} s={1.4 + 0.06 * count - 0.4 * dawn} op={0.82 * (1 - 0.7 * dawn)} />
        {halo > 0 && <Halo cx={360} cy={1510} r={160} op={halo} />}
        <Figure x={360} y={1830} s={1.05} color="#140d24" armUp={0.05 * Math.sin(f / 18)} />
        <Diya x={150} y={1840} s={0.7} glow={1 - 0.6 * dawn} />
      </Svg>
    </>
  );
};

const Counter: React.FC<{ n: number; at: number }> = ({ n, at }) => {
  const f = useCurrentFrame();
  const p = pop(f, at, 9);
  return (
    <div style={{ position: "absolute", left: 760, top: 1440, transform: `scale(${0.7 + 0.3 * p})`, transformOrigin: "50% 50%", fontFamily: "Anton", fontSize: 170, color: GOLD, textShadow: "0 6px 0 rgba(0,0,0,0.4), 0 0 40px rgba(0,0,0,0.5)" }}>
      {n}<span style={{ fontSize: 90, color: C.cream }}>/6</span>
    </div>
  );
};

/** Running count inside a scene: base + how many of the given cues have passed. */
const useCount = (base: number, cues: number[]) => {
  const f = useCurrentFrame();
  const passed = cues.filter((c) => f >= c);
  return { n: base + passed.length, at: passed.length ? passed[passed.length - 1] : -100 };
};

/* s1 — hook: the shadow grows horns */
const S1: React.FC = () => {
  const f = useCurrentFrame();
  const horn = lin(f, 10, 50);
  return (
    <>
      <Scene count={0} horn={horn} />
      <TopShade h={760} a={0.55} />
      <Title lines={[{ t: "6 SIGNS OF A" }, { t: "DEMONIC NATURE.", c: GOLD }]} at={0} out="गिनते-4" size={150} />
      <Title lines={[{ t: "COUNT. HOW MANY" }, { t: "DO YOU HAVE?", c: GOLD }]} at="गिनते-2" size={140} />
    </>
  );
};

const S2: React.FC = () => <ChariotScene title={[{ t: "CHAPTER 16," }, { t: "VERSE 4.", c: GOLD }]} chapter="भगवद् गीता · अध्याय 16" />;

const Item: React.FC<{ n: number; en: string; hi: string; at: string; y: number; seed: string }> = ({ n, en, hi, at, y, seed }) => (
  <Label title={`${n} ·`} red={en} sub={hi} at={at} x={60} y={y} rot={n % 2 ? -1.5 : 1.5} size={92} seed={seed} />
);

/* s3 — 1 show-off, 2 arrogance, 3 conceit */
const S3: React.FC = () => {
  const q = useQ();
  const c = useCount(0, [q("दिखावा"), q("घमंड"), q("खुद")]);
  return (
    <>
      <Scene count={c.n} horn={c.n / 6} />
      <TopShade h={900} a={0.6} />
      <Label title="दम्भो दर्पोऽभिमानश्च" refx="भगवद् गीता 16.4" at={2} x={60} y={170} rot={-1.5} size={96} seed="a" />
      <Item n={1} en="SHOW-OFF" hi="दिखावा" at="दिखावा-3" y={480} seed="i1" />
      <Item n={2} en="ARROGANCE" hi="घमंड" at="घमंड-3" y={720} seed="i2" />
      <Item n={3} en="CONCEIT" hi="खुद को बड़ा समझना" at="खुद-3" y={960} seed="i3" />
      {c.n > 0 && <Counter n={c.n} at={c.at} />}
    </>
  );
};

/* s4 — 4 anger, 5 harsh words */
const S4: React.FC = () => {
  const q = useQ();
  const c = useCount(3, [q("गुस्सा"), q("कड़वी")]);
  return (
    <>
      <Scene count={c.n} horn={c.n / 6} />
      <TopShade h={900} a={0.6} />
      <Label title="क्रोधः पारुष्यमेव च" refx="भगवद् गीता 16.4" at={2} x={60} y={170} rot={1.5} size={96} seed="b" />
      <Item n={4} en="ANGER" hi="गुस्सा" at="गुस्सा-3" y={480} seed="i4" />
      <Item n={5} en="HARSH WORDS" hi="कड़वी ज़ुबान" at="कड़वी-3" y={720} seed="i5" />
      <Counter n={c.n} at={c.at} />
    </>
  );
};

/* s5 — 6 ignorance */
const S5: React.FC = () => {
  const q = useQ();
  const c = useCount(5, [q("छह")]);
  return (
    <>
      <Scene count={c.n} horn={c.n / 6} />
      <TopShade h={900} a={0.6} />
      <Label title={"अज्ञानं चाभिजातस्य\nपार्थ सम्पदमासुरीम्"} refx="भगवद् गीता 16.4" at={2} x={60} y={170} rot={-1.5} size={92} seed="c" />
      <Item n={6} en="IGNORANCE" hi="सही गलत की समझ न होना" at="छह-3" y={600} seed="i6" />
      <Counter n={c.n} at={c.at} />
    </>
  );
};

/* s6 — the turn: 16.5 "don't worry" — dawn, the horns go, a halo; then pick one to drop today */
const SIGNS = ["SHOW-OFF", "ARROGANCE", "CONCEIT", "ANGER", "HARSH WORDS", "IGNORANCE"];
const S6: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const light = lin(f, q("चिंता") - 6, q("चिंता") + 30);
  const pick = q("चुनो") - 2;
  return (
    <>
      <Scene count={6} horn={1 - light} dawn={light * 0.85} halo={lin(f, q("दैवी") - 4, q("दैवी") + 20)} />
      <TopShade h={900} a={0.55} />
      <Title lines={[{ t: "BUT THE VERY" }, { t: "NEXT VERSE…", c: GOLD }]} at={0} out="चिंता-4" size={140} />
      <Title lines={[{ t: "DON'T WORRY." }, { t: "YOU'RE BORN WITH", c: GOLD }, { t: "DIVINE QUALITIES.", c: GOLD }]} at="चिंता-2" out="आज-4" size={120} />
      <Label title="मा शुचः" refx="भगवद् गीता 16.5" at="चिंता" out="आज-4" x={70} y={720} rot={-2} size={110} seed="d" />
      <Title lines={[{ t: "PICK ONE." }, { t: "AVOID IT ALL DAY.", c: GOLD }]} at="आज-2" size={130} />
      {f >= q("आज") - 2 && (
        <div style={{ position: "absolute", left: 60, right: 60, top: 640, display: "flex", flexWrap: "wrap", gap: 22 }}>
          {SIGNS.map((s, i) => {
            const p = pop(f, q("आज") + i * 3, 12);
            const chosen = i === 3 && f >= pick;
            const dim = f >= pick && !chosen ? 0.35 : 1;
            return (
              <div key={s} style={{ transform: `scale(${p * (chosen ? 1 + 0.12 * pop(f, pick, 8) : 1)})`, opacity: dim, background: chosen ? GOLD : C.cream, color: C.ink, fontFamily: "Anton", fontSize: 58, padding: "10px 26px", borderRadius: 18, border: chosen ? `6px solid ${C.red}` : "6px solid transparent", boxShadow: "0 8px 18px rgba(0,0,0,0.35)" }}>
                {i + 1} · {s}
              </div>
            );
          })}
        </div>
      )}
    </>
  );
};

const S7: React.FC = () => <CtaScene sendSub="WHO LIKES HARD TRUTHS" comment="आप में कितनी मिलीं?" next="“THE OCEAN'S SECRET”" nextRef="GITA 2.70" nextAt="कल" />;

const R = makeFlatReel({
  timing,
  n: "29",
  scenes: { s1: S1, s2: S2, s3: S3, s4: S4, s5: S5, s6: S6, s7: S7 },
  beds: [
    { src: "sfx/fire-gates.mp3", scenes: ["s1"], vol: 0.12 },
    { src: "sfx/battlefield.mp3", scenes: ["s2"], vol: 0.2 },
    { src: "sfx/fire-gates.mp3", scenes: ["s3", "s4", "s5"], vol: 0.1 },
    { src: "sfx/fields.mp3", scenes: ["s6"], vol: 0.14 },
  ],
  hits: (tl) => {
    const at = (id: string, w: string) => tl.sceneFrames(id).from + tl.cue(id, w);
    return [
      { src: "sfx/boom.mp3", at: 0, vol: 0.18 },
      ...[["s3", "दिखावा"], ["s3", "घमंड"], ["s3", "खुद"], ["s4", "गुस्सा"], ["s4", "कड़वी"], ["s5", "छह"]].map(([id, w]) => ({ src: "sfx/tick.wav", at: at(id, w), vol: 0.12, dur: 15 })),
      { src: "sfx/flare.mp3", at: at("s6", "चिंता") - 6, vol: 0.12, dur: 45 },
      { src: "sfx/ding.wav", at: at("s6", "चुनो"), vol: 0.1, dur: 30 },
    ];
  },
  cover: { scene: "s1", frame: 70 },
});
export const FlatStory29 = R.Reel;
export const FlatStory29Cover = R.Cover;
export const FLATSTORY29_FRAMES = R.frames;
