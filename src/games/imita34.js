// =====================================================================================
// imita34.js · 34.1 · SHOW DE IMITAÇÕES: o painel das famosas
// -------------------------------------------------------------------------------------
// O formato clássico: cada queen escolhe UMA famosa e fica nela até o fim, numa bancada, enquanto a Tina
// pergunta. Ler e clicar é só a metade: a outra metade é atuar.
//   escolha    carrossel com 26 figuras, a queen já vestida de cada uma
//   pergunta   achar a resposta que é DELA e soltar o fim da piada na hora certa (entrega)
//   trejeito   a mania da figura: bater cabelo, jogar chinelo, gritar gol… (7 jogos: seq alt mira furta bip segura corta)
//   cutucada   a vizinha abre a boca e você corta
//   bordão     esperar o anel e soltar no dourado
// O risômetro ao lado da Tina sobe e desce com tudo isso. Só existe como maxi challenge.
// Homenagem em caricatura: bordões e trejeitos conhecidos, sem inventar opinião nem história de ninguém.
// Usa o motor p33 (palco33.js). Arte 1:1 no mundo 320×192.
// =====================================================================================
const p34Bola = (X, x, y, r, c) => {
  for (let j = -r; j <= r; j++) {
    const k = Math.floor(Math.sqrt(r * r + r * 0.6 - j * j));
    F(X, Math.round(x) - k, Math.round(y) + j, k * 2 + 1, 1, c);
  }
};
const p34Boneco = (X, e, x, y, fr) => {
  const s = lvSpr(e, fr || 0);
  s && X.drawImage(s, Math.round(x) - 16, Math.round(y) - 63);
};
function p34Louro(X, x, y, boca, t) {
  const V = "#2fae4a", K = "#12031c";
  F(X, x - 11, y - 25, 22, 26, K), F(X, x - 10, y - 24, 20, 24, V), F(X, x - 6, y - 18, 12, 17, "#ffd24a"), F(X, x - 13, y - 20, 5, 15, "#2a6ad8"), F(X, x + 8, y - 20, 5, 15, "#2a6ad8");
  F(X, x - 13, y - 44, 26, 21, K), F(X, x - 12, y - 43, 24, 19, V), F(X, x - 12, y - 43, 24, 3, "#6ae07a");
  for (let k = 0; k < 4; k++) F(X, x - 6 + k * 4, y - 48 - (k % 2) * 3, 3, 6 + (k % 2) * 3, k % 2 ? "#ffd24a" : "#e0304a");
  F(X, x - 9, y - 39, 8, 8, "#ffffff"), F(X, x + 1, y - 39, 8, 8, "#ffffff");
  const p = Math.floor(t * 1.5) % 3;
  F(X, x - 7 + p, y - 37, 3, 4, K), F(X, x + 3 + p, y - 37, 3, 4, K);
  F(X, x - 6, y - 32, 12, 5, K), F(X, x - 5, y - 32, 10, 4, "#ff9f2a"), F(X, x - 3, y - 28 + (boca ? 2 : 0), 6, 3, "#d8741a"), boca && F(X, x - 3, y - 28, 6, 2, "#7a0f2a");
}

// o que voa no jogo de mira (desenho pequeno, com contorno)
const P34OBJ = {
  chinelo: (X, x, y, g) => (g % 2 ? (F(X, x - 3, y - 7, 7, 14, "#12031c"), F(X, x - 2, y - 6, 5, 12, "#4a9ae8"), F(X, x - 2, y - 3, 5, 2, "#ffffff")) : (F(X, x - 7, y - 3, 14, 7, "#12031c"), F(X, x - 6, y - 2, 12, 5, "#4a9ae8"), F(X, x - 3, y - 2, 2, 5, "#ffffff"))),
  aviao: (X, x, y) => (F(X, x - 8, y - 1, 16, 4, "#12031c"), F(X, x - 7, y, 14, 2, "#7ae08a"), F(X, x - 3, y - 4, 7, 4, "#4ab85a"), F(X, x - 1, y, 3, 1, "#ffffff")),
  beijo: (X, x, y) => (F(X, x - 6, y - 4, 12, 8, "#12031c"), F(X, x - 5, y - 3, 4, 3, "#ff2b5a"), F(X, x + 1, y - 3, 4, 3, "#ff2b5a"), F(X, x - 5, y - 1, 10, 2, "#c01040"), F(X, x - 3, y + 1, 6, 2, "#ff2b5a")),
  pizza: (X, x, y, g) => (p34Bola(X, x, y, 7, "#12031c"), p34Bola(X, x, y, 6, "#d8923a"), p34Bola(X, x, y, 4, "#ffd86a"), F(X, x - 3 + (g % 2) * 3, y - 2, 2, 2, "#d02a2a"), F(X, x + 1 - (g % 2) * 3, y + 1, 2, 2, "#d02a2a")),
};
const p34Taca = (X, x, y, cheia, c) => {
  F(X, x - 5, y - 12, 11, 10, "#12031c"), F(X, x - 4, y - 11, 9, 8, "#d8ecf8");
  const h = Math.round(8 * h7Cl(cheia, 0, 1));
  h && F(X, x - 4, y - 3 - h, 9, h, c);
  F(X, x, y - 2, 1, 5, "#d8ecf8"), F(X, x - 3, y + 3, 7, 1, "#d8ecf8");
};
const p34Mic = (X, x, y) => (F(X, x - 2, y - 5, 5, 5, "#12031c"), F(X, x - 1, y - 4, 3, 3, "#b8b8c8"), F(X, x, y, 1, 8, "#12031c"));

