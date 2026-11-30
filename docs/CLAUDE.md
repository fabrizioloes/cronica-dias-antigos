# Crônica dos Dias Antigos

Guia interativo, em português do Brasil, sobre o legendário de Tolkien, com foco na Primeira e na Segunda Era. É uma página estática, sem build e sem dependências: HTML, CSS e JS puros, com os dados em arquivos `.js` separados.

## Como rodar

Abra `index.html` direto no navegador, ou sirva a pasta:

```bash
python3 -m http.server 8000   # depois acesse http://localhost:8000
```

Para validar os dados depois de qualquer edição:

```bash
node tools/check.js
```

O script confere se todo id de personagem citado em eventos, árvores, lendas e relações existe, aponta ids duplicados e conta palavras. Também confere a wiki (ficha, personagens, cards, eventos e arte citados, ids e nomes repetidos) e avisa quando a data de um card com ano único não bate com os eventos ligados a ele em `EVENTO_CARD`. Nos mapas, confere imagem e crédito, categoria, posição, anos dentro da escala e as ligações de cada pino.

## Arquivos

| Arquivo | Conteúdo | Global |
|---|---|---|
| `index.html` | Layout, CSS, toda a lógica (rotas, filtros, gaveta, busca, links automáticos) | — |
| `chars.js` | 116 fichas de personagens | `window.CHARS` |
| `timeline.js` | Definição das Eras + 231 eventos | `window.ERAS`, `window.EVENTS` |
| `trees.js` | 7 árvores genealógicas/de povos | `window.TREES` |
| `lore.js` | Valar, Maiar, lugares, artefatos, batalhas, conceitos, reis de Númenor, fontes | `window.LORE` |
| `books_silm.js` | O Silmarillion capítulo a capítulo | `window.BOOKS` (push) |
| `books_outros.js` | Os demais livros + 12 volumes da HoMe | `window.BOOKS` (push) |
| `lendas.js` | 14 lendas recontadas em prosa | `window.LENDAS` |
| `ligacoes.js` | Retratos dos personagens e evento da linha do tempo -> card da Crônica | `window.RETRATOS`, `window.EVENTO_CARD` |
| `wiki.js` | Páginas wiki de pessoas (D-015, D-016); esquema no cabeçalho do arquivo | `window.WIKI` |
| `wiki_eventos.js` | Páginas wiki de acontecimentos, acrescentadas ao mesmo array | `window.WIKI` (push) |
| `wiki_lugares.js` | Páginas wiki de lugares (D-018), acrescentadas ao mesmo array | `window.WIKI` (push) |
| `wiki_pessoas2.js` | Páginas wiki de pessoas, do lote 3 em diante | `window.WIKI` (push) |
| `wiki_mais.js` | Seções a mais para páginas já escritas (W8), juntadas pelo id; carrega antes de `mapas.js` e `wiki_auto.js` | `window.WIKI_MAIS` |
| `wiki_auto.js` | Monta página automática para ficha ou lugar sem página escrita (D-019); carrega depois de `mapas.js` | `window.WIKI` (push) |
| `mapas.js` | Oito mapas da seção `#mapas` com os pinos (D-017); esquema no cabeçalho | `window.MAPAS`, `window.MAPA_CATS` |
| `cards/` | A Crônica em cards (três livros, até T.E. 3001): `index.html`, `cards.js`, `glossario.js`, `arte/`, `musica/`, `papel.jpg` | `window.CARDS`, `window.GLOSSARIO`, `window.ARTE` |

A ordem dos `<script>` no fim do `index.html` importa: os dados vêm antes do script principal.

## Esquemas

**Personagem** (`CHARS`)
```js
{id:"feanor", n:"Fëanor", alt:"nomes alternativos", g:"Elfos", povo:"Noldor",
 eras:["A"], resumo:"...", fatos:["..."], destino:"... ou —", rel:["id",...], var:"variação textual (opcional)"}
```
- `g` (grupo de filtro): `Ainur | Elfos | Meio-elfos | Homens | Anões | Criaturas`
- `eras`: `A` (antes do Sol), `1`, `2`, `3`

**Evento** (`EVENTS`)
```js
{e:"1", s:472, y:"P.E. 472", t:"Título", c:["guerra","sombra"], p:["fingon","hurin"], d:"descrição"}
```
- `s` é o valor numérico para ordenar dentro da Era (pode ser fracionário: 472.5).
- Categorias `c`: `cosmo, guerra, reino, vida, sombra, artefato, numenor, aneis` (cada uma tem uma cor `--c-<cat>` no CSS).

