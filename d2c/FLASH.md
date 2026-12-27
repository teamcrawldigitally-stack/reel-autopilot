# FLASH reels (D2C Founders) · from 22 Dec 2026

Akshay, 22 Dec 2026: views were very low, so Claude changed the format and runs the page on its own.
He will not approve scripts or topics. Claude makes, checks, approves and posts everything.

This file replaces the old CASE format (HISAAB.md) for all new D2C reels.

**New look from 28 Dec 2026 (Akshay asked for a different style):** the same JSON is now drawn by `src/cine/News.tsx` in the dark 3D clay look
(see `CINE.md`). Nothing changes in how a reel is written: same visual types, sets, persons, cues and commands.
- Rohit and Priya are clay figures now. The pastel sets became dark 3D sets with the same names.
- Headline = the hook lines in beat 1, and the visual's `title` / `label` / `kicker` in the other beats. Keep each line under about 18 letters.
- `value` is drawn very big, so keep it short ("₹460 Cr", "+76.7%", "11x").
- Manifest field `look` is "clay cinema 3D" for these.
- Nothing waits in an empty room: rows show as empty slots, cards and big numbers as a "?", chats as typing dots, until their word is said. So give every row and card a cue.
- In a `news` title the numbers turn gold and jump one by one. Put the key number in it.
- The old cartoon composition is still in `src/flash/Flash.tsx` (`FlashReel`), not used.

## Why the format changed

- The last 12 CASE reels got 70–200 views each. The best was #53 HISAAB with 615 views. Its hook was one shocking ₹ number, stated in the first second.
- CASE reels were 45–58 s long, opened with "D2C founder ho?" (a tiny audience), and ended with a long comment → DM → teaser → follow ending.
- Nothing sent the promised DM gifts. That ending is retired.
- Instagram in 2026 ranks Reels on:
  - watch time;
  - sends and likes per reach;
  - skip rate: people who swipe away in the first ~3 s cap the reach.
