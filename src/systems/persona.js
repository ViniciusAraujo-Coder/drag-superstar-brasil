// =====================================================================
// 🎭 PERSONALIDADES (3.9): o temperamento de cada queen (bio().temp) agora
// muda o que ela faz, e não só o que ela fala:
//  · alianças e rivalidades nascem da compatibilidade entre temperamentos;
//  · a cada semana elas fecham pactos, brigam e mudam o jeito com você;
//  · reagem ao desafio, à vitória e ao bottom com falas curtas em balão
//    (nada de painel de texto: a reação acontece na cena).
// 🗡️ A PERGUNTA DA MADAME: de vez em quando, depois do anúncio do bottom, a
// Madame pergunta quem deveria ir para casa. Não muda o veredito (ele é único);
// muda as relações, a fama e a crônica da temporada.
// Carregado depois de story.js.
// =====================================================================

// cada temperamento: com quem combina/briga, quanto provoca, e a voz dele
const PSN = {
  debochada: {
    comp: ["caótica", "festeira"], clash: ["vaidosa", "dramática"], shade: 0.8, warm: 0.2,
    gosta: ["fala"], odeia: ["moda"],
    win: ["Ganhei e nem suei a peruca.", "Anotem aí: eu avisei."],
    bottom: ["Relaxa, eu dublo de olho fechado.", "Bottom? Vexame é pra quem vai me ver dublar."],
    ask: ["{x}. Não é pessoal, é só óbvio.", "{x}, querida. O palco já respondeu por mim."],
    named: ["Engraçado, {n}. Eu ia dizer o seu nome.", "Guarda essa energia pro seu desfile, {n}."],
    shadeMe: ["Bonito o seu look, {me}. Pena que é de semana passada.", "{me}, você ensaiou? Não pareceu."],
  },
  caótica: {
    comp: ["debochada", "festeira"], clash: ["vaidosa", "misteriosa"], shade: 0.5, warm: 0.4,
    gosta: ["mov", "fala"], odeia: ["moda"],
    win: ["EU GANHEI?! Alguém me segura!", "Nem eu sabia o que tava fazendo. E deu certo!"],
    bottom: ["Ok. Respira. Ou não. Sei lá.", "Bottom é só um palco com mais emoção!"],
    ask: ["Ai, sei lá… {x}? Desculpa, {x}! Te amo!", "{x}. Não, espera… é, {x} mesmo."],
    named: ["Eu?! Ok, justo. Mas NÃO!", "Que traição deliciosa, {n}."],
    shadeMe: ["{me}, joguei seu fixador fora. Sem querer. Acho.", "Ô {me}, você brilha tanto que cansa."],
  },
  dramática: {
    comp: ["doce", "misteriosa"], clash: ["debochada", "vaidosa"], shade: 0.5, warm: 0.5,
    gosta: ["ator"], odeia: ["mov"],
    win: ["Essa vitória é pra todas que duvidaram de mim.", "Eu chorei no ensaio e vou chorar agora."],
    bottom: ["Eu sabia. Eu SENTI.", "Se eu sair hoje, saio como uma tragédia grega."],
    ask: ["Dói dizer, mas… {x}.", "{x}. E eu vou carregar isso para sempre."],
    named: ["Depois de tudo, {n}? Depois de TUDO?", "Anota esse dia, {n}. Eu não esqueço."],
    shadeMe: ["{me}, você nunca me pergunta como eu tô.", "Tem gente aqui que finge ser amiga. Né, {me}?"],
  },
  vaidosa: {
    comp: ["misteriosa"], clash: ["debochada", "caótica", "vaidosa"], shade: 0.7, warm: 0.2,
    gosta: ["moda", "foto"], odeia: ["fala"],
    win: ["Óbvio. Olhem pra mim.", "A vitória combina com o meu tom de pele."],
    bottom: ["Eu? No bottom? Com ESSE look?", "Erro de iluminação, só pode."],
    ask: ["{x}. Basta olhar o acabamento.", "{x}, sem dúvida. Eu tenho olhos."],
    named: ["Você não tem nível pra me julgar, {n}.", "Ciúme fica feio em você, {n}."],
    shadeMe: ["{me}, esse contorno foi de propósito?", "Ai, {me}… coragem sair assim."],
  },
  misteriosa: {
    comp: ["dramática", "vaidosa"], clash: ["caótica", "festeira"], shade: 0.4, warm: 0.3,
    gosta: ["ator", "foto"], odeia: ["voz"],
    win: ["As cartas já tinham me contado.", "Eu só deixei a noite fazer o resto."],
    bottom: ["A lua avisou. Eu vim preparada.", "Isso não é o meu fim. É um capítulo."],
    ask: ["O palco disse {x}. Eu só repito.", "{x}. Mas o destino ainda pode mudar."],
    named: ["Interessante, {n}. Muito interessante.", "Vou lembrar disso numa noite fria, {n}."],
    shadeMe: ["{me}… eu sei o que você fez. Ou vou saber.", "Cuidado com o espelho, {me}. Ele fala."],
  },
  festeira: {
    comp: ["debochada", "caótica", "doce", "festeira"], clash: ["misteriosa"], shade: 0.3, warm: 0.7,
    gosta: ["mov", "voz"], odeia: ["ator"],
    win: ["Hoje a festa é minha, todo mundo convidado!", "Vitória com sabor de pista cheia!"],
    bottom: ["Pode soltar a música que eu tô pronta.", "Ninguém para essa festa, nem o bottom."],
    ask: ["Ai, que climão… {x}. Desculpa, amiga!", "Vou dizer {x}, mas depois a gente dança, tá?"],
    named: ["Ah, é assim, {n}? Tá fora da minha festa.", "Logo você, {n}? Eu te dei o meu glitter!"],
    shadeMe: ["{me}, festa no camarim e você não foi convidada. Que pena!"],
  },
  raiz: {
    comp: ["doce", "raiz", "festeira"], clash: ["vaidosa"], shade: 0.2, warm: 0.6,
    gosta: ["voz", "moda"], odeia: ["foto"],
    win: ["Isso é pra minha cidade inteira!", "Lá de onde eu venho, a gente comemora com todo mundo."],
    bottom: ["Já passei por coisa pior que um lip sync.", "Bottom não me assusta. A vida ensina."],
    ask: ["Se for pra falar, falo: {x}. Mas com respeito.", "Quem decide é o palco. E o palco mostrou {x}."],
    refuse: ["Eu não mando ninguém embora, Madame.", "Com todo respeito: não vou escolher."],
    named: ["Tudo bem, {n}. Eu respondo dublando.", "Cada uma com a sua consciência, {n}."],
  },
  doce: {
    comp: ["dramática", "festeira", "raiz", "doce"], clash: [], shade: 0, warm: 0.9,
    gosta: [], odeia: [],
    win: ["Gente… é sério? Obrigada, obrigada!", "Eu não esperava, juro. Tô tremendo!"],
    bottom: ["Vou dar tudo de mim, prometo.", "Tá tudo bem… eu acho. Me abraça depois?"],
    ask: ["Me perdoa, {x}… mas é você.", "{x}. Desculpa, desculpa, desculpa."],
    refuse: ["Não consigo, Madame. As duas merecem ficar.", "Eu não quero escolher ninguém."],
    named: ["Doeu ouvir isso de você, {n}.", "Tudo bem, {n}. Eu te perdoo. Um dia."],
  },
};
const PSN_GOSTA = ["Esse desafio tem o meu nome.", "Finalmente um desafio à minha altura.", "Ai, eu nasci pra isso!"];
const PSN_ODEIA = ["Isso não é a minha praia…", "Alguém me ensina isso em cinco minutos?", "Vou precisar de um milagre."];
const psT = (i) => (bio(i) || {}).temp || "doce";
const psP = (i) => PSN[psT(i)] || PSN.doce;
const psFill = (t, o) => String(t).replace(/\{(\w+)\}/g, (_, k) => (o[k] != null ? o[k] : ""));
const psHas = (L, a, b) => (L || []).some((p) => p.includes(a) && p.includes(b));
// compatibilidade de duas queens: >0 combinam, <0 batem de frente
function psComp(a, b) {
  const ta = psT(a), tb = psT(b), pa = PSN[ta] || PSN.doce, pb = PSN[tb] || PSN.doce;
  let s = 0;
  if (pa.comp.includes(tb)) s += 2;
  if (pb.comp.includes(ta)) s += 2;
  if (pa.clash.includes(tb)) s -= 2;
  if (pb.clash.includes(ta)) s -= 2;
  return s;
}

