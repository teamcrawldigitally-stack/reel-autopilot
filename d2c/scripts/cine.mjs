// Clay-cinema reel helper (28 Dec 2026).
//   node scripts/cine.mjs stills <c01> [frame|b2:0.5 …]   → out/stills/<id>_<frame>.jpg at half size, plus out/<id>_sheet.jpg
//   node scripts/cine.mjs render <c01> <dest.mp4>         → render → Jailer bed → grain → Instagram encode → dest
// Uses one bundle with only the files the cine reels need (public-cine is built from public/ on the fly with hard links).
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { bundle } from "@remotion/bundler";
import { openBrowser, renderMedia, renderStill, selectComposition } from "@remotion/renderer";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const [cmd, id, ...rest] = process.argv.slice(2);
if (!cmd || !id) { console.error("usage: node scripts/cine.mjs stills|render <c01> …"); process.exit(1); }
const timing = JSON.parse(fs.readFileSync(path.join(root, "src/reels", id, "timing.json"), "utf8"));

const browserExecutable = (() => {
  const base = "/opt/pw-browsers";
  if (!fs.existsSync(base)) return null;
  for (const d of fs.readdirSync(base).filter((x) => /^chromium_headless_shell-\d+/.test(x)))
    for (const exe of [path.join(base, d, "chrome-headless-shell-linux64", "chrome-headless-shell"), path.join(base, d, "chrome-linux", "headless_shell")]) if (fs.existsSync(exe)) return exe;
  return null;
})();

// a small public folder: fonts, sounds, logo, 3D pictures of this reel + common, and this reel's voice
const pub = path.join(root, "out", `pub-${id}`);
fs.rmSync(pub, { recursive: true, force: true });
const put = (rel) => {
  const s = path.join(root, "public", rel), t = path.join(pub, rel);
  if (!fs.existsSync(s)) return;
  if (fs.statSync(s).isDirectory()) { for (const x of fs.readdirSync(s)) if (x !== "lines") put(path.join(rel, x)); return; }
  fs.mkdirSync(path.dirname(t), { recursive: true });
  try { fs.linkSync(s, t); } catch { fs.copyFileSync(s, t); }
};
["fonts/AntonRupee.woff2", "fonts/Poppins-Medium.ttf", "fonts/Poppins-Bold.ttf", "img/logo.png", "sfx", `cine/${id}`, "cine/common", `${id}/vo`].forEach(put);
for (const d of fs.readdirSync(path.join(root, "public/cine"))) put(`cine/${d}/thumb.webp`);
const news = /^f\d/.test(id); // daily news reel: data only, drawn by src/cine/News.tsx
for (const m of new Set(fs.readFileSync(path.join(root, "src/cine", news ? "News.tsx" : `${id.toUpperCase()}.tsx`), "utf8").match(/c\d\d\/\w+/g) ?? [])) put(`cine/${m}.webp`); // pictures borrowed from another reel

const outDir = path.join(root, "out", `bundle-${id}`);
fs.rmSync(outDir, { recursive: true, force: true });
const serveUrl = await bundle({ entryPoint: path.join(root, "src/cine/index.tsx"), publicDir: pub, outDir, onProgress: () => undefined });
const browser = await openBrowser("chrome", { browserExecutable, chromiumOptions: { gl: "swangle" }, logLevel: "error" });
const inputProps = { ...(cmd === "stills" ? { draft: true } : {}), ...(news ? { script: JSON.parse(fs.readFileSync(path.join(root, "src/reels", id, "script.json"), "utf8")), timing } : {}) };
const composition = await selectComposition({ serveUrl, id: news ? "News" : id.toUpperCase(), inputProps, browserExecutable, puppeteerInstance: browser, logLevel: "error" });

const frameOf = (a) => {
  const m = String(a).match(/^(b\d):([\d.]+)$/);
  if (!m) return Number(a);
  const s = timing.scenes.find((x) => x.id === m[1]);
  return Math.min(composition.durationInFrames - 1, Math.round((s.start + s.dur * Number(m[2])) * timing.fps));
};

if (cmd === "stills") {
  const frames = (rest.length ? rest : ["1", ...timing.scenes.flatMap((s) => [`${s.id}:0.3`, `${s.id}:0.62`, `${s.id}:0.93`])]).map(frameOf);
  fs.mkdirSync(path.join(root, "out/stills"), { recursive: true });
  const outs = [];
  for (const frame of frames) {
    const output = path.join(root, "out/stills", `${id}_${String(frame).padStart(4, "0")}.jpg`);
    await renderStill({ serveUrl, composition, inputProps, frame, output, imageFormat: "jpeg", jpegQuality: 88, scale: 0.5, browserExecutable, puppeteerInstance: browser, logLevel: "error", overwrite: true });
    outs.push(output);
  }
  execFileSync("python3", ["scripts/sheet.py", path.join(root, "out", `${id}_sheet.png`), ...outs], { cwd: root });
  console.log(outs.map((o) => path.basename(o)).join(" "));
}
if (cmd === "thumb") {
  const [frame, dest] = [frameOf(rest[0]), path.resolve(rest[1])];
  await renderStill({ serveUrl, composition, inputProps, frame, output: dest, imageFormat: "png", scale: 0.5, browserExecutable, puppeteerInstance: browser, logLevel: "error", overwrite: true });
}
if (cmd === "render") {
  const dest = path.resolve(rest[0]), tmp = path.join(root, "out", `${id}_tmp.mp4`), mix = path.join(root, "out", `${id}_mix.mp4`), part = dest.replace(/\.mp4$/, ".part.mp4");
  const t0 = Date.now(); let last = 0;
  await renderMedia({ serveUrl, composition, inputProps, codec: "h264", outputLocation: tmp, imageFormat: "jpeg", jpegQuality: 92, crf: 16, x264Preset: "veryfast", audioCodec: "aac", audioBitrate: "256k", concurrency: 2, browserExecutable, puppeteerInstance: browser, logLevel: "error", overwrite: true,
    onProgress: ({ progress }) => { if (progress - last > 0.2) { last = progress; console.log(`${id} ${(progress * 100).toFixed(0)} % ${((Date.now() - t0) / 1000).toFixed(0)} s`); } } });
  execFileSync("bash", ["scripts/mix_music.sh", tmp, "public/music/jailer-bed.wav", "0", mix, "0.12"], { cwd: root, stdio: "inherit" });
  execFileSync("ffmpeg", ["-v", "error", "-y", "-i", mix, "-vf", "scale=in_range=pc:out_range=tv,noise=c0s=3:c0f=u,format=yuv420p", "-c:v", "libx264", "-profile:v", "high", "-level", "4.1", "-preset", "veryfast", "-crf", "20", "-maxrate", "9M", "-bufsize", "18M", "-g", "60", "-keyint_min", "60", "-sc_threshold", "0", "-r", "30", "-color_range", "tv", "-c:a", "aac", "-b:a", "160k", "-ar", "48000", "-ac", "2", "-movflags", "+faststart", part], { stdio: "inherit" });
  fs.renameSync(part, dest);
  for (const f of [tmp, mix]) fs.rmSync(f, { force: true });
  console.log("wrote", dest, `${((Date.now() - t0) / 1000).toFixed(0)} s`);
}
await browser.close({ silent: true });
fs.rmSync(outDir, { recursive: true, force: true }); fs.rmSync(pub, { recursive: true, force: true });
process.exit(0);
