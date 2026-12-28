// ================= CHEGADA 32 · promo de looks e a entrada de cada queen =================
//   · PROMO = a roupa. Duplas e trios desfilam o figurino do tema, com o nome embaixo;
//   · ENTRADA = a pessoa, uma por vez: ela chega com a coreografia dela (CINE_ST), a câmera corta para closes
//     e ela conta no confessionário no que é boa (CH33). O cenário do confessionário é o estilo dela (CF33).
//     A jogadora entra por último, uma colega puxa conversa e ela escolhe como responder.

// conversas: assunto → temperamento → falas. {n}: com quem ela fala · {cid}: a cidade de quem fala
const CH32 = {
  // quem puxa a conversa
  a: {
    elogio: {
      debochada: ["{n}, odiei. Queria pra mim.", "Tá linda, {n}. Que raiva."],
      caótica: ["{n}! Eu PRECISO desse look!", "Para tudo! Olha essa mulher!"],
      dramática: ["{n}… eu quase chorei com esse look.", "Que entrada, {n}. Digna de novela."],
      vaidosa: ["{n}, finalmente alguém bem-vestida.", "Bonito, {n}. Quase como eu."],
      misteriosa: ["Eu sonhei com esse look, {n}.", "Sua aura é dourada, {n}."],
      festeira: ["Arrasou, {n}! Dá uma voltinha!", "Gente, chegou a festa! Gira, {n}!"],
      raiz: ["Ô {n}, tu tá bonita demais!", "Eita, {n}! Que capricho!"],
      doce: ["{n}, você tá parecendo um sonho!", "Que linda, {n}! Posso ver de perto?"],
    },
    alfineta: {
      debochada: ["{n}, isso é look ou pedido de ajuda?", "Veio montada ou veio fugida, {n}?"],
      caótica: ["{n}, tem uma etiqueta aí. Ops, falei!", "Amei a fantasia, {n}! Não é fantasia?"],
      dramática: ["Então é você, {n}. Eu esperava mais.", "Só uma de nós brilha, {n}."],
      vaidosa: ["{n}, esse tecido coça ou só parece?", "Corajoso esse look, {n}. Bem corajoso."],
      misteriosa: ["As cartas falaram de você, {n}. Mal.", "Você não vai longe, {n}. Eu vi."],
      festeira: ["{n}, que cara é essa? É velório?", "Sorri, {n}! Ou o cílio não deixa?"],
      raiz: ["{n}, muita pose pra pouca costura.", "Tira o nariz do teto, {n}. Vai tropeçar."],
      doce: ["{n}, você sempre chega gritando assim?", "Que… diferente, {n}. Foi de propósito?"],
    },
    abraco: {
      debochada: ["Vem cá, {n}. Só não borra minha base.", "{n}, já gostei. Não conta pra ninguém."],
      caótica: ["{n}! Abraço! Agora! Vem!", "Achei minha dupla do caos! {n}!"],
      dramática: ["{n}, me abraça. Eu precisava disso.", "Sinto que te conheço há vidas, {n}."],
      vaidosa: ["{n}, pode ficar do meu lado.", "Duas lindas juntas, {n}. Coitadas delas."],
      misteriosa: ["Eu sabia que você viria, {n}.", "{n}. Nossos caminhos já se cruzaram."],
      festeira: ["{n}! Vem, que a festa é nossa!", "Agora ficou bom! Me abraça, {n}!"],
      raiz: ["Chega mais, {n}! Aqui é família.", "Abraço apertado, {n}! Do meu jeito!"],
      doce: ["{n}! Posso te dar um abraço?", "Que bom que você chegou, {n}!"],
    },
    medo: {
      debochada: ["{n}, eu tô tremendo. É o ar, tá?", "Se eu desmaiar, {n}, tira foto do lado bom."],
      caótica: ["{n}, esqueci meu nome. Qual é o meu nome?", "Eu tô calma! Eu TÔ CALMA, {n}!"],
      dramática: ["Meu coração vai sair pela boca, {n}.", "E se eu for a primeira a sair, {n}?"],
      vaidosa: ["{n}, me diz que o cílio tá no lugar.", "Eu não tô nervosa, {n}. Tô… brilhando."],
      misteriosa: ["Hoje a lua tá estranha, {n}.", "Tive um mau pressentimento, {n}."],
      festeira: ["{n}, eu rio quando fico nervosa. Socorro!", "Minha perna não para, {n}. Vira dança?"],
      raiz: ["Nunca estive num lugar assim, {n}.", "Minha mãe tá vendo, {n}. Que nervoso!"],
      doce: ["{n}, você também tá com medo?", "Segura minha mão um pouquinho, {n}?"],
    },
    cidade: {
      debochada: ["E você, {n}? Fugiu de onde?"],
      caótica: ["{n}! Você veio de onde? De outro planeta?"],
      dramática: ["Que estrada te trouxe até aqui, {n}?"],
      vaidosa: ["{n}, onde fazem gente bonita assim?"],
      misteriosa: ["Você vem de longe, {n}. Eu sinto."],
      festeira: ["{n}, me conta: tua terra é boa de festa?"],
      raiz: ["Tu é de onde, {n}?"],
      doce: ["{n}, você veio de muito longe?"],
    },
  },
  // quem responde
  b: {
    elogio: {
      debochada: ["Eu sei. Mas continua falando.", "Obrigada. Foi caro e eu não paguei."],
      caótica: ["Sério? Colei tudo no táxi!", "Tem cola quente em mim agora mesmo!"],
      dramática: ["Você não sabe o que isso significa pra mim.", "Eu sofri por cada ponto deste look."],
      vaidosa: ["Óbvio. Mas é bom ouvir.", "Este é o simples. Espera só."],
      misteriosa: ["Foi ela que me escolheu. A roupa.", "Costurei na lua cheia."],
      festeira: ["Então olha a voltinha! Uhul!", "E ainda brilha no escuro, amor!"],
      raiz: ["Foi minha vó que me ensinou!", "Fiz à mão, na mesa da cozinha!"],
      doce: ["Ai, para! Fiquei vermelha!", "Você é um amor! O seu também é lindo!"],
    },
    alfineta: {
      debochada: ["Que fofa. Ensaiou no espelho?", "Decorou essa sozinha? Parabéns."],
      caótica: ["Ha! Boa! …Pera, era comigo?", "Cuidado que eu mordo. Brincadeira. Ou não."],
      dramática: ["Você vai se arrepender disso.", "Primeiro dia. E já uma facada."],
      vaidosa: ["Inveja envelhece, meu bem.", "Fala com a minha mão. Ela tem mais brilho."],
      misteriosa: ["Eu anoto tudo. Tudo.", "O palco vai te responder por mim."],
      festeira: ["Nem você estraga minha noite!", "Ih, alguém acordou sem glitter!"],
      raiz: ["Pois eu resolvo é no palco.", "Fala na minha cara de novo, vai."],
      doce: ["Eu sou boazinha. Não sou boba.", "Nossa. Vou fingir que não ouvi."],
    },
    abraco: {
      debochada: ["Tá, tá. Dois segundos de abraço.", "Gostei de você. Que ódio."],
      caótica: ["Vou te levantar do chão! Peguei!", "Melhor amiga! Já decidi!"],
      dramática: ["Eu esperei tanto por alguém assim.", "Não me solta. Ainda não."],
      vaidosa: ["Abraço rápido. Olha o look.", "Você tem bom gosto. Fica."],
      misteriosa: ["Eu também senti.", "Estava escrito."],
      festeira: ["Agora ninguém segura a gente!", "Abraço com pulinho! Vai!"],
      raiz: ["Aqui é parceria até o fim!", "Agora tu tem uma irmã."],
      doce: ["Eu precisava muito desse abraço!", "Vamos cuidar uma da outra?"],
    },
    medo: {
      debochada: ["Relaxa. Pior que você, só as outras.", "Respira. Se cair, cai com pose."],
      caótica: ["Eu também! Vamos gritar juntas?", "Eu comi três coxinhas de nervoso."],
      dramática: ["O medo faz parte da cena. Usa.", "Eu também. Vamos sofrer bonito."],
      vaidosa: ["Queixo pra cima. Pronto, já melhorou.", "Copia minha postura. Isso."],
      misteriosa: ["Respira. O destino é paciente.", "O medo só visita quem importa."],
      festeira: ["Nervoso se cura dançando! Vem!", "Me dá a mão e pula comigo!"],
      raiz: ["Pisa firme. O chão é nosso.", "Tu chegou até aqui. Já venceu muito."],
      doce: ["Tô aqui. A gente vai conseguir.", "Me dá a mão. Vamos juntas."],
    },
    cidade: {
      debochada: ["{cid}. Pode aplaudir."],
      caótica: ["{cid}! Peguei três ônibus errados!"],
      dramática: ["{cid}. Saí de lá chorando."],
      vaidosa: ["{cid}. Eu era a coisa mais bonita de lá."],
      misteriosa: ["{cid}. Mas só apareço à noite."],
      festeira: ["{cid}! Lá a festa nem acaba!"],
      raiz: ["{cid}, com muito orgulho!"],
      doce: ["{cid}! Já tô com saudade de casa."],
    },
    pose: {
      debochada: ["Tá, essa foto vai pra parede."],
      caótica: ["Eu pisquei! De novo!"],
      dramática: ["Um retrato. Antes da tempestade."],
      vaidosa: ["Meu melhor lado são os dois."],
      misteriosa: ["Eu nunca saio em fotos. Hoje, sim."],
      festeira: ["Faz careta! Agora chique!"],
      raiz: ["Essa eu mando pra minha mãe!"],
      doce: ["Vou guardar essa pra sempre!"],
    },
  },
  // as três reações da jogadora: [botão, fala, resposta, relação, fama]
  eu: [
    ["🤗 Abraçar", ["Vem cá, {n}!", "{n}! Que bom te ver aqui!"], "abraco", 40, 0],
    ["💅 Posar junto", ["{n}, olha a câmera!", "Foto, {n}! Faz carão!"], "pose", 15, 2],
    ["😏 Provocar", ["{n}, aproveita. É o seu melhor dia.", "Bonito, {n}. Pena que eu cheguei."], "alfineta", -35, 3],
  ],
};
const ch32T = (i) => (CH32.b.abraco[cTemp(i)] ? cTemp(i) : "doce");
const ch32N = (i) => (typeof nm1 == "function" ? nm1(i) : cNm(i).split(" ")[0]);
// tempo de leitura de um balão (segundos da cena), segundo "Velocidade dos textos"
const ch32Ler = (s) => cCl((s.length / cPace().rcps) * 0.85, 1.35, 3);

