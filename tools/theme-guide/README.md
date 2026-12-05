# Theme guide film

The narrated guide on the design review page (`/[locale]/review`, `public/media/review/guide.mp4`): the real site
recorded in headless Chrome while it is clicked through in time with the voice, then animated over (framed browser,
camera moves, cursor, highlight rings and labels, steps, word-by-word captions, title and end cards).

1. **Voice**: OWNIT Voice Studio, voice Heart (`af_heart`), files `cx-guide-NN.wav` / `cxg-*.wav` in `WORK/vo/`.
   List items are separate clips so each click lands on its word. The script is in `film.html` (`SCRIPT`).
2. **Word times**: `words.py WORK/vo` (faster-whisper small.en, offline, VoiceStudio venv python with `-I`).
3. **Timeline**: `python3 plan.py WORK` places the clips with set gaps and writes `WORK/timeline.json`.
4. **Recording**: a production build of the site on port 3160 (`next start -p 3160`, no `-H`: with `-H 127.0.0.1`
   the Classic rewrite re-enters the proxy and loops), then `node record.mjs WORK`. It writes every painted frame at
   2x (`frames/`, `frames.json`), the cursor path, clicks and element boxes (`events.json`). Cues live in `record.mjs`.
   Never measure the page right after a click that reloads it (design switch): the call stalls until it times out.
5. **Film and sound**: copy `film.html` into WORK, serve WORK on 5207, then `WORK=... ./mix.sh`.

Chapter times in `src/components/freight/pages/review/guide-video.tsx` follow the chapters in `film.html`.
