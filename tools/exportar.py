"""Monta a pasta do repositório público a partir da pasta da vault (milestone E).

Uso: python tools/exportar.py [destino]
Destino padrão: Documents/cronica-dias-antigos, ao lado do Obsidian Vault, fora dele.

Copia o site (index.html, dados, cards/), as ferramentas e o README de publicar/, põe as notas de
trabalho da vault em docs/ e gera CREDITOS.md a partir de cards/arte/creditos.json. Apaga do destino
tudo o que não for .git antes de copiar, para que arquivo removido na vault também saia do repositório.
Não faz commit nem push.
"""
import json, shutil, sys
from pathlib import Path

ORIGEM = Path(__file__).resolve().parent.parent
DESTINO = Path(sys.argv[1]) if len(sys.argv) > 1 else ORIGEM.parent.parent / "cronica-dias-antigos"

SITE = ["index.html"] + sorted(p.name for p in ORIGEM.glob("*.js"))
PASTAS_SITE = ["cards"]
FERRAMENTAS = ["check.js", "baixar-arte.js", "buscar_arte.py", "exportar.py", "print-celular.js"]
DOCS = ["CLAUDE.md", "PROJETO.md", "PLANO.md", "DECISOES.md"]

def limpar(destino):
    destino.mkdir(parents=True, exist_ok=True)
    for p in destino.iterdir():
        if p.name == ".git":
            continue
        shutil.rmtree(p) if p.is_dir() else p.unlink()

def main():
    limpar(DESTINO)
    for nome in SITE:
        shutil.copy2(ORIGEM / nome, DESTINO / nome)
    for pasta in PASTAS_SITE:
        shutil.copytree(ORIGEM / pasta, DESTINO / pasta)
    (DESTINO / "tools").mkdir()
    for nome in FERRAMENTAS:
        shutil.copy2(ORIGEM / "tools" / nome, DESTINO / "tools" / nome)
    docs = DESTINO / "docs"
    docs.mkdir()
    for nome in DOCS:
        shutil.copy2(ORIGEM / nome, docs / nome)
    shutil.copytree(ORIGEM / "sessoes", docs / "sessoes")
    shutil.copy2(ORIGEM / "publicar" / "README.md", DESTINO / "README.md")
    (DESTINO / ".nojekyll").write_text("", encoding="utf-8")  # o Pages serve os arquivos como estão
    (DESTINO / ".gitattributes").write_text("* text=auto eol=lf\n*.jpg binary\n*.png binary\n*.mp3 binary\n", encoding="utf-8")

    cred = json.loads((ORIGEM / "cards" / "arte" / "creditos.json").read_text(encoding="utf-8"))
    linhas = ["# Créditos das imagens", "",
              "Todas as imagens da Crônica e do guia são fan arts publicadas no DeviantArt, usadas com crédito.",
              "Se você é autor de uma delas e prefere que ela não esteja aqui, abra uma issue que ela sai.", "",
              "| Arquivo | Obra | Artista |", "|---|---|---|"]
    for slug, c in sorted(cred.items()):
        obra = (c.get("titulo") or "").replace("|", "/")
        url, artista, perfil = c.get("url", ""), c.get("artista", ""), c.get("perfil", "")
        linhas.append(f"| `{slug}.jpg` | [{obra}]({url}) | [{artista}]({perfil}) |")
    linhas += ["", f"{len(cred)} imagens, de {len({c.get('artista') for c in cred.values()})} artistas."]
    (DESTINO / "CREDITOS.md").write_text("\n".join(linhas) + "\n", encoding="utf-8")

    n = sum(1 for p in DESTINO.rglob("*") if p.is_file() and ".git" not in p.parts)
    print(f"exportado para {DESTINO}: {n} arquivos")

if __name__ == "__main__":
    main()