// n nome · d de onde é a graça · o roupa · b bordão · c corte na vizinha · m [jogo do trejeito, ordem, extra]
// r respostas na ordem das perguntas ("preparação|fim da piada") · v por cima da roupa · p por cima da bancada
const IM34 = {
  chaves: {
    n: "Chaves", d: "Barril, fome e sanduíche de presunto", b: "Isso, isso, isso!", c: "Pipipipipi!", o: { ws: 7, wc: 15, ft: 9, op: 2, oc: 13, ac: 0, sh: 0 },
    m: ["seq", "Isso, isso, isso! Balance a cabeça", ["arrowup", "arrowdown"]],
    r: ["Um sanduíche de presunto.|Tinha.", "Foi sem querer…|querendo!", "Todo barril vai ter|endereço e CEP.", "Banho só quando chove|no pátio.", "Um milhão|de sanduíches de presunto!"],
    v(X, x, y) {
      F(X, x - 13, y - 61, 26, 12, "#12031c"), F(X, x - 12, y - 60, 24, 10, "#7a8a4a");
      for (let k = 0; k < 6; k++) F(X, x - 11 + k * 4, y - 60, 1, 10, "#c8c07a");
      F(X, x - 12, y - 56, 24, 1, "#c8c07a"), F(X, x - 14, y - 52, 5, 10, "#7a8a4a"), F(X, x + 9, y - 52, 5, 10, "#7a8a4a"), F(X, x - 8, y - 51, 16, 3, "#5a6a34");
    },
  },
  nazare: {
    n: "Nazaré Tedesco", d: "Vilã de novela que virou meme de matemática", b: "Eu sou poderosa!", c: "Sai, songamonga!", o: { ws: 1, wc: 7, bg: 2, ft: 13, op: 0, oc: 0, ac: 0, nk: 1, er: 2, gf: 0 },
    m: ["seq", "Faça o meme: olhe para cada conta", ["arrowleft", "arrowup", "arrowright"]],
    r: ["Uma tesoura|e um álibi.", "Ele caiu da escada.|Sozinho, viu?", "Toda casa vai ter escada.|Com tapete solto.", "Eu me olho no espelho|e o espelho agradece.", "Fazia a conta. Fazia de novo.|Que conta?"],
  },
  xuxa: {
    n: "Xuxa", d: "Nave, xuquinha e beijinho", b: "Beijinho, beijinho, tchau, tchau!", c: "Senta lá, Cláudia!", o: { ws: 14, wc: 7, bg: 1, ft: 4, op: 1, oc: 10, sh: 1, ac: 0 },
    m: ["alt", "Dê tchauzinho sem parar!", 26],
    r: ["Cem beijinhos.|E cem xuquinhas.", "Ele deu tchau.|Eu dei tchau, tchau!", "Todo mundo chega de nave.|Até no trabalho.", "Um café da manhã|que ninguém come inteiro.", "Comprava outra nave.|Essa não tem garagem."],
    v: (X, x, y) => [-13, 9].forEach((a) => (F(X, x + a, y - 60, 5, 5, "#12031c"), F(X, x + a + 1, y - 59, 3, 3, "#ff2ba0"))),
  },
  ines: {
    n: "Inês Brasil", d: "Alô, alô! Bate-cabelo e muita fé", b: "Alô, alô, graças a Deus!", c: "Alô, alô! Desliga!", o: { ws: 0, wc: 14, wt: 1, ft: 11, op: 5, oc: 3, ac: 0, er: 2 },
    m: ["alt", "Bata esse cabelo!", 30],
    r: ["Um ventilador|e a graça de Deus!", "Eu disse “alô, alô”.|Ele desligou.", "Bate-cabelo|em horário comercial!", "Vento, minha filha.|Muito vento!", "Gritava “alô, alô”|pro Brasil inteiro!"],
  },
  louro: {
    n: "Louro José", d: "Papagaio de cozinha, atrás do bolo", b: "Acorda, menina!", c: "Ô, psiu! É a minha vez!", o: { ws: 7, wc: 13, ft: 1, op: 4, oc: 4, ac: 0, gf: 0 },
    m: ["furta", "Segure E e coma o bolo. Solte se a Tina olhar!"],
    r: ["Bolo.|Quer dizer… farelo.", "Ela pediu o pé.|Eu dei o pé.", "Café da manhã|até as três da tarde.", "Pena.|Muita pena.", "Comprava uma padaria.|E comia o estoque."],
    p: (X, x, y, t, a) => p34Louro(X, x + 18, y - 14, a, t),
  },
  gretchen: {
    n: "Gretchen", d: "A rainha dos GIFs", b: "Conga, conga, conga!", c: "Te respondo com um GIF!", o: { ws: 12, wc: 14, ft: 13, op: 1, oc: 3, ac: 0, er: 4 },
    m: ["seq", "Faça as poses do GIF", ["arrowleft", "arrowup", "arrowdown", "arrowright"]],
    r: ["Um GIF|pra cada situação.", "Respondi com um GIF.|Está carregando até hoje.", "Reunião agora|só por figurinha.", "Rebolar.|Não pergunta, rebola!", "Pagava a internet|do Brasil inteiro!"],
  },
  herminia: {
    n: "Dona Hermínia", d: "Mãe de bobes, chinelo e telefone", b: "Marcelina! Juliano! Já pra dentro!", c: "Cala essa boca, menino!", o: { ws: 4, wc: 15, ft: 0, op: 11, oc: 12, ac: 0, sh: 0, gf: 0 },
    m: ["mira", "Chinelada em quem levantar a mão!", "chinelo"],
    r: ["Um casaco, um guarda-chuva|e o casaco do outro.", "Passei a noite toda|falando dos meus filhos.", "Levou o casaco? Não?|Então volta!", "Que beleza, minha filha?|Eu tenho filho!", "Trocava de telefone.|Eles iam me achar."],
    v(X, x, y) {
      for (let j = 0; j < 2; j++) for (let k = 0; k < 4; k++) F(X, x - 13 + k * 7, y - 64 + j * 7, 6, 6, "#12031c"), F(X, x - 12 + k * 7, y - 63 + j * 7, 4, 4, (k + j) % 2 ? "#ff8ac0" : "#6ad0e8");
    },
  },
  silvio: {
    n: "Silvio Santos", d: "Aviãozinho de dinheiro e auditório", b: "Quem quer dinheiro?", c: "Vai pra lá, vai pra lá!", o: { ws: 7, wc: 15, bg: 4, ft: 7, op: 0, oc: 6, ac: 0, er: 0, nk: 0 },
    m: ["mira", "Aviãozinho para quem levantar a mão!", "aviao"],
    r: ["Dinheiro!|Quem quer?", "Ela escolheu a porta três.|Eu saí pela um.", "O domingo agora|dura doze horas!", "É rir assim, ó:|rá, rai, hi, hi!", "Dobrava tudo|em aviãozinho!"],
    v: (X, x, y) => (F(X, x - 3, y - 34, 7, 4, "#c8c8d8"), F(X, x - 2, y - 30, 5, 5, "#12031c")),
  },
  hebe: {
    n: "Hebe Camargo", d: "Sofá, brilho e selinho", b: "Que gracinha!", c: "Que gracinha… agora chega!", o: { ws: 1, wc: 0, ft: 5, op: 0, oc: 2, ac: 0, nk: 2, er: 2, gf: 0 },
    m: ["mira", "Mande selinho para quem levantar a mão!", "beijo"],
    r: ["Um sofá.|Cabe todo mundo!", "Terminou em selinho.|No garçom.", "Aperto de mão acabou.|Agora é selinho!", "Achar todo mundo|uma gracinha!", "Comprava um sofá maior.|Que gracinha!"],
    v: (X, x, y) => p34Mic(X, x + 9, y - 27),
  },
  faustao: {
    n: "Faustão", d: "Domingo, camisa estampada e “ô loco!”", b: "Ô loco, meu!", c: "Ô loco, meu! Deixa eu falar!", o: { ws: 7, wc: 14, ft: 1, op: 5, oc: 6, ac: 0, gf: 0, er: 0, nk: 0 },
    m: ["mira", "Pizza para quem levantar a mão!", "pizza"],
    r: ["Ô loco, bicho!|Cabe um domingo inteiro.", "Ele foi falar.|Eu falei por cima.", "Tudo ao vivo! Quem sabe|faz ao vivo!", "Olha essa fera aí, meu!|É o espelho.", "Chamava a banda|e soltava a vinheta!"],
    v: (X, x, y) => (p34Mic(X, x - 10, y - 27), F(X, x + 9, y - 22, 4, 3, "#ffd24a")),
  },
  dercy: {
    n: "Dercy Gonçalves", d: "Leque, plumas e boca suja", b: "Vão todos pra PIII!", c: "Cala a PIII, menina!", o: { ws: 25, wc: 8, ft: 8, op: 0, oc: 3, ac: 0, nk: 2, er: 2, gf: 0 },
    m: ["bip", "Ao vivo! <b>E</b> em cima de cada palavrão", 7],
    r: ["Um PIII|e dois PIII!", "Aquele PIII|não pagou a conta!", "Quem não gostou|que vá pra PIII!", "Falar PIII|antes do café.", "Pagava as multas|de tanto falar PIII!"],
    p: (X, x, y, t) => { const a = Math.floor(t * 4) % 2; for (let k = 0; k < 5; k++) F(X, x + 12 + k * 3, y - 30 + Math.abs(k - 2) * 2 + a, 3, 11 - Math.abs(k - 2), k % 2 ? "#ff5fa8" : "#e0103a"); F(X, x + 18, y - 19 + a, 3, 5, "#12031c"); },
  },
  narcisa: {
    n: "Narcisa", d: "Festa, janela e “ai, que loucura!”", b: "Ai, que loucura!", c: "Ai, que absurdo!", o: { ws: 0, wc: 7, ft: 5, op: 0, oc: 10, ac: 0, nk: 2, er: 2, gf: 0 },
    m: ["alt", "Sacuda a champanhe!", 24],
    r: ["Ai, que loucura!|Cadê a bolsa?", "Ai, que absurdo!|Fui no dia errado.", "Festa toda segunda.|Ai, que badalo!", "Dormir cedo.|Tipo oito da manhã.", "Já gastei.|Ai, que loucura!"],
    p: (X, x, y) => p34Taca(X, x + 18, y - 20, 0.7, "#ffe08a"),
  },
  vera: {
    n: "Vera Verão", d: "Dois metros de “êpa!”", b: "Êpa! Êpa! Êpa!", c: "ÊPA! Baixa a bola!", o: { ws: 21, wc: 14, ft: 14, op: 0, oc: 1, ac: 5, nk: 2, er: 4, gf: 0 },
    m: ["seq", "Suba nas tamancas: braço, quadril, giro", ["arrowleft", "arrowup", "arrowright"]],
    r: ["Êpa!|Tira a mão da minha bolsa!", "Ele falou fininho.|Eu falei: ÊPA!", "Ninguém mais fala fino|comigo!", "Olhe de baixo pra cima.|Vai demorar.", "Comprava um salto maior.|Ainda dá pra subir."],
  },
  palmirinha: {
    n: "Vovó Palmirinha", d: "Bolinho, avental e “amiguinhas”", b: "Olha que delícia, amiguinhas!", c: "Calma, amiguinha, deixa assar!", o: { ws: 7, wc: 9, ft: 1, op: 0, oc: 12, ac: 0, gf: 1, nk: 0, er: 1 },
    m: ["alt", "Bata a massa, amiguinha!", 26],
    r: ["Uma colher de pau,|amiguinha.", "Queimou, amiguinha.|O encontro e o bolo.", "Quem acordar cedo|ganha bolinho!", "Farinha no rosto.|É a única base.", "Comprava mais um forno.|Cabe bolinho, amiguinha!"],
    v: (X, x, y) => (F(X, x - 6, y - 32, 13, 16, "#ffffff"), F(X, x - 6, y - 32, 13, 2, "#ff8ac0"), F(X, x - 2, y - 26, 5, 5, "#ff8ac0")),
  },
  galvao: {
    n: "Galvão Bueno", d: "Narra até a fila do banheiro", b: "Haja coração, amigo!", c: "Pode isso, Arnaldo?", o: { ws: 7, wc: 18, bg: 4, ft: 7, op: 0, oc: 6, ac: 0, er: 0, nk: 0, gf: 0 },
    m: ["segura", "Segure E e grite <b>GOOOL</b>. Solte antes de acabar o ar!"],
    r: ["Um lencinho.|Haja coração!", "Quem é que sobe?|A conta!", "Amigo, todo gol|vira feriado!", "Gargarejo.|E quarenta e cinco minutos de grito!", "Bem, amigos…|acabou, acabou!"],
    v: (X, x, y) => (F(X, x - 13, y - 52, 5, 9, "#12031c"), F(X, x + 9, y - 52, 5, 9, "#12031c"), F(X, x - 11, y - 63, 23, 2, "#12031c"), F(X, x - 13, y - 61, 2, 10, "#12031c"), F(X, x + 12, y - 61, 2, 10, "#12031c"), F(X, x - 9, y - 41, 6, 2, "#12031c"), F(X, x - 4, y - 41, 3, 3, "#ffd24a")),
  },
  marilac: {
    n: "Luísa Marilac", d: "Piscina, verão e bons drinks", b: "E teve boatos de que eu estava na pior!", c: "Toma um drink e se acalma!", o: { ws: 28, wc: 14, ft: 3, op: 11, oc: 11, ac: 15, nk: 0, er: 2 },
    m: ["segura", "Segure E e sirva os bons drinks. Solte na marca!"],
    r: ["Uma taça.|Vai que aparece uma piscina.", "Ele não veio.|Vieram os bons drinks!", "Uma piscina|em cada escritório!", "Neste verão, resolvi fazer|algo de diferente.", "E teve boatos|de que eu gastei tudo!"],
    p: (X, x, y, t, a, g) => p34Taca(X, x + 18, y - 20, g && g.mv && g.ph == "segura" ? g.v / g.zc : 0.8, "#ff8a3a"),
  },
};
// ---------- 35.0: mais dez figuras e mais duas perguntas ----------
P34OBJ.rosa = (X, x, y) => (F(X, x, y, 2, 9, "#2f8a3a"), F(X, x + 2, y + 4, 3, 2, "#2f8a3a"), p34Bola(X, x, y - 2, 5, "#12031c"), p34Bola(X, x, y - 2, 4, "#e0103a"), F(X, x - 1, y - 4, 2, 2, "#ff8aa0"));
P34OBJ.pocao = (X, x, y, g) => (F(X, x - 2, y - 8, 5, 6, "#12031c"), F(X, x - 1, y - 7, 3, 5, "#d8ecf8"), p34Bola(X, x, y + 2, 6, "#12031c"), p34Bola(X, x, y + 2, 5, "#5ae04a"), F(X, x - 2 + (g % 2) * 3, y, 2, 2, "#d8ffd0"));
// cabeça arredondada: larguras por linha, com contorno e brilho em cima
const p34Cabeca = (X, x, y, L, c, cl) => {
  L.forEach((w, j) => F(X, x - w - 1, y + j, w * 2 + 3, 1, "#12031c"));
  F(X, x - L[0] + 1, y - 1, L[0] * 2 - 1, 1, "#12031c"), F(X, x - L[L.length - 1], y + L.length, L[L.length - 1] * 2 + 1, 1, "#12031c");
  L.forEach((w, j) => F(X, x - w, y + j, w * 2 + 1, 1, j < 3 ? cl : c));
};
const p34Bobes = (X, x, y) => { for (let j = 0; j < 2; j++) for (let k = 0; k < 4; k++) F(X, x - 13 + k * 7, y - 64 + j * 7, 6, 6, "#12031c"), F(X, x - 12 + k * 7, y - 63 + j * 7, 4, 4, (k + j) % 2 ? "#6ad0e8" : "#a8e8f4"); };
Object.assign(IM34, {
  florinda: {
    n: "Dona Florinda", d: "Bobes, tapa e nariz em pé", b: "Vamos, tesouro! Não se misture!", c: "Gentalha! Gentalha!", o: { ws: 1, wc: 15, ft: 0, op: 11, oc: 6, ac: 0, sh: 0, gf: 0 },
    m: ["seq", "Tapa, tapa e nariz em pé!", ["arrowleft", "arrowright", "arrowup"]],
    r: ["Um bobe reserva|e um tapa pronto.", "O professor trouxe flores.|Ofereci uma xícara de café.", "É proibido se misturar|com a gentalha!", "Bobes.|Ninguém nunca me viu sem.", "Mudava desta vila.|Com o tesouro junto!", "No grupo só entra gente fina.|Estou sozinha.", "Foi a gentalha|que não pagou a conta!"],
    v: (X, x, y) => (p34Bobes(X, x, y), [5, 6, 7, 7, 7, 7, 7, 7, 7, 7, 6, 5].forEach((w, j) => F(X, x - w, y - 25 + j, w * 2, 1, j % 11 ? "#ffffff" : "#ffb0c8")), F(X, x - 7, y - 26, 14, 2, "#ff8ab0"), F(X, x - 3, y - 20, 6, 4, "#ffd0e0")),
  },
  quico: {
    n: "Quico", d: "Bochechas, marinheiro e bola quadrada", b: "Você me deixa louco!", c: "Cale-se, cale-se, cale-se!", o: { ws: 7, wc: 14, ft: 9, op: 2, oc: 9, ac: 0, sh: 0, gf: 0 },
    m: ["alt", "Encha essas bochechas!", 26],
    r: ["Uma bola quadrada.|Mamãe vai comprar.", "Ela não me deu um pedaço.|Eu nem queria mesmo!", "Toda bola|vai ser quadrada!", "São as bochechas.|Mamãe que disse.", "Comprava todos os pirulitos.|E não dava nenhum!", "Eu conto tudo|pra mamãe!", "Mamãe!|Apagaram o dia!"],
    v(X, x, y) {
      F(X, x - 10, y - 63, 21, 9, "#12031c");
      for (let k = 0; k < 5; k++) F(X, x - 9 + k * 4, y - 62, 3, 7, ["#e0304a", "#4a9ae8", "#ffd24a", "#e0304a", "#4a9ae8"][k]);
      F(X, x - 9, y - 33, 19, 6, "#12031c"), F(X, x - 8, y - 32, 17, 4, "#ffffff"), F(X, x - 2, y - 30, 5, 5, "#ffd24a");
    },
  },
  odete: {
    n: "Odete Roitman", d: "Vilã milionária que despreza até o ar", b: "Eu não me misturo.", c: "Que falta de classe.", o: { ws: 1, wc: 5, bg: 2, ft: 13, op: 0, oc: 10, ac: 0, nk: 2, er: 2, gf: 0 },
    m: ["seq", "Despreze todo mundo, com classe", ["arrowup", "arrowleft", "arrowright"]],
    r: ["Uma passagem só de ida.|Primeira classe.", "Ele quis dividir a conta.|Eu quis outro homem.", "Fica proibido servir|vinho em copo de requeijão.", "Dinheiro.|O resto é hidratante.", "Um milhão?|Isso é gorjeta.", "Grupo da família?|Fale com a minha secretária.", "Em Paris|isso não acontece."],
    v: (X, x, y) => { for (let k = 0; k < 7; k++) F(X, x - 7 + k * 2, y - 32 + (k == 3 ? 2 : k % 6 ? 1 : 0), 2, 2, "#ffffff"); },
    p: (X, x, y) => p34Taca(X, x + 18, y - 20, 0.6, "#c01f5a"),
  },
  carminha: {
    n: "Carminha", d: "Santa na mesa, furacão no corredor", b: "A culpa é da Rita!", c: "Cala a boca, sonsa!", o: { ws: 0, wc: 0, bg: 2, ft: 5, op: 0, oc: 10, ac: 0, nk: 1, er: 2, gf: 0 },
    m: ["alt", "Dê um escândalo! Sacuda tudo!", 28],
    r: ["Uma foto da Rita.|Rasgada.", "Eu sorri o jantar inteiro.|Depois gritei no carro.", "Rita nenhuma|entra neste país!", "Gritar no travesseiro.|Fecha os poros.", "Comprava o lixão|e botava a Rita na portaria!", "No grupo eu sou um anjo.|Aquele áudio foi engano.", "Foi a Rita!|Eu SEI que foi a Rita!"],
  },
  felix: {
    n: "Félix", d: "Vilão de língua afiada e exagero bíblico", b: "Eu salguei a Santa Ceia, só pode!", c: "Pelas contas do rosário!", o: { ws: 7, wc: 14, bg: 4, ft: 7, op: 0, oc: 7, ac: 0, er: 0, nk: 0, gf: 0 },
    m: ["seq", "Mão no peito, mão na testa, escândalo!", ["arrowleft", "arrowup", "arrowright", "arrowdown"]],
    r: ["Tudo de grife, criatura.|Menos a dignidade.", "Devo ter salgado a Santa Ceia|pra merecer aquele homem!", "Brega paga multa.|Parcelada, criatura.", "Eu nasci assim.|O resto foi o cabeleireiro.", "Comprava o hospital|e trocava as cortinas!", "Papi soberano|visualizou e não respondeu!", "Qual foi a criatura|que mexeu no disjuntor?"],
    v: (X, x, y) => (F(X, x - 2, y - 33, 5, 8, "#ff5fa8"), F(X, x + 5, y - 28, 4, 3, "#ffe08a")),
  },
  bilu: {
    n: "ET Bilu", d: "Extraterrestre do mato que só fala no escuro", b: "Busquem conhecimento!", c: "Silêncio, terráquea!", o: { ws: 7, wc: 13, ft: 9, op: 2, oc: 11, ac: 0, sh: 0, gf: 0 },
    m: ["seq", "Mande o sinal para a nave!", ["arrowup", "arrowright", "arrowdown", "arrowleft"]],
    r: ["Conhecimento.|E uma lanterna.", "Marcamos no mato.|Veio um repórter junto.", "Busquem conhecimento.|Agora é obrigatório!", "Nunca apareço direito.|Fica o mistério.", "Buscava conhecimento.|À vista.", "Eu só mando áudio.|Com chiado.", "Finalmente.|Agora posso aparecer."],
    v(X, x, y, t) {
      p34Cabeca(X, x, y - 63, [6, 8, 10, 11, 12, 12, 13, 13, 13, 13, 13, 13, 12, 12, 12, 11, 11, 10, 9, 9, 8, 7, 6, 5, 4], "#8ad08a", "#c0f0b8");
      // olhos amendoados
      [-1, 1].forEach((d) => [3, 5, 6, 7, 7, 6, 5, 3].forEach((w, j) => F(X, x + (d < 0 ? -10 + Math.floor(j / 2) : 11 - Math.floor(j / 2) - w), y - 54 + j, w, 1, "#12031c"))), F(X, x - 8, y - 52, 2, 2, "#ffffff"), F(X, x + 5, y - 52, 2, 2, "#ffffff"), F(X, x - 2, y - 40, 5, 1, "#12031c");
      [-7, 7].forEach((a) => (F(X, x + a, y - 70, 1, 7, "#12031c"), F(X, x + a - 1, y - 72, 3, 3, Math.floor(t * 4) % 2 ? "#ffe04a" : "#5ae04a")));
    },
  },
  cuca: {
    n: "Cuca", d: "Jacaré loira com caldeirão", b: "Dorme, neném, que a Cuca vem pegar!", c: "Vai pro caldeirão!", o: { ws: 0, wc: 7, ft: 5, op: 0, oc: 8, ac: 0, gf: 0 },
    m: ["mira", "Poção em quem levantar a mão!", "pocao"],
    r: ["Asa de morcego|e um batom.", "Ele era um sapo.|Voltou a ser.", "Quem não dormir cedo|eu vou pegar!", "Pele de jacaré,|hidratada na poção.", "Reformava a caverna.|Hidromassagem no caldeirão!", "Boto todo mundo|pra dormir às oito.", "Ótimo.|Meu turno começou."],
    v: (X, x, y) => (p34Cabeca(X, x, y - 54, [5, 7, 8, 8, 8, 8, 8, 8, 9], "#4aa04a", "#6ac05a"), p34Cabeca(X, x, y - 45, [8, 10, 11, 11, 11, 11, 10, 9, 7], "#6ac05a", "#8ad878"), [-7, 3].forEach((a) => (F(X, x + a, y - 52, 5, 5, "#ffe04a"), F(X, x + a + 2, y - 52, 1, 5, "#12031c"))), F(X, x - 4, y - 43, 2, 1, "#12031c"), F(X, x + 3, y - 43, 2, 1, "#12031c"), F(X, x - 9, y - 39, 19, 1, "#12031c"), [0, 1, 2, 3, 4].forEach((k) => F(X, x - 8 + k * 4, y - 38, 2, 2, "#ffffff"))),
  },
  roberto: {
    n: "Roberto Carlos", d: "Terno azul, rosas e muitas emoções", b: "São tantas emoções!", c: "Deixa eu cantar, bicho!", o: { ws: 9, wc: 15, ft: 7, op: 0, oc: 6, ac: 0, er: 0, nk: 0, gf: 0 },
    m: ["mira", "Uma rosa para quem levantar a mão!", "rosa"],
    r: ["Uma rosa.|São tantas emoções!", "Foram tantas emoções|que esqueci a sobremesa.", "Cada esquina|vai ter um calhambeque!", "Terno azul|e uma rosa, bicho.", "Um milhão de rosas.|Uma por uma!", "Eu quero ter um milhão…|de mensagens não lidas!", "À luz de velas, bicho?|São tantas emoções!"],
    v: (X, x, y) => (F(X, x - 3, y - 34, 7, 5, "#ffffff"), p34Mic(X, x + 10, y - 28)),
  },
  joelma: {
    n: "Joelma", d: "Bota, giro e cabelo em velocidade máxima", b: "Isso é Calypso!", c: "Abre a roda que eu vou girar!", o: { ws: 0, wc: 0, ft: 11, op: 5, oc: 0, ac: 0, er: 2, gf: 0 },
    m: ["alt", "Gira e bate esse cabelo!", 30],
    r: ["Um par de botas.|E outro de reserva.", "Girei o cabelo.|Ele ficou tonto.", "Bota até o joelho|em toda repartição!", "Girar, girar|e girar de novo!", "Tudo em bota.|De salto!", "Mando vídeo girando.|A câmera sempre cai.", "A lua me traiu…|mas iluminou o palco!"],
  },
  valesca: {
    n: "Valesca", d: "Recalque, ombro e beijinho", b: "Beijinho no ombro!", c: "Late mais alto!", o: { ws: 0, wc: 7, ft: 5, op: 0, oc: 3, ac: 0, nk: 2, er: 4, gf: 0 },
    m: ["mira", "Beijinho em quem levantar a mão!", "beijo"],
    r: ["Beijinho no ombro.|Vem em frasco.", "Ele trouxe o recalque junto.|Beijinho no ombro!", "Recalque|vai pagar imposto!", "Recalque dos outros,|duas vezes ao dia.", "Um ombro de ouro.|Pro beijinho pousar.", "Toda indireta eu respondo|com beijinho no ombro.", "Meu ombro brilha.|Podem me seguir!"],
  },
});
// respostas das duas perguntas novas para as figuras que já existiam
Object.entries({
  chaves: ["Só entro no grupo|na hora do almoço.", "No barril|já era escuro."],
  nazare: ["Eu apaguei a mensagem.|E quem leu.", "Ninguém viu nada?|Ótimo."],
  xuxa: ["Mando beijinho, beijinho|e saio do grupo.", "Acendo a nave|e ilumino o bairro!"],
  ines: ["Mando “alô, alô”|às seis da manhã!", "Graças a Deus!|Só não desliga o ventilador!"],
  louro: ["Repito tudo|que a tia falou.", "Cobriram a gaiola?|Boa noite."],
  gretchen: ["Todas as figurinhas|são minhas.", "O GIF travou.|Eu não."],
  herminia: ["Juliano, eu vi|que você visualizou!", "Ninguém abre a geladeira!|NINGUÉM!"],
  silvio: ["Quem responder primeiro|ganha cinquenta reais!", "Valendo!|Quem acha a vela?"],
  hebe: ["Toda foto eu respondo:|que gracinha!", "No escuro|o selinho é surpresa!"],
  faustao: ["Áudio de dez minutos, meu.|Esse é o resumo!", "Quem sabe faz ao vivo.|E no escuro, bicho!"],
  dercy: ["Me tiraram do grupo.|Por causa de um PIII!", "Acende essa PIII|dessa vela!"],
  narcisa: ["Ai, que absurdo!|Estou em nove grupos!", "Ai, que loucura!|Virou boate!"],
  vera: ["Deram bom dia sem o meu nome.|ÊPA!", "Quem pegou na minha mão?|Êpa!"],
  palmirinha: ["Mando receita, amiguinha.|Com beijinho no final.", "O forno é a gás, amiguinha.|O bolo continua!"],
  galvao: ["Haja coração|com tanto bom dia!", "Apagou! Apagou!|APAGOOOU!"],
  marilac: ["Se isso é estar na pior…|eu silenciei o grupo.", "Luz de vela, meu bem.|Fiquei ótima."],
}).forEach(([k, L]) => IM34[k] && IM34[k].r.push(...L));
const IM34Q = [
  ["O que nunca falta na sua bolsa?", "Celular e chave."],
  ["Como foi o seu pior encontro?", "Foi bem ruim."],
  ["Você virou presidente. Qual é a primeira lei?", "Mais saúde."],
  ["Qual é o segredo da sua beleza?", "Beber água."],
  ["O que você faria com um milhão?", "Poupança."],
  ["Como você é no grupo da família?", "Normal."],
  ["Acabou a luz. E agora?", "Vela."],
];
const P34TC = { arrowleft: "←", arrowright: "→", arrowup: "↑", arrowdown: "↓", e: "E" };
const p34Fala = (s) => s.replace("|", " ");

