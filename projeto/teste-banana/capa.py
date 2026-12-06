# Capa do teste da banana: base = quadro 300 sem legendas (o rapaz e o monte de 300 bananas), textos entre 8% e 62%.
# Base (dentro de projeto/estudio):
#   npx remotion still src/index.ts Banana ../teste-banana/capa_base.png --frame=300 --scale 1.3333333333333333 --props='{"clean":true}'
# Depois, aqui:  python capa.py  -> capa.jpg (1440x2560)
import glob
from PIL import Image, ImageDraw, ImageFont
im = Image.open("capa_base.png").convert("RGB")
W, H = im.size
F = (glob.glob("C:/Windows/Fonts/impact.ttf") + glob.glob("/usr/share/fonts/opentype/inter/Inter-Black.otf"))[0]
grad = Image.new("L", (1, H))
for y in range(H): grad.putpixel((0, y), int(140 * max(0, 1 - y / (H * 0.4))))
im.paste(Image.new("RGB", (W, H), (10, 20, 40)), (0, 0), grad.resize((W, H)))
d = ImageDraw.Draw(im, "RGBA")

def text(cx, y, s, size, fill, stroke=(8, 8, 12)):
    f = ImageFont.truetype(F, size)
    w = d.textlength(s, font=f)
    d.text((cx - w / 2, y), s, font=f, fill=fill, stroke_width=int(size * 0.08), stroke_fill=stroke)

# selo do tema: ciência da comida (não "CIÊNCIA REAL"). Textos na coluna da esquerda (o rosto fica à direita),
# entre 10 % e 62 % da altura
f = ImageFont.truetype(F, 58)
lab = "CIÊNCIA NA COZINHA"
w = d.textlength(lab, font=f)
d.rounded_rectangle((60, 270, 60 + w + 56, 270 + 96), 22, fill=(255, 210, 40, 255), outline=(8, 8, 12), width=6)
d.text((88, 284), lab, font=f, fill=(12, 12, 20))
def left(x, y, s, size, fill, stroke=(8, 8, 12)):
    d.text((x, y), s, font=ImageFont.truetype(F, size), fill=fill, stroke_width=int(size * 0.08), stroke_fill=stroke)
left(60, 420, "BANANA", 158, (255, 214, 40))
left(60, 610, "RADIO", 158, (60, 255, 110))
left(60, 800, "ATIVA?", 158, (60, 255, 110))
# assinatura discreta, no mesmo lugar do vídeo (direita, 65,5 % da altura)
sig = Image.new("RGBA", (W, H), (0, 0, 0, 0)); ds = ImageDraw.Draw(sig)
f2 = ImageFont.truetype(F, 44); s2 = "@Rickidiculo"
ds.text((W - 45 - ds.textlength(s2, font=f2), int(H * 0.655)), s2, font=f2, fill=(255, 255, 255, 100))
im = Image.alpha_composite(im.convert("RGBA"), sig).convert("RGB")
im.save("capa.jpg", quality=93)
print("ok capa.jpg", im.size)
