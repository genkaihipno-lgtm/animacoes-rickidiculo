# Medição quadro a quadro de um vídeo de referência (estudo de estilo; nada daqui vai para os nossos vídeos).
# Uso: python -I analisa.py <video.mp4> <pasta_saida>
# Saídas: quadros.csv (uma linha por quadro), planos.json (cortes + câmera + cor por plano), chaves/ (3 quadros por
# plano), folhas/ (folhas de contato dos planos), paleta.png.
import sys, os, json, csv
import numpy as np, cv2

src, out = sys.argv[1], sys.argv[2]
os.makedirs(out, exist_ok=True); os.makedirs(f"{out}/chaves", exist_ok=True); os.makedirs(f"{out}/folhas", exist_ok=True)
cap = cv2.VideoCapture(src); fps = cap.get(cv2.CAP_PROP_FPS) or 30
rows, prev_g, prev_h, frames_small = [], None, None, []
W, H = 135, 240  # análise em baixa resolução
i = 0
while True:
    ok, fr = cap.read()
    if not ok: break
    sm = cv2.resize(fr, (W, H), interpolation=cv2.INTER_AREA)
    frames_small.append(sm)
    hsv = cv2.cvtColor(sm, cv2.COLOR_BGR2HSV); lab = cv2.cvtColor(sm, cv2.COLOR_BGR2LAB)
    g = cv2.cvtColor(sm, cv2.COLOR_BGR2GRAY)
    L = lab[..., 0].astype(np.float32) / 255
    a, b = lab[..., 1].astype(np.float32) - 128, lab[..., 2].astype(np.float32) - 128
    C = np.sqrt(a * a + b * b)
    hist = cv2.calcHist([hsv], [0, 1], None, [18, 8], [0, 180, 0, 256]); cv2.normalize(hist, hist)
    r = dict(f=i, t=round(i / fps, 3), lum=float(L.mean()), lum_p5=float(np.percentile(L, 5)), lum_p95=float(np.percentile(L, 95)),
             croma=float(C.mean()), croma_p90=float(np.percentile(C, 90)), quente=float(b.mean()), magenta=float(a.mean()),
             corte=0.0, mov=0.0, pan_x=0.0, pan_y=0.0, zoom=0.0, giro=0.0)
    if prev_g is not None:
        r["corte"] = float(cv2.compareHist(prev_h, hist, cv2.HISTCMP_BHATTACHARYYA))
        r["mov"] = float(np.abs(g.astype(np.float32) - prev_g.astype(np.float32)).mean() / 255)
        fl = cv2.calcOpticalFlowFarneback(prev_g, g, None, 0.5, 3, 15, 3, 5, 1.2, 0)
        fx, fy = fl[..., 0], fl[..., 1]
        ys, xs = np.mgrid[0:H, 0:W]; xc, yc = xs - W / 2, ys - H / 2
        r["pan_x"] = float(np.median(fx)) * 1080 / W; r["pan_y"] = float(np.median(fy)) * 1080 / W
        rr = (xc * xc + yc * yc) + 1e-6
        r["zoom"] = float(np.median((fx * xc + fy * yc) / rr) * 100)   # % por quadro (+ aproxima)
        r["giro"] = float(np.degrees(np.median((xc * fy - yc * fx) / rr)))  # graus por quadro
    rows.append(r); prev_g, prev_h = g, hist; i += 1
n = i
with open(f"{out}/quadros.csv", "w", newline="", encoding="utf8") as fh:
    w = csv.DictWriter(fh, fieldnames=list(rows[0].keys())); w.writeheader(); w.writerows(rows)

# cortes: salto de histograma bem acima da vizinhança (flash branco conta como corte também)
cut = np.array([r["corte"] for r in rows]); cuts = [0]
for k in range(1, n):
    loc = np.median(cut[max(1, k - 15):k + 15]) if k > 1 else 0
    if cut[k] > max(0.32, loc * 3 + 0.12) and k - cuts[-1] >= 6: cuts.append(k)
