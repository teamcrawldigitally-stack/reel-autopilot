// Look test: Story 16 ("What God really wants", Gita 9.26) rebuilt as pure motion graphics.
// Same voice + timing as Story 16; every visual is flat illustration drawn in code (no AI pictures or clips).
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { ease } from "../components/kit";
import { createTimeline, type Timing } from "../lib/timeline";
import timingJson from "../reels/story16/timing.json";
import { Finish, GOLD, Label, SceneId, SeriesTag, TLCtx, Title, TopShade, useQ } from "../story/Story01";
import { StorySound, buildDuck } from "../story/sound";
import { Birds, C, Chip, Clouds, Coin, Diya, Figure, Flag, Halo, Heart, Krishna, Lota, Mango, Marigold, Ridge, Sky, Stars, TulsiLeaf, Wheel, lin, pop } from "./kit";

const timing = timingJson as unknown as Timing;
const TL = createTimeline(timing);
const DUCK = buildDuck(timing as never);
const dur = (id: string) => TL.sceneFrames(id).dur;

const Svg: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, ...style }}>{children}</svg>
);

/* s1 — temple at dusk, money rains down, then 4 free things pop up */
const Temple: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M -150 0 L -150 -160 L 150 -160 L 150 0 Z" fill={C.hillNear} />
      <path d="M -110 -160 Q -100 -380 0 -470 Q 100 -380 110 -160 Z" fill={C.hillNear} />
      {[-130, -95, -60].map((dy, i) => <rect key={i} x={-112 + i * 6} y={-160 + dy} width={224 - i * 12} height={10} fill="#2c1f4d" />)}
      <circle cx={0} cy={-485} r={18} fill={C.gold} />
      <path d="M 0 -500 L 0 -560" stroke={C.ink} strokeWidth={5} />
      <path d={`M 0 -560 L ${60} ${-548 + Math.sin(f / 5) * 6} L 0 -530 Z`} fill={C.saffron} />
      <path d="M -46 0 L -46 -100 Q 0 -150 46 -100 L 46 0 Z" fill={C.sun} opacity={0.9} />
      <path d="M -150 0 L -190 0 L -190 30 L 190 30 L 190 0 Z" fill={C.hillNear} />
    </g>
  );
};
const S1: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const four = q("चार");
  const free = q("फ़्री", four + 20);
  const rainOut = 1 - lin(f, four - 6, four + 6);
  const items = [<TulsiLeaf key="l" />, <Marigold key="m" s={1.1} />, <Mango key="g" s={0.9} />, <Lota key="w" s={0.85} f={f} />];
  return (
    <>
      <Sky sunY={1250} sunR={210} dur={dur("s1")} rise={40} />
      <Clouds n={4} y0={650} y1={1050} />
      <Ridge y={1430} amp={40} color={C.hillFar} seed="a" drift={0.15} />
      <Svg>
        <Temple x={540} y={1560} s={1.25} />
      </Svg>
      <Ridge y={1600} amp={22} color={C.hillNear} seed="b" drift={0.35} />
      <Svg style={{ opacity: rainOut }}>
        {Array.from({ length: 16 }).map((_, i) => {
          const x = 80 + ((i * 137) % 920);
          const y = -100 + ((f * (9 + (i % 4) * 2) + i * 160) % 2000);
          return <Coin key={i} x={x} y={y} r={30 + (i % 3) * 8} rot={f * 4 + i * 30} />;
        })}
      </Svg>
      <Svg>
        {items.map((it, i) => (
          <Chip key={i} x={175 + i * 243} y={800} p={pop(f, four + i * 4)} tag={f > free ? "₹0" : undefined}>{it}</Chip>
        ))}
      </Svg>
      <TopShade h={760} a={0.55} />
      <Title lines={[{ t: "WHAT DOES GOD" }, { t: "REALLY WANT?", c: GOLD }]} at={0} out="गीता-4" size={150} />
      <Title lines={[{ t: "4 THINGS." }, { t: "ALL FREE.", c: GOLD }]} at="गीता-2" size={190} />
    </>
  );
};

