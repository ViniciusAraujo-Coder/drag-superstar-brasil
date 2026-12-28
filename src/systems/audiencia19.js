// =====================================================================
// 14.0 · A AUDIÊNCIA: o público assiste, comenta, lembra e cobra
// =====================================================================
// Cinco públicos com gostos próprios. A cada episódio cada um dá uma satisfação (0–100); a soma ponderada,
// mais a reputação da franquia, vira a audiência do episódio (pontos, de 0 a 10).
// S.a19 = { m: retrato do começo do episódio, eps: [ episódio ], tv: { queen: presença }, qt: { queen: semanas apagada },
//           f0: fama no começo da temporada, us: comentários já usados, rec: recepção (no fim) }
// A popularidade de cada queen é a fama que o jogo já tinha (S.fame): a audiência só mexe nela.
// Presença televisiva (S.a19.tv) é outra coisa: o quanto ela aparece. Talento, humor, relações e surpresas contam;
// briga não é obrigatória.
// Quando a temporada é lançada (producao19.js), a recepção vira registro permanente em dsb_fran.
// =====================================================================
const A19SEG = {
  moda: { ic: "👗", n: "Fashion lovers", w: 0.2, pede: "mais moda e passarela" },
  ent: { ic: "😂", n: "Entretenimento", w: 0.22, pede: "mais humor e surpresa" },
  rea: { ic: "🍿", n: "Fãs de reality", w: 0.2, pede: "mais rivalidade e reviravolta" },
  pers: { ic: "💬", n: "Personalidade", w: 0.18, pede: "mais história e confessionário" },
  perf: { ic: "💃", n: "Performance", w: 0.2, pede: "mais dança, atuação e lip sync" },
};
const A19PIL = [
  ["ent", "🎉", "Entretenimento", 0.22],
  ["comp", "🏆", "Competição", 0.22],
  ["elen", "💄", "Elenco", 0.2],
  ["narr", "📖", "Narrativa", 0.18],
  ["rit", "⏱️", "Ritmo", 0.18],
];
// faixa: [nome, cor, ícone]
const a19Faixa = (n) => (n >= 90 ? ["Fenômeno", "#ffd24a", "🌟"] : n >= 80 ? ["Sucesso", "#3ddc97", "🔥"] : n >= 70 ? ["Boa recepção", "#2fd4c4", "👍"] : n >= 60 ? ["Recepção mista", "#ff9f43", "😐"] : n >= 45 ? ["Decepção", "#ff6f6f", "😕"] : ["Flop", "#b03050", "💀"]);
const a19Cl = (v, a, b) => Math.max(a, Math.min(b, v));
const a19Med = (L) => (L.length ? L.reduce((a, b) => a + b, 0) / L.length : 0);
const a19S = () => (S && S.qs && !S.mm ? (S.a19 = S.a19 || { eps: [], tv: {}, qt: {}, us: [], f0: null }) : null);
const a19Nm = (i) => (i != null && Q[i] ? Q[i].n.split(" ")[0] : "");
const A19TP = { "dramática": 12, "caótica": 12, debochada: 11, festeira: 9, vaidosa: 7, raiz: 6, doce: 4, misteriosa: 3 };

// ---------- o começo da temporada e de cada episódio ----------
function a19Ini() {
  const A = a19S();
  if (!A || A.f0) return;
  A.f0 = {};
  Q.forEach((q) => (A.f0[q.id] = S.fame[q.id] || 0));
  const Fr = typeof f19Fr == "function" ? f19Fr() : { rep: 60, t: [] },
    ult = Fr.t[Fr.t.length - 1];
  A.rep = Fr.rep;
  A.ren = ult && ult.rec.nota < 60 ? 1 : 0; // depois de uma temporada fraca, o público pede renovação
  A.pre = ult ? { sl: ult.sl, as: ult.as, nota: ult.rec.nota, w: ult.ind.win, wp: ult.ind.winPop } : null;
  // All Stars: o público lembra de quem volta
  A.leg = [];
  if (S.as && typeof a19Dem == "function")
    try {
      const D = a19Dem();
      Q.forEach((q) => {
        const d = D.find((x) => x.k === (q.uid || "") || x.n === q.n);
        if (d && d.dem >= 55) A.leg.push([q.id, d.mot, d.hist[0] || ""]);
      });
    } catch (e) {}
  a19Marca();
}
function a19Marca() {
  const A = a19S();
  if (!A) return;
  A.m = { ep: S.ep, conf: (typeof PG != "undefined" && PG.n && PG.n.conf) || 0, fame: Object.assign({}, S.fame) };
}

