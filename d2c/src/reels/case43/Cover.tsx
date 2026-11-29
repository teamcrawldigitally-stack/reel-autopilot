import React from "react";
import { Person, ROHIT } from "../../components/Cartoon";
import { Place } from "../../components/format";
import { MoneyRoom } from "../../components/sets";
import { SwapTags, ToonCover } from "../../components/toon";
import { C } from "../../theme";

export const Case43Cover: React.FC = () => (
  <ToonCover tag="CASE #43" line1="Supplier se 1 sawaal," line2="₹2.4 lakh bache" color={C.green} size1={78} size2={92} set={<MoneyRoom />}>
    <div style={{ position: "absolute", left: 50, top: 860 }}>
      <SwapTags from="₹120" to="₹100" toColor="#BDECC9" p={1} w={260} />
    </div>
    <Place x={720} y={1060} s={0.55} z={5}>
      <Person look={ROHIT} seed="r43c" track={[{ at: -100, pose: "cheer", mood: "grin" }]} />
    </Place>
  </ToonCover>
);
