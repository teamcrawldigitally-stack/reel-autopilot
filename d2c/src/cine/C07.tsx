// Brand ka Raaz #7: ₹5 lakh sale is only the tip. One long dive from the flag to the sea floor.
import React from "react";
import { AbsoluteFill, Img, random } from "remotion";
import timing from "../reels/c07/timing.json";
import type { Timing } from "../lib/timeline";
import { Finish, makeCineReel, makeEnd } from "./frame";
import { Burst, C, Cam, Coin, Confetti, Cue, Dust, Glow, L, Pill, Rays, Stamp, Svg, T, Tag, Title, W, World, box, ei, eo, ez, inr, keys, lin, osc, pic, sp, useF, useQ } from "./kit";

// World y = 0 is the water line. `off` = where that line sits on the screen.
const LINE = 726;
const COST: { k: string; rs: number; at: Cue; side: number; c?: string }[] = [
  { k: "Maal", rs: 175000, at: "b2:maal", side: -1 }, { k: "Delivery", rs: 55000, at: "b2:delivery", side: 1 }, { k: "Dabba", rs: 15000, at: "b2:dabba", side: -1 }, { k: "Wapas aaye order", rs: 45000, at: "b2:wapas", side: 1 },
  { k: "Ads ka bill", rs: 125000, at: "b3:ads", side: -1 }, { k: "Pada hua maal", rs: 35000, at: "b3:pada", side: 1 }, { k: "Aapki salary", rs: 30000, at: "b3:salary", side: -1 },
];
const Ocean: React.FC<{ off: number; children?: React.ReactNode; tip?: boolean }> = ({ off, children }) => {
  const f = useF(), deep = lin(-off, -900, 2100), ICE = box("c07/ice");
  const wave = (a: number, ph: number, base: number) => `M -20 ${base} ` + Array.from({ length: 28 }).map((_, i) => `L ${i * 42 - 10} ${base + Math.sin(i * 0.55 + f / 11 + ph) * a + Math.sin(i * 0.23 - f / 17 + ph) * a * 0.8}`).join(" ");
  return (
    <>
      {/* sky */}
      <AbsoluteFill style={{ background: "linear-gradient(180deg,#0A0634 0%,#1C1270 38%,#5A3FC4 66%,#B98BE8 80%)", transform: `translateY(${off - 1500}px)`, height: 1500 }} />
      {off > 0 ? Array.from({ length: 40 }).map((_, i) => <div key={i} style={{ position: "absolute", left: random(`s${i}`) * W, top: random(`t${i}`) * 900 + off - 1400, width: 4, height: 4, borderRadius: 3, background: "#fff", opacity: 0.3 + 0.6 * Math.abs(Math.sin(f / 22 + i)) }} />) : null}
      {off > 200 ? <div style={{ position: "absolute", left: 800, top: off - 900, width: 130, height: 130, borderRadius: 70, background: "#FFF3D0", boxShadow: "0 0 90px 30px rgba(255,240,200,.45)" }} /> : null}
      {/* water behind the ice */}
      <div style={{ position: "absolute", left: 0, top: off, width: W, height: 4200, background: "linear-gradient(180deg,#2F9BDC 0px,#1B6FC0 420px,#10459A 1100px,#0A2A72 1900px,#071A50 2700px)" }} />
      <div style={{ position: "absolute", left: 0, top: off, width: W, height: 1700, mixBlendMode: "screen", opacity: 0.55 }}>
        {[120, 330, 560, 780, 960].map((x, i) => <div key={i} style={{ position: "absolute", left: x - 90, top: -60, width: 190 + i * 14, height: 1500, opacity: 0.38 + 0.22 * Math.sin(f / 34 + i * 1.3), background: "linear-gradient(180deg,#BFF1FF,transparent)", WebkitMaskImage: `url(${pic("common/beam")})`, maskImage: `url(${pic("common/beam")})`, WebkitMaskSize: "100% 100%", maskSize: "100% 100%", transform: `rotate(${(x - 540) / -60}deg)` }} />)}
      </div>
      {/* the ice */}
      <Img src={pic("c07/ice")} style={{ position: "absolute", left: ICE.x, top: off - LINE + ICE.y, width: ICE.w, height: ICE.h }} />
      {children}
      {/* water in front */}
      <Svg><defs><linearGradient id="wf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7FD8FF" stopOpacity="0.62" /><stop offset="0.12" stopColor="#2C8ED6" stopOpacity="0.30" /><stop offset="1" stopColor="#123E96" stopOpacity="0.16" /></linearGradient></defs>
        <path d={`${wave(9, 0, off)} L 1120 ${off + 1400} L -20 ${off + 1400} Z`} fill="url(#wf)" /><path d={wave(9, 0, off)} fill="none" stroke="#E4F8FF" strokeWidth={7} opacity={0.9} /><path d={wave(7, 1.6, off + 26)} fill="none" stroke="#BFEAFF" strokeWidth={4} opacity={0.45} /></Svg>
      {/* bubbles */}
      <Svg>{Array.from({ length: 34 }).map((_, i) => { const y = ((random(`by${i}`) * 2200 - f * (2.2 + random(`bv${i}`) * 3)) % 2200 + 2200) % 2200 - 140; const r = 3 + random(`br${i}`) * 11; return y > off + 20 ? <circle key={i} cx={random(`bx${i}`) * W + Math.sin(f / 16 + i) * 12} cy={y} r={r} fill="rgba(210,244,255,.16)" stroke="rgba(224,248,255,.6)" strokeWidth={2} /> : null; })}</Svg>
      <AbsoluteFill style={{ background: "#040A34", opacity: 0.42 * deep }} />
    </>
  );
};
/** Money that is left, on a tag that hangs at the bottom while we dive. */
const LeftTag: React.FC<{ v: number; bump?: number; at?: number }> = ({ v, bump, at = -99 }) => { const f = useF(), s = at < -50 ? 1 : sp(f, at, 200, 13); return (<><Tag x={540} y={1302} t={`₹${inr(v)}`} w={410} bump={bump} s={s} c={v <= 20000 ? "green" : "gold"} tc={v <= 20000 ? "#06331F" : "#2A1368"} sway={1.2} /></>); };
const Labels: React.FC<{ beat: string; off: (f: number) => number }> = ({ beat, off }) => {
  const f = useF(), q = useQ();
  return <>{COST.filter((c) => String(c.at).startsWith(beat)).map((c, i) => {
    const a = q(c.at) - 2, y = 850 - off(a) + off(f), x = 540 + c.side * 204, s = sp(f, a, 220, 12);
    if (f < a || y < 470) return null;
    return (
      <React.Fragment key={i}>
        <div style={{ position: "absolute", left: 0, top: y - 92, width: W, height: 184, display: "flex", justifyContent: "center", transform: `translateX(${x - 540}px) scale(${s}) rotate(${c.side * -2}deg)`, opacity: Math.min(1, s * 2) * lin(y, 470, 560) }}>
          <div style={{ padding: "12px 34px 16px", borderRadius: 26, background: "rgba(9,5,44,.88)", border: `5px solid ${C.red}`, boxShadow: "0 18px 50px rgba(2,0,26,.6)", textAlign: "center" }}>
            <div style={{ fontFamily: "AntonRupee", fontSize: 52, lineHeight: 1.15, color: C.cream, textTransform: "uppercase", letterSpacing: 1, whiteSpace: "nowrap" }}>{c.k}</div>
            <div style={{ fontFamily: "AntonRupee", fontSize: 76, lineHeight: 1.08, color: "#FF6675", whiteSpace: "nowrap" }}>-₹{inr(c.rs)}</div>
          </div>
        </div>
        <Burst at={a} x={x} y={850} r={300} c={C.red} />
      </React.Fragment>
    ); })}</>;
};
const spent = (f: number, q: (c: Cue) => number, beat: string) => { let v = 500000, bump = 1e9; for (const c of COST) { const b = String(c.at).slice(0, 2); if (b < beat) v -= c.rs; else if (b === beat) { const a = q(c.at); v -= c.rs * eo(f, a, a + 14); if (f >= a) bump = a + 3; } } return { v, bump }; };

