# Projeto: Crônica dos Dias Antigos

Este arquivo serve para retomar o contexto. Ele guarda o porquê e as decisões fechadas, e muda pouco.
O detalhe técnico (esquemas, rotas, arquivos) está no [[CLAUDE]] da pasta. A lista de trabalho está no
[[PLANO]], as escolhas reutilizáveis em [[DECISOES]] e o registro datado em `sessoes/`.

Entrou na vault em 18/11/2026, vindo de `Downloads/cronica-dias-antigos.zip`. O projeto foi
começado antes disso, em outra sessão, e a data de início não está registrada.

---

## O que é

Um guia interativo, em português do Brasil, sobre o legendário de Tolkien, com foco na Primeira e
na Segunda Era. É uma página estática, sem build e sem dependências. O `index.html` traz o layout e
toda a lógica, e os dados ficam em sete arquivos `.js` separados.

O que a página tem hoje, contado pelo `node tools/check.js` em 20/11/2026:

| Seção | Conteúdo |
|---|---|
| Personagens | 116 fichas |
| Páginas wiki | 236 escritas, uma para cada ficha (116), para cada lugar dos mapas e do Lore (111) e 9 acontecimentos, 65.352 palavras, em 23/11/2026 |
| Mapas | 8 vistas e 142 lugares em `#mapas`, sobre as fan arts dos cards (D-017), aprovados por ele |
| Linha do tempo | 231 eventos, das Eras antes do Sol à Terceira Era |
| Genealogia | 7 árvores |
| Biblioteca | 22 livros, 9.977 palavras, inclusive os 12 volumes da HoMe |
| Lendas | 14 lendas recontadas, 5.997 palavras |
| Lore | Valar, Maiar, lugares, artefatos, batalhas, conceitos, reis de Númenor, fontes |
| Modo memória | Cartões em quatro tipos (quem, quando, destino, artefato), sorteio simples e sem histórico |

## Para quem e para quê

Antes de tudo é para o estudo dele. Mais adiante a ideia é mostrar para outras pessoas e publicar no
GitHub. Ele quer que o projeto cresça muito, com bem mais conteúdo, um visual ambicioso e temático e
um grande resumo da história (18/11/2026).

Em 20/11/2026 ele disse o objetivo de fundo. Além de juntar um grande material da Terra-média, o
projeto serve para ele treinar a criação de produtos e peças digitais. A primeira entrega é a Crônica
em cards, milestone C do [[PLANO]], com visual que não pareça genérico de IA, fan art, citações,
música e símbolos, e que possa virar vídeo.

## Regras que não se reabrem

- **Nunca transcrever passagens dos livros.** Tudo é recontado com palavras próprias. Nos cards,
  cada um leva uma ou duas citações reais de até cerca de trinta palavras, com tradução, original e
  capítulo, e só entra trecho conferido em fonte externa, nunca de memória (D-013). Passagem longa
  fica no livro, e o card diz onde ler (D-008).
- **O Silmarillion publicado é o cânone.** Quando os textos tardios divergem, a variante vai para
  `var` (personagem), `v` (árvore) ou para as notas do livro, e não substitui o texto principal.
- **Datas da Primeira Era** pelos Anais Cinzentos e pelo Conto dos Anos (HoMe 11), com `c.` quando
  aproximadas. **Segunda Era** pelo Apêndice B e pelos Contos Inacabados.
- **Página estática, sem build.** Abrir o `index.html` no navegador tem que bastar.
- **Papel queimado no guia e nos cards**, o mesmo papel e a mesma tipografia nos dois, sem marca de
  interface (D-009, D-011). O tema escuro de antes saiu em 20/11/2026.
- **Rodar `node tools/check.js` depois de qualquer edição de dados.** Ele pega id de personagem
  citado que não existe e id duplicado.

## Perguntas em aberto

- Quando publicar. O destino está decidido, que é o GitHub (ver D-002), mas a data não.
- Se o visual novo cabe numa página sem build ou se pede outra arquitetura. Decidir no milestone do
  visual, antes de escrever código.

