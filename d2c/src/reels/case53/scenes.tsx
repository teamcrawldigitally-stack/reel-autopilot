// CASE #53 HISAAB — cartoon look (29 Nov 2026).
import React from "react";
import { Person, ROHIT } from "../../components/Cartoon";
import { Camera } from "../../components/fx";
import { HookTitle, LINE, Place, makeMouth } from "../../components/format";
import { Chip, SceneShell, Sfx } from "../../components/kit";
import { MoneyRoom } from "../../components/sets";
import { CtaScene, FixBoard, Folk, GiftDoc, MathCard, Panel, Pop, StackBar, big, body } from "../../components/toon";
import { Stamp } from "../../components/widgets";
import { C } from "../../theme";
import { T, cue } from "./timeline";

const sceneMouth = makeMouth(T);
const TAG = "CASE #53";
const ORANGE = "#F5A25D";

/** Where ₹10 lakh went. */
export const WhereBar: React.FC<{ at?: number; w?: number }> = ({ at = -10, w = 920 }) => (
  <StackBar
    w={w}
    h={110}
    total="₹10 LAKH KI SALE · KAHAN GAYI"
    segs={[
      { label: "Maal", amount: "₹3.5L", frac: 0.35, color: C.lavender, at },
      { label: "Ads", amount: "₹3L", frac: 0.3, color: C.violet, at: at + 2 },
      { label: "Shipping + RTO", amount: "₹2L", frac: 0.2, color: ORANGE, at: at + 4 },
      { label: "Packing, fees, salary", amount: "₹1.1L", frac: 0.11, color: "#B9B3CC", at: at + 6 },
      { label: "Haath mein", amount: "₹40k", frac: 0.04, color: C.green, at: at + 8 },
    ]}
  />
);

/* ===== S1: hook ===== */
export const S1Hook: React.FC<{ dur: number }> = ({ dur }) => {
  const baaki = cue("s1", "baaki");
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[baaki]} push={0.03}>
        <MoneyRoom />
        <HookTitle
          top={300}
          lines={[
            { text: "D2C brand ke haath mein kitna?", at: -10, kind: "plain", size: 54, rot: 0 },
            { text: "₹10 lakh ki sale ki,", at: -8, kind: "plain", size: 86, rot: -1 },
            { text: "haath mein ₹40,000", at: -6, kind: "red", size: 84, rot: 2 },
          ]}
        />
        <div style={{ position: "absolute", left: 70, top: 610, zIndex: 6 }}>
          <WhereBar at={-10} w={920} />
        </div>
      </Camera>
      <Sfx at={1} name="whoosh" vol={0.4} />
      <Sfx at={baaki - 4} name="pop" vol={0.35} />
    </SceneShell>
  );
};

/* ===== S2: happy with ₹10 lakh sales, then the CA shows the hisaab ===== */
export const S2Happy: React.FC<{ dur: number }> = ({ dur }) => {
  const sale = cue("s2", "₹10 lakh");
  const ca = cue("s2", "ca");
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[ca]} push={0.02}>
        <MoneyRoom />
        <Pop at={sale} style={{ position: "absolute", left: 80, top: 380, zIndex: 6 }}>
          <Panel style={{ padding: "22px 30px 14px", display: "flex", flexDirection: "column", gap: 6 }}>
            <div style={body(28, C.muted)}>MAHINE KI SALE</div>
            <div style={big(110, C.green)}>₹10,00,000</div>
          </Panel>
        </Pop>
        <Pop at={ca} style={{ position: "absolute", left: 600, top: 700, zIndex: 7 }}>
          <Panel style={{ width: 380, padding: "20px 0 16px", display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
            <Folk s={120} color="#9AD3BC" />
            <Chip size={30} bg={C.violet} color={C.white} border={LINE}>
              CA KA HISAAB
            </Chip>
          </Panel>
        </Pop>
        <Place x={120} y={760} s={0.8} z={5}>
          <Person look={ROHIT} seed="r532" track={[{ at: -100, pose: "cheer", mood: "grin" }, { at: ca + 6, pose: "idle", mood: "neutral" }]} />
        </Place>
      </Camera>
      <Sfx at={sale - 4} name="ding" vol={0.4} />
      <Sfx at={ca - 4} name="pop" vol={0.4} />
    </SceneShell>
  );
};

