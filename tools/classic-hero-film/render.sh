#!/bin/sh
# Renders the Classic home hero film (desktop 16:9 and phone 9:16) from film.js.
# The film is periodic (frame 12 s = frame 0), so it loops with no crossfade.
# Frames are rendered at twice the size and scaled down (lanczos) for clean, sharp edges.
# Needs: the repo served at http://127.0.0.1:5198 (python3 -m http.server 5198 --bind 127.0.0.1),
# the OWNIT Viral Studio frame renderer and its ffmpeg (paths below).
# Plates: tools/classic-hero-film/plates/<name>.jpg = the Flow aerial photos (now public/media/photos/aerial-<name>) with the
# generator's sparkle mark removed; <name>.depth.png = Depth Anything V2 Small (Viral Studio tools/depth.py).
set -e
TOOLS=/Volumes/Dev/ownit-viral-studio/tools
FF="$TOOLS/ffmpeg"
OUT=${OUT:-/Users/deecode/aurex-3d/public/media/hero}
TMP=${TMP:-/tmp/classic-hero-film}
mkdir -p "$TMP"
URL=http://127.0.0.1:5198/tools/classic-hero-film/index.html
cd "$TOOLS"
if [ -z "$SKIP_RENDER" ]; then # SKIP_RENDER=1 re-encodes the masters already in $TMP
  node render.mjs --url="$URL" --w=3840 --h=2160 --fps=30 --crf=10 --vf="scale=1920:1080:flags=lanczos" --pipe="$TMP/master-16x9.mp4"
  node render.mjs --url="$URL" --w=1440 --h=2560 --fps=30 --crf=10 --vf="scale=720:1280:flags=lanczos" --pipe="$TMP/master-9x16.mp4"
fi

# AV1 where the browser plays it (Chrome, Edge, Firefox, newer Apple chips), HEVC for Safari, H.264 for the rest.
# One keyframe a second so the chapter buttons seek fast.
h264() { "$FF" -y -loglevel error -i "$1" -c:v libx264 -preset veryslow -crf "$3" -profile:v high -pix_fmt yuv420p -g 30 -movflags +faststart -an "$2"; }
hevc() { "$FF" -y -loglevel error -i "$1" -c:v libx265 -preset slow -crf "$3" -tag:v hvc1 -x265-params "keyint=30:min-keyint=30:log-level=error" -pix_fmt yuv420p -movflags +faststart -an "$2"; }
av1() { "$FF" -y -loglevel error -i "$1" -c:v libsvtav1 -preset 4 -crf "$3" -g 30 -pix_fmt yuv420p -movflags +faststart -an "$2"; }
h264 "$TMP/master-16x9.mp4" "$OUT/film-16x9.mp4" 25
hevc "$TMP/master-16x9.mp4" "$OUT/film-16x9.hevc.mp4" 26
av1 "$TMP/master-16x9.mp4" "$OUT/film-16x9.av1.mp4" 38
h264 "$TMP/master-9x16.mp4" "$OUT/film-9x16.mp4" 26
hevc "$TMP/master-9x16.mp4" "$OUT/film-9x16.hevc.mp4" 27
av1 "$TMP/master-9x16.mp4" "$OUT/film-9x16.av1.mp4" 38
# A small landscape cut for the framed film on the trade pages on phones (src/components/trade/flow-film.tsx).
"$FF" -y -loglevel error -i "$TMP/master-16x9.mp4" -vf scale=960:540:flags=lanczos -c:v libx264 -preset veryslow -crf 24 -profile:v high -pix_fmt yuv420p -g 30 -movflags +faststart -an "$OUT/film-16x9-960.mp4"
"$FF" -y -loglevel error -i "$TMP/master-16x9.mp4" -vf scale=960:540:flags=lanczos -c:v libsvtav1 -preset 4 -crf 38 -g 30 -pix_fmt yuv420p -movflags +faststart -an "$OUT/film-16x9-960.av1.mp4"

# Poster: the first frame (the video starts here, so nothing jumps when it plays).
"$FF" -y -loglevel error -i "$TMP/master-16x9.mp4" -frames:v 1 -c:v libwebp -quality 74 "$OUT/film-16x9.webp"
ls -la "$OUT"/film-*
