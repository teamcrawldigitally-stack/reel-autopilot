// CASE #40 HIKE — cartoon look (29 Nov 2026).
import React from "react";
import { useCurrentFrame } from "remotion";
import { Person, ROHIT } from "../../components/Cartoon";
import { Camera } from "../../components/fx";
import { HookTitle, LINE, Place, makeMouth } from "../../components/format";
import { Chip, SceneShell, Sfx } from "../../components/kit";
import { MoneyRoom } from "../../components/sets";
import { Arrow, CtaScene, FixBoard, GiftDoc, MaanLo, MathCard, Panel, PriceTag, Pop, Think, big, body, ramp } from "../../components/toon";
import { Stamp } from "../../components/widgets";
import { C } from "../../theme";
import { T, cue } from "./timeline";

const sceneMouth = makeMouth(T);
const TAG = "CASE #40";

/** Old tag struck out, arrow, new tag. */
export const HikeTags: React.FC<{ p: number; w?: number }> = ({ p, w = 300 }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
    <div style={{ position: "relative" }}>
      <PriceTag price="₹499" w={w} rot={-6} color={C.white} />
      <div style={{ position: "absolute", left: -10, right: -10, top: "58%", height: 12, background: C.red, borderRadius: 6, transform: `rotate(-12deg) scaleX(${p})`, transformOrigin: "0 50%" }} />
    </div>
    <div style={{ opacity: p }}>
      <Arrow w={110} color={LINE} />
    </div>
    <div style={{ opacity: p, transform: `scale(${0.7 + 0.3 * p})` }}>
      <PriceTag price="₹549" w={w} rot={5} color="#FFE08A" />
    </div>
  </div>
);

/* ===== S1: hook ===== */
export const S1Hook: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const badhaya = cue("s1", "badhaya");
  const das = cue("s1", "10");
  const badh = cue("s1", "badh", 2);
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[badh]} push={0.03}>
        <MoneyRoom />
        <HookTitle
          top={300}
          lines={[
            { text: "10 customer kam aaye,", at: -8, kind: "plain", size: 80, rot: -1 },
            { text: "phir bhi profit badha!", at: -6, kind: "green", size: 80, rot: 2 },
          ]}
        />
        <div style={{ position: "absolute", left: 60, top: 760, zIndex: 6 }}>
          <HikeTags p={ramp(f, badhaya - 6, badhaya + 8)} w={270} />
        </div>
        <Pop at={das} style={{ position: "absolute", left: 80, top: 1150, zIndex: 8 }}>
          <Chip size={34} bg={C.red} border={LINE}>
            10 CUSTOMER KAM
          </Chip>
        </Pop>
        <div style={{ position: "absolute", left: 600, top: 1110, zIndex: 9 }}>
          <Stamp at={badh} text="PROFIT ↑" size={70} rotate={-6} color={C.green} />
        </div>
      </Camera>
      <Sfx at={1} name="whoosh" vol={0.4} />
      <Sfx at={badhaya - 4} name="swish" vol={0.4} />
      <Sfx at={das - 2} name="error" vol={0.25} />
      <Sfx at={badh} name="stamp" vol={0.45} />
    </SceneShell>
  );
};

/* ===== S2: Rohit is scared to raise the price ===== */
export const S2Scared: React.FC<{ dur: number }> = ({ dur }) => {
  const mehenga = cue("s2", "mehenga");
  const darta = cue("s2", "darta");
  const socha = cue("s2", "socha");
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[socha]} push={0.02}>
        <MoneyRoom />
        <Pop at={mehenga} style={{ position: "absolute", left: 80, top: 400, zIndex: 7 }}>
          <Panel style={{ padding: "22px 28px 14px", display: "flex", flexDirection: "column", gap: 8 }}>
            <div style={body(26, C.muted)}>BANANE KA KHARCHA</div>
            <div style={big(64, C.red)}>Mehenga ↑</div>
          </Panel>
        </Pop>
        <Pop at={socha} style={{ position: "absolute", left: 470, top: 600, zIndex: 8 }}>
          <Think w={540} right>
            <div style={big(46)}>
              Price badhaya toh
              <br />
              customer
              <br />
              <span style={{ color: C.red }}>bhaag jayenge?</span>
            </div>
          </Think>
        </Pop>
        <Place x={140} y={760} s={0.8} z={5}>
          <Person look={ROHIT} seed="r402" track={[{ at: -100, pose: "idle", mood: "neutral" }, { at: darta - 4, pose: "shrug", mood: "sad" }]} />
        </Place>
      </Camera>
      <Sfx at={mehenga - 4} name="pop" vol={0.4} />
      <Sfx at={socha - 4} name="pop" vol={0.4} />
    </SceneShell>
  );
};

