"""Baixa a biblioteca de recursos livres para projeto/biblioteca/.

Rode de novo quando quiser: o que já foi baixado é pulado.
    python -I projeto/scripts/baixar_biblioteca.py [--so kenney,polyhaven,ambientcg,opengameart,incompetech]

Fontes e licenças:
- Kenney (kenney.nl): CC0, sem crédito.
- Poly Haven (polyhaven.com): CC0, sem crédito.
- ambientCG (ambientcg.com): CC0, sem crédito.
- OpenGameArt: só os pacotes marcados como CC0 na própria página.
- Incompetech (Kevin MacLeod): CC BY 4.0, PEDE CRÉDITO na descrição (texto em musica/CREDITOS.txt).
"""
import json, os, re, subprocess, sys, time, urllib.parse, urllib.request, zipfile

sys.stdout.reconfigure(encoding="utf-8")
RAIZ = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "biblioteca")
RAIZ = os.path.normpath(RAIZ)
UA = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) biblioteca-animacao/1.0"}
LOG = []


def get(url, binario=False, tentativas=3):
    for t in range(tentativas):
        try:
            r = urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=120)
            d = r.read()
            return d if binario else d.decode("utf8", "replace")
        except Exception as e:  # noqa: BLE001
            erro = e
            time.sleep(2 * (t + 1))
    raise erro


def baixar(url, destino):
    if os.path.exists(destino) and os.path.getsize(destino) > 0:
        return "ja"
    os.makedirs(os.path.dirname(destino), exist_ok=True)
    d = get(url, binario=True)
    tmp = destino + ".part"
    with open(tmp, "wb") as f:
        f.write(d)
    os.replace(tmp, destino)
    return "ok"


def extrair(zipf, pasta):
    if os.path.isdir(pasta) and os.listdir(pasta):
        return
    with zipfile.ZipFile(zipf) as z:
        z.extractall(pasta)


def extrair_7z(arq, pasta):
    """O tar do Windows 10/11 abre .7z e recusa caminhos que saem da pasta."""
    if os.path.isdir(pasta) and os.listdir(pasta):
        return
    os.makedirs(pasta, exist_ok=True)
    tar = os.path.join(os.environ.get("SystemRoot", r"C:\Windows"), "System32", "tar.exe")
    subprocess.run([tar, "-xf", arq, "-C", pasta], check=True)


def registro(fonte, item, status):
    LOG.append((fonte, item, status))
    print(f"[{fonte}] {item}: {status}", flush=True)


# ---------------- Kenney ----------------
KENNEY = [
    "furniture-kit", "city-kit-commercial", "city-kit-suburban", "city-kit-roads", "city-kit-industrial",
    "car-kit", "nature-kit", "space-kit", "survival-kit", "food-kit", "mini-characters", "building-kit",
    "holiday-kit", "pirate-kit", "platformer-kit", "modular-buildings", "prototype-kit",
    "impact-sounds", "interface-sounds", "sci-fi-sounds", "music-jingles", "ui-audio", "digital-audio",
    "casino-audio", "rpg-audio", "voiceover-pack",
]


def kenney():
    base = os.path.join(RAIZ, "kenney")
    for slug in KENNEY:
        pasta = os.path.join(base, slug)
        zipf = os.path.join(base, "_zips", slug + ".zip")
        try:
            if not os.path.exists(zipf):
                hexid = ("assets/" + slug).encode().hex()
                j = json.loads(get("https://kenney.nl/download-link/" + hexid))
                if not j.get("url"):
                    registro("kenney", slug, "sem link")
                    continue
                baixar(j["url"], zipf)
            extrair(zipf, pasta)
            registro("kenney", slug, "ok")
        except Exception as e:  # noqa: BLE001
            registro("kenney", slug, f"FALHOU ({e})")
    # partículas: já vêm no componentes/
    part = os.path.join(RAIZ, "..", "componentes", "kenney-particle-pack.zip")
    if os.path.exists(part):
        extrair(part, os.path.join(base, "particle-pack"))
        registro("kenney", "particle-pack", "ok (de componentes/)")


