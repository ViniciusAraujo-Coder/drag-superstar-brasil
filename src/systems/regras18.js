// =====================================================================
// 13.0 · CADA TEMPORADA É OUTRA: regra da temporada, objetivo pessoal, memória e ritmo
// =====================================================================
// S.t18 guarda tudo da temporada:
//   { rg: regra, de: episódio em que ela começa, ob: objetivo, esp: { ep: episódio especial }, tr: tramas,
//     br: { queen: broches }, pre / pos: o que a regra decidiu nesta noite, nov: novidades da semana }
// Onde a regra entra na competição (chamado por run(), em core.js):
//   t18Nota(res, e)      antes de ordenar: quem ganha ou perde nota
//   t18Pos(ord, res, e)  depois de ordenar: quem escapa do bottom. A nota de ninguém muda, só o lugar.
// A história das temporadas anteriores fica em dsb_mem18, e ela evita repetir regra, trama e episódio especial.
// Sem navegador (simulações), cada escolha é sorteada e nenhuma tela abre.
// =====================================================================
const T18 = { dom: typeof HTMLElement != "undefined" && typeof document != "undefined" && !!document.getElementById("game"), fila: [], el: null };
const t18Mem = () => {
  try {
    const m = JSON.parse(localStorage.getItem("dsb_mem18")) || {};
    return { s: m.s || [] };
  } catch (e) {
    return { s: [] };
  }
};
const t18T = () => {
  const T = (S && S.qs && !S.mm && S.t18) || null;
  if (T && !T18R[T.rg]) T.rg = S.as ? "trono" : "publico"; // jogo salvo com uma regra que saiu do jogo
  return T;
};
const t18On = (k) => {
  const T = t18T();
  return !!(T && T.rg === k && S.ep >= T.de);
};
const t18Rel = (i, d) => i !== S.me && S.rel[i] != null && (S.rel[i] = syCl(S.rel[i] + d, 0, 1000));
const t18Add = (k, d) => (k == "fame" ? (S.fame[S.me] = syCl(S.fame[S.me] + d, 0, 100)) : k == "prep" ? (S.prep = syCl((S.prep || 0) + d, -10, 30)) : (S[k] = syCl((S[k] || 0) + d, 0, 100)));
const t18Pt = (n) => `${n} ${Math.abs(n) == 1 ? "ponto" : "pontos"}`;
const t18Eu = () => !S.spec && syIn(S.me);
const t18Nov = (ic, t) => (S.t18.nov = S.t18.nov || []).push([ic, t]);
// afinidade de a por b, de -1 a 1 (a mesma conta que forma as equipes)
const t18Af = (a, b) => {
  try {
    return eq16Af(a, b);
  } catch (e) {
    return 0;
  }
};

// ---------- AS REGRAS ----------
// f: "c" clássica · "a" All Stars · "ca" as duas · ini: boa para a primeira temporada de todas
const T18R = {
  times: { f: "c", ic: "🏠", n: "Casas rivais", c: "#ff9f43", t: "Duas casas até a metade da temporada.", li: [["📊", "A casa com a pior média da semana entrega as duas do lip sync."], ["🛡️", "Se a sua casa vence, você não dubla. Mesmo indo mal."], ["✂️", "No episódio 5 as casas acabam, e é cada uma por si."]] },
  acumula: { f: "c", ic: "🧮", n: "Ninguém sai. Ainda.", c: "#3ddc97", t: "Nas duas primeiras semanas a luz não apaga.", li: [["📈", "Tudo vale ponto desde o primeiro dia."], ["✂️", "No começo do episódio 3 vem o corte: a última da tabela sai sem dublar."], ["👀", "Quem relaxar agora descobre depois."]] },
  segredo: { f: "ca", ic: "🕵️", n: "Tem uma infiltrada", c: "#c38bff", t: "Uma de vocês trabalha para a produção.", li: [["📎", "Toda semana chega uma pista verdadeira."], ["🎯", "Uma acusação por episódio, no botão Temporada."], ["🏅", "Quem descobre ganha um broche. Quem acusa errado ganha uma inimiga."]] },
  moeda: { f: "ca", ic: "🪙", n: "Tudo tem preço", c: "#ffd24a", t: "Cada resultado paga em fichas.", li: [["💰", "Vitória 3 · destaque 2 · salva 1."], ["🛒", "Compre ensaio, descanso ou um broche (+4 na nota de uma noite)."], ["👛", "As outras também juntam. E também compram."]] },
  publico: { f: "ca", ini: 1, ic: "📣", n: "O público salva uma", c: "#ff4fa8", t: "Entre as três piores da noite, o público protege uma.", li: [["⭐", "Escapa a que tiver mais fama."], ["🎥", "Confessionário, barraco e carisma viram estratégia."], ["😶", "Ir bem e ser esquecida ficou perigoso."]] },
  madrinha: { f: "c", ini: 1, ic: "🫶", n: "Madrinha da semana", c: "#2fd4c4", t: "A vencedora de uma semana protege alguém na outra.", li: [["🛡️", "A protegida não vai ao lip sync."], ["🙅", "Ninguém protege a si mesma."], ["🤝", "Amizade com quem ganha passou a valer muito."]] },
  trono: { f: "a", ic: "🪑", n: "Defesa do trono", c: "#ffd24a", t: "Quem vence o Lip Sync pelo Legado senta no trono.", li: [["🛡️", "Na semana seguinte, o nome dela não pode ir para o batom."], ["⚔️", "Vencer duas seguidas derruba o trono: ela perde a proteção."], ["🎯", "Quem está sentada vira assunto."]] },
  juri: { f: "a", ic: "🗳️", n: "As eliminadas decidem", c: "#ff5f7a", t: "Quem sai não vai embora: assiste, lembra e vota.", li: [["💄", "Todo nome escrito no batom vira um voto na final."], ["💗", "Cada voto soma na nota da finalista escolhida."], ["🧠", "Importa quem você tira. E como você trata quem fica."]] },
  relicario: { f: "a", ic: "🎖️", n: "Contas antigas", c: "#7ae0ff", t: "O passado de cada uma entra em jogo.", li: [["💎", "Quem nunca venceu uma temporada começa com um broche: +4 na nota de uma noite."], ["👑", "Campeã não ganha nada. Já tem coroa."], ["🎲", "O broche ajuda, mas não salva ninguém do bottom."]] },
};
const T18BR = ["times", "relicario", "segredo", "moeda"]; // regras em que broche existe

