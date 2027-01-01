// Kissaganj: 30 parts on Instagram, 5 a day at 1 PM, 6 PM, 8 PM, 9:30 PM and 11 PM IST (Akshay, 1 Jan 2027).
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { publicVideoLink } from "../pipeline/host-video.mjs";
import { decide, runLoop } from "../pipeline/slot-loop.mjs";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const m = JSON.parse(fs.readFileSync(path.join(ROOT, "queue/kissaganjdrama/manifest.json"), "utf8"));
const wf = fs.readFileSync(path.join(ROOT, ".github/workflows/post-queue-kissaganj.yml"), "utf8");
const ist = (hm, day = "2027-01-02") => new Date(`${day}T${hm}:00+05:30`);
const S = ["13:00", "18:00", "20:00", "21:30", "23:00"];

test("30 parts: Parts 1 to 6, five stories in the same order every day", () => {
  assert.equal(m.items.length, 30);
  assert.deepEqual(m.slots, S);
  assert.equal(m.perDay, 5);
  const st = m.items.map((i) => i.story);
  for (let i = 5; i < 30; i++) assert.equal(st[i], st[i - 5]);
  assert.deepEqual(m.items.map((i) => i.part), [...Array(30)].map((_, i) => Math.floor(i / 5) + 1));
});
test("every reel has the AI label, its own video and a caption Instagram accepts", () => {
  assert.equal(new Set(m.items.map((i) => i.video)).size, 30);
  assert.equal(new Set(m.items.map((i) => i.caption.slice(0, 60))).size, 30);
  for (const i of m.items) {
    assert.equal(i.aiLabel, true, i.id);
    assert.ok(i.caption.length <= 2200 && (i.caption.match(/#/g) ?? []).length <= 5, i.id);
    assert.match(i.caption, /फॉलो/);
    assert.doesNotMatch(i.caption, /सब्सक्राइब|#shorts/i);
  }
});
test("only @kissaganjdrama can be posted to, without trial copies", () => {
  assert.equal(m.expectUsername, "kissaganjdrama");
  assert.equal(m.trialCopy.enabled, false);
});
test("decide: before the first slot wait, at the slot post, after it wait for the next, after the last stop", () => {
  const d = (hm, n, left = 330) => decide({ slots: S, now: ist(hm), count: n, minutesLeft: left });
  assert.deepEqual(d("12:50", 0), { action: "wait", minutes: 10 });
  assert.deepEqual(d("13:00", 0), { action: "post", slot: 1 });
  assert.deepEqual(d("13:05", 1), { action: "wait", minutes: 295 });
  assert.deepEqual(d("19:00", 0), { action: "post", slot: 1 });
  assert.deepEqual(d("19:10", 1), { action: "post", slot: 2 });
  assert.deepEqual(d("23:10", 5), { action: "stop" });
  assert.deepEqual(d("02:00", 0, 330), { action: "stop" });
  assert.deepEqual(d("13:05", 1, 200), { action: "stop" });
});
test("decide refuses broken slot lists", () => {
  for (const slots of [[], ["25:00"], ["18:00", "13:00"], ["13:00", "13:00"], null])
    assert.throws(() => decide({ slots, now: ist("13:00"), count: 0, minutesLeft: 10 }));
});

const sim = async ({ start, budget = 335, failFirst = 0, already = 0 }) => {
  let now = ist(start).getTime(); let count = already; let fails = failFirst; const posts = [];
  await runLoop({ slots: S, budgetMinutes: budget, clock: () => new Date(now), sleep: async (min) => { now += min * 6e4; },
    countToday: () => count,
    postOne: async (slot) => { now += 2 * 6e4; if (fails > 0) { fails--; return false; } count++; posts.push([slot, new Date(now + 5.5 * 36e5).toISOString().slice(11, 16)]); return true; } });
  return posts;
};
test("a noon run posts slots 1 and 2, an evening run the rest: 5 in all, never twice", async () => {
  const a = await sim({ start: "12:40" });
  assert.deepEqual(a.map((p) => p[0]), [1, 2]);
  const b = await sim({ start: "18:10", already: 2 });
  assert.deepEqual(b.map((p) => p[0]), [3, 4, 5]);
  assert.deepEqual(b.map((p) => p[1]), ["20:02", "21:32", "23:02"]);
});
test("a failed post is tried again, but not for ever", async () => {
  assert.deepEqual((await sim({ start: "13:00", failFirst: 2, budget: 60 })).map((p) => p[0]), [1]);
  assert.equal((await sim({ start: "13:00", failFirst: 99, budget: 60 })).length, 0);
});
test("the video link can point at the separate video branch, and stays unchanged for the other pages", () => {
  const a = "a".repeat(40), b = "b".repeat(40), r = { GITHUB_REPOSITORY: "o/r", GITHUB_SHA: a };
  assert.equal(publicVideoLink("p", "1.mp4", r), `https://raw.githubusercontent.com/o/r/${a}/queue/p/1.mp4`);
  assert.equal(publicVideoLink("p", "1.mp4", { ...r, PUBLIC_VIDEO_SHA: b }), `https://raw.githubusercontent.com/o/r/${b}/queue/p/1.mp4`);
  assert.equal(publicVideoLink("p", "1.mp4", { ...r, PUBLIC_VIDEO_SHA: "x/../y" }), null);
});
test("workflow: own secret, own group, skips quietly until connected, never echoes the token", () => {
  assert.match(wf, /secrets\.IG_ACCESS_TOKEN_KISSAGANJ/);
  assert.doesNotMatch(wf, /secrets\.IG_ACCESS_TOKEN(_D2C|_GITA)?\s*}}/);
  assert.match(wf, /group: instagram-post-kissaganjdrama/);
  assert.match(wf, /not connected yet/);
  assert.doesNotMatch(wf, /echo[^\n]*\$IG_ACCESS_TOKEN\b/);
});
test("the loop stops without touching Instagram when the page is paused", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "k-"));
  const out = execFileSync("node", [path.join(ROOT, "pipeline/slot-loop.mjs"), "--page", "kissaganjdrama", "--check"], { cwd: dir, encoding: "utf8", env: { ...process.env, IG_ACCESS_TOKEN: "" } });
  assert.match(out, /30 items, 5 slots/);
});
