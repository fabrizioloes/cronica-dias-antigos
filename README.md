# Crônica dos Dias Antigos

Um guia interativo, em português do Brasil, sobre o legendário de Tolkien, da Música dos Ainur ao começo de
*A Sociedade do Anel*. Tem duas partes que se ligam entre si.

- **O guia** (`index.html`): linha do tempo, fichas de personagens, genealogias, resumos de todos os livros,
  lendas recontadas, um atlas com mapas interativos e uma wiki com uma página para cada pessoa e cada lugar.
- **A Crônica em cards** (`cards/index.html`): a história contada em ordem, num livro aberto de papel queimado,
  com fan art, mapas, citações conferidas, glossário e música. Tem um modo filme que avança sozinho.

**Abrir no navegador:** https://fabrizioloes.github.io/cronica-dias-antigos/

## O que tem

| Parte | Conteúdo |
|---|---|
| Fichas | 116 personagens |
| Linha do tempo | 231 eventos, dos Anos das Árvores à Terceira Era |
| Wiki | 236 páginas, uma para cada personagem, cada lugar dos mapas e os grandes acontecimentos |
| Atlas | 8 mapas, da forma do mundo à Terceira Era, com 142 lugares marcados e um controle de ano |
| Biblioteca | 22 livros resumidos, incluindo os 12 volumes de *A História da Terra-média* |
| Lendas | 14 lendas recontadas em prosa |
| Genealogias | 7 árvores |
| Crônica em cards | 104 cards em três livros, até a festa de Bilbo, em T.E. 3001 |

## Como rodar

Não tem build nem dependência. Basta abrir `index.html` no navegador, direto do disco, ou servir a pasta:

```bash
python -m http.server 8000   # depois abra http://localhost:8000
```

Para validar os dados depois de qualquer edição:

```bash
node tools/check.js
```

O script confere se todo personagem, card, evento, imagem e página citados existem, se nenhum nome se repete
entre páginas da wiki, se a data de cada card bate com a linha do tempo e se cada lugar dos mapas está dentro
da imagem e da escala de anos.

## Como foi feito

- **Página estática.** HTML, CSS e JavaScript puros, com os dados em arquivos `.js` separados
  (`chars.js`, `timeline.js`, `wiki*.js`, `mapas.js` e outros). Funciona aberto por `file://`.
- **Visual.** Papel de carta queimado e amassado, tinta marrom, vermelho de rubrica, títulos em IM Fell
  English e texto em EB Garamond. Nada de caixas ou botões de interface.
- **Texto recontado.** Nenhuma passagem dos livros é transcrita. As citações dos cards são curtas, com o
  original em inglês e o capítulo, e cada uma foi conferida numa fonte antes de entrar.
- **Ligações.** Todo nome conhecido no texto vira link para a ficha ou para a página. Os mapas, as páginas,
  as fichas, a linha do tempo e os cards apontam uns para os outros.
- **Conferência.** As datas das páginas foram cruzadas com a linha do tempo, as páginas com as citações
  conferidas dos cards, e as afirmações de menos certeza com o Tolkien Gateway e a Wikipédia.

O processo inteiro, com as decisões e os erros que custaram tempo, está em [`docs/`](docs/).

## Créditos e direitos

- **Fan art.** Todas as imagens são de artistas do DeviantArt, usadas com crédito e link para a obra
  original. A lista completa está em [`CREDITOS.md`](CREDITOS.md). Se você é autor de uma delas e prefere que
  ela não esteja aqui, abra uma *issue* que ela sai.
- **Música.** Faixas de Kevin MacLeod (incompetech.com), licença
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/): *Echoes of Time*, *Moonlight Hall*, *Crusade*
  e *Five Armies*.
- **Tolkien.** O legendário, os nomes e as citações curtas pertencem ao espólio de J.R.R. Tolkien. Este é um
  projeto de fã, sem fins comerciais, feito para estudo.
- **Fontes tipográficas.** IM Fell e EB Garamond, pelo Google Fonts, sob a SIL Open Font License.
