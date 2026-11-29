import React from "react";
import { MoneyRoom } from "../../components/sets";
import { ToonCover } from "../../components/toon";
import { WhereBar } from "./scenes";

export const Case53Cover: React.FC = () => (
  <ToonCover tag="CASE #53" line1="₹10 lakh ki sale," line2="haath mein ₹40,000" size1={88} size2={82} set={<MoneyRoom />}>
    <div style={{ position: "absolute", left: 70, top: 800 }}>
      <WhereBar at={-40} w={920} />
    </div>
  </ToonCover>
);
