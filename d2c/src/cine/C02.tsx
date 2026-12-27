// Brand ka Raaz #3: where the ₹999 of a T-shirt goes. The shirt itself is the chart: it fills up cost by cost.
import React from "react";
import { AbsoluteFill } from "remotion";
import timing from "../reels/c02/timing.json";
import type { Timing } from "../lib/timeline";
import { Finish, makeCineReel, makeEnd } from "./frame";
import { Beam, Bokeh, Burst, C, Cam, Dust, Glow, L, P, Pill, Puff, Rays, Stamp, Svg, T, Tag, Title, World, box, ei, eo, ez, keys, lin, osc, pic, sp, useF, useQ } from "./kit";

const TOP = 678, BOT = 1377; // shoulder and hem of the shirt, px
const PARTS = [
  { k: "BANANA", rs: 180, c: "#AD97FF" }, { k: "TAX + FEES", rs: 73, c: "#FF93B4" }, { k: "DABBA + DELIVERY", rs: 90, c: "#66E6F0" }, { k: "WAPSI", rs: 80, c: "#FFAA6B" },
  { k: "ADS", rs: 350, c: "#FFDC4F" }, { k: "TEAM + SOFTWARE", rs: 150, c: "#9BB0FF" }, { k: "BACHA", rs: 76, c: "#58F5AE" },
];
const LEVEL = PARTS.reduce<number[]>((a, p) => [...a, a[a.length - 1] - (p.rs / 999) * (BOT - TOP)], [BOT]);

/** done = cost bands already full; rise = progress (0..1) of the next one. */
const Shirt: React.FC<{ done: number; rise?: number; kick?: number; lab?: boolean; wob?: number }> = ({ done, rise = 0, kick = 0, lab = true, wob = 1 }) => {
  const f = useF(), b = box("c02/shirt"), mask = `url(${pic("c02/shirt")})`;
  const yTop = LEVEL[done] + (LEVEL[Math.min(done + 1, 7)] - LEVEL[done]) * rise;
  const wave = (y: number, a: number, ph: number) => `M ${b.x} ${y} ` + Array.from({ length: 15 }).map((_, i) => `L ${b.x + (b.w * (i + 1)) / 15} ${y + Math.sin(i * 0.9 + f / 4 + ph) * a}`).join(" ");
  return (
    <World>
      <div style={{ position: "absolute", inset: 0, transformOrigin: "540px 536px", transform: `rotate(${osc(f, 120, 0.9 * wob) + kick}deg)` }}>
        <P n="c02/hanger" />
        <P n="c02/shirt" style={{ filter: "brightness(1.16)" }} />
        <div style={{ position: "absolute", left: b.x, top: b.y, width: b.w, height: b.h, WebkitMaskImage: mask, maskImage: mask, WebkitMaskSize: "100% 100%", maskSize: "100% 100%", mixBlendMode: "multiply" }}>
          <svg width={b.w} height={b.h} viewBox={`${b.x} ${b.y} ${b.w} ${b.h}`} style={{ position: "absolute", left: 0, top: 0 }}>
            {PARTS.map((p, i) => {
              if (i > done || (i === done && rise <= 0)) return null;
              const y1 = i === done ? yTop : LEVEL[i + 1], a = i === done ? 9 * Math.sin(Math.PI * Math.min(1, rise)) + 2 : 0;
              return <path key={i} d={`${wave(y1, a, i)} L ${b.x + b.w} ${LEVEL[i] + 1} L ${b.x} ${LEVEL[i] + 1} Z`} fill={p.c} />;
            })}
          </svg>
        </div>
        {lab ? PARTS.map((p, i) => {
          const on = i < done ? 1 : i === done ? lin(rise, 0.7, 1) : 0, h = LEVEL[i] - LEVEL[i + 1], s = Math.min(92, h * 0.74), y = (LEVEL[i] + LEVEL[i + 1]) / 2;
          if (on <= 0 || i === 6) return null;
          return <T key={i} world={false} x={540} y={y} size={i === 4 ? 128 : s} maxW={400} c="#160A42" shadow={false} s={0.6 + 0.4 * on} o={on}>{`${p.k} ₹${p.rs}`}</T>;
        }) : null}
      </div>
    </World>
  );
};
const Room: React.FC<{ z?: number }> = () => (<><L n="c02/room" d={0.7} /><Beam x={540} w2={900} h={1500} o={0.34} /><Bokeh n={8} seed="room" cs={[C.purple, "#FF7AA8", C.gold]} o={0.10} y0={120} y1={700} d={0.5} /></>);
/** Money left, on a swinging tag beside the shirt. */
const Left: React.FC<{ v: number; bump?: number; s?: number }> = ({ v, bump, s = 1 }) => (<><Tag x={848} y={1214} t={`₹${Math.round(v)}`} w={250} bump={bump} r={5} s={s} c={v < 100 ? "green" : "gold"} tc={v < 100 ? "#06331F" : "#2A1368"} /><Pill x={848} y={1100} size={34} c={C.lav} s={s}>ab bacha</Pill></>);