// ---------- OS OBJETIVOS ----------
// est() devolve [texto do andamento, 1 cumprido · -1 perdido · 0 em aberto]; fim: 1 só decide no fim da temporada
const t18H = () => (S.hist[S.me] || []).filter((x) => x);
const t18Fin = () => (S.fn || S.win != null) && syIn(S.me);
const T18O = {
  limpa: { ic: "🧼", n: "Ficha limpa", d: "Chegar à final sem cair no bottom.", ti: "A Intocável", est: () => (t18H().includes("BOTTOM") || t18H().includes("ELIM") ? ["Você já caiu no bottom", -1] : t18Fin() ? ["Final sem nenhum bottom", 1] : ["Nenhum bottom até aqui", 0]) },
  vila: { ic: "😈", n: "Vilã querida", d: "Terminar com 75 de fama e três queens que não te suportam.", ti: "A Vilã Querida", fim: 1, est: () => {
    const n = Q.filter((q) => q.id !== S.me && S.rel[q.id] < 250).length, f = Math.round(S.fame[S.me]);
    return [`Fama ${f}/75 · ${n}/3 desafetos`, f >= 75 && n >= 3 ? 1 : 0];
  } },
  amiga: { ic: "👯", n: "Duas na final", d: "Chegar à final ao lado de uma amiga.", ti: "A Leal", est: () => {
    const x = S.t18.obx;
    return x == null ? ["Escolha a amiga", 0] : !syIn(x) || !syIn(S.me) ? [`${nm1(syIn(x) ? S.me : x)} ficou pelo caminho`, -1] : t18Fin() ? [`Você e ${nm1(x)} na final`, 1] : [`Você e ${nm1(x)} seguem no jogo`, 0];
  } },
  volta: { ic: "🔥", n: "Volta por cima", d: "Cair no bottom, sobreviver e depois vencer uma prova.", ti: "A Fênix", est: () => {
    const h = t18H(), b = h.indexOf("BOTTOM");
    return b < 0 ? ["Falta o tombo. Ele costuma vir sozinho", 0] : h.slice(b + 1).includes("WIN") ? ["Caiu, levantou e venceu", 1] : ["Já caiu. Agora falta vencer", 0];
  } },
  boca: { ic: "👄", n: "Dona da dublagem", d: "Vencer dois lip syncs.", ti: "A Voz da Noite", est: () => {
    const n = (S.as ? t18H().filter((x) => x == "WIN").length : (S.lsw || {})[S.me] || 0);
    return [`${Math.min(2, n)} de 2 lip syncs`, n >= 2 ? 1 : 0];
  } },
  guarda: { ic: "🦎", n: "Nunca a mesma", d: "Desfilar em cinco categorias de look diferentes.", ti: "A Camaleoa", est: () => {
    const n = new Set(m17Hist(S.me).filter((h) => h.ep >= 0).map((h) => h.c)).size;
    return [`${Math.min(5, n)} de 5 categorias`, n >= 5 ? 1 : 0];
  } },
  paz: { ic: "🕊️", n: "Sem inimigas", d: "Chegar à final sem ninguém no elenco de mal com você.", ti: "A Diplomata", est: () => {
    const n = Q.filter((q) => q.id !== S.me && S.rel[q.id] < 300).length;
    return t18Fin() && !n ? ["Na final, e em paz com todas", 1] : [n ? `${n} ${n == 1 ? "queen está" : "queens estão"} de mal com você` : "Todas em paz com você", 0];
  } },
  serie: { ic: "🏆", n: "Colecionadora", d: "Vencer três provas principais.", ti: "A Máquina", est: () => {
    const n = t18H().filter((x) => x == "WIN").length;
    return [`${Math.min(3, n)} de 3 vitórias`, n >= 3 ? 1 : 0];
  } },
  melhor: { ic: "📈", n: "Melhor do que antes", d: "Superar a sua melhor colocação até hoje.", ti: "A Evoluída", as: 1, fim: 1, est: () => {
    const m = S.t18.pb, p = S.win === S.me ? 1 : (() => {
      try {
        const r = rk().find((x) => x[0] === S.me);
        return r && +r[1] ? +r[1] : S.qs.length;
      } catch (e) {
        return S.qs.length;
      }
    })();
    return S.win != null || !syIn(S.me) ? [`${p}º agora, ${m}º antes`, p < m ? 1 : -1] : [`Sua marca é o ${m}º lugar`, S.qs.length < m ? 1 : 0];
  } },
};
function t18Obj(fim) {
  const T = S.t18,
    o = T && T18O[T.ob];
  if (!o) return null;
  if (T.obr) return { o, t: T.obt, r: T.obr };
  let [t, r] = o.est();
  if (o.fim && !fim) r = 0;
  if (fim && !r) r = -1;
  if (r && !T.obr) {
    T.obr = r;
    T.obt = t;
    if (r > 0 && t18Eu()) t18Add("fame", 5);
  }
  return { o, t, r };
}

// ---------- a criação da temporada ----------
const t18Livre = (L, usados, n) => {
  const f = L.filter((k) => !usados.slice(-n).includes(k));
  return f.length ? f : L;
};
function t18Cria() {
  if (!S || S.mm || S.t18) return;
  const M = t18Mem(),
    as = !!S.as,
    prim = !as && !M.s.length && S.modo == "hist", // a primeira temporada de todas começa simples
    G = (() => {
      try {
        return hofQ();
      } catch (e) {
        return {};
      }
    })(),
    L = Object.keys(T18R).filter((k) => T18R[k].f.includes(as ? "a" : "c") && (!prim || T18R[k].ini)),
    T = (S.t18 = { rg: P(t18Livre(L, M.s.map((x) => x.rg), as ? 2 : 4)), de: prim ? 1 : 0, br: {}, nov: [], esp: {}, tr: [], mo: {}, pi: [], v: 1 });
  // a sua melhor colocação até hoje (para o objetivo do All Stars)
  const g = G[Q[S.me].uid],
    ps = g ? g.e.map((x) => ((x.pl || "").includes("Venc") ? 1 : +x.pos)).filter((x) => x > 0) : [];
  T.pb = ps.length ? Math.min(...ps) : null;
  t18Arma();
  typeof t18Especiais == "function" && t18Especiais(M, prim);
  typeof t18Tramas == "function" && t18Tramas(M, prim);
  // quem você foi nas outras temporadas: os jurados já viram essa roupa
  const v = M.s.filter((x) => x.uid === Q[S.me].uid && x.cat != null).slice(-1)[0];
  if (v && !m17Hist(S.me).length) {
    m17Hist(S.me).push({ ep: -9, c: v.cat }, { ep: -8, c: -1 });
    T.fama = { cat: v.cat, ti: v.ok ? v.ob : null };
  }
  if (!T18.dom) {
    const ob = Object.keys(T18O).filter((k) => k != "melhor");
    T.ob = P(ob);
    if (T.ob == "amiga") T.obx = P(S.qs.filter((x) => x !== S.me));
  }
}
// o que a regra precisa ter pronto antes de começar
function t18Arma() {
  const T = S.t18;
  Object.assign(T, { br: {}, casa: null, casaN: null, mole: null, pi: [], mo: {}, prot: null, trono: null });
  if (T.rg == "times") {
    const L = S.qs.slice().sort(() => Math.random() - 0.5);
    T.casa = {};
    L.forEach((i, k) => (T.casa[i] = k % 2));
    const nomes = [["Casa Paetê", "Casa Veludo"], ["Casa Navalha", "Casa Pluma"], ["Casa Trovão", "Casa Cetim"]];
    T.casaN = P(nomes);
  }
  if (T.rg == "segredo") T.mole = P(S.qs.filter((x) => x !== S.me));
  if (T.rg == "relicario") {
    let G = {};
    try {
      G = hofQ();
    } catch (e) {}
    S.qs.forEach((i) => {
      const g = G[Q[i].uid];
      if (!g || !g.crowns) T.br[i] = 1;
    });
  }
}

