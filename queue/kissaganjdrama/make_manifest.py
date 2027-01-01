# -*- coding: utf-8 -*-
# Writes manifest.json for @kissaganjdrama: 30 parts, 5 a day. Run: python3 queue/kissaganjdrama/make_manifest.py <items.json>
import json,sys,pathlib
rows=json.load(open(sys.argv[1],encoding='utf-8'))
TAGS={'K':'#kundali #astrology','C':'#revenge #suspense','G':'#gangster #indore','D':'#mystery #suspense','L':'#lovestory #romance'}
SLUG={'K':'don-ki-kundali','C':'chai-wala','G':'baagha-vs-bhura','D':'dulhan-gayab','L':'dushman-ki-beti'}
d=pathlib.Path(__file__).parent; old={}
if (d/'manifest.json').exists(): old=json.load(open(d/'manifest.json',encoding='utf-8'))
items=[]
for r in rows:
    p=r['part']; hook=r['title'].split(' - ',1)[1]
    cap=(f"{r['hindi']} · Part {p}: {hook}\n\n{r['line']}\n\n💬 {r['q']} कमेंट में लिखो।\n"
         f"👉 Part {p+1} सबसे पहले देखने के लिए @kissaganjdrama को फॉलो करो।\n\n"
         f"ये कहानी और इसके किरदार काल्पनिक हैं। वीडियो AI से बनाया गया है।\n\n#microdrama #hindikahani #kissaganj {TAGS[r['k']]}")
    items.append(dict(id=f"{r['no']:02d}-{SLUG[r['k']]}-part-{p}",title=r['title'],story=SLUG[r['k']],part=p,video=f"{r['no']:02d}.mp4",caption=cap,thumbOffsetMs=400,aiLabel=True))
m=dict(page='kissaganjdrama',note='5 a day at the times in "slots" (IST), in this order, by .github/workflows/post-queue-kissaganj.yml and pipeline/slot-loop.mjs. The videos are on the branch kissaganj-videos. Set paused to true to stop.',
 paused=False,igUserId=old.get('igUserId',''),expectUsername='kissaganjdrama',shareToFeed=True,perDay=5,slots=["13:00","18:00","20:00","21:30","23:00"],publicLink=True,videoBranch='kissaganj-videos',trialCopy=dict(enabled=False),items=items)
json.dump(m,open(d/'manifest.json','w',encoding='utf-8'),ensure_ascii=False,indent=1); print(len(items),max(len(i['caption']) for i in items)); print(items[0]['caption'])
