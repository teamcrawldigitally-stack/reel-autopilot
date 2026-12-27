// Case study: Wakefit paid people to sleep. One funny idea that every newspaper printed for free.
// Facts: Business Today 9 Nov 2026, BestMediaInfo Nov 2026, Wakefit FY26 results (see script.json → post.sources).
import React from "react";
import { AbsoluteFill, random } from "remotion";
import timing from "../reels/c11/timing.json";
import type { Timing } from "../lib/timeline";
import { Finish, makeCineReel, makeEnd } from "./frame";
import { Beam, Burst, C, Cam, Coin, Confetti, Dust, Flash, Glow, L, Pill, Puff, Rays, Shadow, Svg, T, Tag, Title, World, ei, eo, ez, fall, inr, keys, lin, osc, sp, useF, useQ } from "./kit";

const Zzz: React.FC<{ x: number; y: number; k?: number }> = ({ x, y, k = 1 }) => {
  const f = useF();
  return (<>{[0, 1, 2].map((i) => { const t = (f / 58 + i / 3) % 1; return <T key={i} x={x + t * 110 * k + Math.sin(f / 12 + i) * 9} y={y - t * 250 * k} size={(48 + 60 * t) * k} c="#E7ECFF" r={-8 + 16 * t} o={Math.sin(Math.PI * t) * 0.95}>Z</T>; })}</>);
};
/** ₹ coins that fall slowly through the night sky. */
const Rain: React.FC<{ from?: number; n?: number; seed: string; front?: boolean }> = ({ from = -200, n = 11, seed, front }) => {
  const f = useF();
  return (<>{Array.from({ length: n }).map((_, i) => {
    const v = 58 + random(`${seed}v${i}`) * 46, t = ((f - from) / v + random(`${seed}p${i}`)) % 1, x = 50 + random(`${seed}x${i}`) * 980;
    if (f < from) return null;
    return <Coin key={i} at={[x + Math.sin(f / 20 + i) * 14, 560 + t * (front ? 1000 : 760)]} w={(front ? 74 : 50) + random(`${seed}w${i}`) * 26} turn={t * 3 + i * 0.13} o={Math.min(1, t * 6) * Math.min(1, (1 - t) * 5) * (front ? 1 : 0.8)} />;
  })}</>);
};
const B1: React.FC = () => {
  const f = useF(), q = useQ();
  const amt = q("b1:₹9.6 lakh"), mum = q("b1:mumbai"), sach = q("b1:sach"), n = 960000 * eo(f, amt - 2, amt + 26);
  return (
    <AbsoluteFill>
      <Cam z={keys(f, [[0, 1.10], [amt, 1.0], [mum, 1.03], [sach + 44, 1.12]])} y={keys(f, [[0, 34], [amt, 0], [sach + 44, 30]])} shake={[{ at: amt, amp: 10 }]}>
        <L n="c11/sky" d={0.55} />
        <Glow x={248} y={720} r={330} c="#FFF0B8" o={0.34 + 0.05 * osc(f, 70)} d={0.55} />
        <L n="c11/cloud1" at={[900 - f * 0.55, 650]} w={330} o={0.85} d={0.6} />
        <Rain seed="r1" n={9} />
        <L n="c11/bed" y={osc(f, 104, 13)} r={osc(f, 140, 0.7)} org="50% 60%" />
        <Zzz x={842} y={800 + osc(f, 104, 13)} />
        <Rain seed="r2" n={8} front from={amt - 4} />
        <L n="c11/cloudF" d={1.2} x={osc(f, 230, 26)} y={14} s={1.14} />
        <Burst at={amt + 1} x={540} y={1330} r={420} n={18} /><Confetti at={amt + 2} x={540} y={1230} n={46} pow={34} />
        <Tag x={540} y={1326 + osc(f, 104, 8)} t={`₹${inr(n)}`} w={470} bump={amt + 24} s={sp(f, amt - 4, 190, 12)} sway={1.4} />
        <Dust n={24} seed="w1" c="#DDE4FF" />
      </Cam>
      <Finish />
      <Title first lines={[{ t: "Sirf *neend* ke", at: 0 }, { t: "*₹9.6 lakh!*", at: 0 }]} out="b1:mumbai" size={186} />
      <Title lines={[{ t: "Mumbai ki ladki ko", at: "b1:mumbai" }, { t: "*sach mein* mile", at: "b1:sach" }]} size={176} />
    </AbsoluteFill>
  );
};
const CX = 540, CY = 1006;
const B2: React.FC = () => {
  const f = useF(), q = useQ();
  const nine = q("b2:9 ghante"), form = q("b2:form"), two = q("b2:2 lakh"), chune = q("b2:chune"), ten = q("b2:10");
  const clock = f < form - 5, picked = f >= chune - 2;
  const days = Math.floor(60 * eo(f, 0, 34)), h = ez(f, nine - 2, nine + 34), hour = 300 + 270 * h, min = 270 * 12 * h, k = 820 / 900;
  const pol = (deg: number, r: number): [number, number] => [CX + Math.sin((deg * Math.PI) / 180) * r, CY + 16 * k - Math.cos((deg * Math.PI) / 180) * r];
  const arc = 270 * h, [ax, ay] = pol(300, 150), [bx, by] = pol(300 + arc, 150), num = 200000 * eo(f, form, two + 16), rise = eo(f, form - 6, two + 22);
  return (
    <AbsoluteFill>
      {clock ? (
        <Cam z={keys(f, [[-8, 1.14], [6, 1.0], [nine + 34, 1.07]])}>
          <L n="c11/sky" d={0.5} blur={9} bright={0.62} /><Glow x={CX} y={CY} r={560} c="#FF6FA5" o={0.32} />
          <World><Svg>{Array.from({ length: 60 }).map((_, i) => { const [x, y] = pol(i * 6, 384), on = i < days, p = lin(f, (i / 60) * 30, (i / 60) * 30 + 5); return <circle key={i} cx={x} cy={y} r={on ? 11 + 7 * Math.sin(Math.PI * p) : 8} fill={on ? C.gold : "rgba(223,200,253,.28)"} />; })}</Svg></World>
          <L n="c11/clock" fr={[CX, CY]} fw={820} r={f > nine + 30 ? Math.sin(f * 2.2) * 2.4 * Math.max(0, 1 - (f - nine - 30) / 14) : 0} />
          <World><Svg>
            {arc > 1 ? <path d={`M ${ax} ${ay} A 150 150 0 ${arc > 180 ? 1 : 0} 1 ${bx} ${by}`} fill="none" stroke="#FF6FA5" strokeWidth={40} strokeLinecap="round" opacity={0.92} /> : null}
            {([[hour, 118, 17], [min, 168, 10]] as [number, number, number][]).map(([a, len, w], i) => { const [x, y] = pol(a, len); return <line key={i} x1={CX} y1={CY + 16 * k} x2={x} y2={y} stroke="#2A1368" strokeWidth={w} strokeLinecap="round" />; })}<circle cx={CX} cy={CY + 16 * k} r={17} fill="#2A1368" />
          </Svg></World>
          <Pill x={CX} y={1396} at={4} size={76}>{`${days} din`}</Pill>
          <Dust n={18} seed="w2" c="#DDE4FF" />
        </Cam>
      ) : (
        <Cam z={keys(f, [[form - 5, 1.12], [two, 1.0], [chune, 1.03], [ten + 24, 1.09]])} shake={[{ at: two + 14, amp: 8 }]}>
          <L n="c04/room" d={0.7} /><Beam x={540} w2={940} h={1480} o={0.26} /><Glow x={540} y={1050} r={620} c="#FF6FA5" o={0.26} />
          <Shadow x={540} y={1318} w={1000} o={0.7} />
          <L n="c11/pile" fr={[540, 1160 + (1 - rise) * 60]} fw={1230} sy={0.12 + 0.88 * rise} org="50% 64%" bright={1 - 0.62 * lin(f, chune - 2, chune + 6)} blur={picked ? 3 : 0} />
          {!picked ? Array.from({ length: 24 }).map((_, i) => { const a = form - 14 + i * 2.6, t = (f - a) / 20; if (t < 0 || t > 1) return null; const x = 150 + random(`fx${i}`) * 780; return <L key={i} n={`c11/form${i % 3}`} at={[x + (540 - x) * 0.25 * t, 560 + 520 * t * t]} w={128} r={(random(`fr${i}`) - 0.5) * 260 * (1 - t)} o={Math.min(1, t * 5)} />; }) : null}
          {!picked ? <T x={540} y={640} size={210} maxW={900} c={C.gold} s={sp(f, form + 2, 200, 13) * (1 + 0.12 * sp(f, two + 14, 260, 8) * (1 - lin(f, two + 20, two + 30)))}>{`${inr(num)}+`}</T> : null}
          {picked ? Array.from({ length: 10 }).map((_, i) => { const a = chune + i * 3.4, t = eo(f, a, a + 13), x = 156 + (i % 5) * 192, y = i < 5 ? 800 : 1080; return f < a ? null : <React.Fragment key={i}><Glow x={x} y={y} r={130} o={0.42 * t} /><L n="c11/form0" at={[540 + (x - 540) * t, 1180 + (y - 1180) * t]} w={172} r={(1 - t) * (i % 2 ? 90 : -90) + osc(f, 60, 1.6, i / 10)} s={0.4 + 0.6 * t} /><L n="common/check" at={[x + 66, y + 92]} w={76} s={sp(f, a + 11, 260, 10)} /></React.Fragment>; }) : null}
          <Confetti at={ten} x={540} y={900} n={40} pow={32} />
          <Dust n={20} seed="w3" />
        </Cam>
      )}
      <Finish />
      <Title lines={[{ t: "*60 din*, roz", at: -4 }, { t: "*9 ghante* sona", at: "b2:9 ghante" }]} out={form - 5} size={170} top={222} />
      <Title lines={[{ t: "*Form* aaye", at: form - 3 }]} out="b2:chune" size={186} top={250} />
      <Title lines={[{ t: "Chune gaye", at: "b2:chune" }, { t: "*sirf 10*", at: "b2:sirf" }]} size={184} />
    </AbsoluteFill>
  );
};
const NEWS: [number, number, number, number][] = [[250, 940, 420, -15], [840, 930, 420, 13], [330, 1096, 440, 7], [760, 1106, 440, -9], [540, 1010, 560, -3]];
const B3: React.FC = () => {
  const f = useF(), q = useQ();
  const wak = q("b3:wakefit"), bec = q("b3:bechta"), gad = q("b3:gadda"), aur = q("b3:aur"), khab = q("b3:khabar"), land = gad + 1;
  const nm = sp(f, wak - 3, 210, 13), gone = ei(f, aur - 4, aur + 6), sq = f < land ? 0 : Math.exp(-(f - land) / 5) * Math.cos((f - land) * 0.75);
  return (
    <AbsoluteFill>
      <Cam z={keys(f, [[-8, 1.0], [wak - 3, 1.05], [wak + 6, 1.0], [gad, 1.02], [aur, 1.05], [khab + 40, 1.10]])} shake={[{ at: wak + 1, amp: 16 }, { at: land, amp: 13 }, ...NEWS.map((_, i) => ({ at: khab + i * 8 + 6, amp: 5 }))]}>
        <L n="c04/room" d={0.7} /><Beam x={540} w2={960} h={1500} o={0.34} /><Rays x={540} y={960} r={900} c="#B79BFF" o={0.10 + 0.26 * lin(f, wak, wak + 8)} />
        {f < wak ? <><T x={540} y={980 + osc(f, 40, 12)} size={520} c={C.gold} s={sp(f, -2, 170, 12)} r={osc(f, 50, 6)}>?</T>{[0, 1, 2, 3, 4].map((i) => { const t = ((f + 20) / 34 + i / 5) % 1; return <Coin key={i} at={[150 + i * 195, 1280 - t * 520]} w={84} turn={t * 2} o={Math.sin(Math.PI * t)} />; })}</> : null}
        <L n="c11/name" fr={[540, 700 - gone * 900]} fw={1040} s={2.3 - 1.3 * nm} o={lin(f, wak - 3, wak)} />
        <Burst at={wak + 1} x={540} y={700} r={560} n={20} /><Shadow x={540} y={1296} w={760 * lin(f, gad - 8, land)} o={0.7 * (1 - gone)} />
        {f >= gad - 8 ? <L n="c11/mat1" fr={[540 - gone * 1300, 1212 - fall(f, gad - 8, 900, 9)]} fw={960} org="50% 62%" sy={1 - 0.30 * sq} sx={1 + 0.07 * sq} r={-gone * 24} /> : null}
        <Puff at={land} x={540} y={1300} r={420} />
        {f >= khab - 4 ? NEWS.map(([x, y, w, r], i) => { const a = khab - 4 + i * 8, t = eo(f, a, a + 11); return f < a ? null : <L key={i} n="c11/news" at={[540 + (x - 540) * t, y]} w={w} r={r + (1 - t) * (i % 2 ? 620 : -620)} s={0.08 + 0.92 * t} o={Math.min(1, (f - a + 1) / 3)} />; }) : null}
        <Dust n={24} seed="w4" />
      </Cam>
      <Flash at={wak} o={0.5} dur={7} />
      <Finish />
      <Title lines={[{ t: "Paisa *kisne* diya?", at: -4 }]} out={wak - 3} size={176} top={256} />
      <Title lines={[{ t: "Bechta kya hai?", at: "b3:bechta" }]} out={gad - 1} size={150} top={246} />
      <Title lines={[{ t: "*Gadda!*", at: "b3:gadda" }]} out="b3:aur" size={216} top={222} />
      <Title lines={[{ t: "Aur ye *khabar*", at: "b3:aur" }, { t: "*akhbaaron* ne chhaapi", at: "b3:akhbaaron" }]} size={172} />
    </AbsoluteFill>
  );
};
const MK = 700 / 1080, TH = 115 * MK, BASE = 1346; // the mattress pictures are flat-on, so a pile is exact: one mattress = TH px
const B4: React.FC = () => {
  const f = useF(), q = useQ();
  const y19 = q("b4:2019"), aur = q("b4:aur"), pich = q("b4:pichhle"), crore = q("b4:₹1,489 crore");
  const drop = [0, 1, 2, 3, 4].map((i) => y19 - 4 + i * 9), top = drop[4] + 11, sales = 1489 * eo(f, crore - 6, crore + 34), big = f >= crore - 8;
  const sway = osc(f, 90, 1) * lin(f, top, top + 10), hitS = [...drop, top].reduce((a, d) => a + (f >= d + 8 ? Math.exp(-(f - d - 8) / 3.5) * 0.05 : 0), 0);
  return (
    <AbsoluteFill>
      <Cam z={keys(f, [[-8, 1.12], [y19, 1.0], [aur, 1.0], [crore, 1.03], [crore + 60, 1.11]])} y={keys(f, [[-8, 60], [y19, 0], [crore, 0], [crore + 60, -26]])} shake={[...drop.map((d) => ({ at: d + 8, amp: 7 })), { at: crore + 30, amp: 12 }]}>
        <L n="c04/room" d={0.7} /><Beam x={540} w2={900} h={1480} o={0.30} /><Glow x={540} y={1000} r={640} c={C.gold} o={0.16 + 0.34 * lin(f, crore - 4, crore + 10)} /><Rays x={540} y={860} r={1000} o={0.34 * lin(f, crore + 6, crore + 22)} />
        <Shadow x={540} y={BASE + 8} w={640} o={0.75} />
        <div style={{ position: "absolute", inset: 0, transformOrigin: `540px ${BASE}px`, transform: `scaleY(${1 - hitS}) rotate(${sway * 0.7}deg)` }}>
          {drop.map((d, i) => (f < d ? null : <React.Fragment key={i}><L n={`c11/mat${(i % 3) + 1}`} fr={[540 + (i % 2 ? 9 : -9), BASE - i * TH - 69 * MK - fall(f, d, 900, 8)]} fw={700} /><Pill x={452 + (i % 2 ? 9 : -9)} y={BASE - i * TH - 22 - fall(f, d, 900, 8)} size={39} c={i === 0 || i === 4 ? C.gold : "rgba(201,184,255,.75)"} tc={i === 0 || i === 4 ? C.gold : C.cream} bg="rgba(20,8,66,.95)">{i === 0 ? "SEASON 1 · 2019" : i === 4 ? "SEASON 5 · 2026" : `SEASON ${i + 1}`}</Pill></React.Fragment>))}
          {f >= top ? <L n="c11/top" fr={[540, BASE - 5 * TH - 69 * MK - fall(f, top, 900, 8)]} fw={700} /> : null}
          {f >= top + 8 ? <Zzz x={738} y={BASE - 5 * TH - 178} k={0.72} /> : null}
        </div>
        {drop.map((d, i) => <Puff key={i} at={d + 8} x={540} y={BASE - i * TH} r={300} />)}
        {f > crore ? Array.from({ length: 10 }).map((_, i) => { const t = ((f - crore) / 40 + i / 10) % 1, s = i % 2 ? 1 : -1; return <Coin key={i} at={[540 + s * (250 + (i % 5) * 52), 1400 - t * 720]} w={70 + (i % 3) * 14} turn={t * 2 + i / 7} o={Math.sin(Math.PI * t)} />; }) : null}
        <Confetti at={crore + 30} x={540} y={700} n={56} pow={36} /><Dust n={24} seed="w5" />
      </Cam>
      <Finish />
      {big ? <T world={false} x={540} y={456} size={176} maxW={880} c={C.gold} s={sp(f, crore - 8, 200, 13) * (1 + 0.07 * sp(f, crore + 32, 260, 8) * (1 - lin(f, crore + 38, crore + 50)))}>{`₹${inr(sales)} CRORE`}</T> : null}
      <Title lines={[{ t: "*2019* se", at: "b4:ye" }, { t: "chal raha hai", at: "b4:chal" }]} out="b4:aur" size={176} />
      <Title lines={[{ t: "Pichhle saal ki *sale*", at: "b4:pichhle" }]} size={150} top={214} />
      {pich ? null : null}
    </AbsoluteFill>
  );
};
const COLS = 9, ROWSN = 7;
const B5: React.FC = () => {
  const f = useF(), q = useQ();
  const mat = q("b5:mat"), ek = q("b5:ek"), maz = q("b5:mazedaar"), jo = q("b5:jo"), khud = q("b5:khud"), a1 = f < ek - 5;
  return (
    <AbsoluteFill>
      {a1 ? (
        <Cam z={keys(f, [[-8, 1.10], [mat, 1.03], [ek, 1.06]])} shake={[{ at: 6, amp: 6 }, { at: 20, amp: 6 }, { at: mat + 2, amp: 12 }]}>
          <L n="c04/room" d={0.7} /><Glow x={330} y={1000} r={520} c="#FF5C70" o={0.32} />
          {[0, 1, 2, 3, 4].map((i) => { const t = ((f + 10) / 26 + i / 5) % 1; return <World key={i} o={(1 - t) * 0.8}><Svg><path d={`M ${470 + t * 420} ${1000 - 90 - t * 190} Q ${560 + t * 480} 1000 ${470 + t * 420} ${1000 + 90 + t * 190}`} fill="none" stroke="#FFB3BC" strokeWidth={13} strokeLinecap="round" /></Svg></World>; })}
          <L n="common/megaphone" at={[272, 1030]} w={500} flip r={-4 + Math.sin(f * 1.3) * 2.6} />
          {["SABSE BEST!", "KHAREEDO!", "AAJ HI!"].map((t, i) => <Pill key={i} x={760 + (i === 1 ? 40 : -10)} y={800 + i * 190} at={i * 7 - 2} size={64} c={C.red} r={i % 2 ? 4 : -4}>{t}</Pill>)}
          <L n="common/cross" at={[430, 1010]} w={330} s={sp(f, mat - 1, 240, 10)} r={-6} />
        </Cam>
      ) : (
        <Cam z={keys(f, [[ek - 5, 1.36], [maz, 1.30], [jo, 1.24], [khud + 16, 1.0]])} y={keys(f, [[jo, 0], [khud + 16, -10]])}>
          <L n="c04/room" d={0.7} /><Glow x={540} y={1030} r={300 + 420 * lin(f, jo, khud + 24)} c={C.gold} o={0.28 + 0.24 * lin(f, maz, jo)} />
          {Array.from({ length: COLS * ROWSN }).map((_, i) => {
            const c = i % COLS, r = Math.floor(i / COLS), dx = c - 4, dy = r - 3, dist = Math.hypot(dx, dy * 1.1), at = dist < 0.1 ? maz - 2 : jo + dist * 8.5, on = f >= at, t = lin(f, at, at + 11);
            return <L key={i} n={on && t > 0.35 ? "common/pawn_g" : "common/pawn_v"} at={[540 + (dx + (r % 2 ? 0.5 : 0) - 0.25 * (r % 2 ? 1 : 0)) * (98 + r * 4), 1000 + dy * 94 - Math.sin(Math.PI * t) * 46]} w={82 + r * 3} s={1 + 0.22 * Math.sin(Math.PI * t)} />;
          })}
          <L n="common/bubble_g" at={[664, 838]} w={250} s={sp(f, maz + 1, 210, 12) * (1 - lin(f, khud, khud + 8))} r={3} /><T x={668} y={822} size={74} c="#06331F" shadow={false} s={sp(f, maz + 1, 210, 12) * (1 - lin(f, khud, khud + 8))}>HAHA!</T>
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = i * 0.785 + 0.3, t = eo(f, jo + 4 + (i % 3) * 6, jo + 40 + (i % 3) * 6); return t > 0 && t < 1 ? <L key={i} n="common/plane" at={[540 + Math.cos(a) * 520 * t, 1030 + Math.sin(a) * 430 * t]} w={120} r={(a * 180) / Math.PI} flip={Math.cos(a) < 0} o={1 - ei(t, 0.6, 1)} /> : null; })}
          <Confetti at={khud + 10} x={540} y={940} n={60} pow={36} /><Dust n={22} seed="w6" />
        </Cam>
      )}
      <Finish />
      <Title lines={[{ t: "Sirf product", at: -4 }, { t: "^mat chillao^", at: "b5:mat" }]} out={ek - 5} size={180} />
      <Title lines={[{ t: "Ek *mazedaar* baat", at: ek - 3 }, { t: "jo log *khud* bhejein", at: "b5:jo" }]} size={170} />
    </AbsoluteFill>
  );
};
const B6 = makeEnd({ title: [{ t: "Us *dost* ko bhejo", at: -5 }, { t: "jo *din bhar* sota hai", at: "b6:din" }], friend: "c11/friend", name: "Sonu", thumb: "c11/thumb", reply: "Bhai, neend se utha diya!" });

