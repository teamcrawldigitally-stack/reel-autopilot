// CASE #47 STOCK — cartoon look (29 Nov 2026).
import React from "react";
import { useCurrentFrame } from "remotion";
import { Person, ROHIT } from "../../components/Cartoon";
import { Camera } from "../../components/fx";
import { HookTitle, LINE, Place, makeMouth } from "../../components/format";
import { Chip, SceneShell, Sfx } from "../../components/kit";
import { Bottle } from "../../components/props";
import { MoneyRoom } from "../../components/sets";
import { Carton, CtaScene, FixBoard, GiftDoc, MathCard, Panel, Pop, big, body, ramp } from "../../components/toon";
import { Stamp } from "../../components/widgets";
import { C } from "../../theme";
import { T, cue } from "./timeline";

const sceneMouth = makeMouth(T);
const TAG = "CASE #47";
const PINK = "#F7A8C4";

/** Carton pile; boxes leave one by one between `goFrom` and `goTo`. */
export const StockPile: React.FC<{ n?: number; cols?: number; w?: number; color?: string; goFrom?: number; goTo?: number }> = ({ n = 12, cols = 4, w = 130, color = PINK, goFrom = 9999, goTo = 9999 }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, ${w}px)`, gap: 8 }}>
      {Array.from({ length: n }).map((_, i) => {
        const k = n - 1 - i;
        const at = goFrom + ((goTo - goFrom) * k) / Math.max(1, n - 1);
        const g = ramp(f, at - 4, at + 6);
        return (
          <div key={i} style={{ opacity: 1 - g, transform: `translate(${g * 200}px, ${-g * 60}px) rotate(${g * 12}deg)` }}>
            <Carton w={w} color={color} />
          </div>
        );
      })}
    </div>
  );
};

/* ===== S1: hook ===== */
export const S1Hook: React.FC<{ dur: number }> = ({ dur }) => {
  const nikaalo = cue("s1", "nikaalo");
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[nikaalo]} push={0.03}>
        <MoneyRoom />
        <HookTitle
          top={300}
          lines={[
            { text: "Kya aapke D2C brand ka bhi?", at: -10, kind: "plain", size: 54, rot: 0 },
            { text: "₹2 lakh ka maal pada,", at: -8, kind: "plain", size: 86, rot: -1 },
            { text: "saal khatam se pehle nikaalo", at: -6, kind: "red", size: 64, rot: 2 },
          ]}
        />
        <div style={{ position: "absolute", left: 70, top: 640, zIndex: 6 }}>
          <StockPile n={12} cols={4} w={130} />
        </div>
        <div style={{ position: "absolute", left: 80, top: 1110, zIndex: 8 }}>
          <Chip size={34} bg={C.red} border={LINE}>
            GODOWN · ₹2,00,000 PHANSA
          </Chip>
        </div>
        <Place x={690} y={760} s={0.78} z={5}>
          <Person look={ROHIT} seed="r471" track={[{ at: -100, pose: "shrug", mood: "sad" }, { at: nikaalo, pose: "megaphone", mood: "shout" }]} />
        </Place>
      </Camera>
      <Sfx at={1} name="whoosh" vol={0.4} />
      <Sfx at={nikaalo - 4} name="pop" vol={0.4} />
    </SceneShell>
  );
};

/* ===== S2: 2,000 pieces of one colour at ₹100, nobody buying ===== */
export const S2Stuck: React.FC<{ dur: number }> = ({ dur }) => {
  const n2000 = cue("s2", "2,000");
  const p100 = cue("s2", "₹100");
  const koi = cue("s2", "koi");
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[koi]} push={0.02}>
        <MoneyRoom />
        <div style={{ position: "absolute", left: 0, right: 0, top: 300, display: "flex", justifyContent: "center", zIndex: 8 }}>
          <Chip size={30} bg={C.white} color={LINE} border={LINE}>
            EK COLOUR · PINK
          </Chip>
        </div>
        <div style={{ position: "absolute", left: 70, top: 400, zIndex: 6 }}>
          <MathCard
            w={940}
            rows={[
              { at: n2000, label: "Piece pade hain", value: "2,000" },
              { at: p100, label: "Ek piece", value: "₹100" },
            ]}
            total={{ at: p100 + 12, label: "Phansa paisa", value: "₹2,00,000", color: C.red }}
          />
        </div>
        <div style={{ position: "absolute", left: 80, top: 1000, zIndex: 9 }}>
          <Stamp at={koi} text="KOI NAHI LE RAHA" size={56} rotate={-5} color={C.red} />
        </div>
        <Place x={720} y={900} s={0.62} z={5}>
          <Person look={ROHIT} seed="r472" track={[{ at: -100, pose: "idle", mood: "neutral" }, { at: koi, pose: "sad", mood: "sad" }]} />
        </Place>
      </Camera>
      <Sfx at={n2000 - 4} name="tick" vol={0.35} />
      <Sfx at={p100 - 4} name="tick" vol={0.35} />
      <Sfx at={koi} name="stamp" vol={0.45} />
    </SceneShell>
  );
};

/* ===== S3: takes space, locks money ===== */
export const S3Cost: React.FC<{ dur: number }> = ({ dur }) => {
  const jagah = cue("s3", "jagah");
  const paisa = cue("s3", "paisa");
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[paisa]} push={0.02}>
        <MoneyRoom />
        <div style={{ position: "absolute", left: 50, top: 400, zIndex: 6 }}>
          <StockPile n={12} cols={4} w={120} />
        </div>
        <div style={{ position: "absolute", left: 600, top: 420, display: "flex", flexDirection: "column", gap: 26, zIndex: 8 }}>
          <Pop at={jagah}>
            <Panel style={{ padding: "18px 26px 10px" }}>
              <div style={body(26, C.muted)}>HAR MAHINE</div>
              <div style={big(54, C.red)}>Jagah gheri</div>
            </Panel>
          </Pop>
          <Pop at={paisa}>
            <Panel style={{ padding: "18px 26px 10px" }}>
              <div style={body(26, C.muted)}>HAR MAHINE</div>
              <div style={big(54, C.red)}>Paisa phansa</div>
            </Panel>
          </Pop>
        </div>
        <Place x={400} y={900} s={0.62} z={5}>
          <Person look={ROHIT} seed="r473" track={[{ at: -100, pose: "idle", mood: "neutral" }, { at: paisa, pose: "sad", mood: "sad" }]} />
        </Place>
      </Camera>
      <Sfx at={jagah - 4} name="pop" vol={0.4} />
      <Sfx at={paisa - 4} name="pop" vol={0.4} />
    </SceneShell>
  );
};

/* ===== S4: combo with the best seller + free gift over ₹999 → gone in 2 months ===== */
export const S4Combo: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const combo = cue("s4", "combo");
  const p999 = cue("s4", "₹999");
  const gift = cue("s4", "free gift");
  const do2 = cue("s4", "2");
  const gaya = cue("s4", "gaya");
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[combo, gaya]} push={0.02}>
        <MoneyRoom />
        <Pop at={combo} style={{ position: "absolute", left: 70, top: 330, zIndex: 7 }}>
          <Panel style={{ width: 520, padding: "16px 20px 12px", display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
            <Chip size={28} bg={C.violet} border={LINE}>
              COMBO
            </Chip>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <Bottle level={0.85} w={130} color="#7FC8A9" label="BEST" />
              <div style={big(80)}>+</div>
              <Bottle level={0.85} w={130} color={PINK} label="PINK" />
            </div>
          </Panel>
        </Pop>
        <Pop at={p999} style={{ position: "absolute", left: 620, top: 380, zIndex: 7 }}>
          <Panel style={{ width: 380, padding: "20px 22px 14px", display: "flex", flexDirection: "column", gap: 8 }}>
            <div style={body(26, C.muted)}>₹999+ KE ORDER PE</div>
            <div style={{ ...big(60, C.green), opacity: ramp(f, gift - 6, gift + 2) }}>Free gift</div>
          </Panel>
        </Pop>
        <div style={{ position: "absolute", left: 120, top: 760, zIndex: 6 }}>
          <StockPile n={8} cols={4} w={120} goFrom={do2} goTo={gaya + 4} />
        </div>
        <div style={{ position: "absolute", left: 300, top: 1050, zIndex: 9 }}>
          <Stamp at={gaya} text="2 MAHINE MEIN KHATAM" size={54} rotate={-5} color={C.green} />
        </div>
      </Camera>
      <Sfx at={combo - 4} name="pop" vol={0.4} />
      <Sfx at={p999 - 4} name="pop" vol={0.4} />
      <Sfx at={do2} name="swish" vol={0.35} />
      <Sfx at={gaya} name="stamp" vol={0.45} />
    </SceneShell>
  );
};

/* ===== S5: three fixes ===== */
export const S5Fixes: React.FC<{ dur: number }> = ({ dur }) => (
  <FixBoard
    dur={dur}
    tag={TAG}
    mouth={sceneMouth("s5")}
    sub="Pada maal = phansa paisa"
    marks={[cue("s5", "best seller"), cue("s5", "tay"), cue("s5", "aur")]}
    fixes={["Best seller ke saath combo", "Tay amount ke upar free gift", "Jo bache, reseller ko cost pe"]}
  />
);

/* ===== S6: CTA ===== */
export const S6Cta: React.FC<{ dur: number }> = ({ dur }) => (
  <CtaScene
    dur={dur}
    tag={TAG}
    mouth={sceneMouth("s6")}
    keyword="STOCK"
    typeAt={cue("s6", "stock") - 8}
    giftAt={cue("s6", "tareeke") - 8}
    giftTitle="Stock nikaalne ke 5 Tareeke"
    giftSub="free · combo, gift, reseller"
    giftIcon={<GiftDoc text="5" color={C.green} />}
    nextAt={cue("s6", "kal")}
    nextNum="#48"
    nextLabel="KAL DOPAHAR 1 BAJE · AGLA CASE"
    next={
      <>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={big(52)}>Orders</div>
          <div style={{ ...big(56, C.white), background: C.green, borderRadius: 16, padding: "8px 20px 0" }}>double,</div>
          <div style={big(52)}>profit</div>
          <div style={{ ...big(56, C.white), background: C.red, borderRadius: 16, padding: "8px 20px 0" }}>aadha.</div>
        </div>
        <div style={big(52)}>Kaise?</div>
      </>
    }
    followAt={cue("s6", "follow")}
  />
);
