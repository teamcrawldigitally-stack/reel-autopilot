// FLASH reels: short (20–32 s) data-driven reels for @d2cfounders (22 Dec 2026).
// One composition for every reel: render with --props=<file with {script, timing}>.
// Hook on screen from frame 0, a new visual every beat, word captions, send + follow ending.
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { Person, PRIYA, ROHIT, BodyPose, Mood } from "../components/Cartoon";
import { Camera, Swipes } from "../components/fx";
import { HookLine, HookTitle, Place } from "../components/format";
import { Grade, Grain, SceneShell, Sfx, Vignette } from "../components/kit";
import { Captions, TopBar } from "../components/overlay";
import { Clinic, Dispatch, Doorstep, MoneyRoom, OfficeWall, PackTable, Stage } from "../components/sets";
import { MaanLo } from "../components/toon";
import { Stamp } from "../components/widgets";
import { createTimeline, Timing } from "../lib/timeline";
import { C } from "../theme";
import { BigNum, Bars, Chat, Chips, Grid, List, Math_, NewsCard, Price, Quote, SendFollow, Switch, Vs, col } from "./visuals";

type Cue = string | undefined;
export type Visual =
  | { type: "news"; kicker: string; title: string; source?: string; cue?: Cue }
  | { type: "big"; label?: string; value: string; sub?: string; color?: string; cue?: Cue; size?: number }
  | { type: "vs"; title?: string; left: { label: string; value: string; sub?: string; color?: string; cue?: Cue }; right: { label: string; value: string; sub?: string; color?: string; cue?: Cue } }
  | { type: "bars"; title?: string; bars: { label: string; value: string; frac: number; color?: string; cue?: Cue }[] }
  | { type: "list"; title?: string; tone?: "fix" | "bad" | "steps" | "plain"; size?: number; items: { text: string; cue?: Cue; nth?: number }[] }
  | { type: "math"; title?: string; rows: { label: string; value: string; color?: string; cue?: Cue }[]; total?: { label: string; value: string; color?: string; cue?: Cue } }
  | { type: "chat"; title: string; sub?: string; msgs: { me?: boolean; text: string; cue?: Cue }[] }
  | { type: "price"; old: string; now: string; oldSub?: string; nowSub?: string; cue?: Cue }
  | { type: "grid"; bad: number; label?: string; badLabel?: string; color?: string; cue?: Cue }
  | { type: "switch"; label: string; sub?: string; cue?: Cue; startOn?: boolean }
  | { type: "quote"; text: string; sub?: string; color?: string; cue?: Cue }
  | { type: "chips"; title?: string; items: { text: string; color?: string; cue?: Cue }[] }
  | { type: "cta"; send: string; sendCue?: Cue; followCue?: Cue };

export type Beat = {
  id: string;
  lines: { roman: string; voice: string; gapBefore?: number; gapAfter?: number }[];
  set?: "money" | "door" | "dispatch" | "pack" | "office" | "stage" | "clinic";
  hook?: { text: string; kind?: HookLine["kind"]; size?: number; rot?: number }[];
  visual?: Visual;
  vy?: number;
  maanLo?: boolean;
  stamp?: { text: string; cue?: Cue; color?: string; x?: number; y?: number; size?: number; rot?: number };
  person?: { who?: "rohit" | "priya"; pose?: BodyPose; mood?: Mood; x?: number; y?: number; s?: number; flip?: boolean; react?: { cue: string; pose?: BodyPose; mood?: Mood } };
  punch?: string[];
};
export type FlashScript = { id: string; tag: string; series?: string; beats: Beat[]; scenes?: Beat[] };
export type FlashProps = { script: FlashScript; timing: Timing };

const SETS: Record<string, React.FC> = { money: MoneyRoom, door: Doorstep, dispatch: Dispatch, pack: PackTable, office: OfficeWall, stage: Stage, clinic: () => <Clinic plus={false} /> };

const beatsOf = (s: FlashScript) => s.beats ?? s.scenes ?? [];