// ---------- sobre o que falam ----------
function ch32Conversa(a, b, U) {
  const c = typeof psComp == "function" ? psComp(a, b) : 0,
    ops = c < 0 ? ["alfineta"] : c > 0 ? ["abraco", "elogio", "medo"] : ["cidade", "medo", "elogio"],
    n = (k) => U[k] || 0,
    as = ops.slice().sort((x, y) => n(x) - n(y) || Math.random() - 0.5)[0],
    pega = (L, para, de) => {
      const s = P(L.filter((x) => !U[x]).length ? L.filter((x) => !U[x]) : L);
      U[s] = 1;
      return s.replace("{n}", ch32N(para)).replace("{cid}", (bio(de) || {}).cid || "Longe");
    };
  U[as] = n(as) + 1;
  return { as, l1: pega(CH32.a[as][ch32T(a)], b, a), l2: pega(CH32.b[as][ch32T(b)], a, b), pega };
}

// ---------- desenho ----------
// balão de fala: branco, com a ponta em quem está falando
function ch32Balao(X, L, t, t0, t1, s, x, y, col) {
  if (t < t0 || t > t1) return;
  const k = cOut((t - t0) / 0.16),
    fs = L.fs(L.land ? 31 : 27),
    mx = L.W * (L.land ? 0.36 : 0.62);
  X.save();
  X.font = fs + "px VT323, monospace";
  const ls = cWrap(X, s, mx),
    w = Math.max(...ls.map((l) => X.measureText(l).width)) + 34,
    h = ls.length * fs * 0.95 + 22,
    bx = cCl(x - w / 2, 14, L.W - w - 14);
  X.globalAlpha = Math.min(1, k * 1.4) * cCl((t1 - t) / 0.12);
  X.translate(x, y);
  X.scale(0.7 + 0.3 * k, 0.7 + 0.3 * k);
  X.translate(-x, -y);
  const cx = Math.round(bx),
    cy = Math.round(y - 14 - h),
    caixa = (g, c) => {
      X.fillStyle = c;
      X.fillRect(cx - g, cy + 5 - g, w + g * 2, h - 10 + g * 2);
      X.fillRect(cx + 5 - g, cy - g, w - 10 + g * 2, h + g * 2);
      [0, 5, 10].forEach((d) => X.fillRect(Math.round(x) - (12 - d) - g, cy + h + d - 1, (12 - d) * 2 + g * 2, 6 + g));
    };
  caixa(4, "#14031f");
  caixa(0, "#ffffff");
  X.fillStyle = col;
  X.fillRect(cx + 5, cy, w - 10, 4);
  ls.forEach((l, n) => {
    X.fillStyle = "#1a0a2a";
    X.textAlign = "left";
    X.textBaseline = "alphabetic";
    X.fillText(l, cx + 17, cy + 10 + fs * 0.76 + n * fs * 0.95);
  });
  X.restore();
}
function ch32Nome(X, L, t, t0, i, x, y, todo) {
  const k = cOut((t - t0) / 0.25);
  if (k <= 0) return;
  const s = todo ? cNm(i) : i === S.me && !S.spec ? "VOCÊ" : ch32N(i),
    fs = L.fs(27);
  X.save();
  X.globalAlpha = k;
  X.font = fs + "px VT323, monospace";
  const w = X.measureText(s).width + 26;
  X.fillStyle = "#14031f";
  X.fillRect(x - w / 2, y, w, fs + 8);
  X.fillStyle = cCol(i);
  X.fillRect(x - w / 2, y + fs + 5, w * k, 3);
  cTxt(X, s, x, y + fs * 0.88, "#fff", fs, "center");
  X.restore();
}
// quem já chegou assiste no fundo, dos dois lados da porta
function ch32Fundo(X, L, t, ids, feliz, tReage) {
  const m = ids.length;
  ids.forEach((i, k) => {
    const lado = k % 2 ? 1 : -1,
      p = (Math.floor(k / 2) + 0.5) / Math.max(1, Math.ceil(m / 2)),
      x = L.W / 2 + lado * L.W * cLerp(0.13, 0.46, p),
      s = Math.max(1, L.sF * 0.4),
      r = t - tReage - (k % 3) * 0.08,
      on = r > 0 && r < 1.1;
    cSpr(X, i, on && !feliz ? (lado > 0 ? 1 : 2) : 0, on && feliz ? cPose(i) : 20 + (Math.floor(t * 1.3 + k) % 2), x, L.yF + L.h * 0.07 + (k % 3) * 4 - (on && feliz ? Math.abs(Math.sin(r * 9)) * 7 * s * 0.5 : 0), s, 1, 0, 0, 0.18);
  });
}

// ---------- no que ela é boa, dito do jeito dela ----------
// melhor talento × temperamento: 48 falas. Num elenco de 10, ninguém repete.
const CH33 = {
  cos: {
    debochada: "Eu costuro. As outras colam e torcem.",
    caótica: "Já fiz vestido de cortina. A cortina era do hotel.",
    dramática: "Cada costura minha tem uma lágrima. E um forro impecável.",
    vaidosa: "Meu look é feito por mim. Dá pra notar, né?",
    misteriosa: "Eu costuro de madrugada. O tecido fala mais baixo.",
    festeira: "Três horas, dois metros de paetê e um sonho. Sai vestido!",
    raiz: "Aprendi na máquina da minha avó. Ela pedala, eu brilho.",
    doce: "Eu costuro o meu e ainda ajudo quem tá do lado.",
  },
  hum: {
    debochada: "Eu faço rir. Às vezes de mim. Quase sempre delas.",
    caótica: "Eu abro a boca sem saber o que vem. Vem coisa boa.",
    dramática: "Comédia é coisa séria. Eu sofro pra vocês gargalharem.",
    vaidosa: "Bonita e engraçada. Sim, deixaram.",
    misteriosa: "Eu falo pouco. Quando falo, alguém cospe o café.",
    festeira: "Me dá um microfone e cinco minutos. Só isso.",
    raiz: "Eu conto o que aconteceu lá em casa. Nem precisa inventar.",
    doce: "Faço rir sem machucar ninguém. É mais difícil, viu?",
  },
  dan: {
    debochada: "Elas contam até oito. No cinco eu já ganhei.",
    caótica: "Eu não decoro o passo. O passo é que me persegue.",
    dramática: "Quando eu danço, alguém na plateia liga pro ex.",
    vaidosa: "Abro espacate e não desmancho o cabelo.",
    misteriosa: "Eu danço devagar. É aí que eu ganho.",
    festeira: "Tocou, eu fui. Pode ser até toque de celular.",
    raiz: "Cresci em roda de samba. Meu pé não sabe ficar parado.",
    doce: "Dançar é o jeito que eu tenho de dizer obrigada.",
  },
  atu: {
    debochada: "Eu finjo costume até em velório. Imagina com roteiro.",
    caótica: "Me dá um papel. Eu devolvo três personagens.",
    dramática: "Eu choro do olho esquerdo. Do direito é cachê extra.",
    vaidosa: "A câmera me procura. Eu só deixo.",
    misteriosa: "Ninguém sabe quando eu tô atuando. Nem agora.",
    festeira: "Eu faço a mocinha, a vilã e a vizinha. No mesmo dia.",
    raiz: "Fiz teatro na praça, na chuva, sem microfone. Isto é luxo.",
    doce: "Eu escuto a outra em cena. O resto vem sozinho.",
  },
  pas: {
    debochada: "Passarela é simples: eu ando, elas anotam.",
    caótica: "Já caí num desfile. Levantei com outra pose. Aplaudiram.",
    dramática: "Eu não desfilo. Eu conto uma história em doze passos.",
    vaidosa: "Eu paro no fim da passarela e deixo vocês olharem.",
    misteriosa: "Eu entro em silêncio. Quem faz barulho é o look.",
    festeira: "Passarela comigo tem giro, tem leque e tem grito.",
    raiz: "Treinei de salto no paralelepípedo. Passarela é descanso.",
    doce: "Eu desfilo por quem nunca pôde. Aí ninguém me segura.",
  },
  lip: {
    debochada: "Se me puserem pra dublar, peçam desculpa pra outra.",
    caótica: "Dublando, já perdi um sapato e um cílio. O lugar, nunca.",
    dramática: "Eu não dublo a música. Eu conto o que ela esconde.",
    vaidosa: "Eu sei cada respiro da letra. E cada câmera.",
    misteriosa: "Na dublagem eu viro outra. Não controlo quem.",
    festeira: "Rainha do karaokê. Nunca devolvi um microfone.",
    raiz: "Eu dublo desde pequena, com a escova de cabelo na mão.",
    doce: "Eu sou quietinha. Até a música começar.",
  },
};
const CH33S = { cos: "costura", hum: "humor", dan: "dança", atu: "atuação", pas: "passarela", lip: "dublagem" };
// o melhor talento de cada uma; se duas dariam a mesma fala, a segunda usa o próximo talento dela
function ch33Falas(ids) {
  const usadas = new Set(),
    out = {};
  ids.forEach((i) => {
    const ks = Object.keys(CH33S).sort((a, b) => (Q[i].s[b] || 0) - (Q[i].s[a] || 0)),
      k = ks.slice(0, 3).find((x) => !usadas.has(x + ch32T(i))) || ks[0];
    usadas.add(k + ch32T(i));
    out[i] = { k, t: CH33[k][ch32T(i)] };
  });
  return out;
}

