// The plan for Astro 24x7 reels 67-85: two different reels a day from 5 Jan 2027, no trial copies (Akshay, 28 Dec 2026).
// Unit checks on the queue file, then a day-by-day run of the same rules pipeline/post-queue.mjs uses to pick a reel.
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, "queue/astro24x7/manifest.json"), "utf8"));
const num = (i) => Number(i.id.split("-")[0]);
const batch = manifest.items.filter((i) => num(i) >= 67 && num(i) <= 85);
const at = (n) => batch.findIndex((i) => num(i) === n);
const dateOf = (n) => batch[at(n)]?.notBefore;
const addDays = (iso, n) => new Date(Date.parse(`${iso}T00:00:00Z`) + n * 864e5).toISOString().slice(0, 10);

test("all 19 reels are in the queue once, and every video file exists", () => {
  assert.deepEqual(batch.map(num).sort((a, b) => a - b), Array.from({ length: 19 }, (_, k) => 67 + k));
  for (const i of batch) assert.ok(fs.existsSync(path.join(ROOT, "queue/astro24x7", i.video)), i.video);
});

test("two a day from 5 to 13 January, and the last one on 14 January", () => {
  const perDate = {};
  for (const i of batch) perDate[i.notBefore] = (perDate[i.notBefore] ?? 0) + 1;
  const want = {};
  for (let k = 0; k < 9; k++) want[addDays("2027-01-05", k)] = 2;
  want["2027-01-14"] = 1;
  assert.deepEqual(perDate, want);
});

test("no trial copy for any of them, and the daily limit allows two posts", () => {
  assert.deepEqual(batch.filter((i) => i.trialCopy !== false).map((i) => i.id), []);
  assert.equal(manifest.perDay, 2);
});

test("they stand after every older reel, in date order", () => {
  const first = manifest.items.findIndex((i) => num(i) === num(batch[0]));
  assert.ok(manifest.items.slice(0, first).every((i) => num(i) < 67));
  assert.deepEqual(batch.map((i) => i.notBefore), batch.map((i) => i.notBefore).sort());
});

test("a reel that announces another one is posted before it", () => {
  // from each end card ("आगे ...") and the spoken "अगला अक्षर ..."
  const next = { 67: 73, 68: 80, 69: 72, 70: 73, 71: 72, 72: 78, 73: 76, 74: 76, 75: 76, 76: 82, 77: 81, 79: 80, 80: 83, 81: 82, 82: 84, 83: 85 };
  for (const [a, b] of Object.entries(next)) assert.ok(at(Number(a)) < at(b), `${a} must come before ${b}`);
});

test("date-tied reels are on the right days", () => {
  assert.equal(new Date(`${dateOf(71)}T00:00:00Z`).getUTCDay(), 6, "शनि के 10 नाम on a Saturday");
  assert.equal(dateOf(72), "2027-01-10", "मंगल turns retrograde that day");
  assert.ok(dateOf(83) >= "2027-01-10", "it says मंगल वक्री हैं, so not before 10 January");
  assert.ok(dateOf(74) < "2027-01-14", "मकर संक्रांति reel before the festival");
  assert.equal(batch[at(74)].notAfter, "2027-01-14", "and never after it");
  assert.ok(dateOf(84) < "2027-01-25", "before गुरु enters कर्क");
});

test("no two captions start alike (the double-post guard compares the first 60 characters)", () => {
  const heads = manifest.items.map((i) => i.caption.slice(0, 60));
  assert.equal(new Set(heads).size, heads.length);
});

// The same rules as pipeline/post-queue.mjs: limit per day, slot, then the first reel that is due.
const simulate = (from, to, missed = []) => {
  const items = manifest.items.filter((i) => num(i) <= 85);
  const posted = items.filter((i) => num(i) < 59).flatMap((i) => ["normal", "trial"].map((kind) => ({ id: i.id, kind, date: "2026-12-27" })));
  const out = {};
  for (let day = from; day <= to; day = addDays(day, 1)) {
    out[day] = { normal: [], trial: [] };
    for (const [kind, slot] of [["normal", 1], ["trial", 1], ["normal", 2], ["trial", 2]]) {
      if (missed.includes(`${day} ${kind} ${slot}`)) continue;
      const done = (i, k) => posted.some((p) => p.id === i.id && p.kind === k);
      const today = posted.filter((p) => p.date === day && p.kind === kind).length;
      if (today >= manifest.perDay || today >= slot) continue;
      const due = (i) => (!i.notBefore || i.notBefore <= day) && (!i.notAfter || i.notAfter >= day);
      const next = items.find((i) => kind === "trial" ? done(i, "normal") && !done(i, "trial") && i.trialCopy !== false : !done(i, "normal") && due(i));
      if (!next) continue;
      posted.push({ id: next.id, kind, date: day });
      out[day][kind].push(num(next));
    }
  }
  return out;
};

test("integration: until 4 January one reel plus its trial copy, then two different reels and no copies", () => {
  const plan = simulate("2026-12-28", "2027-01-15");
  for (let k = 0; k < 8; k++) assert.deepEqual(plan[addDays("2026-12-28", k)], { normal: [59 + k], trial: [59 + k] });
  for (let k = 0; k < 10; k++) {
    const day = addDays("2027-01-05", k);
    assert.deepEqual(plan[day], { normal: batch.filter((i) => i.notBefore === day).map(num), trial: [] });
  }
  assert.deepEqual(plan["2027-01-15"], { normal: [], trial: [] });
});

test("integration: one missed evening only moves the rest by one slot, and all 19 still go out by 14 January", () => {
  const plan = simulate("2026-12-28", "2027-01-14", ["2027-01-08 normal 2"]);
  const went = Object.values(plan).flatMap((d) => d.normal).filter((n) => n >= 67);
  assert.deepEqual(went, batch.map(num));
  assert.ok(plan["2027-01-11"].normal.concat(plan["2027-01-12"].normal).includes(74), "मकर संक्रांति still before the festival");
});