// 1) alianças e rivalidades do começo vêm da química entre os temperamentos
{
  const st0 = start;
  start = function () {
    const r = st0.apply(this, arguments);
    try {
      const ids = S.qs.filter((x) => x != S.me),
        prs = [];
      ids.forEach((a, x) => ids.slice(x + 1).forEach((b) => prs.push([a, b, psComp(a, b) + Math.random() * 1.5])));
      const used = new Set(),
        take = (L) => {
          const out = [];
          L.forEach(([a, b]) => {
            if (out.length < 2 && !used.has(a) && !used.has(b)) (out.push([a, b]), used.add(a), used.add(b));
          });
          return out;
        };
      S.pa = take(prs.slice().sort((x, y) => y[2] - x[2]));
      S.pr = take(prs.slice().sort((x, y) => x[2] - y[2]));
      // o boato do primeiro dia passa a falar da rivalidade real
      const rm = (S.log || []).findIndex((l) => /^🎬 Rumor:/.test(l[1] || ""));
      if (rm >= 0 && S.pr[0]) S.log[rm][1] = `🎬 Rumor: ${Q[S.pr[0][0]].n} e ${Q[S.pr[0][1]].n} não se suportam!`;
      save();
    } catch (e) {
      console.error("[persona] start", e);
    }
    return r;
  };
}

