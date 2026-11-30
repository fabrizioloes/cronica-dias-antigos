// Baixa fan art do DeviantArt pela API pública de oEmbed e registra o crédito.
// Uso: node tools/baixar-arte.js <slug> <url-do-deviantart> [<slug> <url> ...]
// Salva cards/arte/<slug>.jpg e acrescenta/atualiza cards/arte/creditos.json
// ({slug: {titulo, artista, perfil, url, w, h}}). Não sobrescreve imagem que já existe.
const fs = require("fs"), path = require("path");
const dir = path.join(__dirname, "..", "cards", "arte");
const credPath = path.join(dir, "creditos.json");
const cred = fs.existsSync(credPath) ? JSON.parse(fs.readFileSync(credPath, "utf8")) : {};
const args = process.argv.slice(2);
if (!args.length || args.length % 2) { console.error("uso: node tools/baixar-arte.js <slug> <url> ..."); process.exit(1); }

(async () => {
  for (let i = 0; i < args.length; i += 2) {
    const [slug, url] = [args[i], args[i + 1]];
    const file = path.join(dir, slug + ".jpg");
    try {
      const r = await fetch("https://backend.deviantart.com/oembed?url=" + encodeURIComponent(url));
      if (!r.ok) throw new Error("oembed " + r.status);
      const o = await r.json();
      if (!fs.existsSync(file)) {
        const img = await fetch(o.url);
        if (!img.ok) throw new Error("imagem " + img.status);
        fs.writeFileSync(file, Buffer.from(await img.arrayBuffer()));
      }
      cred[slug] = { titulo: o.title, artista: o.author_name, perfil: o.author_url, url, w: o.width, h: o.height };
      console.log("ok  " + slug + "  " + o.width + "x" + o.height + "  " + o.title + " · " + o.author_name);
    } catch (e) { console.log("ERRO " + slug + "  " + e.message); }
  }
  fs.writeFileSync(credPath, JSON.stringify(cred, null, 1));
  // A página abre por file://, onde fetch de JSON falha. Por isso o crédito também sai como script.
  fs.writeFileSync(path.join(dir, "creditos.js"), "window.ARTE = " + JSON.stringify(cred, null, 1) + ";\n");
})();
