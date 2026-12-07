#!/usr/bin/env bash
# usage: scripts/place_story.sh <storyNN> s1_0=<hash> ...  (copies staged Sarvam clips; s7_3 = the shared follow line from story16)
set -euo pipefail
id="$1"; shift
d="public/$id/vo/lines"; mkdir -p "$d"
for kv in "$@"; do k="${kv%%=*}"; h="${kv#*=}"; src="/mnt/user-data/uploads/Astro24x7/sarvam-tts-$h.wav"; for i in 1 2 3 4 5 6; do [ -s "$src" ] && break; sleep 1; done; cp "$src" "$d/$k.wav"; done
[ -f "$d/s7_3.wav" ] || cp public/story16/vo/lines/s7_3.wav "$d/s7_3.wav"
ls "$d" | grep -vc trim
