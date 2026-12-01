// CASE #51 REFER — cartoon look (29 Nov 2026).
import React from "react";
import { useCurrentFrame } from "remotion";
import { Person, PRIYA } from "../../components/Cartoon";
import { Camera } from "../../components/fx";
import { HookTitle, LINE, Place, makeMouth } from "../../components/format";
import { Chip, SceneShell, Sfx } from "../../components/kit";
import { Doorstep, MoneyRoom } from "../../components/sets";
import { ChatLine, ChatScreen, CtaScene, FixBoard, Folk, GiftDoc, MaanLo, Panel, Pop, ToonPhone, big, body, ramp } from "../../components/toon";
import { C } from "../../theme";
import { T, cue } from "./timeline";

const sceneMouth = makeMouth(T);
const TAG = "CASE #51";
const SKIN = ["#F2C79B", "#C98E5A", "#E7B38B", "#8D5A3B"];

/** 10 friends popping in one by one. */
export const Ten: React.FC<{ from: number; to: number; s?: number }> = ({ from, to, s = 80 }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ display: "grid", gridTemplateColumns: `repeat(5, ${s * 1.35}px)`, rowGap: 18, justifyItems: "center" }}>
      {Array.from({ length: 10 }).map((_, i) => {
        const at = from + ((to - from) * i) / 9;
        const p = ramp(f, at - 4, at + 4);
        return (
          <div key={i} style={{ opacity: p, transform: `scale(${0.5 + 0.5 * p})` }}>
            <Folk s={s} color={SKIN[i % 4]} />
          </div>
        );
      })}
    </div>
  );
};

/** Refer card from the parcel. */
export const ReferCard: React.FC<{ w?: number; a?: number; b?: number }> = ({ w = 560, a = -100, b = -100 }) => {
  const f = useCurrentFrame();
  const hi = (at: number) => ({ background: f >= at - 2 ? "#D9F5E3" : "transparent", borderRadius: 12, padding: "4px 10px 0" });
  return (
    <div style={{ width: w, background: "#FFF8E6", border: `6px solid ${LINE}`, borderRadius: 24, boxShadow: `8px 8px 0 ${LINE}`, overflow: "hidden" }}>
      <div style={{ background: C.violet, borderBottom: `5px dashed ${LINE}`, padding: "12px 22px 8px", ...big(w * 0.07, C.white) }}>Dost ko bhejo!</div>
      <div style={{ padding: "16px 22px 18px", display: "flex", flexDirection: "column", gap: 10 }}>
        <div style={{ ...big(w * 0.065), ...hi(a) }}>Dost ko ₹100 off</div>
        <div style={{ ...big(w * 0.065), ...hi(b) }}>Aapko bhi ₹100 off</div>
        <div style={{ display: "inline-block", alignSelf: "flex-start", border: `3px dashed ${LINE}`, borderRadius: 10, padding: "6px 14px 2px", ...big(w * 0.055, C.violetDeep) }}>CODE · PRIYA100</div>
      </div>
    </div>
  );
};

/* ===== S1: hook ===== */
export const S1Hook: React.FC<{ dur: number }> = ({ dur }) => {
  const das = cue("s1", "10");
  const zero = cue("s1", "₹0");
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[zero]} push={0.03}>
        <MoneyRoom />
        <HookTitle
          top={300}
          lines={[
            { text: "Kya aapke D2C brand mein?", at: -10, kind: "plain", size: 54, rot: 0 },
            { text: "1 customer laaya 10 naye,", at: -8, kind: "plain", size: 68, rot: -1 },
            { text: "ad ka kharcha ₹0", at: -6, kind: "green", size: 88, rot: 2 },
          ]}
        />
        <div style={{ position: "absolute", left: 420, top: 700, zIndex: 6 }}>
          <Ten from={-6} to={das + 4} s={84} />
        </div>
        <Pop at={zero} style={{ position: "absolute", left: 470, top: 1100, zIndex: 8 }}>
          <Chip size={36} bg={C.green} border={LINE}>
            AD · ₹0
          </Chip>
        </Pop>
        <Place x={80} y={760} s={0.78} z={5}>
          <Person look={PRIYA} seed="p511" track={[{ at: -100, pose: "wave", mood: "happy" }]} />
        </Place>
      </Camera>
      <Sfx at={1} name="whoosh" vol={0.4} />
      <Sfx at={das - 6} name="swish" vol={0.35} />
      <Sfx at={zero - 4} name="ding" vol={0.4} />
    </SceneShell>
  );
};

/* ===== S2: refer card in the parcel ===== */
export const S2Card: React.FC<{ dur: number }> = ({ dur }) => {
  const card = cue("s2", "card");
  const a = cue("s2", "₹100");
  const b = cue("s2", "₹100", 2);
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[card]} push={0.02}>
        <Doorstep />
        <Pop at={card} style={{ position: "absolute", left: 470, top: 420, zIndex: 7, transform: "rotate(3deg)" }}>
          <ReferCard w={540} a={a} b={b} />
        </Pop>
        <Place x={110} y={760} s={0.8} z={5}>
          <Person look={PRIYA} seed="p512" track={[{ at: -100, pose: "hold", mood: "happy" }, { at: b, pose: "cheer", mood: "grin" }]} />
        </Place>
      </Camera>
      <Sfx at={card - 4} name="whoosh" vol={0.4} />
      <Sfx at={a - 2} name="tick" vol={0.35} />
      <Sfx at={b - 2} name="tick" vol={0.35} />
    </SceneShell>
  );
};

