// CASE #49 STAR — cartoon look (29 Nov 2026).
import React from "react";
import { useCurrentFrame } from "remotion";
import { Parcel, Person, PRIYA, ROHIT } from "../../components/Cartoon";
import { Camera } from "../../components/fx";
import { HookTitle, LINE, Place, makeMouth } from "../../components/format";
import { Chip, SceneShell, Sfx } from "../../components/kit";
import { Doorstep, MoneyRoom } from "../../components/sets";
import { ChatLine, ChatScreen, CtaScene, FixBoard, GiftDoc, MaanLo, Panel, Pop, ToonPhone, big, body, ramp } from "../../components/toon";
import { Stamp } from "../../components/widgets";
import { C } from "../../theme";
import { T, cue } from "./timeline";

const sceneMouth = makeMouth(T);
const TAG = "CASE #49";

const Star: React.FC<{ on: boolean; s: number }> = ({ on, s }) => (
  <svg width={s} height={s} viewBox="0 0 24 24">
    <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.5 1.3 6.6L12 17.3l-5.9 3.2 1.3-6.6L2.5 9.4l6.6-.8z" fill={on ? "#FFC83D" : C.white} stroke={LINE} strokeWidth={1.8} strokeLinejoin="round" />
  </svg>
);

/** Review card: name, stars, text. */
export const ReviewCard: React.FC<{ stars: number; text: string; name?: string; w?: number; color?: string }> = ({ stars, text, name = "Priya K.", w = 600, color }) => (
  <Panel style={{ width: w, padding: "22px 28px 18px", display: "flex", flexDirection: "column", gap: 10 }}>
    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
      <div style={{ width: 54, height: 54, borderRadius: "50%", background: C.lavender, border: `4px solid ${LINE}` }} />
      <div style={big(34)}>{name}</div>
    </div>
    <div style={{ display: "flex", gap: 6 }}>
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} on={i < stars} s={w * 0.1} />
      ))}
    </div>
    <div style={big(w * 0.075, color ?? LINE)}>{text}</div>
  </Panel>
);

/* ===== S1: hook ===== */
export const S1Hook: React.FC<{ dur: number }> = ({ dur }) => {
  const bees = cue("s1", "20");
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[bees]} push={0.03}>
        <MoneyRoom />
        <HookTitle
          top={300}
          lines={[
            { text: "D2C brand pe 1 star aaya?", at: -10, kind: "plain", size: 54, rot: 0 },
            { text: "Customer ne 1 star diya,", at: -8, kind: "plain", size: 76, rot: -1 },
            { text: "usi se 20 naye order", at: -6, kind: "green", size: 82, rot: 2 },
          ]}
        />
        <div style={{ position: "absolute", left: 70, top: 680, zIndex: 6, transform: "rotate(-3deg)" }}>
          <ReviewCard stars={1} text="Packing bekaar!" w={560} color={C.red} />
        </div>
        <Pop at={bees} style={{ position: "absolute", left: 560, top: 1010, zIndex: 8 }}>
          <Panel bg={C.green} style={{ padding: "18px 30px 10px" }}>
            <div style={big(80, C.white)}>+20 order</div>
          </Panel>
        </Pop>
      </Camera>
      <Sfx at={1} name="whoosh" vol={0.4} />
      <Sfx at={bees - 4} name="ding" vol={0.45} />
    </SceneShell>
  );
};

/* ===== S2: broken parcel, 1-star review ===== */
export const S2Broken: React.FC<{ dur: number }> = ({ dur }) => {
  const toota = cue("s2", "toota");
  const review = cue("s2", "review");
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[review]} push={0.02}>
        <Doorstep />
        <Pop at={toota} style={{ position: "absolute", left: 610, top: 900, zIndex: 7, transform: "rotate(8deg)" }}>
          <div style={{ position: "relative" }}>
            <Parcel w={260} tag="ORDER" />
            <svg width={260} height={200} viewBox="0 0 260 200" style={{ position: "absolute", left: 0, top: 0 }}>
              <path d="M120 10 L105 60 L135 85 L110 140" stroke={LINE} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </Pop>
        <Pop at={review} style={{ position: "absolute", left: 470, top: 360, zIndex: 8 }}>
          <ReviewCard stars={1} text="Packing bekaar!" w={540} color={C.red} />
        </Pop>
        <Place x={110} y={760} s={0.8} z={5}>
          <Person look={PRIYA} seed="p492" track={[{ at: -100, pose: "idle", mood: "neutral" }, { at: toota, pose: "shrug", mood: "sad" }]} />
        </Place>
      </Camera>
      <Sfx at={toota - 2} name="error" vol={0.3} />
      <Sfx at={review - 4} name="pop" vol={0.4} />
    </SceneShell>
  );
};