const B1: React.FC = () => {
  const f = useF(), q = useQ();
  const ban = q("b1:banane"), r180 = q("b1:₹180"), toh = q("b1:toh"), kah = q("b1:kahan");
  const rise = ez(f, r180 - 5, r180 + 15), tagOut = lin(f, r180 - 8, r180 - 2);
  return (
    <AbsoluteFill>
      <Cam z={keys(f, [[0, 1.16], [ban, 1.03], [toh, 1.05], [kah + 20, 1.12]])} y={keys(f, [[0, 40], [ban, 0], [kah + 20, -10]])}>
        <Room />
        <Glow x={540} y={980} r={620} c={C.purple} o={0.30} />
        <Shirt done={0} rise={rise} wob={2.4 - 1.4 * lin(f, 0, ban)} />
        <World o={1 - tagOut}><div style={{ position: "absolute", inset: 0, transformOrigin: "540px 720px", transform: `rotate(${osc(f, 50, 7) * Math.exp(-f / 90)}deg)` }}><P n="c02/tag" /></div></World>
        <Left v={999 - 180 * eo(f, r180, r180 + 16)} bump={r180 + 4} s={sp(f, ban, 200, 13)} />
        {["?", "?", "?"].map((t, i) => <T key={i} x={[452, 636, 545][i]} y={[1060, 1010, 880][i] + osc(f, 40, 8, i * 0.3)} size={[190, 150, 210][i]} c={C.red} r={[-14, 12, 4][i]} s={sp(f, toh + i * 5, 240, 11)}>{t}</T>)}
        <Dust n={26} seed="t1" />
      </Cam>
      <Finish />
      <Title first lines={[{ t: "*₹999* ki T-shirt", at: 0 }, { t: "*bani ₹180 mein!*", at: 0 }]} out="b1:maan" size={186} />
      <Title lines={[{ t: "Banane mein lage", at: "b1:banane" }, { t: "sirf *₹180*", at: "b1:₹180" }]} out="b1:toh" size={168} />
      <Title lines={[{ t: "Baaki paisa", at: "b1:baaki-2" }, { t: "^gaya kahan?^", at: "b1:gaya" }]} size={184} />
    </AbsoluteFill>
  );
};
/** A thing that flies into the shirt and disappears in it. */
const Fly: React.FC<{ n: string; at: number; from: [number, number]; to: [number, number]; w: number; dur?: number; hold?: number; r?: number }> = ({ n, at, from, to, w, dur = 13, hold = 0, r = 0 }) => {
  const f = useF(), a = eo(f, at, at + 12), t = ei(f, at + 12 + hold, at + 12 + hold + dur);
  if (f < at || t >= 1) return null;
  const x = from[0] + (to[0] - from[0]) * t, y = from[1] + (to[1] - from[1]) * t - Math.sin(Math.PI * t) * 130;
  return <L n={n} at={[x + (from[0] < 540 ? -1 : 1) * (1 - a) * 420, y + osc(f, 40, 8)]} w={w * (1 - 0.62 * t)} r={r + t * 240 * (from[0] < 540 ? 1 : -1)} o={1 - ei(t, 0.75, 1)} />;
};
const B2: React.FC = () => {
  const f = useF(), q = useQ();
  const tax = q("b2:tax"), t73 = q("b2:₹73"), dab = q("b2:dabba"), n90 = q("b2:₹90");
  const a = ez(f, t73 - 4, t73 + 9), b = ez(f, n90 - 6, n90 + 9), done = b > 0 ? 2 : 1;
  return (
    <AbsoluteFill>
      <Cam z={keys(f, [[-8, 1.10], [t73, 1.16], [n90 + 20, 1.20]])} y={keys(f, [[-8, 0], [t73, 70], [n90 + 20, 80]])} shake={[{ at: t73 + 4, amp: 7 }, { at: n90 + 2, amp: 9 }]}>
        <Room />
        <Shirt done={done} rise={b > 0 ? b : a} kick={1.4 * Math.exp(-Math.max(0, f - t73) / 6) * (f > t73 ? 1 : 0) - 1.6 * Math.exp(-Math.max(0, f - n90) / 6) * (f > n90 ? 1 : 0)} />
        <Fly n="common/bill" at={tax - 6} from={[196, 1000]} to={[500, 1230]} w={250} hold={t73 - tax - 22} r={-8} />
        <Fly n="common/parcel" at={dab - 4} from={[880, 900]} to={[580, 1180]} w={280} hold={n90 - dab - 24} r={6} />
        <Burst at={t73} x={500} y={1220} r={190} c="#FF6B98" /><Burst at={n90} x={570} y={1165} r={190} c="#25C6D8" />
        <Left v={819 - 73 * eo(f, t73, t73 + 10) - 90 * eo(f, n90 - 2, n90 + 10)} bump={f > dab ? n90 : t73} />
        <Dust n={22} seed="t2" />
      </Cam>
      <Finish />
      <Title lines={[{ t: "Tax aur fees", at: -4 }, { t: "^-₹73^", at: "b2:₹73-4" }]} out="b2:dabba" size={170} />
      <Title lines={[{ t: "Dabba + delivery", at: "b2:dabba" }, { t: "^-₹90^", at: "b2:₹90-4" }]} size={170} />
    </AbsoluteFill>
  );
};
const B3: React.FC = () => {
  const f = useF(), q = useQ();
  const wap = q("b3:wapas"), khar = q("b3:kharcha"), n80 = q("b3:₹80");
  const t = ez(f, wap + 2, wap + 20), rise = ez(f, n80 - 6, n80 + 8), come = sp(f, -3, 120, 14), go = ei(f, khar + 8, khar + 20);
  const px = 300 + (520 - 300) * t, py = 1060 + (1090 - 1060) * t - Math.sin(Math.PI * t) * 330;
  return (
    <AbsoluteFill>
      <Cam z={keys(f, [[-8, 1.20], [wap, 1.10], [n80 + 14, 1.20]])} y={keys(f, [[-8, 80], [wap, 20], [n80 + 14, 70]])} x={keys(f, [[-8, 0], [wap, -30], [khar, 0]])} shake={[{ at: wap + 20, amp: 12 }]}>
        <Room />
        <Shirt done={3} rise={rise} kick={2.6 * Math.exp(-Math.max(0, f - wap - 20) / 7) * (f > wap + 20 ? 1 : 0)} />
        <L n={f >= wap + 2 ? "c02/cust2" : "c02/cust"} fr={[95 - (1 - come) * 520 - go * 620, 1096]} fw={836} org="50% 100%" r={-2 + 4 * lin(f, wap, wap + 6) - 4 * lin(f, wap + 6, wap + 14)} />
        {f >= wap + 2 && f < khar + 6 ? <L n="common/parcel_ret" at={[px, py]} w={230 - 40 * t} r={t * 360} o={1 - lin(f, khar - 4, khar + 6)} /> : null}
        <World o={lin(f, wap + 2, wap + 8) * (1 - lin(f, khar + 4, khar + 12))}>
          <Svg><path d="M 300 1000 Q 410 700 520 1010" fill="none" stroke={C.red} strokeWidth={13} strokeLinecap="round" strokeDasharray="700" strokeDashoffset={700 * (1 - t)} /><path d="M 486 972 L 522 1016 L 548 962" fill="none" stroke={C.red} strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" opacity={lin(t, 0.85, 1)} /></Svg>
        </World>
        <Puff at={wap + 20} x={520} y={1090} r={150} c="#FFB08A" />
        <Burst at={n80} x={540} y={1110} r={200} c="#FF8A3D" />
        <Left v={656 - 80 * eo(f, n80, n80 + 10)} bump={n80} />
        <Dust n={22} seed="t3" />
      </Cam>
      <Finish />
      <Title lines={[{ t: "Kuch log", at: -4 }, { t: "*wapas bhejte* hain", at: "b3:wapas-3" }]} out="b3:uska" size={168} />
      <Title lines={[{ t: "Wapsi ka kharcha", at: "b3:uska" }, { t: "^-₹80^", at: "b3:₹80-4" }]} size={168} />
    </AbsoluteFill>
  );
};
const B4: React.FC = () => {
  const f = useF(), q = useQ();
  const his = q("b4:hissa"), ads = q("b4:ads"), n350 = q("b4:₹350"), team = q("b4:team"), n150 = q("b4:₹150");
  const a = ez(f, n350 - 4, n350 + 16), b = ez(f, n150 - 8, n150 + 6), jit = f > his && f < n350 ? Math.sin(f * 1.9) * 0.8 : 0;
  const mega = sp(f, q("b4:instagram") - 4, 150, 13) * (1 - ei(f, team - 4, team + 6));
  return (
    <AbsoluteFill>
      <Cam z={keys(f, [[-8, 1.20], [his, 1.26], [ads, 1.10], [n350 + 14, 1.16], [n150 + 16, 1.12]])} y={keys(f, [[-8, 70], [his, 10], [ads, 10], [n150 + 16, 0]])} x={keys(f, [[his, 0], [ads, 26], [team, 0]])} shake={[{ at: n350 + 2, amp: 24, dur: 18 }, { at: n150, amp: 8 }]}>
        <Room />
        <Glow x={540} y={940} r={560} c={C.gold} o={0.5 * lin(f, n350, n350 + 8) * (1 - lin(f, team, team + 10))} />
        <Shirt done={b > 0 ? 5 : 4} rise={b > 0 ? b : a} kick={jit + 3 * Math.exp(-Math.max(0, f - n350) / 7) * (f > n350 ? 1 : 0)} />
        {f < n350 ? <T x={540} y={890 + osc(f, 26, 8)} size={300} c={C.gold} s={sp(f, his - 6, 220, 11) * (1 - lin(f, n350 - 6, n350))}>?</T> : null}
        <L n="common/megaphone" at={[912 + (1 - mega) * 560, 800]} w={350} r={6 + (f > ads ? Math.sin(f * 1.4) * 3.5 : 0)} />
        <World o={mega * lin(f, ads - 2, ads + 3)}>
          <Svg>{[0, 1, 2].map((i) => { const t = ((f / 16 + i / 3) % 1); return <path key={i} d={`M ${742 - t * 170} ${742 - t * 40} Q ${700 - t * 190} ${800} ${742 - t * 170} ${858 + t * 40}`} fill="none" stroke={C.gold} strokeWidth={12} strokeLinecap="round" opacity={(1 - t) * 0.9} />; })}</Svg>
        </World>
        <L n="common/laptop" at={[172 - (1 - sp(f, team - 3, 150, 13)) * 520, 850]} w={310} r={osc(f, 60, 1.6)} />
        <Burst at={n350 + 4} x={540} y={930} r={420} n={18} w={13} /><Burst at={n150} x={540} y={790} r={220} c="#6F8BFF" />
        <Left v={576 - 350 * eo(f, n350, n350 + 14) - 150 * eo(f, n150 - 4, n150 + 10)} bump={f > team ? n150 : n350} s={f < team - 3 ? 1 - mega : sp(f, team - 2, 200, 13)} />
        <Dust n={22} seed="t4" />
      </Cam>
      <Finish />
      <Title lines={[{ t: "Sabse *bada*", at: -2 }, { t: "hissa?", at: "b4:hissa-2" }]} out="b4:instagram" size={186} />
      <Title lines={[{ t: "Instagram ads", at: "b4:instagram" }, { t: "^-₹350^", at: "b4:₹350-3" }]} out="b4:team" size={184} />
      <Title lines={[{ t: "Team + software", at: "b4:team" }, { t: "^-₹150^", at: "b4:₹150-3" }]} size={168} />
    </AbsoluteFill>
  );
};
const LIST = ["Banana  ₹180", "Tax + fees  ₹73", "Delivery  ₹90", "Wapsi  ₹80", "Ads  ₹350", "Team  ₹150"];
const B5: React.FC = () => {
  const f = useF(), q = useQ();
  const n76 = q("b5:₹76"), isl = q("b5:isliye"), beh = q("b5:pehle"), war = q("b5:warna"), sale = q("b5:sale"), kam = q("b5:kamaai");
  const book = sp(f, isl + 6, 110, 15), smile = f > isl + 4;
  return (
    <AbsoluteFill>
      <Cam z={keys(f, [[-8, 1.22], [n76 + 10, 1.12], [isl + 10, 1.05], [war, 1.08], [kam + 20, 1.13]])} y={keys(f, [[-8, 60], [isl + 10, 0]])} shake={[{ at: kam, amp: 12 }]}>
        <L n="c02/desk" d={0.8} />
        <Glow x={880} y={720} r={420} c="#FFB65A" o={0.32 + 0.04 * osc(f, 50)} d={0.8} />
        <L n={smile ? "c02/owner2" : "c02/owner"} r={osc(f, 100, 0.5)} sy={1 + 0.012 * osc(f, 70)} />
        <Glow x={540} y={1190} r={250} c={C.green} o={0.6 * lin(f, n76 - 4, n76 + 6) * (1 - lin(f, isl, isl + 10))} />
        <L n="common/stack3" at={[540, 1196 - (1 - eo(f, 0, 10)) * 60]} w={210} o={lin(f, 0, 6) * (1 - lin(f, isl + 6, isl + 12))} />
        <Tag x={540} y={1322} t="₹76" w={250} c="green" tc="#06331F" s={sp(f, n76 - 2, 230, 11) * (1 - lin(f, isl + 4, isl + 10))} />
        <World o={Math.min(1, book * 2)}>
          <div style={{ position: "absolute", left: 540 - 330, top: 640 + (1 - book) * 1300, width: 660, transform: `rotate(${-3 + osc(f, 90, 0.7)}deg)` }}>
            <img src={pic("common/notebook")} style={{ width: 660, display: "block" }} />
            <div style={{ position: "absolute", left: 150, top: 113, width: 460, fontFamily: "Poppins, sans-serif", fontWeight: 700, color: "#2A1368" }}>
              {LIST.map((t, i) => { const at = beh - 14 + i * 6, p = eo(f, at, at + 6); const [a, b] = t.split("  "); return <div key={i} style={{ display: "flex", justifyContent: "space-between", fontSize: 45, lineHeight: "109px", clipPath: `inset(0 ${(1 - p) * 100}% 0 0)` }}><span>{a}</span><span style={{ color: "#D7263D" }}>{b}</span></div>; })}
            </div>
          </div>
        </World>
        <Stamp x={560} y={1010} at={kam - 2} size={104} r={-9}>KAMAAI NAHI</Stamp>
        <Dust n={26} seed="t5" c="#FFD79A" />
      </Cam>
      <Finish />
      <Title lines={[{ t: "Brand ke haath", at: -4 }, { t: "sirf *₹76*", at: "b5:sirf" }]} out="b5:isliye" size={176} />
      <Title lines={[{ t: "Bechne se pehle", at: "b5:isliye" }, { t: "*har kharcha likho*", at: "b5:pehle" }]} out="b5:warna" size={168} />
      <Title lines={[{ t: "Warna", at: "b5:warna" }, { t: "*sale* hogi, par", at: sale }]} size={168} />
    </AbsoluteFill>
  );
};
const B6 = makeEnd({ title: [{ t: "Us *dost* ko bhejo", at: -5 }, { t: "*itna mehenga kyun?*", at: "b6:itna" }], friend: "c02/friend", name: "Neha", thumb: "c02/thumb", reply: "Arre, ye toh main hoon!" });

