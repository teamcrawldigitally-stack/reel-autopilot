// Brand ka Raaz #8: he sleeps, the shop runs. What AI can do for one person, and the one thing it cannot.
import React from "react";
import { AbsoluteFill, Img } from "remotion";
import timing from "../reels/c08/timing.json";
import type { Timing } from "../lib/timeline";
import { Finish, makeCineReel, makeEnd } from "./frame";
import { Beam, Burst, C, Cam, Coin, Confetti, Dust, Flash, Glow, L, Pill, Rays, Svg, T, Tag, Title, World, box, ei, eo, ez, keys, lin, osc, pic, sp, useF, useQ } from "./kit";

const PH = { x: 151, y: 1027 }; // the phone on the bedside table
const PAID = ["₹799", "₹1,299", "₹499", "₹649", "₹999", "₹1,499", "₹349", "₹899", "₹599"];
/** Orders keep floating up from the phone while he sleeps. */
const Stream: React.FC<{ from: number; every: number }> = ({ from, every }) => {
  const f = useF();
  return (
    <World>{PAID.map((v, i) => {
      const a = from + i * every, t = (f - a) / 92; if (t < 0 || t > 1) return null;
      const s = sp(f, a, 190, 13), up = eo(f, a, a + 15), x = PH.x + (468 + (i % 2 ? 56 : -34) - PH.x) * up, y = PH.y - 60 * up - 344 * t;
      return (
        <div key={i} style={{ position: "absolute", left: x - 215, top: y - 52, width: 430, height: 104, borderRadius: 28, background: "rgba(255,255,255,.97)", boxShadow: "0 16px 44px rgba(4,1,30,.5), 0 0 54px rgba(143,107,255,.5)", display: "flex", alignItems: "center", gap: 18, padding: "0 20px", boxSizing: "border-box", opacity: 1 - lin(t, 0.84, 1), transform: `scale(${0.15 + 0.85 * s}) rotate(${i % 2 ? 1.6 : -1.6}deg)`, fontFamily: "Poppins, sans-serif", fontWeight: 700, color: "#1A1050" }}>
          <div style={{ width: 68, height: 68, borderRadius: 19, background: "linear-gradient(160deg,#7B5CFF,#3618B4)", display: "flex", alignItems: "center", justifyContent: "center", color: "#FFC93C", fontFamily: "AntonRupee", fontSize: 42 }}>₹</div>
          <div style={{ lineHeight: 1.14 }}><div style={{ fontSize: 33 }}>Naya order</div><div style={{ fontSize: 28, color: "#0E9A5E" }}>{v} mila</div></div>
        </div>); })}</World>
  );
};
const B1: React.FC = () => {
  const f = useF(), q = useQ();
  const so = q("b1:so"), duk = q("b1:dukaan"), chal = q("b1:chal"), breathe = 0.5 + 0.5 * Math.sin(f / 13), ring = ((f + 44) % 27) / 27;
  return (
    <AbsoluteFill>
      <Cam z={keys(f, [[0, 1.12], [so, 1.04], [duk - 6, 1.05], [duk + 40, 1.12]])} x={keys(f, [[0, 0], [duk - 6, 0], [duk + 40, -24]])} y={keys(f, [[0, 24], [so, 0], [duk + 40, 20]])}>
        <L n="c08/room" d={1} />
        <L n="c08/sleep" /><L n="c08/sleep2" o={breathe} />
        <Glow x={420} y={600} r={420} c="#9FB8FF" o={0.20} /><Glow x={PH.x} y={PH.y} r={320} c="#A98BFF" o={0.62 + 0.3 * lin(f, duk - 6, duk + 4) + 0.10 * osc(f, 18)} />
        <World><Svg><circle cx={PH.x} cy={PH.y} r={84 + ring * 120} fill="none" stroke="#C9B0FF" strokeWidth={7} opacity={0.8 * (1 - ring)} /></Svg></World>
        {[0, 1, 2].map((i) => { const t = ((f / 56 + i / 3) % 1); return <T key={i} x={800 + t * 90 + Math.sin(f / 12 + i) * 10} y={890 - t * 220} size={46 + 52 * t} c="#DDE4FF" r={-10 + 16 * t} o={Math.sin(Math.PI * t) * 0.95}>Z</T>; })}
        <Stream from={-58} every={27} />
        {f > chal - 4 ? [0, 1, 2, 3, 4].map((i) => { const t = ((f - chal + 4) / 30 + i / 5) % 1; return <Coin key={i} at={[PH.x + 40 + i * 175, 1330 - t * 300]} w={74} turn={t * 2} o={Math.sin(Math.PI * t)} />; }) : null}
        <Dust n={24} seed="n1" c="#C9D2FF" />
      </Cam>
      <Finish />
      <Title first lines={[{ t: "Ye so raha hai", at: 0 }, { t: "*order aa rahe hain!*", at: 0 }]} out="b1:aur" size={176} />
      <Title lines={[{ t: "Raat ke *2 baje*", at: "b1:aur" }, { t: "*dukaan* chalu!", at: "b1:chal" }]} size={184} />
    </AbsoluteFill>
  );
};
const Bub: React.FC<{ at: number; me?: boolean; children: React.ReactNode; y: number; w: number; tag?: string; c?: string }> = ({ at, me, children, y, w, tag, c }) => {
  const f = useF(), s = sp(f, at, 240, 14);
  if (f < at) return null;
  return <div style={{ position: "absolute", top: y, [me ? "right" : "left"]: 22, width: w, padding: "16px 22px 18px", borderRadius: me ? "28px 28px 8px 28px" : "28px 28px 28px 8px", background: c ?? (me ? "#7B5CFF" : "#FFFFFF"), color: me ? "#fff" : "#1A1050", fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 32, lineHeight: 1.24, transformOrigin: me ? "100% 100%" : "0% 100%", transform: `scale(${s})`, boxShadow: "0 10px 30px rgba(3,0,20,.35)" }}>{tag ? <div style={{ fontSize: 20, color: C.gold, marginBottom: 3 }}>{tag}</div> : null}{children}</div>;
};
const B2: React.FC = () => {
  const f = useF(), q = useQ();
  const lar = q("b2:large"), ai = q("b2:a_eye"), jaw = q("b2:jawaab"), ord = q("b2:order"), b = box("common/phone"), k = 1.18;
  return (
    <AbsoluteFill>
      <Cam z={keys(f, [[-8, 1.0], [lar, 1.05], [ord + 20, 1.12]])} shake={[{ at: ord, amp: 9 }]}>
        <L n="c08/room" d={0.5} blur={11} bright={0.62} />
        <Glow x={540} y={1000} r={760} c={C.purple} o={0.42} /><Rays x={540} y={1000} r={900} c="#8E6BFF" o={0.16 + 0.3 * lin(f, ord, ord + 8)} />
        <World>
          <div style={{ position: "absolute", left: 540 - 388 * k, top: 1010 - 715 * k + (1 - sp(f, -6, 110, 15)) * 700, width: 777 * k, height: 1431 * k, transform: `rotate(${osc(f, 120, 1.2)}deg)` }}>
            <Img src={pic("common/phone")} style={{ position: "absolute", left: b.x * 1.0225 * k, top: b.y * 1.0225 * k, width: b.w * 1.0225 * k }} />
            <div style={{ position: "absolute", left: 161 * k, top: 236 * k, width: 454, height: 959, transform: `scale(${k})`, transformOrigin: "0 0", borderRadius: 58, overflow: "hidden", background: "linear-gradient(180deg,#20135F,#0E0740)" }}>
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 150, background: "rgba(109,74,253,.34)" }} />
              <div style={{ position: "absolute", top: 66, left: 26, display: "flex", alignItems: "center", gap: 14, fontFamily: "Poppins, sans-serif", fontWeight: 700 }}><div style={{ width: 62, height: 62, borderRadius: 40, background: C.gold, color: "#2A1368", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32 }}>C</div><div style={{ color: "#fff", fontSize: 29, lineHeight: 1.1 }}>Customer<div style={{ color: C.lav, fontSize: 19 }}>2:04 AM</div></div></div>
              <Bub at={lar - 3} y={196} w={320}>Large size hai kya?</Bub>
              {f >= ai - 2 && f < jaw - 3 ? <div style={{ position: "absolute", top: 338, right: 22, width: 120, height: 66, borderRadius: 30, background: "#7B5CFF", display: "flex", alignItems: "center", justifyContent: "center", gap: 11 }}>{[0, 1, 2].map((i) => <div key={i} style={{ width: 15, height: 15, borderRadius: 9, background: "#fff", transform: `translateY(${-Math.max(0, Math.sin(f / 3 - i)) * 12}px)` }} />)}</div> : null}
              <Bub at={jaw - 3} me y={334} w={360} tag="AI ka jawaab">Haan ji, large hai! Kal tak pahunch jaayega.</Bub>
              <Bub at={ord - 12} y={536} w={264}>Bhej do!</Bub>
              {f >= ord - 2 ? <div style={{ position: "absolute", left: 22, right: 22, top: 640, height: 150, borderRadius: 30, background: "linear-gradient(160deg,#35E09A,#12965C)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", gap: 22, fontFamily: "AntonRupee", fontSize: 60, letterSpacing: 1, transform: `scale(${sp(f, ord - 2, 230, 11)})`, boxShadow: "0 0 70px rgba(47,224,143,.7)" }}><svg width={76} height={76} viewBox="0 0 76 76"><circle cx={38} cy={38} r={35} fill="#fff" /><path d="M22 39 L34 51 L55 27" fill="none" stroke="#12965C" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" /></svg>ORDER ₹799</div> : null}
            </div>
          </div>
        </World>
        <Confetti at={ord} x={540} y={980} n={40} pow={32} />
        {f > ord ? [0, 1, 2, 3, 4, 5].map((i) => { const t = lin(f, ord + i, ord + 26 + i); return t < 1 ? <Coin key={i} at={[540 + (i - 2.5) * 180 * eo(t, 0, 1), 1120 - 420 * Math.sin(Math.PI * t * 0.8)]} w={86} turn={t * 2} o={1 - ei(t, 0.7, 1)} /> : null; }) : null}
      </Cam>
      <Finish />
      <Title lines={[{ t: "Customer ne *pucha*", at: -4 }]} out="b2:a_eye" size={166} top={228} />
      <Title lines={[{ t: "AI ne *jawaab* diya", at: "b2:a_eye" }]} out="b2:order" size={170} top={226} />
      <Title lines={[{ t: "~Order aa gaya!~", at: "b2:order" }]} size={186} top={222} />
    </AbsoluteFill>
  );
};
const B3: React.FC = () => {
  const f = useF(), q = useQ();
  const khe = q("b3:kheenchi"), ai = q("b3:a_eye"), bad = q("b3:badal"), cap = q("b3:caption"), likh = q("b3:likh");
  const wipe = ez(f, ai + 4, bad + 12) * 1920, txt = "Gulab jaisi khushboo, har din.", n = Math.floor(lin(f, cap, likh + 16) * txt.length);
  return (
    <AbsoluteFill>
      <Cam z={keys(f, [[-8, 1.16], [khe, 1.06], [bad + 12, 1.03], [likh + 30, 1.12]])}>
        <L n="c08/messy" d={1} />
        <World style={{ clipPath: `inset(0 0 ${1920 - wipe}px 0)` }}><Img src={pic("c08/pretty")} style={{ width: 1080, height: 1920, filter: "brightness(0.90) saturate(1.06)" }} /></World>
        {f > ai && f < bad + 14 ? <World style={{ mixBlendMode: "screen" }}><div style={{ position: "absolute", left: 0, right: 0, top: wipe - 60, height: 70, background: "linear-gradient(180deg, transparent, #C9B0FF)" }} /><div style={{ position: "absolute", left: 0, right: 0, top: wipe - 5, height: 10, background: "#fff", boxShadow: "0 0 60px 16px #B79BFF" }} /></World> : null}
        <World o={1 - lin(f, khe + 10, ai)}><Svg>{[[150, 620, 1, 1], [930, 620, -1, 1], [150, 1330, 1, -1], [930, 1330, -1, -1]].map(([x, y, a, b], i) => <path key={i} d={`M ${x} ${y + 90 * b} L ${x} ${y} L ${x + 90 * a} ${y}`} fill="none" stroke="#fff" strokeWidth={11} strokeLinecap="round" />)}<circle cx={540} cy={1396} r={40} fill="none" stroke="#fff" strokeWidth={8} /><circle cx={540} cy={1396} r={f > khe && f < khe + 8 ? 21 : 29} fill="#fff" /></Svg></World>
        {f > bad + 6 ? [0, 1, 2, 3, 4].map((i) => <Glow key={i} x={[330, 760, 420, 700, 560][i]} y={[760, 700, 1010, 1080, 640][i]} r={60} c="#FFFFFF" o={Math.max(0, Math.sin(f / 7 + i * 1.6)) ** 5} />) : null}
        <World o={sp(f, cap - 4, 200, 15)}><div style={{ position: "absolute", left: 120, top: 1296, width: 840, height: 110, borderRadius: 34, background: "rgba(255,255,255,.95)", boxShadow: "0 18px 50px rgba(60,10,60,.4)", display: "flex", alignItems: "center", padding: "0 36px", fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 42, color: "#3A0F4A" }}>{txt.slice(0, n)}<span style={{ opacity: Math.floor(f / 7) % 2 ? 1 : 0, color: "#7B5CFF" }}>|</span></div></World>
      </Cam>
      <Flash at={khe} o={0.8} dur={7} />
      <Finish />
      <Title lines={[{ t: "Phone se *photo*", at: -4 }]} out="b3:a_eye" size={184} top={246} />
      <Title lines={[{ t: "AI ne *background*", at: "b3:a_eye" }, { t: "badal diya", at: "b3:badal" }]} out="b3:caption" size={170} />
      <Title lines={[{ t: "*Caption* bhi!", at: "b3:caption" }]} size={196} top={240} />
    </AbsoluteFill>
  );
};
const B4: React.FC = () => {
  const f = useF(), q = useQ();
  const bika = q("b4:kya"), kha = q("b4:khatam"), sub = q("b4:subah"), his = q("b4:hisaab");
  const card = (x: number, y: number, at: number, big: string, small: string, c: string, r: number) => { const s = sp(f, at, 180, 13); return f < at ? null : (<World key={big}><div style={{ position: "absolute", left: x - 230, top: y - 105 + osc(f, 70, 7, x / 300), width: 460, padding: "18px 0 22px", borderRadius: 34, background: "rgba(12,5,50,.90)", border: `5px solid ${c}`, textAlign: "center", transform: `scale(${s}) rotate(${r}deg)`, boxShadow: `0 20px 60px rgba(3,0,24,.55), 0 0 50px ${c}55` }}><div style={{ fontFamily: "AntonRupee", fontSize: 100, lineHeight: 1.06, color: c }}>{big}</div><div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 34, color: "#fff" }}>{small}</div></div></World>); };
  return (
    <AbsoluteFill>
      <Cam z={keys(f, [[-8, 1.0], [bika, 1.12], [sub, 1.14], [his + 30, 1.05]])} y={keys(f, [[bika, 0], [sub, 10]])}>
        <L n="c08/dawn" d={0.86} bright={0.72 + 0.34 * lin(f, 0, his)} /><Glow x={580} y={640} r={360 + 300 * lin(f, 0, his)} c="#FFB46A" o={0.30 + 0.36 * lin(f, 0, his)} d={0.86} /><Rays x={590} y={650} r={900} c="#FFD79A" o={0.30 * lin(f, sub, his)} />
        <L n="c08/lap" />
        <World><div style={{ position: "absolute", left: 348, top: 786, width: 384, height: 212, display: "flex", alignItems: "flex-end", justifyContent: "space-around", transform: "perspective(900px) rotateX(-7deg)" }}>{[80, 120, 96, 150, 128, 186].map((h, i) => <div key={i} style={{ width: 44, height: h * eo(f, 4 + i * 4, 18 + i * 4), borderRadius: 7, background: i === 5 ? C.green : i % 2 ? C.gold : "#8E6BFF" }} />)}</div></World>
        {card(310, 1210, bika - 3, "38", "order kal bike", C.gold, -3)}{card(776, 1090, kha - 3, "3", "piece hi bache", "#FF7A86", 3)}
        <L n="common/check" at={[540, 1330]} w={170} s={sp(f, his + 6, 240, 10)} />
        <Dust n={24} seed="n4" c="#FFE0A8" />
      </Cam>
      <Finish />
      <Title lines={[{ t: "Kal *kya bika?*", at: -3 }]} out="b4:kya#2" size={188} top={246} />
      <Title lines={[{ t: "Kya *khatam*", at: "b4:kya#2" }, { t: "hone wala hai?", at: "b4:hone" }]} out="b4:subah" size={168} />
      <Title lines={[{ t: "Subah tak", at: "b4:subah" }, { t: "*hisaab taiyaar*", at: "b4:hisaab" }]} size={182} />
    </AbsoluteFill>
  );
};
const B5: React.FC = () => {
  const f = useF(), q = useQ();
  const nahi = q("b5:nahi"), ach = q("b5:achha"), wo = q("b5:wo"), step = Math.floor(f / 7) % 2;
  return (
    <AbsoluteFill>
      <Cam z={keys(f, [[-8, 1.0], [nahi, 1.05], [ach + 10, 1.18], [wo + 40, 1.26]])} y={keys(f, [[nahi, 0], [ach + 10, 20], [wo + 40, 14]])}>
        <L n="c08/bench" d={0.88} />
        <Beam x={540} w2={900} h={1300} o={0.42} c="#FFD79A" /><Glow x={540} y={1090} r={340} c="#FFC46A" o={0.45 + 0.05 * osc(f, 30)} />
        <L n={step ? "c08/maker" : "c08/maker2"} />
        {f > ach ? [0, 1, 2, 3, 4, 5].map((i) => <Glow key={i} x={540 + Math.cos(i * 1.05 + f / 24) * 190} y={1080 + Math.sin(i * 1.05 + f / 24) * 90} r={40} c="#FFF2C8" o={Math.max(0, Math.sin(f / 6 + i * 1.4)) ** 4} />) : null}
        <Dust n={34} seed="n5" c="#FFD79A" size={1.2} />
      </Cam>
      <Finish />
      <Title lines={[{ t: "Par ek kaam", at: -3 }, { t: "AI ^nahi^ karega", at: "b5:a_eye" }]} out="b5:achha" size={176} />
      <Title lines={[{ t: "*Achha product*", at: "b5:achha" }, { t: "banana", at: "b5:banana" }]} out="b5:wo" size={186} />
      <Title lines={[{ t: "Wo *aapko* hi", at: "b5:wo" }, { t: "karna hai", at: "b5:karna" }]} size={186} />
    </AbsoluteFill>
  );
};
const B6 = makeEnd({ title: [{ t: "Us *dost* ko bhejo", at: -5 }, { t: "jo sab *akele* karta hai", at: "b6:saara" }], friend: "c08/friend", name: "Sahil", thumb: "c08/thumb", reply: "Bhai, main hi hoon wo!" });
void Pill; void Tag; void Burst;
export const C08 = {
  id: "C08",
  ...makeCineReel({
    id: "c08", no: "08", timing: timing as unknown as Timing,
    scenes: { b1: { c: B1 }, b2: { c: B2, enter: "zoom" }, b3: { c: B3, enter: "whip" }, b4: { c: B4, enter: "fade" }, b5: { c: B5, enter: "zoom" }, b6: { c: B6, enter: "zoom" } },
    beds: [{ s: "c_loop_night", from: "b1", to: "b2", v: 0.30 }, { s: "c_loop_clock", from: "b1", v: 0.16 }],
    hits: [
      { at: 1, scene: "b1", s: "c_msg", v: 0.30 }, { at: 23, scene: "b1", s: "c_msg", v: 0.24 }, { at: 50, scene: "b1", s: "c_msg", v: 0.22 }, { at: 77, scene: "b1", s: "c_msg", v: 0.22 }, { at: 104, scene: "b1", s: "c_msg", v: 0.26 }, { at: "b1:chal-2", s: "c_cash", v: 0.36 }, { at: "b1:chal+2", s: "c_msg", v: 0.24 },
      { at: "b2:large-3", s: "c_msg", v: 0.34 }, { at: "b2:a_eye", s: "c_typing", v: 0.26 }, { at: "b2:jawaab-3", s: "c_send", v: 0.34 }, { at: "b2:order-12", s: "pop", v: 0.26 }, { at: "b2:order-2", s: "c_cash", v: 0.46 }, { at: "b2:order+4", s: "c_coins", v: 0.24 },
      { at: "b3:kheenchi", s: "key", v: 0.5 }, { at: "b3:a_eye+4", s: "riser", v: 0.18 }, { at: "b3:badal+4", s: "c_sparkle", v: 0.38 }, { at: "b3:caption", s: "c_typing", v: 0.3 },
      { at: "b4:kya-3", s: "pop", v: 0.3 }, { at: "b4:khatam-3", s: "pop", v: 0.3 }, { at: "b4:hisaab+6", s: "c_win", v: 0.36 },
      { at: "b5:nahi", s: "c_nope", v: 0.22 }, { at: "b5:achha", s: "c_sparkle", v: 0.3 }, { at: "b5:aapko", s: "bass", v: 0.3 },
      { at: "b6:bhejo-6", s: "c_send", v: 0.4 }, { at: "b6:bhejo+30", s: "c_msg", v: 0.34 }, { at: "b6:follow+13", s: "key", v: 0.5 }, { at: "b6:follow+15", s: "c_coins", v: 0.17 },
    ],
  }),
};
