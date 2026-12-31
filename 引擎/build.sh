#!/usr/bin/env bash
# 用法: bash 引擎/build.sh 成片/01_李逵_半炉水 李逵_半炉水_完整版
# 需要 node+playwright(chromium)、ffmpeg、python3+numpy；字体在 引擎 目录下 npm install。可用环境变量 FONT_DIR / PYTHON / WORK(断点续渲目录)
set -euo pipefail
E=$(cd "$(dirname "$0")" && pwd); EP=$(cd "$1" && pwd); export FONT_DIR=${FONT_DIR:-$E/node_modules/@fontsource}
if [ -n "${WORK:-}" ]; then T=$WORK; mkdir -p "$T"; else T=$(mktemp -d); trap 'rm -rf "$T"' EXIT; fi
node "$E/render.js" "$EP" "$T/f" all 30
${PYTHON:-python3} -B "$EP/audio.py" "$T/a.wav"
python3 -I - "$EP/timeline.json" "$EP/字幕.srt" <<'P'
import json,sys
f=lambda t:'%02d:%02d:%02d,%03d'%(t//3600,t//60%60,t%60,round(t%1*1000)%1000)
open(sys.argv[2],'w').write('\n'.join(f'{i}\n{f(a)} --> {f(b)}\n{s}\n' for i,(a,b,s,_) in enumerate(json.load(open(sys.argv[1]))['TL'],1)))
P
ffmpeg -v error -y -framerate 30 -i "$T/f/f_%05d.jpg" -i "$T/a.wav" -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:v libx264 -preset fast -crf 23 -maxrate 3500k -bufsize 10M -af lowpass=f=15000,volume=0.8dB,alimiter=limit=0.7:level=false -ar 44100 -c:a aac -b:a 256k -shortest -movflags +faststart "$T/out.mp4"
mv -f "$T/out.mp4" "$EP/$2.mp4"
