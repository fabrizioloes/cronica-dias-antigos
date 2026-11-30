# Decisões

Append-only e numerado. Decisão revogada recebe uma entrada nova que a supersede, e a original não se
apaga. Cada entrada traz a data, o que foi decidido e por quê.

As regras de conteúdo que vieram com o projeto (não transcrever, cânone do Silmarillion publicado,
fontes das datas) estão no [[PROJETO]] e no [[CLAUDE]] da pasta. Elas valem desde antes da entrada na
vault e não foram registradas aqui uma por uma.

---

## D-001. A pasta mora na vault, e o trabalho acontece nela

18/11/2026. O projeto veio de um zip em Downloads e passou a viver em `Obsidian Vault/TOLKIEN/`. É
página estática e pequena (cerca de 290 KB), então não pesa na sincronização da vault, ao contrário
do que levou o `GEOREF/dados` para fora. O zip original ficou em Downloads e não é mais a fonte.

## D-002. É para estudo, e vai ser publicado no GitHub

18/11/2026. O guia serve primeiro ao estudo dele e depois vai ser mostrado e publicado no GitHub.
Com isso, a regra de não transcrever os livros deixa de ser cuidado e vira condição para publicar.
O mesmo vale para o visual, que tem que ser feito aqui. Não entra arte dos filmes, ilustração
publicada, mapa escaneado nem fonte com licença restrita.

## D-003. Fan art entra nos cards, com crédito (revoga em parte o D-002)

20/11/2026. Cada card leva uma fan art, com título, artista e link para a obra. O D-002 vetava
ilustração publicada. Para a fan art esse veto cai, por decisão dele, que já pesou o risco de
publicar no GitHub. O resto do D-002 continua (nada de arte dos filmes, mapa escaneado, fonte com
licença restrita). A fonte prática é o DeviantArt, pela API pública de oEmbed
(`tools/baixar-arte.js`). Tolkien Gateway e ArtStation bloqueiam acesso automático por Cloudflare.

## D-004. Citação nos cards: curta e real, ou epígrafe própria com élfico

20/11/2026. Card cujo momento tem uma frase curta e marcante leva a citação real, com menos de
quinze palavras, em português e com o original embaixo. Revoga o "no máximo uma por fonte" só para
os cards. Onde a passagem que importa é longa, entra uma epígrafe escrita aqui, marcada como
"Epígrafe da Crônica", mais o verbete élfico. Nenhuma citação é escrita de memória sem conferir.

## D-005. Música de fundo com faixas livres

20/11/2026. Faixas de Kevin MacLeod (incompetech.com), licença CC BY 4.0, uma por capítulo, com
troca suave. O crédito aparece quando a faixa entra e no card de créditos. Faixa acima de uns 15 MB
não fica na pasta, porque a vault sincroniza (Garden Music tinha 80 MB e saiu).

## D-006. Os cards são uma página à parte, num palco de 1920x1080

20/11/2026. Os cards moram em `cards/` e não mexem no `index.html` do guia. O palco tem tamanho fixo
de vídeo e escala para a janela, e o modo filme avança sozinho, para poder ser gravado como vídeo.
A paleta de cada card segue a luz que existe no mundo naquele momento (trevas, Lâmpadas, Árvores,
Escurecimento, Sol e Lua), e é esse o eixo visual do Livro I.

## D-007. Cards mais densos, e dois tipos novos (elenco e mapa)

20/11/2026. Ele achou os cards espaçados demais e pediu mais informação, mais imagem e mapas. O card
padrão passou a ter três parágrafos, um quadro "Saiba" com três ou quatro fatos, galeria de duas ou
três imagens com crédito e o verbete élfico. Entraram o card de elenco (retratos lado a lado, para
Valar, Valier e Maiar) e o card de mapa (mapa com pinos numerados e legenda). O mapa de Arda no
Tempo das Lâmpadas é desenho próprio em SVG, porque não existe em fan art. Os de Beleriand e da
Terra-média são de thesidh, no DeviantArt. Para Valar e Valier a base é a série da kuliszu, que dá
unidade de estilo. Arte do DeviantArt publicada depois de fins de 2022 fica de fora da busca, para
evitar arte gerada por IA.

## D-008. O texto longo de Tolkien fica no livro, e o card diz onde ler

20/11/2026. Ele pediu passagens longas de Tolkien nos cards. Não entram, porque o texto tem direito
autoral e trecho longo é cópia da obra, mesmo creditado e sem fim comercial. Ele concordou com a
troca: cada card ganha várias citações curtas e reais (menos de quinze palavras, com o original em
inglês, conferidas em fonte antes de entrar), a indicação de capítulo para ler no livro, e uma
epígrafe escrita aqui no registro de Tolkien, marcada como "Epígrafe da Crônica". Citação que não
deu para conferir palavra por palavra fica de fora (foi o caso de Olórin e de Manwë e Melkor
irmãos).

## D-009. O template vira um livro aberto em papel queimado, sem marcas de "interface"

