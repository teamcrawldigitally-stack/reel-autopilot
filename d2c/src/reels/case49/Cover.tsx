import React from "react";
import { LINE } from "../../components/format";
import { MoneyRoom } from "../../components/sets";
import { Panel, ToonCover, big } from "../../components/toon";
import { C } from "../../theme";
import { ReviewCard } from "./scenes";

export const Case49Cover: React.FC = () => (
  <ToonCover tag="CASE #49" line1="1 star review se," line2="20 naye order" color={C.green} size1={84} size2={96} set={<MoneyRoom />}>
    <div style={{ position: "absolute", left: 70, top: 830, transform: "rotate(-3deg)" }}>
      <ReviewCard stars={1} text="Packing bekaar!" w={560} color={C.red} />
    </div>
    <div style={{ position: "absolute", left: 600, top: 1180 }}>
      <Panel bg={C.green} style={{ padding: "18px 30px 10px", border: `6px solid ${LINE}` }}>
        <div style={big(80, C.white)}>+20 order</div>
      </Panel>
    </div>
  </ToonCover>
);