// ---------- o episódio na TV ----------
function a19Ep() {
  const A = a19S();
  if (!A || !A.f0) return;
  const ep = S.ep,
    fin = !!S.fn;
  if (A.eps.some((x) => x.ep === ep)) return;
  const c = ce() || {},
    w = c.w || {},
    H = (i) => (S.hist[i] || [])[ep],
    eles = Q.map((q) => q.id).filter((i) => H(i) != null),
    ev = (S.chr || []).filter((e) => e.ep === (fin ? 7 : ep)),
    n = (k) => ev.filter((e) => k.split(" ").includes(e.k)).length,
    dr = n("riv f2r rivlip"),
    am = n("ally r2f rom"),
    arc = n("arc"),
    tw = n("ds dx ret exp des come"),
    conf = Math.max(0, (((typeof PG != "undefined" && PG.n && PG.n.conf) || 0) - ((A.m && A.m.ep === ep && A.m.conf) || 0))),
    res = S.res || {},
    top = (k) => a19Med(eles.map((i) => (res[i] ? res[i][k] || 0 : 0)).sort((a, b) => b - a).slice(0, 3)),
    mTop = a19Cl(top("m"), 0, 100),
    rTop = a19Cl(top("r"), 0, 100),
    win = eles.find((i) => H(i) == "WIN"),
    sai = eles.filter((i) => H(i) == "ELIM"),
    fr = (i) => S.qs.concat(sai).slice().sort((a, b) => (S.fame[b] || 0) - (S.fame[a] || 0)).indexOf(i),
    pr = (i) => S.qs.concat(sai).slice().sort((a, b) => (S.pts[b] || 0) - (S.pts[a] || 0)).indexOf(i),
    tot = S.qs.length + sai.length;
  // eliminação injusta: saiu quem o público adorava ou quem vinha indo bem
  let inj = 0,
    injQ = null;
  sai.forEach((i) => {
    const v = (fr(i) < tot / 3 ? 0.45 : fr(i) < tot / 2 ? 0.2 : 0) + (pr(i) < tot / 2 ? 0.3 : 0) + ((S.stars[i] || 0) > 0 ? 0.2 : 0);
    if (v > inj) (inj = a19Cl(v, 0, 1)), (injQ = i);
  });
  // surpresa: venceu quem ninguém esperava
  const antes = (i) => (S.hist[i] || []).slice(0, ep).filter((x) => /WIN|TOP2|HIGH/.test(x || "")).length;
  const sur = win != null && ep >= 2 && antes(win) == 0 ? win : null,
    ult3 = A.eps.slice(-2).map((x) => x.win).concat([win]),
    prev = win != null && ult3.filter((x) => x === win).length >= 3 - (A.eps.length < 2 ? 1 : 0) && A.eps.length >= 1 ? 1 : 0;
  // presença na TV: aparecer não é só brigar
  let tvs = [];
  eles.forEach((i) => {
    const q = Q[i],
      t = typeof psT == "function" ? psT(i) : "",
      r = { WIN: 22, TOP2: 18, HIGH: 9, SAFE: 0, LOW: 4, BOTTOM: 11, ELIM: 13, "3º": 10 }[H(i)] || 0,
      me = ev.filter((e) => e.a === i || e.b === i).length,
      v = 16 + (A19TP[t] || 5) + ((q.s.hum || 50) - 50) * 0.18 + r + me * 9 + (i === S.me ? Math.min(conf, 3) * 4 : 0) + (i === sur ? 14 : 0) + Math.random() * 6;
    const tv = a19Cl(v, 0, 100);
    A.tv[i] = A.tv[i] == null ? tv : A.tv[i] * 0.6 + tv * 0.4;
    A.qt[i] = tv < 26 ? (A.qt[i] || 0) + 1 : 0;
    // a popularidade anda com o que o público viu
    let d = a19Cl((tv - 32) * 0.07, -1.5, 2.5);
    if (A.qt[i] >= 3) d -= 1;
    if (i === sur) d += 3;
    if (i === injQ && inj >= 0.45) d += 5; // o público fica do lado de quem saiu injustiçada
    S.fame[i] = a19Cl((S.fame[i] || 0) + d, 0, 100);
    tvs.push([i, tv]);
  });
  tvs.sort((a, b) => b[1] - a[1]);
  const esp = S.t18 && S.t18.esp && S.t18.esp[ep] ? 1 : 0,
    regra = S.t18 && S.t18.pos && S.t18.pos.length ? 1 : 0,
    ren = A.ren && (esp || regra) ? 5 : 0,
    rd = () => Math.random() * 8 - 4,
    lip = n("surv rivlip") || (S.ls && S.ls.length == 2) ? 1 : 0,
    hum = win != null && Q[win].s.hum >= 62 ? 1 : 0;
  const seg = {
    moda: 38 + ((w.cos || 0) + (w.pas || 0)) * 30 + (rTop - 60) * 0.6 + rd(),
    perf: 38 + ((w.dan || 0) + (w.lip || 0) + (w.atu || 0) * 0.5) * 28 + (mTop - 60) * 0.5 + lip * 5 + rd(),
    ent: 40 + ((w.hum || 0) + (w.atu || 0) * 0.5) * 24 + (sur != null ? 10 : 0) + Math.min(conf, 4) * 2 + hum * 6 + esp * 5 + ren + rd(),
    rea: 34 + Math.min(dr, 3) * 11 + tw * 8 + inj * 12 + Math.min(am, 2) * 3 + esp * 5 + regra * 3 + ren + rd(),
    pers: 40 + Math.min(conf, 4) * 4 + arc * 7 + Math.min(am, 3) * 6 - inj * 8 + (a19Med(tvs.map((x) => x[1])) - 40) * 0.2 + rd(),
  };
  Object.keys(seg).forEach((k) => (seg[k] = Math.round(a19Cl(seg[k], 8, 98))));
  const sat = Object.keys(A19SEG).reduce((a, k) => a + seg[k] * A19SEG[k].w, 0),
    base = 4.5 + (A.rep == null ? 60 : A.rep) / 25,
    quieto = dr + am + tw + arc == 0 && sat < 50 ? 1 : 0,
    nota = Math.round(a19Cl(base * 0.45 + (sat / 10) * 0.55 + (ep == 0 ? 0.3 : 0) + (fin ? 0.7 : 0) - prev * 0.5 - quieto * 0.3, 1.5, 9.9) * 10) / 10,
    buzz = dr * 3 + tw * 4 + Math.round(inj * 6) + (sur != null ? 4 : 0) + arc * 2 + am + (sat > 70 ? 3 : 0) + (ep == 0 || fin ? 2 : 0);
  const mom = ev.slice().sort((a, b) => (b.imp || 0) - (a.imp || 0))[0];
  const E = { ep, fin: fin ? 1 : 0, n: nota, buzz, sat: Math.round(sat), seg, c: c.t || "", tag: c.tag || "", win, sur, inj: Math.round(inj * 100) / 100, injQ, prev, dest: tvs[0] ? tvs[0][0] : null, dr, am, tw, arc, quieto, mom: mom ? mom.t : null, momI: mom ? mom.imp || 0 : 0, mTop: Math.round(mTop), rTop: Math.round(rTop) };
  E.com = a19Com(E, tvs);
  A.eps.push(E);
}

