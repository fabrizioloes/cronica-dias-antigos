// Árvores genealógicas. Nó: n (nome), id (link para ficha), sp (cônjuge), spid, tag, m (observação curta), v (variante textual), ch (filhos)
window.TREES = [
{key:"finwe", nome:"Casa de Finwë", sub:"Os príncipes dos Noldor. A divisão entre os filhos de Míriel e os de Indis está na raiz das rivalidades.",
 roots:[
 {n:"Finwë", id:"finwe", tag:"1º Alto Rei dos Noldor", sp:"Míriel ∙ depois Indis", ch:[
   {n:"Fëanor", id:"feanor", m:"filho de Míriel", sp:"Nerdanel", spid:"nerdanel", ch:[
     {n:"Maedhros", id:"maedhros", tag:"o Alto"},
     {n:"Maglor", id:"maglor", tag:"o cantor"},
     {n:"Celegorm", id:"celegorm", tag:"o Belo"},
     {n:"Caranthir", id:"caranthir", tag:"o Sombrio"},
     {n:"Curufin", id:"curufin", tag:"o Hábil", ch:[{n:"Celebrimbor", id:"celebrimbor", tag:"Senhor de Eregion"}]},
     {n:"Amrod", id:"amrod", tag:"gêmeo"},
     {n:"Amras", id:"amrod", tag:"gêmeo"}
   ]},
   {n:"Findis", m:"filha de Indis"},
   {n:"Fingolfin", id:"fingolfin", m:"filho de Indis", tag:"Alto Rei", sp:"Anairë (ficou em Aman)", ch:[
     {n:"Fingon", id:"fingon", tag:"Alto Rei", ch:[{n:"Gil-galad", id:"gil-galad", tag:"último Alto Rei", v:"Filho de Fingon no Silmarillion publicado; nos textos finais, filho de Orodreth."}]},
     {n:"Turgon", id:"turgon", tag:"Rei de Gondolin", sp:"Elenwë (Vanya)", ch:[
       {n:"Idril", id:"idril", sp:"Tuor", spid:"tuor", ch:[{n:"Eärendil", id:"earendil", tag:"ver Meio-elfos"}]}
     ]},
     {n:"Aredhel", id:"aredhel", sp:"Eöl", spid:"eol", ch:[{n:"Maeglin", id:"maeglin", tag:"o traidor"}]},
     {n:"Argon", m:"só na História da Terra-média", v:"Filho mais novo, morto em Lammoth em textos tardios. Não aparece no Silmarillion."}
   ]},
   {n:"Lalwen (Írimë)", m:"filha de Indis"},
   {n:"Finarfin", id:"finarfin", m:"filho de Indis", tag:"Rei em Tirion", sp:"Eärwen dos Teleri", spid:"earwen", ch:[
     {n:"Finrod Felagund", id:"finrod", tag:"Rei de Nargothrond", sp:"Amarië (ficou em Aman)"},
     {n:"Orodreth", id:"orodreth", tag:"Rei de Nargothrond", v:"Nos escritos finais, filho de Angrod.", ch:[
       {n:"Finduilas", id:"finduilas"}
     ]},
     {n:"Angrod", id:"angrod", sp:"Eldalótë"},
     {n:"Aegnor", id:"angrod"},
     {n:"Galadriel", id:"galadriel", sp:"Celeborn", spid:"celeborn", ch:[
       {n:"Celebrían", id:"celebrian", sp:"Elrond", spid:"elrond", ch:[
         {n:"Elladan"},{n:"Elrohir"},{n:"Arwen", sp:"Aragorn"}
       ]}
     ]}
   ]}
 ]}
]},
{key:"elwe", nome:"Os irmãos Telerin", sub:"Elwë, Olwë e Elmo. Daqui vêm Lúthien, Celeborn e, pela mãe, os filhos de Finarfin.",
 roots:[
 {n:"Elwë (Thingol)", id:"thingol", tag:"Rei de Doriath", sp:"Melian, a Maia", spid:"melian", ch:[
   {n:"Lúthien", id:"luthien", sp:"Beren", spid:"beren", ch:[
     {n:"Dior Eluchíl", id:"dior", sp:"Nimloth", spid:"nimloth", ch:[
       {n:"Eluréd", id:"elured"},{n:"Elurín", id:"elured"},
       {n:"Elwing", id:"elwing", sp:"Eärendil", spid:"earendil", ch:[
         {n:"Elrond", id:"elrond", tag:"Primogênito"},
         {n:"Elros", id:"elros", tag:"Rei de Númenor"}
       ]}
     ]}
   ]}
 ]},
 {n:"Olwë", id:"olwe", tag:"Rei de Alqualondë", ch:[
   {n:"Eärwen", id:"earwen", sp:"Finarfin", spid:"finarfin", ch:[
     {n:"Finrod, Orodreth, Angrod, Aegnor, Galadriel", m:"ver Casa de Finwë"}
   ]}
 ]},
 {n:"Elmo", m:"irmão mais novo", v:"Elmo só aparece em notas tardias (Contos Inacabados).", ch:[
   {n:"Galadhon", ch:[
     {n:"Celeborn", id:"celeborn", sp:"Galadriel", spid:"galadriel", ch:[{n:"Celebrían", id:"celebrian"}]},
     {n:"Galathil", ch:[{n:"Nimloth", id:"nimloth", sp:"Dior", spid:"dior"}]}
   ]}
 ]}
]},
{key:"meioelfos", nome:"Os Meio-elfos (Peredhil)", sub:"As três uniões de Eldar e Edain: Beren e Lúthien, Tuor e Idril, Aragorn e Arwen.",
 roots:[
 {n:"Eärendil", id:"earendil", m:"filho de Tuor (Homem) e Idril (Noldor)", sp:"Elwing", spid:"elwing", ch:[
   {n:"Elrond", id:"elrond", tag:"escolheu os Elfos", sp:"Celebrían", spid:"celebrian", ch:[
     {n:"Elladan", m:"escolha adiada"},{n:"Elrohir", m:"escolha adiada"},
     {n:"Arwen", tag:"escolheu os Homens", sp:"Aragorn (descendente de Elros)", ch:[{n:"Eldarion", tag:"Rei da Quarta Era"}]}
   ]},
   {n:"Elros", id:"elros", tag:"escolheu os Homens", ch:[
     {n:"Reis de Númenor", m:"ver Linha de Elros", ch:[{n:"… Elendil, Isildur …", id:"elendil", ch:[{n:"Aragorn", m:"herdeiro de Isildur na Terceira Era"}]}]}
   ]}
 ]}
]},
{key:"hador", nome:"Casa de Hador", sub:"A Terceira Casa dos Edain, de cabelos dourados. Inclui a família de Húrin e a linha de Tuor.",
 roots:[
 {n:"Hador Lórindol", id:"hador", tag:"Senhor de Dor-lómin", ch:[
   {n:"Galdor, o Alto", sp:"Hareth (dos Haladin)", ch:[
     {n:"Húrin Thalion", id:"hurin", sp:"Morwen", spid:"morwen", ch:[
       {n:"Túrin Turambar", id:"turin"},
       {n:"Urwen (Lalaith)", m:"morreu criança, de peste"},
       {n:"Nienor Níniel", id:"nienor"}
     ]},
     {n:"Huor", id:"huor", sp:"Rían (Casa de Bëor)", ch:[
       {n:"Tuor", id:"tuor", sp:"Idril", spid:"idril", ch:[{n:"Eärendil", id:"earendil"}]}
     ]}
   ]},
   {n:"Gundor", m:"morto com Hador na Bragollach"},
   {n:"Glóredhel", sp:"Haldir (dos Haladin)", ch:[
     {n:"Handir", ch:[{n:"Brandir, o Coxo", id:"brandir"}]}
   ]}
 ]}
]},
{key:"beor", nome:"Casa de Bëor", sub:"A Primeira Casa dos Edain. Morwen e Rían ligam esta casa à de Hador.",
 roots:[
 {n:"Bëor, o Velho", id:"beor", ch:[
   {n:"Baran", ch:[{n:"Boron", ch:[{n:"Boromir", m:"não é o de Gondor", ch:[
     {n:"Bregor", ch:[
       {n:"Bregolas", ch:[
         {n:"Baragund", ch:[{n:"Morwen", id:"morwen", sp:"Húrin", spid:"hurin"}]},
         {n:"Belegund", ch:[{n:"Rían", sp:"Huor", spid:"huor"}]}
       ]},
       {n:"Barahir", id:"barahir", sp:"Emeldir", ch:[
         {n:"Beren", id:"beren", sp:"Lúthien", spid:"luthien", ch:[{n:"Dior", id:"dior"}]}
       ]}
     ]},
     {n:"Andreth", id:"andreth", tag:"a sábia"}
   ]}]}]}
 ]}
]},
{key:"elros", nome:"Linha de Elros e de Andúnië", sub:"Dos reis de Númenor aos reis de Arnor e Gondor. Silmariën é o ponto em que a linha de Elendil se separa da linha real.",
 roots:[
 {n:"Elros Tar-Minyatur", id:"elros", tag:"1º Rei", ch:[
   {n:"Vardamir", tag:"2º (não reinou)", ch:[{n:"Tar-Amandil", tag:"3º", ch:[
     {n:"Tar-Elendil", tag:"4º", ch:[
       {n:"Tar-Meneldur", tag:"5º", ch:[
         {n:"Tar-Aldarion", id:"aldarion", tag:"6º", sp:"Erendis", spid:"erendis", ch:[
           {n:"Tar-Ancalimë", id:"ancalime", tag:"7º · 1ª Rainha", ch:[
             {n:"… linha real (8º ao 22º)", m:"ver Reis de Númenor", ch:[
               {n:"Ar-Gimilzôr", tag:"23º", ch:[
                 {n:"Tar-Palantir", id:"tar-palantir", tag:"24º", ch:[{n:"Tar-Míriel", id:"tar-miriel", tag:"herdeira usurpada", sp:"Ar-Pharazôn", spid:"ar-pharazon"}]},
                 {n:"Gimilkhâd", ch:[{n:"Ar-Pharazôn", id:"ar-pharazon", tag:"25º e último"}]}
               ]}
             ]}
           ]}
         ]}
       ]},
       {n:"Silmariën", m:"preterida pela lei antiga", sp:"Elatan de Andúnië", ch:[
         {n:"Valandil", tag:"1º Senhor de Andúnië", ch:[
           {n:"… Senhores de Andúnië", ch:[
             {n:"Amandil", id:"amandil", tag:"último Senhor", ch:[
               {n:"Elendil", id:"elendil", tag:"Alto Rei no Exílio", ch:[
                 {n:"Isildur", id:"isildur", ch:[{n:"Elendur"},{n:"Aratan"},{n:"Ciryon"},{n:"Valandil", tag:"3º Rei de Arnor"}]},
                 {n:"Anárion", id:"anarion", ch:[{n:"Meneldil", tag:"Rei de Gondor"}]}
               ]}
             ]}
           ]}
         ]}
       ]}
     ]}
   ]}]}
 ]}
]},
{key:"elfos", nome:"A Separação dos Elfos", sub:"Não é uma família, mas uma árvore de povos: quem foi, quem ficou e como cada grupo se chama.",
 roots:[
 {n:"Quendi", m:"os que falam com vozes; despertos em Cuiviénen", ch:[
   {n:"Eldar", m:"aceitaram a convocação dos Valar", ch:[
     {n:"Vanyar", m:"Elfos Louros · Ingwë", tag:"Calaquendi"},
     {n:"Noldor", m:"Elfos Profundos · Finwë", tag:"Calaquendi", ch:[{n:"Exilados", m:"voltaram à Terra-média com Fëanor e Fingolfin"}]},
     {n:"Teleri", m:"Os Últimos · Elwë e Olwë", ch:[
       {n:"Falmari", m:"chegaram a Aman · Olwë", tag:"Calaquendi"},
       {n:"Sindar", m:"Elfos-cinzentos · Thingol", tag:"Úmanyar", ch:[{n:"Falathrim", m:"Elfos das Falas · Círdan"}]},
       {n:"Nandor", m:"abandonaram a Jornada · Lenwë", tag:"Úmanyar", ch:[{n:"Laiquendi", m:"Elfos-verdes de Ossiriand · Denethor"},{n:"Elfos Silvestres", m:"de Lórien e da Floresta das Trevas"}]}
     ]}
   ]},
   {n:"Avari", m:"Os Relutantes: recusaram a viagem", tag:"Moriquendi"}
 ]}
]}
];
