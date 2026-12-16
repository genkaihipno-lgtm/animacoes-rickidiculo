# CHECAGEM DA FICHA POR QUADRO (mini curso de 15/12/2026, módulo 10): erros de animação medidos nos dados da cena, sem render.
#   python checar-ficha.py <ficha.json> [--saida checagem_ficha.txt]
# A ficha sai de: node scripts/ficha.mjs <src/.../ficha.ts> <ficha.json>  (formato em src/qc/ficha.ts)
# Códigos: ANIM-PE-DESLIZA, ANIM-PE-AR, ANIM-PE-AFUNDA, ANIM-POP, ANIM-TELEPORTE, ANIM-OBJ-PULA, ANIM-OBJ-LONGE (mão não chega),
#          ANIM-INTERSEC (atravessa móvel ou parede), ANIM-ATRAVESSA (atravessa outra pessoa), ANIM-POSE-CURTA (pose não lida),
#          ANIM-SEM-EASE (começa ou para de repente), ANIM-TWIN (braços iguais), ANIM-OLHAR-MORTO, AUD-SINC (boca x voz),
#          ANIM-OBJ-TELA (objeto pula na tela) e ANIM-CAMADA (mão atrás do corpo pintada por cima, ou o contrário): estas duas
#          só quando a ficha roda o próprio desenho (campos desenho e naTela; modelo em src/videos/teste25tudo/ficha.ts).
# Limiares iniciais: os do mini curso, marcados (a calibrar) lá. Ajuste-os nos vídeos já aprovados antes de reprovar um novo.
import json, math, sys
import numpy as np

a = sys.argv[1:]
if not a: sys.exit("uso: checar-ficha.py ficha.json [--saida arquivo.txt]")
F = json.load(open(a[0], encoding="utf8"))
SAI = a[a.index("--saida") + 1] if "--saida" in a else a[0].rsplit(".", 1)[0] + "_checagem.txt"
FPS = F["fps"]; Q = F["quadros"]; N = len(Q); T = np.array([q["t"] for q in Q])
nomes = [x["nome"] for x in Q[0]["atores"]]
achados = []
def acha(c, i, g, txt, cor): achados.append((c, float(T[min(i, N - 1)]), g, txt, cor))

def corridas(m, minimo):  # trechos [i, j] onde m é verdadeiro por >= minimo quadros
    out, i = [], 0
    while i < len(m):
        if m[i]:
            j = i
            while j + 1 < len(m) and m[j + 1]: j += 1
            if j - i + 1 >= minimo: out.append((i, j))
            i = j + 1
        else: i += 1
    return out

# séries por ator: osso -> array (N, 3)
S = {n: {} for n in nomes}
for n in nomes:
    for k in Q[0]["atores"][nomes.index(n)]["ossos"]:
        S[n][k] = np.array([[x for x in q["atores"] if x["nome"] == n][0]["ossos"][k] for q in Q], float)
    S[n]["_chao"] = np.array([[x for x in q["atores"] if x["nome"] == n][0]["chao"] for q in Q], float)
    S[n]["_olhar"] = np.array([[x for x in q["atores"] if x["nome"] == n][0]["olhar"] for q in Q], float)
    S[n]["_boca"] = np.array([[x for x in q["atores"] if x["nome"] == n][0].get("boca", 0) for q in Q], float)
    S[n]["_noar"] = np.array([bool([x for x in q["atores"] if x["nome"] == n][0].get("noAr")) for q in Q])
vel = lambda p: np.r_[[0.0], np.linalg.norm(np.diff(p, axis=0), axis=1) * FPS]           # m/s
velh = lambda p: np.r_[[0.0], np.linalg.norm(np.diff(p[:, [0, 2]], axis=0), axis=1) * FPS]  # m/s no chão

