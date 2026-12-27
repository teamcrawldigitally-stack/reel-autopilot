// Brand ka Raaz #9: a brand ends in seven steps. The little shop hops down; step three is the dangerous one.
import React from "react";
import { AbsoluteFill } from "remotion";
import timing from "../reels/c09/timing.json";
import type { Timing } from "../lib/timeline";
import { Finish, makeCineReel, makeEnd } from "./frame";
import { Beam, Burst, C, Cam, Coin, Confetti, Dust, Flash, Glow, L, Pill, Puff, Rays, Stamp, Svg, T, Title, World, box, ei, eo, ez, keys, lin, osc, pic, shakeAt, sp, useF, useQ } from "./kit";
import { Img } from "remotion";

const NAMES = ["SALE KAM", "DISCOUNT", "AADAT", "MUNAFA GAYA", "ADS BAND", "MAAL KHATAM", "SHUTTER"];
const DX = 404, DY = 214, S = 0.80; // one step: 404 px to the right, 214 px down
const topOf = (k: number): [number, number] => [(k - 1) * DX, (k - 1) * DY]; // top-centre of step k in stair space
const place = (n: string, cx: number, cy: number, fw: number, st: React.CSSProperties = {}): React.ReactNode => { const b = box(n), k = fw / b.W; return <Img key={n + cx} src={pic(n)} style={{ position: "absolute", left: cx - fw / 2 + b.x * k, top: cy - (b.H * k) / 2 + b.y * k, width: b.w * k, height: b.h * k, ...st }} />; };