// ---------- o que o público escreve ----------
const A19H = ["@purpurina_ana", "@vovo_do_babado", "@costura.e.caos", "@lipsync_diario", "@carlinha.fofoca", "@meu_reality_meu_vicio", "@tia_do_lacre", "@pedro_e_a_peruca", "@juju_passarela", "@sofa_e_pipoca", "@nana.confessionario", "@bia_ama_drag", "@marcos_julga_tudo", "@lu.do.salto"];
function a19Com(E, tvs) {
  const A = a19S(),
    L = [],
    x = (i) => a19Nm(i),
    po = (k, seg, t, tom) => {
      if (L.some((c) => c[3] === k || c[2] === t) || (A.us || []).includes(k)) return; // na mesma temporada, nada se repete
      L.push([A19H[Math.floor(Math.random() * A19H.length)], seg, t, k, tom]);
    };
  const fv = S.qs.slice().sort((a, b) => (S.fame[b] || 0) - (S.fame[a] || 0))[0],
    apag = S.qs.filter((i) => (A.qt[i] || 0) >= 2).sort((a, b) => (A.qt[b] || 0) - (A.qt[a] || 0))[0],
    prot = S.qs.find((i) => (S.hist[i] || []).filter((h) => h == "BOTTOM").length >= 2),
    rv = (S.pr || []).find(([a, b]) => syIn(a) && syIn(b)),
    ev = (S.chr || []).filter((e) => e.ep === (E.fin ? 7 : E.ep));
  if (E.ep == 0 && A.pre) {
    const p = (A.pre.as ? "All Stars " : "T") + A.pre.sl;
    if (A.pre.nota < 60) po("pre-flop", "rea", `Depois da ${p}, a produção precisa acertar. Estou de olho.`, -1);
    else if (A.pre.nota >= 80) po("pre-top", "ent", `A ${p} foi histórica. A expectativa está lá em cima.`, 1);
  }
  if (E.ep == 0) (A.leg || []).slice(0, 2).forEach(([i, m, h]) => po("leg" + i, "pers", m == "Eliminação controversa" ? `${x(i)} foi injustiçada ${h ? "na " + h : "da outra vez"}. Agora é a revanche.` : m == "Rivalidade" ? `${x(i)} voltou. Já estou com a pipoca da rivalidade.` : `Finalmente ${x(i)} de volta. O público pediu!`, 1));
  if (E.injQ != null && E.inj >= 0.45) {
    po("inj", "rea", `O julgamento foi injusto. ${x(E.injQ)} não merecia sair.`, -1);
    po("inj-as", "pers", `${x(E.injQ)} precisa voltar em um All Stars.`, 1);
    po("inj-n", "moda", `Injusto nada. O look de ${x(E.injQ)} estava fraco.`, 0);
  }
  if (E.sur != null) po("sur", "ent", `De onde saiu essa ${x(E.sur)}?! Revelação da temporada.`, 1);
  if (E.prev && E.win != null) po("prev", "rea", `A competição está previsível. ${x(E.win)} de novo?`, -1);
  if (prot != null && Math.random() < 0.5) po("prot" + prot, "rea", `A produção está protegendo a ${x(prot)}?`, -1);
  if (rv && E.dr) po("riv", "rea", `Quero ver essa rivalidade entre ${x(rv[0])} e ${x(rv[1])} continuar.`, 1);
  if (E.dr >= 2) po("cansa", "pers", "Briga de novo? Eu queria ver mais a prova.", -1);
  if (apag != null) po("apag" + apag + E.ep, P(["rea", "ent", "pers"]), P([`${x(apag)} está passando despercebida.`, `Ainda não entendi o que ${x(apag)} faz aqui.`, `${x(apag)} precisa se posicionar mais.`, `${x(apag)} ainda não mostrou do que é capaz.`]), -1);
  if (fv != null && fv === E.dest) po("mais" + fv, "pers", `Precisamos de mais momentos da ${x(fv)}!`, 1);
  if (E.win != null && Q[E.win].s.hum >= 62) po("hum" + E.win, "ent", `${x(E.win)} me fez rir alto no ônibus.`, 1);
  if (E.seg.moda >= 70) po("moda" + E.ep, "moda", `Que passarela! ${x(E.win != null ? E.win : E.dest)} entendeu o tema.`, 1);
  if (E.seg.perf >= 72) po("perf" + E.ep, "perf", "Esse lip sync foi para o livro de história.", 1);
  if (ev.some((e) => e.k == "arc")) po("arc" + E.ep, "pers", "Essa história no elenco me pegou de jeito.", 1);
  if (E.sat >= 70) po("top" + E.ep, "ent", "Esse elenco está entregando tudo.", 1);
  if (E.sat < 52 && (E.seg.moda >= 60 || E.seg.perf >= 60)) po("morno" + E.ep, "rea", "O desafio foi incrível, mas o episódio poderia ter sido melhor.", 0);
  else if (E.sat < 48) po("fraco" + E.ep, "rea", "Episódio morno. Cadê o babado?", -1);
  if (E.fin) po("fin", "ent", "Final de temporada é outra coisa. Arrepiei.", 1);
  // o que aconteceu de fato nesta semana
  const sai = Q.map((q) => q.id).filter((i) => (S.hist[i] || [])[E.ep] == "ELIM"),
    par = S.ls && S.ls.length == 2 ? S.ls : null;
  sai.forEach((i) => po("e" + i, "pers", P([`Vou sentir falta da ${x(i)}.`, `${x(i)} saiu, mas saiu linda.`, `Tchau, ${x(i)}. Já estava na hora.`]), (S.fame[i] || 0) >= 55 ? -1 : 0));
  if (E.win != null) po("w" + E.win, P(["perf", "moda", "ent"]), P([`Mereceu demais, ${x(E.win)}.`, `${x(E.win)} venceu e eu gritei sozinha na sala.`, `Vitória da ${x(E.win)}? Achei pouco disputada.`]), 1);
  if (par && !E.fin) po("l" + E.ep, "perf", P([`${x(par[0])} contra ${x(par[1])}: que lip sync!`, `O lip sync de ${x(par[0])} e ${x(par[1])} foi morno.`]), 0);
  if (E.c) po("c" + E.ep, E.seg.moda >= E.seg.perf ? "moda" : "perf", E.seg.moda + E.seg.perf >= 120 ? `${E.c}: nota dez para a produção.` : `${E.c}: a ideia era boa, a execução nem tanto.`, E.seg.moda + E.seg.perf >= 120 ? 1 : -1);
  const G = ["Assisti duas vezes. Sem vergonha.", "Episódio ok. Esperava mais da prova.", "A Madame estava impecável hoje.", "Esse tema rendeu demais.", `${E.c || "A prova"} foi uma escolha ousada da produção.`, "Meu grupo de amigas só fala disso.", "Esperando o próximo episódio igual criança no Natal."].sort(() => Math.random() - 0.5);
  for (let g = 0; L.length < 3 && g < G.length; g++) po("g:" + G[g], P(Object.keys(A19SEG)), G[g], 0);
  const out = L.slice(0, 4);
  A.us = (A.us || []).concat(out.map((c) => c[3]));
  return out.map(([h, s, t, , tom]) => [h, s, t, tom]);
}

