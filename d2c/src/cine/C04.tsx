// Brand ka Raaz #4: why ₹999 and not ₹1,000. A brain slips on one rupee.
import React from "react";
import { AbsoluteFill } from "remotion";
import timing from "../reels/c04/timing.json";
import type { Timing } from "../lib/timeline";
import { Finish, makeCineReel, makeEnd } from "./frame";
import { Beam, Bokeh, Burst, C, Cam, Coin, Confetti, Dust, Glow, L, P, Pill, Puff, Rays, Shadow, Stamp, Svg, T, Tag, Title, World, ei, eo, ez, fall, keys, lin, osc, sp, useF, useQ } from "./kit";

const Room: React.FC<{ dim?: number }> = ({ dim = 1 }) => (<><L n="c04/room" d={0.7} bright={dim} /><Beam x={540} w2={860} h={1460} o={0.36 * dim} /><Bokeh n={8} seed="c4" cs={[C.purple, C.gold, "#FF7AA8"]} o={0.12} y0={120} y1={760} d={0.5} /></>);

const B1: React.FC = () => {
  const f = useF(), q = useQ();
  const one = q("b1:ek#2"), dim = q("b1:dimaag"), slip = q("b1:phisal");
  const back = ez(f, one - 6, one + 8), coinX = 540, roll = eo(f, one - 4, one + 12);
  const walk = ez(f, dim - 14, slip), bx = 1330 - (1330 - 596) * walk, stepY = Math.abs(Math.sin(f * 0.62)) * 20 * (1 - lin(f, slip - 2, slip));
  const t = f - slip, up = t < 0 ? 0 : Math.max(0, 15 * t - 0.72 * t * t) * 1.5, land = slip + 21, down = f >= land;
  return (
    <AbsoluteFill>
      <Cam z={keys(f, [[0, 1.20], [40, 1.04], [one, 1.06], [slip, 1.12], [land + 10, 1.18]])} y={keys(f, [[0, 60], [40, 0], [one, 0], [slip, 50], [land + 10, 60]])} shake={[{ at: land, amp: 22, dur: 14 }]}>
        <Room dim={1 - 0.25 * back} />
        <Glow x={540} y={900} r={620} c={C.gold} o={0.30 * (1 - 0.6 * back)} />
        <World><div style={{ position: "absolute", inset: 0, opacity: 1, transformOrigin: "540px 300px", transform: `translateY(${-1150 * back}px) rotate(${osc(f, 66, 5.5) * Math.exp(-f / 120)}deg)` }}><P n="c04/tag999" /></div></World>
        <Shadow x={coinX} y={1298} w={330} o={0.7 * lin(f, one, one + 6)} />
        {!down || f < land + 30 ? <Coin n="coin1" at={[coinX - (1 - roll) * 760 - (f > slip ? (f - slip) * 26 : 0), 1172 - (f > slip ? 6 : 0)]} w={252} turn={f > slip ? 0.1 + (f - slip) * 0.08 : roll * 2} r={(roll - 1) * 420} o={lin(f, one - 4, one)} /> : null}
        <Shadow x={bx} y={1300} w={330} o={0.55 * lin(f, dim - 14, dim) * (1 - Math.min(0.6, up / 300))} />
        {f >= dim - 14 ? (t < 0 ? <L n="c04/brain1" at={[bx, 1084 - stepY]} w={520} flip r={Math.sin(f * 0.62) * 4} org="50% 100%" />
          : <L n="c04/brain2" at={[596 - Math.min(t, 21) * 2.2, 1050 - up + (down ? 100 : 0)]} w={600} r={down ? -6 + 5 * Math.exp(-(f - land) / 4) * Math.sin(f) : -Math.min(t, 21) * 17.1} sy={down ? 1 - 0.18 * Math.exp(-(f - land) / 4) : 1} />) : null}
        <Puff at={land} x={550} y={1296} r={270} />
        {down ? [0, 1, 2, 3].map((i) => { const a = f / 7 + (i * Math.PI) / 2; return <L key={i} n="common/star" at={[548 + Math.cos(a) * 200, 850 + Math.sin(a) * 40]} w={58 + 18 * Math.sin(a)} o={lin(f, land + 2, land + 8)} />; }) : null}
        <Dust n={24} seed="c41" />
      </Cam>
      <Finish />
      <Title first lines={[{ t: "*₹999* hi kyun?", at: 0 }, { t: "₹1,000 kyun nahi?", at: 0 }]} out="b1:kyunki" size={176} />
      <Title lines={[{ t: "Sirf *₹1* mein", at: "b1:ek#2" }]} out="b1:dimaag" size={200} top={262} />
      <Title lines={[{ t: "Dimaag", at: "b1:dimaag" }, { t: "*phisal* gaya", at: "b1:phisal" }]} size={190} />
    </AbsoluteFill>
  );
};
const DX = [176, 420, 664, 908];
const B2: React.FC = () => {
  const f = useF(), q = useQ();
  const left = q("b2:left"), nine = q("b2:9"), n900 = q("b2:₹900"), haz = q("b2:hazaar"), nahi = q("b2:nahi");
  const eye = f < left ? 0 : f < nine ? 1 : 1, first = sp(f, nine - 2, 220, 10), dimR = lin(f, nine - 2, nine + 6);
  const scanX = keys(f, [[left - 4, -160], [left + 22, 1240]]);
  const gone = ei(f, nahi, nahi + 12);
  return (
    <AbsoluteFill>
      <Cam z={keys(f, [[-8, 1.16], [left, 1.04], [nine + 8, 1.12], [haz, 1.08]])} x={keys(f, [[left, 0], [nine + 8, -46], [haz, 0]])}>
        <Room dim={0.72} />
        <Glow x={scanX} y={900} r={330} c="#FFF2C0" o={0.8 * eye * (f > left - 6 && f < left + 24 ? 1 : 0)} />
        <Glow x={DX[1]} y={880} r={360} o={0.6 * dimR * (1 - lin(f, haz, haz + 8))} />
        {["c04/d1", "c04/d0", "c04/d0", "c04/d0"].map((n, i) => <L key={i} n={n} at={[DX[i], 880 + osc(f, 64, 7, i * 0.2)]} w={i === 0 ? 200 : 214} s={(i === 1 ? 1 + 0.32 * first - 0.32 * lin(f, haz, haz + 10) : 1) * sp(f, -8 + i * 2, 180, 14)} bright={i === 1 || i === 0 ? 1 : 1 - 0.62 * dimR} o={i > 1 ? 1 - 0.35 * dimR : 1} />)}
        <World o={lin(f, left - 4, left + 2) * (1 - lin(f, n900 - 6, n900))} style={{ mixBlendMode: "screen" }}>
          <Svg><defs><linearGradient id="eye4" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#FFE79A" stopOpacity="0.85" /><stop offset="1" stopColor="#FFE79A" stopOpacity="0.05" /></linearGradient></defs>
            {(() => { const tx = f < nine - 6 ? Math.max(150, Math.min(930, scanX)) : DX[1]; return <polygon points={`505,1150 575,1150 ${tx + 130},760 ${tx - 130},760`} fill="url(#eye4)" />; })()}</Svg>
        </World>
        <L n="c04/brain1" at={[540, 1230 + (1 - sp(f, -6, 120, 14)) * 400]} w={400} r={osc(f, 46, 2)} sy={1 + 0.02 * osc(f, 24)} org="50% 100%" />
        <L n="common/bubble_v" at={[782, 1130]} w={420} s={sp(f, n900 - 4, 220, 12) * (1 - lin(f, haz - 6, haz))} r={osc(f, 60, 1.4)} />
        <T x={784} y={1108} size={128} s={sp(f, n900 - 2, 220, 12) * (1 - lin(f, haz - 6, haz))} shadow={false} c="#FFFFFF">₹900!</T>
        {f >= haz - 4 ? <T x={868 + gone * 420} y={1190 - gone * 160} size={136} c="#C9CDE6" s={sp(f, haz - 4, 200, 13)} r={gone * 40} o={1 - gone}>₹1,000</T> : null}
        <L n="common/cross" at={[996, 1096]} w={116} s={sp(f, nahi - 6, 260, 10) * (1 - gone)} />
        <Dust n={22} seed="c42" />
      </Cam>
      <Finish />
      <Title lines={[{ t: "Dimaag number", at: -5 }, { t: "*left* se padhta hai", at: "b2:left" }]} out="b2:pehle" size={168} />
      <Title lines={[{ t: "Pehle *9* dikha", at: "b2:pehle" }]} out="b2:laga" size={184} top={266} />
      <Title lines={[{ t: "Laga *₹900*", at: "b2:laga" }]} out="b2:hazaar" size={210} top={262} />
      <Title lines={[{ t: "Hazaar?", at: "b2:hazaar" }, { t: "^laga hi nahi^", at: "b2:laga#2" }]} size={184} />
    </AbsoluteFill>
  );
};
const B3: React.FC = () => {
  const f = useF(), q = useQ();
  const test = q("b3:teen"), nine = q("b3:9"), dem = q("b3:demand"), all = q("b3:teeno"), xs = [210, 540, 870];
  return (
    <AbsoluteFill>
      <Cam z={keys(f, [[-8, 1.14], [test, 1.03], [nine, 1.06], [all + 24, 1.12]])} shake={[{ at: all + 2, amp: 7 }, { at: all + 9, amp: 7 }, { at: all + 16, amp: 9 }]}>
        <L n="c04/lab" d={0.85} />
        {xs.map((x, i) => {
          const pop = sp(f, test - 4 + i * 5, 170, 13), drop = nine - 4 + i * 4, win = all + i * 7, g = 120 + 168 * sp(f, win - 4, 90, 12) + 20 * lin(f, dem, all), y0 = 1078;
          return (
            <React.Fragment key={i}>
              <Beam x={x} w2={360} h={1200} o={0.42 * lin(f, win - 2, win + 5)} /><Glow x={x + 42} y={900} r={260} o={0.5 * lin(f, win, win + 6)} />
              <World><Svg>
                <defs><linearGradient id="gb4" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#FFE07A" /><stop offset="0.5" stopColor="#FFC22E" /><stop offset="1" stopColor="#D98A12" /></linearGradient><linearGradient id="gs4" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#B7BCD2" /><stop offset="1" stopColor="#6E7390" /></linearGradient></defs>
                <rect x={x - 108} y={y0 - 120 * pop} width={86} height={120 * pop} rx={12} fill="url(#gs4)" /><rect x={x - 2} y={y0 - g * pop} width={96} height={g * pop} rx={12} fill="url(#gb4)" />
              </Svg></World>
              <L n="c04/d0" at={[x + 46, y0 - g - 76 - fall(f, drop, 700, 8)]} w={138} o={f >= drop ? 1 : 0} s={1 + 0.16 * sp(f, win, 260, 8) * (1 - lin(f, win + 6, win + 16))} />
              <Burst at={win} x={x + 46} y={y0 - 350} r={190} />
            </React.Fragment>
          ); })}
        <Confetti at={all + 14} x={540} y={820} n={50} pow={32} />
        <Dust n={24} seed="c43" />
      </Cam>
      <Finish />
      <Title lines={[{ t: "America mein", at: -5 }, { t: "*3 asli test*", at: "b3:teen" }]} out="b3:jis" size={180} />
      <Title lines={[{ t: "Peeche *9* tha,", at: "b3:jis" }, { t: "*teeno baar* jeeta", at: "b3:teeno" }]} size={176} />
    </AbsoluteFill>
  );
};
const B4: React.FC = () => {
  const f = useF(), q = useQ();
  const ulta = q("b4:ulta"), see = q("b4:seedha"), n5 = q("b4:₹5000"), sas = q("b4:sasta"), nah = q("b4:nahi");
  return (
    <AbsoluteFill>
      <Cam z={keys(f, [[-8, 1.0], [see, 1.10], [n5 + 12, 1.16], [nah + 30, 1.24]])} y={keys(f, [[-8, -30], [nah + 30, -10]])}>
        <L n="c04/lux" d={0.8} />
        <Beam x={540} w2={640} h={1180} o={0.5} c="#FFE9C8" />
        <Rays x={540} y={860} r={700} c="#FFDFA0" o={0.18 + 0.30 * lin(f, n5, n5 + 10)} speed={0.2} />
        <L n="c04/bag" y={-10 + osc(f, 90, 5)} bright={1.05} />
        {[0, 1, 2, 3].map((i) => <Glow key={i} x={[430, 660, 470, 625][i]} y={[790, 760, 950, 905][i]} r={54} c="#FFFFFF" o={Math.max(0, Math.sin(f / 9 + i * 1.7)) ** 6} />)}
        <Tag x={540} y={1226} t="₹5,000" w={330} c="white" tc="#3A0F2A" s={sp(f, n5 - 4, 200, 13)} sway={1.2} />
        {f >= sas - 4 ? <><Tag x={190} y={1130} t="₹4,999" w={272} c="gold" s={sp(f, sas - 4, 200, 13)} r={-8} /><L n="common/cross" at={[298, 1040]} w={126} s={sp(f, nah - 6, 260, 10)} r={-10} /></> : null}
        <Dust n={34} seed="c44" c="#FFE6B8" size={1.2} />
      </Cam>
      <Finish />
      <Title lines={[{ t: "Mehenge brand", at: -5 }, { t: "*ulta* karte hain", at: ulta }]} out="b4:seedha" size={172} />
      <Title lines={[{ t: "Seedha *₹5,000*", at: "b4:seedha" }]} out="b4:kyunki" size={196} top={262} />
      <Title lines={[{ t: "Unhe *sasta*", at: "b4:unhe" }, { t: "^dikhna hi nahi^", at: "b4:dikhna" }]} size={178} />
    </AbsoluteFill>
  );
};
const B5: React.FC = () => {
  const f = useF(), q = useQ();
  const lik = q("b5:likho"), sas = q("b5:sasta"), nine = q("b5:9"), kha = q("b5:khaas"), rou = q("b5:round");
  const a = nine - 6, b = rou - 4;
  return (
    <AbsoluteFill>
      <Cam z={keys(f, [[-8, 1.0], [sas - 4, 1.03], [sas + 10, 1.26], [kha - 2, 1.28], [kha + 12, 1.28], [rou + 24, 1.10]])} x={keys(f, [[sas - 4, 0], [sas + 10, -214], [kha - 2, -214], [kha + 12, 210], [rou + 14, 210], [rou + 26, 0]])} y={keys(f, [[sas - 4, 0], [sas + 10, 10]])}>
        <L n="c04/shops" d={0.92} />
        <Glow x={270} y={960} r={380} c="#FFB347" o={0.36 + 0.04 * osc(f, 22)} /><Glow x={824} y={960} r={380} c="#FFE3B0" o={0.26} />
        <Tag x={272} y={1080 - fall(f, a, 900, 9)} t="₹999" w={330} o={f >= a ? 1 : 0} bump={a + 9} r={-4} />
        <Tag x={822} y={1080 - fall(f, b, 900, 9)} t="₹1,000" w={330} o={f >= b ? 1 : 0} bump={b + 9} c="white" tc="#3A0F2A" r={3} />
        <Burst at={a + 9} x={272} y={1090} r={280} /><Burst at={b + 9} x={822} y={1090} r={280} c="#FFFFFF" />
        <Dust n={24} seed="c45" />
      </Cam>
      <Finish />
      <Title lines={[{ t: "Aap kya *likho?*", at: -4 }]} out="b5:sasta" size={190} top={262} />
      <Title lines={[{ t: "Sasta dikhna hai?", at: "b5:sasta" }, { t: "aakhir mein *9*", at: "b5:aakhir" }]} out="b5:khaas" size={166} />
      <Title lines={[{ t: "Khaas dikhna hai?", at: "b5:khaas" }, { t: "*round* number", at: "b5:round" }]} size={166} />
    </AbsoluteFill>
  );
};
const B6 = makeEnd({ title: [{ t: "Us *dost* ko bhejo", at: -5 }, { t: "jo ₹999 ko *₹900* bolta hai", at: "b6:₹999" }], friend: "c04/friend", name: "Kabir", thumb: "c04/thumb", reply: "₹900 hi toh hai yaar!" });

