// Visual blocks for FLASH reels (short D2C NEWS / PAISA MATH format, 22 Dec 2026).
// Every block is data-driven: a reel is a JSON file, no new TSX per reel.
import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { LINE } from "../components/format";
import { CheckIcon, CrossIcon, SendIcon } from "../components/icons";
import { Chip, clamp } from "../components/kit";
import { ChatLine, ChatScreen, MathCard, Panel, Pop, SwapTags, ToonPhone, big, body, ramp } from "../components/toon";
import { FollowButton } from "../components/widgets";
import { C, theme } from "../theme";

export const COLORS: Record<string, string> = { red: C.red, green: C.green, violet: C.violet, navy: LINE, orange: "#F5A25D", muted: C.muted };
export const col = (c?: string, d: string = LINE) => (c ? COLORS[c] ?? c : d);

const wrap = (size: number, color: string = LINE): React.CSSProperties => ({ ...big(size, color), whiteSpace: "normal", lineHeight: 1.08 });

/** Slams in (scale from big) at `at`. */
const Slam: React.FC<{ at: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ at, children, style }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: f - at, fps, config: theme.spring.slam });
  if (f < at - 1) return null;
  return <div style={{ opacity: interpolate(p, [0, 0.3], [0, 1], clamp), transform: `scale(${interpolate(p, [0, 1], [1.8, 1])})`, ...style }}>{children}</div>;
};

/* ---------- news card ---------- */
export const NewsCard: React.FC<{ at: number; kicker: string; title: string; source?: string; w?: number }> = ({ at, kicker, title, source, w = 940 }) => {
  const f = useCurrentFrame();
  const blink = 0.5 + 0.5 * Math.abs(Math.sin(f / 8));
  return (
    <Pop at={at}>
      <Panel style={{ width: w, padding: "30px 40px 30px", display: "flex", flexDirection: "column", gap: 20 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 22, height: 22, borderRadius: "50%", background: C.red, opacity: blink, flexShrink: 0 }} />
          <div style={{ ...body(30, C.red), letterSpacing: "0.08em", whiteSpace: "normal" }}>{kicker}</div>
        </div>
        <div style={wrap(66)}>{title}</div>
        {source && <div style={{ ...body(26, C.muted), whiteSpace: "normal", borderTop: `4px dashed ${C.lavender}`, paddingTop: 14 }}>Source: {source}</div>}
      </Panel>
    </Pop>
  );
};

