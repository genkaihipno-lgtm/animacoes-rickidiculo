import zipfile, os, sys
base, out = sys.argv[1], sys.argv[2]
def z(name, root, files):
    with zipfile.ZipFile(os.path.join(out, name), "w", zipfile.ZIP_DEFLATED, compresslevel=9) as zf:
        for f in files: zf.write(f, os.path.relpath(f, root))
    print(name, round(os.path.getsize(os.path.join(out, name)) / 2**20, 1), "MB", len(files), "arquivos")
walk = lambda d: [os.path.join(a, f) for a, _, fs in os.walk(d) for f in fs]
z("kit-animacoes-rickidiculo.zip", base, walk(os.path.join(base, "kit-animacoes-rickidiculo")))
sons = os.path.join(base, "sons-parte9")
fl = sorted(walk(sons), key=os.path.getsize, reverse=True)
packs = [[], [], []]; size = [0, 0, 0]
for f in fl:
    i = size.index(min(size)); packs[i].append(f); size[i] += os.path.getsize(f)
for i, p in enumerate(packs): z(f"sons-parte9-{i+1}.zip", sons, p)
