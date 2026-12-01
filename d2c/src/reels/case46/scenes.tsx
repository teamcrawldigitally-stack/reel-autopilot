// CASE #46 MOQ — cartoon look (29 Nov 2026).
import React from "react";
import { useCurrentFrame } from "remotion";
import { Person, ROHIT } from "../../components/Cartoon";
import { Camera } from "../../components/fx";
import { HookTitle, LINE, Place, makeMouth } from "../../components/format";
import { Chip, SceneShell, Sfx } from "../../components/kit";
import { MoneyRoom } from "../../components/sets";
import { Carton, CtaScene, FixBoard, GiftDoc, MathCard, Panel, Pop, Think, big, body, ramp } from "../../components/toon";
import { Stamp } from "../../components/widgets";
import { C } from "../../theme";
import { T, cue } from "./timeline";

const sceneMouth = makeMouth(T);
const TAG = "CASE #46";

/** Simple factory with chimney smoke. */
export const Factory: React.FC<{ w?: number }> = ({ w = 300 }) => {
  const f = useCurrentFrame();
  return (
    <svg width={w} height={w * 0.8} viewBox="0 0 150 120" style={{ overflow: "visible" }}>
      {[0, 1, 2].map((i) => {
        const t = ((f + i * 20) % 60) / 60;
        return <circle key={i} cx={118 + t * 10} cy={18 - t * 22} r={6 + t * 8} fill={C.lavenderSoft} stroke={LINE} strokeWidth={2.5} opacity={1 - t} />;
      })}
      <rect x={110} y={14} width={16} height={50} fill="#B9A2F0" stroke={LINE} strokeWidth={4} />
      <path d="M6 116 V60 L40 40 V60 L74 40 V60 L108 40 V116 Z" fill="#CDBDF3" stroke={LINE} strokeWidth={4} strokeLinejoin="round" />
      <rect x={104} y={58} width={40} height={58} fill="#CDBDF3" stroke={LINE} strokeWidth={4} />
      <rect x={20} y={80} width={18} height={16} fill={C.white} stroke={LINE} strokeWidth={3} />
      <rect x={50} y={80} width={18} height={16} fill={C.white} stroke={LINE} strokeWidth={3} />
      <rect x={80} y={80} width={18} height={16} fill={C.white} stroke={LINE} strokeWidth={3} />
    </svg>
  );
};

