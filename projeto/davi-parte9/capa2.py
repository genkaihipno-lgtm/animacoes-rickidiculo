# Capa da parte 9, vídeo 2/2: base = quadro 7150 sem legendas (close final do Davi), textos entre 8% e 62% da altura.
# Rodar em projeto/davi-parte9:  python capa2.py  -> capa2.jpg (1440x2560)
from PIL import Image, ImageDraw, ImageFont, ImageFilter
im = Image.open("capa2_base.png").convert("RGB")
W, H = im.size
F = "C:/Windows/Fonts/impact.ttf"
d = ImageDraw.Draw(im, "RGBA")
# leve escurecida no topo para o título ler bem
grad = Image.new("L", (1, H))
for y in range(H): grad.putpixel((0, y), int(150 * max(0, 1 - y / (H * 0.42))))
im.paste(Image.new("RGB", (W, H), (8, 10, 30)), (0, 0), grad.resize((W, H)))
d = ImageDraw.Draw(im, "RGBA")

def text(cx, y, s, size, fill, stroke=(8, 8, 12), sw=None):
    f = ImageFont.truetype(F, size)
    w = d.textlength(s, font=f)
    d.text((cx - w / 2, y), s, font=f, fill=fill, stroke_width=sw or int(size * 0.07), stroke_fill=stroke)

# selo do tema (série + parte), no alto à esquerda
f = ImageFont.truetype(F, 64)
lab = "DAVI · PARTE 9 · 2/2"
w = d.textlength(lab, font=f)
d.rounded_rectangle((70, 215, 70 + w + 60, 215 + 100), 22, fill=(255, 196, 30, 255), outline=(8, 8, 12), width=6)
d.text((100, 228), lab, font=f, fill=(12, 12, 20))
# título
text(W / 2, 360, "SEM LIMITE", 230, (255, 214, 40))
# gancho (pergunta, sem spoiler)
text(W / 2, 640, "E AGORA, DAVI?", 104, (255, 255, 255))
# assinatura discreta
f2 = ImageFont.truetype(F, 46)
s = "@Rickidiculo"
d.text((60, int(H * 0.655)), s, font=f2, fill=(255, 255, 255, 80))
im.save("capa2.jpg", quality=93)
print("ok capa2.jpg", im.size)
