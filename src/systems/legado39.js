// =====================================================================
// 💄 LEGADO · a memória do All Stars (23.x)
// =====================================================================
// O Camarim (camarim20.js) já guarda promessas, alianças, mentiras e traições em S.pol. Este arquivo não cria
// outro sistema: lê esse mesmo estado e faz a temporada LEMBRAR dele.
//   1 · relação no lip sync: amigas, aliadas, rivais, ex-aliadas, respeito ou revanche (lgRel / lgTag)
//   2 · depois do batom: duelo, culpa, surpresa, luto, trégua e ingratidão viram memória (S.pol.mem) e crônica
//   3 · na deliberação seguinte: cenas novas que nascem dessa memória (luto, culpa, debate, as duas em risco…)
//   4 · quem perdeu a aliada muda: joga sozinha, quer vingança e aceita aliança nova
//   5 · confessionário com assuntos do All Stars (batom, Top 2, ficar nas mãos delas, luto, traição)
//   6 · na Werk Room elas comentam o que aconteceu; a noite termina na mesma sala dos Bastidores
// Novos tipos em S.pol.mem: duelo · brinde · abalo · respeito · ferida · culpa · surpresa · acerto · luto · tregua · ingrata
// S.pol.solo[i] = { ep, x, por }: i perdeu a aliada/amiga x pelo batom de "por".

const LG_N = (i) => (i === S.me ? nm1(S.me) : cvN(i));
const LG_V = (i) => (i === S.me ? "você" : cvN(i));
const lgMem = (f) => (S.pol && S.pol.mem ? S.pol.mem.filter(f) : []);
// "Você, Ira e Magnólia" (você sempre primeiro)
const lgLista = (L) => {
  const n = L.slice().sort((a, b) => (a === S.me ? -1 : b === S.me ? 1 : 0)).map((i, k) => (i === S.me ? (k ? "você" : "Você") : cvN(i)));
  return n.length > 1 ? n.slice(0, -1).join(", ") + " e " + n[n.length - 1] : n[0] || "";
};
const lgPar = (e, a, b) => (e.a === a && e.b === b) || (e.a === b && e.b === a);

// ---------- 1 · a relação das duas no lip sync ----------
function lgRel(a, b) {
  try {
    if (lgMem((e) => lgPar(e, a, b) && /rompe|traicao|ingrata/.test(e.k)).length) return "ex";
    if (typeof cvAl == "function" && cvAl(a, b)) return "ali";
    if (lgMem((e) => lgPar(e, a, b) && e.k == "respeito").length) return "res";
    const af = cvAff(a, b);
    if (af < -30 || (typeof psHas == "function" && psHas(S.pr, a, b))) return "riv";
    if (af > 30) return "ami";
  } catch (e) {}
  return "neu";
}
const LG_TAG = {
  ali: "🤝 Aliadas frente a frente. Quem vencer escolhe, e a outra vai ter que confiar.",
  ami: "💞 Amigas de verdade. Uma ganha o batom, as duas ganham o momento.",
  riv: "⚔️ Rivais com o batom em jogo. Agora é pessoal.",
  ex: "🥀 Ex-aliadas. Tem conta mal resolvida em cima desse palco.",
  res: "🫡 Já foram rivais. Hoje se respeitam, e isso deixa tudo mais difícil.",
  neu: "💄 As duas melhores da semana. Só uma escreve um nome no batom.",
};
// usado pelo cara a cara do lip sync (story.js)
function lgTag(a, b) {
  const prev = (S.lgh || []).filter((h) => (h[0] === a && h[1] === b) || (h[0] === b && h[1] === a)).pop(),
    bt = (S.bt || []).filter((i) => S.qs.includes(i) && i !== a && i !== b),
    t = prev ? `🔁 Revanche pelo legado! Da última vez o batom ficou com ${nm1(prev[0])}.` : LG_TAG[lgRel(a, b)];
  return bt.length ? `${t}<br>😰 ${bt.map(LG_V).join(" e ").replace(/^./, (c) => c.toUpperCase())} assistem: o destino delas está nas mãos dessas duas.` : t;
}