// ---------- a recepção da temporada ----------
function a19Fecha() {
  const A = a19S();
  if (!A || !A.eps.length || A.rec) return A && A.rec;
  const E = A.eps,
    sg = (k) => a19Med(E.map((e) => e.seg[k])),
    todas = Q.map((q) => q.id),
    tv = (i) => A.tv[i] || 0,
    wins = [...new Set(E.map((e) => e.win).filter((x) => x != null))].length,
    tp = new Set(todas.map((i) => (typeof psT == "function" ? psT(i) : ""))).size,
    tal = a19Med(todas.map((i) => a19Med(Object.values(Q[i].s)))),
    sum = (k) => E.reduce((a, e) => a + (e[k] || 0), 0),
    arcs = S.t18 ? (S.t18.tr || []).filter((t) => t.fim).length : 0,
    cats = new Set(E.map((e) => e.tag || e.c)).size,
    esp = S.t18 ? Object.keys(S.t18.esp || {}).length : 0,
    nts = E.map((e) => e.n),
    sd = Math.sqrt(a19Med(nts.map((v) => (v - a19Med(nts)) ** 2)));
  const p = {
    ent: 0.55 * sg("ent") + 0.25 * sg("perf") + 0.2 * sg("moda") + Math.min(3, E.filter((e) => e.sur != null).length) * 3,
    comp: 0.45 * ((sg("moda") + sg("perf")) / 2) + 25 * Math.min(1, wins / Math.max(1, E.length * 0.6)) + 25 * (1 - a19Med(E.map((e) => e.inj))) - 4 * sum("prev") + 5,
    elen: 20 + 0.45 * a19Med(todas.map(tv)) + 25 * Math.min(1, tp / 7) + 0.25 * (tal - 45),
    narr: 40 + 9 * Math.sqrt(sum("dr")) + 7 * Math.sqrt(sum("am")) + 6 * arcs + 5 * Math.sqrt(sum("tw")),
    rit: 42 + 25 * Math.min(1, cats / Math.max(1, E.length)) + 4 * esp + 10 * a19Cl(1 - sd / 2, 0, 1) + (E.some((e) => e.tw) ? 5 : 0) - 3 * sum("quieto"),
  };
  Object.keys(p).forEach((k) => (p[k] = Math.round(a19Cl(p[k], 15, 99))));
  const nota = Math.round(A19PIL.reduce((a, [k, , , w]) => a + p[k] * w, 0));
  // os números que ficam
  const mx = E.reduce((a, e) => (e.n > a.n ? e : a), E[0]),
    mn = E.reduce((a, e) => (e.n < a.n ? e : a), E[0]),
    bz = E.reduce((a, e) => (e.buzz > a.buzz ? e : a), E[0]),
    bq = E.reduce((a, e) => (e.buzz < a.buzz ? e : a), E[0]),
    fav = E.reduce((a, e) => (e.seg.moda + e.seg.perf + e.seg.ent > a.seg.moda + a.seg.perf + a.seg.ent ? e : a), E[0]),
    pop = todas.slice().sort((a, b) => (S.fame[b] || 0) - (S.fame[a] || 0))[0],
    dl = (i) => (S.fame[i] || 0) - (A.f0[i] || 0),
    rev = todas.slice().sort((a, b) => dl(b) - dl(a))[0],
    dec = todas.filter((i) => a19Med(Object.values(Q[i].s)) >= tal).sort((a, b) => dl(a) - dl(b))[0],
    ctr = E.filter((e) => e.injQ != null).sort((a, b) => b.inj - a.inj)[0],
    mom = E.filter((e) => e.mom).sort((a, b) => b.momI - a.momI || b.buzz - a.buzz)[0],
    epN = (e) => (e.fin ? "a Grande Final" : "o episódio " + (e.ep + 1)),
    w = S.win;
  const ind = {
    pop: a19Nm(pop),
    rev: rev != null && dl(rev) > 4 ? a19Nm(rev) : null,
    dec: dec != null && dl(dec) < 0 ? a19Nm(dec) : null,
    ctr: ctr && ctr.inj >= 0.45 ? a19Nm(ctr.injQ) : null,
    mom: mom ? mom.mom : null,
    des: fav.c,
    mais: epN(bz),
    menos: epN(bq),
    win: w != null ? a19Nm(w) : null,
    winPop: w != null ? Math.round(S.fame[w] || 0) : null,
  };
  // a nova campeã é comparada com a anterior
  if (A.pre && A.pre.w && A.pre.wp >= 70 && w != null && (S.fame[w] || 0) < A.pre.wp - 10) ind.pres = `A coroa de ${ind.win} ainda vive à sombra de ${A.pre.w}.`;
  const aud = { med: Math.round(a19Med(nts) * 10) / 10, max: mx.n, min: mn.n, maxEp: epN(mx), minEp: epN(mn) };
  const leg = nota >= 80 ? `Uma temporada para reprise: ${ind.pop} virou assunto, e ${ind.mom ? "“" + ind.mom + "”" : "a final"} ainda é lembrado.` : nota >= 60 ? `Teve altos e baixos. ${ind.pop} foi o nome mais falado.` : `O público esperava mais. ${ind.ctr ? "A saída de " + ind.ctr + " ainda dá discussão." : "Faltou um assunto que segurasse a temporada."}`;
  // cada queen, para a memória da franquia e o All Stars
  const qs = todas.map((i) => ({
    uid: typeof uidOf == "function" ? uidOf(Q[i]) : Q[i].uid,
    n: Q[i].n,
    pop: Math.round(S.fame[i] || 0),
    tv: Math.round(tv(i)),
    inj: Math.max(0, ...E.filter((e) => e.injQ === i).map((e) => e.inj)),
    mom: (S.chr || []).filter((e) => (e.a === i || e.b === i) && (e.imp || 0) >= 2).slice(-2).map((e) => e.t),
    riv: [...new Set((S.pr || []).filter((p) => p.includes(i)).map((p) => Q[p[0] === i ? p[1] : p[0]]).filter(Boolean).map((q) => q.n))].slice(0, 2),
    arc: S.t18 ? (S.t18.tr || []).filter((t) => (t.a === i || t.b === i) && t.st == 9).map((t) => (typeof t18TrNome == "function" ? t18TrNome(t) : t.k))[0] || null : null,
  }));
  A.rec = { p, nota, aud, ind, leg, qs, com: E.flatMap((e) => e.com).filter((c, k, L) => c[3] != 0 && L.findIndex((d) => d[2] === c[2]) === k).slice(-6) };
  // a produção guarda a recepção para quando for ao ar
  try {
    const M = f19M(),
      pr = f19Eu(M);
    if (pr) (pr.a19 = { rec: A.rec, eps: E.map((e) => ({ ep: e.ep, fin: e.fin, n: e.n, buzz: e.buzz, c: e.c })), nm: pr.nm }), f19Sv("dsb_prod", M);
  } catch (e) {}
  return A.rec;
}

