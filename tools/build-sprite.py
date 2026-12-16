# Combine every recorded line into one MP3 "sprite" per voice: audio/lines/<m|f>.mp3
# plus an index audio/lines/<m|f>.sprite.json mapping Thai text -> [startSeconds, durationSeconds].
#
# The clips from ElevenLabs are all 64 kbps / 44.1 kHz / mono CBR, so we join their MP3 frames
# directly (no re-encode). Each frame is exactly 1152 samples, so every offset is exact.
# (The old version summed ffprobe durations but re-encoded with ffmpeg, which trims each clip's
# encoder padding: the index drifted ~90 s by the end and lines played the wrong audio.)
#
# usage: python3 tools/build-sprite.py <clips dir with m.json, f.json, m/, f/>
import hashlib, json, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, 'audio/lines')
DST = os.path.join(ROOT, 'audio/lines')
SIL = os.path.join(ROOT, 'audio/lines/sil.mp3')
FRAME = 1152 / 44100
BITRATES = [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320]
RATES = {0: 44100, 1: 48000, 2: 32000}

def audio_frames(path):
    """MPEG-1 Layer III frames of a file, without the ID3 tag or the Xing/Info header frame."""
    b = open(path, 'rb').read()
    i = 0
    if b[:3] == b'ID3':
        i = 10 + ((b[6] << 21) | (b[7] << 14) | (b[8] << 7) | b[9])
    out = []
    while i + 4 <= len(b):
        h = b[i:i + 4]
        if h[0] != 0xFF or (h[1] & 0xE0) != 0xE0 or ((h[1] >> 3) & 3) != 3 or ((h[1] >> 1) & 3) != 1:
            i += 1; continue
        bri, sri, pad = (h[2] >> 4) & 15, (h[2] >> 2) & 3, (h[2] >> 1) & 1
        if bri in (0, 15) or sri == 3:
            i += 1; continue
        if (BITRATES[bri], RATES[sri], (h[3] >> 6) & 3) != (64, 44100, 3):
            sys.exit(f'{path}: not 64k/44.1kHz/mono, cannot join frames')
        n = 144000 * BITRATES[bri] // RATES[sri] + pad
        out.append(b[i:i + n]); i += n
    if out and (b'Xing' in out[0] or b'Info' in out[0]):
        out = out[1:]
    return out

gap = audio_frames(SIL) * 3   # ~0.47 s of silence between lines
# Lines where the voice released a final k/t/p as an audible puff (Thai final stops are unreleased,
# e.g. the p of ครับ, the t of รถ): keep only the first N seconds, ending inside the closure.
# Rounded down to whole frames. See tools/release-trim.json.
TRIM = json.load(open(os.path.join(ROOT, 'tools/release-trim.json')))
for v in (sys.argv[2:] or ['m', 'f']):
    idx = json.load(open(os.path.join(SRC, f'{v}.json')))
    # Each entry: [startSeconds, durationSeconds, byteStart, byteEnd]. The app cuts bytes
    # byteStart..byteEnd out of the mp3 and plays that as its own small file, so it never has to seek
    # (Safari/iOS seek imprecisely in a long mp3 and cut off the start of lines). byteStart begins one
    # short silence (~0.16 s) before the line, at a frame that decodes on its own.
    out, sprite, n, nbytes = [], {}, 0, 0
    lead = audio_frames(SIL)                      # one silence block, ~0.16 s
    for text, cid in sorted(idx.items(), key=lambda kv: kv[1]):
        fr = audio_frames(os.path.join(SRC, v, f'{cid}.mp3'))
        if text in TRIM.get(v, {}):
            fr = fr[:int(TRIM[v][text] / FRAME)]
        b0 = nbytes - sum(map(len, lead)) if n else 0
        size = sum(map(len, fr))
        sprite[text] = [round(n * FRAME, 3), round(len(fr) * FRAME, 3), b0, nbytes + size]
        out += fr + gap
        n += len(fr) + len(gap)
        nbytes += size + sum(map(len, gap))
    data = b''.join(out)
    open(os.path.join(DST, f'{v}.mp3'), 'wb').write(data)
    # "__v" changes whenever the audio does; the app adds it to the mp3 URL so a browser never
    # plays an old cached mp3 against a new index (that would play the wrong words again)
    sprite['__v'] = hashlib.sha256(data).hexdigest()[:10]
    json.dump(sprite, open(os.path.join(DST, f'{v}.sprite.json'), 'w'), ensure_ascii=False)
    print(v, len(sprite) - 1, 'lines', round(n * FRAME, 1), 's')
