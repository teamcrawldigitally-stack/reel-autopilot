// Brand ka Raaz #2: why the medium popcorn exists (decoy price).
import React from "react";
import { AbsoluteFill, random } from "remotion";
import timing from "../reels/c01/timing.json";
import type { Timing } from "../lib/timeline";
import { Finish, makeCineReel, makeEnd } from "./frame";
import { Beam, Bokeh, Burst, C, Cam, Confetti, Dim, Dust, Flash, Glow, L, Pill, Puff, Rays, Shadow, Stamp, Steam, T, Tag, Title, W, ei, eo, ez, fall, keys, lin, osc, sp, useF, useQ, World, box } from "./kit";

const FEET = { S: [196, 1176], M: [507, 1176], L: [839, 1176] } as const;

const Kernels: React.FC<{ at: number; x: number; y: number; n?: number; pow?: number }> = ({ at, x, y, n = 12, pow = 15 }) => {
  const f = useF() - at;
  if (f < 0 || f > 60) return null;
  return <>{Array.from({ length: n }).map((_, i) => {
    const d = i * 1.4, t = f - d; if (t < 0) return null;
    const a = -Math.PI / 2 + (random(`k${at}${i}`) - 0.5) * 1.5, v = pow * (0.7 + random(`kv${at}${i}`) * 0.7);
    return <L key={i} n={`c01/kern${i % 4}`} at={[x + Math.cos(a) * v * t, y + Math.sin(a) * v * t + 0.62 * t * t]} w={48 + random(`kw${i}`) * 26} r={t * (6 + i)} o={1 - lin(t, 34, 44)} />;
  })}</>;
};
const Hall: React.FC<{ dim?: number }> = ({ dim = 1 }) => {
  const f = useF();
  return (
    <>
      <L n="c01/hall" d={0.72} bright={dim * (1 + 0.03 * osc(f, 9) * (random(`fl${Math.floor(f / 3)}`) > 0.8 ? 1 : 0))} />
      <Glow x={60} y={690} r={420} c="#FF9A3D" o={0.34 * dim + 0.05 * osc(f, 40)} d={0.72} />
      <Bokeh n={10} seed="hall" cs={["#FFB851", "#FF5A86", "#8F6BFF"]} o={0.16} y0={90} y1={620} d={0.5} />
    </>
  );
};

const B1: React.FC = () => {
  const f = useF(), q = useQ();
  const med = q("b1:medium"), lar = q("b1:large"), you = q("b1:aapne"), l2 = q("b1:large#2"), trap = q("b1:fas");
  const lift = 26 * sp(f, l2, 160, 11) * (1 - ei(f, trap - 4, trap)), snap = f < trap ? 0 : Math.min(1, (f - trap) / 3), shut = f < trap ? 0 : 0.86 + 0.14 * sp(f, trap, 420, 10);
  const jit = f >= trap ? Math.sin(f * 2.2) * 5 * Math.exp(-(f - trap) / 7) : 0;
  return (
    <AbsoluteFill>
      <Cam z={keys(f, [[0, 1.10], [you - 4, 1.05], [l2 + 10, 1.22], [trap + 30, 1.27]])} x={keys(f, [[0, 0], [you, 6], [l2 + 10, 150], [trap + 30, 165]])} y={keys(f, [[you, 0], [l2 + 10, 34]])} shake={[{ at: trap, amp: 30, dur: 16 }]}>
        <Hall dim={1 - 0.35 * lin(f, l2, l2 + 8)} />
        <Beam x={839} w1={70} w2={520} h={1240} o={0.42 * eo(f, l2 - 6, l2 + 8)} c={f >= trap ? "#FF7A86" : "#FFE7B8"} />
        <Rays x={839} y={930} r={620} o={0.5 * lin(f, l2, l2 + 8) * (1 - lin(f, trap - 2, trap + 2))} />
        <L n="c01/tubS" bright={1 - 0.45 * lin(f, l2, l2 + 8)} r={osc(f, 90, 0.4)} />
        <L n="c01/tubM" bright={1 - 0.45 * lin(f, l2, l2 + 8)} s={1 + 0.05 * sp(f, med, 260, 8) * (1 - lin(f, med + 6, med + 18))} />
        {f >= trap ? <L n="c01/jawB" sy={shut} org="50% 100%" /> : null}
        <L n="c01/tubL" y={-lift} x={jit} s={1 + 0.06 * sp(f, lar, 260, 8) * (1 - lin(f, lar + 6, lar + 18)) + 0.05 * lin(f, l2, l2 + 8) - 0.05 * snap} r={f >= trap ? jit * 0.4 : osc(f, 60, 0.5)} />
        {f >= trap ? <L n="c01/jawF" sy={shut} org="50% 100%" /> : null}
        <Tag x={FEET.S[0] + 4} y={1258} t="₹180" w={176} r={-3} />
        <Tag x={FEET.M[0]} y={1262} t="₹250" w={206} bump={med} r={2} />
        <Tag x={FEET.L[0] - 8} y={1266} t="₹270" w={232} bump={lar} r={-2} c={f >= trap ? "red" : "gold"} tc={f >= trap ? C.cream : "#2A1368"} />
        <Kernels at={2} x={540} y={840} n={9} pow={13} /><Kernels at={lar} x={839} y={720} n={9} pow={13} /><Kernels at={trap} x={839} y={760} n={20} pow={20} />
        <Burst at={trap} x={839} y={950} r={420} c={C.red} n={16} w={12} />
        <Dust n={24} seed="p1" />
      </Cam>
      <Flash at={trap} c={C.red} o={0.42} dur={9} />
      <Finish />
      <Title first lines={[{ t: "Popcorn ka", at: 0 }, { t: "*₹20 wala jaal*", at: 0 }]} out="b1:aapne-3" size={172} />
      <Title lines={[{ t: "Large liya", at: "b1:large#2" }, { t: "*na?*", at: "b1:na" }]} out="b1:fas-3" size={184} />
      <Title lines={[{ t: "^Fas gaye!^", at: "b1:fas" }]} size={250} top={262} />
    </AbsoluteFill>
  );
};