// ---------- ir ao ar: o registro permanente da franquia ----------
function a19Lanca(p, n) {
  const d = p.a19 || (S && S.pid === p.id && S.a19 && S.a19.rec ? { rec: S.a19.rec, eps: S.a19.eps } : null);
  if (!d) return null;
  const Fr = f19Fr(),
    r = d.rec,
    rep0 = Fr.rep,
    ult = Fr.t[Fr.t.length - 1],
    virada = ult && ult.rec.nota < 60 && r.nota >= ult.rec.nota + 10 ? 4 : 0;
  const t = { prod: p.id, sl: n, as: p.as, nm: p.nm || d.nm || "", rec: { p: r.p, nota: r.nota }, aud: r.aud, ind: r.ind, leg: r.leg, q: r.qs, com: r.com, eps: d.eps, data: f19Hoje() };
  Fr.t = Fr.t.filter((x) => x.prod !== p.id).concat([t]);
  Fr.rep = Math.round(a19Cl(Fr.rep * 0.65 + r.nota * 0.35 + virada, 20, 100) * 10) / 10;
  f19Sv("dsb_fran", Fr);
  const M = f19M(),
    x = M.p.find((y) => y.id === p.id);
  if (x) (x.nota = r.nota), f19Sv("dsb_prod", M);
  return { t, rep0, rep1: Fr.rep, virada };
}

