// Story 34 · What happens to one who tried and failed (Gita 6.37–40, 6.43). Flat motion graphics.
// A climber stops short of the summit; the footprints stay lit; next time he starts from the checkpoint.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { Timing } from "../lib/timeline";
import timingJson from "../reels/story34/timing.json";
import { GOLD, Label, Title, TopShade, useQ } from "../story/Story01";
import { C, Figure, Flag, Halo, Ridge, Sky, Stars, lin, pop } from "./kit";
import { ChariotScene, CtaScene, Svg, makeFlatReel } from "./frame";

const timing = timingJson as unknown as Timing;
const CP = 0.62; // where he stopped / checkpoint

const P = (t: number) => ({ x: 120 + 760 * t + 70 * Math.sin(t * Math.PI * 3), y: 1820 - 1080 * t });
const pathD = (() => {
  const pts: string[] = [];
  for (let i = 0; i <= 60; i++) { const p = P(i / 60); pts.push(`${i ? "L" : "M"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`); }
  return pts.join(" ");
})();

const Mountain: React.FC<{ night?: boolean; glow?: number; checkpoint?: number }> = ({ night, glow = 0, checkpoint = 0 }) => {
  const f = useCurrentFrame();
  const cp = P(CP);
  return (
    <>
      <Sky stops={night ? ["#0f0b28", "#2a1d55", "#4a2a66"] : ["#22184a", "#7a3d6a", "#f2a65a"]} sunY={760} sunX={860} sunR={120} rise={0} />
      {night && <Stars n={60} maxY={900} />}
      <Ridge y={1100} amp={60} color={night ? "#2a1d48" : "#5a2f5a"} seed="m1" drift={0.05} />
      <Svg>
        <path d="M -40 1920 L 900 640 L 1120 1920 Z" fill={night ? "#241a40" : "#3e2a55"} />
        <path d="M 900 640 L 1120 1920 L 1000 1920 Z" fill="#000" opacity={0.18} />
        <path d={pathD} stroke="#cdb38a" strokeWidth={22} fill="none" strokeLinecap="round" opacity={0.55} strokeDasharray="2 28" />
        <Flag x={900} y={640} h={150} color={C.saffron} />
        {/* footprints that stay lit */}
        {glow > 0 && Array.from({ length: 14 }).map((_, i) => {
          const t = (i + 0.5) / 14 * CP;
          const p = P(t);
          const on = lin(glow, i / 16, i / 16 + 0.15);
          return <ellipse key={i} cx={p.x + (i % 2 ? 14 : -14)} cy={p.y} rx={14} ry={8} fill={C.gold} opacity={on * (0.7 + 0.3 * Math.sin(f / 6 + i))} />;
        })}
        {checkpoint > 0 && (
          <g transform={`translate(${cp.x + 40} ${cp.y}) scale(${checkpoint})`}>
            <rect x={-4} y={-150} width={8} height={150} fill={C.cream} />
            <path d="M 4 -150 L 110 -122 L 4 -94 Z" fill={C.leaf} />
            <circle r={60} cy={-10} fill={C.gold} opacity={0.18} />
          </g>
        )}
      </Svg>
    </>
  );
};

const Climber: React.FC<{ t: number; sit?: boolean; s?: number }> = ({ t, sit, s = 0.8 }) => {
  const f = useCurrentFrame();
  const p = P(t);
  return (
    <Svg>
      {sit ? (
        <g transform={`translate(${p.x} ${p.y}) scale(${s})`}>
          <circle cx={0} cy={-200} r={34} fill={C.ink} />
          <path d="M -40 -170 L 40 -170 L 50 -60 L -50 -60 Z" fill={C.ink} />
          <path d="M -50 -60 L 70 -60 L 90 0 L 60 0 L 50 -30 L -50 -30 Z" fill={C.ink} />
        </g>
      ) : (
        <Figure x={p.x} y={p.y} s={s} color={C.ink} lean={14} armUp={0.3 + 0.2 * Math.sin(f / 4)} />
      )}
    </Svg>
  );
};

/* s1 — hook: climbing, then stops short */
const S1: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const stop = q("हार") - 2;
  const t = Math.min(CP, lin(f, 0, stop, 0.2, CP));
  return (
    <>
      <Mountain />
      <Climber t={t} sit={f > stop + 6} />
      <TopShade h={760} a={0.5} />
      <Title lines={[{ t: "TRIED YOUR BEST…" }, { t: "AND STILL FAILED?", c: GOLD }]} at={0} out="अर्जुन-4" size={125} />
      <Title lines={[{ t: "ARJUNA ASKED KRISHNA" }, { t: "THE SAME QUESTION.", c: GOLD }]} at="अर्जुन-2" size={115} />
    </>
  );
};

const S2: React.FC = () => <ChariotScene title={[{ t: "CHAPTER 6," }, { t: "VERSES 37–40.", c: GOLD }]} chapter="भगवद् गीता · अध्याय 6" focus="arjun" />;

