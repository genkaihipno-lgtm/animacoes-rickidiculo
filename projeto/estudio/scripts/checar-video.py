# CHECAGEM de um vídeo pronto: o que eu não vejo olhando fotos soltas (mini curso de 15/12/2026, módulos 9 e 10).
#   python checar-video.py <video.mp4> [--bloco 240] [--saida pasta] [--cortes 12.5,30.2,...] [--sem-tiras]
# Gera <saida>/checagem.txt com: CÓDIGO  tempo  gravidade  o que é  ->  como corrigir; e tiras de 12 quadros SEGUIDOS em cada ponto suspeito.
# Gravidade: CORRIGIR (erro de verdade) ou AVISO (olhar a tira e decidir). Limiares marcados (a calibrar) no curso.
import json, os, re, subprocess, sys
import numpy as np
from PIL import Image, ImageDraw

a = sys.argv[1:]
if not a: sys.exit("uso: checar-video.py video.mp4 [--bloco 240] [--saida pasta] [--cortes t1,t2] [--sem-tiras]")
VID = a[0]; opt = lambda k, d=None: a[a.index(k) + 1] if k in a else d
BLOCO = int(opt("--bloco", 0)); SAI = opt("--saida", os.path.splitext(VID)[0] + "_checagem"); os.makedirs(SAI, exist_ok=True)
CORTES = [float(x) for x in opt("--cortes", "").split(",") if x]
achados = []  # (codigo, t, gravidade, texto, correcao)
def acha(c, t, g, txt, cor): achados.append((c, t, g, txt, cor))
def roda(c): return subprocess.run(c, capture_output=True, text=True)

# ---- 1. formato ----
p = json.loads(roda(["ffprobe", "-v", "error", "-show_entries", "stream=codec_type,width,height,pix_fmt,color_space,color_range,color_primaries,color_transfer,r_frame_rate,avg_frame_rate,duration,sample_rate:format=duration", "-of", "json", VID]).stdout)
v = [s for s in p["streams"] if s["codec_type"] == "video"][0]; au = [s for s in p["streams"] if s["codec_type"] == "audio"]
FPS = eval(v["r_frame_rate"]); W, H = v["width"], v["height"]
if v["r_frame_rate"] != v.get("avg_frame_rate"): acha("TEC-VFR", 0, "CORRIGIR", f"taxa variável ({v['r_frame_rate']} x {v.get('avg_frame_rate')})", "renderizar e juntar com taxa fixa")
if v.get("color_space") != "bt709" or v.get("color_primaries") != "bt709" or v.get("color_transfer") != "bt709" or v.get("color_range") not in ("tv", None) or v["pix_fmt"] != "yuv420p":
    acha("TEC-COR", 0, "CORRIGIR", f"cor {v['pix_fmt']}/{v.get('color_space')}/{v.get('color_primaries')}/{v.get('color_transfer')}/{v.get('color_range')} (o celular espera yuv420p/bt709/bt709/bt709/tv)", "render com --color-space=bt709 ou montar-master.py")
if not au: acha("AUD-FALTA", 0, "AVISO", "vídeo sem áudio", "fazer o mux com montar-master.py")
elif abs(float(v["duration"]) - float(au[0]["duration"])) > 1 / FPS: acha("AUD-DURACAO", 0, "CORRIGIR", f"vídeo {float(v['duration']):.3f} s x áudio {float(au[0]['duration']):.3f} s", "cortar ou completar o áudio")

