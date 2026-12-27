#!/usr/bin/env bash
# contact sheet of a finished video: scripts/vsheet.sh <video> <out.jpg> [frames per second, default 1.2] [columns, default 9]
ffmpeg -v error -y -i "$1" -vf "fps=${3:-1.2},scale=216:-1,tile=${4:-9}x6" -frames:v 1 -q:v 3 "$2"
