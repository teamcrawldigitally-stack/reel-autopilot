import React from "react";
import { Chip } from "../../components/kit";
import { LINE } from "../../components/format";
import { MoneyRoom } from "../../components/sets";
import { Folk, Panel, ToonCover } from "../../components/toon";
import { C } from "../../theme";
import { Crowd } from "./scenes";

export const Case42Cover: React.FC = () => (
  <ToonCover tag="CASE #42" line1="₹50,000 ek influencer ko," line2="ya 20 creators?" color={C.violet} size1={66} size2={92} set={<MoneyRoom />}>
    <div style={{ position: "absolute", left: 70, top: 820 }}>
      <Panel style={{ width: 330, padding: "24px 0 20px", display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
        <Folk s={160} color={C.lavender} />
        <Chip size={34} bg={C.red} border={LINE}>
          ₹50,000
        </Chip>
      </Panel>
    </div>
    <div style={{ position: "absolute", left: 450, top: 800 }}>
      <Crowd from={-40} to={-20} s={66} />
    </div>
  </ToonCover>
);
