// The Gita Shlok Series plan from 28 Dec 2026: the film-style reel (Story 45) goes out alone on 29 Dec as a test
// (Akshay, 28 Dec). It takes the day of Story 35, which moves to the end; every other reel keeps its own day, because
// Story 37 says "on the last day of the year" and Story 38 is the New Year reel. One reel a day at 7:07 AM IST.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const Q = "queue/gitashlokseries";
const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, Q, "manifest.json"), "utf8"));
const num = (i) => Number(i.id.split("-")[0]);
const addDays = (iso, n) => new Date(Date.parse(`${iso}T00:00:00Z`) + n * 864e5).toISOString().slice(0, 10);
const ORDER = [34, 45, 36, 37, 38, 39, 40, 41, 42, 43, 44, 35];
const plan = Object.fromEntries(ORDER.map((n, k) => [n, addDays("2026-12-28", k)]));
const items = manifest.items.filter((i) => ORDER.includes(num(i)));
const film = items.find((i) => num(i) === 45);

test("the film reel is on 29 December, the others keep their days, and Story 35 comes last on 8 January", () => {
  assert.deepEqual(items.map(num), ORDER);
  assert.deepEqual(Object.fromEntries(items.map((i) => [num(i), i.notBefore])), plan);
  assert.deepEqual([plan[45], plan[36], plan[44], plan[35]], ["2026-12-29", "2026-12-30", "2027-01-07", "2027-01-08"]);
});
test("still one post a day", () => assert.equal(manifest.perDay, 1));
test("when both usual upload routes fail, this page may use the video's public GitHub link", () => assert.equal(manifest.publicLink, true));
// Akshay said yes on 28 Dec: the narrator is a realistic AI voice, so every reel after today's carries Instagram's AI label.
test("every reel from Story 35 up carries the AI label, and Story 34 and older do not", () => {
  for (const i of manifest.items) assert.equal(i.aiLabel === true, num(i) >= 35, i.id);
  const labelledDays = items.filter((i) => i.aiLabel).map((i) => i.notBefore);
  assert.equal(labelledDays[0], "2026-12-29");
  assert.equal(labelledDays.length, 11);
});
test("the label does not change a reel's look: only Story 45 is a film reel", () => {
  assert.deepEqual(manifest.items.filter((i) => i.look === "film").map(num), [45]);
  assert.equal(film.look, "film");
  for (const i of items) if (num(i) !== 45) assert.equal(i.look, "flat", i.id);
});
test("reels that name a day are on that day, and can never go out after it", () => {
  const lastDay = items.filter((i) => i.caption.includes("साल के आख़िरी दिन"));
  assert.deepEqual(lastDay.map((i) => [num(i), i.notBefore, i.notAfter]), [[37, "2026-12-31", "2026-12-31"]]);
  assert.equal(plan[38], "2027-01-01");
  assert.match(items.find((i) => num(i) === 38).caption, /नए साल/);
});
test("captions keep the page's first line, and no two start alike (the double-post guard reads 60 characters)", () => {
  for (const i of items) assert.match(i.caption, new RegExp(`^📖 Gita Shlok ${num(i)}/700 \\| अध्याय `));
  const heads = manifest.items.map((i) => i.caption.slice(0, 60));
  assert.equal(new Set(heads).size, heads.length);
  for (const i of manifest.items) assert.ok(`${i.caption}\n${manifest.captionCta}`.length <= 2200, i.id);
});
test("every queued video is in the repository once", () => {
  const files = execFileSync("git", ["ls-files", Q], { cwd: ROOT, encoding: "utf8" }).split("\n");
  for (const i of items) assert.ok(files.includes(`${Q}/${i.video}`), i.video);
  assert.equal(new Set(manifest.items.map((i) => i.video)).size, manifest.items.length);
});

// The same rules as pipeline/post-queue.mjs: limit per day, slot 1, then the first reel that is due.
const simulate = (from, to, missed = []) => {
  const posted = manifest.items.filter((i) => num(i) <= 33).map((i) => ({ id: i.id, date: "2026-12-27" }));
  const out = {};
  for (let day = from; day <= to; day = addDays(day, 1)) {
    out[day] = [];
    for (let attempt = 0; attempt < 4; attempt++) { // the on-time start and GitHub's three late timers
      if (missed.includes(day)) continue;
      if (posted.filter((p) => p.date === day).length >= 1) continue;
      const next = manifest.items.find((i) => !posted.some((p) => p.id === i.id) && (!i.notBefore || i.notBefore <= day) && (!i.notAfter || i.notAfter >= day));
      if (!next) continue;
      posted.push({ id: next.id, date: day });
      out[day].push(num(next));
    }
  }
  return out;
};
test("integration: day by day, one reel each morning, and backup timers never add a second one", () => {
  const got = simulate("2026-12-28", "2027-01-09");
  ORDER.forEach((n) => assert.deepEqual(got[plan[n]], [n], plan[n]));
  assert.deepEqual(got["2027-01-09"], []);
});
test("integration: after a missed morning the film still comes first, and the last-day-of-the-year reel is dropped, not posted late", () => {
  const got = simulate("2026-12-28", "2027-01-09", ["2026-12-29"]);
  assert.deepEqual(got["2026-12-30"], [45]);
  assert.deepEqual(got["2026-12-31"], [36]);
  assert.deepEqual(got["2027-01-01"], [38]);
  assert.deepEqual(Object.values(got).flat(), ORDER.filter((n) => n !== 37));
});
test("integration: a morning missed in January only moves the rest by one day, in the same order", () => {
  const got = simulate("2026-12-28", "2027-01-10", ["2027-01-03"]);
  assert.deepEqual(got["2027-01-03"], []);
  assert.deepEqual(Object.values(got).flat(), ORDER);
});