// ---------- 2 · depois do batom ----------
{
  const co0 = cvOut;
  cvOut = window.cvOut = function (w, x) {
    let pre = null;
    try {
      if (S && S.as) {
        const o = (S.ls || []).find((i) => i !== w),
          sv = (S.bt || []).find((i) => i !== x && S.qs.includes(i));
        pre = {
          o,
          sv,
          rel: o != null ? lgRel(w, o) : "neu",
          afWX: cvAff(w, x),
          alWX: !!cvAl(w, x),
          afOX: o != null ? cvAff(o, x) : 0,
          afWS: sv != null ? cvAff(w, sv) : 0,
          amigasX: S.qs.filter((f) => f !== x && f !== w && (cvAff(f, x) > 35 || cvAl(f, x))),
          salvaX: lgMem((e) => e.k == "salvou" && e.a === x && e.b === w).pop(),
          ameaca: sv != null && cvThreat(x) >= cvThreat(sv),
        };
      }
    } catch (e) {
      console.error("[legado] antes do batom", e);
    }
    const r = co0.apply(this, arguments);
    if (pre) {
      try {
        lgDepois(w, x, pre);
      } catch (e) {
        console.error("[legado] depois do batom", e);
      }
    }
    return r;
  };
}
function lgDepois(w, x, pre) {
  const p = cvS(),
    rx = p.rx || (p.rx = { ep: S.ep, sn: S.sn || 0, L: [], w, x }),
    cq = (rx.cq = rx.cq || []),
    diz = (i, t) => {
      if (i == null || i === S.me || !cvIn(i) || rx.L.length >= 7 || rx.L.some((z) => z[0] === i)) return;
      rx.L.push([i, t, 0]);
    },
    chr = (k, ic, a, b, t) => {
      if (typeof SYK != "undefined" && !SYK[k]) SYK[k] = [ic, 2];
      if (typeof syChr == "function") syChr(k, { a, b, t });
    },
    { o, sv } = pre,
    W = LG_N(w),
    X = cvN(x);
  // duelo: o que o lip sync fez com as duas que dublaram
  if (o != null && cvIn(o)) {
    cvMem("duelo", w, o, { rel: pre.rel });
    // tirar a amiga de quem dublou com você sempre abala, seja qual for a relação das duas
    if (pre.afOX > 35) {
      cvAffD(o, w, -18);
      cvMem("abalo", o, w, { x });
      cq.push(`💔 ${LG_N(o)} perdeu o batom para ${LG_V(w)}, e ${LG_V(w)} tirou ${X}, ${o === S.me ? "sua amiga" : "amiga dela"}. A amizade balançou.`);
      diz(o, `Você venceu de mim e ainda tirou a ${X}? Precisava, ${W}?`);
      chr("abalo", "💔", o, w, `${LG_N(o)} e ${LG_N(w)}: a amizade balançou depois do batom`);
    } else if (pre.rel == "ami" || pre.rel == "ali") {
      cvAffD(o, w, 8);
      cvMem("brinde", o, w);
      cq.push(`🥂 ${LG_N(w)} e ${LG_N(o)} dublaram uma contra a outra e saíram ainda mais amigas.`);
      diz(o, cvP([`Perdi para a melhor. E amanhã eu quero revanche, ${W}.`, `Se era para perder, que fosse para você.`]));
    } else if (pre.rel == "riv") {
      if (Math.random() < 0.45) {
        cvAffD(o, w, 15);
        cvMem("respeito", o, w);
        cq.push(`🫡 Rivais, mas depois do palco ${LG_V(o)} e ${LG_V(w)} trocaram um aceno. Nasceu um respeito.`);
        diz(o, cvP(["Odeio admitir. Ela dublou muito.", `${W} me venceu limpo. Isso eu respeito.`]));
        chr("respeito", "🫡", o, w, `${LG_N(o)} e ${LG_N(w)}: de rivais a respeito, depois do Lip Sync pelo Legado`);
      } else {
        cvAffD(o, w, -8);
        cvMem("ferida", o, w);
        diz(o, cvP(["Ela ganhou um lip sync. Não a guerra.", "Aproveita o batom, querida. É emprestado."]));
      }
    } else if (pre.rel == "ex") diz(o, `Ganhou de mim. De novo. Tá ficando repetitivo, ${W}.`);
  }
  // quem escreveu o nome: culpa, surpresa ou acerto de contas
  if (pre.afWX > 30 || pre.alWX) {
    cvMem("culpa", w, x);
    cq.push(`😔 ${w === S.me ? "Você escreveu" : W + " escreveu"} o nome de ${X}, uma amiga. Isso não sai fácil da cabeça.`);
    diz(w, cvP([`Eu escrevi o nome dela. Vou carregar isso.`, `A ${X} sabe que não foi pessoal. Eu acho. Espero.`]));
    chr("culpa", "😔", w, x, `${LG_N(w)} tirou a amiga ${X} no batom`);
  } else if (pre.afWX < -30) {
    cvMem("acerto", w, x);
    cq.push(`⚔️ ${w === S.me ? "Você aproveitou" : W + " aproveitou"} o batom para tirar uma rival: ${X}.`);
  } else if (pre.afWX > 10 && !pre.ameaca) {
    cvMem("surpresa", w, x);
    const s = S.qs.filter((i) => cvAI(i) && i !== w && i !== sv)[0];
    diz(s, cvP(["Ninguém esperava esse nome no batom.", `A ${X}? Eu jurava que elas se davam bem.`]));
    cq.push(`😮 Ninguém esperava: ${LG_V(w)} e ${X} se davam bem.`);
  }
  // quem já tinha salvado a vencedora e foi tirada por ela
  if (pre.salvaX) {
    cvMem("ingrata", w, x, { ep0: pre.salvaX.ep });
    cq.push(`🥀 ${X} salvou ${LG_V(w)} no ${cvEpN(pre.salvaX.ep)}. A resposta veio no batom.`);
    chr("ingrata", "🥀", w, x, `${X} tinha salvado ${LG_N(w)} no ${cvEpN(pre.salvaX.ep)}. Saiu pelo batom dela`);
  }
  // luto: as amigas e aliadas de quem saiu
  const solo = (p.solo = p.solo || {});
  pre.amigasX.filter(cvIn).forEach((f) => {
    cvMem("luto", f, x, { por: w, ali: cvAl(f, x) ? 1 : 0 });
    solo[f] = { ep: S.ep, x, por: w };
    if (f !== S.me) cvAffD(f, w, -Math.round(10 * (typeof esCtxF == "function" ? esCtxF(w, x).f : 1)));
    diz(f, cvP([`Sem a ${X} eu jogo sozinha. E sozinha eu não devo nada a ninguém.`, `${W}, você tirou mais do que uma queen hoje.`]));
  });
  const lu = pre.amigasX.filter(cvIn);
  if (lu.length) cq.push(`🕯️ ${lgLista(lu)} ${lu.length > 1 ? "perderam" : "perdeu"} uma amiga. A partir de agora o jogo muda.`);
  // as alianças de quem saiu acabam (antes ficavam ativas para sempre)
  p.al.filter((a) => a.on && a.m.includes(x)).forEach((a) => {
    a.on = 0;
    a.fim = S.ep;
    a.h.push({ ep: S.ep, t: "eliminada no batom", por: w });
    S.pa = (S.pa || []).filter((q) => !(q.includes(a.m[0]) && q.includes(a.m[1])));
    if (a.m.includes(S.me)) delete S.ally[a.m.find((i) => i !== S.me)];
  });
  // a vencedora salvou uma rival: trégua forçada (e uma dívida)
  if (sv != null && cvIn(sv) && pre.afWS < -30) {
    cvMem("tregua", w, sv);
    cvAffD(sv, w, 15);
    cq.push(`🕊️ ${w === S.me ? "Você salvou" : W + " salvou"} ${LG_V(sv)}, a rival. Agora existe uma dívida entre as duas.`);
  }
  rx.cq = [...new Set(cq)].slice(0, 5);
}