# ---------------- Poly Haven ----------------
def polyhaven(n_hdri=27, n_tex=34):
    base = os.path.join(RAIZ, "polyhaven")
    hd = json.loads(get("https://api.polyhaven.com/assets?t=hdris"))
    cats_quero = ["night", "sunrise-sunset", "indoor", "studio", "urban", "outdoor", "skies"]
    escolhidos = []
    for cat in cats_quero:
        lista = sorted([(k, v) for k, v in hd.items() if cat in v.get("categories", [])],
                       key=lambda kv: -kv[1].get("download_count", 0))
        for k, _ in lista[:5]:
            if k not in escolhidos:
                escolhidos.append(k)
    for k in escolhidos[:n_hdri]:
        try:
            f = json.loads(get("https://api.polyhaven.com/files/" + k))
            url = f["hdri"]["2k"]["hdr"]["url"]
            st = baixar(url, os.path.join(base, "hdri", k + "_2k.hdr"))
            registro("polyhaven", "hdri " + k, st)
        except Exception as e:  # noqa: BLE001
            registro("polyhaven", "hdri " + k, f"FALHOU ({e})")
    tx = json.loads(get("https://api.polyhaven.com/assets?t=textures"))
    cats_tex = ["wood", "floor", "wall", "brick", "concrete", "plaster", "metal", "fabric", "ground", "sand", "rock", "tiles", "road"]
    esc = []
    for cat in cats_tex:
        lista = sorted([(k, v) for k, v in tx.items() if cat in v.get("categories", [])],
                       key=lambda kv: -kv[1].get("download_count", 0))
        for k, _ in lista[:3]:
            if k not in esc:
                esc.append(k)
    for k in esc[:n_tex]:
        try:
            f = json.loads(get("https://api.polyhaven.com/files/" + k))
            for mapa in ("Diffuse", "nor_gl", "Rough", "Displacement", "AO"):
                if mapa in f and "1k" in f[mapa]:
                    u = f[mapa]["1k"].get("jpg") or f[mapa]["1k"].get("png")
                    if u:
                        ext = os.path.splitext(u["url"])[1]
                        baixar(u["url"], os.path.join(base, "texturas", k, f"{k}_{mapa}_1k{ext}"))
            registro("polyhaven", "textura " + k, "ok")
        except Exception as e:  # noqa: BLE001
            registro("polyhaven", "textura " + k, f"FALHOU ({e})")


# ---------------- ambientCG ----------------
def ambientcg(n=34):
    base = os.path.join(RAIZ, "ambientcg")
    url = ("https://ambientcg.com/api/v2/full_json?type=Material&sort=Popular&limit=%d&include=downloadData" % (n * 2))
    j = json.loads(get(url))
    feitos = 0
    for a in j.get("foundAssets", []):
        if feitos >= n:
            break
        aid = a["assetId"]
        try:
            downs = a["downloadFolders"]["default"]["downloadFiletypeCategories"]["zip"]["downloads"]
            d = next((x for x in downs if x["attribute"] == "1K-JPG"), None)
            if not d:
                continue
            zipf = os.path.join(base, "_zips", aid + "_1K-JPG.zip")
            baixar(d["fullDownloadPath"] if "fullDownloadPath" in d else d["downloadLink"], zipf)
            extrair(zipf, os.path.join(base, aid))
            feitos += 1
            registro("ambientcg", aid, "ok")
        except Exception as e:  # noqa: BLE001
            registro("ambientcg", aid, f"FALHOU ({e})")


# ---------------- OpenGameArt (só CC0) ----------------
OGA = [
    "100-cc0-sfx", "100-cc0-sfx-2", "80-cc0-creature-sfx", "50-cc0-retro-synth-sfx", "25-cc0-bang-firework-sfx",
    "40-cc0-water-splash-slime-sfx", "80-cc0-rpg-sfx", "50-cc0-sci-fi-sfx", "cc0-sound-effects",
    "51-ui-sound-effects-buttons-switches-and-clicks", "100-cc0-metal-and-wood-impact-sound-effects",
    # 14/12/2026: luta (pedido do dono)
    "37-hitspunches", "battle-sound-effects", "10-impactshield-blocks", "12-wet-towel-hittingfallingpunching-floor-sounds",
    "40-wet-towel-clubpoundhitattack-sounds", "3-melee-sounds", "punch", "thwack-sounds", "150-combat-sound-effects",
    "15-vocal-male-strainhurtpainjump-sounds", "75-cc0-breaking-falling-hit-sfx", "metal-impact-sounds",
    # golpe no ar e espada
    "swish-bamboo-stick-weapon-swhoshes", "swishes-sound-pack", "air-whoosh", "wierd-whooshes",
    "20-sword-sound-effects-attacks-and-clashes", "medieval-sound-effects-weapon-impacts", "light-sabre-sounds",
    # ficção científica
    "63-digital-sound-effects-lasers-phasers-space-etc", "60-cc0-sci-fi-sfx", "doomsday-laser-cannon-sound-effect",
    "seamless-energy-emission-loop", "space-sound-effects", "portal-sound", "space-ship-shield-sounds", "sci-fi-sounds",
    "robot-1", "machine-shutting-down", "siclone-sound-effects", "50-free-scifi-soundfx-192khz-64-bit-24576kbps-wav",
    "overloading-sound", "7-space-sounds", "warp-engine-engage-sound", "electricity-game-sound-pack", "teleport",
    # poderes
    "rage-mode", "teleport-spell", "freeze-spell-0", "energy-drain", "magic-spell-sfx", "wind-hit-time-morph",
    # batalha grande: explosão, tremor, desabamento, motor
    "chunky-explosion", "muffled-distant-explosion", "synthesized-explosion", "explosion-somewhere-far",
    "cave-in", "rocket-engine", "sci-fi-rts-war-unit-sounds", "helicopter-sounds", "rpg-sound-pack",
    # perseguição: motor, chuva, passos, pulo, vidro, rua
    "motor-sound-effect", "racing-car-engine-sound-loops", "car-acceleration", "car-sound-effects-pack-low-quality",
    "supertuxkart-sound-effects", "30-cc0-sfx-loops", "rain-long-thunder", "amb-rain-loop-1", "storm-siren",
    "fantozzis-footsteps-grasssand-stone", "jump-and-run-and-stand", "jump-landing-sound", "jump-landing",
    "glass-break", "mechanical-sounds", "scrapes", "202-more-sound-effects", "droning-sound-effects",
    "95-sfx-pack-beats-warrior-nian", "crowd-shoutingspeaking-ambience",
]