/* ===== S3: public reply in 24 hours, new product, better packing ===== */
export const S3Reply: React.FC<{ dur: number }> = ({ dur }) => {
  const h24 = cue("s3", "24");
  const jawab = cue("s3", "jawab");
  const naya = cue("s3", "naya");
  const packing = cue("s3", "packing");
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[jawab]} push={0.02}>
        <MoneyRoom />
        <Pop at={h24} style={{ position: "absolute", left: 0, right: 0, top: 300, display: "flex", justifyContent: "center", zIndex: 8 }}>
          <Chip size={32} bg={C.violet} color={C.white} border={LINE}>
            24 GHANTE MEIN JAWAB
          </Chip>
        </Pop>
        <div style={{ position: "absolute", left: 80, top: 400, zIndex: 6 }}>
          <ToonPhone w={420} h={640}>
            <ChatScreen title="Review reply" sub="public · sab dekh sakte hain" color={C.violet}>
              <ChatLine at={-4} size={30}>
                1 star: Packing bekaar!
              </ChatLine>
              <ChatLine at={jawab} me size={30}>
                Sorry Priya! Galti hamari. Naya product bhej diya.
              </ChatLine>
            </ChatScreen>
          </ToonPhone>
        </div>
        <div style={{ position: "absolute", left: 560, top: 440, display: "flex", flexDirection: "column", gap: 22, zIndex: 7 }}>
          <Pop at={naya}>
            <Chip size={34} bg={C.green} border={LINE}>
              NAYA PRODUCT ✓
            </Chip>
          </Pop>
          <Pop at={packing}>
            <Chip size={34} bg={C.green} border={LINE}>
              PACKING BADLI ✓
            </Chip>
          </Pop>
        </div>
        <Place x={640} y={800} s={0.72} z={5}>
          <Person look={ROHIT} seed="r493" track={[{ at: -100, pose: "idle", mood: "neutral" }, { at: jawab, pose: "wave", mood: "happy" }]} />
        </Place>
      </Camera>
      <Sfx at={h24 - 4} name="pop" vol={0.4} />
      <Sfx at={jawab - 2} name="swish" vol={0.35} />
      <Sfx at={naya - 4} name="check" vol={0.35} />
      <Sfx at={packing - 4} name="check" vol={0.35} />
    </SceneShell>
  );
};

/* ===== S4: review changed to 5 stars, story posted, +20 orders ===== */
export const S4Five: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const five = cue("s4", "5 star");
  const kahani = cue("s4", "kahani");
  const maan = cue("s4", "maan");
  const bees = cue("s4", "20");
  const p = ramp(f, five - 6, five + 6);
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[five, bees]} push={0.02}>
        <MoneyRoom />
        <MaanLo at={maan} />
        <div style={{ position: "absolute", left: 80, top: 400, zIndex: 6, transform: `rotate(${-3 + 3 * p}deg)` }}>
          <ReviewCard stars={p > 0.5 ? 5 : 1} text={p > 0.5 ? "Service best!" : "Packing bekaar!"} w={560} color={p > 0.5 ? C.green : C.red} />
        </div>
        <Pop at={kahani} style={{ position: "absolute", left: 80, top: 820, zIndex: 7 }}>
          <Panel style={{ padding: "18px 26px 12px", display: "flex", flexDirection: "column", gap: 6 }}>
            <div style={body(24, C.muted)}>ROHIT KI POST</div>
            <div style={big(44)}>Galti hui, humne theek ki ✓</div>
          </Panel>
        </Pop>
        <Pop at={bees} style={{ position: "absolute", left: 700, top: 440, zIndex: 8 }}>
          <Panel bg={C.green} style={{ padding: "18px 26px 10px", display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div style={big(96, C.white)}>+20</div>
            <div style={big(40, C.white)}>naye order</div>
          </Panel>
        </Pop>
      </Camera>
      <Sfx at={five - 4} name="ding" vol={0.45} />
      <Sfx at={kahani - 4} name="pop" vol={0.4} />
      <Sfx at={bees - 4} name="ding" vol={0.4} />
    </SceneShell>
  );
};

/* ===== S5: three fixes ===== */
export const S5Fixes: React.FC<{ dur: number }> = ({ dur }) => (
  <FixBoard
    dur={dur}
    tag={TAG}
    mouth={sceneMouth("s5")}
    sub="Bura review = mauka"
    marks={[cue("s5", "bura"), cue("s5", "galti"), cue("s5", "aur")]}
    fixes={["Chhupao mat: 24 ghante mein public jawab", "Galti maan ke theek karo", "Theek hone ki kahani post karo"]}
  />
);

/* ===== S6: CTA ===== */
export const S6Cta: React.FC<{ dur: number }> = ({ dur }) => (
  <CtaScene
    dur={dur}
    tag={TAG}
    mouth={sceneMouth("s6")}
    keyword="STAR"
    typeAt={cue("s6", "star") - 8}
    giftAt={cue("s6", "template") - 8}
    giftTitle="Bure Review ke Jawab · 5 Template"
    giftSub="free · copy karo, apna naam daalo"
    giftIcon={<GiftDoc text="★" color={C.violet} />}
    nextAt={cue("s6", "kal")}
    nextNum="#50"
    nextLabel="KAL DOPAHAR 1 BAJE · AGLA CASE"
    next={
      <>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={big(52)}>Rohit ne</div>
          <div style={{ ...big(56, C.white), background: C.violet, borderRadius: 16, padding: "8px 20px 0" }}>apna hi product</div>
        </div>
        <div style={big(52)}>order kiya, kya pata chala?</div>
      </>
    }
    followAt={cue("s6", "follow")}
  />
);
