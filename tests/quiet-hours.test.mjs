// Night guard for post-queue.mjs: a queue can say "quietHours": {"from": "23:00", "to": "11:00"} (IST),
// and no scheduled run may post inside that window (late GitHub backup runs used to post after midnight).
//   node --test tests/
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { inQuietHours } from "../pipeline/quiet-hours.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ist = (hhmm, day = "2026-12-23") => new Date(`${day}T${hhmm}:00+05:30`);
const NIGHT = { from: "23:00", to: "11:00" };

// ---------- unit ----------
test("inside a window that wraps midnight", () => {
  for (const t of ["23:00", "23:59", "00:00", "00:27", "04:45", "09:20", "10:59"]) assert.equal(inQuietHours(NIGHT, ist(t)), true, t);
});
test("outside the window", () => {
  for (const t of ["11:00", "12:47", "15:47", "18:47", "21:47", "22:59"]) assert.equal(inQuietHours(NIGHT, ist(t)), false, t);
});
test("a window inside one day", () => {
  const w = { from: "01:00", to: "05:00" };
  assert.equal(inQuietHours(w, ist("00:59")), false);
  assert.equal(inQuietHours(w, ist("01:00")), true);
  assert.equal(inQuietHours(w, ist("04:59")), true);
  assert.equal(inQuietHours(w, ist("05:00")), false);
});
test("uses IST, not the machine's clock zone", () => {
  // 19:30 UTC is 01:00 IST (quiet); 07:17 UTC is 12:47 IST (open)
  assert.equal(inQuietHours(NIGHT, new Date("2026-12-22T19:30:00Z")), true);
  assert.equal(inQuietHours(NIGHT, new Date("2026-12-23T07:17:00Z")), false);
});
test("no window means never quiet", () => {
  assert.equal(inQuietHours(undefined, ist("02:00")), false);
  assert.equal(inQuietHours(null, ist("02:00")), false);
});
test("from == to is refused (it would block either nothing or everything)", () => {
  assert.throws(() => inQuietHours({ from: "23:00", to: "23:00" }, ist("02:00")));
});
test("a malformed window is refused rather than ignored", () => {
  for (const w of [{ from: "11 PM", to: "11:00" }, { from: "23:00" }, { from: "24:00", to: "11:00" }, { from: "23:60", to: "11:00" }, "23-11", { from: 23, to: 11 }])
    assert.throws(() => inQuietHours(w, ist("02:00")), undefined, JSON.stringify(w));
});

// ---------- integration: the real post-queue.mjs on a throwaway queue ----------
const PAGE = "zz-quiet-hours-test";
const qDir = path.join(ROOT, "queue", PAGE);
const statePath = path.join(ROOT, "state", `${PAGE}-posted.json`);
const run = (now, extra = [], manifestExtra = {}) => {
  fs.mkdirSync(qDir, { recursive: true });
  fs.writeFileSync(path.join(qDir, "manifest.json"), JSON.stringify({ page: PAGE, perDay: 1, quietHours: NIGHT, items: [{ id: "t1", title: "t", video: "t1.mp4", caption: "c" }], ...manifestExtra }));
  const r = spawnSync(process.execPath, ["pipeline/post-queue.mjs", "--page", PAGE, "--slot", "1", ...extra], {
    cwd: ROOT, encoding: "utf8", env: { ...process.env, POST_QUEUE_NOW: now, IG_ACCESS_TOKEN: "", TOKEN_KEY: "" },
  });
  return { code: r.status, out: `${r.stdout}\n${r.stderr}` };
};
const cleanup = () => { fs.rmSync(qDir, { recursive: true, force: true }); fs.rmSync(statePath, { force: true }); };

test("integration: a late backup run at 01:00 IST posts nothing and exits cleanly", () => {
  try {
    const r = run("2026-12-22T19:30:00Z");
    assert.equal(r.code, 0, r.out);
    assert.match(r.out, /Quiet hours/);
    assert.equal(fs.existsSync(statePath), false);
  } finally { cleanup(); }
});
test("integration: the trial kind is held too", () => {
  try {
    const r = run("2026-12-22T22:00:00Z", ["--kind", "trial"], { trialCopy: { enabled: true } });
    assert.equal(r.code, 0, r.out);
    assert.match(r.out, /Quiet hours/);
  } finally { cleanup(); }
});
test("integration: at 12:47 IST the run goes past the guard", () => {
  try {
    const r = run("2026-12-23T07:17:00Z");
    assert.doesNotMatch(r.out, /Quiet hours/);
  } finally { cleanup(); }
});
test("integration: --force (manual post-now) is not held", () => {
  try {
    const r = run("2026-12-22T19:30:00Z", ["--force"]);
    assert.doesNotMatch(r.out, /Quiet hours/);
  } finally { cleanup(); }
});
test("integration: a queue without quietHours behaves as before at night", () => {
  try {
    const r = run("2026-12-22T19:30:00Z", [], { quietHours: undefined });
    assert.doesNotMatch(r.out, /Quiet hours/);
  } finally { cleanup(); }
});
