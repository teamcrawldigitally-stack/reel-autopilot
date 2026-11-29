// CASE #56 RETURN — cartoon look (29 Nov 2026).
import React from "react";
import { useCurrentFrame } from "remotion";
import { Person, ROHIT } from "../../components/Cartoon";
import { Camera } from "../../components/fx";
import { HookTitle, LINE, Place, makeMouth } from "../../components/format";
import { Chip, SceneShell, Sfx } from "../../components/kit";
import { MoneyRoom } from "../../components/sets";
import { CtaScene, FixBoard, Folk, GiftDoc, MaanLo, MathCard, Panel, Pop, Think, ToonPhone, big, body, ramp } from "../../components/toon";
import { Stamp } from "../../components/widgets";
import { C } from "../../theme";
import { T, cue } from "./timeline";

const sceneMouth = makeMouth(T);
const TAG = "CASE #56";

/** Product page with a policy strip; `good` switches it to the exchange policy. */
export const ProductPage: React.FC<{ good?: number; w?: number; h?: number }> = ({ good = 0, w = 400, h = 640 }) => (
  <ToonPhone w={w} h={h}>
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 60, gap: 14 }}>
      <div style={body(20, C.muted)}>rohitstore.in</div>
      <div style={{ width: w * 0.78, height: h * 0.32, borderRadius: 18, background: "#FFE1CC", border: `4px solid ${LINE}` }} />
      <div style={big(34)}>Glow Serum · ₹599</div>
      <div style={{ position: "relative", width: w * 0.82, height: 92 }}>
        <div style={{ position: "absolute", inset: 0, borderRadius: 14, border: `4px solid ${LINE}`, background: "#FBD5D9", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", ...big(26, C.red), whiteSpace: "normal", lineHeight: 1.1, opacity: 1 - good }}>NO RETURN<br />NO EXCHANGE</div>
        <div style={{ position: "absolute", inset: 0, borderRadius: 14, border: `4px solid ${LINE}`, background: "#D9F5E3", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", ...big(26, C.green), whiteSpace: "normal", opacity: good }}>7 din · size / damage pe FREE EXCHANGE ✓</div>
      </div>
      <div style={{ width: w * 0.82, padding: "14px 0 8px", borderRadius: 16, background: C.violet, border: `4px solid ${LINE}`, textAlign: "center", ...big(32, C.white) }}>Add to cart</div>
    </div>
  </ToonPhone>
);

/* ===== S1: hook ===== */
export const S1Hook: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const nahi = cue("s1", "nahi");
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[nahi]} push={0.03}>
        <MoneyRoom />
        <HookTitle
          top={300}
          lines={[
            { text: "“No return” likha tha,", at: -8, kind: "plain", size: 82, rot: -1 },
            { text: "koi khareed nahi raha", at: -6, kind: "red", size: 78, rot: 2 },
          ]}
        />
        <div style={{ position: "absolute", left: 80, top: 640, zIndex: 6 }}>
          <ProductPage w={380} h={600} />
        </div>
        <div style={{ position: "absolute", left: 540, top: 820, display: "flex", gap: 18, zIndex: 6 }}>
          {[0, 1, 2].map((i) => {
            const g = ramp(f, nahi - 6 + i * 3, nahi + 10 + i * 3);
            return (
              <div key={i} style={{ transform: `translateX(${g * 220}px)`, opacity: 1 - g }}>
                <Folk s={120} color={["#F2C79B", "#C98E5A", "#E7B38B"][i]} />
              </div>
            );
          })}
        </div>
      </Camera>
      <Sfx at={1} name="whoosh" vol={0.4} />
      <Sfx at={nahi - 4} name="swish" vol={0.4} />
    </SceneShell>
  );
};

/* ===== S2: Rohit feared returns, wrote "no return, no exchange" ===== */
export const S2Fear: React.FC<{ dur: number }> = ({ dur }) => {
  const dar = cue("s2", "dar");
  const website = cue("s2", "website");
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[website]} push={0.02}>
        <MoneyRoom />
        <Pop at={dar} style={{ position: "absolute", left: 70, top: 380, zIndex: 8 }}>
          <Think w={460}>
            <div style={big(48)}>
              Return aaya toh
              <br />
              <span style={{ color: C.red }}>nuksaan hoga!</span>
            </div>
          </Think>
        </Pop>
        <Pop at={website} style={{ position: "absolute", left: 580, top: 520, zIndex: 6 }}>
          <ProductPage w={380} h={600} />
        </Pop>
        <Place x={120} y={800} s={0.74} z={5}>
          <Person look={ROHIT} seed="r562" track={[{ at: -100, pose: "shrug", mood: "sad" }]} />
        </Place>
      </Camera>
      <Sfx at={dar - 4} name="pop" vol={0.4} />
      <Sfx at={website - 4} name="whoosh" vol={0.4} />
    </SceneShell>
  );
};