const B2: React.FC = () => {
  const f = useF(), q = useQ();
  const nahi = q("b2:rakha"), job = q("b2:uska"), lar = q("b2:large"), sas = q("b2:sasta");
  const turn = ez(f, nahi - 2, nahi + 13), back = turn > 0.5, sx = Math.max(0.02, Math.abs(Math.cos(turn * Math.PI)));
  const go = ez(f, lar - 8, lar + 6);
  return (
    <AbsoluteFill>
      <Cam z={keys(f, [[-8, 1.16], [nahi, 1.34], [job + 6, 1.30], [lar + 8, 1.12]])} x={keys(f, [[-8, -20], [job + 6, -20], [lar + 8, 70]])} y={keys(f, [[-8, 40], [job, 60], [lar + 8, 20]])} shake={[{ at: nahi + 14, amp: 12 }]}>
        <Hall dim={0.62} />
        <Beam x={507} w2={520} h={1240} o={0.42 * (1 - go)} />
        <Beam x={839} w2={620} h={1240} o={0.5 * go} c="#FFE08A" />
        <Rays x={839} y={930} r={760} o={0.6 * go} />
        <L n="c01/tubS" bright={0.42} />
        <L n="c01/tubL" bright={0.42 + 0.66 * go} s={1 + 0.07 * sp(f, lar, 200, 10)} />
        <L n={back ? "c01/tubMback" : "c01/tubMflat"} sx={sx} bright={(0.72 + 0.28 * sx) * (1 - 0.25 * go)} r={osc(f, 34, back ? 1.6 : 0.8)} org="50% 100%" />
        {back ? <Tag x={507} y={1258} t="₹250" w={198} r={3} o={1} /> : <Tag x={507} y={1258} t="₹250" w={198} r={3} />}
        <Tag x={832} y={1262} t="₹270" w={228} bump={lar} r={-2} />
        <Puff at={nahi + 14} x={507} y={1180} r={190} />
        <Pill x={676} y={760} at={lar + 6} size={64} c={C.green}>sirf ₹20 zyada</Pill>
        <Confetti at={sas} x={839} y={820} n={26} pow={24} />
        <Dust n={24} seed="p2" />
      </Cam>
      <Finish />
      <Title lines={[{ t: "Medium", at: -6 }, { t: "*nakli* hai", at: "b2:rakha+8" }]} out="b2:uska-3" size={184} />
      <Title lines={[{ t: "Uska *ek hi* kaam", at: "b2:uska" }]} out="b2:large-4" size={170} top={280} />
      <Title lines={[{ t: "Large ko", at: "b2:large" }, { t: "*sasta* dikhana", at: "b2:sasta" }]} size={176} />
    </AbsoluteFill>
  );
};