// uma cor para cada uma: as sorteadas vinham sem matiz (q.h) e ficavam todas vermelhas nas cenas.
// A ordem segue a cor da peruca; a distância é igual, para ninguém repetir.
function ch32Cores() {
  const mat = (i) => {
      const n = parseInt(String(HC[(Q[i].o || {}).wc] || "#ff2bd6").slice(1), 16),
        [r, g, b] = [n >> 16, (n >> 8) & 255, n & 255],
        M = Math.max(r, g, b),
        d = M - Math.min(r, g, b) || 1;
      return ((M == r ? (g - b) / d + 6 : M == g ? (b - r) / d + 2 : (r - g) / d + 4) * 60) % 360;
    },
    sem = S.qs.filter((i) => Q[i] && Q[i].h == null).sort((a, b) => mat(a) - mat(b));
  sem.forEach((i, j) => (Q[i].h = Math.round((j * 360) / sem.length + 8) % 360));
}

// ---------- o confessionário de cada estilo ----------
// Tudo é desenhado numa tela pequena, 1 ponto = 1 pixel, e ampliado por um número inteiro: um tamanho só de pixel.
// Nada voa: os elementos dela são o cenário. p: retângulo · b: bola · A: parede larga · B: canto estreito · f: 0/1 (pisca)
const CF33 = {
  cortina({ p, b, A, B, W, H, f }) {
    for (let x = 0; x < W; x += 6) p(["#5a0a1e", "#7a1028", "#9a1834"][(x / 6) % 3], x, 0, 6, H);
    for (let x = 0; x < W; x += 12) p("#c9902a", x, 0, 11, 4), p("#8a5a14", x, 4, 9, 2), p("#ffd86a", x + 2, 6, 5, 1);
    moldura33(p, A.x + 14, A.y + 8, 42, 30, "#1c0a18");
    [[25, 21, "#fff0d0", 1], [44, 25, "#c98cff", 0]].forEach(([x, y, c, ri]) => {
      b(c, A.x + x, A.y + y, 7), p("#1c0a18", A.x + x - 4, A.y + y - 2, 3, 2), p("#1c0a18", A.x + x + 2, A.y + y - 2, 3, 2);
      p("#1c0a18", A.x + x - 3, A.y + y + 3, 7, 1), p("#1c0a18", A.x + x - 4, A.y + y + (ri ? 2 : 4), 1, 1), p("#1c0a18", A.x + x + 4, A.y + y + (ri ? 2 : 4), 1, 1);
    });
    refletor33(p, b, B.x + 14, H, f);
  },
  vila({ p, b, A, B, W, H, f }) {
    papel33(p, W, H, "#10261c", "#183a2a");
    janela33(p, b, A.x + 18, A.y + 6, 36, 40, f ? "#2a3a5a" : "#141c34", (x, y) => {
      f && [[14, 6], [12, 10], [16, 14], [13, 18], [17, 22], [14, 27]].forEach(([a, c]) => p("#eaffb0", x + a, y + c, 4, 4));
    });
    vela33(p, B.x + 8, H - 26, f), vela33(p, B.x + 15, H - 34, !f), vela33(p, B.x + 22, H - 26, f);
    p("#c9902a", B.x + 6, H - 14, 22, 2), p("#8a5a14", B.x + 15, H - 12, 4, 12);
  },
  grade({ p, b, A, B, W, H, f }) {
    p("#0c0a2a", 0, 0, W, H);
    for (let x = 0; x < W; x += 10) p("#1d1a55", x, 0, 1, H);
    for (let y = 4; y < H; y += 10) p("#1d1a55", 0, y, W, 1);
    // computador de tubo
    p("#cfd4ea", A.x + 16, A.y + 12, 34, 26), p("#9aa0c0", A.x + 16, A.y + 34, 34, 4), p("#0a2a2a", A.x + 19, A.y + 15, 28, 17);
    p("#3dffc0", A.x + 26, A.y + 20, 2, 3), p("#3dffc0", A.x + 37, A.y + 20, 2, 3), p("#3dffc0", A.x + 27, A.y + 27, 11, 1), p("#3dffc0", A.x + 26, A.y + 26, 1, 1), p("#3dffc0", A.x + 38, A.y + 26, 1, 1);
    p("#9aa0c0", A.x + 28, A.y + 38, 10, 3), p("#cfd4ea", A.x + 14, A.y + 41, 38, 4), f && p("#ff2bd6", A.x + 45, A.y + 35, 2, 1);
    [0, 1, 2].forEach((k) => cd33(p, b, B.x + 16, 14 + k * 20, ["#ff8ae0", "#8ad8ff", "#b0ffb0"][k]));
    p("#ff2bd6", B.x + 3, 6, 2, H - 12), p("#2fd4c4", B.x + 27, 6, 2, H - 12);
  },
  pop({ p, b, A, B, W, H, f }) {
    p("#5a0f5e", 0, 0, W, H);
    for (let y = 0; y < H; y += 6) for (let x = (y / 6) % 2 ? 3 : 0; x < W; x += 6) p("#7a1c78", x, y, 2, 2);
    estrela33(p, A.x + 18, A.y + 24, "#ffd24a"), estrela33(p, A.x + 50, A.y + 30, "#2fd4c4");
    p("#cfd4ea", A.x + 34, 0, 1, A.y + 8), b("#8a90b8", A.x + 34, A.y + 16, 9);
    for (let y = -8; y < 9; y += 3) for (let x = -8; x < 9; x += 3) x * x + y * y < 66 && p((x + y + f) % 2 ? "#ffffff" : "#c0c8ea", A.x + 34 + x, A.y + 16 + y, 2, 2);
    for (let y = 8; y < H; y += 9) p("#1a0626", B.x + 10, y, 12, 8), b((y / 9 + f) % 2 >= 1 ? "#ffd24a" : "#ff5fc0", B.x + 16, y + 4, 2);
  },
  sol({ p, b, A, B, W, H }) {
    papel33(p, W, H, "#a3532a", "#b0602f");
    p("#6a3018", 0, H - 12, W, 12);
    janela33(p, b, A.x + 14, A.y + 5, 44, 40, "#ffb84a", (x, y) => {
      p("#ffd36a", x, y + 16, 40, 8), b("#fff0b0", x + 20, y + 17, 9), p("#c4682a", x, y + 26, 40, 10);
      cacto33(p, x + 8, y + 32, 14), cacto33(p, x + 32, y + 32, 10);
    });
    p("#c4682a", B.x + 9, H - 16, 14, 16), p("#e08a4a", B.x + 7, H - 18, 18, 4), cacto33(p, B.x + 16, H - 18, 32);
  },
  forro({ p, b, A, B, W, H, f }) {
    for (let x = 0; x < W; x += 9) p((x / 9) % 2 ? "#5e3216" : "#6b3a1a", x, 0, 9, H), p("#4a2610", x, 0, 1, H);
    [4, 15].forEach((y, r) => {
      p("#fff0d0", 0, y, W, 1);
      for (let x = r * 5; x < W; x += 10) {
        const c = ["#ff4fa8", "#ffd24a", "#2fd4c4", "#ff6a2a", "#ffffff"][((x / 5) | 0) % 5];
        p(c, x, y + 1, 7, 5), p(c, x, y + 6, 2, 2), p(c, x + 5, y + 6, 2, 2);
      }
    });
    // sanfona na prateleira
    p("#3a1c0a", A.x + 12, A.y + 41, 48, 3), p("#c01f3f", A.x + 18, A.y + 26, 10, 15), p("#c01f3f", A.x + 44, A.y + 26, 10, 15);
    for (let k = 0; k < 8; k++) p(k % 2 ? "#fff0d0" : "#2a1206", A.x + 28 + k * 2, A.y + 27, 2, 13);
    for (let k = 0; k < 4; k++) p("#ffffff", A.x + 20, A.y + 28 + k * 3, 6, 2);
    b("#ffd24a", A.x + 49, A.y + 33, 2);
    p("#2a1206", B.x + 15, 22, 1, 8), p("#8a5a14", B.x + 10, 30, 12, 2), p(f ? "#ffd86a" : "#ffb02a", B.x + 11, 32, 10, 12), p("#fff6d0", B.x + 14, 36, 4, 6), p("#8a5a14", B.x + 10, 44, 12, 2);
  },
  piada({ p, b, A, B, W, H, f }) {
    tijolo33(p, W, H);
    p("#1a0a10", A.x + 10, A.y + 10, 50, 26);
    texto33(p, "HAHA", A.x + 15, A.y + 15, 3, f ? "#ff5fc0" : "#ffb0e6");
    p("#c0c4d8", B.x + 15, 30, 2, H - 30), p("#c0c4d8", B.x + 8, H - 3, 16, 3), p("#22222e", B.x + 12, 18, 8, 11), p("#6a6a80", B.x + 13, 20, 6, 1), p("#6a6a80", B.x + 13, 23, 6, 1), p("#c0c4d8", B.x + 12, 29, 8, 2);
  },
  lustre({ p, b, A, B, W, H, f }) {
    p("#5a1420", 0, 0, W, H);
    for (let x = 0; x < W; x += 14) p("#6a1c2a", x, 0, 7, H);
    for (let y = H - 24; y < H; y += 6) for (let x = 0; x < W; x += 6) p((x + y - H) % 12 ? "#f6e8d8" : "#d0243a", x, y, 6, 6);
    p("#c9902a", 0, H - 27, W, 3);
    const x = A.x + 35;
    p("#c9902a", x, 0, 1, A.y + 8);
    [[22, 8], [15, 15], [8, 22]].forEach(([w, y], r) => {
      p("#c9902a", x - w, A.y + y, w * 2 + 1, 2);
      for (let k = -w; k <= w; k += 4) p((k + r + f) & 1 ? "#ffffff" : "#ffe9a8", x + k, A.y + y + 2, 1, 4);
    });
    [6, 14, 22].forEach((k) => (p("#cfd4ea", B.x + k, 8, 1, 42), p("#7a3a1c", B.x + k - 3, 14, 7, 7), p("#9a4a24", B.x + k - 3, 23, 7, 7), p("#7a3a1c", B.x + k - 3, 32, 7, 7), p("#c9902a", B.x + k - 1, 4, 3, 5)));
  },
  coroa({ p, b, A, B, W, H, f }) {
    papel33(p, W, H, "#32105a", "#43186e");
    moldura33(p, A.x + 12, A.y + 4, 46, 40, "#7a0f3a");
    coroa33(p, A.x + 21, A.y + 14, 2, f);
    p("#f0e6f6", B.x + 7, H - 34, 18, 34), p("#cfc0de", B.x + 11, H - 34, 2, 34), p("#cfc0de", B.x + 19, H - 34, 2, 34), p("#ffffff", B.x + 4, H - 38, 24, 4);
    p("#c01f5a", B.x + 7, H - 43, 18, 5), coroa33(p, B.x + 9, H - 51, 1, f);
  },
  arco({ p, b, A, B, W, H, f }) {
    for (let x = 0; x < W; x += 8) p((x / 8) % 2 ? "#4a0a22" : "#5c0f2c", x, 0, 8, H);
    p("#2a0414", A.x + 13, A.y + 4, 44, 42), p("#a8c0d8", A.x + 18, A.y + 9, 34, 32), p("#d8e8f6", A.x + 22, A.y + 12, 4, 24), p("#d8e8f6", A.x + 29, A.y + 12, 2, 24);
    for (let k = 0; k < 6; k++) [A.x + 15, A.x + 54].forEach((x) => p((k + f) % 2 ? "#fff6c0" : "#ffb02a", x, A.y + 7 + k * 6, 2, 3));
    for (let k = 0; k < 6; k++) p((k + f) % 2 ? "#ffb02a" : "#fff6c0", A.x + 20 + k * 6, A.y + 6, 3, 2);
    p("#c9902a", B.x + 13, 8, 6, 3);
    for (let y = 10; y < 62; y += 3) b(y % 2 ? "#ff4fa8" : "#ff86c8", B.x + 12 + ((y / 3) & 1 ? 1 : 0), y, 3), y < 46 && b(y % 2 ? "#ff86c8" : "#ff4fa8", B.x + 21 - ((y / 3) & 1 ? 1 : 0), y, 3);
  },
  som({ p, b, A, B, W, H, f, q }) {
    p("#101a46", 0, 0, W, H);
    for (let y = 0; y < H; y += 8) for (let x = 0; x < W; x += 8) p("#182458", x, y, 7, 7);
    p("#0a0f2a", A.x + 8, A.y + 6, 54, 38);
    for (let k = 0; k < 9; k++) {
      const h = 2 + Math.abs(((k * 7 + q * 5) % 13) - 6);
      for (let j = 0; j < h; j++) p(j > 5 ? "#ff3a6a" : j > 3 ? "#ffd24a" : "#3dffc0", A.x + 11 + k * 6, A.y + 40 - j * 4, 4, 3);
    }
    p("#c0c4d8", B.x + 15, 34, 2, H - 34), p("#e8ecff", B.x + 10, 12, 12, 20), [15, 19, 23, 27].forEach((y) => p("#6a7098", B.x + 11, y, 10, 2)), p("#c0c4d8", B.x + 9, 32, 14, 2);
  },
  caixas({ p, b, A, B, W, H, f }) {
    p("#1c1030", 0, 0, W, H);
    for (let k = -H; k < W; k += 16) for (let y = 0; y < H; y += 2) p("#281746", k + y, y, 7, 2);
    p("#12081e", A.x + 4, A.y + 6, 62, 22);
    texto33(p, "BAILE", A.x + 9, A.y + 10, 3, f ? "#3dffc0" : "#a0ffe0");
    p("#8a90b8", A.x + 14, A.y + 32, 42, 15), p("#5a608a", A.x + 14, A.y + 44, 42, 3), b("#1a1430", A.x + 22, A.y + 39, 5), b("#1a1430", A.x + 47, A.y + 39, 5), b("#ff2bd6", A.x + 22, A.y + 39, f ? 3 : 2), b("#ff2bd6", A.x + 47, A.y + 39, f ? 3 : 2), p("#1a1430", A.x + 29, A.y + 35, 12, 6);
    [H - 27, H - 54, H - 81].forEach((y) => (p("#0a0612", B.x + 2, y, 28, 26), p("#33244e", B.x + 3, y + 1, 26, 24), b("#0a0612", B.x + 16, y + 13, 10), b("#ff2bd6", B.x + 16, y + 13, f ? 8 : 7), b("#1a0f2a", B.x + 16, y + 13, 5), b("#ffd24a", B.x + 16, y + 13, 2)));
  },
  oitenta({ p, b, A, B, W, H }) {
    p("#14405e", 0, 0, W, H);
    for (let k = 0; k < W + H; k += 18) for (let y = 0; y < H; y += 2) p("#1a4c6e", k - y, y, 6, 2);
    moldura33(p, A.x + 10, A.y + 3, 50, 42, "#2a1050", "#ff5fc0");
    for (let y = -14; y < 15; y++) {
      const w = Math.floor(Math.sqrt(210 - y * y));
      (y < 0 || y % 4 < 2) && p(y < -5 ? "#ffd24a" : y < 5 ? "#ff8a3a" : "#ff3a8a", A.x + 35 - w, A.y + 24 + y, w * 2, 1);
    }
    p("#8a5a2a", B.x + 15, 34, 3, H - 48), p("#ff5fc0", B.x + 9, H - 15, 15, 15), p("#ff9ad6", B.x + 9, H - 15, 15, 3);
    [[-1, 0], [1, 0], [-1, 1], [1, 1]].forEach(([d, r]) => { for (let k = 0; k < 13; k++) p(r ? "#1f9a6a" : "#3ddc97", B.x + 16 + d * k, 32 - r * 9 + Math.floor((k * k) / (r ? 9 : 14)), 2, 3); });
  },
  plumas({ p, b, A, B, W, H, f }) {
    papel33(p, W, H, "#0e5a4a", "#15705a");
    // costeiro no suporte
    const x = A.x + 35, y = A.y + 44;
    for (let r = 1; r >= 0; r--)
      for (let k = -6; k <= 6; k++) {
        const a = (k / 6) * 1.35, R1 = r ? 38 : 26;
        for (let d = 8; d < R1; d += 2) b(["#ff2bd6", "#ffd24a", "#ff6a2a", "#8a4aff"][(k + 6 + r) % 4], Math.round(x + Math.sin(a) * d), Math.round(y - Math.cos(a) * d), d > R1 - 7 ? 3 : 2);
      }
    b("#c9902a", x, y - 4, 7), b("#fff0b0", x, y - 4, 3);
    p("#ffffff", B.x + 5, H - 24, 22, 4), p("#d0243a", B.x + 5, H - 20, 22, 20), p("#ffd24a", B.x + 5, H - 13, 22, 3), [8, 15, 22].forEach((k) => p("#e8ecff", B.x + k, H - 20, 2, 20));
    b("#f6e8d8", B.x + 16, 22, 9), b("#c4682a", B.x + 16, 22, 7), b("#f6e8d8", B.x + 16, 22, 6);
  },
  costura({ p, b, A, B, W, H }) {
    p("#e2c8d8", 0, 0, W, H);
    for (let y = 0; y < H; y += 8) p("#d4b4c8", 0, y, W, 1);
    for (let x = 0; x < W; x += 8) p("#d4b4c8", x, 0, 1, H);
    [16, 36].forEach((y, r) => {
      p("#6a3a2a", A.x + 6, A.y + y + 9, 58, 3);
      for (let k = 0; k < 7; k++) {
        const c = ["#d0243a", "#ff8a3a", "#c9902a", "#2a9a6a", "#2a6ad0", "#8a3ac0", "#ff4fa8"][(k + r * 3) % 7];
        p("#8a5a3a", A.x + 8 + k * 8, A.y + y, 6, 1), p(c, A.x + 9 + k * 8, A.y + y + 1, 4, 7), p("#8a5a3a", A.x + 8 + k * 8, A.y + y + 8, 6, 1);
      }
    });
    const x = B.x + 16;
    p("#6a3a2a", x - 1, H - 26, 2, 26), p("#6a3a2a", x - 7, H - 2, 15, 2);
    [[3, 8], [8, 5], [9, 7], [7, 6], [6, 6], [8, 6], [10, 8]].reduce((y, [w, h]) => (p("#7a4a6a", x - w, y, w * 2, h), p("#8f5a7e", x - w, y, 3, h), y + h), H - 72);
    p("#ffd24a", x - 8, H - 60, 2, 26), p("#d0243a", x - 6, H - 47, 12, 1);
  },
  lua({ p, b, A, B, W, H, f }) {
    papel33(p, W, H, "#1a1230", "#241a40");
    janela33(p, b, A.x + 14, A.y + 3, 42, 43, "#2a2a5e", (x, y) => {
      b("#f0ecff", x + 20, y + 16, 10), b("#d0c8f0", x + 17, y + 13, 2), b("#d0c8f0", x + 24, y + 18, 3);
      [[6, 8], [31, 27]].forEach(([a, c]) => (p("#0a0618", x + a, y + c, 2, 3), p("#0a0618", x + a - 4, y + c + (f ? 1 : -1), 4, 2), p("#0a0618", x + a + 2, y + c + (f ? 1 : -1), 4, 2)));
    });
    p("#3a1c14", B.x + 3, H - 18, 26, 18), p("#5a2c1c", B.x + 3, H - 18, 26, 3), vela33(p, B.x + 8, H - 18, f), vela33(p, B.x + 22, H - 18, !f), b("#f0ecdc", B.x + 16, H - 25, 6), p("#f0ecdc", B.x + 13, H - 21, 7, 3), p("#1a1230", B.x + 13, H - 27, 2, 3), p("#1a1230", B.x + 18, H - 27, 2, 3);
  },
  folhas({ p, b, A, B, W, H }) {
    papel33(p, W, H, "#5a7a4a", "#668a54");
    janela33(p, b, A.x + 16, A.y + 6, 40, 38, "#a8e0ea", (x, y) => (b("#ffffff", x + 10, y + 10, 4), b("#ffffff", x + 16, y + 11, 3), p("#4a9a5a", x, y + 25, 36, 9)));
    [A.x + 4, A.x + 64].forEach((x, r) => {
      p("#f0e0c0", x, 0, 1, 14), p("#c4682a", x - 5, 14, 11, 7);
      for (let k = 0; k < 9; k++) b(k % 2 ? "#2f7a3a" : "#4ab85a", x - 4 + ((k * 5) % 9), 20 + k * 3 - r * 2, 2);
    });
    p("#c4682a", B.x + 8, H - 18, 16, 18), p("#e08a4a", B.x + 6, H - 20, 20, 4), p("#2f7a3a", B.x + 15, H - 56, 2, 36);
    for (let k = 0; k < 7; k++) [-1, 1].forEach((d) => { for (let j = 0; j < 10 - k; j++) p(k % 2 ? "#2f8a42" : "#4ab85a", B.x + 16 + d * j, H - 26 - k * 5 - Math.floor(j / 2), 2, 3); });
  },
};
// peças de cenário que se repetem
const papel33 = (p, W, H, a, c) => {
  p(a, 0, 0, W, H);
  for (let y = 0; y < H; y += 12) for (let x = (y / 12) % 2 ? 6 : 0; x < W; x += 12) p(c, x + 2, y, 2, 6), p(c, x, y + 2, 6, 2);
};
const moldura33 = (p, x, y, w, h, c, o) => (p("#1a0a10", x - 1, y - 1, w + 2, h + 2), p(o || "#c9902a", x, y, w, h), p("#ffe08a", x, y, w, 1), p("#ffe08a", x, y, 1, h), p("#7a4a10", x + 2, y + 2, w - 4, h - 4), p(c, x + 3, y + 3, w - 6, h - 6));
const janela33 = (p, b, x, y, w, h, c, dentro) => (p("#2a1420", x - 1, y - 1, w + 2, h + 3), p("#7a5a4a", x, y, w, h), p("#a08070", x, y, w, 1), p(c, x + 2, y + 2, w - 4, h - 4), dentro(x + 2, y + 2), p("#7a5a4a", x + (w >> 1) - 1, y, 2, h), p("#7a5a4a", x, y + (h >> 1), w, 1), p("#a08070", x - 2, y + h, w + 4, 2));
const vela33 = (p, x, y, f) => (p("#f6ecd0", x - 1, y - 9, 4, 9), p("#d8c8a0", x + 2, y - 9, 1, 9), p("#ff8a2a", x, y - (f ? 14 : 13), 2, f ? 5 : 4), p("#fff0a0", x, y - 11, 1, 2));
const cacto33 = (p, x, y, h) => {
  const a = Math.max(2, Math.round(h / 7)), k = Math.round(h * 0.35);
  p("#2f7a3f", x - a, y - h, a * 2, h), p("#4aa85a", x - a, y - h, 1, h);
  [-1, 1].forEach((d) => (p("#2f7a3f", d < 0 ? x - a * 3 : x + a, y - k - (d > 0 ? a : 0), a * 2, a), p("#2f7a3f", d < 0 ? x - a * 3 : x + a * 2, y - k - a * 2 - (d > 0 ? a : 0), a, a * 3)));
  p("#ff5fa8", x - 1, y - h - 1, 2, 2);
};
const cd33 = (p, b, x, y, c) => (b("#e8ecff", x, y, 8), b(c, x, y, 6), p("#ffffff", x - 4, y - 4, 3, 3), b("#0c0a2a", x, y, 2));
const estrela33 = (p, x, y, c) => ["00000100000", "00001110000", "00001110000", "11111111111", "01111111110", "00111111100", "00111111100", "01110001110", "01100000110"].forEach((l, r) => [...l].forEach((v, k) => +v && p(c, x - 5 + k, y - 4 + r, 1, 1)));
const coroa33 = (p, x, y, z, f) => ["10000010000010", "11000111000110", "11101111101110", "11111111111110", "11111111111110", "11111111111110"].forEach((l, r) => [...l].forEach((v, k) => +v && p(r == 4 && k % 3 == 1 ? (f ? "#ff5fa8" : "#d0246a") : r == 5 ? "#c9902a" : "#ffd24a", x + k * z, y + r * z, z, z)));
const refletor33 = (p, b, x, H, f) => (p("#2a2a36", x, 22, 2, H - 22), p("#2a2a36", x - 7, H - 3, 16, 3), p("#14141c", x - 8, 8, 18, 14), b(f ? "#fff6d0" : "#ffe9a8", x + 1, 15, 5));
const tijolo33 = (p, W, H) => {
  p("#4a2018", 0, 0, W, H);
  for (let y = 0; y < H; y += 5) for (let x = (y / 5) % 2 ? -6 : 0; x < W; x += 12) p((x * 7 + y * 3) % 5 ? "#8a3f2c" : "#9c4c36", x, y, 11, 4);
};
const LT33 = { H: "101101111101101", A: "010101111101101", B: "110101110101110", I: "111010010010111", L: "100100100100111", E: "111100110100111" };
const texto33 = (p, s, x, y, z, c) => [...s].forEach((l, k) => [...(LT33[l] || "")].forEach((v, j) => +v && p(c, x + k * z * 4 + (j % 3) * z, y + ((j / 3) | 0) * z, z, z)));

