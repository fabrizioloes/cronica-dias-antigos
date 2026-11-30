// Páginas automáticas (D-019). Carrega depois de chars.js, lore.js, wiki*.js e mapas.js, no guia,
// nos cards e no check.js. Para toda ficha sem página escrita, e para todo lugar dos mapas e do Lore
// sem página escrita, monta uma página curta com o que o projeto já tem. Página escrita à mão sempre
// ganha: a automática só existe enquanto a escrita não existir. Marcadas com auto:true.
(function(){
  const W = window.WIKI = window.WIKI || [];
  const CH = window.CHARS || [], L = window.LORE || {}, MP = window.MAPAS || [], CAT = window.MAPA_CATS || {};
  const norm = s => String(s||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase();
  const slug = s => norm(s).replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
  const ERAS = {A:"Antes do Sol","1":"Primeira Era","2":"Segunda Era","3":"Terceira Era"};
  const ids = new Set(W.map(w=>w.id));
  const novoId = base => { let id = base, k = 2; while (ids.has(id)) id = base + "-" + (k++); ids.add(id); return id; };

  // pessoas
  const comPagina = new Set(W.filter(w=>w.ficha).map(w=>w.ficha));
  for (const c of CH){
    if (comPagina.has(c.id)) continue;
    const secoes = [];
    if (c.fatos && c.fatos.length) secoes.push({t:"O que se sabe", p:c.fatos});
    if (c.destino && c.destino !== "—") secoes.push({t:"Destino", p:[c.destino]});
    if (!secoes.length) secoes.push({t:"Resumo", p:[c.resumo]});
    W.push({id:novoId(c.id), tipo:"pessoa", auto:true, ficha:c.id, nomes:[],
      quadro:[["Povo", c.povo||"—"], ["Grupo", c.g||"—"], ["Eras", (c.eras||[]).map(e=>ERAS[e]||e).join(", ")||"—"]].concat(c.alt?[["Outros nomes", c.alt]]:[]),
      abre:c.resumo, secoes, variacoes:c.var?[c.var]:[],
      fontes:["Página montada a partir da ficha do guia. O texto longo ainda não foi escrito."]});
  }

  // lugares: nomes já tomados por páginas escritas (D-018)
  const tomado = new Set();
  W.filter(w=>w.tipo==="lugar").forEach(w=>[w.t, ...(w.nomes||[])].forEach(n=>tomado.add(norm(n))));
  const FORA = new Set(["forma","arda"]); // cosmologia e Arda antiga: pinos que não são lugares para página
  const grupos = new Map();
  for (const m of MP){ if (FORA.has(m.id)) continue;
    for (const p of m.pinos){ const k = norm(p.n); if (tomado.has(k)) continue;
      if (!grupos.has(k)) grupos.set(k, {n:p.n, itens:[]}); grupos.get(k).itens.push({m, p}); } }
  for (const r of (L.lugares||[])) for (const it of r.itens){
    const partes = it.n.split(/\s*(?:\/|\(|\)|,|\se\s)\s*/).filter(Boolean);
    const k = partes.map(norm).find(x=>grupos.has(x));
    if (k){ grupos.get(k).lore = {reg:r.reg, d:it.d}; continue; }
    if (partes.some(x=>tomado.has(norm(x)))) continue;
    const n = it.n.replace(/\s*\(.*\)/,"").trim(), kk = norm(n);
    if (!grupos.has(kk)) grupos.set(kk, {n, itens:[], lore:{reg:r.reg, d:it.d}});
  }
  for (const [k, g] of grupos){
    const pr = g.itens[0], cat = pr && CAT[pr.p.k] ? CAT[pr.p.k].n : "Lugar";
    const eras = [...new Set(g.itens.map(o=>o.m.era))];
    const desc = g.itens.map(o=>o.p.d).concat(g.lore ? [g.lore.d] : []);
    const quando = o => { const e = o.m.escala, p = o.p; if (!e || (p.de==null && p.ate==null)) return "";
      return p.de!=null && p.ate!=null ? `${e.rot} ${p.de} a ${p.ate}` : p.de!=null ? `desde ${e.rot} ${p.de}` : `até ${e.rot} ${p.ate}`; };
    const datas = g.itens.map(quando).filter(Boolean);
    const secoes = [];
    if (g.itens.length > 1) secoes.push({t:"Nos outros mapas", p:g.itens.slice(1).map(o=>`No mapa «${o.m.t}»: ${o.p.d}`)});
    if (g.lore && g.itens.length) secoes.push({t:"No Lore", p:[g.lore.d]});
    if (!secoes.length) secoes.push({t:"Em poucas palavras", p:[desc[0]]});
    W.push({id:novoId("l-"+slug(g.n)), tipo:"lugar", auto:true, t:g.n, sub:cat, quando:eras.join(", ") || (g.lore ? g.lore.reg : ""), nomes:[g.n],
      quadro:[["Tipo", cat]].concat(eras.length?[["Era", eras.join(", ")]]:[], datas.length?[["Quando", datas.join("; ")]]:[], g.lore?[["Região no Lore", g.lore.reg]]:[]),
      abre:desc[0], secoes,
      evs:[...new Set(g.itens.map(o=>o.p.ev).filter(Boolean))],
      p:[...new Set(g.itens.map(o=>o.p.f).filter(Boolean))],
      cards:[...new Set(g.itens.map(o=>o.p.c).filter(Boolean))],
      fontes:["Página montada a partir dos mapas e do Lore do guia. O texto longo ainda não foi escrito."]});
  }
})();