export const C11 = {
  id: "C11",
  ...makeCineReel({
    id: "c11", no: "11", tag: "ASLI CASE STUDY", timing: timing as unknown as Timing,
    scenes: { b1: { c: B1 }, b2: { c: B2, enter: "zoom" }, b3: { c: B3, enter: "zoom" }, b4: { c: B4, enter: "whip" }, b5: { c: B5, enter: "zoom" }, b6: { c: B6, enter: "zoom" } },
    beds: [{ s: "c_loop_night", from: "b1", v: 0.14 }],
    hits: [
      { at: 0, scene: "b1", s: "c_sparkle", v: 0.26 }, { at: "b1:₹9.6 lakh-2", s: "c_coins", v: 0.34 }, { at: "b1:₹9.6 lakh+22", s: "c_cash", v: 0.34 }, { at: "b1:sach", s: "c_win", v: 0.3 },
      { at: -4, scene: "b2", s: "swish", v: 0.2 }, { at: "b2:9 ghante-2", s: "c_loop_clock", v: 0.34, dur: 38 }, { at: "b2:9 ghante+31", s: "c_bell", v: 0.22 }, { at: "b2:form-8", s: "c_paper", v: 0.4 }, { at: "b2:form+14", s: "c_paper", v: 0.34 }, { at: "b2:2 lakh+14", s: "c_boom", v: 0.3 }, { at: "b2:chune", s: "swish", v: 0.24 }, { at: "b2:chune+14", s: "check", v: 0.24 }, { at: "b2:chune+28", s: "check", v: 0.24 }, { at: "b2:10", s: "c_win", v: 0.34 },
      { at: "b3:kisne", s: "riser", v: 0.16 }, { at: "b3:wakefit", s: "c_boom", v: 0.5 }, { at: "b3:gadda+1", s: "c_boing", v: 0.44 }, { at: "b3:khabar+2", s: "c_paper", v: 0.4 }, { at: "b3:khabar+10", s: "c_flip", v: 0.32 }, { at: "b3:khabar+18", s: "c_paper", v: 0.34 }, { at: "b3:khabar+26", s: "c_flip", v: 0.32 }, { at: "b3:khabar+34", s: "stamp", v: 0.36 },
      { at: "b4:2019+4", s: "c_land", v: 0.34 }, { at: "b4:2019+13", s: "c_land", v: 0.34 }, { at: "b4:2019+22", s: "c_land", v: 0.34 }, { at: "b4:2019+31", s: "c_land", v: 0.34 }, { at: "b4:2019+40", s: "c_land", v: 0.36 }, { at: "b4:2019+51", s: "c_boing", v: 0.36 }, { at: "b4:₹1,489 crore-6", s: "c_coins", v: 0.3 }, { at: "b4:₹1,489 crore+30", s: "c_cash", v: 0.44 },
      { at: 0, scene: "b5", s: "c_loop_crowd", v: 0.16, dur: 34 }, { at: "b5:mat", s: "c_nope", v: 0.4 }, { at: "b5:mazedaar", s: "pop", v: 0.34 }, { at: "b5:jo", s: "c_sparkle", v: 0.32 }, { at: "b5:jo+10", s: "c_send", v: 0.3 }, { at: "b5:khud+10", s: "c_win", v: 0.36 },
      { at: "b6:bhejo-6", s: "c_send", v: 0.4 }, { at: "b6:bhejo+30", s: "c_msg", v: 0.34 }, { at: "b6:follow+13", s: "key", v: 0.5 }, { at: "b6:follow+15", s: "c_coins", v: 0.17 },
    ],
  }),
};
