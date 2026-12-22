"""Every cue word in the Jan 2027 Astro scripts must be a spoken token of its own scene,
otherwise the animation falls back to a fixed frame."""
import json, os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
norm = lambda s: re.sub(r"[^\w\u0900-\u097F]+", "", s)

def cues(sc):
    for k, v in sc.items():
        if k.endswith("Word") and isinstance(v, str): yield k, v
    for key in ("rows", "chips", "houses", "items", "grid"):
        for i, it in enumerate(sc.get(key) or []):
            if it.get("word"): yield f"{key}[{i}]", it["word"]
    g = sc.get("gochar") or {}
    for i, p in enumerate(g.get("planets", [])):
        for k in ("moveWord", "tagWord"):
            if p.get(k): yield f"gochar.planets[{i}].{k}", p[k]
    for i, l in enumerate(g.get("lit", [])):
        if l.get("word"): yield f"gochar.lit[{i}]", l["word"]

def check(path):
    bad = []
    d = json.load(open(path, encoding="utf-8"))
    for si, sc in enumerate(d["scenes"]):
        toks = {norm(t) for t in sc["voiceover"].split()}
        for where, w in cues(sc):
            if norm(w) not in toks: bad.append(f"{os.path.basename(path)} scene {si+1} {where}: '{w}'")
    return bad

def test_all():
    meta = json.load(open(os.path.join(ROOT, "samples/jan2027-meta.json"), encoding="utf-8"))
    bad = sum((check(os.path.join(ROOT, "samples", m["name"] + ".json")) for m in meta), [])
    assert not bad, "\n".join(bad)

if __name__ == "__main__":
    test_all(); print("ok")
