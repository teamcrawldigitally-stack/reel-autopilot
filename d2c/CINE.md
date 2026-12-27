# Clay cinema reels ("Brand ka Raaz")

Made 28 Dec 2026. In November 11 of 35 reels passed 800 views; none of the 25 reels since 2 December did (best 615, the last ten 34 to 139). Two things changed:

1. **Topic**: stories every shopper understands (popcorn sizes, ₹999, 10-minute delivery), with one lesson for sellers in the last third. No RTO / CAC / AOV words in the hook.
2. **Look**: dark 3D clay sets, one big picture per scene, Anton headlines, camera moves. No pastel slides, no white cards.

## Files

| What | Where |
|---|---|
| Scripts, captions, sources | `cine/make_scripts.py` → `src/reels/cNN/script.json` |
| Voice clips | Sarvam `bulbul:v4-flash`, `aditya_hi_conversational`, pace 1.15, 44.1 kHz. Map: `cine/voice_map.txt`, placed by `cine/place_voice.py` |
| Word timing | `node scripts/timing.mjs cNN` |
| 3D pictures | `blender/lib3d.py` (light, camera, layers), `blender/props3d.py` (people, shop, phone, scooter, groceries), `blender/sprites.py` (small shared things), `blender/cNN.py` (sets) → `public/cine/**.webp` + `layers.json` |
| Moving scenes | `src/cine/kit.tsx`, `src/cine/frame.tsx`, `src/cine/CNN.tsx`, listed in `src/cine/reels.ts` |
| Sounds | `scripts/make_cine_sfx.py` → `public/sfx/c_*.wav` |
| Test frames / render | `node scripts/cine.mjs stills cNN b1:0.3 …`, `node scripts/cine.mjs render cNN out/cine/cNN-slug.mp4` |
| Cover for the chat bubble | `scripts/cine_thumb.sh cNN 20` |
| Queue | `python3 cine/queue_batch.py cNN …` |
| Tests | `node --test tests/d2c-cine.test.mjs` |

## Setting up the 3D renderer (once per fresh machine)

```bash
mkdir -p /tmp/b3d && cd /tmp/b3d && python3 -m venv venv && ./venv/bin/pip install bpy pillow numpy
# headline font for 3D text
python3 -c "from fontTools.ttLib import TTFont; f=TTFont('d2c/public/fonts/AntonRupee.woff2'); f.flavor=None; f.save('/tmp/b3d/AntonRupee.ttf')"
cd d2c/blender && /tmp/b3d/venv/bin/python c01.py            # every picture of reel c01
/tmp/b3d/venv/bin/python c01.py c01/tubL c01/hall             # only these
NORENDER=1 /tmp/b3d/venv/bin/python c01.py                    # only print where things land on screen (px)
```
A full set takes 1 to 3 minutes on 2 processor cores, a single object 2 to 40 seconds. Two heavy sets at once can run out of memory.

## Rules that make it work

- Frame 1 already shows the full headline and the main object, moving. Cover = 0.7 s.
- Every spoken idea gets its own movement (something drops, fills, breaks, opens). Nothing stands still for more than about 2 seconds.
- Headlines: 2 lines, 3 to 6 words, gold on the key word, red only for loss, green only for profit.
- Keep the picture between y 560 and 1400. Captions sit at y 1482. Below 1540 stays empty (Instagram covers it).
- Price tags, counters and bars must match the voice. Sums are checked in the tests (T-shirt = ₹999, iceberg = ₹20,000).
- Example numbers: say "maan lo", and write "example" in the caption. Real facts: source in the caption.
- Real brand names only for sourced, neutral or positive facts. No logos.
- Punch lines get extra silence (`HOLD` in `make_scripts.py`).
- Ending: send it to "that friend" (names a funny habit), then Follow. The other reels' covers are shown on the profile.

## Case studies (c11 Wakefit, c12 boAt)

Akshay asked for these on 28 Dec: real D2C brands, one surprising fact, in the same look. Recipe:

- The hook is something every viewer has done or seen (sleeping, a charger cable that breaks), never the brand name. The name comes at about 13 seconds as a reveal.
- Every number needs a published source from the last results or a national paper. Company claims are marked "company ke hisaab se". No private people by name, no logos, made-up product designs.
- One lesson for a small seller, then "send it to that friend".
- `tag: "ASLI CASE STUDY"` and `brand` in `cine/make_scripts.py`; the caption ends with the sources and "Ye paid post nahi hai".
- Next candidates (facts still to be checked): Minimalist (percentage printed on the front of the bottle), Lahori Zeera (₹10 price), Snitch, Atomberg, Country Delight.

## Topic bank (same style, not made yet)

- MRP ke peeche ka khel: why "50% off" is always on
- Chhota pack, bada paisa: ₹10 packs
- "Sirf 2 bache hain": when it is true and when it hurts trust
- Buy 1 Get 1 ka hisaab
- Kyun har brand combo bechta hai
- Reviews: 4.6 stars se zyada bharosa 5.0 pe kyun nahi (needs a source)
- Return policy jitni aasan, sale utni zyada? (needs a source)
- Valentine / Holi / Rakhi: 3 weeks before, what sells first
