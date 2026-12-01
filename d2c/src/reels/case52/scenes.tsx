// CASE #52 BACKUP — cartoon look (29 Nov 2026).
import React from "react";
import { useCurrentFrame } from "remotion";
import { Person, ROHIT } from "../../components/Cartoon";
import { Camera } from "../../components/fx";
import { HookTitle, LINE, Place, makeMouth } from "../../components/format";
import { Chip, SceneShell, Sfx } from "../../components/kit";
import { MoneyRoom } from "../../components/sets";
import { CtaScene, FixBoard, Folk, GiftDoc, Panel, Pop, ToonPhone, Verdict, big, body, ramp } from "../../components/toon";
import { Stamp } from "../../components/widgets";
import { C } from "../../theme";
import { T, cue } from "./timeline";

const sceneMouth = makeMouth(T);
const TAG = "CASE #52";

/** Phone screen: account locked. */
export const Locked: React.FC<{ w?: number; h?: number }> = ({ w = 360, h = 580 }) => (
  <ToonPhone w={w} h={h} screen="#F4F0FF">
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 18 }}>
      <svg width={w * 0.38} height={w * 0.44} viewBox="0 0 100 116">
        <path d="M26 50 V34 Q26 10 50 10 Q74 10 74 34 V50" stroke={LINE} strokeWidth={10} fill="none" />
        <rect x={12} y={48} width={76} height={62} rx={14} fill={C.red} stroke={LINE} strokeWidth={6} />
        <circle cx={50} cy={76} r={9} fill={LINE} />
      </svg>
      <div style={big(w * 0.11)}>Account band</div>
      <div style={body(w * 0.055, C.muted)}>@rohit.store</div>
    </div>
  </ToonPhone>
);

/* ===== S1: hook ===== */
export const S1Hook: React.FC<{ dur: number }> = ({ dur }) => {
  const band = cue("s1", "band");
  const zero = cue("s1", "zero");
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[band, zero]} push={0.03}>
        <MoneyRoom />
        <HookTitle
          top={300}
          lines={[
            { text: "D2C founders, sale sirf DM se?", at: -10, kind: "plain", size: 54, rot: 0 },
            { text: "Ek subah account band,", at: -8, kind: "plain", size: 74, rot: -1 },
            { text: "₹3 lakh ki sale zero", at: -6, kind: "red", size: 84, rot: 2 },
          ]}
        />
        <div style={{ position: "absolute", left: 80, top: 650, zIndex: 6 }}>
          <Locked w={360} h={580} />
        </div>
        <Pop at={zero} style={{ position: "absolute", left: 470, top: 1100, zIndex: 8 }}>
          <Chip size={34} bg={C.red} border={LINE}>
            ₹3 LAKH / MAHINA → ₹0
          </Chip>
        </Pop>
        <Place x={700} y={760} s={0.78} z={5}>
          <Person look={ROHIT} seed="r521" track={[{ at: -100, pose: "shrug", mood: "shock" }]} />
        </Place>
      </Camera>
      <Sfx at={1} name="whoosh" vol={0.4} />
      <Sfx at={band - 2} name="error" vol={0.3} />
      <Sfx at={zero - 4} name="pop" vol={0.4} />
    </SceneShell>
  );
};

/* ===== S2: all sales from DMs, no website, no numbers ===== */
export const S2One: React.FC<{ dur: number }> = ({ dur }) => {
  const saari = cue("s2", "saari");
  const website = cue("s2", "website");
  const number = cue("s2", "number");
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[number]} push={0.02}>
        <MoneyRoom />
        <Pop at={saari} style={{ position: "absolute", left: 70, top: 380, zIndex: 6 }}>
          <Panel style={{ width: 940, padding: "24px 30px 20px", display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={body(28, C.muted)}>SALE KAHAN SE AATI THI</div>
            <div style={{ height: 90, borderRadius: 16, border: `6px solid ${LINE}`, background: C.violet, display: "flex", alignItems: "center", paddingLeft: 24, ...big(46, C.white) }}>Instagram DM · 100%</div>
          </Panel>
        </Pop>
        <div style={{ position: "absolute", left: 70, top: 680, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 20, zIndex: 7 }}>
          <Pop at={website}>
            <Panel style={{ padding: "16px 24px 10px", display: "flex", alignItems: "center", gap: 20 }}>
              <div style={big(48)}>Website</div>
              <Verdict ok={false} text="NAHI" size={28} />
            </Panel>
          </Pop>
          <Pop at={number}>
            <Panel style={{ padding: "16px 24px 10px", display: "flex", alignItems: "center", gap: 20 }}>
              <div style={big(48)}>Customers ke number</div>
              <Verdict ok={false} text="NAHI" size={28} />
            </Panel>
          </Pop>
        </div>
        <Place x={720} y={860} s={0.66} z={5}>
          <Person look={ROHIT} seed="r522" track={[{ at: -100, pose: "idle", mood: "neutral" }, { at: number, pose: "shrug", mood: "sad" }]} />
        </Place>
      </Camera>
      <Sfx at={saari - 4} name="pop" vol={0.35} />
      <Sfx at={website - 2} name="error" vol={0.25} />
      <Sfx at={number - 2} name="error" vol={0.25} />
    </SceneShell>
  );
};