// =====================================================================
// O QUE O PÚBLICO QUER VER DE VOLTA
// =====================================================================
function a19Dem() {
  let G = {};
  try {
    G = hofQ();
  } catch (e) {}
  const Fr = f19Fr(),
    R = Fr.t.flatMap((t) => t.q.map((q) => ({ ...q, sl: t.sl, as: t.as })));
  return Object.values(G)
    .map((g) => {
      const q = g.last,
        mine = R.filter((x) => x.uid === g.k || (!x.uid && x.n === q.n)),
        tem = mine.length > 0,
        pop = tem ? Math.max(...mine.map((x) => x.pop)) : 38 + (g.wins || 0) * 6 + (g.crowns ? 15 : 0),
        tv = tem ? Math.max(...mine.map((x) => x.tv)) : 40,
        inj = tem ? Math.max(...mine.map((x) => x.inj || 0)) : 0,
        mom = mine.flatMap((x) => x.mom || []),
        riv = [...new Set(mine.flatMap((x) => x.riv || []))],
        arc = mine.map((x) => x.arc).filter(Boolean)[0] || null,
        tal = a19Med(Object.values(q.s || {}).map(Number).filter((v) => !isNaN(v))) || 50,
        pos = Math.min(...g.e.map((x) => ((x.pl || "").includes("Venc") ? 1 : +x.pos || 10))),
        vezes = g.e.filter((x) => x.as).length;
      const parte = {
        "Popularidade": pop * 0.32,
        "Presença na TV": tv * 0.18,
        "Talento": Math.max(0, (tal - 45) * 0.5),
        "Momentos marcantes": Math.min(16, mom.length * 4),
        "Redenção": !g.crowns && pos >= 4 && (tal >= 58 || pop >= 55) ? 14 : 0,
        "Eliminação controversa": inj >= 0.45 ? 16 : 0,
        "Rivalidade": riv.length ? 6 : 0,
        "História inacabada": arc ? 8 : 0,
        "Campeã querida": g.crowns && pop >= 60 ? 8 : 0,
      };
      const dem = Math.round(a19Cl(Object.values(parte).reduce((a, b) => a + b, 0) - vezes * 5, 0, 100)),
        // o motivo é o que mais destaca ela das outras: popularidade só conta como motivo quando é alta de verdade
        mot = Object.entries({ ...parte, "Popularidade": Math.max(0, (pop - 55) * 0.6), "Talento": Math.max(0, (tal - 55) * 0.8) }).filter(([k]) => k != "Presença na TV").sort((a, b) => b[1] - a[1])[0][0],
        orig = g.e[0],
        hist = g.e.map((x) => (typeof snLbl == "function" ? snLbl(x) : "")),
        st = [];
      if (riv[0]) st.push(`Revanche contra ${riv[0].split(" ")[0]}`);
      if (inj >= 0.45) st.push("Justiça depois de uma saída polêmica");
      if (parte["Redenção"]) st.push(`Provar que merecia mais que o ${pos}º lugar`);
      if (arc) st.push(`Terminar “${arc}”`);
      if (g.crowns) st.push("Defender a coroa diante das novas");
      if (!st.length) st.push("Mostrar o que o público viu nela");
      return { k: g.k, n: q.n, q, dem, mot, tipo: ["Redenção", "Eliminação controversa", "História inacabada"].includes(mot) ? "redenção" : "popularidade", pop: Math.round(pop), tv: Math.round(tv), pos, crowns: g.crowns, orig: orig ? snLbl(orig) : "", posTx: typeof posShort == "function" ? posShort(g.last) : "", mom, st, hist, tem, inj, riv, arc, tal: Math.round(tal), parte, vezes }; // 23.x: parte/riv/inj/arc também saem, para a escolha do All Stars explicar o pedido
    })
    .sort((a, b) => b.dem - a.dem);
}