// ---------- o que a regra decide na noite ----------
function t18Nota(res, e) {
  const T = t18T();
  if (!T) return;
  T.pre = [];
  T.pos = [];
  // broche: um empurrão na nota daquela noite, nunca uma saída do bottom
  if (!e.f && S.ep >= T.de && S.qs.length > 4)
    S.qs.forEach((i) => {
      if (!(T.br[i] > 0) || !res[i]) return;
      const h = (S.hist[i] || []).filter((x) => x).slice(-1)[0],
        quer = i === S.me && T18.dom && t18Eu() ? T.usar === S.ep : Math.random() < (/BOTTOM|LOW/.test(h || "") ? 0.5 : 0.15);
      if (!quer) return;
      T.br[i]--;
      res[i].t += 4;
      T.pre.push(["💎", `${i === S.me ? "Você usou o seu broche" : nm1(i) + " usou um broche"}: +4 na nota desta noite.`]);
    });
  if (t18On("segredo") && T.mole != null && !T.moleF && res[T.mole]) res[T.mole].t += 3;
  if (e.f && t18On("juri") && T.vt) Object.entries(T.vt.n).forEach(([i, n]) => res[i] && (res[i].t += n * 1.4));
}
// tira i do bottom, trocando de lugar com a última que não está protegida
function t18Livra(ord, i, imune) {
  const n = ord.length,
    p = ord.indexOf(i),
    topo = S.as ? 2 : n >= 6 ? 3 : 2;
  if (p < n - 2) return 0;
  for (let k = n - 3; k >= topo; k--)
    if (!imune.has(ord[k])) {
      [ord[k], ord[p]] = [ord[p], ord[k]];
      return 1;
    }
  return 0;
}
function t18Pos(ord, res, e) {
  const T = t18T(),
    n = ord.length;
  if (!T || e.f || S.ep < T.de || n < 5) return;
  const im = new Set(),
    nm = (i) => (i === S.me ? "você" : nm1(i));
  // casas: as duas do lip sync saem da casa que perdeu
  if (T.rg == "times" && T.casa && S.ep < 4) {
    const md = [0, 1].map((c) => {
      const L = ord.filter((i) => T.casa[i] == c);
      return L.length ? L.reduce((a, i) => a + res[i].t, 0) / L.length : 99;
    });
    const pd = md[0] < md[1] ? 0 : 1,
      L = ord.slice(3).filter((i) => T.casa[i] == pd);
    T.casaV = 1 - pd;
    if (L.length >= 2) {
      const dois = L.slice(-2);
      dois.forEach((i) => ord.push(ord.splice(ord.indexOf(i), 1)[0]));
      T.pre.push(["🏠", `${T.casaN[1 - pd]} venceu a semana. As duas do lip sync vão sair da ${T.casaN[pd]}.`]);
    }
    ord.forEach((i) => T.casa[i] == 1 - pd && im.add(i));
  }
  if (T.rg == "trono" && T.trono != null && syIn(T.trono)) im.add(T.trono);
  if (T.rg == "madrinha" && T.prot && T.prot.ep === S.ep && syIn(T.prot.i)) im.add(T.prot.i);
    [...im].forEach((i) => {
    if (ord.indexOf(i) < n - 2 || !t18Livra(ord, i, im)) return;
    const pq = T.trono === i ? ["🪑", `O trono livrou ${nm(i)} do batom.`] : T.prot && T.prot.i === i ? ["🫶", `${nm(T.prot.por)[0].toUpperCase() + nm(T.prot.por).slice(1)} protegeu ${nm(i)}. Sem isso, era lip sync.`] : null;
    if (pq) T.pos.push(pq);
  });
  // o público: entre as três piores, escapa a mais famosa
  if (T.rg == "publico" && n >= 6) {
    const tres = ord.slice(-3),
      fv = tres.slice().sort((a, b) => S.fame[b] - S.fame[a])[0];
    if (ord.indexOf(fv) >= n - 2 && t18Livra(ord, fv, im)) T.pos.push(["📣", `O público salvou ${nm(fv)}: era a mais querida entre as três piores.`]);
    else T.pos.push(["📣", `O público protegeu ${nm(fv)}. Ela já estava fora do lip sync.`]);
  }
}