// ---------- 3 e 4 · a memória entra na deliberação ----------
{
  const wy0 = cvWhy;
  cvWhy = window.cvWhy = function (w, x, bt) {
    const r = wy0.apply(this, arguments);
    try {
      const s = S.pol && S.pol.solo && S.pol.solo[w];
      if (s && s.por === x) (r.s += 25), r.r.push("vingar a amiga");
      if (lgMem((e) => e.k == "ingrata" && e.a === x && e.b !== w).length && cvAff(w, x) < 20) (r.s += 6), r.r.push("fama de ingrata");
      if (lgMem((e) => e.k == "culpa" && e.a === w && e.ep === S.ep - 1).length) (r.s -= 8), r.r.push("ainda com culpa");
      if (lgMem((e) => e.k == "tregua" && e.a === w && e.b === x).length) (r.s -= 6), r.r.push("já salvou uma vez");
    } catch (e) {}
    return r;
  };
  const cd0 = cvCands;
  cvCands = window.cvCands = function () {
    const L = cd0.apply(this, arguments);
    try {
      lgCands(L);
    } catch (e) {
      console.error("[legado] cenas", e);
    }
    return L;
  };
}
function lgCands(L) {
  const p = cvS(),
    c = p.cv,
    W = c.w,
    B = c.b,
    ai = S.qs.filter(cvAI),
    safe = ai.filter((i) => !W.includes(i) && !B.includes(i)),
    add = (k, w, mk) => {
      if (!c.did[k] && w > 0) L.push({ k, w, mk });
    },
    solo = p.solo || {};
  // luto: quem perdeu a aliada fala sobre isso (e cobra quem tirou)
  Object.keys(solo).forEach((f) => {
    f = +f;
    const s = solo[f];
    if (!cvAI(f) || S.ep - s.ep > 2 || S.ep === s.ep) return;
    const alvo = cvIn(s.por) ? s.por : null;
    add("lu" + f, 6, () => lgLuto(f, s, alvo));
    // quem joga sozinha aceita aliança nova
    const nv = ai.filter((b) => b !== f && b !== s.por && !cvAl(f, b) && cvAff(f, b) > 0).sort((a, b) => cvAff(f, b) - cvAff(f, a))[0];
    if (nv != null) add("ln" + f, 4, () => (cvAliancaCena(f, nv) || null));
  });
  // culpa: quem tirou uma amiga ainda pensa nisso
  lgMem((e) => e.k == "culpa" && e.ep === S.ep - 1 && cvAI(e.a)).forEach((e) => {
    const ouv = ai.filter((i) => i !== e.a && cvAff(i, e.a) > -10)[0];
    if (ouv != null) add("cu" + e.a, 3.5, () => lgCulpa(e, ouv));
  });
  // ingratidão: quem foi salva e depois traiu ganha fama
  lgMem((e) => e.k == "ingrata" && cvIn(e.a)).slice(-1).forEach((e) => {
    const s = safe.filter((i) => i !== e.a)[0];
    if (s != null && W.some(cvAI)) add("in" + e.a, 3, () => lgFama(s, e, W.find(cvAI)));
  });
  // debate: duas salvas discordam sobre quem deveria sair
  if (B.length == 2)
    safe.forEach((s1) =>
      safe.forEach((s2) => {
        if (s1 >= s2) return;
        const q1 = cvAff(s1, B[0]) - cvAff(s1, B[1]),
          q2 = cvAff(s2, B[0]) - cvAff(s2, B[1]);
        if (q1 * q2 < 0 && Math.abs(q1 - q2) > 30) add("db" + s1 + "_" + s2, 4, () => lgDebate(s1, s2, q1 > 0 ? B[1] : B[0], q1 > 0 ? B[0] : B[1]));
      }),
    );
  // as duas em risco, frente a frente
  if (B.length == 2 && B.every(cvAI)) add("bb", 3.5, () => lgRisco(B[0], B[1]));
  // as duas com o batom combinam (ou não) como decidir
  if (W.length == 2 && W.every(cvAI)) add("ww", 2.5, () => lgBatom(W[0], W[1]));
}
const LG_LUTO = {
  emo: ["Eu ainda olho para o lugar da {x} e ele tá vazio.", "Sem a {x} essa sala ficou grande demais."],
  leal: ["A {x} era a minha dupla. Agora eu respondo só por mim.", "Eu prometi chegar na final com a {x}. Vou chegar por ela."],
  comp: ["A {x} saiu. Eu não. Isso me deixa com mais fome.", "Perdi a minha aliada. Ganhei um motivo."],
  estr: ["Sem a {x}, eu recalculo tudo. E não tenho mais com quem dividir o plano.", "Uma aliada a menos. Uma dívida a menos também."],
  mani: ["A {x} saiu e todo mundo acha que eu fiquei fraca. Ótimo.", "Agora eu não devo nada a ninguém. Que perigo, né?"],
  imp: ["Ainda tô com raiva do que fizeram com a {x}. Muita.", "Quem mexeu com a {x} mexeu comigo."],
};
function lgLuto(f, s, alvo) {
  const x = cvN(s.x),
    t = cvFmt(cvP(LG_LUTO[cvEst(f)] || LG_LUTO.emo), { x }),
    ep = cvEpN(s.ep);
  if (alvo != null && alvo !== S.me && Math.random() < 0.6) {
    cvAffD(f, alvo, -6);
    return { a: f, b2: alvo, ln: [[f, `${cvN(alvo)}, eu não esqueci do ${ep}. A ${x} também não ia esquecer.`], [alvo, cvP(["Foi jogo. Você sabe.", "Eu faria de novo. Desculpa, mas faria.", "Eu sei. Eu penso nisso também."])]], ic: "🕯️", feed: `${cvN(f)} ainda sente a saída de ${x} e cobra ${cvN(alvo)}.`, tense: 1, em: { [f]: "😤", [alvo]: "😬" } };
  }
  if (alvo === S.me) {
    cvAffD(f, S.me, -4);
    return { a: f, b2: S.me, ln: [[f, `${nm1(S.me)}, eu não esqueci do ${ep}. A ${x} também não ia esquecer.`]], ic: "🕯️", feed: `${cvN(f)} veio lembrar você da saída de ${x}.`, tense: 1, em: { [f]: "😤" } };
  }
  const o = S.qs.filter((i) => cvAI(i) && i !== f && cvAff(i, f) > -10)[0];
  if (o == null) return null;
  cvAffD(o, f, 6);
  return { a: f, b2: o, ln: [[f, t], [o, cvP(["Você não tá sozinha. Tô aqui.", "Ela ia querer que você continuasse.", "Então joga por vocês duas."])]], ic: "🕯️", feed: `${cvN(f)} desabafa sobre ${x} com ${cvN(o)}.`, em: { [f]: "😔", [o]: "🫂" } };
}
function lgCulpa(e, o) {
  const x = cvN(e.b);
  cvAffD(o, e.a, 4);
  return { a: e.a, b2: o, priv: 1, ln: [[e.a, cvP([`Eu ainda penso na ${x}. Se fosse hoje, eu escreveria o mesmo nome?`, `Escrever o nome da ${x} foi a coisa mais difícil que eu fiz aqui.`])], [o, cvP(["Você fez o que o jogo pediu.", "Pensa assim: ela faria o mesmo com você?", "Isso mostra que você ainda tem coração."])]], ic: "😔", feed: `${cvN(e.a)} confessa a ${cvN(o)} que ainda pensa em ${x}.`, feedP: `${cvN(e.a)} conversa baixinho com ${cvN(o)}.`, em: { [e.a]: "😔" } };
}
function lgFama(s, e, w) {
  cvInc(w, e.a, -5);
  return { a: s, b2: w, vai: "b", priv: 1, ln: [[s, `Cuidado com a ${LG_N(e.a)}. A ${cvN(e.b)} salvou ela uma vez e olha no que deu.`], [w, cvP(CVR[cvEst(w)])]], ic: "🥀", feed: `${cvN(s)} lembra ${cvN(w)} da fama de ${LG_V(e.a)}.`, feedP: `${cvN(s)} cochicha com ${cvN(w)}.`, em: { [s]: "🤨" } };
}
function lgDebate(s1, s2, sai1, sai2) {
  const c = cvS().cv;
  cvAffD(s1, s2, -6);
  c.w.forEach((w) => {
    cvInc(w, sai1, -2);
    cvInc(w, sai2, -2);
  });
  return {
    a: s1,
    b2: s2,
    ln: [
      [s1, cvP([`Sinceramente? Quem tem que ir é a ${LG_N(sai1)}. Hoje ela não entregou.`, `Se eu tivesse o batom, o nome seria ${LG_N(sai1)}. Fácil.`])],
      [s2, cvP([`Engraçado. Eu acho que quem tem que ir é a ${LG_N(sai2)}.`, `Fácil para você. A ${LG_N(sai2)} é muito mais perigosa.`])],
      [s1, cvP(["Então a gente discorda. Anota aí.", "Ótimo. Que decidam as duas."])],
    ],
    ic: "🗣️",
    feed: `${cvN(s1)} e ${cvN(s2)} discutem quem deveria sair: uma fala em ${LG_V(sai1)}, a outra em ${LG_V(sai2)}.`,
    tense: 1,
    em: { [s1]: "😤", [s2]: "🙄" },
  };
}
function lgRisco(a, b) {
  const af = cvAff(a, b);
  let ln, ic, f, em;
  if (af > 30) {
    cvAffD(a, b, 8);
    ln = [[a, "Se for eu, promete que você vai até o fim. Por nós duas."], [b, "Não fala assim. A gente volta as duas para a Werk Room."]];
    (ic = "🤞"), (f = `${cvN(a)} e ${cvN(b)} estão em risco e se seguram uma na outra.`), (em = { [a]: "🥺", [b]: "🫂" });
  } else if (af < -20) {
    cvAffD(a, b, -6);
    ln = [[a, "Que vença a melhor. Ou a mais querida."], [b, "Então você já sabe quem vai embora."]];
    (ic = "🧊"), (f = `${cvN(a)} e ${cvN(b)}, as duas em risco, trocam farpas.`), (em = { [a]: "😒", [b]: "😏" });
  } else {
    ln = [[a, "Só uma de nós volta amanhã para a Werk Room."], [b, "Eu sei. Estranho ficar torcendo contra você."]];
    (ic = "😰"), (f = `${cvN(a)} e ${cvN(b)} esperam juntas: o destino das duas está nas mãos de outras.`), (em = { [a]: "😰", [b]: "😰" });
  }
  return { a, b2: b, ln, ic, feed: f, em, tense: af < -20 ? 1 : 0 };
}
function lgBatom(a, b) {
  const rel = lgRel(a, b);
  if (rel == "riv" || rel == "ex") return { a, b2: b, ln: [[a, "Que fique claro: a minha escolha é minha."], [b, "A minha também. Ninguém deve nada a ninguém."]], ic: "💄", feed: `${cvN(a)} e ${cvN(b)} têm o batom e deixam claro: cada uma por si.`, tense: 1, em: { [a]: "😏", [b]: "😒" } };
  cvAffD(a, b, 4);
  return { a, b2: b, ln: [[a, "Quem ganhar escolhe, e a outra não julga. Combinado?"], [b, "Combinado. Mas que eu vou ganhar, eu vou."]], ic: "💄", feed: `${cvN(a)} e ${cvN(b)} têm o batom e combinam respeitar a escolha uma da outra.`, em: { [a]: "🤝", [b]: "😄" } };
}

