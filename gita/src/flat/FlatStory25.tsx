// Story 25 · Stop copying their path (Gita 3.35). Flat motion graphics.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { Timing } from "../lib/timeline";
import timingJson from "../reels/story25/timing.json";
import { GOLD, Label, Title, TopShade, useQ } from "../story/Story01";
import { C, Clouds, Figure, Ridge, Sky, Stars, lin, pop } from "./kit";
import { ChariotScene, CtaScene, Svg, makeFlatReel } from "./frame";

const timing = timingJson as unknown as Timing;
const RED = "#ff5a43";

/* ---------- s1: a phone feed of other people's "better" lives; you shrink in front of it ---------- */
const FeedCard: React.FC<{ y: number; kind: number }> = ({ y, kind }) => (
  <g transform={`translate(0 ${y})`}>
    <rect x={-220} y={-150} width={440} height={300} rx={22} fill={C.cream} />
    <circle cx={-180} cy={-118} r={18} fill={["#e46f3c", "#3b6fd0", "#3f9a55", "#c8743a"][kind]} />
    <rect x={-150} y={-128} width={140} height={18} rx={9} fill="#cfc2a8" />
    {kind === 0 && (
      <g transform="translate(0 30)">
        <rect x={-150} y={-40} width={300} height={70} rx={30} fill={C.red} />
        <path d="M -100 -40 L -60 -90 L 70 -90 L 110 -40 Z" fill={C.red} />
        <circle cx={-80} cy={30} r={30} fill={C.ink} />
        <circle cx={80} cy={30} r={30} fill={C.ink} />
      </g>
    )}
    {kind === 1 && (
      <g transform="translate(0 30)">
        <rect x={-200} y={20} width={400} height={50} fill="#5fb7e6" />
        <path d="M -40 20 Q -30 -60 -50 -100" stroke={C.wood} strokeWidth={12} fill="none" />
        <path d="M -50 -100 Q -110 -110 -140 -70 M -50 -100 Q 0 -130 40 -90 M -50 -100 Q -60 -40 -100 -20" stroke={C.leaf} strokeWidth={14} fill="none" strokeLinecap="round" />
        <circle cx={120} cy={-70} r={34} fill={C.sun} />
      </g>
    )}
    {kind === 2 && (
      <g transform="translate(0 30)">
        <text x={0} y={30} textAnchor="middle" fontFamily="Anton" fontSize={120} fill={C.leafDark}>₹₹₹</text>
      </g>
    )}
    {kind === 3 && (
      <g transform="translate(0 30)">
        <path d="M -70 -90 L 70 -90 L 60 -10 Q 0 40 -60 -10 Z" fill={C.gold} />
        <rect x={-14} y={20} width={28} height={40} fill={C.gold} />
        <rect x={-60} y={60} width={120} height={22} rx={6} fill={C.wood} />
      </g>
    )}
    <g transform="translate(150 118)"><path d="M 0 10 C -30 -10 -25 -38 0 -22 C 25 -38 30 -10 0 10 Z" fill={C.red} /></g>
  </g>
);
const S1: React.FC = () => {
  const f = useCurrentFrame();
  const scroll = f * 9;
  const shrink = 1 - 0.3 * lin(f, 0, 140);
  return (
    <>
      <AbsoluteFill style={{ background: "linear-gradient(#18123a, #2a1d55 60%, #3a2464)" }} />
      <Svg>
        <circle cx={540} cy={1220} r={520} fill="#3b82f6" opacity={0.12} />
        <g transform="translate(540 1230)">
          <rect x={-290} y={-560} width={580} height={1120} rx={60} fill="#0e0b1c" />
          <rect x={-262} y={-520} width={524} height={1040} rx={34} fill="#1e2a55" />
          <clipPath id="feed"><rect x={-262} y={-520} width={524} height={1040} rx={34} /></clipPath>
          <g clipPath="url(#feed)">
            {Array.from({ length: 8 }).map((_, i) => {
              const y = ((i * 340 - scroll) % 2720 + 2720) % 2720 - 700;
              return <FeedCard key={i} y={y} kind={i % 4} />;
            })}
          </g>
        </g>
        <g transform={`translate(190 1880) scale(${shrink})`}><Figure x={0} y={0} s={1.1} color="#0a0716" /></g>
      </Svg>
      <TopShade h={700} a={0.6} />
      <Title lines={[{ t: "EVERYONE'S LIFE" }, { t: "LOOKS BETTER?", c: GOLD }]} at={0} out="कृष्ण-4" size={140} />
      <Title lines={[{ t: "THE GITA HAS" }, { t: "THE CURE.", c: GOLD }]} at="कृष्ण-2" size={160} />
    </>
  );
};

