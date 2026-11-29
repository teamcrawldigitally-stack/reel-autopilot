import React from "react";
import { Person, ROHIT } from "../../components/Cartoon";
import { Place } from "../../components/format";
import { MoneyRoom } from "../../components/sets";
import { ToonCover } from "../../components/toon";
import { C } from "../../theme";
import { HikeTags } from "./scenes";

export const Case40Cover: React.FC = () => (
  <ToonCover tag="CASE #40" line1="Customer kam aaye," line2="profit zyada hua" color={C.green} size1={80} size2={90} set={<MoneyRoom />}>
    <div style={{ position: "absolute", left: 50, top: 860 }}>
      <HikeTags p={1} w={250} />
    </div>
    <Place x={700} y={1000} s={0.6} z={5}>
      <Person look={ROHIT} seed="r40c" track={[{ at: -100, pose: "cheer", mood: "grin" }]} />
    </Place>
  </ToonCover>
);