/* ===== S3: shared in the college group, 10 friends order ===== */
export const S3Group: React.FC<{ dur: number }> = ({ dur }) => {
  const bheja = cue("s3", "bheja");
  const das = cue("s3", "10");
  const order = cue("s3", "order");
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[order]} push={0.02}>
        <MoneyRoom />
        <div style={{ position: "absolute", left: 70, top: 360, zIndex: 6 }}>
          <ToonPhone w={400} h={600}>
            <ChatScreen title="College group" sub="32 members" color={C.green}>
              <ChatLine at={bheja} me size={30}>
                Ye serum try karo! Code PRIYA100
              </ChatLine>
              <ChatLine at={das} size={30}>
                Order kar diya ✓
              </ChatLine>
            </ChatScreen>
          </ToonPhone>
        </div>
        <div style={{ position: "absolute", left: 510, top: 430, zIndex: 6 }}>
          <Ten from={das - 2} to={order + 4} s={72} />
        </div>
        <Pop at={order} style={{ position: "absolute", left: 560, top: 800, zIndex: 8 }}>
          <Chip size={36} bg={C.green} border={LINE}>
            10 NAYE ORDER ✓
          </Chip>
        </Pop>
      </Camera>
      <Sfx at={bheja - 2} name="swish" vol={0.35} />
      <Sfx at={das - 2} name="pop" vol={0.35} />
      <Sfx at={order - 2} name="ding" vol={0.4} />
    </SceneShell>
  );
};

/* ===== S4: ad ₹300 per customer vs refer ₹200 ===== */
export const S4Cost: React.FC<{ dur: number }> = ({ dur }) => {
  const maan = cue("s4", "maan");
  const p300 = cue("s4", "₹300");
  const p200 = cue("s4", "₹200");
  const bharosa = cue("s4", "bharosa");
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[p200]} push={0.02}>
        <MoneyRoom />
        <MaanLo at={maan} />
        <div style={{ position: "absolute", left: 80, right: 80, top: 410, display: "flex", justifyContent: "space-between", zIndex: 6 }}>
          <Pop at={p300}>
            <Panel style={{ width: 420, padding: "26px 24px 20px", display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
              <div style={body(28, C.muted)}>AD SE 1 CUSTOMER</div>
              <div style={big(110, C.red)}>₹300</div>
            </Panel>
          </Pop>
          <Pop at={p200}>
            <Panel style={{ width: 420, padding: "26px 24px 20px", display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
              <div style={body(28, C.muted)}>REFER SE 1 CUSTOMER</div>
              <div style={big(110, C.green)}>₹200</div>
              <div style={body(24, C.muted)}>₹100 dost + ₹100 Priya</div>
            </Panel>
          </Pop>
        </div>
        <Pop at={bharosa} style={{ position: "absolute", left: 0, right: 0, top: 860, display: "flex", justifyContent: "center", zIndex: 8 }}>
          <Chip size={38} bg={C.violet} color={C.white} border={LINE}>
            DOST KI BAAT · BHAROSA ZYADA
          </Chip>
        </Pop>
      </Camera>
      <Sfx at={p300 - 4} name="pop" vol={0.35} />
      <Sfx at={p200 - 4} name="ding" vol={0.4} />
      <Sfx at={bharosa - 4} name="pop" vol={0.35} />
    </SceneShell>
  );
};

/* ===== S5: three fixes ===== */
export const S5Fixes: React.FC<{ dur: number }> = ({ dur }) => (
  <FixBoard
    dur={dur}
    tag={TAG}
    mouth={sceneMouth("s5")}
    sub="Khush customer = free ad"
    marks={[cue("s5", "refer card"), cue("s5", "dono"), cue("s5", "aur")]}
    fixes={["Har parcel mein refer card + code", "Dono ko fayda, bhejne wale ko bhi", "7 din baad WhatsApp pe yaad dilao"]}
  />
);

/* ===== S6: CTA ===== */
export const S6Cta: React.FC<{ dur: number }> = ({ dur }) => (
  <CtaScene
    dur={dur}
    tag={TAG}
    mouth={sceneMouth("s6")}
    keyword="REFER"
    typeAt={cue("s6", "refer") - 8}
    giftAt={cue("s6", "card") - 8}
    giftTitle="Refer Card + Message"
    giftSub="free · design aur WhatsApp text"
    giftIcon={<GiftDoc text="₹100" color={C.violet} />}
    nextAt={cue("s6", "kal")}
    nextNum="#52"
    nextLabel="KAL DOPAHAR 1 BAJE · AGLA CASE"
    next={
      <>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={big(52)}>Ek subah</div>
          <div style={{ ...big(56, C.white), background: C.red, borderRadius: 16, padding: "8px 20px 0" }}>Instagram band,</div>
        </div>
        <div style={big(52)}>₹3 lakh ki sale zero?</div>
      </>
    }
    followAt={cue("s6", "follow")}
  />
);
