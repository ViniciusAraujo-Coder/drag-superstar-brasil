// =====================================================================
// 🎨 CONTEÚDO 48 · mais passarela, mais cor e mais produções
// =====================================================================
// 1 · TEMAS MAIS RICOS: os oito temas das provas novas (Carnaval, Festa Junina, Neon, Noite de Gala, Praia e Glamour,
//     Realeza, Tropical, Brega Chique, em avatar.js) tinham 3 a 5 opções por peça e quase nenhuma das perucas,
//     estampas e acessórios desenhados depois (Cristais, Jardim, Holográfico, Folhagem, Resplendor…).
//     Aqui eles ganham essas peças e oito nomes de look novos cada (as listas antigas continuam valendo).
// 2 · MAIS NOMES nos temas antigos (a mesma temporada repetia nome de look).
// 3 · CORES NOVAS de peruca e batom (os índices antigos não mudam: os saves continuam iguais). A sombra fica
//     como está: o desenho usa uma segunda paleta "viva" (VEC) de 12 cores copiada em vários arquivos.
// 4 · DUAS PRODUÇÕES NOVAS no Estúdio (filme23): um drama gótico de época no Castelo (cenário que existia e
//     nunca era usado) e uma comédia de hotel. Entram no sorteio da família "atuação".
// =====================================================================
const C48T = {
  Carnaval: { oc: [1, 3, 2, 4, 0, 5], op: [1, 13, 9, 15, 8], ac: [9, 19, 6, 10], nk: [1, 2], er: [4, 3], gf: [0, 2], nl: [0, 2, 4], ws: [15, 21, 2, 27, 23], wc: [3, 7, 12, 19, 10], lc: [6, 3, 8], ec: [10, 11, 7], nm: ["Porta-Bandeira de Cristal", "Destaque de Carro Alegórico", "Rainha da Bateria", "Passista de Plumas", "Comissão de Frente Dourada", "Musa do Sambódromo", "Baiana Futurista", "Fantasia de Pavão Real"] },
  "Festa Junina": { oc: [0, 3, 2, 4, 12], op: [12, 11, 6, 3], ac: [14, 3, 4, 10], nk: [0, 1], er: [2, 1], gf: [0, 1], nl: [4, 1, 2], ws: [8, 14, 10, 0], wc: [14, 15, 16, 7], lc: [0, 1, 5], ec: [0, 2, 8], nm: ["Noiva da Quadrilha", "Rainha do Milho", "Sanfoneira Chique", "Caipira de Gala", "Balão de Chita", "Fogueira de Paetê", "Prenda do Arraiá", "Xadrez Couture"] },
  Neon: { oc: [1, 4, 5, 6, 3, 7], op: [15, 8, 10, 0], ac: [15, 6, 8, 0], nk: [3, 0], er: [2, 1], gf: [4, 3, 2], nl: [3, 4, 1], ws: [17, 20, 22, 6, 19], wc: [12, 3, 11, 10, 19], lc: [6, 11, 5], ec: [11, 5, 10], nm: ["Rave Ciberpunk", "Letreiro de Motel", "Fliperama Humano", "Show de Laser", "Bastão de Luz", "DJ de Outro Planeta", "Placa de Las Vegas", "Pista de Dança Iluminada"] },
  "Noite de Gala": { oc: [9, 10, 0, 7, 8, 3], op: [1, 9, 14, 0], ac: [2, 1, 16, 0], nk: [2, 1], er: [4, 3], gf: [0], nl: [2, 0, 4], ws: [12, 4, 0, 9], wc: [17, 0, 8, 5, 14], lc: [3, 4, 10], ec: [9, 1, 10], nm: ["Tapete Vermelho", "Baile da Embaixada", "Estreia de Cinema", "Gala Beneficente", "Ópera de Veludo", "Noite da Premiação", "Cauda de Diamantes", "Smoking de Cetim"] },
  "Praia e Glamour": { oc: [5, 3, 12, 2, 10, 4], op: [16, 11, 6, 2, 8], ac: [14, 3, 11, 0], nk: [1, 0], er: [2, 3], gf: [4, 2], nl: [0, 4, 2], ws: [0, 10, 12, 11], wc: [0, 7, 8, 19, 12], lc: [8, 5, 1], ec: [10, 11, 2], nm: ["Sereia do Arpoador", "Maiô de Cassino", "Canga de Luxo", "Salva-Vidas Couture", "Pôr do Sol na Orla", "Iate de Luxo", "Concha Dourada", "Verão Chique"] },
  Realeza: { oc: [7, 8, 3, 0, 10], op: [14, 9, 1, 13], ac: [1, 2, 19, 16], nk: [2, 1], er: [4, 3], gf: [0], nl: [2, 3], ws: [12, 16, 23, 4, 25], wc: [7, 8, 0, 17], lc: [4, 3, 10], ec: [10, 6, 9], nm: ["Imperatriz do Brasil", "Rainha de Copas", "Coroação Barroca", "Princesa Herdeira", "Manto de Arminho", "Czarina de Gelo", "Faraó Dourada", "Duquesa de Veludo"] },
  Tropical: { oc: [4, 3, 2, 1, 5, 0], op: [16, 11, 6, 5], ac: [18, 3, 9, 10], nk: [1, 0], er: [3, 2], gf: [2, 4], nl: [0, 2], ws: [26, 10, 21, 2], wc: [13, 3, 7, 6, 12], lc: [8, 5, 6], ec: [11, 10, 4], nm: ["Cesta de Frutas Viva", "Arara Azul", "Folha de Bananeira", "Flor de Maracujá", "Coquetel de Abacaxi", "Bromélia de Gala", "Tucana Fashion", "Selva de Lantejoulas"] },
  "Brega Chique": { oc: [1, 3, 0, 12, 7], op: [5, 1, 6, 13, 15], ac: [4, 11, 8, 5], nk: [3, 1], er: [2, 4], gf: [2, 4], nl: [0, 4], ws: [18, 15, 5, 14], wc: [3, 19, 7, 0, 10], lc: [6, 3, 5], ec: [10, 7, 11], nm: ["Cantora de Brega Romântico", "Rainha do Arrocha", "Oncinha Sem Medo", "Diva do Forró Eletrônico", "Paetê Sem Limites", "Boate dos Anos 90", "Musa do Tecnobrega", "Coração de Pelúcia"] },
};
// os modelos de roupa de cada tema (ateliê antigo, mg4), só se o tema ainda não tiver os dele
const C48FT = { Carnaval: [6, 9, 8, 0], "Festa Junina": [0, 4, 3, 9], Neon: [6, 3, 4, 2], "Noite de Gala": [5, 1, 0, 8], "Praia e Glamour": [9, 3, 1, 0], Realeza: [5, 8, 1, 0], Tropical: [0, 9, 3, 4], "Brega Chique": [4, 9, 1, 6] };
// nomes novos para os temas antigos
const C48NM = {
  Divas: ["Diva da Rádio Novela", "Estrela do Teatro de Revista", "Cantora de Cabaré"],
  "Anos 2000": ["Cinto de Corrente e Glitter", "Capa de CD Pirata", "Estrela do Clipe de Madrugada"],
  Terror: ["Rainha do Cemitério", "Fantasma de Renda", "Sereia do Pântano"],
  Camp: ["Cupcake de Gala", "Liquidificador Couture", "Novelo de Lã Gigante"],
  "Preto e Branco": ["Teclado de Piano", "Dama de Xadrez", "Filme Antigo"],
  "Alta-Costura": ["Arquitetura de Tule", "Coluna de Mármore", "Desfile de Inverno"],
  "Fantasia Futurista": ["Satélite Humano", "Rainha dos Robôs", "Cometa de Cristal"],
  Realness: ["Síndica do Prédio", "Influenciadora de Bem-Estar", "Juíza de Plantão"],
  Fantasia: ["Dragoa de Escamas", "Rainha das Águas", "Fada do Inverno"],
  "Materiais Inusitados": ["Vestido de Tampinhas", "Armadura de Colheres", "Saia de Guarda-Chuva"],
};
// cores novas (vão para o fim de cada lista: índices antigos continuam com a mesma cor)
const C48COR = {
  HC: ["#f2f2f8", "#c9b8ff", "#ff6a3d", "#1f3a8a", "#ff3d7f", "#a8e6cf"], // platinado, lavanda, cobre, azul-noite, framboesa, menta
  LIP: ["#4a1020", "#ff9a8a", "#2a2a2a", "#e0a060"], // vinho-escuro, pêssego, preto, dourado-nude
};
try {
  if (typeof TEMA != "undefined") {
    const soma = (L, N) => N.forEach((v) => L.includes(v) || L.push(v));
    for (const k in C48T) {
      if (!TEMA[k]) TEMA[k] = C48T[k];
      else for (const p in C48T[k]) TEMA[k][p] ? soma(TEMA[k][p], C48T[k][p]) : (TEMA[k][p] = C48T[k][p].slice());
    }
    for (const k in C48NM) if (TEMA[k]) C48NM[k].forEach((n) => TEMA[k].nm.includes(n) || TEMA[k].nm.push(n));
  }
  if (typeof AT4FT != "undefined") for (const k in C48FT) if (!AT4FT[k]) AT4FT[k] = C48FT[k];
  [[typeof HC != "undefined" ? HC : null, C48COR.HC], [typeof LIP != "undefined" ? LIP : null, C48COR.LIP]].forEach(([L, N]) => L && N.forEach((c) => L.includes(c) || L.push(c)));
} catch (e) {
  console.error("[c48] temas", e);
}