// ---------- a virada do episódio ----------
// roda uma vez por episódio, antes de a sala abrir. Devolve 1 quando o corte levou você embora.
function t18Vira() {
  const T = t18T();
  if (!T || T.vir === S.ep) return 0;
  T.vir = S.ep;
  T.nov = [];
  const an = S.ep - 1,
    h = (i) => (S.hist[i] || [])[an],
    foi = Object.keys(S.eep || {}).map(Number).filter((i) => S.eep[i] === an && !syIn(i));
  if (an < 0) return 0;
  const vale = an >= T.de;
  if (T.rg == "moeda" && vale) {
    S.qs.forEach((i) => {
      const g = { WIN: 3, TOP2: 3, HIGH: 2, SAFE: 1 }[h(i)] || 0;
      T.mo[i] = (T.mo[i] || 0) + g;
      if (i === S.me) g && t18Nov("🪙", `Você recebeu ${g} ${g == 1 ? "ficha" : "fichas"}. Total: ${T.mo[i]}.`);
      else if (T.mo[i] >= 5 && !T.br[i] && S.qs.length > 4 && Math.random() < 0.6) {
        T.mo[i] -= 5;
        T.br[i] = 1;
        t18Nov("💎", `${nm1(i)} comprou um broche.`);
      }
    });
  }
  // com quatro na disputa não há para onde trocar: a proteção termina, e isso é dito
  if (S.qs.length < (T.rg == "publico" ? 6 : 5) && !T.acabou && ["trono", "madrinha", "publico", "relicario", "moeda"].includes(T.rg)) {
    T.acabou = 1;
    T.trono = null;
    if (!S.fn) t18Nov("🔓", "Sobraram poucas. Daqui até a final, não há mais broche nem proteção.");
  }
  if (T.rg == "trono" && vale && !T.acabou) {
    const w = S.v && S.qs.includes(S.v[0]) ? S.v[0] : null,
      dn = T.trono;
    if (w != null) {
      T.trono = dn === w ? null : w;
      t18Nov("🪑", dn === w ? `${nm1(w)} venceu duas seguidas e o trono caiu. Esta semana ninguém está protegida.` : `${w === S.me ? "Você está" : nm1(w) + " está"} no trono: esse nome não vai para o batom.`);
    }
  }
  if (T.rg == "segredo" && T.mole != null && !T.moleF && !syIn(T.mole)) {
    T.moleF = 2;
    t18Nov("🕵️", `${nm1(T.mole)} era a infiltrada. Saiu com o segredo e com a mala.`);
  }
  if (T.rg == "times" && S.ep == 4) t18Nov("✂️", "As casas acabaram. Agora é cada uma por si.");
  if (T.rg == "madrinha" && !S.fn && !T.acabou) {
    const w = S.qs.find((i) => h(i) == "WIN");
    T.prot = null;
    if (w != null && (w !== S.me || !T18.dom || S.spec)) {
      const L = S.qs.filter((x) => x !== w).sort((a, b) => t18Af(w, b) - t18Af(w, a));
      T.prot = { ep: S.ep, i: L[0], por: w };
      t18Nov("🫶", `${nm1(w)} venceu e protege ${L[0] === S.me ? "você" : nm1(L[0])} esta semana.`);
    } else if (w === S.me) T.protEu = S.ep;
  }
  // o corte: a última da tabela sai sem dublar
  if (T.rg == "acumula" && S.ep == 2 && !T.corte) {
    const L = S.qs.slice().sort((a, b) => S.pts[a] - S.pts[b] || S.stars[a] - S.stars[b] || Math.random() - 0.5),
      x = L[0];
    T.corte = [x, S.pts[x]];
    S.hist[x][S.ep] = "ELIM";
    S.qs = S.qs.filter((i) => i !== x);
    S.elo.push(x);
    (S.eep = S.eep || {})[x] = S.ep;
    syChr("elim", { a: x, b: L[1], t: `${Q[x].n} saiu no corte: última da tabela, com ${t18Pt(S.pts[x])}` });
    if (x === S.me) return 1;
    t18Nov("✂️", `O corte levou ${nm1(x)}: última da tabela, com ${t18Pt(S.pts[x])}.`);
  }
  if (S.fn && T.rg == "juri" && !T.vt) t18Votos();
  if (T.rg == "segredo" && !S.fn) t18Pista();
  typeof t18TrVira == "function" && t18TrVira(foi);
  const ob = t18Obj();
  if (ob && ob.r && !T.obv) {
    T.obv = 1;
    t18Nov(ob.r > 0 ? "🏅" : "🕳️", ob.r > 0 ? `Objetivo cumprido: ${ob.o.n}. +5 de fama.` : `O objetivo “${ob.o.n}” ficou para outra temporada.`);
  }
  return 0;
}
// a final do All Stars: quem saiu vota em quem respeitou
function t18Votos() {
  const n = {},
    L = [];
  S.qs.forEach((i) => (n[i] = 0));
  const fora = [...new Set(S.elo)].filter((x) => !syIn(x));
  fora.forEach((x) => {
    if (x === S.me) return;
    const f = S.qs.slice().sort((a, b) => t18Af(x, b) + (Q[b].s.atu - 55) / 160 - t18Af(x, a) - (Q[a].s.atu - 55) / 160)[0];
    n[f]++;
    L.push([x, f]);
  });
  S.t18.vt = { n, L };
}

// ---------- a infiltrada ----------
const T18TP = { doce: "Quem convive diz que ela é um doce.", debochada: "Ela não perde um deboche.", "dramática": "Com ela, tudo vira cena.", vaidosa: "Ela se olha em qualquer superfície que brilhe.", misteriosa: "Ela fala pouco e olha muito.", festeira: "Se tem música, ela já está dançando.", "caótica": "Onde ela passa, alguma coisa cai.", raiz: "Ela resolve tudo com um ditado." };
function t18Fatos(m) {
  const q = Q[m],
    F = [];
  Object.keys(q.s).forEach((k) => {
    if (q.s[k] >= 60) F.push([`Ela manda bem em ${L[k].toLowerCase()}.`, (i) => Q[i].s[k] >= 60]);
    if (q.s[k] <= 48) F.push([`${L[k]} não é o forte dela.`, (i) => Q[i].s[k] <= 48]);
  });
  const h = (i) => (S.hist[i] || []).filter((x) => x);
  if (h(m).length >= 2) {
    F.push(h(m).includes("BOTTOM") ? ["Ela já esteve no bottom.", (i) => h(i).includes("BOTTOM")] : ["Ela nunca caiu no bottom.", (i) => !h(i).includes("BOTTOM")]);
    F.push(S.stars[m] ? ["Ela já venceu alguma coisa nesta temporada.", (i) => S.stars[i] > 0] : ["Ela ainda não venceu nada nesta temporada.", (i) => !S.stars[i]]);
  }
  const t = psT(m);
  T18TP[t] && F.push([T18TP[t], (i) => psT(i) === t, 1]);
  return F;
}
function t18Pista() {
  const T = S.t18;
  if (T.mole == null || T.moleF) return;
  const ant = T.pi.length ? T.pi[T.pi.length - 1].c : S.qs.filter((x) => x !== S.me),
    c0 = ant.filter(syIn),
    ditas = T.pi.map((p) => p.t),
    F = t18Fatos(T.mole)
      .filter((f) => !ditas.includes(f[0]))
      .map((f) => ({ t: f[0], c: c0.filter(f[1]), w: f[2] || 0 }))
      .filter((f) => f.c.length < c0.length && f.c.length > (T.pi.length > 3 ? 0 : 1))
      .sort((a, b) => b.c.length - a.c.length + (a.w - b.w) * 3);
  let p = F[0];
  if (!p) {
    const x = P(c0.filter((i) => i !== T.mole));
    if (x == null) return;
    p = { t: `Pode riscar ${nm1(x)} da lista.`, c: c0.filter((i) => i !== x) };
  }
  T.pi.push({ t: p.t, c: p.c, ep: S.ep });
  t18Nov("📎", `Pista ${T.pi.length}: ${p.t}`);
}
function t18Acusa(x) {
  const T = S.t18;
  if (T.acu === S.ep || T.moleF || !syIn(x)) return;
  T.acu = S.ep;
  if (x === T.mole) {
    T.moleF = 1;
    T.br[S.me] = (T.br[S.me] || 0) + 1;
    t18Add("fame", 6);
    syChr("arc", { a: S.me, b: x, t: `${Q[S.me].n} descobriu que ${Q[x].n} era a infiltrada da produção` });
    t18Carta({ c: "#c38bff", sup: "A infiltrada", tt: `Era ${nm1(x)}`, av: [x], tx: [P(["“Eu pedi um crachá discreto. Vocês me deram um rosa.”", "“Seis semanas fingindo que não sabia onde ficava a tomada. Seis.”"]), "Ela continua na competição, agora sem informação privilegiada."], li: [["💎", "Você ganhou um broche"], ["⭐", "+6 de fama"]] });
  } else {
    t18Rel(x, -90);
    t18Carta({ c: "#c38bff", sup: "Acusação", tt: `Não era ${nm1(x)}`, av: [x], tx: [P(["“Eu? EU? Eu nem sei o wi-fi daqui!”", "“Você acabou de gastar a minha simpatia. Era pouca, mas era sua.”"])], li: [["💔", `${nm1(x)} não vai esquecer isso`]] });
  }
  save();
}

