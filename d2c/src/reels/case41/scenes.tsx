// CASE #41 REPLY — cartoon look (29 Nov 2026).
import React from "react";
import { useCurrentFrame } from "remotion";
import { Person, PRIYA, ROHIT } from "../../components/Cartoon";
import { Camera } from "../../components/fx";
import { HookTitle, LINE, Place, makeMouth } from "../../components/format";
import { Chip, SceneShell, Sfx } from "../../components/kit";
import { Doorstep, MoneyRoom } from "../../components/sets";
import { ChatLine, ChatScreen, CtaScene, FixBoard, GiftDoc, MaanLo, MathCard, Pop, Stopwatch, ToonPhone, big, ramp } from "../../components/toon";
import { Stamp } from "../../components/widgets";
import { C } from "../../theme";
import { T, cue } from "./timeline";

const sceneMouth = makeMouth(T);
const TAG = "CASE #41";

/** Grey "3 ghante baad" divider inside a chat. */
const Gap: React.FC<{ at: number; text: string; color?: string }> = ({ at, text, color = C.muted }) => {
  const f = useCurrentFrame();
  if (f < at - 4) return null;
  return (
    <div style={{ display: "flex", justifyContent: "center", opacity: ramp(f, at - 4, at + 4) }}>
      <div style={{ background: C.lavenderSoft, borderRadius: 999, padding: "6px 16px 2px", fontFamily: "Inter", fontWeight: 900, fontSize: 22, color }}>{text}</div>
    </div>
  );
};

/* ===== S1: hook ===== */
export const S1Hook: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const teen = cue("s1", "3");
  const gaya = cue("s1", "gaya");
  const order = cue("s1", "order");
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[order]} push={0.03}>
        <MoneyRoom />
        <HookTitle
          top={300}
          lines={[
            { text: "Kya aapke D2C brand mein bhi?", at: -10, kind: "plain", size: 54, rot: 0 },
            { text: "DM aaya: “price?”", at: -8, kind: "plain", size: 88, rot: -1 },
            { text: "jawab 3 ghante baad", at: -6, kind: "red", size: 78, rot: 2 },
          ]}
        />
        <div style={{ position: "absolute", left: 90, top: 640, zIndex: 6 }}>
          <ToonPhone w={400} h={660}>
            <ChatScreen title="priya.k" color={C.lavender}>
              <ChatLine at={-4}>Hi, price?</ChatLine>
              <Gap at={teen} text="3 GHANTE BAAD" color={C.red} />
              <ChatLine at={gaya} me>
                ₹499 hai ji
              </ChatLine>
            </ChatScreen>
          </ToonPhone>
        </div>
        <div style={{ position: "absolute", left: 600, top: 700, zIndex: 6 }}>
          <Stopwatch p={ramp(f, teen - 4, gaya)} s={300} label={f >= teen ? "3 hr" : ""} />
        </div>
        <div style={{ position: "absolute", left: 560, top: 1110, zIndex: 9 }}>
          <Stamp at={order} text="ORDER GAYA" size={62} rotate={-6} color={C.red} />
        </div>
      </Camera>
      <Sfx at={1} name="whoosh" vol={0.4} />
      <Sfx at={teen - 2} name="tick" vol={0.35} />
      <Sfx at={gaya - 2} name="pop" vol={0.35} />
      <Sfx at={order} name="stamp" vol={0.45} />
    </SceneShell>
  );
};

/* ===== S2: Priya asks "COD hai?" — no reply ===== */
export const S2Ask: React.FC<{ dur: number }> = ({ dur }) => {
  const pasand = cue("s2", "pasand");
  const poocha = cue("s2", "poocha");
  const nahi = cue("s2", "nahi");
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[nahi]} push={0.02}>
        <Doorstep />
        <div style={{ position: "absolute", left: 590, top: 380, zIndex: 6 }}>
          <ToonPhone w={400} h={660}>
            <ChatScreen title="rohit.store" color={C.violet}>
              <ChatLine at={poocha} me>
                Hi! COD hai?
              </ChatLine>
              <Gap at={nahi} text="SEEN · KOI JAWAB NAHI" color={C.red} />
            </ChatScreen>
          </ToonPhone>
        </div>
        <Pop at={nahi} style={{ position: "absolute", left: 590, top: 1080, zIndex: 8 }}>
          <Chip size={34} bg={C.red} border={LINE}>
            JAWAB NAHI AAYA
          </Chip>
        </Pop>
        <Place x={120} y={760} s={0.8} z={5}>
          <Person look={PRIYA} seed="p412" track={[{ at: -100, pose: "hold", mood: "neutral" }, { at: pasand, pose: "hold", mood: "happy" }, { at: nahi, pose: "shrug", mood: "sad" }]} />
        </Place>
      </Camera>
      <Sfx at={poocha - 2} name="swish" vol={0.35} />
      <Sfx at={nahi} name="error" vol={0.3} />
    </SceneShell>
  );
};

