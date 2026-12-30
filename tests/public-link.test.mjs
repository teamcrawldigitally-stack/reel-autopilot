// The third upload route: when Instagram refuses the direct upload and no temporary Cloudflare link can be reached
// (30 Dec 2026: Story 36 failed six times that way), Instagram fetches the video from its own public GitHub link.
// Only for a page whose manifest says "publicLink": true. The other pages behave exactly as before.
//   node --test tests/
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { publicVideoLink } from "../pipeline/host-video.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SHA = "0123456789abcdef0123456789abcdef01234567";
const REPO = "some-org/some-repo";
const gh = (extra = {}) => ({ GITHUB_REPOSITORY: REPO, GITHUB_SHA: SHA, ...extra });

// ---------- unit ----------
test("the link names the exact commit this run checked out", () => {
  assert.equal(publicVideoLink("gitashlokseries", "36-still-flame.mp4", gh()), `https://raw.githubusercontent.com/${REPO}/${SHA}/queue/gitashlokseries/36-still-flame.mp4`);
});
test("no link outside GitHub Actions, or when the repository or commit looks wrong", () => {
  for (const env of [{}, { GITHUB_REPOSITORY: REPO }, { GITHUB_SHA: SHA }, gh({ GITHUB_SHA: "main" }), gh({ GITHUB_SHA: `${SHA}/../x` }), gh({ GITHUB_REPOSITORY: "a/b/c" }), gh({ GITHUB_REPOSITORY: "evil.com/@x/y" }), gh({ GITHUB_REPOSITORY: "" })])
    assert.equal(publicVideoLink("p", "v.mp4", env), null, JSON.stringify(env));
});
test("odd file names cannot leave the page's own folder", () => {
  const link = new URL(publicVideoLink("p", "../../secret file?.mp4", gh()));
  assert.equal(link.host, "raw.githubusercontent.com");
  assert.ok(link.pathname.startsWith(`/${REPO}/${SHA}/queue/p/`), link.pathname);
  assert.equal(link.search, "");
});

// ---------- integration: the real post-queue.mjs, a fake Instagram and a fake GitHub ----------
const PAGE = "zz-public-link-test";
const qDir = path.join(ROOT, "queue", PAGE);
const statePath = path.join(ROOT, "state", `${PAGE}-posted.json`);
const cleanup = () => { fs.rmSync(qDir, { recursive: true, force: true }); fs.rmSync(statePath, { force: true }); };
const FAST = "data:text/javascript," + encodeURIComponent("const s=globalThis.setTimeout;globalThis.setTimeout=(f,ms,...a)=>s(f,Math.min(ms??0,3),...a);");
const MP4 = Buffer.concat([Buffer.from([0, 0, 0, 32]), Buffer.from("ftypisom"), Buffer.alloc(64)]);

const fakeWorld = async ({ directWorks = false, fileIsPublic = true, refuseLabel = false } = {}) => {
  const calls = [];
  const server = http.createServer((req, res) => {
    const chunks = [];
    req.on("data", (c) => chunks.push(c));
    req.on("end", () => {
      const url = new URL(req.url, "http://x");
      const p = url.pathname;
      const form = req.headers["content-type"]?.includes("urlencoded") ? Object.fromEntries(new URLSearchParams(Buffer.concat(chunks).toString())) : {};
      calls.push({ method: req.method, path: p, form, auth: req.headers.authorization });
      const send = (code, body) => { res.writeHead(code, { "Content-Type": "application/json" }); res.end(JSON.stringify(body)); };
      if (p.startsWith(`/${REPO}/`)) return fileIsPublic ? (res.writeHead(200, { "Content-Type": "application/octet-stream" }), res.end(MP4)) : send(404, {});
      if (p === "/upload") return directWorks ? send(200, { success: true }) : send(400, { debug_info: { retriable: false, type: "ProcessingFailedError", message: "Request processing failed" } });
      if (p === "/17/media" && req.method === "POST") {
        if (refuseLabel && form.is_ai_generated && form.video_url) return send(400, { error: { message: "Unsupported parameter: is_ai_generated", code: 100 } });
        return send(200, { id: "c1", uri: `http://127.0.0.1:${server.address().port}/upload` });
      }
      if (p === "/17/media") return send(200, { data: [] });
      if (p === "/17/content_publishing_limit") return send(200, { data: [{ quota_usage: 0, config: { quota_total: 100 } }] });
      if (p === "/17/media_publish") return send(200, { id: "m1" });
      if (p === "/17") return send(200, { id: "17", username: "test.page", media_count: 3 });
      if (p === "/c1") return send(200, { status_code: "FINISHED" });
      if (p === "/m1") return send(200, { id: "m1", permalink: "https://www.instagram.com/reel/x/", is_ai_generated: true });
      return send(404, { error: { message: `no route ${p}` } });
    });
  });
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  return { calls, base: `http://127.0.0.1:${server.address().port}`, close: () => new Promise((r) => server.close(r)) };
};
const run = (base, args, env = {}) =>
  new Promise((resolve) => {
    const p = spawn(process.execPath, ["--import", FAST, "pipeline/post-queue.mjs", "--page", PAGE, ...args], {
      cwd: ROOT,
      env: { ...process.env, ...gh(), IG_GRAPH_BASE_URL: base, RAW_GITHUB_BASE_URL: base, IG_TOKEN_KIND: "facebook", IG_ACCESS_TOKEN: "test-token", TOKEN_KEY: "", GITHUB_STEP_SUMMARY: "", CLOUDFLARED: "no-such-program", HOST_CHECK_NO_DOH: "1", no_proxy: "127.0.0.1", NO_PROXY: "127.0.0.1", ...env },
    });
    let out = "";
    p.stdout.on("data", (d) => (out += d)); p.stderr.on("data", (d) => (out += d));
    p.on("close", (code) => resolve({ code, out }));
  });