/* s2 — Kurukshetra silhouette at sunrise: chariot, Krishna + Arjun, flags, army spears */
const S2: React.FC = () => {
  const f = useCurrentFrame();
  const zoom = 1 + lin(f, 0, dur("s2"), 0, 0.06);
  return (
    <AbsoluteFill style={{ transform: `scale(${zoom})`, transformOrigin: "50% 70%" }}>
      <Sky stops={["#2a1d55", "#9a3d5e", "#f28a3c"]} sunY={1180} sunR={260} dur={dur("s2")} rise={50} />
      <Birds n={6} />
      <Ridge y={1250} amp={30} color="#7a3a5c" seed="k1" drift={0.1} />
      <Svg>
        {/* far army: rows of spears and small flags */}
        {Array.from({ length: 40 }).map((_, i) => (
          <line key={i} x1={i * 28 + (i % 2) * 8} y1={1330} x2={i * 28 + 6 + (i % 2) * 8} y2={1230 - (i % 3) * 18} stroke="#5a2a4c" strokeWidth={4} />
        ))}
        {[120, 380, 820, 1000].map((x, i) => <Flag key={x} x={x} y={1200 - i * 6} h={120} color="#5a2a4c" phase={i} />)}
      </Svg>
      <Ridge y={1360} amp={16} color="#3a1d44" seed="k2" drift={0.2} />
      <Svg>
        <g transform="translate(540 1560)">
          {/* chariot body */}
          <path d="M -260 -40 L -230 -200 L 210 -200 L 250 -40 Z" fill={C.ink} />
          <rect x={-300} y={-60} width={600} height={34} rx={10} fill={C.ink} />
          <path d="M 250 -60 L 470 -110" stroke={C.ink} strokeWidth={16} />
          <Wheel cx={-150} cy={0} r={110} color={C.ink} rot={f * 0.3} spokes={10} sw={12} />
          <Wheel cx={160} cy={0} r={110} color={C.ink} rot={f * 0.3} spokes={10} sw={12} />
          <Flag x={-200} y={-520} h={340} color={C.saffron} dir={1} />
        </g>
        {/* Arjun with bow (left), Krishna as charioteer (right, crown + feather) */}
        <Figure x={400} y={1365} s={1.05} color={C.ink} bow />
        <Figure x={680} y={1365} s={1.05} color={C.ink} crown armUp={0.8} />
      </Svg>
      <Ridge y={1700} amp={10} color="#120b22" seed="k3" drift={0.4} />
      <TopShade h={760} a={0.5} />
      <Title lines={[{ t: "CHAPTER 9:" }, { t: "THE EASIEST", c: GOLD }, { t: "WAY TO GOD." }]} at={0} size={150} />
      <Label mono="भगवद् गीता · अध्याय 9" at="अध्याय" x={70} y={1700} rot={-2} seed="a" />
    </AbsoluteFill>
  );
};