/* ===== S3: before — ₹499, ₹200 × 100 = ₹20,000 ===== */
export const S3Before: React.FC<{ dur: number }> = ({ dur }) => {
  const maan = cue("s3", "maan");
  const p200 = cue("s3", "₹200");
  const sau = cue("s3", "100");
  const tot = cue("s3", "₹20,000");
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[tot]} push={0.02}>
        <MoneyRoom />
        <MaanLo at={maan} />
        <div style={{ position: "absolute", left: 70, top: 420, zIndex: 6 }}>
          <MathCard
            w={940}
            title="PEHLE · PRICE ₹499"
            rows={[
              { at: p200, label: "Profit har order pe", value: "₹200" },
              { at: sau, label: "Orders", value: "× 100" },
            ]}
            total={{ at: tot, label: "Mahine ka profit", value: "₹20,000", color: C.violet }}
          />
        </div>
        <Place x={380} y={950} s={0.62} z={5}>
          <Person look={ROHIT} seed="r403" track={[{ at: -100, pose: "idle", mood: "neutral" }, { at: tot, pose: "idle", mood: "happy" }]} />
        </Place>
      </Camera>
      <Sfx at={p200 - 4} name="tick" vol={0.35} />
      <Sfx at={sau - 4} name="tick" vol={0.35} />
      <Sfx at={tot - 4} name="ding" vol={0.4} />
    </SceneShell>
  );
};

/* ===== S4: after — ₹549, 90 × ₹250 = ₹22,500 ===== */
export const S4After: React.FC<{ dur: number }> = ({ dur }) => {
  const price = cue("s4", "₹549");
  const n90 = cue("s4", "90");
  const p250 = cue("s4", "₹250");
  const tot = cue("s4", "₹22,500");
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[tot]} push={0.02}>
        <MoneyRoom />
        <div style={{ position: "absolute", left: 0, right: 0, top: 300, display: "flex", justifyContent: "center", zIndex: 8 }}>
          <Chip size={30} bg={C.white} color={C.muted} border={LINE}>
            PEHLE · ₹20,000
          </Chip>
        </div>
        <div style={{ position: "absolute", left: 70, top: 400, zIndex: 6 }}>
          <MathCard
            w={940}
            title="AB"
            rows={[
              { at: price, label: "Price", value: "₹549" },
              { at: n90, label: "Orders (10 kam)", value: "× 90", color: C.red },
              { at: p250, label: "Profit har order pe", value: "₹250", color: C.green },
            ]}
            total={{ at: tot, label: "Total profit", value: "₹22,500", color: C.green }}
          />
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 1110, display: "flex", justifyContent: "center", zIndex: 9 }}>
          <Stamp at={tot + 10} text="+ ₹2,500" size={80} rotate={-5} color={C.green} />
        </div>
      </Camera>
      <Sfx at={price - 4} name="tick" vol={0.35} />
      <Sfx at={n90 - 4} name="tick" vol={0.35} />
      <Sfx at={p250 - 4} name="tick" vol={0.35} />
      <Sfx at={tot + 10} name="stamp" vol={0.45} />
    </SceneShell>
  );
};

/* ===== S5: three fixes ===== */
export const S5Fixes: React.FC<{ dur: number }> = ({ dur }) => (
  <FixBoard
    dur={dur}
    tag={TAG}
    mouth={sceneMouth("s5")}
    sub="Price badhao, customer mat khoao"
    marks={[cue("s5", "purane"), cue("s5", "price", 2), cue("s5", "pehle")]}
    fixes={["Purane customers: 1 mahina purani price", "Nayi price ke saath extra, jaise bada pack", "Pehle ek product pe test"]}
  />
);

/* ===== S6: CTA ===== */
export const S6Cta: React.FC<{ dur: number }> = ({ dur }) => (
  <CtaScene
    dur={dur}
    tag={TAG}
    mouth={sceneMouth("s6")}
    keyword="HIKE"
    typeAt={cue("s6", "hike") - 8}
    giftAt={cue("s6", "message") - 8}
    giftTitle="Price Badhane ka Message"
    giftSub="free · customers ko aise batao"
    giftIcon={<GiftDoc text="₹↑" color={C.green} />}
    nextAt={cue("s6", "kal")}
    nextNum="#41"
    nextLabel="KAL DOPAHAR 1 BAJE · AGLA CASE"
    next={
      <>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={big(52)}>DM ka</div>
          <div style={{ ...big(58, C.white), background: C.red, borderRadius: 16, padding: "8px 20px 0" }}>late jawab,</div>
        </div>
        <div style={big(52)}>kitne order kha jaata hai?</div>
      </>
    }
    followAt={cue("s6", "follow")}
  />
);
