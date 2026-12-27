import React from "react";
import { Composition, staticFile } from "remotion";
import { loadFont } from "@remotion/fonts";
import { FlashProps, flashFrames } from "./flash/Flash";
import { NewsReel } from "./cine/News"; // clay-cinema look for the daily reels, from 28 Dec 2026 (the old look is FlashReel in ./flash/Flash)
import flashDefault from "./flash/default.json";
import { Case01Cover } from "./reels/case01/Cover";
import { Case01Reel } from "./reels/case01/Reel";
import { totalFrames as case01Frames } from "./reels/case01/timeline";
import { News01Cover } from "./reels/news01/Cover";
import { DoctorTest } from "./test/DoctorTest";
import { CastTest } from "./test/CastTest";
import { Case03Reel } from "./reels/case03/Reel";
import { Case03Cover } from "./reels/case03/Cover";
import { totalFrames as case03Frames } from "./reels/case03/timeline";
import { Case02Reel } from "./reels/case02/Reel";
import { Case02Cover } from "./reels/case02/Cover";
import { totalFrames as case02Frames } from "./reels/case02/timeline";
import { Case04Reel } from "./reels/case04/Reel";
import { Case04Cover } from "./reels/case04/Cover";
import { totalFrames as case04Frames } from "./reels/case04/timeline";
import { Case05Reel } from "./reels/case05/Reel";
import { Case05Cover } from "./reels/case05/Cover";
import { totalFrames as case05Frames } from "./reels/case05/timeline";
import { Case07Reel } from "./reels/case07/Reel";
import { Case07Cover } from "./reels/case07/Cover";
import { totalFrames as case07Frames } from "./reels/case07/timeline";
import { Case09Reel } from "./reels/case09/Reel";
import { Case09Cover } from "./reels/case09/Cover";
import { totalFrames as case09Frames } from "./reels/case09/timeline";
import { Case10Reel } from "./reels/case10/Reel";
import { Case10Cover } from "./reels/case10/Cover";
import { totalFrames as case10Frames } from "./reels/case10/timeline";
import { Case12Reel } from "./reels/case12/Reel";
import { Case12Cover } from "./reels/case12/Cover";
import { totalFrames as case12Frames } from "./reels/case12/timeline";
import { Case14Reel } from "./reels/case14/Reel";
import { Case14Cover } from "./reels/case14/Cover";
import { totalFrames as case14Frames } from "./reels/case14/timeline";
import { Case15Reel } from "./reels/case15/Reel";
import { Case15Cover } from "./reels/case15/Cover";
import { totalFrames as case15Frames } from "./reels/case15/timeline";
import { Case16Reel } from "./reels/case16/Reel";
import { Case16Cover } from "./reels/case16/Cover";
import { totalFrames as case16Frames } from "./reels/case16/timeline";
import { Case17Reel } from "./reels/case17/Reel";
import { Case17Cover } from "./reels/case17/Cover";
import { totalFrames as case17Frames } from "./reels/case17/timeline";
import { Case18Reel } from "./reels/case18/Reel";
import { Case18Cover } from "./reels/case18/Cover";
import { totalFrames as case18Frames } from "./reels/case18/timeline";
import { Case19Reel } from "./reels/case19/Reel";
import { Case19Cover } from "./reels/case19/Cover";
import { totalFrames as case19Frames } from "./reels/case19/timeline";
import { Case20Reel } from "./reels/case20/Reel";
import { Case20Cover } from "./reels/case20/Cover";
import { totalFrames as case20Frames } from "./reels/case20/timeline";
import { Case21Reel } from "./reels/case21/Reel";
import { Case21Cover } from "./reels/case21/Cover";
import { totalFrames as case21Frames } from "./reels/case21/timeline";
import { Case22Reel } from "./reels/case22/Reel";
import { Case22Cover } from "./reels/case22/Cover";
import { totalFrames as case22Frames } from "./reels/case22/timeline";
import { Case23Reel } from "./reels/case23/Reel";
import { Case23Cover } from "./reels/case23/Cover";
import { totalFrames as case23Frames } from "./reels/case23/timeline";
import { Case24Reel } from "./reels/case24/Reel";
import { Case24Cover } from "./reels/case24/Cover";
import { totalFrames as case24Frames } from "./reels/case24/timeline";
import { Case25Reel } from "./reels/case25/Reel";
import { Case25Cover } from "./reels/case25/Cover";
import { totalFrames as case25Frames } from "./reels/case25/timeline";
import { Case26Reel } from "./reels/case26/Reel";
import { Case26Cover } from "./reels/case26/Cover";
import { totalFrames as case26Frames } from "./reels/case26/timeline";
import { Case27Reel } from "./reels/case27/Reel";
import { Case27Cover } from "./reels/case27/Cover";
import { totalFrames as case27Frames } from "./reels/case27/timeline";
import { Case28Reel } from "./reels/case28/Reel";
import { Case28Cover } from "./reels/case28/Cover";
import { totalFrames as case28Frames } from "./reels/case28/timeline";
import { Case29Reel } from "./reels/case29/Reel";
import { Case29Cover } from "./reels/case29/Cover";
import { totalFrames as case29Frames } from "./reels/case29/timeline";
import { Case30Reel } from "./reels/case30/Reel";
import { Case30Cover } from "./reels/case30/Cover";
import { totalFrames as case30Frames } from "./reels/case30/timeline";
import { Case31Reel } from "./reels/case31/Reel";
import { Case31Cover } from "./reels/case31/Cover";
import { totalFrames as case31Frames } from "./reels/case31/timeline";
import { Case32Reel } from "./reels/case32/Reel";
import { Case32Cover } from "./reels/case32/Cover";
import { totalFrames as case32Frames } from "./reels/case32/timeline";
import { Case33Reel } from "./reels/case33/Reel";
import { Case33Cover } from "./reels/case33/Cover";
import { totalFrames as case33Frames } from "./reels/case33/timeline";
import { Case37Reel } from "./reels/case37/Reel";
import { Case37Cover } from "./reels/case37/Cover";
import { totalFrames as case37Frames } from "./reels/case37/timeline";
import { Case38Reel } from "./reels/case38/Reel";
import { Case38Cover } from "./reels/case38/Cover";
import { totalFrames as case38Frames } from "./reels/case38/timeline";
import { Case56Reel } from "./reels/case56/Reel";
import { Case56Cover } from "./reels/case56/Cover";
import { totalFrames as case56Frames } from "./reels/case56/timeline";
import { Case55Reel } from "./reels/case55/Reel";
import { Case55Cover } from "./reels/case55/Cover";
import { totalFrames as case55Frames } from "./reels/case55/timeline";
import { Case54Reel } from "./reels/case54/Reel";
import { Case54Cover } from "./reels/case54/Cover";
import { totalFrames as case54Frames } from "./reels/case54/timeline";
import { Case53Reel } from "./reels/case53/Reel";
import { Case53Cover } from "./reels/case53/Cover";
import { totalFrames as case53Frames } from "./reels/case53/timeline";
import { Case52Reel } from "./reels/case52/Reel";
import { Case52Cover } from "./reels/case52/Cover";
import { totalFrames as case52Frames } from "./reels/case52/timeline";
import { Case51Reel } from "./reels/case51/Reel";
import { Case51Cover } from "./reels/case51/Cover";
import { totalFrames as case51Frames } from "./reels/case51/timeline";
import { Case50Reel } from "./reels/case50/Reel";
import { Case50Cover } from "./reels/case50/Cover";
import { totalFrames as case50Frames } from "./reels/case50/timeline";
import { Case49Reel } from "./reels/case49/Reel";
import { Case49Cover } from "./reels/case49/Cover";
import { totalFrames as case49Frames } from "./reels/case49/timeline";
import { Case48Reel } from "./reels/case48/Reel";
import { Case48Cover } from "./reels/case48/Cover";
import { totalFrames as case48Frames } from "./reels/case48/timeline";
import { Case47Reel } from "./reels/case47/Reel";
import { Case47Cover } from "./reels/case47/Cover";
import { totalFrames as case47Frames } from "./reels/case47/timeline";
import { Case46Reel } from "./reels/case46/Reel";
import { Case46Cover } from "./reels/case46/Cover";
import { totalFrames as case46Frames } from "./reels/case46/timeline";
import { Case45Reel } from "./reels/case45/Reel";
import { Case45Cover } from "./reels/case45/Cover";
import { totalFrames as case45Frames } from "./reels/case45/timeline";
import { Case44Reel } from "./reels/case44/Reel";
import { Case44Cover } from "./reels/case44/Cover";
import { totalFrames as case44Frames } from "./reels/case44/timeline";
import { Case43Reel } from "./reels/case43/Reel";
import { Case43Cover } from "./reels/case43/Cover";
import { totalFrames as case43Frames } from "./reels/case43/timeline";
import { Case42Reel } from "./reels/case42/Reel";
import { Case42Cover } from "./reels/case42/Cover";
import { totalFrames as case42Frames } from "./reels/case42/timeline";
import { Case41Reel } from "./reels/case41/Reel";
import { Case41Cover } from "./reels/case41/Cover";
import { totalFrames as case41Frames } from "./reels/case41/timeline";
import { Case40Reel } from "./reels/case40/Reel";
import { Case40Cover } from "./reels/case40/Cover";
import { totalFrames as case40Frames } from "./reels/case40/timeline";
import { Case39Reel } from "./reels/case39/Reel";
import { Case39Cover } from "./reels/case39/Cover";
import { totalFrames as case39Frames } from "./reels/case39/timeline";
import { Case34Reel } from "./reels/case34/Reel";
import { Case34Cover } from "./reels/case34/Cover";
import { totalFrames as case34Frames } from "./reels/case34/timeline";
import { Case35Reel } from "./reels/case35/Reel";
import { Case35Cover } from "./reels/case35/Cover";
import { totalFrames as case35Frames } from "./reels/case35/timeline";
import { Case36Reel } from "./reels/case36/Reel";
import { Case36Cover } from "./reels/case36/Cover";
import { totalFrames as case36Frames } from "./reels/case36/timeline";
import { News01Reel } from "./reels/news01/Reel";
import { totalFrames as news01Frames } from "./reels/news01/timeline";