**Nó de árvore** (`TREES[].roots`)
```js
{n:"Nome", id:"link-para-ficha?", sp:"cônjuge", spid:"id?", tag:"título", m:"observação", v:"variante textual → borda tracejada", ch:[...filhos]}
```

**Livro** (`BOOKS`)
```js
{id, grupo, titulo, original, ano, ed, eras, tipo, intro:[parágrafos], contexto:[parágrafos], partes:[{t, sub, p:[parágrafos]}], notas:[...]}
```
O `grupo` define a seção da estante: `O Silmarillion`, `Contos e Grandes Histórias`, `Os Livros da Terceira Era`, `Ensaios, Notas e Cartas`, `A História da Terra-média`.

**Lenda** (`LENDAS`)
```js
{id, t, era, fonte:"obras de origem", p:["ids de personagens"], txt:[parágrafos]}
```

## Rotas (hash)

`#inicio`, `#linha`, `#personagens`, `#genealogia`, `#biblioteca`, `#lendas`, `#lore`, `#numenor`, `#memoria`, `#fontes`, `#paginas`, `#mapas`, além de `#mapa-<id>` (um mapa) e `#mapa-<id>-<lugar>` (um lugar dele, com o nome em minúsculas, sem acento e com hífens; aceita também `?lugar=<nome>&ano=<n>`), `#livro-<id>`, `#lenda-<id>` e `#p-<id>` (página wiki). Use só letras, dígitos e hífens.

## Links automáticos de nomes

No `index.html`, `linkify()` transforma em botão a primeira ocorrência de cada nome conhecido por parágrafo (Biblioteca e Lendas). Os aliases vêm de `CHARS[].n` e de um mapa manual `ALIAS` (Thingol, Morgoth, Felagund...). Nomes ambíguos estão em `SKIP` (ex.: `Míriel`, que pode ser a mãe de Fëanor ou Tar-Míriel; `Nimloth`, que pode ser a rainha ou a Árvore Branca). Ao criar um personagem com nome ambíguo, adicione-o ao `SKIP`. Os nomes das páginas de lugar também viram link, para a página (`LSKIP` guarda os ambíguos, como Lórien), e é pelo mesmo nome que os pinos dos mapas e o glossário dos cards acham a página (D-018).

## Convenções de conteúdo

- **Idioma:** português do Brasil, prosa natural e precisa. Nomes élficos na forma original (Fëanor, Nirnaeth Arnoediad); títulos e descrições em português.
- **Direitos autorais:** nunca transcrever passagens dos livros de Tolkien. Tudo é recontado com palavras próprias. Citações diretas, se houver, ficam abaixo de 15 palavras e no máximo uma por fonte (hoje só existe o grito «Aurë entuluva»).
- **Canonicidade:** segue O Silmarillion publicado; quando os textos tardios divergem, registrar em `var` (personagens), `v` (árvores) ou nas notas do livro.
- **Datas:** Primeira Era pelos Anais Cinzentos / Conto dos Anos (HoMe 11), marcadas com `c.` quando aproximadas; Segunda Era pelo Apêndice B e pelos Contos Inacabados.
- **Strings JS:** aspas duplas; aspas internas como « ».

## Design

Papel de carta marrom, queimado e amassado (`cards/papel.jpg`), igual à Crônica em cards (D-009, D-011). Tinta marrom, vermelho de rubrica nos destaques, títulos em IM Fell English, texto em EB Garamond, capitular em IM Fell DW Pica. Nada de caixas, pílulas ou filetes: filtros e botões são palavras em itálico, e retratos são ovais com borda rota, impressos no papel. As variáveis de cor antigas (`--gold`, `--night` etc.) ainda existem no `:root` porque o script as usa, mas apontam para a paleta de papel. Responsivo abaixo de 860px.

## Ideias em aberto

- Recontar: As Andanças de Húrin, Amroth e Nimrodel, o Elessar, Lalaith, a Batalha sob as Estrelas em detalhe.
- Mapa esquemático clicável de Beleriand e de Númenor.
- Fichas para personagens que hoje só aparecem no texto: Varda, Aulë, Yavanna, Oromë, Tulkas, Voronwë, Rían, Gelmir, Draugluin, Carcharoth, Thuringwethil, Vëantur, Silmariën.
- Glossário de quenya e sindarin (elementos de nomes: -dil, -ion, gil-, mor-...).
- Modo memória com repetição espaçada (localStorage, com try/catch).