/* ===== S3: 3 weeks to get the account back, zero orders ===== */
export const S3Weeks: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const teen = cue("s3", "3");
  const nahi = cue("s3", "nahi");
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[nahi]} push={0.02}>
        <MoneyRoom />
        <div style={{ position: "absolute", left: 0, right: 0, top: 300, display: "flex", justifyContent: "center", zIndex: 8 }}>
          <Chip size={30} bg={C.white} color={LINE} border={LINE}>
            ACCOUNT WAPAS AANE TAK
          </Chip>
        </div>
        <Panel style={{ position: "absolute", left: 70, top: 390, width: 940, padding: "24px 28px 24px", zIndex: 6 }}>
          {[0, 1, 2].map((w) => (
            <div key={w} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: w < 2 ? 18 : 0 }}>
              <div style={{ ...big(34, C.muted), width: 150 }}>Hafta {w + 1}</div>
              {Array.from({ length: 7 }).map((_, d) => {
                const i = w * 7 + d;
                const at = teen + (i * (nahi - teen)) / 21;
                const p = ramp(f, at - 2, at + 4);
                return <div key={d} style={{ width: 92, height: 92, borderRadius: 14, border: `5px solid ${LINE}`, background: p > 0.5 ? "#FBD5D9" : C.white, display: "flex", alignItems: "center", justifyContent: "center", ...big(36, C.red), opacity: 0.4 + 0.6 * p }}>{p > 0.5 ? "0" : ""}</div>;
              })}
            </div>
          ))}
        </Panel>
        <Pop at={nahi} style={{ position: "absolute", left: 0, right: 0, top: 880, display: "flex", justifyContent: "center", zIndex: 8 }}>
          <Chip size={38} bg={C.red} border={LINE}>
            3 HAFTE · 0 ORDER
          </Chip>
        </Pop>
      </Camera>
      <Sfx at={teen - 2} name="tick" vol={0.3} />
      <Sfx at={nahi - 2} name="error" vol={0.3} />
    </SceneShell>
  );
};

/* ===== S4: old customers existed, but no way to reach them ===== */
export const S4Lost: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const purane = cue("s4", "purane");
  const number = cue("s4", "number");
  const bata = cue("s4", "bata");
  const grey = ramp(f, number - 4, number + 8);
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[bata]} push={0.02}>
        <MoneyRoom />
        <Pop at={purane} style={{ position: "absolute", left: 0, right: 0, top: 300, display: "flex", justifyContent: "center", zIndex: 8 }}>
          <Chip size={32} bg={C.violet} color={C.white} border={LINE}>
            PURANE CUSTOMERS
          </Chip>
        </Pop>
        <div style={{ position: "absolute", left: 130, top: 400, display: "grid", gridTemplateColumns: "repeat(6, 140px)", rowGap: 24, zIndex: 6, opacity: 1 - 0.55 * grey, filter: `grayscale(${grey})` }}>
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} style={{ position: "relative" }}>
              <Folk s={96} color={["#F2C79B", "#C98E5A", "#E7B38B", "#8D5A3B"][i % 4]} />
              <div style={{ position: "absolute", left: 66, top: -10, opacity: grey, ...big(44, C.red) }}>?</div>
            </div>
          ))}
        </div>
        <Pop at={number} style={{ position: "absolute", left: 0, right: 0, top: 790, display: "flex", justifyContent: "center", zIndex: 8 }}>
          <Chip size={36} bg={C.white} color={C.red} border={LINE}>
            NUMBER? EMAIL? KUCH NAHI
          </Chip>
        </Pop>
        <div style={{ position: "absolute", left: 0, right: 0, top: 940, display: "flex", justifyContent: "center", zIndex: 9 }}>
          <Stamp at={bata} text="BATA BHI NAHI PAAYA" size={58} rotate={-4} color={C.red} />
        </div>
      </Camera>
      <Sfx at={purane - 4} name="pop" vol={0.35} />
      <Sfx at={number - 2} name="error" vol={0.25} />
      <Sfx at={bata} name="stamp" vol={0.45} />
    </SceneShell>
  );
};

/* ===== S5: three fixes ===== */
export const S5Fixes: React.FC<{ dur: number }> = ({ dur }) => (
  <FixBoard
    dur={dur}
    tag={TAG}
    mouth={sceneMouth("s5")}
    sub="Customer aapke, platform ke nahi"
    marks={[cue("s5", "number"), cue("s5", "simple website"), cue("s5", "aur")]}
    fixes={["Har order pe number + email, apni list", "Ek simple website ya store", "WhatsApp list pe har hafte 1 message"]}
  />
);

/* ===== S6: CTA ===== */
export const S6Cta: React.FC<{ dur: number }> = ({ dur }) => (
  <CtaScene
    dur={dur}
    tag={TAG}
    mouth={sceneMouth("s6")}
    keyword="BACKUP"
    typeAt={cue("s6", "backup") - 8}
    giftAt={cue("s6", "list") - 8}
    giftTitle="Customer List Banane ka Tareeka"
    giftSub="free · number, email, WhatsApp list"
    giftIcon={<GiftDoc text="LIST" color={C.green} />}
    nextAt={cue("s6", "kal")}
    nextNum="#53"
    nextLabel="KAL DOPAHAR 1 BAJE · AGLA CASE"
    next={
      <>
        <div style={big(52)}>₹10 lakh ki sale,</div>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={big(52)}>haath mein sirf</div>
          <div style={{ ...big(56, C.white), background: C.red, borderRadius: 16, padding: "8px 20px 0" }}>₹40,000?</div>
        </div>
      </>
    }
    followAt={cue("s6", "follow")}
  />
);