/** Pile of cartons, `n` boxes, `dim` boxes from index `soldFrom` on are faded. */
export const Pile: React.FC<{ n: number; cols?: number; w?: number; label?: (i: number) => string | undefined; at?: number }> = ({ n, cols = 5, w = 130, label, at = -100 }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, ${w}px)`, gap: 8 }}>
      {Array.from({ length: n }).map((_, i) => {
        const p = ramp(f, at + i * 1.2 - 4, at + i * 1.2 + 4);
        return (
          <div key={i} style={{ opacity: p, transform: `translateY(${(1 - p) * -30}px)` }}>
            <Carton w={w} label={label?.(i)} />
          </div>
        );
      })}
    </div>
  );
};

/* ===== S1: hook ===== */
export const S1Hook: React.FC<{ dur: number }> = ({ dur }) => {
  const sirf = cue("s1", "sirf 500");
  const abKya = cue("s1", "ab kya");
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[sirf]} push={0.03}>
        <MoneyRoom />
        <HookTitle
          top={300}
          lines={[
            { text: "D2C founder ho?", at: -10, kind: "plain", size: 54, rot: 0 },
            { text: "Factory: 5,000 banao,", at: -8, kind: "plain", size: 84, rot: -1 },
            { text: "chahiye sirf 500", at: -6, kind: "red", size: 86, rot: 2 },
          ]}
        />
        <div style={{ position: "absolute", left: 60, top: 640, zIndex: 6 }}>
          <Panel style={{ padding: "18px 20px 16px", display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
            <Factory w={240} />
            <Chip size={30} bg={C.red} border={LINE}>
              MIN. 5,000 PIECE
            </Chip>
          </Panel>
        </div>
        <Pop at={sirf} style={{ position: "absolute", left: 400, top: 1000, zIndex: 7 }}>
          <Carton w={170} label="500" />
        </Pop>
        <Place x={690} y={760} s={0.78} z={5}>
          <Person look={ROHIT} seed="r461" track={[{ at: -100, pose: "idle", mood: "neutral" }, { at: abKya - 4, pose: "shrug", mood: "shock" }]} />
        </Place>
      </Camera>
      <Sfx at={1} name="whoosh" vol={0.4} />
      <Sfx at={sirf - 4} name="pop" vol={0.4} />
      <Sfx at={abKya} name="error" vol={0.25} />
    </SceneShell>
  );
};

/* ===== S2: 5,000 × ₹100 = ₹5 lakh at once ===== */
export const S2Moq: React.FC<{ dur: number }> = ({ dur }) => {
  const min = cue("s2", "minimum");
  const p100 = cue("s2", "₹100");
  const lakh = cue("s2", "₹5 lakh");
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[lakh]} push={0.02}>
        <MoneyRoom />
        <div style={{ position: "absolute", left: 0, right: 0, top: 300, display: "flex", justifyContent: "center", zIndex: 8 }}>
          <Chip size={30} bg={C.white} color={LINE} border={LINE}>
            ROHIT KA NAYA PRODUCT
          </Chip>
        </div>
        <div style={{ position: "absolute", left: 70, top: 400, zIndex: 6 }}>
          <MathCard
            w={940}
            title="FACTORY KI SHART"
            rows={[
              { at: min, label: "Minimum order", value: "5,000 piece" },
              { at: p100, label: "Ek piece", value: "₹100" },
            ]}
            total={{ at: lakh, label: "Ek saath dena", value: "₹5,00,000", color: C.red }}
          />
        </div>
        <Place x={380} y={980} s={0.6} z={5}>
          <Person look={ROHIT} seed="r462" track={[{ at: -100, pose: "idle", mood: "neutral" }, { at: lakh, pose: "sad", mood: "shock" }]} />
        </Place>
      </Camera>
      <Sfx at={min - 4} name="tick" vol={0.35} />
      <Sfx at={p100 - 4} name="tick" vol={0.35} />
      <Sfx at={lakh - 4} name="error" vol={0.3} />
    </SceneShell>
  );
};

/* ===== S3: said yes — 6 months later 3,000 pieces still in the godown ===== */
export const S3Godown: React.FC<{ dur: number }> = ({ dur }) => {
  const haan = cue("s3", "haan");
  const chhe = cue("s3", "6");
  const godown = cue("s3", "godown");
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[godown]} push={0.02}>
        <MoneyRoom />
        <Pop at={chhe} style={{ position: "absolute", left: 0, right: 0, top: 300, display: "flex", justifyContent: "center", zIndex: 8 }}>
          <Chip size={32} bg={C.violet} color={C.white} border={LINE}>
            6 MAHINE BAAD
          </Chip>
        </Pop>
        <div style={{ position: "absolute", left: 70, top: 420, zIndex: 6 }}>
          <Pile n={12} cols={4} w={130} at={haan} />
        </div>
        <div style={{ position: "absolute", left: 70, top: 1060, zIndex: 9 }}>
          <Stamp at={godown} text="3,000 PIECE GODOWN MEIN" size={50} rotate={-5} color={C.red} />
        </div>
        <Place x={690} y={760} s={0.78} z={5}>
          <Person look={ROHIT} seed="r463" track={[{ at: -100, pose: "idle", mood: "happy" }, { at: chhe, pose: "sad", mood: "sad" }]} />
        </Place>
      </Camera>
      <Sfx at={haan - 2} name="swish" vol={0.35} />
      <Sfx at={chhe - 4} name="tick" vol={0.35} />
      <Sfx at={godown} name="stamp" vol={0.45} />
    </SceneShell>
  );
};

/* ===== S4: other way — 500 × ₹130 = ₹65,000, and you learn if it sells ===== */
const WayCard: React.FC<{ title: string; rows: { at: number; text: string }[]; total: { at: number; text: string; color: string }; dim?: boolean }> = ({ title, rows, total, dim }) => {
  const f = useCurrentFrame();
  return (
    <Panel style={{ width: 440, padding: "24px 28px 22px", display: "flex", flexDirection: "column", gap: 14, opacity: dim ? 0.7 : 1 }}>
      <div style={body(26, C.muted)}>{title}</div>
      {rows.map((r) => (
        <div key={r.text} style={{ ...big(48), opacity: ramp(f, r.at - 6, r.at + 2) }}>
          {r.text}
        </div>
      ))}
      <div style={{ borderTop: `5px solid ${LINE}`, paddingTop: 14, ...big(70, total.color), opacity: ramp(f, total.at - 6, total.at + 2) }}>{total.text}</div>
    </Panel>
  );
};

export const S4Trial: React.FC<{ dur: number }> = ({ dur }) => {
  const p500 = cue("s4", "500");
  const p130 = cue("s4", "₹130");
  const p65 = cue("s4", "₹65,000");
  const pata = cue("s4", "pata");
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[p65]} push={0.02}>
        <MoneyRoom />
        <div style={{ position: "absolute", left: 70, right: 70, top: 360, display: "flex", justifyContent: "space-between", zIndex: 6 }}>
          <WayCard dim title="TAREEKA 1" rows={[{ at: -10, text: "5,000 piece" }, { at: -10, text: "₹100 ka ek" }]} total={{ at: -10, text: "₹5,00,000", color: C.red }} />
          <WayCard title="TAREEKA 2 · TRIAL" rows={[{ at: p500, text: "500 piece" }, { at: p130, text: "₹130 ka ek" }]} total={{ at: p65, text: "₹65,000", color: C.green }} />
        </div>
        <Pop at={pata} style={{ position: "absolute", left: 0, right: 0, top: 860, display: "flex", justifyContent: "center", zIndex: 8 }}>
          <Think w={600}>
            <div style={big(50)}>
              Bikta hai ya nahi?
              <br />
              <span style={{ color: C.green }}>Pata chal gaya ✓</span>
            </div>
          </Think>
        </Pop>
      </Camera>
      <Sfx at={p500 - 4} name="tick" vol={0.35} />
      <Sfx at={p130 - 4} name="tick" vol={0.35} />
      <Sfx at={p65 - 4} name="ding" vol={0.4} />
      <Sfx at={pata - 4} name="pop" vol={0.4} />
    </SceneShell>
  );
};

/* ===== S5: three fixes ===== */
export const S5Fixes: React.FC<{ dur: number }> = ({ dur }) => (
  <FixBoard
    dur={dur}
    tag={TAG}
    mouth={sceneMouth("s5")}
    sub="Chhota shuru, bada baad mein"
    marks={[cue("s5", "pehle"), cue("s5", "plain packing"), cue("s5", "aur")]}
    fixes={["Pehle chhota trial order, thoda zyada rate", "Plain packing + sticker label se shuru", "Bikne ke baad bada order, achha rate"]}
  />
);

/* ===== S6: CTA ===== */
export const S6Cta: React.FC<{ dur: number }> = ({ dur }) => (
  <CtaScene
    dur={dur}
    tag={TAG}
    mouth={sceneMouth("s6")}
    keyword="MOQ"
    typeAt={cue("s6", "moq") - 8}
    giftAt={cue("s6", "script") - 8}
    giftTitle="Factory se baat karne ki Script"
    giftSub="free · chhota order kaise maangein"
    giftIcon={<GiftDoc text="MOQ" color={C.violet} />}
    nextAt={cue("s6", "kal")}
    nextNum="#47"
    nextLabel="KAL DOPAHAR 1 BAJE · AGLA CASE"
    next={
      <>
        <div style={big(52)}>Godown mein pada stock,</div>
        <div style={{ ...big(56, C.white), background: C.green, borderRadius: 16, padding: "8px 20px 0" }}>paisa kaise banega?</div>
      </>
    }
    followAt={cue("s6", "follow")}
  />
);
