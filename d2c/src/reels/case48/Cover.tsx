import React from "react";
import { Person, ROHIT } from "../../components/Cartoon";
import { Place } from "../../components/format";
import { MoneyRoom } from "../../components/sets";
import { ToonCover } from "../../components/toon";
import { C } from "../../theme";
import { Compare } from "./scenes";

export const Case48Cover: React.FC = () => (
  <ToonCover tag="CASE #48" line1="Orders double," line2="profit aadha?" size1={92} size2={100} set={<MoneyRoom />}>
    <div style={{ position: "absolute", left: 60, top: 820, display: "flex", flexDirection: "column", gap: 26 }}>
      <Compare label="ORDERS" from="100" to="200" up color={C.green} w={580} />
      <Compare label="PROFIT" from="₹40k" to="₹20k" up={false} color={C.red} w={580} />
    </div>
    <Place x={700} y={900} s={0.68} z={5}>
      <Person look={ROHIT} seed="r48c" track={[{ at: -100, pose: "shrug", mood: "shock" }]} />
    </Place>
  </ToonCover>
);
