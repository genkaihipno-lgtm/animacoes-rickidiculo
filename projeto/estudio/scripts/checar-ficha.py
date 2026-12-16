# CHECAGEM DA FICHA POR QUADRO (mini curso de 15/12/2026, módulo 10): erros de animação medidos nos dados da cena, sem render.
#   python checar-ficha.py <ficha.json> [--saida checagem_ficha.txt] [--reels]  (--reels: topo seguro de 290 px, para Reels/Shorts)
# A ficha sai de: node scripts/ficha.mjs <src/.../ficha.ts> <ficha.json>  (formato em src/qc/ficha.ts)
# Códigos: ANIM-PE-DESLIZA, ANIM-PE-AR, ANIM-PE-AFUNDA, ANIM-POP, ANIM-TELEPORTE, ANIM-OBJ-PULA, ANIM-OBJ-LONGE (mão não chega),
#          ANIM-INTERSEC (atravessa móvel ou parede), ANIM-ATRAVESSA (atravessa outra pessoa), ANIM-POSE-CURTA (pose não lida),
#          ANIM-SEM-EASE (começa ou para de repente), ANIM-TWIN (braços iguais), ANIM-OLHAR-MORTO, AUD-SINC (boca x voz),
#          ANIM-OBJ-TELA (objeto pula na tela) e ANIM-CAMADA (mão atrás do corpo pintada por cima, ou o contrário): estas duas
#          só quando a ficha roda o próprio desenho (campos desenho e naTela; modelo em src/videos/teste25tudo/ficha.ts).
#          Câmera/montagem/texto (16/12): CAM-JUDDER, CAM-TRANCO, CAM-ROBO, CAM-SEMPRE, CAM-HORIZONTE, CAM-RANDOM, MONT-FLASH,
#          MONT-RITMO, MONT-JUMP, MONT-180, TXT-ZONA, TXT-TEMPO, TXT-COLISAO (textos com x, y, w, h). Teste: scripts/testar-checar-ficha.py
# Limiares iniciais: os do mini curso, marcados (a calibrar) lá. Ajuste-os nos vídeos já aprovados antes de reprovar um novo.
import json, math, sys
import numpy as np

a = a_ = sys.argv[1:]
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

# ---- câmera, montagem e texto (curso de edição, cor e design, 16/12/2026; limiares "a calibrar": quase tudo é AVISO) ----
ESC = F["W"] / 1080  # os limiares em px valem para 1080 de largura
planos, ini = [], 0
for c in sorted({min(N, max(1, round(c * FPS))) for c in F.get("cortes", [])}) + [N]:
    if c > ini: planos.append((ini, c - 1)); ini = c
# movimento da tela: onde o ponto que a câmera olhava no quadro anterior aparece agora (px/q); no corte não conta
mov = np.zeros(N)
for i in range(1, N):
    if any(a == i for a, _ in planos): continue
    x, y, z = tela(i, Q[i - 1]["cam"]["look"])
    mov[i] = math.hypot(x - F["W"] / 2, y - F["H"] / 2) if z > 0 else 0
for a, b in planos:
    m = mov[a + 1:b + 1]
    if not len(m): continue
    # CAM-JUDDER: pico da velocidade na tela (regra da RED convertida: <= 4-5 px/q a 60 q/s sem motion blur)
    lim = 5 * ESC * 60 / FPS
    for i, j in corridas(m > lim, 2):
        k = a + 1 + i + int(np.argmax(m[i:j + 1]))
        acha("CAM-JUDDER", k, "AVISO", f"câmera passa de {lim:.0f} px/q por {j-i+1} q (pico {mov[k]:.1f} px/q): engasga no celular", "mover mais devagar no pico (o easing tem pico ~1,5x a média), alongar o movimento ou marcar como whip pan com motion blur")
    # CAM-TRANCO: aceleração da tela com pico isolado (o easing quebrou)
    ac = np.abs(np.diff(m))
    if len(ac) > 10:
        md = float(np.median(ac))  # mediana de todos (com os zeros): um tranco só não puxa a própria régua
        for i in np.where((ac > max(1.0 * ESC, 5 * md)))[0]:
            viz = np.r_[ac[max(0, i - 4):max(0, i - 1)], ac[i + 2:i + 5]]
            if len(viz) and ac[i] > 4 * max(viz.max(), 1e-6):
                acha("CAM-TRANCO", a + 2 + int(i), "AVISO", f"câmera dá um tranco ({ac[i]:.1f} px/q² isolado)", "conferir a emenda das chaves da câmera (ease na chegada e na saída de cada trecho)")
    # CAM-ROBO: câmera andando com velocidade exatamente constante por mais de 2 s
    p = np.array([Q[k]["cam"]["pos"] for k in range(a, b + 1)], float); v = np.linalg.norm(np.diff(p, axis=0), axis=1) * FPS
    if len(v) > 2:
        const = (v > 0.05) & np.r_[[False], np.abs(np.diff(v)) < 0.003 * np.maximum(v[1:], 1e-6)]
        for i, j in corridas(const, 2 * FPS): acha("CAM-ROBO", a + i, "AVISO", f"câmera em velocidade constante por {(j-i+1)/FPS:.1f} s (movimento de robô)", "ease in/out ou velocidade que respira (mola, curva)")
