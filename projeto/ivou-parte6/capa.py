# Capa do Ivou parte 6: base = 83,2 s sem legenda (prop capa:true), o Ivou com a lanterna do passado.
# Rodar em projeto/ivou-parte6:  python capa.py  -> capa.jpg
from PIL import Image, ImageDraw, ImageEnhance, ImageFont
import glob
W, H = 1440, 2560
F = "C:/Windows/Fonts/impact.ttf"
b = Image.open(glob.glob("capa_base*.jpg")[0]).convert("RGB")
b = b.point(lambda v: int(255 * (v / 255) ** 0.72)); b = ImageEnhance.Color(b).enhance(1.25)
Z = 1.12 * W / b.width  # um pouco mais perto
b = b.resize((int(b.width * Z), int(b.height * Z)), Image.LANCZOS)
im = Image.new("RGB", (W, H), b.getpixel((b.width // 2, 8)))
OX, OY = 0, 440  # desce o boneco pra abrir espaço pro título
im.paste(b, (OX, OY))
grad = Image.new("L", (W, H)); gd = ImageDraw.Draw(grad)
for y in range(H): gd.line((0, y, W, y), fill=int(235 * min(1, max(0, 1.25 - y / (H * 0.36)))))
im.paste(Image.new("RGB", (W, H), (8, 12, 34)), (0, 0), grad)
d = ImageDraw.Draw(im, "RGBA")


def text(cx, y, s, size, fill):
    f = ImageFont.truetype(F, size); w = d.textlength(s, font=f)
    d.text((cx - w / 2, y), s, font=f, fill=fill, stroke_width=int(size * 0.07), stroke_fill=(8, 8, 12))


f = ImageFont.truetype(F, 64)
for x, y, lab, bg, fg in [(70, 215, "IVOU · PARTE 6", (255, 196, 30), (12, 12, 20)), (70, 330, "ESPIONAGEM", (42, 157, 143), (255, 255, 255))]:
    w = d.textlength(lab, font=f)
    d.rounded_rectangle((x, y, x + w + 60, y + 96), 22, fill=bg + (255,), outline=(8, 8, 12), width=6)
    d.text((x + 30, y + 10), lab, font=f, fill=fg)
text(W / 2, 470, "3 MENTIRAS", 235, (255, 214, 40))
f3 = ImageFont.truetype(F, 112); a, c = "QUAL AMIGO ", "TRAIU?"
wa, wb = d.textlength(a, font=f3), d.textlength(c, font=f3); x0 = (W - wa - wb) / 2
d.text((x0, 745), a, font=f3, fill=(255, 255, 255), stroke_width=8, stroke_fill=(8, 8, 12))
d.text((x0 + wa, 745), c, font=f3, fill=(255, 59, 48), stroke_width=8, stroke_fill=(8, 8, 12))
# os três suspeitos (rosto recortado das cenas das mentiras)
for (n, cx, cy, hw), y, cor in zip([("nara", 1272, 905, 166), ("dona", 1240, 905, 195), ("padeiro", 1246, 890, 185)], [1025, 1312, 1599], [(255, 214, 40), (255, 122, 40), (255, 59, 48)]):
    a = Image.open(f"capa_{n}.jpg").convert("RGB"); a = a.crop((cx - hw, cy - hw, cx + hw, cy + hw)).resize((512, 512), Image.LANCZOS)
    a = a.point(lambda v: int(255 * (v / 255) ** 0.8)); m = Image.new("L", (512, 512), 0); ImageDraw.Draw(m).ellipse((0, 0, 511, 511), fill=255)
    R = 128; X = 1150; aro = Image.new("RGBA", (1120, 1120), (0, 0, 0, 0)); q = ImageDraw.Draw(aro)
    q.ellipse((0, 0, 1119, 1119), fill=(8, 8, 12)); q.ellipse((24, 24, 1095, 1095), fill=cor)
    aro = aro.resize((2 * R + 28, 2 * R + 28), Image.LANCZOS); im.paste(aro, (X - R - 14, y - R - 14), aro)
    im.paste(a.resize((2 * R, 2 * R), Image.LANCZOS), (X - R, y - R), m.resize((2 * R, 2 * R), Image.LANCZOS))
    f = ImageFont.truetype(F, 120); d.text((X + 92, y - 10), "?", font=f, fill=(255, 255, 255), stroke_width=9, stroke_fill=(8, 8, 12))
s = Image.new("RGBA", (W, H), (0, 0, 0, 0))
ImageDraw.Draw(s).text((W - 400, 2060), "@Rickidiculo", font=ImageFont.truetype(F, 46), fill=(255, 255, 255, 105))
im = Image.alpha_composite(im.convert("RGBA"), s).convert("RGB")
im.save("capa.jpg", quality=93); print("ok", im.size)
