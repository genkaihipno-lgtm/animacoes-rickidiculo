import json
for r in range(1, 5):
    P = json.load(open(f"ref{r}/planos.json", encoding="utf8")); N = json.load(open(f"ref{r}/narracao.json", encoding="utf8"))
    W = [w for s in N["segmentos"] for w in s["palavras"]]
    L = [f"# ref{r}: ficha de planos (gerada de planos.json + narracao.json)\n",
         f"{P['dur_s']} s, {P['quadros']} quadros, {len(P['planos'])} planos. Quadros-chave em `chaves/` (pNNNa/m/z = início/meio/fim do plano), folhas em `folhas/`.\n",
         "Colunas: luz 0-1 (média), croma (saturação), quente (+ amarelado / − azulado), zoom em %/quadro (+ aproxima), mov = quanto a imagem muda por quadro.\n",
         "| # | quadros | início | dur | câmera | luz | croma | quente | mov | fala |", "|---|---|---|---|---|---|---|---|---|---|"]
    for p in P["planos"]:
        a, b = p["ini_s"], p["ini_s"] + p["dur_s"]
        fala = " ".join(w[0] for w in W if a - 0.05 <= w[1] < b - 0.05)
        L.append(f"| {p['n']} | {p['de']}-{p['ate']} | {a:.2f} | {p['dur_s']:.2f} | {', '.join(p['camera'])} | {p['lum']:.2f} | {p['croma']:.0f} | {p['quente']:.0f} | {p['mov']:.3f} | {fala} |")
    open(f"ref{r}/PLANOS.md", "w", encoding="utf8").write("\n".join(L) + "\n")
print("ok")