const CF33_DE = [
  [/vilã/, "vila"], [/dram|teatral|novela|atriz/, "cortina"], [/y2k|cyber|neon|néon/, "grade"], [/funk/, "caixas"], [/forró/, "forro"], [/folclore|sertan/, "sol"],
  [/comedi|improv/, "piada"], [/churrasc/, "lustre"], [/realeza|miss|camp/, "coroa"], [/cabaré|burles/, "arco"], [/dublagem/, "som"], [/80|glamour/, "oitenta"],
  [/carnaval|maximal/, "plumas"], [/costura|diva|moda alta/, "costura"], [/terror|gótic/, "lua"], [/sustent|natur/, "folhas"], [/pop|dan/, "pop"],
];
const CF33_TEMP = { debochada: "piada", caótica: "pop", dramática: "cortina", vaidosa: "coroa", misteriosa: "lua", festeira: "som", raiz: "sol", doce: "folhas" };
const cf33De = (i) => (CF33_DE.find(([re]) => re.test(String(Q[i].p || "").toLowerCase())) || [0, CF33_TEMP[ch32T(i)]])[1];

// tela pequena reaproveitada: desenha em 1:1 e amplia sem borrar
const TELA33 = {};
function tela33(nome, w, h) {
  const c = TELA33[nome] || (TELA33[nome] = document.createElement("canvas"));
  if (c.width !== w || c.height !== h) (c.width = w), (c.height = h);
  const X = c.getContext("2d");
  X.imageSmoothingEnabled = false;
  X.setTransform(1, 0, 0, 1, 0, 0);
  X.globalAlpha = 1;
  X.clearRect(0, 0, w, h);
  return {
    c,
    X,
    p: (cor, x, y, a, b) => ((X.fillStyle = cor), X.fillRect(Math.round(x), Math.round(y), a, b)),
    b: (cor, x, y, r) => {
      X.fillStyle = cor;
      for (let j = -r; j <= r; j++) {
        const k = Math.floor(Math.sqrt(r * r + r * 0.6 - j * j));
        X.fillRect(Math.round(x) - k, Math.round(y) + j, k * 2 + 1, 1);
      }
    },
  };
}
// retrato 56×56 com o fundo recortado: o mesmo rosto dos painéis, agora dentro do cenário
const RET33 = {};
function ret33(i, md) {
  const o = cQ(i).o || {},
    ch = Object.keys(OP).map((k) => o[k] | 0).join(".") + "|" + (o.bd | 0) + "|" + md;
  if (RET33[ch]) return RET33[ch];
  const c = document.createElement("canvas");
  c.width = c.height = 56;
  try {
    const key = Object.keys(OP).map((k) => o[k] | 0).join(".") + "|" + (o.bd | 0) + (o.civ ? "c" : "") + (o.fem ? "f" : "") + "|m7|" + md,
      n = OP.bk[1].length,
      // o fundo é o que muda quando só o fundo muda
      T = [0, 1, 2, 3].filter((b) => b < n).map((b) => pxDraw(Object.assign({}, o, { bk: b }), md, key).slice(0)),
      X = c.getContext("2d"),
      D = X.createImageData(56, 56);
    for (let j = 0; j < 56 * 56; j++) {
      const v = (t) => (t[j * 4] << 16) | (t[j * 4 + 1] << 8) | t[j * 4 + 2],
        fundo = T.some((t) => v(t) !== v(T[0]));
      for (let k = 0; k < 4; k++) D.data[j * 4 + k] = k == 3 && fundo ? 0 : T[0][j * 4 + k];
    }
    // sobra só o pedaço grande: brilhos soltos do fundo antigo saem
    const id = new Int16Array(56 * 56);
    let maior = 0,
      tam = 0;
    for (let j = 0, n = 0; j < id.length; j++) {
      if (id[j] || !D.data[j * 4 + 3]) continue;
      const pil = [j];
      let q = 0;
      id[j] = ++n;
      while (pil.length) {
        const a = pil.pop(),
          x = a % 56;
        q++;
        [x > 0 && a - 1, x < 55 && a + 1, a - 56, a + 56].forEach((b) => b !== false && b >= 0 && b < id.length && !id[b] && D.data[b * 4 + 3] && ((id[b] = n), pil.push(b)));
      }
      if (q > tam) (tam = q), (maior = n);
    }
    for (let j = 0; j < id.length; j++) if (id[j] !== maior) D.data[j * 4 + 3] = 0;
    X.putImageData(D, 0, 0);
  } catch (e) {
    console.error("retrato", e);
  }
  return (RET33[ch] = c);
}