/* ---------- one big number ---------- */
export const BigNum: React.FC<{ at: number; label?: string; value: string; sub?: string; color?: string; w?: number; size?: number }> = ({ at, label, value, sub, color, w = 940, size = 210 }) => (
  <Pop at={at - 2}>
    <Panel style={{ width: w, padding: "30px 30px 26px", display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
      {label && <div style={{ ...body(32, C.muted), letterSpacing: "0.06em", whiteSpace: "normal", textAlign: "center" }}>{label}</div>}
      <Slam at={at}>
        <div style={{ ...big(size, col(color, C.violet)), lineHeight: 1.12 }}>{value}</div>
      </Slam>
      {sub && <div style={{ ...wrap(44), textAlign: "center" }}>{sub}</div>}
    </Panel>
  </Pop>
);

/* ---------- two sides ---------- */
type Side = { label: string; value: string; sub?: string; color?: string };
export const Vs: React.FC<{ title?: string; left: Side; right: Side; leftAt: number; rightAt: number }> = ({ title, left, right, leftAt, rightAt }) => {
  const card = (s: Side, at: number, dflt: string) => (
    <Pop at={at}>
      <Panel style={{ width: 430, minHeight: 330, padding: "26px 22px", display: "flex", flexDirection: "column", alignItems: "center", gap: 10, boxSizing: "border-box" }}>
        <div style={{ ...body(32, C.muted), whiteSpace: "normal", textAlign: "center" }}>{s.label}</div>
        <Slam at={at + 2}>
          <div style={big(s.value.length > 6 ? 96 : 120, col(s.color, dflt))}>{s.value}</div>
        </Slam>
        {s.sub && <div style={{ ...wrap(36), textAlign: "center" }}>{s.sub}</div>}
      </Panel>
    </Pop>
  );
  return (
    <div style={{ width: 940, display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
      {title && (
        <Pop at={Math.min(leftAt, rightAt) - 4}>
          <Chip size={30} bg={C.white} color={LINE} border={LINE}>
            {title}
          </Chip>
        </Pop>
      )}
      <div style={{ position: "relative", display: "flex", gap: 80 }}>
        {card(left, leftAt, C.red)}
        {card(right, rightAt, C.green)}
        <div style={{ position: "absolute", left: 470 - 2, top: 120, width: 84, height: 84, marginLeft: -40, borderRadius: "50%", background: C.violet, border: `6px solid ${LINE}`, color: C.white, ...big(34, C.white), display: "flex", alignItems: "center", justifyContent: "center", paddingTop: 6, boxSizing: "border-box", zIndex: 2 }}>VS</div>
      </div>
    </div>
  );
};

/* ---------- horizontal bars ---------- */
type Bar = { label: string; value: string; frac: number; color?: string; at: number };
export const Bars: React.FC<{ title?: string; bars: Bar[]; w?: number }> = ({ title, bars, w = 940 }) => {
  const f = useCurrentFrame();
  return (
    <Pop at={Math.min(...bars.map((b) => b.at)) - 6}>
      <Panel style={{ width: w, padding: "30px 40px 36px", display: "flex", flexDirection: "column", gap: 26 }}>
        {title && <div style={{ ...body(30, C.muted), letterSpacing: "0.06em", whiteSpace: "normal" }}>{title}</div>}
        {bars.map((b, i) => {
          const p = ramp(f, b.at - 4, b.at + 14);
          const c = col(b.color, i === 0 ? C.red : C.green);
          return (
            <div key={i} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <div style={big(52)}>{b.label}</div>
                <div style={{ ...big(72, c), opacity: ramp(f, b.at, b.at + 8) }}>{b.value}</div>
              </div>
              <div style={{ height: 70, borderRadius: 18, border: `6px solid ${LINE}`, background: C.white, overflow: "hidden" }}>
                <div style={{ width: `${Math.max(0.02, b.frac) * 100 * p}%`, height: "100%", background: c, borderRight: p > 0.02 ? `5px solid ${LINE}` : undefined, boxSizing: "border-box" }} />
              </div>
            </div>
          );
        })}
      </Panel>
    </Pop>
  );
};

/* ---------- list (fixes / problems / steps) ---------- */
type Item = { text: string; at: number };
export const List: React.FC<{ title?: string; tone?: "fix" | "bad" | "steps" | "plain"; items: Item[]; w?: number; size?: number }> = ({ title, tone = "fix", items, w = 940, size = 52 }) => {
  const f = useCurrentFrame();
  return (
    <Pop at={Math.min(...items.map((i) => i.at)) - 8}>
      <Panel style={{ width: w, padding: "30px 36px 32px", display: "flex", flexDirection: "column", gap: 24 }}>
        {title && <div style={{ ...body(30, tone === "bad" ? C.red : tone === "fix" ? C.green : C.muted), letterSpacing: "0.06em", whiteSpace: "normal" }}>{title}</div>}
        {items.map((it, i) => {
          const p = ramp(f, it.at - 6, it.at + 6);
          const icon =
            tone === "fix" ? <CheckIcon size={64} draw={p} /> :
            tone === "bad" ? <CrossIcon size={64} draw={p} /> :
            <div style={{ width: 64, height: 64, borderRadius: "50%", background: C.violet, border: `5px solid ${LINE}`, ...big(34, C.white), display: "flex", alignItems: "center", justifyContent: "center", paddingTop: 4, boxSizing: "border-box" }}>{i + 1}</div>;
          return (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 22, opacity: p, transform: `translateX(${(1 - p) * 50}px)` }}>
              <div style={{ flexShrink: 0 }}>{icon}</div>
              <div style={wrap(size)}>{it.text}</div>
            </div>
          );
        })}
      </Panel>
    </Pop>
  );
};

/* ---------- maths ---------- */
type Row = { label: string; value: string; color?: string; at: number };
export const Math_: React.FC<{ title?: string; rows: Row[]; total?: Row }> = ({ title, rows, total }) => (
  <Pop at={Math.min(...rows.map((r) => r.at)) - 8}>
    <MathCard w={940} title={title} rows={rows.map((r) => ({ ...r, color: col(r.color) }))} total={total ? { ...total, color: col(total.color, C.green) } : undefined} />
  </Pop>
);

/* ---------- chat on a phone ---------- */
type Msg = { me?: boolean; text: string; at: number };
export const Chat: React.FC<{ at: number; title: string; sub?: string; msgs: Msg[] }> = ({ at, title, sub, msgs }) => (
  <div style={{ width: 940, display: "flex", justifyContent: "center" }}>
    <Pop at={at - 4}>
      <ToonPhone w={700} h={880}>
        <ChatScreen title={title} sub={sub ?? "WhatsApp"} color={C.green}>
          {msgs.map((m, i) => (
            <ChatLine key={i} at={m.at} me={m.me} size={42}>
              {m.text}
            </ChatLine>
          ))}
        </ChatScreen>
      </ToonPhone>
    </Pop>
  </div>
);

/* ---------- price swap ---------- */
export const Price: React.FC<{ at: number; old: string; now: string; oldSub?: string; nowSub?: string; swapAt: number }> = ({ at, old, now, oldSub, nowSub, swapAt }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ width: 940, display: "flex", justifyContent: "center", paddingTop: 90 }}>
      <Pop at={at}>
        <div style={{ transform: `translateX(${(1 - ramp(f, swapAt - 4, swapAt + 8)) * 245}px)` }}>
          <SwapTags from={old} to={now} p={ramp(f, swapAt - 4, swapAt + 8)} w={340} fromSub={oldSub} toSub={nowSub} />
        </div>
      </Pop>
    </div>
  );
};

