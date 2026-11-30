// Cards da Crônica em três livros: da Música ao começo de A Sociedade do Anel (T.E. 3001).
//
// Regras de texto (D-004 e D-008):
//   ep    epígrafe escrita aqui, no registro de Tolkien. Nunca paráfrase de frase real.
//   cits  citações reais, uma ou duas por card, até cerca de trinta palavras (D-013), com o
//         original e a fonte. Só entra citação conferida em fonte.
//   ler   onde ler a passagem no livro. É a resposta para quem quer o texto longo.
//
// Tipos de card:
//   (padrão) ilustração e texto. Campos: t, sub, data, luz, ep, cits, ler, p[], fatos[[termo,
//            texto]], el, arte, foco, galeria[slugs]
//   elenco   retratos lado a lado. Campos: t, ep, cits, intro, figuras[{n, t, arte, d, foco}]
//   mapa     mapa com pinos e legenda. Campos: t, intro, mapa, pinos[{x, y, n, d}] (x e y em %)
//   livro    página que abre um livro. Campos: livro, t, sub, ep, cits, arte (opcional)
// luz: trevas | lampadas | arvores | escurecimento | sol

window.CAPITULOS = [
  {n: "I",   ext: "primeiro", t: "Ainulindalë",           musica: "echoes-of-time", livro: "Livro primeiro, Os Dias Antigos"},
  {n: "II",  ext: "segundo",  t: "O Tempo das Lâmpadas",  musica: "echoes-of-time"},
  {n: "III", ext: "terceiro", t: "Valinor e as Árvores",  musica: "moonlight-hall"},
  {n: "IV",  ext: "quarto",   t: "Os Primogênitos",       musica: "moonlight-hall"},
  {n: "V",   ext: "quinto",   t: "Os Silmarils",          musica: "crusade"},
  {n: "VI",  ext: "sexto",    t: "O Sol e a Lua",         musica: "crusade"},
  {n: "VII", ext: "sétimo",   t: "A Ruína de Beleriand",  musica: "five-armies"},
  {n: "VIII", ext: "oitavo",  t: "A Terra do Dom",        musica: "moonlight-hall", livro: "Livro segundo, A Segunda Era"},
  {n: "IX",  ext: "nono",     t: "Os Anéis de Poder",     musica: "echoes-of-time"},
  {n: "X",   ext: "décimo",   t: "A Queda de Númenor",    musica: "crusade"},
  {n: "XI",  ext: "décimo primeiro", t: "A Última Aliança", musica: "five-armies"},
  {n: "XII", ext: "décimo segundo",  t: "Os Reinos no Exílio", musica: "moonlight-hall", livro: "Livro terceiro, A Terceira Era"},
  {n: "XIII", ext: "décimo terceiro", t: "A Sombra que Volta", musica: "crusade"},
  {n: "XIV", ext: "décimo quarto",   t: "O Hobbit e o Anel",  musica: "echoes-of-time"}
];

window.LUZES = {trevas: "no tempo das Trevas", lampadas: "à luz das Lâmpadas", arvores: "à luz das Árvores",
  escurecimento: "no Escurecimento", sol: "sob o Sol e a Lua"};

window.MUSICA = {
  "echoes-of-time": {t: "Echoes of Time", a: "Kevin MacLeod"},
  "moonlight-hall": {t: "Moonlight Hall", a: "Kevin MacLeod"},
  "crusade":        {t: "Crusade",        a: "Kevin MacLeod"},
  "five-armies":    {t: "Five Armies",    a: "Kevin MacLeod"}
};

