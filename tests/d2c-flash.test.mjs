// D2C Founders FLASH reels (22 Dec 2026): scripts, voice text, cue words and queue rules.
//   node --test tests/
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { inQuietHours } from "../pipeline/quiet-hours.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const D2C = path.join(ROOT, "d2c");
const REELS = fs.readdirSync(path.join(D2C, "src/reels")).filter((d) => /^f\d\d$/.test(d)).sort();
const load = (id, f) => JSON.parse(fs.readFileSync(path.join(D2C, "src/reels", id, f), "utf8"));
const ist = (hhmm) => new Date(`2026-12-23T${hhmm}:00+05:30`);
const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, "queue/d2cfounders/manifest.json"), "utf8"));

// ---------- unit: scripts ----------
test("there are FLASH reels", () => assert.ok(REELS.length >= 12, REELS.join(",")));

for (const id of REELS) {
  test(`${id}: 6 beats, the last is the shared send + follow ending`, () => {
    const s = load(id, "script.json");
    const beats = s.scenes ?? s.beats;
    assert.equal(beats.length, 6);
    assert.equal(beats[5].id, "b6");
    assert.equal(beats[5].visual.type, "cta");
    assert.equal(beats[5].lines[0].voice, load("f01", "script.json").scenes[5].lines[0].voice);
    assert.ok(beats[0].hook?.length >= 1, "beat 1 has hook text on screen");
  });

  test(`${id}: voice text is Devanagari with no colons, semicolons or dashes`, () => {
    for (const b of load(id, "script.json").scenes)
      for (const l of b.lines) {
        assert.doesNotMatch(l.voice, /[A-Za-z]/, `${b.id}: Latin letters in "${l.voice}"`);
        assert.doesNotMatch(l.voice, /[:;—–-]/, `${b.id}: colon/semicolon/dash in "${l.voice}"`);
      }
  });

  test(`${id}: has a post caption with sources, and example numbers say maan lo`, () => {
    const s = load(id, "script.json");
    assert.ok(s.post?.caption && s.post.sources?.length, "post.caption and post.sources");
    const example = s.post.sources.some((x) => /maan lo|example/i.test(x));
    if (example) assert.match(s.post.caption, /example numbers|maan lo/i);
    if (s.series === "news" || s.series === "data" || s.series === "story") assert.match(s.post.caption, /Source/i);
  });
}

// ---------- integration: timing + cue words (runs scripts/flash.mjs) ----------
for (const id of REELS) {
  test(`${id}: every cue word is in the voice timing and the length is 25-36 s`, () => {
    if (!fs.existsSync(path.join(D2C, "src/reels", id, "timing.json"))) return;
    const r = spawnSync("node", ["scripts/flash.mjs", "check", id], { cwd: D2C, encoding: "utf8" });
    assert.equal(r.status, 0, r.stdout + r.stderr);
    const total = load(id, "timing.json").total;
    assert.ok(total >= 25 && total <= 36, `${total} s`);
  });
}

// ---------- queue rules ----------
test("D2C queue: 2 a day, nothing posts at night", () => {
  assert.equal(manifest.perDay, 2);
  for (const t of ["22:45", "01:16", "04:13", "09:30"]) assert.equal(inQuietHours(manifest.quietHours, ist(t)), true, t);
  for (const t of ["12:57", "18:57", "20:40", "22:29"]) assert.equal(inQuietHours(manifest.quietHours, ist(t)), false, t);
});

test("D2C queue: every flash item points at a video that exists", () => {
  for (const i of manifest.items.filter((x) => x.type === "flash")) {
    assert.ok(fs.existsSync(path.join(ROOT, "queue/d2cfounders", i.video)), i.video);
    assert.ok(i.caption.length < 2000, `${i.id} caption too long`);
  }
});