/* ---------- 10x10 grid ---------- */
export const Grid: React.FC<{ at: number; n?: number; bad: number; label?: string; badLabel?: string; color?: string }> = ({ at, n = 100, bad, label, badLabel, color }) => {
  const f = useCurrentFrame();
  const c = col(color, C.red);
  const cell = 70;
  const shown = Math.round(interpolate(f, [at, at + 26], [0, bad], { ...clamp, easing: theme.ease.out }));
  return (
    <Pop at={Math.min(at, 0) - 8}>
      <Panel style={{ width: 940, padding: "28px 30px 26px", display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
        {label && <div style={{ ...body(30, C.muted), letterSpacing: "0.06em" }}>{label}</div>}
        <div style={{ display: "grid", gridTemplateColumns: `repeat(10, ${cell}px)`, gap: 10 }}>
          {Array.from({ length: n }).map((_, i) => (
            <div key={i} style={{ width: cell, height: cell * 0.8, borderRadius: 10, border: `4px solid ${LINE}`, background: i < shown ? c : C.lavenderSoft, boxSizing: "border-box", transform: i === shown - 1 ? "scale(1.15)" : undefined }} />
          ))}
        </div>
        {badLabel && <div style={{ ...big(64, c), opacity: ramp(f, at + 10, at + 20) }}>{badLabel}</div>}
      </Panel>
    </Pop>
  );
};

/* ---------- on/off setting ---------- */
export const Switch: React.FC<{ at: number; label: string; sub?: string; onAt: number; startOn?: boolean }> = ({ at, label, sub, onAt, startOn }) => {
  const f = useCurrentFrame();
  const p = startOn ? 1 : ramp(f, onAt - 2, onAt + 8);
  return (
    <Pop at={at}>
      <Panel style={{ width: 940, padding: "34px 40px", display: "flex", alignItems: "center", gap: 30 }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={wrap(58)}>{label}</div>
          {sub && <div style={{ ...body(30, C.muted), whiteSpace: "normal" }}>{sub}</div>}
        </div>
        <div style={{ position: "relative", width: 200, height: 110, borderRadius: 99, border: `6px solid ${LINE}`, background: p > 0.5 ? C.green : "#D9D4EA", flexShrink: 0 }}>
          <div style={{ position: "absolute", top: 8, left: 8 + p * 90, width: 82, height: 82, borderRadius: "50%", background: C.white, border: `5px solid ${LINE}`, boxSizing: "border-box" }} />
        </div>
        <div style={{ ...big(48, p > 0.5 ? C.green : C.muted), width: 90 }}>{p > 0.5 ? "ON" : "OFF"}</div>
      </Panel>
    </Pop>
  );
};

/* ---------- one big line ---------- */
export const Quote: React.FC<{ at: number; text: string; sub?: string; color?: string }> = ({ at, text, sub, color }) => (
  <Slam at={at}>
    <Panel bg={col(color, C.violet)} style={{ width: 940, padding: "50px 40px 40px", display: "flex", flexDirection: "column", alignItems: "center", gap: 14, transform: "rotate(-2deg)" }}>
      <div style={{ ...wrap(96, C.white), textAlign: "center" }}>{text}</div>
      {sub && <div style={{ ...wrap(40, C.white), textAlign: "center", opacity: 0.9 }}>{sub}</div>}
    </Panel>
  </Slam>
);

/* ---------- chips row ---------- */
type ChipItem = { text: string; at: number; color?: string };
export const Chips: React.FC<{ title?: string; items: ChipItem[] }> = ({ title, items }) => (
  <Pop at={Math.min(...items.map((i) => i.at)) - 8}>
    <Panel style={{ width: 940, padding: "30px 34px", display: "flex", flexDirection: "column", gap: 22 }}>
      {title && <div style={{ ...body(30, C.muted), letterSpacing: "0.06em" }}>{title}</div>}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 20 }}>
        {items.map((it, i) => (
          <Slam key={i} at={it.at}>
            <Chip size={46} bg={col(it.color, C.lavenderSoft)} color={it.color ? C.white : LINE} border={LINE}>
              {it.text}
            </Chip>
          </Slam>
        ))}
      </div>
    </Panel>
  </Pop>
);

/* ---------- send + follow ending ---------- */
export const SendFollow: React.FC<{ sendAt: number; followAt: number; send: string }> = ({ sendAt, followAt, send }) => (
  <div style={{ width: 940, display: "flex", flexDirection: "column", alignItems: "center", gap: 60 }}>
    <Pop at={sendAt}>
      <Panel style={{ padding: "28px 40px", display: "flex", alignItems: "center", gap: 26 }}>
        <SendIcon size={86} />
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          <div style={wrap(56)}>{send}</div>
          <div style={body(30, C.muted)}>Share → DM</div>
        </div>
      </Panel>
    </Pop>
    <FollowButton at={followAt} />
  </div>
);
