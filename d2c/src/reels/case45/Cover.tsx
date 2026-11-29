import React from "react";
import { MoneyRoom } from "../../components/sets";
import { ToonCover } from "../../components/toon";
import { YearGrid } from "./scenes";

export const Case45Cover: React.FC = () => (
  <ToonCover tag="CASE #45" line1="Saal mein 8 bade mauke," line2="calendar mein hain?" size1={76} size2={84} set={<MoneyRoom />}>
    <div style={{ position: "absolute", left: 70, top: 820 }}>
      <YearGrid show={() => -100} />
    </div>
  </ToonCover>
);
