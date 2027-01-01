// Posts a page's reels at fixed clock times (manifest "slots", IST) from one long GitHub run.
// GitHub starts scheduled runs late, so a run starts early, waits for the exact minute, posts, and waits for the
// next slot while it still has time. Several runs a day overlap as backups; the count of today's posts decides
// what is due, so nothing posts twice. The posting itself is pipeline/post-queue.mjs, unchanged.
//   node pipeline/slot-loop.mjs --page kissaganjdrama [--check]
// The videos live on their own branch (manifest "videoBranch") so that the other pages' runs don't download them.
import { execFileSync, spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { localDate, log, readJson, ROOT } from "./lib.mjs";
import { clockMinutes } from "./quiet-hours.mjs";

const HHMM = /^([01]\d|2[0-3]):([0-5]\d)$/;
const toMinutes = (slots) => {
  if (!Array.isArray(slots) || !slots.length) throw new Error("slots must be a list like [\"13:00\", \"18:00\"]");
  const m = slots.map((s) => {
    const x = HHMM.exec(s);
    if (!x) throw new Error(`slot ${JSON.stringify(s)} is not "HH:MM"`);
    return Number(x[1]) * 60 + Number(x[2]);
  });
  if (m.some((v, i) => i && v <= m[i - 1])) throw new Error("slots must be in order, each later than the one before");
  return m;
};

// What to do right now: post the next due slot, wait for the next one, or stop.
export const decide = ({ slots, now, count, minutesLeft }) => {
  const at = toMinutes(slots);
  const t = clockMinutes(now);
  const due = at.filter((v) => v <= t).length;
  if (count < due) return { action: "post", slot: count + 1 };
  const next = at[Math.max(due, count)];
  if (next === undefined || next - t > minutesLeft) return { action: "stop" };
  return { action: "wait", minutes: next - t };
};

export const runLoop = async ({ slots, budgetMinutes, clock = () => new Date(), sleep, countToday, postOne, maxFails = 4 }) => {
  const end = clock().getTime() + budgetMinutes * 6e4;
  let fails = 0;
  for (;;) {
    const minutesLeft = (end - clock().getTime()) / 6e4;
    if (minutesLeft <= 0) return;
    const d = decide({ slots, now: clock(), count: countToday(), minutesLeft });
    if (d.action === "stop") return;
    if (d.action === "wait") {
      await sleep(d.minutes);
      continue;
    }
    if (await postOne(d.slot)) fails = 0;
    else if (++fails >= maxFails) return "failed";
    else await sleep(4);
    // Catching up after a late start: leave a gap between two reels.
    const after = decide({ slots, now: clock(), count: countToday(), minutesLeft });
    if (!fails && after.action === "post") await sleep(8);
  }
};

const main = async () => {
  const args = process.argv.slice(2);
  const page = args[args.indexOf("--page") + 1];
  if (!/^[a-z0-9_]+$/i.test(page ?? "")) throw new Error("--page is missing");
  const dir = path.join(ROOT, "queue", page);
  const manifest = readJson(path.join(dir, "manifest.json"));
  toMinutes(manifest.slots);
  if (args.includes("--check")) return console.log(`${page}: ${manifest.items.length} items, ${manifest.slots.length} slots`);
  if (manifest.paused) return log("paused, nothing posted");
  const statePath = path.join(ROOT, "state", `${page}-posted.json`);
  const git = (...a) => execFileSync("git", a, { cwd: ROOT, stdio: ["ignore", "pipe", "inherit"], encoding: "utf8" }).trim();
  const posted = () => readJson(statePath, []);
  const today = () => localDate();
  const save = () => {
    git("add", "state/");
    if (spawnSync("git", ["diff", "--cached", "--quiet"], { cwd: ROOT }).status === 0) return;
    git("commit", "-m", `Posting log (${page}): ${today()}`);
    for (let i = 0; i < 6; i++) {
      if (spawnSync("git", ["pull", "--rebase"], { cwd: ROOT, stdio: "inherit" }).status === 0 && spawnSync("git", ["push"], { cwd: ROOT, stdio: "inherit" }).status === 0) return;
      spawnSync("sleep", [String(5 * (i + 1))]);
    }
    throw new Error("the posting log could not be saved; stopping so that nothing is posted twice");
  };
  const result = await runLoop({
    slots: manifest.slots,
    budgetMinutes: Number(process.env.LOOP_MINUTES) || 325,
    sleep: async (min) => {
      log(`waiting ${Math.round(min)} min`);
      await new Promise((r) => setTimeout(r, Math.max(0.2, min) * 6e4));
      spawnSync("git", ["pull", "--rebase"], { cwd: ROOT, stdio: "inherit" }); // pick up "paused" and the newest log
    },
    countToday: () => posted().filter((p) => p.date === today() && (p.kind ?? "normal") === "normal").length,
    postOne: async (slot) => {
      const now = readJson(path.join(dir, "manifest.json"));
      const next = now.items.find((i) => !posted().some((p) => p.id === i.id) && (!i.notBefore || i.notBefore <= today()));
      if (now.paused || !next) {
        log(now.paused ? "paused" : "nothing left to post today");
        process.exit(0);
      }
      const file = path.join(dir, next.video);
      const before = posted().length;
      if (!fs.existsSync(file)) {
        const url = `https://raw.githubusercontent.com/${process.env.GITHUB_REPOSITORY}/${process.env.PUBLIC_VIDEO_SHA}/queue/${page}/${next.video}`;
        const r = spawnSync("curl", ["-fsSL", "--retry", "3", "-o", file, url], { stdio: "inherit" });
        if (r.status !== 0) return false;
      }
      spawnSync("node", ["pipeline/post-queue.mjs", "--page", page, "--kind", "normal", "--slot", String(slot)], { cwd: ROOT, stdio: "inherit" });
      fs.rmSync(file, { force: true });
      save();
      return posted().length > before;
    },
  });
  if (result === "failed") {
    log("four tries failed; a backup run will try again");
    process.exit(1);
  }
};

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  main().catch((e) => {
    console.error(`::error::${e.message}`);
    process.exit(1);
  });
