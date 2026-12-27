// Brand ka Raaz #6: why free delivery starts at ₹499.
import React from "react";
import { AbsoluteFill } from "remotion";
import timing from "../reels/c06/timing.json";
import type { Timing } from "../lib/timeline";
import { Finish, makeCineReel, makeEnd } from "./frame";
import { Beam, Burst, C, Cam, Coin, Confetti, Dust, Glow, L, Pill, Puff, Rays, Shadow, Svg, T, Tag, Title, World, ei, eo, ez, fall, keys, lin, osc, sp, useF, useQ } from "./kit";

const FONT = "AntonRupee, Anton, sans-serif";
const Meter: React.FC<{ v: number; o?: number; y?: number }> = ({ v, o = 1, y = 1392 }) => {
  const k = Math.min(1, v / 499), ok = v >= 499;
  return (
    <World d={0.3} o={o}>
      <div style={{ position: "absolute", left: 130, top: y - 36, width: 820, height: 72, borderRadius: 40, background: "rgba(9,4,40,.86)", border: `5px solid ${ok ? C.green : C.gold}`, overflow: "hidden", boxShadow: `0 0 50px ${ok ? C.green : C.gold}55` }}>
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${k * 100}%`, background: ok ? "linear-gradient(90deg,#19A56B,#46F0A2)" : "linear-gradient(90deg,#E58A12,#FFD75A)" }} />
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 30px", fontFamily: FONT, fontSize: 46, color: "#fff", textShadow: "0 3px 0 rgba(6,2,28,.75)" }}><span>₹{Math.round(v)}</span><span>{ok ? "FREE!" : "₹499"}</span></div>
      </div>
    </World>
  );
};
const B1: React.FC = () => {
  const f = useF(), q = useQ();
  const free = q("b1:free"), aap = q("b1:aapne"), ek = q("b1:ek"), daal = q("b1:daal"), land = daal - 5;
  const open = f < land + 4 ? 0 : sp(f, land + 4, 120, 11), v = 380 + 150 * eo(f, land, land + 12), glowO = lin(f, free, free + 8);
  const go = ei(f, land + 9, land + 36), hop = 26 * Math.exp(-Math.max(0, f - land) / 4) * Math.sin(Math.max(0, f - land) * 0.9);
  return (
    <AbsoluteFill>
      <Cam z={keys(f, [[0, 1.16], [free, 1.04], [ek, 1.08], [land + 9, 1.08], [land + 36, 1.42]])} y={keys(f, [[0, 60], [free, 0], [ek, 20], [land + 36, 40]])} shake={[{ at: land, amp: 10 }]}>
        <L n="c06/road" d={0.62} />
        <Glow x={540} y={570} r={520} c={C.gold} o={0.24 + 0.36 * glowO + 0.05 * osc(f, 22)} d={0.8} sy={0.55} />
        <L n="c06/gate" d={0.8} bright={0.98 + 0.16 * glowO} />
        <L n="c06/bar" d={0.8} r={-78 * open} org="0% 50%" />
        <L n="c06/cart" y={-hop + osc(f, 9, 2) * (1 - lin(f, 20, 40)) - go * 210} s={(0.96 + 0.04 * lin(f, 0, 30)) * (1 - 0.34 * go)} d={1.1} />
        {f >= ek - 4 && f < land + 3 ? <L n="c06/box" at={[540, 905 - fall(f, ek - 4, 760, land - ek + 4)]} w={250} r={-24 + 24 * lin(f, ek - 4, land)} d={1.1} /> : null}
        <Burst at={land} x={540} y={900} r={300} c={C.green} n={16} /><Confetti at={land + 4} x={540} y={760} n={50} pow={34} />
        <Tag x={842} y={1190} t={`₹${Math.round(v)}`} w={270} bump={land} c={v >= 499 ? "green" : "gold"} tc={v >= 499 ? "#06331F" : "#2A1368"} r={5} d={1.1} o={1 - go} />
        <Meter v={v} o={lin(f, free - 6, free + 2)} />
        <Dust n={24} seed="g1" />
      </Cam>
      <Finish />
      <Title first lines={[{ t: "*₹499* pe hi kyun?", at: 0 }]} out="b1:free" size={196} top={226} />
      <Title lines={[{ t: "Bas *₹119* kam!", at: "b1:₹499" }]} out="b1:aur" size={196} top={226} />
      <Title lines={[{ t: "*Ek cheez* aur...", at: "b1:ek" }]} size={196} top={226} />
    </AbsoluteFill>
  );
};
const B2: React.FC = () => {
  const f = useF(), q = useQ();
  const bac = q("b2:bachaane"), n150 = q("b2:₹150"), le = q("b2:le");
  const a = keys(f, [[-8, -9], [bac, -9]]) + 22 * sp(f, n150 + 4, 60, 7), rad = (a * Math.PI) / 180;
  const pan = (s: number) => ({ x: s * 345 * Math.cos(rad), y: s * 345 * Math.sin(rad) + 725 - 972 });
  const l = pan(-1), r = pan(1);
  return (
    <AbsoluteFill>
      <Cam z={keys(f, [[-8, 1.12], [n150, 1.03], [le + 20, 1.09]])} shake={[{ at: n150 + 4, amp: 12 }]}>
        <L n="c06/studio" d={0.7} /><Beam x={540} w2={900} h={1450} o={0.3} />
        <L n="c06/stand" />
        <L n="common/rider" at={[540 + l.x, 1090 + l.y]} w={250} />
        <L n="c06/pan" x={l.x} y={l.y} />
        {f >= n150 - 6 ? <L n="c06/box" at={[540 + r.x, 1108 + r.y - fall(f, n150 - 6, 640, 10)]} w={222} /> : null}
        <L n="c06/pan" x={r.x} y={r.y} />
        <L n="c06/beam" r={a} org="50% 50%" />
        <Pill x={540 + l.x + 6} y={1300 + l.y} size={62} at={-4}>₹40</Pill><Pill x={540 + r.x} y={1300 + r.y} size={78} at={n150 + 2} c={C.red}>₹150</Pill>
        <Dust n={22} seed="g2" />
      </Cam>
      <Finish />
      <Title lines={[{ t: "*₹40* bachaane ko", at: -5 }]} out="b2:₹150" size={176} top={256} />
      <Title lines={[{ t: "^₹150^ kharch!", at: "b2:₹150" }]} size={204} top={246} />
    </AbsoluteFill>
  );
};
const B3: React.FC = () => {
  const f = useF(), q = useQ();
  const dab = q("b3:dabba"), del = q("b3:delivery"), bill = q("b3:bill"), bada = q("b3:bada"), len = 90 + 560 * ez(f, bill, bada + 12);
  return (
    <AbsoluteFill>
      <Cam z={keys(f, [[-8, 1.22], [dab, 1.06], [bill, 1.06], [bada + 24, 1.12]])} y={keys(f, [[-8, -40], [dab, 0]])} shake={[{ at: bada + 12, amp: 8 }]}>
        <L n="c06/shop" d={0.8} /><Glow x={540} y={900} r={620} c="#FFB65A" o={0.28 + 0.04 * osc(f, 30)} d={0.8} />
        <L n="c06/keeper" y={-Math.abs(osc(f, 16, 14)) * (1 - 0.6 * lin(f, dab, dab + 10))} r={osc(f, 32, 1.4)} />
        <L n="common/parcel" at={[198, 1236 - fall(f, dab - 5, 800, 9)]} w={290} o={f >= dab - 5 ? 1 : 0} /><Puff at={dab + 4} x={198} y={1340} r={180} />
        <L n="common/rider" at={[880 + (1 - sp(f, del - 6, 130, 14)) * 640, 1216]} w={390} />
        <T x={198} y={1050} size={150} s={sp(f, dab + 4, 230, 11)} c={C.gold}>1</T><T x={890} y={1000} size={150} s={sp(f, del, 230, 11)} c={C.gold}>1</T>
        {f >= bill - 4 ? (
          <World>
            <div style={{ position: "absolute", left: 398, top: 790, width: 284, height: len, transformOrigin: "50% 0%", transform: `rotate(${osc(f, 40, 1.6)}deg) scale(${sp(f, bill - 4, 200, 14)})`, background: "linear-gradient(90deg,#E9E2F6,#FFFFFF 30%,#FFFFFF 70%,#D9D0EC)", boxShadow: "0 20px 50px rgba(4,1,20,.55)", overflow: "hidden", clipPath: "polygon(0 0,100% 0,100% calc(100% - 14px),93% 100%,86% calc(100% - 14px),79% 100%,72% calc(100% - 14px),65% 100%,58% calc(100% - 14px),51% 100%,44% calc(100% - 14px),37% 100%,30% calc(100% - 14px),23% 100%,16% calc(100% - 14px),9% 100%,0 calc(100% - 14px))" }}>
              <div style={{ fontFamily: FONT, fontSize: 50, color: "#2A1368", textAlign: "center", marginTop: 14 }}>BILL</div>
              {[["Chips", 60], ["Jar", 140], ["Doodh", 70], ["Bread", 110], ["Ek aur cheez", 150]].map(([n, v], i) => <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "0 22px", marginTop: 22, fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 29, color: i === 4 ? "#D7263D" : "#4A3F78" }}><span>{n}</span><span>₹{v}</span></div>)}
              <div style={{ margin: "24px 22px 0", borderTop: "5px dashed #2A1368", paddingTop: 12, fontFamily: FONT, fontSize: 72, color: "#0E7A4A", textAlign: "center" }}>₹530</div>
            </div>
          </World>
        ) : null}
        <Burst at={bada + 12} x={540} y={1330} r={300} c={C.green} />
        {f > bada + 10 ? [0, 1, 2, 3].map((i) => { const t = ((f - bada - 10) / 26 + i / 4) % 1; return <Coin key={i} at={[280 + i * 175, 1180 - t * 460]} w={80} turn={t * 2} o={Math.sin(Math.PI * t)} />; }) : null}
        <Dust n={22} seed="g3" />
      </Cam>
      <Finish />
      <Title lines={[{ t: "Dukaandaar", at: -4 }, { t: "*khush!*", at: "b3:khush" }]} out="b3:dabba" size={164} top={214} />
      <Title lines={[{ t: "Dabba *1*,", at: "b3:dabba" }, { t: "delivery *1*", at: "b3:delivery" }]} out="b3:par" size={164} top={214} />
      <Title lines={[{ t: "Bill *bada!*", at: "b3:bill" }]} size={176} top={222} />
    </AbsoluteFill>
  );
};
const PPL = [{ k: "a", x: 215, j: 156 }, { k: "b", x: 540, j: 222 }, { k: "c", x: 865, j: 112 }];
const Line: React.FC<{ y: number; c?: string; label?: string; o?: number; dash?: boolean; thick?: number; lx?: number }> = ({ y, c = C.gold, label, o = 1, dash, thick = 16, lx = 866 }) => (
  <>
    <World o={o}><div style={{ position: "absolute", left: 40, width: 1000, top: y - thick / 2, height: thick, borderRadius: 10, background: dash ? `repeating-linear-gradient(90deg, ${c} 0 40px, transparent 40px 66px)` : c, boxShadow: dash ? "none" : `0 0 34px ${c}, 0 0 90px ${c}99` }} /></World>
    {label && o > 0.02 ? <Pill x={lx} y={y} size={dash ? 46 : 62} c={c}>{label}</Pill> : null}
  </>
);
const B4: React.FC = () => {
  const f = useF(), q = useQ();
  const avg = q("b4:average"), n4 = q("b4:₹400"), upar = q("b4:thodi"), haath = q("b4:haath"), bas = q("b4:bas");
  const y = keys(f, [[avg, 604], [upar - 4, 604], [upar + 12, 646]]) + (f > haath ? 4 * Math.sin(f * 1.5) * Math.exp(-((f - haath) % 22) / 5) : 0);
  const jump = (i: number) => { const st = haath + 2 + i * 5, t = f < st ? -1 : ((f - st) % 24) / 15; return t >= 0 && t <= 1 ? Math.sin(Math.PI * t) : 0; };
  return (
    <AbsoluteFill>
      <Cam z={keys(f, [[-8, 1.10], [avg, 1.02], [upar, 1.02], [bas + 40, 1.08]])} y={keys(f, [[-8, -40], [avg, 0], [bas + 40, -24]])}>
        <L n="c06/stage" d={0.75} /><Beam x={540} w2={1000} h={1450} o={0.26} />
        {PPL.map(({ k, x, j }, i) => { const u = jump(i), up = f >= haath + 2 + i * 5; return (
          <React.Fragment key={k}>
            <Shadow x={x} y={1296} w={220 - 60 * u} o={0.6 - 0.3 * u} />
            <L n={`c06/${k}${up ? 2 : 1}`} y={-j * u} sy={up && u === 0 ? 0.97 : 1 + 0.008 * osc(f, 30, 1, i * 0.3)} />
            <Glow x={x} y={650} r={130} c="#FFF2C0" o={u > 0.82 ? (u - 0.82) * 5 : 0} />
          </React.Fragment>); })}
        <Line y={778} dash c="#9FE8FF" label="Average ₹400" o={lin(f, avg - 2, avg + 6) * (1 - lin(f, haath - 4, haath + 4))} lx={262} thick={9} />
        <Line y={y} label="₹499" o={sp(f, -4, 90, 15)} />
        {PPL.map((p, i) => <Burst key={i} at={haath + 9 + i * 5} x={p.x} y={650} r={170} />)}
        <World o={lin(f, upar, upar + 6) * (1 - lin(f, haath - 6, haath))}><Svg><path d="M 540 768 L 540 676 M 508 704 L 540 668 L 572 704" fill="none" stroke={C.gold} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" /></Svg></World>
        <Dust n={22} seed="g4" />
      </Cam>
      <Finish />
      <Title lines={[{ t: "Ye line", at: -4 }, { t: "*soch ke* rakhi hai", at: "b4:aise" }]} out="b4:log" size={160} top={218} />
      <Title lines={[{ t: "Log lete hain *₹400*", at: "b4:log" }]} out="b4:toh" size={170} top={262} />
      <Title lines={[{ t: "Line *thodi upar*", at: "b4:toh" }]} out="b4:haath" size={180} top={258} />
      <Title lines={[{ t: "Bas *haath pahunche*", at: "b4:haath" }]} size={170} top={262} />
    </AbsoluteFill>
  );
};
const B5: React.FC = () => {
  const f = useF(), q = useQ();
  const line = q("b5:line"), up = q("b5:bahut"), cart = q("b5:cart"), chale = q("b5:chale");
  const y = keys(f, [[line, 700], [up + 14, 628]]), s = keys(f, [[line - 2, 0.94], [up + 14, 0.72]]), go = ei(f, cart + 2, chale + 26);
  return (
    <AbsoluteFill>
      <Cam z={keys(f, [[-8, 1.0], [chale + 30, 1.07]])}>
        <L n="c06/stage" d={0.75} bright={1 - 0.3 * lin(f, up, cart)} />
        <Line y={y} label={f < up + 4 ? "₹499" : "₹1,999"} c={f < up + 4 ? C.gold : C.red} />
        <L n="c06/cartB" s={0.66} x={-10} y={0} o={lin(f, line - 6, line)} />
        {PPL.map(({ k, x, j }, i) => {
          const st = up + 6 + i * 4, t = f < st || f > cart ? -1 : ((f - st) % 20) / 13, u = t >= 0 && t <= 1 ? Math.sin(Math.PI * t) : 0, sad = f >= cart - 2, dir = i === 0 ? -1 : 1, w = go * (700 + i * 60) * dir, bob = sad ? Math.abs(Math.sin(f * 0.5 + i)) * 9 : 0;
          return <L key={k} n={`c06/${k}${sad ? 3 : u > 0 || (f >= st && f < cart) ? 2 : 1}`} s={s} x={w} y={-j * 0.62 * u - bob} o={1 - lin(go, 0.8, 1)} />; })}
        {f > chale ? <T x={560} y={890} size={92} c="#C9C2FF" s={sp(f, chale + 4, 180, 12)} r={osc(f, 40, 4)}>...</T> : null}
        <Dust n={22} seed="g5" />
      </Cam>
      <Finish />
      <Title lines={[{ t: "Aap bhi *yahi karo*", at: -4 }]} out="b5:line" size={176} top={256} />
      <Title lines={[{ t: "Line ^bahut upar?^", at: "b5:line" }]} out="b5:log" size={180} top={256} />
      <Title lines={[{ t: "Cart ^chhod denge^", at: "b5:cart" }]} size={186} top={256} />
    </AbsoluteFill>
  );
};
const B6 = makeEnd({ title: [{ t: "Us *dost* ko bhejo", at: -5 }, { t: "jo *free delivery* pe fasta hai", at: "b6:free" }], friend: "c06/friend", name: "Priya", thumb: "c06/thumb", reply: "Delivery toh free thi na!" });
void Rays;
export const C06 = {
  id: "C06",
  ...makeCineReel({
    id: "c06", no: "06", timing: timing as unknown as Timing,
    scenes: { b1: { c: B1 }, b2: { c: B2, enter: "zoom" }, b3: { c: B3, enter: "whip" }, b4: { c: B4, enter: "zoom" }, b5: { c: B5, enter: "cut" }, b6: { c: B6, enter: "zoom" } },
    hits: [
      { at: 0, scene: "b1", s: "c_loop_cart", v: 0.3, dur: 42 }, { at: "b1:free", s: "c_bell", v: 0.24 }, { at: "b1:ek-2", s: "swish", v: 0.24 }, { at: "b1:daal-5", s: "c_thud", v: 0.45 }, { at: "b1:daal-1", s: "c_win", v: 0.42 }, { at: "b1:daal+6", s: "whoosh", v: 0.22 },
      { at: "b2:₹150+4", s: "c_thud", v: 0.55 }, { at: "b2:₹150+8", s: "c_coins", v: 0.24 },
      { at: "b3:khush", s: "c_hop", v: 0.24 }, { at: "b3:dabba+4", s: "c_land", v: 0.42 }, { at: "b3:delivery-4", s: "swish", v: 0.26 }, { at: "b3:bill-2", s: "c_paper", v: 0.45 }, { at: "b3:bada+10", s: "c_cash", v: 0.42 },
      { at: -4, scene: "b4", s: "c_bell", v: 0.18 }, { at: "b4:average", s: "pop", v: 0.28 }, { at: "b4:thodi", s: "swish", v: 0.24 }, { at: "b4:haath+2", s: "c_hop", v: 0.24 }, { at: "b4:haath+9", s: "ding", v: 0.22 }, { at: "b4:haath+14", s: "ding", v: 0.22 }, { at: "b4:haath+19", s: "ding", v: 0.22 }, { at: "b4:bas", s: "c_sparkle", v: 0.26 },
      { at: "b5:bahut", s: "riser", v: 0.18 }, { at: "b5:bahut+8", s: "c_hop", v: 0.2 }, { at: "b5:cart", s: "c_nope", v: 0.34 },
      { at: "b6:bhejo-6", s: "c_send", v: 0.4 }, { at: "b6:bhejo+30", s: "c_msg", v: 0.34 }, { at: "b6:follow+13", s: "key", v: 0.5 }, { at: "b6:follow+15", s: "c_coins", v: 0.17 },
    ],
  }),
};