// ---------- as cartas: uma tela por assunto ----------
// { c cor · sup · tt título · ic · av [queens] · tx [parágrafos] · li [[ícone, texto]] · op [[rótulo, detalhe, fn, imagem]] · go · html }
function t18Carta(o, cb) {
  if (!T18.dom) {
    const p = o.op && o.op.length ? P(o.op) : null;
    p && p[2] && p[2]();
    return cb && cb();
  }
  T18.fila.push([o, cb]);
  t18Anda();
}
function t18Anda() {
  if (T18.el || !T18.fila.length) return;
  if (CINE.on || (T15.ov && T15.ov !== T18.el) || G.paused) return void (T18.tm || (T18.tm = setTimeout(() => ((T18.tm = 0), t18Anda()), 250)));
  const [o, cb] = T18.fila.shift(),
    el = (T18.el = t15Ov("t18", "")),
    im = (x, z) => (typeof x == "object" ? av(x, z) : av(Q[x], z)),
    t0 = performance.now();
  el.style.setProperty("--c", o.c || "#ffd24a");
  el.innerHTML = `<div class="t18-c${o.largo || (o.op && o.op.length > 6) ? " lg" : ""}" role=dialog aria-label="${g9Esc(o.tt)}"><header>${o.ic ? `<span class=t18-ic aria-hidden=true>${o.ic}</span>` : ""}<div><small>${o.sup || ""}</small><b>${o.tt}</b></div></header><div class=t18-m>${o.av && o.av.length ? `<div class=t18-av>${o.av.map((x) => im(x, o.av.length > 2 ? 64 : 120)).join("")}</div>` : ""}<div class=t18-t>${(o.tx || []).map((t) => `<p>${t}</p>`).join("")}${o.li && o.li.length ? `<ul${o.li.length > 5 ? " class=mt" : ""}>${o.li.map(([ic, t], k) => `<li style="--k:${k}"><b aria-hidden=true>${ic}</b><span>${t}</span></li>`).join("")}</ul>` : ""}</div></div>${o.html || ""}${
    o.op ? `<div class="t18-o${o.op.length > 4 ? " mt" : ""}">${o.op.map((p, k) => `<button type=button class=btn data-k=${k}>${p[3] != null ? im(p[3], 44) : ""}<span><b>${p[0]}</b>${p[1] ? `<small>${p[1]}</small>` : ""}</span></button>`).join("")}</div>` : ""
  }<footer>${o.ex ? `<button type=button class="btn sm ghost" data-ex=1>${o.ex[0]}</button>` : ""}${o.op ? "" : `<button type=button class="btn t18-go">${o.go || "Continuar ▸"}</button>`}</footer></div>`;
  const B = [...el.querySelectorAll(".t18-o .btn")];
  let sel = 0;
  const marca = () => B.forEach((b, k) => b.classList.toggle("on", k == sel)),
    fecha = (f) => {
      if (T18.el !== el) return;
      T18.el = null;
      typeof sfx == "function" && sfx("tick");
      t15OvFim(el, () => {
        f && f();
        cb && cb();
        t18Anda();
      });
    },
    vai = () => performance.now() - t0 > 450 && fecha();
  B.forEach((b, k) => (b.onclick = () => fecha(o.op[k][2])));
  const g = el.querySelector(".t18-go"),
    x = el.querySelector("[data-ex]");
  if (g) g.onclick = () => fecha();
  if (x) x.onclick = () => fecha(o.ex[1]);
  T15.ovTick = null;
  T15.ovKey = (k, ev) => {
    if (ev && ev.repeat) return;
    const n = B.length;
    if (n && /^[1-9]$/.test(k) && B[k - 1]) return B[k - 1].click();
    if (n && /^arrow(left|up)$|^[aw]$/.test(k)) sel = (sel + n - 1) % n;
    else if (n && /^arrow(right|down)$|^[sd]$/.test(k)) sel = (sel + 1) % n;
    else if (k == "e" || k == " " || k == "enter") return n ? performance.now() - t0 > 450 && B[sel].click() : vai();
    marca();
    if (n && B[sel].scrollIntoView) B[sel].scrollIntoView({ block: "nearest" });
  };
  marca();
  typeof sfx == "function" && sfx("pop");
}

