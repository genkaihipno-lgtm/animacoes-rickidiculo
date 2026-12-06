# Capa do Ivou parte 4: base = quadro 505 sem legendas (o Ivou com cara de paisagem) + a foto da janela pregada.
# Textos entre 8% e 62% da altura. Rodar em projeto/ivou-parte4:  python capa.py  -> capa.jpg (1440x2560)
from PIL import Image, ImageDraw, ImageFont
im = Image.open("capa_base.jpg").convert("RGB")
W, H = im.size
F = "C:/Windows/Fonts/impact.ttf"
# escurece o alto para o título ler bem
grad = Image.new("L", (1, H))
for y in range(H): grad.putpixel((0, y), int(170 * max(0, 1 - y / (H * 0.40))))
im.paste(Image.new("RGB", (W, H), (8, 10, 30)), (0, 0), grad.resize((W, H)))
# a foto da janela, torta, com alfinete vermelho, ao lado do rosto
foto = Image.open("capa_foto.jpg").convert("RGBA")
foto = foto.resize((430, int(430 * foto.height / foto.width)))
sh = Image.new("RGBA", (foto.width + 40, foto.height + 40), (0, 0, 0, 0))
ImageDraw.Draw(sh).rectangle((28, 28, foto.width + 28, foto.height + 28), fill=(0, 0, 0, 110))
sh.alpha_composite(foto, (8, 8))
sh = sh.rotate(-7, expand=True, resample=Image.BICUBIC)
im.paste(sh, (930, 700), sh)
d = ImageDraw.Draw(im, "RGBA")
d.ellipse((1140, 712, 1180, 752), fill=(220, 40, 40), outline=(10, 10, 10), width=5)
# seta da foto pro Ivou
d.line((1060, 1360, 880, 1180), fill=(255, 59, 48), width=16)
d.polygon([(860, 1160), (930, 1170), (870, 1230)], fill=(255, 59, 48))

def text(cx, y, s, size, fill, stroke=(8, 8, 12)):
    f = ImageFont.truetype(F, size)
    w = d.textlength(s, font=f)
    d.text((cx - w / 2, y), s, font=f, fill=fill, stroke_width=int(size * 0.07), stroke_fill=stroke)

# selos: série e tema (dinheiro do bairro)
f = ImageFont.truetype(F, 64)
for x, y, lab, bg, fg in [(70, 215, "IVOU · PARTE 4", (255, 196, 30), (12, 12, 20)), (70, 330, "DINHEIRO DO BAIRRO", (42, 157, 143), (255, 255, 255))]:
    w = d.textlength(lab, font=f)
    d.rounded_rectangle((x, y, x + w + 60, y + 96), 22, fill=bg + (255,), outline=(8, 8, 12), width=6)
    d.text((x + 30, y + 10), lab, font=f, fill=fg)
text(W / 2, 470, "CARA DE PAISAGEM", 170, (255, 214, 40))
f3 = ImageFont.truetype(F, 92)
a, b = "FOTOGRAFARAM ", "A JANELA DELE"
wa, wb = d.textlength(a, font=f3), d.textlength(b, font=f3)
x0 = (W - wa - wb) / 2
d.text((x0, 1460), a, font=f3, fill=(255, 255, 255), stroke_width=7, stroke_fill=(8, 8, 12))
d.text((x0 + wa, 1460), b, font=f3, fill=(255, 59, 48), stroke_width=7, stroke_fill=(8, 8, 12))
f2 = ImageFont.truetype(F, 46)
d.text((W - 340, int(H * 0.655)), "@Rickidiculo", font=f2, fill=(255, 255, 255, 80))
im.save("capa.jpg", quality=93)
print("ok capa.jpg", im.size)
