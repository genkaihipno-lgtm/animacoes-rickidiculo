import os, re, shutil, sys
sys.stdout.reconfigure(encoding="utf-8")
dl, base = sys.argv[1], sys.argv[2]
CAT = {
    "micro-ondas": [470588, 470592, 389748],
    "ambiente-quarto-noite": [613147, 379925],
    "ambiente-sala-de-aula": [417041, 258094],
    "ambiente-laboratorio": [688249, 324667],
    "porta": [216874, 333249],
    "passos": [415301, 642956],
    "agua": [624776, 336386],
    "risadas": [138112, 588394, 642516, 371342],
    "uau-plateia": [324896],
    "whoosh": [486234, 449996, 342983],
    "pop": [328119],
    "magica-brilho": [877981, 856641, 511485],
}
onde = {i: c for c, ids in CAT.items() for i in ids}
achados, linhas = set(), []
for nome in sorted(os.listdir(dl)):
    m = re.match(r"(\d+)__([^_]+(?:_[^_]+)*?)__(.+)$", nome)
    if not m or nome.endswith(".crdownload"):
        continue
    sid = int(m.group(1))
    if sid not in onde:
        continue
    dest = os.path.join(base, onde[sid])
    os.makedirs(dest, exist_ok=True)
    shutil.move(os.path.join(dl, nome), os.path.join(dest, nome))
    achados.add(sid)
    linhas.append(f"- {onde[sid]}/{nome} (autor: {m.group(2)}, freesound.org/s/{sid})")
falta = sorted(set(onde) - achados)
# junta com o que ja estava organizado
for c in CAT:
    p = os.path.join(base, c)
    if os.path.isdir(p):
        for f in os.listdir(p):
            m = re.match(r"(\d+)__", f)
            if m and int(m.group(1)) in falta:
                falta.remove(int(m.group(1)))
with open(os.path.join(base, "CREDITOS.txt"), "a", encoding="utf-8") as f:
    if os.path.getsize(os.path.join(base, "CREDITOS.txt")) == 0:
        f.write("Sons do Freesound, todos CC0 (não precisa dar crédito; o crédito é opcional e gentil).\n\n")
    f.write("\n".join(linhas) + "\n")
print(f"movidos: {len(achados)}  faltando: {falta}")
for c in CAT:
    p = os.path.join(base, c)
    print(c, len(os.listdir(p)) if os.path.isdir(p) else 0)