cuts.append(n)
planos = []
for s in range(len(cuts) - 1):
    a, b = cuts[s], cuts[s + 1]; seg = rows[a + 1:b] or rows[a:b]
    m = lambda k: float(np.mean([r[k] for r in seg]))
    px, py, zm, gr = m("pan_x"), m("pan_y"), m("zoom"), m("giro")
    tipo = []
    if abs(zm) > 0.15: tipo.append("push-in" if zm > 0 else "pull-out")
    if abs(px) > 1.5: tipo.append("pan p/ " + ("esq" if px > 0 else "dir"))
    if abs(py) > 1.5: tipo.append("tilt p/ " + ("cima" if py > 0 else "baixo"))
    if abs(gr) > 0.05: tipo.append("roll")
    shake = float(np.std([r["pan_x"] for r in seg])) if len(seg) > 2 else 0
    if shake > 6 and m("mov") > 0.02: tipo.append("tremida/ação")
    planos.append(dict(n=s + 1, de=a, ate=b - 1, ini_s=round(a / fps, 2), dur_s=round((b - a) / fps, 2), camera=tipo or ["parada/quase"],
                       pan_x=round(px, 2), pan_y=round(py, 2), zoom_pct_q=round(zm, 3), giro_g_q=round(gr, 3), mov=round(m("mov"), 4),
                       lum=round(m("lum"), 3), croma=round(m("croma"), 1), quente=round(m("quente"), 1)))
    for tag, k in (("a", a), ("m", (a + b) // 2), ("z", max(a, b - 2))):
        cap.set(cv2.CAP_PROP_POS_FRAMES, k); ok, fr = cap.read()
        if ok: cv2.imwrite(f"{out}/chaves/p{s + 1:03d}{tag}_{k:05d}.jpg", cv2.resize(fr, (360, 640)), [cv2.IMWRITE_JPEG_QUALITY, 82])
json.dump(dict(fps=fps, quadros=n, dur_s=round(n / fps, 2), planos=planos), open(f"{out}/planos.json", "w", encoding="utf8"), ensure_ascii=False, indent=1)

# folhas: cada linha = um plano (início, meio, fim), 4 planos por coluna-par -> 12 planos por folha
keys = sorted(os.listdir(f"{out}/chaves"))
by = {}
for k in keys: by.setdefault(k[:4], []).append(k)
pl = sorted(by)
for s in range(0, len(pl), 12):
    part = pl[s:s + 12]; sheet = np.full((640 * 3, 360 * 12 // 3 * 3, 3), 255, np.uint8)
    sheet = np.full((3 * 640 // 2, 12 * 360 // 2, 3), 255, np.uint8)
    for j, pk in enumerate(part):
        for q, kf in enumerate(by[pk][:3]):
            im = cv2.resize(cv2.imread(f"{out}/chaves/{kf}"), (180, 320))
            y, x = q * 320, j * 360 // 2
            sheet[y:y + 320, x:x + 180] = im
            cv2.putText(sheet, f"{pk[1:]}{'amz'[q]} {kf.split('_')[1][:5]}", (x + 3, y + 14), cv2.FONT_HERSHEY_SIMPLEX, 0.4, (0, 0, 255), 1)
    cv2.imwrite(f"{out}/folhas/folha_{s // 12:02d}.jpg", sheet, [cv2.IMWRITE_JPEG_QUALITY, 80])

# paleta: k-means em quadros espaçados
smp = np.concatenate([f.reshape(-1, 3) for f in frames_small[::15]]).astype(np.float32)
smp = smp[np.random.default_rng(1).choice(len(smp), min(60000, len(smp)), replace=False)]
_, lab, cen = cv2.kmeans(smp, 16, None, (cv2.TERM_CRITERIA_EPS + cv2.TERM_CRITERIA_MAX_ITER, 30, 0.5), 3, cv2.KMEANS_PP_CENTERS)
cnt = np.bincount(lab.ravel(), minlength=16); order = np.argsort(-cnt)
pal = np.full((120, 16 * 90, 3), 255, np.uint8)
hexes = []
for j, c in enumerate(order):
    col = cen[c].astype(int); pal[:90, j * 90:(j + 1) * 90] = col
    hx = "#%02x%02x%02x" % (col[2], col[1], col[0]); hexes.append([hx, round(cnt[c] / cnt.sum() * 100, 1)])
    cv2.putText(pal, hx, (j * 90 + 4, 110), cv2.FONT_HERSHEY_SIMPLEX, 0.38, (0, 0, 0), 1)
cv2.imwrite(f"{out}/paleta.png", pal)
json.dump(hexes, open(f"{out}/paleta.json", "w"), indent=0)
print(f"{src}: {n} quadros, {len(planos)} planos, plano médio {np.mean([p['dur_s'] for p in planos]):.2f} s")