const S2: React.FC = () => <ChariotScene title={[{ t: "CHAPTER 3," }, { t: "VERSE 35.", c: GOLD }]} chapter="भगवद् गीता · अध्याय 3" />;

/* ---------- paths: yours (rough, gold) and theirs (smooth, grey, into fog) ---------- */
const Paths: React.FC<{ glow: number; crack?: number; fog?: number }> = ({ glow, crack = 0, fog = 0.4 }) => {
  const f = useCurrentFrame();
  return (
    <>
      <Sky stops={["#2a1d55", "#7a3d6a", "#e4874c"]} sunY={1080} sunX={300} sunR={130} rise={0} />
      <Ridge y={1110} amp={26} color="#5a2f5e" seed="p1" drift={0.05} />
      <Svg>
        <rect x={0} y={1100} width={1080} height={820} fill="#3a2350" />
        {/* yours: winding, rough edges, glowing */}
        <path d="M 80 1920 C 140 1700 420 1640 330 1460 C 260 1320 420 1220 340 1110 L 370 1110 C 450 1220 300 1320 370 1460 C 470 1660 260 1760 420 1920 Z" fill={GOLD} opacity={0.55 + 0.35 * glow} />
        {[[190, 1840], [300, 1690], [360, 1540], [300, 1400], [380, 1280], [350, 1180]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={10 + (i % 3) * 5} fill="#8a6a3a" />)}
        <circle cx={340} cy={1110} r={60 + 30 * glow} fill={C.sun} opacity={0.3 * glow} />
        {/* theirs: smooth, straight, grey, into fog */}
        <path d="M 640 1920 L 740 1110 L 790 1110 L 1020 1920 Z" fill="#8d87a6" opacity={0.85} />
        {crack > 0 && <path d="M 820 1880 L 790 1760 L 830 1660 L 780 1560 L 810 1440 L 770 1330 L 790 1220" stroke="#1a1030" strokeWidth={10} fill="none" strokeDasharray={800} strokeDashoffset={800 * (1 - crack)} />}
      </Svg>
      <AbsoluteFill style={{ left: 560, width: 520 }}>
        <Clouds n={6} y0={980} y1={1300} color="#c8c3d8" seed="fg" op={fog + 0.1 * Math.sin(f / 30)} />
      </AbsoluteFill>
    </>
  );
};

/* s3 — two paths */
const S3: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const glow = lin(f, q("अपना") - 4, q("अपना") + 20);
  return (
    <>
      <Paths glow={glow} />
      <TopShade h={760} a={0.55} />
      <Label title={"श्रेयान्स्वधर्मो विगुणः\nपरधर्मात्स्वनुष्ठितात्"} refx="भगवद् गीता 3.35" at={2} out="अपना-4" x={60} y={180} rot={-1.5} size={96} seed="b" />
      <Title lines={[{ t: "YOUR OWN PATH," }, { t: "EVEN WITH FLAWS," }, { t: "IS BETTER.", c: GOLD }]} at="अपना-2" size={125} />
      <Label title="स्वधर्म" sub="YOUR PATH" at="अपना" x={40} y={1560} rot={-2} size={84} seed="k" />
      <Label title="परधर्म" sub="THEIR PATH" at="दूसरे" x={660} y={1560} rot={2} size={84} seed="p" />
    </>
  );
};

/* s4 — the figure steps off their path, back onto its own; their path cracks */
const S4: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const hop = lin(f, q("अपने") - 6, q("अपने") + 16);
  const crack = lin(f, q("डर") - 4, q("डर") + 18);
  const x = 830 + (350 - 830) * hop;
  const y = 1500 - Math.sin(hop * Math.PI) * 160;
  return (
    <>
      <Paths glow={hop} crack={crack} fog={0.4 + 0.3 * crack} />
      <Svg>
        <Figure x={x} y={y} s={0.75} color="#120b22" />
      </Svg>
      <TopShade h={760} a={0.55} />
      <Label title={"स्वधर्मे निधनं श्रेयः\nपरधर्मो भयावहः"} refx="भगवद् गीता 3.35" at={2} out="अपने-4" x={60} y={180} rot={-1.5} size={96} seed="c" />
      <Title lines={[{ t: "BETTER TO FALL" }, { t: "ON YOUR OWN PATH.", c: GOLD }]} at="अपने-2" out="दूसरे-4" size={125} />
      <Title lines={[{ t: "THEIR PATH" }, { t: "IS FULL OF FEAR.", c: RED }]} at="दूसरे-2" size={135} />
    </>
  );
};

