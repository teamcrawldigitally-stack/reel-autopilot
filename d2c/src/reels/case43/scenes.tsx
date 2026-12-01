// CASE #43 SUPPLIER — cartoon look (29 Nov 2026).
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Person, ROHIT } from "../../components/Cartoon";
import { Camera } from "../../components/fx";
import { HookTitle, LINE, Place, makeMouth } from "../../components/format";
import { Chip, SceneShell, Sfx, clamp, inr } from "../../components/kit";
import { Bottle } from "../../components/props";
import { MoneyRoom } from "../../components/sets";
import { CtaScene, FixBoard, Folk, GiftDoc, MathCard, Panel, Pop, SwapTags, Think, big, body, ramp } from "../../components/toon";
import { Stamp } from "../../components/widgets";
import { C } from "../../theme";
import { T, cue } from "./timeline";

const sceneMouth = makeMouth(T);
const TAG = "CASE #43";

/** Supplier card: a person glyph with a FACTORY label. */
export const SupplierCard: React.FC<{ w?: number }> = ({ w = 300 }) => (
  <Panel style={{ width: w, padding: "22px 0 18px", display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
    <div style={body(w * 0.085, C.muted)}>SUPPLIER</div>
    <Folk s={w * 0.45} color="#9AD3BC" />
  </Panel>
);

/** Row of product bottles. */
export const Bottles: React.FC<{ n?: number; w?: number; gap?: number }> = ({ n = 4, w = 120, gap = 8 }) => (
  <div style={{ display: "flex", gap }}>
    {Array.from({ length: n }).map((_, i) => (
      <Bottle key={i} level={0.8} w={w} color={["#F5A25D", "#7FC8A9", "#F28C8C", "#9C8CF2"][i % 4]} label="OIL" />
    ))}
  </div>
);

/* ===== S1: hook ===== */
export const S1Hook: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const sawaal = cue("s1", "ek sawaal");
  const lakh = cue("s1", "₹2,40,000");
  const val = interpolate(f, [lakh - 4, lakh + 20], [0, 240000], { ...clamp });
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[lakh]} push={0.03}>
        <MoneyRoom />
        <HookTitle
          top={300}
          lines={[
            { text: "D2C founder ho?", at: -10, kind: "plain", size: 54, rot: 0 },
            { text: "Supplier se 1 sawaal,", at: -8, kind: "plain", size: 84, rot: -1 },
            { text: "₹2,40,000 bach gaye", at: -6, kind: "green", size: 80, rot: 2 },
          ]}
        />
        <div style={{ position: "absolute", left: 70, top: 690, zIndex: 6 }}>
          <SupplierCard w={300} />
        </div>
        <Pop at={sawaal} style={{ position: "absolute", left: 420, top: 700, zIndex: 8 }}>
          <Think w={420}>
            <div style={big(44)}>Rate kya hoga?</div>
          </Think>
        </Pop>
        <Pop at={lakh} style={{ position: "absolute", left: 60, top: 1110, zIndex: 8 }}>
          <Panel style={{ padding: "16px 28px 8px", display: "flex", alignItems: "baseline", gap: 16 }}>
            <div style={body(28, C.muted)}>SAAL KI BACHAT</div>
            <div style={big(70, C.green)}>₹{inr(val)}</div>
          </Panel>
        </Pop>
        <Place x={690} y={760} s={0.78} z={5}>
          <Person look={ROHIT} seed="r431" track={[{ at: -100, pose: "idle", mood: "neutral" }, { at: lakh, pose: "cheer", mood: "grin" }]} />
        </Place>
      </Camera>
      <Sfx at={1} name="whoosh" vol={0.4} />
      <Sfx at={sawaal - 4} name="pop" vol={0.4} />
      <Sfx at={lakh - 2} name="ding" vol={0.45} />
    </SceneShell>
  );
};

/* ===== S2: 1,000 bottles a month at ₹120, same rate all year ===== */
export const S2Monthly: React.FC<{ dur: number }> = ({ dur }) => {
  const hazaar = cue("s2", "1,000");
  const p120 = cue("s2", "₹120");
  const saal = cue("s2", "saal");
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[saal]} push={0.02}>
        <MoneyRoom />
        <Pop at={hazaar} style={{ position: "absolute", left: 80, top: 390, zIndex: 6 }}>
          <Bottles n={4} w={115} />
        </Pop>
        <Pop at={p120} style={{ position: "absolute", left: 90, top: 640, zIndex: 7 }}>
          <MathCard
            w={520}
            size={44}
            rows={[
              { at: hazaar, label: "Har mahine", value: "1,000" },
              { at: p120, label: "Ek bottle", value: "₹120" },
            ]}
          />
        </Pop>
        <Pop at={saal} style={{ position: "absolute", left: 90, top: 1000, zIndex: 8 }}>
          <Chip size={34} bg={C.white} color={LINE} border={LINE}>
            SAAL BHAR WAHI RATE
          </Chip>
        </Pop>
        <Place x={680} y={760} s={0.78} z={5}>
          <Person look={ROHIT} seed="r432" track={[{ at: -100, pose: "idle", mood: "neutral" }]} />
        </Place>
      </Camera>
      <Sfx at={hazaar - 4} name="pop" vol={0.4} />
      <Sfx at={p120 - 4} name="tick" vol={0.35} />
      <Sfx at={saal - 4} name="tick" vol={0.35} />
    </SceneShell>
  );
};