// ---------- a entrada de cada uma: chega → close → confessionário ----------
// close: 0 três recortes em pé · 1 três faixas deitadas · 2 a câmera sobe do salto ao olhar · null corta direto
// rt (opcional, All Stars): um bloco entre a chegada e o confessionário, no lugar do close ({ d, draw, ui })
function shEntra33(i, sk, fala, close, lado, rt) {
  const VEL = 1.75,
    st = CINE_ST[sk] || CINE_ST.desfile,
    base = shEnt(i, "", null, null, sk),
    dark = st.door == "dark",
    tP = st.tp / VEL,
    tK = tP + 0.5, // corte para o close
    tC = tK + (rt ? rt.d : close == null ? 0 : 1.05), // corte para o confessionário
    tQ = tC + 0.2,
    fim = tQ + fala.t.length / cPace().cps + ch32Ler(fala.t) * 0.7,
    tw = (t) => (t < tP ? t * VEL : st.tp + t - tP),
    set = CF33[cf33De(i)];
  const sh = {
    lab: cNm(i),
    auto: 1,
    _h: 1,
    d: fim,
    jump: tC, // "Próxima" leva até a fala; de novo, passa para a próxima queen
    init: base.init,
    cam: (t, L) => (t < tK ? base.cam(tw(t), L) : { z: 1, x: L.W / 2, y: L.b / 2 }),
    bg: (X, t, L) => t < tK && base.bg(X, tw(t), L),
    draw(X, t, L, s0) {
      if (t < tK) {
        const T = tw(t),
          p = cEntPos(st, T, L, i);
        if (dark) {
          X.fillStyle = `rgba(0,0,0,${0.72 * (1 - 0.6 * cCl((t - tP) / 0.4))})`;
          X.fillRect(-L.W, -L.b, L.W * 3, L.b * 3);
        }
        st.pre && st.pre(X, T, L, p, s0, p.c);
        if (T > (dark ? 0.45 : st.tp - 0.15)) cCone(X, p.x, -20, p.foot + 4, 70 * p.s, st.cone || cCol(i, 70), 0.34);
        cSpr(X, i, p.dir, p.fr, p.x, p.foot, p.s, p.a, p.rot, 1, p.sil);
        st.post && st.post(X, T, L, p, s0, p.c);
        if (cAt(s0, "pose", t, tP)) {
          CINE.fl = Math.max(CINE.fl, 0.4);
          cSfx("cheer");
        }
        return;
      }
      if (cAt(s0, "limpa", t, tK)) CINE.pt = []; // nada da sala passa para o close
      if (t < tC) return rt ? rt.draw(X, t - tK, L, s0) : ent33Close(X, t - tK, L, i, close, s0);
      if (cAt(s0, "conf", t, tC)) (CINE.fl = Math.max(CINE.fl, 0.3)), cSfx("open");
      ent33Conf(X, t - tC, L, i, set, lado, t > tQ && t < tQ + fala.t.length / cPace().cps);
    },
    ui(X, t, L) {
      if (t < tC) return rt && t >= tK && rt.ui && rt.ui(X, t - tK, L);
      const w = L.land ? L.W * 0.44 : L.W - 60,
        x = L.land ? (lado ? L.W * 0.52 : 40) : 30,
        y = L.b * (L.land ? 0.62 : 0.66);
      cBand(X, L, t, tC + 0.08, cNm(i), fala.sub || "o forte dela: " + CH33S[fala.k], cCol(i, 55), x, y, w);
      cQuote(X, L, t, tQ, fala.t, x - 20, y + L.fs(L.land ? 54 : 44) + L.fs(24) + 30, w + 20, null, cCol(i));
    },
  };
  // com a retrospectiva, "Próxima" para em cada parte: chegada → retrospectiva → fala → próxima queen
  if (rt) Object.defineProperty(sh, "jump", { get: () => (CINE.t < tK ? tK : CINE.t < tC ? tC : null) });
  return sh;
}
function ent33Close(X, t, L, i, tipo, s0) {
  const W = Math.ceil(L.W),
    H = Math.ceil(L.b),
    h = (Q[i].h | 0) % 360,
    c1 = `hsl(${h},55%,20%)`,
    c2 = `hsl(${h},55%,25%)`,
    cor = `hsl(${h},90%,68%)`,
    pose = cPose(i),
    // recorte do boneco: linha do corpo (0 topo, 63 pé) no centro de uma janela w×h
    peca = (nome, x, y, w, hh, ps, lin, dir, fr, e) => {
      if (e <= 0) return;
      const bw = Math.ceil(w / ps),
        bh = Math.ceil(hh / ps),
        T = tela33(nome, bw, bh);
      T.p(c1, 0, 0, bw, bh);
      for (let yy = 0; yy < bh; yy += 4) for (let xx = (yy / 4) % 2 ? 2 : 0; xx < bw; xx += 4) T.p(c2, xx, yy, 2, 2);
      T.X.drawImage(sprC(cQ(i), dir, fr, null), Math.round(bw / 2 - 16), Math.round(bh / 2 - lin));
      X.imageSmoothingEnabled = false;
      X.drawImage(T.c, Math.round(x), Math.round(y), bw * ps, bh * ps);
    };
  X.fillStyle = "#0b0214";
  X.fillRect(0, 0, W, H);
  if (tipo == 2) {
    const ps = Math.max(5, Math.floor(H / 34)),
      k = cEase((t - 0.12) / 0.85);
    return peca("c0", 0, 0, W, H, ps, cLerp(52, 15, k), 0, pose, 1);
  }
  const lin = [57, 37, 15], // salto, mão na cintura, olhar
    fr = [pose, pose, pose],
    g = 8;
  for (let k = 0; k < 3; k++) {
    const e = cOut((t - k * 0.2) / 0.22);
    if (e <= 0) continue;
    if (cAt(s0, "cl" + k, t, k * 0.2)) cSfx("tick");
    X.save();
    X.beginPath();
    if (tipo == 0) {
      const w = (W - g * 4) / 3,
        x = g + k * (w + g),
        y = g + (1 - e) * (k % 2 ? -H : H);
      X.rect(x, y, w, H - g * 2);
      X.clip();
      peca("c" + k, x, y, w, H - g * 2, Math.max(4, Math.floor(w / 26)), lin[k], 0, fr[k], e);
    } else {
      const hh = (H - g * 4) / 3,
        y = g + (2 - k) * (hh + g),
        x = g + (1 - e) * (k % 2 ? -W : W);
      X.rect(x, y, W - g * 2, hh);
      X.clip();
      peca("c" + k, x, y, W - g * 2, hh, Math.max(4, Math.floor(hh / 12)), lin[k], 0, fr[k], e);
    }
    X.restore();
    X.fillStyle = cor;
    if (tipo == 0) X.fillRect(g + k * ((W - g * 4) / 3 + g), H - g - 6, ((W - g * 4) / 3) * e, 6);
    else X.fillRect(g, g + (2 - k) * ((H - g * 4) / 3 + g) + (H - g * 4) / 3 - 6, (W - g * 2) * e, 6);
  }
}
function ent33Conf(X, t, L, i, set, lado, falando) {
  const ps = Math.max(3, Math.floor(L.b / 78)),
    W = Math.ceil(L.W / ps),
    H = Math.ceil(L.b / ps),
    T = tela33("conf", W, H),
    cx = Math.round(L.land ? W * (lado ? 0.27 : 0.73) : W / 2),
    f = Math.floor(t * 3) % 2,
    larg = lado ? { x: cx + 30, w: W - cx - 30 } : { x: 0, w: cx - 30 },
    est = lado ? { x: Math.max(0, cx - 30 - 32) } : { x: Math.min(W - 32, cx + 30) };
  set({ p: T.p, b: T.b, X: T.X, W, H, f, q: Math.floor(t * 6), A: { x: Math.round(larg.x + (larg.w - 70) / 2), y: Math.max(2, Math.round(H * 0.05)) }, B: est });
  // luz do refletor atrás dela, em degraus
  T.X.globalAlpha = 0.1;
  [36, 31, 26].forEach((r) => T.b("#fff0d0", cx, H - 30, r));
  // a sala fica um tom mais escura que ela
  T.X.globalAlpha = 0.12;
  T.p("#12031c", 0, 0, W, H);
  T.X.globalAlpha = 1;
  const sobe = Math.round((1 - cOut(t / 0.25)) * 10),
    fala = falando && Math.floor(t * 7) % 2;
  T.X.drawImage(ret33(i, 0), cx - 28, H - 56 + sobe + (fala ? 1 : 0));
  // cantoneiras da câmera
  const c = "#ffffff";
  [[3, 3, 1, 1], [W - 4, 3, -1, 1], [3, H - 4, 1, -1], [W - 4, H - 4, -1, -1]].forEach(([x, y, a, b]) => (T.p(c, a > 0 ? x : x - 6, y, 7, 1), T.p(c, x, b > 0 ? y : y - 4, 1, 5)));
  f && T.b("#ff2d55", 8, 9, 1);
  X.imageSmoothingEnabled = false;
  X.drawImage(T.c, 0, 0, W * ps, H * ps);
}

