// CASE #50 KHUD — cartoon look (29 Nov 2026).
import React from "react";
import { Parcel, Person, ROHIT } from "../../components/Cartoon";
import { Camera } from "../../components/fx";
import { HookTitle, LINE, Place, makeMouth } from "../../components/format";
import { Chip, SceneShell, Sfx } from "../../components/kit";
import { Doorstep, MoneyRoom } from "../../components/sets";
import { CtaScene, FixBoard, GiftDoc, Panel, Pop, ToonPhone, Verdict, big, body } from "../../components/toon";
import { Stamp } from "../../components/widgets";
import { C } from "../../theme";
import { T, cue } from "./timeline";

const sceneMouth = makeMouth(T);
const TAG = "CASE #50";

/** Squashed parcel with a dent. */
export const Squashed: React.FC<{ w?: number }> = ({ w = 280 }) => (
  <div style={{ position: "relative", transform: "rotate(-6deg) scaleY(0.82)", transformOrigin: "50% 100%" }}>
    <Parcel w={w} tag="ROHIT'S" />
    <svg width={w} height={w * 0.8} viewBox="0 0 280 220" style={{ position: "absolute", left: 0, top: 0 }}>
      <path d="M30 40 Q80 70 60 120" stroke={LINE} strokeWidth={7} fill="none" strokeLinecap="round" />
      <path d="M200 30 Q170 80 210 110" stroke={LINE} strokeWidth={7} fill="none" strokeLinecap="round" />
    </svg>
  </div>
);

/** Checklist row with ✓ / ✗. */
const Row: React.FC<{ ok: boolean; text: string; at: number }> = ({ ok, text, at }) => (
  <Pop at={at}>
    <Panel style={{ padding: "16px 24px 10px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20, minWidth: 560 }}>
      <div style={big(44)}>{text}</div>
      <Verdict ok={ok} text={ok ? "HAAN" : "NAHI"} size={28} />
    </Panel>
  </Pop>
);

/* ===== S1: hook ===== */
export const S1Hook: React.FC<{ dur: number }> = ({ dur }) => {
  const chaar = cue("s1", "4");
  const wapas = cue("s1", "wapas");
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[wapas]} push={0.03}>
        <MoneyRoom />
        <HookTitle
          top={300}
          lines={[
            { text: "D2C founder ho?", at: -10, kind: "plain", size: 54, rot: 0 },
            { text: "Apna hi product order kiya,", at: -8, kind: "plain", size: 64, rot: -1 },
            { text: "4 din baad samjha", at: -6, kind: "violet", size: 84, rot: 2 },
          ]}
        />
        <div style={{ position: "absolute", left: 80, top: 660, zIndex: 6 }}>
          <ToonPhone w={360} h={560}>
            <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16 }}>
              <div style={body(22, C.muted)}>rohitstore.in</div>
              <div style={{ width: 150, height: 150, borderRadius: "50%", background: C.green, border: `6px solid ${LINE}`, display: "flex", alignItems: "center", justifyContent: "center", ...big(90, C.white), paddingTop: 10, boxSizing: "border-box" }}>✓</div>
              <div style={big(40)}>Order placed</div>
            </div>
          </ToonPhone>
        </div>
        <Pop at={chaar} style={{ position: "absolute", left: 480, top: 1080, zIndex: 8 }}>
          <Chip size={34} bg={C.violet} color={C.white} border={LINE}>
            4 DIN BAAD
          </Chip>
        </Pop>
        <Place x={700} y={760} s={0.78} z={5}>
          <Person look={ROHIT} seed="r501" track={[{ at: -100, pose: "hold", mood: "happy" }, { at: wapas, pose: "shrug", mood: "shock" }]} />
        </Place>
      </Camera>
      <Sfx at={1} name="whoosh" vol={0.4} />
      <Sfx at={chaar - 4} name="pop" vol={0.4} />
    </SceneShell>
  );
};

/* ===== S2: ordered under another name, COD — no confirmation ===== */
export const S2Order: React.FC<{ dur: number }> = ({ dur }) => {
  const order = cue("s2", "order");
  const cod = cue("s2", "cod");
  const conf = cue("s2", "confirmation");
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[conf]} push={0.02}>
        <MoneyRoom />
        <div style={{ position: "absolute", left: 0, right: 0, top: 300, display: "flex", justifyContent: "center", zIndex: 8 }}>
          <Chip size={30} bg={C.white} color={LINE} border={LINE}>
            CUSTOMER BAN KE · DOOSRA NAAM
          </Chip>
        </div>
        <div style={{ position: "absolute", left: 80, top: 420, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 22, zIndex: 6 }}>
          <Row ok text="Website pe order" at={order} />
          <Row ok text="COD" at={cod} />
          <Row ok={false} text="Confirmation message" at={conf} />
        </div>
        <Place x={700} y={800} s={0.74} z={5}>
          <Person look={ROHIT} seed="r502" track={[{ at: -100, pose: "hold", mood: "neutral" }, { at: conf, pose: "shrug", mood: "sad" }]} />
        </Place>
      </Camera>
      <Sfx at={order - 4} name="check" vol={0.35} />
      <Sfx at={cod - 4} name="check" vol={0.35} />
      <Sfx at={conf - 2} name="error" vol={0.3} />
    </SceneShell>
  );
};

