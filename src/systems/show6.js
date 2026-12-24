// 4.2 · SHOW: promo da temporada, abertura de cada episódio (Madame, jurados e convidado especial)
// e a regra "a cutscene substitui a apresentação antiga".
// Regras:
//   • universo original: os convidados são personagens inventados a partir de ARQUÉTIPOS (a diva pop,
//     a estilista exigente…), sem nome, bordão ou visual de pessoas reais;
//   • a promo vem antes das entradas na Werk Room (cineOpen) e não repete a frase nem o plano delas;
//   • a abertura do episódio é completa no 1º episódio e na final, curta e variada nos outros;
//   • câmera: só deslizes lentos e uma aproximação suave por plano, nunca zoom repetido;
//   • o convidado senta numa cadeira da bancada (JG/J) só naquele episódio e comenta com falas próprias.
const SHW = { mute: 0, jg0: null, j0: null };

// ================= 1. NADA RODA POR BAIXO DA CUTSCENE =================
// Corta a narração antiga (seq) que estava esperando a cena terminar: ela voltaria a escrever no painel.
function shwCut() {
  if (typeof d5Kill == "function") return d5Kill();
  try {
    SQ++;
    SQL = [];
    if (CINE.wait) CINE.wait.length = 0;
  } catch (e) {}
}
// Depois da cutscene, o tremor/sons da tela antiga não tocam de novo (fx.js e core.js disparam no elim).
{
  const q = () => SHW.mute > Date.now();
  if (typeof fxShake == "function") {
    const f0 = fxShake;
    fxShake = function () {
      if (q()) return;
      return f0.apply(this, arguments);
    };
  }
  if (typeof sfx == "function") {
    const s0 = sfx;
    sfx = function (k) {
      if (q() && /^(gasp|sash|cheer)$/.test(k)) return;
      return s0.apply(this, arguments);
    };
  }
}
// Quando um gancho abre uma cutscene POR CIMA de uma tela que ele mesmo acabou de montar
// (expulsão, desistência), o fim da cena leva direto ao próximo passo dessa tela.
function shwThen(ttl, next) {
  const wrap = (d0) => () => {
    try {
      d0 && d0();
    } catch (e) {
      console.error("[show] fim da cena", e);
    }
    shwCut();
    SHW.mute = Date.now() + 900;
    next();
  };
  if (CINE.on && CINE.ttl == ttl && !CINE._shw) {
    CINE.done = wrap(CINE.done);
    CINE._shw = 1;
    return 1;
  }
  const q = CINE.q.slice().reverse().find((x) => x[1] == ttl && !x._shw);
  if (q) {
    q[2] = wrap(q[2]);
    q._shw = 1;
    return 1;
  }
  return 0;
}
{
  const ce0 = cineEnd;
  cineEnd = function () {
    CINE._shw = 0;
    return ce0.apply(this, arguments);
  };
}
// expulsão: a cena já mostrou a Madame, o carimbo e a saída → volta direto para a Werk Room
if (typeof expelScr == "function") {
  const ex6 = expelScr;
  expelScr = function () {
    const r = ex6.apply(this, arguments);
    try {
      shwThen("Expulsão", () => werk());
    } catch (e) {}
    return r;
  };
}
// desistência: a cena já mostrou o plantão e a saída → o episódio segue
if (typeof quit == "function") {
  const qu6 = quit;
  quit = function () {
    const r = qu6.apply(this, arguments);
    try {
      shwThen("Desistência", () => (S.spec ? mini() : werk()));
    } catch (e) {}
    return r;
  };
}
// Apagão Duplo depois da cutscene: as reações já passaram na cena; o palco não repete (flowAfterElim segue)
if (typeof syDxScene == "function") {
  const dx6 = syDxScene;
  syDxScene = function () {
    if (typeof FLOW != "undefined" && FLOW.cut == "dx") return;
    return dx6.apply(this, arguments);
  };
}

// ================= 2. CONVIDADOS ESPECIAIS =================
// Personagens ORIGINAIS. k = critério preferido (hum cos dan atu pas lip). look = opções de avatar.
const SHW_G = [
  { n: "Rubi Estéreo", a: "a diva pop", e: "🎤", h: 330, k: "lip", look: { ws: 15, wc: 3, ft: 1, op: 1, oc: 2, ac: 6, gf: 4, er: 4 },
    p: "Canta para estádios e não perdoa boca fora do tempo.",
    hi: "Boa noite! Cheguei sem playback, mas com muito brilho.", ct: ["Aumenta o volume!", "Isso é hit ou é ensaio?", "Eu sinto a música na pele."],
    good: ["{n}, você tem refrão. A gente sai cantarolando você.", "{n}, isso foi turnê mundial. Eu quero ingresso.", "{n}, energia de primeira fila!"],
    mid: ["{n}, bonito, mas faltou o grave. Cadê o impacto?", "{n}, foi faixa bônus: boa, mas ninguém lembra."],
    bad: ["{n}, desafinou no visual e na atitude.", "{n}, eu esperava um hit e ouvi um silêncio."],
    like: "E a boca no tempo da música? Impecável.", hate: "Boca fora do tempo eu não perdoo." },
  { n: "Valquíria Alinhavo", a: "a estilista exigente", e: "🧵", h: 210, k: "cos", look: { ws: 9, wc: 17, ft: 7, op: 0, oc: 0, ac: 0, gf: 3, nk: 3 },
    p: "Dona de ateliê, mede tudo com os olhos e com a fita.",
    hi: "Eu vim ver costura. Se for cola quente, eu levanto.", ct: ["Mostra o avesso!", "Acabamento é caráter.", "Isso tem forro?"],
    good: ["{n}, o caimento me deixou sem fala. E eu sempre tenho fala.", "{n}, isso tem acabamento de ateliê. Respeito.", "{n}, a costura está tão limpa que dá para comer em cima."],
    mid: ["{n}, a ideia é boa, mas a barra está chorando.", "{n}, bonito de longe. De perto, eu vi o alfinete."],
    bad: ["{n}, isso não é um look. É um rascunho.", "{n}, a cola quente apareceu mais que você."],
    like: "E a costura? Ponto por ponto, aprovada.", hate: "Look sem acabamento me dá alergia." },
  { n: "Dona Odete Capítulo", a: "a atriz de novela veterana", e: "🎭", h: 25, k: "atu", look: { ws: 12, wc: 7, ft: 5, op: 0, oc: 5, ac: 11, er: 4, nk: 2 },
    p: "Quarenta anos de horário nobre e nenhuma cena desperdiçada.",
    hi: "Boa noite, meus amores. Hoje eu quero ver emoção de último capítulo.", ct: ["Mais verdade, querida!", "Isso é cena de capítulo final!", "Olha a câmera, olha a câmera!"],
    good: ["{n}, eu chorei. E eu só choro em gravação.", "{n}, isso foi último capítulo, com trilha e tudo.", "{n}, verdade em cada olhar. Brava!"],
    mid: ["{n}, você disse o texto, mas não viveu o texto.", "{n}, faltou o olhar de quem guarda um segredo."],
    bad: ["{n}, isso foi ensaio aberto, e sem plateia.", "{n}, até a figuração estava mais convincente."],
    like: "E a interpretação? Pura verdade.", hate: "Canastrice eu reconheço de longe." },
  { n: "Tião Gargalhada", a: "o comediante de palco", e: "😂", h: 45, k: "hum", look: { ws: 7, wc: 18, ft: 7, op: 3, oc: 6, ac: 7, gf: 1, bd: 1 },
    p: "Faz rir até fila de banco e julga pelo tempo da piada.",
    hi: "Me chamaram para julgar. Eu vim para rir. Quem me fizer rir, leva meu voto.", ct: ["Essa foi boa, hein!", "Timing é tudo, gente!", "Ri de nervoso, mas ri."],
    good: ["{n}, eu ri tanto que o paletó abriu.", "{n}, piada no tempo certo. Você é perigosa.", "{n}, isso foi melhor que o meu show. Não conta para ninguém."],
    mid: ["{n}, achei graça, mas só por dentro.", "{n}, a piada chegou… atrasada."],
    bad: ["{n}, o silêncio depois da sua piada foi a parte mais engraçada.", "{n}, nem eu consegui salvar essa."],
    like: "E o humor? Gargalhei de verdade.", hate: "Sem humor, a noite fica comprida." },
  { n: "Mãe Purpurina", a: "a lenda drag veterana", e: "👑", h: 285, k: "pas", look: { ws: 15, wc: 8, ft: 8, op: 1, oc: 4, ac: 1, er: 4, nk: 2, sh: 1 },
    p: "Abriu caminho nos palcos antes de muita gente aqui nascer.",
    hi: "Filhas, eu já pisei em palco sem luz e sem chão. Hoje eu quero ver vocês brilharem.", ct: ["Postura, filha!", "Respeita a peruca!", "A passarela não mente."],
    good: ["{n}, você andou como quem sabe a própria história.", "{n}, isso é postura de quem vai longe.", "{n}, eu vi o futuro do drag nessa passarela."],
    mid: ["{n}, bonita, mas a passarela pedia mais atitude.", "{n}, o look chegou antes de você."],
    bad: ["{n}, você desfilou com medo. A passarela sentiu.", "{n}, filha, o salto venceu você hoje."],
    like: "E a passarela? Eu levantei da cadeira.", hate: "Passarela sem atitude é só um corredor." },
  { n: "Kiki Flashback", a: "a fotógrafa de moda", e: "📸", h: 190, k: "pas", look: { ws: 7, wc: 13, ft: 3, op: 2, oc: 9, ac: 8, gf: 4 },
    p: "Já fotografou capa de revista em cima de um caminhão.",
    hi: "Não pisquem! Cada segundo hoje pode virar capa.", ct: ["Segura essa pose!", "Me dá o ângulo!", "Isso é capa!"],
    good: ["{n}, cada passo seu era uma capa de revista.", "{n}, eu não precisei de filtro. Perfeito.", "{n}, a luz gostou de você. E a luz é exigente."],
    mid: ["{n}, boa foto, mas você piscou na hora errada.", "{n}, faltou ângulo. Faltou intenção."],
    bad: ["{n}, essa eu apagaria do cartão de memória.", "{n}, a pose saiu tremida. E a atitude também."],
    like: "E as poses? Todas aproveitáveis.", hate: "Pose sem intenção é foto desperdiçada." },
  { n: "Lorde Bambolê", a: "o coreógrafo de televisão", e: "🕺", h: 160, k: "dan", look: { ws: 13, wc: 10, ft: 6, op: 7, oc: 11, ac: 5, sh: 1 },
    p: "Ensaiou abertura de programa de domingo por vinte anos.",
    hi: "Cinco, seis, sete, oito! Hoje ninguém fica parada.", ct: ["Cinco, seis, sete, oito!", "Joga o quadril!", "Mais chão, menos medo!"],
    good: ["{n}, você dançou até com as sobrancelhas.", "{n}, contagem perfeita. Eu quero você no meu corpo de baile.", "{n}, isso foi coreografia de abertura de domingo!"],
    mid: ["{n}, contou certinho, mas esqueceu de sentir.", "{n}, faltou chão nessa coreografia."],
    bad: ["{n}, você e a música brigaram e a música ganhou.", "{n}, perdi a contagem de tanto tropeço."],
    like: "E a dança? Contagem perfeita.", hate: "Corpo parado no palco me dá sono." },
  { n: "Zuleide Furacão", a: "a apresentadora de auditório", e: "📺", h: 15, k: "hum", look: { ws: 2, wc: 4, ft: 2, op: 4, oc: 3, ac: 4, er: 2 },
    p: "Comanda auditório lotado com um microfone e um grito.",
    hi: "Cadê a minha plateia? Quero ouvir esse grito!", ct: ["Cadê o grito?", "Vale um prêmio!", "Rodou a roleta!"],
    good: ["{n}, você ganhou o auditório inteiro. Vale um prêmio!", "{n}, carisma de quem segura três horas ao vivo.", "{n}, isso é entretenimento, meu bem!"],
    mid: ["{n}, a plateia aplaudiu… por educação.", "{n}, faltou aquele brilho de domingo à tarde."],
    bad: ["{n}, o auditório trocou de canal.", "{n}, até o intervalo comercial foi mais animado."],
    like: "E o carisma? O auditório veio abaixo.", hate: "Sem carisma eu corto para o comercial." },
  { n: "Íris Neon", a: "a criadora de conteúdo", e: "📱", h: 175, k: "cos", look: { ws: 17, wc: 12, ft: 4, op: 8, oc: 10, ac: 6, gf: 2 },
    p: "Transforma qualquer look em tendência antes do intervalo.",
    hi: "Gente, já tô gravando! Façam algo que mereça viralizar.", ct: ["Isso vai viralizar!", "Salvei nos favoritos!", "Corta, corta, faz de novo!"],
    good: ["{n}, esse look vai ser copiado amanhã de manhã.", "{n}, isso viraliza sozinho. Nem precisa de legenda.", "{n}, tendência confirmada!"],
    mid: ["{n}, bonito, mas eu passaria o dedo para o próximo.", "{n}, dava um vídeo… de cinco segundos."],
    bad: ["{n}, nem o filtro salva isso.", "{n}, esse look eu arquivaria."],
    like: "E o figurino? Já é tendência.", hate: "Look sem identidade ninguém compartilha." },
  { n: "Maestro Celestino Ré", a: "o maestro de jingles", e: "🎼", h: 50, k: "lip", look: { ws: 4, wc: 9, ft: 7, op: 0, oc: 7, ac: 7, gf: 1, bd: 1 },
    p: "Compôs a trilha de mil comerciais e ouve uma nota errada a um quilômetro.",
    hi: "Afinei o piano, afinei o terno. Agora quero afinação de vocês.", ct: ["Isso está fora do compasso!", "Que harmonia!", "Bis! Bis!"],
    good: ["{n}, você tem ritmo de partitura. Bis!", "{n}, afinadíssima, mesmo sem cantar.", "{n}, isso foi uma sinfonia de lantejoulas."],
    mid: ["{n}, bonita melodia, mas faltou o refrão.", "{n}, ritmo certo, emoção em pausa."],
    bad: ["{n}, desafinou do começo ao fim.", "{n}, nem o metrônomo acompanhou você."],
    like: "E o ritmo? Afinado do começo ao fim.", hate: "Fora do compasso não dá." },
];
SHW_G.forEach((g, n) => {
  // a base vem do mesmo gerador dos jurados; as escolhas de figurino desenham o arquétipo
  try {
    const r = sr(700 + n * 17),
      o = {};
    for (const k in OP) o[k] = Math.floor(r() * OP[k][1].length);
    Object.keys(g.look).forEach((k) => (o[k] = Math.min(g.look[k], OP[k] ? OP[k][1].length - 1 : g.look[k])));
    g.o = o;
  } catch (e) {
    g.o = {};
  }
});
const shwG = () => (S && S.gst && S.gst.ep === S.ep && SHW_G[S.gst.gi]) || null;
// a cadeira do convidado: uma das três juradas fixas tira folga (a Madame nunca sai)
function shwGuestSync() {
  if (typeof JG == "undefined" || typeof J == "undefined") return;
  if (!SHW.jg0) {
    SHW.jg0 = JG.map((j) => ({ n: j.n, o: j.o }));
    SHW.j0 = J.slice();
  }
  SHW.jg0.forEach((j, n) => n && ((JG[n].n = j.n), (JG[n].o = j.o), (J[n] = SHW.j0[n]))); // a cadeira 0 é da Madame (JG[0].o lê madLook)
  if (!S || !S.qs || S.win != null) return;
  if (!S.gst || S.gst.ep !== S.ep) {
    const used = S.gUsed || (S.gUsed = []),
      free = SHW_G.map((g, n) => n).filter((n) => !used.includes(n)),
      pool = free.length ? free : SHW_G.map((g, n) => n),
      gi = pool[hsh((S.sn || 0) + "|" + S.ep + "|" + (S.me || 0)) % pool.length];
    used.push(gi);
    S.gst = { ep: S.ep, gi, seat: 1 + ((S.ep + (S.sn || 0)) % 3) };
  }
  const g = SHW_G[S.gst.gi];
  if (!g) return;
  JG[S.gst.seat].n = g.n;
  JG[S.gst.seat].o = g.o;
  J[S.gst.seat] = g.n;
}
function shwGuestOff() {
  if (!SHW.jg0) return;
  SHW.jg0.forEach((j, n) => n && ((JG[n].n = j.n), (JG[n].o = j.o), (J[n] = SHW.j0[n]))); // a cadeira 0 é da Madame (JG[0].o lê madLook)
}
// fala do convidado sobre uma queen, pela colocação e pelo critério de que ele gosta
function shwGLine(i, p) {
  const g = shwG(),
    q = Q[i];
  if (!g || !q) return "";
  const nm = typeof nm1 == "function" ? nm1(i) : q.n,
    good = /WIN|HIGH|TOP/.test(p || ""),
    bad = /LOW|BOTTOM/.test(p || ""),
    pool = good ? g.good : bad ? g.bad : g.mid,
    sk = (q.s || {})[g.k] || 50,
    h = hsh(q.n + "|" + S.ep + "|" + p);
  let t = pool[h % pool.length].replace("{n}", nm);
  if (good && sk >= 68) t += " " + g.like;
  else if (bad && sk < 55) t += " " + g.hate;
  else if (h % 3 == 0) t = g.ct[h % g.ct.length] + " " + t;
  return t;
}
{
  const cm6 = cm;
  cm = function (i, e, pp, jx) {
    try {
      const g = shwG();
      if (g && J[(jx || 0) % 4] === g.n) return shwGLine(i, pp || (S.res[i] || {}).p);
    } catch (x) {}
    return cm6.apply(this, arguments);
  };
}
if (typeof j5Top == "function") {
  const jt6 = j5Top;
  j5Top = function (i) {
    const h = jt6.apply(this, arguments),
      g = shwG();
    if (!g || h.indexOf(`<b>${g.n}:</b>`) < 0) return h;
    return h.replace(new RegExp(`(<b>${g.n}:</b> “)[^”]*(”)`), (m, a, b) => a + shwGLine(i, "HIGH") + b);
  };
}
// pequena influência: o critério do convidado ganha 6% do peso da prova (a soma dos pesos não muda).
// Ex.: prova {cos:.6, pas:.25, atu:.15} com convidado de humor → {cos:.564, pas:.235, atu:.141, hum:.06}.
{
  const rn6 = run;
  run = function () {
    shwGuestSync();
    const g = shwG(),
      e = S && ce();
    if (!g || !e || !e.w || e.f) return rn6.apply(this, arguments);
    const w0 = e.w,
      w = {};
    Object.keys(w0).forEach((k) => (w[k] = w0[k] * 0.94));
    w[g.k] = (w[g.k] || 0) + 0.06;
    e.w = w;
    try {
      return rn6.apply(this, arguments);
    } finally {
      e.w = w0;
    }
  };
}
{
  const jd6 = judge;
  judge = function () {
    shwGuestSync();
    return jd6.apply(this, arguments);
  };
}
if (typeof window.title == "function") {
  const t6 = window.title;
  window.title = function () {
    shwGuestOff();
    return t6.apply(this, arguments);
  };
}

