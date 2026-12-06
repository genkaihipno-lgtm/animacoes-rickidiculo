import os, shutil, sys, zipfile
sys.stdout.reconfigure(encoding="utf-8")
dl, base = sys.argv[1], sys.argv[2]
MAPA = {
    "Universal Base Characters[Standard].zip": "universal-base-characters",
    "Universal Animation Library[Standard].zip": "universal-animation-library",
    "Universal Animation Library 2[Standard].zip": "universal-animation-library-2",
    "Downtown City MegaKit[Standard].zip": "downtown-city-megakit",
    "Stylized Nature MegaKit[Standard].zip": "stylized-nature-megakit",
    "Animated Robot by Quaternius.zip": "animated-robot",
    "Farm Animals Animated  by Quaternius.zip": "farm-animals-animated",
    "Modular SciFi MegaKit[Standard].zip": "modular-scifi-megakit",
}
zdir = os.path.join(base, "_zips")
os.makedirs(zdir, exist_ok=True)
for nome, slug in MAPA.items():
    src = os.path.join(dl, nome)
    dest = os.path.join(zdir, slug + ".zip")
    if os.path.exists(src):
        shutil.move(src, dest)
    if not os.path.exists(dest):
        print(slug, "FALTA"); continue
    pasta = os.path.join(base, slug)
    if not (os.path.isdir(pasta) and os.listdir(pasta)):
        with zipfile.ZipFile(dest) as z:
            z.extractall(pasta)
    exts = {}
    for _, _, fs in os.walk(pasta):
        for f in fs:
            e = os.path.splitext(f)[1].lower(); exts[e] = exts.get(e, 0) + 1
    top = ", ".join(f"{k}:{v}" for k, v in sorted(exts.items(), key=lambda x: -x[1])[:5])
    print(f"{slug}: {top}")
