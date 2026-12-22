// Shared frame for the flat motion-graphics story reels (Story 22+): scene sequencing, voice, sound,
// series tag, plus the two scenes every story repeats (chariot "source" scene and the night-sky CTA).
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { ease } from "../components/kit";
import { createTimeline, type Timing } from "../lib/timeline";
import { Finish, GOLD, Label, SceneId, SeriesTag, TLCtx, Title, TopShade } from "../story/Story01";
import { StorySound, buildDuck, type BedSpan, type HitSpec } from "../story/sound";
import { Birds, C, Flag, Figure, Ridge, Sky, Stars, Wheel, lin } from "./kit";

export type TL = ReturnType<typeof createTimeline>;

export const Svg: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, ...style }}>{children}</svg>
);

/** Length (frames) of the scene this component sits in. */
export const useDur = () => {
  const tl = React.useContext(TLCtx);
  const id = React.useContext(SceneId);
  return tl.sceneFrames(id).dur;
};

const Fade: React.FC<{ lead: number; children: React.ReactNode }> = ({ lead, children }) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{ opacity: lead > 0 ? ease(f, 0, lead) : 1 }}>{children}</AbsoluteFill>;
};

export type FlatSpec = {
  timing: Timing;
  n: string; // "22"
  scenes: Record<string, React.FC>;
  beds: BedSpan[];
  hits?: (tl: TL) => HitSpec[];
  cover: { scene: string; frame: number };
};

export const makeFlatReel = (spec: FlatSpec) => {
  const { timing, n, scenes } = spec;
  const tl = createTimeline(timing);
  const duck = buildDuck(timing as never);
  const hits = spec.hits ? spec.hits(tl) : [];
  const Reel: React.FC = () => (
    <TLCtx.Provider value={tl}>
      <AbsoluteFill style={{ background: C.night }}>
        {timing.scenes.map((s, i) => {
          const { from, dur: d } = tl.sceneFrames(s.id);
          const lead = i === 0 ? 0 : 6;
          const Scene = scenes[s.id];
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
            <Sequence key={`a${s.id}`} from={tl.sceneFrames(s.id).from} durationInFrames={tl.sceneFrames(s.id).dur + 6} layout="none">
              <Audio src={staticFile(s.audio)} />
            </Sequence>
          ) : null,
        )}
        <StorySound TL={tl} duck={duck} beds={spec.beds} hits={hits} />
        <SeriesTag n={n} />
        <Finish />
      </AbsoluteFill>
    </TLCtx.Provider>
  );
  const CoverScene = scenes[spec.cover.scene];
  const Cover: React.FC = () => (
    <TLCtx.Provider value={tl}>
      <AbsoluteFill style={{ background: C.night }}>
        <SceneId.Provider value={spec.cover.scene}>
          <Sequence from={-spec.cover.frame} layout="none">
            <CoverScene />
          </Sequence>
        </SceneId.Provider>
        <SeriesTag n={n} />
        <Finish />
      </AbsoluteFill>
    </TLCtx.Provider>
  );
  return { Reel, Cover, frames: tl.totalFrames, tl };
};