// =====================================================================
// TELAS
// =====================================================================
const a19Bar = (v, c) => `<span class=a19-bar><i style="width:${a19Cl(v, 0, 100)}%;${c ? "background:" + c : ""}"></i></span>`;
const a19ComH = (L) => `<ul class=a19-com>${L.map(([h, s, t, tom]) => `<li class="t${tom}"><b>${(A19SEG[s] || {}).ic || "💬"} ${h}</b><span>${t}</span></li>`).join("")}</ul>`;
const a19Graf = (E) => `<div class=a19-gf>${E.map((e) => `<span title="${e.fin ? "Final" : "Ep " + (e.ep + 1)}: ${e.n}"><i style="height:${a19Cl(e.n * 10, 4, 100)}%"></i><small>${e.fin ? "F" : e.ep + 1}</small><em>${String(e.n).replace(".", ",")}</em></span>`).join("")}</div>`;
// o que o público pede agora
function a19Pede() {
  const A = a19S();
  if (!A || !A.eps.length) return null;
  const L = A.eps.slice(-2),
    k = Object.keys(A19SEG).sort((a, b) => a19Med(L.map((e) => e.seg[a])) - a19Med(L.map((e) => e.seg[b])))[0];
  return [A19SEG[k].ic, `O público quer ${A19SEG[k].pede}.`];
}
// a carta do dia seguinte, na chegada à Werk Room
const a19Tem = () => {
  const A = a19S();
  return !!(A && A.eps.length && A.eps[A.eps.length - 1].ep === S.ep - 1 && A.vista !== S.ep);
};
function a19Carta(cb) {
  const A = a19S(),
    e = A.eps[A.eps.length - 1],
    ant = A.eps[A.eps.length - 2];
  A.vista = S.ep;
  const d = ant ? Math.round((e.n - ant.n) * 10) / 10 : null,
    pd = a19Pede(),
    me = A.tv[S.me];
  t18Carta(
    {
      c: "#ff4fa8",
      ic: "📺",
      sup: `A audiência de ontem · episódio ${e.ep + 1}`,
      tt: `${String(e.n).replace(".", ",")} pontos${d != null ? ` (${d >= 0 ? "▲" : "▼"} ${String(Math.abs(d)).replace(".", ",")})` : ""}`,
      html: `<div class=a19-cc>${a19ComH(e.com.slice(0, 3))}<p class=a19-me>${me != null ? `🎥 Sua presença na TV: <b>${me >= 55 ? "em alta" : me >= 32 ? "na média" : "apagada"}</b>${(A.qt[S.me] || 0) >= 2 ? " · o público quase não te viu" : ""}` : ""}${pd ? `<br>${pd[0]} ${pd[1]}` : ""}</p></div>`,
      go: "Entendi ▸",
    },
    cb,
  );
}
// o painel "Repercussão" (Werk Room e Central da Franquia)
function a19Painel() {
  const A = S && S.qs && S.a19;
  if (A && A.eps && A.eps.length && S.win == null) {
    const e = A.eps[A.eps.length - 1],
      on = S.qs.slice().sort((a, b) => (A.tv[b] || 0) - (A.tv[a] || 0)),
      pd = a19Pede();
    return `<div class=a19><h3 class=f19-h>Agora: ${typeof snLbl == "function" ? snLbl() : ""}</h3><div class=a19-gr><section class=pan><b class=a19-t>📺 Audiência por episódio</b>${a19Graf(A.eps)}<p class=sm>Média ${a19Med(A.eps.map((x) => x.n)).toFixed(1).replace(".", ",")} · último ${String(e.n).replace(".", ",")}</p></section>
    <section class=pan><b class=a19-t>👥 Satisfação de cada público</b><ul class=a19-sg>${Object.keys(A19SEG).map((k) => `<li><span>${A19SEG[k].ic} ${A19SEG[k].n}</span>${a19Bar(e.seg[k])}<b>${e.seg[k]}</b></li>`).join("")}</ul>${pd ? `<p class=a19-pd>${pd[0]} ${pd[1]}</p>` : ""}</section>
    <section class=pan><b class=a19-t>🎥 Presença na TV</b><ul class=a19-sg>${on.map((i) => `<li><span>${i === S.me ? "<b>Você</b>" : a19Nm(i)}${(A.qt[i] || 0) >= 2 ? " 👻" : ""}</span>${a19Bar(A.tv[i] || 0, "#ff9f43")}<b>⭐${Math.round(S.fame[i] || 0)}</b></li>`).join("")}</ul><p class=sm>👻 passando despercebida · ⭐ popularidade</p></section>
    <section class=pan><b class=a19-t>💬 Repercussão</b>${a19ComH(e.com)}</section></div></div>`;
  }
  const Fr = f19Fr(),
    t = Fr.t[Fr.t.length - 1];
  if (!t) return `<p class=f19-vz>A audiência começa a contar quando uma temporada vai ao ar.</p>`;
  return `<div class=a19><p class=f19-sub>Reputação da franquia: <b>${Math.round(Fr.rep)}</b> · interesse pela próxima edição: <b>${Fr.rep >= 75 ? "alto" : Fr.rep >= 55 ? "médio" : "baixo, e o público pede novidade"}</b></p>${a19RelH(t)}</div>`;
}
function a19RelH(t) {
  const [fx, cor, ic] = a19Faixa(t.rec.nota),
    I = t.ind;
  const li = [
    ["📺", "Audiência média", String(t.aud.med).replace(".", ",")],
    ["📈", "Maior audiência", `${String(t.aud.max).replace(".", ",")} · ${t.aud.maxEp}`],
    ["📉", "Menor audiência", `${String(t.aud.min).replace(".", ",")} · ${t.aud.minEp}`],
    ["🔥", "Mais comentado", I.mais],
    ["💤", "Menos comentado", I.menos],
    ["🏆", "Desafio favorito", I.des],
    ["⭐", "Queen mais popular", I.pop],
    ["🌱", "Maior revelação", I.rev || "—"],
    ["🥀", "Maior decepção", I.dec || "—"],
    ["⚖️", "Eliminação mais controversa", I.ctr || "nenhuma"],
    ["✨", "Momento mais lembrado", I.mom || "—"],
  ];
  return `<div class=a19-rel style="--c:${cor}"><div class=a19-nt><span>${ic}</span><b>${t.rec.nota}</b><small>${fx}</small></div><ul class=a19-sg>${A19PIL.map(([k, ic2, n]) => `<li><span>${ic2} ${n}</span>${a19Bar(t.rec.p[k], cor)}<b>${t.rec.p[k]}</b></li>`).join("")}</ul></div>
  ${t.eps && t.eps.length ? a19Graf(t.eps) : ""}<p class=a19-leg>${t.leg}${I.pres ? " " + I.pres : ""}</p><ul class=a19-ind>${li.map(([a, b, c]) => `<li><b>${a} ${b}</b><span>${c}</span></li>`).join("")}</ul>${t.com && t.com.length ? a19ComH(t.com.slice(-4)) : ""}`;
}
function a19Relatorio(t, back) {
  if (!t) return f19Central();
  gm("full");
  A.innerHTML = `<div class=f19><header class=f19-hd><div><small>Repercussão</small><h2>📈 ${t.as ? "All Stars" : "Temporada"} ${t.sl}</h2></div></header>${a19RelH(t)}<div class=c><button class="btn ghost" onclick="${back || "f19Central()"}">◂ Voltar</button></div></div>`;
}
// a estreia: o lançamento e o que o público achou
function a19Estreia(r) {
  gm("full");
  try {
    scene("title");
  } catch (e) {}
  const t = r.r && r.r.t;
  const lbl = (r.p.as ? "All Stars " : "Temporada ") + r.n;
  if (!t) {
    A.innerHTML = `<div class=f19><h2>📺 No ar: ${lbl}</h2><div class=pan><p>Ela já está no Hall da Fama.</p></div><div class=c><button class=btn onclick="f19Central()">Central da Franquia</button></div></div>`;
    return;
  }
  const d = Math.round((r.r.rep1 - r.r.rep0) * 10) / 10;
  A.innerHTML = `<div class="f19 a19-est"><header class=f19-hd><div><small>Estreia</small><h2>📺 No ar: ${lbl}</h2></div><div class=f19-rep><b>${Math.round(r.r.rep1)}</b><span>reputação ${d >= 0 ? "▲" : "▼"} ${String(Math.abs(d)).replace(".", ",")}</span><i style="--v:${Math.round(r.r.rep1)}%"></i></div></header>
  ${a19RelH(t)}${r.r.virada ? `<p class=a19-pd>🔁 A franquia deu a volta por cima: o público percebeu a mudança.</p>` : ""}
  <div class=c><button class="btn ghost" onclick="f19Central('prod')">🎬 Central da Franquia</button><button class=btn onclick="pick()">💋 Nova temporada</button></div></div>`;
}
function a19Pop() {
  const D = a19Dem();
  if (!D.length) return `<p class=f19-vz>Ninguém foi ao ar ainda.</p>`;
  return `<p class=f19-sub>A popularidade é o quanto o público gosta dela. A presença é o quanto ela aparece. Uma não garante a outra.</p><ol class=a19-rk>${D.slice()
    .sort((a, b) => b.pop - a.pop)
    .slice(0, 15)
    .map((d) => `<li>${av({ ...d.q, id: 905 }, 48, d.crowns ? 1 : 0)}<div><b>${f19Esc(d.n)}</b><small>${f19Esc(d.orig)} · ${f19Esc(d.posTx)}${d.tem ? "" : " · sem dados de audiência"}</small></div><span>⭐ ${d.pop}</span><span>🎥 ${d.tv}</span></li>`)
    .join("")}</ol>`;
}
function a19AS() {
  const D = a19Dem().slice(0, 12);
  if (!D.length) return `<p class=f19-vz>Quando houver temporadas no ar, o público começa a pedir retornos.</p>`;
  return `<p class=f19-sub>Quem o público quer ver de volta. Você escolhe o elenco: ninguém é chamado sem você.</p><div class=a19-asg>${D.map(
    (d) => `<article class=a19-as><header>${av({ ...d.q, id: 906 }, 64, d.crowns ? 1 : 0)}<div><b>${f19Esc(d.n)}</b><small>${f19Esc(d.orig)} · ${f19Esc(d.posTx)}</small></div><span class=a19-dm>${d.dem}<small>demanda</small></span></header>${a19Bar(d.dem, d.tipo == "redenção" ? "#ff9f43" : "#ff4fa8")}
    <p><b>${d.tipo == "redenção" ? "🔁 Volta por redenção" : "💗 Volta por popularidade"}</b>${["Redenção", "Popularidade"].includes(d.mot) ? "" : " · " + d.mot}</p>${d.mom.length ? `<p class=sm>✨ ${f19Esc(d.mom[d.mom.length - 1])}</p>` : ""}<p class=sm>📖 ${d.st.slice(0, 2).join(" · ")}</p></article>`,
  ).join("")}</div><div class=c><button class=btn onclick="SEL=[];allst()">💄 Montar um All Stars</button></div>`;
}

