// CASE #39 GST — cartoon look (29 Nov 2026).
import React from "react";
import { useCurrentFrame } from "remotion";
import { Person, ROHIT } from "../../components/Cartoon";
import { Camera } from "../../components/fx";
import { HookTitle, LINE, Place, makeMouth } from "../../components/format";
import { Chip, SceneShell, Sfx } from "../../components/kit";
import { MoneyRoom } from "../../components/sets";
import { CtaScene, FixBoard, MaanLo, Panel, PriceTag, Pop, StackBar, Think, Verdict, big, body, ramp } from "../../components/toon";
import { Stamp } from "../../components/widgets";
import { C } from "../../theme";
import { T, cue } from "./timeline";

const sceneMouth = makeMouth(T);
const TAG = "CASE #39";

/** ₹499 tag with the ₹76 GST slice pulling away. */
export const GstTag: React.FC<{ p: number; w?: number }> = ({ p, w = 420 }) => (
  <div style={{ position: "relative", width: w + 260, height: w * 1.0 }}>
    <div style={{ position: "absolute", left: 0, top: 70 }}>
      <PriceTag price="₹499" w={w} sub="MRP · GST andar" rot={-5} />
    </div>
    <div style={{ position: "absolute", left: w - 40 + p * 90, top: 120 + p * 170, opacity: p, transform: `rotate(${8 + p * 6}deg)` }}>
      <Panel bg={C.red} style={{ padding: "16px 26px 8px", display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={body(26, C.white)}>GST</div>
        <div style={big(84, C.white)}>₹76</div>
      </Panel>
    </div>
  </div>
);

/* ===== S1: hook ===== */
export const S1Hook: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const c76 = cue("s1", "₹76");
  const gst = cue("s1", "gst");
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[c76]} push={0.03}>
        <MoneyRoom />
        <HookTitle
          top={300}
          lines={[
            { text: "₹499 mein becha,", at: -8, kind: "plain", size: 88, rot: -1 },
            { text: "₹76 toh GST ke the", at: -6, kind: "red", size: 84, rot: 2 },
          ]}
        />
        <div style={{ position: "absolute", left: 70, top: 720, zIndex: 6 }}>
          <GstTag p={ramp(f, c76 - 6, c76 + 10)} w={400} />
        </div>
        <Place x={690} y={760} s={0.78} z={5}>
          <Person look={ROHIT} seed="r391" track={[{ at: -100, pose: "idle", mood: "happy" }, { at: gst - 2, pose: "shrug", mood: "shock" }]} />
        </Place>
      </Camera>
      <Sfx at={1} name="whoosh" vol={0.4} />
      <Sfx at={c76 - 4} name="swish" vol={0.45} />
      <Sfx at={gst} name="error" vol={0.25} />
    </SceneShell>
  );
};

/* ===== S2: Rohit thinks the full ₹499 is his ===== */
export const S2Think: React.FC<{ dur: number }> = ({ dur }) => {
  const socha = cue("s2", "socha");
  const maan = cue("s2", "maan");
  const p18 = cue("s2", "18%");
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[p18]} push={0.02}>
        <MoneyRoom />
        <Pop at={0} style={{ position: "absolute", left: 90, top: 470, zIndex: 6 }}>
          <PriceTag price="₹499" w={380} rot={-4} />
        </Pop>
        <Pop at={socha} style={{ position: "absolute", left: 520, top: 380, zIndex: 8 }}>
          <Think w={470} right>
            <div style={big(50)}>
              Poora <span style={{ color: C.green }}>₹499</span>
              <br />
              mera hai!
            </div>
          </Think>
        </Pop>
        <MaanLo at={maan} />
        <div style={{ position: "absolute", left: 120, top: 1000, zIndex: 9 }}>
          <Stamp at={p18} text="18% GST" size={78} rotate={-7} color={C.red} />
        </div>
        <Place x={560} y={720} s={0.82} z={5}>
          <Person look={ROHIT} seed="r392" track={[{ at: -100, pose: "cheer", mood: "grin" }, { at: p18, pose: "shrug", mood: "shock" }]} />
        </Place>
      </Camera>
      <Sfx at={socha - 4} name="pop" vol={0.4} />
      <Sfx at={p18} name="stamp" vol={0.45} />
    </SceneShell>
  );
};