const BeatView: React.FC<{ beat: Beat; idx: number; dur: number; T: ReturnType<typeof createTimeline> }> = ({ beat, idx, dur, T }) => {
  const first = idx === 0;
  // Frame of a cue word in this beat; missing cues fall back so a reel never fails to render (flash-check.mjs reports them).
  const at = (key: Cue, fb: number, nth = 1) => {
    if (!key) return fb;
    try {
      return T.cue(beat.id, key, nth);
    } catch {
      return fb;
    }
  };
  const base = first ? -10 : 4;
  // Hook beat: everything is on screen from frame 0; cues there only drive punches, stamps and reactions.
  const ent = (key: Cue, fb: number, nth = 1) => (first ? base : at(key, fb, nth));
  const Set = SETS[beat.set ?? "money"] ?? MoneyRoom;
  const hookTop = beat.maanLo ? 360 : 300;
  const hookH = beat.hook ? beat.hook.reduce((a, h) => a + (h.size ?? (h.kind && h.kind !== "plain" ? 92 : 80)) * 1.25, 0) : 0;
  const vy = beat.vy ?? (beat.hook ? hookTop + hookH + 40 : beat.maanLo ? 380 : 330);
  const v = beat.visual;
  const sfx: { at: number; name: string; vol: number }[] = [];
  let node: React.ReactNode = null;
  if (v) {
    switch (v.type) {
      case "news": {
        const a = ent(v.cue, base);
        node = <NewsCard at={a} kicker={v.kicker} title={v.title} source={v.source} />;
        sfx.push({ at: a - 4, name: "pop", vol: 0.35 });
        break;
      }
      case "big": {
        const a = ent(v.cue, base);
        node = <BigNum at={a} label={v.label} value={v.value} sub={v.sub} color={v.color} size={v.size} />;
        sfx.push({ at: a - 3, name: "stamp", vol: 0.3 });
        break;
      }
      case "vs": {
        const l = ent(v.left.cue, base);
        const r = ent(v.right.cue, l + 12);
        node = <Vs title={v.title} left={v.left} right={v.right} leftAt={l} rightAt={r} />;
        sfx.push({ at: l - 3, name: "pop", vol: 0.35 }, { at: r - 3, name: "pop", vol: 0.35 });
        break;
      }
      case "bars": {
        const bars = v.bars.map((b, i) => ({ ...b, at: ent(b.cue, base + i * 12) }));
        node = <Bars title={v.title} bars={bars} />;
        bars.forEach((b) => sfx.push({ at: b.at - 2, name: "swish", vol: 0.3 }));
        break;
      }
      case "list": {
        const items = v.items.map((it, i) => ({ text: it.text, at: ent(it.cue, base + i * 14, it.nth ?? 1) }));
        node = <List title={v.title} tone={v.tone} items={items} size={v.size} />;
        items.forEach((it) => sfx.push({ at: it.at - 4, name: v.tone === "bad" ? "error" : "check", vol: 0.3 }));
        break;
      }
      case "math": {
        const rows = v.rows.map((r, i) => ({ ...r, at: ent(r.cue, base + i * 12) }));
        const total = v.total ? { ...v.total, at: ent(v.total.cue, rows[rows.length - 1].at + 14) } : undefined;
        node = <Math_ title={v.title} rows={rows} total={total} />;
        rows.forEach((r) => sfx.push({ at: r.at - 4, name: "tick", vol: 0.3 }));
        if (total) sfx.push({ at: total.at - 3, name: "ding", vol: 0.35 });
        break;
      }
      case "chat": {
        const msgs = v.msgs.map((m, i) => ({ ...m, at: ent(m.cue, base + 6 + i * 16) }));
        node = <Chat at={Math.min(base, msgs[0]?.at ?? base)} title={v.title} sub={v.sub} msgs={msgs} />;
        msgs.forEach((m) => sfx.push({ at: m.at - 2, name: "pop", vol: 0.3 }));
        break;
      }
      case "price": {
        const s = at(v.cue, base + 20);
        node = <Price at={base} old={v.old} now={v.now} oldSub={v.oldSub} nowSub={v.nowSub} swapAt={s} />;
        sfx.push({ at: s - 3, name: "swish", vol: 0.35 });
        break;
      }
      case "grid": {
        const a = at(v.cue, first ? 4 : base + 6);
        node = <Grid at={a} bad={v.bad} label={v.label} badLabel={v.badLabel} color={v.color} />;
        sfx.push({ at: a, name: "riser", vol: 0.2 });
        break;
      }
      case "switch": {
        const a = v.cue === "never" ? 99999 : at(v.cue, base + 14);
        node = <Switch at={Math.min(base, a - 10)} label={v.label} sub={v.sub} onAt={a} startOn={v.startOn} />;
        if (a < 99999) sfx.push({ at: a - 1, name: "key", vol: 0.45 });
        break;
      }
      case "quote": {
        const a = ent(v.cue, base);
        node = <Quote at={a} text={v.text} sub={v.sub} color={v.color} />;
        sfx.push({ at: a - 3, name: "stamp", vol: 0.3 });
        break;
      }
      case "chips": {
        const items = v.items.map((it, i) => ({ ...it, at: ent(it.cue, base + i * 8) }));
        node = <Chips title={v.title} items={items} />;
        items.forEach((it) => sfx.push({ at: it.at - 2, name: "pop", vol: 0.3 }));
        break;
      }
      case "cta": {
        const s = at(v.sendCue ?? "bhejo", 4);
        const f = at(v.followCue ?? "follow", s + 30);
        node = <SendFollow sendAt={s - 6} followAt={f} send={v.send} />;
        sfx.push({ at: s - 8, name: "whoosh", vol: 0.35 }, { at: f + 12, name: "pop", vol: 0.45 }, { at: f + 15, name: "ding", vol: 0.35 });
        break;
      }
    }
  }
  const p = beat.person;
  const track = p
    ? [
        { at: -100, pose: p.pose ?? "idle", mood: p.mood ?? "neutral" },
        ...(p.react ? [{ at: at(p.react.cue, 20), pose: p.react.pose ?? p.pose ?? "idle", mood: p.react.mood ?? "shock" }] : []),
      ]
    : [];
  const punches = (beat.punch ?? []).map((k) => at(k, -1)).filter((x) => x >= 0);
  const stampAt = beat.stamp ? at(beat.stamp.cue, base + 20) : 0;
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={punches} push={0.025}>
        <Set />
        {beat.maanLo && <MaanLo at={first ? -10 : 0} top={292} />}
        {beat.hook && (
          <HookTitle
            top={hookTop}
            lines={beat.hook.map((h, i) => ({ text: h.text, kind: h.kind ?? (i === 0 ? "plain" : "red"), size: h.size ?? (h.kind && h.kind !== "plain" ? 92 : 80), rot: h.rot ?? (i % 2 ? 2 : -1), at: first ? -8 + i * 2 : 2 + i * 6 }))}
          />
        )}
        {node && (
          <div style={{ position: "absolute", left: 70, top: vy, width: 940, height: Math.max(240, (p ? (p.y ?? 1010) + 30 : 1410) - vy), display: "flex", flexDirection: "column", justifyContent: "safe center" as React.CSSProperties["justifyContent"], alignItems: "center", zIndex: 6 }}>
            {node}
          </div>
        )}
        {p && (
          <Place x={p.x ?? 700} y={p.y ?? 1010} s={p.s ?? 0.5} z={7}>
            <Person look={p.who === "priya" ? PRIYA : ROHIT} seed={`${beat.id}-${p.who ?? "r"}`} track={track} flip={p.flip} />
          </Place>
        )}
        {beat.stamp && (
          <div style={{ position: "absolute", left: beat.stamp.x ?? 260, top: beat.stamp.y ?? 1080, zIndex: 9 }}>
            <Stamp at={stampAt} text={beat.stamp.text} color={col(beat.stamp.color, C.red)} size={beat.stamp.size ?? 96} rotate={beat.stamp.rot ?? -8} />
          </div>
        )}
      </Camera>
      {!first && <Sfx at={0} name="whoosh" vol={0.3} />}
      {first && <Sfx at={0} name="bass" vol={0.35} />}
      {beat.stamp && <Sfx at={stampAt} name="stamp" vol={0.4} />}
      {sfx.filter((s) => s.at >= 0 && s.at < dur).map((s, i) => (
        <Sfx key={i} at={s.at} name={s.name} vol={s.vol} />
      ))}
    </SceneShell>
  );
};

export const FlashReel: React.FC<FlashProps> = ({ script, timing }) => {
  const T = createTimeline(timing);
  const beats = beatsOf(script);
  const cuts = beats.slice(1).map((b) => T.sceneFrames(b.id).from);
  return (
    <AbsoluteFill style={{ background: C.paper }}>
      {beats.map((b, i) => {
        const { from, dur } = T.sceneFrames(b.id);
        const t = T.sceneById(b.id);
        return (
          <Sequence key={b.id} from={from} durationInFrames={dur} name={b.id}>
            <BeatView beat={b} idx={i} dur={dur} T={T} />
            {t.audio && <Audio src={staticFile(t.audio)} />}
          </Sequence>
        );
      })}
      <Captions scenes={T.scenes} karaoke top={1450} />
      <Swipes at={cuts} />
      <TopBar tag={script.tag} />
      <Grade />
      <Grain />
      <Vignette />
    </AbsoluteFill>
  );
};

export const flashFrames = (p: FlashProps) => Math.ceil(p.timing.total * p.timing.fps);