export const C04 = {
  id: "C04",
  ...makeCineReel({
    id: "c04", no: "04", timing: timing as unknown as Timing,
    scenes: { b1: { c: B1 }, b2: { c: B2, enter: "zoom" }, b3: { c: B3, enter: "whip" }, b4: { c: B4, enter: "zoom" }, b5: { c: B5, enter: "down" }, b6: { c: B6, enter: "zoom" } },
    hits: [
      { at: 0, scene: "b1", s: "c_paper", v: 0.3 }, { at: "b1:ek#2-2", s: "c_coin", v: 0.4 }, { at: "b1:dimaag-10", s: "c_hop", v: 0.18 }, { at: "b1:dimaag", s: "c_hop", v: 0.18 }, { at: "b1:phisal", s: "c_slip", v: 0.55 }, { at: "b1:phisal+21", s: "c_thud", v: 0.6 }, { at: "b1:phisal+24", s: "c_sparkle", v: 0.2 },
      { at: "b2:left-2", s: "swish", v: 0.26 }, { at: "b2:9", s: "ding", v: 0.26 }, { at: "b2:₹900-3", s: "pop", v: 0.34 }, { at: "b2:nahi-4", s: "c_nope", v: 0.3 },
      { at: "b3:teen-4", s: "pop", v: 0.24 }, { at: "b3:9+3", s: "c_land", v: 0.34 }, { at: "b3:9+7", s: "c_land", v: 0.34 }, { at: "b3:9+11", s: "c_land", v: 0.34 }, { at: "b3:teeno", s: "c_coin", v: 0.36 }, { at: "b3:teeno+7", s: "c_coin", v: 0.38 }, { at: "b3:teeno+14", s: "c_win", v: 0.4 },
      { at: "b4:seedha", s: "c_sparkle", v: 0.3 }, { at: "b4:₹5000", s: "c_bell", v: 0.24 }, { at: "b4:nahi-5", s: "error", v: 0.2 },
      { at: "b5:9+3", s: "c_land", v: 0.42 }, { at: "b5:9+5", s: "c_cash", v: 0.24 }, { at: "b5:round+5", s: "c_land", v: 0.42 }, { at: "b5:round+7", s: "c_bell", v: 0.24 },
      { at: "b6:bhejo-6", s: "c_send", v: 0.4 }, { at: "b6:bhejo+30", s: "c_msg", v: 0.34 }, { at: "b6:follow+13", s: "key", v: 0.5 }, { at: "b6:follow+15", s: "c_coins", v: 0.17 },
    ],
  }),
};
void Pill; void Stamp;