// ================= 3. CENÁRIO DO PROGRAMA (para a abertura) =================
// identidade visual da temporada: cor, nome e lema (fica em S.promo)
// Figurino: cada queen veste a receita do tema com variações (modelo, estampa, cor e adereço giram pela
// posição dela), então o elenco combina sem ficar uniforme. Índices: OP.ft, OP.op, PC (oc), OP.ac, OP.sh.
const SHW_ID = [
  { n: "GALÁXIA DE LANTEJOULA", a: "#c38bff", b: "#0b0626", s: "O universo inteiro é passarela.", fx: "stars", ft: [11, 6, 2, 13], op: [15, 10, 1], oc: [11, 7, 6, 10], ac: [15, 6, 19, 0], sh: [3, 1, 0] },
  { n: "REALEZA DE OURO", a: "#ffd24a", b: "#2a0b1f", s: "Só uma leva a coroa.", fx: "gold", ft: [10, 5, 18, 16], op: [14, 9, 1], oc: [3, 8, 0, 9], ac: [1, 2, 19], sh: [4, 2, 0], nk: [1, 2], er: [4, 3] },
  { n: "HEROÍNAS DO BRILHO", a: "#ff2d55", b: "#0d1240", s: "Salvar o mundo? Primeiro o look.", fx: "comic", ft: [11, 6, 17, 8], op: [10, 0, 8], oc: [0, 6, 3, 1, 4], ac: [5, 15, 2, 0], sh: [1, 3] },
  { n: "HOLLYWOOD EM PRETO E BRANCO", a: "#e9e6ff", b: "#0c0c10", s: "Luz, câmera, lantejoula.", fx: "noir", ft: [1, 13, 5, 7], op: [1, 0, 9], oc: [9, 10, 11], ac: [0, 16, 11, 2], nk: [2], er: [3, 4] },
  { n: "DISCOTECA DE PURPURINA", a: "#ff9f43", b: "#1c0830", s: "A pista é nossa até o sol nascer.", fx: "disco", ft: [2, 11, 9, 3], op: [10, 15, 1], oc: [3, 2, 11, 1], ac: [0, 6, 0, 2], sh: [1, 0] },
  { n: "ANJOS E DEMÔNIAS", a: "#ff3b5c", b: "#14060e", s: "Escolha um lado. Ou os dois.", fx: "split", duo: 1 },
  { n: "CIRCO DE LUXO", a: "#ffd24a", b: "#2a0710", s: "Respeitável público: a coroa.", fx: "tent", ft: [16, 4, 7, 6], op: [2, 7, 3, 1], oc: [0, 3, 10, 9], ac: [7, 2, 7, 0], sh: [2, 1] },
  { n: "SEREIAS DO ABISMO", a: "#2fd4c4", b: "#04162a", s: "Quem afunda é a concorrência.", fx: "sea", ft: [1, 13, 12, 19], op: [8, 15, 1], oc: [5, 6, 4, 7], ac: [3, 16, 19, 0] },
  { n: "NEON 80", a: "#ff2bd6", b: "#0a0420", s: "Mais ombreira, mais brilho, mais tudo.", fx: "grid", ft: [4, 6, 9, 3], op: [15, 2, 6], oc: [1, 4, 5, 3], ac: [0, 15, 4], sh: [1], gf: [4, 2, 0] },
  { n: "JARDIM ENCANTADO", a: "#3ddc97", b: "#08200f", s: "Florescer é obrigatório.", fx: "petals", ft: [15, 14, 0, 19], op: [11, 16, 6], oc: [12, 4, 3, 10], ac: [10, 3, 14] },
  { n: "CARNAVAL DE OURO", a: "#ffd24a", b: "#2b0838", s: "Quatro dias de folia, uma coroa.", fx: "confetti", ft: [12, 9, 6, 15], op: [9, 13, 1], oc: [3, 0, 1, 4, 6], ac: [9, 6, 18] },
  { n: "VELUDO E VENENO", a: "#b0103a", b: "#0a0208", s: "Elegância não pede licença.", fx: "smoke", ft: [1, 5, 8, 13], op: [0, 14, 1], oc: [8, 9, 0], ac: [16, 17, 0], gf: [2, 0], nk: [3] },
];
const shwId = () => SHW_ID[(((S && S.promo && S.promo.id) != null ? S.promo.id : S && S.thm != null ? S.thm : (S && S.sn) || 0) | 0) % SHW_ID.length];
// figurino da queen na promo: a receita do tema, girando pela posição k
function shwPromoO(id, i, k) {
  const pk = (a, o) => (a && a.length ? a[(k + (o || 0)) % a.length] : undefined),
    o = {};
  if (id.duo) {
    // anjos (branco, plumas, resplendor) e demônias (vermelho/preto, chifres), alternando
    const an = k % 2 == 0;
    Object.assign(o, an ? { ft: [10, 13, 15][k % 3], op: [13, 0, 9][k % 3], oc: [10, 11, 12][k % 3], ac: 19, sh: 2 } : { ft: [1, 6, 8][k % 3], op: [1, 10, 0][k % 3], oc: [0, 9, 8][k % 3], ac: 17, sh: 3 });
  } else {
    o.ft = pk(id.ft);
    o.op = pk(id.op, 1);
    o.oc = pk(id.oc);
    o.ac = pk(id.ac, 2);
    if (id.sh) o.sh = pk(id.sh, 1);
    if (id.nk) o.nk = pk(id.nk);
    if (id.er) o.er = pk(id.er, 1);
    if (id.gf) o.gf = pk(id.gf);
  }
  Object.keys(o).forEach((x) => o[x] === undefined && delete o[x]);
  return o;
}
// onde ficam as coisas no palco (coordenadas da cena)
function shwLay(L) {
  const fl = L.b - L.yF;
  return {
    rx: L.land ? L.W * 0.34 : L.W * 0.3,
    bx0: L.land ? L.W * 0.58 : L.W * 0.52,
    bx1: L.land ? L.W * 0.93 : L.W * 0.95,
    by: L.yF + fl * (L.land ? 0.42 : 0.3),
    js: Math.max(1.4, Math.min(L.sF * 0.5, ((L.land ? L.W * 0.39 : L.W * 0.47) / 4 / 21))),
  };
}
// fundo do estúdio: telão com a marca da temporada, treliça de luz, passarela iluminada e plateia
function shwBgShow(X, t, L, dim) {
  const { W, b, yF } = L,
    id = shwId(),
    P0 = shwLay(L);
  const g = X.createLinearGradient(0, -b, 0, yF);
  g.addColorStop(0, "#05020c");
  g.addColorStop(1, id.b);
  X.fillStyle = g;
  X.fillRect(-W, -b, W * 3, yF + b);
  // telão de LED
  const lw = L.land ? W * 0.5 : W * 0.84,
    lh = yF * (L.land ? 0.42 : 0.36),
    lcx = L.land ? P0.rx : W / 2,
    lx = lcx - lw / 2,
    ly = yF * 0.22;
  X.fillStyle = "#0a0614";
  X.fillRect(lx - 4, ly - 4, lw + 8, lh + 8);
  const lg = X.createLinearGradient(lx, 0, lx + lw, 0);
  lg.addColorStop(0, id.b);
  lg.addColorStop(0.5, id.a + "88");
  lg.addColorStop(1, id.b);
  X.fillStyle = lg;
  X.fillRect(lx, ly, lw, lh);
  X.globalAlpha = 0.18;
  X.fillStyle = "#000";
  for (let y = ly; y < ly + lh; y += 3) X.fillRect(lx, y, lw, 1);
  X.globalAlpha = 1;
  X.font = Math.round(lh * 0.32) + "px VT323, monospace";
  X.textAlign = "center";
  X.fillStyle = "#ffffffcc";
  X.fillText("DRAG SUPERSTAR", lcx, ly + lh * 0.48);
  X.fillStyle = id.a;
  X.fillText("BRASIL", lcx, ly + lh * 0.82);
  // treliça e refletores varrendo devagar
  X.fillStyle = "#1c1630";
  X.fillRect(-W, -b, W * 3, Math.max(10, yF * 0.08) + b);
  for (let k = 0; k < 7; k++) {
    const x = W * (0.06 + k * 0.15),
      sw = Math.sin(t * 0.45 + k * 1.3) * W * 0.12;
    X.fillStyle = "#3a3150";
    X.fillRect(x - 5, yF * 0.07, 10, 7);
    cCone(X, x, yF * 0.1, yF + (b - yF) * 0.4, W * 0.16, k % 2 ? id.a : "#ffffff", 0.07 * (dim ? 0.5 : 1));
    X.globalAlpha = 0.05;
    X.fillStyle = "#fff";
    X.fillRect(x + sw - 2, yF * 0.1, 4, yF);
    X.globalAlpha = 1;
  }
  // piso
  const f = X.createLinearGradient(0, yF, 0, b);
  f.addColorStop(0, "#1a0f2e");
  f.addColorStop(1, "#08040f");
  X.fillStyle = f;
  X.fillRect(-W, yF, W * 3, b * 2);
  // passarela em perspectiva, com lâmpadas nas bordas
  const w0 = W * 0.05,
    w1 = W * (L.land ? 0.2 : 0.34);
  X.fillStyle = "#2a1c44";
  X.beginPath();
  X.moveTo(P0.rx - w0, yF);
  X.lineTo(P0.rx + w0, yF);
  X.lineTo(P0.rx + w1, b + 40);
  X.lineTo(P0.rx - w1, b + 40);
  X.fill();
  X.fillStyle = id.a + "33";
  X.fillRect(P0.rx - 2, yF, 4, b - yF + 40);
  for (let k = 0; k < 9; k++) {
    const p = k / 8,
      y = yF + (b + 40 - yF) * p * p,
      hw = w0 + (w1 - w0) * p * p,
      on = (k + Math.floor(t * 4)) % 3 ? "#ffe9a8" : id.a;
    X.fillStyle = on;
    X.fillRect(P0.rx - hw - 2, y, 3, 2);
    X.fillRect(P0.rx + hw - 1, y, 3, 2);
  }
  X.fillStyle = "#ffd24a";
  X.fillRect(-W, yF - 2, W * 3, 2);
}
// bancada: as juradas sentadas atrás da mesa. vazio: cadeiras ainda sem ninguém (n → true)
function shwBench(X, t, L, vazio, talk) {
  const P0 = shwLay(L),
    s = P0.js,
    n = 4,
    sp = (P0.bx1 - P0.bx0) / n,
    id = shwId();
  for (let k = 0; k < n; k++) {
    const x = P0.bx0 + sp * (k + 0.5),
      j = JG[k];
    // encosto da cadeira
    X.fillStyle = k == 0 ? "#6a4a10" : "#2e1d4a";
    X.fillRect(x - 9 * s, P0.by - 34 * s, 18 * s, 30 * s);
    X.fillStyle = k == 0 ? "#ffd24a" : id.a;
    X.fillRect(x - 9 * s, P0.by - 34 * s, 18 * s, 2 * s);
    if (vazio && vazio[k]) {
      if (vazio[k] == "g") {
        X.fillStyle = "#000000aa";
        X.fillRect(x - 12 * s, P0.by - 22 * s, 24 * s, 7 * s);
        X.font = Math.round(5 * s) + "px VT323, monospace";
        X.textAlign = "center";
        X.fillStyle = "#ffd24a";
        X.fillText("CONVIDADO", x, P0.by - 17 * s);
      }
      continue;
    }
    const bob = talk && talk(k, t) ? Math.round(Math.abs(Math.sin(t * 9 + k)) * s) : 0;
    cSpr(X, { o: j.o, n: j.n }, 0, k == 0 ? 33 : 20, x, P0.by + 16 * s - bob, s, 1, 0, 0);
  }
  // a mesa na frente (cobre as pernas)
  X.fillStyle = "#140a24";
  X.fillRect(P0.bx0 - 6, P0.by, P0.bx1 - P0.bx0 + 12, 22 * s);
  X.fillStyle = "#ffd24a";
  X.fillRect(P0.bx0 - 6, P0.by, P0.bx1 - P0.bx0 + 12, 2 * s);
  X.fillStyle = id.a + "55";
  X.fillRect(P0.bx0 - 6, P0.by + 6 * s, P0.bx1 - P0.bx0 + 12, s);
}
// a plateia em silhueta, na frente do palco (celulares acesos de vez em quando)
function shwCrowd(X, t, L) {
  const n = Math.ceil(L.W / 22) + 2;
  for (let k = 0; k < n; k++) {
    const x = k * 22 - 8 + (k % 2) * 6,
      y = L.b - 6 - (k % 3) * 3 + Math.sin(t * 2 + k) * 1.2;
    X.fillStyle = "#05020a";
    X.beginPath();
    X.arc(x, y - 14, 8, 0, Math.PI * 2);
    X.fill();
    X.fillRect(x - 13, y - 6, 26, 30);
    if ((k * 7 + Math.floor(t * 1.5)) % 11 == 0) {
      X.fillStyle = "#cfe8ff";
      X.fillRect(x + 6, y - 22, 4, 6);
    }
  }
}
// a Madame com o look do episódio (a frente FIGURINOS expõe madLook)
function shwMad(ep) {
  let o = null;
  try {
    if (typeof madLook == "function") o = madLook(ep);
  } catch (e) {}
  if (o && o.o) o = o.o;
  return { o: o || JG[0].o, n: "Madame Lantejoula", h: 45 };
}
// 4.5 · Tina Claquete, a diretora de cena: apresenta minis e minijogos. A Madame só aparece
// depois das provas (desfile que abre a passarela) e no julgamento.
const PRODQ = (() => {
  const o = {};
  Object.keys(OP).forEach((k) => (o[k] = 0));
  return { n: "Tina Claquete", o: Object.assign(o, { civ: 1, fem: 1, ws: 4, wc: 17, ft: 3, op: 0, oc: 9, ac: 0, gf: 3, er: 1, nk: 0, k: 4, fs: 0, et: 0, cw: 0, lc: 1, bl: 1, ic: 2 }) };
})();
const shwSeatX = (L, k) => {
  const P0 = shwLay(L);
  return P0.bx0 + ((P0.bx1 - P0.bx0) / 4) * (k + 0.5);
};
const shwHeadY = (L) => shwLay(L).by - 30 * shwLay(L).js;

