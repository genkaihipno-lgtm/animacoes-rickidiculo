# Mede um vídeo inteiro, quadro a quadro: cortes, câmera (pan/zoom/giro), movimento, quadros repetidos, luz e clarões.
# uso: python medir_luta.py video.mp4 pasta_saida
import cv2, numpy as np, sys, csv, json, os
vid, out = sys.argv[1], sys.argv[2]; os.makedirs(out, exist_ok=True)
cap = cv2.VideoCapture(vid); fps = cap.get(cv2.CAP_PROP_FPS)
W, H = 480, 270; linhas = []; pg = ph = None; n = 0
while True:
    ok, im = cap.read()
    if not ok: break
    s = cv2.resize(im, (W, H), interpolation=cv2.INTER_AREA); g = cv2.cvtColor(s, cv2.COLOR_BGR2GRAY); hsv = cv2.cvtColor(s, cv2.COLOR_BGR2HSV)
    h = cv2.calcHist([hsv], [0, 1, 2], None, [12, 6, 6], [0, 180, 0, 256, 0, 256]); cv2.normalize(h, h, 1, 0, cv2.NORM_L1)
    r = dict(q=n, t=round(n / fps, 3), luz=round(float(g.mean()), 1), sat=round(float(hsv[..., 1].mean()), 1), branco=round(float((g > 235).mean()), 3), preto=round(float((g < 18).mean()), 3), dif=0, hist=0, muda=0, dx=0, dy=0, zoom=1, giro=0, conf=0)
    if pg is not None:
        d = cv2.absdiff(g, pg); r['dif'] = round(float(d.mean()), 2); r['muda'] = round(float((d > 12).mean()), 4)
        r['hist'] = round(float(cv2.compareHist(h, ph, cv2.HISTCMP_BHATTACHARYYA)), 3)
        p = cv2.goodFeaturesToTrack(pg, 160, 0.01, 8)
        if p is not None and len(p) > 12 and r['dif'] > 0.15:
            q, st, _ = cv2.calcOpticalFlowPyrLK(pg, g, p, None, winSize=(21, 21), maxLevel=3); m = st.ravel() == 1
            if m.sum() > 10:
                A, inl = cv2.estimateAffinePartial2D(p[m], q[m], ransacReprojThreshold=1.5)
                if A is not None:
                    c = A @ np.array([W / 2, H / 2, 1]); r.update(dx=round(float(c[0] - W / 2) / W * 100, 2), dy=round(float(c[1] - H / 2) / H * 100, 2), zoom=round(float(np.hypot(A[0, 0], A[1, 0])), 4), giro=round(float(np.degrees(np.arctan2(A[1, 0], A[0, 0]))), 2), conf=round(float(inl.mean()), 2))
    linhas.append(r); pg, ph = g, h; n += 1
with open(out + '/quadros.csv', 'w', newline='') as f:
    w = csv.DictWriter(f, linhas[0].keys()); w.writeheader(); w.writerows(linhas)
# cortes: histograma salta e quase tudo muda (e não é volta de clarão de 1-3 q)
cortes = [0]
for i in range(1, n):
    a = linhas[i]
    viz = np.median([x['dif'] for x in linhas[max(0, i - 6):i] + linhas[i + 1:i + 7]])
    if a['hist'] > 0.32 and a['dif'] > max(9, viz * 2.2) and a['conf'] < 0.6 and i - cortes[-1] >= 3: cortes.append(i)
pl = []
for k, a in enumerate(cortes):
    b = cortes[k + 1] if k + 1 < len(cortes) else n; L = linhas[a + 1:b] or [linhas[a]]
    pl.append(dict(n=k + 1, q0=a, q1=b - 1, t0=round(a / fps, 2), dur_q=b - a, dif=round(float(np.mean([x['dif'] for x in L])), 2), parados=round(float(np.mean([x['muda'] < 0.002 for x in L])), 2), pan=round(float(np.sum([abs(x['dx']) + abs(x['dy']) for x in L if x['conf'] > .5])), 1), zoom=round(float(np.prod([x['zoom'] for x in L if x['conf'] > .5] or [1])), 2), giro=round(float(np.sum([x['giro'] for x in L if x['conf'] > .5])), 1), luz=round(float(np.mean([x['luz'] for x in L])), 0), clarao=int(sum(x['branco'] > .5 for x in L))))
json.dump(pl, open(out + '/planos.json', 'w'), indent=0)
print(n, 'quadros', len(pl), 'planos', 'mediana', np.median([p['dur_q'] for p in pl]))
