// CASE #44 LAUNCH — cartoon look (29 Nov 2026).
import React from "react";
import { useCurrentFrame } from "remotion";
import { Person, ROHIT } from "../../components/Cartoon";
import { Camera } from "../../components/fx";
import { HookTitle, LINE, Place, makeMouth } from "../../components/format";
import { Chip, SceneShell, Sfx } from "../../components/kit";
import { Bottle } from "../../components/props";
import { MoneyRoom } from "../../components/sets";
import { CtaScene, FixBoard, GiftDoc, MaanLo, MathCard, Panel, Pop, big, body } from "../../components/toon";
import { Stamp } from "../../components/widgets";
import { C } from "../../theme";
import { Crowd } from "../case42/scenes";
import { T, cue } from "./timeline";

const sceneMouth = makeMouth(T);
const TAG = "CASE #44";

/** New product with a NEW flag. */
export const NewProduct: React.FC<{ w?: number }> = ({ w = 200 }) => (
  <div style={{ position: "relative" }}>
    <Bottle level={0.85} w={w} color="#7FC8E8" label="FACE" />
    <div style={{ position: "absolute", left: w * 0.55, top: w * 0.15 }}>
      <Chip size={w * 0.14} bg={C.red} border={LINE}>
        NEW
      </Chip>
    </div>
  </div>
);

/** Ad card: Sponsored + spend. */
const AdCard: React.FC<{ spend: string; orders?: React.ReactNode }> = ({ spend, orders }) => (
  <Panel style={{ width: 380, padding: "20px 24px 18px", display: "flex", flexDirection: "column", gap: 10 }}>
    <div style={body(24, C.muted)}>Sponsored · Ad</div>
    <div style={big(66, C.red)}>{spend}</div>
    {orders}
  </Panel>
);

/* ===== S1: hook ===== */
export const S1Hook: React.FC<{ dur: number }> = ({ dur }) => {
  const ads = cue("s1", "₹20,000");
  const purane = cue("s1", "purane");
  const nahi = cue("s1", "bataya hi nahi");
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[nahi]} push={0.03}>
        <MoneyRoom />
        <HookTitle
          top={300}
          lines={[
            { text: "D2C founders, yeh galti mat karna", at: -10, kind: "plain", size: 54, rot: 0 },
            { text: "Launch pe ₹20,000 ads,", at: -8, kind: "plain", size: 80, rot: -1 },
            { text: "1,000 purano ko bataya nahi", at: -6, kind: "red", size: 64, rot: 2 },
          ]}
        />
        <div style={{ position: "absolute", left: 80, top: 640, zIndex: 6 }}>
          <NewProduct w={190} />
        </div>
        <Pop at={ads} style={{ position: "absolute", left: 80, top: 1040, zIndex: 7 }}>
          <Chip size={34} bg={C.red} border={LINE}>
            ADS · ₹20,000
          </Chip>
        </Pop>
        <div style={{ position: "absolute", left: 420, top: 660, zIndex: 6 }}>
          <Crowd from={purane - 6} to={purane + 10} s={70} />
        </div>
        <div style={{ position: "absolute", left: 470, top: 1080, zIndex: 9 }}>
          <Stamp at={nahi} text="MESSAGE: 0" size={64} rotate={-5} color={C.red} />
        </div>
      </Camera>
      <Sfx at={1} name="whoosh" vol={0.4} />
      <Sfx at={ads - 4} name="pop" vol={0.4} />
      <Sfx at={purane - 4} name="swish" vol={0.35} />
      <Sfx at={nahi} name="stamp" vol={0.45} />
    </SceneShell>
  );
};

/* ===== S2: new face wash, ads bring 15 orders ===== */
export const S2Ads: React.FC<{ dur: number }> = ({ dur }) => {
  const ads = cue("s2", "ads");
  const n15 = cue("s2", "15");
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[n15]} push={0.02}>
        <MoneyRoom />
        <Pop at={0} style={{ position: "absolute", left: 120, top: 420, zIndex: 6 }}>
          <NewProduct w={210} />
        </Pop>
        <Pop at={ads} style={{ position: "absolute", left: 600, top: 400, zIndex: 7 }}>
          <AdCard
            spend="₹20,000"
            orders={
              <Pop at={n15} dist={20}>
                <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
                  <div style={big(84, LINE)}>15</div>
                  <div style={big(44)}>order</div>
                </div>
              </Pop>
            }
          />
        </Pop>
        <Place x={560} y={820} s={0.74} z={5}>
          <Person look={ROHIT} seed="r442" track={[{ at: -100, pose: "hold", mood: "happy" }, { at: n15 + 6, pose: "idle", mood: "neutral" }]} />
        </Place>
      </Camera>
      <Sfx at={ads - 4} name="pop" vol={0.4} />
      <Sfx at={n15 - 2} name="tick" vol={0.35} />
    </SceneShell>
  );
};