// ================= 4. FALAS DA ABERTURA =================
const SHW_L = {
  chat: [
    ["Ouvi dizer que hoje tem choro.", "Toda semana tem choro, querida."],
    ["Você viu a arara delas? Tem pluma até no teto.", "Pluma demais é esconderijo."],
    ["Aposto um cílio que hoje sai um barraco.", "Aposto os dois."],
    ["Trouxe lenço?", "Trouxe três. Um é para mim."],
    ["A produção disse que hoje é difícil.", "A produção sempre diz isso."],
    ["Eu sonhei com uma peruca caindo.", "Então é profecia."],
    ["Hoje eu vou ser boazinha.", "Você disse isso semana passada."],
    ["Quem você acha que brilha hoje?", "Quem ainda não brilhou."],
  ],
  in: [
    "Boa noite, Brasil! Agora sim o programa começou.",
    "Acendam as luzes. A Madame chegou.",
    "Eu não entro no palco. O palco me recebe.",
    "Que noite linda para alguém brilhar. E para alguém apagar.",
    "Sentiram minha falta? Claro que sentiram.",
    "Hoje eu vim mais brilhante que a semana passada. E a semana passada foi difícil de superar.",
    "Boa noite, queridas. Preparem os corações.",
  ],
  // [fala da Madame para a bancada, resposta da jurada]
  ban: [
    ["{j}, esse sorriso é para mim ou para a câmera?", "Para a câmera, Madame. Você já sabe que eu te amo."],
    ["{j}, sem chorar antes do lip sync, combinado?", "Não prometo nada, Madame."],
    ["Bancada, estão acordadas? Hoje eu quero crítica afiada.", "Afiei a língua no camarim."],
    ["{j}, gostou do meu look?", "Amei. Já estou com inveja."],
    ["Quem vai ser a mais malvada hoje?", "Você, Madame. Como sempre."],
    ["{j}, prometo não roubar suas falas hoje.", "Isso é o que você sempre diz."],
  ],
  // apresentação do convidado
  gin: ["E hoje temos companhia na bancada…", "Uma cadeira especial esta noite…", "Abram alas, que hoje a bancada ganhou reforço…", "Hoje a crítica vem com visita…"],
  gpro: ["Cuidado: {g} não dá nota por educação.", "{g} veio para julgar sem dó.", "Comportem-se. Ou não. {g} vai adorar.", "Se {g} gostar, ninguém segura."],
};
// uma fala que ainda não apareceu na temporada
function shwPick(k, list) {
  const u = ((S.shwU = S.shwU || {})[k] = S.shwU[k] || []);
  let free = list.map((x, n) => n).filter((n) => !u.includes(n));
  if (!free.length) {
    u.length = 0;
    free = list.map((x, n) => n);
  }
  const n = free[Math.floor(Math.random() * free.length)];
  u.push(n);
  return list[n];
}

