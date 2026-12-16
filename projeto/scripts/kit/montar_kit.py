# Monta os zips para outras IAs, a partir do que está salvo no Git (HEAD). python montar_kit.py [pasta dos vídeos de exemplo]
import io, os, re, subprocess, sys, zipfile
from pathlib import Path
R = Path(__file__).resolve().parents[3]; OUT = R / "projeto/kit-para-compartilhar"
LEVA = ["CLAUDE.md", ".gitignore", ".claude/skills", "projeto/estudio", "projeto/skills", "projeto/pesquisas", "projeto/instinto-superior", "projeto/scripts", "projeto/MEMORIA-PROJETOS.md",
        "projeto/teste-demo-mola", "projeto/teste-demo-soco", "projeto/teste-luta-scifi", "projeto/teste-luta-anime", "projeto/teste-boneco-25d", "projeto/kit-para-compartilhar/INSTRUCOES-PARA-A-IA.txt",
        "projeto/sons", "projeto/APRENDIZADOS-BONECOS-E-ACOES.md", "projeto/memoria-claude/mini-curso-animacao.md", "projeto/memoria-claude/curso-edicao-cor-design.md"]  # sons CC0 e os resumos dos dois cursos (16/12)
FORA = re.compile(r"(^|/)\.env|\.wav$|amostra-por-dentro|/out/|node_modules")
SEGREDO = re.compile(rb"C:[\\/]+Users[\\/]+\w+|genkaihipno|AIza[\w-]{30}|ghp_\w{20}|\bsk[-_]\w{24}|xi-api-key['\"]?\s*[:=]\s*['\"]\w{16}", re.I)
tem = [p for p in LEVA if subprocess.run(["git", "cat-file", "-e", "HEAD:" + p], cwd=R, capture_output=True).returncode == 0]; print("sem no Git:", set(LEVA) - set(tem))
src = zipfile.ZipFile(io.BytesIO(subprocess.check_output(["git", "archive", "--format=zip", "HEAD", "--", *tem], cwd=R))); ruins = []
Z = lambda n: zipfile.ZipFile(OUT / n, "w", zipfile.ZIP_DEFLATED, compresslevel=9)
with Z("kit-animacao-completo.zip") as z:
    nomes = set()
    def poe(n, b):
        if SEGREDO.search(b) and not n.endswith("montar_kit.py"): ruins.append((n, SEGREDO.search(b).group()[:40]))
        z.writestr(n, b); nomes.add(n)
    for i in src.infolist():
        if i.is_dir(): continue
        if FORA.search(i.filename) and not ("instinto-superior/sfx/" in i.filename): continue
        n = i.filename.replace("projeto/memoria-claude/", "projeto/pesquisas/RESUMO-")  # resumos dos cursos junto das pesquisas (sem a memória pessoal)
        poe("LEIA-PRIMEIRO.txt" if n.endswith("INSTRUCOES-PARA-A-IA.txt") else n, src.read(i))
    # quatro pesquisas antigas só existem no kit de 08/12
    velho = OUT / "kit-animacoes-rickidiculo.zip"
    if velho.exists():
        with zipfile.ZipFile(velho) as v:
            for i in v.infolist():
                m = re.match(r"[^/]+/(pesquisas/[^/]+\.md)$", i.filename)
                if m and "projeto/" + m[1] not in nomes: poe("projeto/" + m[1], v.read(i))
with Z("skills-para-instalar.zip") as z:
    for s in sorted({i.filename.split("/")[2] for i in src.infolist() if i.filename.startswith("projeto/skills/") and i.filename.count("/") > 2}):  # todas as skills
        b = io.BytesIO()
        with zipfile.ZipFile(b, "w", zipfile.ZIP_DEFLATED) as q:
            for i in src.infolist():
                if i.filename.startswith(f"projeto/skills/{s}/") and not i.is_dir(): q.writestr(i.filename[len("projeto/skills/"):], src.read(i))
        z.writestr(s + ".zip", b.getvalue())
if len(sys.argv) > 1:
    with zipfile.ZipFile(OUT / "exemplos-videos.zip", "w", zipfile.ZIP_STORED) as z:
        for f in sorted(Path(sys.argv[1]).glob("*.mp4")): z.write(f, f.name)
for n in ("kit-animacao-completo.zip", "skills-para-instalar.zip", "exemplos-videos.zip"):
    if (OUT / n).exists(): print(n, round((OUT / n).stat().st_size / 2**20, 1), "MB", len(zipfile.ZipFile(OUT / n).namelist()), "arquivos")
print("CONFERIR (dado pessoal ou chave?):", ruins)