const fonts: [string, string, string][] = [
  ["Poppins", "Poppins-Regular.ttf", "400"],
  ["Poppins", "Poppins-Medium.ttf", "500"],
  ["Poppins", "Poppins-Bold.ttf", "700"],
  ["Inter", "Inter-Medium.otf", "500"],
  ["Inter", "Inter-SemiBold.otf", "600"],
  ["Inter", "Inter-Bold.otf", "700"],
  ["Inter", "Inter-ExtraBold.otf", "800"],
  ["Inter", "Inter-Black.otf", "900"],
  ["AntonRupee", "AntonRupee.woff2", "400"],
];
fonts.forEach(([family, file, weight]) => {
  loadFont({ family, url: staticFile(`fonts/${file}`), weight });
});

const V = { fps: 30, width: 1080, height: 1920 };

export const Root: React.FC = () => (
  <>
    <Composition id="News01" component={News01Reel} durationInFrames={news01Frames} {...V} />
    <Composition id="News01Cover" component={News01Cover} durationInFrames={1} {...V} />
    <Composition id="Case01" component={Case01Reel} durationInFrames={case01Frames} {...V} />
    <Composition id="Case01Cover" component={Case01Cover} durationInFrames={1} {...V} />
    <Composition id="Case02" component={Case02Reel} durationInFrames={case02Frames} {...V} />
    <Composition id="Case02Cover" component={Case02Cover} durationInFrames={1} {...V} />
    <Composition id="Case03" component={Case03Reel} durationInFrames={case03Frames} {...V} />
    <Composition id="Case03Cover" component={Case03Cover} durationInFrames={1} {...V} />
    <Composition id="Case04" component={Case04Reel} durationInFrames={case04Frames} {...V} />
    <Composition id="Case04Cover" component={Case04Cover} durationInFrames={1} {...V} />
    <Composition id="Case05" component={Case05Reel} durationInFrames={case05Frames} {...V} />
    <Composition id="Case05Cover" component={Case05Cover} durationInFrames={1} {...V} />
    <Composition id="Case07" component={Case07Reel} durationInFrames={case07Frames} {...V} />
    <Composition id="Case07Cover" component={Case07Cover} durationInFrames={1} {...V} />
    <Composition id="Case09" component={Case09Reel} durationInFrames={case09Frames} {...V} />
    <Composition id="Case09Cover" component={Case09Cover} durationInFrames={1} {...V} />
    <Composition id="Case10" component={Case10Reel} durationInFrames={case10Frames} {...V} />
    <Composition id="Case10Cover" component={Case10Cover} durationInFrames={1} {...V} />
    <Composition id="Case12" component={Case12Reel} durationInFrames={case12Frames} {...V} />
    <Composition id="Case12Cover" component={Case12Cover} durationInFrames={1} {...V} />
    <Composition id="Case14" component={Case14Reel} durationInFrames={case14Frames} {...V} />
    <Composition id="Case14Cover" component={Case14Cover} durationInFrames={1} {...V} />
    <Composition id="Case15" component={Case15Reel} durationInFrames={case15Frames} {...V} />
    <Composition id="Case15Cover" component={Case15Cover} durationInFrames={1} {...V} />
    <Composition id="Case16" component={Case16Reel} durationInFrames={case16Frames} {...V} />
    <Composition id="Case16Cover" component={Case16Cover} durationInFrames={1} {...V} />
    <Composition id="Case17" component={Case17Reel} durationInFrames={case17Frames} {...V} />
    <Composition id="Case17Cover" component={Case17Cover} durationInFrames={1} {...V} />
    <Composition id="Case18" component={Case18Reel} durationInFrames={case18Frames} {...V} />
    <Composition id="Case18Cover" component={Case18Cover} durationInFrames={1} {...V} />
    <Composition id="Case19" component={Case19Reel} durationInFrames={case19Frames} {...V} />
    <Composition id="Case19Cover" component={Case19Cover} durationInFrames={1} {...V} />
    <Composition id="Case20" component={Case20Reel} durationInFrames={case20Frames} {...V} />
    <Composition id="Case20Cover" component={Case20Cover} durationInFrames={1} {...V} />
    <Composition id="Case21" component={Case21Reel} durationInFrames={case21Frames} {...V} />
    <Composition id="Case21Cover" component={Case21Cover} durationInFrames={1} {...V} />
    <Composition id="Case22" component={Case22Reel} durationInFrames={case22Frames} {...V} />
    <Composition id="Case22Cover" component={Case22Cover} durationInFrames={1} {...V} />
    <Composition id="Case23" component={Case23Reel} durationInFrames={case23Frames} {...V} />
    <Composition id="Case23Cover" component={Case23Cover} durationInFrames={1} {...V} />
    <Composition id="Case24" component={Case24Reel} durationInFrames={case24Frames} {...V} />
    <Composition id="Case24Cover" component={Case24Cover} durationInFrames={1} {...V} />
    <Composition id="Case25" component={Case25Reel} durationInFrames={case25Frames} {...V} />
    <Composition id="Case25Cover" component={Case25Cover} durationInFrames={1} {...V} />
    <Composition id="Case26" component={Case26Reel} durationInFrames={case26Frames} {...V} />
    <Composition id="Case26Cover" component={Case26Cover} durationInFrames={1} {...V} />
    <Composition id="Case27" component={Case27Reel} durationInFrames={case27Frames} {...V} />
    <Composition id="Case27Cover" component={Case27Cover} durationInFrames={1} {...V} />
    <Composition id="Case28" component={Case28Reel} durationInFrames={case28Frames} {...V} />
    <Composition id="Case28Cover" component={Case28Cover} durationInFrames={1} {...V} />
    <Composition id="Case29" component={Case29Reel} durationInFrames={case29Frames} {...V} />
    <Composition id="Case29Cover" component={Case29Cover} durationInFrames={1} {...V} />
    <Composition id="Case30" component={Case30Reel} durationInFrames={case30Frames} {...V} />
    <Composition id="Case30Cover" component={Case30Cover} durationInFrames={1} {...V} />
    <Composition id="Case31" component={Case31Reel} durationInFrames={case31Frames} {...V} />
    <Composition id="Case31Cover" component={Case31Cover} durationInFrames={1} {...V} />
    <Composition id="Case32" component={Case32Reel} durationInFrames={case32Frames} {...V} />
    <Composition id="Case32Cover" component={Case32Cover} durationInFrames={1} {...V} />
    <Composition id="Case33" component={Case33Reel} durationInFrames={case33Frames} {...V} />
    <Composition id="Case33Cover" component={Case33Cover} durationInFrames={1} {...V} />
    <Composition id="Case37" component={Case37Reel} durationInFrames={case37Frames} {...V} />
    <Composition id="Case37Cover" component={Case37Cover} durationInFrames={1} {...V} />
    <Composition id="Case38" component={Case38Reel} durationInFrames={case38Frames} {...V} />
    <Composition id="Case38Cover" component={Case38Cover} durationInFrames={1} {...V} />
    <Composition id="Case39" component={Case39Reel} durationInFrames={case39Frames} {...V} />
    <Composition id="Case39Cover" component={Case39Cover} durationInFrames={1} {...V} />
    <Composition id="Case40" component={Case40Reel} durationInFrames={case40Frames} {...V} />
    <Composition id="Case40Cover" component={Case40Cover} durationInFrames={1} {...V} />
    <Composition id="Case41" component={Case41Reel} durationInFrames={case41Frames} {...V} />
    <Composition id="Case41Cover" component={Case41Cover} durationInFrames={1} {...V} />
    <Composition id="Case42" component={Case42Reel} durationInFrames={case42Frames} {...V} />
    <Composition id="Case42Cover" component={Case42Cover} durationInFrames={1} {...V} />
    <Composition id="Case43" component={Case43Reel} durationInFrames={case43Frames} {...V} />
    <Composition id="Case43Cover" component={Case43Cover} durationInFrames={1} {...V} />
    <Composition id="Case44" component={Case44Reel} durationInFrames={case44Frames} {...V} />
    <Composition id="Case44Cover" component={Case44Cover} durationInFrames={1} {...V} />
    <Composition id="Case45" component={Case45Reel} durationInFrames={case45Frames} {...V} />
    <Composition id="Case45Cover" component={Case45Cover} durationInFrames={1} {...V} />
    <Composition id="Case46" component={Case46Reel} durationInFrames={case46Frames} {...V} />
    <Composition id="Case46Cover" component={Case46Cover} durationInFrames={1} {...V} />
    <Composition id="Case47" component={Case47Reel} durationInFrames={case47Frames} {...V} />
    <Composition id="Case47Cover" component={Case47Cover} durationInFrames={1} {...V} />
    <Composition id="Case48" component={Case48Reel} durationInFrames={case48Frames} {...V} />
    <Composition id="Case48Cover" component={Case48Cover} durationInFrames={1} {...V} />
    <Composition id="Case49" component={Case49Reel} durationInFrames={case49Frames} {...V} />
    <Composition id="Case49Cover" component={Case49Cover} durationInFrames={1} {...V} />
    <Composition id="Case50" component={Case50Reel} durationInFrames={case50Frames} {...V} />
    <Composition id="Case50Cover" component={Case50Cover} durationInFrames={1} {...V} />
    <Composition id="Case51" component={Case51Reel} durationInFrames={case51Frames} {...V} />
    <Composition id="Case51Cover" component={Case51Cover} durationInFrames={1} {...V} />
    <Composition id="Case52" component={Case52Reel} durationInFrames={case52Frames} {...V} />
    <Composition id="Case52Cover" component={Case52Cover} durationInFrames={1} {...V} />
    <Composition id="Case53" component={Case53Reel} durationInFrames={case53Frames} {...V} />
    <Composition id="Case53Cover" component={Case53Cover} durationInFrames={1} {...V} />
    <Composition id="Case54" component={Case54Reel} durationInFrames={case54Frames} {...V} />
    <Composition id="Case54Cover" component={Case54Cover} durationInFrames={1} {...V} />
    <Composition id="Case55" component={Case55Reel} durationInFrames={case55Frames} {...V} />
    <Composition id="Case55Cover" component={Case55Cover} durationInFrames={1} {...V} />
    <Composition id="Case56" component={Case56Reel} durationInFrames={case56Frames} {...V} />
    <Composition id="Case56Cover" component={Case56Cover} durationInFrames={1} {...V} />
    <Composition id="Case34" component={Case34Reel} durationInFrames={case34Frames} {...V} />
    <Composition id="Case34Cover" component={Case34Cover} durationInFrames={1} {...V} />
    <Composition id="Case35" component={Case35Reel} durationInFrames={case35Frames} {...V} />
    <Composition id="Case35Cover" component={Case35Cover} durationInFrames={1} {...V} />
    <Composition id="Case36" component={Case36Reel} durationInFrames={case36Frames} {...V} />
    <Composition id="Case36Cover" component={Case36Cover} durationInFrames={1} {...V} />
    <Composition
      id="Flash"
      component={NewsReel}
      durationInFrames={300}
      {...V}
      defaultProps={flashDefault as unknown as FlashProps}
      calculateMetadata={({ props }) => ({ durationInFrames: flashFrames(props as FlashProps) })}
    />
    <Composition id="CastTest" component={CastTest} durationInFrames={300} {...V} />
    <Composition id="DoctorTest" component={DoctorTest} durationInFrames={300} {...V} />
  </>
);
