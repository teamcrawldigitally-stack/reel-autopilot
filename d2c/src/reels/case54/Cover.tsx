import React from "react";
import { MoneyRoom } from "../../components/sets";
import { Arrow, ToonCover } from "../../components/toon";
import { C } from "../../theme";
import { ProductCard } from "./scenes";

export const Case54Cover: React.FC = () => (
  <ToonCover tag="CASE #54" line1="Sirf naam badla," line2="sale 3 guna" color={C.green} size1={88} size2={104} set={<MoneyRoom />}>
    <div style={{ position: "absolute", left: 60, top: 820, display: "flex", alignItems: "center", gap: 14 }}>
      <ProductCard name="RX-15" w={360} dim />
      <Arrow w={100} />
      <ProductCard name="Dark Spot Serum" w={380} />
    </div>
  </ToonCover>
);