for n in nomes:
    s = S[n]; t_repouso, alt = F["pisoDo"].get(n, [0.0615, 1.73])
    # ---- pés ----
    for lado in "LR":
        p = s["torn" + lado]; h = p[:, 1] - s["_chao"] - t_repouso; v = velh(p)
        desl = (h < 0.008) & (v > 0.2)  # NVIDIA: 0,2 m/s no chão. Pé apoiado no nosso esqueleto fica em 0: 8 mm separa apoio de pouso (2 cm pegava o pé chegando)
        for i, j in corridas(desl, 3): acha("ANIM-PE-DESLIZA", i, "CORRIGIR", f"{n}: pé {lado} escorrega {v[i:j+1].max():.2f} m/s no chão por {j-i+1} q", "travar o pé de apoio no mundo (passos25) ou escalar a velocidade, nunca espalhar o deslocamento")
        for i, j in corridas(h < -0.015, 2): acha("ANIM-PE-AFUNDA", i, "CORRIGIR", f"{n}: pé {lado} afunda {(-h[i:j+1].min())*100:.1f} cm no chão por {j-i+1} q", "corrigir y da pose ou o chão da cena")
    hL = s["tornL"][:, 1] - s["_chao"] - t_repouso; hR = s["tornR"][:, 1] - s["_chao"] - t_repouso
    for i, j in corridas((np.minimum(hL, hR) > 0.03) & ~s["_noar"], 6): acha("ANIM-PE-AR", i, "AVISO", f"{n}: nenhum pé no chão por {j-i+1} q ({np.minimum(hL, hR)[i:j+1].min()*100:.0f} cm ou mais)", "se não é pulo, baixar o corpo; se é pulo, marcar noAr na ficha")
    # ---- pop e teleporte (por osso) ----
    pops = {}
    pousos = {}  # quadros em que cada pé chega ou sai do chão: o tranco do joelho/tornozelo ali é o calcanhar batendo ou o pé empurrando (esperado)
    for lado in "LR":
        h = s["torn" + lado][:, 1] - s["_chao"] - t_repouso
        pousos[lado] = {i for i in range(1, N) if (h[i] <= 0.003) != (h[i - 1] <= 0.003)}  # pouso e saída do chão
    for k, p in s.items():
        if k.startswith("_"): continue
        d = np.r_[[0.0], np.linalg.norm(np.diff(p, axis=0), axis=1)]
        for i in np.where(d > 0.15)[0]: acha("ANIM-TELEPORTE", int(i), "CORRIGIR", f"{n}: {k} pulou {d[i]*100:.0f} cm em 1 quadro", "pose descontínua (troca de trecho, mola reiniciada, lado trocado)")
        ac = np.r_[[0.0], np.linalg.norm(p[2:] - 2 * p[1:-1] + p[:-2], axis=1) * FPS * FPS, [0.0]]
        for i in range(3, N - 3):  # tranco = pico de UM quadro, bem maior que os vizinhos (movimento de verdade acelera por vários quadros)
            viz = max(ac[i - 3], ac[i - 2], ac[i + 2], ac[i + 3])
            pouso = k[-1] in "LR" and k[:-1] in ("joelho", "torn") and any(abs(i - x) <= 2 for x in pousos[k[-1]])
            if ac[i] > 40 and ac[i] > 4 * max(viz, 3) and ac[i] == ac[i - 1: i + 2].max() and d[i] <= 0.15 and not pouso: pops.setdefault(i, []).append(k)
    for i in sorted(pops):
        if i - 1 in pops or i - 2 in pops: continue
        acha("ANIM-POP", i, "AVISO", f"{n}: tranco de 1 quadro em {', '.join(sorted(set(pops[i])))}", "olhar a tira: se não é impacto, suavizar a troca de pose")
    # ---- pose lida, ease, twin (mãos em relação ao peito, cabeça em relação à bacia) ----
    rel = {"punhoL": s["punhoL"] - s["peito"], "punhoR": s["punhoR"] - s["peito"], "cabeca": s["cabeca"] - s["bacia"]}
    vg = np.max([vel(rel[k]) for k in rel], axis=0)
    mov = vg > 0.25
    for i, j in corridas(~mov, 1):
        if i > 0 and j < N - 1 and j - i + 1 < 15 and mov[max(0, i - 8):i].all() and mov[j + 1:j + 9].all():
            acha("ANIM-POSE-CURTA", i, "AVISO", f"{n}: pose segurada só {j-i+1} q entre dois movimentos", "segurar a pose-chave 15 a 30 q (moving hold)")
    for k in ("punhoL", "punhoR"):
        vk = vel(rel[k])
        for i, j in corridas(vk > 0.25, 12):
            pico = vk[i:j+1].max()
            if pico < 0.6: continue
            if vk[i] > 0.6 * pico: acha("ANIM-SEM-EASE", i, "AVISO", f"{n}: {k} sai de repente (já a {vk[i]/pico:.0%} da velocidade máxima no 1º quadro)", "ease de saída (slow out)")
            if vk[j] > 0.6 * pico and j < N - 1: acha("ANIM-SEM-EASE", j, "AVISO", f"{n}: {k} para de repente (ainda a {vk[j]/pico:.0%} no último quadro)", "ease de chegada (slow in) e acomodação")
            seg = vk[i:j+1]
            if len(seg) >= 20 and seg.std() / max(seg.mean(), 1e-6) < 0.06: acha("ANIM-LINEAR", i, "AVISO", f"{n}: {k} com velocidade constante por {len(seg)} q", "nada linear entre chaves")
    vl, vr = vel(rel["punhoL"]), vel(rel["punhoR"])
    for i in range(0, N - 30, 15):
        a1, a2 = vl[i:i+30], vr[i:i+30]
        if a1.mean() > 0.4 and a2.mean() > 0.4 and np.corrcoef(a1, a2)[0, 1] > 0.97:
            acha("ANIM-TWIN", i, "AVISO", f"{n}: os dois braços se mexem igual (correlação {np.corrcoef(a1, a2)[0,1]:.2f})", "um lado começa 2+ q depois e com ângulo diferente"); break
    # ---- olhar ----
    o = s["_olhar"]; ang = np.degrees(np.arccos(np.clip(np.sum(o[1:] * o[:-1], axis=1), -1, 1)))
    parado = np.r_[[True], ang < 0.08] & (vel(s["bacia"]) < 0.05)
    for i, j in corridas(parado, int(2.5 * FPS)): acha("ANIM-OLHAR-MORTO", i, "AVISO", f"{n}: cabeça parada por {(j-i+1)/FPS:.1f} s", "olhar vivo: piscada, desvio do olhar, pequena virada de cabeça")