const queue = (manifestExtra = {}) => {
  fs.mkdirSync(qDir, { recursive: true });
  fs.writeFileSync(path.join(qDir, "a.mp4"), "not a real video");
  fs.writeFileSync(path.join(qDir, "manifest.json"), JSON.stringify({ page: PAGE, perDay: 1, igUserId: "17", expectUsername: "test.page", items: [{ id: "a", title: "a", video: "a.mp4", caption: "caption", aiLabel: true }], ...manifestExtra }));
};
const linkContainers = (w) => w.calls.filter((c) => c.method === "POST" && c.path === "/17/media" && c.form.video_url);
const published = (w) => w.calls.filter((c) => c.path === "/17/media_publish").length;
const scenario = async (opts, fn) => { const w = await fakeWorld(opts); try { await fn(w); } finally { await w.close(); cleanup(); } };

test("integration: both usual routes fail, so the reel is posted once through its public link, still with the AI label", () => scenario({}, async (w) => {
  queue({ publicLink: true });
  const r = await run(w.base, ["--slot", "1"]);
  assert.equal(r.code, 0, r.out);
  assert.equal(linkContainers(w).length, 1);
  assert.equal(linkContainers(w)[0].form.video_url, `${w.base}/${REPO}/${SHA}/queue/${PAGE}/a.mp4`);
  assert.equal(linkContainers(w)[0].form.is_ai_generated, "true");
  assert.equal(published(w), 1);
  assert.equal(JSON.parse(fs.readFileSync(statePath, "utf8"))[0].via, "public GitHub link");
}));
test("integration: the access token is never sent to GitHub", () => scenario({}, async (w) => {
  queue({ publicLink: true });
  await run(w.base, ["--slot", "1"]);
  const toGitHub = w.calls.filter((c) => c.path.startsWith(`/${REPO}/`));
  assert.ok(toGitHub.length >= 1);
  for (const c of toGitHub) assert.equal(c.auth, undefined);
}));
test("integration: a page without publicLink fails as before and posts nothing", () => scenario({}, async (w) => {
  queue();
  const r = await run(w.base, ["--slot", "1"]);
  assert.equal(r.code, 1, r.out);
  assert.match(r.out, /Could not make a temporary video link/);
  assert.equal(linkContainers(w).length + published(w), 0);
  assert.equal(w.calls.some((c) => c.path.startsWith(`/${REPO}/`)), false);
}));
test("integration: when the direct upload works, the public link is never used", () => scenario({ directWorks: true }, async (w) => {
  queue({ publicLink: true });
  const r = await run(w.base, ["--slot", "1"]);
  assert.equal(r.code, 0, r.out);
  assert.equal(linkContainers(w).length, 0);
  assert.equal(published(w), 1);
}));
test("integration: if the file is not public any more, nothing is posted and the log says why", () => scenario({ fileIsPublic: false }, async (w) => {
  queue({ publicLink: true });
  const r = await run(w.base, ["--slot", "1"]);
  assert.equal(r.code, 1, r.out);
  assert.match(r.out, /public GitHub link.*not reachable/i);
  assert.equal(linkContainers(w).length + published(w), 0);
}));
test("integration: if Instagram refuses the AI label on this route, nothing is posted without it", () => scenario({ refuseLabel: true }, async (w) => {
  queue({ publicLink: true });
  const r = await run(w.base, ["--slot", "1"]);
  assert.equal(r.code, 1, r.out);
  assert.equal(published(w), 0);
}));
test("integration: a test run can check only this route, and publishes nothing", () => scenario({ directWorks: true }, async (w) => {
  queue({ publicLink: true });
  const r = await run(w.base, ["--dry-run", "--public-link"]);
  assert.equal(r.code, 0, r.out);
  assert.equal(w.calls.some((c) => c.path === "/upload"), false);
  assert.equal(linkContainers(w).length, 1);
  assert.equal(published(w), 0);
  assert.match(r.out, /public GitHub link/);
}));
test("integration: --public-link is refused in a real run", () => scenario({}, async (w) => {
  queue({ publicLink: true });
  const r = await run(w.base, ["--slot", "1", "--public-link"]);
  assert.equal(r.code, 1, r.out);
  assert.match(r.out, /only works with --dry-run/);
  assert.equal(published(w), 0);
}));
