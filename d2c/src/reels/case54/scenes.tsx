// CASE #54 BADLO — cartoon look (29 Nov 2026).
import React from "react";
import { useCurrentFrame } from "remotion";
import { Person, ROHIT } from "../../components/Cartoon";
import { Camera } from "../../components/fx";
import { HookTitle, LINE, Place, makeMouth } from "../../components/format";
import { Chip, SceneShell, Sfx } from "../../components/kit";
import { Bottle } from "../../components/props";
import { MoneyRoom } from "../../components/sets";
import { Arrow, CtaScene, FixBoard, Folk, GiftDoc, MaanLo, Panel, Pop, Think, big, body, ramp } from "../../components/toon";
import { C } from "../../theme";
import { T, cue } from "./timeline";

const sceneMouth = makeMouth(T);
const TAG = "CASE #54";

/** Product card: bottle + name (+ optional photo lines). */
export const ProductCard: React.FC<{ name: string; w?: number; dim?: boolean; lines?: { text: string; at: number }[] }> = ({ name, w = 380, dim, lines }) => {
  const f = useCurrentFrame();
  return (
    <Panel style={{ width: w, padding: "20px 18px 18px", display: "flex", flexDirection: "column", alignItems: "center", gap: 10, opacity: dim ? 0.75 : 1 }}>
      <Bottle level={0.8} w={w * 0.36} color="#F5A25D" label="" />
      <div style={{ ...big(w * 0.11, dim ? C.muted : LINE), textAlign: "center", whiteSpace: "normal" }}>{name}</div>
      {lines?.map((l) => (
        <div key={l.text} style={{ opacity: ramp(f, l.at - 6, l.at + 2), background: "#D9F5E3", borderRadius: 12, padding: "6px 14px 2px", ...big(w * 0.075, C.green) }}>
          {l.text} ✓
        </div>
      ))}
    </Panel>
  );
};

/** 100 dots, first `lit` green. */
const Hundred: React.FC<{ lit: number; w?: number }> = ({ lit, w = 330 }) => {
  const s = w / 10;
  return (
    <div style={{ display: "grid", gridTemplateColumns: `repeat(10, ${s}px)`, rowGap: 6 }}>
      {Array.from({ length: 100 }).map((_, i) => (
        <div key={i} style={{ width: s * 0.72, height: s * 0.72, borderRadius: "50%", background: i < lit ? C.green : C.lavenderSoft, border: `2px solid ${LINE}`, boxSizing: "border-box", transform: `scale(${i < lit ? 1.25 : 1})` }} />
      ))}
    </div>
  );
};

/* ===== S1: hook ===== */
export const S1Hook: React.FC<{ dur: number }> = ({ dur }) => {
  const naam = cue("s1", "naam", 2);
  const teen = cue("s1", "3");
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[teen]} push={0.03}>
        <MoneyRoom />
        <HookTitle
          top={300}
          lines={[
            { text: "Naam samajh aata hai?", at: -10, kind: "plain", size: 54, rot: 0 },
            { text: "Product wahi, naam badla,", at: -8, kind: "plain", size: 66, rot: -1 },
            { text: "sale 3 guna", at: -6, kind: "green", size: 104, rot: 2 },
          ]}
        />
        <div style={{ position: "absolute", left: 60, top: 660, display: "flex", alignItems: "center", gap: 14, zIndex: 6 }}>
          <ProductCard name="RX-15" w={360} dim />
          <Pop at={naam}>
            <Arrow w={100} />
          </Pop>
          <Pop at={naam + 4}>
            <ProductCard name="Dark Spot Serum" w={380} />
          </Pop>
        </div>
      </Camera>
      <Sfx at={1} name="whoosh" vol={0.4} />
      <Sfx at={naam - 2} name="swish" vol={0.4} />
      <Sfx at={teen - 4} name="ding" vol={0.4} />
    </SceneShell>
  );
};

/* ===== S2: old name RX-15 — nobody gets what it does ===== */
export const S2Old: React.FC<{ dur: number }> = ({ dur }) => {
  const rx = cue("s2", "rx-15");
  const samajh = cue("s2", "samajh");
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[samajh]} push={0.02}>
        <MoneyRoom />
        <Pop at={rx} style={{ position: "absolute", left: 90, top: 420, zIndex: 6 }}>
          <ProductCard name="RX-15" w={380} />
        </Pop>
        <Pop at={samajh} style={{ position: "absolute", left: 520, top: 400, zIndex: 8 }}>
          <Think w={460} right>
            <div style={big(50)}>
              Ye karta
              <br />
              <span style={{ color: C.red }}>kya hai?</span>
            </div>
          </Think>
        </Pop>
        <div style={{ position: "absolute", left: 560, top: 720, display: "flex", gap: 30, zIndex: 6 }}>
          {[0, 1, 2].map((i) => (
            <Pop key={i} at={samajh + i * 3}>
              <Folk s={110} color={["#F2C79B", "#C98E5A", "#E7B38B"][i]} />
            </Pop>
          ))}
        </div>
      </Camera>
      <Sfx at={rx - 4} name="pop" vol={0.4} />
      <Sfx at={samajh - 4} name="pop" vol={0.4} />
    </SceneShell>
  );
};

