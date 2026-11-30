// Valida integridade dos dados. Uso: node tools/check.js
const fs=require("fs"),path=require("path");
global.window={};
const root=path.join(__dirname,"..");
for(const f of ["chars.js","timeline.js","trees.js","lore.js","books_silm.js","books_outros.js","lendas.js"])
  eval(fs.readFileSync(path.join(root,f),"utf8"));
const W=window, ids=new Set(W.CHARS.map(c=>c.id)), bad=[];
const dup=W.CHARS.map(c=>c.id).filter((x,i,a)=>a.indexOf(x)!==i); if(dup.length)bad.push("ids duplicados: "+dup);
W.CHARS.forEach(c=>(c.rel||[]).forEach(r=>!ids.has(r)&&bad.push(`personagem ${c.id} → rel inexistente ${r}`)));
W.EVENTS.forEach(e=>e.p.forEach(p=>!ids.has(p)&&bad.push(`evento "${e.t}" → ${p}`)));
const walk=n=>{if(n.id&&!ids.has(n.id))bad.push("árvore → "+n.id);if(n.spid&&!ids.has(n.spid))bad.push("árvore cônjuge → "+n.spid);(n.ch||[]).forEach(walk)};
W.TREES.forEach(t=>t.roots.forEach(walk));
W.LENDAS.forEach(l=>l.p.forEach(p=>!ids.has(p)&&bad.push(`lenda ${l.id} → ${p}`)));
const bids=W.BOOKS.map(b=>b.id).filter((x,i,a)=>a.indexOf(x)!==i); if(bids.length)bad.push("livros duplicados: "+bids);
// Wiki (W4): ficha, personagens, cards, eventos e arte citados existem; ids e nomes não se repetem.
const opt=f=>{const fp=path.join(root,f);if(fs.existsSync(fp))eval(fs.readFileSync(fp,"utf8"));};
["cards/cards.js","cards/arte/creditos.js","ligacoes.js","wiki.js","wiki_eventos.js","wiki_lugares.js","wiki_pessoas2.js","wiki_mais.js","mapas.js","wiki_auto.js"].forEach(opt);
const WK=W.WIKI||[], cardIds=new Set((W.CARDS||[]).map(c=>c.id)), evT=new Set(W.EVENTS.map(e=>e.t)), arte=W.ARTE||{};
(W.WIKI_MAIS||[]).forEach(m=>{if(!WK.some(w=>w.id===m.id))bad.push(`wiki_mais: página inexistente ${m.id}`);});
const wdup=WK.map(w=>w.id).filter((x,i,a)=>a.indexOf(x)!==i); if(wdup.length)bad.push("wiki: ids duplicados: "+wdup);
const nomeDe={};
WK.forEach(w=>{
  if(!/^[a-z0-9-]+$/.test(w.id))bad.push(`wiki ${w.id}: id com caractere fora de letra, dígito ou hífen`);
  if(w.tipo==="pessoa"&&w.ficha&&!ids.has(w.ficha))bad.push(`wiki ${w.id} → ficha inexistente ${w.ficha}`);
  (w.p||[]).forEach(p=>!ids.has(p)&&bad.push(`wiki ${w.id} → personagem inexistente ${p}`));
  (w.cards||[]).forEach(c=>!cardIds.has(c)&&bad.push(`wiki ${w.id} → card inexistente ${c}`));
  (w.evs||[]).forEach(t=>!evT.has(t)&&bad.push(`wiki ${w.id} → evento inexistente "${t}"`));
  if(w.arte&&!arte[w.arte])bad.push(`wiki ${w.id} → arte inexistente ${w.arte}`);
  if(!w.abre||!(w.secoes||[]).length)bad.push(`wiki ${w.id}: sem abertura ou sem seções`);
  (w.nomes||[]).forEach(n=>{if(nomeDe[n]&&nomeDe[n]!==w.id)bad.push(`wiki: nome "${n}" em ${nomeDe[n]} e ${w.id}`);nomeDe[n]=w.id;});
});
// Mapas: imagem com crédito, categoria conhecida, posição dentro da imagem, ano dentro da escala, ligações existentes.
const MPS=W.MAPAS||[], wkIds=new Set(WK.map(w=>w.id)), MPC=W.MAPA_CATS||{};
MPS.forEach(m=>{
  if(!arte[m.img])bad.push(`mapa ${m.id} → imagem sem crédito ${m.img}`);
  if(!fs.existsSync(path.join(root,"cards","arte",m.img+".jpg")))bad.push(`mapa ${m.id} → arquivo cards/arte/${m.img}.jpg não existe`);
  if(m.card&&!cardIds.has(m.card))bad.push(`mapa ${m.id} → card inexistente ${m.card}`);
  if(m.lugar&&!wkIds.has(m.lugar))bad.push(`mapa ${m.id} → página de lugar inexistente ${m.lugar}`);
  m.pinos.forEach(p=>{const q=`mapa ${m.id}, ${p.n}`;
    if(!MPC[p.k])bad.push(`${q}: categoria desconhecida ${p.k}`);
    if(!(p.x>=0&&p.x<=100&&p.y>=0&&p.y<=100))bad.push(`${q}: posição fora da imagem`);
    if(p.p&&!wkIds.has(p.p))bad.push(`${q} → página inexistente ${p.p}`);
    if(p.f&&!ids.has(p.f))bad.push(`${q} → ficha inexistente ${p.f}`);
    if(p.c&&!cardIds.has(p.c))bad.push(`${q} → card inexistente ${p.c}`);
    if(p.ev&&!evT.has(p.ev))bad.push(`${q} → evento inexistente "${p.ev}"`);
    for(const a of ["de","ate"])if(p[a]!=null&&(!m.escala||p[a]<m.escala.min||p[a]>m.escala.max))bad.push(`${q}: ${a} ${p[a]} fora da escala do mapa`);
  });
});
// Datas: o ano do card tem que bater com o de algum evento ligado a ele em EVENTO_CARD.
const ERA_DE={"P.E.":"1","S.E.":"2","T.E.":"3"}, avisos=[];
if(W.EVENTO_CARD&&W.CARDS){
  const porCard={};Object.entries(W.EVENTO_CARD).forEach(([t,c])=>(porCard[c]=porCard[c]||[]).push(W.EVENTS.find(e=>e.t===t)));
  W.CARDS.forEach(c=>{
    const m=/^(?:c\.\s*)?(P\.E\.|S\.E\.|T\.E\.)\s*(\d+)$/.exec((c.data||"").trim()); if(!m)return;
    const evs=(porCard[c.id]||[]).filter(Boolean); if(!evs.length)return;
    const era=ERA_DE[m[1]], ano=+m[2];
    if(!evs.some(e=>e.e===era&&Math.floor(e.s)===ano))
      avisos.push(`card ${c.id} diz ${c.data}; eventos ligados: ${evs.map(e=>e.y).join(", ")}`);
  });
}
const words=a=>a.join(" ").split(/\s+/).length;
const wb=W.BOOKS.reduce((s,b)=>s+words([...b.intro,...b.contexto,...b.partes.flatMap(p=>p.p)]),0);
const wl=W.LENDAS.reduce((s,l)=>s+words(l.txt),0);
console.log(`personagens ${ids.size} · eventos ${W.EVENTS.length} · árvores ${W.TREES.length} · livros ${W.BOOKS.length} (${wb} palavras) · lendas ${W.LENDAS.length} (${wl} palavras)`);
const ww=WK.filter(w=>!w.auto).map(w=>words([w.abre,...w.secoes.flatMap(x=>x.p)]));
console.log(`wiki ${WK.filter(w=>!w.auto).length} páginas escritas e ${WK.filter(w=>w.auto).length} automáticas (${ww.reduce((a,b)=>a+b,0)} palavras nas escritas) · mapas ${MPS.length} (${MPS.reduce((a,m)=>a+m.pinos.length,0)} lugares)`);
if(avisos.length)console.log("AVISOS DE DATA (card x linha do tempo):\n- "+avisos.join("\n- "));
console.log(bad.length?"PROBLEMAS:\n- "+bad.join("\n- "):"OK, nenhuma referência quebrada.");
process.exit(bad.length?1:0);