/* ===== S3: people reach the cart, read the policy, leave ===== */
export const S3Leave: React.FC<{ dur: number }> = ({ dur }) => {
  const steps = [
    { at: cue("s3", "cart"), text: "Cart tak aaye", color: C.violet },
    { at: cue("s3", "policy"), text: "Policy padhi", color: "#F5A25D" },
    { at: cue("s3", "chale jaate"), text: "Chale gaye", color: C.red },
  ];
  const bharosa = cue("s3", "bharosa");
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[bharosa]} push={0.02}>
        <MoneyRoom />
        <div style={{ position: "absolute", left: 80, top: 380, display: "flex", flexDirection: "column", gap: 26, zIndex: 6 }}>
          {steps.map((s, i) => (
            <Pop key={s.text} at={s.at}>
              <Panel style={{ display: "flex", alignItems: "center", gap: 22, padding: "16px 26px 10px", marginLeft: i * 60 }}>
                <div style={{ width: 60, height: 60, borderRadius: "50%", background: s.color, border: `5px solid ${LINE}`, display: "flex", alignItems: "center", justifyContent: "center", ...big(34, C.white), paddingTop: 4, boxSizing: "border-box" }}>{i + 1}</div>
                <div style={big(54)}>{s.text}</div>
              </Panel>
            </Pop>
          ))}
        </div>
        <Pop at={bharosa} style={{ position: "absolute", left: 0, right: 0, top: 900, display: "flex", justifyContent: "center", zIndex: 8 }}>
          <Chip size={36} bg={C.white} color={C.red} border={LINE}>
            NAYE BRAND PE BHAROSA NAHI
          </Chip>
        </Pop>
      </Camera>
      {steps.map((s) => (
        <Sfx key={s.text} at={s.at - 4} name="pop" vol={0.35} />
      ))}
      <Sfx at={bharosa - 2} name="error" vol={0.25} />
    </SceneShell>
  );
};

/* ===== S4: 7-day exchange → orders 100 → 130, only 5 exchanges ===== */
export const S4Exchange: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const saat = cue("s4", "7");
  const maan = cue("s4", "maan");
  const n100 = cue("s4", "100");
  const n130 = cue("s4", "130");
  const n5 = cue("s4", "5");
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[n130]} push={0.02}>
        <MoneyRoom />
        <MaanLo at={maan} />
        <div style={{ position: "absolute", left: 70, top: 380, zIndex: 6 }}>
          <ProductPage w={360} h={560} good={ramp(f, saat - 4, saat + 8)} />
        </div>
        <div style={{ position: "absolute", left: 470, top: 420, zIndex: 7 }}>
          <MathCard
            w={540}
            size={44}
            rows={[
              { at: n100, label: "Orders pehle", value: "100" },
              { at: n130, label: "Orders ab", value: "130", color: C.green },
              { at: n5, label: "Exchange aaye", value: "sirf 5", color: C.violet },
            ]}
          />
        </div>
        <div style={{ position: "absolute", left: 500, top: 900, zIndex: 9 }}>
          <Stamp at={n130 + 4} text="+30%" size={80} rotate={-6} color={C.green} />
        </div>
      </Camera>
      <Sfx at={saat - 4} name="ding" vol={0.4} />
      <Sfx at={n100 - 4} name="tick" vol={0.35} />
      <Sfx at={n130 + 4} name="stamp" vol={0.45} />
      <Sfx at={n5 - 4} name="tick" vol={0.35} />
    </SceneShell>
  );
};

/* ===== S5: three fixes ===== */
export const S5Fixes: React.FC<{ dur: number }> = ({ dur }) => (
  <FixBoard
    dur={dur}
    tag={TAG}
    mouth={sceneMouth("s5")}
    sub="Bharosa do, risk kam rakho"
    marks={[cue("s5", "pura"), cue("s5", "policy"), cue("s5", "aur")]}
    fixes={["Pura return nahi, exchange ka option", "Policy product page pe saaf likho", "Unboxing video maango, galat claim nahi"]}
  />
);

/* ===== S6: CTA ===== */
/** Teaser card for the next reel (#57). Placeholder until #57's topic is approved. */
const NEXT = (
  <>
    <div style={big(52)}>Agla case,</div>
    <div style={big(52)}>kal dopahar 1 baje</div>
  </>
);

export const S6Cta: React.FC<{ dur: number }> = ({ dur }) => (
  <CtaScene
    dur={dur}
    tag={TAG}
    mouth={sceneMouth("s6")}
    keyword="RETURN"
    typeAt={cue("s6", "return") - 8}
    giftAt={cue("s6", "exchange policy") - 8}
    giftTitle="Simple Exchange Policy"
    giftSub="free · copy karo, website pe lagao"
    giftIcon={<GiftDoc text="7D" color={C.green} />}
    nextAt={cue("s6", "kal")}
    nextNum="#57"
    nextLabel="KAL DOPAHAR 1 BAJE · AGLA CASE"
    next={NEXT}
    followAt={cue("s6", "follow")}
  />
);