// ---------- as cartas do começo do episódio ----------
function t18CartaRegra(cb) {
  const T = S.t18,
    r = T18R[T.rg],
    ant = t18Mem().s.slice(-1)[0];
  const li = r.li.slice();
  if (T.casa) li.push(["📍", `Você é da <b>${T.casaN[T.casa[S.me]]}</b>, com ${S.qs.filter((i) => i !== S.me && T.casa[i] == T.casa[S.me]).map(nm1).join(", ")}.`]);
  if (T.rg == "segredo" && T.pi[0]) li.push(["📎", `Pista 1: ${T.pi[0].t}`]);
  if (T.rg == "relicario") li.push(["📍", T.br[S.me] ? "Você tem um broche." : "Você já foi coroada: começa sem broche."]);
  t18Carta(
    {
      c: r.c,
      ic: r.ic,
      sup: `${S.as ? "All Stars" : "Regra da temporada"} · Tina, no megafone`,
      tt: r.n,
      tx: [r.t],
      li,
      go: "Entendi ▸",
      ex: !T.troca && !S.ep ? ["🎲 Sortear outra regra", () => t18Troca(cb)] : null,
    },
    () => T.trocou !== 1 && cb(),
  );
}
// uma troca por temporada, só antes de começar
function t18Troca(cb) {
  const T = S.t18,
    L = Object.keys(T18R).filter((k) => T18R[k].f.includes(S.as ? "a" : "c") && k !== T.rg);
  T.troca = 1;
  T.trocou = 1;
  T.nov = []; // a pista da regra antiga não vale mais
  T.rg = P(L);
  t18Arma();
  if (T.rg == "segredo") t18Pista();
  setTimeout(() => {
    T.trocou = 0;
    t18CartaRegra(cb);
  }, 0);
}
function t18CartaObj(cb) {
  const T = S.t18,
    us = t18Mem().s.map((x) => x.obk).filter(Boolean),
    L = Object.keys(T18O).filter((k) => (k != "melhor" || (S.as && T.pb > 1)) && !(k == "limpa" && S.ep > 0 && t18H().includes("BOTTOM"))),
    f = t18Livre(L, us, 3).sort(() => Math.random() - 0.5),
    tres = (S.as && T.pb > 1 && !us.slice(-1).includes("melhor") ? ["melhor"] : []).concat(f.filter((k) => k != "melhor")).slice(0, 3);
  t18Carta(
    {
      c: "#ff4fa8",
      ic: "🎯",
      sup: "Só entre você e o espelho",
      tt: "O que você veio buscar?",
      tx: ["A coroa é uma só. Escolha outra coisa que também valha a temporada."],
      op: tres.map((k) => [`${T18O[k].ic} ${T18O[k].n}`, T18O[k].d, () => (T.ob = k)]).concat([["👑 Só a coroa", "Sem objetivo pessoal.", () => (T.ob = "")]]),
    },
    () => {
      if (T.ob != "amiga") return cb();
      const am = S.qs.filter((x) => x !== S.me).sort((a, b) => S.rel[b] - S.rel[a]).slice(0, 4);
      t18Carta({ c: "#ff4fa8", ic: "👯", sup: "Duas na final", tt: "Quem vai com você?", op: am.map((i) => [nm1(i), rl(i), () => (T.obx = i), i]) }, cb);
    },
  );
}
// a semana, em uma carta; e o que só você decide
function t18Cartas(cb) {
  const T = t18T();
  if (!T || !t18Eu() || T.cg === S.ep || !T18.dom) return cb && cb();
  T.cg = S.ep;
  const F = [];
  if (S.ep === T.de) F.push(t18CartaRegra, t18CartaObj);
  if (T.nov.length && !(S.ep === T.de && T.rg == "segredo" && T.nov.length < 2))
    F.push((n) => t18Carta({ c: T18R[T.rg].c, ic: "🗓️", sup: S.fn ? "Grande Final" : `Episódio ${S.ep + 1} · ${T18R[T.rg].n}`, tt: "O que mudou", li: T.nov.slice(0, 5), go: "Entendi ▸" }, n));
  if (S.fn && T.vt)
    F.push((n) =>
      t18Carta({ c: T18R.juri.c, ic: "🗳️", sup: "As eliminadas decidem", tt: "Os votos", tx: ["Cada voto soma na nota da final."], li: T.vt.L.map(([x, f]) => ["💄", `${nm1(x)} votou em <b>${f === S.me ? "você" : nm1(f)}</b>.`]) }, n),
    );
  if (T.protEu === S.ep)
    F.push((n) =>
      t18Carta({ c: T18R.madrinha.c, ic: "🫶", sup: "Madrinha da semana", tt: "Quem você protege?", tx: ["Você venceu. Ela não vai ao lip sync esta semana, aconteça o que acontecer."], op: S.qs.filter((x) => x !== S.me).map((i) => [nm1(i), rl(i), () => ((T.prot = { ep: S.ep, i, por: S.me }), t18Rel(i, 90)), i]) }, n),
    );
  if (typeof a19Tem == "function" && a19Tem()) F.push(a19Carta); // 14.0: a audiência do episódio anterior
  if (typeof t18EspAbre == "function" && T.esp[S.ep]) F.push(t18EspAbre);
  if (typeof t18Visita == "function" && T.vis && T.vis.ep === S.ep) F.push(t18Visita);
  const passo = () => {
    const f = F.shift();
    f ? f(passo) : (save(), t18Chip(), cb && cb());
  };
  passo();
}
// espera a sala ficar livre: abertura, visita guiada e aulas vêm primeiro
function t18Chega() {
  const T = t18T();
  if (!T || !T18.dom || !t18Eu() || T.cg === S.ep) return;
  clearInterval(T18.esp); // a espera da semana anterior não vale mais
  const id = S.sn + "|" + S.ep;
  let calma = 0; // plantão e sabotagem começam um instante depois da chegada: a carta só abre com a sala quieta
  T18.esp = setInterval(() => {
    if (!t18T() || S.sn + "|" + S.ep !== id || S.t18.cg === S.ep) return clearInterval(T18.esp), (T18.esp = 0);
    if (!d16Sala() || CINE.on || T15.ov || T15.d || G.paused || (typeof g9Cur == "function" && g9Cur()) || wblk()) return void (calma = 0);
    if (++calma < 6) return;
    clearInterval(T18.esp);
    T18.esp = 0;
    t18Cartas();
  }, 400);
}

// ---------- o broche, entregue antes do desfile ----------
function t18Broche(cb) {
  const T = t18T();
  if (!T || !T18.dom || !t18Eu() || S.fn || !(T.br[S.me] > 0) || S.qs.length < 5 || T.pbr === S.ep) return cb();
  T.pbr = S.ep;
  const p = S.mxp;
  t18Carta(
    {
      c: "#7ae0ff",
      ic: "💎",
      sup: "Antes do desfile",
      tt: "Usar o broche hoje?",
      tx: [p != null ? `Na prova você fez <b>${p}</b>. O desfile ainda conta, e você não sabe como as outras foram.` : "Você ainda não sabe como as outras foram."],
      op: [["💎 Usar", "+4 na sua nota desta noite. Não garante nada.", () => (T.usar = S.ep)], ["Guardar", `Fica para outra noite. Você tem ${T.br[S.me]}.`, () => {}]],
    },
    cb,
  );
}
// o que a regra decidiu: antes do painel (sem estragar a surpresa) e antes do lip sync
function t18Aviso(k, cb) {
  const T = t18T(),
    L = T && T[k];
  if (!L || !L.length || !T18.dom || S.spec) return cb();
  T[k] = [];
  t18Carta({ c: T18R[T.rg].c, ic: T18R[T.rg].ic, sup: T18R[T.rg].n, tt: k == "pre" ? "Antes do painel" : "A regra falou", li: L }, cb);
}