function gImita34(o, cb) {
  o = o || {};
  const K = h7Sh(Object.keys(IM34)),
    ids = h7Sh(S.qs.filter((i) => i != S.me)).concat(h7Sh(Q.map((_, i) => i).filter((i) => i != S.me && !S.qs.includes(i)))).slice(0, 4),
    lug = [[178, 134], [250, 134], [142, 92], [214, 92]], // a fila de trás aparece nos vãos da frente
    veste = (i, k) => Object.assign({}, (i == S.me && S.lk) || cQ(i).o, IM34[k].o),
    me = qE(S.me, { x: 106, y: 134, dir: 0, fixed: 1, tag: 0 }),
    host = Object.assign(p33Tina(30, 134), { tag: 0 }),
    os = ids.map((i, k) => qE(i, { x: lug[k][0], y: lug[k][1], dir: 0, fixed: 1, tag: 0 })),
    N = { p: [], t: [], m: 0, c: 0 }; // personagem, timing, trejeito, cutucada
  let r = null; // jogo em andamento
  const ex = K.map((k) => ({ id: "ex" + k, q: cQ(S.me), dir: 0, o2: veste(S.me, k) }));
  const mesa = (X, x, y, on, t) => {
    F(X, x - 31, y - 25, 62, 27, "#12031c"), F(X, x - 30, y - 24, 60, 25, "#7a1a4a"), F(X, x - 30, y - 24, 60, 3, on ? "#ffe08a" : "#c94a86");
    for (let k = 0; k < 6; k++) F(X, x - 27 + k * 10, y - 19, 4, 18, k % 2 ? "#8e2458" : "#691440");
    const w = y < 120 ? 20 : 27;
    F(X, x - w - 1, y - 17, w * 2 + 2, 11, "#12031c"), F(X, x - w, y - 16, w * 2, 9, on ? "#fff6d0" : "#e8d8b8");
    if (on) p33Luzes(X, x - 26, y - 3, 52, t);
  };
  const jy = (e) => Math.round(e.jy || 0);
  const D = {
    k: "comedia7", v: "imita", ti: o.title || "Show de Imitações!", sub: "Show de Imitações", cor: "#ff5fa8", sk: "atu",
    ents: [host, me, ...os],
    bg(X) {
      p33Cort(X, 0, 320, 0, 120, "#3a1050");
      for (let a = 0; a < 14; a++) {
        const an = Math.PI + (a / 13) * Math.PI;
        for (let z = 26; z < 170; z += 2) F(X, 178 + Math.cos(an) * z, 104 + Math.sin(an) * z * 0.7, 3 + z / 30, 3, a % 2 ? "#5a1a6e" : "#74257e");
      }
      F(X, 98, 96, 160, 28, "#12031c"), F(X, 99, 97, 158, 26, "#4a1a6e"), F(X, 99, 97, 158, 2, "#c9902a");
      p33Tabua(X, 122, 70, "#2a0c3c", "#331048");
      p33Placa(X, 112, 7, 132, 13, "#7a0f4a");
    },
    fx: (X, t) => (ntext(X, "SHOW DE IMITAÇÕES", 178, 17, 6, "#ffe08a", "#ff5fa8"), p33Luzes(X, 112, 4, 132, t)),
    deco: (g) => [
      // a bancada da Tina e o risômetro
      { y: 134.5, draw(X, t) {
        F(X, 6, 112, 48, 32, "#12031c"), F(X, 7, 113, 46, 30, "#4a1a6e"), F(X, 7, 113, 46, 2, "#c9902a");
        F(X, 10, 119, 40, 8, "#12031c");
        for (let k = 0; k < 6; k++) F(X, 12 + k * 6, 121, 5, 4, k < Math.round((g.ri || 0) * 6) ? ["#ff5fa8", "#ff5fa8", "#ff8a4a", "#ffb03a", "#ffd24a", "#ffe98a"][k] : "#3a1c5a");
      } },
    ].concat(...[me, ...os].map((e) => [
      { y: e.y + 0.2, draw: (X, t) => e.pj && IM34[e.pj].v && IM34[e.pj].v(X, Math.round(e.x), e.y - jy(e), t) },
      { y: e.y + 0.5, draw: (X, t) => (mesa(X, e.x, e.y + 8, g.vez === e, t), e.pj && IM34[e.pj].p && IM34[e.pj].p(X, e.x, e.y, t, e === me && r && r.come ? Math.floor(t * 9) % 2 : 0, e === me ? g : null)) },
    ])),
    ui(X, W, SP, u, g) {
      if (g.ph == "cat") return;
      [me, ...os].forEach((e) => {
        const [x, y] = SP(e.x, e.y - 1), s = e.pj ? IM34[e.pj].n : "?";
        X.font = `${Math.round(u * (s.length > 13 ? 5.4 : 6.6))}px VT323, monospace`;
        X.textAlign = "center";
        X.textBaseline = "alphabetic";
        X.fillStyle = "#2a0618";
        X.fillText(s, x, y);
      });
    },
    top(X, t, W, g) {
      X.save(), X.beginPath(), X.rect(0, 0, 320, 192), X.clip();
      if (g.ph == "cat") carrossel(X, t, g);
      else if (g.ph == "mov" || g.mv) desenha(X, t, g);
      if (g.cus) for (let k = 0; k < 16; k++) { const u = Math.min(1, g.cus.t * 2.4) * (k / 15); F(X, Math.round(g.cus.e.x + 8 + u * 38), Math.round(g.cus.e.y - 41 - Math.sin(u * 2.6) * 9 + u * 14 + (k % 3)), 3, 2, k % 2 ? "#ffffff" : "#6ac8ff"); }
      X.restore();
    },
    abre(g) {
      g.passos = 6;
      g.n = 0;
      g.ri = 0.25;
      g.i = 0;
      g.off = 0;
      g.ct = 45;
      cartao(g);
      g.ph = "cat";
    },
    tecla(g, k, ev) {
      const n = { a: "arrowleft", d: "arrowright", w: "arrowup", s: "arrowdown", " ": "e", enter: "e" }[k] || k;
      if (!P34TC[n]) return 0;
      if (g.ph == "cat") {
        if (n == "e") return g.cd > 0.4 && entra(g), 1;
        gira(g, /left|up/.test(n) ? -1 : 1);
        return 1;
      }
      if (g.ph != "mov") return 0;
      if (!(ev && ev.repeat)) JG34[r.tp].key && JG34[r.tp].key(g, r, n);
      return 1;
    },
    passo(g, dt) {
      g.rv = g.rv == null ? 0.25 : g.rv;
      g.ri += (g.rv - g.ri) * Math.min(1, dt * 4);
      if (g.cai > 0) g.cai -= dt;
      if (g.cus && (g.cus.t += dt) > 0.7) g.cus = null;
      host.jy = g.cai > 0 ? -24 * Math.min(1, Math.sin((g.cai / 1.5) * 3.14) * 1.6) : g.ri > 0.7 ? Math.abs(Math.sin(g.tt * 13)) * 3 : 0;
      if (g.ph == "cat") {
        g.cd = (g.cd || 0) + dt;
        g.off *= Math.max(0, 1 - dt * 12);
        g.tempo((g.ct -= dt) / 45);
        if (g.ct <= 0) entra(g);
      } else if (g.ph == "mov") {
        r.t += dt;
        JG34[r.tp].tick(g, r, dt);
        if (g.ph != "mov") return;
        g.tempo(1 - r.t / r.T);
        if (r.fim || r.t >= r.T) fimMov(g, r.q);
      }
    },
  };

  // ---------- 1. a escolha ----------
  const cartao = (g) => {
    const M = IM34[K[g.i]];
    g.marca(`<div class=im34-e><button type=button data-v=-1 aria-label="anterior">←</button><div><b>${h7Esc(M.n)}</b><small>${h7Esc(M.d)}</small></div><button type=button data-v=1 aria-label="próxima">→</button><button type=button class="btn im34-ok"><kbd>E</kbd> Vou de ${h7Esc(M.n.split(" ")[M.n.startsWith("Dona") || M.n.startsWith("Vovó") ? 1 : 0])}</button></div>`);
    g.el().onclick = null;
    g.el().querySelectorAll("[data-v]").forEach((b) => (b.onclick = () => gira(g, +b.dataset.v)));
    g.el().querySelector(".im34-ok").onclick = () => entra(g);
  };
  const gira = (g, d) => {
    if (g.ph != "cat") return;
    g.i = (g.i + d + K.length) % K.length;
    g.off = d;
    typeof snd == "function" && snd("tick");
    cartao(g);
    g.ph = "cat";
  };
  const carrossel = (X, t, g) => {
    p33Cort(X, 0, 320, 0, 150, "#8a1a4a");
    p33Tabua(X, 142, 50, "#2a0c3c", "#331048");
    F(X, 0, 0, 320, 12, "#5a0f30"), F(X, 0, 12, 320, 2, "#ffd24a");
    // luz em degraus na do meio
    for (let y = 14; y < 142; y += 4) { const w = 22 + Math.floor(y / 16) * 5; F(X, 160 - w, y, w * 2, 4, "#ffe08a22"); }
    F(X, 118, 138, 84, 9, "#12031c"), F(X, 119, 139, 82, 7, "#c9902a"), F(X, 119, 139, 82, 2, "#ffe08a");
    [-3, 3, -2, 2, -1, 1, 0].forEach((d) => {
      const j = (g.i + d + K.length * 2) % K.length, x = Math.round(160 + (d + (g.off || 0)) * 56), M = IM34[K[j]], y = d ? 142 : 138, on = !d;
      if (x < -20 || x > 340) return;
      X.save();
      if (d) X.filter = "brightness(0.55)";
      p34Boneco(X, ex[j], x, y, on ? (Math.floor(t * 1.4) % 3 == 2 ? 3 : 4) : 0);
      M.v && M.v(X, x, y, t);
      M.p && M.p(X, x, y, t, 0, null);
      X.restore();
    });
  };
  const entra = (g) => {
    if (g.ph != "cat") return;
    g.ph = "x";
    g.c = me.pj = K[g.i];
    me.o2 = veste(S.me, g.c);
    // as colegas ficam com outras figuras
    h7Sh(K.filter((k) => k != g.c)).slice(0, os.length).forEach((k, i) => ((os[i].pj = k), (os[i].o2 = veste(ids[i], k))));
    g.qs = h7Sh(IM34Q.map((_, i) => i));
    typeof snd == "function" && snd("win");
    host.tag = 1;
    g.vez = me;
    say(S.me, IM34[g.c].b, 1);
    g.diz(`Você é <b>${h7Esc(IM34[g.c].n)}</b> até o fim. Faça a Tina perder a pose!`, 2.6, () => pergunta(g));
  };

  // ---------- 2. reações ----------
  const reage = (g, q, bom, ruim, linha, depois) => {
    p33Q(g, q, bom, ruim);
    g.rv = h7Cl((g.rv || 0) + (q - 0.45) * 0.42, 0.05, 1);
    me.pose = q >= 0.6 ? 3 : 4;
    os.forEach((e) => (e.sfr = q >= 0.85 ? 33 : 0));
    if (q >= 0.85 && typeof fxShake == "function") fxShake(2, 0.2);
    // a graça vira cena: a Tina some atrás da bancada ou a vizinha cospe a água
    if (q >= 0.85) g.rv > 0.72 && !g.caiu ? ((g.caiu = 1), (g.cai = 1.5), say("host", "Socorro, caí!", 1)) : (g.cus = { e: P(os.slice(0, 2)), t: 0 });
    g.reage(q >= 0.85 ? "KKKKKKKK!" : q >= 0.6 ? "KKKK!" : q >= 0.35 ? "kk…" : "Cri, cri, cri…", q >= 0.6);
    g.diz(linha, 1.9, () => {
      me.pose = me.sfr = 0;
      me.jy = me.dir = 0;
      os.forEach((e) => ((e.sfr = 0), (e.pose = 0)));
      g.mv = 0;
      r = null;
      g.n++;
      depois();
    });
  };

  // ---------- 3. pergunta + entrega da piada ----------
  const pergunta = (g) => {
    const qi = g.qs.pop(),
      [txt] = IM34Q[qi],
      viz = P(os),
      outra = P(K.filter((k) => k != g.c && k != viz.pj)),
      outra2 = P(K.filter((k) => k != g.c && k != viz.pj && k != outra)), // sem resposta boba: as três têm graça, só uma é dela
      ops = h7Sh([[IM34[g.c].r[qi], 1], [IM34[outra].r[qi], 0.3, outra], [IM34[outra2].r[qi], 0.3, outra2]]);
    say("host", txt, 1);
    g.vez = viz;
    setTimeout(() => WD && WD.g === g && g.vez === viz && say(viz.id, p34Fala(IM34[viz.pj].r[qi]), 1), 1100);
    g.diz(`<b>Tina:</b> “${txt}”`, 3.6, () => {
      g.vez = me;
      g.pede(`O que <b>${h7Esc(IM34[g.c].n)}</b> diria?`, ops.map((x) => h7Esc(p34Fala(x[0]))), 8, (i) => {
        if (i == null) return N.p.push(0), N.t.push(0), reage(g, 0, "", "deu branco na pergunta", "Deu branco. A Tina vira a ficha.", () => segue(g));
        entrega(g, ops[i]);
      });
    });
  };
  // a primeira metade sai sozinha; o fim da piada espera o seu E
  const entrega = (g, op) => {
    const [a, b] = op[0].includes("|") ? op[0].split("|") : ["Hum…", op[0]];
    g.op = op;
    g.fimP = b;
    say(S.me, a, 1);
    g.anel(`“${h7Esc(a)} <b>…</b>” Solte o final quando o anel encostar no <b>dourado</b>!`, me, (t, cedo) => acabaPiada(g, t, cedo));
  };
  const acabaPiada = (g, t, cedo) => {
    const [, p, de] = g.op;
    delete BUB[S.me];
    say(S.me, g.fimP, 1);
    N.p.push(p);
    N.t.push(t);
    const linha = p == 1 ? (t == 1 ? "No tempo e na personagem. A Tina esconde o riso na ficha." : t > 0.5 ? "Boa! Um tiquinho fora do tempo." : cedo ? "Atropelou a própria piada." : "Demorou: a plateia já tinha adivinhado.") : `Espera… isso não é coisa de <b>${h7Esc(IM34[de].n)}</b>?`;
    reage(g, p * 0.6 + t * 0.4 * (p ? 1 : 0.4), "respondeu dentro da personagem", p == 1 ? "errou o tempo da piada" : "saiu da personagem", linha, () => segue(g));
  };

  // ---------- 4. trejeito e cutucada ----------
  const ORD = [null, "mov", "per", "cut", "per", "fim"];
  const segue = (g) => {
    const p = ORD[g.n];
    if (p == "per") return pergunta(g);
    g.vez = me;
    if (p == "mov") {
      say("host", "Faz aquilo que só você faz!", 1);
      return g.diz("<b>Tina:</b> “Faz aquilo que só você faz!”", 2, () => comeca(g, IM34[g.c].m));
    }
    if (p == "cut") {
      say(os[0].id, "Ei, essa piada era minha!", 1);
      g.vez = os[0];
      return g.diz("As vizinhas querem roubar a sua vez. <b>Corte cada uma assim que ela abrir a boca!</b>", 2.8, () => comeca(g, ["corta", "Aperte quando aparecer o ❗"]));
    }
    bordao(g);
  };
  const teclas = (g, tk, txt) => {
    g.marca(`<div class=im34-l><span>${tk.map((x) => `<button type=button data-k=${x} aria-label="${P34TC[x]}">${P34TC[x]}</button>`).join("")}</span><b>${txt}</b></div>`);
    g.el().querySelectorAll("[data-k]").forEach((b) => {
      b.onpointerdown = (ev) => (ev.preventDefault(), (KEY[b.dataset.k] = 1), D.tecla(g, b.dataset.k));
      b.onpointerup = b.onpointerleave = () => delete KEY[b.dataset.k];
    });
  };
  const comeca = (g, m) => {
    const [tp, txt, x] = m;
    g.mv = 1;
    for (const k in BUB) delete BUB[k]; // balão velho não cobre o jogo
    ["arrowleft", "arrowright", "arrowup", "arrowdown", "a", "d", "w", "s", "e", " ", "enter"].forEach((k) => delete KEY[k]);
    if (tp == "bip") return (r = { tp, t: 0 }), g.batida(txt, x, (q) => fimMov(g, q));
    if (tp == "segura") return (r = { tp, t: 0 }), g.segura(txt, (q) => fimMov(g, q));
    r = window.R34 = { tp, x, t: 0, q: 0, n: 0, vl: (S.as ? 1.15 : 1) * (1.08 - 0.28 * g.sk), T: 10 };
    JG34[tp].ini(g, r);
    if (tp == "seq") g.seqH = () => teclas(g, r.L, txt);
    teclas(g, tp == "seq" ? r.L : tp == "alt" ? ["arrowleft", "arrowright"] : ["e"], txt);
    if (tp == "seq") marcaSeq(g);
    g.ph = "mov";
  };
  const marcaSeq = (g) => g.el().querySelectorAll(".im34-l button").forEach((b, i) => (b.className = i < r.n ? "ok" : i == r.n ? "on" : ""));
  const fimMov = (g, q) => {
    g.ph = "x";
    q = h7Cl(q || 0, 0, 1);
    const cut = r.tp == "corta";
    if (cut) N.c = q;
    else N.m = q;
    if (q >= 0.5 && !cut) say(S.me, IM34[g.c].b, 1);
    typeof snd == "function" && snd(q >= 0.6 ? "win" : "miss");
    reage(g, q, cut ? "defendeu a vez dela na bancada" : "acertou o trejeito da figura", cut ? "deixou as vizinhas roubarem a cena" : "o trejeito não apareceu", cut ? (q >= 0.6 ? "Ninguém mais interrompe você hoje." : "As vizinhas falaram mais do que você.") : q >= 0.85 ? "“Ela É essa figura!”, grita a plateia." : q >= 0.5 ? "Deu para reconhecer na hora!" : "A plateia ainda tenta adivinhar quem é.", () => segue(g));
  };

  const JG34 = {
    // repetir a sequência: cada tecla é uma pose
    seq: {
      ini(g, r) {
        r.T = 7.5 / r.vl;
        r.L = [];
        for (let k = 0; k < 8; k++) r.L.push(r.x.length == 2 ? r.x[k % 2] : P(r.x.filter((z) => z != r.L[k - 1])));
        r.er = 0;
      },
      tick(g, r) {
        r.q = Math.max(0, r.n / r.L.length - r.er * 0.08);
        if (r.n >= r.L.length) (r.ft = r.ft || r.t), r.t - r.ft > 0.45 && (r.fim = 1);
      },
      key(g, r, k) {
        if (k == "e" || r.n >= r.L.length) return;
        if (k != r.L[r.n]) return r.er++, snd("miss");
        r.n++;
        r.u = k;
        r.ut = r.t;
        snd("hit");
        me.dir = k == "arrowleft" ? 1 : k == "arrowright" ? 2 : 0;
        me.sfr = k == "arrowup" ? 3 : k == "arrowdown" ? 0 : 4;
        me.jy = k == "arrowup" ? 6 : k == "arrowdown" ? -4 : 0;
        marcaSeq(g);
      },
    },
    // alternar ← → depressa
    alt: {
      ini: (g, r) => ((r.T = 5.6), (r.al = Math.round(r.x * r.vl)), (r.sw = 0), (r.l = 0)),
      tick(g, r, dt) {
        r.sw += (r.l - r.sw) * Math.min(1, dt * 14);
        me.jy = Math.abs(r.sw) < 0.5 ? 3 : 0;
        me.sfr = r.l ? (g.c == "xuxa" ? 3 : 4) : 0;
        r.q = Math.min(1, r.n / r.al);
        if (r.q >= 1) (r.ft = r.ft || r.t), r.t - r.ft > 0.6 && (r.fim = 1);
      },
      key(g, r, k) {
        const l = k == "arrowleft" ? -1 : k == "arrowright" ? 1 : 0;
        if (!l || l == r.l || r.ft) return;
        r.l = l;
        r.n++;
        snd(r.n % 2 ? "tick" : "hit");
      },
    },
    // a mira pula de queen em queen: E quando estiver em quem levantou a mão
    mira: {
      ini(g, r) {
        r.T = 14;
        r.k = -1;
        r.al = 5;
        this.nova(r);
      },
      nova(r) {
        r.k++;
        r.a = P([0, 1, 2, 3].filter((i) => i != r.a && i < os.length));
        r.m = P([0, 1, 2, 3].filter((i) => i != r.a && i < os.length));
        r.mt = 0.5;
        r.tr = null;
        os.forEach((e, i) => (e.pose = i == r.a ? 3 : 0));
      },
      tick(g, r, dt) {
        if (r.tr) {
          r.tr.t += dt * 2.8;
          if (r.tr.t >= 1 && !r.tr.d) {
            r.tr.d = 1;
            r.tr.ok ? (r.n++, snd("win"), (os[r.tr.i].pose = 0), (os[r.tr.i].jy = 5), typeof fxShake == "function" && fxShake(2, 0.12)) : snd("miss");
          }
          if (r.tr.t >= 1.45) {
            os[r.tr.i].jy = 0;
            me.sfr = 0;
            if (r.k >= r.al - 1) return (r.q = r.n / r.al), void (r.fim = 1);
            this.nova(r);
          }
        } else if ((r.mt -= dt * r.vl) <= 0) {
          r.mt = 0.42;
          let n = r.m;
          while (n == r.m) n = Math.random() < 0.34 ? r.a : Math.floor(Math.random() * os.length);
          r.m = n;
        }
        r.q = r.n / r.al;
      },
      key(g, r, k) {
        if (k != "e" || r.tr) return;
        r.tr = { t: 0, i: r.m, ok: r.m == r.a };
        me.sfr = 3;
        snd("tick");
      },
    },
    // comer enquanto a Tina não olha
    furta: {
      ini: (g, r) => ((r.T = 11), (r.bolo = 1), (r.s = 0), (r.pt = 1), (host.dir = 1)),
      tick(g, r, dt) {
        const e = !!(KEY.e || KEY[" "] || KEY.enter) && !(r.preso > 0);
        r.come = e && r.s != 2;
        if (r.preso > 0) r.preso -= dt;
        if ((r.pt -= dt) <= 0) {
          r.s = (r.s + 1) % 3; // 0 distraída · 1 vai olhar · 2 olhando
          r.pt = r.s == 0 ? R(0.8, 1.8) / r.vl : r.s == 1 ? 0.45 / r.vl : R(0.7, 1.1);
          host.dir = r.s == 2 ? 2 : 1;
          r.s == 1 && snd("tick");
        }
        if (r.s == 2 && e && r.pt < 0.8) (r.preso = 0.8), (r.bolo = Math.min(1, r.bolo + 0.12)), snd("miss"), say("host", "LOURO!", 1);
        if (r.come) {
          r.bolo -= dt * 0.24;
          if ((r.nh = (r.nh || 0) - dt) <= 0) (r.nh = 0.22), snd("tick");
        }
        r.q = 1 - Math.max(0, r.bolo);
        if (r.bolo <= 0) r.fim = 1;
        if (r.fim || r.t >= r.T) host.dir = 2;
      },
    },
    // cortar a vizinha no susto
    corta: {
      ini(g, r) {
        r.T = 16;
        r.k = -1;
        r.al = 4;
        r.s = 0;
        this.nova(r);
      },
      nova(r) {
        r.k++;
        r.e = P(os.filter((e) => e !== r.e));
        r.ab = R(0.7, 2.1);
        r.w = 0;
        r.rs = null;
      },
      tick(g, r, dt) {
        r.w += dt;
        g.vez = r.e;
        const j = 0.75 / r.vl;
        if (!r.rs && r.w > r.ab + j) (r.rs = "n"), (r.rw = r.w), say(r.e.id, P(["Falei primeiro!", "Obrigada, obrigada!", "E tem mais…"]), 1), snd("miss");
        if (r.rs && r.w - r.rw > 1) {
          r.e.jy = 0;
          if (r.k >= r.al - 1) return void (r.fim = 1);
          this.nova(r);
        }
        r.q = r.s / r.al;
      },
      key(g, r, k) {
        if (k != "e" || r.rs || r.w < 0.25) return;
        r.rw = r.w;
        if (r.w < r.ab) return (r.rs = "c"), void snd("miss");
        r.rs = "y";
        r.s += r.w - r.ab < 0.45 ? 1 : 0.7;
        r.q = r.s / r.al;
        me.sfr = 3;
        setTimeout(() => (me.sfr = 0), 600);
        r.e.jy = -5;
        say(S.me, IM34[g.c].c, 1);
        snd("hit");
      },
    },
  };

  // ---------- 5. o que aparece no palco durante o trejeito ----------
  const seta = (X, x, y, c) => (F(X, x - 5, y, 11, 2, "#12031c"), F(X, x - 4, y, 9, 2, c), F(X, x - 3, y + 2, 7, 1, c), F(X, x - 2, y + 3, 5, 1, c), F(X, x - 1, y + 4, 3, 1, c), F(X, x, y + 5, 1, 1, c));
  const desenha = (X, t, g) => {
    if (!r) return;
    const x = Math.round(me.x), y = me.y - jy(me), c = g.c;
    if (r.tp == "seq") {
      if (c == "nazare" && r.n) [["E=MC2", -30, -62], ["X+Y", 26, -66], ["3,14", -32, -44], ["2+2=5", 32, -48], ["A²+B²", 0, -76]].slice(0, Math.min(5, r.n)).forEach(([s, a, b]) => ntext(X, s, x + a, y + b, 5, "#ffffff"));
      if (c == "chaves" && r.n) ntext(X, "ISSO".concat(", ISSO".repeat(Math.min(2, Math.floor((r.n - 1) / 2)))), x, y - 70, 5, "#ffe08a");
      if (c == "vera" && r.u) ntext(X, "ÊPA!", x + (r.u == "arrowleft" ? -30 : r.u == "arrowright" ? 30 : 0), y - (r.u == "arrowup" ? 72 : 52), 7, "#ffe04a", "#ff2ba0");
      if (c == "gretchen") {
        // moldura de GIF que pisca a cada pose certa
        const a = r.ut != null && r.t - r.ut < 0.15 ? "#ffe04a" : "#ffffff";
        F(X, x - 24, y - 72, 48, 2, a), F(X, x - 24, y - 72, 2, 54, a), F(X, x + 22, y - 72, 2, 54, a), F(X, x - 24, y - 81, 20, 9, "#12031c"), ntext(X, "GIF", x - 14, y - 74, 5, "#ffffff");
      }
    } else if (r.tp == "alt") {
      const u = r.q || 0;
      if (c == "quico") [-1, 1].forEach((d) => (p34Bola(X, x + d * 9, y - 42, 4 + Math.round(u * 6), "#12031c"), p34Bola(X, x + d * 9, y - 42, 3 + Math.round(u * 6), "#f4a890")));
      if (c == "carminha" && r.q > 0.1) for (let k = 0; k < 4; k++) F(X, x + (k % 2 ? 1 : -1) * (18 + ((k * 7 + Math.floor(t * 12)) % 8)), y - 56 + k * 5, 7, 2, "#ff3a5a");
      if (/ines|joelma/.test(c) && Math.abs(r.sw) > 0.12) {
        for (let m = 0; m < 3; m++) for (let k = 0; k < 11; k++) { const v = k / 11, a = -1.3 + v * (1.5 + m * 0.18); F(X, x + r.sw * Math.cos(a) * (9 + k * 3.6), y - 53 + Math.sin(a) * (12 + k * 2) + 10, 6 - v * 2, 6, (c == "joelma" ? ["#a8742c", "#f0b860", "#f7d58a"] : ["#1a0e0a", "#2a1a14", "#4a2e20"])[m]); }
      }
      if (c == "xuxa") for (let k = 0; k < Math.floor(u * 6); k++) P34OBJ.beijo(X, x + 34 + k * 26, y - 58 - (k % 2) * 8 - (Math.floor(t * 4 + k) % 2) * 2);
      if (c == "palmirinha") {
        const a = Math.round(r.sw * 6);
        F(X, x + 8, y - 25, 24, 13, "#12031c"), F(X, x + 9, y - 24, 22, 11, "#e8f0f8"), F(X, x + 11, y - 24 - Math.round(u * 5), 18, 4 + Math.round(u * 5), "#ffe0a0"), F(X, x + 19 + a, y - 40, 3, 18, "#a8642c");
      }
      if (c == "narcisa") {
        const a = Math.round(r.sw * 5), bx = x + 20 + a, by = y - 22;
        F(X, bx - 5, by - 16, 11, 22, "#12031c"), F(X, bx - 4, by - 15, 9, 20, "#1f7a3a"), F(X, bx - 2, by - 25, 5, 10, "#12031c"), F(X, bx - 1, by - 24, 3, 9, "#ffd24a"), F(X, bx - 4, by - 8, 9, 7, "#fff6d0");
        // estourou: o jato sobe em coluna
        if (r.ft) for (let k = 0; k < 14; k++) F(X, bx - 1 + ((k * 5) % 9) - 4, by - 28 - ((k * 9 + Math.floor(t * 60)) % 60), 3, 5, k % 2 ? "#ffffff" : "#ffe9a0");
      }
      F(X, x - 28, y - 78, 56, 7, "#12031c"), F(X, x - 26, y - 76, Math.round(52 * u), 3, u >= 1 ? "#7dffb0" : "#ffe04a");
    } else if (r.tp == "mira") {
      const e = os[r.tr ? r.tr.i : r.m], ex0 = e.x, ey = e.y - 46;
      seta(X, os[r.a].x, os[r.a].y - 74 + (Math.floor(t * 5) % 2), "#ffe04a");
      if (!r.tr) { const q = r.m == r.a ? "#7dffb0" : "#ffffff"; [[-17, -17, 8, 2], [-17, -17, 2, 8], [10, -17, 8, 2], [16, -17, 2, 8], [-17, 16, 8, 2], [-17, 10, 2, 8], [10, 16, 8, 2], [16, 10, 2, 8]].forEach(([a, b, w, h]) => F(X, ex0 + a, ey + b, w, h, q)); }
      else { const u = Math.min(1, r.tr.t); r.tr.t < 1.25 && P34OBJ[r.x](X, Math.round(x + (ex0 - x) * u), Math.round(y - 44 + (ey - y + 44) * u - Math.sin(u * 3.14) * 26), Math.floor(r.tr.t * 8)); }
      for (let k = 0; k < r.al; k++) F(X, x - 22 + k * 9, y - 78, 8, 7, "#12031c"), F(X, x - 21 + k * 9, y - 77, 6, 5, k < r.n ? "#ffe04a" : "#4a2a66");
    } else if (r.tp == "furta") {
      if (r.s == 1) F(X, 28, 58, 5, 9, "#e0103a"), F(X, 28, 69, 5, 4, "#e0103a");
      const w = Math.round(34 * Math.max(0, r.bolo)), bx = x - 24;
      F(X, bx - 3, y - 17, 40, 3, "#d8d8e8");
      if (w > 1) F(X, bx - 1, y - 35, w + 2, 19, "#12031c"), F(X, bx, y - 34, w, 17, "#7a4020"), F(X, bx, y - 34, w, 5, "#ff9bd0"), F(X, bx, y - 25, w, 2, "#fff0d8");
      if (r.come) for (let k = 0; k < 4; k++) F(X, bx + w + ((k * 5 + Math.floor(t * 14) * 3) % 9), y - 19 - ((k * 5 + Math.floor(t * 14)) % 9), 2, 2, k % 2 ? "#ff9bd0" : "#7a4020");
    } else if (r.tp == "corta") {
      const e = r.e, ab = r.w >= r.ab && !r.rs, a = e.y - 78;
      if (ab) F(X, e.x - 6, a - 6, 13, 18, "#12031c"), F(X, e.x - 5, a - 5, 11, 16, "#ffe04a"), F(X, e.x - 1, a - 3, 3, 7, "#d0103a"), F(X, e.x - 1, a + 6, 3, 3, "#d0103a");
      else if (!r.rs) F(X, e.x - 9, a, 19, 9, "#12031c"), F(X, e.x - 8, a + 1, 17, 7, "#ffffff"), [0, 1, 2].forEach((k) => k <= Math.floor(t * 3) % 3 && F(X, e.x - 5 + k * 5, a + 4, 2, 2, "#12031c"));
      else F(X, e.x - 5, a, 11, 9, "#12031c"), F(X, e.x - 4, a + 1, 9, 7, r.rs == "y" ? "#3ddc97" : "#ff3a5a");
    } else if (r.tp == "segura" && g.ph == "segura" && c == "galvao") {
      const n = Math.floor(Math.min(1, g.v) * 13);
      if (n) ntext(X, "G" + "O".repeat(n), 178, 66, 11, "#ffe04a", "#1f8a3a");
      me.sfr = n ? 3 : 0;
    } else if (r.tp == "bip" && g.boca > 0) {
      // a tarja da censura
      F(X, x - 15, y - 45, 30, 9, "#12031c"), F(X, x - 14, y - 44, 28, 7, "#ffffff"), ntext(X, "PIII", x, y - 39, 5, "#d0103a");
    }
  };

  // ---------- 6. o bordão ----------
  const bordao = (g) => {
    g.vez = me;
    say("host", "Para encerrar, a câmera é sua!", 1);
    g.anel("Última câmera! Solte o bordão quando o anel encostar no <b>dourado</b>!", me, (q) => {
      p33Q(g, q, "soltou o bordão na hora certa", "atropelou o próprio bordão");
      say(S.me, IM34[g.c].b, 1);
      me.pose = 3;
      g.rv = h7Cl(g.rv + (q - 0.4) * 0.5, 0.05, 1);
      if (q >= 0.6) os.forEach((e) => (e.sfr = 34));
      g.reage(q == 1 ? "PARA TUDO!" : q >= 0.5 ? "Quase no tempo" : "Fora do tempo", q >= 0.6);
      const md = (a) => (a.reduce((s, v) => s + v, 0) / Math.max(1, a.length)) * 100;
      g.diz(g.rv > 0.75 ? "A Tina caiu da cadeira de tanto rir!" : g.rv > 0.4 ? "A Tina enxuga uma lágrima de riso." : "A Tina agradece, muito séria.", 2.2, () => g.acaba(["A Tina caiu da cadeira", "Deu para reconhecer", "Quem era mesmo?"], { Personagem: md(N.p), "Tempo da piada": md(N.t), Trejeito: N.m * 100, "Jogo de cintura": N.c * 100 }));
    });
  };
  p33(o, cb, D);
}