export const C02 = {
  id: "C02",
  ...makeCineReel({
    id: "c02", no: "03", timing: timing as unknown as Timing,
    scenes: { b1: { c: B1 }, b2: { c: B2, enter: "cut" }, b3: { c: B3, enter: "cut" }, b4: { c: B4, enter: "cut" }, b5: { c: B5, enter: "down" }, b6: { c: B6, enter: "zoom" } },
    hits: [
      { at: 0, scene: "b1", s: "c_paper", v: 0.35 }, { at: "b1:₹180-3", s: "c_send", v: 0.3 }, { at: "b1:₹180+10", s: "c_coin", v: 0.3 }, { at: "b1:toh", s: "pop", v: 0.3 }, { at: "b1:toh+5", s: "pop", v: 0.26 }, { at: "b1:toh+10", s: "pop", v: 0.3 },
      { at: "b2:tax-6", s: "c_paper", v: 0.4 }, { at: "b2:₹73", s: "c_land", v: 0.4 }, { at: "b2:₹73+4", s: "c_coin", v: 0.24 }, { at: "b2:dabba-4", s: "swish", v: 0.26 }, { at: "b2:₹90", s: "c_land", v: 0.42 }, { at: "b2:₹90+4", s: "c_coin", v: 0.24 },
      { at: "b3:wapas+2", s: "whoosh", v: 0.26 }, { at: "b3:wapas+20", s: "c_thud", v: 0.4 }, { at: "b3:₹80", s: "c_land", v: 0.4 }, { at: "b3:₹80+4", s: "c_coin", v: 0.24 },
      { at: "b4:hissa-4", s: "riser", v: 0.22 }, { at: "b4:ads-2", s: "c_bell", v: 0.24 }, { at: "b4:₹350", s: "c_boom", v: 0.55 }, { at: "b4:₹350+6", s: "c_coins", v: 0.26 }, { at: "b4:team-2", s: "swish", v: 0.24 }, { at: "b4:₹150", s: "c_land", v: 0.4 }, { at: "b4:₹150+4", s: "c_coin", v: 0.24 },
      { at: "b5:₹76", s: "c_coin", v: 0.4 }, { at: "b5:isliye+6", s: "c_paper", v: 0.4 }, { at: "b5:pehle-12", s: "c_typing", v: 0.3 }, { at: "b5:kamaai", s: "stamp", v: 0.5 }, { at: "b5:kamaai", s: "c_nope", v: 0.26 },
      { at: "b6:bhejo-6", s: "c_send", v: 0.4 }, { at: "b6:bhejo+30", s: "c_msg", v: 0.34 }, { at: "b6:follow+13", s: "key", v: 0.5 }, { at: "b6:follow+15", s: "c_coins", v: 0.17 },
    ],
  }),
};
void Rays;
