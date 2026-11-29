import React from "react";
import { Person, ROHIT } from "../../components/Cartoon";
import { Place } from "../../components/format";
import { MoneyRoom } from "../../components/sets";
import { ToonCover } from "../../components/toon";
import { C } from "../../theme";
import { Squashed } from "./scenes";

export const Case50Cover: React.FC = () => (
  <ToonCover tag="CASE #50" line1="Apna hi product mangaya," line2="sach pata chala" color={C.violet} size1={70} size2={90} set={<MoneyRoom />}>
    <div style={{ position: "absolute", left: 90, top: 940 }}>
      <Squashed w={320} />
    </div>
    <Place x={680} y={860} s={0.74} z={5}>
      <Person look={ROHIT} seed="r50c" track={[{ at: -100, pose: "shrug", mood: "shock" }]} />
    </Place>
  </ToonCover>
);
