// Pure helpers of the "chart" look (src/chart/logic.ts): chip placement, timeline maths, counting, planet tracks.
import { test } from "node:test";
import assert from "node:assert/strict";
import { barRect, CENTROID, dateLabel, dayX, HOUSES, houseAhead, occupancy, planetState, slotPos, walkHouses } from "../src/chart/logic.ts";

const poly = (h) => HOUSES[h].split(" ").map((p) => p.split(",").map(Number));
const inside = ([x, y], pts) => {
  let c = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const [xi, yi] = pts[i], [xj, yj] = pts[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
};

test("every house centre and every single chip sits inside its own house", () => {
  for (let h = 1; h <= 12; h++) {
    assert.ok(inside(CENTROID[h], poly(h)), `centroid ${h}`);
    assert.ok(inside(slotPos(h, 0, 1), poly(h)), `chip ${h}`);
  }
});

test("two chips in one house never overlap (chip = 30 x 17 units)", () => {
  for (let h = 1; h <= 12; h++) {
    const [a, b] = [slotPos(h, 0, 2), slotPos(h, 1, 2)];
    assert.ok(Math.abs(a[0] - b[0]) >= 31 || Math.abs(a[1] - b[1]) >= 18, `house ${h}: ${a} ${b}`);
  }
});

test("three chips in a diamond house never overlap", () => {
  for (const h of [1, 4, 7, 10]) {
    const p = [0, 1, 2].map((k) => slotPos(h, k, 3));
    for (let i = 0; i < 3; i++) for (let j = i + 1; j < 3; j++) assert.ok(Math.abs(p[i][0] - p[j][0]) >= 31 || Math.abs(p[i][1] - p[j][1]) >= 18, `house ${h}`);
  }
});

test("occupancy groups only the visible planets, in show order", () => {
  assert.deepEqual(occupancy({ गुरु: 4, केतु: 4, शनि: 12 }, ["केतु", "गुरु"]), { 4: ["केतु", "गुरु"] });
});

test("timeline: 1 Jan is the left edge, 31 Dec the right edge, order is kept", () => {
  assert.equal(dayX("2027-01-01", 365), 0);
  assert.equal(dayX("2027-12-31", 365), 364);
  const r = barRect("2027-06-26", "2027-11-26", 365);
  assert.equal(r.x, 176);
  assert.equal(r.w, 153);
  assert.throws(() => barRect("2027-06-26", "2027-06-01", 365), /before/);
  assert.throws(() => dayX("2027-13-01", 365), /date/);
});

test("date labels read naturally at the year edges", () => {
  assert.equal(dateLabel("2027-01-01", "2027-12-31"), "पूरे साल");
  assert.equal(dateLabel("2027-01-01", "2027-06-03"), "3 जून तक");
  assert.equal(dateLabel("2027-11-26", "2027-12-31"), "26 नवं से");
  assert.equal(dateLabel("2027-06-26", "2027-11-26"), "26 जून – 26 नवं");
});

test("counting: मेष to तुला is 7, and it wraps past मीन", () => {
  assert.equal(walkHouses(1, 7).length, 7);
  assert.deepEqual(walkHouses(11, 2), [11, 12, 1, 2]);
  assert.equal(houseAhead(4, 7), 10); // कर्क से सातवाँ = मकर
  assert.equal(houseAhead(4, 9), 12); // कर्क से नौवाँ = मीन
});

test("planet track: holds, glides on its cue, and moves given on one frame go together", () => {
  const ev = [{ frame: 100, name: "शनि", to: 1 }, { frame: 200, name: "गुरु", to: 5 }, { frame: 200, name: "शनि", to: 12 }];
  const start = { शनि: 12, गुरु: 4 };
  assert.deepEqual(planetState(start, ev, 50).cur, start);
  const mid = planetState(start, ev, 105);
  assert.equal(mid.prev.शनि, 12);
  assert.equal(mid.cur.शनि, 1);
  assert.ok(mid.t > 0 && mid.t < 1);
  const late = planetState(start, ev, 400);
  assert.deepEqual(late.cur, { शनि: 12, गुरु: 5 });
  assert.equal(late.t, 1);
  assert.deepEqual(late.prev, { शनि: 1, गुरु: 4 });
});

test("planet track: an instant event leaves no glide", () => {
  const s = planetState({ गुरु: 4 }, [{ frame: 10, name: "गुरु", to: 5, instant: true }], 11);
  assert.equal(s.prev.गुरु, 5);
  assert.equal(s.cur.गुरु, 5);
});
