// Brand ka Raaz #10: the leaking bucket. New customers are poured in at the top, old ones drip out below.
import React from "react";
import { AbsoluteFill, Img, random } from "remotion";
import timing from "../reels/c10/timing.json";
import type { Timing } from "../lib/timeline";
import { Finish, makeCineReel, makeEnd } from "./frame";
import { Beam, Burst, C, Cam, Coin, Confetti, Dust, Glow, L, Pill, Puff, Rays, Shadow, Svg, T, Title, World, ei, eo, ez, keys, lin, osc, pic, sp, useF, useQ } from "./kit";

const PW = 700; // width of a person's render frame on screen (the person is ~ 475 px tall)
const Man: React.FC<{ n: string; x: number; y: number; w?: number; flip?: boolean; r?: number; o?: number; s?: number }> = ({ n, x, y, w = PW, flip, r, o, s }) => <L n={n} fr={[x, y - (w / 640) * 326]} fw={w} flip={flip} r={r} o={o} s={s} />; // y = feet

const B1: React.FC = () => {
  const f = useF(), q = useQ();
  const n400 = q("b1:₹400"), pur = q("b1:purana"), n1 = q("b1:₹1"), phir = q("b1:phir"), bha = q("b1:bhaagte");
  const grow = 0.38 + 0.62 * sp(f, n400 - 6, 90, 13), H20 = 299 * grow, run = ez(f, phir - 4, phir + 14), base = 1300, dash = ei(f, bha - 12, bha + 26);
  const step = Math.floor(f / 4) % 2 ? "a" : "b";
  return (
    <AbsoluteFill>
      <Cam z={keys(f, [[0, 1.10], [n400, 1.02], [phir, 1.02], [bha + 30, 1.07]])} x={keys(f, [[phir, 0], [bha + 30, -26]])}>
        <L n="c10/floor" d={0.7} />
        <Beam x={272} w2={460} h={1300} o={0.40} /><Beam x={812} w2={460} h={1300} o={0.34 * (1 - 0.7 * run)} c="#9FF0C4" />
        <Shadow x={272} y={base + 6} w={300} /><Shadow x={812} y={base + 6} w={260} />
        <L n="common/stack12" at={[272, base - 150]} w={160} org="50% 100%" sy={grow} />
        <Man n="c10/newc" x={272 - dash * 620} y={base - H20 + 16 - (run > 0 ? Math.abs(Math.sin(f / 3)) * 18 * (1 - dash) : 0)} w={470} r={osc(f, 60, 1.2)} />
        <L n="common/coin1_00" at={[812, base - 8]} w={190} sy={0.30} />
        <Man n="c10/oldc" x={812} y={base - 24} w={560} r={osc(f, 50, 1.4)} />
        <Pill x={272} y={1384} size={70} at={n400 - 4} c={C.red}>₹400</Pill><Pill x={812} y={1384} size={70} at={n1 - 4} c={C.green}>₹1</Pill>
        <Burst at={n400} x={272} y={1000} r={270} c={C.red} /><Burst at={n1} x={812} y={1060} r={260} c={C.green} />
        {f >= phir - 4 ? [0, 1, 2].map((i) => <Man key={i} n={`c10/run${i}${(Math.floor(f / 4) + i) % 2 ? "a" : "b"}`} x={1230 + i * 170 - run * (690 + i * 26) - dash * 1200} y={base + 34 - i * 26 - Math.abs(Math.sin(f / 3.2 + i)) * 16} w={600 - i * 34} flip />) : null}
        <Dust n={24} seed="w1" />
      </Cam>
      <Finish />
      <Title first lines={[{ t: "Naya customer ^₹400^", at: 0 }, { t: "purana ~₹1~", at: 0 }]} out="b1:phir" size={166} />
      <Title lines={[{ t: "Phir bhi sab", at: "b1:phir" }, { t: "*naye ke peeche*", at: "b1:naye" }]} size={176} />
      {step && pur ? null : null}
    </AbsoluteFill>
  );
};
const HOLES: [number, number][] = [[431, 1270], [565, 1328], [668, 1249]];
/** Water from the tap, leaks from the holes that are still open, puddle on the floor. */
const Water: React.FC<{ tap: number; leak: [number, number, number]; puddle: number; coins?: boolean }> = ({ tap, leak, puddle, coins = true }) => {
  const f = useF();
  return (
    <World>
      <Svg>
        <defs><linearGradient id="wt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#9FE6FF" /><stop offset="0.45" stopColor="#4FB8F2" /><stop offset="1" stopColor="#1E7FC8" /></linearGradient></defs>
        <ellipse cx={555} cy={1392} rx={470 * puddle} ry={62 * puddle} fill="#2C8EDC" opacity={0.62} /><ellipse cx={540} cy={1386} rx={400 * puddle} ry={42 * puddle} fill="#8FDCFF" opacity={0.30} />
        {tap > 0 ? <g opacity={Math.min(1, tap * 2)}>
          <path d={`M ${524 - tap * 6} 662 C ${516 + Math.sin(f / 3) * 4} 820, ${520 + Math.sin(f / 2.4) * 5} 920, 514 1034 L 568 1034 C ${562 + Math.sin(f / 2.8) * 5} 920, ${566 + Math.sin(f / 3.4) * 4} 820, ${556 + tap * 6} 662 Z`} fill="url(#wt)" opacity={0.92} />
          {[0, 1, 2, 3].map((i) => { const t = (f / 9 + i / 4) % 1; return <rect key={i} x={528 + (i % 2) * 14} y={668 + t * 350} width={7} height={46} rx={4} fill="#fff" opacity={0.65 * Math.sin(Math.PI * t)} />; })}
          {Array.from({ length: 9 }).map((_, i) => { const t = (f / 14 + i / 9) % 1, a = -Math.PI / 2 + (random(`sp${i}`) - 0.5) * 2; return <circle key={i} cx={541 + Math.cos(a) * 130 * t} cy={1020 + Math.sin(a) * 95 * t + 120 * t * t} r={9 * (1 - t) + 2} fill="#BDEEFF" opacity={1 - t} />; })}
        </g> : null}
        {HOLES.map(([x, y], i) => { const k = leak[i]; if (k <= 0.01) return null; const dx = (i === 0 ? -150 : i === 1 ? 26 : 160) * k, gy = 1392; return (
          <g key={i}>
            <path d={`M ${x} ${y} Q ${x + dx * 0.72} ${y + 6} ${x + dx} ${gy}`} fill="none" stroke="#3FA9EC" strokeWidth={22 * k} strokeLinecap="round" /><path d={`M ${x} ${y - 3} Q ${x + dx * 0.72} ${y + 2} ${x + dx} ${gy - 4}`} fill="none" stroke="#BFEFFF" strokeWidth={8 * k} strokeLinecap="round" strokeDasharray="34 26" strokeDashoffset={-f * 9} />
            {[0, 1, 2].map((j) => { const t = (f / 10 + j / 3) % 1; return <ellipse key={j} cx={x + dx} cy={gy} rx={18 + 60 * t} ry={5 + 15 * t} fill="none" stroke="#D5F4FF" strokeWidth={4} opacity={(1 - t) * k} />; })}
          </g>); })}
      </Svg>
      {coins && tap > 0.5 ? [0, 1, 2].map((i) => { const t = (f / 30 + i / 3) % 1; return <CoinAt key={i} x={540} y={700 + 330 * t * t + 20 * t} w={62} t={t * 2 + i} o={t > 0.95 ? 0 : 1} />; }) : null}
      {coins ? HOLES.map(([x, y], i) => { const k = leak[i], t = (f / 26 + i * 0.31) % 1, dx = i === 0 ? -150 : i === 1 ? 26 : 160; return k > 0.5 ? <CoinAt key={i} x={x + dx * (1 - (1 - t) ** 1.6)} y={y + (1392 - y) * t * t} w={46} t={t * 2} o={t > 0.94 ? 0 : 1} /> : null; }) : null}
    </World>
  );
};
const CoinAt: React.FC<{ x: number; y: number; w: number; t: number; o: number }> = ({ x, y, w, t, o }) => { const i = ((Math.round(t * 16) % 16) + 16) % 16; return o ? <Img src={pic(`common/coin_${String(i).padStart(2, "0")}`)} style={{ position: "absolute", left: x - w / 2, top: y - w / 2, height: w }} /> : null; };
const Yard: React.FC<{ dim?: number }> = ({ dim = 1 }) => (<><L n="c10/yard" d={0.88} bright={dim} /><Glow x={930} y={380} r={420} c="#FFB65A" o={0.32 * dim} d={0.88} /><L n="c10/tap" /></>);