20/11/2026. Ele disse que bordas, filetes, a caixa da capitular, a caixa alta espaçada e o jeito de
pôr título, subtítulo e legenda tinham cara de IA, e pediu algo orgânico, em papel de carta marrom
queimado e amassado. Ficou assim: duas páginas com dobra no meio, papel montado de duas fotos do
Wikimedia Commons (domínio público e CC0), ilustração impressa no papel (multiply) com borda rota,
capitular em tinta vermelha sem caixa, notas à margem, provas soltas coladas, nota de rodapé para o
élfico, navegação escrita nos cantos. A luz de cada momento virou uma mancha leve de cor no papel.
O trilho de luzes, as estrelas douradas, as partículas e a faixa de inscrição saíram.

## D-010. Wiki dentro do livro: glossário com pop-up e índice com filtros

20/11/2026. O glossário junta `cards/glossario.js` com as 92 fichas de `chars.js` e o `lore.js` do
guia, e chega a cerca de 240 verbetes. Todo nome conhecido vira link no texto, com pop-up que mostra
a definição e as páginas em que ele aparece. O índice tem os capítulos com filtro por tipo
(narrativa, retratos, mapas), o glossário com busca e filtro por tipo, e o "seguir uma pessoa", que
mostra só as páginas em que ela aparece. Mapas não são mais desenhados aqui; o mapa SVG de Arda saiu
e entraram mapas de fan art, com zoom no lugar ao tocar o número.

## D-011. O guia e a Crônica viram um projeto só

20/11/2026. Ele pediu que o resto do projeto refletisse a estética e os dados novos. O guia
(`index.html`) ganhou o mesmo papel queimado e a mesma tipografia dos cards, sem mexer na lógica:
o CSS foi trocado inteiro, e as variáveis antigas continuam, apontando para a paleta nova. As
fichas, os Valar do lore e as genealogias mostram retratos da arte dos cards (mapa em
`ligacoes.js`, por primeiro nome). Cada ficha lista os cards em que o personagem aparece, e cada
evento da linha do tempo com card correspondente ganha "ler na Crônica". Os cards têm um link de
volta para o guia. Entraram as fichas de Varda, Aulë, Yavanna, Oromë e Tulkas (eram do M1), e com
isso o glossário dos cards, que lê `chars.js`, também passou a tê-las.

## D-012. A linha do tempo da Primeira Era fica completa

20/11/2026. Ele disse que faltavam muitos eventos e que a Primeira Era tinha de estar completa. Entraram
77 eventos (26 nos Anos das Árvores, 51 na Primeira Era), com datas dos Anais Cinzentos e do Conto
dos Anos, e "c." onde a data é aproximada: Utumno e Angband, Tirion, os nascimentos dos príncipes,
os Anões, as Tengwar e as Cirth, Lammoth, o Cinturão, a Ocultação de Valinor, Gondolin começada e
concluída, os portos das Falas, as gerações dos Edain, as mortes de Hador e Galdor, os Orientais, a
vida de Túrin passo a passo, Sarn Athrad, Vingilot, a Porta da Noite, o afundamento de Beleriand e
a fuga de Sauron. Os eventos antigos ganharam os Valar que viraram fichas. São 156 eventos antes da
Segunda Era, e 145 deles levam a um card da Crônica.

## D-013. Citação em todo card, conferida, até duas

20/11/2026. Ele pediu citações em absolutamente todos os cards, um pouco maiores, às vezes mais de
uma. Regra: todo card (narrativa, retrato e mapa) leva uma ou duas citações reais, cada uma com até
cerca de trinta palavras, com a tradução, o trecho original e o capítulo. Só entra trecho conferido
em fonte externa (LitCharts, páginas de citações do Goodreads, busca); nada de memória. Passagem
longa continua fora (D-005). Quando não há trecho conferido para um episódio, o card espera, como
aconteceu com Tuor.

## D-014. A Crônica vai até o começo de A Sociedade do Anel

20/11/2026. Ele pediu para completar tudo até o momento em que começa A Sociedade do Anel. O fim
ficou na festa de despedida de Bilbo, em 22 de setembro de T.E. 3001, que é o primeiro capítulo do
livro. A Crônica passou a ter três livros, cada um aberto por uma página própria (tipo `livro`):
Livro I, Os Dias Antigos; Livro II, A Segunda Era (cap. VIII a XI); Livro III, A Terceira Era
(cap. XII a XIV). O Livro I ganhou também as lacunas que faltavam (Eldamar, a Festa da Reunião,
Húrin libertado, Tuor e Voronwë). As citações seguem a D-013; para os Apêndices e os Contos
Inacabados, a conferência foi feita no Wikiquote e por busca. No guia entraram 19 fichas da
Terceira Era, o grupo Hobbits e 38 eventos, e a Biblioteca e as Lendas ganharam o ☞ para os cards.
A Guerra do Anel fica fora: os dois eventos dela na linha do tempo não têm card.

## D-015. Página wiki mora no guia e é aberta dos cards

