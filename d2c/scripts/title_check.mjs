// Finds big titles that sit on top of each other, and titles that show for too short a time.
//   node scripts/title_check.mjs [c04 …]     (reads src/cine/CNN.tsx + timing.json; exit code 1 when something is wrong)
import fs from "node:fs";
import path from "node:path";
import { createTimeline } from "../src/lib/timeline.ts";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
export const checkTitles = (id) => {
  const src = fs.readFileSync(path.join(root, `src/cine/${id.toUpperCase()}.tsx`), "utf8");
  const timing = JSON.parse(fs.readFileSync(path.join(root, `src/reels/${id}/timing.json`), "utf8"));
  const tl = createTimeline(timing), out = [];
  const cue = (c) => { // same rules as resolveCue in src/cine/kit.tsx, frame counted inside the scene
    if (typeof c === "number") return c;
    const m = c.match(/^(b\d)(\.end)?(?::(.+?))?(?:#(\d+))?([+-]\d+)?$/), off = Number(m[5] ?? 0);
    return m[3] ? (m[2] ? tl.cueEnd(m[1], m[3], Number(m[4] ?? 1)) + off : tl.cue(m[1], m[3], Number(m[4] ?? 1)) + off) : (m[2] ? tl.sceneFrames(m[1]).dur : 0) + off;
  };
  const scenes = [...src.matchAll(/const (B\d): React\.FC = \(\) => \{([\s\S]*?)\n\};/g)];
  for (const [, name, body] of scenes) {
    const id2 = name.toLowerCase(), dur = tl.sceneFrames(id2).dur, q = cue;
    const vars = {};
    for (const m of body.matchAll(/(\w+) = (q\("[^"]+"\)(?:\s*[-+]\s*\d+)?)/g)) vars[m[1]] = new Function("q", `return ${m[2]}`)(q);
    const ev = (e) => { e = e.trim().replace(/^\{|\}$/g, ""); return q(new Function("q", ...Object.keys(vars), `return ${e}`)(q, ...Object.values(vars))); };
    const ts = [];
    for (const m of body.matchAll(/<Title\b([^\n]*?)\/>/g)) {
      const at = [...m[1].matchAll(/at: ([^}]+?)(?:, size[^}]*)?\s*\}/g)].map((x) => ev(x[1])), o = m[1].match(/out=(\{[^}]+\}|"[^"]+")/), t = [...m[1].matchAll(/t: "([^"]+)"/g)].map((x) => x[1]).join(" / ");
      ts.push({ t, a: at[0], last: at[at.length - 1], o: o ? ev(o[1]) : dur });
    }
    ts.sort((a, b) => a.a - b.a);
    ts.forEach((x, i) => {
      if (x.o - x.last < 11) out.push(`${id} ${id2}: "${x.t}" last line is on screen only ${Math.round(x.o - x.last)} frames`);
      const n = ts[i + 1];
      if (n && x.o - n.a > 3) out.push(`${id} ${id2}: "${x.t}" (until ${Math.round(x.o)}) is under "${n.t}" (from ${Math.round(n.a)})`);
      if (n && n.a - x.o > 40) out.push(`${id} ${id2}: no title for ${Math.round(n.a - x.o)} frames after "${x.t}"`);
    });
    if (!ts.length) out.push(`${id} ${id2}: no title found`);
  }
  return out;
};
if (process.argv[1] && import.meta.url.endsWith(path.basename(process.argv[1]))) {
  const ids = process.argv.slice(2).length ? process.argv.slice(2) : ["c01", "c02", "c03", "c04", "c05", "c06", "c07", "c08", "c09", "c10"];
  const all = ids.flatMap(checkTitles); console.log(all.length ? all.join("\n") : `titles fine in ${ids.length} reels`); process.exit(all.length ? 1 : 0);
}
