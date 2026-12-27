// Separate, small Remotion entry for the clay-cinema reels (npx remotion … src/cine/index.tsx C01).
import React from "react";
import { Composition, registerRoot, staticFile } from "remotion";
import { loadFont } from "@remotion/fonts";
import { REELS } from "./reels";
import { NewsReel } from "./News";
import { flashFrames, FlashProps } from "../flash/Flash";
import flashDefault from "../flash/default.json";

const fonts: [string, string, string][] = [["AntonRupee", "AntonRupee.woff2", "400"], ["Poppins", "Poppins-Medium.ttf", "500"], ["Poppins", "Poppins-Bold.ttf", "700"]];
fonts.forEach(([family, file, weight]) => { loadFont({ family, url: staticFile(`fonts/${file}`), weight }); });

const Root: React.FC = () => (
  <>
    {REELS.map(({ id, Reel, totalFrames }) => <Composition key={id} id={id} component={Reel} durationInFrames={totalFrames} fps={30} width={1080} height={1920} />)}
    <Composition id="News" component={NewsReel} durationInFrames={300} fps={30} width={1080} height={1920} defaultProps={flashDefault as unknown as FlashProps} calculateMetadata={({ props }) => ({ durationInFrames: flashFrames(props as FlashProps) })} />
  </>
);
registerRoot(Root);
