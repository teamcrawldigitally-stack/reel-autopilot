import React from "react";
import { Person, ROHIT } from "../../components/Cartoon";
import { LINE, Place } from "../../components/format";
import { Chip } from "../../components/kit";
import { MoneyRoom } from "../../components/sets";
import { ToonCover } from "../../components/toon";
import { C } from "../../theme";
import { StockPile } from "./scenes";

export const Case47Cover: React.FC = () => (
  <ToonCover tag="CASE #47" line1="₹2 lakh ka maal pada," line2="aise nikaalo" color={C.green} size1={82} size2={96} set={<MoneyRoom />}>
    <div style={{ position: "absolute", left: 70, top: 800 }}>
      <StockPile n={12} cols={4} w={125} />
    </div>
    <div style={{ position: "absolute", left: 80, top: 1250 }}>
      <Chip size={34} bg={C.red} border={LINE}>
        GODOWN · ₹2,00,000
      </Chip>
    </div>
    <Place x={700} y={900} s={0.68} z={5}>
      <Person look={ROHIT} seed="r47c" track={[{ at: -100, pose: "megaphone", mood: "shout" }]} />
    </Place>
  </ToonCover>
);
