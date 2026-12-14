# Encaixa as pausas e as falas da Vó Dita na narração. Saída: voice.wav (48 kHz) e estudio/src/videos/instinto/words.json
# Pausas: (instante na narração do Mário, quanto parar). As falas dela entram dentro das pausas.
import json, re, subprocess, difflib
from pathlib import Path
A = Path(__file__).parent; DEST = A.parent / "estudio/src/videos/instinto/words.json"
PAUSAS = [(4.94, 1.0), (27.2, 3.3), (63.0, 2.2), (119.0, 1.4), (122.98, 3.2), (150.28, 5.2)]; FIM = 1.2; DUR = 156.24
VO = [("vo", 0.0, 3.05, 1, 0.12), ("vo", 3.6, 7.28, 5, 1.55)]  # início, fim no áudio dela, pausa em que entra, atraso
novo = lambda t: t + sum(g for p, g in PAUSAS if t >= p)
TOTAL = DUR + sum(g for _, g in PAUSAS) + FIM
fc, k, t0, c = [], 0, 0.0, []
for p, g in PAUSAS + [(DUR, 0)]:
    fc.append(f"[0:a]atrim={t0}:{p},asetpts=N/SR/TB,aresample=48000,afade=t=in:d=0.012,afade=t=out:st={p-t0-0.012:.3f}:d=0.012,adelay={int(novo(t0)*1000)}:all=1[a{k}]"); c.append(f"[a{k}]"); k += 1; t0 = p
for _, i, f, n, at in VO:
    ini = novo(PAUSAS[n][0] - 1e-6) + at
    fc.append(f"[1:a]atrim={i}:{f},asetpts=N/SR/TB,aresample=48000,afade=t=in:d=0.02,afade=t=out:st={f-i-0.08:.2f}:d=0.08,volume=VOdB,adelay={int(ini*1000)}:all=1[a{k}]".replace("VO", "2")); c.append(f"[a{k}]"); k += 1
subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", A / "narracao_mario.mp3", "-i", A / "narracao_vo.mp3", "-filter_complex", ";".join(fc) + ";" + "".join(c) + f"amix=inputs={k}:normalize=0,apad,atrim=0:{TOTAL:.3f}[o]", "-map", "[o]", "-ac", "1", "-ar", "48000", A / "voice.wav"], check=True)
norm = lambda t: re.sub(r"[^\wà-ú]", "", t.lower())
def alinha(bruto, texto):
    raw = json.load(open(A / bruto, encoding="utf8")); S = texto.split(); o = []
    for tag, i1, i2, j1, j2 in difflib.SequenceMatcher(a=[norm(w["text"]) for w in raw], b=[norm(w) for w in S], autojunk=False).get_opcodes():
        if tag == "equal": o += [{**raw[i1 + n], "text": S[j1 + n]} for n in range(i2 - i1)]
        elif j2 > j1:
            a, b = (raw[i1]["start"], raw[i2 - 1]["end"]) if i2 > i1 else (o[-1]["end"], raw[i1]["start"]); n = j2 - j1; print("ajuste:", S[j1:j2])
            o += [{"text": S[j1 + q], "start": a + (b - a) * q / n, "end": a + (b - a) * (q + 1) / n} for q in range(n)]
    return o
T = [l for l in (A / "narracao_texto.txt").read_text(encoding="utf8").splitlines() if l.strip()]
out = [{"text": w["text"], "start": round(novo(w["start"]), 2), "end": round(novo(w["start"]) + w["end"] - w["start"], 2), "quem": "mario"} for w in alinha("mario_palavras.json", " ".join(l for l in T if not l.startswith("VÓ:")))]
vo = alinha("vo_palavras.json", " ".join(l[3:] for l in T if l.startswith("VÓ:")))
for w in vo:
    _, i, f, n, at = VO[0] if w["start"] < 3.4 else VO[1]; d = novo(PAUSAS[n][0] - 1e-6) + at - i; out.append({"text": w["text"], "start": round(w["start"] + d, 2), "end": round(w["end"] + d, 2), "quem": "dita"})
out.sort(key=lambda w: w["start"]); DEST.parent.mkdir(parents=True, exist_ok=True); DEST.write_text(json.dumps(out, ensure_ascii=False, indent=0), encoding="utf8")
print("total", TOTAL, "quadros a 60:", TOTAL * 60); print(" ".join(f"{w['text']}@{w['start']}" for w in out))
