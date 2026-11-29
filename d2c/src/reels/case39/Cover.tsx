import React from "react";
import { Person, ROHIT } from "../../components/Cartoon";
import { Place } from "../../components/format";
import { MoneyRoom } from "../../components/sets";
import { ToonCover } from "../../components/toon";
import { GstTag } from "./scenes";

export const Case39Cover: React.FC = () => (
  <ToonCover tag="CASE #39" line1="₹499 mein becha," line2="₹76 GST ke the" size1={80} size2={90} set={<MoneyRoom />}>
    <div style={{ position: "absolute", left: 70, top: 830 }}>
      <GstTag p={1} w={380} />
    </div>
    <Place x={700} y={860} s={0.76} z={5}>
      <Person look={ROHIT} seed="r39c" track={[{ at: -100, pose: "shrug", mood: "shock" }]} />
    </Place>
  </ToonCover>
);
