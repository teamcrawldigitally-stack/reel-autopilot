#!/usr/bin/env bash
# usage: scripts/render_flat.sh <NN> <Name-Part>   e.g. scripts/render_flat.sh 22 Your-Job-Is-The-Work
# Flat motion-graphics story reel: render → soft music bed (0.11, ducked under the voice) → Instagram encode → cover
set -euo pipefail
n="$1"; name="$2"; Comp="FlatStory$n"
BROWSER="$(ls -d /opt/pw-browsers/chromium_headless_shell-*/chrome-headless-shell-linux64 | head -1)/chrome-headless-shell"
mkdir -p out
npx remotion render src/index.ts "$Comp" "out/flat${n}_tmp.mp4" --codec h264 --crf 18 --x264-preset veryfast --audio-codec aac --audio-bitrate 256k --browser-executable="$BROWSER" --concurrency=2 --log=error
bash scripts/mix_music.sh "out/flat${n}_tmp.mp4" public/music/jailer-bed.wav 0 "out/flat${n}_mix.mp4" 0.11
final="out/Gita-Shlok-Series_STORY${n}_${name}.mp4"
ffmpeg -v error -y -i "out/flat${n}_mix.mp4" -c:v libx264 -preset veryfast -crf 19 -pix_fmt yuv420p -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 128k -ar 48000 -movflags +faststart "$final"
npx remotion still src/index.ts "${Comp}Cover" "out/Gita-Shlok-Series_STORY${n}_cover.png" --frame=0 --browser-executable="$BROWSER" --log=error
rm -f "out/flat${n}_tmp.mp4" "out/flat${n}_mix.mp4"
echo "length: $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$final")"
ffmpeg -hide_banner -i "$final" -af ebur128 -f null - 2>&1 | grep -E "^\s+I:" | tail -1
echo "$final"
