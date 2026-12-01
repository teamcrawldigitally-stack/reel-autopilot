// CASE #55 SHIKAYAT — cartoon look (29 Nov 2026).
import React from "react";
import { useCurrentFrame } from "remotion";
import { Person, PRIYA, ROHIT } from "../../components/Cartoon";
import { Camera } from "../../components/fx";
import { HookTitle, LINE, Place, makeMouth } from "../../components/format";
import { Chip, SceneShell, Sfx } from "../../components/kit";
import { Bottle } from "../../components/props";
import { MoneyRoom } from "../../components/sets";
import { Arrow, CtaScene, FixBoard, GiftDoc, Panel, Pop, PriceTag, big, body, ramp } from "../../components/toon";
import { Stamp } from "../../components/widgets";
import { C } from "../../theme";
import { T, cue } from "./timeline";

const sceneMouth = makeMouth(T);
const TAG = "CASE #55";

/** Review note with wrapping text. */
export const Note: React.FC<{ text: React.ReactNode; w?: number; name?: string; stars?: number }> = ({ text, w = 560, name = "Priya K.", stars = 4 }) => (
  <Panel style={{ width: w, padding: "20px 26px 18px", display: "flex", flexDirection: "column", gap: 10 }}>
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <div style={big(34)}>{name}</div>
      <div style={{ ...big(34, "#E0A800") }}>{"★".repeat(stars)}<span style={{ color: C.lavenderSoft }}>{"★".repeat(5 - stars)}</span></div>
    </div>
    <div style={{ fontFamily: "Poppins", fontWeight: 700, fontSize: w * 0.07, lineHeight: 1.2, color: LINE }}>{text}</div>
  </Panel>
);

/** Small travel bottle with a 15ml tag. */
export const Travel: React.FC<{ w?: number }> = ({ w = 120 }) => (
  <div style={{ position: "relative" }}>
    <Bottle level={0.85} w={w} color="#7FC8A9" label="15ml" />
  </div>
);

/* ===== S1: hook ===== */
export const S1Hook: React.FC<{ dur: number }> = ({ dur }) => {
  const best = cue("s1", "best seller");
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[best]} push={0.03}>
        <MoneyRoom />
        <HookTitle
          top={300}
          lines={[
            { text: "D2C founder ho?", at: -10, kind: "plain", size: 54, rot: 0 },
            { text: "1 shikayat padhi,", at: -8, kind: "plain", size: 90, rot: -1 },
            { text: "agla best seller mila", at: -6, kind: "green", size: 78, rot: 2 },
          ]}
        />
        <div style={{ position: "absolute", left: 60, top: 690, zIndex: 6, transform: "rotate(-3deg)" }}>
          <Note text={<>Bottle bahut badi, <span style={{ color: C.red }}>bag mein nahi jaati</span></>} w={500} />
        </div>
        <Pop at={best - 6} style={{ position: "absolute", left: 600, top: 990, zIndex: 6 }}>
          <Arrow w={90} rot={-20} />
        </Pop>
        <Pop at={best} style={{ position: "absolute", left: 720, top: 820, zIndex: 7, display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
          <Travel w={150} />
          <Chip size={30} bg={C.green} border={LINE}>
            BEST SELLER
          </Chip>
        </Pop>
      </Camera>
      <Sfx at={1} name="whoosh" vol={0.4} />
      <Sfx at={best - 4} name="ding" vol={0.45} />
    </SceneShell>
  );
};

/* ===== S2: Priya — good serum, bottle too big ===== */
export const S2Priya: React.FC<{ dur: number }> = ({ dur }) => {
  const likha = cue("s2", "likha");
  const bottle = cue("s2", "bottle");
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[bottle]} push={0.02}>
        <MoneyRoom />
        <Pop at={likha} style={{ position: "absolute", left: 460, top: 380, zIndex: 8 }}>
          <Note text={<>Serum achha hai, par <span style={{ color: C.red }}>bottle bahut badi</span>, bag mein nahi jaati.</>} w={540} />
        </Pop>
        <Pop at={bottle} style={{ position: "absolute", left: 600, top: 840, zIndex: 6 }}>
          <Bottle level={0.7} w={190} color="#F5A25D" label="100ml" />
        </Pop>
        <Place x={110} y={760} s={0.8} z={5}>
          <Person look={PRIYA} seed="p552" track={[{ at: -100, pose: "hold", mood: "neutral" }, { at: bottle, pose: "shrug", mood: "sad" }]} />
        </Place>
      </Camera>
      <Sfx at={likha - 4} name="pop" vol={0.4} />
      <Sfx at={bottle - 4} name="tick" vol={0.35} />
    </SceneShell>
  );
};

