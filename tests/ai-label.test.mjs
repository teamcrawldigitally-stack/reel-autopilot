// Instagram's AI label for realistic AI video: a queue item with "aiLabel": true is posted with is_ai_generated=true
// (Content Publishing API, since 22 June 2026). If Instagram refuses the label, nothing is posted without it.
// Also: "--item <id>" lets a test run check one chosen reel with Instagram before its day, and never publishes.
//   node --test tests/
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { containerForm } from "../pipeline/instagram.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

// ---------- unit ----------
test("the label is sent only when the item asks for it", () => {
  assert.equal(containerForm({ caption: "c", aiLabel: true }).is_ai_generated, "true");
  for (const v of [undefined, false, null, "", "false", 0]) assert.equal("is_ai_generated" in containerForm({ caption: "c", aiLabel: v }), false, String(v));
});
test("the label does not change the other fields", () => {
  const { is_ai_generated, ...rest } = containerForm({ caption: "c", thumbOffsetMs: 1500, audioName: "a", aiLabel: true });
  assert.deepEqual(rest, containerForm({ caption: "c", thumbOffsetMs: 1500, audioName: "a" }));
});

// ---------- integration: the real post-queue.mjs against a fake Instagram ----------
const PAGE = "zz-ai-label-test";
const qDir = path.join(ROOT, "queue", PAGE);
const statePath = path.join(ROOT, "state", `${PAGE}-posted.json`);
const cleanup = () => { fs.rmSync(qDir, { recursive: true, force: true }); fs.rmSync(statePath, { force: true }); };
const FAST = "data:text/javascript," + encodeURIComponent("const s=globalThis.setTimeout;globalThis.setTimeout=(f,ms,...a)=>s(f,Math.min(ms??0,3),...a);");

const fakeInstagram = async ({ refuseLabel = false, labelShown = true } = {}) => {
  const calls = [];
  const server = http.createServer((req, res) => {
    const chunks = [];
    req.on("data", (c) => chunks.push(c));
    req.on("end", () => {
      const url = new URL(req.url, "http://x");
      const form = req.headers["content-type"]?.includes("urlencoded") ? Object.fromEntries(new URLSearchParams(Buffer.concat(chunks).toString())) : {};
      calls.push({ method: req.method, path: url.pathname, query: Object.fromEntries(url.searchParams), form });
      const send = (code, body) => { res.writeHead(code, { "Content-Type": "application/json" }); res.end(JSON.stringify(body)); };
      const p = url.pathname;
      if (p === "/upload") return send(200, { success: true });
      if (p === "/17/media" && req.method === "POST") {
        if (refuseLabel && form.is_ai_generated) return send(400, { error: { message: "Unsupported parameter: is_ai_generated", code: 100 } });
        return send(200, { id: "c1", uri: `http://127.0.0.1:${server.address().port}/upload` });
      }
      if (p === "/17/media") return send(200, { data: [] });
      if (p === "/17/content_publishing_limit") return send(200, { data: [{ quota_usage: 0, config: { quota_total: 100 } }] });
      if (p === "/17/media_publish") return send(200, { id: "m1" });
      if (p === "/17") return send(200, { id: "17", username: "test.page", media_count: 3 });
      if (p === "/c1") return send(200, { status_code: "FINISHED" });
      if (p === "/m1") return send(200, { id: "m1", permalink: "https://www.instagram.com/reel/x/", is_ai_generated: labelShown });
      return send(404, { error: { message: `no route ${p}` } });
    });
  });
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  return { calls, base: `http://127.0.0.1:${server.address().port}`, close: () => new Promise((r) => server.close(r)) };
};
const run = (base, args = []) =>
  new Promise((resolve) => {
    const p = spawn(process.execPath, ["--import", FAST, "pipeline/post-queue.mjs", "--page", PAGE, ...args], {
      cwd: ROOT, env: { ...process.env, IG_GRAPH_BASE_URL: base, IG_TOKEN_KIND: "facebook", IG_ACCESS_TOKEN: "test-token", TOKEN_KEY: "", GITHUB_STEP_SUMMARY: "", no_proxy: "127.0.0.1", NO_PROXY: "127.0.0.1" },
    });
    let out = "";
    p.stdout.on("data", (d) => (out += d)); p.stderr.on("data", (d) => (out += d));
    p.on("close", (code) => resolve({ code, out }));
  });
