// CASE #45 SAAL — cartoon look (29 Nov 2026).
import React from "react";
import { useCurrentFrame } from "remotion";
import { Person, ROHIT } from "../../components/Cartoon";
import { Camera } from "../../components/fx";
import { HookTitle, LINE, Place, makeMouth } from "../../components/format";
import { Chip, SceneShell, Sfx } from "../../components/kit";
import { MoneyRoom } from "../../components/sets";
import { CtaScene, FixBoard, GiftDoc, Panel, Pop, Verdict, big, body, ramp } from "../../components/toon";
import { Stamp } from "../../components/widgets";
import { C } from "../../theme";
import { T, cue } from "./timeline";

const sceneMouth = makeMouth(T);
const TAG = "CASE #45";
const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
/** The 8 moments, by month index. */
export const MOMENTS: Record<number, string> = { 0: "26 Jan sale", 1: "Valentine's", 2: "Holi", 3: "Garmi", 4: "Garmi", 5: "Garmi", 7: "Rakhi · 15 Aug", 9: "Diwali", 10: "Diwali · Shaadi", 11: "Shaadi" };

/** Sales by month: Diwali tall, rest near zero. */
const MonthBars: React.FC<{ raksha: number; w?: number }> = ({ raksha, w = 940 }) => {
  const f = useCurrentFrame();
  const h = [0.06, 0.05, 0.07, 0.05, 0.05, 0.05, 0.05, 0.04, 0.05, 1, 0.55, 0.08];
  const bw = w / 12;
  const rk = ramp(f, raksha - 6, raksha + 4);
  return (
    <Panel style={{ width: w + 40, padding: "24px 20px 16px" }}>
      <div style={{ display: "flex", alignItems: "flex-end", height: 360, gap: 0 }}>
        {h.map((v, i) => {
          const p = 1;
          const isAug = i === 7;
          return (
            <div key={i} style={{ width: bw, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
              {i === 9 && <div style={big(40, C.green)}>₹5L</div>}
              {isAug && <div style={{ ...big(40, C.red), opacity: rk }}>₹0?</div>}
              <div style={{ width: bw * 0.66, height: Math.max(10, 280 * v * p), background: i >= 9 && i <= 10 ? C.green : C.lavenderSoft, border: `5px solid ${isAug && rk > 0.3 ? C.red : LINE}`, borderRadius: 8, boxSizing: "border-box" }} />
            </div>
          );
        })}
      </div>
      <div style={{ display: "flex", marginTop: 10 }}>
        {MONTHS.map((m, i) => (
          <div key={m} style={{ width: bw, textAlign: "center", ...body(20, i === 7 && rk > 0.3 ? C.red : C.muted) }}>{m}</div>
        ))}
      </div>
    </Panel>
  );
};

/** 12-month calendar grid; months in `show` light up at their cue with the moment name. */
export const YearGrid: React.FC<{ show: (i: number) => number | null; w?: number; dim?: boolean }> = ({ show, w = 940, dim }) => {
  const f = useCurrentFrame();
  const tw = (w - 3 * 16) / 4;
  return (
    <div style={{ display: "grid", gridTemplateColumns: `repeat(4, ${tw}px)`, gap: 16 }}>
      {MONTHS.map((m, i) => {
        const at = show(i);
        const p = at === null ? 0 : ramp(f, at - 4, at + 6);
        const ev = MOMENTS[i];
        return (
          <div key={m} style={{ height: 150, borderRadius: 18, border: `5px solid ${LINE}`, background: p > 0.5 ? (ev ? "#FFE08A" : C.white) : dim ? "#ECE6FA" : C.white, boxShadow: `5px 5px 0 ${LINE}`, boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6, transform: `scale(${1 + 0.06 * Math.sin(Math.PI * p)})` }}>
            <div style={big(36, C.muted)}>{m}</div>
            {ev && <div style={{ ...body(22, LINE), opacity: p, whiteSpace: "nowrap" }}>{ev}</div>}
          </div>
        );
      })}
    </div>
  );
};

/* ===== S1: hook ===== */
export const S1Hook: React.FC<{ dur: number }> = ({ dur }) => {
  const raksha = cue("s1", "raksha bandhan");
  const aath = cue("s1", "8");
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[raksha, aath]} push={0.03}>
        <MoneyRoom />
        <HookTitle
          top={300}
          lines={[
            { text: "Kya aapke D2C brand mein bhi?", at: -10, kind: "plain", size: 54, rot: 0 },
            { text: "Diwali pe ₹5 lakh sale,", at: -8, kind: "plain", size: 82, rot: -1 },
            { text: "Raksha Bandhan pe ₹0?", at: -6, kind: "red", size: 76, rot: 2 },
          ]}
        />
        <div style={{ position: "absolute", left: 50, top: 640, zIndex: 6 }}>
          <MonthBars raksha={raksha} w={940} />
        </div>
        <Pop at={aath} style={{ position: "absolute", left: 0, right: 0, top: 1150, display: "flex", justifyContent: "center", zIndex: 8 }}>
          <Chip size={36} bg={C.violet} color={C.white} border={LINE}>
            SAAL MEIN 8 BADE MAUKE
          </Chip>
        </Pop>
      </Camera>
      <Sfx at={1} name="whoosh" vol={0.4} />
      <Sfx at={raksha - 2} name="error" vol={0.25} />
      <Sfx at={aath - 4} name="pop" vol={0.45} />
    </SceneShell>
  );
};