// =====================================================================
// ENCAIXE
// =====================================================================
(() => {
  const st0 = start;
  start = window.start = function () {
    const r = st0.apply(this, arguments);
    try {
      a19Ini();
    } catch (e) {
      console.error("[a19] start", e);
    }
    return r;
  };
  const wk0 = werk;
  werk = window.werk = function () {
    try {
      const A = a19S();
      if (A && !A.f0) a19Ini();
      if (A && (!A.m || A.m.ep !== S.ep)) a19Marca();
    } catch (e) {}
    return wk0.apply(this, arguments);
  };
  const nx0 = nxt;
  nxt = window.nxt = function () {
    try {
      a19Ep();
    } catch (e) {
      console.error("[a19] episódio", e);
    }
    return nx0.apply(this, arguments);
  };
  const cr0 = crown;
  crown = window.crown = function () {
    const r = cr0.apply(this, arguments);
    try {
      a19Ep();
      a19Fecha();
      // a produção que acabou de gravar já tem a recepção guardada (hof roda antes, dentro de crown)
      if (typeof f19Segura == "function") f19Segura();
    } catch (e) {
      console.error("[a19] final", e);
    }
    return r;
  };
  // o público pede: sugestões no topo da escolha do All Stars
  const as0 = allst;
  allst = window.allst = function () {
    const r = as0.apply(this, arguments);
    try {
      if (!F19.dom || A.querySelector(".as39")) return r; // 23.x: o pedido do público agora está em cada cartão e na ordem "Mais pedidas"
      const D = a19Dem().slice(0, 6),
        b = A.querySelector(".asbar");
      if (D.length && b)
        b.insertAdjacentHTML(
          "afterend",
          `<div class=a19-pedem><b>🔥 O público pede</b>${D.map((d) => `<button type=button class="btn sm ghost${SEL.includes(d.k) ? " on" : ""}" onclick="tgK('${d.k}')" title="${f19Esc(d.mot)} · ${f19Esc(d.st[0])}">${av({ ...d.q, id: 907 }, 30)}<span>${f19Esc(d.n.split(" ")[0])}</span><em>${d.dem}</em></button>`).join("")}<button type=button class="btn sm ghost" onclick="f19Central('as')">Ver os motivos</button></div>`,
        );
    } catch (e) {
      console.error("[a19] all stars", e);
    }
    return r;
  };
  if (!F19.dom) return;
  // botão "Repercussão" na Werk Room, ao lado do "Temporada"
  setInterval(() => {
    try {
      let b = document.getElementById("a19b");
      const on = !!(S && S.qs && S.a19 && S.a19.eps && S.a19.eps.length && !S.spec && syIn(S.me) && d16Sala() && !CINE.on && !T15.ov && !T15.on && S.win == null && !(typeof wblk == "function" && wblk()));
      if (!b) {
        if (!on) return;
        b = document.createElement("button");
        b.type = "button";
        b.id = "a19b";
        b.className = "btn sm";
        b.title = "O que o público está achando (R)";
        b.innerHTML = "📈 Repercussão";
        b.onclick = a19Abre;
        g9Game().appendChild(b);
      }
      b.hidden = !on;
    } catch (e) {}
  }, 400);
  window.addEventListener(
    "keydown",
    (e) => {
      if ((e.key || "").toLowerCase() != "r" || e.repeat || e.ctrlKey || e.metaKey || e.altKey || (e.target && /INPUT|TEXTAREA/.test(e.target.tagName))) return;
      const b = document.getElementById("a19b");
      if (b && !b.hidden) e.preventDefault(), a19Abre();
    },
    true,
  );
})();
function a19Abre() {
  if (T15.ov) return;
  t18Carta({ c: "#ff4fa8", ic: "📈", sup: "O que o público está achando", tt: "Repercussão", html: a19Painel(), go: "Fechar", largo: 1 });
}
