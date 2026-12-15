import json, subprocess, sys, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def dur(path):
    out = subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',path],
                          capture_output=True, text=True).stdout.strip()
    return float(out)

SIL = os.path.join(ROOT, 'audio/lines/sil.mp3')
SIL_DUR = dur(SIL)

def build(voice):
    mf = json.load(open(os.path.join(ROOT, f'audio/lines/{voice}.json')))
    # stable order: by id
    items = sorted(mf.items(), key=lambda kv: kv[1])
    listpath = os.path.join(ROOT, f'audio/lines/{voice}.concat.txt')
    sprite = {}
    t = 0.0
    with open(listpath, 'w') as f:
        for i, (text, cid) in enumerate(items):
            clip = os.path.join(ROOT, f'audio/lines/{voice}/{cid}.mp3')
            d = dur(clip)
            f.write(f"file '{clip}'\n")
            sprite[text] = [round(t, 3), round(d, 3)]
            t += d
            if i != len(items) - 1:
                f.write(f"file '{SIL}'\n")
                t += SIL_DUR
    out = os.path.join(ROOT, f'audio/lines/{voice}.mp3')
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0',
                     '-i', listpath, '-c:a', 'libmp3lame', '-b:a', '64k', '-ac', '1', out], check=True)
    json.dump(sprite, open(os.path.join(ROOT, f'audio/lines/{voice}.sprite.json'), 'w'), ensure_ascii=False)
    print(voice, 'items', len(items), 'total', round(t, 1), 's', 'outsize', os.path.getsize(out))

if __name__ == '__main__':
    for v in (sys.argv[1:] or ['m', 'f']):
        build(v)