# ---- objetos ----
objs = list(Q[0]["objetos"].keys())
for ob in objs:
    p = np.array([q["objetos"][ob] for q in Q], float); d = np.r_[[0.0], np.linalg.norm(np.diff(p, axis=0), axis=1)]
    eventos = [round(e["t"] * FPS) for e in F["eventos"] if e["objeto"] == ob]
    for i in np.where(d > 0.08)[0]:
        if any(abs(i - e) <= 1 for e in eventos): continue  # a troca de dono está nos eventos e é conferida abaixo
        acha("ANIM-OBJ-PULA", int(i), "CORRIGIR", f"{ob} pulou {d[i]*100:.0f} cm num quadro, fora de pega/solta", "o objeto tem de seguir a mão ou ficar parado")
for e in F["eventos"]:
    i = int(round(e["t"] * FPS)); n = e["ator"]; mao = S[n]["mao" + e["mao"].upper()]
    p = np.array([q["objetos"][e["objeto"]] for q in Q], float)
    antes, depois = p[max(0, i - 2)], p[min(N - 1, i + 2)]
    alvo = antes if e["tipo"] == "pega" else depois  # onde o objeto estava (pega) / onde ficou (solta)
    k = i if e["tipo"] == "pega" else max(0, i - 1)
    dist = np.linalg.norm(mao[k] - alvo)
    if dist > 0.06: acha("ANIM-OBJ-LONGE", i, "CORRIGIR", f"{n}: no '{e['tipo']}' do {e['objeto']} a mão {e['mao'].upper()} está a {dist*100:.0f} cm dele", "a mão chega no objeto antes de pegar ou soltar (IK no alvo, alcanca25)")
    else: print(f"ok: {e['tipo']} do {e['objeto']} com a mão a {dist*100:.1f} cm")
    salto = max(np.linalg.norm(p[k2] - p[k2 - 1]) for k2 in range(max(1, i - 1), min(N, i + 2)))  # com a ficha do desenho, o objeto na mão é o ponto da pegada desenhada
    if salto > 0.02: acha("ANIM-OBJ-LONGE", i, "CORRIGIR", f"no '{e['tipo']}' o {e['objeto']} troca de lugar {salto*100:.1f} cm (mesa -> pegada desenhada)", "mirar a mão para que a PEGADA (naMao25: b.at(a, 0, n)) caia no objeto, não o osso da mão")

# ---- atravessar móvel, parede e gente ----
RAIO = {"bacia": 0.13, "peito": 0.15, "cabeca": 0.11}
SEGS = [("ombroL", "cotoveloL", 0.05), ("cotoveloL", "maoL", 0.03), ("ombroR", "cotoveloR", 0.05), ("cotoveloR", "maoR", 0.03),
        ("quadrilL", "joelhoL", 0.07), ("joelhoL", "tornL", 0.055), ("quadrilR", "joelhoR", 0.07), ("joelhoR", "tornR", 0.055), ("bacia", "peito", 0.14), ("peito", "cabeca", 0.06)]