// ---------- a jogadora encontra uma colega e escolhe como responder ----------
function shEncontro33(i, a, cv, antes) {
  const st = CINE_ST.desfile,
    tL = 0.45,
    M = { as: "", l2: "", l3: "", t2: tL + ch32Ler(cv.l1), t3: 0 },
    pos = (t, L) => {
      const c = cEntPos(st, 99, L, i).c,
        s = c.sF,
        r = t - M.t2,
        junto = r > 0 && M.l2 && /abraco|medo|pose/.test(M.as) ? cEase(r / 0.45) : 0,
        euF = M.l2 && t < M.t3,
        elaF = (t >= tL && !M.l2 && t < M.t2 + 0.2) || (M.t3 && t >= M.t3),
        E = { x: c.stopX + L.W * 0.1 * junto, foot: c.floor, s, dir: euF || (junto && M.as == "pose") ? 0 : 2, fr: euF ? c.pose : 20 + (Math.floor(t * 1.6) % 2) },
        e = cOut(t / 0.45),
        O = { x: cLerp(cLerp(L.W + 20 * s, L.W * (L.land ? 0.59 : 0.8), e), c.stopX + L.W * 0.1 + 17 * s, junto), foot: c.floor, s, dir: elaF && e >= 1 ? 0 : 1, fr: e < 1 ? 10 + (Math.floor(t * 12) % 8) : elaF ? cPose(a) : 20 + (Math.floor(t * 1.4) % 2) };
      if (junto && M.as == "pose") (O.dir = 0), (O.fr = cPose(a)), (E.fr = c.pose);
      if (M.as == "alfineta" && r > 0.5 && !elaF) O.dir = 3; // levou o troco e virou de costas
      return { E, O, c };
    };
  const sh = {
    lab: cNm(i),
    auto: 1,
    _h: 1,
    d: R17.man ? 1e9 : M.t2 + 1,
    bg: (X, t, L) => cBgWerk(X, t, L, 0.6),
    draw(X, t, L, s0) {
      const { E, O, c } = pos(t, L);
      ch32Fundo(X, L, t, antes.filter((x) => x !== a), M.as != "alfineta", M.l2 ? M.t2 + 0.15 : 1e9);
      cSpr(X, i, E.dir, E.fr, E.x, E.foot, E.s, 1, 0, 1);
      cSpr(X, a, O.dir, O.fr, O.x, O.foot, O.s, 1, 0, 1);
      if (cAt(s0, "chega", t, 0)) cSfx("swoosh");
      if (M.l2 && cAt(s0, "r", t, M.t2 + 0.3)) {
        cSfx(M.as == "alfineta" ? "shade" : M.as == "pose" ? "cheer" : "open");
        if (M.as == "pose") CINE.fl = 0.5;
        else if (M.as == "alfineta" && cMot()) CINE.shk = 0.3;
      }
      if (R17.man && cAt(s0, "esc", t, M.t2)) ch32Botoes(sh, a);
    },
    ui(X, t, L) {
      const { E, O, c } = pos(t, L),
        alto = c.floor - 62 * c.sF;
      ch32Balao(X, L, t, tL, M.l2 ? M.t2 : 1e9, cv.l1, O.x, alto, cCol(a));
      if (M.l2) ch32Balao(X, L, t, M.t2, M.t3, M.l2, E.x, alto, cCol(i));
      if (M.t3) ch32Balao(X, L, t, M.t3, 1e9, M.l3, O.x, alto, cCol(a));
      if (Math.abs(O.x - E.x) > 34 * c.sF) {
        ch32Nome(X, L, t, 0.3, a, O.x, c.floor + 4);
        ch32Nome(X, L, t, 0, i, E.x, c.floor + 4);
      }
    },
    escolhe(n) {
      if (M.l2 || !CINE.on || CINE.sh !== sh) return;
      const [, L1, as, rel, fama] = CH32.eu[n];
      ch32Limpa();
      M.as = as;
      M.t2 = CINE.t;
      M.l2 = cv.pega(L1, a, i);
      M.l3 = cv.pega(CH32.b[as][ch32T(a)], i, a);
      M.t3 = M.t2 + ch32Ler(M.l2);
      sh.d = M.t3 + ch32Ler(M.l3) + 0.4;
      S.rel[a] = Math.max(0, Math.min(1000, (S.rel[a] || 0) + rel));
      S.fame[i] = Math.min(100, (S.fame[i] || 50) + fama);
      typeof save == "function" && save();
    },
  };
  return sh;
}