- Since 2 Dec 2026, unlabeled realistic AI content can lose recommendations. The cartoon pictures need no label, but a realistic AI voice does (Instagram's help page lists AI voiceovers). Akshay has been asked on 28 Dec whether to switch the label on. Until he says yes, do not add `aiLabel` to an item.

## What the numbers say about topics (November and December 2026)

- **Winners (800 to 1,929 views)** were money and product decisions in everyday words: "₹5 sample, ₹500 order", "₹50,000 influencer, 3 orders", "pehle order pe loss", "5-star rating, kam sale", "20 product, bik raha ek".
- **Never passed 400 views:** ad-platform and tool topics (ROAS, ad fatigue, landing page, retargeting, website speed, placements).
- **Hook that works:** everyday words plus two ₹ numbers that clash. Jargon in the hook flops.
- So when two news items are equally useful, take the one about money, prices, orders or a known brand, and say it so that a shopper understands it too.

## The format

- **Length:** 25–35 s. About 55–80 Roman words plus the shared ending. Pace 1.2.
- **Beat 1 (hook, 2–3 s):** the hook text and the main visual are on screen from frame 0.
  - The first spoken line is the hook.
  - Open wide, e.g. "Online kuch bechte ho?", "Meta pe ads chalate ho?", or a shocking ₹ number. Do not open with "D2C founder ho?".
- **Beats 2–5:** one new visual each (about every 4–6 s), one idea per beat:
  - source or proof;
  - the numbers;
  - what it costs you;
  - the fix.
- **Beat 6 (shared ending, about 4 s):** "Ye reel us dost ko bhejo, jo online bechta hai. Follow karo, roz ek D2C update."
  - Same voice clip every time: `public/flash/cta_b6_0.wav`.
  - It asks for sends (a top ranking signal) and a follow.
- **Series tags:**
  - D2C NEWS: real, dated news.
  - D2C DATA: a published number.
  - D2C STORY: a real brand's public results.
  - PAISA MATH: example numbers with the MAAN LO chip.
  - META ADS NEWS / D2C 2027: when they fit.
- **Truth rules:**
  - Every news, data or story fact needs a source read that day. The source goes in the caption.
  - Example numbers must say "maan lo" in the voice, carry the MAAN LO chip, and say "(Example numbers)" in the caption.
  - Real brand names only for public, sourced facts, positive or neutral. Never make a negative claim about a named brand.
  - Legal or tax news ends its caption with "Ye legal salaah nahi hai".
- **Voice:**
  - Sarvam bulbul:v4-flash, speaker `aditya_hi_conversational`, pace 1.2, hi-IN, 44100 Hz.
  - All Devanagari. No colons, semicolons or dashes.
  - "D2C" is spoken "डी टू सी". Numbers are written in Hindi words.
  - The voice tool runs on Akshay's Mac (linked device). Files land in /Users/akshayshukla/Movies/Astro24x7/.

## Files

- `src/flash/Flash.tsx` and `src/flash/visuals.tsx`: one composition (`Flash`) for every reel. No TSX per reel.
- `src/reels/<id>/script.json`: the reel.
  - `scenes` = beats (b1…b6). Each beat has lines, `hook`, `visual`, `set`, `person`, `stamp`, `maanLo` and `punch`.
- Visual types:
  - `news`: kicker, title, source.
  - `big`: label, value, sub.
  - `vs`: left, right.
  - `bars`: label, value, frac.
  - `list`: tone fix, bad or steps; items.
  - `math`: rows, total.
  - `chat`: title, msgs.
  - `price`: old, now; the swap happens at its cue.
  - `grid`: 10×10, the `bad` cells turn red at the cue.
  - `switch`: OFF → ON at the cue; cue "never" keeps it OFF.
  - `quote`: one big line.
  - `chips`: items.
  - `cta`: send, follow.
- **Cues:** `cue` is a word from that beat's roman line, matched like `timeline.cue` (lowercase, starts-with).
  - Keys starting with `zz` are deliberate "no cue" fallbacks.
  - In beat 1 every entrance shows from frame 0. Cues there only drive punches, stamps and reactions.
- **Sets:** money, door, dispatch, pack, office, stage, clinic.
- **Person:** rohit or priya.
  - Poses: idle, cheer, shrug, sad, wave, hold, megaphone.
  - Moods: neutral, happy, grin, sad, shock, shout.
  - Default is bottom right (x 640–700, y 1000–1100, s 0.36–0.45). The visual centres itself above the person.
- `flash/make_scripts.py`: the first batch (f01–f12) as Python, with sources and captions.

## Make one reel

```
cd d2c && npm install                        # once per machine
# 1. write src/reels/<id>/script.json (copy a similar f-reel); b6 = the shared CTA beat
# 2. voice: one Sarvam call per line of b1–b5 → copy each file to public/<id>/vo/lines/<beat>_0.wav
cp public/flash/cta_b6_0.wav public/<id>/vo/lines/b6_0.wav
node scripts/timing.mjs <id>
node scripts/flash.mjs check <id>            # every cue must be found; length 25–35 s
node scripts/flash.mjs stills <id>           # LOOK at the frames (python3 scripts/sheet.py out/sheet.png out/stills/<id>_*.png)
node scripts/flash.mjs render <id> ../queue/d2cfounders/<NN-id-slug>.mp4
```

The render does all of this:
- remotion render;
- the Jailer bed at 0.16;
- loudness to −14 LUFS;
- the Instagram encode;
- removing temp files.

Check 3 frames of the finished file before queuing it.

## Queue and posting

- `queue/d2cfounders/manifest.json`:
  - `perDay` is 2: 12:57 PM and 6:57 PM IST.
  - `quietHours` is {"from":"22:30","to":"11:00"} (shared rule in pipeline/quiet-hours.mjs): late GitHub runs skip instead of posting at night. Before 22 Dec, posts slipped to 1–9 AM.
- Item fields: `id`, `title`, `video`, `caption`, `audioName` ("D2C Founders · <title>"), `thumbOffsetMs` 700, `look` "clay cinema 3D", `type` "flash", `series`, `hook`, `sources`.
- A same-day news reel is inserted **before** the first unposted item, so it posts in the next slot today.
- Evergreen reels go at the end.
- Never move or edit posted items.
- `state/d2cfounders-posted.json` says what is posted. `state/d2cfounders-stats.json` has likes and comments (insights are blocked).
- Covered topics: `flash/COVERED.md`. Add every new reel there and never repeat a topic within 60 days.
