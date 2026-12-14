"""Mede todos os sons da biblioteca e grava projeto/biblioteca/catalogo-sfx.json.

    python projeto/scripts/catalogar_sfx.py [palavra ...]     -> com palavras, só procura no catálogo já pronto

Para cada som: pasta, duração, quando chega a batida (pico), volume médio, pico, brilho (centro do espectro em Hz),
silêncio no começo. Serve para escolher e encaixar o som no quadro certo sem abrir um por um.
"""
import concurrent.futures as cf
import json, os, subprocess, sys
import numpy as np

sys.stdout.reconfigure(encoding="utf-8")
BASE = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "biblioteca"))
SAIDA = os.path.join(BASE, "catalogo-sfx.json")
R = 48000


def medir(p):
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-t", "60", "-ac", "1", "-ar", str(R), "-f", "f32le", "-"], capture_output=True)
    x = np.frombuffer(r.stdout, dtype=np.float32)
    rel = os.path.relpath(p, BASE).replace("\\", "/")
    if len(x) < 200 or not np.isfinite(x).all() or np.max(np.abs(x)) < 1e-4:
        return {"arq": rel, "erro": "vazio ou não abre"}
    a = np.abs(x); pico = float(a.max())
    e = np.sqrt(np.convolve(x.astype(np.float64) ** 2, np.ones(480) / 480, "same"))
    esp = np.abs(np.fft.rfft(x[: R * 20])); f = np.fft.rfftfreq(min(len(x), R * 20), 1 / R)
    return {"arq": rel, "dur": round(len(x) / R, 3), "batida": round(float(e.argmax()) / R, 3),
            "inicio": round(float(np.argmax(a > pico * 0.05)) / R, 3),
            "pico_db": round(20 * np.log10(pico), 1), "rms_db": round(20 * np.log10(float(np.sqrt(np.mean(x ** 2))) + 1e-9), 1),
            "brilho": int((f * esp).sum() / (esp.sum() + 1e-9))}


if __name__ == "__main__":
    if len(sys.argv) > 1:
        for s in json.load(open(SAIDA, encoding="utf-8")):
            if all(w.lower() in s["arq"].lower() for w in sys.argv[1:]):
                print(s)
        sys.exit()
    arqs = [os.path.join(d, n) for d, _, ns in os.walk(BASE) for n in ns
            if n.lower().endswith((".wav", ".ogg", ".mp3", ".flac")) and "musica" not in d and "__MACOSX" not in d and not n.startswith("._")]
    # X.wav.ogg solto na pasta do pacote = prévia repetida do site
    dupla = lambda a: os.path.splitext(os.path.splitext(a)[0])[1].lower() in (".wav", ".ogg", ".mp3", ".flac")
    arqs = [a for a in arqs if not (dupla(a) and os.path.exists(os.path.splitext(a)[0]))]
    with cf.ThreadPoolExecutor(4) as ex:
        res = sorted(ex.map(medir, arqs), key=lambda s: s["arq"])
    json.dump(res, open(SAIDA, "w", encoding="utf-8"), ensure_ascii=False, indent=0)
    ruins = [s for s in res if "erro" in s]
    print(len(res), "sons;", len(ruins), "não abrem:", [s["arq"] for s in ruins][:20])