/* ===== S3: 1,000 old customers who trust him — not one message ===== */
export const S3Old: React.FC<{ dur: number }> = ({ dur }) => {
  const hazaar = cue("s3", "1,000");
  const bharosa = cue("s3", "bharosa");
  const nahi = cue("s3", "nahi");
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[nahi]} push={0.02}>
        <MoneyRoom />
        <Pop at={hazaar} style={{ position: "absolute", left: 0, right: 0, top: 300, display: "flex", justifyContent: "center", zIndex: 8 }}>
          <Chip size={32} bg={C.violet} color={C.white} border={LINE}>
            1,000 PURANE CUSTOMERS
          </Chip>
        </Pop>
        <div style={{ position: "absolute", left: 150, top: 410, zIndex: 6 }}>
          <Crowd from={hazaar - 4} to={hazaar + 14} s={84} />
        </div>
        <Pop at={bharosa} style={{ position: "absolute", left: 130, top: 990, zIndex: 8 }}>
          <Chip size={34} bg={C.green} border={LINE}>
            PEHLE SE BHAROSA ✓
          </Chip>
        </Pop>
        <div style={{ position: "absolute", left: 560, top: 1060, zIndex: 9 }}>
          <Stamp at={nahi} text="0 MESSAGE" size={64} rotate={-6} color={C.red} />
        </div>
      </Camera>
      <Sfx at={hazaar - 4} name="swish" vol={0.35} />
      <Sfx at={bharosa - 4} name="ding" vol={0.35} />
      <Sfx at={nahi} name="stamp" vol={0.45} />
    </SceneShell>
  );
};

/* ===== S4: 5% of them = 50 orders at ₹0 ad spend ===== */
export const S4Math: React.FC<{ dur: number }> = ({ dur }) => {
  const maan = cue("s4", "maan");
  const p5 = cue("s4", "5%");
  const n50 = cue("s4", "50");
  const zero = cue("s4", "₹0");
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[zero]} push={0.02}>
        <MoneyRoom />
        <MaanLo at={maan} />
        <div style={{ position: "absolute", left: 70, top: 400, zIndex: 6 }}>
          <MathCard
            w={940}
            title="1,000 PURANE CUSTOMERS KO MESSAGE"
            rows={[
              { at: p5, label: "Kitno ne liya", value: "5%" },
              { at: n50, label: "Order", value: "50", color: C.green },
            ]}
            total={{ at: zero, label: "Ad ka kharcha", value: "₹0", color: C.green }}
          />
        </div>
        <Pop at={maan + 4} style={{ position: "absolute", left: 0, right: 0, top: 960, display: "flex", justifyContent: "center", zIndex: 8 }}>
          <Panel style={{ padding: "16px 28px 8px", display: "flex", alignItems: "center", gap: 16 }}>
            <div style={body(28, C.muted)}>ADS SE</div>
            <div style={big(50)}>15 order · ₹20,000</div>
          </Panel>
        </Pop>
      </Camera>
      <Sfx at={p5 - 4} name="tick" vol={0.35} />
      <Sfx at={n50 - 4} name="tick" vol={0.35} />
      <Sfx at={zero - 4} name="ding" vol={0.45} />
    </SceneShell>
  );
};

/* ===== S5: three fixes ===== */
export const S5Fixes: React.FC<{ dur: number }> = ({ dur }) => (
  <FixBoard
    dur={dur}
    tag={TAG}
    mouth={sceneMouth("s5")}
    sub="Launch, purano se shuru"
    marks={[cue("s5", "launch"), cue("s5", "unhe"), cue("s5", "aur")]}
    fixes={["Launch se pehle WhatsApp pe batao", "Unhe 2 din ka early price", "Reviews aane ke baad ads chalao"]}
  />
);

/* ===== S6: CTA ===== */
export const S6Cta: React.FC<{ dur: number }> = ({ dur }) => (
  <CtaScene
    dur={dur}
    tag={TAG}
    mouth={sceneMouth("s6")}
    keyword="LAUNCH"
    typeAt={cue("s6", "launch") - 8}
    giftAt={cue("s6", "launch plan") - 8}
    giftTitle="7 Din ka Launch Plan"
    giftSub="free · din-ba-din kya bhejna hai"
    giftIcon={<GiftDoc text="7" color={C.red} />}
    nextAt={cue("s6", "kal")}
    nextNum="#45"
    nextLabel="KAL DOPAHAR 1 BAJE · AGLA CASE"
    next={
      <>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={big(52)}>Saal ke</div>
          <div style={{ ...big(56, C.white), background: C.violet, borderRadius: 16, padding: "8px 20px 0" }}>8 bade sale mauke,</div>
        </div>
        <div style={big(52)}>aapke calendar mein hain?</div>
      </>
    }
    followAt={cue("s6", "follow")}
  />
);