// ---------- 5 · confessionário do All Stars ----------
if (typeof CF17 != "undefined")
  Object.assign(CF17, {
    lgwA: {
      hum: ["Escrever o nome da {n} doeu. Ela é minha amiga e merecia mais. Mas era a minha vez de decidir.", "A {n} me ensinou muito aqui dentro. Por isso mesmo foi tão difícil."],
      sha: ["Amizade é linda. Batom é batom. A {n} sabe jogar, ela entende.", "Eu amo a {n}. Amo mais ainda a coroa."],
      pia: ["Eu e a {n} combinamos de nunca uma tirar a outra. Eu fui a primeira a esquecer.", "Escrevi o nome da {n} com a letra mais bonita que eu tenho. Foi o que eu consegui fazer por ela."],
      emo: ["Eu chorei escrevendo o nome da {n}. Ela me abraçou antes de sair, e isso foi pior.", "Eu vou carregar a {n} comigo. Ela foi embora por minha causa, e eu sei disso."],
    },
    lgwR: {
      hum: ["Eu e a {n} nunca nos demos bem, mas eu não escolhi por raiva. Escolhi pelo que eu vi hoje.", "A {n} é forte. Por isso ela precisava ir agora."],
      sha: ["Eu esperei semanas por esse batom. A {n} sabe por quê.", "A {n} pode deixar a peruca dela, que eu mando entregar."],
      pia: ["Eu e a {n}? Diferenças criativas. Ela criava problema, eu criava a saída dela.", "Eu escrevi o nome da {n} e o batom nem tremeu."],
      emo: ["Não foi vingança. Foi alívio. E eu tenho um pouco de vergonha de admitir isso.", "A {n} me tirava do sério, mas eu tremi na hora de escrever."],
    },
    lgwN: {
      hum: ["Foi a decisão mais difícil da minha vida aqui dentro. Escolhi a {n} pelo jogo, não pela pessoa.", "Eu ouvi todo mundo nos Bastidores e decidi sozinha. A {n} merecia mais tempo, mas não tinha."],
      sha: ["Batom na mão, poder na outra. A {n} entendeu o recado.", "Não foi pessoal com a {n}. Foi estratégico. Pessoal eu deixo para depois."],
      pia: ["Eu pensei, repensei e escrevi {n}. Errei uma letra, mas ela entendeu.", "Eu tirei a {n}. Agora preciso de um chá e de uma boa noite de sono."],
      emo: ["Segurar o batom parece poder. Na hora, parece só peso. A {n} vai fazer falta.", "Quando eu mostrei o nome da {n}, as minhas mãos estavam geladas."],
    },
    lgt2: {
      hum: ["A {n} ganhou o batom e mereceu. Mas a semana foi minha também, e isso ninguém apaga.", "Perder o lip sync para a {n} não é perder. Eu estava entre as duas melhores."],
      sha: ["A {n} ficou com o batom. Eu fiquei com a plateia.", "Parabéns para a {n}. Aproveita, que da próxima vez o batom é meu."],
      pia: ["Eu e a {n} dublamos tanto que o salto pediu demissão. O dela aguentou mais.", "Fiquei em segundo. Na minha cabeça, tem pódio e eu tô nele."],
      emo: ["Eu queria muito aquele batom. Mas ver a {n} feliz me pegou de jeito.", "Top 2 da semana e mesmo assim saí chorando. Eu sou assim."],
    },
    lgrisco: {
      hum: ["A {n} me deu mais uma semana. Eu vou fazer valer cada minuto.", "Fiquei nas mãos da {n} e ela confiou em mim. Isso pesa, no bom sentido."],
      sha: ["Eu fiquei porque a {n} é inteligente. Ela sabe que eu ainda vou ser útil.", "A {n} me salvou. Agora ela tem uma amiga poderosa. Ou uma inimiga a menos."],
      pia: ["Eu fiquei olhando para o batom igual a cachorro olhando frango assando.", "A {n} demorou tanto para mostrar o nome que eu envelheci duas temporadas."],
      emo: ["Ficar parada esperando o meu destino nas mãos de outra pessoa foi a pior coisa que eu vivi aqui.", "Quando a {n} mostrou o outro nome, minhas pernas sumiram."],
    },
    lgluto: {
      hum: ["A {n} era a minha pessoa aqui dentro. Eu vou continuar, mas agora é diferente.", "Eu devo muito à {n}. Vou honrar o que a gente começou."],
      sha: ["Tiraram a {n}. Ótimo. Agora eu não tenho mais motivo para ser boazinha.", "Quem escreveu o nome da {n} acabou de arrumar uma inimiga."],
      pia: ["Sem a {n} eu não tenho mais quem me avise que o cílio caiu.", "A {n} saiu e levou o meu carregador. E um pedaço do meu coração."],
      emo: ["Eu olhei para o espelho da {n} vazio e desmoronei.", "A gente prometeu chegar na final juntas. Agora eu chego por ela."],
    },
    lgtrai: {
      hum: ["A {n} quebrou a palavra comigo. Eu ainda acredito em gente, mas nela vai ser difícil.", "Eu confiei na {n}. Aprendi."],
      sha: ["A {n} me prometeu e me vendeu. Que bom que eu tenho memória boa.", "A palavra da {n} vale o mesmo que a peruca dela: nada."],
      pia: ["A {n} me prometeu lealdade. Eu devia ter pedido por escrito. Com firma reconhecida.", "Confiar na {n} foi o meu look mais arriscado da temporada."],
      emo: ["Doeu mais do que qualquer crítica dos jurados. A {n} olhou nos meus olhos e mentiu.", "Eu não esperava isso da {n}. De todo mundo, menos dela."],
    },
    lgquebrei: {
      hum: ["Eu prometi para a {n} e não cumpri. Não vou fingir que tá tudo bem.", "Eu errei com a {n}. Se ela ainda quiser ouvir, eu peço desculpa."],
      sha: ["Promessa de Bastidores é que nem glitter: some na primeira lavada. A {n} devia saber.", "Eu prometi para a {n}? Prometi. Eu também prometo emagrecer toda segunda."],
      pia: ["Eu e a {n} tínhamos um acordo. Eu esqueci onde guardei.", "Eu quebrei a promessa com a {n}. Pelo menos não quebrei o salto."],
      emo: ["Eu olho para a {n} e não consigo sustentar o olhar.", "Eu disse para a {n} que ela podia confiar em mim. E agora?"],
    },
  });
{
  const cs0 = confSubj;
  confSubj = function () {
    const L = cs0.apply(this, arguments);
    try {
      if (!S.as || !S.pol) return L;
      const me = S.me,
        rx = S.pol.rx && S.pol.rx.ep === S.ep && S.pol.rx.sn === (S.sn || 0) ? S.pol.rx : null,
        h = (S.hist[me] || [])[S.ep],
        no = [],
        tem = (x) => no.some((s) => s.x === x);
      if (rx) {
        const { w, x } = rx;
        if (w === me && x != null) {
          const bk = lgMem((e) => e.k == "culpa" && e.a === me && e.b === x && e.ep === S.ep).length ? "lgwA" : lgMem((e) => e.k == "acerto" && e.a === me && e.b === x && e.ep === S.ep).length ? "lgwR" : "lgwN";
          no.push({ k: "g", bk, x, t: "Sobre o nome que eu escrevi no batom", ic: "💄" });
        }
        if (h == "TOP2" && w != null && w !== me && cvIn(w)) no.push({ k: "w", bk: "lgt2", x: w, t: "Sobre perder o batom", ic: "🥈" });
        if (h == "BOTTOM" && cvIn(me) && w != null && w !== me && cvIn(w)) no.push({ k: "w", bk: "lgrisco", x: w, t: "Sobre ficar nas mãos delas", ic: "😰" });
        if (x != null && x !== me && lgMem((e) => e.k == "luto" && e.a === me && e.b === x && e.ep === S.ep).length && !tem(x)) no.push({ k: "g", bk: "lgluto", x, t: lgMem((e) => e.k == "luto" && e.a === me && e.b === x && e.ali).length ? "Sobre a aliada que eu perdi" : "Sobre a amiga que eu perdi", ic: "🕯️" });
      }
      const q = lgMem((e) => e.k == "quebra" && e.b === me && e.ep === S.ep && cvIn(e.a)).pop();
      if (q && !tem(q.a)) no.push({ k: "r", bk: "lgtrai", x: q.a, t: "Sobre quem quebrou a palavra comigo", ic: "💔" });
      const qe = lgMem((e) => e.k == "quebra" && e.a === me && e.ep === S.ep && cvIn(e.b)).pop();
      if (qe && !tem(qe.b)) no.push({ k: "r", bk: "lgquebrei", x: qe.b, t: "Sobre a promessa que eu quebrei", ic: "🤞" });
      if (!no.length) return L;
      // os assuntos do batom entram no lugar dos genéricos; "sobre quem saiu" some se já tem assunto sobre ela
      const fica = L.filter((s) => !(s.x != null && tem(s.x)));
      return [fica[0]].concat(no, fica.slice(1)).slice(0, 5);
    } catch (e) {
      console.error("[legado] confessionário", e);
      return L;
    }
  };
  // no All Stars "BOTTOM" não é dublar pela vida: é ficar nas mãos de quem venceu
  const ct0 = confTone;
  confTone = window.confTone = function () {
    if (!S || !S.as) return ct0.apply(this, arguments);
    const sv = { WIN: CFP.WIN, BOTTOM: CFP.BOTTOM, TOP2: CFP.TOP2 };
    Object.assign(CFP, { WIN: "venci a semana e fiquei com o batom", BOTTOM: "fiquei nas mãos das vencedoras", TOP2: "cheguei ao top 2 da semana" });
    try {
      return ct0.apply(this, arguments);
    } finally {
      Object.assign(CFP, sv);
    }
  };
}