// ---------- 4 · produções novas do Estúdio ----------
const C48P = {
  castelo: {
    t: "O Castelo da Madrugada",
    ic: "🦇",
    gen: "Drama gótico de época",
    sin: "Uma condessa que não envelhece, uma noiva prometida, uma governanta que sabe feitiços e uma caçadora disfarçada. Uma noite, um castelo e um segredo de trezentos anos.",
    cor: "#9a5aff",
    big: 1,
    roles: [
      {
        id: "con", n: "Madame Vesperina Breu", ic: "🦇", papel: "A condessa que não envelhece", per: "Recebe as visitas à meia-noite e nunca aparece nos retratos.", st: { atu: 0.6, pas: 0.4 },
        tons: { sus: 1, firme: 0.8, seca: 0.6, exag: 0.5, doce: 0.3, com: 0.2 },
        cos: { ft: 24, oc: 8, op: 14, ws: 16, wc: 17, ac: 1, nk: 3, er: 4, cw: 2, lc: 10, ec: 9, gf: 0, sh: 4 }, ov: [["chifres", "#8a1c2a"]],
        bordao: "Neste castelo, a {noite|lua|vela|sombra} obedece a mim.",
        fala: "Sejam bem-vindas. Não reparem nos espelhos: eles não gostam de mim.",
        punch: "Idade? Querida, eu parei de contar quando inventaram o espartilho.",
        mono: ["Trezentos anos eu esperei por uma noite como esta.", "Vi impérios caírem, vi perucas saírem de moda e voltarem.", "E hoje, quando o sino tocar, este castelo finalmente terá uma herdeira!"],
        fim: "Que o sol nunca mais nasça sobre este castelo! A madrugada é minha!",
      },
      {
        id: "noi", n: "Dona Lírio Penumbra", ic: "💐", papel: "A noiva prometida", per: "Chegou para casar com alguém que ninguém nunca viu.", st: { atu: 0.5, pas: 0.5 },
        tons: { doce: 1, exag: 0.8, sus: 0.5, firme: 0.3, com: 0.4, seca: 0.2 },
        cos: { ft: 18, oc: 10, op: 11, ws: 12, wc: 8, ac: 16, nk: 2, er: 3, cw: 1, lc: 1, ec: 8, gf: 0, sh: 2 }, ov: [],
        bordao: "Eu só queria um casamento {normal|tranquilo|simples|com bolo}!",
        fala: "Me prometeram um noivo rico e um castelo. Ninguém falou em morcegos.",
        punch: "Eu aceito. O noivo, não. O castelo, sim.",
        mono: ["Minha mãe me vendeu por um dote e uma promessa.", "Atravessei três florestas, perdi um sapato e a paciência.", "Mas se este castelo quer uma noiva, ele vai ter uma que não abaixa a cabeça!"],
        fim: "Cancelem o casamento! A dona deste castelo agora sou eu!",
      },
      {
        id: "gov", n: "Dona Graúna Cinza", ic: "🕯️", papel: "A governanta que sabe feitiços", per: "Serve o chá, apaga as velas e lê o futuro na borra.", st: { hum: 0.6, atu: 0.4 },
        tons: { seca: 1, com: 0.8, sus: 0.7, firme: 0.5, exag: 0.4, doce: 0.2 },
        cos: { ft: 15, oc: 9, op: 0, nl: 3, ws: 4, wc: 18, ac: 0, nk: 0, er: 1, cw: 0, lc: 10, ec: 1, gf: 1, sh: 0 }, ov: [["avental"], ["espanador"]],
        bordao: "O chá está {servido|frio|envenenado|pronto}, madame.",
        fala: "Eu limpo este castelo há duzentos anos. Sei onde cada corpo está. Digo, cada cadeira.",
        punch: "Feitiço? Não, querida. É só um bom tempero.",
        mono: ["Ninguém olha para a governanta. É por isso que eu vejo tudo.", "Vi a condessa beber o que não devia, vi a noiva fugir pela janela.", "E esta noite, quem vai ditar o destino deste castelo sou eu!"],
        fim: "As velas apagaram. E quando acenderem, ninguém vai lembrar de nada. Ninguém!",
      },
      {
        id: "cac", n: "Madame Teodora Lume", ic: "🗡️", papel: "A caçadora disfarçada", per: "Diz que é prima da noiva. Carrega estaca na bolsa.", st: { atu: 0.5, dan: 0.5 },
        tons: { firme: 1, seca: 0.8, sus: 0.6, exag: 0.5, com: 0.3, doce: 0.2 },
        cos: { ft: 16, oc: 5, op: 0, ws: 13, wc: 14, ac: 7, nk: 0, er: 2, cw: 0, lc: 4, ec: 4, gf: 0, sh: 1 }, ov: [["chapeu", "#2a1a14"]],
        bordao: "Eu vim pela {festa|noiva|bebida|música}. E por outra coisa.",
        fala: "Prima da noiva, sim. Por que a pergunta? Por que a senhora não tem reflexo?",
        punch: "Alho no buquê. Tradição de família.",
        mono: ["Minha avó caçou neste castelo. Minha mãe também.", "As duas voltaram com histórias, e nenhuma com a vitória.", "Pois eu juro, por todas elas: esta noite, a condessa vê o sol!"],
        fim: "Abram as cortinas! Está amanhecendo, Vesperina!",
      },
    ],
    cenas: [
      { set: "castelo", n: "A chegada", b: [{ k: "apres" }, { k: "tom", dir: "Drama de época: tudo é elegante, lento e um pouco perigoso.", want: { sus: 1, firme: 0.8, seca: 0.6, exag: 0.4, doce: 0.3, com: 0.2 } }] },
      { set: "sala", n: "O jantar", b: [{ k: "tempo", setup: "E se a condessa não for exatamente… viva?" }, { k: "quim", sit: "{p} derrubou o candelabro e segurou a sua mão no escuro, sem largar." }] },
      { set: "castelo", n: "O segredo", b: [{ k: "expr", rev: "{p} abre o retrato da família: “É você neste quadro… pintado há trezentos anos!”", want: { choque: 1, medo: 0.8, encanto: 0.5, raiva: 0.4, magoa: 0.3, deboche: 0.2 } }, { k: "memo" }] },
      { set: "conf", n: "O amanhecer", b: [{ k: "mono" }, { k: "tom", set: "castelo", fim: 1, dir: "O sol está nascendo e todas sabem o segredo. O clímax pede tudo.", want: { exag: 1, firme: 0.7, sus: 0.6, seca: 0.5, com: 0.3, doce: 0.2 } }] },
    ],
  },
  hotel: {
    t: "Hotel Paetê",
    ic: "🛎️",
    gen: "Comédia de costumes",
    sin: "O hotel mais chique da cidade recebe uma crítica de turismo disfarçada. A gerente, a camareira, a hóspede famosa e a crítica têm uma noite para não deixar tudo desabar.",
    cor: "#ffb03a",
    big: 1,
    roles: [
      {
        id: "ger", n: "Dona Estela Recepção", ic: "🛎️", papel: "A gerente perfeccionista", per: "Sorri para todo mundo e grita por dentro.", st: { atu: 0.5, hum: 0.5 },
        tons: { doce: 1, firme: 0.8, exag: 0.6, com: 0.5, seca: 0.4, sus: 0.2 },
        cos: { ft: 7, oc: 0, op: 0, ws: 9, wc: 17, ac: 0, nk: 2, er: 1, cw: 1, lc: 3, ec: 9, gf: 0, sh: 1 }, ov: [["distintivo"]],
        bordao: "No Hotel Paetê, o cliente tem sempre {razão|toalha|champanhe|vista para o mar}.",
        fala: "Cinco estrelas, querida. A sexta está no meu sapato.",
        punch: "Não é uma barata. É um hóspede pequeno que não pagou.",
        mono: ["Vinte anos eu sorri para gente mal-educada nesta recepção.", "Dobrei toalha em formato de cisne, de coração, de currículo.", "E hoje ninguém tira a estrela deste hotel. Nem que eu tenha que costurar uma!"],
        fim: "Hotel lotado, crítica encantada e eu, finalmente, de férias!",
      },
      {
        id: "cam", n: "Dona Zuleide Lençol", ic: "🧹", papel: "A camareira que sabe de tudo", per: "Arruma o quarto e desarruma a vida dos hóspedes.", st: { hum: 0.7, atu: 0.3 },
        tons: { com: 1, seca: 0.8, exag: 0.6, sus: 0.5, firme: 0.3, doce: 0.3 },
        cos: { ft: 0, oc: 10, op: 12, nl: 4, ws: 14, wc: 3, ac: 4, nk: 0, er: 2, cw: 0, lc: 5, ec: 8, gf: 1, sh: 2 }, ov: [["avental"], ["espanador"]],
        bordao: "Eu só troquei o {lençol|travesseiro|sabonete|segredo} do quarto 7.",
        fala: "A hóspede do 12 é famosa? Eu sei. Eu vi a peruca dela no box.",
        punch: "Gorjeta não é obrigatória. Mas a fofoca também não.",
        mono: ["Ninguém repara na camareira. É o melhor trabalho do mundo.", "Eu sei quem dorme com quem, quem rouba roupão, quem chora no frigobar.", "E se esse hotel cair, querida, eu caio sabendo de tudo!"],
        fim: "Fechou o check-out. Eu fico com o roupão e com as histórias.",
      },
      {
        id: "fam", n: "Madame Brilhante Holofote", ic: "🌟", papel: "A hóspede famosa", per: "Exige água de geleira e uma cadeira só para a bolsa.", st: { pas: 0.6, atu: 0.4 },
        tons: { exag: 1, doce: 0.7, com: 0.6, firme: 0.5, seca: 0.4, sus: 0.3 },
        cos: { ft: 1, oc: 3, op: 1, ws: 15, wc: 0, ac: 11, nk: 1, er: 4, cw: 2, lc: 6, ec: 10, gf: 4, sh: 0 }, ov: [],
        bordao: "Eu pedi uma suíte {presidencial|imperial|celestial|de cristal}!",
        fala: "Querida, eu não faço check-in. Eu faço entrada triunfal.",
        punch: "Esse quarto é pequeno. Minhas perucas precisam de espaço para respirar.",
        mono: ["Todo mundo acha que é fácil ser famosa.", "Que é só sorrir, posar e pedir água de geleira.", "Mas esta noite, pela primeira vez, eu quero só uma coisa: ser tratada como gente!"],
        fim: "Cinco estrelas para o hotel! E seis para mim, obviamente.",
      },
      {
        id: "cri", n: "Dona Severina Nota", ic: "📝", papel: "A crítica disfarçada", per: "Diz que é turista. Anota tudo, até o tamanho do sabonete.", st: { atu: 0.6, hum: 0.4 },
        tons: { seca: 1, sus: 0.8, firme: 0.6, com: 0.5, doce: 0.3, exag: 0.2 },
        cos: { ft: 3, oc: 11, op: 3, ws: 20, wc: 9, ac: 12, nk: 0, er: 0, cw: 0, lc: 2, ec: 5, gf: 3, sh: 1 }, ov: [["jornal"]],
        bordao: "Interessante. Muito {interessante|curioso|peculiar|revelador}.",
        fala: "Eu sou só uma turista comum. Com um caderno. E uma régua.",
        punch: "O café estava ótimo. Uma pena que a xícara não combine com o pires.",
        mono: ["Trinta anos visitando hotéis, e nenhum me surpreendeu.", "Todos com o mesmo sorriso falso, a mesma toalha de cisne.", "Mas este… este hotel me fez rir. E isso, querida, eu não perdoo!"],
        fim: "Nota final: cinco estrelas. Mas não contem para ninguém que eu chorei.",
      },
    ],
    cenas: [
      { set: "sala", n: "O check-in", b: [{ k: "apres" }, { k: "tom", dir: "Comédia de costumes: todo mundo finge que está tudo ótimo.", want: { doce: 1, com: 0.8, exag: 0.6, firme: 0.4, seca: 0.3, sus: 0.2 } }] },
      { set: "cozinha", n: "O jantar", b: [{ k: "tempo", setup: "E se a turista do quarto 9 for a crítica?" }, { k: "quim", sit: "{p} trocou os pratos de propósito e piscou para você bem na hora da câmera." }] },
      { set: "piscina", n: "O escândalo", b: [{ k: "expr", rev: "{p} grita da piscina: “A crítica está hospedada aqui e ela viu TUDO!”", want: { choque: 1, medo: 0.7, deboche: 0.6, raiva: 0.4, magoa: 0.3, encanto: 0.1 } }, { k: "memo" }] },
      { set: "conf", n: "O check-out", b: [{ k: "mono" }, { k: "tom", set: "sala", fim: 1, dir: "Último dia: o hotel inteiro na recepção. É o grande final da comédia.", want: { exag: 1, com: 0.9, doce: 0.5, firme: 0.4, seca: 0.3, sus: 0.2 } }] },
    ],
  },
};
const C48EP = [
  { t: "O Castelo da Madrugada", tag: "Drama gótico de época", d: "Gravem um drama de época num castelo onde a condessa nunca envelhece e o dia nunca chega.", w: { atu: 0.55, pas: 0.25, hum: 0.2 }, rw: { cos: 0.4, pas: 0.35, atu: 0.25 }, run: "Realeza", mi: { n: "Paparazzi", d: "Vire para a câmera certa antes do clique.", o: ["pas", "atu", "lip"] }, mk: ["papa", {}], xk: ["filme23", { v: "castelo" }] },
  { t: "Hotel Paetê", tag: "Comédia de costumes", d: "Gravem uma comédia num hotel cinco estrelas que recebe, sem saber, uma crítica de turismo.", w: { atu: 0.45, hum: 0.4, pas: 0.15 }, rw: { cos: 0.35, pas: 0.4, atu: 0.25 }, run: "Praia e Glamour", mi: { n: "Ensaio Relâmpago", d: "Façam a pose pedida no instante do clique.", o: ["pas", "atu", "hum"] }, mk: ["pose", { n: 5 }], xk: ["filme23", { v: "hotel" }] },
];
try {
  if (typeof E23P != "undefined") for (const k in C48P) if (!E23P[k]) E23P[k] = C48P[k];
  if (typeof MG4SV != "undefined") Object.assign(MG4SV, { "filme23:castelo": { n: "O Castelo da Madrugada", ic: "🦇" }, "filme23:hotel": { n: "Hotel Paetê", ic: "🛎️" } });
  if (typeof EPOOL != "undefined")
    C48EP.forEach((e) => {
      if (EPOOL.some((x) => x.t == e.t)) return;
      e._sy0 = { mk: e.mk, xk: e.xk, mi: e.mi };
      EPOOL.push(e);
    });
  if (typeof EQ35 != "undefined") {
    C48EP.forEach((e) => EQ35.cat["atuação"].includes(e.t) || EQ35.cat["atuação"].push(e.t));
    Object.assign(EQ35.w, { "O Castelo da Madrugada": { atu: 0.55, pas: 0.25, hum: 0.2 }, "Hotel Paetê": { atu: 0.45, hum: 0.4, pas: 0.15 } });
  }
  if (typeof P17 != "undefined") {
    const base = P17["Herdeiras do Inferninho"] || {};
    P17["O Castelo da Madrugada"] = Object.assign({}, base, { c: "#9a5aff", f: "Hoje vocês gravam no castelo. Ninguém sai antes do amanhecer. Literalmente." });
    P17["Hotel Paetê"] = Object.assign({}, base, { c: "#ffb03a", f: "Cinco estrelas, quatro hóspedes e uma crítica disfarçada. Não deixem o hotel cair." });
  }
} catch (e) {
  console.error("[c48] produções", e);
}

