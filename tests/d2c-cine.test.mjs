// D2C Founders "Brand ka Raaz" reels (dark cinematic look, 28 Dec 2026): scripts, voice text, sums, cue words, queue.
//   node --test tests/
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const D2C = path.join(ROOT, "d2c");
const IDS = ["c01", "c02", "c03", "c04", "c05", "c06", "c07", "c08", "c09", "c10", "c11", "c12"];
const load = (id, f) => JSON.parse(fs.readFileSync(path.join(D2C, "src/reels", id, f), "utf8"));
const norm = (x) => x.toLowerCase().replace(/[^a-z0-9₹%.+]/g, "");
const rupees = (t) => [...t.matchAll(/₹([\d,]+)/g)].map((m) => Number(m[1].replace(/,/g, "")));

// ---------- unit: scripts ----------
for (const id of IDS) {
  test(`${id}: hook, 4 beats, then send + follow ending`, () => {
    const s = load(id, "script.json");
    assert.equal(s.id, id);
    assert.deepEqual(s.scenes.map((x) => x.id), ["b1", "b2", "b3", "b4", "b5", "b6"]);
    assert.equal(s.scenes[5].lines.length, 2, "b6 = send line + shared follow line");
    assert.match(s.scenes[5].lines[0].roman, /dost ko bhejo/, "send line names a friend");
    assert.equal(s.scenes[5].lines[1].voice, load("c01", "script.json").scenes[5].lines[1].voice, "same follow line everywhere");
  });

  test(`${id}: voice text is Devanagari with no colons, semicolons or dashes`, () => {
    for (const b of load(id, "script.json").scenes)
      for (const l of b.lines) {
        assert.doesNotMatch(l.voice, /[A-Za-z0-9₹%]/, `${b.id}: "${l.voice}"`);
        assert.doesNotMatch(l.voice, /[:;—–-]/, `${b.id}: "${l.voice}"`);
      }
  });

  test(`${id}: voice and on-screen words pause in the same places`, () => {
    for (const b of load(id, "script.json").scenes)
      for (const l of b.lines) {
        const v = (l.voice.match(/[।,?]/g) ?? []).map((c) => (c === "।" ? "." : c)).join("");
        const r = (l.roman.match(/[.,?](?=\s|$)/g) ?? []).join("");
        assert.equal(r, v, `${b.id}: "${l.roman}" / "${l.voice}"`);
      }
  });

  test(`${id}: no jargon in the hook, and it does not call out founders`, () => {
    const hook = load(id, "script.json").scenes[0].lines.map((l) => l.roman).join(" ");
    assert.doesNotMatch(hook, /\b(D2C|RTO|CAC|AOV|ROAS|CTR|founder)\b/i, hook);
  });

  test(`${id}: caption has the send ask, honest labels and sources`, () => {
    const p = load(id, "script.json").post;
    assert.ok(p.title && p.hook && p.caption && p.sources.length);
    assert.match(p.caption, /bhejo/i);
    assert.ok(p.caption.length < 1800, String(p.caption.length));
    if (p.example) assert.match(p.caption, /example|maan lo/i);
    else assert.match(p.caption, /Source/i);
    const said = load(id, "script.json").scenes.map((s) => s.lines.map((l) => l.roman).join(" ")).join(" ");
    if (p.example && id !== "c01" && id !== "c06") assert.match(said, /maan lo/i, "example numbers are said to be examples");
  });
}

// ---------- unit: sums on screen add up ----------
test("c02: every part of the ₹999 T-shirt adds up to ₹999", () => {
  const s = load("c02", "script.json");
  assert.equal(s.data.parts.reduce((a, p) => a + p.rs, 0), 999);
  const said = rupees(s.scenes.map((x) => x.lines.map((l) => l.roman).join(" ")).join(" "));
  for (const p of s.data.parts) assert.ok(said.includes(p.rs), `${p.label} ₹${p.rs} is spoken`);
});
test("c06: the extra item really crosses the free-delivery line", () => {
  const d = load("c06", "script.json").data;
  assert.ok(d.cart < d.line && d.cart + d.extra >= d.line);
});
test("c07: the costs under the water leave what the voice says", () => {
  const d = load("c07", "script.json").data;
  assert.equal(d.sale - d.costs.reduce((a, c) => a + c.rs, 0), d.left);
  assert.equal(d.left, 20000);
});
test("c01: people in the test add up to 100 both times", () => {
  const d = load("c01", "script.json").data;
  assert.equal(d.before[0] + d.before[1], 100);
  assert.equal(d.after[0] + d.after[1] + d.after[2], 100);
});