// ---------- 6 · Werk Room: elas lembram ----------
{
  const f0 = fala;
  fala = function (i) {
    try {
      // o que aconteceu entre ela e você vem primeiro (camarim20.js); só depois a história dela
      const comVc = S && S.pol && lgMem((z) => z.ep >= S.ep - 3 && lgPar(z, S.me, i) && /quebra|cumpre|mentira|traicao|alianca|salvou/.test(z.k)).length;
      if (S && S.as && S.pol && i !== S.me && !comVc && Math.random() < 0.35) {
        const e = lgMem((z) => z.a === i && z.ep >= S.ep - 3 && z.ep < S.ep && /luto|culpa|respeito|brinde|abalo|ingrata|tregua/.test(z.k)).pop();
        if (e) {
          const b = LG_N(e.b),
            x = e.x != null ? cvN(e.x) : "",
            L = {
              luto: [`Ainda olho para o espelho da ${b} e ele tá vazio.`, e.por != null && cvIn(e.por) ? `A ${LG_N(e.por)} sabe o que fez com a ${b}.` : `Eu jogo pela ${b} agora.`],
              culpa: [`Eu não durmo direito desde que escrevi o nome da ${b}.`, `Se a ${b} assistir isso… desculpa, amiga.`],
              respeito: [`A ${b} e eu? A gente se odeia com muito respeito agora.`],
              brinde: [`Perdi o lip sync para a ${b} e ganhei uma irmã.`],
              abalo: [`A ${b} venceu de mim e levou a ${x} junto. Tá difícil olhar para ela.`],
              ingrata: [`Dizem que eu fui ingrata com a ${b}. Ingrata não: competitiva.`],
              tregua: [`A ${b} me salvou. Eu ainda não sei o que fazer com isso.`],
            };
          if (L[e.k]) return cvP(L[e.k]);
        }
      }
    } catch (x) {}
    return f0.apply(this, arguments);
  };
}