// ---- the professor's test: 100 pawns on two (then three) plans. Pixel spots come from the 3D camera.
const DA = { x: 257, y: 1218, rx: 231, ry: 134 }, DB = { x: 823, y: 1218, rx: 231, ry: 134 };
const spiral = (i: number, n: number, d: typeof DA, seed: string) => {
  const k = Math.sqrt((i + 0.6) / n), a = i * 2.39996 + 0.5;
  return [d.x + Math.cos(a) * k * d.rx * 0.80 + (random(seed + i) - 0.5) * 7, d.y + 16 + Math.sin(a) * k * d.ry * 0.76 + (random(seed + "y" + i) - 0.5) * 6] as [number, number];
};
// i < 16 stay cheap, 16-67 switch, 68-99 costly from the start
const P1 = (i: number) => (i < 68 ? spiral(i, 68, DA, "a") : spiral(i - 68, 32, DB, "b"));
const P2 = (i: number) => (i < 16 ? P1(i) : spiral(i >= 68 ? i - 68 : i - 16 + 32, 84, DB, i >= 68 ? "b" : "c"));
const Pawns: React.FC<{ pos: (i: number) => { p: [number, number]; hop: number; gold: boolean }; }> = ({ pos }) => {
  const list = Array.from({ length: 100 }, (_, i) => ({ i, ...pos(i) })).sort((a, b) => a.p[1] - b.p[1]);
  return <>{list.map(({ i, p, hop, gold }) => { const w = 32 + (p[1] - 900) * 0.022; return <L key={i} n={gold ? "common/pawn_g" : "common/pawn_v"} at={[p[0], p[1] - w * 0.8 - hop]} w={w} />; })}</>;
};
const move = (f: number, at: number, a: [number, number], b: [number, number], h: number) => { const t = ez(f, at, at + 11); return { p: [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t] as [number, number], hop: Math.sin(Math.PI * t) * h, t }; };