window.CARDS = [
  /* ================= I. AINULINDALË ================= */
  {
    id: "livro-primeiro", tipo: "livro", cap: 0, luz: "trevas", data: "Antes do Tempo",
    livro: "Livro primeiro", t: "Os Dias Antigos", sub: "da Música dos Ainur ao fim da Primeira Era",
    ep: {txt: "Antes que houvesse sol, havia canto; e antes que houvesse canto, havia o Único, que pensou o mundo e quis que ele fosse."},
    cits: [{txt: "Entre as histórias de tristeza e de ruína que nos chegaram da escuridão daqueles dias, há algumas em que, no meio do choro, há alegria, e sob a sombra da morte, uma luz que dura.", orig: "Among the tales of sorrow and of ruin that came down to us from the darkness of those days there are yet some in which amid weeping there is joy and under the shadow of death light that endures.", fonte: "O Silmarillion, cap. 19, De Beren e Lúthien"}],
    arte: "ainur-kip"
  },
  {
    id: "musica-dos-ainur", cap: 0, luz: "trevas", data: "Antes do Tempo",
    t: "A Música dos Ainur",
    ep: {txt: "No princípio era o silêncio, e no silêncio habitava o Único; e dele brotou o canto, antes que houvesse no mundo ouvidos para o ouvir."},
    cits: [{txt: "Havia Eru, o Único, que em Arda é chamado Ilúvatar; e ele fez primeiro os Ainur, os Sagrados, que eram a descendência do seu pensamento, e eles estavam com ele antes que qualquer outra coisa fosse feita.", orig: "There was Eru, the One, who in Arda is called Ilúvatar; and he made first the Ainur, the Holy Ones, that were the offspring of his thought, and they were with him before aught else was made.", fonte: "O Silmarillion, Ainulindalë"},
      {txt: "Ergueu-se um som de melodias que se entrelaçavam sem fim, tecidas em harmonia, que passavam além do ouvido, às profundezas e às alturas.", orig: "a sound arose of endless interchanging melodies woven in harmony that passed beyond hearing into the depths and into the heights", fonte: "O Silmarillion, Ainulindalë"}],
    ler: "O Silmarillion, Ainulindalë, o começo",
    p: [
      "Antes de existir mundo, havia apenas Eru. Do seu pensamento nasceram os Ainur, os Sagrados, e eles estavam com ele antes que qualquer outra coisa fosse feita. Eru morava nos Salões Atemporais, e ali ensinou a cada Ainu um trecho de música.",
      "Por muito tempo os Ainur cantaram sozinhos ou em pequenos grupos, enquanto os outros escutavam. Cada um entendia só a parte da mente de Ilúvatar de onde tinha vindo, e por isso o entendimento entre eles crescia devagar. Ouvindo uns aos outros, chegaram mais perto da harmonia.",
      "Então Eru reuniu todos e propôs um tema grandioso, maior do que qualquer coisa que já tinha mostrado. Pediu que o desenvolvessem juntos, cada um com seus próprios pensamentos e recursos, para que ele se sentasse, escutasse e se alegrasse."
    ],
    fatos: [
      ["Ainur", "Os primeiros seres, feitos do pensamento de Eru. Os que depois desceram ao mundo são os Valar e os Maiar."],
      ["Salões Atemporais", "A morada de Eru, fora do tempo e fora do mundo que ainda não existia."],
      ["A Chama Imperecível", "O fogo secreto da criação. Só Eru o possui, e nenhum Ainu pode achá-lo, por mais que procure no Vazio."]
    ],
    el: {w: "Ainulindalë", lang: "quenya", g: "a Música dos Ainur", d: "ainu, espírito sagrado; lindalë, música"},
    arte: "ainur-kip", foco: "50% 35%", galeria: ["ainur-alys", "ainur-breath"]
  },
  {
    id: "discordia", cap: 0, luz: "trevas", data: "Antes do Tempo",
    t: "A Discórdia de Melkor",
    ep: {txt: "Grande foi o tumulto daquela hora, e as vozes se ergueram umas contra as outras como ondas que não acham praia; mas sob todas corria, fundo e sem cansaço, o tema que não se dobra."},
    cits: [{txt: "E tu, Melkor, verás que nenhum tema pode ser tocado que não tenha em mim a sua fonte última, nem pode alguém alterar a música a meu despeito.", orig: "And thou, Melkor, shalt see that no theme may be played that hath not its uttermost source in me, nor can any alter the music in my despite.", fonte: "O Silmarillion, Ainulindalë, palavras de Ilúvatar"},
      {txt: "Havia duas músicas avançando ao mesmo tempo diante do trono de Ilúvatar, e elas estavam em total desacordo.", orig: "there were two musics progressing at one time before the seat of Ilúvatar, and they were utterly at variance.", fonte: "O Silmarillion, Ainulindalë"}],
    ler: "O Silmarillion, Ainulindalë",
    p: [
      "A Grande Música começou e encheu o Vazio. Mas Melkor, o mais poderoso dos Ainur, tinha andado sozinho pelo Vazio atrás da Chama Imperecível, e de lá trouxe pensamentos que não eram de Eru. Quis aumentar o poder e a glória da sua parte e teceu na música notas que não estavam no tema.",
      "A discórdia se espalhou. Alguns Ainur afinaram a sua música pela dele, e a melodia em volta se desfez num mar de som agitado. Ilúvatar se levantou e, sorrindo, ergueu um segundo tema. A discórdia de Melkor cresceu e lutou com ele. Na terceira vez Eru não sorria. Ergueu um tema novo, suave e triste, que nem a fúria de Melkor conseguiu abafar.",
      "Por fim Ilúvatar encerrou tudo num único acorde, mais profundo que o firmamento. Depois disse que Melkor veria que toda a sua discórdia, no fim, só serviria a coisas mais belas que ele mesmo não tinha imaginado."
    ],
    fatos: [
      ["Três temas", "O primeiro foi corrompido por Melkor. O segundo resistiu e foi abafado. O terceiro trouxe os Filhos de Ilúvatar."],
      ["Os Filhos", "Elfos e Homens nasceram do terceiro tema, que nenhum Ainu ajudou a compor. Por isso os Valar os amam e não os entendem por inteiro."],
      ["A lição de Eru", "A ruína que Melkor planta acaba servindo à obra maior. É uma ideia que atravessa toda a história."]
    ],
    el: {w: "Melkor", lang: "quenya", g: "aquele que se ergue em poder", d: "nome que os Eldar deixaram de usar depois da queda"},
    arte: "discordia-kul", foco: "50% 50%", galeria: ["turbulencia-kul", "ultimo-acorde-kul"]
  },
  {
    id: "visao-e-ea", cap: 0, luz: "trevas", data: "Antes do Tempo",
    t: "A Visão e Eä",
    ep: {txt: "E viram os Ainur uma luz no meio do escuro, como flor que se abre numa noite sem estrelas; e souberam que aquilo que fora apenas canto agora era."},
    cits: [{txt: "Eä! Que estas coisas sejam!", orig: "Eä! Let these things Be!", fonte: "O Silmarillion, Ainulindalë, a palavra de Ilúvatar"},
      {txt: "Ilúvatar tornou visível o canto dos Ainur, e eles o contemplaram como uma luz na escuridão.", orig: "Ilúvatar made visible the song of the Ainur, and they beheld it as a light in the darkness.", fonte: "O Silmarillion, Valaquenta"}],
    ler: "O Silmarillion, Ainulindalë, a Visão",
    p: [
      "Ilúvatar levou os Ainur ao Vazio e mostrou o que tinham cantado. Diante deles surgiu um mundo, um globo no meio do nada, sustentado mas não feito dele. Enquanto olhavam, o mundo começou a desdobrar a sua história, e os Ainur viram nela a vinda dos Filhos de Ilúvatar.",
      "A visão foi tirada antes do fim. Os Ainur ficaram inquietos, porque tinham se apaixonado pelo que viram. Então Eru disse uma única palavra, Eä, e enviou ao coração do mundo a Chama Imperecível. O mundo deixou de ser visão e passou a existir.",
      "Alguns Ainur ficaram com Ilúvatar fora do mundo. Outros, entre eles muitos dos maiores e mais belos, pediram para descer. Eru permitiu, com uma condição. Ficariam presos ao mundo até que ele terminasse, e o seu poder estaria dentro dele."
    ],
    fatos: [
      ["Eä", "O Universo, o Mundo que É. A palavra de Ilúvatar que o fez existir virou o seu nome."],
      ["Valar e Maiar", "Os maiores dos que desceram são os Valar, os Poderes. Os menores, que os servem, são os Maiar."],
      ["Arda", "O Reino, nome da Terra dentro de Eä. É ali que a história inteira acontece."]
    ],
    el: {w: "Eä", lang: "quenya", g: "que seja; o que é", d: "a palavra de criação de Eru, e o nome do Universo"},
    arte: "ea-firstring", foco: "50% 40%", galeria: ["ainur-lonewolf", "ainur-vesp"]
  },
  {
    id: "formacao-de-arda", cap: 0, luz: "trevas", data: "As eras sem medida",
    t: "Os Ainur Descem a Arda",
    ep: {txt: "Longos foram os trabalhos dos Poderes nos campos sem nome, e ninguém os contou; pois não havia ainda anos, nem quem os medisse."},
    cits: [{txt: "Na verdade, a Água ficou agora mais bela do que o meu coração imaginava.", orig: "Truly, Water is become now fairer than my heart imagined", fonte: "O Silmarillion, Ainulindalë, palavras de Ulmo"},
      {txt: "Diz-se entre os Eldar que na água vive ainda o eco da Música dos Ainur, mais do que em qualquer outra substância desta Terra.", orig: "it is said by the Eldar that in water there lives yet the echo of the Music of the Ainur more than in any substance else that is in this Earth", fonte: "O Silmarillion, Ainulindalë"}],
    ler: "O Silmarillion, Ainulindalë, o fim",
    p: [
      "Os Valar entraram em Eä e se espantaram. Nada do que tinham visto estava feito. O mundo estava no começo, informe, e era preciso realizá-lo. Assim começaram trabalhos imensos, por eras sem medida, nas profundezas do espaço.",
      "Cada um trabalhou no que tinha cantado. Ulmo cuidou das águas e Manwë dos ares e dos ventos. Aulë moldou a terra e as substâncias de que ela é feita. Ulmo e Manwë tinham sido aliados na Música, e Ulmo viu que nem o frio que Melkor trouxe impediu a beleza da neve e da geada.",
      "Melkor também desceu. Viu os Valar trabalhando e reclamou Arda para si. Manwë, que na mente de Ilúvatar era irmão de Melkor, convocou muitos espíritos para resistir. Melkor se retirou por um tempo, mas não desistiu do desejo de dominar."
    ],
    fatos: [
      ["Ulmo e Manwë", "Água e ar, aliados desde a Música. Juntos fazem a chuva, as nuvens e a neve."],
      ["Os Valar tomam forma", "Vestiram corpos como os dos Filhos que tinham visto, mas podem andar sem forma, invisíveis."],
      ["Arda maculada", "Tudo o que os Valar faziam Melkor estragava. Por isso o mundo nunca foi exatamente como foi cantado."]
    ],
    el: {w: "Arda", lang: "quenya", g: "o reino", d: "a Terra, o lugar que os Valar governam dentro de Eä"},
    arte: "tema-iluvatar-kul", foco: "50% 50%", galeria: ["ulmo-kul", "aule-kul"]
  },
  {
    id: "forma-do-mundo", cap: 0, luz: "trevas", tipo: "mapa", data: "A cosmologia antiga",
    t: "A Forma do Mundo",
    cits: [{txt: "Viram um Mundo novo tornado visível diante deles, e ele estava envolto em esfera no meio do Vazio, e era sustentado ali, mas não era dele.", orig: "they saw a new World made visible before them, and it was globed amid the Void, and it was sustained therein, but was not of it.", fonte: "O Silmarillion, Ainulindalë"}],
    intro: "No Ambarkanta, um texto de Tolkien dos anos 1930, o mundo é um disco cercado de mar e de camadas de ar, dentro das Muralhas do Mundo. O desenho mostra o mundo como ficou depois, já com o Sol e a Lua.",
    mapa: "mapa-ambarkanta-matej",
    ler: "A História da Terra-média, vol. 4, o Ambarkanta",
    pinos: [
      {x: 8, y: 14, n: "Ilurambar", d: "As Muralhas do Mundo, o limite de Eä. Além delas está o Vazio."},
      {x: 14, y: 30, n: "Vaiya", d: "O mar exterior que envolve tudo, por baixo e por cima. Ulmo mora nele."},
      {x: 52, y: 23, n: "Ilmen", d: "O ar puro e alto, onde Varda pôs as estrelas e por onde passam o Sol e a Lua."},
      {x: 60, y: 37, n: "Vista", d: "O ar que se respira, das nuvens e dos pássaros."},
      {x: 24, y: 52, n: "Taniquetil", d: "O monte mais alto de Arda, no oeste, morada de Manwë."},
      {x: 52, y: 62, n: "Arda", d: "A Terra, um disco de terras e mares no meio de tudo."}
    ]
  },
  {
    id: "valar", cap: 0, luz: "trevas", tipo: "elenco", data: "Os Poderes de Arda",
    t: "Os Senhores dos Valar",
    ep: {txt: "Estes são os Senhores do Oeste, a quem os Elfos chamaram Poderes; e os Homens lhes deram outros nomes, ao sabor do medo e da esperança."},
    cits: [{txt: "Os Senhores dos Valar são sete; e as Valier, as Rainhas dos Valar, também são sete.", orig: "The Lords of the Valar are seven; and the Valier, the Queens of the Valar, are seven also.", fonte: "O Silmarillion, Valaquenta"},
      {txt: "Os maiores desses espíritos os Elfos chamam de Valar, os Poderes de Arda, e os Homens muitas vezes os chamaram de deuses.", orig: "The Great among these spirits the Elves name the Valar, the Powers of Arda, and Men have often called them gods.", fonte: "O Silmarillion, Valaquenta"}],
    intro: "São catorze os Valar, sete senhores e sete rainhas. Oito deles são os Aratar, os Altos de Arda. Melkor não é mais contado entre eles.",
    figuras: [
      {n: "Manwë", t: "Senhor do Ar", arte: "manwe-kul", d: "Rei de Arda e o mais amado de Ilúvatar. Do alto do Taniquetil vê o mundo inteiro, e as águias são os seus olhos."},
      {n: "Ulmo", t: "Senhor das Águas", arte: "ulmo-kul", d: "Mora no Mar Exterior, sozinho. Fala por todas as águas e nunca abandona os Filhos, nem nos dias mais escuros."},
      {n: "Aulë", t: "O Ferreiro", arte: "aule-kul", d: "Senhor das pedras e dos metais. Ama fazer coisas, não possuí-las. Ensinou os Noldor e fez os Anões."},
      {n: "Oromë", t: "O Caçador", arte: "orome-kip", foco: "50% 30%", d: "Montado em Nahar, com a trompa Valaróma, caçava os monstros de Melkor nas florestas da Terra-média."},
      {n: "Mandos", t: "O Juiz", arte: "mandos-kul", d: "Námo guarda as Casas dos Mortos. Nada esquece e sabe tudo o que será, mas só fala quando Manwë manda."},
      {n: "Irmo", t: "Senhor dos Sonhos", arte: "irmo-kul", d: "Chamado Lórien, como os seus jardins. Senhor das visões e do descanso. Com Mandos forma os Fëanturi."},
      {n: "Tulkas", t: "O Valente", arte: "tulkas-kul", d: "Chegou por último, para a Primeira Guerra. Luta de mãos nuas, ri de tudo e não guarda rancor."}
    ]
  },
  {
    id: "valier", cap: 0, luz: "trevas", tipo: "elenco", data: "As Rainhas dos Valar",
    t: "As Valier",
    ep: {txt: "E não eram menores em poder as Rainhas dos Valar; e de todas, a mais reverenciada pelos Elfos foi a que acendeu as estrelas sobre as águas do despertar."},
    cits: [{txt: "Grande demais é a sua beleza para ser dita nas palavras dos Homens ou dos Elfos.", orig: "Too great is her beauty to be declared in the words of Men or of Elves", fonte: "O Silmarillion, Valaquenta, sobre Varda"},
      {txt: "Mais poderosa que Estë é Nienna, irmã dos Fëanturi; ela vive sozinha. Ela conhece a dor.", orig: "Mightier than Estë is Nienna, sister of the Fëanturi; she dwells alone. She is acquainted with grief", fonte: "O Silmarillion, Valaquenta"}],
    intro: "Varda é a que Melkor mais temeu, e Yavanna fez nascer tudo o que cresce. Nienna, a única sem companheiro, ensinou a piedade a quem a quis aprender.",
    figuras: [
      {n: "Varda", t: "Rainha das Estrelas", arte: "varda-lelia", d: "Elbereth para os Elfos. A luz de Ilúvatar ainda brilha no seu rosto. Do Taniquetil ouve todas as vozes."},
      {n: "Yavanna", t: "A que Dá Frutos", arte: "yavanna-lelia", d: "Kementári, Rainha da Terra. Ama tudo o que cresce, da semente à árvore mais alta. Cantou as Duas Árvores."},
      {n: "Nienna", t: "Senhora da Piedade", arte: "nienna-lelia", d: "Chora as feridas de Arda. Mora a oeste do Oeste, e a sua tristeza vira força e esperança."},
      {n: "Estë", t: "A Gentil", arte: "este-kul", d: "Cura o cansaço e as feridas. Dorme de dia numa ilha do lago Lórellin, nos jardins de Lórien."},
      {n: "Vairë", t: "A Tecelã", arte: "vaire-kul", d: "Tece em tapeçarias tudo o que já aconteceu no tempo. Os salões de Mandos estão cobertos delas."},
      {n: "Vána", t: "A Sempre-Jovem", arte: "vana-kul", d: "Irmã de Yavanna. Onde ela passa as flores se abrem e os pássaros cantam."},
      {n: "Nessa", t: "A Dançarina", arte: "nessa-kul", d: "Irmã de Oromë. Veloz como a corça, dança nos gramados de Valinor, que nunca murcham."}
    ]
  },
  {
    id: "melkor", cap: 0, luz: "trevas", data: "Desde a Música",
    t: "Melkor, o Primeiro Senhor do Escuro",
    ep: {txt: "Quis ter o que não lhe fora dado, e por isso perdeu o que tinha; e a sua sombra caiu longa sobre os dias, pois ainda na queda era grande."},
    cits: [{txt: "Do esplendor ele caiu, pela arrogância, ao desprezo por tudo, exceto por si mesmo, um espírito devastador e sem piedade.", orig: "From splendour he fell through arrogance to contempt for all things save himself, a spirit wasteful and pitiless.", fonte: "O Silmarillion, Valaquenta"},
      {txt: "Mas, estando sozinho, começara a conceber pensamentos próprios, diferentes dos de seus irmãos.", orig: "But being alone he had begun to conceive thoughts of his own unlike those of his brethren.", fonte: "O Silmarillion, Ainulindalë"}],
    ler: "O Silmarillion, Valaquenta, Dos Inimigos",
    p: [
      "Dos Ainur, Melkor recebeu os maiores dons de poder e conhecimento, e tinha parte nos dons de todos os seus irmãos. Muitas vezes andou sozinho pelo Vazio, ardendo de desejo por trazer coisas à existência por conta própria. Não achou a Chama, e foi nessa solidão que começou a pensar diferente de Eru.",
      "Em Arda desejou primeiro ser chamado de senhor. Depois quis dominar as vontades dos outros. Cobiçou a luz e, como não podia tê-la, desceu ao fogo e à escuridão, e a escuridão passou a ser a sua arma.",
      "Atraiu muitos Maiar para o seu serviço. Os mais terríveis foram os Valaraukar, os Balrogs, demônios de fogo e terror. O mais poderoso de todos foi Mairon, que o mundo conheceria como Sauron."
    ],
    fatos: [
      ["Morgoth", "O Inimigo Sombrio do Mundo. O nome foi dado por Fëanor, muito depois, quando Melkor roubou as Silmarils."],
      ["Poder espalhado", "Melkor pôs tanto de si na matéria de Arda que foi enfraquecendo. No fim era menor que no começo."],
      ["Os Balrogs", "Maiar corrompidos, de fogo e sombra. Gothmog era o seu senhor."]
    ],
    el: {w: "Morgoth", lang: "sindarin", g: "o inimigo sombrio", d: "mor, escuro; goth, inimigo"},
    arte: "melkor-kul", foco: "50% 50%", galeria: ["melkor-alys", "mairon-alys"]
  },
  {
    id: "maiar", cap: 0, luz: "trevas", tipo: "elenco", data: "Os espíritos que servem",
    t: "Os Maiar",
    ep: {txt: "Muitos eram os que serviam, e poucos os seus nomes chegaram às praias da Terra-média; mas desses poucos se fizeram canções que ainda se cantam."},
    cits: [{txt: "Com os Valar vieram outros espíritos cujo ser também começou antes do Mundo, da mesma ordem que os Valar, mas de grau menor.", orig: "With the Valar came other spirits whose being also began before the World, of the same order as the Valar but of less degree.", fonte: "O Silmarillion, Valaquenta"},
      {txt: "O mais sábio dos Maiar era Olórin.", orig: "Wisest of the Maiar was Olórin.", fonte: "O Silmarillion, Valaquenta"}],
    intro: "Junto com os Valar desceram outros espíritos do mesmo povo, porém de grau menor. São os Maiar, servidores e ajudantes dos Valar.",
    figuras: [
      {n: "Eönwë", t: "Arauto de Manwë", arte: "eonwe-sarka", d: "Porta-estandarte de Manwë e o maior em armas de Arda. No fim da Era levará a hoste dos Valar contra Morgoth."},
      {n: "Ossë e Uinen", t: "Vassalos de Ulmo", arte: "osse-uinen-kim", d: "Ossë ama as costas e as tempestades e chegou a seguir Melkor. Uinen acalma as ondas, e os marinheiros a invocam."},
      {n: "Melian", t: "A Maia dos rouxinóis", arte: "melian-aldanil", foco: "50% 30%", d: "Servia Vána e Estë em Lórien. Seu canto encantou Elwë na Terra-média, e ela se tornou rainha de Doriath."},
      {n: "Olórin", t: "O mais sábio", arte: "olorin-kul", d: "Aprendeu a piedade com Nienna. Muito depois andaria entre os Elfos e os Homens com o nome de Gandalf."},
      {n: "Arien e Tilion", t: "Sol e Lua", arte: "arien-tilion-mirach", d: "Arien, espírito de fogo, guiará o Sol. Tilion, caçador de arco de prata, guiará a Lua."},
      {n: "Mairon", t: "O Admirável", arte: "mairon-alys", d: "Servo de Aulë, mestre em ofícios. Melkor o seduziu, e ele virou Sauron, o seu tenente mais terrível."}
    ]
  },

  /* ================= II. O TEMPO DAS LÂMPADAS ================= */
  {
    id: "primeira-guerra", cap: 1, luz: "trevas", data: "Antes das Lâmpadas",
    t: "A Primeira Guerra",
    ep: {txt: "Então veio das alturas um riso como vento forte sobre o mar, e o Escuro fugiu diante dele; e por um tempo houve paz sobre a face de Arda."},
    cits: [{txt: "Tulkas, o Forte, cuja ira passa como um vento poderoso.", orig: "Tulkas the Strong, whose anger passes like a mighty wind", fonte: "O Silmarillion, cap. 1, Do Princípio dos Dias"}],
    ler: "O Silmarillion, cap. 1, Do Princípio dos Dias",
    p: [
      "Os Valar davam forma às terras e Melkor as desfazia. Eles cavavam vales e ele os enchia. Erguiam montanhas e ele as derrubava. Faziam mares e ele os espalhava. Nada podia ficar em paz ou crescer, porque tudo o que os Valar começavam Melkor estragava.",
      "Então Tulkas, o mais forte de todos, ouviu no reino distante que havia guerra em Arda e veio ajudar. Melkor fugiu da sua fúria e da sua gargalhada, abandonou Arda, e houve paz por muito tempo. Nessa paz a Terra tomou forma firme."
    ],
    fatos: [
      ["Tulkas", "O último Vala a descer. Veio só por causa da guerra, e ficou."],
      ["Uma Terra marcada", "A forma de Arda carrega as marcas dessa luta. Ela nunca foi tão simétrica quanto foi planejada."],
      ["A paz frágil", "Melkor não esqueceu Tulkas. Esperou, escondido nas trevas exteriores, o momento de voltar."]
    ],
    el: {w: "Astaldo", lang: "quenya", g: "o valente", d: "título de Tulkas entre os Valar"},
    arte: "guerra-fell", foco: "40% 50%", galeria: ["tulkas-dcuba", "tulkas-janka"]
  },
  {
    id: "lampadas", cap: 1, luz: "lampadas", data: "A Primavera de Arda",
    t: "As Lâmpadas e Almaren",
    ep: {txt: "Altas eram as Lâmpadas, mais altas que todo monte dos dias que vieram depois; e sob a sua luz a Terra esqueceu, por uma estação, que era jovem e frágil."},
    cits: [{txt: "Melkor começou a cavar e a erguer uma vasta fortaleza, fundo sob a Terra, debaixo de montanhas escuras onde os raios de Illuin eram frios e fracos.", orig: "Melkor began the delving and building of a vast fortress, deep under Earth, beneath dark mountains where the beams of Illuin were cold and dim.", fonte: "O Silmarillion, cap. 1, Do Princípio dos Dias"}],
    ler: "O Silmarillion, cap. 1, Do Princípio dos Dias",
    p: [
      "Para iluminar a Terra, Yavanna pediu luz e Aulë forjou duas lâmpadas imensas. Varda as encheu e Manwë as consagrou. Illuin foi posta no norte e Ormal no sul, cada uma sobre um pilar mais alto que qualquer montanha dos dias de depois.",
      "As sementes de Yavanna brotaram, e a Terra viveu a sua Primavera. No meio, onde as luzes se mesclavam, os Valar moraram na ilha de Almaren, num grande lago. Ali Tulkas casou com Nessa, e houve festa. Distraídos, os Valar não viram que Melkor tinha voltado e cavava, no extremo norte, a fortaleza de Utumno."
    ],
    fatos: [
      ["Illuin", "A lâmpada do norte, de luz azulada e prata."],
      ["Ormal", "A lâmpada do sul, de luz dourada."],
      ["Almaren", "A primeira morada dos Valar em Arda, no centro do mundo."],
      ["Utumno", "A primeira fortaleza de Melkor, sob as montanhas do norte, fora do alcance da luz."]
    ],
    el: {w: "Kementári", lang: "quenya", g: "rainha da terra", d: "kemen, terra; tári, rainha. Título de Yavanna, que pediu a luz"},
    arte: "lampadas-mathias", foco: "50% 50%", galeria: ["illuin-sarka", "ormal-andead", "lampada-gnome"]
  },
  {
    id: "queda-das-lampadas", cap: 1, luz: "escurecimento", data: "Fim da Primavera de Arda",
    t: "A Queda das Lâmpadas",
    ep: {txt: "E veio a ruína do Norte como fogo que corre sobre o capim seco; e as Lâmpadas caíram, e as águas se ergueram, e a Primavera de Arda findou numa só noite."},
    cits: [{txt: "Pois quem, dentre os vivos, desceu aos poços de Utumno, ou explorou a escuridão dos conselhos de Melkor?", orig: "For who of the living has descended into the pits of Utumno, or has explored the darkness of the counsels of Melkor?", fonte: "O Silmarillion, cap. 3, Da Vinda dos Elfos"}],
    ler: "O Silmarillion, cap. 1, Do Princípio dos Dias",
    p: [
      "Quando se sentiu pronto, Melkor saiu de Utumno com a sua guerra e derrubou Illuin e Ormal. Os pilares se partiram, as chamas das lâmpadas se derramaram pela Terra, e os mares se levantaram em tempestade. Almaren foi destruída.",
      "A forma de Arda ficou maculada para sempre. Onde as lâmpadas estavam nasceram os mares interiores de Helcar e Ringil. Os Valar mal conseguiram conter o tumulto, e não podiam vencer Melkor sem arriscar destruir a própria Terra.",
      "Então deixaram a Terra-média e foram para o oeste. Melkor ficou senhor do norte, e a escuridão cobriu tudo de novo. As plantas de Yavanna pararam de crescer, e começou o longo Sono de Yavanna."
    ],
    fatos: [
      ["Helcar e Ringil", "Os dois mares que nasceram no lugar das lâmpadas. Às margens de Helcar os Elfos vão despertar."],
      ["O Sono de Yavanna", "As eras em que a Terra-média ficou no escuro, com a vida parada e à espera."],
      ["Os Valar no oeste", "A retirada para Aman é a origem de Valinor, a Terra Abençoada."]
    ],
    el: {w: "Utumno", lang: "quenya", g: "a fortaleza de Melkor", d: "em sindarin, Udûn"},
    arte: "lampada-caida-gnome", foco: "50% 40%", galeria: ["utumno-monster"]
  },
  {
    id: "mapa-arda", cap: 1, luz: "escurecimento", tipo: "mapa", data: "Depois da queda das Lâmpadas",
    t: "Arda depois das Lâmpadas",
    cits: [{txt: "Ilúvatar escolheu um lugar para a morada deles nas Profundezas do Tempo e no meio das estrelas inumeráveis.", orig: "Ilúvatar chose a place for their habitation in the Deeps of Time and in the midst of the innumerable stars.", fonte: "O Silmarillion, Ainulindalë"}],
    intro: "Mapa à maneira do Ambarkanta, com o oeste à esquerda. Os mares de Helcar e Ringil marcam onde estavam as Lâmpadas. Os Valar já moram em Aman, do outro lado do Grande Mar.",
    mapa: "mapa-arda-sarka",
    ler: "A História da Terra-média, vol. 4, o Ambarkanta",
    pinos: [
      {x: 13, y: 43, n: "Aman", d: "A terra do extremo oeste, onde os Valar ergueram Valinor."},
      {x: 31, y: 30, n: "Belegaer", d: "O Grande Mar entre Aman e a Terra-média."},
      {x: 53, y: 13, n: "Montanhas de Ferro", d: "No extremo norte, sobre Utumno, a fortaleza de Melkor."},
      {x: 53, y: 36, n: "Helcar", d: "O mar que nasceu onde estava Illuin."},
      {x: 65, y: 34, n: "Cuiviénen", d: "A baía de Helcar onde os Elfos vão despertar."},
      {x: 54, y: 60, n: "Ringil", d: "O mar que nasceu onde estava Ormal."}
    ]
  },

  /* ================= III. VALINOR E AS ÁRVORES ================= */
  {
    id: "valinor", cap: 2, luz: "arvores", data: "Depois da queda das Lâmpadas",
    t: "Valinor, a Terra Abençoada",
    ep: {txt: "Além do Mar e além das montanhas que tocam as estrelas, ali os Poderes fizeram a sua morada e a chamaram Valinor; e nenhuma dor antiga a alcançava."},
    cits: [{txt: "Mas da bem-aventurança e da vida alegre há pouco a dizer, antes que acabem.", orig: "But of bliss and glad life there is little to be said, before it ends", fonte: "O Silmarillion, Quenta Silmarillion"}],
    ler: "O Silmarillion, cap. 1, Do Princípio dos Dias",
    p: [
      "Os Valar foram para Aman, a terra no extremo oeste, à beira do Mar Exterior. Para se proteger de Melkor ergueram as Pelóri, as montanhas mais altas da Terra. Atrás delas fizeram Valinor, cheia de jardins e salões, mais bela ainda que a Primavera de Arda.",
      "No pico do Taniquetil, o mais alto de todos, ficam os salões de Manwë e Varda. Na planície, os Valar construíram Valmar, a cidade dos muitos sinos, e diante do portão está o Máhanaxar, o Círculo do Juízo, onde se sentam em conselho."
    ],
    fatos: [
      ["Pelóri", "A cadeia de montanhas que cerca Valinor pelo leste, alta como um muro."],
      ["Taniquetil", "O pico mais alto da Terra. No topo fica Ilmarin, a morada de Manwë e Varda."],
      ["Valmar", "A cidade dos Valar, dos muitos sinos, na planície de Valinor."],
      ["Lórien e Mandos", "Os jardins de Irmo ao sul e os salões de Námo a oeste, perto do mar."]
    ],
    el: {w: "Valinor", lang: "quenya", g: "a terra dos Valar", d: "Vala; nórë, terra, povo"},
    arte: "taniquetil-jake", foco: "60% 50%", galeria: ["pelori-sarka", "valinor-gnome"]
  },
  {
    id: "mapa-aman", cap: 2, luz: "arvores", tipo: "mapa", data: "Os Anos das Árvores",
    t: "Aman, as Terras Imortais",
    cits: [{txt: "Em Tirion, sobre Túna, os Vanyar e os Noldor viveram muito tempo em companheirismo.", orig: "In Tirion upon Túna the Vanyar and the Noldor dwelt long in fellowship.", fonte: "O Silmarillion, cap. 5, De Eldamar"}],
    intro: "Valinor fica entre as Pelóri e o Mar Exterior. A única passagem pelas montanhas é o Calacirya, por onde a luz das Árvores escapava até Tol Eressëa.",
    mapa: "mapa-valinor-1",
    ler: "O Silmarillion, cap. 1 e cap. 5, De Eldamar",
    pinos: [
      {x: 45, y: 23, n: "As Duas Árvores", d: "Sobre Ezellohar, junto ao Círculo do Juízo."},
      {x: 70, y: 27, n: "Taniquetil", d: "O monte mais alto, com os salões de Manwë e Varda."},
      {x: 59, y: 35, n: "Valmar", d: "A cidade dos Valar, dos muitos sinos."},
      {x: 56, y: 40, n: "Calacirya", d: "A Passagem da Luz, único corte nas Pelóri. Ali os Elfos ergueram Tirion."},
      {x: 65, y: 46, n: "Tol Eressëa", d: "A Ilha Solitária, que Ulmo usou como balsa e depois ancorou na baía de Eldamar."},
      {x: 14, y: 55, n: "Salões de Mandos", d: "No oeste, à beira do mar, as Casas dos Mortos."},
      {x: 25, y: 61, n: "Jardins de Lórien", d: "Os jardins de Irmo e o lago Lórellin, onde Estë dorme."}
    ]
  },
  {
    id: "duas-arvores", cap: 2, luz: "arvores", data: "Primeiro dos Anos das Árvores",
    t: "As Duas Árvores",
    ep: {txt: "Uma era de prata e a outra de ouro, e quando as suas luzes se mesclavam havia silêncio em Valinor, como se a terra inteira escutasse."},
    cits: [{txt: "De todas as coisas que Yavanna fez, elas são as de maior renome.", orig: "Of all things which Yavanna made they have most renown", fonte: "O Silmarillion, cap. 1, Do Princípio dos Dias"},
      {txt: "Os orvalhos de Telperion e a chuva que caía de Laurelin, Varda os guardava em grandes tanques, como lagos brilhantes.", orig: "the dews of Telperion and the rain that fell from Laurelin Varda hoarded in great vats like shining lakes", fonte: "O Silmarillion, cap. 1, Do Princípio dos Dias"}],
    ler: "O Silmarillion, cap. 1, Do Princípio dos Dias",
    p: [
      "Diante do portão de Valmar, sobre o monte verde de Ezellohar, Yavanna cantou e Nienna regou a terra com lágrimas. Os Valar se sentaram em silêncio no Máhanaxar e ouviram o canto. Dali brotaram duas árvores.",
      "Telperion, a mais velha, tinha folhas verde-escuras com o avesso de prata e derramava um orvalho de luz branca, que Varda recolhia em grandes tanques. Laurelin brilhava em ouro, com flores que pareciam chamas. Cada uma crescia e minguava em sete horas, e na hora em que as duas se mesclavam a luz era de prata e ouro ao mesmo tempo.",
      "Assim começou a contagem dos dias de Valinor. A luz das Árvores ficava presa atrás das Pelóri. Na Terra-média continuava a noite, com as poucas estrelas que Varda tinha feito no princípio."
    ],
    fatos: [
      ["Ezellohar", "O monte verde, a Corotárië, onde as Árvores cresceram."],
      ["A Mescla das Luzes", "As horas em que uma minguava e a outra crescia, e a luz era dupla."],
      ["Os Anos das Árvores", "Cada ano das Árvores equivale a muitos anos do Sol. É a medida de tempo da época."]
    ],
    el: {w: "Telperion, Laurelin", lang: "quenya", g: "a de prata; a canção de ouro", d: "telpë, prata; laurë, luz dourada; lin, canção"},
    arte: "arvores-kul", foco: "50% 50%", galeria: ["arvores-sarka", "arvores-breath"]
  },
  {
    id: "aule-e-os-anoes", cap: 2, luz: "arvores", data: "Durante o Sono de Yavanna",
    t: "Aulë e os Anões",
    ep: {txt: "Não por orgulho os fez, mas por impaciência de amor; e Ilúvatar, que vê o coração, teve compaixão do ferreiro e da sua obra."},
    cits: [{txt: "Eu não desejei tal senhorio.", orig: "I did not desire such lordship", fonte: "O Silmarillion, cap. 2, De Aulë e Yavanna, resposta de Aulë a Ilúvatar"},
      {txt: "Aulë fez os Anões fortes para resistir. Por isso são duros como pedra, teimosos, firmes na amizade e na inimizade.", orig: "Aulë made the Dwarves strong to endure. Therefore they are stone-hard, stubborn, fast in friendship and in enmity", fonte: "O Silmarillion, cap. 2, De Aulë e Yavanna"}],
    ler: "O Silmarillion, cap. 2, De Aulë e Yavanna",
    p: [
      "Aulë não quis esperar a chegada dos Filhos de Ilúvatar. Num salão escondido sob as montanhas da Terra-média, fez os Sete Pais dos Anões, fortes, teimosos e feitos para resistir à sombra de Melkor. Ilúvatar soube e perguntou por que tinha feito aquilo, se não podia dar a eles vida própria.",
      "Aulë se arrependeu e ergueu o martelo para destruí-los. Os Anões se encolheram e pediram misericórdia, e nesse gesto Ilúvatar mostrou que já lhes tinha dado ser. Mas não permitiu que viessem antes dos Primogênitos. Os Sete Pais dormiriam na pedra até a hora certa.",
      "Yavanna temeu pelas florestas, que os Anões iriam cortar. Pediu proteção a Manwë, e Ilúvatar respondeu. Espíritos viriam morar nas árvores, os Pastores das Árvores, e as Águias de Manwë guardariam as montanhas."
    ],
    fatos: [
      ["Os Sete Pais", "Os primeiros Anões. Durin, o Imortal, é o mais velho e o mais famoso."],
      ["Os Filhos Adotivos", "Os Anões não fazem parte da Música original. Ilúvatar os adotou."],
      ["Os Ents", "Os Pastores das Árvores nasceram do pedido de Yavanna."]
    ],
    el: {w: "Khazâd", lang: "khuzdul", g: "os Anões", d: "o nome que eles dão a si mesmos, na língua que Aulë lhes ensinou"},
    arte: "aule-anoes-peet", foco: "50% 40%", galeria: ["durin-kip", "aule-yavanna-kip", "forja-lenika"]
  },
  {
    id: "varda-e-as-estrelas", cap: 2, luz: "arvores", data: "Fim do Sono de Yavanna",
    t: "Varda Acende as Estrelas",
    ep: {txt: "E ela tomou o orvalho de Telperion e o lançou ao escuro, e onde caía nascia uma estrela; e longe, no leste, alguém despertou e olhou para o alto."},
    cits: [{txt: "Ó Elbereth, que acende as estrelas!", orig: "A Elbereth Gilthoniel", fonte: "O Senhor dos Anéis, Livro II, cap. 1, o hino dos Elfos em Valfenda"}],
    ler: "O Silmarillion, cap. 3, Da Vinda dos Elfos",
    p: [
      "Os Valar souberam que a vinda dos Primogênitos estava perto, e a Terra-média continuava no escuro. Varda então pegou o orvalho de prata dos tanques de Telperion e saiu para o céu. Fez estrelas novas, mais brilhantes, e reuniu as antigas em figuras.",
      "Pôs no norte a Valacirca, a Foice dos Valar, como sinal da queda de Melkor. Pôs Menelmacar, o Espadachim do Céu, Carnil, vermelha, Helluin, azul, e muitas outras. Foi o maior de todos os trabalhos dos Valar desde a chegada a Arda.",
      "Diz-se que no momento em que Varda terminou, quando Menelmacar subiu ao céu, os Filhos de Ilúvatar despertaram junto ao lago de Cuiviénen. A primeira coisa que viram foi a luz das estrelas, e por isso os Elfos amam Varda acima de todos os Valar."
    ],
    fatos: [
      ["Valacirca", "A Foice dos Valar, as sete estrelas que chamamos de Ursa Maior."],
      ["Menelmacar", "O Espadachim do Céu, a constelação de Órion."],
      ["Elbereth", "O nome sindarin de Varda. Os Elfos a invocam no perigo."]
    ],
    el: {w: "Elbereth", lang: "sindarin", g: "rainha das estrelas", d: "el, estrela; bereth, rainha"},
    arte: "varda-konst", foco: "50% 30%", galeria: ["varda-skinny", "varda-lelia"]
  },

  /* ================= IV. OS PRIMOGÊNITOS ================= */
  {
    id: "mapa-terra-media", cap: 3, luz: "arvores", tipo: "mapa", data: "O despertar dos Elfos",
    t: "A Terra-média na Primeira Era",
    cits: [{txt: "A oeste, ao norte e ao sul os filhos dos Homens se espalharam e vagaram, e a sua alegria era a alegria da manhã antes que o orvalho seque, quando toda folha é verde.", orig: "West, North, and South the children of Men spread and wandered, and their joy was the joy of the morning before the dew is dry, when every leaf is green.", fonte: "O Silmarillion, cap. 12, Dos Homens"}],
    intro: "Os Elfos despertam no extremo leste, junto ao mar de Helcar. Toda a história dos capítulos seguintes é uma longa marcha para o oeste, até Beleriand e o Mar.",
    mapa: "mapa-terra-media-sidh",
    pinos: [
      {x: 95, y: 46, n: "Cuiviénen", d: "A Água do Despertar, a baía onde os Elfos abriram os olhos sob as estrelas."},
      {x: 74, y: 68, n: "Mar de Helcar", d: "Nasceu da queda de Illuin. Às suas margens começou a Grande Jornada."},
      {x: 18, y: 26, n: "Beleriand", d: "A terra no noroeste, onde se passa quase toda a Primeira Era."},
      {x: 22, y: 6, n: "Angband", d: "A segunda fortaleza de Melkor, no norte de Beleriand."},
      {x: 97, y: 59, n: "Hildórien", d: "No extremo leste, onde os Homens vão despertar com o primeiro nascer do Sol."}
    ]
  },
  {
    id: "despertar", cap: 3, luz: "arvores", data: "Ano das Árvores 1050",
    t: "O Despertar dos Elfos",
    ep: {txt: "Junto às águas escuras abriram os olhos, e o céu acima deles era todo de prata; e ainda não sabiam o próprio nome, mas já cantavam."},
    cits: [{txt: "Assim Melkor criou a raça hedionda dos Orcs, por inveja e zombaria dos Elfos, de quem foram depois os inimigos mais amargos.", orig: "thus did Melkor breed the hideous race of the Orcs in envy and mockery of the Elves, of whom they were afterwards the bitterest foes.", fonte: "O Silmarillion, cap. 3, Da Vinda dos Elfos"}],
    ler: "O Silmarillion, cap. 3, Da Vinda dos Elfos",
    p: [
      "Junto à baía de Cuiviénen, no leste da Terra-média, os Quendi despertaram do sono de Ilúvatar. Por muito tempo moraram ali, sob as estrelas, inventando a fala e dando nome às coisas. Chamavam a si mesmos de Quendi, os que falam com voz.",
      "Melkor soube deles antes dos Valar. Mandou sombras e cavaleiros escuros, e alguns Elfos que se afastavam sumiam sem deixar rastro. Os que foram capturados, levados a Utumno e torturados, viraram os Orcs.",
      "Oromë, caçando nas terras do leste, ouviu ao longe vozes cantando. Assim os Valar acharam os Primogênitos. Os Elfos primeiro o temeram, por causa das mentiras de Melkor, mas os mais nobres viram nele a luz de Aman e o amaram."
    ],
    fatos: [
      ["Quendi", "Os que falam com voz. O primeiro nome que os Elfos deram a si mesmos."],
      ["Os Orcs", "Segundo os sábios, Elfos capturados e corrompidos em Utumno. É a obra mais cruel de Melkor."],
      ["Os três primeiros", "As lendas falam de Imin, Tata e Enel, os três primeiros a despertar, cada um com a sua companheira."]
    ],
    el: {w: "Cuiviénen", lang: "quenya", g: "a água do despertar", d: "cuivië, despertar; nén, água"},
    arte: "orome-kip2", foco: "50% 40%", galeria: ["orome-kip"]
  },
  {
    id: "batalha-dos-poderes", cap: 3, luz: "arvores", data: "Anos das Árvores 1090 a 1100",
    t: "A Batalha dos Poderes",
    ep: {txt: "E os Valar saíram do Oeste em armas, por amor aos Primogênitos; e a terra tremeu sob a sua marcha, e o Norte foi rasgado, e nunca mais a sua forma foi a mesma."},
    cits: [{txt: "Então Tulkas se apresentou como campeão dos Valar e lutou com ele, e o lançou de cara no chão.", orig: "Then Tulkas stood forth as champion of the Valar and wrestled with him, and cast him upon his face", fonte: "O Silmarillion, cap. 3, Da Vinda dos Elfos e do Cativeiro de Melkor"}],
    ler: "O Silmarillion, cap. 3, Da Vinda dos Elfos e do Cativeiro de Melkor",
    p: [
      "Manwë reuniu os Valar em conselho, e Mandos rompeu o silêncio. Era a hora de tirar os Quendi da sombra. Os Valar saíram de Aman com toda a sua força e fizeram guerra a Melkor no norte da Terra-média, para que os Elfos crescessem em paz.",
      "A guerra foi tão violenta que a forma da Terra mudou. O mar que separava Aman da Terra-média ficou mais largo e mais fundo, e no noroeste a costa se rasgou em golfos e baías. Os Valar avançaram para o norte e sitiaram Utumno, e o cerco foi longo.",
      "Por fim os portões caíram. Tulkas lutou com Melkor e o derrubou, e ele foi preso com Angainor, a corrente que Aulë forjou. Levado a Valinor, ficou nos salões de Mandos por três eras. Mas os Valar não acharam todos os esconderijos. Sauron escapou, e muitos Balrogs se esconderam no fundo da terra."
    ],
    fatos: [
      ["Angainor", "A corrente de Aulë. Vai prender Melkor de novo no fim da Primeira Era."],
      ["A Baía de Balar", "Um dos golfos abertos pela guerra, no sul de Beleriand."],
      ["Três eras", "O tempo do cativeiro de Melkor, que os Elfos usaram para crescer em Valinor."]
    ],
    el: {w: "Valaraukar", lang: "quenya", g: "demônios de poder", d: "vala, poder; rauko, demônio. O nome quenya dos Balrogs"},
    arte: "melkor-acorrentado-saphir", foco: "50% 40%", galeria: ["batalha-poderes-aquem", "orome-kip"]
  },
  {
    id: "grande-jornada", cap: 3, luz: "arvores", data: "A partir do Ano das Árvores 1105",
    t: "A Grande Jornada",
    ep: {txt: "E muitos se levantaram e partiram, e outros ficaram e olharam para trás; e ali começou a longa separação dos Filhos das Estrelas, que canção nenhuma conseguiu desfazer."},
    cits: [{txt: "Ele abandonou a marcha para o oeste e levou embora um povo numeroso, para o sul, rio abaixo.", orig: "He forsook the westward march, and led away a numerous people, southwards down the great river", fonte: "O Silmarillion, cap. 3, sobre Lenwë e os Nandor"}],
    ler: "O Silmarillion, cap. 3, Da Vinda dos Elfos",
    p: [
      "Os Valar convidaram os Elfos a viver em Valinor, longe da sombra. Os Quendi tinham medo, e Oromë levou três embaixadores para ver a luz das Árvores: Ingwë, Finwë e Elwë. Voltaram cheios de desejo pelo Oeste e convenceram a maior parte do seu povo.",
      "Os que aceitaram foram chamados Eldar e se dividiram em três hostes. Os Vanyar de Ingwë iam na frente. Depois os Noldor de Finwë. Por último os Teleri, a maior hoste, liderada por Elwë e pelo irmão, Olwë. Os que recusaram o chamado ficaram conhecidos como Avari, os Relutantes.",
      "A marcha foi lenta, porque os Teleri paravam para olhar as florestas e os rios. Diante das Montanhas Nebulosas, parte deles desistiu e seguiu o grande rio para o sul, e esses foram os Nandor. Os outros chegaram a Beleriand, à beira do Mar, e ali esperaram a vinda de Ulmo."
    ],
    fatos: [
      ["Eldar", "O Povo das Estrelas, nome que Oromë deu aos Elfos."],
      ["Calaquendi e Moriquendi", "Os Elfos da Luz, que viram as Árvores, e os Elfos do Escuro, que nunca as viram."],
      ["A ilha de Ulmo", "Ulmo levou os Vanyar e os Noldor para Aman sobre uma ilha, usada como balsa."]
    ],
    el: {w: "Eldar", lang: "quenya", g: "o povo das estrelas", d: "elen, estrela"},
    arte: "tres-reis-peet", foco: "50% 40%", galeria: ["ingwe-whit", "elfos-janka"]
  },
  {
    id: "thingol-e-melian", cap: 3, luz: "arvores", data: "c. Ano das Árvores 1130",
    t: "Thingol e Melian",
    ep: {txt: "E ele ouviu o canto do rouxinol e o seguiu na penumbra das árvores; e ali, sob as estrelas, os seus o perderam, e ele perdeu a conta dos anos."},
    cits: [{txt: "Ela não disse palavra; mas, cheio de amor, Elwë foi até ela e tomou a sua mão, e logo um encanto caiu sobre ele, e assim ficaram enquanto longos anos eram medidos pelas estrelas que giravam acima deles.", orig: "She spoke no word; but being filled with love Elwë came to her and took her hand, and straightway a spell was laid on him, so that they stood thus while long years were measured by the wheeling stars above them", fonte: "O Silmarillion, cap. 4, De Thingol e Melian"},
      {txt: "Os Valar deixavam o seu trabalho, e os pássaros de Valinor a sua alegria, quando, na mescla das luzes, Melian cantava em Lórien.", orig: "the Valar would leave their works, and the birds of Valinor their mirth, that the bells of Valmar were silent and the fountains ceased to flow, when at the mingling of the lights Melian sang in Lórien.", fonte: "O Silmarillion, cap. 4, De Thingol e Melian"}],
    ler: "O Silmarillion, cap. 4, De Thingol e Melian",
    p: [
      "Enquanto os Teleri esperavam em Beleriand, Elwë costumava atravessar a floresta para visitar Finwë. Num desses caminhos, em Nan Elmoth, ouviu o canto de Melian e parou. Foi até ela e pegou a sua mão, e um encanto caiu sobre ele. Ficaram ali parados enquanto as árvores cresciam em volta, por longos anos.",
      "O seu povo o procurou em vão. Quando Ulmo veio buscar os Teleri, uma parte partiu com Olwë, e outra ficou, sem querer deixar o seu senhor. Esses foram chamados de Sindar, os Elfos Cinzentos. Quando Elwë despertou do encanto, já não quis ir para o Oeste. Diz-se que via no rosto de Melian a luz das Árvores, como num espelho.",
      "Elwë passou a ser chamado Elu Thingol, o Rei do Manto Cinzento, e com Melian governou Beleriand. Os Anões de Belegost os ajudaram a cavar Menegroth, as Mil Cavernas. Ali nasceu Lúthien, a mais bela de todos os Filhos de Ilúvatar."
    ],
    fatos: [
      ["Sindar", "Os Elfos Cinzentos, os Teleri que ficaram em Beleriand por amor a Elwë."],
      ["Menegroth", "As Mil Cavernas, palácio subterrâneo à beira do rio Esgalduin."],
      ["Doriath", "A terra da cerca. O nome vem do Cinturão de Melian, que a protegeria mais tarde."]
    ],
    el: {w: "Thingol", lang: "sindarin", g: "manto cinzento", d: "thind, cinzento; gol, manto"},
    arte: "thingol-melian-kip", foco: "50% 40%", galeria: ["thingol-melian-liiga", "thingol-melian-ahelia", "thingol-melian-aautio"]
  },
  {
    id: "eldamar", cap: 3, luz: "arvores", data: "Anos das Árvores, c. 1140 a 1200",
    t: "Eldamar e Tirion",
    ep: {txt: "Fizeram uma cidade branca numa colina verde, voltada ao mesmo tempo para a luz das Árvores e para a escuridão do mar; e gostavam das duas."},
    cits: [{txt: "Como de todas as coisas de Valinor eles amavam mais a Árvore Branca, Yavanna fez para eles uma árvore parecida com uma imagem menor de Telperion.", orig: "since of all things in Valinor they loved most the White Tree, Yavanna made for them a tree like to a lesser image of Telperion", fonte: "O Silmarillion, cap. 5, De Eldamar"},
      {txt: "Há naquela terra um porto chamado Avallónë, pois é de todas as cidades a mais próxima de Valinor.", orig: "There is in that land a haven that is named Avallónë, for it is of all cities the nearest to Valinor", fonte: "O Silmarillion, Akallabêth"}],
    ler: "O Silmarillion, cap. 5, De Eldamar e dos Príncipes dos Eldalië",
    p: [
      "Os Vanyar e os Noldor chegaram a Aman levados por Ulmo numa ilha que andava sobre o mar. Os Valar abriram para eles uma passagem nas Pelóri, o Calacirya, e ali, num monte verde chamado Túna, os Elfos ergueram Tirion, uma cidade de muros brancos. Na torre mais alta, a de Ingwë, uma lâmpada de prata iluminava o mar.",
      "Os Teleri, que tinham esperado Elwë em Beleriand, vieram depois. Ulmo os deixou um tempo na ilha, que ficou presa perto da costa e se chamou Tol Eressëa, a Ilha Solitária. Ossë lhes ensinou a fazer navios, e cisnes os puxaram até o continente. Ali fundaram Alqualondë, o Porto dos Cisnes, com arcos de coral e praias de pérolas.",
      "Com o tempo, os Vanyar foram morar mais perto dos Valar, nas planícies de Valinor. Tirion ficou dos Noldor. Lá eles fizeram as primeiras gemas e as primeiras letras, e cresceram em saber. Eldamar, a Casa dos Elfos, era toda essa costa iluminada."
    ],
    fatos: [
      ["Galathilion", "A árvore que Yavanna fez para Tirion. Dela vieram Celeborn de Eressëa, Nimloth e a Árvore Branca de Gondor."],
      ["Rúmil", "O sábio de Tirion que inventou as primeiras letras. Fëanor as aperfeiçoaria."],
      ["Mindon Eldaliéva", "A torre de Ingwë, cuja lâmpada os navegantes viam de longe."]
    ],
    el: {w: "Eldamar", lang: "quenya", g: "casa dos elfos", d: "elda, elfo; mar, casa, morada"},
    arte: "eldamar", foco: "50% 45%", galeria: []
  },

  /* ================= V. OS SILMARILS ================= */
  {
    id: "casa-de-finwe", cap: 4, luz: "arvores", tipo: "elenco", data: "Os Anos da Bem-Aventurança",
    t: "A Casa de Finwë",
    ep: {txt: "De um só pai vieram três linhagens, e entre elas correu o orgulho como um rio sob a terra; e ninguém o viu até que rompesse."},
    cits: [{txt: "Galadriel, a mais bela de toda a casa de Finwë; o seu cabelo era iluminado de ouro, como se tivesse prendido numa rede o brilho de Laurelin.", orig: "Galadriel, most beautiful of all the house of Finwë; her hair was lit with gold as though it had caught in a mesh the radiance of Laurelin.", fonte: "O Silmarillion, cap. 5, De Eldamar"},
      {txt: "Os Despossuídos eles serão para sempre.", orig: "The Dispossessed shall they be for ever.", fonte: "O Silmarillion, cap. 9, a Profecia de Mandos"}],
    intro: "Finwë, rei dos Noldor, teve um filho com Míriel e dois com Indis, dos Vanyar. Dos três nasceram as casas que governaram os Noldor no exílio.",
    figuras: [
      {n: "Finwë", t: "Rei dos Noldor", arte: "finwe", d: "Foi um dos três embaixadores levados a Valinor. Amou Fëanor acima de todos e o seguiu no banimento."},
      {n: "Míriel", t: "A Bordadeira", arte: "miriel", d: "Deu tanto de si ao filho que o seu espírito partiu para os salões de Mandos e não quis voltar."},
      {n: "Fëanor", t: "Espírito de Fogo", arte: "feanor-ret", d: "O maior dos Noldor em saber e ofício. Fez os Silmarils, e o seu juramento arrastou o povo ao exílio."},
      {n: "Fingolfin", t: "O mais forte", arte: "fingolfin", d: "Filho de Indis. Firme e valente, atravessou o Gelo com o seu povo e depois foi rei dos Noldor."},
      {n: "Finarfin", t: "O mais belo e sábio", arte: "finarfin", d: "O mais novo. Voltou atrás depois de Alqualondë e governou os Noldor que ficaram em Aman."}
    ]
  },
  {
    id: "feanor", cap: 4, luz: "arvores", data: "Anos das Árvores",
    t: "Fëanor",
    ep: {txt: "Dele se disse que nasceu com um fogo que não se apagava; e o que tocava, tornava belo, e o que amava, prendia."},
    cits: [{txt: "O mais sutil de espírito e o mais hábil de mão.", orig: "the most subtle in mind and the most skilled in hand", fonte: "O Silmarillion, cap. 6, sobre Fëanor"},
      {txt: "Ao dar à luz o filho, Míriel se consumiu em espírito e em corpo. Nunca mais terei filho, disse ela.", orig: "in the bearing of her son Míriel was consumed in spirit and body ... 'Never again shall I bear child'", fonte: "O Silmarillion, cap. 6, De Fëanor"}],
    ler: "O Silmarillion, cap. 6, De Fëanor e da Libertação de Melkor",
    p: [
      "Fëanor era filho de Finwë e de Míriel. Ao dá-lo à luz, Míriel gastou tanto da própria força que o seu espírito deixou o corpo e foi para os salões de Mandos, de onde não quis voltar. Finwë se casou de novo, com Indis, dos Vanyar, e teve outros filhos, Fingolfin e Finarfin. Fëanor nunca aceitou bem a madrasta nem os meio-irmãos.",
      "Cresceu como o maior dos Noldor em saber e ofício. Aperfeiçoou as letras de Rúmil e criou as que levam o seu nome, e foi o primeiro a fazer gemas mais brilhantes que as da terra. Casou com Nerdanel, filha de um ferreiro, e teve sete filhos. Com o tempo, Nerdanel se afastou dele, porque não aguentava a sua vontade de dominar tudo.",
      "Nesse tempo terminou o cativeiro de Melkor. Depois de três eras, ele se humilhou diante de Manwë e pediu perdão. Manwë, que não conhecia o mal por dentro, acreditou e o soltou. Melkor passou a andar livre por Valinor, oferecendo conselho e ajuda, e guardava o seu ódio maior para os Eldar."
    ],
    fatos: [
      ["Fëanáro", "O nome que a mãe lhe deu, espírito de fogo. Fëanor é a forma sindarin."],
      ["As letras de Fëanor", "As Tengwar, a escrita que os Elfos usariam por todas as eras."],
      ["Os sete filhos", "Maedhros, Maglor, Celegorm, Caranthir, Curufin, Amrod e Amras."]
    ],
    el: {w: "Fëanáro", lang: "quenya", g: "espírito de fogo", d: "fëa, espírito; nár, fogo"},
    arte: "feanor", galeria: ["feanor-g1", "feanor-g2"]
  },
  {
    id: "silmarils", cap: 4, luz: "arvores", data: "Anos das Árvores",
    t: "Os Silmarils",
    ep: {txt: "Nelas estava presa uma luz que não voltaria; e quem as olhava uma vez não queria mais olhar outra coisa."},
    cits: [{txt: "Os destinos de Arda, terra, mar e ar, estavam encerrados nelas.", orig: "the fates of Arda, earth, sea, and air, lay locked within them", fonte: "O Silmarillion, cap. 7, a palavra de Mandos"},
      {txt: "Sempre Melkor achava ouvidos que o escutassem e línguas que aumentassem o que tinham ouvido; e as suas mentiras passavam de amigo a amigo.", orig: "Ever Melkor found some ears that would heed him, and some tongues that would enlarge what they had heard; and his lies passed from friend to friend", fonte: "O Silmarillion, cap. 7, Dos Silmarils e da Inquietação dos Noldor"}],
    ler: "O Silmarillion, cap. 7, Dos Silmarils e da Inquietação dos Noldor",
    p: [
      "No auge do seu saber, Fëanor fez a sua obra maior, três joias, os Silmarils. Por fora eram de um cristal que só ele sabia fazer, mais duro que o diamante. Por dentro guardavam a luz mesclada das Duas Árvores, que vivia e brilhava sozinha, mesmo no escuro.",
      "Varda consagrou as joias, e depois disso nenhuma carne mortal, nenhuma mão impura e nada que fosse mau podia tocá-las sem se queimar. Mandos disse que nelas estava o destino de Arda. Fëanor passou a amá-las com um amor que não sabia soltar, e só as mostrava nas grandes festas.",
      "Melkor viu os Silmarils e os desejou. Começou a espalhar mentiras entre os Noldor: que os Valar os tinham trazido a Aman para mantê-los presos, que Fingolfin queria tomar o lugar de Fëanor. Os Noldor começaram a forjar espadas. Fëanor ameaçou o meio-irmão com a lâmina diante de Finwë e foi banido de Tirion para Formenos, no norte, por doze anos. Finwë foi com ele."
    ],
    fatos: [
      ["Silima", "O cristal dos Silmarils. O segredo de fazê-lo morreu com Fëanor."],
      ["Formenos", "A fortaleza do banimento, no norte de Valinor. Ali Fëanor guardava as joias."],
      ["As espadas", "Antes de Melkor, os Noldor não faziam armas em Aman. Foi ele quem lhes ensinou o medo."]
    ],
    el: {w: "Silmarilli", lang: "quenya", g: "os de brilho de silima", d: "silima, o cristal; ril, brilho"},
    arte: "silmarils", galeria: ["silmarils-g1", "silmarils-g2"]
  },
  {
    id: "escurecimento", cap: 4, luz: "escurecimento", data: "Fim dos Anos das Árvores",
    t: "O Escurecimento de Valinor",
    ep: {txt: "E veio um escuro que não era só falta de luz, mas coisa viva e faminta; e as Árvores, que tinham iluminado as eras, apagaram-se num dia de festa."},
    cits: [{txt: "A Luz se apagou; mas a Escuridão que veio depois foi mais que falta de luz. Naquela hora se fez uma Escuridão que não parecia falta, mas uma coisa com existência própria.", orig: "The Light failed; but the Darkness that followed was more than loss of light. In that hour was made a Darkness that seemed not lack but a thing with being of its own", fonte: "O Silmarillion, cap. 8, Do Escurecimento de Valinor"},
      {txt: "Fëanor olhou para Melkor com olhos que queimavam através da sua bela aparência e atravessavam os mantos da sua mente.", orig: "Fëanor looked upon Melkor with eyes that burned through his fair semblance and pierced the cloaks of his mind", fonte: "O Silmarillion, cap. 7, em Formenos"}],
    ler: "O Silmarillion, cap. 8, Do Escurecimento de Valinor",
    p: [
      "Descoberto, Melkor fugiu e foi até Avathar, uma faixa escura no sul de Aman, onde morava Ungoliant, um espírito em forma de aranha que odiava a luz e a devorava. Melkor prometeu dar a ela tudo o que a sua fome quisesse, e os dois subiram juntos as Pelóri, envoltos numa Não-Luz que nem os olhos de Manwë atravessavam.",
      "Era dia de festa, e quase todos estavam em Valmar. Melkor golpeou cada Árvore com a lança até o fundo, e Ungoliant bebeu a seiva e a luz até a última gota e deixou nelas o seu veneno. As Árvores morreram. Também os tanques de Varda ficaram secos.",
      "A escuridão cobriu Valinor. Yavanna disse que, com a luz dos Silmarils, poderia devolver a vida às Árvores. Fëanor se recusou a quebrar as joias. Pouco depois chegaram mensageiros do norte: Melkor tinha atacado Formenos, matado Finwë diante da porta e levado os Silmarils. Foi o primeiro sangue derramado na Terra Abençoada."
    ],
    fatos: [
      ["Ungoliant", "Espírito sem origem conhecida, talvez um dos que Melkor corrompeu no princípio. Mãe das aranhas."],
      ["Avathar", "A terra das sombras no sul de Aman, entre as montanhas e o mar."],
      ["A festa", "Era a festa da colheita, e Manwë a tinha convocado para reconciliar os Noldor."]
    ],
    el: {w: "Ungoliant", lang: "sindarin", g: "aranha sombria", d: "ungol, aranha"},
    arte: "escurecimento", galeria: ["escurecimento-g1", "escurecimento-g2"]
  },
  {
    id: "lammoth", cap: 4, luz: "escurecimento", data: "O começo da Noite",
    t: "O Grito em Lammoth",
    ep: {txt: "E o grito dele correu pelas terras do Norte e não se apagou; e ali, onde ecoou, dizem que as pedras ainda o repetem."},
    cits: [{txt: "Com uma mão tu dás, disse ela; só com a esquerda. Abre a tua mão direita.", orig: "'With one hand thou givest,' she said; 'with the left only. Open thy right hand.'", fonte: "O Silmarillion, cap. 9, Ungoliant a Melkor"}],
    ler: "O Silmarillion, cap. 9, Da Fuga dos Noldor",
    p: [
      "Fugindo para o norte, Melkor e Ungoliant atravessaram o Helcaraxë e chegaram à Terra-média. Ungoliant, cada vez maior, exigiu a paga. Melkor deu a ela as joias que roubara de Formenos, uma a uma, mas guardou os Silmarils na mão fechada.",
      "Ungoliant o enlaçou nas suas teias para tomá-los. Melkor soltou um grito tão terrível que a região passou a se chamar Lammoth, o Grande Eco. Dos porões de Angband saíram os Balrogs, que rasgaram as teias com chicotes de fogo, e Ungoliant fugiu para o sul, para Nan Dungortheb.",
      "Melkor reconstruiu Angband e ergueu sobre ela as Thangorodrim, três montanhas de fumaça. Mandou fazer uma coroa de ferro, pôs nela os Silmarils e se chamou Rei do Mundo. As joias queimaram as mãos dele, e a dor nunca passou."
    ],
    fatos: [
      ["Lammoth", "O Grande Eco, no noroeste da Terra-média, perto de onde Fëanor desembarcaria."],
      ["Thangorodrim", "As montanhas de fumaça sobre Angband, visíveis de muito longe."],
      ["Nan Dungortheb", "O vale de terror onde a cria de Ungoliant ficou, ao norte de Doriath."]
    ],
    el: {w: "Thangorodrim", lang: "sindarin", g: "montanhas da tirania", d: "thang, opressão; orod, montanha; rim, muitas"},
    arte: "lammoth", galeria: ["lammoth-g1"]
  },
  {
    id: "juramento", cap: 4, luz: "escurecimento", data: "A Noite de Valinor",
    t: "O Juramento de Fëanor",
    ep: {txt: "Em nome dos que não se nomeiam em vão juraram, e a jura correu à frente deles como fogo; e nenhum dos que a fizeram a viu se apagar."},
    cits: [{txt: "Fizeram um juramento que ninguém há de quebrar e ninguém deveria fazer, pelo próprio nome de Ilúvatar, chamando sobre si a Escuridão Eterna se não o cumprissem.", orig: "They swore an oath which none shall break, and none should take, by the name even of Ilúvatar, calling the Everlasting Dark upon them if they kept it not", fonte: "O Silmarillion, cap. 9, Da Fuga dos Noldor"},
      {txt: "Pois um juramento assim feito, para o bem ou para o mal, não pode ser quebrado, e perseguirá quem o cumpre e quem o quebra até o fim do mundo.", orig: "For so sworn good or evil an oath may not be broken, and it shall pursue oathkeeper and oathbreaker to the world's end.", fonte: "O Silmarillion, cap. 24, Da Viagem de Eärendil e da Guerra da Ira"}],
    ler: "O Silmarillion, cap. 9, Da Fuga dos Noldor",
    p: [
      "Fëanor deu a Melkor o nome que o acompanharia para sempre, Morgoth, o Inimigo Sombrio do Mundo. Depois, contra a ordem dos Valar, subiu ao alto de Tirion à luz de tochas e falou aos Noldor. Disse que os Valar os tinham enganado e chamou o povo a voltar à Terra-média para vingar Finwë e recuperar as joias.",
      "Então Fëanor e os sete filhos fizeram um juramento terrível. Juraram por Manwë, por Varda e pelo nome de Ilúvatar perseguir com ódio e vingança qualquer ser, Vala, Elfo ou Homem, que guardasse um Silmaril ou o tirasse deles, e chamaram para si a Escuridão Eterna se o quebrassem.",
      "A maior parte dos Noldor decidiu partir. Fingolfin e Finarfin não queriam, mas foram para não deixar o povo sem eles. Manwë mandou dizer que não os impediria, mas que o caminho seria de tristeza."
    ],
    fatos: [
      ["Por que não se desfaz", "Foi jurado em nome de Ilúvatar. Nem os Valar podiam anular a jura."],
      ["Morgoth", "Fëanor amaldiçoou Melkor e o chamou assim. Os Eldar nunca mais usaram o nome antigo."],
      ["Galadriel", "Foi uma das que mais quiseram partir. Não jurou, mas desejava reinos seus na Terra-média."]
    ],
    el: {w: "Noldor", lang: "quenya", g: "os sábios", d: "ñolo, saber"},
    arte: "juramento", galeria: ["juramento-g1", "juramento-g2"]
  },
  {
    id: "alqualonde", cap: 4, luz: "escurecimento", data: "A Noite de Valinor",
    t: "O Fratricídio de Alqualondë",
    ep: {txt: "E o porto dos cisnes ficou vermelho, e o mar, que os Teleri tanto amavam, não os salvou."},
    cits: [{txt: "Não renunciamos à amizade. Mas pode ser papel de um amigo repreender a loucura de um amigo.", orig: "We renounce no friendship. But it may be the part of a friend to rebuke a friend's folly.", fonte: "O Silmarillion, cap. 9, resposta de Olwë a Fëanor"},
      {txt: "Vocês renunciam à amizade justamente na hora da nossa necessidade.", orig: "You renounce your friendship even in the hour of our need", fonte: "O Silmarillion, cap. 9, palavras de Fëanor"}],
    ler: "O Silmarillion, cap. 9, Da Fuga dos Noldor",
    p: [
      "Os Noldor marcharam para o norte, ao longo da costa, e chegaram a Alqualondë, o Porto dos Cisnes, onde moravam os Teleri de Olwë. Fëanor pediu os navios brancos. Olwë recusou: os navios eram para os Teleri o que as joias eram para os Noldor, e ele não ajudaria ninguém contra a vontade dos Valar.",
      "Fëanor tentou tomar os navios à força. Os Teleri resistiram, e começou a primeira luta entre Elfos. Muitos Teleri morreram. A vanguarda de Fingolfin, liderada por Fingon, chegou depois e entrou na batalha sem saber como ela tinha começado. Os Noldor levaram os navios.",
      "Diz-se que Uinen chorou pelos marinheiros mortos, e o mar se ergueu contra os assassinos, afundando muitos navios. O feito ficou conhecido como o Fratricídio, a mancha que acompanharia a Casa de Fëanor até o fim."
    ],
    fatos: [
      ["Alqualondë", "O porto dos Teleri, com cais de pérolas e uma arcada de pedra natural sobre o mar."],
      ["Fingon", "Lutou sem saber da causa. Talvez por isso tenha sido o primeiro a buscar a paz com Maedhros."],
      ["Os Teleri", "Nunca esqueceram. Por muito tempo não houve paz entre eles e os Noldor."]
    ],
    el: {w: "Alqualondë", lang: "quenya", g: "porto dos cisnes", d: "alqua, cisne; londë, porto"},
    arte: "alqualonde", galeria: ["alqualonde-g1", "alqualonde-g2"]
  },
  {
    id: "profecia", cap: 4, luz: "escurecimento", data: "Em Araman",
    t: "A Profecia do Norte",
    ep: {txt: "E uma voz se ergueu sobre as rochas, alta e solene, e todos pararam; e ninguém que a ouviu esqueceu as suas palavras até o fim dos seus dias."},
    cits: [{txt: "Lágrimas inumeráveis derramareis; e os Valar cercarão Valinor contra vós, e vos deixarão de fora, para que nem o eco do vosso lamento passe sobre as montanhas.", orig: "Tears unnumbered ye shall shed; and the Valar will fence Valinor against you, and shut you out, so that not even the echo of your lamentation shall pass over the mountains.", fonte: "O Silmarillion, cap. 9, a Profecia de Mandos"},
      {txt: "O Juramento os impelirá, e ainda assim os trairá, e sempre lhes arrancará os próprios tesouros que juraram perseguir.", orig: "Their Oath shall drive them, and yet betray them, and ever snatch away the very treasures that they have sworn to pursue.", fonte: "O Silmarillion, cap. 9, a Profecia de Mandos"}],
    ler: "O Silmarillion, cap. 9, Da Fuga dos Noldor",
    p: [
      "Em Araman, na costa gelada do norte, uma figura apareceu sobre uma rocha alta. Era o próprio Mandos, ou um arauto dele. Pronunciou a Profecia do Norte, que também se chama a Sentença dos Noldor.",
      "Os Valar fechariam Valinor para eles. O Juramento os perseguiria e lhes tiraria tudo o que buscassem. Os que derramaram sangue em Alqualondë morreriam por arma e tormento, e os mortos iriam para Mandos e ali esperariam muito tempo. Seriam traídos pelos seus, e lembrariam dessa hora como o começo da ruína.",
      "Finarfin se arrependeu, voltou com parte do seu povo e foi perdoado. Ele governou os Noldor que ficaram em Aman. Os outros seguiram. Os filhos de Finarfin, entre eles Finrod e Galadriel, foram com Fingolfin."
    ],
    fatos: [
      ["Araman", "A costa deserta entre as Pelóri e o mar, no norte de Aman."],
      ["Nirnaeth", "A Batalha das Lágrimas Inumeráveis, séculos depois, tirou o nome das primeiras palavras da Profecia."],
      ["Fëanor", "Respondeu que seguiria assim mesmo, e que ao menos a sua história seria cantada."]
    ],
    el: {w: "Mandos", lang: "quenya", g: "fortaleza da custódia", d: "o nome dos salões, que passou ao Vala Námo"},
    arte: "profecia", galeria: ["profecia-g1"]
  },
  {
    id: "helcaraxe", cap: 4, luz: "escurecimento", data: "A travessia",
    t: "Losgar e o Gelo Pungente",
    ep: {txt: "Uns viram ao longe as chamas e souberam que tinham sido traídos; e caminharam então sobre o gelo que mói, onde nenhum dos Eldar caminhara antes."},
    cits: [{txt: "O que deixei para trás não conto agora como perda. Que os navios queimem!", orig: "What I have left behind I count now no loss ... Let the ships burn!", fonte: "O Silmarillion, cap. 9, palavras de Fëanor em Losgar"},
      {txt: "Poucos dos feitos dos Noldor depois disso superaram aquela travessia desesperada em ousadia ou em dor.", orig: "Few of the deeds of the Noldor thereafter surpassed that desperate crossing in hardihood or in woe.", fonte: "O Silmarillion, cap. 9, Da Fuga dos Noldor"}],
    ler: "O Silmarillion, cap. 9, Da Fuga dos Noldor, e cap. 13",
    p: [
      "Os navios não davam para todos. Fëanor levou os seus primeiro e desembarcou em Losgar, no norte da Terra-média. Ali decidiu não voltar para buscar Fingolfin e mandou queimar os navios. Do outro lado, os que tinham ficado viram o clarão no céu e entenderam.",
      "Fingolfin não voltou atrás. Liderou o povo pelo Helcaraxë, o Gelo Pungente, o estreito congelado entre Aman e a Terra-média, onde o frio e as fendas mataram muitos. Ali morreu Elenwë, a esposa de Turgon.",
      "Depois de muito tempo, o povo de Fingolfin pôs o pé na Terra-média, e com a sua chegada a Lua nasceu pela primeira vez. Entre a Casa de Fingolfin e a de Fëanor ficou uma ferida que demorou a fechar."
    ],
    fatos: [
      ["Losgar", "Onde ardeu a frota dos Teleri, na boca do estreito de Drengist."],
      ["Helcaraxë", "Ninguém o tinha atravessado a pé. O feito de Fingolfin ficou famoso entre os Noldor."],
      ["Elenwë", "Caiu numa fenda do gelo. A filha dela, Idril, foi salva por Turgon."]
    ],
    el: {w: "Helcaraxë", lang: "quenya", g: "gelo pungente", d: "helka, gelado; caraxë, pontas, dentes"},
    arte: "helcaraxe", galeria: ["helcaraxe-g1", "helcaraxe-g2"]
  },

  /* ================= VI. O SOL E A LUA ================= */
  {
    id: "sindar", cap: 5, luz: "escurecimento", data: "Enquanto isso, em Beleriand",
    t: "Os Sindar e o Cinturão de Melian",
    ep: {txt: "Sob as estrelas de Beleriand reinava o Rei de Manto Cinzento, e o canto de Melian guardava as suas fronteiras melhor do que qualquer muralha."},
    cits: [{txt: "Rouxinóis cantavam em volta dela por onde quer que fosse.", orig: "Nightingales sang about her wherever she went.", fonte: "O Silmarillion, Valaquenta, sobre Melian"}],
    ler: "O Silmarillion, cap. 10, Dos Sindar",
    p: [
      "Enquanto os Noldor viviam em Valinor, Thingol e Melian governavam os Sindar em Beleriand. Os Anões das Montanhas Azuis, de Nogrod e Belegost, vieram ao oeste, fizeram comércio com os Elfos e ajudaram a cavar Menegroth. Daeron, o menestrel do rei, criou as runas que os Anões depois aprenderam.",
      "Quando Melkor voltou a Angband, mandou os seus exércitos contra Beleriand. Os Nandor de Ossiriand, liderados por Denethor, lutaram ao lado de Thingol na Primeira Batalha de Beleriand. Os Orcs foram vencidos, mas Denethor morreu, e Círdan ficou cercado nos portos das Falas.",
      "Então Melian ergueu em volta das florestas de Doriath uma barreira invisível de encantamento, o Cinturão de Melian. Ninguém podia atravessá-lo contra a vontade dela ou do rei, a menos que tivesse um poder maior que o seu. A terra protegida passou a se chamar Doriath, a Terra da Cerca."
    ],
    fatos: [
      ["Cirth", "As runas de Daeron, gravadas em pedra e madeira. Os Anões as levaram para longe."],
      ["Denethor", "Senhor dos Nandor de Ossiriand. Morreu cercado no monte Amon Ereb."],
      ["Os Anões", "Fizeram para Thingol as armas e as cotas que os Sindar usaram nessa guerra."]
    ],
    el: {w: "Doriath", lang: "sindarin", g: "terra da cerca", d: "dor, terra; iath, cerca"},
    arte: "sindar", galeria: ["sindar-g1", "sindar-g2"]
  },
  {
    id: "dagor-nuin-giliath", cap: 5, luz: "escurecimento", data: "Antes do primeiro nascer da Lua",
    t: "A Batalha sob as Estrelas",
    ep: {txt: "Breve foi a sua chama na Terra-média, mas tão quente que não deixou nada além de cinza; e os seus filhos herdaram o juramento, e não a sua glória."},
    cits: [{txt: "Nós juramos, e não à toa. Este juramento cumpriremos.", orig: "We have sworn, and not lightly. This oath we will keep.", fonte: "O Silmarillion, cap. 9, palavras de Fëanor em Araman"}],
    ler: "O Silmarillion, cap. 13, Do Retorno dos Noldor",
    p: [
      "Logo depois de Losgar, os Orcs atacaram o acampamento de Fëanor em Mithrim. Os Noldor, ainda com a luz de Aman nos olhos, venceram. Foi a Dagor-nuin-Giliath, a Batalha sob as Estrelas, travada antes de a Lua nascer pela primeira vez.",
      "Fëanor perseguiu os restos do exército até perto de Angband, com poucos ao seu lado. Ali os Balrogs o cercaram, e Gothmog o feriu de morte. Os filhos chegaram e o levaram de volta.",
      "Nas encostas das Ered Wethrin, olhando as Thangorodrim, Fëanor amaldiçoou Morgoth três vezes e mandou os filhos manterem o juramento. Morreu ali. O seu espírito era tão ardente que o corpo se desfez em cinza e o vento a levou. Nunca mais houve na Terra-média alguém como ele."
    ],
    fatos: [
      ["Mithrim", "O lago e a terra no sul de Hithlum onde os Noldor de Fëanor acamparam."],
      ["Gothmog", "Senhor dos Balrogs. Vai matar também Fingon, na Nirnaeth."],
      ["O que ficou", "Os Noldor viram de longe as Thangorodrim e entenderam o tamanho do inimigo."]
    ],
    el: {w: "Dagor-nuin-Giliath", lang: "sindarin", g: "batalha sob as estrelas", d: "dagor, batalha; nuin, sob; giliath, as estrelas"},
    arte: "dagor", galeria: ["dagor-g1", "dagor-g2"]
  },
  {
    id: "sol-e-lua", cap: 5, luz: "sol", data: "Ano 1 do Sol",
    t: "O Sol e a Lua",
    ep: {txt: "Da última flor de prata e do último fruto de ouro fizeram os Valar novas luzes; e nada foi como antes, pois o que era eterno agora tinha horas."},
    cits: [{txt: "Isil, o Brilho, os Vanyar de outrora chamaram a Lua.", orig: "Isil the Sheen the Vanyar of old named the Moon", fonte: "O Silmarillion, cap. 11, Do Sol e da Lua"}],
    ler: "O Silmarillion, cap. 11, Do Sol, da Lua e da Ocultação de Valinor",
    p: [
      "Diante das Árvores mortas, Yavanna cantou e Nienna chorou. Telperion deu uma última flor de prata, e Laurelin um último fruto de ouro. Aulë fez vasos para guardá-los, Varda os pôs a correr pelo céu, e Manwë os consagrou.",
      "A flor virou a Lua, que os Elfos chamaram Isil, e o fruto virou o Sol, Anar. Tilion, um caçador do séquito de Oromë, guiava a Lua, e Arien, uma Maia de fogo, guiava o Sol. Tilion, apaixonado por Arien, às vezes chegava perto demais e se queimava, e por isso a Lua tem manchas.",
      "A Lua subiu primeiro, e o Sol depois, no oeste. Com eles começou a contagem dos Anos do Sol. Os Valar ergueram ainda mais as Pelóri e encantaram as ilhas do mar, para que ninguém mais chegasse a Valinor."
    ],
    fatos: [
      ["Isil e Anar", "A Lua e o Sol. O Sol foi feito como sinal do despertar dos Homens e do declínio dos Elfos."],
      ["Arien", "Uma Maia que cuidava das flores de ouro de Vána. Nem Melkor ousava encarar o seu fogo."],
      ["A Ocultação", "As Ilhas Encantadas e as montanhas mais altas fecharam Valinor aos que vinham do leste."]
    ],
    el: {w: "Isil, Anar", lang: "quenya", g: "o Brilho; o Fogo Dourado", d: "os nomes da Lua e do Sol"},
    arte: "sol-e-lua", galeria: ["arien-tilion-mirach", "sol-e-lua-g1"]
  },
  {
    id: "despertar-homens", cap: 5, luz: "sol", data: "Ano 1 do Sol",
    t: "O Despertar dos Homens",
    ep: {txt: "Com a primeira manhã do mundo abriram os olhos, e o Sol foi a primeira coisa que viram; e por isso os Elfos os chamaram de Filhos do Sol."},
    cits: [{txt: "Os Filhos Mais Novos de Ilúvatar despertaram na terra de Hildórien.", orig: "the Younger Children of Ilúvatar awoke in the land of Hildórien", fonte: "O Silmarillion, cap. 12, Dos Homens"},
      {txt: "A morte é o destino deles, o dom de Ilúvatar, que com o passar do Tempo até os Poderes hão de invejar.", orig: "Death is their fate, the gift of Ilúvatar, which as Time wears even the Powers shall envy.", fonte: "O Silmarillion, cap. 1, Do Princípio dos Dias"}],
    ler: "O Silmarillion, cap. 12, Dos Homens",
    p: [
      "Quando o Sol nasceu pela primeira vez no oeste, no extremo leste da Terra-média os Homens despertaram. Nenhum Vala estava ali para recebê-los, e nenhum os chamou para Valinor.",
      "Os Homens são mortais. Depois de pouco tempo no mundo, partem para um destino que nem os Valar conhecem. Os Elfos chamam isso de Dádiva de Ilúvatar, e diz-se que com o passar das eras até os Poderes vieram a invejá-la.",
      "Melkor foi ao encontro deles antes de todos, e muitos caíram sob a sua sombra. Outros fugiram dele e marcharam para o oeste, e séculos depois os primeiros chegaram a Beleriand. Os Elfos os chamaram Atani, o Segundo Povo."
    ],
    fatos: [
      ["Atani", "O Segundo Povo. Em sindarin, Edain, nome que ficou para as três casas amigas dos Elfos."],
      ["Hildor", "Os Seguidores, outro nome élfico dos Homens."],
      ["A sombra", "Os Homens nunca contaram aos Elfos tudo o que aconteceu com eles no leste."]
    ],
    el: {w: "Atani", lang: "quenya", g: "o Segundo Povo", d: "em sindarin, Edain"},
    arte: "homens", galeria: ["homens-g1"]
  },
  {
    id: "maedhros", cap: 5, luz: "sol", data: "Primeiros anos do Sol",
    t: "Maedhros em Thangorodrim",
    ep: {txt: "Preso pela mão ao rochedo, entre o fogo e o céu, esperou a morte; e o que veio foi uma canção, e depois asas."},
    cits: [{txt: "Então Fingon, o valente, filho de Fingolfin, decidiu curar a discórdia que dividia os Noldor.", orig: "Then Fingon the valiant, son of Fingolfin, resolved to heal the feud that divided the Noldor", fonte: "O Silmarillion, cap. 13, Do Retorno dos Noldor"},
      {txt: "De repente, acima dele, longe e fraco, o seu canto foi retomado, e uma voz respondeu chamando por ele. Era Maedhros que cantava em meio ao seu tormento.", orig: "suddenly above him far and faint his song was taken up, and a voice answering called to him. Maedhros it was that sang amid his torment.", fonte: "O Silmarillion, cap. 13, Do Retorno dos Noldor"}],
    ler: "O Silmarillion, cap. 13, Do Retorno dos Noldor",
    p: [
      "Morgoth mandou dizer que devolveria um Silmaril em troca de paz. Maedhros, o filho mais velho de Fëanor, foi ao encontro com mais guerreiros do que o combinado, e Morgoth também. Os acompanhantes de Maedhros foram mortos, e ele foi levado a Angband.",
      "Morgoth o pendurou pelo pulso direito numa argola de aço, no alto de um penhasco das Thangorodrim. Ali ficou, em tormento, enquanto os irmãos não ousavam atacar.",
      "Fingon, filho de Fingolfin e amigo de Maedhros desde Valinor, foi sozinho procurá-lo. Cantou ao pé das montanhas uma canção dos Noldor, e Maedhros respondeu. Thorondor, rei das águias, levou Fingon até ele. Sem conseguir soltar a argola, Fingon cortou a mão de Maedhros e o trouxe de volta. Maedhros abriu mão do reinado, e Fingolfin passou a ser o rei dos Noldor."
    ],
    fatos: [
      ["Thorondor", "Rei das águias, mandado por Manwë para vigiar Morgoth do alto das Crissaegrim."],
      ["A mão esquerda", "Maedhros sobreviveu e passou a lutar com a esquerda, mais temível que antes."],
      ["A paz entre as casas", "O feito de Fingon fechou, por um tempo, a ferida de Losgar."]
    ],
    el: {w: "Russandol", lang: "quenya", g: "cabeça de cobre", d: "apelido de Maedhros entre os irmãos, pelo cabelo ruivo"},
    arte: "maedhros", galeria: ["maedhros-g1", "maedhros-g2"]
  },
  {
    id: "mereth-aderthad", cap: 5, luz: "sol", data: "P.E. 20 a 66",
    t: "A Festa da Reunião",
    ep: {txt: "Por uns dias comeram juntos os que tinham chegado da luz e os que tinham ficado no escuro; e ninguém perguntou em voz alta o que cada um tinha deixado para trás."},
    cits: [{txt: "Por isso ela ficou no Reino Escondido e morou com Melian, e aprendeu com ela grande saber e sabedoria.", orig: "Therefore she remained in the Hidden Kingdom, and abode with Melian, and of her learned great lore and wisdom", fonte: "O Silmarillion, cap. 15, Dos Noldor em Beleriand"},
      {txt: "Essa dor já passou, disse Galadriel; e eu queria aproveitar a alegria que sobrou aqui, sem ser perturbada pela memória.", orig: "For that woe is past,' said Galadriel; 'and I would take what joy is here left, untroubled by memory.", fonte: "O Silmarillion, cap. 15, Galadriel a Melian"}],
    ler: "O Silmarillion, cap. 13 e 15",
    p: [
      "No ano 20 do Sol, Fingolfin deu uma grande festa perto dos lagos de Ivrin, a Mereth Aderthad, a Festa da Reunião. Vieram os Noldor das três casas, os Elfos Cinzentos dos portos e das florestas, e os Elfos Verdes de Ossiriand. Foi um tempo de paz, e as línguas começaram a se misturar.",
      "Em Doriath, Galadriel ficou morando com Melian e aprendeu com ela muita coisa. Melian percebeu que havia uma tristeza nos Noldor que eles não contavam, e perguntou. Galadriel falou do Juramento e da morte das Árvores, mas não do sangue derramado em Alqualondë.",
      "A verdade chegou a Thingol pelos parentes de Olwë. Quando os filhos de Finarfin, que eram netos de Olwë pela mãe, vieram a Menegroth, Angrod contou tudo. Thingol ficou furioso. Recebeu a casa de Finarfin, que não tinha culpa, mas proibiu em todo o seu reino a língua dos Noldor. Desde então os Exilados falaram sindarin na Terra-média."
    ],
    fatos: [
      ["Ivrin", "Os lagos onde nasce o rio Narog, perto de Dor-lómin."],
      ["Galadriel", "Ficou em Doriath por longo tempo. Ali conheceu Celeborn, parente de Thingol."],
      ["A proibição", "O quenya virou uma língua de sábios, usada só entre os príncipes dos Noldor."]
    ],
    el: {w: "Mereth Aderthad", lang: "sindarin", g: "festa da reunião", d: "mereth, festa; aderthad, reencontro"},
    arte: "mereth-aderthad", foco: "50% 45%", galeria: ["mereth-aderthad-g1"]
  },
  {
    id: "mapa-beleriand", cap: 5, luz: "sol", tipo: "mapa", data: "Primeira Era",
    t: "O Mapa de Beleriand",
    cits: [{txt: "Por fim chegaram, na sua viagem, aos Lagos de Ivrin, e olharam com tristeza a profanação ali deixada pela passagem de Glaurung, o Dragão.", orig: "At length they came in their journeying to the Pools of Ivrin, and looked with grief on the defilement wrought there by the passage of Glaurung the Dragon", fonte: "O Silmarillion, cap. 21, De Túrin Turambar"}],
    intro: "Beleriand é o palco das guerras dos Elfos e dos Homens contra Morgoth. No fim da Era, a Guerra da Ira a afunda quase toda no mar. O mapa do randolfo traz os nomes em italiano e, no canto, Valinor.",
    mapa: "mapa-beleriand-randolfo",
    ler: "O Silmarillion, cap. 14, De Beleriand e Seus Reinos",
    pinos: [
      {x: 61, y: 9, n: "Angband", d: "A fortaleza de Morgoth, sob as Thangorodrim, as torres de pedra e fumaça."},
      {x: 35, y: 13, n: "Hithlum", d: "A Terra das Brumas, reino de Fingolfin e depois de Fingon."},
      {x: 55, y: 16, n: "Anfauglith", d: "A planície verde de Ard-galen, queimada na Dagor Bragollach. Ali foi a Nirnaeth."},
      {x: 59, y: 42, n: "Doriath", d: "O reino escondido de Thingol e Melian, protegido pelo Cinturão de Melian."},
      {x: 43, y: 48, n: "Nargothrond", d: "A cidade-fortaleza de Finrod, escavada à beira do rio Narog."},
      {x: 27, y: 41, n: "Falas", d: "O litoral de Círdan e dos seus portos, Brithombar e Eglarest."},
      {x: 86, y: 69, n: "Ossiriand", d: "A terra dos sete rios, onde Beren e Lúthien viveram depois de voltar."}
    ]
  },

  {
    id: "nargothrond-gondolin", cap: 5, luz: "sol", data: "Os primeiros séculos do Sol",
    t: "Nargothrond e Gondolin",
    ep: {txt: "Uns cavaram fundo na pedra, e outros esconderam a sua cidade entre montes que nenhum caminho alcançava; pois todos sabiam que a paz era emprestada."},
    cits: [{txt: "Não ames demais a obra das tuas mãos e as invenções do teu coração; e lembra que a verdadeira esperança dos Noldor está no Oeste, e vem do Mar.", orig: "Love not too well the work of thy hands and the devices of thy heart; and remember that the true hope of the Noldor lieth in the West, and cometh from the Sea.", fonte: "O Silmarillion, cap. 15 e 23, palavras de Ulmo a Turgon"}],
    ler: "O Silmarillion, cap. 15, Dos Noldor em Beleriand",
    p: [
      "Depois da Mereth Aderthad, a Festa da Reunião, os Noldor se espalharam por Beleriand. Finrod, filho de Finarfin, inspirado pelas Mil Cavernas de Thingol, pediu aos Anões que escavassem uma fortaleza na margem do rio Narog. Chamou-a Nargothrond, e por isso ganhou o nome de Felagund, o Escavador de Cavernas.",
      "Ulmo apareceu em sonho a Turgon e o levou a um vale escondido, Tumladen, cercado pelas Montanhas Circundantes. Ali Turgon construiu em segredo Gondolin, a cidade de pedra branca, à imagem de Tirion. A obra levou cinquenta e dois anos.",
      "Quando a cidade ficou pronta, Turgon levou para lá o seu povo, sem que ninguém de fora soubesse. Ulmo avisou que Gondolin seria o último dos reinos élficos a resistir a Morgoth, e que Turgon não devia amar demais a obra das próprias mãos."
    ],
    fatos: [
      ["Felagund", "Escavador de Cavernas, nome que os Anões deram a Finrod."],
      ["Tumladen", "O vale liso e verde no meio das Echoriath, as Montanhas Circundantes."],
      ["Mereth Aderthad", "A festa de Fingolfin junto às Fontes do Ivrin, que uniu por um tempo Noldor e Sindar."]
    ],
    el: {w: "Gondolin", lang: "sindarin", g: "a rocha oculta", d: "gond, pedra; dolen, escondido"},
    arte: "gondolin", galeria: ["nargothrond", "gondolin-g1"]
  },

  {
    id: "cerco-de-angband", cap: 5, luz: "sol", data: "P.E. 60 a 455",
    t: "O Cerco de Angband",
    ep: {txt: "Por quatro vezes cem anos guardaram o Norte, e a planície diante de Angband ficou verde; e os Noldor acharam que a paz duraria para sempre, e se enganaram."},
    cits: [{txt: "Naqueles dias a força dos Homens se somou ao poder dos Noldor, e a esperança deles era alta; e Morgoth estava estreitamente cercado.", orig: "in those days the strength of Men was added to the power of the Noldor, and their hope was high; and Morgoth was straitly enclosed.", fonte: "O Silmarillion, cap. 17, Da Vinda dos Homens ao Oeste"},
      {txt: "Rei é aquele que consegue manter o que é seu, ou o seu título é vão.", orig: "A king is he that can hold his own, or else his title is vain.", fonte: "O Silmarillion, cap. 13, palavras de Maedhros sobre Thingol"}],
    ler: "O Silmarillion, cap. 13, Do Retorno dos Noldor, e cap. 18",
    p: [
      "Sessenta anos depois do primeiro nascer do Sol, Morgoth testou os Noldor com um ataque e foi derrotado na Dagor Aglareb, a Batalha Gloriosa. Os príncipes então cercaram Angband pelo oeste, pelo sul e pelo leste, e o Cerco durou quase quatrocentos anos.",
      "Fingolfin governava em Hithlum, de onde vigiava a planície de Ard-galen. Os filhos de Fëanor guardavam o leste a partir do monte Himring, a fortaleza de Maedhros. Angrod e Aegnor, irmãos de Finrod, ocupavam as terras altas de Dorthonion. Atrás deles ficavam Nargothrond, Doriath e, escondida, Gondolin.",
      "Cerca de duzentos anos depois, Glaurung, o primeiro dos dragões, saiu de Angband pela primeira vez, ainda jovem. Fingon o enfrentou com arqueiros a cavalo e o fez voltar ferido. Morgoth ficou descontente, porque Glaurung tinha se mostrado antes da hora."
    ],
    fatos: [
      ["Dagor Aglareb", "A terceira batalha de Beleriand. Depois dela, o Cerco virou uma longa vigília."],
      ["Himring", "O monte frio no leste, onde Maedhros ergueu a sua fortaleza."],
      ["Glaurung", "O Pai dos Dragões, sem asas, que anda e queima. Ainda vai crescer."]
    ],
    el: {w: "Dagor Aglareb", lang: "sindarin", g: "a batalha gloriosa", d: "dagor, batalha; aglareb, glorioso"},
    arte: "cerco", galeria: ["cerco-g1", "cerco-g2"]
  },
  {
    id: "edain", cap: 5, luz: "sol", data: "c. P.E. 310 a 375",
    t: "Os Amigos dos Elfos",
    ep: {txt: "Ouviram uma música que não entendiam e choraram sem saber por quê; e assim se encontraram os Elfos e os Homens, à luz de uma fogueira, em Ossiriand."},
    cits: [{txt: "E um dos Homens, da casa de Bëor, há de vir, e o Cinturão de Melian não o deterá, pois um destino maior que o meu poder o mandará.", orig: "And one of Men, even of Bëor's house, shall indeed come, and the Girdle of Melian shall not restrain him, for doom greater than my power shall send him", fonte: "O Silmarillion, cap. 17, palavras de Melian"},
      {txt: "Bëor, o Velho, morreu depois de viver noventa e três anos, quarenta e quatro dos quais a serviço do rei Felagund.", orig: "Bëor the Old died when he had lived three and ninety years, for four and forty of which he had served King Felagund", fonte: "O Silmarillion, cap. 17, Da Vinda dos Homens ao Oeste"}],
    ler: "O Silmarillion, cap. 17, Da Vinda dos Homens ao Oeste",
    p: [
      "Por volta do ano 310 do Sol, Finrod, caçando a leste, encontrou num vale de Ossiriand um grupo de Homens dormindo junto ao fogo. Eram os primeiros a atravessar as Montanhas Azuis, liderados por Bëor, o Velho. Finrod pegou a harpa e cantou, e eles acordaram e ouviram, encantados.",
      "Depois do povo de Bëor vieram mais dois. Os Haladin, desconfiados e reservados, foram para a floresta de Brethil. Quando os Orcs os atacaram, Haleth, a filha do chefe, liderou a resistência, e o povo passou a se chamar Povo de Haleth. O terceiro povo, o maior, foi o de Marach, de onde veio Hador, o de Cabelo Dourado.",
      "Essas três casas foram chamadas de Edain, os Amigos dos Elfos. Serviram aos reis élficos, lutaram nas suas guerras e aprenderam com eles. Da Casa de Bëor viriam Barahir e Beren. Da de Hador, Húrin e Huor. E das duas, muito depois, os reis de Númenor."
    ],
    fatos: [
      ["Bëor", "Ficou a serviço de Finrod até a morte. Foi o primeiro dos Homens a morrer de velhice entre os Elfos."],
      ["Haleth", "Nunca se casou. O seu povo viveu em Brethil, guardando a Travessia do Teiglin."],
      ["Hador Lórindol", "O de Cabelo Dourado, senhor de Dor-lómin, vassalo de Fingolfin."]
    ],
    el: {w: "Edain", lang: "sindarin", g: "o Segundo Povo", d: "plural de Adan, Homem"},
    arte: "edain", galeria: ["edain-g1", "edain-g2"]
  },

  {
    id: "maeglin", cap: 5, luz: "sol", data: "c. P.E. 316 a 400",
    t: "Aredhel, Eöl e Maeglin",
    ep: {txt: "Nascido na floresta sem sol, cresceu olhando para uma luz que não tinha; e quando enfim a achou, quis tê-la só para si."},
    cits: [{txt: "Então ele o chamou Maeglin, que é Olhar Agudo, pois percebeu que os olhos do filho eram mais penetrantes que os seus.", orig: "Then he called him Maeglin, which is Sharp Glance, for he perceived that the eyes of his son were more piercing than his own", fonte: "O Silmarillion, cap. 16, De Maeglin"},
      {txt: "Só pelas espadas dos Noldor são defendidos os teus bosques sem sol. E aqui eu sou Rei.", orig: "By the swords of the Noldor alone are your sunless woods defended ... And here I am King", fonte: "O Silmarillion, cap. 16, palavras de Turgon a Eöl"}],
    ler: "O Silmarillion, cap. 16, De Maeglin",
    p: [
      "Aredhel, irmã de Turgon, cansou-se da vida escondida em Gondolin e pediu para sair. Perdeu-se da escolta nas sombras perto de Nan Dungortheb e entrou em Nan Elmoth, a floresta escura onde morava Eöl, o Elfo Escuro, ferreiro e amigo dos Anões. Eöl a tomou por esposa, e ela teve um filho.",
      "Eöl chamou o menino de Maeglin, o de Olhar Agudo. Quando cresceu, Maeglin ouviu da mãe as histórias de Gondolin e dos Noldor, e os dois fugiram para a cidade escondida. Eöl os seguiu. Diante de Turgon, recusou-se a ficar e atirou no filho um dardo envenenado, mas Aredhel se pôs na frente e morreu do ferimento.",
      "Eöl foi lançado do alto das muralhas de Gondolin e, ao cair, amaldiçoou o filho, dizendo que ele morreria da mesma morte. Maeglin ficou na cidade, tornou-se grande entre os Noldor e amou em segredo a prima Idril, que não o queria. Desse amor sem saída viria a traição."
    ],
    fatos: [
      ["Eöl", "O Elfo Escuro de Nan Elmoth, parente de Thingol. Forjou as espadas negras Anglachel e Anguirel."],
      ["A maldição", "Eöl caiu do Caragdûr, o rochedo das muralhas. Maeglin morreria do mesmo jeito, na queda de Gondolin."],
      ["Idril", "Filha de Turgon. Desconfiou de Maeglin desde o começo."]
    ],
    el: {w: "Maeglin", lang: "sindarin", g: "olhar agudo", d: "maeg, agudo; glîn, olhar"},
    arte: "maeglin", foco: "50% 45%", galeria: ["maeglin-g1", "maeglin-g2"]
  },

  /* ================= VII. A RUÍNA DE BELERIAND ================= */
  {
    id: "bragollach", cap: 6, luz: "sol", data: "P.E. 455 a 457",
    t: "A Dagor Bragollach",
    sub: "A Batalha da Chama Súbita",
    ep: {txt: "Veio o fogo do Norte numa noite de inverno, e a planície verde virou cinza; e assim acabou a longa paz que os Noldor tinham julgado eterna."},
    cits: [{txt: "Então Fingolfin viu, ou assim lhe pareceu, a ruína total dos Noldor e a derrota sem remédio de todas as suas casas.", orig: "Then Fingolfin beheld (as it seemed to him) the utter ruin of the Noldor, and the defeat beyond redress of all their houses", fonte: "O Silmarillion, cap. 18, Da Ruína de Beleriand"}],
    ler: "O Silmarillion, cap. 18, Da Ruína de Beleriand e da Queda de Fingolfin",
    p: [
      "Depois de quase quatrocentos anos de cerco, Morgoth atacou numa noite de inverno. Rios de chamas desceram das Thangorodrim e queimaram a planície de Ard-galen, que passou a se chamar Anfauglith, a Poeira Sufocante. À frente vinha Glaurung, já adulto, com os Balrogs e exércitos de Orcs.",
      "O Cerco de Angband se rompeu. Angrod e Aegnor, irmãos de Finrod, morreram nas terras altas de Dorthonion. Finrod, cercado no Pântano de Serech, foi salvo por Barahir e pelos Homens de Bëor. Em agradecimento, deu a Barahir o seu anel e jurou ajudar a ele e à sua casa em qualquer necessidade.",
      "Dois anos depois, Sauron tomou a torre de Minas Tirith, na ilha do Sirion, que Finrod tinha construído. A ilha passou a se chamar Tol-in-Gaurhoth, a Ilha dos Lobisomens, e Sauron fez dela a sua fortaleza."
    ],
    fatos: [
      ["Anfauglith", "A planície queimada diante de Angband. Ali seria travada a Nirnaeth."],
      ["O Anel de Barahir", "Passou de pai para filho por milênios e chegou a Aragorn, na Terceira Era."],
      ["O fim do Cerco", "Daí em diante, os Noldor nunca mais tiveram a iniciativa da guerra."]
    ],
    el: {w: "Dagor Bragollach", lang: "sindarin", g: "a batalha da chama súbita", d: "dagor, batalha; bragol, súbito; lach, chama"},
    arte: "bragollach", galeria: ["bragollach-g1", "bragollach-g2"]
  },
  {
    id: "fingolfin-morgoth", cap: 6, luz: "sol", data: "P.E. 456",
    t: "Fingolfin diante de Morgoth",
    ep: {txt: "Sozinho cavalgou até os portões de ferro e bateu neles com a trompa; e dentro, nas profundezas, aquele que se dizia Rei do Mundo teve de sair."},
    cits: [{txt: "Ele saiu vestido de armadura negra, e ficou diante do Rei como uma torre, coroado de ferro. Mas Fingolfin brilhava sob a sua sombra como uma estrela.", orig: "he issued forth clad in black armour; and he stood before the King like a tower, iron-crowned ... But Fingolfin gleamed beneath it as a star", fonte: "O Silmarillion, cap. 18, Da Queda de Fingolfin"},
      {txt: "Assim morreu Fingolfin, Grande Rei dos Noldor, o mais orgulhoso e valente dos reis élficos de outrora.", orig: "Thus died Fingolfin, High King of the Noldor, most proud and valiant of the Elven-kings of old.", fonte: "O Silmarillion, cap. 18, Da Queda de Fingolfin"}],
    ler: "O Silmarillion, cap. 18, Da Ruína de Beleriand e da Queda de Fingolfin",
    p: [
      "Ao saber que tudo estava perdido, Fingolfin, tomado de fúria e desespero, montou Rochallor e cavalgou sozinho pela Anfauglith. Chegou aos portões de Angband, tocou a trompa e desafiou Morgoth a combate singular, chamando-o de covarde e senhor de escravos.",
      "Morgoth saiu, enorme, de armadura negra e coroa de ferro, armado com Grond, o Martelo do Mundo Subterrâneo. Fingolfin, com a espada Ringil, que brilhava como gelo, o feriu sete vezes, e sete vezes Morgoth gritou de dor. Mas o rei se cansou, tropeçou, e Morgoth o derrubou e pisou no seu pescoço.",
      "Com o último golpe, Fingolfin feriu o pé de Morgoth, que mancou para sempre. Thorondor desceu, rasgou o rosto de Morgoth e levou o corpo do rei para as Montanhas Circundantes, onde Turgon ergueu um monte de pedras sobre ele. Fingon passou a ser o Grande Rei dos Noldor."
    ],
    fatos: [
      ["Ringil", "A espada de Fingolfin, fria e brilhante como gelo."],
      ["Grond", "O martelo de Morgoth. O aríete de Sauron que quebrou o portão de Minas Tirith recebeu o seu nome."],
      ["O pé ferido", "Desde esse dia, Morgoth mancou de um pé, e a dor nunca passou."]
    ],
    el: {w: "Ringil", lang: "sindarin", g: "estrela fria", d: "ring, frio; gil, estrela"},
    arte: "fingolfin-morgoth", galeria: ["fingolfin-morgoth-g1", "fingolfin-morgoth-g2"]
  },
  {
    id: "beren-luthien", cap: 6, luz: "sol", data: "P.E. 460 a 465",
    t: "Beren e Lúthien",
    ep: {txt: "Do outro lado das montanhas veio um homem gasto pela guerra; e ao vê-la dançar entre as cicutas, esqueceu a fome, o frio e o próprio nome."},
    cits: [{txt: "Lúthien era a mais bela de todos os Filhos de Ilúvatar.", orig: "the most beautiful of all the Children of Ilúvatar", fonte: "O Silmarillion, cap. 19, De Beren e Lúthien"},
      {txt: "Vagando no verão pelos bosques de Neldoreth, ele encontrou Lúthien ao entardecer, sob a lua nascente, enquanto ela dançava sobre a relva que não murcha.", orig: "wandering in the summer in the woods of Neldoreth [Beren] came upon Lúthien ... at a time of evening under moonrise, as she danced upon the unfading grass", fonte: "O Silmarillion, cap. 19, De Beren e Lúthien"}],
    ler: "O Silmarillion, cap. 19, De Beren e Lúthien",
    p: [
      "Depois da Bragollach, Barahir resistiu nas terras altas de Dorthonion com doze companheiros. Traídos por Gorlim, foram mortos pelos Orcs de Sauron. Só Beren, filho de Barahir, escapou. Recuperou o anel de Finrod da mão cortada do pai e passou anos sozinho, até atravessar as montanhas e o vale de terror de Nan Dungortheb.",
      "Chegou a Doriath através do Cinturão de Melian, porque o seu destino era maior que o encanto. Numa clareira de Neldoreth, numa noite de verão, viu Lúthien dançando ao som da flauta de Daeron. Chamou-a de Tinúviel, o rouxinol, e ela o amou.",
      "Thingol não aceitou que um mortal pedisse a sua filha. Para se livrar dele sem matá-lo, pôs um preço que julgava impossível: um Silmaril da coroa de Morgoth. Beren aceitou e partiu. Melian disse que, com isso, Thingol tinha condenado a filha ou a si mesmo."
    ],
    fatos: [
      ["Gorlim", "Entregou os companheiros a Sauron em troca de rever a esposa, que já estava morta. Foi enganado."],
      ["Daeron", "O menestrel do rei, que também amava Lúthien e acabou traindo os dois."],
      ["O preço", "Thingol esperava que Beren morresse no caminho. O Juramento de Fëanor entraria na história."]
    ],
    el: {w: "Tinúviel", lang: "sindarin", g: "filha do crepúsculo", d: "o rouxinol; tinnu, crepúsculo; iell, filha"},
    arte: "beren-luthien", galeria: ["beren-luthien-g1", "beren-luthien-g2"]
  },
  {
    id: "tol-in-gaurhoth", cap: 6, luz: "sol", data: "P.E. 465",
    t: "Finrod em Tol-in-Gaurhoth",
    ep: {txt: "Cantaram um contra o outro, o rei e o feiticeiro, e as paredes da torre tremeram; e no fim a canção do escuro foi mais forte."},
    cits: [{txt: "Então, súbito, Felagund, oscilando, cantou em resposta um canto de resistência.", orig: "Then sudden Felagund there swaying / Sang in answer a song of staying", fonte: "O Silmarillion, cap. 19, versos da Balada de Leithian"},
      {txt: "E o túmulo verde de Finrod, filho de Finarfin, o mais belo de todos os príncipes dos Elfos, permaneceu intocado.", orig: "the green grave of Finrod Finarfin's son, fairest of all the princes of the Elves, remained inviolate", fonte: "O Silmarillion, cap. 19, De Beren e Lúthien"}],
    ler: "O Silmarillion, cap. 19, De Beren e Lúthien",
    p: [
      "Beren foi a Nargothrond pedir a ajuda prometida a Finrod. Celegorm e Curufin, filhos de Fëanor que viviam ali, lembraram o povo do Juramento e o voltaram contra a empresa. Finrod deixou a coroa ao irmão Orodreth e partiu com Beren e só dez companheiros fiéis.",
      "Disfarçados de Orcs, foram descobertos por Sauron em Tol-in-Gaurhoth. Finrod e Sauron travaram um duelo de canções de poder, e Sauron venceu. Os companheiros foram jogados num poço, e um lobisomem vinha a cada noite devorar um deles.",
      "Quando chegou a vez de Beren, Finrod rompeu as correntes e lutou com o lobo de mãos nuas. Matou-o, mas morreu ali, ferido, cumprindo a promessa feita a Barahir. Diz-se que depois saiu dos salões de Mandos e voltou a viver em Valinor, ao lado do pai."
    ],
    fatos: [
      ["Celegorm e Curufin", "Queriam o Silmaril para si, e Nargothrond para eles."],
      ["Orodreth", "Ficou como rei de Nargothrond. Morreria na queda da cidade."],
      ["Felagund", "Finrod foi o mais amado dos Noldor, entre Elfos e Homens."]
    ],
    el: {w: "Tol-in-Gaurhoth", lang: "sindarin", g: "a ilha dos lobisomens", d: "tol, ilha; gaur, lobisomem; hoth, hoste"},
    arte: "tol-in-gaurhoth", galeria: ["tol-in-gaurhoth-g1", "tol-in-gaurhoth-g2"]
  },
  {
    id: "silmaril-tomada", cap: 6, luz: "sol", data: "P.E. 466",
    t: "Um Silmaril da Coroa de Ferro",
    ep: {txt: "Com um cão e uma canção ela desfez a torre do feiticeiro; e depois, diante do trono de ferro, fez o Senhor do Escuro dormir."},
    cits: [{txt: "De súbito ela escapou da vista dele, e das sombras começou um canto de beleza tão excelsa.", orig: "Then suddenly she eluded his sight, and out of the shadows began a song of such surpassing loveliness", fonte: "O Silmarillion, cap. 19, Lúthien diante de Morgoth"},
      {txt: "Os Silmarils na coroa da cabeça de Morgoth arderam de súbito com um brilho de chama branca.", orig: "the Silmarils in the crown on Morgoth's head blazed forth suddenly with a radiance of white flame", fonte: "O Silmarillion, cap. 19, De Beren e Lúthien"}],
    ler: "O Silmarillion, cap. 19, De Beren e Lúthien",
    p: [
      "Lúthien, sabendo do perigo, fugiu de Doriath. Celegorm e Curufin a prenderam em Nargothrond, mas Huan, o grande cão de Valinor que servia Celegorm, a ajudou a escapar. Os dois chegaram a Tol-in-Gaurhoth. Huan matou Draugluin, e quando Sauron veio em forma de lobo, Huan o venceu. Lúthien tomou a ilha, e Sauron fugiu em forma de vampiro.",
      "Beren e Lúthien seguiram para Angband disfarçados, ele na pele de Draugluin e ela como Thuringwethil, a mensageira-morcego de Sauron. Diante do trono de Morgoth, Lúthien cantou e lançou sobre ele um sono pesado. Morgoth caiu, e a coroa rolou da sua cabeça.",
      "Beren cortou um Silmaril com a faca Angrist, e a joia não o queimou. Tentou levar outro, mas a faca se partiu e um fragmento feriu o rosto de Morgoth, que se mexeu no sono. Na saída, Carcharoth, o maior dos lobos, arrancou a mão de Beren que segurava o Silmaril e a engoliu."
    ],
    fatos: [
      ["Huan", "O cão de Oromë. Estava destinado a morrer só diante do maior lobo que já tivesse existido."],
      ["Angrist", "A faca feita por Telchar, que Beren tomou de Curufin. Cortava ferro como madeira."],
      ["Carcharoth", "Criado por Morgoth com a sua própria mão, para ser esse lobo."]
    ],
    el: {w: "Carcharoth", lang: "sindarin", g: "goela vermelha", d: "o lobo de Angband"},
    arte: "silmaril-tomada", galeria: ["silmaril-tomada-g1", "silmaril-tomada-g2"]
  },
  {
    id: "caca-ao-lobo", cap: 6, luz: "sol", data: "P.E. 467",
    t: "A Caça ao Lobo",
    ep: {txt: "E ela cantou diante de Mandos a canção mais triste que o mundo há de ouvir; e o que nunca se dobrava se dobrou."},
    cits: [{txt: "O canto de Lúthien diante de Mandos foi o mais belo já tecido em palavras, e o mais triste que o mundo há de ouvir.", orig: "The song of Lúthien before Mandos was the song most fair that ever in words was woven, and the song most sorrowful that ever the world shall hear.", fonte: "O Silmarillion, cap. 19, De Beren e Lúthien"},
      {txt: "Assim, só ela, dentre os Eldalië, morreu de fato, e deixou o mundo há muito tempo.", orig: "So it was that alone of the Eldalië she has died indeed, and left the world long ago.", fonte: "O Silmarillion, cap. 19, De Beren e Lúthien"}],
    ler: "O Silmarillion, cap. 19, De Beren e Lúthien",
    p: [
      "O Silmaril queimava Carcharoth por dentro. Enlouquecido, o lobo atravessou o Cinturão de Melian e devastou Doriath. Beren e Lúthien, levados de Angband pelas águias, voltaram a Thingol. Beren disse que o Silmaril estava na sua mão, e mostrou o braço sem a mão.",
      "Thingol se abrandou e consentiu no casamento. Com Beren, Mablung, Beleg e Huan, saiu para a Caça ao Lobo. Carcharoth feriu Beren de morte, e Huan matou o lobo, morrendo também, como fora profetizado. Mablung tirou o Silmaril do ventre da fera, e Beren o entregou a Thingol antes de morrer.",
      "O espírito de Lúthien deixou o corpo e foi para os salões de Mandos. Ali ela cantou, e Mandos se comoveu como nunca antes. Os Valar lhe deram uma escolha, e Lúthien escolheu a mortalidade para voltar com Beren. Os dois viveram em Tol Galen, em Ossiriand, e morreram como os Homens morrem."
    ],
    fatos: [
      ["A escolha de Lúthien", "Arwen faria a mesma escolha, muito depois, por Aragorn."],
      ["Tol Galen", "A ilha verde no rio Adurant, onde viveram depois de voltar."],
      ["Dior", "O filho dos dois, herdeiro de Thingol, meio Elfo, meio Homem e com sangue de Maia."]
    ],
    el: {w: "Erchamion", lang: "sindarin", g: "o de uma só mão", d: "er, um; cam, mão. O nome de Beren depois de Angband"},
    arte: "caca-ao-lobo", galeria: ["caca-ao-lobo-g1", "caca-ao-lobo-g2"]
  },
  {
    id: "nirnaeth", cap: 6, luz: "sol", data: "P.E. 472",
    t: "A Nirnaeth Arnoediad",
    sub: "A Batalha das Lágrimas Inumeráveis",
    ep: {txt: "Vermelho foi aquele dia nos campos do Norte, e longa a noite que veio depois; mas a voz do último homem de pé não se calou até que o levassem."},
    cits: [{txt: "Por último, Húrin ficou sozinho. E a cada vez que matava, Húrin gritava: Aurë entuluva! O dia há de voltar!", orig: "Last of all Húrin stood alone ... and each time that he slew Húrin cried: 'Aurë entuluva! Day shall come again!'", fonte: "O Silmarillion, cap. 20, Da Quinta Batalha"},
      {txt: "De todos os feitos de guerra que os pais dos Homens realizaram pelos Eldar, a última resistência dos Homens de Dor-lómin é a mais famosa.", orig: "of all the deeds of war that the fathers of Men wrought in behalf of the Eldar, the last stand of the Men of Dor-lómin is most renowned.", fonte: "O Silmarillion, cap. 20, Da Quinta Batalha"}],
    ler: "O Silmarillion, cap. 20, Da Quinta Batalha",
    p: [
      "Maedhros reuniu a última grande aliança de Elfos e Homens contra Angband. O plano era atacar por dois lados, Fingon pelo oeste e Maedhros pelo leste, mas Maedhros se atrasou, enganado por Uldor. Diante dos muros, os servos de Morgoth mataram o arauto Gelmir à vista de todos, e o irmão dele, Gwindor, avançou sem esperar o sinal. A batalha começou fora da hora.",
      "Os Orientais de Uldor trocaram de lado no meio da luta. Fingon caiu diante de Gothmog, senhor dos Balrogs. Húrin e Huor seguraram a retaguarda para que Turgon voltasse a Gondolin, e Húrin, o último de pé, gritou setenta vezes antes de ser levado. Os mortos foram empilhados no meio do deserto, e ali a grama cresceu verde e alta."
    ],
    fatos: [
      ["Haudh-en-Ndengin", "A Colina dos Mortos, no meio da Anfauglith. Nada de Morgoth ousava pisar nela."],
      ["A traição", "Os Orientais de Ulfang e Uldor passaram para o lado de Morgoth, e a batalha virou."],
      ["Turgon a salvo", "Graças a Húrin e Huor, Gondolin continuou escondida por mais de setenta anos."]
    ],
    el: {w: "Nirnaeth Arnoediad", lang: "sindarin", g: "lágrimas inumeráveis", d: "nirnaeth, lamento, choro; arnoediad, sem conta"},
    arte: "nirnaeth-matej", foco: "50% 55%", galeria: ["gothmog-fingon-tuli", "nirnaeth-lome"]
  },
  {
    id: "turin", cap: 6, luz: "sol", data: "P.E. 472 a 489",
    t: "Túrin, Filho de Húrin",
    ep: {txt: "Sobre ele caiu a maldição como sombra de asa, e para onde quer que fosse ela chegava antes; e o que ele mais amava, perdia."},
    cits: [{txt: "A sombra do meu propósito jaz sobre Arda, e tudo o que há nela se curva, devagar e com certeza, à minha vontade.", orig: "The shadow of my purpose lies upon Arda, and all that is in it bends slowly and surely to my will.", fonte: "Contos Inacabados, Narn i Hîn Húrin, palavras de Morgoth a Húrin"},
      {txt: "Então Morgoth amaldiçoou Húrin, Morwen e os seus filhos, e lançou um destino sobre eles.", orig: "Then Morgoth cursed Húrin and Morwen and their offspring, and set a doom upon them", fonte: "O Silmarillion, cap. 20, Da Quinta Batalha"}],
    ler: "O Silmarillion, cap. 21, De Túrin Turambar; e Os Filhos de Húrin",
    p: [
      "Húrin, levado a Angband, recusou revelar onde ficava Gondolin. Morgoth o pôs numa cadeira no alto das Thangorodrim e amaldiçoou a sua família: Húrin veria, com os olhos de Morgoth, tudo de mau que acontecesse aos seus. Morwen, a esposa, mandou o filho Túrin para Doriath, para ser criado por Thingol.",
      "Túrin cresceu como guerreiro, orgulhoso e sombrio. Num desentendimento, causou a morte de Saeros e fugiu de Doriath, achando que seria condenado. Viveu entre fora da lei e tomou o nome de Neithan, o Injustiçado. Beleg, o arqueiro, seu amigo, o encontrou e ficou com ele.",
      "Os Orcs capturaram Túrin em Amon Rûdh, traído por Mîm, o Anão. Beleg o resgatou, mas, no escuro, Túrin acordou confuso, achou que Beleg era um Orc e o matou com a própria espada do amigo. Quando viu o que tinha feito, ficou muito tempo mudo de dor."
    ],
    fatos: [
      ["A maldição", "Morgoth disse que onde os seus fossem a sua vontade iria junto. E foi assim."],
      ["Beleg Cúthalion", "O Arco Forte, o maior arqueiro de Doriath, amigo fiel até o fim."],
      ["Mîm", "Um dos Anões Miúdos. Deu abrigo a Túrin e depois o vendeu aos Orcs."]
    ],
    el: {w: "Turambar", lang: "quenya", g: "senhor do destino", d: "turë, domínio; ambar, destino. O nome que Túrin tomou por último"},
    arte: "turin", galeria: ["turin-g1", "turin-g2"]
  },
  {
    id: "queda-nargothrond", cap: 6, luz: "sol", data: "P.E. 490 a 495",
    t: "A Queda de Nargothrond",
    ep: {txt: "E o dragão veio pela margem do rio, e a ponte que Túrin mandara erguer foi a sua estrada."},
    cits: [{txt: "Filho adotivo ingrato, fora da lei, matador do amigo, ladrão de amor, usurpador de Nargothrond, capitão temerário e desertor dos teus.", orig: "Thankless fosterling, outlaw, slayer of thy friend, thief of love, usurper of Nargothrond, captain foolhardy, and deserter of thy kin.", fonte: "O Silmarillion, cap. 21, palavras de Glaurung a Túrin"},
      {txt: "O fio de Gurthang brilhava como chama; mas Glaurung segurou o seu sopro, abriu os olhos de serpente e fitou Túrin.", orig: "the edges of Gurthang shone as with flame; but Glaurung withheld his blast, and opened wide his serpent-eyes and gazed upon Túrin", fonte: "O Silmarillion, cap. 21, De Túrin Turambar"}],
    ler: "O Silmarillion, cap. 21, De Túrin Turambar",
    p: [
      "Túrin chegou a Nargothrond com Gwindor, que escapara de Angband. Ali ficou conhecido como Mormegil, a Espada Negra, porque refez Anglachel, a espada de Beleg, e a chamou Gurthang. Finduilas, filha de Orodreth, que estava prometida a Gwindor, se apaixonou por ele.",
      "Túrin convenceu o rei a abandonar a guerra escondida e a lutar às claras, e mandou fazer uma grande ponte sobre o Narog. Ulmo mandou avisar que derrubassem a ponte. Túrin não ouviu. Morgoth mandou Glaurung com um exército, e Nargothrond foi derrotada no campo de Tumhalad, onde Orodreth e Gwindor morreram.",
      "Glaurung atravessou a ponte e saqueou a cidade. Diante do dragão, Túrin ficou preso pelo seu olhar e não pôde salvar Finduilas, levada pelos Orcs. Glaurung o mandou para o norte, atrás da mãe e da irmã, com mentiras. Finduilas morreu no caminho, perto da Travessia do Teiglin."
    ],
    fatos: [
      ["Mormegil", "A Espada Negra, nome que os Elfos deram a Túrin em Nargothrond."],
      ["Gurthang", "Ferro da Morte. A espada negra, refeita de Anglachel."],
      ["O aviso de Ulmo", "Chegou por dois mensageiros vindos do sul. Túrin o desprezou."]
    ],
    el: {w: "Nargothrond", lang: "sindarin", g: "o grande salão escavado do Narog", d: "Narog, o rio; ost, fortaleza; rond, salão abobadado"},
    arte: "queda-nargothrond", galeria: ["queda-nargothrond-g1", "queda-nargothrond-g2"]
  },
  {
    id: "morte-glaurung", cap: 6, luz: "sol", data: "P.E. 496 a 501",
    t: "Cabed-en-Aras",
    ep: {txt: "Ela não sabia quem era, e ele não sabia quem ela era; e o dragão sabia, e esperou."},
    cits: [{txt: "Adeus, ó duas vezes amada! A Túrin Turambar turun ambartanen: senhor do destino pelo destino dominado! Ó feliz de estar morta!", orig: "Farewell, O twice beloved! A Túrin Turambar turun ambartanen: master of doom by doom mastered! O happy to be dead!", fonte: "O Silmarillion, cap. 21, as últimas palavras de Nienor"},
      {txt: "Ela se alegrou com a luz como se fosse uma coisa nova, e tudo o mais que via lhe parecia novo e estranho.", orig: "she rejoiced in light as it were a new thing, and all things else that she saw seemed new and strange", fonte: "O Silmarillion, cap. 21, De Túrin Turambar"}],
    ler: "O Silmarillion, cap. 21, De Túrin Turambar",
    p: [
      "Morwen e a filha Nienor saíram de Doriath em busca de Túrin. Diante de Glaurung, Nienor olhou nos seus olhos, e o dragão lançou sobre ela um esquecimento total. Ela fugiu pela floresta e foi encontrada por Túrin em Brethil, sem lembrar nem do próprio nome. Ele a chamou de Níniel, a Donzela das Lágrimas.",
      "Túrin, agora com o nome de Turambar, Senhor do Destino, casou com ela. Quando Glaurung veio contra Brethil, Túrin desceu ao desfiladeiro de Cabed-en-Aras, subiu pela outra margem e cravou Gurthang no ventre do dragão. Ao morrer, Glaurung tirou o encanto de Nienor e contou a verdade.",
      "Nienor, sabendo que era irmã do marido e que esperava um filho dele, se atirou no desfiladeiro. Túrin, ao saber, pediu à espada que o matasse, e diz-se que Gurthang respondeu que sim. Foram enterrados ali, e a pedra leva o nome de Nienor, embora ela nunca tenha sido achada."
    ],
    fatos: [
      ["Cabed-en-Aras", "O Salto do Cervo, desfiladeiro do Teiglin. Depois se chamou Cabed Naeramarth, o Salto do Destino Terrível."],
      ["Brandir", "O chefe coxo de Brethil, que amava Níniel. Túrin o matou injustamente."],
      ["Húrin", "Viu tudo de Thangorodrim, como Morgoth tinha prometido."]
    ],
    el: {w: "Níniel", lang: "sindarin", g: "a donzela das lágrimas", d: "nîn, lágrima"},
    arte: "morte-glaurung", galeria: ["morte-glaurung-g1", "morte-glaurung-g2"]
  },
  {
    id: "hurin-libertado", cap: 6, luz: "sol", data: "P.E. 500 a 502",
    t: "Húrin Libertado",
    ep: {txt: "Soltaram o velho para que andasse pelo mundo espalhando a dor que lhe tinham ensinado; e ele foi, e onde pisou as coisas foram caindo."},
    cits: [{txt: "Recebe a tua paga pela bela guarda dos meus filhos e da minha mulher! Thingol de Doriath!", orig: "Receive thou thy fee for thy fair keeping of my children and my wife! Thingol of Doriath!", fonte: "O Silmarillion, cap. 22, Da Ruína de Doriath, palavras de Húrin"}],
    ler: "O Silmarillion, cap. 22; Os Filhos de Húrin, cap. 18",
    p: [
      "Depois de vinte e oito anos preso em Thangorodrim, obrigado a ver pelos olhos de Morgoth tudo o que acontecia aos seus, Húrin foi solto. Morgoth fingiu piedade. Queria que ele levasse a maldição para onde fosse.",
      "Húrin foi até as montanhas que cercavam Gondolin e chamou por Turgon, mas a passagem não se abriu, e os espiões de Morgoth viram onde ele tinha gritado. Desceu até Brethil e achou, junto à pedra que marcava o túmulo dos filhos, Morwen, velha e perdida. Ela morreu ao pôr do sol, com a mão dele na sua.",
      "Húrin juntou uns fora da lei e foi a Nargothrond, onde Mîm, o anão, guardava o tesouro de Glaurung. Matou Mîm e levou a Thingol a única coisa que tirou de lá, o Nauglamír, dizendo que era paga pela guarda da sua família. Melian o fez ver que tinha sido enganado, e ele foi embora para morrer no mar."
    ],
    fatos: [
      ["A visão", "Morgoth o pôs numa cadeira no alto de Thangorodrim, de onde via tudo o que ele quisesse mostrar."],
      ["Mîm", "O último dos Anões Pequenos, que tinha traído Túrin em Amon Rûdh."],
      ["O Nauglamír", "O colar dos Anões feito para Finrod. O ouro dele levaria Doriath à ruína."]
    ],
    el: {w: "Thalion", lang: "sindarin", g: "o firme", d: "o apelido de Húrin, que não se curvou a Morgoth"},
    arte: "hurin-libertado", foco: "50% 45%", galeria: ["hurin-libertado-g1"]
  },
  {
    id: "ruina-doriath", cap: 6, luz: "sol", data: "P.E. 502 a 506",
    t: "A Ruína de Doriath",
    ep: {txt: "Por uma joia e um colar um rei morreu em seu próprio salão; e o reino que nenhum inimigo tinha atravessado caiu por dentro."},
    cits: [{txt: "Como ousais, vós de raça rude, exigir algo de mim, Elu Thingol, Senhor de Beleriand?", orig: "How do ye of uncouth race dare to demand aught of me, Elu Thingol, Lord of Beleriand", fonte: "O Silmarillion, cap. 22, Da Ruína de Doriath"},
      {txt: "Quando o sol se pôs, Morwen suspirou e apertou a mão dele, e ficou imóvel; e Húrin soube que ela tinha morrido.", orig: "when the sun went down Morwen sighed and clasped his hand, and was still; and Húrin knew that she died.", fonte: "O Silmarillion, cap. 22, Da Ruína de Doriath"}],
    ler: "O Silmarillion, cap. 22, Da Ruína de Doriath",
    p: [
      "Húrin, solto por Morgoth, trouxe a Thingol o Nauglamír, o Colar dos Anões, tirado dos tesouros de Nargothrond. Thingol pediu aos Anões de Nogrod que pusessem nele o Silmaril. Os Anões, tomados de cobiça, exigiram a joia, e quando Thingol os insultou, mataram o rei em Menegroth.",
      "Melian, de luto, deixou a Terra-média e voltou a Valinor. O Cinturão sumiu, e os Anões de Nogrod invadiram Doriath e saquearam Menegroth. Beren, com os Elfos Verdes, os emboscou na volta e recuperou o colar, que Lúthien passou a usar.",
      "Depois da morte de Beren e Lúthien, o Silmaril foi para Dior, o filho deles, que reergueu Doriath. Os filhos de Fëanor exigiram a joia e atacaram. Foi o Segundo Fratricídio. Dior morreu, e com ele Celegorm, Curufin e Caranthir. Elwing, filha de Dior, escapou com o Silmaril para as Fozes do Sirion."
    ],
    fatos: [
      ["Nauglamír", "O colar feito por Anões para Finrod, o mais famoso dos seus trabalhos."],
      ["Melian", "Partiu para os jardins de Lórien e não voltou mais à Terra-média."],
      ["Elwing", "Levou o Silmaril para o sul. A joia chegaria a Eärendil."]
    ],
    el: {w: "Nauglamír", lang: "sindarin", g: "a joia dos anões", d: "naug, anão; mîr, joia"},
    arte: "ruina-doriath", galeria: ["ruina-doriath-g1", "ruina-doriath-g2"]
  },
  {
    id: "tuor-voronwe", cap: 6, luz: "sol", data: "P.E. 495 a 496",
    t: "Tuor e Voronwë",
    ep: {txt: "Um senhor das águas saiu do mar na tempestade e falou com um homem sozinho na praia; e o homem foi, levando um recado que ninguém queria ouvir."},
    cits: [{txt: "Se eu escolho te mandar, Tuor, filho de Huor, então não acredites que a tua única espada não vale o envio.", orig: "If I choose to send thee, Tuor son of Huor, then believe not that thy one sword is not worth the sending.", fonte: "Contos Inacabados, Da vinda de Tuor a Gondolin, palavras de Ulmo"},
      {txt: "Dizem que ele foi o primeiro dos Homens a chegar ao Grande Mar, e que ninguém, a não ser os Eldar, sentiu mais fundo a saudade que ele traz.", orig: "It is said that he was the first of Men to reach the Great Sea, and that none, save the Eldar, have ever felt more deeply the longing that it brings.", fonte: "Contos Inacabados, Da vinda de Tuor a Gondolin"}],
    ler: "Contos Inacabados, Da vinda de Tuor a Gondolin",
    p: [
      "Tuor, filho de Huor e primo de Túrin, foi criado pelos Elfos de Mithrim e depois escravo dos Orientais. Fugiu e viveu sozinho nas montanhas. Ulmo o guiou por uma passagem subterrânea até o mar, e sete cisnes o levaram a Vinyamar, a antiga casa de Turgon, onde estavam guardados uma armadura, um escudo e uma espada à espera de um mensageiro.",
      "Na praia, numa tempestade, Ulmo saiu do mar em pessoa e lhe deu uma capa de sombra e um recado para Turgon: abandonar Gondolin e fugir para o mar, porque a Maldição de Mandos estava perto do fim.",
      "Tuor encontrou Voronwë, o único sobrevivente dos navios que Turgon tinha mandado ao Oeste. Voronwë o guiou pelo inverno terrível, quando passaram por Ivrin destruída e viram Túrin correndo para o norte, até a Porta Escondida. Diante do rei, Tuor deu o recado. Turgon não quis ouvir."
    ],
    fatos: [
      ["Vinyamar", "A morada de Turgon em Nevrast antes de Gondolin. As armas ficaram lá por quase quatrocentos anos."],
      ["Voronwë", "O Firme. Sabia o caminho das Sete Portas de Gondolin."],
      ["O Fero Inverno", "O inverno de 495, o mais duro de que se lembrava, logo depois da queda de Nargothrond."]
    ],
    el: {w: "Voronwë", lang: "quenya", g: "o firme", d: "voron, constante, fiel"},
    arte: "tuor-voronwe", foco: "50% 45%", galeria: ["tuor-voronwe-g1", "tuor-voronwe-g2"]
  },
  {
    id: "queda-gondolin", cap: 6, luz: "sol", data: "P.E. 510",
    t: "A Queda de Gondolin",
    ep: {txt: "Branca era a cidade e alta, e ninguém achava o caminho; até que um dos seus mostrou o caminho ao inimigo."},
    cits: [{txt: "Mas Turgon tinha se tornado orgulhoso, e Gondolin era bela como uma lembrança da Tirion élfica.", orig: "But Turgon was become proud, and Gondolin as beautiful as a memory of Elven Tirion", fonte: "O Silmarillion, cap. 23, De Tuor e da Queda de Gondolin"},
      {txt: "Maeglin se curvou e tomou Turgon como senhor e rei; mas dali em diante ficou calado e atento.", orig: "Then Maeglin bowed low and took Turgon for lord and king ... but thereafter he stood silent and watchful", fonte: "O Silmarillion, cap. 16, De Maeglin"}],
    ler: "O Silmarillion, cap. 23, De Tuor e da Queda de Gondolin",
    p: [
      "Ulmo mandou Tuor, primo de Túrin, a Gondolin, com a mensagem de que a cidade devia ser abandonada. Turgon não quis deixar a obra das suas mãos. Tuor ficou, casou com Idril, filha do rei, e teve um filho, Eärendil.",
      "Maeglin, sobrinho de Turgon, desejava Idril. Capturado pelos Orcs, trocou a vida pelo segredo de Gondolin. Morgoth atacou com dragões, Balrogs e monstros de ferro e fogo. Ecthelion da Fonte matou Gothmog e morreu com ele. Turgon caiu com a sua torre.",
      "Idril tinha preparado em segredo uma passagem de fuga. Tuor lutou com Maeglin e o atirou das muralhas. Os sobreviventes fugiram pela passagem, e no desfiladeiro de Cirith Thoronath, Glorfindel lutou com um Balrog para proteger a retaguarda e caiu com ele no abismo. Os que escaparam chegaram às Fozes do Sirion."
    ],
    fatos: [
      ["Maeglin", "Filho de Aredhel e de Eöl, o Elfo Escuro. Traiu por amor e por inveja."],
      ["Ecthelion", "Senhor da Fonte. Afogou Gothmog na fonte do rei, e afundou com ele."],
      ["Glorfindel", "Em textos tardios, Tolkien o faz voltar à Terra-média. Seria o Glorfindel de Valfenda."]
    ],
    el: {w: "Cirith Thoronath", lang: "sindarin", g: "desfiladeiro das águias", d: "cirith, passagem; thoron, águia"},
    arte: "queda-gondolin", galeria: ["queda-gondolin-g1", "queda-gondolin-g2"]
  },
  {
    id: "earendil", cap: 6, luz: "sol", data: "P.E. 538 a 542",
    t: "Eärendil, o Marinheiro",
    ep: {txt: "Sobre o mar sem caminhos ele navegou, com uma luz na testa; e onde a sua nave passou, dizem os que olham o céu, ela ainda passa."},
    cits: [{txt: "Eärendil, o Marinheiro, ia ao leme, reluzindo com pó de gemas élficas, e o Silmaril estava preso à sua testa.", orig: "Eärendil the Mariner sat at the helm, glistening with dust of elven-gems, and the Silmaril was bound upon his brow.", fonte: "O Silmarillion, cap. 24, Da Viagem de Eärendil"},
      {txt: "Alegremo-nos, pois a sua glória agora é vista por muitos, e está ainda a salvo de todo mal.", orig: "let us be glad; for its glory is seen now by many, and is yet secure from all evil.", fonte: "O Silmarillion, cap. 24, palavras de Maedhros ao ver a estrela"}],
    ler: "O Silmarillion, cap. 24, Da Viagem de Eärendil e da Guerra da Ira",
    p: [
      "Nas Fozes do Sirion, Eärendil, filho de Tuor e Idril, cresceu e casou com Elwing, que guardava o Silmaril. Construiu o navio Vingilot e navegou em busca de Valinor, para pedir aos Valar piedade pelos Elfos e pelos Homens.",
      "Enquanto ele estava no mar, os filhos de Fëanor que restavam atacaram as Fozes para tomar a joia. Foi o Terceiro Fratricídio. Elwing se atirou ao mar com o Silmaril, e Ulmo a transformou numa ave branca, que voou até o navio de Eärendil. Os filhos dela, Elrond e Elros, ficaram com Maglor, que os criou.",
      "Com o Silmaril na testa, Eärendil atravessou as sombras e chegou a Valinor, o primeiro dos mortais a pisar lá. Falou diante dos Valar em nome dos dois povos, e o seu pedido foi aceito. Os Valar puseram Vingilot no céu, e Eärendil navega nele com o Silmaril, a Estrela da Esperança."
    ],
    fatos: [
      ["Vingilot", "A Flor de Espuma, o navio de Eärendil, que hoje cruza o céu."],
      ["Elrond e Elros", "Criados por Maglor, que se afeiçoou a eles apesar de tudo."],
      ["Gil-Estel", "A Estrela da Esperança. Ao vê-la, os povos da Terra-média souberam que não estavam sós."]
    ],
    el: {w: "Eärendil", lang: "quenya", g: "o amigo do mar", d: "ëar, mar; ndil, amigo"},
    arte: "earendil", galeria: ["earendil-g1", "earendil-g2"]
  },
  {
    id: "guerra-da-ira", cap: 6, luz: "sol", data: "P.E. 545 a 587",
    t: "A Guerra da Ira",
    ep: {txt: "Veio o Oeste com toda a sua hoste, e a terra não aguentou o peso da guerra; e Beleriand, onde tanto se amou e se lutou, desceu ao fundo do mar."},
    cits: [{txt: "Tão grande era o seu orgulho que ele julgava que ninguém jamais viria de novo em guerra aberta contra ele.", orig: "so great was his pride become that he deemed that none would ever again come with open war against him.", fonte: "O Silmarillion, cap. 24, Da Guerra da Ira"},
      {txt: "Para quem não tem piedade, os feitos de piedade são sempre estranhos e incompreensíveis.", orig: "to him that is pitiless the deeds of pity are ever strange and beyond comprehension.", fonte: "O Silmarillion, cap. 24, Da Guerra da Ira"}],
    ler: "O Silmarillion, cap. 24, Da Viagem de Eärendil e da Guerra da Ira",
    p: [
      "Os Valar responderam ao pedido de Eärendil. A hoste dos Valar, com os Vanyar e os Noldor que tinham ficado em Aman, liderada por Eönwë, atravessou o mar. Os Teleri levaram os navios, mas não lutaram, lembrando Alqualondë.",
      "A guerra durou anos e destruiu o norte da Terra-média. Morgoth soltou os dragões alados, nunca vistos, e o maior deles, Ancalagon, o Negro, fez a hoste recuar. Então Eärendil veio com Vingilot e Thorondor com as águias, e a batalha no céu durou um dia e uma noite. Eärendil matou Ancalagon, que caiu sobre as Thangorodrim e as quebrou.",
      "Morgoth fugiu para o fundo de Angband, foi derrubado e preso de novo com Angainor. Os Valar o lançaram pela Porta da Noite, para o Vazio além do mundo. Beleriand, quebrada pela guerra, afundou quase toda no mar."
    ],
    fatos: [
      ["Ancalagon", "O maior dos dragões alados. A sua queda partiu as montanhas de Angband."],
      ["A Porta da Noite", "A passagem para o Vazio, além das Muralhas do Mundo."],
      ["O que ficou", "Só uma faixa de Beleriand sobrou, Lindon, a oeste das Montanhas Azuis."]
    ],
    el: {w: "Ancalagon", lang: "sindarin", g: "mandíbulas impetuosas", d: "anc, mandíbula; alag, impetuoso"},
    arte: "guerra-da-ira", galeria: ["guerra-da-ira-g1", "guerra-da-ira-g2"]
  },
  {
    id: "fim-das-silmarils", cap: 6, luz: "sol", data: "P.E. 587 a 590",
    t: "O Fim das Silmarils",
    ep: {txt: "Uma foi para o céu, uma para o fogo e uma para o mar; e assim, como foi dito, ficou nelas guardado o destino de Arda."},
    cits: [{txt: "Assim os Silmarils acharam as suas moradas definitivas: um nos ares do céu, um nos fogos do coração do mundo, e um nas águas profundas.", orig: "And thus it came to pass that the Silmarils found their long homes: one in the airs of heaven, and one in the fires of the heart of the world, and one in the deep waters.", fonte: "O Silmarillion, cap. 24, Da Guerra da Ira"},
      {txt: "Desesperado, ele se lançou num abismo aberto cheio de fogo, e assim acabou.", orig: "being in anguish and despair he cast himself into a gaping chasm filled with fire, and so ended", fonte: "O Silmarillion, cap. 24, sobre Maedhros"}],
    ler: "O Silmarillion, cap. 24, Da Viagem de Eärendil e da Guerra da Ira",
    p: [
      "Dos três Silmarils, um estava com Eärendil no céu. Os outros dois Eönwë tirou da coroa de Morgoth. Maedhros e Maglor, os últimos filhos de Fëanor, os exigiram pelo Juramento. Eönwë respondeu que o direito deles tinha se perdido com os crimes que cometeram, e que deviam voltar a Valinor e se submeter ao juízo dos Valar.",
      "Maedhros e Maglor roubaram as joias à noite. Mas elas os queimaram, como queimam tudo o que é impuro. Maedhros, sem aguentar a dor e o remorso, se atirou com o Silmaril num abismo de fogo. Maglor jogou o seu no mar e passou a vagar pelas praias, cantando a sua dor.",
      "Assim os Silmarils foram parar no céu, no fogo da terra e no fundo do mar, como Mandos tinha dito. Os Elfos foram chamados de volta ao Oeste, e muitos partiram. Elrond escolheu ser dos Primogênitos, e Elros, dos Homens. Assim termina a Primeira Era."
    ],
    fatos: [
      ["Maglor", "O maior cantor dos Noldor. Não se sabe se um dia voltou ao Oeste."],
      ["A Escolha dos Meio-elfos", "Elrond ficou entre os Elfos; Elros virou o primeiro rei de Númenor."],
      ["Lindon", "Gil-galad ficou ali como Grande Rei dos Noldor na Terra-média."]
    ],
    el: {w: "Peredhil", lang: "sindarin", g: "os meio-elfos", d: "per, metade; edhel, elfo"},
    arte: "fim-das-silmarils", galeria: ["fim-das-silmarils-g1", "fim-das-silmarils-g2"]
  },

  /* ================= VIII. A TERRA DO DOM ================= */
  {
    id: "livro-segundo", tipo: "livro", cap: 7, luz: "sol", data: "S.E. 1",
    livro: "Livro segundo", t: "A Segunda Era", sub: "da Terra do Dom à Última Aliança",
    ep: {txt: "Acabadas as guerras antigas, o mundo ficou mais pobre de maravilhas e mais rico de Homens; e por algum tempo pareceu que a sombra tinha ido embora com o seu senhor."},
    cits: [{txt: "Mas a aurora é breve, e o dia muitas vezes desmente a sua promessa.", orig: "But the dawn is brief and the day full often belies its promise", fonte: "O Silmarillion, Dos Anéis de Poder e da Terceira Era"}],
    arte: "livro-segundo"
  },
  {
    id: "numenor-erguida", cap: 7, luz: "sol", data: "S.E. 32",
    t: "A Terra do Dom",
    ep: {txt: "Seguiram uma estrela por sobre a água, e a estrela os deixou numa praia que nenhum mortal tinha pisado; e ali, por um tempo, os Homens foram quase como os Elfos."},
    cits: [{txt: "A Estrela de Eärendil brilhou forte no Oeste, como sinal de que tudo estava pronto e como guia sobre o mar.", orig: "The Star of Eärendil shone bright in the West as a token that all was made ready, and as a guide over the sea", fonte: "O Silmarillion, Akallabêth"},
      {txt: "Esse foi o começo do povo que na fala dos Elfos Cinzentos se chama Dúnedain: os Númenóreanos, Reis entre os Homens.", orig: "This was the beginning of that people that in the Grey-elven speech are called the Dúnedain: the Númenóreans, Kings among Men.", fonte: "O Silmarillion, Akallabêth"}],
    ler: "O Silmarillion, Akallabêth",
    p: [
      "Os Edain que tinham lutado contra Morgoth receberam uma recompensa. Ossë ergueu do fundo do mar uma ilha, Aulë a firmou e Yavanna a cobriu de plantas. Ficava no meio do Grande Mar, mais perto de Valinor que da Terra-média, e foi chamada Andor, a Terra do Dom.",
      "Os Edain zarparam guiados pela estrela de Eärendil e chegaram no ano 32 da Segunda Era. Elros, irmão de Elrond, que tinha escolhido o destino dos Homens, foi o primeiro rei, com o nome de Tar-Minyatur, e governou por quatrocentos anos.",
      "Os Númenóreanos ganharam vida três vezes mais longa que a dos outros Homens, e uma sabedoria que vinha da amizade com os Elfos de Tol Eressëa, que os visitavam de navio. Só uma coisa lhes foi proibida pelos Valar: navegar para o oeste até perder de vista a costa da ilha."
    ],
    fatos: [
      ["A Interdição", "Os Númenóreanos não podiam pôr os pés nas Terras Imortais. A regra protegia Aman e a própria mortalidade deles."],
      ["Os presentes", "Os Eldar trouxeram flores, aves e uma muda de Nimloth, a Árvore Branca, descendente de Telperion."],
      ["Elros", "Morreu em S.E. 442, com quinhentos anos. Dele vem a linhagem de Elendil e de Aragorn."]
    ],
    el: {w: "Andor", lang: "quenya", g: "terra do dom", d: "anna, dom; nórë, terra"},
    arte: "numenor-erguida", foco: "50% 50%", galeria: ["numenor-erguida-g1"]
  },
  {
    id: "mapa-numenor", tipo: "mapa", cap: 7, luz: "sol", data: "Segunda Era",
    t: "O Mapa de Númenor",
    intro: "A ilha tinha a forma de uma estrela de cinco pontas. No centro ficava a montanha santa, e a capital, Armenelos, logo ao lado. Os Fiéis viveram depois a oeste, em Andúnië, e os navios de guerra saíam do leste.",
    cits: [{txt: "Uma terra foi feita para os Edain morarem, que não era parte nem da Terra-média nem de Valinor, pois estava separada das duas por um mar largo; mas ficava mais perto de Valinor.", orig: "A land was made for the Edain to dwell in, neither part of Middle-earth nor of Valinor, for it was sundered from either by a wide sea; yet it was nearer to Valinor.", fonte: "O Silmarillion, Akallabêth"}],
    mapa: "mapa-numenor", ler: "Contos Inacabados, Uma descrição da ilha de Númenor",
    pinos: [
      {x: 51, y: 41, n: "Meneltarma", d: "O Pilar do Céu, a montanha santa no centro da ilha. No topo, só o rei falava, em três festas do ano."},
      {x: 56, y: 47, n: "Armenelos", d: "A Cidade dos Reis. Ali ficavam a Árvore Branca e, mais tarde, o templo de Sauron."},
      {x: 68, y: 46, n: "Rómenna", d: "O grande porto do leste, voltado para a Terra-média. De lá saiu Elendil."},
      {x: 22, y: 36, n: "Andúnië", d: "O porto do oeste, casa dos senhores que ficaram fiéis aos Elfos."},
      {x: 31, y: 54, n: "Eldalondë", d: "O Porto dos Elfos, onde atracavam os navios de Tol Eressëa."},
      {x: 52, y: 12, n: "Sorontil", d: "O pico das águias, na ponta norte da ilha."},
      {x: 55, y: 68, n: "Nindamos", d: "A vila dos pescadores na costa sul, na foz do rio Siril."}
    ]
  },
  {
    id: "os-que-ficaram", cap: 7, luz: "sol", data: "S.E. 1 a 1000",
    t: "Os Elfos que Ficaram",
    ep: {txt: "Muitos voltaram para o Oeste, onde a luz não envelhece; mas alguns amavam demais a terra das suas dores, e ficaram para vê-la crescer."},
    cits: [{txt: "Nem todos os Eldalië quiseram deixar as Terras de Cá, onde muito tinham sofrido e muito tinham vivido; e alguns ficaram muitas eras na Terra-média.", orig: "Yet not all the Eldalië were willing to forsake the Hither Lands where they had long suffered and long dwelt; and some lingered many an age in Middle-earth.", fonte: "O Silmarillion, Dos Anéis de Poder e da Terceira Era"},
      {txt: "Os Valar não podem retirar o dom da morte, que vem aos Homens de Ilúvatar; mas, no caso dos Meio-elfos, Ilúvatar lhes deu o julgamento.", orig: "The Valar indeed may not withdraw the gift of death, which comes to Men from Ilúvatar, but in the matter of the Half-elven Ilúvatar gave to them the judgement", fonte: "O Silmarillion, Akallabêth"}],
    ler: "O Silmarillion, Dos Anéis de Poder e da Terceira Era",
    p: [
      "Depois da Guerra da Ira, a maior parte dos Noldor e dos Sindar navegou para o Oeste. Os que ficaram se reuniram em Lindon, a faixa de terra que sobrou de Ossiriand, a oeste das Montanhas Azuis. Gil-galad, filho de Fingon, era o Alto Rei, e Círdan guardava os Portos Cinzentos no golfo do Lûn.",
      "Elrond, o Meio-elfo, escolheu ser contado entre os Elfos e ficou ao lado de Gil-galad. Galadriel e Celeborn moraram um tempo em Lindon e depois foram para o leste, até Eregion e, mais tarde, até a floresta que seria Lothlórien. Pequenos reinos de Elfos Silvestres cresciam em Verdemata, a Grande, governados por príncipes sindarin.",
      "De Sauron não se ouvia falar. Ele tinha se escondido na Terra-média depois da queda do seu senhor. Por volta do ano 1000 da Segunda Era, escolheu a terra de Mordor, cercada de montanhas, e começou a erguer a torre de Barad-dûr."
    ],
    fatos: [
      ["Gil-galad", "Ereinion, filho de Fingon, o último Alto Rei dos Noldor na Terra-média."],
      ["Mithlond", "Os Portos Cinzentos, de onde partiam os navios para o Oeste até o fim da Terceira Era."],
      ["Mordor", "A Terra Negra, protegida por montanhas em três lados. Ali estava Orodruin, a Montanha da Perdição."]
    ],
    el: {w: "Gil-galad", lang: "sindarin", g: "estrela radiante", d: "gil, estrela; galad, brilho"},
    arte: "os-que-ficaram", foco: "50% 40%", galeria: ["os-que-ficaram-g1", "os-que-ficaram-g2"]
  },
  {
    id: "aldarion-erendis", cap: 7, luz: "sol", data: "S.E. 750 a 1075",
    t: "O Rei Marinheiro",
    sub: "Aldarion e Erendis",
    ep: {txt: "Ele amava o mar mais que a terra, e ela amava a terra mais que tudo; e entre os dois ficou uma praia vazia, onde ninguém esperou mais ninguém."},
    cits: [{txt: "Os Homens de Númenor são meio-elfos, sobretudo os mais altos; não são nem uma coisa nem outra.", orig: "Men in Númenor are half-Elves, especially the high men; they are neither the one nor the other.", fonte: "Contos Inacabados, Aldarion e Erendis, palavras de Erendis"}],
    ler: "Contos Inacabados, Aldarion e Erendis",
    p: [
      "Anardil, que seria o rei Tar-Aldarion, foi o maior navegador de Númenor. Fundou a guilda dos Aventureiros, construiu o porto de Vinyalondë na costa da Terra-média e fez amizade com Gil-galad. Os Númenóreanos voltaram a pisar nas terras de onde seus pais tinham vindo, agora como mestres.",
      "Aldarion se casou com Erendis, uma mulher do oeste da ilha que amava as árvores e o chão firme. A cada viagem ele demorava mais. Erendis esperou, depois se cansou de esperar e se mudou com a filha para o interior, longe da vista do mar.",
      "A filha, Ancalimë, foi criada sem amor pelos homens. Aldarion mudou a lei para que ela pudesse reinar, e ela foi a primeira Rainha Reinante de Númenor. A história é uma das poucas da Segunda Era contadas de perto, como um romance de família."
    ],
    fatos: [
      ["Vinyalondë", "O Porto Novo, na foz do Gwathló. Os Númenóreanos cortaram ali as florestas de Eriador para os seus navios."],
      ["A Árvore Verde", "Os capitães de Aldarion levavam um ramo de oeiolairë na proa, sinal de volta segura."],
      ["Ancalimë", "Reinou duzentos anos. Foi a primeira mulher a governar Númenor."]
    ],
    el: {w: "Aldarion", lang: "quenya", g: "filho das árvores", d: "alda, árvore; -rion, filho"},
    arte: "aldarion-erendis", foco: "50% 40%", galeria: ["aldarion-erendis-g1"]
  },
  {
    id: "eregion-moria", cap: 7, luz: "sol", data: "c. S.E. 750",
    t: "Eregion e Khazad-dûm",
    ep: {txt: "Nunca antes nem depois houve tanta amizade entre a pedra e a folha; e a porta que eles fizeram juntos só se abria a quem dissesse a palavra certa."},
    cits: [{txt: "As Portas de Durin, Senhor de Moria. Fala, amigo, e entra. Eu, Narvi, as fiz. Celebrimbor de Azevinho desenhou estes sinais.", orig: "The Doors of Durin, Lord of Moria. Speak, friend, and enter. I, Narvi, made them. Celebrimbor of Hollin drew these signs.", fonte: "A Sociedade do Anel, Livro II, cap. 4, a inscrição da porta"}],
    ler: "O Silmarillion, Dos Anéis de Poder; A Sociedade do Anel, Livro II, cap. 4",
    p: [
      "Por volta do ano 750 da Segunda Era, Noldor liderados por Celebrimbor, neto de Fëanor, fundaram o reino de Eregion, a Terra do Azevinho, a oeste das Montanhas Nevoentas. A capital se chamava Ost-in-Edhil. Os Noldor foram para lá atrás do mithril, a prata verdadeira que se achava em Khazad-dûm.",
      "Do outro lado das montanhas ficava Khazad-dûm, a maior cidade dos Anões, a casa do povo de Durin. Os dois povos ficaram amigos como nunca tinham sido. Uma estrada ligava as cidades, e Narvi, o anão, fez a porta oeste de Moria com desenhos de Celebrimbor, que só se abria a quem dissesse a senha em élfico.",
      "Os ferreiros de Eregion formaram uma irmandade, os Gwaith-i-Mírdain, o Povo dos Joalheiros. Queriam fazer a Terra-média tão bela quanto Valinor. Foi esse desejo que Sauron soube usar."
    ],
    fatos: [
      ["Celebrimbor", "Filho de Curufin, neto de Fëanor. Ficou do lado de Nargothrond e renegou o pai na Primeira Era."],
      ["Mithril", "O metal leve e mais duro que o aço, que só existia em Moria."],
      ["As Portas de Durin", "Invisíveis quando fechadas. A senha era a palavra élfica para amigo."]
    ],
    el: {w: "Khazad-dûm", lang: "khuzdul", g: "mansão dos anões", d: "khazâd, anões; dûm, escavação"},
    arte: "eregion-moria", foco: "50% 50%", galeria: ["eregion-moria-g1", "eregion-moria-g2"]
  },

  /* ================= IX. OS ANÉIS DE PODER ================= */
  {
    id: "annatar", cap: 8, luz: "sol", data: "c. S.E. 1200",
    t: "Annatar, o Senhor dos Presentes",
    ep: {txt: "Veio vestido de luz e falando de beleza, e os mais sábios dos ferreiros abriram a porta; pois ninguém fecha a porta para quem promete o que já se deseja."},
    cits: [{txt: "Antigamente havia Sauron, o Maia, a quem os Sindar em Beleriand chamavam Gorthaur.", orig: "Of old there was Sauron the Maia, whom the Sindar in Beleriand named Gorthaur.", fonte: "O Silmarillion, Dos Anéis de Poder e da Terceira Era"}],
    ler: "O Silmarillion, Dos Anéis de Poder e da Terceira Era",
    p: [
      "Por volta do ano 1200, Sauron voltou a andar entre os Elfos, mas com outra cara. Usava uma forma bela e se apresentava como Annatar, o Senhor dos Presentes, enviado dos Valar para ajudar a Terra-média a florescer.",
      "Em Lindon não o receberam. Gil-galad e Elrond desconfiaram dele e o mandaram embora. Em Eregion foi diferente. Celebrimbor e os Joalheiros queriam saber mais, e Annatar sabia muito. Ensinou a eles segredos de ofício que nenhum Elfo da Terra-média conhecia.",
      "Por séculos ele trabalhou com os ferreiros. Galadriel não gostou dele e deixou Eregion. O que os Elfos aprendiam era verdadeiro, e por isso a armadilha funcionava."
    ],
    fatos: [
      ["Annatar", "Senhor dos Presentes, em quenya. Também se chamou Artano e Aulendil, amigo de Aulë."],
      ["Gorthaur", "O Cruel, nome que os Sindar davam a Sauron na Primeira Era."],
      ["Galadriel", "Foi para Lórinand, a terra que depois seria Lothlórien, para longe de Annatar."]
    ],
    el: {w: "Annatar", lang: "quenya", g: "senhor dos presentes", d: "anna, presente; tar, senhor"},
    arte: "annatar", foco: "50% 35%", galeria: ["annatar-g1", "annatar-g2"]
  },
  {
    id: "forja-dos-aneis", cap: 8, luz: "sol", data: "c. S.E. 1500 a 1590",
    t: "A Forja dos Anéis",
    ep: {txt: "Fizeram anéis que guardavam o tempo e curavam o que o tempo estraga; e não perguntaram quem tinha ensinado as mãos que os faziam."},
    cits: [{txt: "Esses eram os Três, os últimos a serem feitos, e tinham os maiores poderes. Narya, Nenya e Vilya se chamavam, os Anéis do Fogo, da Água e do Ar.", orig: "Now these were the Three that had last been made, and they possessed the greatest powers. Narya, Nenya, and Vilya, they were named, the Rings of Fire, and of Water, and of Air", fonte: "O Silmarillion, Dos Anéis de Poder e da Terceira Era"}],
    ler: "O Silmarillion, Dos Anéis de Poder e da Terceira Era",
    p: [
      "Com a ajuda de Annatar, os Joalheiros de Eregion forjaram os Anéis de Poder. Os menores eram ensaios. Os grandes eram dezesseis: sete e nove, feitos com Sauron, e que davam a quem os usava poder e vida longa.",
      "Por volta de 1590, Celebrimbor fez sozinho mais três, sem a mão de Sauron. Eram os mais belos e os mais poderosos. Não serviam para dominar nem para esconder, e sim para guardar, entender e curar. Narya tinha um rubi, Nenya um diamante, Vilya uma safira.",
      "Os Elfos queriam deter a passagem do tempo, conservar a beleza das coisas como em Valinor. Era um desejo bom, mas era o mesmo desejo que tinha prendido Fëanor às suas joias."
    ],
    fatos: [
      ["Narya", "O Anel do Fogo. Foi de Círdan e depois de Gandalf."],
      ["Nenya", "O Anel da Água, de Galadriel. Guardou Lothlórien por três mil anos."],
      ["Vilya", "O Anel do Ar, o mais poderoso dos Três. Foi de Gil-galad e depois de Elrond."]
    ],
    el: {w: "Vilya", lang: "quenya", g: "ar", d: "vilya, ar, céu"},
    arte: "forja-dos-aneis", foco: "50% 45%", galeria: ["forja-dos-aneis-g1"]
  },
  {
    id: "um-anel", cap: 8, luz: "sol", data: "c. S.E. 1600",
    t: "O Um Anel",
    ep: {txt: "Pôs nele a maior parte do que era; e com isso ficou mais forte do que nunca, e mais frágil do que jamais tinha sido."},
    cits: [{txt: "Os Elfos fizeram muitos anéis; mas, em segredo, Sauron fez Um Anel para governar todos os outros.", orig: "The Elves made many rings; but secretly Sauron made One Ring to rule all the others", fonte: "O Silmarillion, Dos Anéis de Poder e da Terceira Era"},
      {txt: "Mas os Elfos não se deixaram prender tão fácil. Assim que Sauron pôs o Um Anel no dedo, eles o perceberam.", orig: "But the Elves were not so lightly to be caught. As soon as Sauron set the One Ring upon his finger they were aware of him", fonte: "O Silmarillion, Dos Anéis de Poder e da Terceira Era"}],
    ler: "O Silmarillion, Dos Anéis de Poder; A Sociedade do Anel, Livro I, cap. 2",
    p: [
      "Por volta do ano 1600, nas chamas de Orodruin, Sauron forjou o Anel Regente. Pôs nele boa parte do seu próprio poder, para que o Anel dominasse os outros e quem os usasse. No mesmo ano, Barad-dûr ficou pronta.",
      "Quando ele pôs o Anel no dedo e disse as palavras, Celebrimbor o ouviu e entendeu tudo. Os Elfos tiraram os seus anéis e não os usaram enquanto Sauron teve o Um. Os Três foram escondidos.",
      "Nas letras do Anel, que só aparecem no fogo, está o verso em língua negra: um anel para governar todos, um anel para encontrá-los, um anel para trazê-los todos e na escuridão prendê-los."
    ],
    fatos: [
      ["Orodruin", "A Montanha de Fogo, em Mordor. Só nas suas chamas o Anel podia ser destruído."],
      ["A inscrição", "Em tengwar élficas, na Língua Negra de Mordor. Aparece quando o ouro é aquecido."],
      ["O preço", "Enquanto o Anel existisse, Sauron não podia morrer de todo."]
    ],
    el: {w: "Ash nazg", lang: "língua negra", g: "um anel", d: "ash, um; nazg, anel"},
    arte: "um-anel", foco: "50% 50%", galeria: ["um-anel-g1", "um-anel-g2"]
  },
  {
    id: "guerra-elfos-sauron", cap: 8, luz: "sol", data: "S.E. 1693 a 1701",
    t: "A Guerra dos Elfos e Sauron",
    ep: {txt: "Pediu de volta o que dizia ter dado; e como não lhe deram, foi buscar com fogo, e levou o corpo do ferreiro como bandeira."},
    cits: [{txt: "Com raiva negra ele voltou à batalha; e, levando como bandeira o corpo de Celebrimbor pendurado num poste, crivado de flechas dos Orcs, voltou-se contra as forças de Elrond.", orig: "In black anger he turned back to battle; and bearing as a banner Celebrimbor's body hung upon a pole, shot through with Orc-arrows, he turned upon the forces of Elrond.", fonte: "Contos Inacabados, História de Galadriel e Celeborn"},
      {txt: "Então a cobiça e o orgulho de Sauron cresceram, até não conhecerem limites, e ele decidiu se fazer senhor de todas as coisas na Terra-média.", orig: "Now Sauron's lust and pride increased, until he knew no bounds, and he determined to make himself master of all things in Middle-earth", fonte: "O Silmarillion, Dos Anéis de Poder e da Terceira Era"}],
    ler: "Contos Inacabados, História de Galadriel e Celeborn",
    p: [
      "Sauron exigiu que os Elfos lhe entregassem os anéis, já que tinham sido feitos com o seu saber. Eles recusaram. Em 1693 começou a guerra. Os exércitos de Mordor atravessaram Calenardhon e caíram sobre Eregion.",
      "Em 1697, Ost-in-Edhil foi destruída. Celebrimbor foi capturado e torturado até contar onde estavam os Sete e os Nove, mas não os Três, e morreu. Os Anões fecharam as portas de Moria. Elrond, mandado por Gil-galad, chegou tarde, juntou os sobreviventes e fundou um refúgio num vale escondido, Imladris, que os Homens chamam de Valfenda.",
      "Sauron varreu Eriador. Lindon parecia perdida quando chegou do mar uma frota de Númenor, mandada pelo rei Tar-Minastir. Em 1701 Sauron foi derrotado e voltou para Mordor. Foi a primeira vez que viu o poder de Númenor, e não esqueceu."
    ],
    fatos: [
      ["Imladris", "Valfenda, fundada por Elrond em 1697. Foi refúgio por toda a Terceira Era."],
      ["Os Sete e os Nove", "Sauron os tomou em Eregion e os deu depois a Anões e Homens."],
      ["Tar-Minastir", "O décimo primeiro rei de Númenor. A vitória de 1701 deu aos Númenóreanos gosto pelo domínio."]
    ],
    el: {w: "Imladris", lang: "sindarin", g: "vale da fenda", d: "imlad, vale fundo; ris, fenda"},
    arte: "guerra-elfos-sauron", foco: "50% 45%", galeria: ["guerra-elfos-sauron-g1"]
  },
  {
    id: "nazgul", cap: 8, luz: "sol", data: "c. S.E. 2251",
    t: "Os Nove",
    ep: {txt: "Pediram para não morrer, e o pedido foi atendido; e hoje andam pelo mundo sem estar nele, cavaleiros de uma noite que nunca acaba."},
    cits: [{txt: "Os que usaram os Nove Anéis foram poderosos no seu tempo, reis, feiticeiros e guerreiros de outrora. Ganharam glória e grande riqueza, mas isso virou a sua perdição.", orig: "Those who used the Nine Rings became mighty in their day, kings, sorcerers, and warriors of old. They obtained glory and great wealth, yet it turned to their undoing.", fonte: "O Silmarillion, Dos Anéis de Poder e da Terceira Era"}],
    ler: "O Silmarillion, Dos Anéis de Poder e da Terceira Era",
    p: [
      "Sauron distribuiu os anéis que tinha tomado em Eregion. Sete foram para os senhores dos Anões. Os Anões eram duros demais para virar sombras, e o que os anéis fizeram foi acender neles a cobiça por ouro. Quatro dos Sete foram depois comidos por dragões.",
      "Os Nove foram para Homens: reis, feiticeiros e guerreiros. Dizem que três deles eram grandes senhores númenóreanos. Viveram muito além do tempo dos Homens, ganharam riqueza e poder, e aos poucos foram se apagando. Passaram a ver um mundo de sombras e a ser vistos só por quem usava o Um.",
      "Por volta de 2251 apareceram os Úlairi, os Espectros do Anel, escravos da vontade de Sauron. O mais terrível era o seu chefe, que na Terceira Era seria o Rei-Bruxo de Angmar."
    ],
    fatos: [
      ["Nazgûl", "Espectro do Anel, na Língua Negra. Não podem ser mortos por armas comuns."],
      ["Khamûl", "O Leste, o segundo dos Nove. É o único, além do chefe, de quem se sabe o nome."],
      ["Os Sete", "Os Anões dizem que o anel de Durin foi dado pelos próprios Elfos, não por Sauron."]
    ],
    el: {w: "Úlairi", lang: "quenya", g: "os espectros do anel", d: "nome dado aos Nove nos textos élficos"},
    arte: "nazgul", foco: "50% 40%", galeria: ["nazgul-g1", "nazgul-g2"]
  },

  /* ================= X. A QUEDA DE NÚMENOR ================= */
  {
    id: "sombra-sobre-numenor", cap: 9, luz: "sol", data: "S.E. 2221 a 3175",
    t: "A Sombra sobre Númenor",
    ep: {txt: "Tinham tudo, menos o que não podiam ter; e de tanto olhar para o oeste esqueceram de olhar para o que tinham nas mãos."},
    cits: [{txt: "Mas o medo da morte ficou cada vez mais escuro sobre eles, e eles a adiavam por todos os meios que podiam.", orig: "But the fear of death grew ever darker upon them, and they delayed it by all means that they could", fonte: "O Silmarillion, Akallabêth"},
      {txt: "O Destino dos Homens, de partirem, foi a princípio um dom de Ilúvatar.", orig: "The Doom of Men, that they should depart, was at first a gift of Ilúvatar.", fonte: "O Silmarillion, Akallabêth, palavras dos Mensageiros"}],
    ler: "O Silmarillion, Akallabêth",
    p: [
      "Com o tempo, os Númenóreanos começaram a invejar a vida sem fim dos Eldar e a reclamar da Interdição. Os Valar mandaram mensageiros explicar que a morte era um dom, e que nem em Aman ela os deixaria. Tar-Atanamir não quis ouvir, e se agarrou à vida até ficar caduco.",
      "O povo se dividiu. Os Homens do Rei foram se afastando dos Elfos e dos Valar. Os Fiéis, os Elendili, continuaram amigos dos Eldar e viviam sobretudo em Andúnië, no oeste. Na Terra-média, os Númenóreanos deixaram de ser professores e viraram senhores, cobrando tributo e construindo fortalezas.",
      "Ar-Adûnakhôr tomou o cetro com nome em adûnaico, e Ar-Gimilzôr proibiu o élfico e a visita dos barcos de Eressëa. A Árvore Branca de Armenelos foi deixada sem cuidado. Tar-Palantír se arrependeu e quis voltar aos costumes antigos, mas morreu antes de conseguir."
    ],
    fatos: [
      ["Os Fiéis", "Elendili, os Amigos dos Elfos. Seus senhores eram os de Andúnië, da linhagem de Elros."],
      ["Adûnaico", "A língua dos Homens de Númenor, que os reis passaram a preferir ao élfico."],
      ["Os túmulos", "Os Númenóreanos passaram a embalsamar os mortos e construir grandes casas para eles."]
    ],
    el: {w: "Elendili", lang: "quenya", g: "amigos dos elfos", d: "elen, elfo; -dil, amigo"},
    arte: "sombra-sobre-numenor", foco: "50% 45%", galeria: ["sombra-sobre-numenor-g1"]
  },
  {
    id: "ar-pharazon-sauron", cap: 9, luz: "sol", data: "S.E. 3255 a 3262",
    t: "O Rei do Mar e o Prisioneiro",
    ep: {txt: "Desceu da torre e se ajoelhou; e quem o levou acorrentado para casa não sabia que estava abrindo a porta para o lobo."},
    cits: [{txt: "Vazias e silenciosas estavam as terras em volta quando o Rei do Mar marchou sobre a Terra-média. Por sete dias ele andou com bandeira e trombeta.", orig: "Empty and silent were all the lands about when the King of the Sea marched upon Middle-earth. For seven days he journeyed with banner and trumpet", fonte: "O Silmarillion, Akallabêth"}],
    ler: "O Silmarillion, Akallabêth",
    p: [
      "Ar-Pharazôn, o Dourado, tomou o trono em 3255, casando à força com a prima Míriel, a herdeira legítima. Era o mais orgulhoso dos reis. Quando soube que Sauron se dizia Rei dos Homens, resolveu humilhá-lo.",
      "Em 3261 desembarcou em Umbar com uma frota enorme e marchou para o interior. Sauron viu que não podia vencer aquele exército pela força. Desceu de Barad-dûr, se ajoelhou e jurou lealdade. Ar-Pharazôn o levou para Númenor como refém.",
      "Era isso que Sauron queria. Em três anos ele passou de prisioneiro a conselheiro do rei. Falava de tudo com sabedoria, e com o tempo só os Fiéis ainda desconfiavam dele."
    ],
    fatos: [
      ["Umbar", "O grande porto ao sul de Gondor. Foi fortaleza dos Númenóreanos Negros."],
      ["Míriel", "Tar-Míriel, filha de Tar-Palantír. O seu direito ao trono foi usurpado."],
      ["Amandil", "Senhor de Andúnië, pai de Elendil, último conselheiro fiel do rei."]
    ],
    el: {w: "Ar-Pharazôn", lang: "adûnaico", g: "o dourado", d: "ar, rei; pharaz, ouro"},
    arte: "ar-pharazon-sauron", foco: "50% 40%", galeria: ["ar-pharazon-sauron-g1"]
  },
  {
    id: "templo-e-nimloth", cap: 9, luz: "sol", data: "S.E. 3262 a 3310",
    t: "O Templo e a Árvore Branca",
    ep: {txt: "Cortaram a árvore que lembrava a luz antiga e com ela acenderam o fogo do escuro; mas um rapaz tinha guardado o fruto, e a luz não acabou de todo."},
    cits: [{txt: "E o primeiro fogo no altar Sauron acendeu com a madeira cortada de Nimloth.", orig: "And the first fire upon the altar Sauron kindled with the hewn wood of Nimloth", fonte: "O Silmarillion, Akallabêth"},
      {txt: "Os Homens pegaram em armas naqueles dias e se mataram uns aos outros por pouca coisa; pois tinham ficado rápidos para a raiva.", orig: "Men took weapons in those days and slew one another for little cause; for they were become quick to anger", fonte: "O Silmarillion, Akallabêth"}],
    ler: "O Silmarillion, Akallabêth",
    p: [
      "Sauron ensinou ao rei que não havia Eru, e que o verdadeiro senhor era o Escuro, Melkor, que podia dar aos seus servos vida sem fim. Em Armenelos foi erguido um templo enorme, com uma cúpula de prata que ficou preta de fumaça. Ali se faziam sacrifícios de homens, quase sempre dos Fiéis.",
      "Sauron pediu que cortassem Nimloth, a Árvore Branca. Isildur, filho de Elendil, entrou de noite e disfarçado no pátio do rei e roubou um fruto da árvore. Saiu muito ferido. O fruto foi plantado em segredo e brotou, e a árvore foi cortada e queimada no altar.",
      "Amandil, vendo o fim chegar, mandou o filho preparar navios e partiu sozinho para o oeste, para pedir perdão aos Valar, como Eärendil tinha feito. Nunca mais se ouviu falar dele."
    ],
    fatos: [
      ["Nimloth", "A Árvore Branca de Númenor, descendente de Celeborn de Tol Eressëa e, por ele, de Telperion."],
      ["Isildur", "Ficou doente muito tempo com as feridas. A árvore que ele salvou é a mãe da Árvore de Gondor."],
      ["O templo", "Tinha quinhentos pés de altura. A cúpula foi atingida por um raio, e nada aconteceu a Sauron."]
    ],
    el: {w: "Nimloth", lang: "sindarin", g: "flor branca", d: "nim, branco; loth, flor"},
    arte: "templo-e-nimloth", foco: "50% 45%", galeria: ["templo-e-nimloth-g1"]
  },
  {
    id: "grande-armamento", cap: 9, luz: "sol", data: "S.E. 3310 a 3319",
    t: "O Grande Armamento",
    ep: {txt: "Velejaram para tomar à força o que não se toma; e o mar, que os tinha trazido até ali, ficou esperando a volta deles."},
    cits: [{txt: "Os raios aumentaram e mataram homens nas colinas, nos campos e nas ruas da cidade; e um raio de fogo atingiu a cúpula do Templo.", orig: "Now the lightnings increased and slew men upon the hills, and in the fields, and in the streets of the city; and a fiery bolt smote the dome of the Temple", fonte: "O Silmarillion, Akallabêth"}],
    ler: "O Silmarillion, Akallabêth",
    p: [
      "Ar-Pharazôn envelheceu e teve medo da morte. Sauron lhe disse que os Valar guardavam a vida sem fim só para eles, e que um rei como ele podia ir buscá-la. Por nove anos Númenor construiu a maior frota que o mundo já viu.",
      "Vieram sinais. Nuvens com a forma de águias sobre o oeste, raios, a terra tremendo, fumaça saindo do Meneltarma. Os homens disseram que eram truques dos Valar. Em 3319 a armada zarpou, cobrindo o mar como um arquipélago, e rompeu a Interdição.",
      "A frota chegou a Aman e cercou Tol Eressëa. Ar-Pharazôn hesitou um instante na praia e depois pôs os pés na Terra Imortal, perto de Túna. Os Valar então abriram mão do governo de Arda e pediram a Ilúvatar que decidisse."
    ],
    fatos: [
      ["Alcarondas", "O Castelo do Mar, o navio do rei e o maior da frota."],
      ["As águias", "Nuvens que vinham do oeste com a forma das Águias de Manwë. Foram o último aviso."],
      ["Túna", "O monte de Tirion. Os Elfos tinham fugido de lá antes de a frota chegar."]
    ],
    el: {w: "Alcarondas", lang: "quenya", g: "castelo do mar", d: "nome do navio de Ar-Pharazôn"},
    arte: "grande-armamento", foco: "50% 50%", galeria: ["grande-armamento-g1"]
  },
  {
    id: "akallabeth", cap: 9, luz: "sol", data: "S.E. 3319",
    t: "Akallabêth",
    sub: "A Decaída",
    ep: {txt: "E o mundo, que era plano como uma mesa posta, foi dobrado sobre si mesmo; e o caminho reto para o Oeste ficou só para os navios dos Elfos."},
    cits: [{txt: "Numa hora que os Homens não esperavam, aconteceu essa ruína, no trigésimo nono dia depois da partida das frotas.", orig: "In an hour unlooked for by Men this doom befell, on the nine and thirtieth day since the passing of the fleets.", fonte: "O Silmarillion, Akallabêth"},
      {txt: "Os exilados falavam de Mar-nu-Falmar, que foi engolida pelas ondas, Akallabêth, a Decaída, Atalantë na língua dos Eldar.", orig: "spoke of Mar-nu-Falmar that was whelmed in the waves, Akallabêth the Downfallen, Atalantë in the Eldarin tongue.", fonte: "O Silmarillion, Akallabêth"}],
    ler: "O Silmarillion, Akallabêth",
    p: [
      "Ilúvatar mudou a forma do mundo. Abriu-se um abismo no mar entre Númenor e as Terras Imortais. A frota afundou, e Ar-Pharazôn e os que tinham desembarcado ficaram soterrados sob montanhas que caíram, onde dizem que esperam até o Fim.",
      "Aman e Tol Eressëa foram tiradas dos círculos do mundo. A Terra ficou redonda, e quem navega para o oeste volta ao ponto de partida. Só os Elfos ainda acham o Caminho Reto.",
      "Númenor afundou inteira. Dizem que Tar-Míriel tentou subir o Meneltarma, e a onda a alcançou. Sauron estava no templo e foi tragado com ele. Perdeu para sempre a forma bela e voltou a Mordor como um espírito de ódio."
    ],
    fatos: [
      ["O Caminho Reto", "A rota que ainda leva a Aman, só para os navios élficos."],
      ["Meneltarma", "A montanha santa. Dizem que o topo ainda aparece às vezes como uma ilha."],
      ["Os mortos", "Ar-Pharazôn e os seus esperam nas Cavernas dos Esquecidos até a Última Batalha."]
    ],
    el: {w: "Atalantë", lang: "quenya", g: "a decaída", d: "atalta, cair, ruir"},
    arte: "akallabeth", foco: "50% 50%", galeria: ["akallabeth-g1", "akallabeth-g2"]
  },
  {
    id: "elendil-exilio", cap: 9, luz: "sol", data: "S.E. 3320",
    t: "Os Reinos no Exílio",
    ep: {txt: "Chegaram com pouco: uma árvore, umas pedras de ver longe, uma espada; e com isso fundaram reinos que duraram mais que muitas montanhas."},
    cits: [{txt: "Nove navios havia: quatro de Elendil, três de Isildur e dois de Anárion.", orig: "Nine ships there were: four for Elendil, and for Isildur three, and for Anárion two", fonte: "O Silmarillion, Akallabêth"},
      {txt: "Navios altos e reis altos, três vezes três. O que trouxeram da terra afundada sobre o mar? Sete estrelas e sete pedras e uma árvore branca.", orig: "Tall ships and tall kings, three times three. What brought they out of the foundered land over the flowing sea? Seven stars and seven stones and one white tree.", fonte: "O Retorno do Rei, Livro V, cap. 1"}],
    ler: "O Silmarillion, Dos Anéis de Poder e da Terceira Era",
    p: [
      "Elendil, filho de Amandil, tinha os navios prontos. Os Fiéis embarcaram, e uma tempestade os levou para leste, para a Terra-média. Elendil chegou a Lindon e foi recebido por Gil-galad. Os filhos, Isildur e Anárion, subiram o rio Anduin.",
      "Elendil fundou Arnor, no norte, com a capital em Annúminas. Isildur e Anárion fundaram Gondor, no sul, com Osgiliath no meio do rio, Minas Ithil a leste, Minas Anor a oeste e a torre de Orthanc no Anel de Isengard. A muda de Nimloth foi plantada em Minas Ithil.",
      "Trouxeram também as sete palantíri, as Pedras Videntes, presente dos Eldar. Por elas os reinos falavam entre si. Mas Sauron também tinha voltado, e em Mordor juntava os seus servos de novo."
    ],
    fatos: [
      ["Palantíri", "Sete pedras. Ficavam em Annúminas, Amon Sûl, Elostirion, Osgiliath, Minas Ithil, Minas Anor e Orthanc."],
      ["Narsil", "A espada de Elendil, feita por Telchar, o anão, na Primeira Era."],
      ["Os Númenóreanos Negros", "Os Homens do Rei que já viviam na Terra-média, em Umbar, ficaram do lado de Sauron."]
    ],
    el: {w: "Elendil", lang: "quenya", g: "amigo dos elfos", d: "elen, elfo ou estrela; -dil, amigo"},
    arte: "elendil-exilio", foco: "50% 45%", galeria: ["elendil-exilio-g1", "elendil-exilio-g2"]
  },

  /* ================= XI. A ÚLTIMA ALIANÇA ================= */
  {
    id: "ultima-alianca", cap: 10, luz: "sol", data: "S.E. 3429 a 3434",
    t: "A Última Aliança",
    ep: {txt: "Pela última vez marcharam juntos o Elfo e o Homem, sob as mesmas bandeiras; e os que viram aquilo disseram que nunca mais veriam coisa igual."},
    cits: [{txt: "Nunca mais haverá uma liga assim de Elfos e Homens; pois os Homens se multiplicam e os Primogênitos diminuem.", orig: "Never again shall there be any such league of Elves and Men; for Men multiply and the Firstborn decrease", fonte: "A Sociedade do Anel, Livro II, cap. 2, palavras de Elrond"}],
    ler: "O Silmarillion, Dos Anéis de Poder e da Terceira Era",
    p: [
      "Em 3429 Sauron atacou Gondor. Tomou Minas Ithil e queimou a Árvore Branca. Isildur fugiu pelo rio com a mulher, os filhos e uma muda da árvore, e foi até o pai no norte. Anárion segurou Osgiliath.",
      "Gil-galad e Elendil fizeram a Última Aliança de Elfos e Homens. Em 3430 juntaram os exércitos em Valfenda e atravessaram as Montanhas Nevoentas. Todos os povos vivos se dividiram, e alguns de cada espécie lutaram dos dois lados, menos os Elfos, que só seguiram Gil-galad.",
      "Em 3434 venceram a grande batalha de Dagorlad, diante dos portões de Mordor. Os mortos daquele dia afundaram nos pântanos, e os seus rostos ainda aparecem na água, nos Pântanos dos Mortos."
    ],
    fatos: [
      ["Aeglos", "A lança de Gil-galad, a Ponta de Neve. Ninguém resistia a ela."],
      ["Dagorlad", "A Planície da Batalha, diante do Morannon. Nada mais cresceu ali."],
      ["Amdír", "Rei de Lórien, morreu nos pântanos com metade do seu povo."]
    ],
    el: {w: "Dagorlad", lang: "sindarin", g: "planície da batalha", d: "dagor, batalha; lad, planície"},
    arte: "ultima-alianca", foco: "50% 45%", galeria: ["ultima-alianca-g1", "ultima-alianca-g2"]
  },
  {
    id: "cerco-barad-dur", cap: 10, luz: "sol", data: "S.E. 3434 a 3441",
    t: "Isildur e o Anel",
    ep: {txt: "Cortou com a espada quebrada o dedo do inimigo e ficou com o que estava nele; e foi a sua vitória, e foi a sua ruína."},
    cits: [{txt: "Com o fragmento do punho de Narsil, Isildur cortou o Anel Regente da mão de Sauron e o tomou para si.", orig: "with the hilt-shard of Narsil Isildur cut the Ruling Ring from the hand of Sauron and took it for his own", fonte: "O Silmarillion, Dos Anéis de Poder e da Terceira Era"},
      {txt: "Isto eu terei como paga pela morte de meu pai e de meu irmão.", orig: "This I will have as weregild for my father's death, and my brother's.", fonte: "O Silmarillion, Dos Anéis de Poder e da Terceira Era, palavras de Isildur"}],
    ler: "O Silmarillion, Dos Anéis de Poder e da Terceira Era",
    p: [
      "O cerco de Barad-dûr durou sete anos. Anárion morreu atingido por uma pedra lançada da torre. Em 3441 Sauron saiu e lutou nas encostas de Orodruin contra Gil-galad e Elendil. Os dois morreram, e Narsil se quebrou debaixo de Elendil.",
      "Sauron também caiu. Isildur pegou o pedaço da espada do pai e cortou o dedo de Sauron com o Anel. O espírito de Sauron fugiu, sem corpo, e foi se esconder em lugares desertos. Terminou a Segunda Era.",
      "Elrond e Círdan estavam ao lado de Isildur e lhe disseram que jogasse o Anel no fogo da montanha, ali perto. Isildur recusou. Disse que o Anel era a paga pela morte do pai e do irmão. O Anel o queimou na mão, e ele o guardou."
    ],
    fatos: [
      ["Gil-galad", "Morreu queimado pelo calor da mão de Sauron. Vilya ficou com Elrond."],
      ["Narsil", "Os pedaços foram guardados em Valfenda. A espada seria forjada de novo como Andúril."],
      ["Barad-dûr", "Foi derrubada, mas as fundações, feitas com o poder do Anel, ficaram."]
    ],
    el: {w: "Narsil", lang: "quenya", g: "sol e lua", d: "nar, fogo, sol; sil, luz branca, lua"},
    arte: "cerco-barad-dur", foco: "50% 45%", galeria: ["cerco-barad-dur-g1", "cerco-barad-dur-g2"]
  },

  /* ================= XII. OS REINOS NO EXÍLIO ================= */
  {
    id: "livro-terceiro", tipo: "livro", cap: 11, luz: "sol", data: "T.E. 1",
    livro: "Livro terceiro", t: "A Terceira Era", sub: "dos Campos de Lis à festa de Bilbo",
    ep: {txt: "O Anel se perdeu no rio, e por muito tempo o mundo esqueceu que ele existia; mas as coisas perdidas não deixam de existir, só esperam."},
    cits: [{txt: "Assim começou a Terceira Era do Mundo, depois dos Dias Antigos e dos Anos Negros; e ainda havia esperança naquele tempo, e a lembrança da alegria.", orig: "Thus began the Third Age of the World, after the Eldest Days and the Black Years; and there was still hope in that time and the memory of mirth", fonte: "O Silmarillion, Dos Anéis de Poder e da Terceira Era"}],
    arte: "livro-terceiro"
  },
  {
    id: "campos-de-lis", cap: 11, luz: "sol", data: "T.E. 2",
    t: "Os Campos de Lis",
    ep: {txt: "O ouro escorregou do dedo do rei como quem foge, e o rio o recebeu sem barulho; e o rei, que já não era invisível, foi visto."},
    cits: [{txt: "Mas Isildur foi surpreendido por uma hoste de Orcs que estava de tocaia nas Montanhas Nevoentas, perto de Loeg Ningloron, os Campos de Lis.", orig: "But Isildur was overwhelmed by a host of Orcs that lay in wait in the Misty Mountains ... nigh to Loeg Ningloron, the Gladden Fields", fonte: "O Silmarillion, Dos Anéis de Poder e da Terceira Era"},
      {txt: "O Anel Regente saiu do conhecimento até dos Sábios naquela era; mas não foi desfeito.", orig: "The Ruling Ring passed out of the knowledge even of the Wise in that age; yet it was not unmade.", fonte: "O Silmarillion, Dos Anéis de Poder e da Terceira Era"}],
    ler: "Contos Inacabados, O Desastre dos Campos de Lis",
    p: [
      "Isildur ficou um ano em Gondor, plantou a muda da Árvore Branca em Minas Anor, em memória do irmão, e entregou o reino do sul ao sobrinho Meneldil. Depois subiu o Anduin para o norte, para assumir o trono de Arnor.",
      "No segundo ano da Terceira Era, perto dos Campos de Lis, os Orcs das Montanhas Nevoentas caíram sobre a comitiva. Os três filhos mais velhos de Isildur morreram. Isildur pôs o Anel e fugiu invisível até o rio. Na água, o Anel escorregou do dedo, e a luz da tarde o mostrou aos Orcs, que o mataram com flechas.",
      "O escudeiro Ohtar escapou com os pedaços de Narsil e os levou a Valfenda, onde estava Valandil, o filho mais novo, ainda criança. O Anel ficou no fundo do rio por quase dois mil e quinhentos anos."
    ],
    fatos: [
      ["Elendilmir", "A estrela de Elendil, joia que Isildur usava na testa. Foi achada séculos depois em Orthanc."],
      ["Valandil", "O quarto filho, criado por Elrond. Foi o terceiro rei de Arnor."],
      ["O Anel", "Dizem que ele quis sair do dedo. O Anel tem vontade própria e procura o seu senhor."]
    ],
    el: {w: "Loeg Ningloron", lang: "sindarin", g: "lagos das flores de água dourada", d: "loeg, lagoas; ninglor, lírio dourado"},
    arte: "campos-de-lis", foco: "50% 50%", galeria: ["campos-de-lis-g1"]
  },
  {
    id: "istari", cap: 11, luz: "sol", data: "c. T.E. 1000",
    t: "Os Istari",
    ep: {txt: "Vieram velhos de corpo e de propósito escondido, para acender a coragem dos outros e não para mandar; e só um deles não esqueceu para que tinha vindo."},
    cits: [{txt: "O governo de reino nenhum é meu, nem de Gondor nem de qualquer outro, grande ou pequeno. Mas todas as coisas dignas que estão em perigo no mundo, essas são o meu cuidado.", orig: "The rule of no realm is mine, neither of Gondor nor any other, great or small. But all worthy things that are in peril as the world now stands, those are my care.", fonte: "O Retorno do Rei, Livro V, cap. 1, palavras de Gandalf"}],
    ler: "Contos Inacabados, Os Istari",
    p: [
      "Por volta do ano 1000 da Terceira Era, chegaram aos Portos Cinzentos uns velhos de barba que pareciam Homens. Eram Maiar enviados pelos Valar, em corpos que sentiam fome, cansaço e medo. Os Elfos os chamaram de Istari, os Magos.",
      "Eram cinco. Curunír, a quem os Homens chamaram Saruman, de branco, o chefe da ordem. Mithrandir, Gandalf, de cinzento, o último a chegar e o que parecia menor. Radagast, de castanho, amigo dos bichos e das plantas. E dois de azul, que foram para o leste e não voltaram às histórias.",
      "Eles tinham uma proibição. Não podiam enfrentar o poder de Sauron com poder igual, nem dominar Elfos e Homens pela força ou pelo medo. Deviam aconselhar e unir. Círdan, que viu mais longe, deu a Gandalf o Anel do Fogo."
    ],
    fatos: [
      ["Olórin", "O nome de Gandalf em Valinor. Era o mais sábio dos Maiar e aprendeu com Nienna."],
      ["Curumo", "Saruman, Maia de Aulë. Tinha inveja de Gandalf desde o começo."],
      ["Os Azuis", "Alatar e Pallando, chamados Ithryn Luin. Não se sabe o que foi deles."]
    ],
    el: {w: "Mithrandir", lang: "sindarin", g: "peregrino cinzento", d: "mith, cinzento; randir, peregrino"},
    arte: "istari", foco: "50% 40%", galeria: ["istari-g1", "istari-g2"]
  },
  {
    id: "mapa-terceira-era", tipo: "mapa", cap: 11, luz: "sol", data: "Terceira Era",
    t: "O Mapa da Terceira Era",
    intro: "Depois da queda de Beleriand, a história passa para as terras a leste das Montanhas Azuis. Ao norte ficava Arnor e, mais tarde, o Condado; ao sul, Gondor; a leste, Mordor e a grande floresta.",
    cits: [{txt: "Os Homens de Númenor se espalharam por toda parte nas costas e nas regiões do mar das Grandes Terras, mas a maioria caiu em males e loucuras.", orig: "The Men of Númenor were settled far and wide on the shores and seaward regions of the Great Lands, but for the most part they fell into evils and follies.", fonte: "As Duas Torres, Livro IV, cap. 5, palavras de Faramir"}],
    mapa: "mapa-terceira-era", ler: "O Senhor dos Anéis, mapa geral",
    pinos: [
      {x: 27, y: 22, n: "O Condado", d: "A terra dos Hobbits desde T.E. 1601, entre o Brandevin e as Colinas Distantes."},
      {x: 34, y: 18, n: "Fornost", d: "A capital de Arthedain, tomada por Angmar em 1974."},
      {x: 51, y: 22, n: "Valfenda", d: "Imladris, a casa de Elrond desde a Segunda Era."},
      {x: 54, y: 27, n: "Campos de Lis", d: "Onde Isildur morreu e o Anel se perdeu no rio."},
      {x: 48, y: 30, n: "Moria", d: "Khazad-dûm, abandonada pelos Anões em 1981 por causa do Balrog."},
      {x: 58, y: 33, n: "Dol Guldur", d: "A fortaleza do Necromante no sul da Floresta das Trevas."},
      {x: 66, y: 13, n: "Erebor", d: "A Montanha Solitária, Reino sob a Montanha e covil de Smaug."},
      {x: 62, y: 58, n: "Minas Tirith", d: "A antiga Minas Anor, capital de Gondor desde a Grande Peste."},
      {x: 79, y: 52, n: "Barad-dûr", d: "A Torre Escura de Sauron, reconstruída a partir de 2951."}
    ]
  },
  {
    id: "reinos-dunedain", cap: 11, luz: "sol", data: "T.E. 861 a 1050",
    t: "Arnor e Gondor",
    ep: {txt: "No norte, os herdeiros brigaram pela herança até não haver herança; no sul, os reis olharam para o mar e acharam que ele também era deles."},
    cits: [{txt: "Amo apenas o que elas defendem: a cidade dos Homens de Númenor; e queria que ela fosse amada pela sua memória, a sua antiguidade, a sua beleza.", orig: "I love only that which they defend: the city of the Men of Númenor; and I would have her loved for her memory, her ancientry, her beauty", fonte: "As Duas Torres, Livro IV, cap. 5, palavras de Faramir"}],
    ler: "O Senhor dos Anéis, Apêndice A",
    p: [
      "Em 861, com a morte do rei Eärendur, os três filhos dividiram Arnor. Nasceram Arthedain, a oeste, Cardolan, ao sul, e Rhudaur, a leste. Os três brigaram entre si pela torre de Amon Sûl, onde ficava a palantír principal do norte, e foram enfraquecendo.",
      "Gondor cresceu. Os quatro Reis Navegantes levaram a frota pelas costas do sul, tomaram Umbar e estenderam o reino até o Harad. Por volta de 1050, no tempo de Hyarmendacil I, Gondor chegou ao auge do seu poder.",
      "Os reis de Gondor passaram a gostar de riqueza e de monumentos. Construíram as Argonath, as duas estátuas de reis na entrada do Anduin, e começaram a esquecer de vigiar Mordor."
    ],
    fatos: [
      ["Amon Sûl", "O Topo do Vento, em westron. Ali Frodo seria ferido, em 3018."],
      ["Hyarmendacil", "Vencedor do Sul, nome tomado pelo rei Ciryaher depois de vencer os Haradrim."],
      ["Os Dúnedain do Norte", "Diminuíram muito mais depressa que os do sul, mas guardaram melhor o sangue de Númenor."]
    ],
    el: {w: "Gondor", lang: "sindarin", g: "terra de pedra", d: "gond, pedra; dor, terra"},
    arte: "reinos-dunedain", foco: "50% 45%", galeria: ["reinos-dunedain-g1"]
  },
  {
    id: "necromante", cap: 11, luz: "sol", data: "c. T.E. 1050",
    t: "A Sombra em Verdemata",
    ep: {txt: "Primeiro as árvores ficaram tristes, depois escuras, depois cheias de olhos; e quem morava ali deu à floresta um nome novo, para não ter de dizer o antigo."},
    cits: [{txt: "Os servos de Sauron foram derrotados e dispersos, mas não foram de todo destruídos.", orig: "The servants of Sauron were routed and dispersed, yet they were not wholly destroyed", fonte: "O Silmarillion, Dos Anéis de Poder e da Terceira Era"}],
    ler: "O Senhor dos Anéis, Apêndices A e B",
    p: [
      "Por volta de 1050, uma sombra caiu sobre a parte sul de Verdemata, a Grande. As árvores escureceram, as aranhas vieram, e os bichos ficaram ruins. A floresta passou a ser chamada de Floresta das Trevas.",
      "No monte de Amon Lanc, onde antes havia um reino de Elfos Silvestres, apareceu uma fortaleza, Dol Guldur, a Colina da Feitiçaria. Ali morava alguém que os Sábios chamaram de Necromante. Pensaram que fosse um dos Nazgûl.",
      "Era Sauron, que tinha voltado a tomar forma. Os Elfos de Thranduil recuaram para o norte da floresta, e os Pés-Peludos, Hobbits que viviam no Vale do Anduin, começaram a atravessar as montanhas para o oeste."
    ],
    fatos: [
      ["Dol Guldur", "Feita em Amon Lanc, a Colina Nua, no sudoeste da floresta."],
      ["Thranduil", "Rei dos Elfos da Floresta. Pai de Legolas."],
      ["As aranhas", "Descendentes de Ungoliant, vindas das Montanhas da Sombra."]
    ],
    el: {w: "Dol Guldur", lang: "sindarin", g: "colina da feitiçaria", d: "dol, colina; guldur, feitiçaria"},
    arte: "necromante", foco: "50% 45%", galeria: ["necromante-g1"]
  },
  {
    id: "luta-e-peste", cap: 11, luz: "sol", data: "T.E. 1432 a 1640",
    t: "A Luta dos Parentes e a Grande Peste",
    ep: {txt: "Primeiro os homens se mataram por causa de um rei, depois a doença matou os que tinham sobrado; e a árvore branca morreu sem que ninguém percebesse quando."},
    cits: [{txt: "Pois o Inimigo cresce e nós diminuímos. Somos um povo que definha, um outono sem primavera.", orig: "For the Enemy increases and we decrease. We are a failing people, a springless autumn.", fonte: "As Duas Torres, Livro IV, cap. 5, palavras de Faramir"}],
    ler: "O Senhor dos Anéis, Apêndice A",
    p: [
      "Em 1432 o rei Eldacar, filho de mãe nortenha, foi acusado de ter sangue impuro. Começou a Luta dos Parentes, a guerra civil de Gondor. Osgiliath foi incendiada, a palantír da cidade caiu no rio e se perdeu. Eldacar voltou ao trono anos depois, mas os rebeldes fugiram para Umbar e viraram inimigos de Gondor.",
      "Em 1636 veio a Grande Peste, trazida do leste por ventos escuros. Morreram o rei Telemnar e os filhos. A Árvore Branca de Minas Anor morreu. Osgiliath ficou vazia, e a capital mudou para Minas Anor.",
      "A vigilância sobre Mordor foi abandonada. As fortalezas nos passos ficaram sem guarda, e coisas más começaram a entrar de novo na Terra Negra. No norte, a peste acabou com o que restava dos Dúnedain de Cardolan."
    ],
    fatos: [
      ["Eldacar", "Também chamado Vinitharya. Matou o usurpador Castamir com as próprias mãos."],
      ["Os Corsários", "Descendentes dos rebeldes de Castamir. Atacaram as costas de Gondor por séculos."],
      ["Tarondor", "Plantou de novo uma muda da Árvore e mudou a corte para Minas Anor."]
    ],
    el: {w: "Osgiliath", lang: "sindarin", g: "fortaleza das estrelas", d: "os, fortaleza; giliath, hoste de estrelas"},
    arte: "luta-e-peste", foco: "50% 45%", galeria: ["luta-e-peste-g1"]
  },
  {
    id: "o-condado", cap: 11, luz: "sol", data: "T.E. 1601",
    t: "O Condado",
    ep: {txt: "Era gente pequena que não queria nada além de um jardim e uma boa mesa; e os grandes do mundo não se lembravam de que eles existiam, o que era a melhor coisa que lhes podia acontecer."},
    cits: [{txt: "Num buraco no chão vivia um hobbit. Não um buraco sujo, molhado e nojento, cheio de pontas de minhoca e de cheiro de lodo.", orig: "In a hole in the ground there lived a hobbit. Not a nasty, dirty, wet hole, filled with the ends of worms and an oozy smell", fonte: "O Hobbit, cap. 1, Uma festa inesperada"}],
    ler: "A Sociedade do Anel, Prólogo",
    p: [
      "Os Hobbits vinham dos vales do Anduin, entre a floresta e as montanhas. Eram três povos: os Pés-Peludos, que gostavam de colinas e buracos, os Grados, mais fortes e amigos dos rios, e os Cascalvas, mais altos e amigos dos Elfos. Com a sombra na floresta, foram atravessando as montanhas para o oeste.",
      "Em 1601, dois irmãos Cascalvas, Marcho e Blanco, atravessaram a Ponte de Pedras Arcadas sobre o rio Brandevin com muita gente atrás. Pediram licença ao rei de Arthedain, que lhes deu as terras com a condição de cuidar da ponte e das estradas e mandar recados ao rei.",
      "Assim nasceu o Condado. Os Hobbits contam os anos a partir dessa travessia. Por séculos ninguém de fora reparou neles, e eles também não reparavam em ninguém."
    ],
    fatos: [
      ["Ano 1", "O primeiro ano do Calendário do Condado corresponde a T.E. 1601."],
      ["O Brandevin", "Baranduin, o rio Castanho-Dourado, fronteira leste do Condado."],
      ["O Thain", "Quando o reino do norte acabou, os Hobbits escolheram um Thain para governar no lugar do rei."]
    ],
    el: {w: "Baranduin", lang: "sindarin", g: "rio castanho-dourado", d: "baran, castanho-dourado; duin, rio"},
    arte: "o-condado", foco: "50% 50%", galeria: ["o-condado-g1"]
  },

  /* ================= XIII. A SOMBRA QUE VOLTA ================= */
  {
    id: "angmar", cap: 12, luz: "sol", data: "T.E. 1300 a 1975",
    t: "O Reino de Angmar",
    ep: {txt: "No norte frio apareceu um rei que ninguém via o rosto; e ele não quis terra nem ouro, quis só que os herdeiros de Elendil deixassem de existir."},
    cits: [{txt: "Longe ainda está a sua sina, e não pela mão de homem ele cairá.", orig: "Far off yet is his doom, and not by the hand of man will he fall.", fonte: "O Senhor dos Anéis, Apêndice A, palavras de Glorfindel"}],
    ler: "O Senhor dos Anéis, Apêndice A",
    p: [
      "Por volta de 1300 os Nazgûl voltaram a se mexer. O chefe deles foi para o norte e fundou o reino de Angmar, dos dois lados do extremo norte das Montanhas Nevoentas. Ninguém sabia quem era aquele Rei-Bruxo, só que tinha orcs, homens maus e trolls às ordens.",
      "Angmar foi destruindo o norte aos poucos. Rhudaur caiu primeiro, depois Cardolan, e em 1409 a torre de Amon Sûl foi queimada. Em 1974 Fornost, a capital de Arthedain, foi tomada, e o último rei, Arvedui, morreu no mar gelado do norte. Acabou o reino de Arnor.",
      "Em 1975 chegou de Gondor uma frota com o príncipe Eärnur. Com os Elfos de Lindon e de Valfenda, ele venceu o exército de Angmar na batalha de Fornost. O Rei-Bruxo fugiu, e Glorfindel, o elfo, disse que ele não cairia pela mão de homem."
    ],
    fatos: [
      ["Arvedui", "O Último Rei. Seu nome foi profecia, dada ao nascer."],
      ["Os Dúnedain", "Depois de Arvedui, os herdeiros viveram como Guardiões, sem reino, protegidos por Valfenda."],
      ["Carn Dûm", "A fortaleza do Rei-Bruxo no norte de Angmar."]
    ],
    el: {w: "Angmar", lang: "sindarin", g: "casa de ferro", d: "ang, ferro; mar, casa"},
    arte: "angmar", foco: "50% 40%", galeria: ["angmar-g1", "angmar-g2"]
  },
  {
    id: "minas-morgul", cap: 12, luz: "sol", data: "T.E. 2002 a 2050",
    t: "A Torre da Lua vira a Torre da Feitiçaria",
    ep: {txt: "A torre que pegava a luz da lua passou a dar uma luz que não vinha de lugar nenhum; e o rei que foi atender ao desafio não voltou para contar."},
    cits: [{txt: "Aquela cidade foi um dia um lugar forte, orgulhoso e belo, Minas Ithil, a irmã gêmea da nossa cidade.", orig: "that city was once a strong place, proud and fair, Minas Ithil, the twin sister of our own city.", fonte: "As Duas Torres, Livro IV, cap. 6, palavras de Faramir"}],
    ler: "O Senhor dos Anéis, Apêndice A",
    p: [
      "Fugido do norte, o Rei-Bruxo foi para Mordor e juntou os outros Nazgûl. Em 2002 tomaram Minas Ithil e a sua palantír. A cidade passou a se chamar Minas Morgul, a Torre da Feitiçaria, e Minas Anor, do outro lado, virou Minas Tirith, a Torre da Guarda.",
      "Eärnur, agora rei de Gondor, recebeu duas vezes um desafio do Rei-Bruxo para um combate. Na segunda, em 2050, foi a Minas Morgul com alguns cavaleiros e nunca mais foi visto.",
      "Eärnur não deixou filho. Ninguém tinha direito claro ao trono, e Gondor passou a ser governada pelos Regentes, a casa de Mardil, que guardavam o cetro até o rei voltar. Esperaram quase mil anos."
    ],
    fatos: [
      ["Mardil", "O Bom Regente. Os Regentes juravam governar até o retorno do rei."],
      ["A palantír de Ithil", "Ficou com Sauron. Por ela ele enganaria Saruman e Denethor."],
      ["O Vale de Morgul", "As flores ali eram brancas e pálidas, com cheiro de túmulo."]
    ],
    el: {w: "Minas Tirith", lang: "sindarin", g: "torre da guarda", d: "minas, torre; tirith, vigia"},
    arte: "minas-morgul", foco: "50% 45%", galeria: ["minas-morgul-g1"]
  },
  {
    id: "balrog-moria", cap: 12, luz: "sol", data: "T.E. 1980 a 1981",
    t: "A Ruína de Durin",
    ep: {txt: "Cavaram atrás da prata até o fundo do mundo, e lá embaixo alguma coisa acordou que dormia desde as guerras antigas."},
    cits: [{txt: "Fundo é o abismo atravessado pela Ponte de Durin, e ninguém o mediu.", orig: "Deep is the abyss that is spanned by Durin's Bridge, and none has measured it", fonte: "As Duas Torres, Livro III, cap. 5, palavras de Gimli"}],
    ler: "O Senhor dos Anéis, Apêndice A, O Povo de Durin",
    p: [
      "Os Anões de Khazad-dûm continuaram a cavar mithril, cada vez mais fundo, debaixo do Caradhras. Em 1980 acordaram uma coisa enterrada ali desde a Guerra da Ira: um Balrog, um dos demônios de fogo de Morgoth, que tinha fugido da derrota.",
      "O Balrog matou o rei Durin VI e, no ano seguinte, o filho dele, Náin. Os Anões fugiram de Moria. A maior cidade deles ficou vazia e escura, e o monstro passou a ser chamado a Ruína de Durin.",
      "O medo atravessou as montanhas. Muitos Elfos de Lórien foram embora para o sul. Nimrodel se perdeu nas montanhas, e Amroth, rei de Lórien que a amava, se jogou ao mar esperando por ela. Lothlórien ficou sob o governo de Galadriel e Celeborn."
    ],
    fatos: [
      ["Balrog", "Maia de fogo, servo de Morgoth. Usava sombra e chicote de chamas."],
      ["Nimrodel", "Elfa silvestre. O rio que leva o seu nome corre em Lórien."],
      ["Os Orcs", "Depois do Balrog, os Orcs ocuparam Moria e a encheram por séculos."]
    ],
    el: {w: "Moria", lang: "sindarin", g: "abismo negro", d: "mor, escuro; iâ, abismo. O nome que os Elfos deram a Khazad-dûm depois da fuga"},
    arte: "balrog-moria", foco: "50% 45%", galeria: ["balrog-moria-g1"]
  },
  {
    id: "eorl-e-rohan", cap: 12, luz: "sol", data: "T.E. 2510",
    t: "Eorl, o Jovem",
    ep: {txt: "Vieram do norte sem que ninguém os chamasse a tempo, e chegaram a tempo; e por isso ganharam uma terra inteira de capim para os seus cavalos."},
    cits: [{txt: "Onde estão agora o cavalo e o cavaleiro? Onde está a trompa que soava?", orig: "Where now the horse and the rider? Where is the horn that was blowing?", fonte: "As Duas Torres, Livro III, cap. 6, o lamento por Eorl, o Jovem"}],
    ler: "Contos Inacabados, Cirion e Eorl",
    p: [
      "Em 2510 um exército de Balchoth, homens do leste, atravessou o Anduin e encurralou as tropas de Gondor nos campos de Celebrant. O regente Cirion tinha mandado mensageiros pedindo socorro ao norte, sem muita esperança.",
      "Eorl, o Jovem, senhor dos Éothéod, um povo de cavaleiros do norte, ouviu o pedido e cavalgou com toda a sua gente. Chegou de surpresa e venceu a batalha.",
      "Como paga, Cirion deu aos Éothéod a terra de Calenardhon, quase vazia desde a peste. Os dois fizeram um juramento sobre o túmulo de Elendil, no monte Halifirien. A terra passou a se chamar Rohan, a Terra dos Cavalos, e os Rohirrim seriam os aliados de Gondor para sempre."
    ],
    fatos: [
      ["Felaróf", "O cavalo de Eorl, pai dos mearas, que só aceitavam reis como cavaleiros."],
      ["Halifirien", "O Monte Sagrado. O túmulo de Elendil ficou escondido ali."],
      ["Edoras", "A capital de Rohan, com o salão dourado de Meduseld."]
    ],
    el: {w: "Rohan", lang: "sindarin", g: "terra dos cavalos", d: "roch, cavalo; -an, terra"},
    arte: "eorl-e-rohan", foco: "50% 45%", galeria: ["eorl-e-rohan-g1"]
  },
  {
    id: "deagol-smeagol", cap: 12, luz: "sol", data: "c. T.E. 2463",
    t: "Déagol e Sméagol",
    ep: {txt: "Era só um aniversário e um dia de pescaria; mas o ouro brilhou na lama, e um dos dois não voltou para casa."},
    cits: [{txt: "Dá isso pra nós, Déagol, meu amor. Porque é meu aniversário, meu amor, e eu quero.", orig: "Give us that, Déagol, my love ... Because it's my birthday, my love, and I wants it", fonte: "A Sociedade do Anel, Livro I, cap. 2, A sombra do passado"}],
    ler: "A Sociedade do Anel, Livro I, cap. 2",
    p: [
      "Perto dos Campos de Lis vivia um povo parecido com os Hobbits, que gostava de rios. Num dia de aniversário, por volta de 2463, Sméagol e o primo Déagol foram pescar. Déagol foi puxado para o fundo por um peixe e voltou com um anel de ouro na mão.",
      "Sméagol pediu o anel de presente de aniversário. Déagol não quis dar. Sméagol o estrangulou e ficou com o anel. Descobriu que com ele ficava invisível e começou a usar isso para descobrir segredos e roubar.",
      "A família o expulsou. Ele foi para as montanhas, para debaixo da terra, fugindo da luz. Ali viveu quase quinhentos anos, falando sozinho com o anel, a quem chamava de meu precioso, e foi virando Gollum."
    ],
    fatos: [
      ["Gollum", "O barulho que ele fazia na garganta deu o nome."],
      ["O Conselho Branco", "Foi formado no mesmo ano, 2463. Os Sábios não sabiam que o Anel tinha sido achado."],
      ["A vida longa", "O Anel não dá vida nova. Só faz a velha durar, até cada minuto virar cansaço."]
    ],
    el: {w: "Sméagol", lang: "westron, na forma inglesa", g: "o que cava, o que se esconde", d: "do inglês antigo smygel, toca"},
    arte: "deagol-smeagol", foco: "50% 45%", galeria: ["deagol-smeagol-g1"]
  },
  {
    id: "conselho-branco", cap: 12, luz: "sol", data: "T.E. 2463 a 2851",
    t: "O Conselho Branco",
    ep: {txt: "Sentaram os sábios em volta da mesa para decidir o que fazer com a sombra; e o mais sábio deles já estava pensando em outra coisa."},
    cits: [{txt: "É perigoso estudar fundo demais as artes do Inimigo, para o bem ou para o mal.", orig: "It is perilous to study too deeply the arts of the Enemy, for good or for ill.", fonte: "A Sociedade do Anel, Livro II, cap. 2, palavras de Elrond"},
      {txt: "Quem quebra uma coisa para descobrir o que ela é saiu do caminho da sabedoria.", orig: "He that breaks a thing to find out what it is has left the path of wisdom.", fonte: "A Sociedade do Anel, Livro II, cap. 2, palavras de Gandalf"}],
    ler: "O Silmarillion, Dos Anéis de Poder e da Terceira Era",
    p: [
      "Os Sábios formaram o Conselho Branco: Gandalf, Saruman, Elrond, Galadriel, Círdan e outros senhores dos Eldar. Galadriel queria Gandalf como chefe. Saruman foi escolhido, e não perdoou a preferência.",
      "Em 2759 Saruman pediu Isengard ao regente de Gondor e foi morar em Orthanc. Estudou os Anéis de Poder mais que todos e começou a querer o Um para si. Mandou espiões procurar nos Campos de Lis.",
      "Em 2850 Gandalf entrou disfarçado em Dol Guldur e descobriu que o Necromante era Sauron. Achou lá dentro, morrendo, Thráin, filho de Thrór, e recebeu dele um mapa e uma chave. No Conselho de 2851 Gandalf pediu um ataque. Saruman foi contra, porque achava que o Anel, se Sauron saísse dali, iria procurar o dono no rio."
    ],
    fatos: [
      ["Orthanc", "A torre negra de Isengard, de pedra que nenhuma arma risca."],
      ["O mapa de Thrór", "Mostrava a porta secreta de Erebor. Gandalf o guardou noventa anos."],
      ["Saruman", "Usava a palantír de Orthanc. Mais tarde foi por ela que caiu sob Sauron."]
    ],
    el: {w: "Orthanc", lang: "sindarin", g: "monte bifurcado", d: "na língua de Rohan, mente astuta"},
    arte: "conselho-branco", foco: "50% 45%", galeria: ["conselho-branco-g1"]
  },
  {
    id: "smaug-erebor", cap: 12, luz: "sol", data: "T.E. 2590 a 2770",
    t: "Smaug e a Montanha Solitária",
    ep: {txt: "O ouro era tanto que se ouvia de longe; e de longe veio, com o vento do norte, quem gosta de ouro mais que os Anões."},
    cits: [{txt: "Girion, senhor de Valle, está morto, e eu comi o seu povo como um lobo no meio das ovelhas.", orig: "Girion Lord of Dale is dead, and I have eaten his people like a wolf among sheep", fonte: "O Hobbit, cap. 12, palavras de Smaug"},
      {txt: "Longe, sobre as montanhas frias e nevoentas, até as masmorras fundas e as cavernas antigas, temos de ir antes de o dia nascer.", orig: "Far over the misty mountains cold / To dungeons deep and caverns old / We must away ere break of day", fonte: "O Hobbit, cap. 1, canção dos Anões"}],
    ler: "O Hobbit, cap. 1; O Senhor dos Anéis, Apêndice A",
    p: [
      "Em 1999 Thráin I fundou o Reino sob a Montanha em Erebor, a Montanha Solitária. Ali se achou a Pedra Arken, o Coração da Montanha. Depois de um tempo nas Montanhas Cinzentas, o povo de Durin voltou em 2590 com o rei Thrór, e Erebor ficou rica e famosa. A cidade dos Homens de Valle, ao lado, enriqueceu com eles.",
      "Em 2770 veio Smaug, o Dourado, o maior dragão daquele tempo. Desceu do norte, destruiu Valle, entrou na montanha e matou ou expulsou todos os Anões. Deitou-se em cima do tesouro.",
      "Thrór, o filho Thráin e o neto Thorin escaparam por uma porta secreta. A partir dali o povo de Durin virou um povo errante."
    ],
    fatos: [
      ["A Pedra Arken", "Uma joia branca que brilhava sozinha. Thorin a desejava mais que tudo."],
      ["Valle", "A cidade dos Homens ao pé da montanha. Seu senhor, Girion, morreu no ataque."],
      ["Os dragões", "Vinham da Charneca Seca, ao norte. Descendiam dos dragões de Morgoth."]
    ],
    el: {w: "Erebor", lang: "sindarin", g: "montanha solitária", d: "er, só; orod, montanha"},
    arte: "smaug-erebor", foco: "50% 45%", galeria: ["smaug-erebor-g1"]
  },
  {
    id: "azanulbizar", cap: 12, luz: "sol", data: "T.E. 2790 a 2799",
    t: "A Batalha de Azanulbizar",
    ep: {txt: "Gravaram na testa do rei morto o nome de quem o matou e o jogaram na porta; e os Anões juraram que aquela porta ia ser regada de sangue de orc."},
    cits: [{txt: "Os rápidos vislumbres de tesouro que tinham visto pelo caminho reacenderam todo o fogo dos seus corações de anão.", orig: "The mere fleeting glimpses of treasure which they had caught as they went along had rekindled all the fire of their dwarvish hearts", fonte: "O Hobbit, cap. 13, Fora de casa"}],
    ler: "O Senhor dos Anéis, Apêndice A, O Povo de Durin",
    p: [
      "Em 2790 Thrór, já velho e meio louco, foi sozinho até os portões de Moria. Azog, o orc que mandava lá, o matou, cortou a cabeça, marcou na testa o próprio nome, Azog, e jogou o corpo para fora.",
      "Os Anões de todas as casas se juntaram para a vingança. Durante seis anos caçaram os orcs nas montanhas, de toca em toca. Em 2799 lutaram em Azanulbizar, o vale diante do portão leste de Moria. Thorin perdeu a espada e lutou com um galho de carvalho como escudo, e daí ganhou o nome de Escudo-de-Carvalho.",
      "Dáin Pé-de-Ferro, ainda jovem, matou Azog. A vitória custou caro. Ninguém quis entrar em Moria, porque Dáin viu lá dentro a sombra da Ruína de Durin. Thráin foi embora sem reino, e anos depois sumiu."
    ],
    fatos: [
      ["Azog", "O orc de Moria. Seu filho Bolg comandou os goblins na Batalha dos Cinco Exércitos."],
      ["Dáin", "Senhor das Colinas de Ferro. Depois seria rei sob a Montanha."],
      ["Kheled-zâram", "O Espelho, lago do vale, onde Durin viu a sua coroa de estrelas."]
    ],
    el: {w: "Azanulbizar", lang: "khuzdul", g: "vale dos riachos sombrios", d: "em sindarin, Nanduhirion"},
    arte: "azanulbizar", foco: "50% 45%", galeria: ["azanulbizar-g1"]
  },
  {
    id: "estel", cap: 12, luz: "sol", data: "T.E. 2931 a 2980",
    t: "Estel",
    sub: "Aragorn e Arwen",
    ep: {txt: "Chamaram o menino de Esperança e esconderam dele o próprio nome; e quando soube quem era, foi no mesmo dia que viu, no bosque, quem ia querer."},
    cits: [{txt: "E nós recebemos menos agradecimento que vocês. Os viajantes nos olham feio, e os homens do campo nos dão nomes de desprezo.", orig: "And yet less thanks have we than you. Travellers scowl at us, and countrymen give us scornful names.", fonte: "A Sociedade do Anel, Livro II, cap. 2, palavras de Aragorn"}],
    ler: "O Senhor dos Anéis, Apêndice A, O Conto de Aragorn e Arwen",
    p: [
      "Aragorn, filho de Arathorn, nasceu em 2931, herdeiro de Isildur pela linha dos reis do norte. O pai morreu quando ele tinha dois anos. A mãe, Gilraen, o levou a Valfenda, e Elrond o criou com o nome de Estel, Esperança, sem contar a ninguém quem ele era.",
      "Aos vinte anos, Elrond lhe revelou o nome e lhe deu o anel de Barahir e os pedaços de Narsil. No dia seguinte, no bosque, Aragorn viu Arwen, filha de Elrond, que voltava de Lórien, e a amou. Elrond disse que ela só se casaria com o rei de Gondor e de Arnor.",
      "Aragorn passou trinta anos em viagens e guerras, servindo Rohan e Gondor com nomes falsos. Em 2980, em Lórien, sobre o monte Cerin Amroth, Arwen escolheu ser mortal e prometeu se casar com ele."
    ],
    fatos: [
      ["Arwen Undómiel", "A Estrela Vespertina. Dizem que nela a beleza de Lúthien voltou à terra."],
      ["O anel de Barahir", "Dado por Finrod a Barahir na Primeira Era. Passou por toda a linha dos reis."],
      ["Os Guardiões", "Os Dúnedain do Norte, que vigiavam as fronteiras do Condado e de Bri sem ninguém saber."]
    ],
    el: {w: "Estel", lang: "sindarin", g: "esperança", d: "esperança firme, confiança"},
    arte: "estel", foco: "50% 40%", galeria: ["estel-g1"]
  },

  /* ================= XIV. O HOBBIT E O ANEL ================= */
  {
    id: "gandalf-e-thorin", cap: 13, luz: "sol", data: "T.E. 2941",
    t: "Uma Festa Inesperada",
    ep: {txt: "O mago tinha medo de um dragão que podia servir à sombra; e para resolver isso escolheu o menos provável dos ladrões, que ainda nem sabia que era um."},
    cits: [{txt: "Estou procurando alguém para dividir uma aventura que estou preparando, e é muito difícil encontrar.", orig: "I am looking for someone to share in an adventure that I am arranging, and it's very difficult to find anyone.", fonte: "O Hobbit, cap. 1, palavras de Gandalf"},
      {txt: "Há muito mais nele do que vocês imaginam, e bem mais do que ele mesmo faz ideia.", orig: "There is a lot more in him than you guess, and a deal more than he has any idea of himself.", fonte: "O Hobbit, cap. 1, palavras de Gandalf"}],
    ler: "O Hobbit, cap. 1; Contos Inacabados, A Demanda de Erebor",
    p: [
      "Em 2941, Gandalf encontrou Thorin Escudo-de-Carvalho por acaso em Bri. Gandalf temia que Sauron usasse Smaug numa guerra contra o norte. Thorin queria a herança de volta. Gandalf tinha o mapa e a chave que Thráin lhe dera.",
      "Para entrar na montanha sem ser sentido pelo dragão, era preciso um ladrão com um cheiro que Smaug não conhecesse. Gandalf escolheu um hobbit: Bilbo Bolseiro, de Bolsão, filho de Belladonna Tûk.",
      "Numa noite de abril, treze anões bateram à porta de Bilbo, comeram tudo, cantaram sobre o ouro perdido, e na manhã seguinte Bilbo correu atrás deles sem lenço."
    ],
    fatos: [
      ["Bolsão", "A toca de Bilbo, embaixo da Colina, na Vila dos Hobbits."],
      ["Os treze", "Thorin, Balin, Dwalin, Fíli, Kíli, Dori, Nori, Ori, Óin, Glóin, Bifur, Bofur e Bombur."],
      ["Os Tûk", "Família de Hobbits conhecida por ter um gosto estranho por aventura."]
    ],
    el: {w: "Mithrandir", lang: "sindarin", g: "peregrino cinzento", d: "o nome de Gandalf entre os Elfos"},
    arte: "gandalf-e-thorin", foco: "50% 45%", galeria: ["gandalf-e-thorin-g1"]
  },
  {
    id: "adivinhas-no-escuro", cap: 13, luz: "sol", data: "T.E. 2941",
    t: "Adivinhas no Escuro",
    ep: {txt: "No fundo da montanha, um hobbit perdido achou uma coisa pequena no chão; e por piedade não matou quem chorava por ela, e essa piedade decidiu o destino do mundo."},
    cits: [{txt: "A mão dele encontrou o que parecia um pequeno anel de metal frio no chão do túnel. Foi uma reviravolta na sua carreira, mas ele não sabia.", orig: "his hand met what felt like a tiny ring of cold metal lying on the floor of the tunnel. It was a turning point in his career, but he did not know it.", fonte: "O Hobbit, cap. 5, Adivinhas no escuro"},
      {txt: "Pena? Foi a Pena que deteve a mão dele. Pena e Misericórdia: não ferir sem necessidade.", orig: "Pity? It was Pity that stayed his hand. Pity, and Mercy: not to strike without need.", fonte: "A Sociedade do Anel, Livro I, cap. 2, palavras de Gandalf"}],
    ler: "O Hobbit, cap. 5, Adivinhas no escuro",
    p: [
      "Nas Montanhas Nevoentas, a companhia foi capturada pelos goblins. Na fuga, Bilbo se perdeu nos túneis e, engatinhando no escuro, achou um anel no chão e o pôs no bolso sem pensar.",
      "Chegou a um lago subterrâneo onde vivia Gollum. Os dois jogaram adivinhas: se Bilbo perdesse, seria comido; se ganhasse, Gollum lhe mostraria a saída. Bilbo ganhou com uma pergunta que não era adivinha, o que eu tenho no bolso.",
      "Gollum foi buscar o anel para atacar e não o achou. Bilbo descobriu, por acaso, que o anel o deixava invisível. Podia ter matado Gollum, que bloqueava a saída. Teve pena, pulou por cima dele e fugiu, ouvindo atrás de si o grito de ladrão."
    ],
    fatos: [
      ["A adivinha do tempo", "Esta coisa tudo devora: aves, bichos, árvores, flores. Bilbo acertou por sorte."],
      ["O que tem no bolso?", "Pela lei antiga do jogo, não era uma adivinha justa."],
      ["Bilbo mentiu", "Contou aos anões e a Gandalf que Gollum lhe tinha dado o anel de presente."]
    ],
    el: {w: "Precioso", lang: "westron", g: "my precious", d: "como Gollum chamava o Anel, e a si mesmo"},
    arte: "adivinhas-no-escuro", foco: "50% 45%", galeria: ["adivinhas-no-escuro-g1", "adivinhas-no-escuro-g2"]
  },
  {
    id: "morte-de-smaug", cap: 13, luz: "sol", data: "T.E. 2941",
    t: "Fogo e Água",
    ep: {txt: "O ladrão achou o ponto fraco do dragão conversando com ele; e o recado chegou, por um pássaro velho, ao arqueiro certo."},
    cits: [{txt: "Nunca ria de dragão vivo, Bilbo, seu tolo!", orig: "Never laugh at live dragons, Bilbo you fool!", fonte: "O Hobbit, cap. 12, Informações de dentro"},
      {txt: "Não convém deixar um dragão vivo fora dos cálculos, se a gente mora perto dele.", orig: "It does not do to leave a live dragon out of your calculations, if you live near him.", fonte: "O Hobbit, cap. 12, Informações de dentro"}],
    ler: "O Hobbit, cap. 12 a 14",
    p: [
      "Depois dos trolls, de Valfenda, dos goblins, dos lobos, das águias, de Beorn, das aranhas da Floresta das Trevas e das masmorras do rei dos Elfos, a companhia chegou à Montanha Solitária. No Dia de Durin, Bilbo achou a porta secreta.",
      "Bilbo desceu sozinho até o salão do dragão, roubou uma taça e depois voltou para conversar com Smaug, invisível, falando por enigmas. Viu que no peito do dragão, entre as pedras preciosas grudadas na barriga, havia um lugar sem proteção.",
      "Furioso, Smaug voou para queimar a Cidade do Lago. Bard, o arqueiro, descendente de Girion, avisado por um tordo velho que tinha ouvido Bilbo, mirou a flecha negra no ponto sem armadura. Smaug caiu sobre a cidade e afundou no lago."
    ],
    fatos: [
      ["A flecha negra", "Herança da família de Bard, que sempre voltava para a sua mão."],
      ["Esgaroth", "A Cidade do Lago, construída sobre estacas no Lago Comprido."],
      ["O tordo", "Os tordos de Erebor viviam muito e entendiam a fala dos Homens de Valle."]
    ],
    el: {w: "Esgaroth", lang: "sindarin", g: "lago dos juncos", d: "o nome élfico da Cidade do Lago"},
    arte: "morte-de-smaug", foco: "50% 45%", galeria: ["morte-de-smaug-g1"]
  },
  {
    id: "cinco-exercitos", cap: 13, luz: "sol", data: "T.E. 2941",
    t: "A Batalha dos Cinco Exércitos",
    ep: {txt: "Brigavam pelo ouro do dragão morto quando chegaram os lobos; e só então os inimigos lembraram que tinham um inimigo maior em comum."},
    cits: [{txt: "Adeus, bom ladrão. Vou agora aos salões da espera, sentar ao lado de meus pais, até o mundo ser renovado.", orig: "Farewell, good thief ... I go now to the halls of waiting to sit beside my fathers, until the world is renewed.", fonte: "O Hobbit, cap. 18, palavras de Thorin"},
      {txt: "Se mais de nós dessem mais valor à comida, à alegria e às canções do que ao ouro guardado, o mundo seria mais feliz.", orig: "If more of us valued food and cheer and song above hoarded gold, it would be a merrier world.", fonte: "O Hobbit, cap. 18, palavras de Thorin"}],
    ler: "O Hobbit, cap. 15 a 18",
    p: [
      "Enquanto isso, o Conselho Branco finalmente atacou Dol Guldur. Sauron, que já estava pronto, abandonou a fortaleza e foi para Mordor. Saruman tinha concordado com o ataque porque já sabia que Sauron procurava os Campos de Lis.",
      "Em Erebor, Thorin se trancou com o ouro e se recusou a dividir com os Homens do Lago e os Elfos. Bilbo entregou a Pedra Arken a Bard para forçar um acordo. Quando os exércitos estavam prontos para lutar, chegaram os goblins de Bolg e os lobos.",
      "Anões, Homens e Elfos lutaram juntos. As águias e Beorn decidiram a batalha. Thorin morreu ferido e fez as pazes com Bilbo antes do fim. Dáin virou rei sob a Montanha, e Bard reconstruiu Valle."
    ],
    fatos: [
      ["Os cinco", "Elfos, Homens e Anões de um lado; goblins e lobos do outro."],
      ["Fíli e Kíli", "Sobrinhos de Thorin, morreram defendendo o tio."],
      ["Bilbo", "Voltou para casa com duas pequenas arcas e um anel no bolso."]
    ],
    el: {w: "Orcrist", lang: "sindarin", g: "fende-orcs", d: "orch, orc; crist, fenda. A espada de Thorin, enterrada com ele"},
    arte: "cinco-exercitos", foco: "50% 45%", galeria: ["cinco-exercitos-g1"]
  },
  {
    id: "sauron-em-mordor", cap: 13, luz: "sol", data: "T.E. 2942 a 3000",
    t: "A Sombra se Declara",
    ep: {txt: "Já não se escondia; e na Terra Negra a torre voltou a subir, e o olho voltou a olhar para todos os lados, procurando uma única coisa."},
    cits: [{txt: "Cedo ou tarde, se ele for forte ou bem-intencionado no começo, mas nem a força nem a boa intenção duram. Cedo ou tarde o Poder Escuro o devora.", orig: "Sooner or later, if he is strong or well-meaning to begin with, but neither strength nor good purpose will last. Sooner or later the Dark Power will devour him.", fonte: "A Sociedade do Anel, Livro I, cap. 2, palavras de Gandalf"}],
    ler: "O Senhor dos Anéis, Apêndice B",
    p: [
      "Em 2951 Sauron se declarou abertamente em Mordor e começou a reconstruir Barad-dûr. Mandou três Nazgûl ocuparem Dol Guldur. Os orcs se multiplicaram nas montanhas, e os Homens do leste e do sul voltaram a servir a sombra.",
      "Gollum saiu das montanhas em 2944 para procurar o ladrão do seu anel. Foi parar perto de Mordor, e anos depois, preso e torturado lá dentro, diria as duas palavras que Sauron queria ouvir: Condado e Bolseiro.",
      "Saruman passou a se fortificar em Isengard. Por volta de 3000 usou a palantír de Orthanc e foi apanhado por Sauron, que tinha a de Minas Ithil. Gandalf, desconfiado do anel de Bilbo, pediu aos Guardiões que vigiassem o Condado."
    ],
    fatos: [
      ["Barad-dûr", "A Torre Escura, reconstruída sobre as fundações que não tinham caído."],
      ["Os Guardiões", "Aragorn e os seus vigiavam o Condado por pedido de Gandalf."],
      ["Gollum", "Aragorn o caçou por anos. Só o achou depois de 3001."]
    ],
    el: {w: "Barad-dûr", lang: "sindarin", g: "torre escura", d: "barad, torre; dûr, escura"},
    arte: "sauron-em-mordor", foco: "50% 45%", galeria: ["sauron-em-mordor-g1", "sauron-em-mordor-g2"]
  },
  {
    id: "festa-de-despedida", cap: 13, luz: "sol", data: "T.E. 3001",
    t: "A Festa Muito Esperada",
    ep: {txt: "Fez um discurso, deu uma risada e sumiu diante de todos; e deixou para o sobrinho uma toca, uma herança e um anel dentro de um envelope."},
    cits: [{txt: "Quando o senhor Bilbo Bolseiro, de Bolsão, anunciou que em breve ia comemorar o seu aniversário de cento e onze anos com uma festa de especial magnificência, houve muita conversa e agitação na Vila dos Hobbits.", orig: "When Mr. Bilbo Baggins of Bag End announced that he would shortly be celebrating his eleventy-first birthday with a party of special magnificence, there was much talk and excitement in Hobbiton.", fonte: "A Sociedade do Anel, Livro I, cap. 1"},
      {txt: "Não conheço metade de vocês tão bem quanto gostaria; e gosto de menos da metade de vocês metade do que vocês merecem.", orig: "I don't know half of you half as well as I should like; and I like less than half of you half as well as you deserve.", fonte: "A Sociedade do Anel, Livro I, cap. 1, discurso de Bilbo"}],
    ler: "A Sociedade do Anel, Livro I, cap. 1",
    p: [
      "Sessenta anos depois da aventura, Bilbo continuava com cara de cinquenta. O Anel o mantinha. Ele se sentia esticado, cansado de um jeito que não entendia, e resolveu ir embora para ver montanhas outra vez.",
      "No dia 22 de setembro de 3001, aniversário dele e do sobrinho Frodo, Bilbo deu uma festa enorme para cento e quarenta e quatro convidados, com fogos de Gandalf. No fim do discurso, pôs o Anel e desapareceu.",
      "Em Bolsão, Gandalf o convenceu, com dificuldade, a deixar o Anel para Frodo. Bilbo foi embora cantando que a estrada segue sempre em frente. Aqui termina a Crônica dos Dias Antigos, e começa A Sociedade do Anel."
    ],
    fatos: [
      ["Frodo", "Filho de Drogo Bolseiro e Primula Brandebuque, criado por Bilbo depois que os pais se afogaram."],
      ["Cento e onze", "Eleventy-one no original. Frodo fazia trinta e três, a maioridade dos Hobbits."],
      ["O Anel", "Gandalf levaria ainda dezessete anos para ter certeza do que era."]
    ],
    el: {w: "Bolsão", lang: "westron, na tradução", g: "bag end", d: "a toca dos Bolseiros na Vila dos Hobbits"},
    arte: "festa-de-despedida", foco: "50% 45%", galeria: ["festa-de-despedida-g1"]
  }
];
