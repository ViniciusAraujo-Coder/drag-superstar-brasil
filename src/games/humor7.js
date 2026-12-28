// Drag Superstar Brasil 4.3 · humor7.js
// ================= HUMOR E ATUAÇÃO (frente 15.4 + 15.6) =================
// 1. GAMES.comedia7: a jogadora MONTA o número (tema, persona, tipo de humor, estrutura, setup,
//    punchline, ritmo, adereço, plano de improviso e fechamento) num roteiro que se escreve na hora,
//    e depois ENTREGA no palco: fala no respiro da risada (sem pisar nela), segura a pausa antes da
//    punchline e responde a um imprevisto da plateia. Variantes com chave própria (o plano da temporada
//    não repete chave): comedia7 (imitações), roast7, veneno7, comercial7, cozinha7, marca7.
// 2. GAMES.cena7 / terror7: escolha papel e objetivo, atue 3 cenas (emoção + intensidade segurando),
//    com reviravolta e imprevisto (a colega esquece a fala / o zumbi persegue de verdade).
// Contrato: done(p) com p 0–100. Detalhe da nota em S.mx7 = {k, v, p, notas, fit, razoes}.

const h7Sh = (L) => L.map((x) => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
const h7Cl = (x, a, b) => Math.max(a, Math.min(b, x));
const h7Esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const h7St = (k) => (Q[S.me] && Q[S.me].s && Q[S.me].s[k]) || 50;
const h7Sk = (k) => Math.max(-1, Math.min(1.1, (h7St(k) - 50) / 50 + (typeof pr35 == "function" ? pr35() : 0))); // 35.0: o ensaio entra aqui
const h7First = (i) => (Q[i] ? Q[i].n.split(" ")[0] : "ela");

// ---------- peças ----------
const H7H = {
  iro: { ic: "🧊", n: "Ironia seca" },
  abs: { ic: "🌀", n: "Absurdo" },
  aci: { ic: "🌶️", n: "Ácido" },
  aut: { ic: "🪞", n: "Autodeboche" },
  fis: { ic: "🤸", n: "Pastelão" },
};
const H7E = {
  quebra: { ic: "🔀", n: "Quebra de expectativa", h: ["iro", "abs"] },
  exagero: { ic: "📈", n: "Exagero crescente", h: ["abs", "fis"] },
  regra3: { ic: "3️⃣", n: "Regra de três", h: ["iro", "aci"] },
  confissao: { ic: "🤫", n: "Confissão", h: ["aut", "aci"] },
  anti: { ic: "🫥", n: "Anticlímax", h: ["iro", "aut"] },
};
// persona: h humor que combina · x humor que briga · st atributo que ela exige · imp improviso natural
const H7P = [
  { id: "seria", ic: "😐", n: "A Impassível", d: "cara de paisagem", h: ["iro", "abs"], x: ["fis"], st: "atu", imp: ["ignora"], intro: "Boa noite. Eu vou contar uma coisa muito engraçada. Podem se preparar." },
  { id: "barra", ic: "📢", n: "A Barraqueira", d: "fala alto, vai pra cima", h: ["aci", "fis"], x: ["anti"], st: "hum", imp: ["devolve", "palco"], intro: "Ô, gente! Chega mais, que hoje tem babado e eu trouxe a prova!" },
  { id: "fofa", ic: "🧸", n: "A Fofa Desastrada", d: "nervosa e adorável", h: ["aut", "fis"], x: ["aci"], st: "hum", imp: ["abraca", "palco"], intro: "Oi, gente… tô nervosa. Se eu cair, riam junto, tá?" },
  { id: "doutora", ic: "🧐", n: "A Doutora em Fofoca", d: "pesquisa tudo, com método", h: ["iro", "aci"], x: ["fis"], st: "atu", imp: ["ignora"], intro: "Senhoras e senhores, eu fiz uma pesquisa séria sobre o assunto. Anotem." },
  { id: "diva", ic: "💅", n: "A Diva Ofendida", d: "ninguém está à altura", h: ["aci", "iro"], x: ["aut"], st: "mix", imp: ["devolve"], intro: "Eu não ia vir hoje, mas o público merece. Podem agradecer." },
  { id: "deli", ic: "🪐", n: "A Delirante", d: "vive em outro planeta", h: ["abs", "fis"], x: ["regra3"], st: "hum", imp: ["abraca"], intro: "Acabei de chegar de Saturno e lá só se fala de uma coisa:" },
];
// ritmo/entrega: band = onde soltar a pausa (0–1) · dec = quanto a risada dura · sk = atributo que alarga o tempo
const H7R = [
  { id: "metra", ic: "⚡", n: "Metralhadora", d: "rápido, sem respirar", h: ["aci", "fis", "regra3"], band: [0.2, 0.4], dec: 0.75, sk: "hum" },
  { id: "pausa", ic: "🕰️", n: "Pausa dramática", d: "o silêncio é a piada", h: ["iro", "anti", "quebra"], band: [0.62, 0.82], dec: 1.15, sk: "atu" },
  { id: "cresc", ic: "📶", n: "Crescendo", d: "sobe o tom até explodir", h: ["abs", "exagero"], band: [0.45, 0.65], dec: 1, sk: "hum" },
  { id: "papo", ic: "☕", n: "Papo de amiga", d: "intimista, como confidência", h: ["aut", "confissao"], band: [0.35, 0.6], dec: 1.05, sk: "atu" },
];
const H7I = [
  { id: "devolve", ic: "🔁", n: "Devolver na hora", d: "resposta afiada", st: "hum" },
  { id: "ignora", ic: "🧊", n: "Ignorar com classe", d: "a pausa humilha", st: "atu" },
  { id: "abraca", ic: "🤗", n: "Abraçar o imprevisto", d: "vira parte do número", st: "hum" },
  { id: "palco", ic: "🎤", n: "Chamar pro palco", d: "a plateia vira cena", st: "hum" },
];
const H7A = [
  { id: "leque", ic: "🪭", n: "Leque estalando", h: ["aci", "iro", "diva"] },
  { id: "peruca", ic: "💇", n: "Peruca reserva", h: ["fis", "fofa", "barra"] },
  { id: "pato", ic: "🦆", n: "Pato de borracha", h: ["abs", "deli"] },
  { id: "oculos", ic: "🤓", n: "Óculos de leitura", h: ["iro", "doutora", "regra3"] },
  { id: "lenco", ic: "🤧", n: "Lenço de choro", h: ["aut", "fofa", "confissao"] },
  { id: "plaquinha", ic: "🪧", n: "Plaquinha 'RIAM'", h: ["seria", "anti"] },
];
const H7F = [
  { id: "callback", ic: "🔁", n: "Callback", d: "volta à piada", h: ["regra3", "anti", "quebra"] },
  { id: "bordao", ic: "💬", n: "Meu bordão", d: "a sua frase", h: ["diva", "barra", "aci"] },
  { id: "saida", ic: "💃", n: "Saída triunfal", d: "sai de cena girando", h: ["fis", "exagero"] },
  { id: "aplauso", ic: "👏", n: "Aplauso pra mim", d: "eu mesma aplaudo", h: ["aut", "fofa"] },
  { id: "moral", ic: "📜", n: "Moral da história", d: "lição falsa", h: ["iro", "doutora", "seria"] },
];
const H7FLAT = ["…e é isso. Era só isso mesmo.", "…mas isso é assunto pra outro dia.", "…e eu achei muito interessante, sinceramente.", "…e aí ela foi embora. Fim."];

// ---------- o corpus ----------
// setup: e estrutura · t texto · p [[humor, punchline], [humor, punchline]] (1ª segura, 2ª ousada)
const H7V = {
  imita: {
    n: "Show de Imitações", ic: "🎭", ttl: "SHOW DE IMITAÇÕES", ask: "Quem você vai imitar?",
    hw: { iro: 0.9, abs: 1, aci: 0.7, aut: 0.85, fis: 0.9 },
    prop: { id: "tema", ic: "📺", n: "Microfone de auditório", h: ["barra", "diva"] },
    temas: [
      { id: "vidente", ic: "🔮", n: "A vidente da madrugada", fit: 1, cb: "E se a ligação cair… a culpa é da conta de luz. Eu já sabia.",
        s: [
          { id: "vid1", e: "quebra", t: "Liguei pra Madame Zuleica Astral às três da manhã. Ela atendeu antes de tocar.", p: [["abs", "Disse que já sabia que eu ia ligar… e que eu tô devendo a consulta da semana que vem."], ["iro", "Previu o meu futuro em dez segundos. O dela não previu: cortaram a luz no meio da ligação."]] },
          { id: "vid2", e: "regra3", t: "Toda vidente de TV tem três coisas: bola de cristal, turbante e um número 0800.", p: [["iro", "A bola é de vidro, o turbante é toalha e o 0800 é o único que funciona."], ["aci", "A minha só tem duas: o turbante e a cara de pau. A bola ela penhorou pra pagar o 0800."]] },
        ] },
      { id: "coach", ic: "📣", n: "O coach Vitório Vencedor", fit: 0.9, cb: "Gratidão, despertador. Onde quer que você esteja.",
        s: [
          { id: "coa1", e: "exagero", t: "O coach Vitório Vencedor acorda às quatro da manhã pra agradecer o despertador.", p: [["abs", "Às quatro e cinco ele já correu dez quilômetros, meditou e vendeu um curso pro padeiro."], ["fis", "Às quatro e dez o despertador pediu demissão: disse que não aguentava tanta gratidão."]] },
          { id: "coa2", e: "confissao", t: "Eu fiz o curso dele: 'Destrave sua mente em sete dias'.", p: [["aut", "Tô no dia quarenta. A mente destravou, mas o cartão de crédito travou."], ["iro", "Funcionou: no sétimo dia eu destravei… e pedi o reembolso."]] },
        ] },
      { id: "tempo", ic: "🌦️", n: "A moça da previsão do tempo", fit: 1, cb: "E amanhã? Sol em Portugal. Leva o guarda-chuva.",
        s: [
          { id: "tem1", e: "anti", t: "Boa noite, Brasil! A previsão pra amanhã é de muito sol, quarenta graus e céu azul…", p: [["iro", "…em Portugal. Aqui, leva o guarda-chuva."], ["abs", "…com pancadas isoladas de glitter na região da Werk Room. Protejam as perucas."]] },
          { id: "tem2", e: "exagero", t: "No mapa do tempo eu aponto pro Sul, pro Norte, pro Nordeste…", p: [["fis", "…e quando vê eu tô dançando axé na frente do mapa e ninguém sabe se vai chover."], ["abs", "…o mapa é tão grande que eu precisei de GPS pra voltar pro estúdio."]] },
        ] },
    ],
  },
  comercial: {
    n: "Comercial de TV", ic: "🧴", ttl: "PERFUME GLITTER Nº 5", ask: "Qual é o ângulo do comercial?",
    hw: { abs: 1, iro: 0.9, fis: 0.85, aut: 0.8, aci: 0.6 },
    prop: { id: "tema", ic: "🧴", n: "Frasco gigante", h: ["abs", "exagero"] },
    temas: [
      { id: "luxo", ic: "🥖", n: "Luxo francês", fit: 1, cb: "Glitter Nº 5: o cheiro de Paris, direto de Nova Iguaçu.",
        s: [
          { id: "lux1", e: "anti", t: "Glitter Nº 5. Feito em Paris, com rosas colhidas ao amanhecer por monges em silêncio…", p: [["iro", "…e engarrafado em Nova Iguaçu, porque o frete tava caro."], ["abs", "…os monges não falam até hoje. É que o glitter grudou na boca."]] },
          { id: "lux2", e: "exagero", t: "Uma borrifada e você brilha. Duas, você ofusca. Três…", p: [["abs", "…o avião pousa achando que você é a pista."], ["fis", "…você escorrega no próprio glitter e brilha deitada mesmo."]] },
        ] },
      { id: "depo", ic: "🙋", n: "Depoimento de cliente", fit: 0.9, cb: "Glitter Nº 5. Meu ex sente de longe. E atravessa a rua.",
        s: [
          { id: "dep1", e: "confissao", t: "Antes do Glitter Nº 5, eu era uma pessoa apagada.", p: [["aut", "Hoje eu continuo apagada, mas a minha sombra brilha."], ["iro", "Hoje o meu ex me reconhece de longe. Pelo cheiro. E atravessa a rua."]] },
          { id: "dep2", e: "regra3", t: "O Glitter Nº 5 resolveu três problemas da minha vida: autoestima, vida amorosa…", p: [["aci", "…e a minha vizinha, que agora espirra toda vez que eu passo."], ["abs", "…e o apagão do bairro: agora a rua é iluminada por mim."]] },
        ] },
      { id: "info", ic: "📞", n: "Infomercial da madrugada", fit: 1, cb: "Ligue já! Mas não pra mim: eu tô dormindo.",
        s: [
          { id: "inf1", e: "exagero", t: "Mas espera! Ligando agora, você não leva um, não leva dois…", p: [["abs", "…você leva um caminhão de Glitter Nº 5. Estacionar é problema seu."], ["fis", "…você leva tantos que vai precisar de um segundo pescoço pra borrifar."]] },
          { id: "inf2", e: "quebra", t: "O Glitter Nº 5 foi testado em laboratório.", p: [["iro", "O laboratório tá interditado até hoje. Mas brilhando muito."], ["abs", "Os cientistas aprovaram. Agora eles só trabalham de salto."]] },
        ] },
    ],
  },
  cozinha: {
    n: "Cozinha da Diva", ic: "🍳", ttl: "MASTERDRAG", ask: "O que vai pro fogão?",
    hw: { fis: 1, aut: 0.95, abs: 0.9, iro: 0.8, aci: 0.6 },
    prop: { id: "tema", ic: "🥄", n: "Colher de pau com strass", h: ["fis", "fofa"] },
    temas: [
      { id: "feijo", ic: "🍲", n: "Feijoada de gala", fit: 1, cb: "Feijoada de gala: o feijão vem de vestido longo.",
        s: [
          { id: "fei1", e: "regra3", t: "Pra uma feijoada de gala você precisa de três coisas: feijão preto, paciência e…", p: [["iro", "…uma cinta bem apertada, porque depois do prato nada fecha."], ["abs", "…um pé de porco com a pedicure em dia. Aqui é gala, meu bem."]] },
          { id: "fei2", e: "confissao", t: "Vou confessar uma coisa: eu nunca cozinhei na vida.", p: [["aut", "Lá em casa o fogão é decorativo: eu guardo as perucas no forno."], ["fis", "Por isso o extintor tá ali do lado. De salto e tudo."]] },
        ] },
      { id: "briga", ic: "🍫", n: "Brigadeiro gourmet", fit: 0.9, cb: "Brigadeiro gourmet: quanto mais caro, mais gourmet.",
        s: [
          { id: "bri1", e: "quebra", t: "O segredo do brigadeiro gourmet é a paciência.", p: [["iro", "E o preço: quanto mais caro, mais gourmet ele fica."], ["abs", "Mexi quarenta minutos sem parar. Ele virou pó compacto e eu passei no rosto."]] },
          { id: "bri2", e: "exagero", t: "Eu bato a massa com tanta vontade que…", p: [["fis", "…o granulado voa e cai no rosto da jurada como blush."], ["abs", "…a batedeira pediu uma música mais lenta."]] },
        ] },
      { id: "miojo", ic: "🍜", n: "Miojo à la diva", fit: 0.8, cb: "E lembrem: três minutos. Nem um a mais. Eu sou profissional.",
        s: [
          { id: "mio1", e: "anti", t: "Hoje eu preparo um prato que exige técnica, sensibilidade e anos de gastronomia…", p: [["iro", "…miojo. Mas com água filtrada."], ["aut", "…por isso eu trouxe miojo. Eu conheço os meus limites."]] },
          { id: "mio2", e: "regra3", t: "Três minutos pro miojo, três pro tempero e três…", p: [["abs", "…pra tirar o glitter que caiu na panela. Agora é miojo de festa."], ["aci", "…pra jurada parar de me olhar desse jeito."]] },
        ] },
    ],
  },
  marca: {
    n: "Lance sua Marca", ic: "💋", ttl: "DRAG COSMÉTICOS", ask: "Qual produto você lança?",
    hw: { iro: 1, abs: 0.95, aut: 0.85, fis: 0.75, aci: 0.7 },
    prop: { id: "tema", ic: "🪞", n: "Espelho de mão", h: ["diva", "iro"] },
    temas: [
      { id: "batom", ic: "💋", n: "Batom à prova de beijo", fit: 1, cb: "Batom à prova de beijo: o amor acaba, a cor não.",
        s: [
          { id: "bat1", e: "quebra", t: "O nosso batom dura vinte e quatro horas.", p: [["iro", "O namoro é que não dura: ninguém consegue tirar ele da boca."], ["abs", "Testamos num beijo de novela: as atrizes tão grudadas até hoje, no capítulo trezentos."]] },
          { id: "bat2", e: "exagero", t: "A cor é tão forte que…", p: [["fis", "…quando eu sorrio, o trânsito para achando que é sinal vermelho."], ["abs", "…o batom chega na festa dez minutos antes de mim."]] },
        ] },
      { id: "base", ic: "🎭", n: "Base Camuflagem Total", fit: 0.9, cb: "Camuflagem Total: se não me acharem, deu certo.",
        s: [
          { id: "bas1", e: "confissao", t: "Eu uso a Camuflagem Total todo dia.", p: [["aut", "Hoje minha mãe passou por mim no corredor e perguntou quem deixou aquela parede ali."], ["abs", "Funciona tão bem que eu passei no queixo e tô procurando ele até agora."]] },
          { id: "bas2", e: "regra3", t: "Cobre olheira, cobre espinha, cobre…", p: [["aci", "…cobre até dívida: o gerente do banco passou e não me reconheceu."], ["iro", "…cobre tudo, menos o preço. O preço aparece."]] },
        ] },
      { id: "cilio", ic: "🌬️", n: "Cílios Ventania", fit: 1, cb: "Cílios Ventania: pisque com responsabilidade.",
        s: [
          { id: "cil1", e: "exagero", t: "Os nossos cílios são tão longos que…", p: [["abs", "…cada piscada é um ventilador de teto."], ["fis", "…eu pisquei no aeroporto e decolei antes do avião."]] },
          { id: "cil2", e: "anti", t: "Cílios Ventania: desenvolvidos durante anos por cientistas, engenheiros e…", p: [["iro", "…uma tia que trabalha com vassoura."], ["aut", "…por mim, numa madrugada de insônia, com cola de isopor."]] },
        ] },
    ],
  },
};
// roast/veneno: duas piadas por estilo (persona) da queen, com o nome dela ({N} nome completo, {n} primeiro nome).
// Estilo sem piada própria: genéricas pelo ponto fraco dela (H7RG).
const H7RQ = {
  "Diva da Alta-Costura": [
    { e: "regra3", t: "A {N} tem três paixões: alta-costura, passarela…", p: [["iro", "…e o reflexo dela na vitrine da loja de alta-costura."], ["aci", "…a terceira ela ainda procura. Senso de humor não vende em ateliê."]] },
    { e: "quebra", t: "A {n} diz que cada ponto da costura dela tem uma história.", p: [["iro", "Pena que todas terminam com 'e aí a modelo não conseguiu sentar'."], ["abs", "O vestido de ontem tinha tanta história que virou novela das nove."]] },
  ],
  "Comediante Caliente": [
    { e: "quebra", t: "A {N} diz que é a mulher mais engraçada do Brasil.", p: [["iro", "E é verdade: nunca vi ninguém rir tanto das próprias piadas."], ["aci", "Comediante caliente mesmo: arde na hora e no dia seguinte ninguém quer lembrar."]] },
    { e: "exagero", t: "A {n} é tão apimentada que…", p: [["abs", "…o médico proibiu ela de mandar beijo: deu queimadura no camarim."], ["fis", "…quando ela sobe no palco, os bombeiros já deixam a mangueira ligada."]] },
  ],
  "Funk Pop Fenômeno": [
    { e: "regra3", t: "A {n} rebola, a {n} canta, a {n} desce até o chão…", p: [["aci", "…só não costura: aquele vestido foi colado com fita e fé."], ["abs", "…é tanto talento que o figurino pediu folga no meio da coreografia."]] },
    { e: "exagero", t: "A {N} dança tanto que…", p: [["fis", "…o piso do palco pediu adicional de insalubridade."], ["abs", "…já gastou três saltos, dois joelhos e um coreógrafo."]] },
  ],
  "Folclore Futurista": [
    { e: "quebra", t: "A {N} diz que o look dela vai do sertão ao espaço.", p: [["iro", "Com o peso daquele bordado, não sai nem do sertão: a nave não decola."], ["abs", "A agência espacial ligou: quer saber como ela levou uma sanfona pra órbita."]] },
    { e: "regra3", t: "A {n} borda de dia, borda de noite…", p: [["aci", "…e borda até a conversa: perguntei as horas, ganhei um relógio bordado e nenhuma resposta."], ["abs", "…dorme bordando. O travesseiro dela tem mais lantejoula que eu."]] },
  ],
  "Drama Queen Teatral": [
    { e: "exagero", t: "A {N} é tão dramática que…", p: [["abs", "…quando acaba o xampu, ela faz velório com coroa de flores."], ["iro", "…chorou no Confessionário, agradeceu o público e pediu bis. Era o banheiro."]] },
    { e: "anti", t: "Ontem a {n} entrou gritando: 'Eu tenho uma notícia que vai mudar tudo!'", p: [["iro", "Era que a máquina de café voltou a funcionar."], ["aci", "A notícia era que ela ia gritar de novo mais tarde. E gritou."]] },
  ],
  "Pop Y2K": [
    { e: "quebra", t: "A {N} vive no ano 2000.", p: [["iro", "Até o humor dela ainda tá carregando na internet discada."], ["abs", "Tá esperando o bug do milênio pra começar o show."]] },
    { e: "regra3", t: "A {n} tem brilho, tem néon, tem pochete holográfica…", p: [["aci", "…só não tem bateria: às dez da noite ela pisca e desliga."], ["abs", "…e um celular de flip que ela abre só pra fazer barulho."]] },
  ],
  "Realeza Camp": [
    { e: "exagero", t: "A {N} é tão realeza que…", p: [["abs", "…o miojo dela vem numa bandeja de prata, com mordomo imaginário."], ["iro", "…chama o carro de aplicativo de 'carruagem' e dá uma estrela se o motorista não fizer reverência."]] },
    { e: "confissao", t: "A {n} jura que tem sangue azul.", p: [["iro", "Faz sentido: o lamê dela tem a idade das pirâmides."], ["aci", "Azul mesmo, de tanto prender a respiração pra fechar o espartilho."]] },
  ],
  "Carnaval Maximalista": [
    { e: "regra3", t: "No look da {n} tem pena, tem paetê, tem fruta…", p: [["abs", "…tem tanta coisa que acharam um papagaio morando no costeiro."], ["aci", "…só não tem atuação: na novela ela chorou glitter e o diretor pediu lágrima."]] },
    { e: "exagero", t: "A {N} é tão maximalista que…", p: [["abs", "…quando ela entra no elevador, o elevador vira carro alegórico."], ["fis", "…pra passar na porta da Werk Room ela precisa de manobrista."]] },
  ],
  "Terror Gótico": [
    { e: "quebra", t: "A {N} é a rainha do terror.", p: [["iro", "Principalmente na prova de comédia: o silêncio dela dá medo."], ["abs", "Ela dorme num caixão. De veludo. Com entrada USB."]] },
    { e: "anti", t: "Perguntei qual era o maior medo da {n}. Ela me olhou no fundo dos olhos e disse…", p: [["iro", "…'luz natural'."], ["aut", "…'eu mesma, sem maquiagem'. E eu concordei."]] },
  ],
  "Improviso Imprevisível": [
    { e: "quebra", t: "A {N} improvisa tudo.", p: [["aci", "Inclusive o vestido: a barra é grampeada e o forro é saco de pão."], ["abs", "Ontem improvisou tanto que esqueceu que era ela e foi embora com a peruca de outra."]] },
    { e: "exagero", t: "A {n} é tão imprevisível que…", p: [["abs", "…nem a previsão do tempo arrisca dizer como ela chega."], ["fis", "…começou um lip sync e terminou numa aula de zumba."]] },
  ],
  "Rainha da Dublagem": [
    { e: "quebra", t: "A {N} dubla qualquer música.", p: [["iro", "Pena que ninguém dubla por ela quando o microfone abre."], ["abs", "Dublou tão bem que a cantora original pediu a voz de volta."]] },
    { e: "exagero", t: "A {n} mexe tanto a boca no lip sync que…", p: [["fis", "…a peruca acompanha o refrão sozinha."], ["abs", "…o dentista dela cobra por música."]] },
  ],
  "Glamour Anos 80": [
    { e: "regra3", t: "A {N} tem ombreira, tem laquê, tem pochete…", p: [["aci", "…e a mesma piada de 1987, que ela conta até hoje."], ["abs", "…tem tanto laquê que a camada de ozônio manda lembranças."]] },
    { e: "quebra", t: "A {n} diz que nunca saiu de moda.", p: [["iro", "Claro: pra sair, primeiro tem que ter entrado."], ["abs", "Ela só não sabe que o walkman acabou a pilha em 1994."]] },
  ],
  "Drag Pop Brasileira": [
    { e: "exagero", t: "A {N} é tão pop que…", p: [["abs", "…a mãe dela só fala com ela por refrão."], ["fis", "…se você aperta o braço dela, toca o hit do verão."]] },
  ],
  "Rainha do Forró": [
    { e: "quebra", t: "A {N} diz que dança forró colada com qualquer uma.", p: [["iro", "Qualquer uma mesmo: semana passada foi com a cortina do palco."], ["fis", "Dançou tão colado que saiu do baile com a sanfona grudada no vestido."]] },
  ],
  "Cabaré Retrô": [
    { e: "anti", t: "A {N} prometeu um número de cabaré inesquecível, com luzes, plumas e…", p: [["iro", "…a gente lembra mesmo: foi a vez que a pluma entrou no nariz da jurada."], ["aut", "…e um intervalo de vinte minutos pra ela respirar."]] },
  ],
  "Moda Sustentável": [
    { e: "regra3", t: "O look da {n} é reciclado, reutilizado…", p: [["aci", "…e repetido: é o mesmo desde o primeiro episódio."], ["abs", "…e compostável: se chover, vira horta."]] },
  ],
  "Vilã de Novela": [
    { e: "confissao", t: "A {N} diz que nasceu pra ser vilã.", p: [["iro", "E nasceu mesmo: deu um tapa na parteira e saiu de óculos escuros."], ["aci", "Pena que a vilania dela dura até a primeira crítica. Depois é choro."]] },
  ],
  "Cantora de Churrascaria Chique": [
    { e: "quebra", t: "A {N} canta em churrascaria chique.", p: [["iro", "Chique o suficiente pra ninguém parar de comer quando ela começa."], ["abs", "Canta tão alto que a picanha passa no ponto sozinha."]] },
  ],
};
H7RQ["Pop Y2K Futurista"] = H7RQ["Pop Y2K"];
// genéricas pelo ponto fraco da queen ({n} = primeiro nome)
const H7RG = {
  hum: { e: "quebra", t: "A {n} veio pra prova de comédia com muita coragem.", p: [["iro", "Coragem ela tem. A piada é que ainda não chegou: tá presa no trânsito."], ["abs", "Contrataram a {n} pra animar uma festa infantil. As crianças saíram pagando boleto."]] },
  cos: { e: "regra3", t: "A {n} costurou o próprio look: linha, agulha…", p: [["aci", "…e muita fé, porque tem alfinete segurando alfinete."], ["abs", "…e o vestido tem tanto remendo que pediu aposentadoria."]] },
  dan: { e: "quebra", t: "A {n} diz que dança desde criança.", p: [["iro", "E dá pra ver: os passos ainda são os mesmos."], ["fis", "Quando ela gira, o coreógrafo se benze e a plateia segura a bolsa."]] },
  atu: { e: "anti", t: "Na cena de novela, a {n} tentou chorar com toda a força…", p: [["iro", "…e chorou mesmo. Quando assistiu à própria cena."], ["abs", "…saiu uma lágrima só, e ela já mandou emoldurar."]] },
  pas: { e: "exagero", t: "A {n} desfila como se a passarela fosse dela.", p: [["aci", "E é: ninguém mais quer pisar onde ela tropeçou."], ["fis", "Anda tão firme que o salto pediu medida protetiva."]] },
  lip: { e: "quebra", t: "No lip sync, a {n} se entrega de corpo e alma.", p: [["iro", "Só a boca que não foi avisada: chega três segundos depois da música."], ["abs", "Dublou tão fora do tempo que a música pediu pra recomeçar."]] },
};
// autodeboche pelo seu ponto fraco
const H7SELF = {
  hum: { e: "confissao", t: "Me disseram que eu precisava ser mais engraçada.", p: [["aut", "Então eu vim vestida de mim mesma. Pronto, já riram."], ["iro", "Fiz curso, li livro, assisti tutorial. Agora eu sou sem graça com diploma."]] },
  cos: { e: "confissao", t: "Esse look? Eu mesma costurei.", p: [["aut", "Por isso eu tô parada: se eu me mexer, vira três peças e um boletim de ocorrência."], ["fis", "Se cair alguma coisa no palco, finjam que é coreografia."]] },
  dan: { e: "confissao", t: "Eu ensaiei a coreografia a semana inteira.", p: [["aut", "Agora eu danço igualzinho a um guarda-chuva abrindo no vento."], ["fis", "O resultado: dois tornozelos torcidos e um coreógrafo em terapia."]] },
  atu: { e: "anti", t: "Na prova de atuação eu chorei de verdade, gente. Lágrima real…", p: [["aut", "…era a minha nota."], ["iro", "…a diretora chorou junto. De desespero."]] },
  pas: { e: "confissao", t: "Na passarela, eu sou um furacão.", p: [["aut", "Destruo tudo e ninguém sabe pra que lado eu vou."], ["fis", "Ontem eu girei tão forte que a peruca chegou no júri antes de mim."]] },
  lip: { e: "confissao", t: "O meu lip sync é muito intenso.", p: [["aut", "Tão intenso que a música pede pra parar."], ["abs", "Eu dublo tão bem que a cantora original me ligou pedindo a voz de volta."]] },
};
// interrupções da plateia: respostas por estilo e a genial (desbloqueia com Humor alto)
const H7HK = [
  { t: "Ô, cadê a graça?!", r: { devolve: "Tá sentada na sua cadeira, querida. Levanta que eu acho.", ignora: "(ajeita a peruca, espera em silêncio) …Como eu ia dizendo.", abraca: "A graça foi no banheiro, volta já. Enquanto isso, sigo sozinha!", palco: "Sobe aqui e me ajuda a procurar!" }, g: "A graça? Você pagou ingresso pra me ver de graça. Isso sim é piada." },
  { t: "Eu vi essa piada no grupo da família!", r: { devolve: "Que bom que sua família tem bom gosto. Pulou só uma geração.", ignora: "(pausa) …Então não conta o final pra ninguém.", abraca: "Fui eu que mandei! Tia Lurdes, beijo!", palco: "Vem cá contar o final então, eu espero." }, g: "Ah, então foi você que encaminhou com URGENTE em maiúsculas!" },
  { t: "📱 (um celular toca alto na plateia)", r: { devolve: "Atende, deve ser o seu senso de humor pedindo pra voltar.", ignora: "(encara a plateia, imóvel) …Pode atender. Eu espero. Nós esperamos.", abraca: "Se for a minha mãe, diz que eu tô arrasando!", palco: "Traz aqui que eu atendo no viva-voz!" }, g: "Pode atender: é a Madame Lantejoula avisando que eu já ganhei." },
  { t: "💡 (o holofote apaga do nada)", r: { devolve: "Até o holofote ficou com vergonha do look da primeira fila.", ignora: "(no escuro) Continuo. Brilho próprio, querida.", abraca: "Finalmente o clima romântico que eu pedi na produção!", palco: "Acendam os celulares! Isso! Agora é show de rock!" }, g: "Apagou? Normal. Quando eu brilho, a concorrência corta a luz." },
];
// combos-bomba (surpresas que matam) e flops engraçados
const H7BOMB = [
  { n: "Cara de paisagem", t: "Piada sem graça + Impassível + Pausa: o silêncio virou a piada", ok: (c) => c.pq == "flat" && c.per.id == "seria" && c.rit.id == "pausa" },
  { n: "Delírio total", t: "Absurdo + Exagero + Pato de borracha", ok: (c) => c.hum == "abs" && c.est == "exagero" && c.pro.id == "pato" },
  { n: "Barraco de ouro", t: "Ácido + Barraqueira + Metralhadora", ok: (c) => c.hum == "aci" && c.per.id == "barra" && c.rit.id == "metra" },
  { n: "Fofura fatal", t: "Autodeboche + Fofa + Aplauso pra mim", ok: (c) => c.hum == "aut" && c.per.id == "fofa" && c.fec.id == "aplauso" },
  { n: "Roast com carinho", t: "Autodeboche num roast: a plateia se derreteu", ok: (c) => (c.v == "roast" || c.v == "veneno") && c.tema.id == "eu" && c.hum == "aut" },
  { n: "Método científico", t: "Doutora + Regra de três + Óculos", ok: (c) => c.per.id == "doutora" && c.est == "regra3" && c.pro.id == "oculos" },
];

// ---------- montagem do número para cada variante ----------
function h7Temas(v) {
  if (v != "roast" && v != "veneno") return h7Sh(H7V[v].temas).slice(0, 3);
  const oth = h7Sh(S.qs.filter((i) => i != S.me && Q[i])),
    weak = (s) => Object.keys(s).sort((a, b) => s[a] - s[b])[0],
    L = oth.slice(0, 2).map((i) => {
      const nm = h7First(i),
        raw = (H7RQ[Q[i].p] || []).concat([H7RG[weak(Q[i].s)], H7RG[Object.keys(Q[i].s).sort((a, b) => Q[i].s[a] - Q[i].s[b])[1]]]).slice(0, 2),
        sub = (x) => x.replace(/\{N\}/g, Q[i].n).replace(/\{n\}/g, nm);
      return { id: "q" + i, qi: i, ic: Q[i].e || "👑", n: Q[i].n, fit: 1, cb: `Mas eu te amo, ${nm}. De longe, mas amo.`, s: raw.map((x, k) => ({ id: "r" + i + "_" + k, e: x.e, t: sub(x.t), p: x.p.map(([h, t]) => [h, sub(t)]) })) };
    });
  const w = weak(Q[S.me].s),
    me = H7SELF[w] || H7SELF.hum;
  L.push({ id: "eu", ic: "🪞", n: "Eu mesma (autodeboche)", fit: 0.85, cb: "E se alguém tiver uma crítica… eu já fiz todas.", s: [{ id: "eu_" + w, e: me.e, t: me.t, p: me.p }] });
  return L;
}
// 17.4 · tutoriais da segunda parte (aparecem na primeira vez; o jogo para enquanto estão abertos)
const H7TUT = {
  palco: [
    { ic: "🎤", t: "Hora do palco!", d: ["Agora você apresenta o número que montou no roteiro.", "Cada fala sai quando você aperta <b>🎤</b> (ou a tecla <b>E</b>)."] },
    { ic: "🤣", t: "Leia a plateia", v: `<div class=tut-fila><span><i>🤣🤣🤣</i><small>ainda gargalhando<br>❌ espere</small></span><b>→</b><span class=ok><i>😄😄😄</i><small>parou de gargalhar<br>✅ FALE AGORA</small></span><b>→</b><span><i>😒🥱</i><small>esfriou<br>❌ demorou</small></span></div>`, d: ["Depois de cada fala a plateia ri. Falar com todo mundo 🤣 é <b>pisar na risada</b>.", "Espere os rostos virarem <b>😄</b> e aperte 🎤. Se demorar, a plateia esfria (😒 🥱)."] },
  ],
  anel: [
    { ic: "💥", t: "A pausa da piada final", v: `<svg viewBox="-60 -60 120 120" class=tut-anel><circle r=22 fill=none stroke="#ffd24a88" stroke-width=9 /><circle r=50 fill=none stroke="#fff" stroke-width=3><animate attributeName=r values="52;10" dur="2.6s" repeatCount=indefinite /><animate attributeName=stroke values="#fff;#fff;#3ddc97;#3ddc97;#fff" keyTimes="0;0.55;0.6;0.75;0.8" dur="2.6s" repeatCount=indefinite /></circle><text y=9 text-anchor=middle font-size=24>💥</text></svg>`, d: ["Antes da piada final vem uma pausa de suspense.", "O anel branco fecha sozinho. Aperte <b>🎤</b> (ou <b>E</b>) quando ele estiver <b>em cima do anel dourado</b>: ele fica verde.", "Cedo demais atropela a piada; tarde demais a plateia perde o fio."] },
  ],
  inter: [{ ic: "🗣️", t: "Interrupção!", d: ["Alguém da plateia gritou no meio do número.", "Escolha uma resposta antes da barrinha de tempo acabar.", "A resposta que você preparou no roteiro aparece destacada."] }],
  emo: [{ ic: "🎭", t: "Gravando a cena", d: ["A colega diz uma fala. Você responde com uma <b>emoção</b>.", "Escolha a emoção que combina com o que ela disse e com a sua personagem.", "Emoções com 🔒 pedem mais talento. A barrinha embaixo é o tempo."] }],
  int: [{ ic: "🤯", t: "Agora, a intensidade", v: `<div class=tut-fila><span><i>🤫</i><small>Contida<br>segredo, medo calado</small></span><span><i>😤</i><small>Firme<br>discussão, tensão</small></span><span><i>🤯</i><small>Explosiva<br>grito, desespero</small></span></div>`, d: ["Leia de novo a fala da colega: ela pede uma resposta contida, firme ou explosiva?", "Acertou = <b>na medida</b>. Errou por um nível = perde um pouco. Contida ↔ explosiva = <b>canastrona</b>."] }],
  fuga: [{ ic: "🧟", t: "Fuja do zumbi!", d: ["Corra até a marca <b>✚</b> no chão antes do zumbi te pegar.", "Use as <b>setas</b> (← ↑ ↓ →) ou clique no lugar para onde quer correr."] }],
};
function h7Coach(g, k) {
  if (typeof ed21Coach != "function" || !H7TUT[k]) return;
  g.coach = 1;
  ed21Coach("h7" + k, H7TUT[k], () => (g.coach = 0));
}
const H7KEYS = { comedia7: "imita", roast7: "roast", veneno7: "veneno", comercial7: "comercial", cozinha7: "cozinha", marca7: "marca" };
const H7VX = {
  roast: { n: "Roast ao Vivo", ic: "🔥", ttl: "ROAST DA WERK ROOM", ask: "Quem vai pra fogueira?", hw: { aci: 1, iro: 0.95, abs: 0.75, aut: 0.65, fis: 0.6 }, prop: { id: "tema", ic: "🪑", n: "Trono do roast", h: ["diva", "aci"] } },
  veneno: { n: "Veneno na Língua", ic: "🐍", ttl: "O VENENO ESTÁ SERVIDO", ask: "Quem você vai ler?", hw: { aci: 1, iro: 1, abs: 0.6, aut: 0.55, fis: 0.4 }, prop: { id: "tema", ic: "📖", n: "Óculos de ler a colega", h: ["iro", "doutora"] } },
};

// ---------- 1. GAMES.comedia7 ----------
const H7 = { el: null, g: null, k: {} };
// segurar E/espaço/Enter: o teclado do jogo não guarda essas teclas quando o jogo consome o aperto
{
  const HK = ["e", " ", "enter"];
  document.addEventListener("keydown", (e) => HK.includes((e.key || "").toLowerCase()) && (H7.k[(e.key || "").toLowerCase()] = 1), true);
  document.addEventListener("keyup", (e) => delete H7.k[(e.key || "").toLowerCase()], true);
  window.addEventListener("blur", () => (H7.k = {}));
  window.addEventListener("pointerup", () => H7.g && (H7.g.ptr = 0), true);
}
const h7Held = (g) => !!(g.ptr || H7.k.e || H7.k[" "] || H7.k.enter);
function h7Close() {
  if (H7.el) H7.el.remove();
  H7.el = H7.g = null;
}
function h7Root(g, cls) {
  let el = H7.el;
  const gEl = document.getElementById("game");
  if (!el || !document.body.contains(el)) {
    el = document.createElement("div");
    el.id = "h7";
    (gEl || document.body).appendChild(el);
    el.addEventListener("mousedown", (ev) => ev.target.closest && ev.target.closest("button") && ev.preventDefault());
    H7.el = el;
  }
  H7.g = g;
  el.className = "h7 " + cls;
  return el;
}

function gComedia7(o, cb) {
  o = o || {};
  const v = o.v || H7KEYS[GFX && GFX.k] || "imita",
    VV = H7V[v] || Object.assign({}, H7VX[v] || H7VX.roast),
    mini = !o.maxi,
    TD = mini ? 14 : 18, // segundos por escolha (8.0: menos escolhas, mais tempo para pensar em cada uma)
    me = qE(S.me, { x: 160, y: 134, dir: 0, fixed: 1, tag: 1 }),
    g = { tt: -3, title: "", ph: "pre", st: 0, sel: 0, td: TD, c: { v }, ex: { q: [], A: [] }, fb: "", fbc: "#fff", fbt: 0 };
  const carisma = (h7St("hum") + h7St("pas")) / 200; // 0–1
  const mem = (S.h7 = S.h7 || { u: [], c: [], per: [] });
  // ---- as etapas: [chave, título, opções()] ----
  const temas = h7Temas(v);
  const per4 = (() => {
    const best = h7St("hum") >= h7St("atu") ? "hum" : "atu",
      L = h7Sh(H7P);
    const a = L.find((p) => p.st == best),
      rest = L.filter((p) => p != a);
    return h7Sh([a].concat(rest.slice(0, 3)));
  })();
  const hum3 = () => {
    const pk = g.c.tema,
      fromSetups = pk ? [].concat(...pk.s.map((s) => s.p.map((x) => x[0]))) : [];
    const L = [...new Set(fromSetups)];
    for (const k of h7Sh(Object.keys(H7H))) if (L.length < 4 && !L.includes(k)) L.push(k);
    return h7Sh(L.slice(0, 4));
  };
  // 8.0 · roteiro em 5 peças (4 na mini): cada escolha é uma peça da história e o conjunto é avaliado.
  // O humor sai da punchline e a estrutura sai do setup; ritmo, adereço e improviso saem da história pronta.
  const STEPS = [
    ["tema", "Premissa", () => temas, VV.ask, "💡", "Sobre o que é o número. Cada premissa tem os seus caminhos de desenvolvimento."],
    ["per", "Voz", () => per4, "Quem conta a história?", "🎭", "A voz decide quais humores soam naturais. ⭐ mostra o talento que ela exige de você."],
    ["set", "Desenvolvimento", () => g.c.tema.s.slice(), "Como a situação se arma?", "🎬", "O setup define a estrutura da piada e o tipo de humor que ela pede."],
    ["pun", "Clímax", () => h7Sh(g.c.set.p.map((x, k) => ({ h: x[0], t: x[1], q: k ? "tw" : "ok" })).concat([{ h: null, t: P(H7FLAT), q: "flat" }])), "Onde a história explode?", "💥", "Segura funciona sempre; ousada rende mais se a voz aguentar o tom."],
    ["fec", "Desfecho", () => h7Sh(H7F).slice(0, 4), "Como você sai de cena?", "🎀", "O fechamento certo amarra a voz, o humor e a estrutura."],
  ].filter((x) => !mini || x[0] != "fec");
  // peças derivadas: estrutura vem do setup, humor vem da punchline (a sem graça fica com o humor da voz)
  const derive = (c0) => {
    const c = Object.assign({}, c0);
    if (c.set) c.est = c.set.e;
    if (c.pun) c.hum = c.pun.h || (c.per ? c.per.h[0] : "iro");
    return c;
  };
  // ---- química: o que clicou e o que brigou, sempre sobre a história inteira ----
  const tags = (x) => (x && x.h) || [];
  const chem = (c0) => {
    const c = derive(c0),
      L = [];
    const add = (ok, t) => L.push([ok ? 1 : -1, t]);
    if (c.per && c.hum) {
      if (c.per.h.includes(c.hum)) add(1, `${c.per.n} + ${H7H[c.hum].n}`);
      if (c.per.x.includes(c.hum)) add(0, `${c.per.n} briga com ${H7H[c.hum].n}`);
    }
    if (c.per && c.est) {
      if (c.per.x.includes(c.est)) add(0, `${c.per.n} não combina com ${H7E[c.est].n}`);
      else if (H7E[c.est].h.some((h) => c.per.h.includes(h))) add(1, `${c.per.n} sabe contar ${H7E[c.est].n}`);
    }
    if (c.est && c.hum) H7E[c.est].h.includes(c.hum) ? add(1, `${H7E[c.est].n} pede ${H7H[c.hum].n}`) : add(0, `${H7E[c.est].n} não segura ${H7H[c.hum].n}`);
    if (c.pun && c.pun.q == "tw") c.per && c.per.h.includes(c.pun.h) ? add(1, "virada ousada que a voz segura") : add(0, "virada ousada demais para essa voz");
    if (c.pun && c.pun.q == "flat") add(0, "clímax sem graça");
    if (c.tema && c.set && c.set.tid && c.set.tid != c.tema.id) add(0, "desenvolvimento fora da premissa");
    if (c.set && c.pun && c.pun.sid && c.pun.sid != c.set.id) add(0, "clímax que não nasce do desenvolvimento");
    if (c.hkok === true) add(1, "reação certa para o imprevisto");
    if (c.hkok === false) add(0, "reação que não combina com o imprevisto");
    if (c.hum && VV.hw[c.hum] >= 0.95) add(1, `${H7H[c.hum].n}: o clima do episódio`);
    if (c.hum && VV.hw[c.hum] <= 0.62) add(0, `${H7H[c.hum].n} foge do clima do episódio`);
    if (c.rit && c.rit.h.some((t) => t == c.hum || t == c.est)) add(1, `${c.rit.n} combina com o texto`);
    if (c.pro) {
      if (c.pro.id == "tema") add(1, `${c.pro.n}: a cara do episódio`);
      else if (tags(c.pro).some((t) => t == c.hum || t == c.est || (c.per && t == c.per.id))) add(1, `${c.pro.n} vira parte da piada`);
    }
    if (c.imp && c.per && c.per.imp.includes(c.imp.id)) add(1, `${c.imp.n} é a cara da ${c.per.n.replace(/^A /, "")}`);
    if (c.fec) tags(c.fec).some((t) => t == c.hum || t == c.est || (c.per && t == c.per.id)) ? add(1, `${c.fec.n} fecha redondo`) : add(0, `${c.fec.n} não fecha esse texto`);
    return L;
  };
  const chemScore = (L) => h7Cl(50 + 9 * L.filter((x) => x[0] > 0).length - 14 * L.filter((x) => x[0] < 0).length, 0, 100);
  // o que esta peça muda na história: as ligações novas que ela cria com o que já está escrito
  const links = (k, x) => {
    const was = new Set(chem(g.c).map((y) => y[1])),
      L = chem(Object.assign({}, g.c, { [k]: x })).filter((y) => !was.has(y[1]));
    return L.sort((p, q) => q[0] - p[0]).slice(0, 3);
  };
  // ---- texto do número ----
  const closeTxt = (c) => {
    const f = c.fec;
    if (!f) return "…";
    if (f.id == "callback") return c.tema.cb;
    if (f.id == "bordao") return `${Q[S.me].c}`;
    if (f.id == "saida") return "(joga o cabelo, gira e sai de cena em câmera lenta)";
    if (f.id == "aplauso") return "Obrigada, obrigada. Eu sei. Eu também me acho incrível. (aplaude a si mesma)";
    return "Moral da história: nunca confie em quem ri antes da piada.";
  };
  const slotTxt = (k, x) =>
    !x ? "" : k == "tema" ? x.n : k == "per" ? `${x.n}: “${x.intro}”` : k == "set" ? x.t : k == "pun" ? x.t : k == "fec" ? closeTxt(Object.assign({}, g.c, { fec: x })) : "";
  // ---- DOM: o quadro de produção ----
  let el = null;
  const stepK = () => STEPS[g.st][0];
  const optHtml = (k, x, i) => {
    let ic = x.ic || "",
      n = x.n || "",
      d = x.d || "",
      tg = "";
    if (k == "set") (ic = H7E[x.e].ic), (n = x.t), (d = "estrutura: " + H7E[x.e].n + " · pede " + H7E[x.e].h.map((h) => H7H[h].ic + " " + H7H[h].n).join(" ou "));
    if (k == "pun") (ic = x.h ? H7H[x.h].ic : "😶"), (n = x.t), (d = x.q == "flat" ? "sem graça (às vezes é a graça)" : (x.q == "tw" ? "🔥 ousada · " : "🛡️ segura · ") + H7H[x.h].n);
    if (k == "per") (tg = `<em>${x.st == "mix" ? "⭐ Humor + Atuação" : "⭐ " + (x.st == "hum" ? "Humor" : "Atuação")}</em>`), (d = x.d + " · soa natural: " + x.h.map((h) => H7H[h].ic + " " + H7H[h].n).join(", "));
    if (k == "tema" && (v == "roast" || v == "veneno") && x.qi != null) d = Q[x.qi].p;
    if (k == "tema" && x.s) d = (d ? d + " · " : "") + x.s.map((s) => H7E[s.e].ic + " " + H7E[s.e].n).join(" / ");
    if (k == "fec") d = (d ? d + " · " : "") + "amarra " + x.h.map((h) => (H7H[h] ? H7H[h].ic : H7E[h] ? H7E[h].ic : "🎭")).join(" ");
    const lk = g.c.per || k == "per" ? links(k, x) : [];
    const long = k == "set" || k == "pun";
    return `<button type=button class="h7-c${long ? " lg" : ""}${i == g.sel ? " on" : ""}" data-i=${i}><b class=h7-ic aria-hidden=true>${ic}</b><span class=h7-cn>${h7Esc(n)}</span><small>${h7Esc(d)}</small>${tg}${lk.length ? `<span class=h7-lk>${lk.map((y) => `<i class=${y[0] > 0 ? "ok" : "no"}>${y[0] > 0 ? "✓" : "✗"} ${h7Esc(y[1])}</i>`).join("")}</span>` : ""}</button>`;
  };
  // o quadro de produção (cartões das cenas + química); só ele é redesenhado ao passar o mouse
  const rotHtml = () => {
    const k = stepK(),
      pv = g.opts && g.opts[g.sel] != null ? g.opts[g.sel] : null,
      c = derive(g.c),
      cs = chemScore(chem(g.c));
    return `<section class="h7-rot h7-sb" aria-label="roteiro"><small>📝 ROTEIRO${g.c.tema ? " · " + h7Esc(g.c.tema.n) : ""}</small>
${STEPS.map((s, i) => {
  const x = g.c[s[0]] || (i == g.st ? pv : null),
    st = i < g.st ? "done" : i == g.st ? "now" : "vz";
  return `<div class="h7-sl ${st}${i == g.st - 1 && g.fresh ? " in" : ""}"><em><b aria-hidden=true>${s[4]}</b>${s[1]}</em><p>${x ? h7Esc(slotTxt(s[0], x)) : "· · ·"}</p></div>`;
}).join("")}
<div class=h7-tags>${c.hum ? `<span>${H7H[c.hum].ic} ${H7H[c.hum].n}</span>` : ""}${c.est ? `<span>${H7E[c.est].ic} ${H7E[c.est].n}</span>` : ""}</div>
<div class=h7-chem><span>🔗 Química da história</span><i><u style="width:${cs}%"></u></i>${g.lastChem ? `<em class="${g.lastChem[0] > 0 ? "ok" : "no"}">${g.lastChem[0] > 0 ? "✓" : "✗"} ${h7Esc(g.lastChem[1])}</em>` : ""}</div></section>`;
  };
  const paint = () => {
    if (!el) return;
    const r = el.querySelector(".h7-rot");
    if (r) r.outerHTML = rotHtml();
    el.querySelectorAll(".h7-rack .h7-c").forEach((b) => b.classList.toggle("on", +b.dataset.i == g.sel));
  };
  const render = () => {
    el = h7Root(g, "build" + (mini ? " mini" : ""));
    const k = stepK(),
      opts = g.opts,
      s = STEPS[g.st];
    el.innerHTML = `<div class=h7-box>
<header class=h7-h><div class=h7-t><small>${VV.ic} ${h7Esc(VV.n)} · ${s[4]} ${s[1].toUpperCase()}</small><b>${h7Esc(s[3])}</b></div>
<ol class=h7-steps>${STEPS.map((x, i) => `<li class="${i < g.st ? "done" : i == g.st ? "now" : ""}" title="${x[1]}">${i < g.st ? "✓" : x[4]}</li>`).join("")}</ol></header>
<p class=h7-guia>${h7Esc(s[5])}</p>
<div class=h7-time><i style="transform:scaleX(${h7Cl(g.td / TD, 0, 1)})"></i></div>
<div class=h7-main>${rotHtml()}
<div class="h7-rack n${opts.length}${k == "set" || k == "pun" ? " lg" : ""}">${opts.map((x, i) => optHtml(k, x, i)).join("")}</div></div></div>`;
    g.fresh = 0;
    el.querySelectorAll(".h7-rack .h7-c").forEach((b) => {
      b.onclick = (ev) => {
        ev.stopPropagation();
        g.sel = +b.dataset.i;
        pick();
      };
      // passar o mouse só troca o destaque e a prévia: o cartão não é recriado (antes, recriar fazia a tela piscar)
      b.onpointerenter = () => {
        if (g.sel != +b.dataset.i) {
          g.sel = +b.dataset.i;
          paint();
        }
      };
    });
  };
  const timeUpd = () => {
    const t = el && el.querySelector(".h7-time i");
    if (t) t.style.transform = `scaleX(${h7Cl(g.td / TD, 0, 1)})`;
  };
  const openStep = () => {
    g.opts = STEPS[g.st][2]();
    g.sel = 0;
    g.td = TD;
    render();
  };
  const pick = (auto) => {
    if (g.ph != "build") return;
    const k = stepK(),
      x = g.opts[g.sel];
    const before = new Set(chem(g.c).map((y) => y[1]));
    g.c[k] = x;
    const nw = chem(g.c).filter((y) => !before.has(y[1]));
    g.lastChem = nw.length ? nw.sort((p, q) => p[0] - q[0])[0] : null;
    typeof snd == "function" && snd(g.lastChem && g.lastChem[0] < 0 ? "miss" : "hit");
    if (auto) g.lastChem = [0, "tempo! ficou esta"];
    g.st++;
    if (g.st >= STEPS.length) return startExec();
    openStep();
    if (el) {
      const d = el.querySelectorAll(".h7-sl")[g.st - 1];
      d && d.classList.add("in");
    }
  };
  // ---- 9.1 · mesa de montagem: as peças viram o roteiro (g.c) e o palco segue como antes ----
  const imita = v == "imita",
    cap = S.ep >= 1 ? 4 : 3,
    rr = (L, k) => {
      // reparte as peças entre as premissas, uma de cada vez, até o limite
      const out = [];
      for (let r = 0; out.length < k && r < 4; r++) L.forEach((a) => a[r] && out.length < k && out.push(a[r]));
      return out;
    };
  const H7GOOD = [["devolve", "palco"], ["abraca", "devolve"], ["ignora", "palco"], ["abraca", "ignora"]];
  const edStart = () => {
    const tm = temas.slice(0, 3),
      pc = [],
      add = (k, x, o) => pc.push(Object.assign({ id: k + pc.length, k, x }, o));
    tm.forEach((t) => add("tema", t, { ic: t.ic || "💡", n: t.n, t: imita ? "" : t.id == "eu" ? "zoar a si mesma" : t.qi != null ? "zoar esta colega" : "", cost: t.qi != null || t.id == "eu" ? 1 : 2, q: { hum: 2, coe: Math.round((t.fit || 0.6) * 3), imp: t.id == "eu" ? 1 : 2, ene: 2, sur: 1 } }));
    const best = h7St("hum") >= h7St("atu") ? "hum" : "atu";
    // 9.2: a voz/personagem não é mais um espaço: vem do ponto forte da queen e aparece no alto da mesa
    const autoPer = per4.find((x) => x.st == best) || per4[0];
    let SLOTS;
    if (!imita) {
      const sets = rr(tm.map((t) => t.s.slice(0, 2).map((z) => Object.assign({}, z, { tid: t.id }))), cap);
      sets.forEach((z) => add("set", z, { ic: H7E[z.e].ic, n: H7E[z.e].n, t: z.t, cost: z.e == "regra3" || z.e == "quebra" ? 2 : 1, q: { hum: z.e == "exagero" || z.e == "quebra" ? 3 : 2, coe: z.e == "regra3" || z.e == "confissao" ? 3 : 2, imp: z.e == "anti" ? 1 : 2 } }));
      sets.slice(0, cap).forEach((z, i) => {
        const j = i % 2 && z.p[1] ? 1 : 0,
          u = z.p[j];
        if (u) add("pun", { h: u[0], t: u[1], q: j ? "tw" : "ok", sid: z.id }, { ic: H7H[u[0]].ic, n: (j ? "Ousada · " : "Segura · ") + H7H[u[0]].n, t: u[1], cost: j ? 3 : 2, q: { hum: j ? 3 : 2, coe: j ? 1 : 3, imp: j ? 3 : 2 } });
      });
      const ft = P(H7FLAT);
      add("pun", { h: null, t: ft, q: "flat" }, { ic: "😶", n: "Sem graça", t: ft, cost: 0, q: { hum: 0, coe: 2, imp: 0 } });
      SLOTS = [["tema", "Abertura", "💡"], ["set", "Piada", "😂"], ["pun", "Virada", "💥"], ["fec", "Final", "🎀"]];
    } else {
      h7Sh(H7HK.map((x, i) => [x, i])).slice(0, cap).forEach(([x, i]) => add("hk", Object.assign({ gi: i }, x), { ic: "⚡", n: x.t.replace(/^\S+ \(|\)$/g, "").replace(/^\(|\)$/g, ""), cost: i == 3 ? 2 : 1, q: { ene: 2, coe: 1, sur: i == 3 || i == 2 ? 3 : 2 } }));
      H7I.forEach((x) => add("rea", x, { ic: x.ic, n: x.n, t: x.d, cost: x.id == "palco" ? 3 : x.id == "ignora" ? 1 : 2, q: { ene: x.id == "palco" || x.id == "devolve" ? 3 : 1, coe: x.id == "ignora" ? 3 : 2, sur: x.id == "palco" || x.id == "abraca" ? 3 : 1 } }));
      SLOTS = [["tema", "Situação", "🎲"], ["hk", "Imprevisto", "⚡"], ["rea", "Reação", "🔁"], ["fec", "Final", "🎀"]];
    }
    h7Sh(H7F).slice(0, cap).forEach((x) => add("fec", x, { ic: x.ic, n: x.n, t: x.d, cost: x.id == "bordao" || x.id == "callback" ? 2 : 1, q: { hum: x.id == "aplauso" || x.id == "saida" ? 2 : 1, coe: x.id == "callback" || x.id == "moral" ? 3 : 1, imp: x.id == "bordao" || x.id == "saida" ? 3 : 2, ene: x.id == "saida" ? 3 : 1, sur: x.id == "callback" ? 3 : 1 } }));
    if (S.ep >= 2) {
      // a partir do 3º episódio, uma peça rara por número: forte e cara
      const r = P(pc.filter((p) => p.k == "fec"));
      if (r) pc.push(Object.assign({}, r, { id: "raro", raro: 1, n: "✨ " + r.n, cost: r.cost + 1, q: Object.fromEntries(Object.keys(r.q).map((k) => [k, Math.min(3, r.q[k] + 1)])) }));
    }
    const slots = SLOTS.filter((x) => !mini || x[0] != "fec").map(([k, nm, ic]) => ({ k, n: nm, ic }));
    // encaixe entre duas peças: 3 perfeito · 2 possível · 1 arriscado · 0 não encaixa
    const hum = (pl) => (pl.pun && pl.pun.x.h) || (pl.per && pl.per.x.h[0]),
      est = (pl) => pl.set && pl.set.x.e;
    const fPS = (pe, z) => (pe.x.x.includes(z.e) ? 1 : H7E[z.e].h.some((h) => pe.x.h.includes(h)) ? 3 : 2);
    const fit0 = (k, p, pl) => {
      const L = [];
      const x = p.x;
      if (!imita) {
        if (k == "tema" && pl.set) L.push(pl.set.x.tid == x.id ? 3 : 0);
        if (k == "set") {
          if (pl.tema) L.push(x.tid == pl.tema.x.id ? 3 : 0);
          if (pl.per) L.push(fPS(pl.per, x));
          if (pl.pun && pl.pun.x.sid) L.push(pl.pun.x.sid == x.id ? 3 : 0);
        }
        if (k == "pun") {
          if (pl.set) L.push(x.q == "flat" ? 1 : x.sid == pl.set.x.id ? (x.q == "tw" ? 2 : 3) : 0);
          if (pl.per) L.push(x.q == "flat" ? (pl.per.x.id == "seria" ? 3 : 1) : pl.per.x.h.includes(x.h) ? 3 : pl.per.x.x.includes(x.h) ? 0 : x.q == "tw" ? 1 : 2);
        }
        if (k == "per") {
          if (pl.set) L.push(fPS(p, pl.set.x));
          if (pl.pun && pl.pun.x.h) L.push(x.h.includes(pl.pun.x.h) ? 3 : x.x.includes(pl.pun.x.h) ? 0 : 2);
        }
      } else {
        if (k == "tema" && pl.per) L.push(Math.max(...x.s.map((z) => fPS(pl.per, z))));
        if (k == "per") {
          if (pl.tema) L.push(Math.max(...pl.tema.x.s.map((z) => fPS(p, z))));
          if (pl.rea) L.push(x.imp.includes(pl.rea.x.id) ? 3 : 2);
        }
        if (k == "hk" && pl.rea) L.push(H7GOOD[x.gi].includes(pl.rea.x.id) ? 3 : 1);
        if (k == "rea") {
          if (pl.hk) L.push(H7GOOD[pl.hk.x.gi].includes(x.id) ? 3 : 1);
          if (pl.per) L.push(pl.per.x.imp.includes(x.id) ? 3 : 2);
        }
      }
      if (k == "fec") {
        const tg = [hum(pl), est(pl), pl.per && pl.per.x.id].filter(Boolean);
        if (tg.length) L.push(x.h.some((t) => tg.includes(t)) ? 3 : 1);
      }
      if (k != "fec" && pl.fec) {
        const t2 = k == "per" ? [x.id, x.h[0]] : k == "pun" ? [x.h] : k == "set" ? [x.e] : [];
        if (t2.length) L.push(pl.fec.x.h.some((t) => t2.includes(t)) ? 3 : 2);
      }
      if (!L.length) return null;
      return L.includes(0) ? 0 : Math.round(L.reduce((a, b) => a + b, 0) / L.length);
    };
    const fit = (k, p, pl) => fit0(k, p, Object.assign({ per: { x: autoPer } }, pl));
    const stats = imita ? [["ene", "⚡", "Energia"], ["coe", "🧩", "Coerência"], ["sur", "🎲", "Surpresa"]] : [["hum", "😂", "Humor"], ["coe", "🧩", "Coerência"], ["imp", "💥", "Impacto"]];
    const budget = (mini ? 5 : 7) + (imita ? 1 : 0);
    g.ph = "edit";
    g.ED = jgMesa(
      g,
      {
        modo: imita ? "impro" : "comedia",
        ic: VV.ic,
        n: VV.n,
        brief: imita ? `Sua personagem: ${autoPer.ic} ${autoPer.n}` : `Sua voz: ${autoPer.ic} ${autoPer.n}`,
        slots,
        pieces: pc,
        stats,
        budget,
        time: mini ? 60 : 80,
        fit,
        mini,
        art: v,
        par: g.c.alvo,
      },
      (res) => {
        const pl = res.pl;
        g.ed = res;
        g.c.tema = pl.tema.x;
        g.c.per = autoPer;
        if (pl.fec) g.c.fec = pl.fec.x;
        if (!imita) {
          g.c.set = pl.set.x;
          g.c.pun = pl.pun.x;
        } else {
          // no improviso a estrutura nasce da situação e da personagem; a reação planejada vira o improviso preparado
          const pe = { x: autoPer },
            z = pl.tema.x.s.slice().sort((a, b) => fPS(pe, b) - fPS(pe, a))[0],
            tw = z.p[1] && autoPer.h.includes(z.p[1][0]) && (pl.rea.x.id == "devolve" || pl.rea.x.id == "palco"),
            u = tw ? z.p[1] : z.p[0];
          g.c.set = Object.assign({}, z, { tid: pl.tema.x.id });
          g.c.pun = { h: u[0], t: u[1], q: tw ? "tw" : "ok", sid: z.id };
          g.c.imp = pl.rea.x;
          g.hk0 = pl.hk.x;
          g.c.hkok = H7GOOD[pl.hk.x.gi].includes(pl.rea.x.id);
        }
        g.ph = "build";
        startExec();
      }
    );
  };
  // ---- 2. o palco ----
  const R0 = () => g.c.rit,
    skR = () => h7Sk(R0().sk == "hum" ? "hum" : "atu") * (g.c.per.st == "mix" ? 0.8 : 1),
    perFit = () => {
      const p = g.c.per,
        s = p.st == "mix" ? (h7St("hum") + h7St("atu")) / 2 : h7St(p.st);
      return h7Cl((s - 35) / 45, 0, 1);
    };
  const build = () => {
    const c = g.c,
      L = chem(c),
      cs = chemScore(L),
      pq = c.pun.q,
      flat = pq == "flat";
    c.pq = pq;
    const bomb = H7BOMB.find((b) => b.ok(c)) || null;
    // 8.0 · segura é sólida; ousada só brilha se a voz aguenta o tom; sem graça só funciona como bomba
    let pb = pq == "ok" ? 72 : pq == "tw" ? (c.per.h.includes(c.pun.h) ? 94 : 50) : 20;
    if (flat && bomb && bomb.n == "Cara de paisagem") pb = 90;
    const coer = h7Cl(0.55 * pb + 0.45 * cs, 0, 100);
    const tema = h7Cl(100 * (0.45 * c.tema.fit + 0.35 * (VV.hw[c.hum] || 0.6) + 0.2 * (c.pro.id == "tema" ? 1 : 0.55)), 0, 100);
    // originalidade na temporada
    const combo = [c.hum, c.est, c.per.id].join("+");
    let orig = 100,
      origW = [];
    if (mem.u.includes(c.set.id)) (orig -= 45), origW.push("setup repetido");
    if (mem.c.includes(combo)) (orig -= 25), origW.push("mesmo combo de antes");
    if (mem.per[mem.per.length - 1] == c.per.id) (orig -= 12), origW.push("mesma persona");
    // criatividade: arriscar (virada ousada, humor que não é o óbvio da voz, fechamento que amarra a história)
    let cria = 38 + (pq == "tw" ? 30 : flat ? (bomb ? 34 : -12) : 0) + (c.hum != c.per.h[0] ? 12 : 0) + (bomb ? 18 : 0) + (c.fec && (c.fec.id == "callback" || c.fec.id == "moral") ? 8 : 0) + (VV.hw[c.hum] < 0.8 && cs >= 60 ? 10 : 0);
    g.calc = { L, cs, coer, tema, orig: h7Cl(orig, 0, 100), origW, bomb, combo, fit: perFit() * 100, cria: h7Cl(cria, 0, 100) };
  };
  const beats = () => {
    const c = g.c,
      hk = g.hk0 || P(H7HK);
    g.hk = hk;
    return [
      { k: "line", who: "eu", t: c.per.intro, A: () => 0.32 + 0.3 * carisma + 0.1 * perFit() },
      { k: "line", who: "eu", t: c.set.t, A: () => 0.24 + 0.22 * (g.calc.coer / 100) },
      ...(mini && !imita ? [] : [{ k: "heckle" }]),
      { k: "pause" },
      { k: "line", who: "eu", t: closeTxt(c), A: () => 0.3 + 0.45 * (g.calc.cs / 100) + (c.fec.id == "bordao" ? 0.08 : 0), last: 1 },
    ];
  };
  const startExec = () => {
    // 8.0 · a história escolhida decide o resto: estrutura e humor (derive), ritmo, adereço e improviso
    const c = Object.assign(g.c, derive(g.c));
    c.rit = H7R.find((r) => r.h.includes(c.hum) && r.h.includes(c.est)) || H7R.find((r) => r.h.includes(c.hum) || r.h.includes(c.est)) || H7R[2];
    c.pro = H7A.find((a) => a.h.includes(c.per.id) && (a.h.includes(c.hum) || a.h.includes(c.est))) || (VV.prop && VV.prop.h.some((t) => t == c.hum || t == c.est || t == c.per.id) ? VV.prop : null) || H7A.find((a) => a.h.includes(c.per.id)) || VV.prop || H7A[0];
    c.imp = c.imp || H7I.find((i) => c.per.imp[0] == i.id) || H7I[0];
    if (!c.fec) c.fec = H7F.find((f) => f.h.includes(c.per.id) || f.h.includes(c.hum)) || H7F[0];
    build();
    g.ph = "exec";
    g.B = beats();
    g.bi = -1;
    g.wave = { A: 0.55, t: 0, d: 1 }; // aplauso de entrada
    g.waitT = 0;
    g.ex = { q: [], A: [], hk: null, pz: null };
    mem.u.push(g.c.set.id);
    mem.c.push(g.calc.combo);
    mem.per.push(g.c.per.id);
    if (typeof camZoom == "function") try { camZoom(1.08, 160, 100, 1); } catch (e) {}
    liveRender();
    h7Coach(g, "palco");
  };
  const waveL = (w, t) => (t < 0.35 ? (w.A * t) / 0.35 : w.A * Math.exp(-(t - 0.35) / (1.5 * w.d)));
  const zone = () => {
    const sk = skR();
    return [h7Cl(0.2 - 0.06 * sk, 0.08, 0.3), h7Cl(0.5 + 0.1 * sk, 0.4, 0.65)];
  };
  const curL = () => (g.wave ? waveL(g.wave, g.wave.t) : 0);
  const liveRender = () => {
    el = h7Root(g, "live");
    const b = g.B[g.bi] || null,
      nx = g.B[g.bi + 1] || null,
      hk = b && b.k == "heckle";
    const said = b && b.k == "line" ? b.t : b && b.k == "punch" ? g.c.pun.t : b && b.k == "reply" ? b.t : g.bi < 0 ? "" : "";
    const who = b && (b.k == "reply" || b.k == "line" || b.k == "punch") ? "🎤" : "";
    el.innerHTML = `<div class=h7-live>
<div class=h7-say>${hk ? `<p class=hk><b>🗣️</b>${h7Esc(g.hk.t)}</p>` : b && b.k == "pause" ? `<p class=wait><b>🤫</b>· · ·</p>` : said ? `<p><b>${who}</b>${h7Esc(said)}</p>` : `<p class=wait><b>👏</b>…</p>`}</div>
${hk ? `<div class=h7-hk>${g.hkO.map((x, i) => `<button type=button class="h7-c${i == g.sel ? " on" : ""}${x.prep ? " prep" : ""}${x.gen ? " gen" : ""}" data-i=${i}><b class=h7-ic>${x.ic}</b><span class=h7-cn>${h7Esc(x.t)}</span></button>`).join("")}</div><div class=h7-time><i></i></div>` : `<div class=h7-row>${g.pz ? `<div class=h7-pz aria-hidden=true><svg viewBox="-60 -60 120 120"><circle class=alvo r=30 /><circle class=anel r=40 /><text y=9>💥</text></svg></div>` : `<div class=h7-plat aria-hidden=true>${"<i>🤔</i>".repeat(12)}</div>`}<button type=button class=h7-mic aria-label="falar">${g.pz ? "💥" : nx && nx.k == "pause" ? "⏸️" : "🎤"}</button></div><p class=h7-dica>${g.pz ? "Aperte 💥 (ou E) quando o anel branco encostar no dourado" : "Aperte 🎤 (ou E) quando a plateia parar de gargalhar e ficar 😄"}</p>`}
<div class=h7-fb></div></div>`;
    const mic = el.querySelector(".h7-mic");
    if (mic) {
      mic.onpointerdown = (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
        g.ptr = 1;
        press();
      };
      const up = () => (g.ptr = 0);
      mic.onpointerup = up;
      mic.onpointerleave = up;
      mic.onpointercancel = up;
    }
    el.querySelectorAll(".h7-hk .h7-c").forEach((bt) => {
      bt.onclick = (ev) => {
        ev.stopPropagation();
        g.sel = +bt.dataset.i;
        reply();
      };
    });
    liveUpd();
  };
  // 17.3 · sem barra: a plateia de rostos mostra a risada; a pausa é um anel que fecha
  const anelS = (T) => 2.2 - 1.8 * T;
  const liveUpd = () => {
    if (!el) return;
    const pzEl = el.querySelector(".h7-pz");
    if (pzEl && g.pz) {
      const [a, b] = g.pz.band;
      // anel dourado = o miolo da pausa; o anel branco fecha até ele
      const ro = anelS(a) * 22,
        ri = anelS(b) * 22,
        al = pzEl.querySelector(".alvo"),
        an = pzEl.querySelector(".anel");
      al.setAttribute("r", (ro + ri) / 2);
      al.setAttribute("stroke-width", Math.max(3, ro - ri));
      an.setAttribute("r", Math.max(2, anelS(g.pz.T) * 22));
      pzEl.classList.toggle("ok", g.pz.T >= a && g.pz.T <= b);
    }
    const fc = el.querySelectorAll(".h7-plat i");
    if (fc.length) {
      const w = g.wave,
        [lo, hi] = zone(),
        rel = w ? h7Cl(curL() / Math.max(0.05, w.A), 0, 1.2) : 0;
      fc.forEach((f, k) => {
        const o = (((k * 5) % 12) / 12) * 0.14 - 0.07,
          lv = rel + o;
        // 🤣 ainda gargalhando (cedo) · 😄 sorrindo (a hora de falar) · 😒 esfriando · 🥱 entediada
        let e = "🤔";
        if (w && (w.t < 0.35 || lv > hi)) e = "🤣";
        else if (w && lv >= lo) e = "😄";
        else if (w) e = g.waitT > 1.4 ? "🥱" : "😒";
        if (f.textContent != e) f.textContent = e;
        f.className = e == "🤣" ? "r" : "";
      });
    }
    const tm = el.querySelector(".h7-hk + .h7-time i");
    if (tm && g.hkT0) tm.style.transform = `scaleX(${h7Cl(g.hkT / g.hkT0, 0, 1)})`;
    const fb = el.querySelector(".h7-fb");
    if (fb) {
      fb.textContent = g.fbt > 0 ? g.fb : "";
      fb.style.color = g.fbc;
    }
  };
  const fbk = (t, c) => {
    g.fb = t;
    g.fbc = c;
    g.fbt = 1.1;
    const f = el && el.querySelector(".h7-fb");
    if (f) {
      f.classList.remove("pop");
      void f.offsetWidth;
      f.classList.add("pop");
    }
  };
  // nota do tempo da fala: no respiro (risada caindo, dentro da faixa) = 1; pisar na risada = 0.35; silêncio = cai
  const timingQ = () => {
    const w = g.wave;
    if (!w) return 0.6;
    const Lv = curL(),
      [lo, hi] = zone();
    if (w.t < 0.35 || Lv > w.A * hi) return { q: 0.35, t: "PISOU NA RISADA!", c: "#ff5a6b", cut: 1 };
    if (Lv >= w.A * lo) {
      const mid = (lo + hi) / 2,
        d = Math.abs(Lv / w.A - mid) / ((hi - lo) / 2);
      return d < 0.5 ? { q: 1, t: "NO TEMPO!", c: "#3ddc97" } : { q: 0.85, t: "Bom tempo", c: "#ffd24a" };
    }
    const q = h7Cl(1 - g.waitT / 1.6, 0.3, 0.8);
    return { q, t: q > 0.6 ? "Quase no tempo" : "Esfriou…", c: "#ff9f43" };
  };
  const deliver = (b, A) => {
    g.wave = { A: h7Cl(A, 0.05, 1), t: 0, d: R0().dec };
    g.waitT = 0;
    g.ex.A.push(g.wave.A);
    me.pose = g.wave.A > 0.7 ? 3 : 4;
    me.jy = 4;
    setTimeout(() => {
      me.pose = 0;
      me.jy = 0;
    }, 380);
    if (g.wave.A > 0.75) {
      typeof confetti == "function" && WD && confetti(WD, 30, me.x - 40, me.x + 40, 40);
      if (typeof camZoom == "function") try { camZoom(1.14, me.x, me.y - 40, 0.8); } catch (e) {}
    }
  };
  const press = () => {
    if (g.coach) return;
    // 17.3: na pausa, o clique solta a punchline (o anel encostou no dourado?)
    if (g.ph == "exec" && g.pz) return release();
    if (g.ph != "exec" || g.endW) return;
    const nx = g.B[g.bi + 1];
    if (!nx) return;
    const tq = timingQ();
    g.ex.q.push(tq.q);
    if (tq.cut && g.wave) {
      g.ex.A[g.ex.A.length - 1] *= 0.6;
      typeof fxShake == "function" && fxShake(2, 0.2);
    }
    fbk(tq.t, tq.c);
    g.bi++;
    advance();
  };
  const advance = () => {
    const b = g.B[g.bi];
    if (!b) return;
    if (b.k == "line") {
      deliver(b, b.A());
      if (b.last) g.endW = 1;
      liveRender();
    } else if (b.k == "heckle") {
      // a plateia interrompe: respostas por estilo; a preparada brilha; Humor alto libera a genial
      const plan = g.c.imp.id,
        hum = h7St("hum");
      let L = H7I.map((x) => ({ s: x.id, ic: x.ic, t: g.hk.r[x.id], prep: x.id == plan }));
      if (hum < 55) L = L.filter((x) => x.prep).concat(h7Sh(L.filter((x) => !x.prep)).slice(0, 2));
      if (hum >= 70) L.push({ s: "gen", ic: "✨", t: g.hk.g, gen: 1 });
      g.hkO = h7Sh(L);
      g.sel = 0;
      g.hkT0 = g.hkT = (mini ? 6 : 7) * (1 + 0.25 * h7Sk("hum"));
      g.wave = null;
      typeof snd == "function" && snd("miss");
      typeof fxShake == "function" && fxShake(1, 0.2);
      liveRender();
      h7Coach(g, "inter");
    } else if (b.k == "pause") {
      // começa a pausa: segure; solte na faixa dourada
      const [a, c] = R0().band,
        w = 0.05 * (1 + skR());
      g.pz = { T: 0, band: [h7Cl(a - w, 0.05, 0.9), h7Cl(c + w, 0.15, 0.97)], sp: 1 / (R0().id == "pausa" ? 3 : 2.4) };
      liveRender();
      h7Coach(g, "anel");
    }
  };
  const reply = (auto) => {
    if (g.ph != "exec" || !g.hkO) return;
    const x = auto ? null : g.hkO[g.sel],
      per = g.c.per;
    let s;
    if (!x) {
      s = 8;
      g.ex.hk = { s, t: "(trava, olha pra plateia… e segue)" };
      fbk("TRAVOU!", "#ff5a6b");
    } else {
      const fast = h7Cl(g.hkT / g.hkT0, 0, 1);
      s = x.gen ? 92 + fast * 8 : 42 + (x.prep ? 24 : 0) + (per.imp.includes(x.s) ? 14 : 0) + 10 * h7Sk(H7I.find((i) => i.id == x.s).st) + fast * 10;
      g.ex.hk = { s: h7Cl(s, 0, 100), t: x.t };
      fbk(s >= 80 ? (x.gen ? "IMPROVISO GENIAL!" : "RESPOSTA NA LATA!") : s >= 55 ? "Segurou bem" : "Resposta morna", s >= 80 ? "#3ddc97" : s >= 55 ? "#ffd24a" : "#ff9f43");
    }
    g.hkO = null;
    g.B.splice(g.bi + 1, 0, { k: "reply", t: g.ex.hk.t });
    g.bi++;
    deliver(null, (g.ex.hk.s / 100) * 0.85);
    liveRender();
  };
  const release = (auto) => {
    const z = g.pz;
    if (!z) return;
    const [a, b] = z.band;
    let q, t, c;
    if (auto == "long") (q = 0.15), (t = "PAUSA LONGA DEMAIS…"), (c = "#ff5a6b");
    else if (auto == "none") (q = 0.25), (t = "Sem pausa nenhuma"), (c = "#ff9f43");
    else if (z.T < a) (q = h7Cl(0.35 + (0.4 * z.T) / a, 0.3, 0.75)), (t = "ATROPELOU A PAUSA"), (c = "#ff9f43");
    else if (z.T <= b) {
      const d = Math.abs(z.T - (a + b) / 2) / ((b - a) / 2);
      (q = d < 0.55 ? 1 : 0.85), (t = d < 0.55 ? "PAUSA PERFEITA!" : "Boa pausa"), (c = d < 0.55 ? "#3ddc97" : "#ffd24a");
    } else (q = h7Cl(0.8 - (z.T - b) * 3, 0.2, 0.7)), (t = "Segurou demais"), (c = "#ff9f43");
    g.ex.pz = q;
    g.pz = null;
    fbk(t, c);
    const A = (0.28 + 0.72 * (g.calc.coer / 100)) * (0.55 + 0.45 * q) * (0.85 + 0.3 * carisma) + (g.calc.bomb ? 0.15 : 0);
    g.B.splice(g.bi + 1, 0, { k: "punch" });
    g.bi++;
    deliver(null, A);
    if (g.calc.bomb) setTimeout(() => fbk("💣 " + g.calc.bomb.n.toUpperCase() + "!", "#ff2bd6"), 700);
    liveRender();
  };
  // ---- 3. resultado ----
  const finish = () => {
    const ex = g.ex,
      cl = g.calc,
      q = ex.q.length ? ex.q.reduce((a, b) => a + b, 0) : 0,
      timing = h7Cl((100 * (q + 2 * (ex.pz || 0))) / (ex.q.length + 2), 0, 100),
      plateia = h7Cl((100 * ex.A.reduce((a, b) => a + b, 0)) / Math.max(1, ex.A.length) * 1.25, 0, 100),
      improv = ex.hk ? ex.hk.s : 30;
    const N = { coer: cl.coer, timing, orig: cl.orig, improv, tema: cl.tema, combo: h7Cl(cl.cs + (cl.bomb ? 25 : 0), 0, 100), talento: cl.fit, plateia, cria: cl.cria };
    // 9.1 · a produção montada na mesa (encaixes, qualidade das peças e uso do orçamento)
    if (g.ed) N.prod = g.ed.prod;
    let p = g.ed
      ? 0.12 * N.coer + 0.17 * N.timing + 0.06 * N.orig + 0.1 * N.improv + 0.07 * N.tema + 0.08 * N.combo + 0.07 * N.talento + 0.1 * N.plateia + 0.06 * N.cria + 0.17 * N.prod
      : 0.16 * N.coer + 0.2 * N.timing + 0.08 * N.orig + 0.1 * N.improv + 0.08 * N.tema + 0.1 * N.combo + 0.08 * N.talento + 0.12 * N.plateia + 0.08 * N.cria;
    let flop = null;
    if (cl.bomb) p += 6;
    if (N.coer < 42 && N.timing >= 70) (flop = "Flopou tão bem que virou piada: a plateia riu do desastre."), (p += 7);
    p = Math.round(h7Cl(p, 0, 100));
    const R = h7Reasons(N, { bomb: cl.bomb, flop, origW: cl.origW });
    g.res = { p, N, R, flop };
    try {
      S.mx7 = { ep: S.ep, k: GFX && GFX.k, v, p, notas: N, fit: Math.round(N.tema) / 100, razoes: R, combo: cl.combo, piada: g.c.set.t + " " + g.c.pun.t };
    } catch (e) {}
    g.ph = "res";
    g.rt = 0;
    resRender();
  };
  const resRender = () => {
    el = h7Root(g, "res");
    const r = g.res,
      c = g.c,
      LB = Object.assign({ coer: "Coerência", combo: "Desenvolvimento", cria: "Criatividade", orig: "Originalidade", plateia: "Impacto", tema: "Adequação", timing: "Timing", improv: "Improviso", talento: "Persona × talento" }, r.N.prod != null ? { prod: "Cenário montado" } : {});
    el.innerHTML = `<div class=h7-ficha><small>${VV.ic} ${h7Esc(VV.n)} · ${h7Esc(c.tema.n)}</small>
<h3>${c.per.ic} ${h7Esc(c.per.n)} · ${H7H[c.hum].ic} ${h7Esc(H7H[c.hum].n)} · ${H7E[c.est].ic} ${h7Esc(H7E[c.est].n)}</h3>${typeof jgStrip == "function" ? jgStrip(g.ed) : ""}
<blockquote><p>${h7Esc(c.set.t)}</p><p><b>${h7Esc(c.pun.t)}</b></p>${g.ex.hk ? `<p class=hk>🗣️ ${h7Esc(g.hk.t)} → ${h7Esc(g.ex.hk.t)}</p>` : ""}<p>${h7Esc(closeTxt(c))}</p></blockquote>
${g.calc.bomb ? `<p class=h7-bomb>💣 COMBO BOMBA · ${h7Esc(g.calc.bomb.t)}</p>` : r.flop ? `<p class=h7-bomb fl>🙃 ${h7Esc(r.flop)}</p>` : ""}
<div class=h7-bars>${Object.keys(LB).map((k, i) => `<div class=h7-bar><span>${LB[k]}</span><i><u style="--w:${Math.round(r.N[k])}%;--d:${i * 0.08}s"></u></i><b>${Math.round(r.N[k])}</b></div>`).join("")}</div>
<ul class=h7-why>${r.R.map((x) => `<li class=${x[0] > 0 ? "y" : "n"}><b>${x[0] > 0 ? "✓" : "✗"}</b>${h7Esc(x[1])}</li>`).join("")}</ul>
<div class=h7-ft><span class=h7-p>${r.p}</span><button type=button class="btn h7-ok">▶ Continuar</button></div></div>`;
    el.querySelector(".h7-ok").onclick = (ev) => {
      ev.stopPropagation();
      if (g.rt > 1) end();
    };
  };
  const end = () => {
    if (g.ph == "end") return;
    g.ph = "end";
    h7Close();
    gFin(g, g.res.p, cb);
  };
  g._t = { chem, chemScore, zone, curL };
  g._k = stepK; // ganchos de teste (robô/puppeteer)
  // ---- mundo ----
  world({
    kind: "game",
    cine: 1,
    ttl: VV.ttl,
    bg: bgStage,
    fx: fxStage,
    ents: [me],
    hint: "",
    onKey: (k, ev) => {
      if (g.tt < 0) return 0;
      const ok = k == "e" || k == " " || k == "enter";
      if (g.ph == "edit") return g.ED ? g.ED.key(k, ev) : 0;
      const n = g.ph == "build" ? g.opts.length : g.hkO ? g.hkO.length : 0;
      if (g.ph == "build" || (g.ph == "exec" && g.hkO)) {
        const cols = g.ph == "build" && (stepK() == "set" || stepK() == "pun") ? 1 : n;
        if (k == "arrowleft" || k == "a" || ((k == "arrowup" || k == "w") && cols == 1)) g.sel = (g.sel + n - 1) % n;
        else if (k == "arrowright" || k == "d" || ((k == "arrowdown" || k == "s") && cols == 1)) g.sel = (g.sel + 1) % n;
        else if (ok) {
          if (ev && ev.repeat) return 1;
          g.ph == "build" ? pick() : reply();
          return 1;
        } else return 0;
        typeof snd == "function" && snd("tick");
        g.ph == "build" ? paint() : h7Sel(el, g.sel) || liveRender();
        return 1;
      }
      if (g.ph == "exec" && ok) {
        if (!(ev && ev.repeat)) press();
        return 1;
      }
      if (g.ph == "res" && ok) {
        if (g.rt > 1) end();
        return 1;
      }
      return 0;
    },
    tap: () => {},
    tick: (W, dt) => {
      if (gTick(g, dt)) {
        if (H7.el) H7.el.classList.toggle("blk", !!(typeof wblk == "function" && wblk()) && g.endT == null);
        return;
      }
      if (H7.el) H7.el.classList.remove("blk");
      if (g.tt < 0) return;
      if (g.ph == "pre") {
        if (typeof jgMesa == "function") return edStart();
        g.ph = "build";
        openStep();
        return;
      }
      if (H7.g !== g && g.ph != "end") return;
      if (g.fbt > 0) g.fbt -= dt;
      if (g.ph == "edit") {
        g.ED && g.ED.tick(dt);
      } else if (g.ph == "build") {
        g.td -= dt;
        if (g.td <= 0) pick(1);
        else timeUpd();
      } else if (g.ph == "exec") {
        if (g.coach) return; // 17.4: tutorial aberto, o palco espera
        if (g.wave) {
          g.wave.t += dt;
          if (curL() < g.wave.A * zone()[0] && g.wave.t > 0.35) g.waitT += dt;
        }
        if (g.hkO) {
          g.hkT -= dt;
          if (g.hkT <= 0) reply(1);
        } else if (g.pz) {
          // o anel fecha sozinho; passou do miolo, a pausa ficou longa demais
          g.pz.T += dt * g.pz.sp;
          if (g.pz.T >= 1) release("long");
        } else if (g.endW) {
          if (g.wave && g.wave.t > 2.4) finish();
        } else if (g.waitT > 3) {
          // silêncio: a fala sai sozinha, fora do tempo
          g.ex.q.push(0.15);
          fbk("Silêncio constrangedor…", "#ff5a6b");
          g.bi++;
          advance();
        }
        liveUpd();
      } else if (g.ph == "res") {
        g.rt += dt;
        if (g.rt > (mini ? 7 : 9)) end();
      }
    },
    ui: (X) => gOver(X, g),
  });
  WD.g = g;
}
// 8.0 · troca só o destaque dos botões de opção; devolve false se não houver botões para trocar
function h7Sel(root, sel) {
  const L = root ? root.querySelectorAll(".h7-c[data-i]") : [];
  if (!L.length) return false;
  L.forEach((b) => b.classList.toggle("on", +b.dataset.i == sel));
  return true;
}
// 2–3 motivos claros da nota
function h7Reasons(N, x) {
  const T = {
    coer: ["setup e punchline casaram", "a punchline não conversou com o setup"],
    timing: ["timing afiado: respeitou cada risada", "pisou nas risadas e perdeu o tempo"],
    orig: ["material inédito na temporada", "repetiu " + ((x.origW && x.origW[0]) || "material")],
    improv: ["respondeu o imprevisto na hora", "travou no imprevisto"],
    tema: ["tudo dentro do tema", "fugiu do que o episódio pedia"],
    combo: ["história bem desenvolvida: as peças conversam", "peças brigando entre si"],
    cria: ["arriscou e a ideia surpreendeu", "caminho seguro demais, sem surpresa"],
    talento: ["persona sob medida para o seu talento", "persona acima do seu talento"],
    plateia: ["plateia no chão", "plateia fria"],
    escolha: ["emoções certas para cada fala", "emoções fora da cena"],
    inten: ["intensidade na medida", "passou do ponto (ou faltou entrega)"],
    arco: ["personagem com arco e coerência", "personagem de uma nota só"],
    fuga: ["fugiu do zumbi com estilo", "virou lanche do zumbi"],
  };
  const ks = Object.keys(N).filter((k) => T[k]),
    IW = { timing: 1.2, coer: 1.1, escolha: 1.1, inten: 1.1, plateia: 1.05, improv: 1, fuga: 1, combo: 0.95, cria: 0.9, arco: 0.95, tema: 0.9, talento: 0.85, orig: 0.8 },
    hi = ks.slice().sort((a, b) => N[b] * (IW[b] || 1) - N[a] * (IW[a] || 1)),
    lo = ks.slice().sort((a, b) => N[a] - N[b]),
    R = [];
  const av = ks.reduce((a, k) => a + N[k], 0) / Math.max(1, ks.length),
    nPos = av >= 72 ? 2 : av >= 55 ? 1 : 0;
  if (x.bomb) R.push([1, "combo bomba: " + x.bomb.n]);
  if (x.flop) R.push([1, "flop engraçado salvou a noite"]);
  for (const k of hi) {
    if (R.filter((y) => y[0] > 0).length >= Math.max(1, nPos) || (nPos == 0 && R.length)) break;
    if (N[k] >= 65) R.push([1, T[k][0]]);
  }
  for (const k of lo) {
    if (R.length >= 3) break;
    if (N[k] < 55) R.push([-1, T[k][1]]);
  }
  if (R.length < 2) R.push(N[hi[0]] >= 50 ? [1, T[hi[0]][0]] : [-1, T[lo[0]][1]]);
  return R.slice(0, 3);
}

// ---------- 3. GAMES.cena7 (novela) e terror7 ----------
const C7EMO = {
  choro: { ic: "😭", n: "Choro" },
  furia: { ic: "😡", n: "Fúria" },
  choque: { ic: "😱", n: "Choque" },
  deboche: { ic: "😏", n: "Deboche" },
  contida: { ic: "😶", n: "Olhar contido", need: ["atu", 65] },
  comico: { ic: "🤪", n: "Virada cômica", need: ["hum", 65] },
};
const C7INT = { sutil: [0.2, 0.42], forte: [0.48, 0.7], explosao: [0.72, 0.9] };
// 17.3: a intensidade é escolhida (lendo a fala), não segurada numa barra
const C7NIV = [
  { k: "sutil", ic: "🤫", n: "Contida" },
  { k: "forte", ic: "😤", n: "Firme" },
  { k: "explosao", ic: "🤯", n: "Explosiva" },
];
const C7N = {
  papel: [
    { id: "moc", ic: "😢", n: "Mocinha Sofredora", d: "sofre com classe", pr: { choro: 0.15, choque: 0.1, contida: 0.1 } },
    { id: "vil", ic: "💄", n: "Vilã de Batom", d: "nunca perde a pose", pr: { deboche: 0.15, furia: 0.12, contida: 0.05 } },
    { id: "gem", ic: "👯", n: "Gêmea Trambiqueira", d: "mente até dormindo", pr: { comico: 0.15, deboche: 0.1, choque: 0.05 } },
  ],
  obj: [
    { id: "vin", ic: "🗡️", n: "Vingança", e: ["furia", "deboche"] },
    { id: "seg", ic: "🤐", n: "Esconder um segredo", e: ["contida", "choque"] },
    { id: "amo", ic: "💔", n: "Reconquistar o amor", e: ["choro", "contida"] },
  ],
  falas: [
    ["Eu sei de tudo. Eu li o seu diário… e ainda corrigi a gramática.", { choque: 0.9, deboche: 0.8, furia: 0.7, comico: 0.8 }, "forte"],
    ["Você achou mesmo que ia casar com ele? Ele é meu desde o capítulo um.", { furia: 1, deboche: 0.8, choro: 0.5, contida: 0.6 }, "forte"],
    ["Mamãe deixou a mansão pra mim. Pra você, deixou o gato.", { choque: 0.9, choro: 0.8, comico: 0.8, furia: 0.6 }, "explosao"],
    ["Some daqui. E leva essas pérolas falsas junto.", { deboche: 1, contida: 0.85, furia: 0.7 }, "sutil"],
    ["Eu nunca te amei. Era tudo pela herança.", { choro: 1, contida: 0.85, furia: 0.7 }, "explosao"],
    ["Olha nos meus olhos e diz que não sente nada.", { contida: 1, choro: 0.8, deboche: 0.5 }, "sutil"],
    ["Você vai pagar por cada lágrima que eu derramei. Com juros.", { deboche: 0.9, furia: 0.8, choque: 0.5 }, "forte"],
  ],
  vira: [
    ["REVIRAVOLTA: ela é sua irmã gêmea!", "Isso mesmo, maninha. Mesma mãe, mesma peruca, mesmo marido.", { choque: 1, comico: 0.9, furia: 0.7 }, "explosao"],
    ["REVIRAVOLTA: você perdeu a memória!", "Você não lembra de mim? Eu sou a sua esposa… há doze anos.", { choque: 0.9, choro: 0.8, contida: 0.75, comico: 0.6 }, "forte"],
    ["REVIRAVOLTA: o testamento é do papagaio!", "O advogado leu: fica tudo pro Lorinho. Ele já pediu uma piscina.", { comico: 1, choque: 0.8, furia: 0.8, deboche: 0.6 }, "forte"],
  ],
};
const C7T = {
  papel: [
    { id: "fin", ic: "🔦", n: "A Final Girl", d: "corre e sobrevive", pr: { choque: 0.15, furia: 0.1 } },
    { id: "cet", ic: "🙄", n: "A Cética", d: "não acredita em nada", pr: { deboche: 0.15, contida: 0.1 } },
    { id: "med", ic: "🔮", n: "A Médium Escandalosa", d: "sente tudo, grita tudo", pr: { comico: 0.12, choro: 0.08, choque: 0.08 } },
  ],
  obj: [
    { id: "sob", ic: "🏃", n: "Sobreviver", e: ["choque", "furia"] },
    { id: "sal", ic: "🫂", n: "Salvar a amiga", e: ["choro", "furia"] },
    { id: "ver", ic: "🕯️", n: "Descobrir a verdade", e: ["contida", "deboche"] },
  ],
  falas: [
    ["Tem alguém… atrás de você.", { choque: 1, contida: 0.7, choro: 0.5 }, "sutil"],
    ["A Noiva do Brejo voltou. E ela quer o vestido de volta.", { choque: 0.9, comico: 0.8, deboche: 0.7 }, "forte"],
    ["Não abre essa porta! Eu ouvi um gemido lá dentro!", { choque: 0.8, choro: 0.6, furia: 0.5 }, "forte"],
    ["O celular tá sem sinal… e a luz acabou.", { contida: 0.9, choque: 0.7, choro: 0.6 }, "sutil"],
    ["Ela tá aqui dentro. Dentro da casa. Com a gente.", { choque: 1, choro: 0.8 }, "explosao"],
  ],
  vira: [
    ["REVIRAVOLTA: o zumbi é o seu ex!", "Oi, amor… voltei. E dessa vez eu não vou embora.", { furia: 1, comico: 1, deboche: 0.9, choque: 0.7 }, "forte"],
    ["REVIRAVOLTA: a sua amiga foi mordida!", "Eu tô bem… só tô com uma vontade estranha de comer o seu cérebro.", { choque: 1, choro: 0.9, comico: 0.7 }, "explosao"],
  ],
};
// 9.1 · conclusões da cena (peças da mesa de montagem): e = emoções que fecham bem
const C7FIM = {
  n: [
    { id: "tapa", ic: "👋", n: "Tapa e saída", e: ["furia", "deboche"] },
    { id: "beijo", ic: "💋", n: "Beijo roubado", e: ["choro", "contida"] },
    { id: "gancho", ic: "📺", n: "Gancho pro próximo capítulo", e: ["choque", "contida"] },
    { id: "risada", ic: "😈", n: "Gargalhada de vilã", e: ["deboche", "comico"] },
  ],
  t: [
    { id: "grito", ic: "😱", n: "Grito final", e: ["choque", "choro"] },
    { id: "porta", ic: "🚪", n: "Porta batida na cara dele", e: ["furia", "deboche"] },
    { id: "vela", ic: "🕯️", n: "Sopra a vela no escuro", e: ["contida", "choque"] },
    { id: "selfie", ic: "🤳", n: "Selfie com o zumbi", e: ["comico", "deboche"] },
  ],
};
const C7IMP = [
  { id: "puxa", ic: "🎭", n: "Puxar a fala dela", t: "Querida, você ia dizer que me odeia, não ia? Então diz!", st: "atu", r: { vil: 10, moc: 6 } },
  { id: "piada", ic: "🤪", n: "Transformar em piada", t: "Esqueceu? Normal. Eu também esqueci quem é você.", st: "hum", r: { gem: 15 } },
  { id: "olhar", ic: "😶", n: "Silêncio e olhar fixo", t: "(encara a colega em silêncio até ela lembrar)", st: "atu", r: { moc: 8, vil: 6 } },
  { id: "dire", ic: "🙋", n: "Olhar pra diretora", t: "(olha pra câmera) …Diretora? Qual era a fala dela?", st: null, r: {} },
];

function gCena7(o, cb) {
  o = o || {};
  const ter = !!(o.terror || (GFX && GFX.k == "terror7")),
    D = ter ? C7T : C7N,
    mini = !o.maxi,
    N = mini ? 2 : 3,
    TD = mini ? 9 : 12,
    sk = h7Sk("atu"),
    oth = S.qs.filter((i) => i != S.me),
    pid = oth.length ? P(oth) : S.me,
    me = qE(S.me, { x: 196, y: 140, dir: 1, fixed: 1, tag: 1 }),
    pa = qE(pid, { id: "pa", x: 124, y: 132, dir: 2, fixed: 1, tag: 1 }),
    zq = { o: Object.assign(typeof ro == "function" ? ro() : {}, { k: 13, wc: 9, ws: 3, oc: 9, ft: 8, ec: 0, et: 0 }) },
    zb = ter ? { id: "zb", q: zq, x: -30, y: 150, fixed: 1, tag: 1, name: "🧟", gray: 1 } : null,
    g = { tt: -3, title: "", ph: "pre", st: 0, sel: 0, td: TD, c: {}, sc: [], k: -1, fb: "", fbt: 0 };
  // as cenas: fala normal → reviravolta → imprevisto (novela: a colega esquece; terror: fuga do zumbi)
  const falas = h7Sh(D.falas),
    vira = P(D.vira);
  const scenes = [{ f: falas[0] }].concat(N >= 3 ? [{ f: [vira[1], vira[2], vira[3]], vira: vira[0] }] : []).concat([{ f: falas[1], imp: 1 }]);
  const pname = Q[pid] ? h7First(pid) : "a colega";
  let el = null;
  const fbk = (t, c) => {
    g.fb = t;
    g.fbc = c;
    g.fbt = 1.2;
    const f = el && el.querySelector(".h7-fb");
    if (f) {
      f.textContent = t;
      f.style.color = c;
      f.classList.remove("pop");
      void f.offsetWidth;
      f.classList.add("pop");
    }
  };
  // ---- etapa 1: papel e objetivo ----
  const castRender = () => {
    el = h7Root(g, "build cena" + (ter ? " ter" : ""));
    const k = g.st == 0 ? "papel" : "obj",
      L = D[k];
    el.innerHTML = `<div class=h7-box>
<header class=h7-h><div class=h7-t><small>${ter ? "🧟 A Noiva do Brejo" : "🎬 Novela das 9"} · ${g.st == 0 ? "papel" : "objetivo"}</small><b>${g.st == 0 ? "Quem é a sua personagem?" : "O que ela quer na cena?"}</b></div>
<ol class=h7-steps><li class="${g.st ? "done" : "now"}">${g.st ? "✓" : 1}</li><li class="${g.st ? "now" : ""}">2</li></ol></header>
<div class=h7-time><i style="transform:scaleX(${h7Cl(g.td / TD, 0, 1)})"></i></div>
<div class="h7-rack n3">${L.map((x, i) => `<button type=button class="h7-c${i == g.sel ? " on" : ""}" data-i=${i}><b class=h7-ic>${x.ic}</b><span class=h7-cn>${h7Esc(x.n)}</span><small>${x.d ? h7Esc(x.d) + " · " : ""}${(x.e || Object.keys(x.pr)).map((e) => C7EMO[e].ic).join(" ")}</small></button>`).join("")}</div></div>`;
    el.querySelectorAll(".h7-c").forEach((b) => {
      b.onclick = (ev) => {
        ev.stopPropagation();
        g.sel = +b.dataset.i;
        castPick();
      };
    });
  };
  const castPick = () => {
    const k = g.st == 0 ? "papel" : "obj";
    g.c[k] = D[k][g.sel];
    typeof snd == "function" && snd("hit");
    g.st++;
    g.sel = 0;
    g.td = TD;
    if (g.st >= 2) {
      me.emo = () => g.c.papel.ic;
      return nextScene();
    }
    castRender();
  };
  // ---- 9.1 · etapa 1 na mesa de montagem: personagem, objetivo, conflito, reviravolta e conclusão ----
  const edCena = () => {
    const pc = [],
      add = (k, x, o) => pc.push(Object.assign({ id: k + pc.length, k, x }, o)),
      top = (w) => Object.keys(w).sort((a, b) => w[b] - w[a])[0],
      cap = S.ep >= 1 ? 4 : 3;
    D.papel.forEach((x) => add("papel", x, { ic: x.ic, n: x.n, t: x.d, cost: Object.keys(x.pr).length >= 3 ? 2 : 1, q: { dra: x.id == "moc" || x.id == "fin" ? 3 : 2, coe: 2, imp: x.id == "vil" || x.id == "med" ? 3 : 1 } }));
    // 9.2: o objetivo não é mais um espaço: a prova dá o objetivo da cena (aparece no alto da mesa)
    const autoObj = P(D.obj);
    h7Sh(D.falas)
      .slice(0, cap)
      .forEach((f) => {
        const w = f[1];
        add("con", f, { ic: (C7EMO[top(w)] || {}).ic || "⚡", n: "Conflito: " + (C7EMO[top(w)] || {}).n, t: f[0], cost: f[2] == "explosao" ? 3 : f[2] == "forte" ? 2 : 1, q: { dra: f[2] == "explosao" ? 3 : 2, coe: Object.keys(w).length >= 4 ? 3 : 2, imp: f[2] == "sutil" ? 1 : 3 } });
      });
    if (!mini) D.vira.forEach((x) => add("vira", x, { ic: "🌀", n: x[0].replace(/^REVIRAVOLTA: /, ""), t: x[1], cost: 2, q: { dra: 2, coe: 1, imp: 3 } }));
    h7Sh((ter ? C7FIM.t : C7FIM.n).slice()).slice(0, cap).forEach((x) => add("fim", x, { ic: x.ic, n: x.n, cost: x.id == "gancho" || x.id == "selfie" ? 2 : 1, q: { dra: x.e.includes("choro") || x.e.includes("choque") ? 3 : 1, coe: 2, imp: x.id == "tapa" || x.id == "porta" || x.id == "selfie" ? 3 : 2 } }));
    const wv = (f, e) => Math.max(...e.map((k) => f[1][k] || 0)),
      lvl = (m) => (m >= 0.9 ? 3 : m >= 0.75 ? 2 : m >= 0.55 ? 1 : 0);
    const fit0 = (k, p, pl) => {
      const L = [],
        x = p.x;
      if (k == "papel" && pl.obj) L.push(x.pr && pl.obj.x.e.some((e) => x.pr[e]) ? 3 : 1);
      if (k == "obj") {
        if (pl.papel) L.push(pl.papel.x.pr && x.e.some((e) => pl.papel.x.pr[e]) ? 3 : 1);
        if (pl.con) L.push(lvl(wv(pl.con.x, x.e)));
        if (pl.fim) L.push(pl.fim.x.e.some((e) => x.e.includes(e)) ? 3 : 1);
      }
      if (k == "con" && pl.obj) L.push(lvl(wv(x, pl.obj.x.e)));
      if (k == "vira") {
        // sem conflito, a reviravolta não tem o que virar
        if (!pl.con) return 0;
        L.push(Object.keys(x[2]).some((e) => x[2][e] >= 0.8 && (pl.con.x[1][e] || 0) >= 0.8) ? 3 : 2);
        if (pl.obj) L.push(lvl(Math.max(...pl.obj.x.e.map((e) => x[2][e] || 0))));
      }
      if (k == "con" && pl.vira) L.push(Object.keys(pl.vira.x[2]).some((e) => pl.vira.x[2][e] >= 0.8 && (x[1][e] || 0) >= 0.8) ? 3 : 2);
      if (k == "fim") {
        if (pl.obj) L.push(x.e.some((e) => pl.obj.x.e.includes(e)) ? 3 : 1);
        if (pl.papel && pl.papel.x.pr) L.push(x.e.some((e) => pl.papel.x.pr[e]) ? 3 : 2);
      }
      if (!L.length) return null;
      return L.includes(0) ? 0 : Math.round(L.reduce((a, b) => a + b, 0) / L.length);
    };
    const fit = (k, p, pl) => fit0(k, p, Object.assign({ obj: { x: autoObj } }, pl));
    const slots = [["papel", "Personagem", "🎭"], ["con", "Conflito", "⚡"], ["vira", "Reviravolta", "🌀"], ["fim", "Final", "🎬"]].filter((x) => !mini || x[0] != "vira").map(([k, nm, ic]) => ({ k, n: nm, ic })),
      budget = mini ? 5 : 7;
    g.ph = "edit";
    g.ED = jgMesa(
      g,
      {
        modo: "cena",
        ic: ter ? "🧟" : "🎬",
        n: ter ? "Filme de Terror" : "Novela das 9",
        brief: `Objetivo da cena: ${autoObj.ic} ${autoObj.n}`,
        slots,
        pieces: pc,
        stats: [["dra", "🎭", "Drama"], ["coe", "🧩", "Coerência"], ["imp", "💥", "Impacto"]],
        budget,
        time: mini ? 55 : 75,
        fit,
        mini,
        art: ter ? "terror" : "novela",
        par: pid,
      },
      (res) => {
        const pl = res.pl;
        g.ed = res;
        g.c.papel = pl.papel.x;
        g.c.obj = autoObj;
        g.c.fim = pl.fim && pl.fim.x;
        // a cena montada vira a gravação: o conflito abre, a reviravolta (se houver) vem no meio
        scenes[0] = { f: pl.con.x };
        const vi = scenes.findIndex((z) => z.vira);
        if (pl.vira && vi >= 0) scenes[vi] = { f: [pl.vira.x[1], pl.vira.x[2], pl.vira.x[3]], vira: pl.vira.x[0] };
        g.st = 2;
        g.sel = 0;
        me.emo = () => g.c.papel.ic;
        nextScene();
      }
    );
  };
  // ---- etapa 2: as cenas ----
  const emoList = () =>
    Object.keys(C7EMO).map((e) => {
      const x = C7EMO[e],
        lock = x.need && h7St(x.need[0]) < x.need[1];
      return { e, ic: x.ic, n: x.n, lock, need: x.need };
    });
  const nextScene = () => {
    g.k++;
    if (g.k >= scenes.length) return finish();
    const s = scenes[g.k];
    g.cur = { s, f: s.f };
    pa.pose = 0;
    if (s.vira) {
      g.ph = "vira";
      g.pt = 2.2;
      fbk("🌀 " + s.vira, "#ff2bd6");
      typeof fxShake == "function" && fxShake(2, 0.3);
    } else if (s.imp && ter) {
      startChase();
      return;
    } else if (s.imp) {
      g.ph = "imp";
      g.opts = h7Sh(C7IMP);
      g.sel = 0;
      g.td0 = g.td = TD * 0.8;
    } else {
      g.ph = "line";
      g.pt = 1.6;
    }
    sceneRender();
  };
  const sceneRender = () => {
    el = h7Root(g, "live cena" + (ter ? " ter" : ""));
    const c = g.cur,
      ph = g.ph;
    let body = "";
    if (ph == "imp") {
      body = `<p class=hk><b>😳</b>${h7Esc(pname)} esqueceu a fala! A câmera continua rodando…</p></div><div class=h7-hk>${g.opts
        .map((x, i) => `<button type=button class="h7-c${i == g.sel ? " on" : ""}" data-i=${i}><span class=h7-cn>${h7Esc(x.t)}</span></button>`)
        .join("")}</div><div class=h7-time><i></i></div>`;
    } else {
      const line = ph == "vira" ? "" : `<p><b>🎬</b><span class=who>${h7Esc(pname)}:</span> “${h7Esc(c.f[0])}”</p>`;
      body = `${ph == "vira" ? `<p class=hk><b>🌀</b>${h7Esc(c.s.vira)}</p>` : line}</div>`;
      if (ph == "emo")
        body += `<div class=h7-hk>${g.opts
          .map((x, i) => `<button type=button class="h7-c sm${i == g.sel ? " on" : ""}${x.lock ? " lock" : ""}" data-i=${i} ${x.lock ? "disabled" : ""}><b class=h7-ic>${x.lock ? "🔒" : x.ic}</b><span class=h7-cn>${h7Esc(x.n)}</span>${x.lock ? `<em>${x.need[0] == "hum" ? "Humor" : "Atuação"} ${x.need[1]}</em>` : ""}</button>`)
          .join("")}</div><div class=h7-time><i></i></div>`;
      if (ph == "int")
        body += `<p class=h7-dica>Qual intensidade a fala pede?</p><div class="h7-hk h7-niv">${g.opts.map((x, i) => `<button type=button class="h7-c sm${i == g.sel ? " on" : ""}" data-i=${i}><b class=h7-ic>${x.ic}</b><span class=h7-cn>${h7Esc(x.n)}</span></button>`).join("")}</div><div class=h7-time><i></i></div>`;
    }
    el.innerHTML = `<div class=h7-live><div class=h7-say>${body}<div class=h7-fb></div><div class=h7-sc>${scenes.map((_, i) => `<i class="${i < g.k ? "d" : i == g.k ? "n" : ""}"></i>`).join("")}</div></div>`;
    el.querySelectorAll(".h7-hk .h7-c").forEach((b) => {
      b.onclick = (ev) => {
        ev.stopPropagation();
        if (b.disabled) return;
        g.sel = +b.dataset.i;
        g.ph == "imp" ? impPick() : g.ph == "int" ? intRelease() : emoPick();
      };
    });
    const mic = el.querySelector(".h7-mic");
    if (mic) {
      mic.onpointerdown = (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
        g.ptr = 1;
      };
      const up = () => (g.ptr = 0);
      mic.onpointerup = up;
      mic.onpointerleave = up;
      mic.onpointercancel = up;
    }
    upd();
  };
  const upd = () => {
    if (!el) return;
    const mt = el.querySelector(".h7-mt");
    if (mt && g.iz) {
      const [a, b] = g.iz.band;
      mt.querySelector("i").style.width = g.iz.T * 100 + "%";
      mt.querySelector("u").style.left = g.iz.T * 100 + "%";
      const bd = mt.querySelector(".bd");
      bd.style.left = a * 100 + "%";
      bd.style.width = (b - a) * 100 + "%";
      mt.classList.toggle("hot", g.iz.T > b);
    }
    const tm = el.querySelector(".h7-hk + .h7-time i");
    if (tm) tm.style.transform = `scaleX(${h7Cl(g.td / g.td0, 0, 1)})`;
  };
  const emoOpen = () => {
    g.ph = "emo";
    g.opts = emoList();
    g.sel = g.opts.findIndex((x) => !x.lock);
    g.td0 = g.td = (mini ? 6 : 7) * (1 + 0.3 * sk);
    sceneRender();
    h7Coach(g, "emo");
  };
  const emoPick = (auto) => {
    if (g.ph != "emo") return;
    const x = auto ? null : g.opts[g.sel];
    if (x && x.lock) return;
    const f = g.cur.f;
    if (!x) {
      g.sc.push({ emo: null, e: 0.1, i: 0.1 });
      fbk("🎬 Travou na cena!", "#ff5a6b");
      g.ph = "cut";
      g.pt = 1.3;
      return sceneRender();
    }
    const fit = h7Cl((f[1][x.e] || 0.15) + (g.c.papel.pr[x.e] || 0), 0, 1);
    g.cur.emo = x.e;
    g.cur.fit = fit;
    const tgt = x.e == "contida" ? "sutil" : x.e == "comico" ? "forte" : f[2],
      [a, b] = C7INT[tgt],
      w = 0.035 * (1 + sk);
    // 17.3: sem barra de segurar: escolha a intensidade lendo a fala (contida, firme ou explosiva)
    g.iz = { tgt, a, b, w };
    g.opts = C7NIV.map((x) => Object.assign({}, x));
    g.sel = 0;
    g.td0 = g.td = (mini ? 5 : 6) * (1 + 0.3 * sk);
    g.ph = "int";
    g.idle = 0;
    say(S.me, x.ic, 1);
    sceneRender();
    h7Coach(g, "int");
  };
  const intRelease = (auto) => {
    const z = g.iz;
    if (!z || g.ph != "int") return;
    const ord = C7NIV.map((x) => x.k),
      x = auto ? null : g.opts[g.sel],
      d = x ? ord.indexOf(x.k) - ord.indexOf(z.tgt) : 0;
    let q, t, c;
    if (!x) (q = 0.15), (t = "Sem entrega nenhuma"), (c = "#ff9f43"), (auto = "none");
    else if (d == 0) (q = 1), (t = "NA MEDIDA!"), (c = "#3ddc97");
    else if (d >= 2) (q = 0.05), (t = "CANASTRONA!"), (c = "#ff5a6b"), (auto = "can");
    else if (d == 1) (q = 0.5 + 0.1 * sk), (t = "Exagerou…"), (c = "#ff9f43");
    else if (d == -1) (q = 0.5 + 0.1 * sk), (t = "Faltou entrega"), (c = "#ff9f43");
    else (q = 0.2), (t = "Apagada demais"), (c = "#ff9f43");
    g.iz = null;
    const fit = g.cur.fit;
    g.sc.push({ emo: g.cur.emo, e: fit, i: q });
    const good = fit >= 0.75 && q >= 0.8;
    fbk(good ? P(["🎬 CORTA! Perfeito!", "🏆 Digna de prêmio!", "🎬 Que entrega!"]) : fit < 0.5 ? "🎬 Emoção fora da cena" : t, good ? "#ffd24a" : c);
    me.pose = good ? 3 : fit < 0.5 ? 0 : 4;
    if (auto == "can") me.sfr = 31;
    if (good) typeof confetti == "function" && WD && confetti(WD, 20, me.x - 30, me.x + 30, 60);
    typeof snd == "function" && snd(good ? "win" : "miss");
    g.ph = "cut";
    g.pt = 2.4;
    sceneRender();
  };
  const impPick = (auto) => {
    if (g.ph != "imp") return;
    const x = auto ? C7IMP[3] : g.opts[g.sel],
      st = x.st ? h7St(x.st) : 30,
      s = h7Cl(auto ? 10 : 25 + st * 0.55 + (x.r[g.c.papel.id] || 0) + R(-8, 8), 0, 100);
    g.imp = s;
    const ok = s >= 60;
    fbk(ok ? `${pname} lembrou e a cena cresceu!` : `${pname} riu… a diretora quase cortou`, ok ? "#3ddc97" : "#ff9f43");
    say(S.me, x.t.length > 50 ? x.ic : x.t, 1);
    g.ph = "line";
    g.pt = 1.8;
    sceneRender();
  };
  // ---- terror: fuga do zumbi até a marca ----
  const startChase = () => {
    g.ph = "chase";
    g.ct = 0;
    g.hits = 0;
    // tudo dentro do quadro estreito do celular: marca de um lado, zumbi surgindo do outro
    const sd = P([96, 224]);
    g.mq = [[sd, R(150, 170)], [320 - sd, R(112, 130)]]; // duas marcas: a câmera acompanha a fuga de um lado ao outro
    g.mk = g.mq.shift();
    me.x = 160;
    me.y = 150;
    zb.x = 320 - sd;
    zb.y = 160;
    h7Root(g, "live cena ter chase").innerHTML = `<div class=h7-live><div class=h7-say><p class=hk><b>🧟</b>O zumbi está solto no set!</p><div class=h7-fb></div></div></div>`;
    el = H7.el;
    typeof fxShake == "function" && fxShake(2, 0.3);
    h7Coach(g, "fuga");
  };
  const chaseTick = (W, dt) => {
    g.ct += dt;
    gMove(g, me, dt, 78 * (1 + 0.2 * sk), { x0: 24, x1: 296, y0: 104, y1: 176 });
    const dx = me.x - zb.x,
      dy = me.y - zb.y,
      d = Math.hypot(dx, dy) || 1,
      sp = (40 + (S.dif || 0) * 5) * (1 - 0.15 * sk);
    zb.x += (dx / d) * sp * dt;
    zb.y += (dy / d) * sp * dt;
    zb.mov = 1;
    zb.dir = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 1 : 2) : dy < 0 ? 3 : 0;
    if (d < 13 && !(g.ic > 0)) {
      g.hits++;
      g.ic = 1.3;
      W.flash = 0.25;
      typeof snd == "function" && snd("miss");
      fbk("😱 SUSTO!", "#ff2d55");
      zb.x -= (dx / d) * 40;
    }
    if (g.ic > 0) g.ic -= dt;
    let arrived = Math.hypot(me.x - g.mk[0], (me.y - g.mk[1]) * 1.3) < 10;
    if (arrived && g.mq.length) {
      g.mk = g.mq.shift();
      arrived = false;
      typeof snd == "function" && snd("hit");
    }
    if (arrived || g.ct > 11) {
      me.mov = 0;
      g.fuga = h7Cl((arrived ? 100 : 30 - g.mq.length * 15) - g.hits * 22 - Math.max(0, g.ct - 5) * 4, 0, 100);
      fbk(arrived ? (g.hits ? "Chegou… com susto" : "ESCAPOU!") : "O zumbi te alcançou!", arrived && !g.hits ? "#3ddc97" : "#ff9f43");
      zb.x = g.mk[0] < 160 ? 340 : -40;
      g.ph = "line";
      g.pt = 1.6;
      pa.x = h7Cl(g.mk[0] + (g.mk[0] > 160 ? -30 : 30), 30, 290);
      pa.y = g.mk[1];
      sceneRender();
    }
  };
  // ---- resultado ----
  const finish = () => {
    const L = g.sc,
      escolha = (100 * L.reduce((a, x) => a + x.e, 0)) / Math.max(1, L.length),
      inten = (100 * L.reduce((a, x) => a + x.i, 0)) / Math.max(1, L.length),
      emos = L.map((x) => x.emo).filter(Boolean),
      vari = new Set(emos).size,
      last = emos[emos.length - 1],
      arco = h7Cl(40 + (vari >= Math.min(3, L.length) ? 30 : vari >= 2 ? 15 : -10) + (g.c.obj.e.includes(last) ? 30 : 0) + (g.c.fim && g.c.fim.e.includes(last) ? 10 : 0), 0, 100),
      N = { escolha, inten, arco };
    if (g.ed) N.roteiro = g.ed.prod;
    if (ter) N.fuga = g.fuga == null ? 40 : g.fuga;
    else N.improv = g.imp == null ? 40 : g.imp;
    const p = Math.round(h7Cl(g.ed ? 0.28 * escolha + 0.24 * inten + 0.17 * (ter ? N.fuga : N.improv) + 0.11 * arco + 0.2 * N.roteiro : 0.35 * escolha + 0.3 * inten + 0.2 * (ter ? N.fuga : N.improv) + 0.15 * arco, 0, 100)),
      R = h7Reasons(N, {});
    try {
      S.mx7 = { ep: S.ep, k: GFX && GFX.k, v: ter ? "terror" : "novela", p, notas: N, fit: Math.round(escolha) / 100, razoes: R, papel: g.c.papel.n, obj: g.c.obj.n };
    } catch (e) {}
    g.res = { p, N, R };
    g.ph = "res";
    g.rt = 0;
    el = h7Root(g, "res");
    const LB = { escolha: "Emoção certa", inten: "Intensidade", improv: "Imprevisto", fuga: "Fuga do zumbi", arco: "Arco da personagem", roteiro: "Cenário montado" };
    el.innerHTML = `<div class=h7-ficha><small>${ter ? "🧟 Filme de Terror" : "🎬 Novela das 9"} · ${h7Esc(pname)} contracenou</small>
<h3>${g.c.papel.ic} ${h7Esc(g.c.papel.n)} · ${g.c.obj.ic} ${h7Esc(g.c.obj.n)}</h3>${typeof jgStrip == "function" ? jgStrip(g.ed) : ""}
<blockquote>${L.map((x, i) => `<p>Cena ${i + 1}: ${x.emo ? C7EMO[x.emo].ic + " " + C7EMO[x.emo].n : "🫥 travou"} · ${x.i >= 0.8 ? "na medida" : x.i <= 0.1 ? "canastrona" : x.i < 0.5 ? "fraca" : "ok"}</p>`).join("")}</blockquote>
<div class=h7-bars>${Object.keys(N).map((k, i) => `<div class=h7-bar><span>${LB[k]}</span><i><u style="--w:${Math.round(N[k])}%;--d:${i * 0.08}s"></u></i><b>${Math.round(N[k])}</b></div>`).join("")}</div>
<ul class=h7-why>${R.map((x) => `<li class=${x[0] > 0 ? "y" : "n"}><b>${x[0] > 0 ? "✓" : "✗"}</b>${h7Esc(x[1])}</li>`).join("")}</ul>
<div class=h7-ft><span class=h7-p>${p}</span><button type=button class="btn h7-ok">▶ Continuar</button></div></div>`;
    el.querySelector(".h7-ok").onclick = (ev) => {
      ev.stopPropagation();
      if (g.rt > 1) end();
    };
  };
  const end = () => {
    if (g.ph == "end") return;
    g.ph = "end";
    h7Close();
    gFin(g, g.res.p, cb);
  };
  world({
    kind: "game",
    cine: 1,
    ttl: ter ? "A NOIVA DO BREJO" : "NOVELA DAS 9",
    // 17.1: o terror é gravado no Castelo do Brejo (cenário em estudio23.js)
    bg: ter && typeof E23SET != "undefined" ? (X) => E23SET.castelo.bg(X) : bgSet,
    fx: (X, t, W) => {
      if (ter && typeof E23SET != "undefined") E23SET.castelo.fx(X, t);
      else fxSet(X, t, W);
      if (g.ph == "chase" && g.mk) {
        const [x, y] = g.mk,
          b = Math.sin(t * 8) > 0;
        F(X, x - 6, y - 1, 13, 3, b ? "#ffd24a" : "#ff2bd6");
        F(X, x - 1, y - 6, 3, 13, b ? "#ffd24a" : "#ff2bd6");
        typeof glow == "function" && glow(X, x, y, 10, "#ffd24a", 0.3);
      }
    },
    ents: [pa, me].concat(zb ? [zb] : []),
    top: ter && typeof E23SET != "undefined" ? (X, t) => E23SET.castelo.fr(X, t) : undefined,
    hint: "",
    onKey: (k, ev) => {
      if (g.tt < 0) return 0;
      const ok = k == "e" || k == " " || k == "enter";
      if (g.ph == "edit") return g.ED ? g.ED.key(k, ev) : 0;
      const menu = g.ph == "cast" || g.ph == "emo" || g.ph == "imp" || g.ph == "int";
      if (menu) {
        const n = g.ph == "cast" ? 3 : g.opts.length;
        const step = (d) => {
          let i = g.sel;
          for (let j = 0; j < n; j++) {
            i = (i + d + n) % n;
            if (!(g.opts && g.ph == "emo" && g.opts[i].lock)) break;
          }
          g.sel = i;
        };
        if (k == "arrowleft" || k == "a" || k == "arrowup" || k == "w") step(-1);
        else if (k == "arrowright" || k == "d" || k == "arrowdown" || k == "s") step(1);
        else if (ok) {
          if (ev && ev.repeat) return 1;
          g.ph == "cast" ? castPick() : g.ph == "emo" ? emoPick() : g.ph == "int" ? intRelease() : impPick();
          return 1;
        } else return 0;
        typeof snd == "function" && snd("tick");
        // 8.0: as setas só trocam o destaque (redesenhar a tela inteira fazia piscar)
        if (!h7Sel(el, g.sel)) g.ph == "cast" ? castRender() : sceneRender();
        return 1;
      }
      if (g.ph == "res" && ok) {
        if (g.rt > 1) end();
        return 1;
      }
      return 0;
    },
    tap: (x, y) => {
      if (g.ph == "chase") g.tg = [x, y];
    },
    tick: (W, dt) => {
      if (gTick(g, dt)) {
        if (H7.el) H7.el.classList.toggle("blk", !!(typeof wblk == "function" && wblk()) && g.endT == null);
        return;
      }
      if (H7.el) H7.el.classList.remove("blk");
      if (g.tt < 0) return;
      if (g.ph == "pre") {
        if (typeof jgMesa == "function") return edCena();
        g.ph = "cast";
        castRender();
        return;
      }
      if (g.ph == "edit") {
        if (H7.g === g && g.ED) g.ED.tick(dt);
        return;
      }
      if (H7.g !== g && g.ph != "end") return;
      if (g.coach) return; // 17.4: tutorial aberto, a cena espera
      if (g.ph == "cast") {
        g.td -= dt;
        if (g.td <= 0) castPick();
        const t = el && el.querySelector(".h7-time i");
        if (t) t.style.transform = `scaleX(${h7Cl(g.td / TD, 0, 1)})`;
      } else if (g.ph == "vira") {
        g.pt -= dt;
        if (g.pt <= 0) {
          g.ph = "line";
          g.pt = 1.6;
          sceneRender();
        }
      } else if (g.ph == "line") {
        g.pt -= dt;
        pa.pose = Math.sin(g.pt * 9) > 0.3 ? 4 : 0;
        if (g.pt <= 0) emoOpen();
      } else if (g.ph == "emo" || g.ph == "imp") {
        g.td -= dt;
        if (g.td <= 0) g.ph == "emo" ? emoPick(1) : impPick(1);
        upd();
      } else if (g.ph == "int") {
        g.td -= dt;
        if (g.td <= 0) intRelease(1);
        upd();
      } else if (g.ph == "chase") chaseTick(W, dt);
      else if (g.ph == "cut") {
        g.pt -= dt;
        if (g.pt <= 0) {
          me.pose = 0;
          me.sfr = 0;
          nextScene();
        }
      } else if (g.ph == "res") {
        g.rt += dt;
        if (g.rt > (mini ? 7 : 9)) end();
      }
      if (g.fbt > 0) g.fbt -= dt;
    },
    ui: (X) => gOver(X, g),
  });
  WD.g = g;
}

