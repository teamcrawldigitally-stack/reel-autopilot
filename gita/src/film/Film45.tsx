// Story 45 — "Eight signs of fear" (Gita 1.29–30). First reel in the film look: real moving clips, people speak Hindi on camera.
// All times are seconds in the reel; shots, voice and sign times live in reels/story45.json (shared with scripts/film_mix.py).
import React from "react";
import { AbsoluteFill } from "remotion";
import data from "./reels/story45.json";
import { Ask, FilmFinish, GOLD, On, Quote, Shade, Shots, Sign, Tag, TagShade, Title, Verse, s2f, type Shot } from "./kit";

export const FILM45_FRAMES = s2f(data.total);
const H = data.hits;
const M = data.marks;
const V = Object.fromEntries(data.voice.map((v) => [v.id, v.at])) as Record<string, number>;
const SIGNS = ["ढीले अंग", "सूखा मुँह", "काँपता शरीर", "खड़े रोंगटे", "छूटता धनुष", "जलती त्वचा", "लड़खड़ाते पैर", "घूमता मन"];
const S1 = 4.15, S3 = 11.5;

export const Film45: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Shots shots={data.shots as unknown as Shot[]} />
    <FilmFinish />

    {/* hook */}
    <On at={0} out={S1} name="title">
      <Shade len={S1} top={0.42} hTop={900} />
      <Title len={S1} lines={[{ t: "8 signs" }, { t: "of fear." }]} size={196} top={232} instant />
    </On>
    <On at={0.35} out={S1}>
      <Title len={S1 - 0.35} lines={[{ t: "Arjuna had all 8.", c: GOLD }]} size={112} top={668} />
    </On>

    {/* where it is written + the verse */}
    <On at={S1 + 0.1} out={V.sa}>
      <Shade len={V.sa - S1 - 0.1} top={0.5} hTop={760} />
      <Title len={V.sa - S1 - 0.1} lines={[{ t: "It is written in" }, { t: "Gita, chapter 1.", c: GOLD }]} size={122} />
    </On>
    <On at={V.sa} out={S3}>
      <Shade len={S3 - V.sa} top={0} bottom={0.75} hBottom={900} />
      <Verse len={S3 - V.sa} lines={[{ t: "सीदन्ति मम गात्राणि", at: 0.05 }, { t: "मुखं च परिशुष्यति", at: 2.05 }]} refx="भगवद् गीता 1.29" y={1356} size={100} />
    </On>

    {/* Arjuna counts the signs himself */}
    <On at={H[0] - 0.2} out={M.s3end}><Shade len={M.s3end - H[0] + 0.2} top={0} bottom={0.7} hBottom={880} /></On>
    <On at={M.s3end} out={M.s4end}><Shade len={M.s4end - M.s3end} top={0} bottom={0.7} hBottom={880} /></On>
    {SIGNS.map((t, i) => {
      const a = H[i];
      const b = i === 3 ? M.s3end : i === 7 ? M.s4end : H[i + 1];
      return (
        <On key={i} at={a} out={b} name={`sign${i + 1}`}>
          <Sign n={i + 1} of={8} text={t} len={b - a} />
        </On>
      );
    })}

    {/* Krishna answers */}
    <On at={M.s5 + 0.25} out={V.right - 0.05}>
      <Shade len={V.right - M.s5 - 0.3} top={0} bottom={0.65} hBottom={820} />
      <Quote len={V.right - M.s5 - 0.3} text="उठो, पार्थ।" refx="भगवद् गीता 2.3" y={1330} size={150} />
    </On>
    <On at={V.right} out={V.told}>
      <Shade len={V.told - V.right} top={0} bottom={0.75} hBottom={920} />
      <Title len={V.told - V.right} lines={[{ t: "Arjuna did" }, { t: "one thing right.", c: GOLD }]} size={128} top={1300} />
    </On>
    <On at={V.told} out={M.s5b}>
      <Shade len={M.s5b - V.told} top={0} bottom={0.75} hBottom={920} />
      <Title len={M.s5b - V.told} lines={[{ t: "He didn’t hide it." }, { t: "He told a friend.", c: GOLD }]} size={122} top={1306} />
    </On>
    <On at={V.gita + 0.05} out={M.s6a}>
      <Shade len={M.s6a - V.gita - 0.05} top={0.4} hTop={760} />
      <Title len={M.s6a - V.gita - 0.05} lines={[{ t: "That talk" }, { t: "became the Gita.", c: GOLD }]} size={136} />
    </On>

    {/* today: one friend tells another */}
    <On at={M.tip} out={M.s6c}>
      <Shade len={M.s6c - M.tip} top={0.5} hTop={760} />
      <Title len={M.s6c - M.tip} lines={[{ t: "Feeling it too?" }, { t: "Tell one person.", c: GOLD }]} size={128} />
    </On>

    {/* share, comment, next, follow */}
    <On at={V.share} out={M.next}><Shade len={M.next - V.share} top={0} bottom={0.78} hBottom={980} /></On>
    <On at={V.share} out={V.comment}><Ask len={V.comment - V.share} kicker="Send this to" text={"जो अंदर ही अंदर\nघबराता है"} y={1270} /></On>
    <On at={V.comment} out={M.next}><Ask len={M.next - V.comment} kicker="Comment" text={"“मैं अकेला नहीं हूँ”"} y={1330} gold /></On>
    <On at={M.next} out={data.total}><Shade len={data.total - M.next + 0.5} top={0} bottom={0.7} hBottom={900} /></On>
    <On at={M.next} out={V.follow}><Ask len={V.follow - M.next} kicker="Tomorrow" text={"दीये की लौ का राज़"} y={1330} /></On>
    <On at={V.follow} out={data.total + 0.4}><Ask len={data.total - V.follow + 0.6} kicker="Follow" text={"@gita.shlok.series"} y={1350} gold size={88} /></On>

    <TagShade />
    <Tag n="STORY 45" />
  </AbsoluteFill>
);