// a noite termina na mesma sala: depois do batom e do confessionário, os Bastidores mostram a repercussão
// (antes abria uma segunda sala inteira; no All Stars a conversa importante já aconteceu antes do lip sync)
{
  const ut0 = untuck;
  untuck = window.untuck = function () {
    try {
      const p = S && S.as && S.pol;
      const ok = p && p.done === cvKey() && p.rx && p.rx.ep === S.ep && !S.spec && S.qs.includes(S.me) && !ce().f;
      if (ok && S.cfe === S.ep && !p.rx.conv) return lgNoite();
      // antes do confessionário: o painel antigo de repercussão não entra por cima dele (vai para a noite, depois)
      if (ok) p.rx.vis = 1;
    } catch (e) {
      console.error("[legado] noite", e);
    }
    return ut0.apply(this, arguments);
  };
}
// "Ficar e conversar": a sala vira o Untucked de verdade (lounge16: andar, momentos 🥂, assuntos)
function lgConversa() {
  try {
    ++CVX.tok;
    S.pol.rx.conv = 1;
  } catch (e) {}
  untuck();
}
function lgNoite() {
  const p = S.pol,
    rx = p.rx,
    tk = ++CVX.tok;
  rx.vis = 1;
  gm("dock");
  A.innerHTML = "";
  for (const k in BUB) delete BUB[k];
  const oc = typeof u16Lugares == "function" ? u16Lugares() : {},
    ents = [{ id: S.me, me: 1, q: Q[S.me], x: 440, y: 122, dir: 1, name: "Você" }];
  Object.keys(oc).forEach((k) => {
    const s = U16SEAT[k];
    ents.push(qE(oc[k], { x: s.x, y: s.y, dir: s.dir, st: s, fixed: 1, sfr: s.s ? 5 : 0 }));
  });
  world({ kind: "cv20", cols: 30, rows: 17, fit: 1, bg: u16Bg, fx: u16Fx, top: u16Top, ents, props: [], btn: 0, hint: "", tick: (w) => w.ents.forEach((e) => e.st && e.st.s && !e.path.length && (e.sfr = 5)) });
  if (WD) WD.ctrl = false;
  let d = 900;
  rx.L.forEach(([i, t]) => {
    if (cvIn(i)) {
      setTimeout(() => tk === CVX.tok && say(i, t, 1), d);
      d += 2600;
    }
    S.log.push([cvIn(i) ? i : -1, t]);
  });
  const nx = S.qs.length <= 3 || S.ep + 1 >= 7,
    fim = () => {
      A.innerHTML = `<div class="u16-d so fim lg-noite"><div class=u16-f><span class=u16-tag>🌙 DEPOIS DO BATOM · EPISÓDIO ${S.ep + 1}</span>${
        rx.L.length ? `<ul class=lg-rx>${rx.L.slice(0, 3).map(([i, t]) => `<li>${av(Q[i], 30)}<span><b>${cvN(i)}:</b> “${t}”</span></li>`).join("")}</ul>` : ""
      }${(rx.cq || []).length ? `<ul class=u16-l>${rx.cq.slice(0, 3).map((t) => `<li>${t}</li>`).join("")}</ul>` : `<p class=u16-n>A sala fica em silêncio. Amanhã, todas lembram desta noite.</p>`}<p class=u16-n>${nx ? "Amanhã é a Grande Final." : `Restam ${S.qs.length} queens. Amanhã tem prova nova, e ninguém esquece o que aconteceu aqui.`}</p><div class="u16-o"><button type=button class="btn sm" onclick="lgConversa()"><b>🥂 Ficar e conversar</b><small>andar pela sala e falar com elas sobre a noite</small></button><button type=button class="btn sm" onclick="nxt()"><b>${nx ? "👑 Ir para a Grande Final" : "Ir dormir"} ▸</b><small>${nx ? "" : "próximo episódio"}</small></button></div></div></div>`;
    };
  if (typeof a16Fim == "function") a16Fim(fim);
  else fim();
}