def pontos(n, i):
    s = S[n]; out = []
    for a_, b_, r in SEGS:
        for u in np.linspace(0, 1, 5): out.append((a_ + "-" + b_, s[a_][i] * (1 - u) + s[b_][i] * u, r))
    for k, r in RAIO.items(): out.append((k, s[k][i], r))
    return out
def dentro(pt, cx, r, tol):
    mn, mx = np.array(cx["min"]), np.array(cx["max"]); q = np.clip(pt, mn, mx)
    return np.linalg.norm(pt - q) < r - tol, np.linalg.norm(pt - q)
for n in nomes:
    ruim = {}
    for i in range(N):
        for parte, pt, r in pontos(n, i):
            for cx in F["caixas"]:
                bate, dd = dentro(pt, cx, r, 0.02)
                if bate: ruim.setdefault((cx["nome"], parte), []).append(i)
    for (cx, parte), qs in ruim.items():
        for i, j in corridas(np.isin(np.arange(N), qs), 2): acha("ANIM-INTERSEC", i, "CORRIGIR", f"{n}: {parte} entra no(a) {cx} por {j-i+1} q", "afastar o boneco, mudar a pose ou a câmera")
for x in range(len(nomes)):
    for y in range(x + 1, len(nomes)):
        mau = np.zeros(N, bool)
        for i in range(0, N):
            A, B = pontos(nomes[x], i), pontos(nomes[y], i)
            if np.linalg.norm(S[nomes[x]]["bacia"][i] - S[nomes[y]]["bacia"][i]) > 1.6: continue
            mau[i] = any(np.linalg.norm(pa - pb) < ra + rb - 0.03 for _, pa, ra in A for _, pb, rb in B)
        for i, j in corridas(mau, 2): acha("ANIM-ATRAVESSA", i, "CORRIGIR", f"{nomes[x]} e {nomes[y]} se atravessam por {j-i+1} q", "afastar ou desviar; golpe só encosta (acertar25)")

# ---- o próprio desenho (ficha com "desenho": registro ligado + contexto falso) ----
def camera(i):  # base da câmera do quadro i: posição, direita, cima, frente e escala (px por unidade a 1 m)
    c = Q[i]["cam"]; o = np.array(c["pos"], float); f = np.array(c["look"], float) - o; f /= np.linalg.norm(f)
    r = np.cross(f, [0, 1, 0]); r /= np.linalg.norm(r); u = np.cross(r, f)
    return o, r, u, f, (F["H"] / 2) / math.tan(math.radians(c["fov"]) / 2)
def tela(i, pt):  # ponto do mundo -> (x, y, profundidade); sem o roll da câmera (tolerância nas checagens)
    o, r, u, f, k = camera(i); v = np.asarray(pt, float) - o; z = v @ f
    return F["W"] / 2 + (v @ r) / z * k, F["H"] / 2 - (v @ u) / z * k, z
cortesQ = [round(c * FPS) for c in F.get("cortes", [])]
perto_corte = lambda i: any(abs(i - c) <= 1 for c in cortesQ)
if "naTela" in Q[0]:
    for ob in Q[0]["naTela"]:
        xy = np.array([q["naTela"].get(ob, [np.nan, np.nan]) for q in Q], float)
        xy[(np.abs(xy[:, 0] - F["W"] / 2) > F["W"]) | (np.abs(xy[:, 1] - F["H"] / 2) > F["H"])] = np.nan  # fora da tela ou atrás da câmera
        d = np.r_[[0.0], np.linalg.norm(np.diff(xy, axis=0), axis=1)]
        for i in range(1, N):
            if not np.isfinite(d[i]) or perto_corte(i): continue
            viz = np.nanmedian(np.r_[d[max(1, i - 8):i - 1], d[i + 2:i + 9]])
            if d[i] > max(20, 5 * (viz if np.isfinite(viz) else 0)):
                acha("ANIM-OBJ-TELA", i, "CORRIGIR", f"{ob} pulou {d[i]:.0f} px na tela de um quadro para o outro (vizinhos: {viz:.0f} px)",
                     "o lugar desenhado antes de pegar/depois de soltar tem de ser o mesmo da mão; conferir a condição de tempo de cada desenho")