// ---------- 4. registro: jogos, fichas do cartão, demonstrações e episódios ----------
GAMES.comedia7 = (o, cb) => gComedia7(Object.assign({ v: "imita" }, o), cb);
GAMES.roast7 = (o, cb) => gComedia7(Object.assign({}, o, { v: "roast" }), cb);
GAMES.veneno7 = (o, cb) => gComedia7(Object.assign({}, o, { v: "veneno" }), cb);
GAMES.comercial7 = (o, cb) => gComedia7(Object.assign({}, o, { v: "comercial" }), cb);
GAMES.cozinha7 = (o, cb) => gComedia7(Object.assign({}, o, { v: "cozinha" }), cb);
GAMES.marca7 = (o, cb) => gComedia7(Object.assign({}, o, { v: "marca" }), cb);
GAMES.cena7 = (o, cb) => gCena7(Object.assign({}, o, { terror: 0 }), cb);
GAMES.terror7 = (o, cb) => gCena7(Object.assign({}, o, { terror: 1 }), cb);
{
  const CK = { k: [["mouse", "monte o roteiro"], ["E", "falar"], ["E", "soltar a punchline"]]};
  const base = { cat: "criacao", demo: "comedia7", vk: "h7comedia", ...CK, obj: "Edite o número e solte as piadas no tempo da risada.", r: ["Sala de Roteiro: uma peça por parte. Tons vizinhos combinam ou brigam; ensaie para descobrir.", "No palco, fale quando a plateia parar de gargalhar 🤣 e ficar só sorrindo 😄.", "Antes da punchline um anel fecha: clique quando ele encostar no dourado."], rk: ["Plateia no chão", "Arrancou risadas", "Só grilos"] };
  const SPEC = {
    comedia7: { ic: "🎭", n: "Show de Imitações", go: "NO AR!" },
    roast7: { ic: "🔥", n: "Roast ao Vivo", go: "ACENDE A FOGUEIRA!" },
    veneno7: { ic: "🐍", n: "Veneno na Língua", go: "O VENENO ESTÁ SERVIDO!" },
    comercial7: { ic: "🧴", n: "Comercial de TV", go: "GRAVANDO!", rk: ["Esgotou nas lojas", "Vendeu bem", "Encalhou"] },
    cozinha7: { ic: "🍳", n: "Cozinha da Diva", go: "FOGO NO FOGÃO!", obj: "Edite o programa e solte as piadas no tempo da risada.", rk: ["Chef estrelada", "Prato honesto", "Queimou o arroz"] },
    marca7: { ic: "💋", n: "Drag Cosméticos", go: "LANÇA A MARCA!", obj: "Edite o comercial e venda no tempo certo.", rk: ["Marca de sucesso", "Vendeu bem", "Encalhou"] },
  };
  for (const k in SPEC) MG4S[k] = Object.assign({}, base, SPEC[k]);
  const CC = { cat: "atuacao", k: [["mouse", "monte o roteiro"], ["← → E", "escolher a emoção"], ["← → E", "escolher a intensidade"]]};
  MG4S.cena7 = Object.assign({}, CC, { ic: "🎬", n: "Novela das 9", demo: "cena7", vk: "h7cena", go: "AÇÃO!", obj: "Edite a cena e atue: emoção certa, na medida certa.", r: ["Sala de Roteiro: uma peça por parte. Ensaie para descobrir os tons que combinam.", "A colega fala: escolha a emoção.", "Depois escolha a intensidade que a fala pede: contida, firme ou explosiva. Passou muito do ponto é canastrona."], rk: ["Digna de prêmio", "Segurou a cena", "Canastrona"] });
  MG4S.terror7 = Object.assign({}, CC, { ic: "🧟", n: "Filme de Terror", demo: "terror7", vk: "h7terror", go: "CORRE!", k: CC.k.concat([["← ↑ ↓ →", "fugir"]]), obj: "Atue o terror: fuja do zumbi e reaja na medida.", r: ["Sala de Roteiro: uma peça por parte. Ensaie para descobrir os tons que combinam.", "Um zumbi de verdade persegue você até a marca ✚.", "Reaja às falas com a emoção e a intensidade certas."], rk: ["Rainha do grito", "Sobreviveu", "Virou lanche do zumbi"] });
  const SKH = ["hum", "o tempo da risada e da pausa fica mais largo; improviso genial com Humor 70+"];
  for (const k in SPEC) SKMAP[k] = SKH;
  SKMAP.cena7 = SKMAP.terror7 = ["atu", "mais tempo para escolher a emoção e a intensidade"];
  for (const k of Object.keys(SPEC)) SYFAM[k] = "fala";
  SYFAM.cena7 = SYFAM.terror7 = "ator";
  Object.keys(SPEC).concat(["cena7", "terror7"]).forEach((k) => GFX_TALKGAMES.add(k));
  const GH7 = GH;
  GH = function (k, o) {
    if (H7KEYS[k]) return "Edite o número e solte as piadas no tempo da risada.";
    if (k == "cena7" || k == "terror7") return "Edite a cena e atue cada momento na medida.";
    return GH7.apply(this, arguments);
  };
  // demonstrações do cartão (a do terror agora tem zumbi)
  const zq = () => (M4DEMO._zq = M4DEMO._zq || { o: Object.assign(typeof ro == "function" ? ro() : {}, { k: 13, wc: 9, ws: 3, oc: 9, ft: 8, ec: 0, et: 0 }) });
  // 17.2 · a Ilha de Edição: peças de quebra-cabeça entram uma a uma na fita, pino no buraco (0 → 1)
  const m4Jig = (X, u) => {
    M4F(X, 8, 46, 152, 16, "#12031c");
    const cols = ["#ff4fa8", "#ffd24a", "#2fd4c4", "#b07aff"];
    cols.forEach((col, i) => {
      const e = Math.max(0, Math.min(1, u * 5 - i)),
        x = Math.round(12 + i * 37),
        y = Math.round(14 + (48 - 14) * e);
      M4F(X, x - 1, y - 1, 35, 14, "#12031c");
      M4F(X, x, y, 33, 12, col);
      M4F(X, x, y, 33, 2, "#ffffff66");
      // pino da peça (encaixa no buraco da próxima)
      if (i < 3) M4F(X, x + 33, y + 4, 4, 4, col);
      if (i) M4F(X, x, y + 4, 4, 4, e >= 1 ? cols[i - 1] : "#12031c");
    });
    if (u > 0.85) for (let i = 0; i < 6; i++) m4Spark(X, 20 + i * 24, 40 + (i % 2) * 26, 2, "#ffffff");
    return 0;
  };
  // 17.5 · demos novas: plateia de carinhas + anel da pausa (comédia); cartas de emoção e de intensidade (novela/terror)
  const m4Cara = (X, x, y, md) => {
    // md 0 neutra · 1 sorriso · 2 gargalhada · 3 tédio
    M4F(X, x - 1, y - 1, 12, 12, "#12031c");
    M4F(X, x, y, 10, 10, md == 3 ? "#c9b98a" : "#ffd24a");
    M4F(X, x + 2, y + 3, 2, md == 2 ? 1 : 2, "#12031c");
    M4F(X, x + 6, y + 3, 2, md == 2 ? 1 : 2, "#12031c");
    if (md == 2) M4F(X, x + 2, y + 6, 6, 3, "#c01f3a");
    else if (md == 1) (M4F(X, x + 2, y + 6, 6, 1, "#12031c"), M4F(X, x + 1, y + 5, 1, 1, "#12031c"), M4F(X, x + 8, y + 5, 1, 1, "#12031c"));
    else M4F(X, x + 3, y + 7, 4, 1, "#12031c");
  };
  const m4Anel = (X, x, y, r, ok) => {
    X.lineWidth = 4;
    X.strokeStyle = "#ffd24a99";
    X.beginPath();
    X.arc(x, y, 9, 0, 6.3);
    X.stroke();
    X.lineWidth = 2;
    X.strokeStyle = ok ? "#3ddc97" : "#ffffff";
    X.beginPath();
    X.arc(x, y, Math.max(1, r), 0, 6.3);
    X.stroke();
  };
  const m4Cartas = (X, n, sel, cols, ics) => {
    for (let i = 0; i < n; i++) {
      const x = 56 + i * (n > 3 ? 26 : 34),
        on = i == sel;
      M4F(X, x - 1, (on ? 3 : 7) - 1, (n > 3 ? 22 : 30) + 2, 22, "#12031c");
      M4F(X, x, on ? 3 : 7, n > 3 ? 22 : 30, 20, on ? "#ffffff" : cols[i]);
      if (ics) for (let k = 0; k <= i; k++) M4F(X, x + 5 + k * 7, (on ? 3 : 7) + 8, 4, 4, on ? cols[i] : "#12031c");
    }
  };
  M4DEMO.comedia7 = (X, t, c) => {
    m4Stage(X, c);
    const T = 6,
      tt = t % T;
    if (tt < 2.2) return m4Jig(X, tt / 2.2);
    const u = tt - 2.2;
    // 1) piada: a plateia ri · 2) anel da pausa fecha no alvo e E · 3) gargalhada
    const md = u < 0.6 ? 2 : u < 2.3 ? 1 : 2; // gargalhada → sorriso (hora de falar) → anel → gargalhada
    for (let i = 0; i < 6; i++) m4Cara(X, 8 + i * 15, 6 + (i % 2) * 3, md);
    if (u >= 1 && u < 2.4) {
      const k = Math.min(1, (u - 1) / 1.2),
        r = 22 - 13 * k;
      m4Anel(X, 140, 22, r, k > 0.92);
    }
    m4Q(X, md == 2 ? 33 : 4, 60, 90, 0);
    if (u > 2.3 && u < 2.9) for (let i = 0; i < 6; i++) m4Spark(X, 10 + i * 15, 26 + (i % 2) * 6, 2, "#ffd24a");
    return u < 0.6 ? -1 : u < 1 ? 1 : 2;
  };
  M4DEMO.cena7 = (X, t, c) => {
    // a colega fala → cartas de emoção → cartas de intensidade (contida · firme · explosiva)
    m4Stage(X, c);
    const T = 7,
      tt = (t % T) - 2;
    if (tt < 0) return m4Jig(X, (tt + 2) / 2);
    const o = m4Other();
    if (o != null) m4Q(X, 0, 40, 90, 2, o);
    if (tt < 1.2) {
      M4F(X, 18, 6, 60, 14, "#ffffff");
      for (let i = 0; i < 4; i++) M4F(X, 22 + i * 13, 12, 9, 2, "#12031c");
      m4Q(X, 0, 120, 90, 1);
      return -1;
    }
    if (tt < 2.8) {
      m4Cartas(X, 4, tt > 1.9 ? 2 : -1, ["#4a8cff", "#ff2d55", "#ffd24a", "#9b6fff"]);
      m4Q(X, 0, 120, 90, 1);
      return 1;
    }
    m4Cartas(X, 3, tt > 3.8 ? 1 : -1, ["#4a8cff", "#ff9f43", "#ff2d55"], 1);
    m4Q(X, tt > 3.8 ? 3 : 4, 130, 90, 1);
    if (tt > 4) for (let i = 0; i < 4; i++) m4Spark(X, 70 + i * 14, 34 + (i % 2) * 6, 2, "#ffd24a");
    return 2;
  };
  M4DEMO.terror7 = (X, t, c) => {
    m4Stage(X, "#2a6a3a");
    const T = 8.4,
      tt = (t % T) - 2;
    if (tt < 0) return m4Jig(X, (tt + 2) / 2);
    M4F(X, 0, 0, 168, 96, "#0a1a1066");
    if (tt < 2.6) {
      const qx = 30 + Math.min(1, tt / 2.4) * 100,
        zx = qx - 34 + Math.sin(t * 3) * 2;
      const b = Math.sin(t * 8) > 0;
      M4F(X, 134, 87, 13, 3, b ? "#ffd24a" : "#ff2bd6");
      M4F(X, 139, 82, 3, 13, b ? "#ffd24a" : "#ff2bd6");
      X.save();
      X.filter = "saturate(0.4) hue-rotate(70deg) brightness(0.85)";
      try {
        m4Q(X, 10 + (Math.floor(t * 6) % 8), zx, 90, 2, zq());
      } catch (e) {}
      X.restore();
      m4Q(X, tt < 2.4 ? 10 + (Math.floor(t * 10) % 8) : 21, qx, 90, 2);
      return 3;
    }
    // chegou na marca: emoção (cartas) → intensidade (3 cartas)
    const v = tt - 2.6;
    m4Q(X, v > 2.6 ? 3 : 21, 136, 90, 1);
    if (v < 1.6) {
      m4Cartas(X, 4, v > 0.8 ? 3 : -1, ["#4a8cff", "#ff2d55", "#ffd24a", "#9b6fff"]);
      return 1;
    }
    m4Cartas(X, 3, v > 2.6 ? 2 : -1, ["#4a8cff", "#ff9f43", "#ff2d55"], 1);
    if (v > 2.7) for (let i = 0; i < 4; i++) m4Spark(X, 70 + i * 14, 34 + (i % 2) * 6, 2, "#ffd24a");
    return 2;
  };

}
// episódios: cada Maxi de humor/atuação aponta para a sua variante
{
  MAXIK[1] = ["comedia7", { v: "imita", title: "Show de Imitações!" }];
  MAXIK[3] = ["cena7", {}];
  MAXIK[5] = ["roast7", { v: "roast", title: "Roast ao vivo!" }];
  const XK = { "Veneno na Língua": ["veneno7", { v: "veneno" }], "Comercial de TV": ["comercial7", { v: "comercial" }], "Filme de Terror": ["terror7", { terror: 1 }], "Cozinha da Diva": ["cozinha7", { v: "cozinha" }], "Lance sua Marca": ["marca7", { v: "marca" }] };
  EPN.forEach((e) => {
    const x = XK[e.t];
    if (!x) return;
    e.xk = x;
    if (e._sy0) e._sy0.xk = x; // o plano da temporada restaura daqui
  });
}
// a cartela de resultado da Maxi mostra os motivos da nota do jogo
{
  const mr7 = maxRes;
  maxRes = function (p) {
    const r = mr7.apply(this, arguments);
    try {
      const m = S.mx7;
      if (m && m.p === p && m.ep === S.ep && m.razoes && typeof A != "undefined" && A) {
        const jc = A.querySelector(".jcm");
        if (jc) jc.insertAdjacentHTML("afterend", `<ul class=h7-why2>${m.razoes.map((x) => `<li>${x[0] > 0 ? "✓" : "✗"} ${h7Esc(x[1])}</li>`).join("")}</ul>`);
      }
    } catch (e) {}
    return r;
  };
}
// minis: "Piada Pronta" e "Cena Relâmpago" usam os jogos novos em versão curta; as vagas de substituição
// do plano da temporada deixam de trazer de volta o jogo da barrinha (piada) e o "corre pra marca" (cena)
{
  if (typeof MG4MI != "undefined") {
    if (MG4MI.piada) MG4MI.piada[0] = ["comedia7", { v: "imita", title: "Piada pronta!" }];
    if (MG4MI.cena) MG4MI.cena[0] = ["cena7", {}];
  }
  if (typeof MG4MX != "undefined") {
    MG4MX.piada = [["comedia7", { v: "imita" }]];
    MG4MX.stand = [["roast7", { v: "roast", title: "Roast ao vivo!" }], ["veneno7", { v: "veneno" }]];
    MG4MX.cena = [["cena7", {}]];
    MG4MX.novela = [["terror7", { terror: 1 }]];
    MG4MX.talk = [["comercial7", { v: "comercial" }]];
  }
}
