import React from "react";
import { Composition, staticFile } from "remotion";
import { loadFont } from "@remotion/fonts";
import { Ep03Reel } from "./reels/ep03/Reel";
import { Ep03Cover } from "./reels/ep03/Cover";
import { totalFrames as ep03Frames } from "./reels/ep03/timeline";
import { EPISODES } from "./episodes";
import { EpisodeCover, EpisodeReel } from "./engine/Episode";
import { STORY01_FRAMES, Story01, Story01Cover } from "./story/Story01";
import { STORY01V_FRAMES, Story01V } from "./story/Story01V";
import { STORY02_FRAMES, Story02, Story02Cover } from "./story/Story02";
import { STORY03_FRAMES, Story03, Story03Cover } from "./story/Story03";
import { STORY04_FRAMES, Story04, Story04Cover } from "./story/Story04";
import { STORY05_FRAMES, Story05, Story05Cover } from "./story/Story05";
import { STORY06_FRAMES, Story06, Story06Cover } from "./story/Story06";
import { STORY07_FRAMES, Story07, Story07Cover } from "./story/Story07";
import { STORY08_FRAMES, Story08, Story08Cover } from "./story/Story08";
import { STORY09_FRAMES, Story09, Story09Cover } from "./story/Story09";
import { STORY10_FRAMES, Story10, Story10Cover } from "./story/Story10";
import { STORY11_FRAMES, Story11, Story11Cover } from "./story/Story11";
import { STORY12_FRAMES, Story12, Story12Cover } from "./story/Story12";
import { STORY13_FRAMES, Story13, Story13Cover } from "./story/Story13";
import { STORY14_FRAMES, Story14, Story14Cover } from "./story/Story14";
import { STORY15_FRAMES, Story15, Story15Cover } from "./story/Story15";
import { STORY16_FRAMES, Story16, Story16Cover } from "./story/Story16";
import { STORY17_FRAMES, Story17, Story17Cover } from "./story/Story17";
import { STORY18_FRAMES, Story18, Story18Cover } from "./story/Story18";
import { STORY19_FRAMES, Story19, Story19Cover } from "./story/Story19";
import { STORY20_FRAMES, Story20, Story20Cover } from "./story/Story20";
import { STORY21_FRAMES, Story21, Story21Cover } from "./story/Story21";
import { FLATSTORY16_FRAMES, FlatStory16, FlatStory16Cover } from "./flat/FlatStory16";
import { FLATSTORY23_FRAMES, FlatStory23, FlatStory23Cover } from "./flat/FlatStory23";
import { FLATSTORY24_FRAMES, FlatStory24, FlatStory24Cover } from "./flat/FlatStory24";
import { FLATSTORY25_FRAMES, FlatStory25, FlatStory25Cover } from "./flat/FlatStory25";
import { FLATSTORY26_FRAMES, FlatStory26, FlatStory26Cover } from "./flat/FlatStory26";
import { FLATSTORY27_FRAMES, FlatStory27, FlatStory27Cover } from "./flat/FlatStory27";
import { FLATSTORY28_FRAMES, FlatStory28, FlatStory28Cover } from "./flat/FlatStory28";
import { FLATSTORY44_FRAMES, FlatStory44, FlatStory44Cover } from "./flat/FlatStory44";
import { FILM45_FRAMES, Film45 } from "./film/Film45";
import { FLATSTORY43_FRAMES, FlatStory43, FlatStory43Cover } from "./flat/FlatStory43";
import { FLATSTORY42_FRAMES, FlatStory42, FlatStory42Cover } from "./flat/FlatStory42";
import { FLATSTORY41_FRAMES, FlatStory41, FlatStory41Cover } from "./flat/FlatStory41";
import { FLATSTORY40_FRAMES, FlatStory40, FlatStory40Cover } from "./flat/FlatStory40";
import { FLATSTORY39_FRAMES, FlatStory39, FlatStory39Cover } from "./flat/FlatStory39";
import { FLATSTORY38_FRAMES, FlatStory38, FlatStory38Cover } from "./flat/FlatStory38";
import { FLATSTORY37_FRAMES, FlatStory37, FlatStory37Cover } from "./flat/FlatStory37";
import { FLATSTORY36_FRAMES, FlatStory36, FlatStory36Cover } from "./flat/FlatStory36";
import { FLATSTORY35_FRAMES, FlatStory35, FlatStory35Cover } from "./flat/FlatStory35";
import { FLATSTORY34_FRAMES, FlatStory34, FlatStory34Cover } from "./flat/FlatStory34";
import { FLATSTORY33_FRAMES, FlatStory33, FlatStory33Cover } from "./flat/FlatStory33";
import { FLATSTORY32_FRAMES, FlatStory32, FlatStory32Cover } from "./flat/FlatStory32";
import { FLATSTORY31_FRAMES, FlatStory31, FlatStory31Cover } from "./flat/FlatStory31";
import { FLATSTORY30_FRAMES, FlatStory30, FlatStory30Cover } from "./flat/FlatStory30";
import { FLATSTORY29_FRAMES, FlatStory29, FlatStory29Cover } from "./flat/FlatStory29";
import { FLATSTORY22_FRAMES, FlatStory22, FlatStory22Cover } from "./flat/FlatStory22";

