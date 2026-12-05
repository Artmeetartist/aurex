"""Lays the voice clips on the guide's timeline: speech onset/offset per clip (silencedetect), clips placed with
set gaps, word times for the long lines (vo/words.json). Writes timeline.json."""
import json, os, re, subprocess, sys
G = sys.argv[1]; FF = '/Volumes/Dev/ownit-viral-studio/tools/ffmpeg'
SEQ = [('cx-guide-01', 1.6), ('cx-guide-02', 0.8), ('cx-guide-03', 0.6), ('cx-guide-04', 1.3), ('cx-guide-05', 0.6),
       ('cxg-06a', 2.2), ('cxg-06-original', 0.35), ('cxg-06-teal', 0.5), ('cxg-06-cobalt', 0.5), ('cxg-06-navy', 0.5),
       ('cx-guide-07', 0.9), ('cx-guide-08', 1.3),
       ('cxg-09a', 1.3), ('cxg-09-day', 0.4), ('cxg-09-night', 0.7), ('cxg-09-motion', 0.8), ('cxg-09-video', 0.8),
       ('cxg-10a', 1.3), ('cxg-10-film', 0.4), ('cxg-10-first', 0.7), ('cxg-10-reel', 0.7),
       ('cxg-11a', 0.9), ('cxg-11-sea', 0.35), ('cxg-11-deck', 0.7), ('cxg-11-harbour', 0.7), ('cxg-11-cranes', 0.7),
       ('cx-guide-12', 1.3), ('cx-guide-13', 1.4), ('cx-guide-14', 1.1)]
words = json.load(open(os.path.join(G, 'vo', 'words.json')))
def bounds(f):
    out = subprocess.run([FF, '-hide_banner', '-i', f, '-af', 'silencedetect=noise=-40dB:d=0.08', '-f', 'null', '-'], capture_output=True, text=True).stderr
    dur = float(re.search(r'Duration: (\d+):(\d+):([\d.]+)', out).group(3)) + 60 * float(re.search(r'Duration: (\d+):(\d+)', out).group(2))
    ends = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', out)]
    starts = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', out)]
    on = ends[0] if starts and starts[0] < 0.01 else 0.0
    off = starts[-1] if starts and starts[-1] > on + 0.2 else dur
    return dur, on, off
t, clips = 0.0, []
for name, gap in SEQ:
    f = os.path.join(G, 'vo', name + '.wav'); dur, on, off = bounds(f)
    onset = t + gap if clips else gap            # video time the speech starts
    start = onset - on                           # video time the file starts
    c = {'id': name, 'file': f, 'start': round(start, 3), 'on': round(onset, 3), 'off': round(start + off, 3), 'dur': round(dur, 3)}
    if name + '.wav' in words: c['words'] = [[w, round(start + a, 3), round(start + b, 3)] for w, a, b in words[name + '.wav']]
    clips.append(c); t = start + off
end = round(t + 3.6, 2)
json.dump({'clips': clips, 'end': end}, open(os.path.join(G, 'timeline.json'), 'w'), indent=1)
for c in clips: print(f"{c['id']:18} on {c['on']:7.2f}  off {c['off']:7.2f}")
print('END', end)
