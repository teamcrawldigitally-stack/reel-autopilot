import React from "react";
import { Chip } from "../../components/kit";
import { LINE } from "../../components/format";
import { MoneyRoom } from "../../components/sets";
import { ToonCover } from "../../components/toon";
import { C } from "../../theme";
import { Crowd } from "../case42/scenes";
import { NewProduct } from "./scenes";

export const Case44Cover: React.FC = () => (
  <ToonCover tag="CASE #44" line1="Naya product launch," line2="purano ko bataya nahi" size1={82} size2={74} set={<MoneyRoom />}>
    <div style={{ position: "absolute", left: 80, top: 820 }}>
      <NewProduct w={200} />
    </div>
    <div style={{ position: "absolute", left: 420, top: 850 }}>
      <Crowd from={-40} to={-20} s={70} />
    </div>
    <div style={{ position: "absolute", left: 470, top: 1250 }}>
      <Chip size={34} bg={C.red} border={LINE}>
        1,000 CUSTOMERS · 0 MESSAGE
      </Chip>
    </div>
  </ToonCover>
);