// ================= 5. PLANOS DA ABERTURA DO EPISÓDIO =================
// a. plano geral: palco e bancada; a câmera atravessa o estúdio devagar
function shwShWide(full, vazio, dir) {
  const d = full ? 3.4 : 2.8;
  return {
    lab: "O palco",
    d,
    jump: d - 0.6,
    init: () => cSfx("roll"),
    cam: (t, L) => ({ z: 1.0, x: L.W / 2 + dir * L.W * 0.015 * (cEase(t / (d + 1)) - 0.5) * 2, y: L.b / 2 }),
    bg: (X, t, L) => shwBgShow(X, t, L),
    draw(X, t, L) {
      shwBench(X, t, L, vazio);
      shwCrowd(X, t, L);
    },
    ui(X, t, L) {
      const ep = S.ep,
        f = ce().f;
      cChip(X, L, f ? "A GRANDE FINAL" : `EPISÓDIO ${ep + 1}`, "#ff2d55");
    },
  };
}
// b. a bancada conversa: dois cochichos e um pequeno close (uma aproximação só, bem lenta)
function shwShChat(full, vazio, pair) {
  const seated = [1, 2, 3].filter((k) => !(vazio && vazio[k])),
    a = seated[0],
    b2 = seated[seated.length - 1],
    r1 = cRead(pair[0]),
    r2 = cRead(pair[1]),
    t2 = 0.5 + r1 + 0.4,
    d = t2 + r2 + 0.5;
  return {
    lab: "A bancada",
    d,
    jump: d - 0.4,
    cam(t, L) {
      const x0 = (shwLay(L).bx0 + shwLay(L).bx1) / 2,
        xf = shwSeatX(L, t < t2 ? a : b2),
        k = cEase(t / d);
      return { z: cLerp(1.55, 1.7, k), x: cLerp(x0, xf, 0.35 * k), y: shwHeadY(L) + 4 };
    },
    bg: (X, t, L) => shwBgShow(X, t, L, 1),
    draw: (X, t, L) => shwBench(X, t, L, vazio, (k, tt) => (k == a && tt > 0.5 && tt < t2) || (k == b2 && tt > t2 && tt < d - 0.4)),
    ui(X, t, L) {
      const w = L.land ? L.W * 0.4 : L.W - 40,
        y = L.land ? L.h * 0.74 : L.h * 0.66;
      const h1 = cQuote(X, L, t, 0.5, pair[0], L.land ? L.W * 0.08 : 20, y, w, JG[a].n, "#c9c5ea") || 0;
      if (t > t2) cQuote(X, L, t, t2, pair[1], L.land ? L.W * 0.52 : 20, L.land ? y : y + h1 + 8, w, JG[b2].n, "#ffd24a");
    },
  };
}
// c. a Madame desfila: do fundo da passarela até a frente, com flashes; pose; nome e o look
function shwShMadame(full, line, mad) {
  const walk = full ? 2.6 : 1.7,
    tp = walk + 0.1,
    rd = cRead(line),
    d = tp + (full ? 0.9 : 0.6) + rd + (full ? 0.6 : 0.2),
    lookNm = (() => {
      try {
        const o = mad.o || {};
        return `${OP.ft[1][o.ft | 0]} · ${OP.op[1][o.op | 0]}`.toLowerCase();
      } catch (e) {
        return "";
      }
    })();
  const pos = (t, L) => {
    const P0 = shwLay(L),
      k = cOut(cCl(t / walk)),
      front = L.land ? L.b - (L.b - L.yF) * 0.12 : L.yF + (L.b - L.yF) * 0.62;
    return { x: P0.rx, foot: cLerp(L.yF + 6, front, k), s: cLerp(L.sF * 0.3, L.sF * (L.land ? 0.78 : 0.7), k), fr: t < walk ? 10 + (Math.floor(t * 7) % 8) : 33 };
  };
  return {
    lab: "Madame Lantejoula",
    d,
    jump: d - 0.5,
    init: () => cSfx("swoosh"),
    cam(t, L) {
      const o = pos(t, L),
        k = cEase(t / d);
      return { z: cLerp(1.0, 1.12, k), x: cLerp(L.W / 2, o.x, 0.6), y: cLerp(L.b / 2, o.foot - 36 * o.s, 0.5 * k) };
    },
    bg: (X, t, L) => shwBgShow(X, t, L, 1),
    draw(X, t, L, sh) {
      const o = pos(t, L);
      X.fillStyle = "#00000077";
      X.fillRect(-L.W, -L.b, L.W * 3, L.b * 3);
      cCone(X, o.x, -20, o.foot + 4, 80 * o.s, "#ffe9a8", 0.5);
      cSpr(X, mad, 0, o.fr, o.x, o.foot, o.s, 1, 0, 1);
      if (t > 0.3 && t < tp && Math.random() < 0.16) cPart("flash", 1, R(L.W * 0.05, L.W * 0.95), R(L.yF, L.b));
      if (cAt(sh, "p", t, tp)) {
        CINE.fl = Math.max(CINE.fl, 0.35);
        cSfx("cheer");
        cPart("spark", 18, o.x, o.foot - 40 * o.s, { w: 16 * o.s, h: 24 * o.s });
      }
    },
    ui(X, t, L) {
      const bx = L.land ? L.W * 0.56 : 30,
        bw = L.land ? L.W * 0.4 : L.W - 60,
        by = L.land ? L.h * 0.26 : L.h * 0.07;
      cBand(X, L, t, tp, "Madame Lantejoula", lookNm ? "look da noite: " + lookNm : "a apresentadora", "#ffd24a", bx, by, bw);
      cQuote(X, L, t, tp + (full ? 0.8 : 0.5), line, bx - 20, by + L.fs(L.land ? 54 : 44) + L.fs(24) + 34, bw + 20, null, "#ffd24a");
    },
  };
}
// d. a Madame provoca a bancada (plano a dois: ela no palco, a bancada no canto)
function shwShBanter(pair, k, mad, vazio) {
  const jn = JG[k].n,
    l1 = pair[0].replace("{j}", jn.split(" ")[0] == "Dona" || jn.split(" ")[0] == "Tia" ? jn : jn.split(" ")[0]),
    l2 = pair[1],
    r1 = cRead(l1),
    t2 = 0.4 + r1 + 0.3,
    d = t2 + cRead(l2) + 0.6;
  return {
    lab: "A Madame e a bancada",
    d,
    jump: d - 0.4,
    cam(t, L) {
      const P0 = shwLay(L),
        k2 = cEase(t / d);
      return { z: 1.18, x: cLerp((P0.rx + P0.bx0) / 2, (P0.rx + P0.bx1) / 2, k2 * 0.5), y: cLerp(L.yF + (L.b - L.yF) * 0.1, shwHeadY(L), 0.5) };
    },
    bg: (X, t, L) => shwBgShow(X, t, L, 1),
    draw(X, t, L) {
      const P0 = shwLay(L);
      shwBench(X, t, L, vazio, (kk, tt) => kk == k && tt > t2 && tt < d - 0.4);
      cSpr(X, mad, 2, t < t2 ? 33 : 20, P0.rx + L.W * 0.08, P0.by + 6, P0.js * 1.5, 1, 0, 1);
    },
    ui(X, t, L) {
      const w = L.land ? L.W * 0.42 : L.W - 40,
        y = L.land ? L.h * 0.72 : L.h * 0.68;
      const h1 = cQuote(X, L, t, 0.4, l1, L.land ? L.W * 0.04 : 20, y, w, "Madame Lantejoula", "#ffd24a") || 0;
      if (t > t2) cQuote(X, L, t, t2, l2, L.land ? L.W * 0.54 : 20, L.land ? L.h * 0.06 : y + h1 + 8, w, jn, "#c9c5ea");
    },
  };
}
// e. o convidado especial: a Madame anuncia, ele entra, fala o bordão e senta
function shwShGuest(g, full) {
  const l0 = full ? shwPick("gin", SHW_L.gin) + " " + shwPick("gpro", SHW_L.gpro).replace("{g}", g.n.split(" ")[0]) : shwPick("gpro", SHW_L.gpro).replace("{g}", g.n),
    l1 = full ? g.hi : g.ct[(S.ep || 0) % g.ct.length],
    col = `hsl(${g.h},80%,62%)`,
    t1 = 0.3,
    tp = 1.2,
    t2 = tp + 0.5 + cRead(l0) * 0.6,
    d = t2 + cRead(l1) + 0.7,
    q = { o: g.o, n: g.n, h: g.h };
  return {
    lab: "Convidado especial",
    d,
    jump: d - 0.5,
    init: () => cSfx("swoosh"),
    cam: (t, L) => ({ z: 1 + 0.05 * cEase(t / d), x: L.W / 2, y: L.b / 2 }),
    bg(X, t, L) {
      cBgVoid(X, t, L, `hsl(${g.h},55%,22%)`, L.land ? L.W * 0.3 : L.W / 2, L.b * 0.45, 0);
      cCone(X, L.land ? L.W * 0.3 : L.W / 2, -20, L.b, L.W * 0.3, col, 0.18);
    },
    draw(X, t, L, sh) {
      const x = L.land ? L.W * 0.3 : L.W * 0.5,
        foot = L.land ? L.b - L.h * 0.08 : L.h * 0.6,
        k = cOut(cCl((t - t1) / 0.7)),
        s = L.sF * (L.land ? 0.82 : 0.7);
      cSpr(X, q, 0, t < tp ? 10 + (Math.floor(t * 7) % 8) : 30 + (g.h % 5), cLerp(x - L.W * 0.12, x, k), foot, s, k, 0, 1, t < tp - 0.3 ? 0.7 : 0);
      if (cAt(sh, "p", t, tp)) {
        CINE.fl = Math.max(CINE.fl, 0.3);
        cPart("spark", 14, x, foot - 40 * s, { w: 16 * s, h: 20 * s });
      }
    },
    ui(X, t, L) {
      const bx = L.land ? L.W * 0.56 : 30,
        bw = L.land ? L.W * 0.4 : L.W - 60,
        by = L.land ? L.h * 0.12 : L.h * 0.09;
      cChip(X, L, `${g.e} CONVIDADO ESPECIAL`, col);
      cQuote(X, L, t, 0.3, l0, bx - 20, by, bw + 20, "Madame Lantejoula", "#ffd24a");
      const by2 = L.land ? by + L.h * 0.2 : L.h * 0.64;
      cBand(X, L, t, tp, g.n, g.a, col, bx, by2, bw);
      if (t > t2) cQuote(X, L, t, t2, l1, bx - 20, by2 + L.fs(L.land ? 54 : 44) + L.fs(24) + 30, bw + 20, null, col);
    },
  };
}
// a abertura inteira. full: 1º episódio e final; curta e variada nos outros
// 4.5: o começo do episódio é só o título; o palco, a bancada e o convidado abrem a passarela
// (shwMainShots), depois das provas.
function shwOpenShots(full) {
  const e = ce();
  return [shTitle(e.f ? "A GRANDE FINAL" : `EPISÓDIO ${S.ep + 1}`, e.f ? "Só uma sai coroada." : `${e.t} · ${e.tag || ""}`, "Que comece o episódio", shwId().a)];
}
function shwMainShots(full) {
  shwGuestSync();
  const g = shwG(),
    seat = S.gst ? S.gst.seat : 3,
    mad = shwMad(S.ep),
    dir = S.ep % 2 ? -1 : 1,
    vazio = { 0: 1 },
    chat = shwPick("chat", SHW_L.chat),
    inL = shwPick("in", SHW_L.in),
    out = [];
  if (g) vazio[seat] = "g";
  // curta: OU o plano geral OU a conversa da bancada (alterna), nunca os dois
  if (full || S.ep % 2 == 1) out.push(shwShWide(full, vazio, dir));
  if (full || S.ep % 2 == 0) out.push(shwShChat(full, vazio, chat));
  // a passarela começa: palco, bancada (cadeira da Madame vazia), convidado e o desfile dela
  if (g) out.push(shwShGuest(g, full));
  return out.concat(shwMadWalk(full));
}

