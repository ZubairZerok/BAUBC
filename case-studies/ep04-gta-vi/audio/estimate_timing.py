#!/usr/bin/env python3
"""No voice-over yet? Write an ESTIMATED src/vo_timing.js from the script (0.085 s per character, 0.49 s pauses —
measured on the EP03 recording). The whole video can then be built and reviewed; when the real voice arrives,
audio/swap_voice.py replaces these estimates with measured timings and re-times everything."""
import os, re, json
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src = open(os.path.join(ROOT, 'src', 'lines.js'), encoding='utf8').read()
lines = re.findall(r"say: '((?:[^'\\]|\\.)*)'", src)
clean = lambda s: len(re.sub(r"[\s.,!?—…‘’'\-।:;]", '', s))
t, L = 0.4, []
for s in lines:
    d = clean(s) * .085 + .25; L.append([round(t, 2), round(t + d, 2)]); t += d + .49
open(os.path.join(ROOT, 'src', 'vo_timing.js'), 'w', encoding='utf8').write(
    '/* ESTIMATED timings (no voice-over yet) — made by audio/estimate_timing.py. audio/swap_voice.py replaces them with measured ones. */\n'
    f'const VO_TIMING = {{ file: "voice.mp3", estimated: true, duration: {t:.3f}, lines: {json.dumps(L)} }};\n')
print(f'{len(lines)} lines · est. voice length {t:.1f}s')
