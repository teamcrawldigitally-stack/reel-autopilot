"""Every cue word in the "chart" reels must be spoken in its own scene, otherwise the animation falls back to a fixed frame."""
import json, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
norm = lambda s: re.sub(r"[^\w\u0900-\u097F]+", "", s)

def words(o, path=""):
    if isinstance(o, dict):
        for k, v in o.items():
            if k == "word" and v: yield path, v
            elif k in ("heart", "heartAsk", "burst") and isinstance(v, str): yield f"{path}.{k}", v
            elif k == "words" and isinstance(v, list): yield from ((f"{path}.words[{i}]", w) for i, w in enumerate(v))
            else: yield from words(v, f"{path}.{k}")
    elif isinstance(o, list):
        for i, v in enumerate(o): yield from words(v, f"{path}[{i}]")

def test_all():
    bad = []
    for m in json.load(open(os.path.join(ROOT, "samples/jan2027b-meta.json"), encoding="utf-8")):
        for si, sc in enumerate(json.load(open(os.path.join(ROOT, "samples", m["name"] + ".json"), encoding="utf-8"))["scenes"]):
            toks = {norm(t) for t in sc["voiceover"].split()}
            assert ":" not in sc["voiceover"], (m["name"], si, "colon makes the voice pause")
            bad += [f"{m['name']} scene {si + 1} {p}: '{w}'" for p, w in words(sc) if norm(w) not in toks]
    assert not bad, "\n".join(bad)

if __name__ == "__main__":
    test_all(); print("ok")