// c2. 4.3 · entrada breve da Madame na abertura: ela já está na marca, acena e fala (o desfile ficou para depois do Maxi)
function shwShMadIn(full, line, mad) {
  const t1 = 0.6,
    d = t1 + 0.3 + cRead(line) + (full ? 0.4 : 0.1);
  return {
    lab: "Madame Lantejoula",
    d,
    jump: d - 0.5,
    init: () => cSfx("cheer"),
    cam: (t, L) => ({ z: 1.12, x: cLerp(L.W / 2, shwLay(L).rx, 0.6), y: cLerp(L.b / 2, L.yF + (L.b - L.yF) * 0.2, 0.4) }),
    bg: (X, t, L) => shwBgShow(X, t, L, 1),
    draw(X, t, L, sh) {
      const P0 = shwLay(L),
        foot = L.land ? L.b - (L.b - L.yF) * 0.2 : L.yF + (L.b - L.yF) * 0.55,
        s = L.sF * (L.land ? 0.72 : 0.64),
        k = cOut(cCl(t / t1));
      X.fillStyle = "#00000066";
      X.fillRect(-L.W, -L.b, L.W * 3, L.b * 3);
      cCone(X, P0.rx, -20, foot + 4, 70 * s, "#ffe9a8", 0.45 * k);
      cSpr(X, mad, t < t1 ? 1 : 0, t < t1 ? 10 + (Math.floor(t * 8) % 8) : 3, cLerp(P0.rx + L.W * 0.1, P0.rx, k), foot, s, 1, 0, 1);
      if (cAt(sh, "p", t, t1)) cPart("spark", 10, P0.rx, foot - 40 * s, { w: 14 * s, h: 20 * s });
    },
    ui(X, t, L) {
      const bx = L.land ? L.W * 0.56 : 30,
        bw = L.land ? L.W * 0.4 : L.W - 60,
        by = L.land ? L.h * 0.26 : L.h * 0.07;
      cBand(X, L, t, 0.2, "Madame Lantejoula", "a apresentadora", "#ffd24a", bx, by, bw);
      cQuote(X, L, t, t1 + 0.2, line, bx - 20, by + L.fs(L.land ? 54 : 44) + L.fs(24) + 34, bw + 20, null, "#ffd24a");
    },
  };
}

// ================= 5b. 4.3 · A PASSARELA DA MADAME (depois do Maxi Challenge) =================
// Um momento de TV do episódio, com produção própria: as luzes acendem uma a uma, ela desfila em plano
// geral com a câmera fixa, gira e posa em plano médio, um close no detalhe do look (episódio completo)
// e o corte para a reação da bancada. Só planos planejados: cada plano tem UM enquadramento ou UM
// movimento lento, nunca zoom repetido.
const SHW_MW = {
  mad: ["Aprendam, queridas.", "Isso se chama postura.", "Não é roupa. É declaração.", "A passarela é minha casa. Vocês são visitas.", "Vesti o tema. E a eternidade.", "Respirem. Eu sei que é muito.", "Anotem o caimento.", "Brilho não se pede. Se usa."],
  re: [
    "Madame, assim fica difícil julgar as meninas.",
    "Eu quero esse {p} para mim.",
    "Isso não é um look. É uma ameaça.",
    "A Madame veio competir hoje?",
    "Anotem: é assim que se desfila.",
    "Fiquei sem palavras. E eu sempre tenho palavras.",
    "Esse {p}... alguém segura a minha peruca.",
    "O caimento está perfeito. Odeio admitir.",
  ],
};
// onde ela termina o desfile (frente da passarela)
const shwMwEnd = (L) => ({ x: shwLay(L).rx, foot: L.land ? L.b - (L.b - L.yF) * 0.12 : L.yF + (L.b - L.yF) * 0.62, s: L.sF * (L.land ? 0.78 : 0.7) });
// as luzes da produção: 3 refletores que acendem um a um (cor da identidade da temporada)
function shwMwLights(X, L, t, t0, x, foot, s, col) {
  [-1, 1, 0].forEach((k, n) => {
    const a = cCl((t - t0 - n * 0.35) / 0.25);
    if (a > 0) cCone(X, x + k * 46 * s, -30, foot + 4, (k ? 40 : 76) * s, n == 2 ? "#ffe9a8" : col, (n == 2 ? 0.5 : 0.28) * a);
  });
}
function shwMwPiece(o) {
  try {
    if (o.ac | 0) return OP.ac[1][o.ac | 0].toLowerCase();
    if ((o.op | 0) > 0) return OP.op[1][o.op | 0].toLowerCase();
    return OP.ft[1][o.ft | 0].toLowerCase();
  } catch (e) {
    return "look";
  }
}
function shwMadWalk(full) {
  shwGuestSync();
  const mad = shwMad(S.ep),
    o = mad.o || {},
    id = shwId(),
    nm = o.mnm || "",
    mline = shwPick("mw", SHW_MW.mad),
    seated = [1, 2, 3],
    jk = seated[(S.ep + (S.sn | 0)) % 3],
    rline = shwPick("mwr", SHW_MW.re).replace("{p}", shwMwPiece(o)),
    walk = full ? 2.8 : 2.2,
    vazio = { 0: 1 },
    out = [];
  const dark = (X, L, a) => {
    X.fillStyle = `rgba(0,0,0,${a})`;
    X.fillRect(-L.W, -L.b, L.W * 3, L.b * 3);
  };
  // 1. as luzes: estúdio no escuro, ela em contraluz no fundo da passarela
  out.push({
    lab: "A passarela da Madame",
    d: 1.9,
    jump: 1.4,
    init: () => cSfx("roll"),
    cam: (t, L) => ({ z: 1.0, x: L.W / 2, y: L.b / 2 }),
    bg: (X, t, L) => shwBgShow(X, t, L, 1),
    draw(X, t, L) {
      const P0 = shwLay(L),
        foot = L.yF + 6,
        s = L.sF * 0.3;
      dark(X, L, 0.72 - 0.25 * cCl((t - 0.4) / 1.2));
      shwMwLights(X, L, t, 0.3, P0.rx, foot, s * 2.2, id.a);
      cSpr(X, mad, 0, 0, P0.rx, foot, s, 1, 0, 0, 1 - cCl((t - 1.2) / 0.6));
    },
    ui(X, t, L) {
      cChip(X, L, "✦ A PASSARELA DA MADAME", "#ffd24a");
    },
  });
  // 2. o desfile: plano geral fixo, ela vem do fundo até a frente; flashes da plateia
  out.push({
    lab: "O desfile",
    d: walk + 0.4,
    jump: walk,
    init: () => cSfx("swoosh"),
    cam: (t, L) => ({ z: cLerp(1.0, 1.08, cEase(t / (walk + 0.4))), x: cLerp(L.W / 2, shwLay(L).rx, 0.55), y: L.b / 2 }),
    bg: (X, t, L) => shwBgShow(X, t, L, 1),
    draw(X, t, L) {
      const E = shwMwEnd(L),
        k = cOut(cCl(t / walk)),
        foot = cLerp(L.yF + 6, E.foot, k),
        s = cLerp(L.sF * 0.3, E.s, k);
      dark(X, L, 0.45);
      shwMwLights(X, L, 9, 0, E.x, foot, s, id.a);
      cSpr(X, mad, 0, t < walk ? 10 + (Math.floor(t * 7) % 8) : 31, E.x, foot, s, 1, 0, 1);
      if (t > 0.3 && t < walk && Math.random() < 0.18) cPart("flash", 1, R(L.W * 0.05, L.W * 0.95), R(L.yF, L.b));
      shwCrowd(X, t, L);
    },
    ui(X, t, L) {
      const bx = L.land ? L.W * 0.56 : 30,
        bw = L.land ? L.W * 0.4 : L.W - 60,
        by = L.land ? L.h * 0.2 : L.h * 0.07;
      cBand(X, L, t, 0.8, "Madame Lantejoula", nm ? "look da noite: " + nm : "a apresentadora", "#ffd24a", bx, by, bw);
    },
  });
  // 3. o giro e as poses: plano médio fixo; perfil → costas → frente, duas poses com flash
  const tg = 0.9,
    tp2 = tg + 1.1,
    d3 = tp2 + 0.6 + cRead(mline);
  out.push({
    lab: "A pose",
    d: d3,
    jump: d3 - 0.5,
    cam: (t, L) => {
      const E = shwMwEnd(L);
      return { z: 1.55, x: E.x, y: E.foot - 34 * E.s };
    },
    bg: (X, t, L) => shwBgShow(X, t, L, 1),
    draw(X, t, L, sh) {
      const E = shwMwEnd(L),
        dir = t < tg * 0.45 ? 1 : t < tg ? 3 : 0,
        fr = t < tg ? 0 : t < tp2 ? 33 : 30;
      dark(X, L, 0.5);
      cCone(X, E.x, -30, E.foot + 4, 70 * E.s, "#ffe9a8", 0.5);
      cSpr(X, mad, dir, fr, E.x, E.foot, E.s, 1, 0, 1);
      [["a", tg], ["b", tp2]].forEach(([k, t0]) => {
        if (cAt(sh, k, t, t0)) {
          CINE.fl = Math.max(CINE.fl, 0.4);
          cSfx(k == "a" ? "cheer" : "flash");
          cPart("spark", 14, E.x, E.foot - 40 * E.s, { w: 16 * E.s, h: 24 * E.s });
        }
      });
    },
    ui(X, t, L) {
      const bx = L.land ? L.W * 0.58 : 24,
        w = L.land ? L.W * 0.36 : L.W - 48,
        y = L.land ? L.h * 0.3 : L.h * 0.7;
      cQuote(X, L, t, tp2 + 0.2, mline, bx, y, w, "Madame Lantejoula", "#ffd24a");
    },
  });
  // 4. o detalhe (episódio completo): close lento no busto e no adereço
  if (full)
    out.push({
      lab: "O detalhe",
      d: 1.8,
      jump: 1.2,
      cam: (t, L) => {
        const E = shwMwEnd(L);
        return { z: 2.5, x: E.x, y: E.foot - cLerp(36, 46, cEase(t / 1.8)) * E.s };
      },
      bg: (X, t, L) => shwBgShow(X, t, L, 1),
      draw(X, t, L) {
        const E = shwMwEnd(L);
        dark(X, L, 0.55);
        cCone(X, E.x, -30, E.foot + 4, 70 * E.s, "#ffe9a8", 0.45);
        cSpr(X, mad, 0, 30, E.x, E.foot, E.s, 1, 0, 0);
        if (Math.random() < 0.12) cPart("spark", 1, E.x + R(-10, 10) * E.s, E.foot - R(30, 58) * E.s, { w: 2, h: 2 });
      },
      ui() {},
    });
  // 5. a reação da bancada
  const d5 = 0.4 + cRead(rline) + 0.5;
  out.push({
    lab: "A bancada reage",
    d: d5,
    jump: d5 - 0.4,
    cam(t, L) {
      const P0 = shwLay(L);
      return { z: 1.6, x: cLerp((P0.bx0 + P0.bx1) / 2, shwSeatX(L, jk), 0.3), y: shwHeadY(L) + 4 };
    },
    bg: (X, t, L) => shwBgShow(X, t, L, 1),
    draw: (X, t, L) => shwBench(X, t, L, vazio, (k, tt) => k == jk && tt > 0.4 && tt < d5 - 0.3),
    ui(X, t, L) {
      const w = L.land ? L.W * 0.42 : L.W - 40,
        y = L.land ? L.h * 0.72 : L.h * 0.66;
      cQuote(X, L, t, 0.4, rline, L.land ? L.W * 0.08 : 20, y, w, JG[jk].n, "#c9c5ea");
    },
  });
  return out;
}
// encaixe (4.5): abre a passarela, depois de todas as provas e do camarim, logo antes do desfile das
// queens e do julgamento. É a primeira aparição da Madame no episódio.
{
  const lk43 = runway;
  runway = function (perf) {
    const self = this,
      args = arguments;
    try {
      if (typeof CFG != "undefined" && CFG.cine && S && S.qs && !S.spec && S.mwk !== S.ep + "|" + S.sn && !CINE.on) {
        S.mwk = S.ep + "|" + S.sn;
        shwCut();
        cinePlay(shwMainShots(!!ce().f || S.ep == 0), "A passarela da Madame", () => {
          shwCut();
          lk43.apply(self, args);
        });
        return;
      }
    } catch (e) {
      console.error("[show] passarela da Madame", e);
    }
    return lk43.apply(this, arguments);
  };
}

