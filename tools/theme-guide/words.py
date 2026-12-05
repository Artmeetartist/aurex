"""Word timings for the guide's voice lines (faster-whisper small.en, local, offline). Writes vo/words.json."""
import json, os, sys, glob
os.environ.setdefault('HF_HUB_OFFLINE', '1')
from faster_whisper import WhisperModel
d = sys.argv[1]
m = WhisperModel('small.en', device='cpu', compute_type='int8')
out = {}
for f in sorted(glob.glob(os.path.join(d, 'cx-guide-*.wav'))):
    segs, _ = m.transcribe(f, word_timestamps=True, language='en', beam_size=5)
    out[os.path.basename(f)] = [[w.word.strip(), round(w.start, 3), round(w.end, 3)] for s in segs for w in s.words]
    print(os.path.basename(f), ' '.join(w[0] for w in out[os.path.basename(f)]))
json.dump(out, open(os.path.join(d, 'words.json'), 'w'), indent=0)