const Lab: React.FC<{ three?: number; talk?: number }> = ({ three = 1e9, talk = 0 }) => {
  const f = useF(), nod = talk * Math.abs(Math.sin(f / 4.2));
  return (
    <>
      <L n="c01/lab" d={0.92} />
      <L n="c01/prof" d={0.92} sy={1 + 0.022 * nod} r={talk * osc(f, 38, 1.6)} />
      {f >= three ? <><L n="c01/plan3" d={0.92} y={-fall(f, three, 620, 8)} s={1 + 0.05 * sp(f, three + 8, 300, 8) * (1 - lin(f, three + 13, three + 22))} /></> : null}
    </>
  );
};
const B3: React.FC = () => {
  const f = useF(), q = useQ();
  const plan = q("b3:magazine"), go = q("b3:100"), n68 = q("b3:68"), che = q("b3:sasta");
  const cnt = Math.round(68 * eo(f, go + 6, n68 + 14));
  return (
    <AbsoluteFill>
      <Cam z={keys(f, [[-8, 1.18], [plan, 1.10], [go, 1.06], [che + 20, 1.10]])} y={keys(f, [[-8, -150], [plan, -46], [che + 20, -34]])} x={keys(f, [[go, 0], [che + 14, -46]])}>
        <Lab talk={1 - 0.6 * lin(f, go, go + 10)} />
        <Glow x={DA.x} y={DA.y} r={330} c="#9A7BFF" o={0.55 * lin(f, n68, che + 8)} sy={0.7} />
        <Pawns pos={(i) => { const b = P1(i), land = go + 4 + ((i * 37) % 100) * 0.42, t = f - land; return { p: b, hop: t < 0 ? Math.min(1500, 0.95 * t * t * 3.2) : Math.abs(Math.sin(t / 3.2)) * 26 * Math.exp(-t / 5), gold: i >= 68 }; }} />
        <Pill x={257} y={1340} at={plan + 6} size={58} c="#9A7BFF">$59</Pill><Pill x={823} y={1340} at={plan + 22} size={58}>$125</Pill>
        <T x={222} y={836} size={190} c="#C9B8FF" s={sp(f, go + 8, 200, 13)}>{String(cnt)}</T>
        <T x={858} y={836} size={120} c={C.gold} s={sp(f, go + 12, 200, 13)} o={0.9}>{String(Math.round(32 * eo(f, go + 6, n68 + 14)))}</T>
        <Burst at={plan + 6} x={257} y={1218} r={270} c="#9A7BFF" /><Burst at={plan + 22} x={823} y={1218} r={270} />
        <Dust n={18} seed="lab" c={C.lav} />
      </Cam>
      <Finish />
      <Title lines={[{ t: "Professor ka", at: -5 }, { t: "*asli test*", at: "b3:test" }]} out="b3:100-4" size={170} />
      <Title lines={[{ t: "*68* logon ne", at: "b3:68" }, { t: "sasta liya", at: "b3:sasta" }]} size={168} />
    </AbsoluteFill>
  );
};
const B4: React.FC = () => {
  const f = useF(), q = useQ();
  const drop = q("b4:bekaar") - 6, go = q("b4:ab"), n84 = q("b4:84"), meh = q("b4:mehenga"), same = q("b4:daam");
  const k = eo(f, go + 2, n84 + 20);
  return (
    <AbsoluteFill>
      <Cam z={keys(f, [[-8, 1.10], [drop, 1.12], [n84 + 10, 1.10], [same + 20, 1.13]])} y={-34} x={keys(f, [[-8, -46], [drop, 0], [n84, 30], [same + 20, 44]])} shake={[{ at: drop + 8, amp: 18 }]}>
        <Lab three={drop} />
        <Puff at={drop + 8} x={540} y={1085} r={190} />
        <Glow x={DB.x} y={DB.y} r={360} o={0.6 * lin(f, n84, meh)} sy={0.7} />
        <Rays x={DB.x} y={1090} r={520} o={0.36 * lin(f, n84, meh)} />
        <Pawns pos={(i) => { const a = P1(i), b = P2(i), d = go + (((i - 16) * 7) % 52) * 0.42, m = move(f, d, a, b, 130); return { p: m.p, hop: m.hop, gold: i >= 68 || (i >= 16 && m.t > 0.5) }; }} />
        <Pill x={257} y={1340} size={58} c="#9A7BFF">$59</Pill><Pill x={823} y={1340} size={58}>$125</Pill>
        <Pill x={540} y={1150} at={drop + 9} size={50} c="#A9AEC4">$125</Pill>
        <T x={222} y={836} size={190 - 60 * k} c="#C9B8FF">{String(Math.round(68 - 52 * k))}</T>
        <T x={858} y={836} size={120 + 100 * k} c={C.gold} s={1 + 0.12 * sp(f, meh, 260, 8) * (1 - lin(f, meh + 6, meh + 16))}>{String(Math.round(32 + 52 * k))}</T>
        <Dust n={18} seed="lab" c={C.lav} />
      </Cam>
      <Finish />
      <Title lines={[{ t: "Beech mein ek", at: "b4:beech-6" }, { t: "*bekaar* plan", at: "b4:bekaar" }]} out="b4:ab-3" size={164} />
      <Title lines={[{ t: "Ab *84* ne", at: "b4:ab" }, { t: "mehenga liya", at: "b4:mehenga" }]} out="b4:daam-3" size={172} />
      <Title lines={[{ t: "Daam *wahi* the", at: "b4:daam" }]} size={190} top={272} />
    </AbsoluteFill>
  );
};

const B5: React.FC = () => {
  const f = useF(), q = useQ();
  const teen = q("b5:product"), mid = q("b5:beech"), big = q("b5:bada"), deal = q("b5:deal");
  const px: [string, number, number, number][] = [["S", 202, 1137, teen - 10], ["M", 540, 1078, teen + 2], ["L", 894, 1007, teen + 14]];
  return (
    <AbsoluteFill>
      <Cam z={keys(f, [[-8, 1.0], [teen, 1.05], [mid + 10, 1.12], [big + 10, 1.16], [deal + 40, 1.2]])} x={keys(f, [[teen, 0], [mid + 10, 0], [big + 12, 120]])} y={keys(f, [[mid, 0], [big + 12, -30]])} shake={[{ at: deal, amp: 12 }]}>
        <L n="c01/podium" d={0.8} bright={1 - 0.3 * lin(f, big, big + 10)} />
        <Beam x={896} w2={560} h={1200} o={0.5 * lin(f, big - 2, big + 8)} />
        <Rays x={896} y={800} r={720} o={0.55 * lin(f, big, big + 8)} />
        {px.map(([k, x, y, at]) => (
          <React.Fragment key={k}>
            <L n={`c01/pack${k}`} y={-fall(f, at, 700, 9)} o={f >= at ? 1 : 0} sy={1 - 0.10 * Math.exp(-Math.max(0, f - at - 9) / 3) * (f >= at + 9 ? 1 : 0)} s={k === "L" ? 1 + 0.08 * sp(f, big, 200, 9) : 1} bright={k === "L" ? 1 : 1 - 0.4 * lin(f, big, big + 10)} />
            <Puff at={at + 9} x={x} y={y} r={150} />
          </React.Fragment>
        ))}
        <Tag x={200} y={1240} t="₹399" w={186} s={sp(f, teen + 4, 220, 12)} />
        <Tag x={540} y={1222} t="₹749" w={206} s={sp(f, teen + 16, 220, 12)} bump={mid} c={f >= mid ? "white" : "gold"} />
        <Tag x={888} y={1198} t="₹799" w={226} s={sp(f, teen + 28, 220, 12)} bump={big} />
        <Confetti at={deal} x={896} y={760} n={44} />
        <Stamp x={850} y={600} at={deal} size={86} c={C.green} r={-7}>BEST DEAL</Stamp>
        <Dust n={26} seed="p5" />
      </Cam>
      <Finish />
      <Title lines={[{ t: "Aap bhi", at: -5 }, { t: "*3 pack* banao", at: "b5:teen" }]} out="b5:beech-3" size={172} />
      <Title lines={[{ t: "Beech ka daam", at: "b5:beech" }, { t: "*bade ke paas*", at: "b5:aisa" }]} out="b5:bada-3" size={160} />
      <Title lines={[{ t: "Bada lage *sasta*", at: "b5:bada" }]} size={172} top={250} />
    </AbsoluteFill>
  );
};