// a barra some nas cenas: o palco precisa se medir de novo, na ida e na volta
{
  const cu0 = cineUI;
  cineUI = function () {
    const g = document.getElementById("game"),
      antes = g && g.classList.contains("cine"),
      r = cu0.apply(this, arguments);
    if (R17.man && g && g.classList.contains("cine") != antes) window.dispatchEvent(new Event("resize"));
    return r;
  };
}

// ---------- os três botões da jogadora ----------
function ch32Limpa() {
  const e = document.getElementById("ch32");
  e && e.remove();
}
function ch32Botoes(sh, a) {
  ch32Limpa();
  const d = document.createElement("div");
  d.id = "ch32";
  d.setAttribute("role", "group");
  d.setAttribute("aria-label", "Como você reage a " + ch32N(a) + "?");
  CH32.eu.forEach(([t], n) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "btn";
    b.textContent = t;
    b.onclick = () => sh.escolhe(n);
    d.appendChild(b);
  });
  document.getElementById("game").appendChild(d);
}
{
  // trocar de plano ou pular a cena recolhe os botões; "Próxima" sem escolher segue em frente
  const cn0 = cineNext,
    ce0 = cineEnd,
    ca0 = cineAdv;
  cineNext = function () {
    R17.man && ch32Limpa();
    return cn0.apply(this, arguments);
  };
  cineEnd = function () {
    R17.man && ch32Limpa();
    return ce0.apply(this, arguments);
  };
  // E / Espaço enquanto os botões estão na tela: não passa sem querer por cima da escolha
  window.addEventListener(
    "keydown",
    (e) => {
      if (!document.getElementById("ch32") || !/^[123]$/.test(e.key || "")) return;
      CINE.sh && CINE.sh.escolhe && CINE.sh.escolhe(+e.key - 1);
    },
    true,
  );
  cineAdv = function () {
    if (CINE.on && CINE.sh && CINE.sh.escolhe && document.getElementById("ch32")) return CINE.sh.escolhe(0);
    return ca0.apply(this, arguments);
  };
}

