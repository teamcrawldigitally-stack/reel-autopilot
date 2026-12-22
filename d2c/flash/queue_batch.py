#!/usr/bin/env python3
"""Adds finished FLASH reels (d2c/out/final/fNN.mp4) to queue/d2cfounders in the planned order.
Idempotent: items already in the manifest are left alone. Never touches posted items."""
import json, os, shutil

D2C = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
REPO = os.path.dirname(D2C)
QDIR = os.path.join(REPO, "queue", "d2cfounders")
MAN = os.path.join(QDIR, "manifest.json")

ORDER = ["f01", "f03", "f09", "f02", "f05", "f10", "f07", "f11", "f04", "f06", "f12", "f08"]
FIRST_NUM = 53

m = json.load(open(MAN))
m["perDay"] = 2
m["postWindowIST"] = ["11:00", "22:30"]
m["schedule"] = ("2 reels a day from 23 Dec 2026 (Claude, after Akshay asked on 22 Dec for more content and more views): "
                 "normal posts 12:57 PM and 6:57 PM IST; trial copies 3 hours later when Instagram allows them. "
                 "postWindowIST stops late GitHub runs from posting at night. The daily news task (10:37 AM IST) puts a same-day reel first in the queue.")
m["note"] = ("Posted in this order by .github/workflows/post-queue-d2c.yml. New FLASH reels (d2c/FLASH.md) are added by Claude; "
             "a same-day news reel goes right before the first unposted item. Set paused to true to stop posting. pinnedComment is not posted automatically.")
have = {i["id"] for i in m["items"]}
added = []
for n, fid in enumerate(ORDER):
    s = json.load(open(os.path.join(D2C, "src", "reels", fid, "script.json")))
    slug = s["id"]  # e.g. f01-rules
    item_id = f"{FIRST_NUM + n}-{slug}"
    if item_id in have:
        continue
    src = os.path.join(D2C, "out", "final", f"{fid}.mp4")
    if not os.path.exists(src):
        break  # keep the order: stop at the first reel that is not rendered yet
    video = f"{item_id}.mp4"
    shutil.copyfile(src, os.path.join(QDIR, video))
    title = f"{s['tag']} · {s['post']['title']}"
    m["items"].append({
        "id": item_id,
        "title": title,
        "video": video,
        "caption": s["post"]["caption"],
        "audioName": f"D2C Founders · {title}",
        "thumbOffsetMs": 700,
        "look": "cartoon",
        "type": "flash",
        "series": s.get("series", ""),
        "hook": s["post"]["hook"],
        "sources": s["post"]["sources"],
    })
    added.append(item_id)
with open(MAN, "w") as f:
    json.dump(m, f, ensure_ascii=False, indent=2)
    f.write("\n")
print("added:", added)
