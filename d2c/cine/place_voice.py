#!/usr/bin/env python3
"""Copies the Sarvam clips listed in cine/voice_map.txt ("reel scene_n hash") to public/<reel>/vo/lines/.
The follow line is shared by every reel.   python3 cine/place_voice.py [folder with the wavs]"""
import os, shutil, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = sys.argv[1] if len(sys.argv) > 1 else "/mnt/user-data/uploads/Astro24x7"
rows = [l.split() for l in open(os.path.join(ROOT, "cine/voice_map.txt")) if l.strip()]
reels = sorted({r for r, _, _ in rows if r != "follow"})
n = 0
def put(reel, name, h):
    global n
    src = f"{SRC}/sarvam-tts-{h}.wav"
    if not os.path.exists(src): print("MISSING", reel, name, h); return
    d = f"{ROOT}/public/{reel}/vo/lines"; os.makedirs(d, exist_ok=True)
    shutil.copyfile(src, f"{d}/{name}.wav"); n += 1
for reel, name, h in rows:
    for r in (reels if reel == "follow" else [reel]): put(r, name, h)
print("placed", n)
