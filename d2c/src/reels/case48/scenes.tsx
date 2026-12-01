// CASE #48 DOUBLE — cartoon look (29 Nov 2026).
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Burst, Confetti, Person, ROHIT } from "../../components/Cartoon";
import { Camera } from "../../components/fx";
import { HookTitle, LINE, Place, makeMouth } from "../../components/format";
import { Chip, SceneShell, Sfx, clamp, inr } from "../../components/kit";
import { MoneyRoom } from "../../components/sets";
import { CtaScene, FixBoard, GiftDoc, MaanLo, MathCard, Panel, Pop, big, body } from "../../components/toon";
import { Stamp } from "../../components/widgets";
import { C } from "../../theme";
import { T, cue } from "./timeline";

const sceneMouth = makeMouth(T);
const TAG = "CASE #48";

/** "Pehle → Sale" compare row. */
export const Compare: React.FC<{ label: string; from: string; to: string; up: boolean; color: string; w?: number }> = ({ label, from, to, up, color, w = 600 }) => (
  <Panel style={{ width: w, padding: "18px 26px 12px", display: "flex", flexDirection: "column", gap: 6 }}>
    <div style={body(26, C.muted)}>{label}</div>
    <div style={{ display: "flex", alignItems: "baseline", gap: 16 }}>
      <div style={big(50, C.muted)}>{from}</div>
      <div style={big(50)}>→</div>
      <div style={big(68, color)}>
        {to} {up ? "↑" : "↓"}
      </div>
    </div>
  </Panel>
);

/* ===== S1: hook ===== */
export const S1Hook: React.FC<{ dur: number }> = ({ dur }) => {
  const profit = cue("s1", "profit");
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[profit]} push={0.03}>
        <MoneyRoom />
        <HookTitle
          top={300}
          lines={[
            { text: "D2C founders, sale se pehle ruko", at: -10, kind: "plain", size: 54, rot: 0 },
            { text: "Orders double ho gaye,", at: -8, kind: "plain", size: 74, rot: -1 },
            { text: "profit aadha ho gaya", at: -6, kind: "red", size: 84, rot: 2 },
          ]}
        />
        <div style={{ position: "absolute", left: 60, top: 680, display: "flex", flexDirection: "column", gap: 26, zIndex: 6 }}>
          <Pop at={-4}>
            <Compare label="ORDERS" from="100" to="200" up color={C.green} w={580} />
          </Pop>
          <Pop at={profit}>
            <Compare label="PROFIT" from="₹40k" to="₹20k" up={false} color={C.red} w={580} />
          </Pop>
        </div>
        <Place x={700} y={760} s={0.78} z={5}>
          <Person look={ROHIT} seed="r481" track={[{ at: -100, pose: "cheer", mood: "grin" }, { at: profit, pose: "shrug", mood: "shock" }]} />
        </Place>
      </Camera>
      <Sfx at={1} name="whoosh" vol={0.4} />
      <Sfx at={profit - 4} name="error" vol={0.3} />
    </SceneShell>
  );
};

/* ===== S2: 30% off sale, orders 100 → 200, party ===== */
export const S2Sale: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const sale = cue("s2", "sale");
  const sau = cue("s2", "100");
  const doSau = cue("s2", "200");
  const party = cue("s2", "party");
  const n = Math.round(interpolate(f, [doSau - 6, doSau + 14], [100, 200], clamp));
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[doSau]} push={0.02}>
        <MoneyRoom />
        <Burst at={sale} text="SALE · 30% OFF" size={74} rot={-5} style={{ left: 120, top: 360, zIndex: 8 }} />
        <Pop at={sau} style={{ position: "absolute", left: 90, top: 620, zIndex: 7 }}>
          <Panel style={{ padding: "22px 34px 14px", display: "flex", flexDirection: "column", gap: 6 }}>
            <div style={body(28, C.muted)}>ORDERS</div>
            <div style={big(130, f >= doSau - 2 ? C.green : LINE)}>{n}</div>
          </Panel>
        </Pop>
        <Confetti at={party} x={760} y={820} />
        <Place x={640} y={760} s={0.8} z={5}>
          <Person look={ROHIT} seed="r482" track={[{ at: -100, pose: "idle", mood: "happy" }, { at: doSau, pose: "cheer", mood: "grin" }]} />
        </Place>
      </Camera>
      <Sfx at={sale - 2} name="pop" vol={0.45} />
      <Sfx at={doSau - 6} name="tick" vol={0.35} />
      <Sfx at={party} name="ding" vol={0.4} />
    </SceneShell>
  );
};