const queue = (items) => {
  fs.mkdirSync(qDir, { recursive: true });
  for (const i of items) fs.writeFileSync(path.join(qDir, i.video), "not a real video");
  fs.writeFileSync(path.join(qDir, "manifest.json"), JSON.stringify({ page: PAGE, perDay: 1, igUserId: "17", expectUsername: "test.page", items }));
};
const item = (id, extra = {}) => ({ id, title: id, video: `${id}.mp4`, caption: `caption of ${id}`, ...extra });
const containers = (ig) => ig.calls.filter((c) => c.method === "POST" && c.path === "/17/media");
const published = (ig) => ig.calls.filter((c) => c.path === "/17/media_publish");
const scenario = async (opts, fn) => { const ig = await fakeInstagram(opts); try { await fn(ig); } finally { await ig.close(); cleanup(); } };

test("integration: a labelled reel is posted with the label, and the log says so", () => scenario({}, async (ig) => {
  queue([item("film", { aiLabel: true })]);
  const r = await run(ig.base, ["--slot", "1"]);
  assert.equal(r.code, 0, r.out);
  assert.equal(containers(ig)[0].form.is_ai_generated, "true");
  assert.equal(published(ig).length, 1);
  assert.match(r.out, /AI label: on/);
  assert.equal(JSON.parse(fs.readFileSync(statePath, "utf8"))[0].aiLabel, true);
}));
test("integration: an ordinary reel is posted as before, with no label field", () => scenario({}, async (ig) => {
  queue([item("flat")]);
  const r = await run(ig.base, ["--slot", "1"]);
  assert.equal(r.code, 0, r.out);
  assert.equal("is_ai_generated" in containers(ig)[0].form, false);
  assert.equal(published(ig).length, 1);
  assert.doesNotMatch(r.out, /AI label/);
}));
test("integration: if Instagram refuses the label, nothing is posted and the run fails", () => scenario({ refuseLabel: true }, async (ig) => {
  queue([item("film", { aiLabel: true })]);
  const r = await run(ig.base, ["--slot", "1"]);
  assert.equal(r.code, 1, r.out);
  assert.match(r.out, /is_ai_generated/);
  assert.equal(published(ig).length, 0);
  assert.equal(fs.existsSync(statePath), false);
}));
test("integration: if Instagram does not show the label after posting, the log warns", () => scenario({ labelShown: false }, async (ig) => {
  queue([item("film", { aiLabel: true })]);
  const r = await run(ig.base, ["--slot", "1"]);
  assert.equal(r.code, 0, r.out);
  assert.match(r.out, /AI label: NOT shown/);
}));

test("integration: a test run can check one chosen reel before its day, and publishes nothing", () => scenario({}, async (ig) => {
  queue([item("today"), item("film", { aiLabel: true, notBefore: "2999-01-01" })]);
  const r = await run(ig.base, ["--dry-run", "--item", "film"]);
  assert.equal(r.code, 0, r.out);
  assert.equal(containers(ig)[0].form.caption, "caption of film");
  assert.equal(containers(ig)[0].form.is_ai_generated, "true");
  assert.equal(published(ig).length, 0);
  assert.equal(fs.existsSync(statePath), false);
}));
test("integration: --item is refused in a real run, so it can never post out of turn", () => scenario({}, async (ig) => {
  queue([item("today"), item("film", { notBefore: "2999-01-01" })]);
  for (const args of [["--item", "film"], ["--force", "--item", "film"], ["--slot", "1", "--item", "film"]]) {
    const r = await run(ig.base, args);
    assert.equal(r.code, 1, r.out);
    assert.match(r.out, /only works with --dry-run/);
  }
  assert.equal(containers(ig).length + published(ig).length, 0);
}));
test("integration: an unknown item is refused", () => scenario({}, async (ig) => {
  queue([item("today")]);
  const r = await run(ig.base, ["--dry-run", "--item", "nope"]);
  assert.equal(r.code, 1, r.out);
  assert.match(r.out, /not in the queue/);
}));