// 2) a semana: pactos novos, brigas novas e o jeito de cada uma com você
function psWeek() {
  if (!S || S.fn) return;
  const ids = S.qs.filter((x) => x != S.me),
    act = (L) => (L || []).filter(([a, b]) => syIn(a) && syIn(b));
  // pacto novo entre duas que combinam
  if (act(S.pa).length < 3 && Math.random() < 0.3) {
    const c = [];
    ids.forEach((a, x) => ids.slice(x + 1).forEach((b) => !psHas(S.pa, a, b) && !psHas(S.pr, a, b) && psComp(a, b) >= 2 && c.push([a, b])));
    const p = c.length ? P(c) : null;
    if (p) {
      S.pa.push(p);
      lg(-1, `🤝 ${Q[p[0]].n} e ${Q[p[1]].n} fecharam uma aliança.`);
      typeof syChr == "function" && syChr("ally", { a: p[0], b: p[1] });
    }
  }
  // briga nova: quem provoca mais puxa conflito com quem não combina
  if (act(S.pr).length < 3 && Math.random() < 0.22) {
    const c = [];
    ids.forEach((a, x) => ids.slice(x + 1).forEach((b) => !psHas(S.pr, a, b) && psComp(a, b) <= -2 && c.push([a, b, psP(a).shade + psP(b).shade])));
    c.sort((x, y) => y[2] - x[2]);
    const p = c[0] && Math.random() < 0.5 + c[0][2] / 3 ? c[0] : null;
    if (p) {
      S.pa = (S.pa || []).filter((q) => !(q.includes(p[0]) && q.includes(p[1])));
      S.pr.push([p[0], p[1]]);
      lg(-1, `💢 O clima entre ${Q[p[0]].n} e ${Q[p[1]].n} azedou de vez.`);
      typeof syChr == "function" && syChr("riv", { a: p[0], b: p[1] });
    }
  }
  // o jeito de cada uma com você: as doces se aproximam, as invejosas se afastam quando você vai bem
  const last = (S.hist[S.me] || [])[S.ep]; // roda antes do nxt avançar o episódio
  ids.forEach((i) => {
    const p = psP(i),
      t = psT(i);
    let d = p.warm * 6 - p.shade * 3;
    if ((last == "WIN" || last == "HIGH") && /vaidosa|debochada|misteriosa/.test(t)) d -= 8;
    if (last == "BOTTOM" && /doce|raiz|festeira/.test(t)) d += 8;
    if (t == "caótica" || t == "dramática") d += R(-8, 8);
    S.rel[i] = Math.max(0, Math.min(1000, S.rel[i] + Math.round(d)));
  });
}
{
  const nx0 = nxt;
  nxt = function () {
    try {
      psWeek();
    } catch (e) {
      console.error("[persona] week", e);
    }
    return nx0.apply(this, arguments);
  };
}

