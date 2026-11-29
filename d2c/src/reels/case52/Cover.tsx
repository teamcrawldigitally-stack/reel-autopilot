import React from "react";
import { Person, ROHIT } from "../../components/Cartoon";
import { Place } from "../../components/format";
import { MoneyRoom } from "../../components/sets";
import { ToonCover } from "../../components/toon";
import { Locked } from "./scenes";

export const Case52Cover: React.FC = () => (
  <ToonCover tag="CASE #52" line1="Ek subah account band," line2="₹3 lakh ki sale zero" size1={78} size2={82} set={<MoneyRoom />}>
    <div style={{ position: "absolute", left: 90, top: 800 }}>
      <Locked w={340} h={540} />
    </div>
    <Place x={680} y={880} s={0.72} z={5}>
      <Person look={ROHIT} seed="r52c" track={[{ at: -100, pose: "shrug", mood: "shock" }]} />
    </Place>
  </ToonCover>
);
