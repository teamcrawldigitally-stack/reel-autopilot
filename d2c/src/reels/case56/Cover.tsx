import React from "react";
import { Person, ROHIT } from "../../components/Cartoon";
import { Place } from "../../components/format";
import { MoneyRoom } from "../../components/sets";
import { ToonCover } from "../../components/toon";
import { ProductPage } from "./scenes";

export const Case56Cover: React.FC = () => (
  <ToonCover tag="CASE #56" line1="“No return” likha tha," line2="koi khareed nahi raha" size1={80} size2={76} set={<MoneyRoom />}>
    <div style={{ position: "absolute", left: 90, top: 800 }}>
      <ProductPage w={360} h={560} />
    </div>
    <Place x={680} y={880} s={0.72} z={5}>
      <Person look={ROHIT} seed="r56c" track={[{ at: -100, pose: "shrug", mood: "sad" }]} />
    </Place>
  </ToonCover>
);