// ---------- o painel "Temporada" ----------
function t18Painel() {
  const T = t18T();
  if (!T || !T18.dom || T15.ov) return;
  const r = T18R[T.rg],
    ob = T.ob ? t18Obj() : null,
    ja = S.ep >= T.de,
    li = [];
  if (T.casa && S.ep < 4) [0, 1].forEach((c) => li.push([c == T.casa[S.me] ? "📍" : "🏠", `<b>${T.casaN[c]}</b>: ${S.qs.filter((i) => T.casa[i] == c).map((i) => (i === S.me ? "você" : nm1(i))).join(", ")}`]));
  if (T.trono != null) li.push(["🪑", `No trono: <b>${T.trono === S.me ? "você" : nm1(T.trono)}</b>`]);
  if (T.prot && T.prot.ep === S.ep) li.push(["🫶", `Protegida: <b>${T.prot.i === S.me ? "você" : nm1(T.prot.i)}</b>`]);
  if (T18BR.includes(T.rg) && T.rg != "times" && (T.rg != "segredo" || T.br[S.me])) li.push(["💎", `Seus broches: <b>${T.br[S.me] || 0}</b>${T.rg == "relicario" ? ` · outras com broche: ${S.qs.filter((i) => i !== S.me && T.br[i]).length}` : ""}`]);
  if (T.rg == "publico") li.push(["⭐", `Sua fama: <b>${Math.round(S.fame[S.me])}</b> · ${S.qs.filter((i) => S.fame[i] > S.fame[S.me]).length} à sua frente`]);
  if (T.rg == "acumula" && S.ep < 2) li.push(["📈", `Tabela: você está em <b>${S.qs.filter((i) => S.pts[i] > S.pts[S.me]).length + 1}º</b> de ${S.qs.length}`]);
  let html = "",
    op = null;
  if (T.rg == "moeda" && ja) {
    const n = T.mo[S.me] || 0,
      cp = (c, f) => () => {
        if ((T.mo[S.me] || 0) < c) return snd("miss");
        T.mo[S.me] -= c;
        f();
        snd("win");
        save();
      };
    li.push(["🪙", `Você tem <b>${n}</b> ${n == 1 ? "ficha" : "fichas"}`]);
    op = [["🎭 2 fichas · Ensaio extra", "+8 de ensaio nesta semana", cp(2, () => t18Add("prep", 8))], ["🛁 3 fichas · Dia de spa", "+30 de energia e +15 de moral", cp(3, () => (t18Add("en", 30), t18Add("mo", 15)))], ["💎 5 fichas · Broche", "+4 na nota de uma noite", cp(5, () => (T.br[S.me] = (T.br[S.me] || 0) + 1))]].filter((x, k) => n >= [2, 3, 5][k] && (k < 2 || !T.acabou));
  }
  if (T.rg == "segredo" && ja && !T.moleF) {
    const F = (i) => {
      const e = Object.entries(Q[i].s).sort((a, b) => b[1] - a[1]);
      return `▲ ${L[e[0][0]].toLowerCase()} ▼ ${L[e[e.length - 1][0]].toLowerCase()} · ${psT(i)}`;
    };
    html = `<b class="t18-h t18-pp">As pistas</b><ol class=t18-pi>${T.pi.map((p) => `<li>${p.t}</li>`).join("") || "<li>A primeira pista chega no próximo episódio.</li>"}</ol>${T.acu === S.ep ? "" : "<b class=t18-h>Quem você acusa? Só uma por episódio</b>"}`;
    if (T.acu === S.ep) li.push(["🎯", "Você já acusou alguém neste episódio."]);
    else op = S.qs.filter((x) => x !== S.me).map((i) => [nm1(i), F(i), () => t18Acusa(i), i]);
  }
  if (T.rg == "segredo" && T.moleF) li.push(["🕵️", `A infiltrada era <b>${nm1(T.mole)}</b>.`]);
  if (ob) li.push([ob.r > 0 ? "🏅" : ob.r < 0 ? "🕳️" : ob.o.ic, `<b>${ob.o.n}</b>: ${ob.t}`]);
  if (T.fama) li.push(["👗", `Os jurados já te conhecem de ${M17C[T.fama.cat][1].toLowerCase()}. Repetir perde força.`]);
  (T.tr || []).filter((t) => t.st && !t.fim).forEach((t) => li.push(["📺", `Em andamento: ${typeof t18TrNome == "function" ? t18TrNome(t) : ""}`]));
  t18Carta({ c: r.c, ic: r.ic, sup: "Esta temporada", tt: r.n, tx: [ja ? r.t : `Começa no episódio ${T.de + 1}.`], li, html, op, ex: op ? ["Fechar", () => {}] : null, go: "Fechar", largo: 1 });
}
function t18Chip() {
  if (!T18.dom) return;
  let b = document.getElementById("t18b");
  const on = !!(t18T() && t18Eu() && d16Sala() && !CINE.on && !T15.ov && !T15.on && S.t18.cg != null && S.win == null && !(typeof wblk == "function" && wblk()));
  if (!b) {
    if (!on) return;
    b = document.createElement("button");
    b.type = "button";
    b.id = "t18b";
    b.className = "btn sm";
    b.title = "A regra desta temporada (T)";
    b.onclick = t18Painel;
    g9Game().appendChild(b);
  }
  b.hidden = !on;
  if (!on) return;
  const T = S.t18,
    n = T.rg == "moeda" ? ` · 🪙${T.mo[S.me] || 0}` : T.br[S.me] ? ` · 💎${T.br[S.me]}` : "",
    t = `${T18R[T.rg].ic} Temporada${n}`;
  if (b.dataset.t !== t) (b.dataset.t = t), (b.innerHTML = t);
}

// ---------- quando nenhuma luz apaga (as duas primeiras semanas de "Ninguém sai. Ainda.") ----------
function t18Fica(w, l) {
  gm("dock");
  S.lsw = S.lsw || {};
  S.lsw[w] = (S.lsw[w] || 0) + 1;
  S.pts[w] += 1;
  if (w === S.me) t18Add("mo", 5);
  scene("line", { ids: [w, l] }, 1);
  const pt = S.qs.slice().sort((a, b) => S.pts[b] - S.pts[a]),
    ul = pt.slice(-3);
  A.innerHTML = `<div class=dhd>🧮 A luz continua acesa</div><div class="pan pop"><div class=row>${av(Q[w], 72, 1)}${av(Q[l], 72, 2)}<div><h3>${Q[w].n} vence a dublagem e soma 1 ponto.</h3><p>${Q[l].n} fica também. ${S.ep ? "Mas o corte é no próximo episódio." : "Por enquanto."}</p></div></div><p class=sm>Fim da tabela: ${ul.map((i) => `<b>${i === S.me ? "Você" : nm1(i)}</b> ${S.pts[i]}`).join(" · ")}</p></div><div class=c><button class=btn onclick=untuck()>🍷 Bastidores</button></div>`;
}