tem = [k for k, x in enumerate(Q[0]["atores"]) if x.get("desenho")]
for k in tem:
    n = nomes[k]
    for lado in "LR":
        atras, frente = np.zeros(N, bool), np.zeros(N, bool)
        for i in range(N):
            A = Q[i]["atores"][k]; pc = {p["nome"]: p for p in A["desenho"]["pecas"]}
            t, b = pc.get("tronco"), pc.get("braco" + lado)
            if not t or not b or not t["caixa"]: continue
            hx, hy, hz = tela(i, A["ossos"]["mao" + lado]); _, _, pz = tela(i, A["ossos"]["peito"])
            x0, y0, x1, y1 = t["caixa"]; m = 0.12 * (x1 - x0)
            if not (x0 + m < hx < x1 - m and y0 < hy < y1): continue  # a mão não está na frente/atrás do tronco na tela
            if b["ordem"] > t["ordem"] and hz > pz + 0.04: atras[i] = True   # mão atrás do corpo, pintada por cima
            if b["ordem"] < t["ordem"] and hz < pz - 0.2: frente[i] = True   # mão bem na frente, escondida pelo tronco
        for i, j in corridas(atras, 2): acha("ANIM-CAMADA", i, "CORRIGIR", f"{n}: mão {lado} atrás do tronco mas pintada por cima dele por {j-i+1} q", "a fila de desenho do braço (b.d - 0.15 em papel25) não serve quando a mão passa atrás do corpo: usar a profundidade da mão")
        for i, j in corridas(frente, 2): acha("ANIM-CAMADA", i, "CORRIGIR", f"{n}: mão {lado} na frente do tronco mas escondida por ele por {j-i+1} q", "trazer o braço para a frente na fila de desenho")
    vazias = sorted({p["nome"] for q in Q for p in q["atores"][k]["desenho"]["pecas"] if not p["caixa"] and p["nome"] != "cabeloAtras"})
    if vazias: print(f"aviso: {n}: peças sem pontos registrados (o contexto falso não viu o desenho): {', '.join(vazias)}")

# ---- boca x voz (se a ficha tiver o wav) ----
if F.get("voz"):
    import subprocess
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", F["voz"], "-ac", "1", "-ar", str(FPS * 800), "-f", "f32le", "-"], capture_output=True).stdout
    w = np.frombuffer(raw, np.float32); rms = np.array([np.sqrt(np.mean(w[i*800:(i+1)*800] ** 2)) for i in range(min(N, len(w) // 800))])
    for n in nomes:
        b = S[n]["_boca"][:len(rms)]
        if b.std() < 1e-3: continue
        lags = range(-15, 16); cc = [np.corrcoef(b[max(0, -L):len(b) - max(0, L)], rms[max(0, L):len(rms) - max(0, -L)])[0, 1] for L in lags]
        L = list(lags)[int(np.nanargmax(cc))]  # L > 0: a boca vem L quadros ANTES do som
        txt = f"{n}: boca {'adiantada' if L > 0 else 'atrasada'} {abs(L)} q em relação à voz (correlação {np.nanmax(cc):.2f})"
        if 2 <= L <= 6: print("ok:", txt)
        else: acha("AUD-SINC", 0, "CORRIGIR" if L < 0 else "AVISO", txt, "boca 3 a 5 q antes do som (nunca depois)")

# ---- relatório ----
achados.sort(key=lambda x: (x[2] != "CORRIGIR", x[1]))
L = [f"CHECAGEM DA FICHA {F['nome']}  ({N} quadros, {FPS} fps, atores: {', '.join(nomes)})", ""]
for c, t, g, txt, cor in achados: L.append(f"{c:17s} {t:7.2f}s  {g:8s} {txt}  ->  {cor}")
if not achados: L.append("nada encontrado")
res = {}
for c, *_ in achados: res[c] = res.get(c, 0) + 1
tempos = sorted({round(t, 2) for _, t, *_ in achados if t > 0})[:20]
L += ["", "RESUMO: " + (", ".join(f"{k} x{n}" for k, n in sorted(res.items())) or "limpo"),
      "Para olhar no vídeo: python scripts/tiras.py <video.mp4> " + " ".join(f"{t:.2f}" for t in tempos)]
open(SAI, "w", encoding="utf8").write("\n".join(L))
print("\n".join(L))