/* s3 — 6.37 Arjuna's question */
const S3: React.FC = () => (
  <>
    <Mountain night />
    <Climber t={CP} sit />
    <TopShade h={820} a={0.55} />
    <Label title={"अप्राप्य योगसंसिद्धिं\nकां गतिं कृष्ण गच्छति"} refx="भगवद् गीता 6.37 · अर्जुन" at={2} out="जो-4" x={60} y={180} rot={-1.5} size={96} seed="a" />
    <Title lines={[{ t: "WALKED WITH FAITH," }, { t: "NEVER ARRIVED.", c: GOLD }, { t: "WHAT HAPPENS TO HIM?" }]} at="जो-2" size={115} />
  </>
);

/* s4 — 6.40 not lost here, not lost hereafter: the footprints stay lit */
const S4: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  return (
    <>
      <Mountain night glow={lin(f, q("उसका") - 6, q("उसका") + 50)} />
      <Climber t={CP} sit />
      <TopShade h={820} a={0.55} />
      <Label title={"पार्थ नैवेह नामुत्र\nविनाशस्तस्य विद्यते"} refx="भगवद् गीता 6.40 · कृष्ण" at={2} out="उसका-4" x={60} y={180} rot={1.5} size={96} seed="b" />
      <Title lines={[{ t: "NOT LOST HERE." }, { t: "NOT LOST HEREAFTER.", c: GOLD }]} at="उसका-2" size={118} />
    </>
  );
};

/* s5 — 6.40 no one who does good comes to a bad end */
const S5: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const halo = lin(f, q("अच्छा") - 6, q("अच्छा") + 20);
  const p = P(CP);
  return (
    <>
      <Mountain night glow={1} />
      <Svg><Halo cx={p.x} cy={p.y - 90} r={150} op={halo} /></Svg>
      <Climber t={CP} sit />
      <TopShade h={820} a={0.55} />
      <Label title={"न हि कल्याणकृत्कश्चिद्\nदुर्गतिं तात गच्छति"} refx="भगवद् गीता 6.40 · कृष्ण" at={2} out="अच्छा-4" x={60} y={180} rot={-1.5} size={96} seed="c" />
      <Title lines={[{ t: "NO ONE WHO DOES GOOD" }, { t: "EVER COMES TO A BAD END.", c: GOLD }]} at="अच्छा-2" size={96} />
    </>
  );
};

/* s6 — 6.43 he starts again where he left off: checkpoint saved; so start again today */
const S6: React.FC = () => {
  const f = useCurrentFrame();
  const q = useQ();
  const saved = q("वहीं") - 4;
  const go = q("तो") - 2;
  const t = f < go ? CP : Math.min(0.97, lin(f, go, go + 70, CP, 0.97));
  return (
    <>
      <Mountain glow={1} checkpoint={pop(f, saved, 10)} />
      <Climber t={t} />
      {f >= saved && (
        <div style={{ position: "absolute", left: 120, top: 1040, transform: `scale(${pop(f, saved, 10)}) rotate(-3deg)`, background: C.leafDark, color: C.cream, fontFamily: "Anton", fontSize: 58, padding: "10px 28px", borderRadius: 16, boxShadow: "0 8px 18px rgba(0,0,0,0.4)" }}><svg width="52" height="52" viewBox="-26 -26 52 52" style={{ verticalAlign: "-8px", marginRight: 14 }}><circle r="24" fill="#fff4df" /><path d="M -11 0 L -3 9 L 12 -9" stroke="#2c7440" strokeWidth="6" fill="none" strokeLinecap="round" /></svg>PROGRESS SAVED</div>
      )}
      <TopShade h={760} a={0.5} />
      <Title lines={[{ t: "NEXT LIFE TOO," }, { t: "HE STARTS WHERE HE LEFT.", c: GOLD }]} at={0} out="तो-4" size={115} />
      <Title lines={[{ t: "SO TODAY:" }, { t: "START IT AGAIN.", c: GOLD }]} at="तो-2" size={150} />
    </>
  );
};

const S7: React.FC = () => <CtaScene sendSub="WHO IS ABOUT TO GIVE UP" comment="फिर से" next="“3 KINDS OF FOOD”" nextRef="GITA 17.8–10" nextAt="कल" />;

const R = makeFlatReel({
  timing,
  n: "34",
  scenes: { s1: S1, s2: S2, s3: S3, s4: S4, s5: S5, s6: S6, s7: S7 },
  beds: [
    { src: "sfx/fields.mp3", scenes: ["s1"], vol: 0.12 },
    { src: "sfx/battlefield.mp3", scenes: ["s2"], vol: 0.2 },
    { src: "sfx/fields.mp3", scenes: ["s6"], vol: 0.12 },
  ],
  hits: (tl) => {
    const at = (id: string, w: string) => tl.sceneFrames(id).from + tl.cue(id, w);
    return [
      { src: "sfx/bass.wav", at: at("s1", "हार") - 2, vol: 0.12, dur: 30 },
      { src: "sfx/flare.mp3", at: at("s5", "अच्छा") - 6, vol: 0.1, dur: 40 },
      { src: "sfx/check.wav", at: at("s6", "वहीं") - 4, vol: 0.12, dur: 20 },
    ];
  },
  cover: { scene: "s1", frame: 60 },
});
export const FlatStory34 = R.Reel;
export const FlatStory34Cover = R.Cover;
export const FLATSTORY34_FRAMES = R.frames;
