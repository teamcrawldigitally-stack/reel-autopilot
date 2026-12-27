#!/usr/bin/env bash
# usage: scripts/render_film.sh <NN> <Name-Part> <folder with vo/ and music.wav>
# Film-style reel (Story 45+): picture at 24 fps from Remotion + sound from film_mix.py -> Instagram file
set -euo pipefail
n="$1"; name="$2"; folder="$3"
BROWSER="$(ls -d /opt/pw-browsers/chromium_headless_shell-*/chrome-headless-shell-linux64 | head -1)/chrome-headless-shell"
mkdir -p out
python3 scripts/film_mix.py "src/film/reels/story$n.json" "$folder" "out/film${n}_audio.wav"
npx remotion render src/index.ts "Film$n" "out/film${n}_tmp.mp4" --codec h264 --crf 15 --x264-preset veryfast --muted --browser-executable="$BROWSER" --concurrency=2 --log=error
final="out/Gita-Shlok-Series_STORY${n}_${name}.mp4"
ffmpeg -v error -y -i "out/film${n}_tmp.mp4" -i "out/film${n}_audio.wav" -map 0:v -map 1:a -c:v libx264 -preset medium -crf 21 -maxrate 7M -bufsize 14M -pix_fmt yuv420p -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart "$final"
rm -f "out/film${n}_tmp.mp4"
echo "length: $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$final")"
ffmpeg -hide_banner -i "$final" -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+(I|Peak):"
ls -la "$final"
