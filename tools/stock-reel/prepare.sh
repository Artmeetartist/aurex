#!/bin/sh
# Downloads the reel's Pixabay clips (clips.json) and extracts the frames the reel uses
# (3.4 s from each in-point, 30 fps, native size up to 2560 wide, a light shared grade)
# into $WORK/frames/<id>/0001.jpg … Frames are large: keep $WORK outside the repo.
set -e
HERE=$(cd "$(dirname "$0")" && pwd)
FF=${FF:-/Volumes/Dev/ownit-viral-studio/tools/ffmpeg}
WORK=${WORK:-/tmp/stock-reel}
mkdir -p "$WORK/clips" "$WORK/frames"
python3 -c "import json,sys; [print(c['id'],c['cdn'],c['size'],c['in']) for c in json.load(open(sys.argv[1]))['clips']]" "$HERE/clips.json" |
while read -r id cdn size in; do
  [ -s "$WORK/clips/$id.mp4" ] || curl -s -A "Mozilla/5.0" </dev/null -o "$WORK/clips/$id.mp4" "https://cdn.pixabay.com/video/${cdn}_${size}.mp4"
  mkdir -p "$WORK/frames/$id"
  "$FF" -nostdin -y -loglevel error -ss "$in" -i "$WORK/clips/$id.mp4" -t 3.4 \
    -vf "fps=30,scale='min(2560,iw)':-2:flags=lanczos,eq=contrast=1.03:saturation=1.06" -q:v 2 "$WORK/frames/$id/%04d.jpg"
  echo "$id: $(ls "$WORK/frames/$id" | wc -l) frames"
done