// 3) reações em balão (curtas, na cena; nada de painel)
// na Werk Room: uma provocação ou um carinho por episódio, conforme a personalidade
{
  const wk0 = werk;
  werk = function () {
    const r = wk0.apply(this, arguments);
    try {
      // 4.2: durante a retrospectiva (cutscene) a Werk Room ainda não abriu: a fala fica para quando abrir
      if (S && !S.spec && S.psW !== S.ep && !ce().f && !CINE.on) {
        S.psW = S.ep;
        const ids = S.qs.filter((x) => x != S.me),
          me = nm1(S.me),
          bad = ids.filter((i) => S.rel[i] < 320 && psP(i).shade >= 0.4 && psP(i).shadeMe),
          good = ids.filter((i) => S.rel[i] > 620 && psP(i).warm >= 0.5);
        if (bad.length && Math.random() < 0.55) {
          const i = P(bad),
            t = psFill(P(psP(i).shadeMe), { me });
          setTimeout(() => say(i, t, 1), 2600);
          S.mo = Math.max(0, S.mo - 2);
          lg(i, t);
        } else if (good.length && Math.random() < 0.5) {
          const i = P(good);
          setTimeout(() => say(i, P([`${me}, tô torcendo por você essa semana.`, `Se precisar de ajuda, ${me}, é só chamar.`, `${me}! Senta aqui comigo um pouquinho.`]), 1), 2600);
          S.mo = Math.min(100, S.mo + 2);
        }
      }
    } catch (e) {}
    return r;
  };
}
// no anúncio da Maxi: quem ama e quem teme o tipo de desafio
{
  const mx0 = maxi;
  maxi = function () {
    const r = mx0.apply(this, arguments);
    try {
      const k = (xkOf(ce()) || [])[0],
        fam = typeof SYFAM != "undefined" ? SYFAM[k] : null;
      if (fam) {
        const ids = S.qs.filter((x) => x != S.me).sort(() => Math.random() - 0.5),
          lo = ids.find((i) => psP(i).gosta.includes(fam)),
          hi = ids.find((i) => psP(i).odeia.includes(fam));
        if (lo != null) setTimeout(() => say(lo, P(PSN_GOSTA), 1), 900);
        if (hi != null) setTimeout(() => say(hi, P(PSN_ODEIA), 1), 2300);
      }
    } catch (e) {}
    return r;
  };
}
// no fim do painel: a vencedora e as duas do bottom reagem do jeito delas
{
  const sb1 = scBtn;
  scBtn = function () {
    const h = sb1.apply(this, arguments);
    try {
      if (!ce().f && S.ord) {
        const Z = S.res || {},
          w = S.ord.find((i) => Z[i] && Z[i].p == "WIN"),
          bt = S.ord.filter((i) => Z[i] && Z[i].p == "BOTTOM" && i != S.me);
        if (w != null && w != S.me) setTimeout(() => say(w, P(psP(w).win), 1), 400);
        bt.slice(0, 2).forEach((i, k) => setTimeout(() => say(i, P(psP(i).bottom), 1), 1600 + k * 1300));
      }
    } catch (e) {}
    return h;
  };
}

