import React from "react";
import { CartoonReel } from "../../components/toon";
import { S1Hook, S2Diwali, S3Missed, S4Every, S5Fixes, S6Cta } from "./scenes";
import script from "./script.json";
import { T } from "./timeline";

const MAP: Record<string, React.FC<{ dur: number }>> = { s1: S1Hook, s2: S2Diwali, s3: S3Missed, s4: S4Every, s5: S5Fixes, s6: S6Cta };

export const Case45Reel: React.FC = () => <CartoonReel tag={script.tag} ids={script.scenes.map((s) => s.id)} map={MAP} T={T} />;
