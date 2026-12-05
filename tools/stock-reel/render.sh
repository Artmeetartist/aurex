#!/bin/sh
# Renders the stock reel (reel.js) for the home hero: 1920x1080 and a 720x1280 phone cut, a
# seamless 20 s loop (frame 20 s = frame 0), then AV1, HEVC and H.264 files and a poster.
# Needs: ./prepare.sh run first, and a folder served at http://127.0.0.1:5199 holding
#   tool/   -> this folder        frames/ -> $WORK/frames
# (python3 -m http.server 5199 --bind 127.0.0.1), plus the OWNIT Viral Studio renderer and ffmpeg.
set -e
TOOLS=/Volumes/Dev/ownit-viral-studio/tools
FF="$TOOLS/ffmpeg"
OUT=${OUT:-/Users/deecode/aurex-3d/public/media/hero}
TMP=${TMP:-/tmp/stock-reel/out}
mkdir -p "$TMP"
URL=http://127.0.0.1:5199/tool/index.html
cd "$TOOLS"
if [ -z "$SKIP_RENDER" ]; then
  node render.mjs --url="$URL" --w=1920 --h=1080 --fps=30 --crf=10 --pipe="$TMP/master-16x9.mp4"
  node render.mjs --url="$URL" --w=720 --h=1280 --fps=30 --crf=10 --pipe="$TMP/master-9x16.mp4"
fi
h264() { "$FF" -y -loglevel error -i "$1" -c:v libx264 -preset veryslow -crf "$3" -profile:v high -pix_fmt yuv420p -g 30 -movflags +faststart -an "$2"; }
hevc() { "$FF" -y -loglevel error -i "$1" -c:v libx265 -preset slow -crf "$3" -tag:v hvc1 -x265-params "keyint=30:min-keyint=30:log-level=error" -pix_fmt yuv420p -movflags +faststart -an "$2"; }
av1() { "$FF" -y -loglevel error -i "$1" -c:v libsvtav1 -preset 6 -crf "$3" -g 30 -pix_fmt yuv420p -movflags +faststart -an "$2"; }
# Real footage is heavier than the code-rendered film: a notch more compression keeps the 20 s loop light.
h264 "$TMP/master-16x9.mp4" "$OUT/reel-16x9.mp4" 29 &
hevc "$TMP/master-16x9.mp4" "$OUT/reel-16x9.hevc.mp4" 30 &
av1 "$TMP/master-16x9.mp4" "$OUT/reel-16x9.av1.mp4" 42 &
h264 "$TMP/master-9x16.mp4" "$OUT/reel-9x16.mp4" 29 &
hevc "$TMP/master-9x16.mp4" "$OUT/reel-9x16.hevc.mp4" 30 &
av1 "$TMP/master-9x16.mp4" "$OUT/reel-9x16.av1.mp4" 42 &
wait
"$FF" -y -loglevel error -i "$TMP/master-16x9.mp4" -frames:v 1 -c:v libwebp -quality 74 "$OUT/reel-16x9.webp"
ls -la "$OUT"/reel-*
