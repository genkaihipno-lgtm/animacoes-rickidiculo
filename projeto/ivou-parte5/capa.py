# Capa do Ivou parte 5: base = quadro 2165 sem legendas (o Ivou piscando, com o tapa-olho aceso) + raios de varredura
# saindo do tapa-olho. Textos entre 8% e 62% da altura. Rodar em projeto/ivou-parte5:  python capa.py  -> capa.jpg
from PIL import Image, ImageDraw, ImageFilter, ImageFont
im = Image.open("capa_base.jpg").convert("RGB")
W, H = im.size
F = "C:/Windows/Fonts/impact.ttf"
PX, PY = 939, 1352  # centro do tapa-olho na base

# fundo: escurece o alto (título) e as bordas, pra o rosto e o brilho saltarem
grad = Image.new("L", (W, H))
gd = ImageDraw.Draw(grad)
for y in range(H): gd.line((0, y, W, y), fill=int(200 * max(0, 1 - y / (H * 0.42))))
im.paste(Image.new("RGB", (W, H), (8, 12, 34)), (0, 0), grad)

# raios de varredura verde-água saindo do tapa-olho (com brilho)
glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
g = ImageDraw.Draw(glow)
for ex, ey in [(1440, 860), (1440, 1180), (1440, 1560)]:
    g.line((PX, PY, ex, ey), fill=(95, 240, 224, 200), width=9)
g.ellipse((PX - 150, PY - 140, PX + 150, PY + 140), outline=(95, 240, 224, 150), width=8)
blur = glow.filter(ImageFilter.GaussianBlur(14))
base = im.convert("RGBA")
base.alpha_composite(blur)
base.alpha_composite(glow)
im = base.convert("RGB")
d = ImageDraw.Draw(im, "RGBA")


def text(cx, y, s, size, fill, stroke=(8, 8, 12)):
    f = ImageFont.truetype(F, size)
    w = d.textlength(s, font=f)
    d.text((cx - w / 2, y), s, font=f, fill=fill, stroke_width=int(size * 0.07), stroke_fill=stroke)


# selos: série e tema (robótica)
f = ImageFont.truetype(F, 64)
for x, y, lab, bg, fg in [(70, 215, "IVOU · PARTE 5", (255, 196, 30), (12, 12, 20)), (70, 330, "ROBÓTICA", (42, 157, 143), (255, 255, 255))]:
    w = d.textlength(lab, font=f)
    d.rounded_rectangle((x, y, x + w + 60, y + 96), 22, fill=bg + (255,), outline=(8, 8, 12), width=6)
    d.text((x + 30, y + 10), lab, font=f, fill=fg)
text(W / 2, 480, "O TAPA-OLHO", 200, (255, 214, 40))
f3 = ImageFont.truetype(F, 104)
a, b = "QUE SABE ", "TUDO?"
wa, wb = d.textlength(a, font=f3), d.textlength(b, font=f3)
x0 = (W - wa - wb) / 2
d.text((x0, 720), a, font=f3, fill=(255, 255, 255), stroke_width=8, stroke_fill=(8, 8, 12))
d.text((x0 + wa, 720), b, font=f3, fill=(255, 59, 48), stroke_width=8, stroke_fill=(8, 8, 12))
f2 = ImageFont.truetype(F, 46)
d.text((W - 340, int(H * 0.655)), "@Rickidiculo", font=f2, fill=(255, 255, 255, 80))
im.save("capa.jpg", quality=93)
print("ok capa.jpg", im.size)
