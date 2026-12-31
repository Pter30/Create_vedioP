#!/usr/bin/env bash
# 把整条旁白混进成片：人声出现时自动压低配乐音效，画面不重新编码。
# 用法: bash 引擎/dub.sh 成片.mp4 旁白.(mp3|wav|m4a|mp4) 输出.mp4 [旁白整体偏移秒数，可为负，默认0]
# 旁白须是从 0 秒开始、按字幕时间排好的一整条（剪映按字幕朗读后导出的音频即是）
set -euo pipefail
[ $# -ge 3 ] || { sed -n 2,4p "$0"; exit 1; }
V=$1; N=$2; O=$3; S=${4:-0}
[ "$(realpath "$V")" != "$(realpath -m "$O")" ] || { echo "输出不能覆盖原片"; exit 1; }
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$V")
ND=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$N")
awk -v d="$D" -v n="$ND" -v s="$S" 'BEGIN{if(n+s>d+.5)printf "注意：旁白比成片长 %.1f 秒，超出部分会被截掉\n",n+s-d}'
case $S in -*) SH="atrim=start=${S#-},asetpts=PTS-STARTPTS";; *) SH="adelay=$(awk -v s="$S" 'BEGIN{printf "%d",s*1000}'):all=1";; esac
ffmpeg -v error -y -i "$V" -i "$N" -filter_complex "
[1:a]aresample=44100,aformat=channel_layouts=stereo,$SH,highpass=f=80,loudnorm=I=-13:TP=-2:LRA=7,aresample=44100,apad,atrim=end=$D,asplit[v][k];
[0:a]volume=-5dB[b];
[b][k]sidechaincompress=threshold=0.03:ratio=6:attack=30:release=450[d];
[d][v]amix=inputs=2:normalize=0:duration=first,volume=3dB,alimiter=limit=0.65:level=false[a]" \
 -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 256k -ar 44100 -movflags +faststart "$O"
echo "完成：$O"
ffmpeg -hide_banner -nostats -i "$O" -vn -af ebur128=peak=true -f null - 2>&1 | grep -E '^ +(I|Peak):' || true
