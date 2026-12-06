import os, re, shutil, sys, zipfile
sys.stdout.reconfigure(encoding="utf-8")
dl = sys.argv[1]
base = sys.argv[2]
zdir = os.path.join(base, "_zips")
os.makedirs(zdir, exist_ok=True)
for nome in sorted(os.listdir(dl)):
    m = re.match(r"kenney_(.+?)(?:_[\d.]+)?\.zip$", nome)
    if not m:
        continue
    slug = m.group(1)
    dest = os.path.join(zdir, slug + ".zip")
    shutil.move(os.path.join(dl, nome), dest)
    pasta = os.path.join(base, slug)
    if not (os.path.isdir(pasta) and os.listdir(pasta)):
        with zipfile.ZipFile(dest) as z:
            z.extractall(pasta)
    n = sum(len(f) for _, _, f in os.walk(pasta))
    print(f"{slug}: {n} arquivos")
