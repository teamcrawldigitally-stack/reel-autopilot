// CASE #42 BARTER — cartoon look (29 Nov 2026).
import React from "react";
import { useCurrentFrame } from "remotion";
import { Parcel, Person, ROHIT } from "../../components/Cartoon";
import { Camera } from "../../components/fx";
import { HookTitle, LINE, Place, makeMouth } from "../../components/format";
import { Chip, SceneShell, Sfx } from "../../components/kit";
import { MoneyRoom } from "../../components/sets";
import { CtaScene, FixBoard, Folk, GiftDoc, MathCard, Panel, Pop, big, body, ramp } from "../../components/toon";
import { Stamp } from "../../components/widgets";
import { C } from "../../theme";
import { T, cue } from "./timeline";

const sceneMouth = makeMouth(T);
const TAG = "CASE #42";
const TINTS = ["#FFD6E0", "#D6E8FF", "#DFF5D8", "#FFF0C2", "#E9DDFF"];
const SKIN = ["#F2C79B", "#C98E5A", "#E7B38B", "#8D5A3B"];
const CITIES = ["Delhi", "Pune", "Indore", "Patna", "Surat", "Kochi", "Jaipur", "Nagpur", "Bhopal", "Ranchi", "Mysuru", "Agra", "Lucknow", "Goa", "Kanpur", "Vizag", "Ajmer", "Udaipur", "Nashik", "Siliguri"];