def opengameart():
    base = os.path.join(RAIZ, "opengameart")
    for slug in OGA:
        try:
            html = get("https://opengameart.org/content/" + slug)
            lic = re.search(r"field-name-field-art-licenses.*?</div>\s*</div>\s*</div>", html, re.S)
            if not lic or "CC0" not in lic.group(0):
                registro("opengameart", slug, "pulado (não é CC0)")
                continue
            links = sorted(set(re.findall(r"https://opengameart\.org/sites/default/files/[^\"'<>\s]+\.(?:zip|7z|wav|ogg|mp3|flac)", html)))
            links = [u for u in links if "/audio_preview/" not in u] or links  # a prévia repetida do site às vezes dá 404
            if not links:
                registro("opengameart", slug, "sem arquivo")
                continue
            for u in links:
                nome = urllib.parse.unquote(u.rsplit("/", 1)[1])
                dest = os.path.join(base, slug, nome)
                baixar(u, dest)
                if dest.lower().endswith(".zip"):
                    extrair(dest, os.path.splitext(dest)[0])
                elif dest.lower().endswith(".7z"):
                    extrair_7z(dest, os.path.splitext(dest)[0])
            registro("opengameart", slug, f"ok ({len(links)} arquivo(s))")
        except Exception as e:  # noqa: BLE001
            registro("opengameart", slug, f"FALHOU ({e})")


# ---------------- Incompetech (CC BY 4.0, pede crédito) ----------------
MUSICAS = [
    "Investigations", "Sneaky Snitch", "Monkeys Spinning Monkeys", "Fluffing a Duck", "Scheming Weasel faster",
    "Local Forecast - Elevator", "Carefree", "Hall of the Mountain King", "Darkest Child", "Ghost Story",
    "Spy Glass", "Hitman", "Volatile Reaction", "Cipher", "Night on the Docks - Sax", "Comic Plodding",
    "Pixel Peeker Polka - faster", "Quirky Dog", "Wallpaper", "Thinking Music", "Unseen Horrors", "Dark Fog",
    "Impact Prelude", "Crypto", "Lightless Dawn", "Severe Tire Damage", "Mysterious Lights", "Aggressor",
]


def incompetech():
    base = os.path.join(RAIZ, "musica", "incompetech")
    ok = []
    for t in MUSICAS:
        u = "https://incompetech.com/music/royalty-free/mp3-royaltyfree/" + urllib.parse.quote(t) + ".mp3"
        try:
            baixar(u, os.path.join(base, t + ".mp3"))
            ok.append(t)
            registro("incompetech", t, "ok")
        except Exception as e:  # noqa: BLE001
            registro("incompetech", t, f"FALHOU ({e})")
    with open(os.path.join(RAIZ, "musica", "CREDITOS.txt"), "w", encoding="utf-8") as f:
        f.write("Músicas do Incompetech (Kevin MacLeod), licença CC BY 4.0: PEDEM CRÉDITO na descrição do vídeo.\n")
        f.write("Texto para colar na descrição (troque o nome da música):\n\n")
        f.write('"<Nome da música>" Kevin MacLeod (incompetech.com)\n')
        f.write("Licensed under Creative Commons: By Attribution 4.0 License\n")
        f.write("http://creativecommons.org/licenses/by/4.0/\n\n")
        f.write("Músicas baixadas:\n" + "\n".join("- " + t for t in ok) + "\n")


FONTES = {"kenney": kenney, "polyhaven": polyhaven, "ambientcg": ambientcg,
          "opengameart": opengameart, "incompetech": incompetech}

if __name__ == "__main__":
    so = None
    if "--so" in sys.argv:
        so = sys.argv[sys.argv.index("--so") + 1].split(",")
    os.makedirs(RAIZ, exist_ok=True)
    for nome, fn in FONTES.items():
        if so and nome not in so:
            continue
        print(f"===== {nome} =====", flush=True)
        try:
            fn()
        except Exception as e:  # noqa: BLE001
            registro(nome, "(fonte inteira)", f"FALHOU ({e})")
    falhas = [x for x in LOG if "FALHOU" in x[2] or "sem " in x[2]]
    print(f"\nPronto: {len(LOG)} itens, {len(falhas)} com problema.")
    for x in falhas:
        print("  -", *x)
