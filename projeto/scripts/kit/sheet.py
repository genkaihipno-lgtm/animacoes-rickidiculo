import sys, glob, os, re
from PIL import Image, ImageDraw, ImageFont
prefix, out, per = sys.argv[1], sys.argv[2], int(sys.argv[3]) if len(sys.argv) > 3 else 12
files = sorted(glob.glob(prefix + "*.jpg"), key=lambda p: int(re.findall(r"(\d+)\.jpg$", p)[0]))
cols = 6
for n in range(0, len(files), per):
    part = files[n:n + per]
    ims = [Image.open(p) for p in part]
    w, h = ims[0].size
    rows = (len(ims) + cols - 1) // cols
    sheet = Image.new("RGB", (cols * w, rows * (h + 40)), "#222")
    d = ImageDraw.Draw(sheet)
    try: font = ImageFont.truetype("arial.ttf", 28)
    except Exception: font = ImageFont.load_default()
    for i, (p, im) in enumerate(zip(part, ims)):
        x, y = (i % cols) * w, (i // cols) * (h + 40)
        sheet.paste(im, (x, y + 40))
        d.text((x + 8, y + 6), f"#{n + i + 1}  f{re.findall(r'(\d+)\.jpg$', p)[0]}", fill="#ffd400", font=font)
    sheet.save(f"{out}_{n // per + 1}.jpg", quality=85)
    print("sheet", f"{out}_{n // per + 1}.jpg", sheet.size)