20/11/2026. Ele achou o glossário e as fichas fracos e pediu páginas informativas de verdade para
os principais personagens e eventos, dentro do guia e acessíveis pelo índice e pelo glossário dos
cards. Cada página fica em `wiki.js` e abre na rota `#p-<id>`; a lista fica em `#paginas`. O texto
da página é recontado (D-008). Citações, imagens, cronologia e cards em que aparece não são
copiados para `wiki.js`: a página tira de `cards/cards.js`, `timeline.js` e `ligacoes.js`, então só
entra citação já conferida (D-013). O pop-up e o índice dos cards acham a página pela ficha ou pelo
nome. Tamanho e lote inicial (seis páginas, completas para os grandes) foram escolha minha, à espera
da aprovação dele.

## D-016. Página wiki é texto longo, não lista

20/11/2026. Depois da primeira fatia ele pediu mais texto, mais eventos, mais descrição e menos
lista de onde aparece. Pessoa principal fica com cerca de 2.000 palavras e acontecimento com cerca
de 1.000, em seções narrativas. A cronologia da página traz a descrição de cada evento da linha do
tempo, não botões. Da Crônica em cards a página mostra um card só, o principal. Acontecimentos
ficam em `wiki_eventos.js`, que acrescenta ao `window.WIKI` de `wiki.js`; os dois carregam no guia
e nos cards. Detalhe que não deu para garantir sai do texto em vez de ficar com ressalva.

## D-017. Os mapas do guia usam as fan arts dos cards, com pinos

23/11/2026. Ele pediu uma seção com um grande mapa, boas legendas e marcação, da criação à Terceira
Era, interativa. O M5 do [[PLANO]] previa Beleriand e Númenor em SVG desenhado aqui, mas mapa
desenhado por mim não agradou antes. A seção `#mapas` usa as fan arts de mapa que já estão em
`cards/arte/`, com crédito, e põe por cima pinos em porcentagem, lidos numa grade de 5% e 2%.
São oito vistas em `mapas.js`. A Segunda e a Terceira Era usam a mesma imagem de Helm1892 com
camadas diferentes de lugares. Cada lugar tem categoria e, quando cabe, anos de começo e fim, para
o controle de ano mostrar o que existia em cada momento. Consequência: a resolução das imagens,
perto de 1.000 px de largura, limita o zoom, que vai até cerca de duas vezes a largura natural.
Supersede o M5.

## D-018. Páginas de lugar e ligação pelo nome

23/11/2026. Ele pediu páginas wiki para as principais cidades e que pessoas, lugares, cards e mapas
ficassem todos ligados. As páginas de lugar ficam em `wiki_lugares.js`, com `tipo:"lugar"`, no
mesmo `window.WIKI`. A ligação é feita pelo nome. O `t` e os `nomes` de uma página de lugar ligam
ao mesmo tempo os pinos dos mapas que têm esse nome, os links automáticos do texto do guia
(`linkify`) e o verbete do glossário dos cards. Por isso um nome só pode estar em uma página, e o
`check.js` acusa repetição. Consequências: «Gondolin» saiu dos nomes da página do evento Queda de
Gondolin e foi para a cidade; «Lórien» fica nos nomes de Lothlórien para os pinos, mas não vira link
no texto, porque também é o jardim de Irmo. Um mapa pode ter `lugar`, a página que vale para os
pinos dele sem página própria (Númenor).

## D-019. Toda pessoa e todo lugar têm página, automática até ser escrita

23/11/2026. Ele disse que faltavam páginas de muitas pessoas e lugares. Escrever todas à mão leva várias
sessões. `wiki_auto.js` monta, no guia, nos cards e no `check.js`, uma página curta para cada ficha sem
página escrita e para cada lugar dos mapas e do Lore sem página escrita, com o que o projeto já tem
(resumo, fatos, destino, descrições dos mapas, cards, eventos). A página automática diz que o texto longo
ainda não foi escrito e aparece em lista compacta em `#paginas`. Página escrita sempre ganha: basta
escrever a página com a mesma ficha, ou com o nome do lugar em `t` ou `nomes`, que a automática some.
Ficam de fora os pinos dos mapas da forma do mundo e de Arda antiga, que não são lugares para página.

## D-020. Publicação no GitHub: repositório separado, gerado por script

30/11/2026. Ele pediu para subir o projeto. Decisões dele: repositório público com GitHub Pages, fan art
publicada com crédito (confirma a D-003 e fecha o E1), notas de trabalho numa pasta `docs/`. Como o
`CLAUDE.md` e os arquivos de estado precisam ficar na raiz da vault, o repositório não é esta pasta. É
`Documents/cronica-dias-antigos`, fora da vault, montado por `tools/exportar.py`, que copia o site e as
ferramentas, põe as notas em `docs/`, gera `CREDITOS.md` a partir de `creditos.json` e escreve `.nojekyll` e
`.gitattributes`. O README de lá vem de `publicar/README.md`. Commits usam o e-mail anônimo do GitHub
(`51410027+fabrizioloes@users.noreply.github.com`), não o pessoal. O repositório vai sem licença, porque ele não
escolheu uma; sem licença, os direitos ficam todos reservados.