// ---------- registro ----------
{
  const c0 = GAMES.comedia7;
  GAMES.comedia7 = (o, cb) => ((o && o.v && o.v != "imita" ? c0 : gImita34)(o, cb));
  Object.assign(MG4S.comedia7, { n: "Show de Imitações", vk: "im34", go: "VALENDO!", obj: "Escolha uma famosa e fique nela até o fim.", r: ["Ache a resposta que é dela e solte o final no anel dourado.", "Faça o trejeito que todo mundo conhece.", "Corte as vizinhas e feche com o bordão."], k: [["← ↑ ↓ →", "escolher e fazer o trejeito"], ["E", "soltar a piada"]], rk: ["A Tina caiu da cadeira", "Deu para reconhecer", "Quem era mesmo?"], demo: "im34" });
  SKMAP.comedia7 = ["atu", "marcas mais largas e mais tempo para responder"];
  const f = t25F;
  TUT25.comedia7 = [
    { ic: "🎭", t: "Uma famosa até o fim", v: f(["🎭", "escolha a figura"], "→", ["💬", "ache a resposta DELA"], "→", ["⭕", "solte o final no anel dourado", 1]), d: ["Você começa a piada e a plateia segura o riso.", "Quando o anel encostar no dourado, aperte <b>E</b>."] },
    { ic: "💃", t: "Não é só falar", v: f(["💃", "faça o trejeito"], "→", ["✋", "corte a vizinha"], "→", ["😂", "faça a Tina rir", 1]), d: ["Cada figura tem um trejeito: bater cabelo, jogar chinelo, gritar gol…", "Quando a vizinha abrir a boca, <b>E</b> nela!"] },
  ];
  G9T.comedia7 = ["Show de Imitações: uma famosa, a bancada e as perguntas da Tina.", ["personagem", "tempo da piada", "trejeito"], "Escolha uma figura que você conhece bem: a resposta dela salta aos olhos."];
  const gh0 = GH;
  GH = function (k) {
    return k == "comedia7" ? G9T.comedia7[0] : gh0.apply(this, arguments);
  };
  Object.assign(P17["Show de Imitações"], { f: "Hoje a televisão brasileira inteira cabe na sua peruca. Façam a Tina rir.", p: [["🎭", "Escolher a famosa"], ["💬", "Responder como ela"], ["💃", "Fazer o trejeito"]], t: "Três perguntas, um trejeito e um bordão.", x: "Responder como você mesma." });
  M4DEMO.im34 = (X, t, c) => {
    m4Stage(X, c);
    const a = t % 4, u = Math.min(1, a / 2.4), ok = a > 1.8;
    m4Q(X, ok ? 3 : 0, 84, 92, 0);
    M4F(X, 52, 74, 64, 22, "#12031c"), M4F(X, 53, 75, 62, 20, "#7a1a4a"), M4F(X, 60, 80, 48, 8, "#fff6d0");
    const cx = 84, cy = 46, aro = (z, c) => { for (let k = 0; k < 90; k++) M4F(X, Math.round(cx + Math.cos(k / 14.3) * z), Math.round(cy + Math.sin(k / 14.3) * z), 2, 2, c); };
    aro(22, "#ffd24a"), aro(ok ? 22 : 44 - u * 29, ok ? "#ffffff" : "#ff5fa8");
    return ok ? 1 : 0;
  };
}

