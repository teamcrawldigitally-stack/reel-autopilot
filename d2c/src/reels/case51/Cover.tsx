import React from "react";
import { Person, PRIYA } from "../../components/Cartoon";
import { Place } from "../../components/format";
import { MoneyRoom } from "../../components/sets";
import { ToonCover } from "../../components/toon";
import { C } from "../../theme";
import { Ten } from "./scenes";

export const Case51Cover: React.FC = () => (
  <ToonCover tag="CASE #51" line1="1 customer, 10 naye," line2="ad ka kharcha ₹0" color={C.green} size1={82} size2={88} set={<MoneyRoom />}>
    <div style={{ position: "absolute", left: 420, top: 880 }}>
      <Ten from={-40} to={-20} s={84} />
    </div>
    <Place x={80} y={880} s={0.72} z={5}>
      <Person look={PRIYA} seed="p51c" track={[{ at: -100, pose: "wave", mood: "happy" }]} />
    </Place>
  </ToonCover>
);
