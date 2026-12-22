// node pipeline/astro-stills.mjs <bundleDir> <name> <comp> <frames comma list>  -> runs/astro/<name>/check/fNNNN.png (scale 0.5)
import { openBrowser, renderStill, selectComposition } from "@remotion/renderer";
import fs from "node:fs";
import path from "node:path";
const [bundle, name, comp, framesArg] = process.argv.slice(2);
const root = "/home/claude/reel-autopilot";
const props = JSON.parse(fs.readFileSync(path.join(root, "runs/astro", name, "props.json"), "utf8"));
const outDir = path.join(root, "runs/astro", name, "check");
fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });
const browser = await openBrowser("chrome", { browserExecutable: process.env.REMOTION_BROWSER });
const composition = await selectComposition({ serveUrl: bundle, id: comp, inputProps: props, puppeteerInstance: browser });
for (const f of framesArg.split(",").map(Number)) {
  const frame = Math.min(f, composition.durationInFrames - 1);
  await renderStill({ composition, serveUrl: bundle, output: path.join(outDir, `f${String(frame).padStart(4, "0")}.png`), frame, inputProps: props, puppeteerInstance: browser, scale: 0.5 });
}
await browser.close({ silent: true });
console.log("stills", name, framesArg);