// ================= 6. PROMO DA TEMPORADA =================
// Estúdio fotográfico: fundo infinito na cor da queen, dois softboxes, flash. Uma cartela por queen
// (nome, epíteto e o look), enquadramentos que se alternam, e a montagem final do elenco.
const SHW_EPI = {
  debochada: ["A rainha do deboche", "Língua afiada, salto mais ainda"],
  caótica: ["Caos com cílios", "Imprevisível por natureza"],
  dramática: ["Drama em alta-costura", "Cada passo, uma cena"],
  vaidosa: ["Nascida para o flash", "Brilho sem desconto"],
  misteriosa: ["Sombra e lantejoula", "Ninguém sabe o próximo passo"],
  festeira: ["A festa tem dona", "Energia que não acaba"],
  raiz: ["Coragem feita à mão", "Do interior para a coroa"],
  doce: ["Doçura com estratégia", "Um sorriso que engana"],
};
const SHW_SK = { hum: "humor de navalha", cos: "agulha de ouro", dan: "pés de fogo", atu: "atriz até o último cílio", pas: "dona da passarela", lip: "boca de ouro no lip sync" };
function shwEpi(i, k) {
  const b = (typeof bio == "function" && bio(i)) || {},
    L = SHW_EPI[b.temp] || SHW_EPI.doce,
    top = typeof cTop == "function" ? cTop(i) : "pas";
  return { e: L[(k + hsh(Q[i].n)) % L.length], s: SHW_SK[top] || "talento puro" };
}
function shwBgStudio(X, t, L, c1, c2, cx) {
  const { W, b, yF } = L,
    g = X.createRadialGradient(cx, yF * 0.8, 10, cx, yF * 0.8, Math.max(W, b) * 0.75);
  g.addColorStop(0, c1);
  g.addColorStop(1, c2);
  X.fillStyle = g;
  X.fillRect(-W, -b, W * 3, b * 3);
  // curva do fundo infinito
  const f = X.createLinearGradient(0, yF - 20, 0, b);
  f.addColorStop(0, "#00000000");
  f.addColorStop(1, "#00000066");
  X.fillStyle = f;
  X.fillRect(-W, yF - 20, W * 3, b * 2);
  // softboxes nas laterais
  [W * 0.04, W * 0.96].forEach((x, k) => {
    X.fillStyle = "#1a1424";
    X.fillRect(x - 2, yF * 0.35, 4, b);
    X.fillStyle = "#fffdf4";
    X.globalAlpha = 0.85;
    X.fillRect(x - W * 0.035, yF * 0.12, W * 0.07, yF * 0.3);
    X.globalAlpha = 0.12;
    X.fillRect(x - W * 0.1, yF * 0.02, W * 0.2, yF * 0.5);
    X.globalAlpha = 1;
  });
}
// ---- 4.5: promo temática ----
// sprite com o figurino da promo (o2), sombra e reflexo no piso
function shwSprO(X, i, fr, x, foot, s, o2, refl, a) {
  const q = cQ(i);
  if (!q) return;
  const c = sprC(q, 0, fr || 0, o2 || null),
    w = 32 * s,
    h = 64 * s;
  X.save();
  X.globalAlpha = a == null ? 1 : a;
  X.translate(Math.round(x), Math.round(foot));
  cShadowPx(X, 0, 11 * s, s);
  X.drawImage(c, 0, 0, 32, 64, -w / 2, -h, w, h);
  if (refl) {
    X.globalAlpha *= 0.16;
    X.scale(1, -1);
    X.drawImage(c, 0, 0, 32, 64, -w / 2, -h, w, h);
  }
  X.restore();
}
// semente estável para as partículas do cenário
const shwRnd = (n) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
// cenário de cada tema: fundo, motivo animado e piso brilhante
function shwPromoBg(X, t, L, id, cx) {
  const { W, b, yF } = L,
    H = b,
    A = id.a,
    B = id.b;
  const g = X.createRadialGradient(cx, yF * 0.7, 10, cx, yF * 0.7, Math.max(W, H) * 0.8);
  g.addColorStop(0, A + "55");
  g.addColorStop(0.45, B);
  g.addColorStop(1, "#000000");
  X.fillStyle = g;
  X.fillRect(-W, -H, W * 3, H * 3);
  X.save();
  const fx = id.fx;
  if (fx == "stars") {
    for (let k = 0; k < 90; k++) {
      const x = shwRnd(k) * W,
        y = shwRnd(k + 99) * yF,
        tw = 0.4 + 0.6 * Math.abs(Math.sin(t * 2 + k)),
        r = 0.6 + shwRnd(k + 7) * 1.8;
      X.globalAlpha = tw;
      X.fillStyle = k % 7 ? "#ffffff" : A;
      X.fillRect(x, y, r, r);
    }
    X.globalAlpha = 0.35;
    X.fillStyle = A;
    X.beginPath();
    X.arc(W * 0.8, yF * 0.25, Math.min(W, H) * 0.09, 0, Math.PI * 2);
    X.fill();
    X.globalAlpha = 0.18;
    X.strokeStyle = "#ffffff";
    X.lineWidth = 3;
    X.beginPath();
    X.ellipse(W * 0.8, yF * 0.25, Math.min(W, H) * 0.16, Math.min(W, H) * 0.035, -0.3, 0, Math.PI * 2);
    X.stroke();
  } else if (fx == "gold") {
    X.translate(cx, -H * 0.1);
    for (let k = 0; k < 18; k++) {
      X.rotate(Math.PI / 9 + 0);
      X.globalAlpha = 0.1 + (k % 2) * 0.06;
      X.fillStyle = A;
      X.beginPath();
      X.moveTo(0, 0);
      X.lineTo(-W * 0.06, H * 1.6);
      X.lineTo(W * 0.06, H * 1.6);
      X.fill();
    }
  } else if (fx == "comic") {
    X.translate(cx, yF * 0.45);
    X.rotate(t * 0.05);
    for (let k = 0; k < 16; k++) {
      X.rotate((Math.PI * 2) / 16);
      X.globalAlpha = 0.22;
      X.fillStyle = k % 2 ? A : "#ffd24a";
      X.beginPath();
      X.moveTo(0, 0);
      X.lineTo(-W * 0.12, W * 1.2);
      X.lineTo(W * 0.12, W * 1.2);
      X.fill();
    }
  } else if (fx == "noir") {
    // listras de luz de persiana e granulação de filme
    X.globalAlpha = 0.1;
    X.fillStyle = "#ffffff";
    for (let k = 0; k < 9; k++) X.fillRect(-W * 0.2 + k * W * 0.16 + Math.sin(t) * 4, 0, W * 0.05, yF);
    X.globalAlpha = 0.07;
    for (let k = 0; k < 60; k++) X.fillRect(shwRnd(k + Math.floor(t * 12)) * W, shwRnd(k * 3 + Math.floor(t * 12)) * H, 1.5, 1.5);
  } else if (fx == "disco") {
    const bx = cx,
      by = yF * 0.12,
      r = Math.min(W, H) * 0.06;
    X.globalAlpha = 1;
    X.fillStyle = "#c0c0d0";
    X.beginPath();
    X.arc(bx, by, r, 0, Math.PI * 2);
    X.fill();
    X.fillStyle = "#ffffff";
    for (let k = 0; k < 14; k++) X.fillRect(bx - r + shwRnd(k) * r * 1.6, by - r * 0.7 + shwRnd(k + 5) * r * 1.4, 3, 3);
    for (let k = 0; k < 26; k++) {
      const a = k * 0.7 + t * 0.8,
        x = cx + Math.cos(a) * W * (0.15 + shwRnd(k) * 0.4),
        y = yF * (0.2 + shwRnd(k + 3) * 0.75);
      X.globalAlpha = 0.5;
      X.fillStyle = ["#ffd24a", "#ff2bd6", "#4a8cff", "#ffffff"][k % 4];
      X.fillRect(x, y, 4, 4);
    }
  } else if (fx == "split") {
    const gl = X.createLinearGradient(0, 0, W, 0);
    gl.addColorStop(0, "#fff6e080");
    gl.addColorStop(0.48, "#fff6e010");
    gl.addColorStop(0.52, "#ff1a3a10");
    gl.addColorStop(1, "#ff1a3a90");
    X.fillStyle = gl;
    X.fillRect(0, 0, W, H);
    for (let k = 0; k < 20; k++) {
      X.globalAlpha = 0.5;
      X.fillStyle = "#ffffff";
      X.fillRect(shwRnd(k) * W * 0.45, (shwRnd(k + 9) * yF + t * 20) % yF, 3, 2);
      X.fillStyle = "#ff7a00";
      X.fillRect(W * 0.55 + shwRnd(k + 2) * W * 0.45, yF - ((shwRnd(k + 4) * yF + t * 30) % yF), 2, 3);
    }
  } else if (fx == "tent") {
    const n = 12;
    for (let k = 0; k < n; k++) {
      X.globalAlpha = 0.28;
      X.fillStyle = k % 2 ? "#e0103a" : "#fff4e0";
      X.beginPath();
      X.moveTo(cx, -H * 0.05);
      X.lineTo(((k - 0.5) / n) * W * 1.6 - W * 0.3, yF);
      X.lineTo(((k + 0.5) / n) * W * 1.6 - W * 0.3, yF);
      X.fill();
    }
  } else if (fx == "sea") {
    for (let k = 0; k < 30; k++) {
      const x = shwRnd(k) * W + Math.sin(t * 2 + k) * 6,
        y = yF - ((shwRnd(k + 50) * yF + t * (25 + (k % 5) * 8)) % yF),
        r = 2 + shwRnd(k + 2) * 5;
      X.globalAlpha = 0.35;
      X.strokeStyle = "#bff8ff";
      X.lineWidth = 1.2;
      X.beginPath();
      X.arc(x, y, r, 0, Math.PI * 2);
      X.stroke();
    }
    X.globalAlpha = 0.08;
    X.fillStyle = "#bff8ff";
    for (let k = 0; k < 6; k++) X.fillRect(k * W * 0.2 + Math.sin(t + k) * 20, 0, W * 0.04, yF);
  } else if (fx == "grid") {
    X.globalAlpha = 0.9;
    const sg = X.createLinearGradient(0, yF * 0.15, 0, yF * 0.7);
    sg.addColorStop(0, "#ffd24a");
    sg.addColorStop(1, "#ff2bd6");
    X.fillStyle = sg;
    X.beginPath();
    X.arc(cx, yF * 0.62, Math.min(W, H) * 0.2, Math.PI, 0);
    X.fill();
    X.fillStyle = B;
    for (let k = 0; k < 5; k++) X.fillRect(cx - W * 0.25, yF * 0.5 + k * yF * 0.03, W * 0.5, 2 + k);
    X.strokeStyle = A;
    X.globalAlpha = 0.5;
    X.lineWidth = 1.5;
    for (let k = -10; k <= 10; k++) {
      X.beginPath();
      X.moveTo(cx + k * W * 0.02, yF * 0.62);
      X.lineTo(cx + k * W * 0.16, H);
      X.stroke();
    }
    for (let k = 0; k < 8; k++) {
      const y = yF * 0.62 + (H - yF * 0.62) * ((k + ((t * 0.6) % 1)) / 8) ** 2;
      X.beginPath();
      X.moveTo(-W, y);
      X.lineTo(W * 2, y);
      X.stroke();
    }
  } else if (fx == "petals" || fx == "confetti") {
    const C = fx == "petals" ? ["#ff9bd0", "#ffffff", "#ffd24a"] : ["#ff2bd6", "#ffd24a", "#3ddc97", "#4a8cff", "#ff7a00"];
    for (let k = 0; k < 60; k++) {
      const x = shwRnd(k) * W + Math.sin(t * 1.5 + k) * 12,
        y = (shwRnd(k + 30) * H + t * (30 + (k % 4) * 10)) % H,
        cz = Math.max(1, L.h / 260);
      X.globalAlpha = 0.85;
      X.fillStyle = C[k % C.length];
      X.save();
      X.translate(x, y);
      X.rotate(t * 2 + k);
      if (fx == "petals") {
        X.beginPath();
        X.ellipse(0, 0, 3 * cz, 1.6 * cz, 0, 0, Math.PI * 2);
        X.fill();
      } else X.fillRect(-2.5 * cz, -1.2 * cz, 5 * cz, 2.4 * cz);
      X.restore();
    }
    if (fx == "petals") {
      X.globalAlpha = 0.35;
      X.strokeStyle = "#1f7a43";
      X.lineWidth = 3;
      [0, W].forEach((x0) => {
        X.beginPath();
        X.moveTo(x0, 0);
        X.bezierCurveTo(x0 + (x0 ? -1 : 1) * W * 0.12, yF * 0.3, x0 + (x0 ? -1 : 1) * W * 0.02, yF * 0.6, x0 + (x0 ? -1 : 1) * W * 0.1, yF);
        X.stroke();
      });
    }
  } else if (fx == "smoke") {
    for (let k = 0; k < 10; k++) {
      const x = ((shwRnd(k) * W + t * 12 * (k % 2 ? 1 : -1)) % (W * 1.2)) - W * 0.1,
        y = yF * (0.5 + shwRnd(k + 3) * 0.5),
        r = W * (0.08 + shwRnd(k + 6) * 0.1);
      const sg = X.createRadialGradient(x, y, 0, x, y, r);
      sg.addColorStop(0, "#ffffff22");
      sg.addColorStop(1, "#ffffff00");
      X.globalAlpha = 1;
      X.fillStyle = sg;
      X.fillRect(x - r, y - r, r * 2, r * 2);
    }
  }
  X.restore();
  // piso: faixa brilhante e luz no centro
  const f = X.createLinearGradient(0, yF - 10, 0, H);
  f.addColorStop(0, "#00000000");
  f.addColorStop(1, "#000000aa");
  X.fillStyle = f;
  X.fillRect(-W, yF - 10, W * 3, H);
  cCone(X, cx, -10, H, W * 0.22, A, 0.16);
}
const shwLookTxt = (o) => {
  try {
    return [OP.ft[1][o.ft | 0], OP.op[1][o.op | 0], (o.ac | 0) ? OP.ac[1][o.ac | 0] : ""].filter(Boolean).join(" · ").toLowerCase();
  } catch (e) {
    return "";
  }
};
// ---- 4.5: ambientes da promo (cada queen num cenário diferente, na paleta do tema) ----
const SHW_SETS = ["arco", "escada", "pedestal", "cortina", "moldura", "leque"];
// quanto o cenário levanta o pé da queen (pedestal e escada), em px de sprite
const shwSetLift = (k) => (k == "pedestal" ? 9 : k == "escada" ? 12 : 0);
// fundo do cenário (atrás da queen)
function shwSetBack(X, t, L, id, kind, x, foot, s) {
  const A = id.a,
    gold = "#ffd24a",
    dark = id.b;
  X.save();
  if (kind == "arco") {
    // arco de lâmpadas atrás dela
    const r = 40 * s,
      cy = foot - 30 * s;
    X.strokeStyle = A + "66";
    X.lineWidth = 10 * s;
    X.beginPath();
    X.arc(x, cy, r, Math.PI, 0);
    X.lineTo(x + r, foot);
    X.moveTo(x - r, foot);
    X.lineTo(x - r, cy);
    X.stroke();
    for (let k = 0; k <= 24; k++) {
      const a = Math.PI + (k / 24) * Math.PI,
        on = (Math.floor(t * 6) + k) % 3 != 0;
      X.fillStyle = on ? "#fff4c8" : gold + "88";
      X.beginPath();
      X.arc(x + Math.cos(a) * r, cy + Math.sin(a) * r, 1.6 * s, 0, Math.PI * 2);
      X.fill();
    }
    for (let k = 0; k < 6; k++) {
      [-1, 1].forEach((d) => {
        X.fillStyle = (Math.floor(t * 6) + k) % 2 ? "#fff4c8" : gold + "88";
        X.beginPath();
        X.arc(x + d * r, cy + k * ((foot - cy) / 6), 1.6 * s, 0, Math.PI * 2);
        X.fill();
      });
    }
  } else if (kind == "escada") {
    // escadaria iluminada subindo para o fundo
    for (let k = 5; k >= 0; k--) {
      const w = (44 + k * 10) * s,
        y = foot + 12 * s - k * 0; // degraus à frente
      X.fillStyle = k % 2 ? dark : "#1a1024";
      X.fillRect(x - w / 2, foot + (k * 4 - 0) * s, w, 4 * s);
      X.fillStyle = A + "aa";
      X.fillRect(x - w / 2, foot + k * 4 * s, w, Math.max(1, 0.8 * s));
    }
    // corrimãos com luz
    [-1, 1].forEach((d) => {
      X.strokeStyle = gold + "aa";
      X.lineWidth = 1.5 * s;
      X.beginPath();
      X.moveTo(x + d * 24 * s, foot - 18 * s);
      X.lineTo(x + d * 50 * s, foot + 24 * s);
      X.stroke();
    });
  } else if (kind == "pedestal") {
    [-1, 1].forEach((d) => cCone(X, x + d * L.W * 0.25, -10, foot, 30 * s, A, 0.22));
  } else if (kind == "cortina") {
    // cortinas de veludo drapeadas, presas por cordão dourado (abertas em "ampulheta")
    const top = -L.h * 0.1,
      cy = foot - 38 * s;
    [-1, 1].forEach((d) => {
      const xo = x + d * 110 * s,
        xi = x + d * 30 * s,
        xc = x + d * 74 * s,
        xb = x + d * 50 * s;
      const g = X.createLinearGradient(x + d * 30 * s, 0, xo, 0);
      for (let k = 0; k <= 8; k++) g.addColorStop(k / 8, k % 2 ? "#3a0718" : "#9a1a3c");
      X.fillStyle = g;
      X.beginPath();
      X.moveTo(xo, top);
      X.lineTo(xi, top);
      X.quadraticCurveTo(xi + d * 6 * s, cy - 30 * s, xc, cy);
      X.quadraticCurveTo(xc - d * 6 * s, cy + 18 * s, xb, foot + 4 * s);
      X.lineTo(xo, foot + 4 * s);
      X.closePath();
      X.fill();
      X.fillStyle = gold;
      X.beginPath();
      X.ellipse(xc + d * 6 * s, cy, 7 * s, 3 * s, 0, 0, Math.PI * 2);
      X.fill();
      X.fillRect(xc + d * 8 * s - 1 * s, cy, 2 * s, 12 * s);
    });
    // bambinela com franja dourada
    const vx0 = x - 112 * s,
      vw = 224 * s,
      vy = top + L.h * 0.1 + 6 * s;
    X.fillStyle = "#6e1030";
    X.fillRect(vx0, top, vw, vy - top);
    X.fillStyle = gold;
    for (let k = 0; k < 14; k++) {
      X.beginPath();
      X.arc(vx0 + (k + 0.5) * (vw / 14), vy, vw / 28, 0, Math.PI);
      X.fill();
    }
  } else if (kind == "moldura") {
    // moldura dourada gigante, ela "sai" do quadro
    const w = 56 * s,
      h = 74 * s,
      y0 = foot - 70 * s;
    // fundo de veludo com luz no centro (fica pixelado pelo pixbg8)
    const vg = X.createRadialGradient(x, y0 + h * 0.4, 2, x, y0 + h * 0.45, h * 0.7);
    vg.addColorStop(0, A + "88");
    vg.addColorStop(0.35, dark);
    vg.addColorStop(1, "#000000");
    X.fillStyle = vg;
    X.fillRect(x - w / 2, y0, w, h);
    X.strokeStyle = "#ffffff22";
    X.lineWidth = 1 * s;
    X.strokeRect(x - w / 2 + 6 * s, y0 + 6 * s, w - 12 * s, h - 12 * s);
    X.strokeStyle = gold;
    X.lineWidth = 5 * s;
    X.strokeRect(x - w / 2, y0, w, h);
    X.strokeStyle = "#a8801a";
    X.lineWidth = 1.5 * s;
    X.strokeRect(x - w / 2 + 4 * s, y0 + 4 * s, w - 8 * s, h - 8 * s);
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => {
      X.fillStyle = gold;
      X.beginPath();
      X.arc(x + (a * w) / 2, y0 + (b > 0 ? h : 0), 4 * s, 0, Math.PI * 2);
      X.fill();
    });
  } else if (kind == "leque") {
    // leque de plumas gigante atrás dela
    const cy = foot - 26 * s;
    for (let k = 0; k < 11; k++) {
      const a = Math.PI + 0.15 + (k / 10) * (Math.PI - 0.3) + Math.sin(t * 1.5) * 0.02;
      X.save();
      X.translate(x, cy);
      X.rotate(a + Math.PI / 2);
      X.fillStyle = k % 2 ? A + "cc" : "#ffffffaa";
      X.beginPath();
      X.ellipse(0, -30 * s, 6 * s, 26 * s, 0, 0, Math.PI * 2);
      X.fill();
      X.restore();
    }
  }
  X.restore();
}
// frente do cenário (pedestal/degrau sob os pés)
function shwSetFront(X, t, L, id, kind, x, foot, s) {
  if (kind == "pedestal") {
    const w = 30 * s,
      h = 9 * s;
    X.fillStyle = "#1a1024";
    X.fillRect(x - w / 2, foot, w, h);
    X.fillStyle = id.a;
    X.fillRect(x - w / 2, foot, w, Math.max(1, s));
    X.fillStyle = "#ffd24a";
    X.fillRect(x - w / 2, foot + h - Math.max(1, s), w, Math.max(1, s));
    X.fillStyle = "#ffffff22";
    X.fillRect(x - w / 2 + 2 * s, foot + 2 * s, 3 * s, h - 4 * s);
  } else if (kind == "escada") {
    const w = 40 * s;
    X.fillStyle = "#241634";
    X.fillRect(x - w / 2, foot, w, 12 * s);
    X.fillStyle = id.a;
    X.fillRect(x - w / 2, foot, w, Math.max(1, s));
  }
}
// brilhos que piscam em volta da figura (glamour)
function shwSparkle(X, t, x, foot, s, col) {
  for (let k = 0; k < 7; k++) {
    const a = k * 0.9 + t * 0.7,
      rr = (18 + (k % 3) * 8) * s,
      px = x + Math.cos(a) * rr,
      py = foot - 34 * s + Math.sin(a * 1.3) * rr * 0.8,
      z = Math.max(0, Math.sin(t * 4 + k * 1.7)) * 2.2 * s;
    if (z <= 0.2) continue;
    X.fillStyle = k % 2 ? "#ffffff" : col;
    X.beginPath();
    X.moveTo(px, py - z * 2);
    X.lineTo(px + z * 0.5, py);
    X.lineTo(px, py + z * 2);
    X.lineTo(px - z * 0.5, py);
    X.fill();
    X.fillRect(px - z * 2, py - z * 0.25, z * 4, z * 0.5);
  }
}