/** The whole staircase seen by a camera at (cx, cy) in stair space. */
const Stairs: React.FC<{ cx: number; cy: number; z: number; glow3?: number; lit?: number; shake?: { at: number; amp?: number }[]; children?: React.ReactNode; names?: boolean }> = ({ cx, cy, z, glow3 = 0, shake = [], children, names = false }) => {
  const f = useF(), s = shakeAt(f, shake);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ transform: `translate(${540 + s.x}px, ${1084 + s.y}px) scale(${z}) translate(${-cx}px, ${-cy}px)`, transformOrigin: "0 0" }}>
        {[7, 6, 5, 4, 3, 2, 1].map((k) => {
          const [x, y] = topOf(k); if (Math.abs((x - cx) * z) > 1250) return null;
          return (
            <React.Fragment key={k}>
              {place(`c09/step${k}`, x, y + 341 * S, 760 * S, k === 3 && glow3 ? { filter: `brightness(${1 + 0.45 * glow3})` } : {})}
              {names ? <div style={{ position: "absolute", left: x + 20 - 210, top: y + 318, width: 420, textAlign: "center", fontFamily: "AntonRupee", fontSize: k === 4 || k === 6 ? 60 : 72, color: k === 3 ? "#FFF1D6" : k < 5 ? "#E9DDFF" : "#8E80C8", letterSpacing: 1, textShadow: "0 4px 0 rgba(6,2,28,.7)" }}>{NAMES[k - 1]}</div> : null}
            </React.Fragment>
          );
        })}
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
/** Shop standing at stair position p (1…7, fractions are mid-hop). */
const Shop: React.FC<{ p: number; hop: number; n: string; r?: number; sq?: number; bright?: number }> = ({ p, hop, n, r = 0, sq = 0, bright = 1 }) => {
  const [x, y] = [(p - 1) * DX, (p - 1) * DY]; const fw = 560, k = fw / 760;
  return (
    <>
      <div style={{ position: "absolute", left: x - 190, top: y - 32, width: 380, height: 66, opacity: 0.65 * (1 - Math.min(0.7, hop / 260)), background: "radial-gradient(closest-side, rgba(4,1,18,.95), transparent)" }} />
      <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: `${x}px ${y}px`, transform: `translateY(${-hop}px) rotate(${r}deg) scale(${1 + sq * 0.6}, ${1 - sq})`, filter: bright !== 1 ? `brightness(${bright})` : undefined }}>{place(n, x - 16 * k, y - 248 * k, fw)}</div>
    </>
  );
};
const Bg: React.FC<{ p: number; dark?: number }> = ({ p, dark = 0 }) => (<><AbsoluteFill style={{ transform: `translate(${-p * 16}px, ${-p * 12}px) scale(1.24)` }}><Img src={pic("c09/bg")} style={{ width: 1080, height: 1920 }} /></AbsoluteFill><AbsoluteFill style={{ background: "#03010F", opacity: dark }} /></>);
/** p (step position), hop height and squash for a list of hop start frames. */
const hops = (f: number, start: number, at: number[]) => {
  let p = start, hop = 0, sq = 0;
  at.forEach((a, i) => { const t = lin(f, a, a + 9); if (t > 0) { p = start + i + ez(f, a, a + 9); if (t < 1) hop = Math.sin(Math.PI * t) * 150; else sq = 0.20 * Math.exp(-(f - a - 9) / 3) * Math.cos((f - a - 9) * 0.9); } });
  return { p, hop, sq };
};
const B1: React.FC = () => {
  const f = useF(), q = useQ();
  const kha = q("b1:khatam"), tee = q("b1:teesri"), kht = q("b1:khatarnaak");
  const g = ez(f, tee - 6, tee + 12), run = lin(f, 8, tee - 6), p = 1 + 6 * run, hopT = (p % 1), z = 0.352 + (1.12 - 0.352) * g;
  const cx = 1212 + (topOf(3)[0] - 1212) * g, cy = 640 + (topOf(3)[1] + 40 - 640) * g, pulse = 0.5 + 0.5 * Math.sin(f / 4);
  return (
    <AbsoluteFill>
      <Bg p={2 * g} />
      <Glow x={150} y={820} r={420} c="#FFC46A" o={0.35 * (1 - g)} /><Glow x={540} y={1250} r={620} c="#FF2D4E" o={(0.30 + 0.25 * pulse) * g} />
      <Stairs cx={cx} cy={cy} z={z} glow3={g * pulse}>
        {g < 0.6 ? <Shop p={p} hop={Math.sin(Math.PI * hopT) * 150 * (run > 0 && run < 1 ? 1 : 0)} n={p < 2 ? "c09/shopA" : p < 3.6 ? "c09/shopB" : p < 6.6 ? "c09/shopC" : "c09/shopD"} /> : null}
      </Stairs>
      <Rays x={540} y={1140} r={760} c="#FF5C70" o={0.4 * lin(f, kht - 4, kht + 6)} />
      <Stamp x={540} y={812} at={kht - 1} size={128} r={-7}>KHATRA!</Stamp>
      <Dust n={22} seed="s1" c={C.lav} />
      <Finish />
      <Title first lines={[{ t: "Brand *7 seedhiyon*", at: 0 }, { t: "mein ^khatam^", at: 0 }]} out="b1:aur" size={170} />
      <Title lines={[{ t: "*Teesri* seedhi", at: "b1:teesri" }, { t: "sabse khatarnaak", at: "b1:sabse" }]} size={172} />
    </AbsoluteFill>
  );
};
const B2: React.FC = () => {
  const f = useF(), q = useQ();
  const doo = q("b2:doosri"), dis = q("b2:discount"), wap = q("b2:wapas"), maz = q("b2:maza");
  const h = hops(f, 0, [-7, doo - 3]), p = h.p, follow = Math.max(1, p), dance = f > maz - 4 ? Math.abs(Math.sin((f - maz) / 3.4)) * 40 : 0;
  return (
    <AbsoluteFill>
      <Bg p={follow * 0.5} />
      <Glow x={540} y={1000} r={560} c="#FFC46A" o={0.30 + 0.3 * lin(f, wap, maz)} />
      <Rays x={540} y={980} r={760} o={0.40 * lin(f, wap, maz)} />
      <Stairs cx={(follow - 1) * DX + 60} cy={(follow - 1) * DY} z={keys(f, [[-8, 1.22], [doo, 1.12], [maz + 20, 1.18]])} shake={[{ at: 3, amp: 8 }, { at: doo + 6, amp: 8 }]}>
        <Shop p={p} hop={h.hop + dance} sq={h.sq} n={f >= dis - 2 ? "c09/shopB" : "c09/shopA"} r={dance ? Math.sin((f - maz) / 6.8) * 5 : 0} />
      </Stairs>
      <World o={lin(f, 8, 14) * (1 - lin(f, doo - 8, doo - 2))}><Svg><path d="M 690 690 L 770 740 L 830 716 L 950 850" fill="none" stroke={C.red} strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - lin(f, 10, 26)} /><path d="M 950 780 L 952 854 L 882 846" fill="none" stroke={C.red} strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" opacity={lin(f, 24, 28)} /></Svg></World>
      <Flash at={dis - 2} c={C.gold} o={0.35} />
      <Confetti at={wap} x={540} y={820} n={54} pow={34} />
      {f > wap ? [0, 1, 2, 3, 4, 5].map((i) => { const t = ((f - wap) / 28 + i / 6) % 1; return <Coin key={i} at={[180 + i * 145, 1180 - t * 520]} w={84} turn={t * 2 + i * 0.2} o={Math.sin(Math.PI * t)} />; }) : null}
      <Dust n={22} seed="s2" />
      <Finish />
      <Title lines={[{ t: "*1.* Sale thodi kam", at: -4 }]} out="b2:doosri" size={176} top={254} />
      <Title lines={[{ t: "*2.* Bhaari", at: "b2:doosri" }, { t: "*discount*", at: "b2:discount" }]} out="b2:sale#2" size={186} />
      <Title lines={[{ t: "Sale ~wapas!~", at: "b2:sale#2" }, { t: "maza aa gaya", at: "b2:maza" }]} size={184} />
    </AbsoluteFill>
  );
};
const WAIT = [[112, 1262, 122], [236, 1328, 134], [366, 1276, 120], [714, 1276, 120], [848, 1330, 134], [972, 1264, 122]];
const B3: React.FC = () => {
  const f = useF(), q = useQ();
  const nahi = q("b3:nahi"), sab = q("b3:sab"), agli = q("b3:agli"), h = hops(f, 2, [-3]), pulse = 0.5 + 0.5 * Math.sin(f / 5);
  return (
    <AbsoluteFill>
      <Bg p={1.6} dark={0.18} />
      <Glow x={540} y={1240} r={640} c="#FF2D4E" o={0.34 + 0.18 * pulse} /><Beam x={540} w2={700} h={1300} c="#FF8A96" o={0.34} />
      <Stairs cx={(h.p - 1) * DX + 10} cy={(h.p - 1) * DY - 10} z={keys(f, [[-8, 1.12], [nahi, 1.16], [sab, 1.06], [sab + 60, 1.10]])} glow3={pulse} shake={[{ at: 7, amp: 26 }]}>
        <Shop p={h.p} hop={h.hop} sq={h.sq} n="c09/shopB" bright={1 - 0.42 * lin(f, 20, nahi)} />
      </Stairs>
      <Puff at={6} x={540} y={1076} r={300} c="#FFB0B8" />
      {WAIT.map(([x, y, w], i) => { const s = sp(f, sab - 8 + i * 2.5, 170, 13); return s > 0 ? <L key={i} n={i % 2 ? "common/pawn_g" : "common/pawn_v"} at={[x, y + (1 - s) * 400 - Math.abs(Math.sin(f / 9 + i)) * 8]} w={w} /> : null; })}
      {[[216, 1010, 0], [856, 1004, 7]].map(([x, y, d], i) => { const s = sp(f, agli + d, 220, 12); return <React.Fragment key={i}><L n="common/bubble_v" at={[x, y]} w={330} s={s} r={osc(f, 60, 2, i)} flip={i === 1} /><T x={x} y={y - 16} size={66} s={s} shadow={false} c="#fff">SALE KAB?</T></React.Fragment>; })}
      <Pill x={540} y={1000} at={nahi} out={sab - 4} size={76} c={C.red}>order 0</Pill>
      <Dust n={22} seed="s3" c="#FFB0B8" />
      <Finish />
      <Title lines={[{ t: "*3.* Bina discount", at: -2 }, { t: "^khareedte hi nahi^", at: "b3:khareedte" }]} out="b3:sab" size={166} />
      <Title lines={[{ t: "Sab *agli sale* ke", at: "b3:sab" }, { t: "intezaar mein", at: "b3:intezaar" }]} size={168} />
    </AbsoluteFill>
  );
};
const B4: React.FC = () => {
  const f = useF(), q = useQ();
  const at = [q("b4:chauthi") - 4, q("b4:paanchvi") - 4, q("b4:chhathi") - 4, q("b4:saatvi") - 4], shut = q("b4:down"), h = hops(f, 3, at), dark = lin(h.p, 3, 7);
  const dead = f >= shut;
  return (
    <AbsoluteFill>
      <Bg p={1.6 + dark * 2.6} dark={0.18 + 0.42 * dark} />
      <Glow x={540} y={1040} r={460} c="#FFB46A" o={0.26 * (1 - dark)} />
      <Stairs cx={(h.p - 1) * DX + 10} cy={(h.p - 1) * DY - 10} z={keys(f, [[-8, 1.10], [at[3], 1.10], [shut, 1.16], [shut + 30, 1.28]])} shake={[...at.map((a) => ({ at: a + 9, amp: 10 })), { at: shut, amp: 30 }]}>
        <Shop p={h.p} hop={h.hop} sq={h.sq + (dead ? 0.08 * Math.exp(-(f - shut) / 4) : 0)} n={dead ? "c09/shopD" : h.p < 3.5 ? "c09/shopB" : "c09/shopC"} bright={dead ? 1.05 : 1 - 0.32 * dark} r={h.hop ? 3 : 0} />
      </Stairs>
      <Puff at={shut} x={540} y={1076} r={340} c="#BDB4E8" />
      <AbsoluteFill style={{ background: "#02000C", opacity: 0.30 * dark }} />
      <Dust n={18} seed="s4" c="#8E80C8" />
      <Finish />
      <Title lines={[{ t: "*4.* Munafa gaya", at: "b4:chauthi-2" }]} out="b4:paanchvi-2" size={186} top={252} />
      <Title lines={[{ t: "*5.* Ads band", at: "b4:paanchvi-2" }]} out="b4:chhathi-2" size={200} top={250} />
      <Title lines={[{ t: "*6.* Maal khatam", at: "b4:chhathi-2" }]} out="b4:saatvi-2" size={186} top={252} />
      <Title lines={[{ t: "*7.* Shutter", at: "b4:saatvi-2" }, { t: "^down!^", at: "b4:down" }]} size={206} />
    </AbsoluteFill>
  );
};
const B5: React.FC = () => {
  const f = useF(), q = useQ();
  const ach = q("b5:achhi"), har = q("b5:har"), aad = q("b5:aadat"), daam = q("b5:daam"), gif = q("b5:gift"), com = q("b5:combo");
  const cal = sp(f, har - 6, 150, 14) * (1 - ei(f, daam - 8, daam + 2)), fest = 1 - lin(f, har - 6, har + 4);
  return (
    <AbsoluteFill>
      <Bg p={0.4} />
      <Glow x={540} y={1000} r={640} c="#FFC46A" o={0.42} /><Rays x={540} y={980} r={820} o={0.26 * fest + 0.4 * lin(f, gif, gif + 8)} />
      <Stairs cx={40} cy={-10} z={keys(f, [[-8, 1.34], [ach, 1.20], [har, 1.16], [daam, 1.12]])} names={false}>
        <Shop p={1} hop={Math.abs(osc(f, 26, 16)) * fest} n="c09/shopA" bright={1 - 0.45 * cal} />
      </Stairs>
      <World o={fest}><Svg>{Array.from({ length: 15 }).map((_, i) => { const x = 40 + i * 71, y = 712 - Math.sin((i / 14) * Math.PI) * 112; return <g key={i}><circle cx={x} cy={y} r={40} fill={["#FFC93C", "#FF7AA8", "#7CF0A2", "#8E6BFF"][i % 4]} opacity={0.22 + 0.2 * Math.sin(f / 4 + i)} /><circle cx={x} cy={y} r={14} fill={["#FFE28A", "#FFB0CC", "#B8FFD0", "#CDBBFF"][i % 4]} /></g>; })}</Svg></World>
      <L n="common/check" at={[850, 1150]} w={190} s={sp(f, ach, 240, 10) * fest} />
      {cal > 0.01 ? (
        <World>
          <div style={{ position: "absolute", left: 160, top: 640, width: 760, borderRadius: 40, background: "#FFF6E6", boxShadow: "0 30px 90px rgba(3,0,20,.65)", overflow: "hidden", transform: `scale(${cal}) rotate(${-3 + osc(f, 80, 1)}deg)` }}>
            <div style={{ background: C.red, color: "#fff", fontFamily: "AntonRupee", fontSize: 76, textAlign: "center", padding: "10px 0 14px", letterSpacing: 2 }}>JANUARY</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 12, padding: 26 }}>
              {Array.from({ length: 28 }).map((_, i) => { const wk = Math.floor(i / 7), sale = i % 7 === 5 || i % 7 === 6, s = sale ? sp(f, har + 2 + wk * 5, 260, 11) : 0; return <div key={i} style={{ height: 88, borderRadius: 14, background: "#EFE2CC", position: "relative", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 34, color: "#5A4A7A" }}>{i + 1}{sale ? <div style={{ position: "absolute", inset: 0, borderRadius: 14, background: C.red, color: "#fff", fontFamily: "AntonRupee", fontSize: 36, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${s})` }}>SALE</div> : null}</div>; })}
            </div>
          </div>
        </World>
      ) : null}
      {f < daam - 4 ? <Stamp x={540} y={990} at={aad} size={120} r={-10}>AADAT!</Stamp> : null}
      <L n="common/gift" at={[262, 1130 + osc(f, 50, 8)]} w={400} s={sp(f, gif - 3, 200, 11)} r={-6} /><L n="c09/combo" at={[812, 1140 + osc(f, 50, 8, 0.4)]} w={430} s={sp(f, com - 3, 200, 11)} r={5} />
      <Burst at={gif} x={262} y={1130} r={300} /><Burst at={com} x={812} y={1140} r={300} /><Confetti at={com} x={540} y={900} n={50} pow={34} />
      <Pill x={262} y={1376} at={gif + 4} size={60}>gift</Pill><Pill x={812} y={1376} at={com + 4} size={60}>combo</Pill>
      <Dust n={24} seed="s5" />
      <Finish />
      <Title lines={[{ t: "*Tyohaar* ki sale", at: -4 }, { t: "~achhi hai~", at: "b5:achhi" }]} out="b5:har" size={176} />
      <Title lines={[{ t: "*Har hafte* ki nahi", at: "b5:har" }]} out="b5:daam" size={172} top={258} />
      <Title lines={[{ t: "Daam giraane se", at: "b5:daam" }, { t: "pehle *ye do*", at: "b5:pehle" }]} size={172} />
    </AbsoluteFill>
  );
};
const B6 = makeEnd({ title: [{ t: "Us *dost* ko bhejo", at: -5 }, { t: "jo *har hafte sale* lagaye", at: "b6:har" }], friend: "c09/friend", name: "Mohit", thumb: "c09/thumb", reply: "Aaj bhi sale hai bhai!" });
void Cam; void eo;
export const C09 = {
  id: "C09",
  ...makeCineReel({
    id: "c09", no: "09", timing: timing as unknown as Timing,
    scenes: { b1: { c: B1 }, b2: { c: B2, enter: "zoom" }, b3: { c: B3, enter: "cut" }, b4: { c: B4, enter: "cut" }, b5: { c: B5, enter: "up" }, b6: { c: B6, enter: "zoom" } },
    hits: [
      { at: 10, scene: "b1", s: "c_hop", v: 0.16 }, { at: 22, scene: "b1", s: "c_hop", v: 0.16 }, { at: 34, scene: "b1", s: "c_hop", v: 0.16 }, { at: 46, scene: "b1", s: "c_hop", v: 0.16 }, { at: 58, scene: "b1", s: "c_hop", v: 0.16 }, { at: "b1:teesri-4", s: "whoosh", v: 0.28 }, { at: "b1:khatarnaak-1", s: "stamp", v: 0.5 }, { at: "b1:khatarnaak", s: "c_boom", v: 0.4 },
      { at: 3, scene: "b2", s: "c_land", v: 0.4 }, { at: "b2:doosri-3", s: "c_hop", v: 0.24 }, { at: "b2:doosri+6", s: "c_land", v: 0.42 }, { at: "b2:discount", s: "ding", v: 0.26 }, { at: "b2:wapas", s: "c_cash", v: 0.4 }, { at: "b2:maza", s: "c_clap", v: 0.3 },
      { at: 7, scene: "b3", s: "c_boom", v: 0.55 }, { at: "b3:nahi", s: "c_nope", v: 0.34 }, { at: "b3:agli", s: "pop", v: 0.3 }, { at: "b3:agli+7", s: "pop", v: 0.3 },
      { at: "b4:chauthi+5", s: "c_thud", v: 0.45 }, { at: "b4:paanchvi+5", s: "c_thud", v: 0.45 }, { at: "b4:chhathi+5", s: "c_thud", v: 0.45 }, { at: "b4:saatvi+5", s: "c_thud", v: 0.5 }, { at: "b4:down-22", s: "c_shutter", v: 0.7 },
      { at: "b5:achhi", s: "c_win", v: 0.32 }, { at: "b5:har+2", s: "tick", v: 0.34 }, { at: "b5:har+7", s: "tick", v: 0.34 }, { at: "b5:har+12", s: "tick", v: 0.34 }, { at: "b5:har+17", s: "tick", v: 0.34 }, { at: "b5:aadat", s: "stamp", v: 0.44 }, { at: "b5:gift-2", s: "pop", v: 0.36 }, { at: "b5:combo-2", s: "c_win", v: 0.4 },
      { at: "b6:bhejo-6", s: "c_send", v: 0.4 }, { at: "b6:bhejo+30", s: "c_msg", v: 0.34 }, { at: "b6:follow+13", s: "key", v: 0.5 }, { at: "b6:follow+15", s: "c_coins", v: 0.17 },
    ],
  }),
};
