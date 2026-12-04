"""Render narrated slide videos for stations from scenes.json.
usage: python make.py <site_dir> <station> [<station>...]"""
import json, os, subprocess, sys, asyncio, textwrap
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import edge_tts

HERE = os.path.dirname(os.path.abspath(__file__))
WORK = os.environ.get('VIDEO_WORK', os.path.join(os.environ.get('TEMP', HERE), 'ikki-video'))
SITE = sys.argv[1]
W, H, FPS = 1280, 720, 25
F = 'C:/Windows/Fonts/'
f_head = lambda s: ImageFont.truetype(F + 'georgiab.ttf', s)
f_body = ImageFont.truetype(F + 'segoeui.ttf', 27)
f_kick = ImageFont.truetype(F + 'seguisb.ttf', 21)
f_foot = ImageFont.truetype(F + 'segoeui.ttf', 17)
GOLD = (226, 183, 92)
import re
def fix(t):
    """Slide text in the new Uzbek Latin alphabet: oʻ→ö, gʻ→ğ, sh→ş, ch→ç."""
    for q in ("ʻ", "'", "‘"):
        t = t.replace("o" + q, "ö").replace("O" + q, "Ö").replace("g" + q, "ğ").replace("G" + q, "Ğ")
    t = t.replace("SH", "Ş").replace("Sh", "Ş").replace("sh", "ş").replace("CH", "Ç").replace("Ch", "Ç").replace("ch", "ç")
    return t.replace("ʼ", "’").replace("'", "’")