/* s3 — banana leaf flat lay; each offering pops in as it is named */
const ITEMS = [
  { at: "पत्ता", x: 330, y: 470, name: "पत्ता", lx: 640 },
  { at: "फूल", x: 760, y: 840, name: "फूल", lx: 90 },
  { at: "फल", x: 330, y: 1230, name: "फल", lx: 640 },
  { at: "पानी", x: 760, y: 1600, name: "पानी", lx: 90 },
];
const S3: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  return (
    <>
      <AbsoluteFill style={{ background: "#7a4a30" }} />
      <Svg>
        {/* wooden planks */}
        {Array.from({ length: 7 }).map((_, i) => <rect key={i} x={i * 160 - 20} y={0} width={150} height={1920} fill={i % 2 ? "#83513a" : "#764630"} />)}
        {/* banana leaf */}
        <g transform={`translate(540 1000) rotate(${-8 + Math.sin(f / 40) * 0.8})`}>
          <path d="M 0 -1000 Q 420 -500 380 200 Q 300 900 0 1050 Q -300 900 -380 200 Q -420 -500 0 -1000 Z" fill={C.leaf} />
          <path d="M 0 -1000 L 0 1050" stroke={C.leafLight} strokeWidth={14} />
          {Array.from({ length: 18 }).map((_, i) => {
            const y = -880 + i * 110;
            return (
              <g key={i}>
                <path d={`M 0 ${y} Q 180 ${y + 20} 360 ${y + 110}`} stroke={C.leafDark} strokeWidth={4} fill="none" opacity={0.7} />
                <path d={`M 0 ${y} Q -180 ${y + 20} -360 ${y + 110}`} stroke={C.leafDark} strokeWidth={4} fill="none" opacity={0.7} />
              </g>
            );
          })}
        </g>
        {ITEMS.map((it, i) => {
          const p = pop(f, q(it.at) - 3, 9);
          return (
            <g key={it.at} transform={`translate(${it.x} ${it.y}) scale(${p * 1.25})`}>
              <ellipse cx={8} cy={92} rx={95} ry={20} fill="#000" opacity={0.18} />
              {i === 0 && <TulsiLeaf s={1.2} />}
              {i === 1 && <Marigold s={1.15} spin={f * 0.4} />}
              {i === 2 && <Mango s={1.1} />}
              {i === 3 && <Lota s={0.95} f={f} />}
            </g>
          );
        })}
      </Svg>
      <Label title="पत्रं पुष्पं फलं तोयं" refx="भगवद् गीता 9.26" at={2} out="एक-6" x={60} y={150} rot={-1.5} size={96} seed="b" />
      {ITEMS.map((it, i) => (
        <Label key={it.at} title={it.name} red="₹0" at={it.at} x={it.lx} y={it.y - 70} rot={i % 2 ? -2 : 2} size={78} seed={`t${i}`} />
      ))}
    </>
  );
};