/* ===== S2: only Diwali gets planned ===== */
export const S2Diwali: React.FC<{ dur: number }> = ({ dur }) => {
  const diwali = cue("s2", "diwali");
  const baaki = cue("s2", "baaki saal");
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[baaki]} push={0.02}>
        <MoneyRoom />
        <div style={{ position: "absolute", left: 0, right: 0, top: 300, display: "flex", justifyContent: "center", zIndex: 8 }}>
          <Chip size={30} bg={C.white} color={LINE} border={LINE}>
            ROHIT KA CALENDAR
          </Chip>
        </div>
        <div style={{ position: "absolute", left: 70, top: 390, zIndex: 6 }}>
          <YearGrid show={(i) => (i === 9 || i === 10 ? diwali : null)} dim />
        </div>
        <Pop at={baaki} style={{ position: "absolute", left: 70, top: 1000, zIndex: 8 }}>
          <Chip size={34} bg={C.lavenderSoft} color={LINE} border={LINE}>
            BAAKI SAAL · BAS ROZ KA KAAM
          </Chip>
        </Pop>
      </Camera>
      <Sfx at={diwali - 4} name="ding" vol={0.4} />
      <Sfx at={baaki - 4} name="tick" vol={0.35} />
    </SceneShell>
  );
};

/* ===== S3: Holi, Rakhi, shaadi season — no offer, no stock ===== */
export const S3Missed: React.FC<{ dur: number }> = ({ dur }) => {
  const items = [
    { at: cue("s3", "holi"), text: "Holi" },
    { at: cue("s3", "raksha bandhan"), text: "Raksha Bandhan" },
    { at: cue("s3", "shaadi"), text: "Shaadi season" },
  ];
  const na = cue("s3", "na");
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[na]} push={0.02}>
        <MoneyRoom />
        <div style={{ position: "absolute", left: 80, top: 380, display: "flex", flexDirection: "column", gap: 30, zIndex: 6 }}>
          {items.map((it) => (
            <Pop key={it.text} at={it.at}>
              <Panel style={{ width: 640, padding: "20px 28px 14px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20 }}>
                <div style={big(54)}>{it.text}</div>
                <Verdict ok={false} text="MISS" size={30} />
              </Panel>
            </Pop>
          ))}
        </div>
        <div style={{ position: "absolute", left: 60, top: 1000, zIndex: 9 }}>
          <Stamp at={na} text="NA OFFER, NA STOCK" size={60} rotate={-5} color={C.red} />
        </div>
        <Place x={740} y={760} s={0.74} z={5}>
          <Person look={ROHIT} seed="r453" track={[{ at: -100, pose: "idle", mood: "neutral" }, { at: na, pose: "shrug", mood: "sad" }]} />
        </Place>
      </Camera>
      {items.map((it) => (
        <Sfx key={it.text} at={it.at - 4} name="pop" vol={0.35} />
      ))}
      <Sfx at={na} name="stamp" vol={0.45} />
    </SceneShell>
  );
};

/* ===== S4: a moment every 2 months — just not written down ===== */
export const S4Every: React.FC<{ dur: number }> = ({ dur }) => {
  const har = cue("s4", "har");
  const likha = cue("s4", "likha");
  return (
    <SceneShell dur={dur} noExit>
      <Camera dur={dur} punches={[likha]} push={0.02}>
        <MoneyRoom />
        <div style={{ position: "absolute", left: 70, top: 330, zIndex: 6 }}>
          <YearGrid show={(i) => har + i * 3} />
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 1000, display: "flex", justifyContent: "center", zIndex: 9 }}>
          <Stamp at={likha} text="CALENDAR MEIN LIKHA NAHI" size={52} rotate={-4} color={C.red} />
        </div>
      </Camera>
      <Sfx at={har - 2} name="swish" vol={0.35} />
      <Sfx at={likha} name="stamp" vol={0.45} />
    </SceneShell>
  );
};

/* ===== S5: three fixes ===== */
export const S5Fixes: React.FC<{ dur: number }> = ({ dur }) => (
  <FixBoard
    dur={dur}
    tag={TAG}
    mouth={sceneMouth("s5")}
    sub="Har mauka, pehle se ready"
    marks={[cue("s5", "abhi"), cue("s5", "har"), cue("s5", "aur")]}
    fixes={["2027 ka calendar: 8 mauke likho", "45 din pehle: stock + offer pakka", "15 din pehle se posts shuru"]}
  />
);

/* ===== S6: CTA ===== */
export const S6Cta: React.FC<{ dur: number }> = ({ dur }) => (
  <CtaScene
    dur={dur}
    tag={TAG}
    mouth={sceneMouth("s6")}
    keyword="SAAL"
    typeAt={cue("s6", "saal") - 8}
    giftAt={cue("s6", "sale calendar") - 8}
    giftTitle="2027 ka Sale Calendar"
    giftSub="free · 8 mauke, kab kya karna hai"
    giftIcon={<GiftDoc text="2027" color={C.violet} />}
    nextAt={cue("s6", "kal")}
    nextNum="#46"
    nextLabel="KAL DOPAHAR 1 BAJE · AGLA CASE"
    next={
      <>
        <div style={big(52)}>Factory 5,000 piece maange,</div>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={big(52)}>chahiye</div>
          <div style={{ ...big(56, C.white), background: C.red, borderRadius: 16, padding: "8px 20px 0" }}>sirf 500?</div>
        </div>
      </>
    }
    followAt={cue("s6", "follow")}
  />
);