/* ===== S3: parcel after 4 days, squashed, nothing inside ===== */
export const S3Parcel: React.FC<{ dur: number }> = ({ dur }) => {
  const chaar = cue("s3", "4");
  const pichka = cue("s3", "pichka");
  const note = cue("s3", "note");
  const use = cue("s3", "use");
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[pichka]} push={0.02}>
        <Doorstep />
        <Pop at={chaar} style={{ position: "absolute", left: 0, right: 0, top: 300, display: "flex", justifyContent: "center", zIndex: 8 }}>
          <Chip size={32} bg={C.violet} color={C.white} border={LINE}>
            DELIVERY · 4 DIN
          </Chip>
        </Pop>
        <Pop at={pichka} style={{ position: "absolute", left: 620, top: 860, zIndex: 7 }}>
          <Squashed w={300} />
        </Pop>
        <div style={{ position: "absolute", left: 70, top: 410, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 20, zIndex: 8 }}>
          <Row ok={false} text="Dabba theek" at={pichka} />
          <Row ok={false} text="Thank you note" at={note} />
          <Row ok={false} text="Use karne ka tareeka" at={use} />
        </div>
      </Camera>
      <Sfx at={chaar - 4} name="pop" vol={0.35} />
      <Sfx at={pichka - 2} name="error" vol={0.3} />
      <Sfx at={note - 2} name="tick" vol={0.3} />
      <Sfx at={use - 2} name="tick" vol={0.3} />
    </SceneShell>
  );
};

/* ===== S4: good product, bad first experience → no second order ===== */
export const S4Why: React.FC<{ dur: number }> = ({ dur }) => {
  const product = cue("s4", "product");
  const pehla = cue("s4", "pehla experience");
  const doosra = cue("s4", "doosra order");
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[doosra]} push={0.02}>
        <MoneyRoom />
        <div style={{ position: "absolute", left: 80, right: 80, top: 400, display: "flex", justifyContent: "space-between", zIndex: 6 }}>
          <Pop at={product}>
            <Panel style={{ width: 420, padding: "26px 24px 18px", display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
              <div style={body(28, C.muted)}>PRODUCT</div>
              <div style={big(70, C.green)}>Achha ✓</div>
            </Panel>
          </Pop>
          <Pop at={pehla}>
            <Panel style={{ width: 420, padding: "26px 24px 18px", display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
              <div style={body(28, C.muted)}>PEHLA EXPERIENCE</div>
              <div style={big(70, C.red)}>Bura ✗</div>
            </Panel>
          </Pop>
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 800, display: "flex", justifyContent: "center", zIndex: 9 }}>
          <Stamp at={doosra} text="DOOSRA ORDER: NAHI" size={60} rotate={-4} color={C.red} />
        </div>
        <Place x={400} y={960} s={0.6} z={5}>
          <Person look={ROHIT} seed="r504" track={[{ at: -100, pose: "idle", mood: "neutral" }, { at: doosra, pose: "sad", mood: "sad" }]} />
        </Place>
      </Camera>
      <Sfx at={product - 4} name="pop" vol={0.35} />
      <Sfx at={pehla - 4} name="pop" vol={0.35} />
      <Sfx at={doosra} name="stamp" vol={0.45} />
    </SceneShell>
  );
};

/* ===== S5: three fixes ===== */
export const S5Fixes: React.FC<{ dur: number }> = ({ dur }) => (
  <FixBoard
    dur={dur}
    tag={TAG}
    mouth={sceneMouth("s5")}
    sub="Pehla order = asli test"
    marks={[cue("s5", "khud"), cue("s5", "order", 2), cue("s5", "aur")]}
    fixes={["Har mahine khud order karo", "Order hote hi WhatsApp confirmation", "Dabbe mein thank you card + use ka tareeka"]}
  />
);

/* ===== S6: CTA ===== */
export const S6Cta: React.FC<{ dur: number }> = ({ dur }) => (
  <CtaScene
    dur={dur}
    tag={TAG}
    mouth={sceneMouth("s6")}
    keyword="KHUD"
    typeAt={cue("s6", "khud") - 8}
    giftAt={cue("s6", "list") - 8}
    giftTitle="Apna Order Check · 10 Point List"
    giftSub="free · customer ban ke kya dekhna hai"
    giftIcon={<GiftDoc text="10" color={C.green} />}
    nextAt={cue("s6", "kal")}
    nextNum="#51"
    nextLabel="KAL DOPAHAR 1 BAJE · AGLA CASE"
    next={
      <>
        <div style={big(52)}>Ek customer 10 naye customer</div>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={big(52)}>kaise laaya,</div>
          <div style={{ ...big(56, C.white), background: C.green, borderRadius: 16, padding: "8px 20px 0" }}>ad ke bina?</div>
        </div>
      </>
    }
    followAt={cue("s6", "follow")}
  />
);
