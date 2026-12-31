#!/usr/bin/env bash
# 需要: node + playwright(chromium)、ffmpeg、python3 + numpy；首次先 npm install
set -euo pipefail
cd "$(dirname "$0")"; T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
${PYTHON:-python3} audio.py "$T/a.wav" & A=$!
node render.js "$T/f" all 30; wait $A
ffmpeg -v error -y -framerate 30 -i "$T/f/f%05d.jpg" -i "$T/a.wav" -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:v libx264 -preset medium -crf 21 -c:a aac -b:a 192k -movflags +faststart -t 32 李逵_半炉水_样片.mp4