---

## Armadilhas conhecidas

- **Página wiki ligando o próprio nome.** `linkify()` transforma o primeiro nome conhecido em
  botão, e a página de Fëanor abria com «Fëanor» como botão, o que também matava a capitular. A
  página chama `linkify(t, [id])` para pular o próprio id. Texto fora de `.prose` precisa de CSS
  próprio para `.lk`, senão o botão aparece cru.
- **Citação fora de assunto na página wiki.** As citações vêm dos cards listados em `cards`, e um
  card de elenco traz trechos sobre outra pessoa (a Casa de Finwë trazia Galadriel na página de
  Fëanor). A página filtra pelos nomes da pessoa e só cai para todas quando sobram menos de duas.
- **Heredoc do Bash com JS dentro quebra.** Crase e aspas do código derrubaram o `python - <<EOF`.
  Para mudar `index.html` com trechos longos, escrever o script Python num arquivo e rodar.
- **`?abre=<id>` dos cards não abre verbete sem `a.gl` na página atual.** Para testar o verbete no
  headless, usar `?estatico&indice&e=<id>`.

- **Nome ambíguo vira link errado.** O `linkify()` transforma em botão a primeira ocorrência de cada
  nome conhecido. Míriel pode ser a mãe de Fëanor ou Tar-Míriel, e Nimloth pode ser a rainha ou a
  Árvore Branca. Ao criar personagem com nome repetido, pôr o nome no `SKIP` do `index.html`.
- **A ordem dos `<script>` no fim do `index.html` importa.** Os dados carregam antes do script
  principal. Arquivo de dados novo entra antes dele.
- **Strings JS com aspas duplas**, e aspas internas como « ». Aspa dupla solta dentro do texto
  quebra o arquivo inteiro.
- **Arte clara some no fundo escuro.** Aquarela de fundo branco, como a das Árvores, fica lavada na
  vista larga. O campo `filtro` do card escurece a imagem.
- **Página da direita que não cabe.** O texto do card padrão se ajusta sozinho à altura da página
  (cresce até 22% ou encolhe até 20%). Card com texto muito maior que isso estoura mesmo assim.
- **Nome repetido entre fontes do glossário.** Dois verbetes com o mesmo nome viram um só. O
  primeiro a reclamar um apelido fica com o link, na ordem glossário dos cards, fichas, lore.
- **Multiply dentro de algo que esmaece.** `mix-blend-mode` não mistura com o papel enquanto um
  ancestral tem opacidade abaixo de 1 ou filtro, e a imagem aparece clara e muda de tom no fim da
  entrada. Por isso o papel vai por cima da imagem, dentro dela (`.impresso::after`, `.papel-sobre`),
  e o texto não usa multiply. Corrigido em 20/11/2026.
- **Captura em branco no headless.** Com `--virtual-time-budget` longo e sem `?estatico`, o Chrome
  headless às vezes fotografa a página sem o card, embora ele esteja lá. Para conferir layout, use
  `?estatico`.
- **Testar sem clicar.** `?estatico` tira as animações, `?abre=<id>` abre um verbete e
  `?indice&e=<id>` abre o índice seguindo alguém. Servem para o Chrome headless.
- **Fontes abertas para conferir fatos.** Em 23/11/2026 o Tolkien Gateway deu 403 também para o WebFetch, e o
  Fandom (lotr.fandom.com) deu 402. A Wikipédia em inglês responde, mas não tem página para figuras menores
  (Erendis, Nerdanel, Gwindor, Mablung, Tar-Palantír e outras dão 404). Para essas, o caminho que funciona é o
  navegador real dele (Claude in Chrome), que abre o Tolkien Gateway sem bloqueio. Usado em 24/11/2026, com
  permissão dele. `find` com uma pergunta precisa poupa texto em página longa.
