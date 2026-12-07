// usage (from gita/): BROWSER=<chrome-headless-shell path> node scripts/preview_stills.mjs <Comp> <outdir> f1 f2 ...  — half-size PNG stills of chosen frames from one bundle, for checking a reel before the full render
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import path from "node:path";
const [comp, out, ...frames] = process.argv.slice(2);
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const browserExecutable = process.env.BROWSER;
const composition = await selectComposition({ serveUrl, id: comp, browserExecutable });
for (const fr of frames) {
  await renderStill({ composition, serveUrl, output: `${out}/${comp}_${fr}.png`, frame: Number(fr), browserExecutable, scale: 0.5 });
  console.log("still", fr);
}