/* ===== S3: other brand replies in 2 minutes ===== */
export const S3Other: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const dekha = cue("s3", "dekha");
  const jawab = cue("s3", "jawab");
  const order = cue("s3", "order");
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[order]} push={0.02}>
        <Doorstep />
        <div style={{ position: "absolute", left: 590, top: 360, zIndex: 6 }}>
          <ToonPhone w={400} h={660}>
            <ChatScreen title="doosra.brand" color={C.green}>
              <ChatLine at={dekha} me>
                Hi! COD hai?
              </ChatLine>
              <Gap at={jawab - 4} text="2 MINUTE BAAD" color={C.green} />
              <ChatLine at={jawab} color="#D9F5E3">
                Haan ji, COD hai. Kal delivery ✓
              </ChatLine>
            </ChatScreen>
          </ToonPhone>
        </div>
        <div style={{ position: "absolute", left: 90, top: 390, zIndex: 6 }}>
          <Stopwatch p={ramp(f, dekha, jawab) * 0.15} s={220} label="2 min" color={C.green} />
        </div>
        <div style={{ position: "absolute", left: 600, top: 1060, zIndex: 9 }}>
          <Stamp at={order} text="ORDER ✓" size={70} rotate={-6} color={C.green} />
        </div>
        <Place x={120} y={760} s={0.8} z={5}>
          <Person look={PRIYA} seed="p413" track={[{ at: -100, pose: "hold", mood: "neutral" }, { at: jawab, pose: "hold", mood: "grin" }]} />
        </Place>
      </Camera>
      <Sfx at={dekha - 2} name="swish" vol={0.35} />
      <Sfx at={jawab - 2} name="ding" vol={0.4} />
      <Sfx at={order} name="stamp" vol={0.45} />
    </SceneShell>
  );
};

/* ===== S4: 20 DMs a day, 5 lost → ₹75,000 a month ===== */
export const S4Math: React.FC<{ dur: number }> = ({ dur }) => {
  const maan = cue("s4", "maan");
  const bees = cue("s4", "20");
  const paanch = cue("s4", "5");
  const p500 = cue("s4", "₹500");
  const tot = cue("s4", "₹75,000");
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[tot]} push={0.02}>
        <MoneyRoom />
        <MaanLo at={maan} />
        <div style={{ position: "absolute", left: 70, top: 400, zIndex: 6 }}>
          <MathCard
            w={940}
            title="ROZ KA HISAAB"
            rows={[
              { at: bees, label: "DM aaye", value: "20" },
              { at: paanch, label: "Late jawab, order gaye", value: "5", color: C.red },
              { at: p500, label: "Ek order", value: "₹500" },
            ]}
            total={{ at: tot, label: "Mahine ka nuksaan", value: "₹75,000", color: C.red }}
          />
        </div>
        <Place x={380} y={990} s={0.6} z={5}>
          <Person look={ROHIT} seed="r414" track={[{ at: -100, pose: "idle", mood: "neutral" }, { at: tot, pose: "sad", mood: "shock" }]} />
        </Place>
      </Camera>
      <Sfx at={bees - 4} name="tick" vol={0.35} />
      <Sfx at={paanch - 4} name="tick" vol={0.35} />
      <Sfx at={p500 - 4} name="tick" vol={0.35} />
      <Sfx at={tot - 4} name="error" vol={0.3} />
    </SceneShell>
  );
};

/* ===== S5: three fixes ===== */
export const S5Fixes: React.FC<{ dur: number }> = ({ dur }) => (
  <FixBoard
    dur={dur}
    tag={TAG}
    mouth={sceneMouth("s5")}
    sub="Jawab jaldi = order"
    marks={[cue("s5", "price"), cue("s5", "din"), cue("s5", "raat")]}
    fixes={["Price, COD, delivery ke jawab ready", "Din mein 3 fix time pe DM dekho", "Raat ko auto reply: subah 10 baje"]}
  />
);

/* ===== S6: CTA ===== */
export const S6Cta: React.FC<{ dur: number }> = ({ dur }) => (
  <CtaScene
    dur={dur}
    tag={TAG}
    mouth={sceneMouth("s6")}
    keyword="REPLY"
    typeAt={cue("s6", "reply") - 8}
    giftAt={cue("s6", "ready") - 8}
    giftTitle="10 Ready Jawab"
    giftSub="free · copy-paste DM replies"
    giftIcon={<GiftDoc text="DM" color={C.violet} />}
    nextAt={cue("s6", "kal")}
    nextNum="#42"
    nextLabel="KAL DOPAHAR 1 BAJE · AGLA CASE"
    next={
      <>
        <div style={big(52)}>₹50,000 ek influencer ko,</div>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={big(52)}>ya</div>
          <div style={{ ...big(56, C.white), background: C.violet, borderRadius: 16, padding: "8px 20px 0" }}>20 chhote creators?</div>
        </div>
      </>
    }
    followAt={cue("s6", "follow")}
  />
);
