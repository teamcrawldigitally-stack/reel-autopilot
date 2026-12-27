// Case study: boAt began with the cable that always breaks at the same place.
// Facts: boAt's own blog (first product, 10,000 bends, ₹15 lakh each), Outlook Business Aug 2026 (FY26 sales ₹2,931 crore).
import React from "react";
import { AbsoluteFill, random } from "remotion";
import timing from "../reels/c12/timing.json";
import type { Timing } from "../lib/timeline";
import { Finish, makeCineReel, makeEnd } from "./frame";
import { Beam, Burst, C, Cam, Coin, Confetti, Dust, Flash, Glow, L, Pill, Puff, Rays, Shadow, Stamp, Svg, T, Tag, Title, World, ei, eo, ez, fall, inr, keys, lin, osc, sp, useF, useQ } from "./kit";

const BR = { x: 480, y: 1101 }; // where the cable is torn
/** Small electric sparks at the torn place. */
const Sparks: React.FC<{ k?: number }> = ({ k = 1 }) => {
  const f = useF(), z = Math.floor(f / 2), on = random(`z${Math.floor(f / 9)}`) > 0.38;
  if (!on || k <= 0) return null;
  return (
    <World style={{ mixBlendMode: "screen" }}><Svg>{[0, 1, 2, 3, 4].map((i) => { const a = random(`a${z}${i}`) * 6.28, r = 50 + random(`r${z}${i}`) * 80, x = BR.x + Math.cos(a) * r, y = BR.y + Math.sin(a) * r, mx = BR.x + Math.cos(a + 0.5) * r * 0.5, my = BR.y + Math.sin(a + 0.5) * r * 0.5; return <polyline key={i} points={`${BR.x},${BR.y} ${mx},${my} ${x},${y}`} fill="none" stroke={i % 2 ? "#FFF3B0" : "#8FD6FF"} strokeWidth={6} strokeLinecap="round" opacity={0.9 * k} />; })}</Svg><Glow x={BR.x} y={BR.y} r={170} c="#FFE9A0" o={0.7 * k} /></World>
  );
};
const B1: React.FC = () => {
  const f = useF(), q = useQ();
  const yahin = q("b1:yahin"), doo = q("b1:do doston"), isi = q("b1:isi"), kar = q("b1:karodon"), gold = lin(f, isi - 3, isi + 8), pulse = 1 + 0.05 * Math.sin(f / 4.2);
  return (
    <AbsoluteFill>
      <Cam z={keys(f, [[0, 1.12], [yahin, 1.24], [doo, 1.24], [isi + 8, 1.02], [kar + 50, 1.12]])} x={keys(f, [[0, -20], [yahin, -56], [doo, -56], [isi + 8, 0]])} y={keys(f, [[0, 60], [yahin, 118], [doo, 118], [isi + 8, 10], [kar + 50, 30]])} shake={[{ at: 2, amp: 7 }, { at: yahin, amp: 9 }, { at: isi, amp: 14 }]}>
        <L n="c12/desk" d={0.97} bright={1 - 0.34 * gold} />
        <Glow x={BR.x} y={BR.y} r={300 + 380 * gold} c={gold > 0.1 ? C.gold : "#FF5C70"} o={0.26 + 0.5 * gold} /><Rays x={BR.x} y={BR.y} r={980} o={0.55 * gold} />
        <L n="c12/cable" r={Math.sin(f * 0.9) * 0.35 * (1 - gold)} org="53% 49%" />
        <Sparks k={1 - gold} />
        <World o={1 - lin(f, doo - 2, doo + 5)}><Svg><ellipse cx={BR.x} cy={BR.y + 4} rx={150 * pulse} ry={136 * pulse} fill="none" stroke="#FF4D5E" strokeWidth={15} strokeLinecap="round" strokeDasharray="812 80" transform={`rotate(-24 ${BR.x} ${BR.y})`} /><path d="M 812 1322 C 780 1256, 732 1212, 668 1180 M 700 1236 L 660 1176 L 730 1172" fill="none" stroke="#FF4D5E" strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" /></Svg></World>
        {f > isi - 2 ? Array.from({ length: 16 }).map((_, i) => { const a = isi + (i % 8) * 3 + Math.floor(i / 8) * 26, t = (f - a) / 40; if (t < 0 || t > 1) return null; const vx = (random(`cx${i}`) - 0.5) * 900, vy = -760 - random(`cy${i}`) * 420; return <Coin key={i} at={[BR.x + vx * t, BR.y + vy * t + 1150 * t * t]} w={78 + random(`cw${i}`) * 40} turn={t * 3 + i * 0.2} o={Math.min(1, t * 9) * (1 - ei(t, 0.8, 1))} />; }) : null}
        <Burst at={isi} x={BR.x} y={BR.y} r={420} n={18} />
        <Dust n={22} seed="k1" c={C.lav} />
      </Cam>
      <Flash at={isi} c="#FFE9A8" o={0.45} dur={8} />
      <Finish />
      <Title first lines={[{ t: "Charger *yahin se*", at: 0 }, { t: "^tootta hai na?^", at: 0 }]} out="b1:do doston" size={176} />
      <Title lines={[{ t: "Isi *taar* se bana", at: "b1:do doston" }, { t: "*karodon* ka brand", at: "b1:karodon" }]} size={172} />
    </AbsoluteFill>
  );
};
const MY = 1034; // centre of the 1080×900 frame of the bending machine on screen
const B2: React.FC = () => {
  const f = useF(), q = useQ();
  const ek = q("b2:ek"), comp = q("b2:company"), baar = q("b2:10,000 baar"), modo = q("b2:modo"), tab = q("b2:tab"), chale = q("b2:chale");
  // the arm starts slowly, then goes so fast that it smears, and stops straight up
  const w = Math.max(0, f - comp) * 0.16 + (Math.max(0, f - baar) ** 2) * 0.0105, stop = lin(f, tab - 6, tab + 4), swing = f < comp ? 0 : Math.sin(w) * (1 - stop);
  const at = (s: number) => Math.max(0, Math.min(8, Math.round(4 + s * 4))), fast = lin(f, baar + 4, baar + 22) * (1 - stop), n = 10000 * ez(f, comp + 14, tab - 2);
  return (
    <AbsoluteFill>
      <Cam z={keys(f, [[-8, 1.20], [ek, 1.0], [comp, 1.02], [modo, 1.06], [chale + 20, 1.12]])} y={keys(f, [[-8, 40], [ek, 0]])} shake={fast > 0.2 && f % 5 === 0 ? [{ at: f, amp: 5 }] : []}>
        <L n="c04/room" d={0.7} /><Beam x={540} w2={880} h={1500} o={0.34} /><Glow x={540} y={900} r={520} c={f < tab ? "#FF5C70" : "#46F0A2"} o={0.22 + 0.2 * lin(f, tab, tab + 8)} />
        {f < comp + 12 ? ([["c12/p1", 196, -1], ["c12/p2", 884, 1]] as [string, number, number][]).map(([n, x, s], i) => { const X = x + s * (1 - sp(f, -5 + i * 5, 130, 14)) * 460 + s * ez(f, comp - 7, comp + 9) * 640; return <React.Fragment key={n}><Shadow x={X} y={1300} w={230} o={0.6} /><L n={n} fr={[X, 978 - Math.abs(osc(f, 26, 9, i * 0.5))]} fw={590} r={osc(f, 52, 1.6, i * 0.5)} /></React.Fragment>; }) : null}
        <Shadow x={540} y={MY + 390} w={940} o={0.75} />
        {fast > 0.05 ? [0.55, 1.1, 1.7].map((k, i) => <L key={i} n={`c12/bend${at(Math.sin(w - k * 0.45))}`} fr={[540, MY]} fw={1080} o={0.30 * fast} blur={5} />) : null}
        <L n={`c12/bend${at(swing)}`} fr={[540, MY]} fw={1080} s={f < comp ? 0.04 + 0.96 * sp(f, ek - 10, 170, 13) : 1} org="50% 100%" blur={fast * 1.6} />
        <L n="c12/base" fr={[540, MY + 700 * (1 - sp(f, -5, 120, 15))]} fw={1080} />
        <T x={540} y={MY + 332} size={92} c={f < tab ? "#FFC93C" : "#5BF0A6"} shadow={false} o={lin(f, comp - 2, comp + 4)}>{inr(n)}</T>
        {f > comp && f < tab ? [0, 1].map((i) => { const a = Math.abs(Math.sin(w)); return <World key={i} o={0.5 * a}><Svg><path d={i ? "M 846 880 C 900 940, 916 1020, 900 1100" : "M 234 880 C 180 940, 164 1020, 180 1100"} fill="none" stroke="#DFC8FD" strokeWidth={11} strokeLinecap="round" /></Svg></World>; }) : null}
        <L n="common/check" at={[788, 800]} w={220} s={sp(f, tab + 3, 230, 10)} r={8} /><Burst at={tab + 5} x={540} y={840} r={420} c="#7CF0A2" n={16} /><Confetti at={tab + 6} x={540} y={820} n={44} pow={32} />
        <Dust n={22} seed="k2" />
      </Cam>
      <Finish />
      <Title lines={[{ t: "*2016* mein", at: "b2:2016" }, { t: "bas *ek taar*", at: "b2:bas" }]} out="b2:company" size={158} top={226} />
      <Title lines={[{ t: "*10,000 baar* modo", at: "b2:company" }, { t: "~tab bhi chale!~", at: "b2:tab" }]} size={168} />
      {f >= comp && f < tab - 2 ? <div style={{ position: "absolute", left: 0, width: 1080, top: 404, textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 500, fontSize: 40, color: "rgba(233,220,255,.92)", opacity: lin(f, comp, comp + 8) }}>(company ke hisaab se)</div> : null}
    </AbsoluteFill>
  );
};
const B3: React.FC = () => {
  const f = useF(), q = useQ();
  const bac = q("b3:bachat"), pan = q("b3:pandrah"), bra = q("b3:brand"), naam = q("b3:naam"), boat = q("b3:boat"), away = ez(f, bra - 4, bra + 12), hit = sp(f, boat - 3, 210, 12);
  const pots: [number, number][] = [[358, 1226], [722, 1226]];
  return (
    <AbsoluteFill>
      <Cam z={keys(f, [[-8, 1.14], [bac, 1.0], [bra, 1.04], [boat, 1.0], [boat + 44, 1.10]])} shake={[{ at: boat + 1, amp: 20 }]}>
        <L n="c04/room" d={0.7} bright={1 - 0.4 * away * (1 - lin(f, boat - 2, boat + 6))} /><Beam x={540} w2={960} h={1500} o={0.30} />
        <Rays x={540} y={900} r={980} c="#FF6675" o={0.5 * lin(f, boat - 2, boat + 8)} /><Glow x={540} y={900} r={640} c="#FF5C70" o={0.42 * lin(f, boat - 2, boat + 8)} />
        {([["c12/p1", 208, -1], ["c12/p2", 872, 1]] as [string, number, number][]).map(([n, x, s], i) => <React.Fragment key={n}><Shadow x={x + s * away * 760} y={1322} w={250} o={0.6} /><L n={n} fr={[x + s * away * 760 + s * (1 - sp(f, -5 + i * 4, 120, 14)) * 500, 996 - Math.abs(osc(f, 26, 10, i * 0.5))]} fw={600} r={osc(f, 52, 1.6, i * 0.5)} /></React.Fragment>)}
        {pots.map(([x, y], i) => <React.Fragment key={i}><Shadow x={x} y={1330} w={250} o={0.65 * (1 - away)} /><L n="c12/gullak" at={[x + (i ? 1 : -1) * away * 820, y]} w={236} s={sp(f, 2 + i * 4, 190, 13) * (1 + 0.06 * Math.exp(-((f - pan - i * 6 + 400) % 9) / 3))} />
          {f > bac - 14 && f < bra ? Array.from({ length: 9 }).map((_, j) => { const a = bac - 14 + j * 6.5 + i * 3, t = (f - a) / 15; if (t < 0 || t > 1) return null; const x0 = i ? 800 : 280; return <Coin key={j} at={[x0 + (x - x0) * t, 850 + (1108 - 850) * t - 240 * Math.sin(Math.PI * t)]} w={62} turn={t * 2} />; }) : null}
          <Tag x={x + (i ? 1 : -1) * away * 820} y={1336} t="₹15 LAKH" w={250} s={sp(f, pan - 3 + i * 7, 210, 12)} sway={1.4} /></React.Fragment>)}
        {f >= bra && f < boat - 2 ? <T x={540} y={940 + osc(f, 40, 12)} size={480} c={C.gold} s={sp(f, bra, 170, 12)} r={osc(f, 50, 6)}>?</T> : null}
        <L n="c12/name" fr={[540, 916]} fw={1060} s={2.4 - 1.4 * hit} o={lin(f, boat - 3, boat)} r={(1 - hit) * -8} />
        <Burst at={boat + 1} x={540} y={900} r={620} n={22} /><Confetti at={boat + 2} x={540} y={900} n={70} pow={40} />
        <Dust n={24} seed="k3" />
      </Cam>
      <Flash at={boat} o={0.6} dur={8} />
      <Finish />
      <Title lines={[{ t: "Dono ki *bachat*", at: -4 }, { t: "*₹15-15 lakh*", at: "b3:pandrah" }]} out="b3:brand" size={176} />
      <Title lines={[{ t: "Brand ka *naam?*", at: "b3:brand" }]} size={186} top={250} />
      {naam ? null : null}
    </AbsoluteFill>
  );
};
const ST = 168, SH = (ST * 914) / 303; // one stack of 20 coins on screen
const B4: React.FC = () => {
  const f = useF(), q = useQ();
  const ear = q("b4:earphone"), spk = q("b4:speaker"), gh = q("b4:ghadi"), pich = q("b4:pichhle"), sale = q("b4:sale"), cr = q("b4:₹2,931 crore"), shelf = f < pich - 5;
  const it = [{ n: "c12/ear", x: 200, on: ear, c: "#FF7AA8", w: 330, y: 930 }, { n: "c12/spk", x: 540, on: spk, c: "#7FB8FF", w: 390, y: 954 }, { n: "c12/watch", x: 880, on: gh, c: "#FFC93C", w: 268, y: 912 }];
  const g = ez(f, sale - 4, cr + 26), up = 5 * SH * g, rise = Math.max(0, up - 560), v = 0.3 + (2931 - 0.3) * ez(f, cr - 8, cr + 28); // ₹ crore
  return (
    <AbsoluteFill>
      {shelf ? (
        <Cam z={keys(f, [[-8, 1.10], [ear, 1.12], [spk, 1.12], [gh, 1.08], [pich, 1.02]])} x={keys(f, [[ear, -90], [spk - 8, -90], [spk + 4, 0], [gh - 6, 0], [gh + 6, 70], [pich, 0]])}>
          <L n="c03/ped3" d={0.85} />
          {it.map((o, i) => { const s = sp(f, o.on - 4, 190, 12), lit = lin(f, o.on - 3, o.on + 5); return <React.Fragment key={i}><Glow x={o.x} y={900} r={330} c={o.c} o={0.6 * lit} /><Beam x={o.x} w2={420} h={1180} c={o.c} o={0.38 * lit} /><L n={o.n} at={[o.x, o.y - fall(f, o.on - 6, 520, 9)]} w={o.w} s={s} r={osc(f, 48, 2, i / 3)} /><Burst at={o.on + 3} x={o.x} y={960} r={250} c={o.c} /></React.Fragment>; })}
          <Dust n={24} seed="k4" />
        </Cam>
      ) : (
        <Cam z={keys(f, [[pich - 5, 1.10], [sale, 1.0], [cr + 60, 1.05]])} shake={[{ at: cr + 26, amp: 14 }]}>
          <div style={{ position: "absolute", inset: 0, transform: `translateY(${rise * 0.12}px)` }}><L n="c04/room" d={0.7} s={1 + rise / 7600} /></div>
          <Beam x={540} w2={900} h={1700} o={0.30} /><Rays x={540} y={900} r={1050} o={0.44 * lin(f, cr + 14, cr + 30)} /><Glow x={540} y={940} r={600} o={0.3} />
          <div style={{ position: "absolute", inset: 0, transform: `translateY(${rise}px)` }}>
            <Shadow x={540} y={1326} w={760} o={0.75} />
            {[-1, 1, 0].map((s, k) => { const hN = [0.62, 0.8, 1][k] * 5 * g, full = Math.floor(hN), part = hN - full; return <React.Fragment key={k}>{Array.from({ length: full + 1 }).map((_, i) => { const part_ = i < full ? 1 : part; return part_ < 0.03 ? null : <L key={i} n="common/stack20" at={[540 + s * 196, 1318 - i * SH - (SH * part_) / 2]} w={ST} sy={part_} bright={s ? 0.78 : 1.06} />; })}</React.Fragment>; })}
            <L n="common/stack3" at={[168, 1296]} w={150} /><Pill x={184} y={1396} at={pich - 2} size={46}>₹30 lakh</Pill>
          </div>
          <Confetti at={cr + 26} x={540} y={760} n={70} pow={40} />
          {f > cr + 20 ? [0, 1, 2, 3, 4, 5].map((i) => { const t = ((f - cr - 20) / 34 + i / 6) % 1; return <Coin key={i} at={[90 + i * 180, 560 + t * 900]} w={76} turn={t * 2 + i / 6} o={Math.sin(Math.PI * t)} />; }) : null}
          <Dust n={24} seed="k5" />
        </Cam>
      )}
      {shelf ? null : <AbsoluteFill style={{ background: "linear-gradient(180deg, transparent 66%, rgba(9,3,38,.84) 75%, rgba(9,3,38,.97) 100%)", opacity: lin(f, sale, cr) }} />}
      <Finish />
      {f >= cr - 10 ? <T world={false} x={540} y={456} size={176} maxW={880} c={C.gold} s={sp(f, cr - 10, 200, 13) * (1 + 0.07 * sp(f, cr + 26, 260, 8) * (1 - lin(f, cr + 32, cr + 44)))}>{`₹${inr(v < 1 ? 1 : v)} CRORE`}</T> : null}
      <Title lines={[{ t: "Phir *earphone*,", at: -3 }, { t: "*speaker*, *ghadi*", at: "b4:speaker" }]} out={pich - 5} size={172} />
      <Title lines={[{ t: "Pichhle saal ki *sale*", at: "b4:pichhle" }]} size={150} top={214} />
    </AbsoluteFill>
  );
};
const B5: React.FC = () => {
  const f = useF(), q = useQ();
  const mat = q("b5:mat"), dek = q("b5:dekho"), roz = q("b5:roz"), par = q("b5:pareshaan"), wahi = q("b5:wahi"), peh = q("b5:pehla"), a = f < dek - 5, fly = ei(f, wahi - 4, wahi + 14), land = wahi + 15;
  const it: [string, number, number, number, number][] = [["c12/chappal", 292, 900, 430, dek + 2], ["c12/chhata", 784, 880, 440, dek + 13], ["c12/cable", 540, 1220, 470, dek + 24]];
  return (
    <AbsoluteFill>
      {a ? (
        <Cam z={keys(f, [[-8, 1.14], [mat, 1.02], [dek, 1.05]])} shake={[{ at: mat + 1, amp: 14 }]}>
          <L n="c04/room" d={0.7} bright={1 - 0.3 * lin(f, mat, mat + 5)} /><Glow x={540} y={920} r={620} c="#FFD75A" o={0.6 * (1 - lin(f, mat, mat + 4))} /><Rays x={540} y={920} r={900} o={0.4 * (1 - lin(f, mat, mat + 4))} />
          <L n={f < mat + 1 ? "c12/bulb" : "c12/bulbx"} at={[540, 1000 + osc(f, 50, 10)]} w={400} s={sp(f, -5, 170, 12)} r={osc(f, 60, 3)} />
          <L n="common/cross" at={[540, 1010]} w={360} s={sp(f, mat, 240, 10)} r={-6} />
        </Cam>
      ) : (
        <Cam z={keys(f, [[dek - 5, 1.12], [roz, 1.0], [par, 1.03], [wahi, 1.05], [peh + 40, 1.12]])} shake={[{ at: land, amp: 14 }]}>
          <L n="c04/room" d={0.7} /><Beam x={540} w2={920} h={1500} o={0.30} /><Glow x={540} y={1020} r={640} c={f < wahi ? "#FF5C70" : C.gold} o={0.26 + 0.22 * lin(f, land, land + 8)} /><Rays x={540} y={1020} r={950} o={0.5 * lin(f, land, land + 10)} />
          {it.map(([n, x, y, w, at], i) => { const s = sp(f, at, 200, 12), jit = f > par - 4 && f < wahi ? Math.sin(f * 1.9 + i) * 3.2 : 0; return f < at || fly >= 1 ? null : <React.Fragment key={i}><L n={n} at={[x + (540 - x) * fly, y + (1060 - y) * fly - 190 * Math.sin(Math.PI * fly)]} w={w} s={s * (1 - 0.86 * fly)} r={jit + fly * 260 * (i % 2 ? 1 : -1) + (i === 2 ? 26 : 0)} /><L n="common/cross" at={[x + 142, y - 118]} w={104} s={sp(f, par - 6 + i * 5, 250, 10) * (1 - lin(f, wahi - 6, wahi))} /></React.Fragment>; })}
          <Shadow x={540} y={1296} w={620} o={0.7 * lin(f, wahi - 4, wahi + 6)} />
          <L n="common/parcel" at={[540, 1106 - fall(f, wahi - 8, 700, 9)]} w={560} o={f >= wahi - 8 ? 1 : 0} org="50% 100%" sy={1 - 0.16 * (f < land ? 0 : Math.exp(-(f - land) / 5) * Math.cos((f - land) * 0.8))} />
          <Puff at={wahi + 1} x={540} y={1300} r={340} /><L n="common/star" at={[540, 806 - 16 * Math.abs(osc(f, 34, 1))]} w={230} s={sp(f, land + 4, 220, 10)} r={osc(f, 60, 6)} />
          <Stamp x={540} y={1120} at={peh} size={104} c="#2FD08A" r={-5}>PEHLA PRODUCT</Stamp><Burst at={land} x={540} y={1000} r={460} n={18} /><Confetti at={peh + 2} x={540} y={900} n={60} pow={36} />
          <Dust n={24} seed="k6" />
        </Cam>
      )}
      <Finish />
      <Title lines={[{ t: "*Naya idea*", at: -4 }, { t: "^mat dhoondo^", at: "b5:mat" }]} out={dek - 5} size={184} />
      <Title lines={[{ t: "Dekho, *roz* kya", at: dek - 3 }, { t: "^pareshaan karta hai^", at: "b5:pareshaan" }]} out="b5:wahi" size={168} />
      <Title lines={[{ t: "Wahi aapka", at: "b5:wahi" }, { t: "*pehla product*", at: "b5:pehla" }]} size={184} />
    </AbsoluteFill>
  );
};
const B6 = makeEnd({ title: [{ t: "Us *dost* ko bhejo", at: -5 }, { t: "jiska charger *tape* pe hai", at: "b6:charger" }], friend: "c12/friend", name: "Bunty", thumb: "c12/thumb", reply: "Tape se hi chalta hai yaar!" });