// ---------- integration: voice timing and cue words used by the scenes ----------
for (const id of IDS) {
  test(`${id}: 28-46 s once voiced, and no scene is silent`, () => {
    const f = path.join(D2C, "src/reels", id, "timing.json");
    if (!fs.existsSync(f)) return;
    const t = load(id, "timing.json");
    assert.ok(t.total >= 28 && t.total <= 46, `${t.total} s`);
    for (const s of t.scenes) assert.ok(s.audio, `${s.id} has a voice file`);
  });

  test(`${id}: every cue word used in the scenes is spoken in that beat`, () => {
    const tsx = path.join(D2C, "src/cine", `${id.toUpperCase()}.tsx`);
    const tj = path.join(D2C, "src/reels", id, "timing.json");
    if (!fs.existsSync(tsx) || !fs.existsSync(tj)) return;
    const t = load(id, "timing.json");
    const src = fs.readFileSync(tsx, "utf8");
    const cues = [...src.matchAll(/["'`](b\d)(?:\.end)?:([^"'`]+?)["'`]/g)];
    for (const [, beat, rest] of cues) {
      if (rest.includes("${")) continue; // built in a loop, the plain cue beside it is checked
      const m = rest.match(/^(.*?)(?:#(\d+))?([+-]\d+)?$/);
      const key = norm(m[1]), nth = Number(m[2] ?? 1);
      const words = t.scenes.find((s) => s.id === beat)?.words ?? [];
      const hits = words.filter((w) => norm(w.sp) === key || norm(w.d) === key || norm(w.sp).startsWith(key));
      assert.ok(hits.length >= nth, `${beat}:${rest} not spoken. Words: ${words.map((w) => w.d).join(" ")}`);
    }
  });
}

// ---------- queue ----------
test("queue: every cine reel points at a video that exists, no Astro or Gita item inside", () => {
  const m = JSON.parse(fs.readFileSync(path.join(ROOT, "queue/d2cfounders/manifest.json"), "utf8"));
  const items = m.items.filter((x) => x.type === "cine");
  for (const i of items) {
    assert.ok(fs.existsSync(path.join(ROOT, "queue/d2cfounders", i.video)), i.video);
    assert.match(i.audioName, /^D2C Founders/);
  }
  assert.equal(new Set(m.items.map((i) => i.id)).size, m.items.length, "no duplicate ids");
});

// ---------- the scenes themselves ----------
for (const id of IDS) {
  test(`${id}: no big title sits on top of another one, and every line stays long enough to read`, async () => {
    const { checkTitles } = await import("../d2c/scripts/title_check.mjs");
    assert.deepEqual(checkTitles(id), []);
  });

  test(`${id}: every 3D picture and sound named in the scene file exists`, () => {
    const src = fs.readFileSync(path.join(D2C, "src/cine", `${id.toUpperCase()}.tsx`), "utf8");
    const layers = JSON.parse(fs.readFileSync(path.join(D2C, "public/cine/layers.json"), "utf8"));
    for (const n of new Set([...src.matchAll(/"((?:c\d\d|common)\/[A-Za-z0-9_]+)"/g)].map((m) => m[1]))) {
      if (n.endsWith("/thumb")) { assert.ok(fs.existsSync(path.join(D2C, "public/cine", `${n}.webp`)), n); continue; }
      assert.ok(layers[n], `${n} is not in layers.json`);
      assert.ok(fs.existsSync(path.join(D2C, "public/cine", `${n}.webp`)), `${n}.webp is missing`);
    }
    for (const n of new Set([...src.matchAll(/ s: "([a-z_]+)"/g)].map((m) => m[1]))) assert.ok(fs.existsSync(path.join(D2C, "public/sfx", `${n}.wav`)), `sound ${n} is missing`);
  });
}

test("case studies: two dated sources, no paid-post doubt, the brand is not in the hook", () => {
  const cases = IDS.map((id) => load(id, "script.json")).filter((s) => s.brand);
  assert.ok(cases.length >= 2);
  for (const s of cases) {
    assert.ok(s.post.sources.length >= 2, s.id);
    for (const x of s.post.sources) assert.match(x, /20\d\d/, `${s.id}: source without a year: ${x}`);
    assert.match(s.post.caption, /paid post nahi/i, s.id);
    assert.doesNotMatch(s.scenes[0].lines[0].roman, new RegExp(s.brand, "i"), `${s.id}: the name is the reveal, not the hook`);
  }
});

test("queue: clay-cinema reels have their video, caption, sources and a cover time", () => {
  const m = JSON.parse(fs.readFileSync(path.join(ROOT, "queue/d2cfounders/manifest.json"), "utf8"));
  const mine = m.items.filter((i) => i.type === "cine");
  assert.equal(new Set(m.items.map((i) => i.id)).size, m.items.length, "ids are unique");
  for (const i of mine) {
    const id = i.id.split("-")[1];
    assert.ok(IDS.includes(id), i.id);
    assert.equal(i.caption, load(id, "script.json").post.caption, `${i.id}: caption differs from the script file`);
    assert.ok(i.sources.length && i.thumbOffsetMs > 0 && i.title.length > 8, i.id);
  }
});

// ---------- news template: a scene never starts with an empty stage ----------
test("news template: every scene type that waits for a word shows something while it waits", () => {
  const s = fs.readFileSync(path.join(D2C, "src/cine/News.tsx"), "utf8");
  const part = (k) => s.slice(s.indexOf(`case "${k}": {`), s.indexOf("break;", s.indexOf(`case "${k}": {`)));
  for (const k of ["big", "quote"]) assert.match(part(k), /<Wait /, `${k}: a "?" stands where the number or line lands`);
  for (const k of ["math", "list"]) assert.match(part(k), /<Ghost /, `${k}: empty rows wait for the text`);
  assert.match(part("vs"), />\?<\/span>/, "vs: both cards stand there with a ?");
  assert.match(part("bars"), /wait \? 0 : w/, "bars: empty tracks first");
  assert.match(part("chat"), /prev \+ 8/, "chat: typing dots");
});

test("news template: only real numbers in a headline turn gold", () => {
  const src = fs.readFileSync(path.join(D2C, "src/cine/News.tsx"), "utf8").match(/const isNum = \(w: string\) => (\/.*\/)\.test/)[1];
  const re = new RegExp(src.slice(1, -1));
  for (const w of ["₹731.2", "35.9%", "28", "$5M", "+40%", "2,00,000"]) assert.ok(re.test(w), w);
  for (const w of ["D2C", "FY26", "UPAR", "(MAMAEARTH):"]) assert.ok(!re.test(w), w);
});