ONES = ["", "bir", "ikki", "uch", "to'rt", "besh", "olti", "yetti", "sakkiz", "to'qqiz"]
TENS = ["", "o'n", "yigirma", "o'ttiz", "qirq", "ellik", "oltmish", "yetmish", "sakson", "to'qson"]
def cardinal(n):
    """Uzbek number words: 1743 -> 'bir ming yetti yuz qirq uch'."""
    if n == 0: return "nol"
    w = []
    if n >= 1000: w += [cardinal(n // 1000), "ming"]; n %= 1000
    if n >= 100: w += ([ONES[n // 100]] if n // 100 > 1 else ["bir"]) + ["yuz"]; n %= 100
    if n >= 10: w.append(TENS[n // 10]); n %= 10
    if n: w.append(ONES[n])
    return " ".join(w)
def ordinal(n):
    """Uzbek ordinal: -nchi after a vowel, -inchi after a consonant (uchinchi, ikkinchi, yigirmanchi)."""
    c = cardinal(n)
    return c + ("nchi" if c[-1] in "aeiou" else "inchi")

RESPELL = {"Silence Dogood": "Saylens Dugud", "Richard Saunders": "Richard Sonders", "Historicus": "Historikus"}
def speech(t):
    """Narration text for the Uzbek voice: standard spelling with proper ʻ/ʼ marks (clearer than ASCII ', and the
    voice drops ş/ç if given the new alphabet), phonetic spelling of foreign names, year ranges spelled out."""
    for a, b in RESPELL.items(): t = t.replace(a, b)
    t = re.sub(r"(\d{4})[–-](\d{4})-yillar(da)?", lambda m: m.group(1) + "-yildan " + m.group(2) + "-yilgacha", t) #-yildan -yilgacha", t)
    # "1743-yilda" -> "bir ming yetti yuz qirq uchinchi yilda", "4-iyulda" -> "to'rtinchi iyulda"
    t = re.sub(r"(\d+)-(?=[^\W\d_])", lambda m: ordinal(int(m.group(1))) + " ", t)
    t = re.sub(r"\d+", lambda m: cardinal(int(m.group(0))), t)
    for q in ("'", "‘", "’"):
        t = t.replace("o" + q, "oʻ").replace("O" + q, "Oʻ").replace("g" + q, "gʻ").replace("G" + q, "Gʻ")
    return t.replace("'", "ʼ").replace("’", "ʼ")

def cover(im, w, h):
    r = max(w / im.width, h / im.height)
    im = im.resize((int(im.width * r + 1), int(im.height * r + 1)), Image.LANCZOS)
    x, y = (im.width - w) // 2, int((im.height - h) * 0.3)
    return im.crop((x, y, x + w, y + h))

def background(imgs):
    ims = [Image.open(os.path.join(SITE, 'img', i)).convert('RGB') for i in imgs]
    if len(ims) == 1:
        bg = cover(ims[0], W, H)
    else:
        bg = Image.new('RGB', (W, H))
        bg.paste(cover(ims[0], W // 2, H), (0, 0))
        bg.paste(cover(ims[1], W // 2, H), (W // 2, 0))
    # darkening gradient: strong at left/bottom so text reads
    ov = Image.new('L', (W, H))
    px = ov.load()
    for x in range(W):
        for y in range(0, H, 1):
            a = max(0.0, 0.95 - (x / W) ** 2 * 0.95) * 255
            b = max(0.0, (y - H * 0.55) / (H * 0.45)) * 200
            px[x, y] = int(min(235, max(a, b, 70)))
    dark = Image.new('RGB', (W, H), (8, 12, 24))
    bg = Image.composite(dark, bg, ov)
    if len(ims) == 2:
        ImageDraw.Draw(bg).rectangle([W // 2 - 2, 0, W // 2 + 2, H], fill=GOLD)
    return bg

def wrap(draw, text, font, width):
    words, out, cur = text.split(), [], ''
    for w in words:
        t = (cur + ' ' + w).strip()
        if draw.textlength(t, font=font) <= width: cur = t
        else: out.append(cur); cur = w
    if cur: out.append(cur)
    return out

def slide(sc, label, path):
    im = background(sc['img'])
    d = ImageDraw.Draw(im)
    x, y = 72, 120
    maxw = 520 if len(sc['img']) == 2 else 700
    d.text((x, y), fix(sc['kicker']), font=f_kick, fill=GOLD, spacing=4)
    y += 44
    hs = (40 if len(sc['img']) == 2 else 50) if sc['lines'] else (44 if len(sc['img']) == 2 else 56)
    hf = f_head(hs)
    for ln in wrap(d, fix(sc['head']), hf, maxw):
        d.text((x, y), ln, font=hf, fill='white'); y += int(hs * 1.18)
    y += 24
    for t in sc['lines']:
        rows = wrap(d, fix(t), f_body, maxw - 26)
        d.rectangle([x, y + 10, x + 5, y + 10 + 34 * len(rows) - 14], fill=GOLD)
        for r in rows:
            d.text((x + 24, y), r, font=f_body, fill=(233, 238, 251)); y += 34
        y += 12
    d.text((x, H - 50), fix("Ikki uygʻonish — ikki qitʼa · " + label + " · I bob qoralamasi asosida"), font=f_foot, fill=(174, 185, 212))
    d.text((W - 72 - d.textlength("Rasmlar: Wikimedia Commons", font=f_foot), H - 50), "Rasmlar: Wikimedia Commons", font=f_foot, fill=(174, 185, 212))
    im.save(path)

def dur(p):
    return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p]).strip())

async def tts(text, p):
    await edge_tts.Communicate(speech(text), 'uz-UZ-MadinaNeural', rate='-8%').save(p)

def run(st):
    data = json.load(open(os.path.join(HERE, 'scenes.json'), encoding='utf-8'))[st]
    work = os.path.join(WORK, st); os.makedirs(work, exist_ok=True)
    parts = []
    for i, sc in enumerate(data['scenes']):
        png, mp3, mp4 = [os.path.join(work, f'{i:02d}.{e}') for e in ('png', 'mp3', 'mp4')]
        slide(sc, st + '-bekat', png)
        asyncio.run(tts(sc['say'], mp3))
        D = dur(mp3) + 0.9
        n = int(D * FPS)
        vf = (f"fade=t=in:st=0:d=0.35,fade=t=out:st={D-0.35:.2f}:d=0.35,format=yuv420p")
        subprocess.run(['ffmpeg', '-y', '-v', 'error', '-loop', '1', '-i', png, '-i', mp3, '-vf', vf,
                        '-af', 'adelay=350|350,apad', '-t', f'{D:.2f}', '-r', str(FPS),
                        '-c:v', 'libx264', '-preset', 'medium', '-crf', '30', '-tune', 'stillimage', '-c:a', 'aac', '-b:a', '96k', '-ar', '44100', '-ac', '1', mp4], check=True)
        parts.append(mp4)
        if i == 0: Image.open(png).convert('RGB').resize((960, 540)).save(os.path.join(SITE, 'video', f'bekat-{st.replace(".", "-")}.jpg'), quality=82)
    lst = os.path.join(work, 'list.txt')
    open(lst, 'w').write(''.join(f"file '{p}'\n".replace('\\', '/') for p in parts))
    out = os.path.join(SITE, 'video', f'bekat-{st.replace(".", "-")}.mp4')
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', lst, '-c', 'copy', '-movflags', '+faststart', out], check=True)
    print(st, round(dur(out), 1), 's', os.path.getsize(out) // 1024, 'KB')

os.makedirs(os.path.join(SITE, 'video'), exist_ok=True)
for st in sys.argv[2:]:
    run(st)