/* ===== S3: ₹423 Rohit, ₹76 sarkar ===== */
export const S3Split: React.FC<{ dur: number }> = ({ dur }) => {
  const r = cue("s3", "₹423");
  const s = cue("s3", "₹76");
  const gina = cue("s3", "gina");
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[s, gina]} push={0.02}>
        <MoneyRoom />
        <div style={{ position: "absolute", left: 0, right: 0, top: 300, display: "flex", justifyContent: "center", zIndex: 8 }}>
          <Chip size={30} bg={C.white} color={LINE} border={LINE}>
            ₹499 KA EK ORDER
          </Chip>
        </div>
        <div style={{ position: "absolute", left: 90, top: 420, zIndex: 6 }}>
          <StackBar
            w={900}
            h={150}
            segs={[
              { label: "Rohit ke", amount: "₹423", frac: 423 / 499, color: C.green, at: r },
              { label: "Sarkar ke (GST)", amount: "₹76", frac: 76 / 499, color: C.red, at: s },
            ]}
          />
        </div>
        <Pop at={gina} style={{ position: "absolute", left: 70, top: 840, zIndex: 8 }}>
          <Panel style={{ padding: "24px 30px 18px", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 14 }}>
            <div style={body(28, C.muted)}>ROHIT KA HISAAB</div>
            <div style={big(54)}>Profit gina ₹499 pe</div>
            <Verdict ok={false} text="GALAT" size={34} />
          </Panel>
        </Pop>
        <Place x={700} y={780} s={0.8} z={5}>
          <Person look={ROHIT} seed="r393" track={[{ at: -100, pose: "idle", mood: "neutral" }, { at: s, pose: "sad", mood: "sad" }]} />
        </Place>
      </Camera>
      <Sfx at={r - 4} name="whoosh" vol={0.35} />
      <Sfx at={s - 4} name="pop" vol={0.45} />
      <Sfx at={gina - 2} name="error" vol={0.3} />
    </SceneShell>
  );
};

/* ===== S4: 5% vs 18% on every order ===== */
const RateCard: React.FC<{ rate: string; amt: string; at: number; color: string }> = ({ rate, amt, at, color }) => (
  <Pop at={at}>
    <Panel style={{ width: 400, padding: "26px 20px 22px", display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
      <Chip size={32} bg={color} border={LINE}>
        {rate} GST
      </Chip>
      <div style={body(28, C.muted)}>₹499 mein se</div>
      <div style={big(130, color)}>{amt}</div>
    </Panel>
  </Pop>
);

export const S4Rates: React.FC<{ dur: number }> = ({ dur }) => {
  const a = cue("s4", "5%");
  const b = cue("s4", "18%");
  const har = cue("s4", "har order");
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[b, har]} push={0.02}>
        <MoneyRoom />
        <div style={{ position: "absolute", left: 90, right: 90, top: 440, display: "flex", justifyContent: "space-between", zIndex: 6 }}>
          <RateCard rate="5%" amt="₹24" at={a} color={C.violet} />
          <RateCard rate="18%" amt="₹76" at={b} color={C.red} />
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 1010, display: "flex", justifyContent: "center", zIndex: 9 }}>
          <Stamp at={har} text="HAR ORDER PE" size={70} rotate={-4} color={C.red} />
        </div>
      </Camera>
      <Sfx at={a - 4} name="pop" vol={0.4} />
      <Sfx at={b - 4} name="pop" vol={0.45} />
      <Sfx at={har} name="stamp" vol={0.45} />
    </SceneShell>
  );
};

/* ===== S5: three fixes ===== */
export const S5Fixes: React.FC<{ dur: number }> = ({ dur }) => (
  <FixBoard
    dur={dur}
    tag={TAG}
    mouth={sceneMouth("s5")}
    sub="Price ₹499 · GST andar hai"
    marks={[cue("s5", "pehle"), cue("s5", "profit"), cue("s5", "input credit")]}
    fixes={["GST rate pakka karo", "Profit, GST nikaal ke gino", "Input credit lo · CA se poocho"]}
  />
);

/* ===== S6: CTA ===== */
const CalcIcon: React.FC = () => (
  <svg width={92} height={92} viewBox="0 0 92 92">
    <rect x={14} y={6} width={64} height={80} rx={12} fill={C.white} stroke={LINE} strokeWidth={5} />
    <rect x={24} y={16} width={44} height={18} rx={4} fill={C.green} stroke={LINE} strokeWidth={4} />
    {[0, 1, 2].map((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={24 + c * 16} y={42 + r * 14} width={10} height={9} rx={2} fill={LINE} />))}
  </svg>
);

export const S6Cta: React.FC<{ dur: number }> = ({ dur }) => (
  <CtaScene
    dur={dur}
    tag={TAG}
    mouth={sceneMouth("s6")}
    keyword="GST"
    typeAt={cue("s6", "gst") - 8}
    giftAt={cue("s6", "calculator") - 8}
    giftTitle="Price ka GST Calculator"
    giftSub="free · price daalo, GST alag dikhega"
    giftIcon={<CalcIcon />}
    nextAt={cue("s6", "kal")}
    nextNum="#40"
    nextLabel="KAL DOPAHAR 1 BAJE · AGLA CASE"
    next={
      <>
        <div style={big(52)}>Price badhaya, customer kam,</div>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={big(52)}>phir bhi</div>
          <div style={{ ...big(58, C.white), background: C.green, borderRadius: 16, padding: "8px 20px 0" }}>profit zyada?</div>
        </div>
      </>
    }
    followAt={cue("s6", "follow")}
  />
);