/* ===== S3: the question ===== */
export const S3Ask: React.FC<{ dur: number }> = ({ dur }) => {
  const poocha = cue("s3", "poocha");
  const rate = cue("s3", "rate");
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[rate]} push={0.02}>
        <MoneyRoom />
        <Pop at={poocha} style={{ position: "absolute", left: 80, top: 360, zIndex: 8 }}>
          <Think w={720}>
            <div style={big(46)}>
              <span style={{ color: C.violet }}>3 mahine</span> ka order pakka,
              <br />
              toh <span style={{ color: C.green }}>rate kya hoga?</span>
            </div>
          </Think>
        </Pop>
        <div style={{ position: "absolute", left: 700, top: 640, zIndex: 6 }}>
          <SupplierCard w={300} />
        </div>
        <Place x={150} y={760} s={0.8} z={5}>
          <Person look={ROHIT} seed="r433" track={[{ at: -100, pose: "wave", mood: "happy" }]} />
        </Place>
      </Camera>
      <Sfx at={poocha - 4} name="pop" vol={0.4} />
    </SceneShell>
  );
};

/* ===== S4: ₹100 → ₹20 less × 12,000 = ₹2,40,000 ===== */
export const S4Saving: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const p100 = cue("s4", "₹100");
  const p20 = cue("s4", "₹20");
  const n12 = cue("s4", "12,000");
  const tot = cue("s4", "₹2,40,000");
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[tot]} push={0.02}>
        <MoneyRoom />
        <div style={{ position: "absolute", left: 60, top: 380, zIndex: 6 }}>
          <SwapTags from="₹120" to="₹100" toColor="#BDECC9" p={ramp(f, p100 - 6, p100 + 8)} w={300} />
        </div>
        <div style={{ position: "absolute", left: 70, top: 720, zIndex: 7 }}>
          <MathCard
            w={940}
            rows={[
              { at: p20, label: "Har piece pe kam", value: "₹20", color: C.green },
              { at: n12, label: "Saal ke piece", value: "× 12,000" },
            ]}
            total={{ at: tot, label: "Saal ki bachat", value: "₹2,40,000", color: C.green }}
          />
        </div>
      </Camera>
      <Sfx at={p100 - 4} name="swish" vol={0.4} />
      <Sfx at={p20 - 4} name="tick" vol={0.35} />
      <Sfx at={n12 - 4} name="tick" vol={0.35} />
      <Sfx at={tot - 4} name="ding" vol={0.45} />
    </SceneShell>
  );
};

/* ===== S5: three fixes ===== */
export const S5Fixes: React.FC<{ dur: number }> = ({ dur }) => (
  <FixBoard
    dur={dur}
    tag={TAG}
    mouth={sceneMouth("s5")}
    sub="Rate maango, haq se"
    marks={[cue("s5", "supplier"), cue("s5", "2"), cue("s5", "jaldi payment")]}
    fixes={["Poore saal ka order batao, maal har mahine lo", "2 aur suppliers se rate lo", "Jaldi payment pe discount poocho"]}
  />
);

/* ===== S6: CTA ===== */
export const S6Cta: React.FC<{ dur: number }> = ({ dur }) => (
  <CtaScene
    dur={dur}
    tag={TAG}
    mouth={sceneMouth("s6")}
    keyword="SUPPLIER"
    typeAt={cue("s6", "supplier") - 8}
    giftAt={cue("s6", "10") - 8}
    giftTitle="Supplier se poochne ke 10 Sawaal"
    giftSub="free · rate kam karwane ke liye"
    giftIcon={<GiftDoc text="10?" color={C.green} />}
    nextAt={cue("s6", "kal")}
    nextNum="#44"
    nextLabel="KAL DOPAHAR 1 BAJE · AGLA CASE"
    next={
      <>
        <div style={big(52)}>Naya product,</div>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ ...big(56, C.white), background: C.violet, borderRadius: 16, padding: "8px 20px 0" }}>purane customers</div>
          <div style={big(52)}>ko pehle kyun?</div>
        </div>
      </>
    }
    followAt={cue("s6", "follow")}
  />
);