# ---- 2. quadros (reduzidos a 135x240, decodificados uma vez) ----
w, h = 135, 240
pr = subprocess.Popen(["ffmpeg", "-v", "error", "-threads", "0", "-skip_loop_filter", "all", "-flags2", "fast", "-i", VID, "-vf", f"scale={w}:{h}:flags=area,format=rgb24", "-f", "rawvideo", "-"], stdout=subprocess.PIPE)
lin = lambda x: np.where(x <= 0.04045, x / 12.92, ((x + 0.055) / 1.055) ** 2.4)
dif, dmx, luz, media, L, verm, ant = [], [], [], [], [], [], None
celula = lambda m: m[: h // 8 * 8, : w // 8 * 8].reshape(h // 8, 8, w // 8, 8).mean((1, 3)).astype(np.float32)
while True:
    b = pr.stdout.read(w * h * 3)
    if len(b) < w * h * 3: break
    f = np.frombuffer(b, np.uint8).reshape(h, w, 3).astype(np.float32)
    dd_ = np.abs(f - ant) if ant is not None else np.zeros_like(f); dif.append(dd_.mean()); dmx.append(np.percentile(dd_.max(-1), 99.9)); ant = f
    luz.append(f.mean()); media.append(f.reshape(-1, 3).mean(0))
    c = lin(f / 255); L.append(celula(0.2126 * c[..., 0] + 0.7152 * c[..., 1] + 0.0722 * c[..., 2]))
    sm_ = f.sum(-1) + 1e-6; verm.append(celula(((f[..., 0] / sm_ >= 0.8) & (f[..., 0] > 100)).astype(np.float32)))
pr.wait()
dif, dmx, luz, media, L, verm = map(np.array, (dif, dmx, luz, media, L, verm)); N = len(dif)
print(f"{N} quadros, {FPS:g} fps, {W}x{H}")
t = lambda i: i / FPS
# cortes: mudança enorme num quadro só (a lista deles sai no resumo; com --cortes, o que não estiver nela vira aviso)
base = np.array([np.median(dif[max(1, i - 15): i + 16]) for i in range(N)])
corte = [i for i in range(1, N) if dif[i] > max(20, 6 * max(base[i], 1.5))]
perto = lambda i, r: any(abs(i - c) <= r for c in corte)
sem = np.array([np.median([dif[j] for j in range(max(1, i - 15), min(N, i + 16)) if not perto(j, 1)] or [0]) for i in range(N)])
if CORTES:
    for i in corte:
        if not any(abs(i / FPS - c) < 0.05 for c in CORTES): acha("TEC-SALTO", t(i), "AVISO", f"mudança brusca ({dif[i]:.0f}) fora da lista de cortes", "corte não planejado, pulo de cena ou objeto que some")
# preto: junta quadros seguidos num trecho
i = 0
while i < N:
    if luz[i] < 6:
        j = i
        while j + 1 < N and luz[j + 1] < 6: j += 1
        fim = j == N - 1
        acha("TEC-PRETO", t(i), "AVISO", f"{j - i + 1} quadro(s) quase todo preto até {t(j):.2f}s" + (" (fim do vídeo)" if fim else ""), "conferir se é de propósito; se não, bloco perdido"); i = j + 1
    else: i += 1
# repetido no meio de movimento (longe de corte)
for i in range(2, N - 1):
    if dmx[i] < 3 and sem[i] > 2 and not perto(i, 8): acha("TEC-DUPLICADO", t(i), "CORRIGIR", f"quadro repetido no meio do movimento (vizinhos mudam {sem[i]:.1f})", "pose ou câmera não mudou nesse quadro: quadro perdido ou tempo arredondado")
# parado de verdade: nenhum pixel muda (> 3 níveis) por 15+ quadros
corr = 0
for i in range(1, N):
    corr = corr + 1 if dmx[i] < 3 else 0
    if corr == 15: acha("TEC-CONGELA", t(i - 14), "AVISO", "15+ quadros sem nenhum pixel mudar", "moving hold: respiração, olhos, câmera lenta andando")
# emendas de bloco: fora de corte, o pulo na emenda tem de parecer com os vizinhos
if BLOCO:
    for k in range(BLOCO, N, BLOCO):
        viz = np.median(dif[max(1, k - 6): k + 7]); cor = np.abs(media[k - 1] - media[k]).max()
        if perto(k, 1): continue  # a emenda caiu num corte de cena: normal
        if dif[k] > 3 * max(viz, 1) or cor > 6: acha("TEC-EMENDA", t(k), "CORRIGIR", f"emenda do bloco {k} diferente dos vizinhos (dif {dif[k]:.1f} x {viz:.1f}, cor {cor:.1f})", "renderizar o bloco de novo; conferir opção global ligada em todo quadro")
# ---- 3. clarões (ITU-R BT.1702 / WCAG 2.3.1, versão aproximada) ----
# por célula: um flash = subida e descida de >= 10% de luminância relativa com o lado escuro < 0,8; conta células por quadro
ev = np.zeros(N)
for i in range(3, N):
    d = L[i] - L[i - 3]; escuro = np.minimum(L[i], L[i - 3]) < 0.8
    ev[i] = ((np.abs(d) >= 0.1) & escuro).mean()
grande = ev >= 0.25
inst = [i for i in range(1, N) if grande[i] and not grande[i - 1]]  # inícios de transição grande
for i in range(N):
    j = [k for k in inst if i <= k < i + int(FPS)]
    if len(j) >= 7:  # 7 transições = mais de 3 flashes (pares) em 1 s
        acha("PSE-FLASH", t(i), "CORRIGIR", f"{len(j)} transições grandes de luz em 1 s cobrindo >= 1/4 da tela", "no máximo 3 clarões grandes por segundo, espaçados >= 10 quadros"); break
vr = [i for i in range(3, N) if np.abs(verm[i] - verm[i - 3]).mean() > 0.06]
if len(vr) >= 3: acha("PSE-VERMELHO", t(vr[0]), "AVISO", f"vermelho saturado mudando em área grande ({len(vr)} quadros)", "nunca piscar vermelho saturado em área grande")
# ---- 4. áudio ----
if au:
    lo = roda(["ffmpeg", "-hide_banner", "-i", VID, "-af", "loudnorm=I=-14:TP=-1.5:print_format=json", "-f", "null", "-"]).stderr
    lm = json.loads(lo[lo.rindex("{"):lo.rindex("}") + 1]); I, TP = float(lm["input_i"]), float(lm["input_tp"])
    print(f"áudio: {I} LUFS, pico {TP} dBTP")
    if abs(I + 14) > 1.5: acha("AUD-VOLUME", 0, "AVISO", f"volume {I} LUFS (alvo -14)", "loudnorm no montar-master.py")
    if TP > -1: acha("AUD-PICO", 0, "CORRIGIR", f"pico {TP} dBTP (máx. -1)", "loudnorm com TP=-1.5")
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", VID, "-ac", "1", "-ar", "48000", "-f", "f32le", "-"], capture_output=True).stdout
    s = np.frombuffer(raw, np.float32); dd = np.abs(np.diff(s)); jan = 4800
    if len(dd) > jan:
        loc = np.array([np.std(dd[k:k + jan]) for k in range(0, len(dd) - jan, jan)]); n = 0
        for k, sd in enumerate(loc):
            seg = dd[k * jan:(k + 1) * jan]; m = seg.argmax()
            if seg[m] > 12 * max(sd, 1e-4) and seg[m] > 0.25 and n < 15:
                acha("AUD-CLIQUE", (k * jan + m) / 48000, "AVISO", f"salto de onda {seg[m]:.2f} (x{seg[m] / max(sd, 1e-4):.0f} o normal)", "fade de 5 a 10 ms na emenda; ouvir no fone"); n += 1
    # salto de volume entre trechos de 3 s
    rms = [20 * np.log10(np.sqrt(np.mean(s[k:k + 144000] ** 2)) + 1e-9) for k in range(0, len(s) - 144000, 144000)]
    for k in range(1, len(rms)):
        if rms[k] - rms[k - 1] > 9 and rms[k] > -40: acha("AUD-SALTO", k * 3, "AVISO", f"volume sobe {rms[k] - rms[k - 1]:.0f} dB de um trecho de 3 s para o outro", "conferir se é de propósito (golpe, grito)")

# ---- 5. tiras de 12 quadros seguidos em cada ponto suspeito ----
def tira(t0, nome):
    i0 = max(0, int(round(t0 * FPS)) - 6)
    big = subprocess.run(["ffmpeg", "-v", "error", "-ss", f"{i0 / FPS:.4f}", "-i", VID, "-frames:v", "12", "-vf", "scale=360:-2,format=rgb24", "-f", "rawvideo", "-"], capture_output=True).stdout
    hh = len(big) // (12 * 360 * 3) if big else 0
    im = Image.new("RGB", (360 * 6, (hh + 22) * 2), "#222"); dr = ImageDraw.Draw(im)
    for k in range(min(12, len(big) // (360 * hh * 3) if hh else 0)):
        f = np.frombuffer(big, np.uint8)[k * 360 * hh * 3:(k + 1) * 360 * hh * 3].reshape(hh, 360, 3)
        x, y = (k % 6) * 360, (k // 6) * (hh + 22); im.paste(Image.fromarray(f), (x, y + 22)); dr.text((x + 4, y + 4), f"q{i0 + k}  {(i0 + k) / FPS:.3f}s", fill="white")
    im.save(os.path.join(SAI, nome)); return nome
achados.sort(key=lambda x: (x[2] != "CORRIGIR", x[1]))
vistos = {}
linhas = [f"CHECAGEM de {os.path.basename(VID)}  ({N} quadros, {FPS:g} fps, {W}x{H})", ""]
for c, tt, g, txt, cor in achados:
    tira_nome = ""
    if "--sem-tiras" not in a and tt > 0 and c.startswith(("TEC-", "PSE-")):
        k = (c, round(tt))
        if k not in vistos and len(vistos) < 30: vistos[k] = tira(tt, f"tira_{c}_{tt:07.2f}.jpg")
        tira_nome = vistos.get(k, "")
    linhas.append(f"{c:14s} {tt:8.2f}s  {g:8s} {txt}  ->  {cor}" + (f"  [{tira_nome}]" if tira_nome else ""))
if not achados: linhas.append("nada encontrado")
res = {"CORTES-ACHADOS": len(corte)}
for c, *_ in achados: res[c] = res.get(c, 0) + 1
linhas += ["", "RESUMO: " + (", ".join(f"{k} x{n}" for k, n in sorted(res.items())) or "limpo"),
           "Cortes achados (comparar com o roteiro): " + ", ".join(f"{t(i):.2f}" for i in corte), "Não substitui: ouvir com fone, olhar as tiras, e o analisador profissional de clarões (Harding/PEAT)."]
open(os.path.join(SAI, "checagem.txt"), "w", encoding="utf8").write("\n".join(linhas))
np.savez_compressed(os.path.join(SAI, "medidas.npz"), dif=dif, luz=luz, ev=ev)
print("\n".join(linhas[-3:]))
