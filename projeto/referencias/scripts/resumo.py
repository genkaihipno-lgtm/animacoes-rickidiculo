import json, csv, numpy as np, collections
tot = collections.Counter(); allp = []
for r in range(1, 5):
    P = json.load(open(f"ref{r}/planos.json", encoding="utf8")); pl = P["planos"]; allp += pl
    rows = list(csv.DictReader(open(f"ref{r}/quadros.csv", encoding="utf8")))
    lum = np.array([float(x["lum"]) for x in rows]); cr = np.array([float(x["croma"]) for x in rows]); q = np.array([float(x["quente"]) for x in rows])
    p5 = np.array([float(x["lum_p5"]) for x in rows]); p95 = np.array([float(x["lum_p95"]) for x in rows])
    mov = np.array([float(x["mov"]) for x in rows]); zm = np.array([float(x["zoom"]) for x in rows])
    d = np.array([p["dur_s"] for p in pl])
    cams = collections.Counter(c for p in pl for c in p["camera"]); tot.update(cams)
    parado = np.mean(mov < 0.002)
    print(f"ref{r}: {P['dur_s']}s {len(pl)} planos | plano med {np.median(d):.2f}s p10 {np.percentile(d,10):.2f} p90 {np.percentile(d,90):.2f} | "
          f"lum med {np.median(lum):.2f} p5 {np.median(p5):.2f} p95 {np.median(p95):.2f} | croma {np.median(cr):.1f} | quente(b) {np.median(q):.1f} | quadros parados {parado*100:.1f}% | zoom med {np.median(zm):.3f}%/q")
    print("   camera:", dict(cams.most_common()))
d = np.array([p["dur_s"] for p in allp])
print("TOTAL planos", len(allp), "med", np.median(d), "hist", np.histogram(d, [0,0.5,1,1.5,2,3,5,20])[0].tolist())
print("TOTAL camera", dict(tot.most_common()))