/* s5 — a fish judged by climbing a tree; then it dives into the water and flies */
const Fish: React.FC<{ s?: number; flip?: boolean; mood?: "sad" | "happy" }> = ({ s = 1, flip, mood = "happy" }) => (
  <g transform={`scale(${(flip ? -1 : 1) * s} ${s})`}>
    <path d="M -90 0 Q -20 -70 70 0 Q -20 70 -90 0 Z" fill={C.saffron} />
    <path d="M 60 0 L 120 -45 L 110 0 L 120 45 Z" fill="#e8781f" />
    <circle cx={-50} cy={-10} r={9} fill={C.ink} />
    <path d={mood === "sad" ? "M -78 22 Q -66 14 -56 22" : "M -78 16 Q -66 26 -56 16"} stroke={C.ink} strokeWidth={4} fill="none" />
  </g>
);
const S5: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const jump = lin(f, q("बेकार") - 8, q("बेकार") + 14);
  const swim = f - (q("बेकार") + 14);
  const flop = jump === 0 ? Math.abs(Math.sin(f / 5)) * 20 : 0;
  const fx = 330 + (760 - 330) * jump;
  const fy = 1600 - flop - Math.sin(jump * Math.PI) * 280 + (jump >= 1 ? 120 : 0);
  return (
    <>
      <AbsoluteFill style={{ background: "linear-gradient(#2a1d55, #5a2b6b 60%, #8a3d6a)" }} />
      <Svg>
        <rect x={0} y={1600} width={1080} height={320} fill="#3a2350" />
        {/* pond */}
        <ellipse cx={780} cy={1720} rx={300} ry={110} fill="#3b6fd0" />
        <ellipse cx={780} cy={1700} rx={260} ry={80} fill="#5fb7e6" opacity={0.6} />
        {/* tree with the "CLIMB" sign */}
        <rect x={170} y={1080} width={60} height={540} fill={C.wood} />
        <circle cx={200} cy={1030} r={170} fill={C.leafDark} />
        <circle cx={110} cy={1110} r={110} fill={C.leaf} />
        <circle cx={300} cy={1100} r={110} fill={C.leaf} />
        <g transform="translate(260 1380) rotate(-4)">
          <rect x={0} y={-50} width={230} height={90} rx={10} fill={C.cream} />
          <text x={95} y={18} textAnchor="middle" fontFamily="Anton" fontSize={56} fill={C.ink}>CLIMB</text>
          <path d="M 196 -30 L 218 2 L 204 2 L 204 26 L 188 26 L 188 2 L 174 2 Z" fill={C.red} />
          <rect x={20} y={40} width={14} height={180} fill={C.wood} />
        </g>
        {swim < 0 ? (
          <g transform={`translate(${fx} ${fy}) rotate(${jump * 300})`}><Fish s={1.1} mood={jump > 0.5 ? "happy" : "sad"} /></g>
        ) : (
          <g transform={`translate(${780 + 150 * Math.sin(swim / 6)} ${1710 + 10 * Math.sin(swim / 3)})`}><Fish s={1} flip={Math.cos(swim / 6) < 0} /></g>
        )}
        {swim >= 0 && [0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${640 + i * 140} ${1500 - i * 30}) scale(${pop(swim, i * 5)})`}>
            <circle r={44} fill={C.leaf} />
            <path d="M -18 0 L -4 14 L 20 -14" stroke={C.cream} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        ))}
      </Svg>
      <TopShade h={720} a={0.55} />
      <Title lines={[{ t: "JUDGE A FISH" }, { t: "BY CLIMBING…", c: GOLD }]} at={0} out="तो-4" size={150} />
      <Title lines={[{ t: "IT FEELS" }, { t: "USELESS FOR LIFE.", c: GOLD }]} at="तो-2" size={135} />
    </>
  );
};

/* s6 — a post makes you feel bad → compare only with yesterday's you (mirror) */
const S6: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const ask = q("क्या") - 4;
  const phoneOut = lin(f, ask - 6, ask + 6);
  const m = pop(f, ask, 11);
  const up = lin(f, q("बेहतर") - 2, q("बेहतर") + 14);
  return (
    <>
      <AbsoluteFill style={{ background: "linear-gradient(#18123a, #2a1d55 60%, #3a2464)" }} />
      <Stars n={30} maxY={800} />
      <Svg>
        {/* the post */}
        <g transform={`translate(540 ${1250 + phoneOut * 900}) rotate(${-4 + phoneOut * 20})`} opacity={1 - phoneOut}>
          <rect x={-260} y={-480} width={520} height={960} rx={50} fill="#0e0b1c" />
          <rect x={-236} y={-450} width={472} height={900} rx={30} fill="#1e2a55" />
          <FeedCard y={-120} kind={2} />
          <FeedCard y={240} kind={0} />
        </g>
        {/* the mirror: yesterday vs today */}
        <g transform={`translate(540 1260) scale(${m})`}>
          <rect x={-470} y={-430} width={440} height={760} rx={200} fill="#3e3170" />
          <rect x={-450} y={-410} width={400} height={720} rx={190} fill="#6f6699" opacity={0.6} />
          <rect x={30} y={-430} width={440} height={760} rx={200} fill={GOLD} />
          <rect x={50} y={-410} width={400} height={720} rx={190} fill="#fbe2a8" />
          <g opacity={0.55}><Figure x={-250} y={260} s={1} color="#2a2050" /></g>
          <Figure x={250} y={260 - 30 * up} s={1.05} color="#3a1d10" />
          <text x={-250} y={400} textAnchor="middle" fontFamily="Mukta" fontWeight={800} fontSize={50} fill={C.cream}>कल वाले आप</text>
          <text x={250} y={400} textAnchor="middle" fontFamily="Mukta" fontWeight={800} fontSize={50} fill={C.cream}>आज आप</text>
          <g transform={`translate(380 ${-250 - 40 * up})`} opacity={up}>
            <path d="M 0 -60 L 40 0 L 14 0 L 14 60 L -14 60 L -14 0 L -40 0 Z" fill={C.leaf} />
          </g>
        </g>
      </Svg>
      <TopShade h={720} a={0.55} />
      <Title lines={[{ t: "FEEL BAD AFTER" }, { t: "SOMEONE'S POST?", c: GOLD }]} at={0} out="क्या-4" size={140} />
      <Title lines={[{ t: "COMPARE ONLY WITH" }, { t: "YESTERDAY'S YOU.", c: GOLD }]} at="क्या-2" size={118} />
    </>
  );
};

const S7: React.FC = () => <CtaScene sendSub="WHO KEEPS COMPARING" comment="स्वधर्म" next="“FRIEND OR ENEMY?”" nextRef="GITA 6.5" />;

const R = makeFlatReel({
  timing,
  n: "25",
  scenes: { s1: S1, s2: S2, s3: S3, s4: S4, s5: S5, s6: S6, s7: S7 },
  beds: [
    { src: "sfx/battlefield.mp3", scenes: ["s2"], vol: 0.2 },
    { src: "sfx/fields.mp3", scenes: ["s3", "s4"], vol: 0.18 },
  ],
  hits: (tl) => {
    const s4 = tl.sceneFrames("s4"), s5 = tl.sceneFrames("s5"), s6 = tl.sceneFrames("s6");
    return [
      { src: "sfx/boom.mp3", at: 0, vol: 0.2 },
      { src: "sfx/swish.wav", at: s4.from + tl.cue("s4", "अपने") - 6, vol: 0.12, dur: 30 },
      { src: "sfx/stamp.wav", at: s4.from + tl.cue("s4", "डर") - 4, vol: 0.12, dur: 30 },
      { src: "sfx/pop.wav", at: s5.from + tl.cue("s5", "बेकार") + 14, vol: 0.1, dur: 20 },
      { src: "sfx/flare.mp3", at: s6.from + tl.cue("s6", "क्या") - 4, vol: 0.16, dur: 60 },
    ];
  },
  cover: { scene: "s1", frame: 50 },
});
export const FlatStory25 = R.Reel;
export const FlatStory25Cover = R.Cover;
export const FLATSTORY25_FRAMES = R.frames;