/* ---------- shared scene: Kurukshetra chariot at sunrise (or sunset) ---------- */
type TLine = { t: string; c?: string };
export const ChariotScene: React.FC<{ title: TLine[]; chapter: string; at?: string; extra?: { title?: string; red?: string; sub?: string; at: string }; sunset?: boolean; focus?: "arjun" | "krishna" }> = ({ title, chapter, at = "अध्याय", extra, sunset, focus }) => {
  const f = useCurrentFrame();
  const dur = useDur();
  const zoom = 1 + lin(f, 0, dur, 0, 0.06);
  const stops: [string, string, string] = sunset ? ["#1d1542", "#7a2f55", "#e0603a"] : ["#2a1d55", "#9a3d5e", "#f28a3c"];
  const arjun = focus === "krishna" ? 0.45 : 1;
  const krishna = focus === "arjun" ? 0.45 : 1;
  return (
    <AbsoluteFill style={{ transform: `scale(${zoom})`, transformOrigin: "50% 70%" }}>
      <Sky stops={stops} sunY={sunset ? 1240 : 1180} sunR={260} dur={dur} rise={sunset ? -50 : 50} />
      <Birds n={6} />
      <Ridge y={1250} amp={30} color={sunset ? "#5e2a4e" : "#7a3a5c"} seed="k1" drift={0.1} />
      <Svg>
        {Array.from({ length: 40 }).map((_, i) => (
          <line key={i} x1={i * 28 + (i % 2) * 8} y1={1330} x2={i * 28 + 6 + (i % 2) * 8} y2={1230 - (i % 3) * 18} stroke="#5a2a4c" strokeWidth={4} />
        ))}
        {[120, 380, 820, 1000].map((x, i) => <Flag key={x} x={x} y={1200 - i * 6} h={120} color="#5a2a4c" phase={i} />)}
      </Svg>
      <Ridge y={1360} amp={16} color="#3a1d44" seed="k2" drift={0.2} />
      <Svg>
        <g transform="translate(540 1560)">
          <path d="M -260 -40 L -230 -200 L 210 -200 L 250 -40 Z" fill={C.ink} />
          <rect x={-300} y={-60} width={600} height={34} rx={10} fill={C.ink} />
          <path d="M 250 -60 L 470 -110" stroke={C.ink} strokeWidth={16} />
          <Wheel cx={-150} cy={0} r={110} color={C.ink} rot={f * 0.3} spokes={10} sw={12} />
          <Wheel cx={160} cy={0} r={110} color={C.ink} rot={f * 0.3} spokes={10} sw={12} />
          <Flag x={-200} y={-520} h={340} color={C.saffron} dir={1} />
        </g>
        {focus === "arjun" && <circle cx={400} cy={1250} r={210} fill={C.sun} opacity={0.16 + 0.05 * Math.sin(f / 8)} />}
        {focus === "krishna" && <circle cx={680} cy={1250} r={210} fill={C.sun} opacity={0.16 + 0.05 * Math.sin(f / 8)} />}
        <g opacity={arjun}><Figure x={400} y={1365} s={1.05} color={C.ink} bow /></g>
        <g opacity={krishna}><Figure x={680} y={1365} s={1.05} color={C.ink} crown armUp={0.8} /></g>
      </Svg>
      <Ridge y={1700} amp={10} color="#120b22" seed="k3" drift={0.4} />
      <TopShade h={760} a={0.5} />
      <Title lines={title} at={0} size={150} />
      <Label mono={chapter} at={at} x={70} y={1700} rot={-2} seed="a" />
      {extra && <Label title={extra.title} red={extra.red} sub={extra.sub} at={extra.at} x={90} y={1060} rot={2} size={84} seed="x" />}
    </AbsoluteFill>
  );
};

/* ---------- shared scene: night sky + small temple + the 4 CTA labels ---------- */
export const CtaScene: React.FC<{ sendSub: string; comment: string; next: string; nextRef: string; nextAt?: string; moon?: boolean; children?: React.ReactNode }> = ({ sendSub, comment, next, nextRef, nextAt = "अगली", children }) => {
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
      {children}
      <Ridge y={1780} amp={14} color="#100a22" seed="n2" drift={0.25} />
      <TopShade h={1150} a={0.45} />
      <Label title="SEND THIS" red="TO A FRIEND" sub={sendSub} at={2} x={60} y={330} rot={-2} size={96} seed="m" />
      <Label title="COMMENT" sub={comment} at="कमेंट" x={70} y={600} rot={1.5} size={80} seed="n" />
      <Label title="NEXT STORY ·" red={next} sub={nextRef} at={nextAt} x={50} y={880} rot={-1.5} size={next.length > 15 ? Math.max(60, Math.round(80 * 15 / next.length)) : 80} seed="o" />
      <Label title="FOLLOW" red="@GITA.SHLOK.SERIES" at="फॉलो" x={70} y={1110} rot={2} size={74} seed="p" />
    </>
  );
};

export { GOLD };
