#!/bin/sh
# Renders the Motion hero film (desktop 16:9 and phone 9:16) and makes seamless loops.
# Needs: the repo served at http://127.0.0.1:5198 (python3 -m http.server 5198 --bind 127.0.0.1),
# the OWNIT Viral Studio frame renderer and its ffmpeg (paths below).
set -e
TOOLS=/Volumes/Dev/ownit-viral-studio/tools
OUT=${OUT:-/Users/deecode/aurex-3d/public/media/freight}
TMP=${TMP:-/tmp/hero-film}
mkdir -p "$TMP"
URL=http://127.0.0.1:5198/tools/hero-film/index.html
cd "$TOOLS"
node render.mjs --url="$URL" --w=1920 --h=1080 --fps=30 --crf=16 --pipe="$TMP/raw-16x9.mp4"
node render.mjs --url="$URL" --w=720 --h=1280 --fps=30 --crf=16 --pipe="$TMP/raw-9x16.mp4"
# Seamless loop: drop the first 0.8 s, then crossfade the last 0.8 s into frame 0.8 (14 s rendered, 13.2 s loop).
loop() {
  ./ffmpeg -y -loglevel error -i "$1" -filter_complex \
    "[0:v]trim=start=0.8,setpts=PTS-STARTPTS[a];[0:v]trim=end=0.8,setpts=PTS-STARTPTS[b];[a][b]xfade=transition=fade:duration=0.8:offset=12.4,format=yuv420p[v]" \
    -map "[v]" -c:v libx264 -preset slow -crf "$3" -profile:v high -movflags +faststart -an "$2"
}
loop "$TMP/raw-16x9.mp4" "$OUT/motion-16x9.mp4" 25
loop "$TMP/raw-9x16.mp4" "$OUT/motion-9x16.mp4" 26
./ffmpeg -y -loglevel error -ss 0.9 -i "$OUT/motion-16x9.mp4" -frames:v 1 -q:v 3 "$OUT/motion-16x9.jpg"
./ffmpeg -y -loglevel error -ss 0.9 -i "$OUT/motion-9x16.mp4" -frames:v 1 -q:v 3 "$OUT/motion-9x16.jpg"
ls -la "$OUT"/motion-*