- **Sites de arte com Cloudflare.** Tolkien Gateway e ArtStation devolvem a página de desafio para
  curl. O DeviantArt funciona pelo oEmbed.
- **Id de rota só com letras, dígitos e hífens.** Vale para `#livro-<id>` e `#lenda-<id>`, como manda
  o [[CLAUDE]] da pasta. Os ids atuais não usam acento, e o mais seguro é manter assim.
- **`baixar-arte.js` não sobrescreve.** Se o slug já tem imagem em `cards/arte/`, o script só
  atualiza o crédito e a imagem antiga fica. Para trocar a arte, apague o `.jpg` antes.
- **Goodreads e LitCharts bloqueiam rajadas.** Depois de alguns pedidos seguidos, os dois devolvem
  202 com página vazia, e a busca parece não ter resultado. Para citação, o Wikiquote tem API aberta
  (`en.wikiquote.org/w/api.php?action=parse&page=...&prop=wikitext`), separada por capítulo.
- **Chaves numéricas de objeto vêm primeiro.** `Object.entries(ERAS)` devolve "1", "2", "3" antes de
  "A", e os filtros mostravam a Primeira Era antes de Antes do Sol. Use ordem explícita.
- **`\n` dentro de script Python em heredoc vira quebra de linha de verdade.** Ao gerar JS com
  `python - <<'EOF'`, uma string Python comum com `\n` grava uma quebra real dentro da string JS e
  o arquivo para de carregar. Aconteceu no `check.js` em 23/11. Escrever o script em arquivo e usar
  string raw, ou corrigir depois com o Edit.
- **O artifact antigo não é o projeto.** O link `claude.ai/artifact/SY57zBhDZW9nRdkFBg8UKq` guarda a
  versão do zip de 18/11, com tema escuro, sem cards e sem wiki. Ele abriu esse link em 23/11 achando
  que era o projeto atual. A versão de verdade só existe em disco, nesta pasta.
- **A conferência de datas do `check.js` só lê ano único.** Ela compara cards com `data` no formato
  `P.E. 472`, `S.E.` ou `T.E.`. Datas em texto livre, como «Anos das Árvores» ou «P.E. 20 a 66»,
  ficam de fora e precisam ser conferidas à mão.
- **Para ver no celular, use `node tools/print-celular.js <url> <saida.png> [altura]`.** Ele emula um celular de
  390x844 pelo protocolo de depuração do Chrome e mostra erros de JS; `EVAL="..."` avalia uma expressão na página.
  O Chrome sem interface comum não desce abaixo de uns 500 px.
- **Elemento largo e absoluto alarga a página no celular.** O palco de 1920 px dos cards com `position:absolute` fez o
  navegador do celular tratar a página como 1.560 px, e o card ficava fora da tela, tudo preto. Com `position:fixed`
  ele não conta na largura.
- **Fundo atrás de pseudo-elemento fixo.** Com `z-index:-1`, o `::before` fixo fica atrás do fundo do `body`. No
  modo leitura dos cards o `body` é transparente por isso.
- **Textura de papel repetida mostra a borda queimada como faixas.** Em coluna longa, o papel vai numa camada fixa
  do tamanho da tela, não repetido ao longo da página.
- **Um nome, uma página.** O nome de uma página de lugar liga pinos, links do texto e glossário dos cards
  (D-018). Nome repetido entre páginas faz um deles ganhar em silêncio; o `check.js` acusa.
- **`?abre=` e `?indice&e=` dos cards usam o id do verbete**, que tem prefixo pela fonte: `g-` glossário dos
  cards, `c-` ficha, `l-` lugar do lore, `v-` Vala. Gondolin é `l-gondolin`.
- **`wiki_auto.js` tem que carregar por último**, depois de todos os `wiki*.js` e de `mapas.js`, no guia, nos
  cards e no `check.js`. Carregado antes, ele cria página automática para quem já tem página escrita.