/** 20 small creators, each appears in turn from `from` to `to`. */
export const Crowd: React.FC<{ from: number; to: number; s?: number; cols?: number; color?: string }> = ({ from, to, s = 74, cols = 5, color }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, ${s * 1.45}px)`, rowGap: s * 0.25, justifyItems: "center" }}>
      {Array.from({ length: 20 }).map((_, i) => {
        const at = from + ((to - from) * i) / 19;
        const p = ramp(f, at - 4, at + 4);
        return (
          <div key={i} style={{ opacity: p, transform: `scale(${0.6 + 0.4 * p})` }}>
            <Folk s={s} color={color ?? SKIN[i % 4]} />
          </div>
        );
      })}
    </div>
  );
};

/* ===== S1: hook ===== */
export const S1Hook: React.FC<{ dur: number }> = ({ dur }) => {
  const ya = cue("s1", "ya");
  const product = cue("s1", "sirf product");
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[ya]} push={0.03}>
        <MoneyRoom />
        <HookTitle
          top={300}
          lines={[
            { text: "D2C brand chalate ho?", at: -10, kind: "plain", size: 54, rot: 0 },
            { text: "1 influencer ko ₹50,000?", at: -8, kind: "plain", size: 78, rot: -1 },
            { text: "ya 20 creators ko product?", at: -6, kind: "violet", size: 68, rot: 2 },
          ]}
        />
        <div style={{ position: "absolute", left: 70, top: 690, zIndex: 6 }}>
          <Panel style={{ width: 340, padding: "26px 0 22px", display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
            <Folk s={170} color={C.lavender} />
            <Chip size={34} bg={C.red} border={LINE}>
              ₹50,000
            </Chip>
          </Panel>
        </div>
        <div style={{ position: "absolute", left: 450, top: 650, zIndex: 6 }}>
          <Crowd from={ya - 4} to={ya + 18} s={66} />
        </div>
        <Pop at={product} style={{ position: "absolute", left: 520, top: 1150, zIndex: 8 }}>
          <Chip size={34} bg={C.green} border={LINE}>
            SIRF PRODUCT · ₹0 FEES
          </Chip>
        </Pop>
      </Camera>
      <Sfx at={1} name="whoosh" vol={0.4} />
      <Sfx at={ya - 4} name="swish" vol={0.4} />
      <Sfx at={product - 2} name="pop" vol={0.4} />
    </SceneShell>
  );
};

/* ===== S2: last time, ₹50,000 → one video ===== */
export const S2Big: React.FC<{ dur: number }> = ({ dur }) => {
  const amt = cue("s2", "₹50,000");
  const vid = cue("s2", "ek video");
  const khatam = cue("s2", "khatam");
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[khatam]} push={0.02}>
        <MoneyRoom />
        <div style={{ position: "absolute", left: 0, right: 0, top: 300, display: "flex", justifyContent: "center", zIndex: 8 }}>
          <Chip size={30} bg={C.white} color={LINE} border={LINE}>
            PICHHLI BAAR
          </Chip>
        </div>
        <Pop at={amt} style={{ position: "absolute", left: 540, top: 420, zIndex: 6 }}>
          <Panel style={{ width: 440, padding: "24px 0 22px", display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
            <div style={body(26, C.muted)}>BADA INFLUENCER</div>
            <Folk s={150} color={C.lavender} />
            <div style={big(84, C.red)}>₹50,000</div>
          </Panel>
        </Pop>
        <Pop at={vid} style={{ position: "absolute", left: 580, top: 900, zIndex: 7 }}>
          <Panel style={{ padding: "18px 26px 12px", display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ width: 0, height: 0, borderTop: "20px solid transparent", borderBottom: "20px solid transparent", borderLeft: `32px solid ${LINE}` }} />
            <div style={big(50)}>Sirf 1 video</div>
          </Panel>
        </Pop>
        <div style={{ position: "absolute", left: 560, top: 1080, zIndex: 9 }}>
          <Stamp at={khatam} text="BAAT KHATAM" size={58} rotate={-6} color={C.muted} />
        </div>
        <Place x={100} y={760} s={0.8} z={5}>
          <Person look={ROHIT} seed="r422" track={[{ at: -100, pose: "idle", mood: "happy" }, { at: khatam - 4, pose: "shrug", mood: "sad" }]} />
        </Place>
      </Camera>
      <Sfx at={amt - 4} name="pop" vol={0.4} />
      <Sfx at={vid - 4} name="pop" vol={0.35} />
      <Sfx at={khatam} name="stamp" vol={0.4} />
    </SceneShell>
  );
};

/* ===== S3: this time, 20 creators × ₹400 product = ₹8,000 ===== */
export const S3Small: React.FC<{ dur: number }> = ({ dur }) => {
  const bees = cue("s3", "20");
  const bheja = cue("s3", "bheja");
  const p400 = cue("s3", "₹400");
  const x20 = cue("s3", "20", 2);
  const tot = cue("s3", "₹8,000");
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[tot]} push={0.02}>
        <MoneyRoom />
        <div style={{ position: "absolute", left: 0, right: 0, top: 300, display: "flex", justifyContent: "center", zIndex: 8 }}>
          <Chip size={30} bg={C.violet} color={C.white} border={LINE}>
            IS BAAR · 20 CHHOTE CREATORS
          </Chip>
        </div>
        <div style={{ position: "absolute", left: 120, top: 400, zIndex: 6 }}>
          <Crowd from={bees} to={bheja + 6} s={70} />
        </div>
        <div style={{ position: "absolute", left: 150, top: 840, zIndex: 7 }}>
          <MathCard
            w={780}
            size={46}
            rows={[
              { at: p400, label: "Product", value: "₹400" },
              { at: x20, label: "Kitni baar", value: "× 20" },
            ]}
            total={{ at: tot, label: "Kharcha", value: "₹8,000", color: C.green }}
          />
        </div>
        <Pop at={bheja} style={{ position: "absolute", left: 820, top: 700, zIndex: 8 }}>
          <Parcel w={180} tag="PR" />
        </Pop>
      </Camera>
      <Sfx at={bees - 4} name="swish" vol={0.35} />
      <Sfx at={p400 - 4} name="tick" vol={0.35} />
      <Sfx at={x20 - 4} name="tick" vol={0.35} />
      <Sfx at={tot - 4} name="ding" vol={0.4} />
    </SceneShell>
  );
};

/* ===== S4: 20 videos, different faces and cities, best one runs as an ad ===== */
export const S4Videos: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const bees = cue("s4", "20");
  const shehar = cue("s4", "shehar");
  const ad = cue("s4", "ad");
  const best = 7;
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[ad]} push={0.02}>
        <MoneyRoom />
        <div style={{ position: "absolute", left: 80, top: 330, display: "grid", gridTemplateColumns: "repeat(5, 170px)", gap: 14, zIndex: 6 }}>
          {Array.from({ length: 20 }).map((_, i) => {
            const at = bees + i * 1.2;
            const p = ramp(f, at - 4, at + 4);
            const hi = i === best ? ramp(f, ad - 6, ad + 6) : 0;
            return (
              <div key={i} style={{ position: "relative", width: 170, height: 196, borderRadius: 18, border: `5px solid ${hi > 0.5 ? C.green : LINE}`, background: TINTS[(i * 3) % 5], boxSizing: "border-box", opacity: p * (f >= ad && i !== best ? 0.45 : 1), transform: `scale(${(0.7 + 0.3 * p) * (1 + hi * 0.12)})`, zIndex: i === best ? 3 : 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 4 }}>
                <Folk s={64} color={SKIN[i % 4]} />
                <div style={{ opacity: ramp(f, shehar - 6 + i * 0.4, shehar + 2 + i * 0.4), ...body(20, LINE) }}>{CITIES[i]}</div>
              </div>
            );
          })}
        </div>
        <div style={{ position: "absolute", left: 300, top: 1120, zIndex: 9 }}>
          <Stamp at={ad} text="BEST WALI → AD MEIN" size={56} rotate={-4} color={C.green} />
        </div>
      </Camera>
      <Sfx at={bees - 2} name="swish" vol={0.35} />
      <Sfx at={shehar - 4} name="tick" vol={0.3} />
      <Sfx at={ad} name="stamp" vol={0.45} />
    </SceneShell>
  );
};

/* ===== S5: three fixes ===== */
export const S5Fixes: React.FC<{ dur: number }> = ({ dur }) => (
  <FixBoard
    dur={dur}
    tag={TAG}
    mouth={sceneMouth("s5")}
    sub="Product bhejo, sahi tarike se"
    marks={[cue("s5", "creator"), cue("s5", "product"), cue("s5", "pehle")]}
    fixes={["Asli comments wale creator chuno", "Product ke saath chhota brief", "Pehle poocho: ad mein chala sakte?"]}
  />
);

/* ===== S6: CTA ===== */
export const S6Cta: React.FC<{ dur: number }> = ({ dur }) => (
  <CtaScene
    dur={dur}
    tag={TAG}
    mouth={sceneMouth("s6")}
    keyword="BARTER"
    typeAt={cue("s6", "barter") - 8}
    giftAt={cue("s6", "message") - 8}
    giftTitle="Creator ko bhejne wala Message"
    giftSub="free · copy karo, bhejo"
    giftIcon={<GiftDoc text="PR" color={C.violet} />}
    nextAt={cue("s6", "kal")}
    nextNum="#43"
    nextLabel="KAL DOPAHAR 1 BAJE · AGLA CASE"
    next={
      <>
        <div style={big(52)}>Supplier se kaunsa ek sawaal,</div>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={big(52)}>saal ke</div>
          <div style={{ ...big(56, C.white), background: C.green, borderRadius: 16, padding: "8px 20px 0" }}>lakhon bachata hai?</div>
        </div>
      </>
    }
    followAt={cue("s6", "follow")}
  />
);
