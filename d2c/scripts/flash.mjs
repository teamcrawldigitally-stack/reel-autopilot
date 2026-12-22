// FLASH reel helper (22 Dec 2026).
//   node scripts/flash.mjs check <id>          → checks every cue word exists in timing.json, prints length
//   node scripts/flash.mjs props <id>          → writes out/props/<id>.json ({script, timing}) for --props
//   node scripts/flash.mjs stills <id> [f...]  → renders stills to out/stills/<id>_<f>.png (default: middle of each beat + hook)
//   node scripts/flash.mjs render <id> <dest.mp4> → render → Jailer bed → Instagram encode → dest
// Cue keys starting with "zz" or equal to "never" are deliberate fallbacks and are not checked.
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const [cmd, id, ...rest] = process.argv.slice(2);
if (!cmd || !id) { console.error("usage: node scripts/flash.mjs check|props|stills|render <id> ..."); process.exit(1); }
const dir = path.join(root, "src/reels", id);
const script = JSON.parse(fs.readFileSync(path.join(dir, "script.json"), "utf8"));
const timing = JSON.parse(fs.readFileSync(path.join(dir, "timing.json"), "utf8"));
const norm = (x) => x.toLowerCase().replace(/[^a-z0-9₹%.+]/g, "");
const browser = () => {
  const base = "/opt/pw-browsers";
  if (!fs.existsSync(base)) return [];
  for (const d of fs.readdirSync(base).filter((x) => /^chromium_headless_shell-\d+/.test(x))) {
    for (const exe of [path.join(base, d, "chrome-headless-shell-linux64", "chrome-headless-shell"), path.join(base, d, "chrome-linux", "headless_shell")])
      if (fs.existsSync(exe)) return [`--browser-executable=${exe}`];
  }
  return [];
};

function check() {
  let bad = 0;
  const keys = [];
  for (const b of script.scenes ?? script.beats) {
    const v = b.visual ?? {};
    const add = (k, nth = 1) => k && !k.startsWith("zz") && k !== "never" && keys.push([b.id, k, nth]);
    add(v.cue); add(v.sendCue ?? (v.type === "cta" ? "bhejo" : undefined)); add(v.followCue ?? (v.type === "cta" ? "follow" : undefined));
    v.left && add(v.left.cue); v.right && add(v.right.cue);
    for (const arr of [v.items, v.rows, v.bars, v.msgs]) (arr ?? []).forEach((x) => add(x.cue, x.nth ?? 1));
    v.total && add(v.total.cue);
    b.stamp && add(b.stamp.cue);
    b.person?.react && add(b.person.react.cue);
    (b.punch ?? []).forEach((k) => add(k));
  }
  for (const [sid, k, nth] of keys) {
    const s = timing.scenes.find((x) => x.id === sid);
    const kk = norm(k);
    const hits = (s?.words ?? []).filter((w) => norm(w.sp) === kk || norm(w.d) === kk || norm(w.sp).startsWith(kk));
    if (hits.length < nth) { bad++; console.log(`MISSING cue ${sid} "${k}"#${nth}  words: ${(s?.words ?? []).map((w) => w.d).join(" ")}`); }
  }
  console.log(`${id}: ${keys.length} cues, ${bad} missing, length ${timing.total.toFixed(1)} s`);
  return bad;
}

function props() {
  const out = path.join(root, "out/props");
  fs.mkdirSync(out, { recursive: true });
  const f = path.join(out, `${id}.json`);
  fs.writeFileSync(f, JSON.stringify({ script, timing }));
  return f;
}

function stills(frames) {
  const p = props();
  const fps = timing.fps;
  if (!frames.length) {
    frames = [1, 20];
    for (const s of timing.scenes.slice(1)) frames.push(Math.round((s.start + s.dur * 0.75) * fps));
  }
  fs.mkdirSync(path.join(root, "out/stills"), { recursive: true });
  const outs = [];
  for (const f of frames) {
    const o = path.join(root, "out/stills", `${id}_${f}.png`);
    execFileSync("npx", ["remotion", "still", "src/index.ts", "Flash", o, `--frame=${f}`, `--props=${p}`, "--overwrite", "--log=error", ...browser()], { cwd: root, stdio: "inherit" });
    outs.push(o);
  }
  console.log(outs.join("\n"));
}

function render(dest) {
  const p = props();
  const tmp = path.join(root, "out", `${id}_tmp.mp4`);
  const mix = path.join(root, "out", `${id}_mix.mp4`);
  execFileSync("npx", ["remotion", "render", "src/index.ts", "Flash", tmp, `--props=${p}`, "--codec=h264", "--crf=18", "--x264-preset=veryfast", "--audio-codec=aac", "--audio-bitrate=256k", "--concurrency=2", "--log=error", "--overwrite", ...browser()], { cwd: root, stdio: "inherit" });
  execFileSync("bash", ["scripts/mix_music.sh", tmp, "public/music/jailer-bed.wav", "0", mix, "0.16"], { cwd: root, stdio: "inherit" });
  const part = dest.replace(/\.mp4$/, ".part.mp4");
  execFileSync("ffmpeg", ["-v", "error", "-y", "-i", mix, "-vf", "scale=in_range=pc:out_range=tv,format=yuv420p", "-c:v", "libx264", "-profile:v", "high", "-level", "4.1", "-preset", "veryfast", "-crf", "18", "-maxrate", "12M", "-bufsize", "24M", "-g", "60", "-keyint_min", "60", "-sc_threshold", "0", "-r", "30", "-color_range", "tv", "-c:a", "aac", "-b:a", "128k", "-ar", "48000", "-ac", "2", "-movflags", "+faststart", part], { stdio: "inherit" });
  fs.renameSync(part, dest);
  for (const f of [tmp, mix]) fs.rmSync(f, { force: true });
  for (const d of fs.readdirSync("/tmp")) if (d.startsWith("remotion-webpack-bundle-")) fs.rmSync(path.join("/tmp", d), { recursive: true, force: true });
  console.log("wrote", dest);
}

if (cmd === "check") process.exit(check() ? 2 : 0);
if (cmd === "props") console.log(props());
if (cmd === "stills") stills(rest.map(Number));
if (cmd === "render") { if (check()) { console.error("fix missing cues first"); process.exit(2); } render(path.resolve(rest[0])); }