- **Página nova pode contradizer citação conferida do card.** A página de Maeglin dizia que o nome veio de Gondolin;
  a citação do card, conferida nos livros, diz que foi Eöl. A citação ganha. Ao revisar uma página, ler também as
  citações que aparecem nela.
- **Expansão vai em `wiki_mais.js`, pelo id.** Se o id não existir, o `check.js` acusa.
- **Nome de personagem dentro de texto vira link para a ficha**, mesmo quando é outra coisa com o mesmo nome. A
  árvore Celeborn de Tol Eressëa virou link para o marido de Galadriel. Nome ambíguo assim, ou sai do texto, ou
  vai para o `SKIP` do `index.html`.
- **O repositório não é esta pasta.** Editar `Documents/cronica-dias-antigos` direto se perde na próxima
  exportação, porque `exportar.py` apaga tudo lá menos o `.git`. Edite na vault e exporte.
- **Digitar no GitHub pelo Chrome pode perder letra.** A descrição do repositório saiu com «tlas» em vez de
  «atlas». Conferir o que foi digitado antes de salvar, ou preencher com `form_input`.
- **Card novo de mapa precisa de pinos à mão.** Os pinos são em porcentagem da imagem. Sobrepor uma
  grade de 10% ao mapa e ler as posições antes de escrever.

---

## RETOMAR AQUI

O projeto está publicado em https://fabrizioloes.github.io/cronica-dias-antigos/ (repositório
`fabrizioloes/cronica-dias-antigos`, D-020). Para atualizar o site depois de mexer aqui na vault:

```bash
python tools/exportar.py            # remonta Documents/cronica-dias-antigos
cd ../../cronica-dias-antigos       # a partir desta pasta
git add -A && git commit -m "..." && git push
```

O push usa a credencial que o Windows guarda para `fabrizioloes`. Criar repositório ou mexer em configuração
do GitHub pede o Chrome logado, e o login é dele.

Abra com o atalho `tolkien` no PowerShell. Toda ficha e todo lugar já têm página escrita
(W7). O próximo passo é ele ler e apontar erro de conteúdo, porque as páginas foram escritas de memória e
revisadas fato por fato, sem conferir trecho a trecho nos livros. Depois, alongar as curtas (W8). Pessoa nova vai em
`wiki_pessoas2.js`, lugar novo em `wiki_lugares.js`; se faltar, `wiki_auto.js` cria a automática. Os mapas ele já aprovou. Depois volta a frente do milestone W do [[PLANO]], as páginas
wiki do guia. São 33: as treze de 20/11 e vinte pessoas novas de 23/11, todas em `wiki.js` (pessoas)
e `wiki_eventos.js` (acontecimentos). Formato aprovado por ele em 23/11.

Próximo passo. Ele lê as vinte páginas novas em `index.html#paginas` e aponta erro de conteúdo. Elas
foram escritas de memória e revisadas uma a uma, mas não conferidas trecho a trecho nos livros. Depois
disso, decidir com ele uma de duas coisas. Alongar as páginas mais curtas, porque as do lote 2 têm de
680 a 1.300 palavras (Varda, Círdan, Ulmo e Gil-galad são as menores) e as do lote 1 de 1.400 a 2.000,
contra 1.900 a 2.400 do primeiro lote de 20/11. Ou seguir com o lote 3 de pessoas, pela ordem de
aparição nos cards: Aulë, Yavanna, Finarfin, Bilbo, Glaurung, Oromë, Beleg, Celeborn, Celebrimbor,
Elendil. Eventos que ainda não têm página: Despertar dos Elfos, Fratricídio, Beren e Lúthien, Queda de
Nargothrond, Ruína de Doriath.

Para escrever uma página nova, o fragmento vai num arquivo `.js` à parte e entra no fim de `wiki.js`
antes do `];` final. Depois, `node tools/check.js`, que agora confere ficha, personagens, cards,
eventos e arte de cada página, nomes repetidos, e avisa quando a data de um card não bate com os
eventos ligados a ele. Para conferir visual sem animação, use `?estatico` no endereço.
