import React from "react";
import { Person, PRIYA } from "../../components/Cartoon";
import { Place } from "../../components/format";
import { MoneyRoom } from "../../components/sets";
import { ChatLine, ChatScreen, Stopwatch, ToonCover, ToonPhone } from "../../components/toon";
import { C } from "../../theme";

export const Case41Cover: React.FC = () => (
  <ToonCover tag="CASE #41" line1="DM ka jawab 3 ghante baad," line2="order gaya" size1={66} size2={96} set={<MoneyRoom />}>
    <div style={{ position: "absolute", left: 90, top: 760 }}>
      <ToonPhone w={380} h={620}>
        <ChatScreen title="priya.k" color={C.lavender}>
          <ChatLine at={-10}>Hi, price?</ChatLine>
          <ChatLine at={-10}>COD hai?</ChatLine>
        </ChatScreen>
      </ToonPhone>
    </div>
    <div style={{ position: "absolute", left: 560, top: 780 }}>
      <Stopwatch p={0.75} s={240} label="3 hr" />
    </div>
    <Place x={600} y={1080} s={0.55} z={5}>
      <Person look={PRIYA} seed="p41c" track={[{ at: -100, pose: "shrug", mood: "sad" }]} />
    </Place>
  </ToonCover>
);