/* ===== S3: before — ₹1,000 product, ₹600 cost, ₹400 × 100 = ₹40,000 ===== */
export const S3Before: React.FC<{ dur: number }> = ({ dur }) => {
  const maan = cue("s3", "maan");
  const c600 = cue("s3", "₹600");
  const p400 = cue("s3", "₹400");
  const n100 = cue("s3", "100");
  const tot = cue("s3", "₹40,000");
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[tot]} push={0.02}>
        <MoneyRoom />
        <MaanLo at={maan} />
        <div style={{ position: "absolute", left: 70, top: 400, zIndex: 6 }}>
          <MathCard
            w={940}
            title="PEHLE · ₹1,000 KA PRODUCT"
            rows={[
              { at: c600, label: "Saara kharcha", value: "₹600" },
              { at: p400, label: "Har order pe bacha", value: "₹400", color: C.green },
              { at: n100, label: "Orders", value: "× 100" },
            ]}
            total={{ at: tot, label: "Profit", value: "₹40,000", color: C.green }}
          />
        </div>
        <Place x={380} y={980} s={0.6} z={5}>
          <Person look={ROHIT} seed="r483" track={[{ at: -100, pose: "idle", mood: "neutral" }, { at: tot, pose: "idle", mood: "happy" }]} />
        </Place>
      </Camera>
      <Sfx at={c600 - 4} name="tick" vol={0.35} />
      <Sfx at={p400 - 4} name="tick" vol={0.35} />
      <Sfx at={n100 - 4} name="tick" vol={0.35} />
      <Sfx at={tot - 4} name="ding" vol={0.4} />
    </SceneShell>
  );
};

/* ===== S4: sale — ₹700, ₹100 left × 200 = ₹20,000 ===== */
export const S4Sale: React.FC<{ dur: number }> = ({ dur }) => {
  const p700 = cue("s4", "₹700");
  const p100 = cue("s4", "₹100");
  const n200 = cue("s4", "200");
  const tot = cue("s4", "₹20,000");
  const kaam = cue("s4", "kaam");
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[tot, kaam]} push={0.02}>
        <MoneyRoom />
        <div style={{ position: "absolute", left: 0, right: 0, top: 300, display: "flex", justifyContent: "center", zIndex: 8 }}>
          <Chip size={30} bg={C.white} color={C.muted} border={LINE}>
            PEHLE · ₹40,000
          </Chip>
        </div>
        <div style={{ position: "absolute", left: 70, top: 400, zIndex: 6 }}>
          <MathCard
            w={940}
            title="SALE · 30% OFF"
            rows={[
              { at: p700, label: "Price", value: "₹700" },
              { at: p100, label: "Har order pe bacha", value: "₹100", color: C.red },
              { at: n200, label: "Orders", value: "× 200", color: C.green },
            ]}
            total={{ at: tot, label: "Profit", value: "₹20,000", color: C.red }}
          />
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 1060, display: "flex", justifyContent: "center", zIndex: 9 }}>
          <Stamp at={kaam} text="KAAM DOUBLE · PROFIT AADHA" size={42} rotate={-4} color={C.red} />
        </div>
      </Camera>
      <Sfx at={p700 - 4} name="tick" vol={0.35} />
      <Sfx at={p100 - 4} name="tick" vol={0.35} />
      <Sfx at={n200 - 4} name="tick" vol={0.35} />
      <Sfx at={tot - 4} name="error" vol={0.3} />
      <Sfx at={kaam} name="stamp" vol={0.45} />
    </SceneShell>
  );
};

/* ===== S5: three fixes ===== */
export const S5Fixes: React.FC<{ dur: number }> = ({ dur }) => (
  <FixBoard
    dur={dur}
    tag={TAG}
    mouth={sceneMouth("s5")}
    sub="Sale ho, par profit bache"
    marks={[cue("s5", "discount"), cue("s5", "discount", 2), cue("s5", "aur")]}
    fixes={["Discount se pehle profit per order gino", "Utna off do ki bache: 15% off pe ₹250", "Seedhe off ki jagah combo ya free gift"]}
  />
);

/* ===== S6: CTA ===== */
export const S6Cta: React.FC<{ dur: number }> = ({ dur }) => (
  <CtaScene
    dur={dur}
    tag={TAG}
    mouth={sceneMouth("s6")}
    keyword="DOUBLE"
    typeAt={cue("s6", "double") - 8}
    giftAt={cue("s6", "calculator") - 8}
    giftTitle="Discount Calculator"
    giftSub="free · kitna off, kitna bachega"
    giftIcon={<GiftDoc text="%" color={C.red} />}
    nextAt={cue("s6", "kal")}
    nextNum="#49"
    nextLabel="KAL DOPAHAR 1 BAJE · AGLA CASE"
    next={
      <>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={big(52)}>Customer ne</div>
          <div style={{ ...big(56, C.white), background: C.red, borderRadius: 16, padding: "8px 20px 0" }}>1 star diya,</div>
        </div>
        <div style={big(52)}>usi se 20 naye order?</div>
      </>
    }
    followAt={cue("s6", "follow")}
  />
);
