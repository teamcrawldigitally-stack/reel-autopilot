// Brand ka Raaz #1: what India ordered in 2026, and what is growing fastest.
import React from "react";
import { AbsoluteFill, random } from "remotion";
import timing from "../reels/c03/timing.json";
import type { Timing } from "../lib/timeline";
import { Finish, makeCineReel, makeEnd } from "./frame";
import { Beam, Burst, C, Cam, Confetti, Dim, Dust, Glow, L, Pill, Puff, Rays, Steam, T, Title, World, ei, eo, ez, fall, keys, lin, osc, sp, useF, useQ } from "./kit";

/** One bowl leaves the pot every 7.5 frames: that is the real "about 4 a second". */
const Bowls: React.FC<{ from: number; to: number }> = ({ from, to }) => {
  const f = useF();
  const n = Math.floor((to - from) / 7.5);
  return <>{Array.from({ length: n }).map((_, i) => {
    const t = f - (from + i * 7.5); if (t < 0 || t > 34) return null;
    const dir = i % 2 ? 1 : -1, vx = (9 + random(`bx${i}`) * 9) * dir, vy = 25 + random(`by${i}`) * 7, k = lin(t, 0, 30);
    return <L key={i} n="c03/bowl" at={[540 + vx * t * (1 + k * 0.5), 780 - vy * t + 1.02 * t * t]} w={150 + 330 * k * k} r={dir * t * (2 + random(`br${i}`) * 3)} o={lin(t, 0, 3)} blur={k > 0.8 ? 3 : 0} />;
  })}</>;
};
const B1: React.FC = () => {
  const f = useF(), q = useQ();
  const saal = q("b1:swiggy"), par = q("b1:par"), kah = q("b1:kahin"), off = lin(f, par - 2, par + 8);
  const cnt = 10.68 * eo(f, saal - 6, saal + 26), beat = Math.max(0, 1 - ((f % 7.5) / 5)) * (1 - off);
  return (
    <AbsoluteFill>
      <Cam z={keys(f, [[0, 1.16], [50, 1.05], [par, 1.06], [kah + 30, 1.24]])} x={keys(f, [[par, 0], [kah + 30, 118]])} y={keys(f, [[0, 26], [50, 0]])}>
        <L n="c03/street" d={0.75} bright={1 - 0.45 * off} />
        <Glow x={540} y={800} r={520} c="#FFB347" o={0.5 * (1 - off) + 0.10 * beat} />
        <Steam x={540} y={770} w={420} h={560} n={12} o={0.34 * (1 - off * 0.6)} c="#FFE9CF" />
        <L n="c03/handi" sy={1 + 0.025 * beat} sx={1 - 0.012 * beat} bright={1 - 0.4 * off} />
        <Bowls from={-26} to={par} />
        <Glow x={1180} y={900} r={720} c="#4BE08A" o={0.75 * eo(f, kah - 4, kah + 14)} />
        <Pill x={540} y={1322} at={saal - 6} out={par} size={74}>{`is saal ${cnt.toFixed(2)} crore`}</Pill>
        <Dust n={26} seed="b1" />
      </Cam>
      <Finish />
      <Title first lines={[{ t: "Har second", at: 0 }, { t: "*4 biryani*", at: 0 }]} out="b1:par" size={196} />
      <Title lines={[{ t: "Par asli mauka", at: "b1:par" }, { t: "*kahin aur* hai", at: "b1:kahin" }]} size={172} />
    </AbsoluteFill>
  );
};
const LAY = 78, BW = 480; // height of one chocolate bar in the pile, width of its picture
const Pile: React.FC<{ x: number; base: number; n: number; at: number; step: number }> = ({ x, base, n, at, step }) => {
  const f = useF();
  return <>{Array.from({ length: Math.ceil(n) }).map((_, i) => {
    const a = at + i * step, part = Math.min(1, n - i), sq = f >= a + 7 ? 0.10 * Math.exp(-(f - a - 7) / 3) : 0;
    if (f < a) return null;
    return <L key={i} n="c03/choco" at={[x, base - i * LAY - fall(f, a, 760, 7)]} w={BW} sy={1 - sq} style={part < 1 ? { clipPath: `inset(-10% ${(1 - part) * 78}% -10% 0)` } : undefined} />;
  })}</>;
};
const B2: React.FC = () => {
  const f = useF(), q = useQ();
  const dek = q("b2:dekho"), saal = q("b2:ek"), n366 = q("b2:366%"), bad = q("b2:badh");
  const v = 366 * eo(f, saal + 4, bad), go = ez(f, saal - 9, saal + 2);
  return (
    <AbsoluteFill>
      <Cam z={keys(f, [[-8, 1.18], [saal, 1.06], [n366, 1.04], [bad + 24, 1.10]])} x={keys(f, [[saal, 0], [bad + 24, 40]])} shake={[{ at: n366 + 2, amp: 10 }]}>
        <L n="c10/floor" d={0.75} hue={62} sat={0.9} />
        <Glow x={740} y={960} r={560} c="#8FD14F" o={0.42 * lin(f, saal, n366)} />
        <Rays x={740} y={960} r={760} c="#C9F07A" o={0.34 * lin(f, n366, bad)} />
        <Glow x={540} y={960} r={560} c="#8FD14F" o={0.40 * (1 - go)} /><Rays x={540} y={960} r={760} c="#C9F07A" o={0.30 * (1 - go)} />
        <L n="c03/choco" at={[540 - 270 * go, 960 + 280 * go + (1 - sp(f, -6, 110, 12)) * -700]} w={880 - 400 * go} r={(-9 + osc(f, 70, 3)) * (1 - go)} />
        <Pile x={790} base={1240} n={4.66} at={saal} step={(n366 - saal + 8) / 5} />
        <Puff at={saal + 7} x={790} y={1280} r={210} c="#E9C9A0" />
        <Pill x={270} y={1368} at={saal - 1} size={58} c={C.lav}>2025</Pill><Pill x={790} y={1368} at={saal - 4} size={66}>2026</Pill>
        <T x={782} y={752} size={150 + 36 * lin(f, n366, bad)} c="#B6F04F" s={sp(f, saal + 6, 200, 13)}>{`+${Math.round(v)}%`}</T>
        <Burst at={bad} x={782} y={752} r={330} c="#B6F04F" n={16} />
        <Dust n={24} seed="b2" />
      </Cam>
      <Finish />
      <Title lines={[{ t: "Dubai", at: -5 }, { t: "*chocolate*", at: -2 }]} out={dek + 12} size={190} />
      <Title lines={[{ t: "Ek saal mein", at: "b2:ek" }]} size={176} top={262} />
    </AbsoluteFill>
  );
};
const B3: React.FC = () => {
  const f = useF(), q = useQ();
  const it = [
    { n: "c03/matcha", x: 200, on: q("b3:matcha"), num: q("b3:455%"), t: "+455%", c: "#7CF0A2" },
    { n: "c03/protein", x: 540, on: q("b3:protein"), num: q("b3:50%"), t: "~+50%", c: "#7FD6FF" },
    { n: "c03/coconut", x: 880, on: q("b3:nariyal"), num: q("b3:double"), t: "2X+", c: "#FFD75A" },
  ];
  const [a, b, c] = it, last = c.num + 20;
  return (
    <AbsoluteFill>
      <Cam z={keys(f, [[-8, 1.04], [a.on + 8, 1.24], [b.on - 6, 1.24], [b.on + 8, 1.26], [c.on - 4, 1.26], [c.on + 8, 1.24], [last, 1.24], [last + 14, 1.06]])} x={keys(f, [[-8, 0], [a.on + 8, -170], [b.on - 6, -170], [b.on + 8, 0], [c.on - 4, 0], [c.on + 8, 170], [last, 170], [last + 14, 0]])} y={keys(f, [[-8, 0], [a.on + 8, -30]])}>
        <L n="c03/ped3" d={0.85} />
        {it.map((o, i) => { const lit = lin(f, o.on - 3, o.on + 5), hop = 34 * Math.sin(Math.PI * lin(f, o.on - 2, o.on + 9));
          return (
            <React.Fragment key={i}>
              <Glow x={o.x} y={900} r={330} c={o.c} o={0.62 * lit} /><Beam x={o.x} w2={420} h={1180} c={o.c} o={0.38 * lit} />
              <L n={o.n} y={-hop} bright={0.42 + 0.62 * lit} s={1 + 0.06 * sp(f, o.on, 220, 9)} r={lit * osc(f, 44, 1.4)} />
              <T x={o.x} y={1212} size={124} maxW={300} c={o.c} s={sp(f, o.num - 2, 230, 11)}>{o.t}</T>
              <Burst at={o.num} x={o.x} y={1212} r={250} c={o.c} />
            </React.Fragment>
          ); })}
        <Dust n={26} seed="b3" />
      </Cam>
      <Finish />
      <Title lines={[{ t: "Instamart pe", at: -4 }]} out="b3:matcha-3" size={190} top={274} />
      <Title lines={[{ t: "*Matcha*", at: "b3:matcha-3" }]} out="b3:protein" size={210} top={270} />
      <Title lines={[{ t: "*Protein* cheezein", at: "b3:protein" }]} out="b3:nariyal" size={186} top={280} />
      <Title lines={[{ t: "*Nariyal paani*", at: "b3:nariyal" }]} size={196} top={272} />
    </AbsoluteFill>
  );
};
const B4: React.FC = () => {
  const f = useF(), q = useQ();
  const nay = q("b4:nayi"), kha = q("b4:khaali"), t = ez(f, nay - 8, nay + 3);
  return (
    <AbsoluteFill>
      <Cam z={keys(f, [[-8, 1.0], [nay - 8, 1.16], [nay + 3, 1.18], [kha + 20, 1.02]])} y={keys(f, [[-8, -30], [nay, 0]])}>
        {t < 1 ? <World style={{ transform: `translateX(${-t * 1080}px)` }}><div style={{ position: "absolute", inset: 0 }}><L n="c03/bheed" d={0} style={{ transform: `scale(${1.02 + 0.10 * lin(f, -8, nay)})` }} /><Dim o={0.12} /></div></World> : null}
        {t > 0 ? <World style={{ transform: `translateX(${(1 - t) * 1080}px)` }}><div style={{ position: "absolute", inset: 0 }}><L n="c03/khaali" d={0} style={{ transform: `translateY(66px) scale(${1.18 - 0.10 * lin(f, nay, nay + 70)})` }} /><Glow x={540} y={930} r={520} c="#5BE08C" o={0.26 + 0.05 * osc(f, 40)} d={0} /></div></World> : null}
        <Dust n={22} seed="b4" />
      </Cam>
      <Confetti at={kha} x={540} y={820} n={26} pow={24} />
      <Finish />
      <Title lines={[{ t: "Biryani *badi*,", at: -5 }, { t: "^bheed^ bhi badi", at: "b4:bheed-4" }]} out="b4:nayi-4" size={176} />
      <Title lines={[{ t: "Nayi cheez *chhoti*", at: "b4:nayi" }, { t: "~jagah khaali~", at: "b4:jagah" }]} size={176} />
    </AbsoluteFill>
  );
};
const B5: React.FC = () => {
  const f = useF(), q = useQ();
  const mat = q("b5:wo"), bada = q("b5:bada"), dek = q("b5:wo#2"), tez = q("b5:tezi"), end = q("b5:raha");
  const st = [dek - 14, dek + 2, tez + 2, end - 2], stage = st.filter((s) => f >= s).length - 1, k = stage >= 0 ? sp(f, st[stage], 240, 10) : 0;
  return (
    <AbsoluteFill>
      <Cam z={keys(f, [[-8, 1.18], [mat - 8, 1.04], [bada + 6, 1.12], [dek, 1.08], [end + 16, 1.14]])} x={keys(f, [[mat - 8, 0], [bada + 6, -80], [dek + 4, 60], [end + 16, 76]])} shake={[{ at: mat + 5, amp: 14 }]}>
        <L n="c03/2027" d={0.72} />
        <Glow x={540} y={930} r={820} c="#FF8A3D" o={0.24 + 0.04 * osc(f, 60)} d={0.7} />
        {f >= mat - 4 ? <L n="c03/block" y={-fall(f, mat - 4, 900, 9)} bright={1 - 0.5 * lin(f, dek - 4, dek + 6)} /> : null}
        <Puff at={mat + 5} x={261} y={1262} r={240} />
        <L n="common/cross" at={[262, 960]} w={230} s={sp(f, bada + 2, 260, 10)} r={-8} />
        <Rays x={830} y={960} r={640} c="#7CF0A2" o={0.45 * lin(f, dek, tez)} /><Glow x={830} y={1000} r={430} c="#4BE08A" o={0.45 * lin(f, dek, tez)} />
        {stage >= 0 ? <L n={`c03/plant${stage}`} s={(stage === 3 ? 0.80 : stage === 2 ? 0.94 : 1.05) * (0.82 + 0.18 * k)} r={osc(f, 50, 1.2)} /> : null}
        {st.map((s, i) => <Burst key={i} at={s} x={826} y={1110 - i * 120} r={150 + i * 40} c="#7CF0A2" />)}
        <L n="common/check" at={[952, 1168]} w={150} s={sp(f, end + 2, 260, 10)} r={8} />
        <Confetti at={end + 2} x={826} y={760} n={36} pow={28} />
        <Dust n={28} seed="b5" />
      </Cam>
      <Finish />
      <Title lines={[{ t: "*2027* mein", at: -5 }, { t: "kya bechein?", at: "b5:kuch" }]} out="b5:wo" size={190} />
      <Title lines={[{ t: "^Bada^ mat dekho", at: "b5:wo" }]} out="b5:wo#2" size={186} top={262} />
      <Title lines={[{ t: "Jo *tezi se*", at: "b5:wo#2" }, { t: "badh raha hai", at: "b5:tezi" }]} size={180} />
    </AbsoluteFill>
  );
};
const B6 = makeEnd({ title: [{ t: "Us *dost* ko bhejo", at: -5 }, { t: "jo *2027* mein shuru karega", at: "b6:naye" }], friend: "c03/friend", name: "Aman", thumb: "c03/thumb", reply: "Bhai, mera plan ready hai!" });

