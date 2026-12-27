# prints every caption word of a reel with its start frame inside the scene:  python3 scripts/cues.py c05 [b2]
import json,sys
t=json.load(open(f"src/reels/{sys.argv[1]}/timing.json"))
for s in t["scenes"]:
    if len(sys.argv)>2 and s["id"]!=sys.argv[2]: continue
    w=s.get("words") or s.get("caps") or []
    print(s["id"],"start",round(s["start"]*30),"dur",round(s["dur"]*30),"|"," ".join(f"{x.get('d') or x.get('sp') or x.get('w')}@{round((x.get('s',0))*30)}" for x in w))
