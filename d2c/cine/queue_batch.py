#!/usr/bin/env python3
"""Puts finished clay-cinema reels in the D2C Founders queue, right before the first reel that is not posted yet.
python3 cine/queue_batch.py c03 c01 c02 …      (posting order; a reel already in the queue is skipped)
Videos come from out/cine/<id>-<slug>.mp4. Posted reels are never moved."""
import json, os, shutil, sys
D2C = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); ROOT = os.path.dirname(D2C)
Q = os.path.join(ROOT, "queue/d2cfounders"); MF = os.path.join(Q, "manifest.json")
m = json.load(open(MF)); state = json.load(open(os.path.join(ROOT, "state/d2cfounders-posted.json")))
rows = state if isinstance(state, list) else state.get("posted", state.get("items", []))
posted = {r["id"] if isinstance(r, dict) else r for r in rows}
num = max(int(i["id"].split("-")[0]) for i in m["items"]) + 1
at = next((k for k, i in enumerate(m["items"]) if i["id"] not in posted), len(m["items"]))
for rid in sys.argv[1:]:
    s = json.load(open(os.path.join(D2C, "src/reels", rid, "script.json"))); p = s["post"]; key = f"{rid}-{s['slug']}"
    if any(i["id"].endswith(key) for i in m["items"]): print("already queued", key); at = next(k for k, i in enumerate(m["items"]) if i["id"].endswith(key)) + 1; continue
    src = os.path.join(D2C, "out/cine", key + ".mp4"); iid = f"{num}-{key}"; num += 1
    if not os.path.exists(src): sys.exit(f"video missing: {src}")
    shutil.copyfile(src, os.path.join(Q, iid + ".mp4"))
    m["items"].insert(at, dict(id=iid, title=(f"{s['tag']} · {p['title']}" if s.get("brand") else f"BRAND KA RAAZ #{int(s['no'])} · {p['title']}"), video=iid + ".mp4", caption=p["caption"], audioName=f"D2C Founders · {p['title']}", thumbOffsetMs=700,
                               look="clay cinema 3D", type="cine", series="case-study" if s.get("brand") else "brand-ka-raaz", hook=p["hook"], sources=p["sources"])); at += 1
    print("queued", iid)
json.dump(m, open(MF, "w"), ensure_ascii=False, indent=2); open(MF, "a").write("\n")
print("next to post:", [i["id"] for i in m["items"] if i["id"] not in posted])