# CAM-SEMPRE: a câmera não para nunca (o movimento perde o valor)
if N > 10 * FPS:
    frac = float(np.mean(mov > 0.5 * ESC))
    if frac > 0.8: acha("CAM-SEMPRE", 0, "AVISO", f"câmera em movimento em {frac*100:.0f}% do tempo", "deixar planos parados entre os movimentos: dinâmico é contraste")
# CAM-HORIZONTE: giro da câmera fora de tremor ou holandês marcado
rol = np.array([abs(q["cam"].get("roll", 0)) for q in Q])
for i, j in corridas(rol > math.radians(0.5), FPS // 2): acha("CAM-HORIZONTE", i, "AVISO", f"horizonte torto ({math.degrees(rol[i:j+1].max()):.1f}°) por {j-i+1} q", "zerar o roll ou marcar como holandês de propósito")
# CAM-RANDOM: tremor/câmera com Math.random (o render em blocos sai diferente em cada bloco)
if F.get("fonte"):
    import glob, os
    for arq in glob.glob(os.path.join(F["fonte"], "**", "*.ts*"), recursive=True):
        for k, lin in enumerate(open(arq, encoding="utf8", errors="ignore"), 1):
            if "Math.random" in lin and not lin.strip().startswith("//"):
                acha("CAM-RANDOM", 0, "CORRIGIR", f"{os.path.basename(arq)}:{k} usa Math.random", "usar ruído com semente (random() do remotion ou noise) para o quadro sair igual em todo bloco")
# MONT-FLASH e MONT-RITMO
dur = [b - a + 1 for a, b in planos]
for (a, b), d in zip(planos, dur):
    if d < 6 * FPS / 60 and len(planos) > 1: acha("MONT-FLASH", a, "CORRIGIR", f"plano de só {d} q (vira um piscar)", "juntar ao vizinho ou alongar; flash de propósito precisa de marca")
if len(dur) >= 4:
    cv = float(np.std(dur) / np.mean(dur))
    if cv < 0.3: acha("MONT-RITMO", planos[0][0], "AVISO", f"planos quase do mesmo tamanho (variação {cv:.2f}; média {np.mean(dur)/FPS:.1f} s)", "ritmo é variação: alternar planos curtos e longos (rampa de tensão e um plano longo de alívio)")
for (a, b), d in zip(planos, dur):
    if d > 8 * FPS and mov[a:b + 1].max(initial=0) < 0.5 * ESC: acha("MONT-RITMO", a, "AVISO", f"plano parado de {d/FPS:.1f} s sem corte nem câmera", "algo novo a cada ~8 s (ação, ângulo, texto, som)")
# MONT-JUMP e MONT-180 em cada corte
def visivel(i, n):
    x, y, z = tela(i, S[n]["peito"][i]); return z > 0 and 0 <= x <= F["W"] and 0 <= y <= F["H"]
def altura(i, n):
    _, y0, _ = tela(i, S[n]["cabeca"][i]); _, y1, _ = tela(i, (S[n]["tornL"][i] + S[n]["tornR"][i]) / 2); return abs(y1 - y0)
for a, _ in planos[1:]:
    i0, i1 = a - 1, a
    for n in nomes:
        if not (visivel(i0, n) and visivel(i1, n)): continue
        d0 = S[n]["peito"][i0] - np.array(Q[i0]["cam"]["pos"]); d1 = S[n]["peito"][i1] - np.array(Q[i1]["cam"]["pos"])
        h0, h1 = d0[[0, 2]], d1[[0, 2]]
        ang = math.degrees(math.acos(np.clip(h0 @ h1 / (np.linalg.norm(h0) * np.linalg.norm(h1) + 1e-9), -1, 1)))
        tam = abs(altura(i1, n) / max(altura(i0, n), 1e-6) - 1)
        if ang < 30 and tam < 0.2: acha("MONT-JUMP", a, "CORRIGIR", f"corte em {n} quase igual: ângulo muda {ang:.0f}° e tamanho {tam*100:.0f}% (pulo de imagem)", "mudar >= 30° de ângulo ou >= 20% de tamanho, ou não cortar")
    vis = [n for n in nomes if visivel(i0, n) and visivel(i1, n)]
    if len(vis) >= 2:
        A0, B0 = S[vis[0]]["peito"], S[vis[1]]["peito"]
        def lado(i):  # de que lado da linha A->B (no chão) a câmera está
            u, w = (B0[i] - A0[i])[[0, 2]], (np.array(Q[i]["cam"]["pos"]) - A0[i])[[0, 2]]; return np.sign(u[0] * w[1] - u[1] * w[0])
        if lado(i0) * lado(i1) < 0: acha("MONT-180", a, "CORRIGIR", f"o corte cruza a linha entre {vis[0]} e {vis[1]} (eles trocam de lado na tela)", "manter a câmera do mesmo lado da linha, ou mostrar a câmera passando por ela")
# TXT-ZONA, TXT-TEMPO e TXT-COLISAO (textos com caixa: {texto, x, y, w, h} em px)
if any(q.get("textos") for q in Q):
    topo = (290 if "--reels" in a_ else 192) * F["H"] / 1920
    Z = (65 * ESC, topo, F["W"] - 192 * ESC, 0.62 * F["H"])
    vistos = {}
    for i, q in enumerate(Q):
        for t in q.get("textos") or []:
            if "w" not in t: continue
            vistos.setdefault(t["texto"], []).append(i)
            x0, y0, x1, y1 = t["x"], t["y"], t["x"] + t["w"], t["y"] + t["h"]
            if x0 < Z[0] or y0 < Z[1] or x1 > Z[2] or y1 > Z[3]:
                if i == 0 or not any(u["texto"] == t["texto"] for u in Q[i - 1].get("textos") or []):
                    acha("TXT-ZONA", i, "CORRIGIR", f"texto '{t['texto'][:30]}' fora da área segura ({x0:.0f},{y0:.0f})-({x1:.0f},{y1:.0f}); área x {Z[0]:.0f}-{Z[2]:.0f}, y {Z[1]:.0f}-{Z[3]:.0f}", "regra 8 do dono (10% a 62% da altura); com --reels o topo é 290 px")
            for n in nomes:
                for osso, r in (("cabeca", 0.13), ("maoL", 0.08), ("maoR", 0.08)):
                    cx, cy, cz = tela(i, S[n][osso][i])
                    if cz <= 0: continue
                    rp = r / cz * (F["H"] / 2) / math.tan(math.radians(q["cam"]["fov"]) / 2)
                    if cx + rp > x0 and cx - rp < x1 and cy + rp > y0 and cy - rp < y1:
                        if i == 0 or not any(u["texto"] == t["texto"] for u in Q[i - 1].get("textos") or []) or i % FPS == 0:
                            acha("TXT-COLISAO", i, "CORRIGIR", f"texto '{t['texto'][:30]}' em cima de {osso} de {n}", "mover o texto (regra 9: legenda nunca por cima da ação)")
            colide = [z["nome"] for z in q.get("zonas") or [] if z["x"] + z["w"] > x0 and z["x"] < x1 and z["y"] + z["h"] > y0 and z["y"] < y1]
            antes = {z["nome"] for z in (Q[i - 1].get("zonas") or []) for u in (Q[i - 1].get("textos") or []) if u["texto"] == t["texto"] and "w" in u and z["x"] + z["w"] > u["x"] and z["x"] < u["x"] + u["w"] and z["y"] + z["h"] > u["y"] and z["y"] < u["y"] + u["h"]} if i else set()
            for nz in colide:
                if nz not in antes: acha("TXT-COLISAO", i, "CORRIGIR", f"texto '{t['texto'][:30]}' em cima de {nz}", "mover o texto ou mudar o tempo (regra 9: legenda nunca por cima da demonstração)")
    tr = []
    for txt, qs in vistos.items():
        for i, j in corridas(np.isin(np.arange(N), qs), 1):
            tr.append((i, j, txt)); d = j - i + 1; minimo = max(50 * FPS / 60, math.ceil(len(txt) / 17 * FPS))
            if d < minimo and j < N - 1: acha("TXT-TEMPO", i, "CORRIGIR", f"texto '{txt[:30]}' fica {d} q; precisa de {minimo:.0f} q ({len(txt)} caracteres a 17 car/s)", "segurar mais o texto ou encurtar")
            if d > 7 * FPS: acha("TXT-TEMPO", i, "AVISO", f"texto '{txt[:30]}' parado {d/FPS:.1f} s", "texto parado vira papel de parede: tirar ou animar")
    tr.sort()
    for (_, j, t1), (i2, _, t2) in zip(tr, tr[1:]):
        # Netflix: 0, 5 ou >= 30 q a 60 q/s; nunca 1 a 4
        if 1 <= i2 - j - 1 <= 4 * FPS / 60 and t1 != t2: acha("TXT-TEMPO", i2, "AVISO", f"intervalo de {i2-j-1} q entre dois textos (pisca)", "emendar direto (0 q) ou deixar >= 30 q")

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