// =====================================================================
// 🗡️ A PERGUNTA DA MADAME: "quem deveria ir para casa hoje?"
// Rara (no máx. 2 por temporada, com 3 episódios de distância), nunca na
// final nem no All Stars. Quem responde decide pela personalidade e pelos laços.
// =====================================================================
SYK.ask = ["🗡️", 6];
function pgShould() {
  if (!S || ce().f || S.as || S.ep < 2 || S.qs.length < 6) return false;
  if (S.pgEp === S.ep || (S.pgN || 0) >= 2 || S.ep - (S.pgLast ?? -9) < 3) return false;
  const bt = (S.ls || []).filter(syIn);
  if (bt.length != 2) return false;
  return Math.random() < (S.ep >= 4 && !S.pgN ? 0.5 : 0.28);
}
// a resposta de uma queen: protege aliada, entrega rival, segue o palco ou se recusa
function pgPick(n, bt) {
  const [a, b] = bt,
    p = psP(n),
    Z = S.res || {};
  if (psHas(S.pa, n, a)) return b;
  if (psHas(S.pa, n, b)) return a;
  if (psHas(S.pr, n, a)) return a;
  if (psHas(S.pr, n, b)) return b;
  if (bt.includes(S.me)) {
    const o = a == S.me ? b : a;
    if (S.rel[n] < 380) return S.me;
    if (S.rel[n] > 650) return o;
  }
  if (p.refuse && Math.random() < (psT(n) == "doce" ? 0.6 : 0.4)) return -1;
  return ((Z[a] || {}).t || 0) <= ((Z[b] || {}).t || 0) ? a : b;
}
// consequências: nada muda no veredito; muda quem gosta de quem
function pgApply(n, x, bt) {
  if (x < 0) {
    if (n == S.me) {
      S.mo = Math.min(100, S.mo + 3);
      S.fame[S.me] = Math.max(0, S.fame[S.me] - 1);
      bt.forEach((i) => i != S.me && (S.rel[i] = Math.min(1000, S.rel[i] + 30)));
    }
    return;
  }
  const o = bt.find((i) => i != x);
  if (n == S.me) {
    S.rel[x] = Math.max(0, S.rel[x] - 150);
    if (o != null && o != S.me) S.rel[o] = Math.min(1000, S.rel[o] + 40);
    S.fame[S.me] = Math.min(100, S.fame[S.me] + 3);
    if (S.ally && S.ally[x]) {
      delete S.ally[x];
      S.rel[x] = Math.max(0, S.rel[x] - 120);
      lg(-1, `💔 ${Q[S.me].n} entregou a aliada ${Q[x].n} na frente da Madame.`);
    }
  } else if (x == S.me) {
    S.rel[n] = Math.max(0, S.rel[n] - 120);
    S.mo = Math.max(0, S.mo - 4);
  } else if (!psHas(S.pr, n, x)) {
    S.pa = (S.pa || []).filter((q) => !(q.includes(n) && q.includes(x)));
    S.pr.push([n, x]);
  }
  typeof syChr == "function" && syChr("ask", { a: n, b: x, t: `${Q[n].n} disse à Madame que ${Q[x].n} deveria ir para casa` });
}
let PGK = null;
function pgAsk(go) {
  const bt = S.ls.slice(),
    w = (S.ord || []).find((i) => !bt.includes(i)),
    meIn = !bt.includes(S.me) && !S.spec,
    pool = S.qs.filter((i) => !bt.includes(i) && i != S.me && i != w),
    // a segunda a responder: alguém com laço com uma das duas, se houver
    tie = pool.find((i) => bt.some((b) => psHas(S.pa, i, b) || psHas(S.pr, i, b))),
    ask = [w].concat(meIn ? [S.me] : []).filter((i, k, L) => i != null && L.indexOf(i) == k);
  // sempre ao menos uma queen além da jogadora responde (inclusive quando a jogadora venceu a noite)
  while (ask.filter((i) => i != S.me).length < (meIn ? 1 : 2)) {
    const c = [tie].concat(pool).find((i) => i != null && !ask.includes(i));
    if (c == null) break;
    ask.splice(ask.includes(S.me) ? ask.indexOf(S.me) : ask.length, 0, c);
  }
  S.pgEp = S.ep;
  S.pgLast = S.ep;
  S.pgN = (S.pgN || 0) + 1;
  PGK = { go, bt, done: 0 };
  gm("dock");
  const nmB = bt.map((i) => (i == S.me ? "você" : nm1(i))).join(" ou ");
  A.innerHTML = `<div class=dhd>🗡️ A Pergunta da Madame</div><div class="pan pop pg-q"><div class=row>${bt.map((i) => av(Q[i], 52, 2)).join('<b class=pg-vs>×</b>')}</div><p><b>Madame Lantejoula:</b> “Antes do lip sync, uma pergunta. Quem deveria ir para casa hoje: ${nmB}?”</p></div><div id=pgl></div><div id=st></div><div class=c id=nb><button class="btn ghost sm" onclick=skip()>Pular ⏩</button></div>`;
  const row = (n, x, t) => `<div class="pg-a pop">${av(Q[n], 40)}<p class=sm><b>${n == S.me ? "Você" : nm1(n)}:</b> “${t}”</p>${x >= 0 ? `<span class=pg-to>👉 ${x == S.me ? "você" : nm1(x)}</span>` : `<span class=pg-to>🤐</span>`}</div>`,
    steps = [];
  ask.filter((n) => n != S.me).forEach((n, k) => {
    steps.push([k ? 1700 : 1200, (el) => {
      const x = pgPick(n, bt),
        p = psP(n),
        t = x < 0 ? P(p.refuse || ["Eu não vou responder isso."]) : psFill(P(p.ask), { x: x == S.me ? nm1(S.me) : nm1(x) });
      say(n, t, 1);
      // fora de #st: no modo dock #st só mostra o último item
      ap($("#pgl") || el, row(n, x, t));
      pgScroll();
      pgApply(n, x, bt);
      // a citada responde na hora, do jeito dela
      if (x >= 0 && x != S.me) setTimeout(() => say(x, psFill(P(psP(x).named), { n: nm1(n) }), 1), 1300);
    }]);
  });
  if (ask.includes(S.me))
    steps.push([1500, () => {
      $("#nb").innerHTML = `<p class=sm>A Madame olha para você.</p>${bt.map((i) => `<button class="btn sm" onclick="pgMe(${i})">👉 ${nm1(i)}</button>`).join("")}<button class="btn sm ghost" onclick="pgMe(-1)">🤐 Não vou escolher</button>`;
    }]);
  else steps.push([1500, () => pgEnd()]);
  seq(steps);
}
function pgMe(x) {
  const K = PGK;
  if (!K || K.done) return;
  K.done = 1;
  pgApply(S.me, x, K.bt);
  const el = $("#pgl") || $("#st"),
    t = x < 0 ? "Eu não vou mandar ninguém para casa, Madame." : `${nm1(x)}. Foi o que eu vi no palco.`,
    rp = x < 0 ? P(["Diplomacia… ou medo? Anotado.", "Hm. Uma resposta segura demais para quem quer a coroa."]) : P(["Corajosa. Ou cruel. Veremos.", "Anotado. E todo mundo ouviu."]);
  say(S.me, t, 1);
  if (el) el.insertAdjacentHTML("beforeend", `<div class="pg-a pop">${av(Q[S.me], 40)}<p class=sm><b>Você:</b> “${t}”</p><span class=pg-to>${x < 0 ? "🤐" : "👉 " + nm1(x)}</span></div><p class=sm><b>Madame Lantejoula:</b> ${rp}</p>`);
  if (x >= 0) setTimeout(() => say(x, psFill(P(psP(x).named), { n: nm1(S.me) }), 1), 1200);
  pgEnd();
  pgScroll();
}
// o painel é baixo: a última resposta sempre fica à vista
function pgScroll() {
  requestAnimationFrame(() => A && (A.scrollTop = A.scrollHeight));
}
function pgEnd() {
  $("#nb").innerHTML = `<button class=btn onclick="pgGo()">💋 Lip Sync</button>`;
  typeof hudR == "function" && hudR();
}
function pgGo() {
  const K = PGK;
  PGK = null;
  if (K && K.go) K.go();
}
{
  const ls1 = lsyn;
  lsyn = function () {
    const self = this,
      args = arguments;
    try {
      if (pgShould()) return pgAsk(() => ls1.apply(self, args));
    } catch (e) {
      console.error("[persona] pergunta", e);
    }
    return ls1.apply(this, arguments);
  };
}