// ---------- a abertura ----------
cineOpen = function () {
  if (!S || !S.qs || !cineCan(3)) return;
  ch32Cores();
  const me = Q[S.me] && !S.spec && S.qs.includes(S.me) ? S.me : null,
    npc = S.qs.filter((i) => i !== me).sort(() => Math.random() - 0.5),
    ord = me != null ? npc.concat(me) : npc,
    sty = cEntAssign(ord, me),
    falas = ch33Falas(ord),
    // o ritmo varia: metade ganha closes (três formatos, em rodízio), metade corta direto para a conversa
    cls = [0, null, 2, null, 1, null];
  const shots = ord.map((i, k) => shEntra33(i, sty[i], falas[i], i === me ? 2 : cls[k % 6], k % 2));
  if (me != null && npc.length) {
    const quim = (a, b) => Math.abs(typeof psComp == "function" ? psComp(a, b) : 0) + Math.random(),
      a = npc.map((x) => [x, quim(me, x)]).sort((x, y) => y[1] - x[1])[0][0];
    shots.push(shEncontro33(me, a, ch32Conversa(a, me, {}), npc));
  }
  const g = shGroup(ord, "O elenco");
  g.d = 2.8;
  g._h = g.auto = 1;
  shots.push(g);
  cinePlay(shots, "Abertura da temporada");
};

// ---------- a promo: a roupa e o nome ----------
function shPromo32(ids, pos, id, n) {
  const d = 1.0 + ids.length * 0.42,
    x = (L, k) => L.W * (0.5 + (k - (ids.length - 1) / 2) * (L.land ? 0.27 : 0.3));
  return {
    lab: id.n,
    d,
    auto: 1,
    _h: 1,
    cam: (t, L) => ({ z: 1.02 + 0.05 * cEase(t / d), x: L.W / 2 + (n % 2 ? -1 : 1) * L.W * 0.02 * (t / d - 0.5), y: L.b / 2 }),
    bg: (X, t, L) => shwPromoBg(X, t, L, id, L.W / 2),
    draw(X, t, L, sh) {
      const s = Math.min(L.sF * (L.land ? 1.12 : 0.7), (L.b * 0.8) / 64);
      ids.forEach((i, k) => {
        const u = t - k * 0.22;
        if (u < 0) return;
        const px = x(L, k),
          foot = (L.land ? L.b - L.h * 0.15 : L.h * 0.74) + (1 - cOut(u / 0.3)) * 24,
          // duas poses por aparição: a roupa é vista em movimento
          ps = [cPose(i), 30, 32, 33, 34, 31],
          fr = u < 0.12 ? 20 : ps[(pos[k] + hsh(Q[i].n) + (u > 0.8 ? 2 : 0)) % 6];
        cCone(X, px, -20, foot + 4, 46 * s, id.a, 0.3);
        shwSprO(X, i, fr, px, foot, s, shwPromoO(id, i, pos[k]), 1, cCl(u / 0.12));
        if (u > 0.2) shwSparkle(X, u, px, foot, s, id.a);
        if (cAt(sh, "f" + k, t, k * 0.22 + 0.12)) {
          CINE.fl = Math.max(CINE.fl, 0.28);
          cSfx("pop");
        }
      });
    },
    // só o nome, embaixo de cada uma
    ui(X, t, L) {
      ids.forEach((i, k) => ch32Nome(X, L, t, k * 0.22 + 0.25, i, x(L, k), (L.land ? L.b - L.h * 0.15 : L.h * 0.74) + 6, 1));
    },
  };
}
{
  const pr0 = shwPromoShots;
  shwPromoShots = function () {
    if (S && S.qs) ch32Cores();
    if (!pr0.apply(this, arguments)) return null; // sorteia e guarda S.promo
    const id = shwId(),
      ids = S.promo.ids.filter((i) => Q[i]),
      ab = shwShPromoOpen(id),
      fim = shwShPromoCast(ids, id),
      out = [ab];
    ab.d = 2.4;
    ab._h = ab.auto = fim._h = fim.auto = 1;
    // o letreiro do tema já está no cenário: aqui entra só o lema
    ab.ui = (X, t, L) => {
      cStamp(X, L, t, 0.6, id.s, L.W / 2, L.b * 0.92, "#ffffff", L.fs(40));
    };
    // duplas e trios, alternando
    for (let k = 0, n = 0; k < ids.length; n++) {
      const f = ids.length - k,
        q = f == 4 ? 2 : f <= 3 ? f : n % 2 ? 2 : 3;
      out.push(shPromo32(ids.slice(k, k + q), ids.slice(k, k + q).map((_, x) => k + x), id, n));
      k += q;
    }
    fim.d = 2.8;
    fim.ui = null; // a foto do elenco fala sozinha
    return out.concat(fim);
  };
}
// "Como funciona": uma ideia por cartão
[
  ["TODA SEMANA", "Uma prova e uma passarela. Prepare-se na Werk Room."],
  ["O JULGAMENTO", "Uma vence. As duas piores dublam pela vida."],
  ["APAGA A LUZ", "Quem perde a dublagem sai. A última de pé leva a coroa!"],
].forEach((x, k) => (SHW_RULES[k] = x));

document.head.insertAdjacentHTML(
  "beforeend",
  `<style>
/* cenas: sem a barra de status (já ficava apagada e sem uso) */
#game.cine #bar{display:none}
#ch32{position:absolute;z-index:31;left:50%;top:50%;transform:translateX(-50%);display:flex;flex-direction:column;gap:12px;width:max-content;max-width:94%;animation:ch32 .25s ease-out}
#ch32 .btn{margin:0;padding:14px 18px;white-space:nowrap;font-size:13px}
@media (max-width:1000px){#ch32{top:auto;bottom:74px;flex-direction:row;flex-wrap:wrap;justify-content:center}}
@keyframes ch32{from{opacity:0;transform:translate(-50%,16px)}}
@media (prefers-reduced-motion:reduce){#ch32{animation:none}}
</style>`,
);