const B2: React.FC = () => {
  const f = useF(), q = useQ();
  const upar = q("b2:upar"), nee = q("b2:neeche"), tap = q("b2:tapak");
  const open = eo(f, upar - 8, upar + 4), lk = lin(f, nee - 10, nee + 8);
  return (
    <AbsoluteFill>
      <Cam z={keys(f, [[-8, 1.0], [upar, 1.12], [nee - 4, 1.12], [tap + 10, 1.42]])} y={keys(f, [[-8, 0], [upar, -70], [nee - 4, -60], [tap + 10, 196]])}>
        <Yard />
        <L n="c10/bucket" r={Math.sin(f * 1.7) * 0.5 * open} />
        <Water tap={open} leak={[lk, lin(f, nee - 4, nee + 14), lin(f, nee + 2, nee + 20)]} puddle={0.10 + 0.9 * eo(f, nee, tap + 60)} />
        <Pill x={292} y={820} at={upar + 4} out={nee - 2} size={56} c="#8FDCFF">naye customer</Pill>
        <Pill x={404} y={1106} at={tap - 2} size={42} c={C.red}>purane customer</Pill>
        <Dust n={20} seed="w2" />
      </Cam>
      <Finish />
      <Title lines={[{ t: "Ye *balti* dekho", at: -4 }]} out="b2:upar" size={186} top={246} />
      <Title lines={[{ t: "Upar se *paani*", at: "b2:upar" }]} out="b2:aur" size={184} top={246} />
      <Title lines={[{ t: "Neeche se", at: "b2:neeche" }, { t: "^tapak raha hai^", at: "b2:tapak" }]} size={176} />
    </AbsoluteFill>
  );
};
const B3: React.FC = () => {
  const f = useF(), q = useQ();
  const ek = q("b3:ek"), khar = q("b3:khareeda"), msg = q("b3:message"), yaad = q("b3:yaad"), wo = q("b3:wo"), chala = q("b3:chala");
  const go = ez(f, wo - 10, chala + 14), x = 306 + go * 500, walking = go > 0.01 && go < 0.995, st = Math.floor(f / 5) % 2 ? 1 : 2;
  return (
    <AbsoluteFill>
      <Cam z={keys(f, [[-8, 1.22], [khar, 1.16], [wo, 1.08], [chala + 30, 1.14]])} x={keys(f, [[-8, -150], [khar, -130], [wo, 0], [chala + 30, 110]])}>
        <L n="c10/shops" d={0.95} />
        <Glow x={259} y={1000} r={360} c="#FFC46A" o={0.42 * (1 - lin(f, yaad, wo + 10))} /><Glow x={828} y={1000} r={420} c="#5BF0A6" o={0.24 + 0.32 * lin(f, wo, chala)} />
        <Shadow x={x} y={1352} w={220} />
        <Man n={`c10/walk${walking ? st : 1}`} x={x} y={1350 - (walking ? Math.abs(Math.sin(f / 5 * Math.PI / 2)) * 9 : 0)} w={640} />
        <L n="common/parcel" at={[x + 66, 1168]} w={104} s={sp(f, khar, 220, 11)} r={osc(f, 30, 3)} />
        {f > khar && f < msg - 14 ? [0, 1, 2].map((i) => { const t = ((f - khar) / 26 + i / 3) % 1; return <Coin key={i} at={[240 + i * 40, 1050 - t * 260]} w={64} turn={t * 2} o={Math.sin(Math.PI * t)} />; }) : null}
        <L n="common/bubble_v" at={[664, 800]} w={340} s={sp(f, msg - 12, 200, 13) * (1 - lin(f, wo - 8, wo))} r={-3} /><T x={664} y={776} size={104} s={sp(f, msg - 12, 200, 13) * (1 - lin(f, wo - 8, wo))} shadow={false} c="#fff">...</T>
        <L n="common/cross" at={[806, 704]} w={122} s={sp(f, msg + 4, 260, 10) * (1 - lin(f, wo - 8, wo))} />
        <Dust n={20} seed="w3" />
      </Cam>
      <Finish />
      <Title lines={[{ t: "Customer ne", at: -4 }, { t: "*ek baar* khareeda", at: "b3:ek" }]} out="b3:phir" size={166} />
      <Title lines={[{ t: "Phir na *message*", at: "b3:phir" }, { t: "na koi *yaad*", at: "b3:na#2" }]} out="b3:wo" size={172} />
      <Title lines={[{ t: "Doosri dukaan", at: "b3:doosri" }, { t: "^chala gaya^", at: "b3:chala" }]} size={184} />
      {ek ? null : null}
    </AbsoluteFill>
  );
};
const B4: React.FC = () => {
  const f = useF(), q = useQ();
  const band = q("b4:band"), d20 = q("b4:20 din"), wa = q("b4:whatsapp"), kha = q("b4:khatam"), dob = q("b4:dobara"), plugs = [band, d20, wa];
  const leak = plugs.map((p) => 1 - lin(f, p + 4, p + 8)) as [number, number, number], card = sp(f, kha - 5, 130, 14);
  return (
    <AbsoluteFill>
      <Cam z={keys(f, [[-8, 1.42], [wa + 8, 1.36], [kha, 1.06]])} y={keys(f, [[-8, 196], [wa + 8, 170], [kha, 0]])} shake={plugs.map((p) => ({ at: p + 5, amp: 9 }))}>
        <Yard dim={1 - 0.35 * lin(f, kha - 6, kha + 4)} />
        <L n="c10/bucket" />
        <Water tap={1} leak={leak} puddle={1 - 0.75 * lin(f, wa, wa + 60)} />
        {HOLES.map(([x, y], i) => { const t = eo(f, plugs[i] - 6, plugs[i] + 5), sx = i === 0 ? -260 : i === 1 ? 540 : 1340; return f >= plugs[i] - 6 ? <React.Fragment key={i}><L n="common/bubble_g" at={[sx + (x - sx) * t, 700 + (y - 700) * t - 6]} w={300 - 176 * t} r={(1 - t) * 50} /><Burst at={plugs[i] + 5} x={x} y={y} r={150} c="#7CF0A2" /></React.Fragment> : null; })}
        <Dust n={18} seed="w4" />
      </Cam>
      {card > 0.01 ? (
        <div style={{ position: "absolute", left: 100, top: 640 + (1 - card) * 1100, width: 880, borderRadius: 48, background: "rgba(12,6,48,.95)", border: "5px solid #2FD08A", boxShadow: "0 40px 120px rgba(2,0,18,.8), 0 0 90px rgba(47,208,138,.35)", padding: "32px 36px 40px", fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 20, color: "#fff", fontSize: 38 }}><div style={{ width: 76, height: 76, borderRadius: 40, background: C.green, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "AntonRupee", fontSize: 40, color: "#06331F" }}>AAP</div>20 din baad<span style={{ marginLeft: "auto", color: C.green, fontSize: 28 }}>₹1 ka message</span></div>
          <div style={{ marginTop: 26, background: "#fff", color: "#15303A", borderRadius: "10px 34px 34px 34px", padding: "22px 30px 26px", fontSize: 46, lineHeight: 1.28, transform: `scale(${sp(f, kha - 1, 220, 14)})`, transformOrigin: "0 0" }}>Khatam hone wala hai?<br /><span style={{ opacity: lin(f, dob - 2, dob + 3), color: "#0E8A55" }}>Dobara bhej doon?</span></div>
          <div style={{ marginTop: 20, marginLeft: "auto", width: "fit-content", whiteSpace: "nowrap", background: "#2FD08A", color: "#06331F", borderRadius: "34px 10px 34px 34px", padding: "18px 30px 22px", fontSize: 46, transform: `scale(${sp(f, dob + 27, 230, 12)})`, transformOrigin: "100% 0" }}>Haan, bhej do!</div>
        </div>
      ) : null}
      <Finish />
      <Title lines={[{ t: "*Chhed band* karo", at: -4 }]} out="b4:20 din" size={180} top={248} />
      <Title lines={[{ t: "*20 din* baad", at: "b4:20 din" }, { t: "ek *WhatsApp*", at: "b4:ek" }]} out="b4:khatam" size={180} />
      <Title lines={[{ t: "Bas *ek message*", at: "b4:khatam" }]} size={186} top={246} />
    </AbsoluteFill>
  );
};
const B5: React.FC = () => {
  const f = useF(), q = useQ();
  const apne = q("b5:apne"), bhar = q("b5:bharne"), har = q("b5:har"), kaam = q("b5:kaam"), lvl = ez(f, apne - 8, bhar + 26), over = lin(f, bhar + 18, bhar + 34);
  return (
    <AbsoluteFill>
      <Cam z={keys(f, [[-8, 1.06], [bhar, 1.16], [har, 1.16], [kaam + 30, 1.05]])} y={keys(f, [[-8, 0], [bhar, 30], [kaam + 30, 0]])} shake={[{ at: kaam, amp: 8 }]}>
        <Yard />
        <Rays x={540} y={1020} r={820} o={0.5 * over} /><Glow x={540} y={1060} r={560} o={0.6 * lvl} />
        <L n="c10/bucket" bright={1 + 0.12 * over} />
        {HOLES.map(([x, y], i) => <L key={i} n="common/bubble_g" at={[x, y - 6]} w={124} />)}
        <World><Svg>
          <defs><linearGradient id="gw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF0A8" /><stop offset="1" stopColor="#F5A81E" /></linearGradient></defs>
          {lvl > 0.45 ? <ellipse cx={540} cy={1022} rx={224} ry={46 * lin(lvl, 0.45, 0.8)} fill="url(#gw)" /> : null}{lvl > 0.45 ? <ellipse cx={540} cy={1016 + 2 * Math.sin(f / 5)} rx={180} ry={28 * lin(lvl, 0.45, 0.8)} fill="#FFF8D0" opacity={0.6} /> : null}
          <path d={`M 520 662 C ${514 + Math.sin(f / 3) * 4} 820, ${518 + Math.sin(f / 2.4) * 5} 920, 512 1020 L 570 1020 C ${564 + Math.sin(f / 2.8) * 5} 920, ${568 + Math.sin(f / 3.4) * 4} 820, 560 662 Z`} fill="url(#gw)" opacity={0.95} />
        </Svg></World>
        {over > 0 ? Array.from({ length: 12 }).map((_, i) => { const t = ((f - bhar) / 34 + i / 12) % 1, a = -Math.PI / 2 + (random(`ov${i}`) - 0.5) * 2.5, v = 260 + random(`ovv${i}`) * 220; return <Coin key={i} at={[540 + Math.cos(a) * v * t * 1.3, 1010 + Math.sin(a) * v * t + 560 * t * t]} w={66 + 20 * random(`ow${i}`)} turn={t * 2 + i * 0.1} o={over * (1 - ei(t, 0.75, 1))} />; }) : null}
        <Confetti at={kaam} x={540} y={840} n={54} pow={34} />
        <Dust n={26} seed="w5" />
      </Cam>
      <Finish />
      <Title lines={[{ t: "Balti", at: -4 }, { t: "*bharne lagi!*", at: "b5:apne" }]} out="b5:aur" size={190} />
      <Title lines={[{ t: "Ab har paisa", at: "b5:har" }, { t: "~kaam aayega~", at: "b5:kaam" }]} size={184} />
    </AbsoluteFill>
  );
};
const B6 = makeEnd({ title: [{ t: "Us *dost* ko bhejo", at: -5 }, { t: "jo *naye ke peeche* bhaage", at: "b6:sirf" }], friend: "c10/friend", name: "Raju", thumb: "c10/thumb", reply: "Abhi message karta hoon!" });
void Puff;
export const C10 = {
  id: "C10",
  ...makeCineReel({
    id: "c10", no: "10", timing: timing as unknown as Timing,
    scenes: { b1: { c: B1 }, b2: { c: B2, enter: "zoom" }, b3: { c: B3, enter: "whip" }, b4: { c: B4, enter: "whipL" }, b5: { c: B5, enter: "fade" }, b6: { c: B6, enter: "zoom" } },
    beds: [{ s: "c_loop_water", from: "b2", v: 0.26 }, { s: "c_loop_water", from: "b4", to: "b5", v: 0.20 }],
    hits: [
      { at: "b1:₹400-4", s: "c_coins", v: 0.36 }, { at: "b1:₹1-2", s: "c_coin", v: 0.44 }, { at: "b1:phir", s: "whoosh", v: 0.26 }, { at: "b1:peeche", s: "c_hop", v: 0.2 }, { at: "b1:peeche+8", s: "c_hop", v: 0.2 }, { at: "b1:bhaagte", s: "c_hop", v: 0.2 },
      { at: "b2:neeche-4", s: "c_drip", v: 0.4 }, { at: "b2:neeche+6", s: "c_drip", v: 0.4 }, { at: "b2:tapak", s: "c_drip", v: 0.44 }, { at: "b2:tapak+10", s: "c_drip", v: 0.4 },
      { at: "b3:khareeda", s: "c_cash", v: 0.36 }, { at: "b3:yaad", s: "c_nope", v: 0.3 }, { at: "b3:chala", s: "c_hop", v: 0.16 },
      { at: "b4:band+4", s: "pop", v: 0.42 }, { at: "b4:20 din+4", s: "pop", v: 0.42 }, { at: "b4:whatsapp+4", s: "pop", v: 0.42 }, { at: "b4:khatam-3", s: "c_send", v: 0.34 }, { at: "b4:dobara+24", s: "c_msg", v: 0.4 },
      { at: "b5:bharne+18", s: "c_coins", v: 0.36 }, { at: "b5:kaam", s: "c_win", v: 0.44 },
      { at: "b6:bhejo-6", s: "c_send", v: 0.4 }, { at: "b6:bhejo+30", s: "c_msg", v: 0.34 }, { at: "b6:follow+13", s: "key", v: 0.5 }, { at: "b6:follow+15", s: "c_coins", v: 0.17 },
    ],
  }),
};
