import React from "react";
import { Person, ROHIT } from "../../components/Cartoon";
import { LINE, Place } from "../../components/format";
import { Chip } from "../../components/kit";
import { MoneyRoom } from "../../components/sets";
import { Carton, Panel, ToonCover } from "../../components/toon";
import { C } from "../../theme";
import { Factory } from "./scenes";

export const Case46Cover: React.FC = () => (
  <ToonCover tag="CASE #46" line1="Factory: 5,000 banao," line2="chahiye sirf 500" size1={78} size2={88} set={<MoneyRoom />}>
    <div style={{ position: "absolute", left: 60, top: 820 }}>
      <Panel style={{ padding: "18px 20px 16px", display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
        <Factory w={240} />
        <Chip size={30} bg={C.red} border={LINE}>
          MIN. 5,000 PIECE
        </Chip>
      </Panel>
    </div>
    <div style={{ position: "absolute", left: 400, top: 1130 }}>
      <Carton w={160} label="500" />
    </div>
    <Place x={700} y={960} s={0.66} z={5}>
      <Person look={ROHIT} seed="r46c" track={[{ at: -100, pose: "shrug", mood: "shock" }]} />
    </Place>
  </ToonCover>
);