/* ===== S3: 30 reviews said the same ===== */
export const S3Thirty: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const reviews = cue("s3", "reviews");
  const tees = cue("s3", "30");
  const chhota = cue("s3", "chhota pack");
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[tees, chhota]} push={0.02}>
        <MoneyRoom />
        <div style={{ position: "absolute", left: 70, top: 330, display: "grid", gridTemplateColumns: "repeat(5, 176px)", gap: 14, zIndex: 6 }}>
          {Array.from({ length: 30 }).map((_, i) => {
            const at = reviews + (i * (tees - reviews)) / 29;
            const p = ramp(f, at - 3, at + 3);
            const hot = f >= tees - 2;
            return (
              <div key={i} style={{ height: 76, borderRadius: 14, border: `4px solid ${LINE}`, background: hot ? "#FFE08A" : C.white, display: "flex", alignItems: "center", justifyContent: "center", ...big(20, LINE), opacity: p, transform: `scale(${0.7 + 0.3 * p})` }}>
                Chhota pack?
              </div>
            );
          })}
        </div>
        <Pop at={tees} style={{ position: "absolute", left: 0, right: 0, top: 920, display: "flex", justifyContent: "center", zIndex: 8 }}>
          <Chip size={38} bg={C.violet} color={C.white} border={LINE}>
            30 LOGON NE YAHI LIKHA
          </Chip>
        </Pop>
        <Pop at={chhota} style={{ position: "absolute", left: 0, right: 0, top: 1030, display: "flex", justifyContent: "center", zIndex: 8 }}>
          <Chip size={38} bg={C.green} border={LINE}>
            CHHOTA PACK CHAHIYE
          </Chip>
        </Pop>
      </Camera>
      <Sfx at={reviews - 2} name="swish" vol={0.35} />
      <Sfx at={tees - 4} name="pop" vol={0.4} />
      <Sfx at={chhota - 4} name="ding" vol={0.4} />
    </SceneShell>
  );
};

/* ===== S4: 15ml travel pack at ₹299 — top seller in month 1 ===== */
export const S4Travel: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const pack = cue("s4", "travel pack");
  const price = cue("s4", "₹299");
  const sabse = cue("s4", "sabse zyada");
  const pehle = cue("s4", "pehle");
  const bars = [
    { label: "Travel pack", v: 1, color: C.green },
    { label: "100ml serum", v: 0.62, color: C.lavender },
    { label: "Face wash", v: 0.45, color: C.lavender },
  ];
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[sabse]} push={0.02}>
        <MoneyRoom />
        <Pop at={2} style={{ position: "absolute", left: 110, top: 360, zIndex: 6 }}>
          <Travel w={170} />
        </Pop>
        <Pop at={price} style={{ position: "absolute", left: 380, top: 440, zIndex: 7 }}>
          <PriceTag price="₹299" w={300} rot={6} sub="15ml travel pack" />
        </Pop>
        <Pop at={pehle} style={{ position: "absolute", left: 70, top: 760, zIndex: 6 }}>
          <Panel style={{ width: 940, padding: "22px 28px 20px", display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={body(26, C.muted)}>PEHLE MAHINE KI SALE</div>
            {bars.map((b, i) => (
              <div key={b.label} style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <div style={{ ...big(36), width: 270 }}>{b.label}</div>
                <div style={{ height: 50, width: 560 * b.v * ramp(f, pehle + i * 3, pehle + 16 + i * 3), background: b.color, border: `5px solid ${LINE}`, borderRadius: 12 }} />
              </div>
            ))}
          </Panel>
        </Pop>
        <div style={{ position: "absolute", left: 600, top: 680, zIndex: 9 }}>
          <Stamp at={sabse} text="NO. 1" size={60} rotate={-8} color={C.green} />
        </div>
      </Camera>
      <Sfx at={pack - 4} name="pop" vol={0.4} />
      <Sfx at={price - 4} name="pop" vol={0.35} />
      <Sfx at={sabse} name="stamp" vol={0.45} />
    </SceneShell>
  );
};

/* ===== S5: three fixes ===== */
export const S5Fixes: React.FC<{ dur: number }> = ({ dur }) => (
  <FixBoard
    dur={dur}
    tag={TAG}
    mouth={sceneMouth("s5")}
    sub="Shikayat = agla product idea"
    marks={[cue("s5", "reviews"), cue("s5", "jo"), cue("s5", "aur", 2)]}
    fixes={["Reviews + DM ki shikayatein ek sheet mein", "Jo baar baar aaye, wahi agla product", "Pehle chhota batch, test karo"]}
  />
);

/* ===== S6: CTA ===== */
export const S6Cta: React.FC<{ dur: number }> = ({ dur }) => (
  <CtaScene
    dur={dur}
    tag={TAG}
    mouth={sceneMouth("s6")}
    keyword="SHIKAYAT"
    typeAt={cue("s6", "shikayat") - 8}
    giftAt={cue("s6", "sheet") - 8}
    giftTitle="Review se Product Idea Sheet"
    giftSub="free · shikayat likho, idea nikaalo"
    giftIcon={<GiftDoc text="IDEA" color={C.green} />}
    nextAt={cue("s6", "kal")}
    nextNum="#56"
    nextLabel="KAL DOPAHAR 1 BAJE · AGLA CASE"
    next={
      <>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ ...big(56, C.white), background: C.red, borderRadius: 16, padding: "8px 20px 0" }}>"No return"</div>
          <div style={big(52)}>likha tha,</div>
        </div>
        <div style={big(52)}>isliye log khareed nahi rahe?</div>
      </>
    }
    followAt={cue("s6", "follow")}
  />
);