/* ===== S3: maal ₹3.5L, ads ₹3L, shipping + RTO ₹2L ===== */
export const S3Costs: React.FC<{ dur: number }> = ({ dur }) => {
  const maal = cue("s3", "₹3.5 lakh");
  const ads = cue("s3", "₹3 lakh");
  const ship = cue("s3", "₹2 lakh");
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[ship]} push={0.02}>
        <MoneyRoom />
        <div style={{ position: "absolute", left: 70, top: 380, zIndex: 6 }}>
          <MathCard
            w={940}
            title="CA KA HISAAB · SALE ₹10,00,000"
            rows={[
              { at: maal, label: "Maal", value: "₹3,50,000", color: C.red },
              { at: ads, label: "Ads", value: "₹3,00,000", color: C.red },
              { at: ship, label: "Shipping + RTO", value: "₹2,00,000", color: C.red },
            ]}
          />
        </div>
        <Place x={380} y={940} s={0.62} z={5}>
          <Person look={ROHIT} seed="r533" track={[{ at: -100, pose: "idle", mood: "neutral" }, { at: ship, pose: "shrug", mood: "shock" }]} />
        </Place>
      </Camera>
      <Sfx at={maal - 4} name="tick" vol={0.35} />
      <Sfx at={ads - 4} name="tick" vol={0.35} />
      <Sfx at={ship - 4} name="tick" vol={0.35} />
    </SceneShell>
  );
};

/* ===== S4: packing/fees/salary ₹1.1L → ₹40,000 left, 4% ===== */
export const S4Left: React.FC<{ dur: number }> = ({ dur }) => {
  const rest = cue("s4", "₹1.1 lakh");
  const left = cue("s4", "₹40,000");
  const pct = cue("s4", "4%");
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[left, pct]} push={0.02}>
        <MoneyRoom />
        <div style={{ position: "absolute", left: 70, top: 330, zIndex: 6 }}>
          <MathCard
            w={940}
            size={44}
            title="CA KA HISAAB · SALE ₹10,00,000"
            rows={[
              { at: -10, label: "Maal", value: "₹3,50,000", color: C.red },
              { at: -10, label: "Ads", value: "₹3,00,000", color: C.red },
              { at: -10, label: "Shipping + RTO", value: "₹2,00,000", color: C.red },
              { at: rest, label: "Packing, fees, salary", value: "₹1,10,000", color: C.red },
            ]}
            total={{ at: left, label: "Haath mein", value: "₹40,000", color: C.green }}
          />
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 1080, display: "flex", justifyContent: "center", zIndex: 9 }}>
          <Stamp at={pct} text="SALE KA SIRF 4%" size={62} rotate={-4} color={C.red} />
        </div>
      </Camera>
      <Sfx at={rest - 4} name="tick" vol={0.35} />
      <Sfx at={left - 4} name="error" vol={0.3} />
      <Sfx at={pct} name="stamp" vol={0.45} />
    </SceneShell>
  );
};

/* ===== S5: three fixes ===== */
export const S5Fixes: React.FC<{ dur: number }> = ({ dur }) => (
  <FixBoard
    dur={dur}
    tag={TAG}
    mouth={sceneMouth("s5")}
    sub="Sale nahi, profit gino"
    marks={[cue("s5", "sale"), cue("s5", "sabse"), cue("s5", "aur")]}
    fixes={["Har hafte profit gino", "Sabse bade 3 kharchon ka target", "RTO kam: COD order pe confirm call"]}
  />
);

/* ===== S6: CTA ===== */
export const S6Cta: React.FC<{ dur: number }> = ({ dur }) => (
  <CtaScene
    dur={dur}
    tag={TAG}
    mouth={sceneMouth("s6")}
    keyword="HISAAB"
    typeAt={cue("s6", "hisaab") - 8}
    giftAt={cue("s6", "profit sheet") - 8}
    giftTitle="Mahine ki Profit Sheet"
    giftSub="free · sale se haath mein kitna"
    giftIcon={<GiftDoc text="₹" color={C.green} />}
    nextAt={cue("s6", "kal")}
    nextNum="#54"
    nextLabel="KAL DOPAHAR 1 BAJE · AGLA CASE"
    next={
      <>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={big(52)}>Product wahi,</div>
          <div style={{ ...big(56, C.white), background: C.violet, borderRadius: 16, padding: "8px 20px 0" }}>sirf naam badla,</div>
        </div>
        <div style={big(52)}>sale 3 guna kaise?</div>
      </>
    }
    followAt={cue("s6", "follow")}
  />
);
