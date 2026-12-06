# Compara o roteiro que o Claude mandou (ROTEIRO-enviado.md) com o aprovado (ROTEIRO.md) e anota as trocas no guia de voz.
# Uso: python projeto/scripts/roteiro_diff.py projeto/<serie>-parteN [--so-mostrar]
# Só compara as falas (o texto da coluna "Narração" das tabelas, ou as linhas de texto corrido).
import sys, os, re, difflib, datetime

pasta = sys.argv[1].rstrip("/\\")
so_mostrar = "--so-mostrar" in sys.argv
raiz = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
guia = os.path.join(raiz, "GUIA-DE-VOZ.md")
env, apr = os.path.join(pasta, "ROTEIRO-enviado.md"), os.path.join(pasta, "ROTEIRO.md")
if not os.path.exists(env):
    sys.exit(f"Falta {env}: salve o roteiro do jeito que foi mandado antes de o dono mexer.")

def falas(caminho):
    out = []
    for l in open(caminho, encoding="utf-8"):
        l = l.strip()
        if l.startswith("|"):
            cel = [c.strip() for c in l.strip("|").split("|")]
            if len(cel) >= 2 and not set(cel[0]) <= set("-: ") and cel[0].lower() not in ("tempo", "cena", "#"):
                out.append(cel[1])  # coluna da narração
        elif l and not l.startswith(("#", "-", ">", "*", "(")) and len(l) > 3:
            out.append(l)
    # quebra em frases para comparar uma por uma
    frases = []
    for f in out:
        frases += [s.strip() for s in re.split(r"(?<=[.!?…])\s+", f) if s.strip()]
    return frases

a, b = falas(env), falas(apr)
trocas = []
for op, i1, i2, j1, j2 in difflib.SequenceMatcher(None, a, b).get_opcodes():
    if op == "equal": continue
    antes, depois = " ".join(a[i1:i2]), " ".join(b[j1:j2])
    trocas.append((op, antes, depois))

if not trocas:
    print("Passou inteiro: nenhuma fala mudou.")
else:
    for op, antes, depois in trocas:
        tipo = {"replace": "TROCOU", "delete": "CORTOU", "insert": "ACRESCENTOU"}[op]
        print(f"{tipo}\n  antes:  {antes or '-'}\n  depois: {depois or '-'}\n")
if so_mostrar: sys.exit(0)

hoje = datetime.date.today().strftime("%d/%m/%Y")
bloco = [f"\n### {hoje} · {os.path.basename(pasta)}"]
if not trocas: bloco.append("- Passou inteiro (aprovado sem trocas).")
for op, antes, depois in trocas:
    bloco.append(f"- \"{antes or '(nada)'}\" → \"{depois or '(cortado)'}\"\n  - O que isso diz: (preencher)")
with open(guia, "a", encoding="utf-8") as g: g.write("\n".join(bloco) + "\n")
print(f"Anotado em {guia}. Preencha o 'O que isso diz' de cada troca.")