// ---------- o fim: o que esta temporada deixou ----------
function t18Resumo() {
  const T = t18T();
  if (!T) return "";
  const li = [[T18R[T.rg].ic, `<b>${T18R[T.rg].n.replace(/\.$/, "")}</b>. ${T18R[T.rg].t}`]],
    ob = T.ob ? t18Obj(1) : null;
  if (T.rg == "segredo" && T.mole != null) li.push(["🕵️", T.moleF == 1 ? `Você desmascarou ${nm1(T.mole)}.` : `A infiltrada era ${nm1(T.mole)}.${T.moleF ? "" : " Ninguém descobriu."}`]);
  if (ob) li.push([ob.r > 0 ? "🏅" : "🕳️", ob.r > 0 ? `Objetivo cumprido. Você sai daqui como <b>${ob.o.ti}</b>.` : `Objetivo não cumprido: ${ob.o.n.toLowerCase()}. ${ob.t}.`]);
  (T.tr || []).filter((t) => t.fim).forEach((t) => li.push(["📺", t.fim]));
  return `<div class="pan t18-fim"><b>O que ficou desta temporada</b><ul>${li.map(([a, b]) => `<li><b aria-hidden=true>${a}</b><span>${b}</span></li>`).join("")}</ul></div>`;
}
function t18Guarda() {
  const T = t18T();
  if (!T) return;
  const M = t18Mem(),
    c = {};
  m17Hist(S.me).forEach((h) => h.ep >= 0 && (c[h.c] = (c[h.c] || 0) + 1));
  const top = Object.entries(c).sort((a, b) => b[1] - a[1])[0],
    ob = T.ob ? t18Obj(1) : null,
    r = { sn: S.sn, as: S.as ? 1 : 0, rg: T.rg, esp: Object.values(T.esp), tr: T.tr.map((t) => t.k), obk: T.ob || "", ob: ob ? ob.o.ti : "", ok: ob && ob.r > 0 ? 1 : 0, uid: Q[S.me].uid, cat: top && top[1] > 1 ? +top[0] : null, fs: T.tr.filter((t) => t.fim).map((t) => [Q[t.a].uid, t.b != null ? Q[t.b].uid : null, t.fim]) },
    k = M.s.findIndex((x) => x.sn === S.sn);
  k >= 0 ? (M.s[k] = r) : M.s.push(r);
  try {
    localStorage.setItem("dsb_mem18", JSON.stringify({ s: M.s.slice(-30) }));
  } catch (e) {}
}

// =====================================================================
// ENCAIXE
// =====================================================================
(() => {
  const st0 = start;
  start = window.start = function () {
    const r = st0.apply(this, arguments);
    try {
      t18Cria();
      if (S.t18 && S.t18.rg == "segredo" && !S.t18.de) t18Pista();
      if (S.t18) S.t18.vir = S.ep;
      save();
      t18Chega();
    } catch (e) {
      console.error("[t18] start", e);
    }
    return r;
  };
  const wk0 = werk;
  werk = window.werk = function () {
    if (t18T() && S.ph != "show") {
      try {
        if (t18Vira()) {
          t18Carta({ c: "#3ddc97", ic: "✂️", sup: "O corte", tt: "Acabou aqui", av: [S.me], tx: [`Você terminou em último na tabela, com ${t18Pt(S.t18.corte[1])}. Hoje ninguém dubla para ficar.`] }, over);
          return;
        }
      } catch (e) {
        console.error("[t18] virada", e);
      }
    }
    const r = wk0.apply(this, arguments);
    t18Chega();
    return r;
  };
  const mi0 = mini;
  mini = window.mini = function () {
    const T = t18T();
    if (T) {
      if (S.spec) t18Vira();
      if (t18Eu() && T18.dom && T.cg !== S.ep && d16Fase() == 0) {
        clearInterval(T18.esp);
        T18.esp = 0;
        return t18Cartas(() => mini());
      }
      if (typeof t18SemMini == "function" && t18SemMini()) return;
    }
    const r = mi0.apply(this, arguments);
    return r;
  };
  const mx0 = maxi;
  maxi = window.maxi = function () {
    const a = arguments,
      f = () => mx0.apply(this, a);
    if (t18T() && typeof t18PreMaxi == "function" && !S.spec) return t18PreMaxi(f);
    return f();
  };
  const rw0 = runway;
  runway = window.runway = function () {
    const a = arguments;
    t18Broche(() => rw0.apply(this, a));
  };
  const jd0 = judge;
  judge = window.judge = function () {
    const a = arguments;
    t18Aviso("pre", () => jd0.apply(this, a));
  };
  const ls0 = lsyn;
  lsyn = window.lsyn = function () {
    const a = arguments;
    t18Aviso("pos", () => ls0.apply(this, a));
  };
  const ev0 = evt;
  evt = window.evt = function (w, l) {
    if (t18On("acumula") && S.ep < 2 && !S.fn) return t18Fica(w, l);
    return ev0.apply(this, arguments);
  };
  // sem eliminação, também não existe Brilho Duplo nem Apagão Duplo
  const sa0 = syAllowed;
  syAllowed = window.syAllowed = function (t) {
    return t18On("acumula") && S.ep < 2 && t ? false : sa0.apply(this, arguments);
  };
  const hf0 = hof;
  hof = window.hof = function () {
    const r = hf0.apply(this, arguments);
    try {
      t18Guarda();
    } catch (e) {
      console.error("[t18] memória", e);
    }
    return r;
  };
  const poe = () => {
    const h = t18Resumo(),
      m = A && A.querySelector && (A.querySelector(".fe-more") || A.querySelector(".c:last-child"));
    if (h && m && m.insertAdjacentHTML) m.insertAdjacentHTML("beforebegin", h);
  };
  const ov0 = over;
  over = window.over = function () {
    const r = ov0.apply(this, arguments);
    T18.dom && poe();
    return r;
  };
  const fe0 = flowEnd;
  flowEnd = window.flowEnd = function () {
    const r = fe0.apply(this, arguments);
    T18.dom && poe();
    return r;
  };
  // All Stars: a tela de escolha avisa que ela tem as próprias regras
  const as0 = allst;
  allst = window.allst = function () {
    const r = as0.apply(this, arguments),
      p = A && A.querySelector && A.querySelector(".sub");
    if (T18.dom && p) p.insertAdjacentHTML("beforeend", " Cada All Stars sorteia uma regra própria, e quem volta traz a história que deixou para trás.");
    return r;
  };
  if (!T18.dom) return;
  setInterval(() => {
    try {
      t18Chip();
    } catch (e) {}
  }, 350);
  window.addEventListener(
    "keydown",
    (e) => {
      if ((e.key || "").toLowerCase() != "t" || e.repeat || e.ctrlKey || e.metaKey || e.altKey || (e.target && /INPUT|TEXTAREA/.test(e.target.tagName))) return;
      const b = document.getElementById("t18b");
      if (b && !b.hidden) e.preventDefault(), t18Painel();
    },
    true,
  );
})();