/* s4 — offering hands rise toward Krishna; a heart travels from the hands to him */
/** Leaf bowl (dona) holding a marigold, the offering that floats up. */
const Dona: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y + Math.sin(f / 12) * 8}) scale(${s})`}>
      <circle cx={0} cy={-40} r={190} fill={C.gold} opacity={0.12} />
      <path d="M -170 -20 Q 0 40 170 -20 Q 120 110 0 120 Q -120 110 -170 -20 Z" fill={C.leaf} />
      <path d="M -170 -20 Q 0 20 170 -20 Q 0 50 -170 -20 Z" fill={C.leafDark} />
      {[-110, -55, 0, 55, 110].map((x) => <line key={x} x1={x * 0.8} y1={20} x2={x} y2={100} stroke={C.leafDark} strokeWidth={4} opacity={0.6} />)}
      <g transform="translate(0 -60)"><Marigold s={0.85} spin={f * 0.3} /></g>
      {[[-90, -30, "#ffb82e"], [80, -20, "#f07f1a"], [-40, 0, "#f79a22"]].map(([px, py, c], i) => (
        <ellipse key={i} cx={px as number} cy={py as number} rx={14} ry={20} fill={c as string} transform={`rotate(${40 * i} ${px} ${py})`} />
      ))}
    </g>
  );
};
const S4: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const love = q("जो", 60);
  const rise = lin(f, 0, 40, 260, 0);
  const t = lin(f, love + 8, love + 45);
  const hx = 300 + (720 - 300) * t;
  const hy = 1180 - Math.sin(t * Math.PI) * 220 + (780 - 1180) * t;
  const accept = pop(f, love + 45, 8);
  return (
    <>
      <Sky stops={["#1b1440", "#3c2466", "#7b3d72"]} sunY={760} sunX={740} sunR={0} />
      <Stars n={40} maxY={900} />
      <Svg>
        <Halo cx={740} cy={760} r={230 * (1 + 0.15 * accept)} />
        <Krishna x={740} y={1330} s={1.15} />
        <Dona x={290} y={1240 + rise} s={1} />
        {t > 0 && t < 1 && (
          <g transform={`translate(${hx} ${hy}) scale(${1.1 + Math.sin(f / 3) * 0.08})`}>
            <circle r={70} fill={C.red} opacity={0.18} />
            <Heart s={1.2} />
          </g>
        )}
        {accept > 0.01 && (
          <g transform={`translate(740 800) scale(${accept})`} opacity={1 - lin(f, love + 70, love + 100)}>
            <circle r={150} fill={C.gold} opacity={0.25} />
            <Heart s={1.6} />
          </g>
        )}
      </Svg>
      <TopShade h={760} a={0.55} />
      <Title lines={[{ t: "KRISHNA" }, { t: "SAYS…", c: GOLD }]} at={0} out="जो-4" size={170} />
      <Label title="यो मे भक्त्या प्रयच्छति" refx="भगवद् गीता 9.26" at={2} out="जो-6" x={50} y={1460} rot={-1.5} size={96} seed="c" />
      <Title lines={[{ t: "WHATEVER IS" }, { t: "GIVEN WITH LOVE,", c: GOLD }, { t: "I ACCEPT." }]} at="जो-2" size={140} />
    </>
  );
};

/* s5 — balance scale: the money side is heavy… until the heart side wins */
const S5: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const flip = q("भाव", 40);
  const w = pop(f, flip, 7);
  const ang = -14 + 28 * w; // left (money) down → right (heart) down
  const rad = (ang * Math.PI) / 180;
  const px = 540, py = 880, arm = 330;
  const L = { x: px - Math.cos(rad) * arm, y: py - Math.sin(rad) * arm };
  const R = { x: px + Math.cos(rad) * arm, y: py + Math.sin(rad) * arm };
  const Pan: React.FC<{ x: number; y: number; children: React.ReactNode }> = ({ x, y, children }) => (
    <g>
      <line x1={x} y1={y} x2={x - 120} y2={y + 280} stroke={C.gold} strokeWidth={5} />
      <line x1={x} y1={y} x2={x + 120} y2={y + 280} stroke={C.gold} strokeWidth={5} />
      <path d={`M ${x - 150} ${y + 280} Q ${x} ${y + 370} ${x + 150} ${y + 280} Z`} fill={C.gold} />
      <g transform={`translate(${x} ${y + 270})`}>{children}</g>
    </g>
  );
  return (
    <>
      <AbsoluteFill style={{ background: "linear-gradient(#26184f, #4a2763 70%, #6a3166)" }} />
      <Svg>
        <circle cx={540} cy={1050} r={520} fill={C.gold} opacity={0.06 + 0.06 * w} />
        <rect x={525} y={880} width={30} height={760} fill={C.gold} />
        <path d="M 400 1660 L 680 1660 L 620 1600 L 460 1600 Z" fill={C.gold} />
        <line x1={L.x} y1={L.y} x2={R.x} y2={R.y} stroke={C.gold} strokeWidth={22} strokeLinecap="round" />
        <circle cx={px} cy={py} r={26} fill={C.saffron} />
        <Pan x={L.x} y={L.y}>
          {[0, 1, 2, 3, 4].map((i) => <Coin key={i} x={-60 + (i % 3) * 60} y={-20 - Math.floor(i / 3) * 52} r={34} />)}
          <rect x={-100} y={-140} width={200} height={70} rx={8} fill="#6fae6a" transform="rotate(-8)" />
          <text x={0} y={-90} textAnchor="middle" fontFamily="Poppins" fontWeight={700} fontSize={44} fill="#1f4a22" transform="rotate(-8)">₹500</text>
        </Pan>
        <Pan x={R.x} y={R.y}>
          <g transform="translate(-40 -50)"><Marigold s={0.6} /></g>
          <g transform={`translate(55 -50) scale(${1 + 0.4 * w + 0.06 * Math.sin(f / 4) * w})`}><Heart s={1.1} /></g>
        </Pan>
      </Svg>
      <TopShade h={760} a={0.45} />
      <Title lines={[{ t: "NOT THE PRICE." }, { t: "THE FEELING.", c: GOLD }]} at={0} out="शब्द-4" size={150} />
      <Title lines={[{ t: "THE KEY WORD:" }, { t: "WITH LOVE.", c: GOLD }]} at="शब्द-2" size={160} />
      <Label title="भक्त्या = प्यार से" at="भक्त्या" x={160} y={1700} rot={1.5} size={88} seed="d" />
    </>
  );
};

/* s6 — puja shelf: the diya glows, the phone buzzes… and gets turned face down */
const S6: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const ph = q("फ़ोन", 120);
  const off = lin(f, ph, ph + 14);
  const buzz = off < 1 ? Math.sin(f * 2.2) * 6 * (1 - off) : 0;
  const glow = 1 + 0.5 * lin(f, ph + 6, ph + 30);
  return (
    <>
      <AbsoluteFill style={{ background: "linear-gradient(#1a1030, #3a2050 60%, #2a1838)" }} />
      <Svg>
        {/* shelf + wall arch */}
        <path d="M 150 1500 L 150 900 Q 540 620 930 900 L 930 1500 Z" fill="#4a2a5e" />
        <path d="M 210 1500 L 210 930 Q 540 690 870 930 L 870 1500 Z" fill="#5a3470" />
        <rect x={80} y={1500} width={920} height={60} rx={10} fill={C.wood} />
        <rect x={80} y={1560} width={920} height={360} fill="#4b2b1e" />
        <Diya x={470} y={1480} s={1.3} glow={glow} />
        <g transform="translate(690 1470)"><Marigold s={0.6} /></g>
        <g transform="translate(260 1460)"><Mango s={0.45} /></g>
        {/* phone */}
        <g transform={`translate(${800 + buzz + off * 160} ${1330 + off * 120}) rotate(${-10 + off * 75})`} opacity={1 - off * 0.85}>
          <rect x={-75} y={-140} width={150} height={280} rx={24} fill="#111" />
          <rect x={-64} y={-124} width={128} height={240} rx={14} fill={off > 0.5 ? "#111" : "#3b82f6"} />
          {[0, 1, 2].map((i) => (
            <rect key={i} x={-54} y={-110 + i * 52} width={108} height={40} rx={10} fill={C.cream} opacity={pop(f, 6 + i * 10) * (1 - off)} />
          ))}
        </g>
        {off > 0.3 && (
          <g transform={`translate(840 1200) scale(${pop(f, ph + 8)})`}>
            <circle r={70} stroke={C.red} strokeWidth={14} fill="none" />
            <line x1={-50} y1={50} x2={50} y2={-50} stroke={C.red} strokeWidth={14} />
          </g>
        )}
      </Svg>
      <TopShade h={900} a={0.6} />
      <Title lines={[{ t: "TODAY, WHATEVER" }, { t: "YOU OFFER…", c: GOLD }]} at={0} out="बस-4" size={140} />
      <Title lines={[{ t: "KEEP YOUR MIND" }, { t: "THERE,", c: GOLD }, { t: "NOT ON YOUR PHONE." }]} at="बस-2" size={130} />
    </>
  );
};

/* s7 — night sky over a small temple, CTA labels */
const S7: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <AbsoluteFill style={{ background: "linear-gradient(#0d0a24, #1e1546 60%, #3a2158)" }} />
      <Stars n={90} maxY={1500} />
      <Svg>
        <circle cx={820} cy={300} r={70} fill={C.cream} />
        <circle cx={850} cy={280} r={66} fill="#0f0b28" />
      </Svg>
      <Ridge y={1600} amp={30} color="#2a1a48" seed="n1" drift={0.1} />
      <Svg>
        <g transform="translate(540 1720) scale(0.8)">
          <path d="M -110 -160 Q -100 -380 0 -470 Q 100 -380 110 -160 Z" fill="#160e2c" />
          <rect x={-150} y={-160} width={300} height={160} fill="#160e2c" />
          <path d="M -46 0 L -46 -100 Q 0 -150 46 -100 L 46 0 Z" fill={C.sun} opacity={0.75 + 0.15 * Math.sin(f / 6)} />
        </g>
      </Svg>
      <Ridge y={1780} amp={14} color="#100a22" seed="n2" drift={0.25} />
      <TopShade h={1150} a={0.45} />
      <Label title="SEND THIS" red="TO A FRIEND" sub="WHO THINKS PUJA COSTS A LOT" at={2} x={60} y={330} rot={-2} size={96} seed="m" />
      <Label title="COMMENT" sub="आप भगवान को सबसे पहले क्या चढ़ाते हो?" at="कमेंट" x={70} y={600} rot={1.5} size={80} seed="n" />
      <Label title="NEXT STORY ·" red="“I DID IT ALL”?" sub="GITA 3.27" at="अगली" x={50} y={880} rot={-1.5} size={80} seed="o" />
      <Label title="FOLLOW" red="@GITA.SHLOK.SERIES" at="फॉलो" x={70} y={1110} rot={2} size={74} seed="p" />
    </>
  );
};

const SCENES: Record<string, React.FC> = { s1: S1, s2: S2, s3: S3, s4: S4, s5: S5, s6: S6, s7: S7 };

const Fade: React.FC<{ lead: number; children: React.ReactNode }> = ({ lead, children }) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{ opacity: lead > 0 ? ease(f, 0, lead) : 1 }}>{children}</AbsoluteFill>;
};

export const FlatStory16: React.FC = () => (
  <TLCtx.Provider value={TL}>
    <AbsoluteFill style={{ background: C.night }}>
      {timing.scenes.map((s, i) => {
        const { from, dur: d } = TL.sceneFrames(s.id);
        const lead = i === 0 ? 0 : 6;
        const Scene = SCENES[s.id];
        return (
          <Sequence key={s.id} from={from - lead} durationInFrames={d + lead + (i === timing.scenes.length - 1 ? 0 : 4)} name={s.id}>
            <Fade lead={lead}>
              <Sequence from={lead} layout="none">
                <SceneId.Provider value={s.id}>
                  <Scene />
                </SceneId.Provider>
              </Sequence>
            </Fade>
          </Sequence>
        );
      })}
      {timing.scenes.map((s) =>
        s.audio ? (
          <Sequence key={`a${s.id}`} from={TL.sceneFrames(s.id).from} durationInFrames={TL.sceneFrames(s.id).dur + 6} layout="none">
            <Audio src={staticFile(s.audio)} />
          </Sequence>
        ) : null,
      )}
      <StorySound TL={TL} duck={DUCK} beds={[{ src: "sfx/battlefield.mp3", scenes: ["s2"], vol: 0.2 }, { src: "sfx/fields.mp3", scenes: ["s3", "s4"], vol: 0.22 }, { src: "sfx/fields.mp3", scenes: ["s6"], vol: 0.2 }]} hits={[{ src: "sfx/boom.mp3", at: 0, vol: 0.25 }, { src: "sfx/flare.mp3", at: TL.sceneFrames("s5").from, vol: 0.22, dur: 60 }]} />
      <SeriesTag n="16" />
      <Finish />
    </AbsoluteFill>
  </TLCtx.Provider>
);
export const FLATSTORY16_FRAMES = TL.totalFrames;

export const FlatStory16Cover: React.FC = () => (
  <TLCtx.Provider value={TL}>
    <AbsoluteFill style={{ background: C.night }}>
      <SceneId.Provider value="s1">
        <Sequence from={-110} layout="none">
          <S1 />
        </Sequence>
      </SceneId.Provider>
      <SeriesTag n="16" />
      <Finish />
    </AbsoluteFill>
  </TLCtx.Provider>
);