const B6 = makeEnd({ title: [{ t: "Us *dost* ko bhejo", at: -5 }, { t: "jo *large* leta hai", at: "b6:jo" }], friend: "c01/friend", name: "Rohan", head: 0.27, thumb: "c01/thumb" });

export const C01 = {
  id: "C01",
  ...makeCineReel({
    id: "c01", no: "02", timing: timing as unknown as Timing,
    scenes: { b1: { c: B1 }, b2: { c: B2, enter: "zoom" }, b3: { c: B3, enter: "whip" }, b4: { c: B4, enter: "cut" }, b5: { c: B5, enter: "down" }, b6: { c: B6, enter: "zoom" } },
    hits: [
      { at: 0, scene: "b1", s: "c_popcorn", v: 0.17 }, { at: "b1:medium", s: "c_land", v: 0.3 }, { at: "b1:large", s: "c_land", v: 0.36 }, { at: "b1:large#2-2", s: "c_sparkle", v: 0.3 }, { at: "b1:fas", s: "c_trap", v: 0.75 }, { at: "b1:fas", s: "c_popcorn", v: 0.3 },
      { at: "b2:rakha-2", s: "c_flip", v: 0.55 }, { at: "b2:rakha+13", s: "c_land", v: 0.35 }, { at: "b2:large", s: "c_sparkle", v: 0.3 }, { at: "b2:sasta", s: "c_coin", v: 0.35 },
      { at: -6, scene: "b3", s: "swish", v: 0.3 }, { at: "b3:magazine+6", s: "pop", v: 0.25 }, { at: "b3:magazine+22", s: "pop", v: 0.25 }, { at: "b3:100-4", s: "c_hop", v: 0.22 }, { at: "b3:100+3", s: "c_hop", v: 0.18 }, { at: "b3:100+10", s: "c_hop", v: 0.16 }, { at: "b3:68", s: "c_land", v: 0.3 },
      { at: "b4:bekaar+2", s: "c_thud", v: 0.6 }, { at: "b4:ab", s: "c_hop", v: 0.25 }, { at: "b4:84", s: "c_hop", v: 0.2 }, { at: "b4:84+8", s: "c_hop", v: 0.16 }, { at: "b4:mehenga", s: "c_win", v: 0.32 },
      { at: "b5:product-1", s: "c_land", v: 0.4 }, { at: "b5:product+11", s: "c_land", v: 0.4 }, { at: "b5:product+23", s: "c_land", v: 0.45 }, { at: "b5:bada", s: "c_sparkle", v: 0.3 }, { at: "b5:deal", s: "stamp", v: 0.4 }, { at: "b5:deal", s: "c_cash", v: 0.34 },
      { at: "b6:bhejo-6", s: "c_send", v: 0.4 }, { at: "b6:bhejo+30", s: "c_msg", v: 0.34 }, { at: "b6:follow+13", s: "key", v: 0.5 }, { at: "b6:follow+15", s: "c_coins", v: 0.17 },
    ],
  }),
};
void Dim; void Shadow; void Steam; void W; void World; void box; void ei;