// ---- 4.5: como funciona (antes das entradas), apresentado pela Tina Claquete ----
const SHW_RULES = [
  ["COMO FUNCIONA", "Toda semana tem ⚡ Mini Challenge, 🎬 Maxi Challenge e 👠 passarela. Ensaie, faça amizades e cuide da energia na Werk Room."],
  ["O JULGAMENTO", "Depois das provas, a Madame Lantejoula e a bancada escolhem a vencedora e as duas piores. As duas piores fazem o 💄 Lip Sync de Sobrevivência."],
  ["APAGA A LUZ", "Quem perde o lip sync deixa a competição. A última de pé vira a Superstar da Temporada. Fica e brilha!"],
];
function shwShRules(k, id) {
  const [ttl, txt] = SHW_RULES[k],
    d = 1.2 + cRead(txt) + 0.6;
  return {
    lab: k ? ttl.charAt(0) + ttl.slice(1).toLowerCase() : "Como funciona",
    d,
    jump: 0.8,
    init: () => cSfx(k ? "pop" : "roll"),
    bg: (X, t, L) => shwPromoBg(X, t, L, id, L.land ? L.W * 0.24 : L.W / 2),
    draw(X, t, L) {
      const foot = L.land ? L.b - L.h * 0.08 : L.h * 0.5,
        s = Math.min(L.sF * 0.85, (foot - L.h * 0.12) / 64),
        x = L.land ? L.W * 0.24 : L.W / 2;
      shwSprO(X, PRODQ, k == 1 ? 3 : k == 2 ? 33 : 20, x, foot, s, null, 1);
    },
    ui(X, t, L) {
      const bx = L.land ? L.W * 0.44 : 30,
        bw = L.land ? L.W * 0.5 : L.W - 60,
        by = L.land ? L.h * 0.26 : L.h * 0.58;
      cChip(X, L, `${k + 1}/${SHW_RULES.length}`, id.a);
      cStamp(X, L, t, 0.1, ttl, bx + bw / 2, by, id.a, L.fs(44));
      cQuote(X, L, t, 0.45, txt, bx, by + L.fs(36), bw, "Tina Claquete · diretora de cena", "#ffd24a");
    },
  };
}
function shwShPromoOpen(id) {
  return {
    lab: "Promo da temporada",
    d: 2.6,
    jump: 1.4,
    init: () => cSfx("roll"),
    bg(X, t, L) {
      shwPromoBg(X, t, L, id, L.W / 2);
      cCone(X, cLerp(-L.W * 0.1, L.W * 1.1, cEase(t / 2.6)), -10, L.b, L.W * 0.3, id.a, 0.2);
    },
    ui(X, t, L) {
      cStamp(X, L, t, 0.15, "DRAG SUPERSTAR BRASIL", L.W / 2, L.b * 0.3, "#ffffff", L.fs(34));
      cStamp(X, L, t, 0.55, `${typeof snLbl == "function" ? snLbl().toUpperCase() : "TEMPORADA " + (S.sn || 1)}`, L.W / 2, L.b * 0.3 + L.fs(64), "#ffd24a", L.fs(68));
      cStamp(X, L, t, 1.0, id.n, L.W / 2, L.b * 0.3 + L.fs(118), id.a, L.fs(40));
      cStamp(X, L, t, 1.5, id.s.toUpperCase(), L.W / 2, L.b * 0.3 + L.fs(160), "#ffffff", L.fs(24));
    },
  };
}
function shwShPromoCard(i, k, n, id) {
  const v = k % 3,
    ep = shwEpi(i, k),
    q = Q[i],
    col = cCol(i),
    o2 = shwPromoO(id, i, k),
    look = shwLookTxt(Object.assign({}, q.o || {}, o2)),
    pose = [cPose(i), 30, 32, 33, 34, 31][(k + hsh(q.n)) % 6],
    kind = SHW_SETS[(k + SHW_ID.indexOf(id)) % SHW_SETS.length],
    lift = shwSetLift(kind),
    d = 1.6,
    dr = k % 2 ? -1 : 1;
  // o corpo inteiro sempre cabe: a escala respeita a altura livre acima do pé
  const fig = (L) => {
    const f0 = L.land ? L.b - L.h * 0.06 : L.h * 0.62,
      want = L.land ? L.sF * (v == 2 ? 1.05 : 0.9) : L.sF * 0.8,
      s = Math.min(want, (f0 - L.h * 0.1) / (64 + lift));
    return { x: L.land ? (v == 1 ? L.W * 0.68 : v == 2 ? L.W * 0.5 : L.W * 0.3) : L.W * 0.5, foot: f0 - lift * s, s };
  };
  return {
    lab: `Promo · ${cNm(i).split(" ")[0]}`,
    d,
    jump: 0.6,
    init: () => cSfx("pop"),
    cam: (t, L) => ({ z: 1.02, x: L.W / 2 + dr * L.W * 0.02 * (t / d - 0.5) * 2, y: L.b / 2 }),
    bg: (X, t, L) => shwPromoBg(X, t, L, id, fig(L).x),
    draw(X, t, L, sh) {
      const o = fig(L);
      shwSetBack(X, t, L, id, kind, o.x, o.foot, o.s);
      shwSetFront(X, t, L, id, kind, o.x, o.foot, o.s);
      shwSprO(X, i, t < 0.18 ? 20 : pose, o.x, o.foot, o.s, o2, !lift);
      shwSparkle(X, t, o.x, o.foot, o.s, id.a);
      if (cAt(sh, "f", t, 0.18)) {
        CINE.fl = Math.max(CINE.fl, 0.4);
        cSfx("pop");
      }
    },
    ui(X, t, L) {
      // no plano central (v 2) a cartela vai para o pé da tela, fora da figura
      const bx = L.land ? (v == 1 ? L.W * 0.06 : v == 2 ? L.W * 0.06 : L.W * 0.56) : 30,
        bw = L.land ? (v == 2 ? L.W * 0.3 : L.W * 0.38) : L.W - 60,
        by = L.land ? (v == 2 ? L.h * 0.62 : L.h * 0.34) : L.h * 0.68;
      cChip(X, L, `${k + 1}/${n}`, col);
      cBand(X, L, t, 0.22, q.n, ep.e, col, bx, by, bw);
      if (t > 0.6) {
        X.globalAlpha = cCl((t - 0.6) / 0.3);
        const yy = by + L.fs(L.land ? 54 : 44) + L.fs(24) + L.fs(30);
        cTxt(X, ep.s.toUpperCase(), bx, yy, "#ffd24a", L.fs(24));
        if (look) cTxt(X, look, bx, yy + L.fs(26), "#e9e6ff", L.fs(20));
        X.globalAlpha = 1;
      }
    },
  };
}
function shwShPromoCast(ids, id) {
  return {
    lab: "O elenco",
    d: 3.6,
    jump: 2,
    init: () => cSfx("cheer"),
    cam: (t, L) => ({ z: 1.0 + 0.02 * cEase(t / 3.6), x: L.W / 2, y: L.b / 2 }),
    bg: (X, t, L) => shwPromoBg(X, t, L, id, L.W / 2),
    draw(X, t, L, sh) {
      // formação em V: o centro na frente, as pontas um passo atrás; todas inteiras na tela
      const n = ids.length,
        rows = L.land ? 1 : 2,
        per = Math.ceil(n / rows),
        sp = (L.W * 0.9) / per,
        base = L.land ? L.b - L.h * 0.08 : 0;
      const order = ids.map((i, k) => k).sort((a, b) => Math.abs(b - (n - 1) / 2) - Math.abs(a - (n - 1) / 2));
      order.forEach((k) => {
        const i = ids[k],
          r = Math.floor(k / per),
          c = k % per,
          mid = (per - 1) / 2,
          back = Math.abs(c - mid) / Math.max(1, mid),
          foot = (L.land ? base : L.h * (0.48 + r * 0.22)) - back * L.h * 0.05,
          s = Math.max(1.1, Math.min(L.sF * 0.62 * (1 - back * 0.12), sp / 19, (foot - L.h * 0.22) / 64)),
          x = L.W * 0.05 + sp * (c + 0.5) + (r ? sp / 2 : 0);
        shwSprO(X, i, t > 0.2 + k * 0.08 ? [30, 32, 33, 34][(k + hsh(Q[i].n)) % 4] : 20, x, foot, s, shwPromoO(id, i, k), 1);
      });
      if (cAt(sh, "f", t, 0.4)) CINE.fl = 0.45;
      if (t > 0.5 && Math.random() < 0.1) cPart("flash", 1, R(0, L.W), R(L.yF * 0.5, L.b));
    },
    ui(X, t, L) {
      cStamp(X, L, t, 1.0, `${typeof snLbl == "function" ? snLbl().toUpperCase() : "TEMPORADA " + (S.sn || 1)} · ${id.n}`, L.W / 2, L.h * 0.1, "#ffd24a", L.fs(42));
      cStamp(X, L, t, 1.6, id.s.toUpperCase(), L.W / 2, L.h * 0.1 + L.fs(40), "#ffffff", L.fs(26));
    },
  };
}
// a ordem da promo e a identidade ficam guardadas: rever mostra a mesma promo
function shwPromoShots() {
  if (!S || !S.qs) return null;
  if (!S.promo) {
    const ids = S.qs.slice().sort((a, b) => hsh(Q[a].n + (S.sn || 0)) - hsh(Q[b].n + (S.sn || 0)));
    // a jogadora fecha a promo, antes da montagem
    if (S.me != null && ids.includes(S.me) && !S.spec) ids.push(ids.splice(ids.indexOf(S.me), 1)[0]);
    // 4.5: tema sorteado, sem repetir os 3 últimos usados
    let last = [];
    try {
      last = JSON.parse(localStorage.getItem("dsb_promo") || "[]");
    } catch (e) {}
    const free = SHW_ID.map((x, n) => n).filter((n) => !last.includes(n)),
      // 5.0: a fita escolhida na videoteca define o tema; sem escolha, sorteia
      pid = S.thm != null ? S.thm : window.VT && VT.theme != null ? VT.theme : P(free.length ? free : SHW_ID.map((x, n) => n));
    try {
      localStorage.setItem("dsb_promo", JSON.stringify(last.concat(pid).slice(-3)));
    } catch (e) {}
    S.promo = { ids, id: pid };
  }
  const id = shwId(),
    ids = S.promo.ids.filter((i) => Q[i]);
  return [shwShPromoOpen(id)].concat(
    ids.map((i, k) => shwShPromoCard(i, k, ids.length, id)),
    [shwShPromoCast(ids, id)],
  );
}
function shwPromo() {
  if (CINE.on) return;
  const sh = shwPromoShots();
  if (sh) cinePlay(sh, "Promo da temporada");
}
// rever a promo pela pausa
if (typeof pzHtml == "function") {
  const pz6 = pzHtml;
  pzHtml = function () {
    const h = pz6.apply(this, arguments);
    try {
      if (PZT == "jogo" && S && S.promo && INS && !(WD && WD.cfg && WD.cfg.kind == "game"))
        return h.replace('<div class=pz-act>', '<div class=pz-act><button class="btn ghost" onclick="optsClose();setTimeout(shwPromo,60)">🎬 Rever a promo da temporada</button>');
    } catch (e) {}
    return h;
  };
}