const fonts: [string, string, string][] = [
  ["Poppins", "Poppins-Regular.ttf", "400"],
  ["Poppins", "Poppins-Medium.ttf", "500"],
  ["Poppins", "Poppins-Bold.ttf", "700"],
  ["Inter", "Inter-Medium.otf", "500"],
  ["Inter", "Inter-Bold.otf", "700"],
  ["Inter", "Inter-ExtraBold.otf", "800"],
  ["Mukta", "Mukta-Deva-500.woff2", "500"],
  ["Mukta", "Mukta-Deva-700.woff2", "700"],
  ["Mukta", "Mukta-Deva-800.woff2", "800"],
  ["TiroSanskrit", "Tiro-Sanskrit-Deva.woff2", "400"],
  ["Anton", "Anton.woff2", "400"],
  ["Oswald", "Oswald-600.woff2", "600"],
  ["SpecialElite", "SpecialElite.woff2", "400"],
];
fonts.forEach(([family, file, weight]) => {
  loadFont({ family, url: staticFile(`fonts/${file}`), weight });
});

const V = { fps: 30, width: 1080, height: 1920 };
const F24 = { fps: 24, width: 1080, height: 1920 };

export const Root: React.FC = () => (
  <>
    <Composition id="Ep03" component={Ep03Reel} durationInFrames={ep03Frames} {...V} />
    <Composition id="Ep03Cover" component={Ep03Cover} durationInFrames={1} {...V} />
    <Composition id="Story01" component={Story01} durationInFrames={STORY01_FRAMES} {...V} />
    <Composition id="Story01Cover" component={Story01Cover} durationInFrames={1} {...V} />
    <Composition id="Story01V" component={Story01V} durationInFrames={STORY01V_FRAMES} {...V} />
    <Composition id="Story02" component={Story02} durationInFrames={STORY02_FRAMES} {...V} />
    <Composition id="Story02Cover" component={Story02Cover} durationInFrames={1} {...V} />
    <Composition id="Story03" component={Story03} durationInFrames={STORY03_FRAMES} {...V} />
    <Composition id="Story03Cover" component={Story03Cover} durationInFrames={1} {...V} />
    <Composition id="Story04" component={Story04} durationInFrames={STORY04_FRAMES} {...V} />
    <Composition id="Story04Cover" component={Story04Cover} durationInFrames={1} {...V} />
    <Composition id="Story05" component={Story05} durationInFrames={STORY05_FRAMES} {...V} />
    <Composition id="Story05Cover" component={Story05Cover} durationInFrames={1} {...V} />
    <Composition id="Story06" component={Story06} durationInFrames={STORY06_FRAMES} {...V} />
    <Composition id="Story06Cover" component={Story06Cover} durationInFrames={1} {...V} />
    <Composition id="Story07" component={Story07} durationInFrames={STORY07_FRAMES} {...V} />
    <Composition id="Story07Cover" component={Story07Cover} durationInFrames={1} {...V} />
    <Composition id="Story08" component={Story08} durationInFrames={STORY08_FRAMES} {...V} />
    <Composition id="Story08Cover" component={Story08Cover} durationInFrames={1} {...V} />
    <Composition id="Story09" component={Story09} durationInFrames={STORY09_FRAMES} {...V} />
    <Composition id="Story09Cover" component={Story09Cover} durationInFrames={1} {...V} />
    <Composition id="Story10" component={Story10} durationInFrames={STORY10_FRAMES} {...V} />
    <Composition id="Story10Cover" component={Story10Cover} durationInFrames={1} {...V} />
    <Composition id="Story11" component={Story11} durationInFrames={STORY11_FRAMES} {...V} />
    <Composition id="Story11Cover" component={Story11Cover} durationInFrames={1} {...V} />
    <Composition id="Story12" component={Story12} durationInFrames={STORY12_FRAMES} {...V} />
    <Composition id="Story12Cover" component={Story12Cover} durationInFrames={1} {...V} />
    <Composition id="Story13" component={Story13} durationInFrames={STORY13_FRAMES} {...V} />
    <Composition id="Story13Cover" component={Story13Cover} durationInFrames={1} {...V} />
    <Composition id="Story14" component={Story14} durationInFrames={STORY14_FRAMES} {...V} />
    <Composition id="Story14Cover" component={Story14Cover} durationInFrames={1} {...V} />
    <Composition id="Story15" component={Story15} durationInFrames={STORY15_FRAMES} {...V} />
    <Composition id="Story15Cover" component={Story15Cover} durationInFrames={1} {...V} />
    <Composition id="Story16" component={Story16} durationInFrames={STORY16_FRAMES} {...V} />
    <Composition id="Story16Cover" component={Story16Cover} durationInFrames={1} {...V} />
    <Composition id="Story17" component={Story17} durationInFrames={STORY17_FRAMES} {...V} />
    <Composition id="Story17Cover" component={Story17Cover} durationInFrames={1} {...V} />
    <Composition id="Story18" component={Story18} durationInFrames={STORY18_FRAMES} {...V} />
    <Composition id="Story18Cover" component={Story18Cover} durationInFrames={1} {...V} />
    <Composition id="Story19" component={Story19} durationInFrames={STORY19_FRAMES} {...V} />
    <Composition id="Story19Cover" component={Story19Cover} durationInFrames={1} {...V} />
    <Composition id="Story20" component={Story20} durationInFrames={STORY20_FRAMES} {...V} />
    <Composition id="Story20Cover" component={Story20Cover} durationInFrames={1} {...V} />
    <Composition id="Story21" component={Story21} durationInFrames={STORY21_FRAMES} {...V} />
    <Composition id="Story21Cover" component={Story21Cover} durationInFrames={1} {...V} />
    <Composition id="FlatStory16" component={FlatStory16} durationInFrames={FLATSTORY16_FRAMES} {...V} />
    <Composition id="FlatStory16Cover" component={FlatStory16Cover} durationInFrames={1} {...V} />
    <Composition id="FlatStory22" component={FlatStory22} durationInFrames={FLATSTORY22_FRAMES} {...V} />
    <Composition id="FlatStory22Cover" component={FlatStory22Cover} durationInFrames={1} {...V} />
    <Composition id="FlatStory29" component={FlatStory29} durationInFrames={FLATSTORY29_FRAMES} {...V} />
    <Composition id="FlatStory29Cover" component={FlatStory29Cover} durationInFrames={1} {...V} />
    <Composition id="FlatStory30" component={FlatStory30} durationInFrames={FLATSTORY30_FRAMES} {...V} />
    <Composition id="FlatStory30Cover" component={FlatStory30Cover} durationInFrames={1} {...V} />
    <Composition id="FlatStory31" component={FlatStory31} durationInFrames={FLATSTORY31_FRAMES} {...V} />
    <Composition id="FlatStory31Cover" component={FlatStory31Cover} durationInFrames={1} {...V} />
    <Composition id="FlatStory32" component={FlatStory32} durationInFrames={FLATSTORY32_FRAMES} {...V} />
    <Composition id="FlatStory32Cover" component={FlatStory32Cover} durationInFrames={1} {...V} />
    <Composition id="FlatStory33" component={FlatStory33} durationInFrames={FLATSTORY33_FRAMES} {...V} />
    <Composition id="FlatStory33Cover" component={FlatStory33Cover} durationInFrames={1} {...V} />
    <Composition id="FlatStory34" component={FlatStory34} durationInFrames={FLATSTORY34_FRAMES} {...V} />
    <Composition id="FlatStory34Cover" component={FlatStory34Cover} durationInFrames={1} {...V} />
    <Composition id="FlatStory35" component={FlatStory35} durationInFrames={FLATSTORY35_FRAMES} {...V} />
    <Composition id="FlatStory35Cover" component={FlatStory35Cover} durationInFrames={1} {...V} />
    <Composition id="FlatStory36" component={FlatStory36} durationInFrames={FLATSTORY36_FRAMES} {...V} />
    <Composition id="FlatStory36Cover" component={FlatStory36Cover} durationInFrames={1} {...V} />
    <Composition id="FlatStory37" component={FlatStory37} durationInFrames={FLATSTORY37_FRAMES} {...V} />
    <Composition id="FlatStory37Cover" component={FlatStory37Cover} durationInFrames={1} {...V} />
    <Composition id="FlatStory38" component={FlatStory38} durationInFrames={FLATSTORY38_FRAMES} {...V} />
    <Composition id="FlatStory38Cover" component={FlatStory38Cover} durationInFrames={1} {...V} />
    <Composition id="FlatStory39" component={FlatStory39} durationInFrames={FLATSTORY39_FRAMES} {...V} />
    <Composition id="FlatStory39Cover" component={FlatStory39Cover} durationInFrames={1} {...V} />
    <Composition id="FlatStory40" component={FlatStory40} durationInFrames={FLATSTORY40_FRAMES} {...V} />
    <Composition id="FlatStory40Cover" component={FlatStory40Cover} durationInFrames={1} {...V} />
    <Composition id="FlatStory41" component={FlatStory41} durationInFrames={FLATSTORY41_FRAMES} {...V} />
    <Composition id="FlatStory41Cover" component={FlatStory41Cover} durationInFrames={1} {...V} />
    <Composition id="FlatStory42" component={FlatStory42} durationInFrames={FLATSTORY42_FRAMES} {...V} />
    <Composition id="FlatStory42Cover" component={FlatStory42Cover} durationInFrames={1} {...V} />
    <Composition id="FlatStory43" component={FlatStory43} durationInFrames={FLATSTORY43_FRAMES} {...V} />
    <Composition id="FlatStory43Cover" component={FlatStory43Cover} durationInFrames={1} {...V} />
    <Composition id="FlatStory44" component={FlatStory44} durationInFrames={FLATSTORY44_FRAMES} {...V} />
    <Composition id="FlatStory44Cover" component={FlatStory44Cover} durationInFrames={1} {...V} />
    <Composition id="Film45" component={Film45} durationInFrames={FILM45_FRAMES} {...F24} />
    <Composition id="FlatStory28" component={FlatStory28} durationInFrames={FLATSTORY28_FRAMES} {...V} />
    <Composition id="FlatStory28Cover" component={FlatStory28Cover} durationInFrames={1} {...V} />
    <Composition id="FlatStory27" component={FlatStory27} durationInFrames={FLATSTORY27_FRAMES} {...V} />
    <Composition id="FlatStory27Cover" component={FlatStory27Cover} durationInFrames={1} {...V} />
    <Composition id="FlatStory26" component={FlatStory26} durationInFrames={FLATSTORY26_FRAMES} {...V} />
    <Composition id="FlatStory26Cover" component={FlatStory26Cover} durationInFrames={1} {...V} />
    <Composition id="FlatStory25" component={FlatStory25} durationInFrames={FLATSTORY25_FRAMES} {...V} />
    <Composition id="FlatStory25Cover" component={FlatStory25Cover} durationInFrames={1} {...V} />
    <Composition id="FlatStory24" component={FlatStory24} durationInFrames={FLATSTORY24_FRAMES} {...V} />
    <Composition id="FlatStory24Cover" component={FlatStory24Cover} durationInFrames={1} {...V} />
    <Composition id="FlatStory23" component={FlatStory23} durationInFrames={FLATSTORY23_FRAMES} {...V} />
    <Composition id="FlatStory23Cover" component={FlatStory23Cover} durationInFrames={1} {...V} />
    {EPISODES.map(({ id, ep, timing }) => {
      const name = id.charAt(0).toUpperCase() + id.slice(1);
      return (
        <React.Fragment key={id}>
          <Composition id={name} component={EpisodeReel} durationInFrames={Math.ceil(timing.total * 30)} defaultProps={{ ep, timing }} {...V} />
          <Composition id={`${name}Cover`} component={EpisodeCover} durationInFrames={1} defaultProps={{ ep, timing }} {...V} />
        </React.Fragment>
      );
    })}
  </>
);