export const C03 = {
  id: "C03",
  ...makeCineReel({
    id: "c03", no: "01", timing: timing as unknown as Timing,
    scenes: { b1: { c: B1 }, b2: { c: B2, enter: "whip" }, b3: { c: B3, enter: "zoom" }, b4: { c: B4, enter: "down" }, b5: { c: B5, enter: "zoom" }, b6: { c: B6, enter: "zoom" } },
    beds: [{ s: "c_loop_crowd", from: "b1", v: 0.10 }, { s: "c_loop_crowd", from: "b4", v: 0.10 }],
    hits: [
      ...[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15].map((i) => ({ at: Math.round(i * 7.5) + 1, scene: "b1", s: "pop", v: i % 2 ? 0.16 : 0.22 })), { at: "b1:swiggy-6", s: "c_typing", v: 0.2 }, { at: "b1:par", s: "bass", v: 0.4 }, { at: "b1:kahin", s: "c_sparkle", v: 0.3 },
      ...[7, 17, 27, 37, 47].map((i) => ({ at: `b2:ek+${i}`, s: "c_land", v: 0.4 })), { at: "b2:badh", s: "c_win", v: 0.34 },
      { at: "b3:matcha-2", s: "c_hop", v: 0.24 }, { at: "b3:455%", s: "c_coin", v: 0.34 }, { at: "b3:protein-2", s: "c_hop", v: 0.24 }, { at: "b3:50%", s: "c_coin", v: 0.34 }, { at: "b3:nariyal-2", s: "c_hop", v: 0.24 }, { at: "b3:double", s: "c_coin", v: 0.34 },
      { at: "b4:nayi-7", s: "whoosh", v: 0.3 }, { at: "b4:khaali", s: "c_sparkle", v: 0.32 },
      { at: "b5:wo+4", s: "c_thud", v: 0.55 }, { at: "b5:bada+2", s: "error", v: 0.22 }, { at: "b5:wo#2-13", s: "pop", v: 0.3 }, { at: "b5:wo#2+2", s: "pop", v: 0.32 }, { at: "b5:tezi+2", s: "pop", v: 0.34 }, { at: "b5:raha", s: "c_win", v: 0.36 },
      { at: "b6:bhejo-6", s: "c_send", v: 0.4 }, { at: "b6:bhejo+30", s: "c_msg", v: 0.34 }, { at: "b6:follow+13", s: "key", v: 0.5 }, { at: "b6:follow+15", s: "c_coins", v: 0.17 },
    ],
  }),
};
void ei;