// ---------- mini challenge é mini ----------
// Imitação, roast, cenas e improviso a dois pedem tempo e personagem: só entram como prova principal.
// As minis são rápidas: ler, manipular fantoche, posar, dançar, maquiar, montar look, desfilar.
{
  const SO_MAXI = ["comedia7", "roast7", "cozinha7", "cena7", "terror7", "filme23", "comercial7", "costura7", "make7", "canto7", "coreo7", "impro", "cena", "novela", "stand", "piada"];
  SO_MAXI.forEach((k) => MG4NOPROVA.add(k)); // fora do rodízio da temporada
  for (const k in MG4MX) {
    MG4MX[k] = MG4MX[k].filter(([j]) => !SO_MAXI.includes(j)); // fora dos minis da galeria
    if (!MG4MX[k].length) delete MG4MX[k];
  }
  const LER = [["veneno7", { v: "veneno" }], { n: "A Biblioteca", d: "Leia as colegas com a piada certa e segure a pausa.", o: ["hum", "atu", "lip"] }],
    FAN = [["fantoche33", {}], { n: "Teatro de Fantoches", d: "Tire uma colega do baú e faça o boneco falar como ela.", o: ["hum", "atu", "lip"] }],
    POSE = [["pose", { n: 5 }], { n: "Ensaio Relâmpago", d: "Façam a pose pedida no instante do clique.", o: ["pas", "atu", "hum"] }],
    põe = (t, [mk, mi]) => {
      const e = EPOOL.find((x) => x.t == t);
      if (!e) return;
      e.mk = mk;
      e.mi = Object.assign({}, e.mi, mi);
      e._sy0 = { mk: e.mk, xk: e.xk, mi: e.mi };
    };
  põe("Acting Challenge", FAN);
  põe("Comedy Challenge", LER);
  põe("Lance sua Marca", POSE);
  põe("Herdeiras do Inferninho", LER);
  SYCAT.m = SYCAT.m.filter((c) => !SO_MAXI.includes(c.k[0]));
  [LER, FAN].forEach(([k, mi]) => SYCAT.m.some((c) => c.k[0] == k[0]) || SYCAT.m.push({ k, mi }));
  // o episódio só de fantoches sai do sorteio: a prova dele virou mini (temporadas salvas que o têm seguem)
  PV21OFF.add("Teatro de Fantoches");
}
