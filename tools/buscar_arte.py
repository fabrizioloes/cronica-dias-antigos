"""Busca fan art no DeviantArt pelo RSS público e monta uma folha de contato numerada.

Uso: python tools/buscar_arte.py <pasta-de-saida> "<busca>" [max]
Gera <pasta>/<slug>.jpg (folha de contato) e <pasta>/<slug>.json (número -> link, título, autor).
Descarta obra com id acima de 930 milhões, que é de fim de 2022 em diante, quando a arte gerada
por IA tomou o site. A escolha final é feita olhando a folha; o download vai por baixar-arte.js.
"""
import sys, re, json, html, io, urllib.request, urllib.parse
from PIL import Image, ImageDraw, ImageFont

out, q = sys.argv[1], sys.argv[2]
mx = int(sys.argv[3]) if len(sys.argv) > 3 else 15
slug = re.sub(r"[^a-z0-9]+", "-", q.lower()).strip("-")
UA = {"User-Agent": "Mozilla/5.0"}

def get(url):
    return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=40).read()

items, seen = [], set()
for off in (0, 60, 120, 180):
    url = "https://backend.deviantart.com/rss.xml?type=deviation&q=" + urllib.parse.quote(q) + f"&offset={off}"
    try:
        xml = get(url).decode("utf-8", "replace")
    except Exception as e:
        print("rss falhou", off, e); break
    chunks = xml.split("<item>")[1:]
    if not chunks: break
    for it in chunks:
        link = re.search(r"<link>([^<]+)</link>", it)
        if not link: continue
        link = link.group(1)
        m = re.search(r"-(\d+)$", link)
        if not m or int(m.group(1)) > 930_000_000 or link in seen: continue
        if re.search(r"\bai[ _-]?(art|generated)|midjourney|stable ?diffusion", it, re.I): continue
        thumbs = re.findall(r'<media:thumbnail url="([^"]+)" height="(\d+)" width="(\d+)"', it)
        th = [t for t in thumbs if "300w" in t[0]] or thumbs
        if not th: continue
        title = html.unescape(re.search(r"<title>([^<]*)</title>", it).group(1))
        author = re.search(r'<media:credit role="author"[^>]*>([^<]+)</media:credit>', it)
        seen.add(link)
        items.append({"link": link, "titulo": title, "autor": author.group(1) if author else "?", "thumb": html.unescape(th[0][0])})
    if len(items) >= mx: break
items = items[:mx]

tiles = []
for i, it in enumerate(items):
    try:
        im = Image.open(io.BytesIO(get(it["thumb"]))).convert("RGB")
    except Exception:
        continue
    im.thumbnail((300, 300))
    tile = Image.new("RGB", (310, 330), "white"); tile.paste(im, ((310 - im.width) // 2, 24))
    d = ImageDraw.Draw(tile); d.rectangle([0, 0, 40, 22], fill="black")
    d.text((6, 4), str(i), fill="yellow", font=ImageFont.load_default(size=16))
    d.text((46, 4), it["autor"][:22], fill="black", font=ImageFont.load_default(size=13))
    tiles.append(tile)
if tiles:
    cols = 5; rows = (len(tiles) + cols - 1) // cols
    sheet = Image.new("RGB", (cols * 310, rows * 330), "white")
    for k, t in enumerate(tiles): sheet.paste(t, ((k % cols) * 310, (k // cols) * 330))
    sheet.save(f"{out}/{slug}.jpg", quality=80)
json.dump({i: it for i, it in enumerate(items)}, open(f"{out}/{slug}.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(slug, len(items), "itens")