/* ===== S3: new name + one clear line on the photo ===== */
export const S3New: React.FC<{ dur: number }> = ({ dur }) => {
  const naam = cue("s3", "dark spot serum");
  const kiske = cue("s3", "kiske");
  const kaise = cue("s3", "kaise");
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[naam]} push={0.02}>
        <MoneyRoom />
        <Pop at={naam} style={{ position: "absolute", left: 90, top: 380, zIndex: 6 }}>
          <ProductCard name="Dark Spot Serum" w={460} lines={[{ text: "Kiske liye", at: kiske }, { text: "Kaise lagana", at: kaise }]} />
        </Pop>
        <Place x={640} y={780} s={0.76} z={5}>
          <Person look={ROHIT} seed="r543" track={[{ at: -100, pose: "hold", mood: "happy" }, { at: kaise, pose: "cheer", mood: "grin" }]} />
        </Place>
      </Camera>
      <Sfx at={naam - 4} name="whoosh" vol={0.4} />
      <Sfx at={kiske - 4} name="check" vol={0.35} />
      <Sfx at={kaise - 4} name="check" vol={0.35} />
    </SceneShell>
  );
};

/* ===== S4: 1 in 100 → 3 in 100 ===== */
export const S4Rate: React.FC<{ dur: number }> = ({ dur }) => {
  const maan = cue("s4", "maan");
  const ek = cue("s4", "khareedta");
  const ab = cue("s4", "ab");
  const samajh = cue("s4", "samajh");
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[ab]} push={0.02}>
        <MoneyRoom />
        <MaanLo at={maan} />
        <div style={{ position: "absolute", left: 70, right: 70, top: 400, display: "flex", justifyContent: "space-between", zIndex: 6 }}>
          <Pop at={ek}>
            <Panel style={{ width: 440, padding: "22px 26px 22px", display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
              <div style={body(28, C.muted)}>PEHLE · RX-15</div>
              <Hundred lit={1} />
              <div style={big(56)}>100 mein 1</div>
            </Panel>
          </Pop>
          <Pop at={ab}>
            <Panel style={{ width: 440, padding: "22px 26px 22px", display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
              <div style={body(28, C.muted)}>AB · DARK SPOT SERUM</div>
              <Hundred lit={3} />
              <div style={big(56, C.green)}>100 mein 3</div>
            </Panel>
          </Pop>
        </div>
        <Pop at={samajh} style={{ position: "absolute", left: 0, right: 0, top: 1000, display: "flex", justifyContent: "center", zIndex: 8 }}>
          <Chip size={38} bg={C.violet} color={C.white} border={LINE}>
            PRODUCT WAHI · BAS SAMAJH AA GAYA
          </Chip>
        </Pop>
      </Camera>
      <Sfx at={ek - 4} name="pop" vol={0.35} />
      <Sfx at={ab - 4} name="ding" vol={0.4} />
      <Sfx at={samajh - 4} name="pop" vol={0.35} />
    </SceneShell>
  );
};

/* ===== S5: three fixes ===== */
export const S5Fixes: React.FC<{ dur: number }> = ({ dur }) => (
  <FixBoard
    dur={dur}
    tag={TAG}
    mouth={sceneMouth("s5")}
    sub="Naam se samajh aaye"
    marks={[cue("s5", "naam"), cue("s5", "photo"), cue("s5", "aur")]}
    fixes={["Naam mein kaam batao, code nahi", "Photo pe 1 line: kiske liye hai", "Customer ke shabd, reviews se"]}
  />
);

/* ===== S6: CTA ===== */
export const S6Cta: React.FC<{ dur: number }> = ({ dur }) => (
  <CtaScene
    dur={dur}
    tag={TAG}
    mouth={sceneMouth("s6")}
    keyword="BADLO"
    typeAt={cue("s6", "badlo") - 8}
    giftAt={cue("s6", "checklist") - 8}
    giftTitle="Naam + Photo Line Checklist"
    giftSub="free · product page ke liye"
    giftIcon={<GiftDoc text="ABC" color={C.violet} />}
    nextAt={cue("s6", "kal")}
    nextNum="#55"
    nextLabel="KAL DOPAHAR 1 BAJE · AGLA CASE"
    next={
      <>
        <div style={big(52)}>Ek customer ki shikayat se,</div>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={big(52)}>agla</div>
          <div style={{ ...big(56, C.white), background: C.green, borderRadius: 16, padding: "8px 20px 0" }}>best seller</div>
          <div style={big(52)}>kaise?</div>
        </div>
      </>
    }
    followAt={cue("s6", "follow")}
  />
);