// ================= 7. ENCAIXE NO FLUXO =================
// começo da temporada (gancho do cine.js): promo → como funciona (Tina Claquete) → entradas na Werk Room
function shwSeason() {
  if (typeof CFG == "undefined" || !CFG.cine || !S || !S.qs) return false;
  S.promo = null;
  const pr = shwPromoShots();
  S.opn = S.ep;
  cinePlay(pr, "Promo da temporada");
  // 23.0: no modo História quem explica é a Tina, na visita; no Livre a vinheta passa uma vez só
  let viu = typeof G9 != "undefined" && G9.modo == "hist";
  try {
    viu = viu || !!localStorage.getItem("dsb_regras");
    if (!viu) localStorage.setItem("dsb_regras", "1");
  } catch (e) {}
  if (viu) return true;
  const id = shwId();
  cinePlay(SHW_RULES.map((x, k) => shwShRules(k, id)), "Como funciona");
  return true;
}
// a recapitulação (story/recap5) vem antes da abertura: aqui só se pergunta se ela está pendente
const shwRecapDue = () => {
  try {
    return !!(S && !S.spec && S.ep > 0 && S.rcp !== S.ep && typeof syIn == "function" && syIn(S.me) && typeof syEpEvents == "function" && syEpEvents(S.ep - 1).length);
  } catch (e) {
    return false;
  }
};
{
  const wk6 = werk;
  werk = function () {
    const self = this,
      args = arguments;
    try {
      shwGuestSync();
      if (typeof CFG != "undefined" && CFG.cine && S && S.qs && !S.spec && S.ep > 0 && S.opn !== S.ep && S.win == null && !CINE.on && !shwRecapDue()) {
        S.opn = S.ep;
        const f = !!ce().f;
        shwCut();
        cinePlay(shwOpenShots(f), "Abertura do episódio", () => {
          shwCut();
          wk6.apply(self, args);
        });
        return;
      }
    } catch (e) {
      console.error("[show] abertura", e);
    }
    return wk6.apply(this, arguments);
  };
}

// teste no console: shwTest('promo' | 'open' | 'curta' | 'conv')
function shwTest(k) {
  if (!S || !S.qs) return "comece uma temporada: pick();start(0)";
  while (CINE.on) cineSkip();
  if (k == "promo") return shwPromo();
  if (k == "open") return cinePlay(shwOpenShots(1), "Abertura do episódio");
  if (k == "curta") return cinePlay(shwOpenShots(0), "Abertura do episódio");
  if (k == "madame") return cinePlay(shwMadWalk(1), "A passarela da Madame");
  if (k == "conv") return SHW_G.map((g) => `${g.e} ${g.n} (${g.a}) · gosta de ${g.k}`).join("\n");
  return "?";
}