// ---------- 5 · os seis penteados novos (49.0, desenhados no cabelo28) ----------
// HAIR49 (pecas27) = Coroa de tranças · +1 Pompadour · +2 Sereia · +3 Locs · +4 Coração · +5 Leque
try {
  if (typeof HAIR49 == "number") {
    const W = (k) => HAIR49 + k;
    // altos: chapéu esconderia o penteado
    if (typeof WD_TALL != "undefined") [W(0), W(1), W(4), W(5)].forEach((v) => WD_TALL.includes(v) || WD_TALL.push(v));
    // nos temas da passarela
    const T = { Realeza: [W(0)], "Noite de Gala": [W(0)], "Anos 2000": [W(1)], "Brega Chique": [W(1), W(4)], "Praia e Glamour": [W(2)], Fantasia: [W(2), W(5)], Tropical: [W(3)], Carnaval: [W(3), W(5)], Camp: [W(4)], "Alta-Costura": [W(5)], "Fantasia Futurista": [W(5)], Divas: [W(0)], Realness: [W(3)] };
    if (typeof TEMA != "undefined") for (const k in T) if (TEMA[k] && TEMA[k].ws) T[k].forEach((v) => TEMA[k].ws.includes(v) || TEMA[k].ws.push(v));
    if (typeof WD6 != "undefined") for (const k in T) if (WD6[k]) WD6[k].ws = (WD6[k].ws || []).concat(T[k].filter((v) => !(WD6[k].ws || []).includes(v)));
    // o retrato antigo (fora de drag, hair27) usa a peruca da 20.3 mais parecida
    if (typeof hair27 == "function" && typeof HAIR27 == "number") {
      const h0 = hair27,
        PAR = [5, 1, 3, 3, 6, 7]; // torre, wolf cut, cachos gigantes, cachos gigantes, chamas, cristais
      hair27 = window.hair27 = function (ws, c) {
        return ws >= HAIR49 ? h0.call(this, HAIR27 + PAR[(ws - HAIR49) % PAR.length], c) : h0.apply(this, arguments);
      };
    }
    // elenco novo: cerca de 1 em 6 queens estreia um dos penteados novos
    if (typeof nov27 == "function") {
      const n0 = nov27;
      nov27 = window.nov27 = function (o) {
        const r = n0.apply(this, arguments);
        if (o && Math.random() < 0.16) o.ws = HAIR49 + Math.floor(Math.random() * 6);
        return r;
      };
    }
  }
} catch (e) {
  console.error("[c48] penteados", e);
}
