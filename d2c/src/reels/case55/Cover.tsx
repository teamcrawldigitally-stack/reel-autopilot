import React from "react";
import { LINE } from "../../components/format";
import { Chip } from "../../components/kit";
import { MoneyRoom } from "../../components/sets";
import { ToonCover } from "../../components/toon";
import { C } from "../../theme";
import { Note, Travel } from "./scenes";

export const Case55Cover: React.FC = () => (
  <ToonCover tag="CASE #55" line1="1 shikayat padhi," line2="best seller mila" color={C.green} size1={90} size2={92} set={<MoneyRoom />}>
    <div style={{ position: "absolute", left: 60, top: 850, transform: "rotate(-3deg)" }}>
      <Note text={<>Bottle bahut badi, <span style={{ color: C.red }}>bag mein nahi jaati</span></>} w={500} />
    </div>
    <div style={{ position: "absolute", left: 720, top: 930, display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
      <Travel w={150} />
      <Chip size={30} bg={C.green} border={LINE}>
        BEST SELLER
      </Chip>
    </div>
  </ToonCover>
);
