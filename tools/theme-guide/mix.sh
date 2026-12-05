#!/bin/sh
# Renders the guide film and its sound, then encodes the web copy (public/media/review/guide.mp4 + poster)
# and a full-quality copy (out/). WORK = the folder holding timeline.json, frames/, events.json and vo/,
# served at http://127.0.0.1:5207 (python3 -m http.server 5207 --bind 127.0.0.1) with film.html copied in.
set -e
WORK=${WORK:?set WORK}; TOOLS=/Volumes/Dev/ownit-viral-studio/tools; FF=$TOOLS/ffmpeg; HERE=$(cd "$(dirname "$0")" && pwd)
cd "$TOOLS"
node render.mjs --url=http://127.0.0.1:5207/film.html --w=1920 --h=1080 --fps=30 --crf=14 --pipe="$WORK/video-master.mp4"
node render.mjs --url=http://127.0.0.1:5207/film.html --meta | sed -n 's/^META //p' > "$WORK/meta.json"
python3 -c "import json;d=json.load(open('$WORK/timeline.json'));json.dump([{'file':c['file'],'at':c['start'],'gain':1.0} for c in d['clips']],open('$WORK/vo.json','w'))"
# Original score (Viral Studio score.py, chill), used only as the bed; the voice track is laid separately.
python3 score.py "$WORK/meta.json" "$WORK/vo.json" "$WORK/mix.wav" --bpm 92 --seed 4 --mood chill --novo-mix "$WORK/music.wav"
python3 - "$WORK" <<'PY'
import json, sys, wave, numpy as np
W = sys.argv[1]; d = json.load(open(f'{W}/timeline.json')); SR = 24000
buf = np.zeros(int((d['end'] + 1) * SR), dtype=np.float32)
for c in d['clips']:
    w = wave.open(c['file']); a = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32).reshape(-1, w.getnchannels()).mean(1) / 32768
    i = int(round(c['start'] * SR)); buf[i:i + len(a)] += a
o = wave.open(f'{W}/vo-track.wav', 'wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(SR); o.writeframes((np.clip(buf, -1, 1) * 32767).astype(np.int16).tobytes()); o.close()
PY
D=$(python3 -c "import json;print(json.load(open('$WORK/meta.json'))['duration'])")
# Voice at about -16 LUFS on top; the score 13 dB under it, ducking further while she speaks.
"$FF" -y -loglevel error -i "$WORK/vo-track.wav" -i "$WORK/music.wav" -filter_complex "[0]aresample=48000,aformat=channel_layouts=stereo,volume=3.3dB,apad,asplit=2[vo][sc];[1]aresample=48000,aformat=channel_layouts=stereo,volume=-13dB,apad[mu];[mu][sc]sidechaincompress=threshold=0.02:ratio=5:attack=15:release=400:makeup=1[md];[vo][md]amix=inputs=2:normalize=0:duration=longest,alimiter=limit=0.82:level=false,atrim=0:$D,afade=t=out:st=$(python3 -c "print($D-1.2)"):d=1.2" -ar 48000 "$WORK/final-mix.wav"
mkdir -p "$HERE/out"
"$FF" -y -loglevel error -i "$WORK/video-master.mp4" -i "$WORK/final-mix.wav" -map 0:v -map 1:a -c:v libx264 -preset slow -crf 24 -profile:v high -pix_fmt yuv420p -g 60 -c:a aac -b:a 128k -ac 2 -movflags +faststart "$HERE/../../public/media/review/guide.mp4"
"$FF" -y -loglevel error -i "$WORK/video-master.mp4" -i "$WORK/final-mix.wav" -map 0:v -map 1:a -c:v libx264 -preset slow -crf 17 -profile:v high -pix_fmt yuv420p -c:a aac -b:a 192k -ac 2 -movflags +faststart "$HERE/out/coalliancex-theme-guide.mp4"
"$FF" -y -loglevel error -ss 2.6 -i "$WORK/video-master.mp4" -frames:v 1 -vf scale=1600:-2 -c:v libwebp -quality 80 "$HERE/../../public/media/review/guide-poster.webp"
