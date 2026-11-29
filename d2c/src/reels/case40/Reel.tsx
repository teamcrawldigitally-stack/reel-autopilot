import React from "react";
import { CartoonReel } from "../../components/toon";
import { S1Hook, S2Scared, S3Before, S4After, S5Fixes, S6Cta } from "./scenes";
import script from "./script.json";
import { T } from "./timeline";

const MAP: Record<string, React.FC<{ dur: number }>> = { s1: S1Hook, s2: S2Scared, s3: S3Before, s4: S4After, s5: S5Fixes, s6: S6Cta };

export const Case40Reel: React.FC = () => <CartoonReel tag={script.tag} ids={script.scenes.map((s) => s.id)} map={MAP} T={T} />;