export const C12 = {
  id: "C12",
  ...makeCineReel({
    id: "c12", no: "12", tag: "ASLI CASE STUDY", timing: timing as unknown as Timing,
    scenes: { b1: { c: B1 }, b2: { c: B2, enter: "zoom" }, b3: { c: B3, enter: "whip" }, b4: { c: B4, enter: "zoom" }, b5: { c: B5, enter: "zoom" }, b6: { c: B6, enter: "zoom" } },
    hits: [
      { at: 1, scene: "b1", s: "c_trap", v: 0.22 }, { at: "b1:yahin", s: "error", v: 0.22 }, { at: "b1:do doston", s: "swish", v: 0.22 }, { at: "b1:isi", s: "c_boom", v: 0.4 }, { at: "b1:isi+3", s: "c_coins", v: 0.36 }, { at: "b1:karodon", s: "c_sparkle", v: 0.28 },
      { at: "b2:ek-8", s: "pop", v: 0.32 }, { at: "b2:company+2", s: "swish", v: 0.24 }, { at: "b2:company+20", s: "swish", v: 0.24 }, { at: "b2:10,000 baar-4", s: "c_loop_clock", v: 0.4, dur: 48 }, { at: "b2:10,000 baar+6", s: "riser", v: 0.2 }, { at: "b2:tab+2", s: "check", v: 0.36 }, { at: "b2:tab+6", s: "c_win", v: 0.36 },
      { at: "b3:bachat-10", s: "c_coin", v: 0.32 }, { at: "b3:bachat+2", s: "c_coin", v: 0.3 }, { at: "b3:bachat+14", s: "c_coins", v: 0.24 }, { at: "b3:pandrah", s: "ding", v: 0.26 }, { at: "b3:brand", s: "riser", v: 0.2 }, { at: "b3:boat", s: "c_boom", v: 0.5 }, { at: "b3:boat+3", s: "c_clap", v: 0.26 },
      { at: "b4:earphone+2", s: "c_land", v: 0.36 }, { at: "b4:speaker+2", s: "c_land", v: 0.36 }, { at: "b4:ghadi+2", s: "c_land", v: 0.36 }, { at: "b4:sale-2", s: "c_coins", v: 0.34 }, { at: "b4:₹2,931 crore-6", s: "riser", v: 0.18 }, { at: "b4:₹2,931 crore+26", s: "c_cash", v: 0.48 },
      { at: -3, scene: "b5", s: "ding", v: 0.24 }, { at: "b5:mat", s: "c_nope", v: 0.38 }, { at: "b5:dekho+2", s: "pop", v: 0.3 }, { at: "b5:dekho+13", s: "pop", v: 0.3 }, { at: "b5:dekho+24", s: "pop", v: 0.3 }, { at: "b5:pareshaan-4", s: "error", v: 0.2 }, { at: "b5:wahi+1", s: "c_land", v: 0.44 }, { at: "b5:wahi+15", s: "c_sparkle", v: 0.3 }, { at: "b5:pehla", s: "stamp", v: 0.44 }, { at: "b5:pehla+4", s: "c_win", v: 0.34 },
      { at: "b6:bhejo-6", s: "c_send", v: 0.4 }, { at: "b6:bhejo+30", s: "c_msg", v: 0.34 }, { at: "b6:follow+13", s: "key", v: 0.5 }, { at: "b6:follow+15", s: "c_coins", v: 0.17 },
    ],
  }),
};
