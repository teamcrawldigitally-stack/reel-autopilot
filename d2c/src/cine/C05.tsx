// Brand ka Raaz #5: the hidden shop behind 10-minute delivery.
import React from "react";
import { AbsoluteFill, random } from "remotion";
import timing from "../reels/c05/timing.json";
import type { Timing } from "../lib/timeline";
import { Finish, makeCineReel, makeEnd } from "./frame";
import { Beam, Burst, C, Cam, Coin, Confetti, Dim, Dust, Flash, Glow, L, Pill, Puff, Rays, Shadow, Svg, T, Title, World, ei, eo, ez, fall, keys, lin, osc, sp, useF, useQ } from "./kit";

/** Scooter with a trail of light, moving right → left along the lane. */
const Ride: React.FC<{ x: number; y: number; w: number; trail?: number; idle?: boolean }> = ({ x, y, w, trail = 1, idle }) => {
  const f = useF();
  return (
    <>
      {trail > 0 ? <World style={{ mixBlendMode: "screen" }}><div style={{ position: "absolute", left: x + w * 0.42, top: y + w * 0.02, width: 900 * trail, height: 12, borderRadius: 8, background: "linear-gradient(90deg, #FF4050, #FF405000)", boxShadow: "0 0 26px #FF4050" }} /><div style={{ position: "absolute", left: x + w * 0.3, top: y + w * 0.36, width: 760 * trail, height: 7, borderRadius: 8, background: "linear-gradient(90deg, #FFC93C, #FFC93C00)" }} /></World> : null}
      <Shadow x={x} y={y + w * 0.44} w={w * 1.0} o={0.7} h={0.12} />
      <L n="common/rider" at={[x, y + (idle ? osc(f, 7, 1.6) : osc(f, 9, 4))]} w={w} r={idle ? 0 : -2 + osc(f, 18, 1)} />
      <Glow x={x - w * 0.62} y={y - w * 0.04} r={w * 0.42} c="#FFF0C0" o={0.55} sy={0.6} />
    </>
  );
};
const B1: React.FC = () => {
  const f = useF(), q = useQ();
  const ghar = q("b1:ghar"), kyu = q("b1:kyunki"), hid = q("b1:chhupi"), duk = q("b1:dukaan");
  const rx = 812 - 1330 * ei(f, 2, 50), on = f < hid ? 0 : [1, 0.2, 0.9, 0.3, 1][Math.min(4, Math.floor((f - hid) / 2))];
  return (
    <AbsoluteFill>
      <Cam z={keys(f, [[0, 1.10], [kyu, 1.05], [hid + 8, 1.42], [duk + 40, 1.52]])} x={keys(f, [[0, 0], [kyu, 0], [hid + 8, 104], [duk + 40, 104]])} y={keys(f, [[0, 0], [kyu, 0], [hid + 8, 130], [duk + 40, 140]])}>
        <L n="c05/city" d={1} bright={1 - 0.28 * lin(f, hid, hid + 8)} />
        <Glow x={123} y={1010} r={260} c="#FFC66B" o={0.7 * lin(f, ghar, ghar + 8) * (1 - lin(f, kyu + 20, kyu + 30))} />
        <L n="c05/hidden" o={on} />
        <Glow x={641} y={1150} r={430} c="#8F6BFF" o={0.42 * on} />
        <Rays x={641} y={1100} r={620} c="#B79BFF" o={0.34 * on} />
        {f < 54 ? <Ride x={rx} y={1268} w={430} /> : null}
        <T x={641} y={930 + osc(f, 40, 8)} size={170} c={C.gold} s={sp(f, hid + 10, 220, 11) * (1 - lin(f, duk, duk + 6))}>?</T>
        <Dust n={22} seed="e1" c={C.lav} />
      </Cam>
      <Finish />
      <Title first lines={[{ t: "*10 minute* mein", at: 0 }, { t: "ghar pe. Kaise?", at: 0 }]} out="b1:kyunki" size={176} />
      <Title lines={[{ t: "Ghar ke paas", at: "b1:ghar#2" }, { t: "*chhupi hui* dukaan", at: "b1:chhupi" }]} size={168} />
    </AbsoluteFill>
  );
};
const B2: React.FC = () => {
  const f = useF(), q = useQ();
  const dark = q("b2:dark"), board = q("b2:board"), andar = q("b2:andar"), gra = q("b2:graahak"), rack = q("b2:rack"), utha = q("b2:uthaate");
  const inn = f >= andar - 3, step = Math.floor(f / 4) % 2, run = ez(f, rack, utha + 34);
  return (
    <AbsoluteFill>
      {!inn ? (
        <Cam z={keys(f, [[-8, 1.0], [dark, 1.06], [andar - 14, 1.10], [andar - 3, 2.4]])} y={keys(f, [[andar - 14, 0], [andar - 3, 150]])} shake={[{ at: board + 4, amp: 10 }]}>
          <L n="c05/front" d={0.95} />
          <Glow x={540} y={1360} r={420} c="#8F6BFF" o={0.5 + 0.12 * osc(f, 26)} sy={0.4} />
          <Glow x={540} y={1300} r={520} c="#8F6BFF" o={0.5 * lin(f, dark - 2, dark + 8) * (1 - 0.35 * lin(f, dark + 8, dark + 20))} />
          <L n="common/cross" at={[540, 694]} w={190} s={sp(f, board - 2, 260, 10)} r={-6} />
          <Burst at={board} x={540} y={694} r={230} />
          <Dust n={18} seed="e2" c={C.lav} />
        </Cam>
      ) : (
        <Cam z={keys(f, [[andar - 3, 1.30], [andar + 10, 1.0], [rack, 1.04], [utha + 40, 1.16]])} shake={[{ at: andar - 3, amp: 6 }]}>
          <L n="c05/inside" d={0.75} />
          {f >= rack - 6 ? <L n={step ? "c05/w1" : "c05/w2"} d={1.2} s={0.62 + 0.52 * run} x={90 * (1 - run)} y={-150 * (1 - run) + step * -10} /> : null}
          <Glow x={540} y={520} r={560} c="#CDB8FF" o={0.26} />
          <Dust n={18} seed="e3" c={C.lav} />
        </Cam>
      )}
      <Flash at={andar - 3} c="#E9DCFF" o={0.65} dur={9} />
      <Finish />
      <Title lines={[{ t: "Iska naam hai", at: -4 }, { t: "*dark store*", at: "b2:dark" }]} out="b2:bahar" size={180} />
      <Title lines={[{ t: "Bahar ^board nahi^", at: "b2:bahar" }]} out={andar - 3} size={176} top={250} />
      <Title lines={[{ t: "Andar *graahak*", at: "b2:andar" }, { t: "^nahi^", at: "b2:nahi#2" }]} out="b2:sirf" size={184} />
      <Title lines={[{ t: "Sirf *rack*", at: "b2:sirf" }, { t: "aur bhaagte log", at: utha - 8 }]} size={184} />
    </AbsoluteFill>
  );
};
const ITEMS: [string, number, number][] = [["c05/milk", 210, 430], ["c05/bread", 250, 650], ["c05/eggs", 260, 500], ["c05/chips", 220, 610], ["c05/cola", 130, 545]];
const B3: React.FC = () => {
  const f = useF(), q = useQ();
  const pack = q("b3:packing"), rid = q("b3:rider"), ghar = q("b3:ghar"), km = q("b3:do");
  const p1 = f < rid - 5, p2 = !p1 && f < ghar - 8, r = eo(f, ghar - 2, ghar + 22), route = ez(f, km - 8, km + 26);
  const pts: [number, number][] = [[540, 1000], [540, 900], [706, 900], [706, 806], [872, 806]];
  const seg = route * 4, i = Math.min(3, Math.floor(seg)), t = seg - i, pos = [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * t, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t];
  return (
    <AbsoluteFill>
      {p1 ? (
        <Cam z={keys(f, [[-8, 1.10], [rid, 1.02]])}>
          <L n="c05/inside" d={0.6} blur={9} bright={0.62} />
          <Glow x={540} y={1050} r={480} c={C.gold} o={0.36} />
          <Shadow x={540} y={1366} w={620} o={0.8} />
          {ITEMS.map(([n, w, x], k) => { const a = pack - 12 + k * 5, d = lin(f, a, a + 10); return d > 0 && d < 1 ? <L key={k} n={n} at={[x - (x - 540) * 0.4 * d, 560 + 420 * d * d]} w={w} r={(k % 2 ? 1 : -1) * 26 * (1 - d)} /> : null; })}
          <L n="c05/bag" at={[540, 1120]} w={520} org="50% 100%" sy={1 - ITEMS.reduce((m, _, k) => { const a = pack - 2 + k * 5; return m + (f >= a ? 0.05 * Math.exp(-(f - a) / 3) : 0); }, 0)} />
          {ITEMS.map((_, k) => <Burst key={k} at={pack - 2 + k * 5} x={540} y={900} r={210} />)}
        </Cam>
      ) : p2 ? (
        <Cam z={keys(f, [[rid - 5, 1.30], [rid + 8, 1.42], [ghar - 14, 1.40]])} y={150}>
          <L n="c05/city" d={1} blur={3} bright={0.8} />
          <Ride x={560 - 1500 * ei(f, ghar - 17, ghar - 7) + (1 - sp(f, rid - 5, 140, 13)) * 700} y={1210} w={620} idle={f < ghar - 17} trail={f > ghar - 18 ? 1 : 0} />
        </Cam>
      ) : (
        <Cam z={keys(f, [[ghar - 8, 1.5], [km, 1.04], [km + 40, 1.10]])} y={keys(f, [[ghar - 8, 40], [km, -20]])}>
          <L n="c05/map" d={1} />
          <World><Svg>
            <ellipse cx={540} cy={1040} rx={480 * r} ry={392 * r} fill="rgba(255,201,60,.13)" stroke={C.gold} strokeWidth={9} strokeDasharray="30 18" strokeDashoffset={-f * 1.4} />
            <ellipse cx={540} cy={1040} rx={480 * ((f / 40) % 1) * r} ry={392 * ((f / 40) % 1) * r} fill="none" stroke={C.gold} strokeWidth={5} opacity={1 - ((f / 40) % 1)} />
            <polyline points={pts.map((p) => p.join(",")).join(" ")} fill="none" stroke="#FF5C70" strokeWidth={17} strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - route} />
          </Svg></World>
          <Glow x={540} y={1000} r={170} c="#B79BFF" o={0.9} /><Glow x={872} y={806} r={150} c="#FFC66B" o={0.9 * lin(f, km - 6, km)} />
          <Pill x={540} y={1092} at={ghar} size={42} c="#B79BFF">Dark store</Pill><Pill x={866} y={916} at={km - 6} size={42}>Aapka ghar</Pill>
          <L n="common/rider" at={[pos[0], pos[1] - 46]} w={128} flip={i % 2 === 1} o={lin(f, km - 10, km - 6)} />
          <Pill x={540} y={1262} at={km} size={74}>2-3 km</Pill>
        </Cam>
      )}
      <Finish />
      <Title lines={[{ t: "Order aate hi", at: -5 }, { t: "*packing shuru*", at: "b3:packing" }]} out={rid - 5} size={176} />
      <Title lines={[{ t: "*Rider* taiyaar", at: "b3:rider" }]} out={ghar - 8} size={196} top={262} />
      <Title lines={[{ t: "Ghar bas", at: "b3:ghar" }, { t: "*2-3 km* door", at: "b3:do" }]} size={186} />
    </AbsoluteFill>
  );
};
const B4: React.FC = () => {
  const f = useF(), q = useQ();
  const jag = q("b4:jagah"), roz = q("b4:roz"), nahi = q("b4:nahi"), bah = q("b4:bahar");
  const push = ez(f, bah - 6, bah + 4), t = Math.max(0, f - bah - 2), out = t > 0;
  return (
    <AbsoluteFill>
      <Cam z={keys(f, [[-8, 1.10], [jag, 1.03], [roz, 1.05], [nahi + 10, 1.34], [bah - 4, 1.34], [bah + 16, 1.08]])} x={keys(f, [[roz, 0], [nahi + 10, 40], [bah + 16, 0]])} y={keys(f, [[roz, -84], [nahi + 10, -150], [bah + 16, -84]])} shake={[{ at: bah + 24, amp: 12 }]}>
        <L n="c05/rack" d={0.95} bright={1 - 0.38 * lin(f, roz, nahi) * (1 - lin(f, bah + 6, bah + 16))} />
        {[[196, 560], [560, 560], [880, 560], [196, 890], [896, 890], [210, 1200], [540, 1200], [860, 1200]].map(([x, y], i) => <L key={i} n="common/check" at={[x + 62, y - 40]} w={62} s={sp(f, jag - 8 + i * 2.2, 260, 11) * (1 - lin(f, roz, roz + 6))} />)}
        <Beam x={583} w2={330} h={1050} o={0.5 * lin(f, roz, nahi) * (1 - lin(f, bah, bah + 8))} c="#FF9AA6" />
        <L n="c05/slow" x={-push * 40 - t * 9} y={push * 30 + 0.9 * t * t} r={-push * 12 - t * 9} o={1 - lin(f, bah + 26, bah + 32)} bright={1 + 0.2 * lin(f, roz, nahi)} />
        {!out ? <T x={700} y={690} size={84} c="#C9C2FF" r={8 + osc(f, 40, 5)} s={sp(f, nahi, 200, 12)}>Zzz</T> : null}
        <Puff at={bah + 24} x={330} y={1345} r={220} />
        <Dust n={22} seed="e4" c={C.lav} />
      </Cam>
      <Finish />
      <Title lines={[{ t: "Wahan *jagah*", at: -3 }, { t: "kam hai", at: "b4:kam" }]} out="b4:jo" size={186} />
      <Title lines={[{ t: "Roz ^nahi biki?^", at: "b4:jo" }]} out="b4:wo" size={184} top={262} />
      <Title lines={[{ t: "Rack se", at: "b4:wo" }, { t: "^bahar!^", at: "b4:bahar" }]} size={200} />
    </AbsoluteFill>
  );
};
const B5: React.FC = () => {
  const f = useF(), q = useQ();
  const puri = q("b5:poori"), mat = q("b5:mat"), ek = q("b5:ek"), bhe = q("b5:bhejo#2"), bar = q("b5:baar");
  const sweep = ei(f, ek - 14, ek - 2), fly = ez(f, ek + 2, bhe + 8), hit = bhe + 8;
  const pile = [[250, 1290, 230], [470, 1300, 250], [700, 1290, 240], [890, 1300, 210], [350, 1130, 220], [590, 1120, 240], [810, 1130, 210], [470, 970, 210], [700, 960, 210]];
  return (
    <AbsoluteFill>
      <Cam z={keys(f, [[-8, 1.0], [puri, 1.03], [ek, 1.05], [hit, 1.24], [bar + 40, 1.32]])} x={keys(f, [[ek, 0], [hit, 34], [bar + 40, 36]])} y={keys(f, [[ek, -84], [hit, -140], [bar + 40, -150]])} shake={[{ at: mat, amp: 12 }]}>
        <L n="c05/rack" d={0.95} bright={0.72} />
        <Beam x={583} w2={420} h={1100} o={0.55 * lin(f, ek, hit)} /><Rays x={583} y={800} r={620} o={0.55 * lin(f, hit - 4, hit + 6)} />
        <L n="c05/hero" x={(1 - fly) * -420} y={(1 - fly) * 520 - Math.sin(Math.PI * fly) * 240} r={(1 - fly) * -200} s={0.7 + 0.3 * fly + 0.10 * sp(f, hit, 260, 8) * (1 - lin(f, hit + 6, hit + 16))} o={lin(f, ek, ek + 3)} />
        <World o={lin(f, bar - 4, bar + 2)}><Svg><g transform={`rotate(${(f - bar) * 7} 583 800)`}>{[0, 180].map((a) => <g key={a} transform={`rotate(${a} 583 800)`}><path d="M 583 598 A 202 202 0 0 1 785 800" fill="none" stroke="#5BF0A6" strokeWidth={20} strokeLinecap="round" /><path d="M 748 770 L 786 812 L 822 768" fill="none" stroke="#5BF0A6" strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" /></g>)}</g></Svg></World>
        {pile.map(([x, y, w], i) => { const a = puri - 6 + i * 2.2; return f >= a && sweep < 1 ? <L key={i} n={i % 3 === 1 ? "common/parcel_ret" : "common/parcel"} at={[x + sweep * 1500, y - fall(f, a, 900, 8)]} w={w} r={(random(`pl${i}`) - 0.5) * 10 + sweep * 60} /> : null; })}
        <L n="common/cross" at={[560, 1080]} w={420} s={sp(f, mat - 2, 260, 10)} o={1 - lin(f, ek - 14, ek - 6)} r={-6} />
        <Burst at={hit} x={583} y={800} r={360} /><Confetti at={hit} x={583} y={760} n={36} pow={28} />
        {f > bar ? [0, 1, 2].map((i) => { const t = ((f - bar) / 24 + i / 3) % 1; return <Coin key={i} at={[583 + (i - 1) * 190, 1240 - t * 420]} w={78} turn={t * 2} o={Math.sin(Math.PI * t)} />; }) : null}
        <Dust n={22} seed="e5" />
      </Cam>
      <Finish />
      <Title lines={[{ t: "Wahan *bechna* hai?", at: "b5:apna-2" }]} out="b5:poori" size={172} top={262} />
      <Title lines={[{ t: "Poori dukaan", at: "b5:poori" }, { t: "^mat bhejo^", at: "b5:mat" }]} out="b5:wo" size={186} />
      <Title lines={[{ t: "*Ek cheez* bhejo", at: "b5:ek" }, { t: "jo *baar baar* bike", at: "b5:jo" }]} size={174} />
    </AbsoluteFill>
  );
};
const B6 = makeEnd({ title: [{ t: "Us *dost* ko bhejo", at: -5 }, { t: "jo sab *10 minute* mein mangaye", at: "b6:sab" }], friend: "c05/friend", name: "Arjun", thumb: "c05/thumb", reply: "Ruk, order aa gaya!" });

export const C05 = {
  id: "C05",
  ...makeCineReel({
    id: "c05", no: "05", timing: timing as unknown as Timing,
    scenes: { b1: { c: B1 }, b2: { c: B2, enter: "zoom" }, b3: { c: B3, enter: "zoom" }, b4: { c: B4, enter: "whip" }, b5: { c: B5, enter: "cut" }, b6: { c: B6, enter: "zoom" } },
    beds: [{ s: "c_loop_night", from: "b1", v: 0.16 }],
    hits: [
      { at: 0, scene: "b1", s: "c_scooter", v: 0.42 }, { at: "b1:chhupi", s: "c_bell", v: 0.2 }, { at: "b1:chhupi+2", s: "bass", v: 0.4 }, { at: "b1:dukaan", s: "c_sparkle", v: 0.24 },
      { at: "b2:dark", s: "bass", v: 0.34 }, { at: "b2:board", s: "stamp", v: 0.42 }, { at: "b2:andar-5", s: "whoosh", v: 0.3 }, { at: "b2:rack", s: "swish", v: 0.24 },
      { at: "b3:packing-2", s: "pop", v: 0.3 }, { at: "b3:packing+3", s: "pop", v: 0.28 }, { at: "b3:packing+8", s: "pop", v: 0.3 }, { at: "b3:packing+13", s: "pop", v: 0.28 }, { at: "b3:packing+18", s: "c_paper", v: 0.34 }, { at: "b3:ghar-20", s: "c_scooter", v: 0.4 }, { at: "b3:do", s: "ding", v: 0.24 },
      { at: "b4:jagah-6", s: "c_typing", v: 0.2 }, { at: "b4:nahi", s: "c_nope", v: 0.26 }, { at: "b4:bahar-2", s: "swish", v: 0.28 }, { at: "b4:bahar+24", s: "c_thud", v: 0.5 },
      { at: "b5:poori", s: "c_land", v: 0.34 }, { at: "b5:poori+7", s: "c_land", v: 0.34 }, { at: "b5:poori+14", s: "c_land", v: 0.34 }, { at: "b5:mat", s: "error", v: 0.26 }, { at: "b5:ek-12", s: "whoosh", v: 0.26 }, { at: "b5:bhejo#2+7", s: "c_win", v: 0.4 }, { at: "b5:baar", s: "c_coins", v: 0.24 },
      { at: "b6:bhejo-6", s: "c_send", v: 0.4 }, { at: "b6:bhejo+30", s: "c_msg", v: 0.34 }, { at: "b6:follow+13", s: "key", v: 0.5 }, { at: "b6:follow+15", s: "c_coins", v: 0.17 },
    ],
  }),
};
void Dim;