const B1: React.FC = () => {
  const f = useF(), q = useQ();
  const lakh = q("b1:₹5 lakh"), wah = q("b1:wah"), paani = q("b1:paani"), nee = q("b1:neeche");
  const off = keys(f, [[0, 1334], [paani - 2, 1340], [nee + 26, 620], [nee + 80, 560]]);
  return (
    <AbsoluteFill>
      <Cam z={keys(f, [[0, 1.05], [lakh, 1.0], [paani, 1.03], [nee + 26, 1.0]])}>
        <World><Ocean off={off}>
          <div style={{ position: "absolute", left: 552, top: off - 745, width: 390, height: 230, transformOrigin: "0% 40%", transform: `rotate(${osc(f, 40, 3)}deg) scale(${1 + 0.12 * sp(f, lakh, 240, 8) * (1 - lin(f, lakh + 6, lakh + 18))})` }}>
            <Img src={pic("c07/flag")} style={{ position: "absolute", left: -8, top: 0, width: 390 }} />
            <div style={{ position: "absolute", left: 0, top: 34, width: 380, textAlign: "center", fontFamily: "AntonRupee", fontSize: 138, lineHeight: 1.1, letterSpacing: 4, color: "#2A1368", transform: `skewY(${osc(f, 40, 2)}deg)` }}>SALE</div>
          </div>
          <div style={{ position: "absolute", left: 4, top: off - 122 + osc(f, 44, 8), width: 372, transform: `rotate(${osc(f, 60, 3)}deg)` }}><Img src={pic("c07/boat")} style={{ width: 372, display: "block" }} /></div>
        </Ocean></World>
        <Confetti at={wah} x={250} y={off - 330} n={30} pow={24} />
        <T x={200} y={off - 330} size={96} s={sp(f, wah - 2, 240, 10) * (1 - lin(f, paani, paani + 6))} r={-10} c={C.gold}>WAH!</T>
      </Cam>
      <Finish />
      <Title first lines={[{ t: "Sale *₹5 lakh*", at: 0 }, { t: "kamaai ^₹20,000?^", at: 0 }]} out="b1:par" size={176} top={226} />
      <Title lines={[{ t: "Par paani ke", at: "b1:par" }, { t: "*neeche kya hai?*", at: "b1:neeche" }]} size={172} />
    </AbsoluteFill>
  );
};
const B2: React.FC = () => {
  const f = useF(), q = useQ(), off = (x: number) => keys(x, [[-8, 540], [40, 360], [100, 40], [172, -330]]), { v, bump } = spent(f, q, "b2");
  return (
    <AbsoluteFill>
      <Cam z={1.0}><World><Ocean off={off(f)} /></World><World><Labels beat="b2" off={off} /></World><LeftTag v={v} bump={bump} at={-2} /></Cam>
      <Finish />
      <Title lines={[{ t: "Sabse pehle *maal*", at: "b2:sabse" }]} out="b2:phir" size={168} top={256} />
      <Title lines={[{ t: "Phir *delivery*, dabba", at: "b2:phir" }]} out="b2:aur" size={168} top={256} />
      <Title lines={[{ t: "Aur *wapsi* bhi", at: "b2:aur" }]} size={184} top={250} />
    </AbsoluteFill>
  );
};
const B3: React.FC = () => {
  const f = useF(), q = useQ(), off = (x: number) => keys(x, [[-8, -330], [50, -640], [120, -1040], [196, -1420]]), { v, bump } = spent(f, q, "b3");
  return (
    <AbsoluteFill>
      <Cam z={1.0} shake={[{ at: q("b3:ads"), amp: 12 }]}><World><Ocean off={off(f)} /></World><World><Labels beat="b3" off={off} /></World><LeftTag v={v} bump={bump} /></Cam>
      <Finish />
      <Title lines={[{ t: "Thoda *aur neeche*", at: -4 }]} out="b3:ads" size={176} top={254} />
      <Title lines={[{ t: "*Ads* ka bill", at: "b3:ads" }]} out="b3:godown" size={196} top={248} />
      <Title lines={[{ t: "Godown ka *maal*", at: "b3:godown" }]} out="b3:aur#2" size={176} top={254} />
      <Title lines={[{ t: "Aapki *salary*", at: "b3:aapki" }, { t: "^likhi hi nahi?^", at: "b3:likhi" }]} size={176} />
    </AbsoluteFill>
  );
};
const B4: React.FC = () => {
  const f = useF(), q = useQ();
  const haath = q("b4:haath"), n20 = q("b4:₹20000"), s5 = q("b4:₹5 lakh"), kam = q("b4:kamaai");
  const off = keys(f, [[-8, -1420], [haath + 8, -2010], [haath + 60, -2030]]), fy = off + 2010, b = box("c07/chest");
  return (
    <AbsoluteFill>
      <Cam z={keys(f, [[haath, 1.0], [n20 + 6, 1.16], [s5, 1.16], [kam + 24, 1.08]])} y={keys(f, [[haath, 0], [n20 + 6, 60], [s5, 60], [kam + 24, 20]])}>
        <World>
          <Ocean off={off} />
          <div style={{ position: "absolute", left: 0, top: fy, width: W, height: 1920, WebkitMaskImage: "linear-gradient(180deg, transparent 6%, #000 33%)", maskImage: "linear-gradient(180deg, transparent 6%, #000 33%)" }}><Img src={pic("c07/floor")} style={{ width: W, height: 1920 }} /></div>
          <Img src={pic("c07/chest")} style={{ position: "absolute", left: b.x, top: b.y + fy, width: b.w, height: b.h, transformOrigin: "50% 90%", transform: `scale(${1 + 0.06 * sp(f, n20, 220, 9)})` }} />
        </World>
        <Glow x={540} y={1090 + fy} r={430} c={C.gold} o={0.5 * lin(f, haath, haath + 12) + 0.06 * osc(f, 34)} />
        <Rays x={540} y={1090 + fy} r={620} o={0.34 * lin(f, n20 - 4, n20 + 8)} />
        <LeftTag v={20000} bump={n20} />
        {f > n20 ? [0, 1, 2, 3, 4].map((i) => { const t = ((f - n20) / 40 + i / 5) % 1; return <Coin key={i} at={[400 + i * 70, 1040 - t * 260]} w={56} turn={t * 2} o={0.9 * Math.sin(Math.PI * t)} />; }) : null}
        <Dust n={26} seed="i4" c="#BFEFFF" />
      </Cam>
      <Finish />
      <Title lines={[{ t: "Sab kaat ke", at: -4 }, { t: "haath mein...", at: "b4:haath" }]} out={n20 - 1} size={176} />
      <Title lines={[{ t: "*₹20,000*", at: "b4:₹20000" }]} out={s5} size={250} top={262} />
      <Title lines={[{ t: "Sale *₹5 lakh*", at: "b4:₹5 lakh" }, { t: "kamaai ~₹20,000~", at: "b4:aur" }]} size={170} />
    </AbsoluteFill>
  );
};
const ROWS: [string, string, string][] = [["Sale", "₹5,00,000", "#DFC8FD"], ["Kharcha", "-₹4,80,000", "#FF7A86"], ["Bacha", "₹20,000", "#5BF0A6"]];
const B5: React.FC = () => {
  const f = useF(), q = useQ();
  const scr = q("b5:screenshot"), nahi = q("b5:nahi"), mun = q("b5:munafe"), har = q("b5:har"), sheet = q("b5:ek");
  const toss = ei(f, mun - 6, mun + 5), come = sp(f, -4, 130, 14);
  return (
    <AbsoluteFill>
      <Cam z={keys(f, [[-8, 1.0], [mun - 4, 1.05], [mun + 12, 1.92], [sheet, 1.94], [sheet + 40, 2.02]])} y={keys(f, [[mun - 4, 0], [mun + 12, -44], [sheet + 40, -48]])} shake={[{ at: nahi, amp: 12 }]}>
        <L n="c08/dawn" d={0.86} /><Glow x={560} y={620} r={520} c="#FFB46A" o={0.34} d={0.86} />
        <L n="c08/lap" />
        <World>
          <div style={{ position: "absolute", left: 340, top: 779, width: 400, height: 226, transform: "perspective(900px) rotateX(-7deg)", fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 21, color: "#DFC8FD", padding: "4px 6px 7px", borderBottom: "3px solid #6D4AFD" }}><span>HISAAB</span><span style={{ color: C.gold }}>{["DEC", "JAN", "FEB", "MAR"][Math.max(0, Math.min(3, Math.floor((f - har + 2) / 7)))]}</span></div>
            {ROWS.map(([a, b, c], i) => { const at = mun + 8 + i * 9, p = eo(f, at, at + 6); return <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", height: 58, padding: "0 6px", fontSize: i === 2 ? 38 : 30, color: c, background: i === 2 ? "rgba(47,208,138,.20)" : i % 2 ? "rgba(255,255,255,.05)" : "transparent", opacity: p, transform: `translateX(${(1 - p) * 40}px)`, borderRadius: 8 }}><span>{a}</span><span>{b}</span></div>; })}
          </div>
        </World>
        <World o={1 - lin(toss, 0.8, 1)}>
          <div style={{ position: "absolute", left: 540 - 388, top: 1000 - 715 + (1 - come) * 1300, width: 777, height: 1431, transformOrigin: "50% 50%", transform: `translate(${toss * 1200}px, ${-toss * 300}px) rotate(${-5 + osc(f, 70, 1) + toss * 80}deg) scale(0.80)` }}>
            <Img src={pic("common/phone")} style={{ position: "absolute", left: box("common/phone").x * 1.0225, top: box("common/phone").y * 1.0225, width: box("common/phone").w * 1.0225 }} />
            <div style={{ position: "absolute", left: 161, top: 236, width: 454, height: 959, borderRadius: 58, background: "linear-gradient(180deg,#22146E,#0E0740)", display: "flex", flexDirection: "column", alignItems: "center", fontFamily: "AntonRupee" }}>
              <div style={{ marginTop: 150, fontSize: 56, color: C.lav, letterSpacing: 2 }}>IS MAHINE KI SALE</div><div style={{ fontSize: 128, color: C.gold, lineHeight: 1.2 }}>₹5,00,000</div>
              <svg width={380} height={330} viewBox="0 0 380 330" style={{ marginTop: 30 }}>{[70, 110, 96, 160, 210, 290].map((h, i) => <rect key={i} x={12 + i * 62} y={320 - h * eo(f, i * 2, i * 2 + 12)} width={44} height={h * eo(f, i * 2, i * 2 + 12)} rx={9} fill={i === 5 ? C.green : "#7B5CFF"} />)}</svg>
            </div>
          </div>
        </World>
        {f < mun - 5 ? <Stamp x={540} y={960} at={nahi - 2} size={118} r={-10}>YE NAHI</Stamp> : null}
        <Dust n={20} seed="i5" c="#FFD79A" />
      </Cam>
      <Finish />
      <Title lines={[{ t: "Sale ka", at: "b5:sale-2" }, { t: "^screenshot nahi^", at: "b5:screenshot" }]} out="b5:munafe" size={168} />
      <Title lines={[{ t: "*Munafe* ka hisaab", at: "b5:munafe" }]} out="b5:har" size={172} top={262} />
      <Title lines={[{ t: "*Har mahine*", at: "b5:har" }, { t: "ek hi sheet", at: "b5:ek" }]} size={180} />
    </AbsoluteFill>
  );
};
const B6 = makeEnd({ title: [{ t: "Us *dost* ko bhejo", at: -5 }, { t: "jo sale ka *screenshot* lagaye", at: "b6:sirf" }], friend: "c07/friend", name: "Vicky", thumb: "c07/thumb", reply: "Bhai, 5 lakh toh hua na!" });
void Pill;
export const C07 = {
  id: "C07",
  ...makeCineReel({
    id: "c07", no: "07", timing: timing as unknown as Timing,
    scenes: { b1: { c: B1 }, b2: { c: B2, enter: "cut" }, b3: { c: B3, enter: "cut" }, b4: { c: B4, enter: "cut" }, b5: { c: B5, enter: "up" }, b6: { c: B6, enter: "zoom" } },
    beds: [{ s: "c_loop_sea", from: "b1", v: 0.26 }, { s: "c_loop_under", from: "b2", to: "b4", v: 0.34 }],
    hits: [
      { at: "b1:₹5 lakh", s: "c_cash", v: 0.34 }, { at: "b1:wah", s: "c_clap", v: 0.34 }, { at: "b1:neeche-8", s: "whoosh", v: 0.26 }, { at: "b1:neeche+6", s: "c_drip", v: 0.3 },
      { at: "b2:maal", s: "c_thud", v: 0.36 }, { at: "b2:maal+3", s: "c_coins", v: 0.2 }, { at: "b2:delivery", s: "c_thud", v: 0.34 }, { at: "b2:dabba", s: "c_thud", v: 0.32 }, { at: "b2:wapas", s: "c_thud", v: 0.36 }, { at: "b2:wapas+3", s: "c_coin", v: 0.24 },
      { at: "b3:ads", s: "c_boom", v: 0.42 }, { at: "b3:ads+3", s: "c_coins", v: 0.22 }, { at: "b3:pada", s: "c_thud", v: 0.34 }, { at: "b3:salary", s: "c_thud", v: 0.36 }, { at: "b3:likhi", s: "c_nope", v: 0.24 },
      { at: "b4:₹20000", s: "c_coin", v: 0.42 }, { at: "b4:₹20000+3", s: "c_sparkle", v: 0.28 }, { at: "b4:kamaai", s: "bass", v: 0.34 },
      { at: "b5:screenshot", s: "pop", v: 0.26 }, { at: "b5:nahi-1", s: "stamp", v: 0.46 }, { at: "b5:munafe-5", s: "whoosh", v: 0.28 }, { at: "b5:munafe+8", s: "c_typing", v: 0.3 }, { at: "b5:har", s: "tick", v: 0.3 }, { at: "b5:har+7", s: "tick", v: 0.3 }, { at: "b5:har+14", s: "tick", v: 0.3 }, { at: "b5:sheet", s: "c_win", v: 0.34 },
      { at: "b6:bhejo-6", s: "c_send", v: 0.4 }, { at: "b6:bhejo+30", s: "c_msg", v: 0.34 }, { at: "b6:follow+13", s: "key", v: 0.5 }, { at: "b6:follow+15", s: "c_coins", v: 0.17 },
    ],
  }),
};
