// =====================================================================
// 🥂 CAMARIM VERMELHO · a política do All Stars (15.0)
// =====================================================================
// Ordem do episódio All Stars:
//   júri (judge5: as 2 melhores com o batom, depois as 2 em risco) → CAMARIM VERMELHO (aqui) →
//   Lip Sync pelo Legado → a vencedora escreve um nome no batom (asel/cvDecide) → revelação →
//   eliminação → repercussão nos Bastidores (cvOut + untuck).
// A regra não muda: só quem vence o lip sync escolhe, entre as 2 em risco. O que muda é COMO ela escolhe:
// desempenho, ameaça, amizade, alianças, promessas, traições e o que ouviu no camarim.
//
// Estado persistente da temporada em S.pol (vai no save):
//   al  alianças  {id, m:[ids], obj, alvo, cf (confiança 0-100), ep, fim, h:[{ep,t}], on}
//   pm  promessas {id, de, pa, k, alvo, ep, ate, st}
//       k: salvar (vale se "de" vencer o lip sync desta noite) · proteger (vale até o ep "ate")
//          alvo (de escreve "alvo" no batom) · defender (falar com as vencedoras por "pa", nesta noite)
//       st: aberta · cumprida · quebrada · sem efeito · expirou
//   li  mentiras  {id, de, a (para quem), sobre, t, k, ep, desc (descoberta)}
//   mem memória   {ep, k, a (quem fez), b (com quem), ...}  k: quebra · cumpre · mentira · traicao · alianca · rompe · tirou · salvou
//   tr  reputação de palavra (0-100) · mira  quanto cada uma virou alvo · sab  o que você sabe (ids "li3", "pm5", "al2")
//   cv  o camarim desta noite (pedidos, pressões: inc[vencedora][queen] > 0 puxa para salvar)
//   rx  a repercussão da última decisão
// Relação: com você usa S.rel (0-1000); entre queens do jogo usa qlQv/qlQd (-100..100).

const CV_EST = { doce: "emo", dramática: "emo", raiz: "leal", festeira: "leal", vaidosa: "comp", misteriosa: "estr", debochada: "mani", caótica: "imp" };
const CV_HON = { emo: 0.85, leal: 0.95, comp: 0.75, estr: 0.6, mani: 0.4, imp: 0.65 };
const CV_ESTN = { emo: "emotiva", leal: "leal", comp: "competitiva", estr: "estrategista", mani: "manipuladora", imp: "impulsiva" };
// quanto cada estilo pesa a ameaça competitiva e o desempenho da noite na hora do batom
const CV_W = { comp: { emo: 0.3, leal: 0.3, comp: 1, estr: 0.9, mani: 0.7, imp: 0.45 }, just: { emo: 0.8, leal: 0.9, comp: 0.6, estr: 0.35, mani: 0.3, imp: 0.5 } };
// efeito de cada tipo de pedido conforme o estilo de quem ouve (puxa para salvar quem pede)
const CV_EF = {
  emo: { emo: 14, leal: 12, comp: 4, estr: 3, mani: 2, imp: 9 },
  deal: { emo: 6, leal: 8, comp: 9, estr: 16, mani: 12, imp: 5 },
  comp: { emo: 5, leal: 6, comp: 12, estr: -3, mani: 2, imp: 6 },
  ameaca: { emo: 4, leal: 5, comp: 9, estr: 12, mani: 8, imp: 7 }, // empurra a OUTRA
  mentira: { emo: 14, leal: 12, comp: 10, estr: 9, mani: 5, imp: 14 }, // empurra a OUTRA, se acreditar
  cobra: { emo: 16, leal: 22, comp: 10, estr: 9, mani: 5, imp: 10 },
  confronto: { emo: -8, leal: -4, comp: 3, estr: -6, mani: -8, imp: 3 },
  quieto: { emo: 0, leal: 0, comp: 3, estr: 3, mani: 0, imp: 0 },
};
let CVX = { tok: 0, next: null, busy: 0, ob: 0, em: {}, dlg: null };

const cvCl = (v, a, b) => Math.max(a, Math.min(b, v));
const cvP = (L) => L[Math.floor(Math.random() * L.length)];
const cvN = (i) => (Q[i] ? nm1(i) : "?");
const cvEpN = (k) => "ep. " + (k + 1);
const cvKey = () => S.ep + "|" + (S.sn || 0);
const cvEst = (i) => CV_EST[typeof psT == "function" ? psT(i) : "doce"] || "emo";
const cvFmt = (s, o) => String(s).replace(/\{(\w+)\}/g, (_, k) => (o[k] != null ? o[k] : ""));
function cvS() {
  if (!S) return null;
  const p = (S.pol = S.pol || {});
  ["al", "pm", "li", "mem"].forEach((k) => (p[k] = p[k] || []));
  ["tr", "mira", "sab"].forEach((k) => (p[k] = p[k] || {}));
  return p;
}
function cvAff(a, b) {
  if (a === b) return 100;
  if (a === S.me || b === S.me) {
    const o = a === S.me ? b : a;
    return cvCl(((S.rel[o] == null ? 500 : S.rel[o]) - 500) / 5, -100, 100);
  }
  return typeof qlQv == "function" ? qlQv(a, b) : 0;
}
function cvAffD(a, b, d) {
  if (a == null || b == null || a === b || !Q[a] || !Q[b]) return;
  if (a === S.me || b === S.me) {
    const o = a === S.me ? b : a;
    S.rel[o] = cvCl((S.rel[o] == null ? 500 : S.rel[o]) + d * 5, 0, 1000);
  } else if (typeof qlQd == "function") qlQd(a, b, d);
}
const cvTr = (i) => (cvS().tr[i] == null ? 60 : cvS().tr[i]);
const cvTrD = (i, d) => (cvS().tr[i] = cvCl(cvTr(i) + d, 0, 100));
const cvMem = (k, a, b, x) => cvS().mem.push(Object.assign({ ep: S.ep, k, a, b }, x || {}));
const cvIn = (i) => i != null && S.qs.includes(i);
const cvAI = (i) => cvIn(i) && i !== S.me;
const cvMeOn = () => !S.spec && cvIn(S.me);
const cvSab = (id) => (cvS().sab[id] = 1);

// ---------- alianças, promessas, mentiras ----------
const cvAl = (a, b) => cvS().al.find((x) => x.on && x.m.includes(a) && x.m.includes(b));
function cvAlNew(m, obj, alvo) {
  const p = cvS();
  let x = cvAl(m[0], m[1]);
  if (x) {
    x.cf = cvCl(x.cf + 15, 0, 100);
    return x;
  }
  x = { id: p.al.length + 1, m: m.slice(), obj: obj || "chegar juntas à final", alvo: alvo == null ? null : alvo, cf: 60, ep: S.ep, fim: null, h: [{ ep: S.ep, t: "formada" }], on: 1 };
  p.al.push(x);
  if (m.includes(S.me)) S.ally[m.find((i) => i !== S.me)] = 1;
  else {
    S.pa = S.pa || [];
    if (!S.pa.some((q) => q.includes(m[0]) && q.includes(m[1]))) S.pa.push([m[0], m[1]]);
  }
  cvMem("alianca", m[0], m[1]);
  return x;
}
function cvAlEnd(x, por, motivo) {
  x.on = 0;
  x.fim = S.ep;
  x.h.push({ ep: S.ep, t: motivo, por });
  const [a, b] = x.m;
  S.pa = (S.pa || []).filter((q) => !(q.includes(a) && q.includes(b)));
  if (x.m.includes(S.me)) delete S.ally[x.m.find((i) => i !== S.me)];
  cvMem("rompe", por, x.m.find((i) => i !== por), { t: motivo });
}
function cvPm(de, pa, k, alvo, ate) {
  const p = cvS(),
    o = { id: p.pm.length + 1, de, pa, k, alvo: alvo == null ? null : alvo, ep: S.ep, ate: ate == null ? S.ep : ate, st: "aberta" };
  p.pm.push(o);
  if (de === S.me || pa === S.me) cvSab("pm" + o.id);
  return o;
}
const cvPmAb = (f) => cvS().pm.filter((x) => x.st == "aberta" && f(x));
// promessa que vale NESTA decisão: salvar/alvo desta noite, ou proteção ainda no prazo
const cvPmVale = (m, w) => m.de === w && ((m.k == "salvar" && m.ep === S.ep) || (m.k == "alvo" && m.ep === S.ep) || (m.k == "proteger" && m.ate >= S.ep));
function cvLi(de, a, sobre, t, k) {
  const p = cvS(),
    o = { id: p.li.length + 1, de, a, sobre: sobre == null ? null : sobre, t, k: k || "boato", ep: S.ep, desc: 0 };
  p.li.push(o);
  if (de === S.me) cvSab("li" + o.id);
  return o;
}

// ---------- o peso de cada nome no batom ----------
function cvThreat(x) {
  const qs = S.qs,
    v = qs.map((i) => S.pts[i] || 0),
    m = v.reduce((a, b) => a + b, 0) / Math.max(1, v.length),
    sd = Math.sqrt(v.reduce((a, b) => a + (b - m) * (b - m), 0) / Math.max(1, v.length)) || 1;
  return (((S.pts[x] || 0) - m) / sd) * 10 + (S.stars[x] || 0) * 6 + ((S.fame[x] || 50) - 50) * 0.1;
}
// quanto a vencedora w quer tirar x (maior = mais perto do batom); r guarda os motivos (testes e repercussão)
function cvWhy(w, x, bt) {
  const st = cvEst(w),
    p = cvS(),
    c = p.cv && p.cv.k == cvKey() ? p.cv : null,
    o = bt.find((i) => i !== x),
    r = [];
  let s = 0;
  const th = cvThreat(x) * CV_W.comp[st];
  s += th;
  if (th > 8) r.push("ameaça");
  if (o != null && S.res && S.res[x] && S.res[o] && S.res[x].t < S.res[o].t) {
    s += 10 * CV_W.just[st];
    r.push("pior noite");
  }
  const af = cvAff(w, x);
  s -= af * 0.35;
  if (af < -30) r.push("rival");
  if (af > 30) r.push("amiga");
  const al = cvAl(w, x);
  if (al) (s -= 10 + al.cf * 0.15), r.push("aliada");
  if (o != null && cvAl(w, o)) s += 5;
  const hon = CV_HON[st];
  cvPmAb((m) => cvPmVale(m, w) && m.k != "alvo" && m.pa === x).forEach(() => ((s -= 45 * hon), r.push("prometeu salvar")));
  cvPmAb((m) => cvPmVale(m, w) && m.k == "alvo" && m.alvo === x).forEach(() => ((s += 45 * hon), r.push("prometeu tirar")));
  const tr = p.mem.filter((e) => e.a === x && e.b === w && /quebra|mentira|traicao/.test(e.k)).length;
  if (tr) (s += Math.min(50, tr * 25)), r.push("traição antiga");
  p.al.filter((a) => a.on && a.m.includes(w) && a.alvo === x).forEach(() => ((s += 20), r.push("vingança")));
  if (c && c.inc[w] && c.inc[w][x]) s -= c.inc[w][x];
  if (p.mira[x]) s += p.mira[x] * 0.5 * CV_W.comp[st];
  return { s, r };
}
function cvDecide(w, bt) {
  try {
    if (!S.as) return null;
    const L = bt.filter((i) => S.qs.includes(i));
    if (L.length < 2) return L[0];
    // o pacto do batom de antes continua valendo
    if (S.opact && S.opact.who == w && L.includes(S.opact.target) && Math.random() < 0.75) return S.opact.target;
    const nz = cvEst(w) == "imp" ? 24 : 16;
    let best = null,
      bs = -1e9;
    L.forEach((x) => {
      const v = cvWhy(w, x, L).s + R(-nz, nz);
      if (v > bs) (bs = v), (best = x);
    });
    return best;
  } catch (e) {
    console.error("[camarim] decisão", e);
    return null;
  }
}

// ---------- falas ----------
const CVL = {
  emo: ["Eu tô com medo, {w}. Ainda não mostrei quem eu sou de verdade.", "Me dá mais uma semana. Uma só. Eu te provo.", "Ir embora agora ia me quebrar. Eu ainda tenho muito pra mostrar."],
  emoB: ["Já fiquei no fundo no {epb} e voltei. Me deixa voltar de novo.", "Eu caí no {epb} e levantei. Deixa eu levantar mais uma vez."],
  deal: ["Me salva hoje e o seu nome nunca vai pro meu batom. Palavra.", "Se você me poupar, eu te devo uma. E eu pago as minhas dívidas.", "Fica comigo até a final. Juntas a gente vai longe."],
  comp: ["Eu tenho {nv}, {w}. A {o} tem {ov}. Faz as contas.", "Olha o meu caminho até aqui e olha o dela. Não tem comparação."],
  compN: ["Hoje eu fui melhor que a {o}. Os jurados viram.", "Eu errei hoje, mas a {o} errou mais."],
  ameaca: ["Se a {o} ficar, ela vem atrás de você. Você sabe disso.", "A {o} é a mais perigosa aqui. Eu sou a escolha segura."],
  mentira: ["Não queria te contar… mas a {o} disse que você só ganhou por pena.", "Ouvi a {o} dizendo que, se vencer uma, o primeiro nome no batom dela é o seu."],
  cobra: ["Lembra do que você me disse no {epp}? Chegou a hora.", "A gente tem uma aliança, {w}. Ela vale hoje ou não vale nunca."],
  confronto: ["Você já me deixou na mão no {epq}. Vai fazer de novo?", "Fala na minha cara se o nome é o meu."],
};
const CVR = {
  emo: ["Ai, não faz isso comigo… eu vou pensar, juro.", "Meu coração tá dividido, sério."],
  leal: ["Eu ouvi. De verdade.", "Vou ser justa. É tudo o que eu posso prometer."],
  comp: ["Vou olhar o que cada uma entregou.", "Quem fez mais, fica. Simples assim."],
  estr: ["Interessante. Vou guardar isso.", "Anotado. Vamos ver como a noite termina."],
  mani: ["Claro, querida. Claro.", "Fica tranquila. Ou não. Brincadeira."],
  imp: ["Tá. Agora me deixa respirar.", "Não me pressiona, que eu escolho pior."],
};
const CVPROM = { emo: "Não vou escrever o seu nome. Prometo.", leal: "Você fica. Tem a minha palavra.", comp: "Pelo que eu vi hoje, você fica.", estr: "Combinado. Você fica, e eu lembro disso depois.", mani: "Relaxa. O seu nome nem passou pela minha cabeça.", imp: "Tá bom, tá bom. Você fica." };
const CVJUST = { emo: "Eu sei. Eu errei. Desculpa, de verdade.", leal: "Eu errei com você. Não vou fingir que não.", comp: "Escolhi pela competição. Não foi pessoal.", estr: "Era o melhor movimento naquela noite. Você faria igual.", mani: "Promessa? Eu disse que ia pensar. Você ouviu o que quis.", imp: "E vai fazer o quê? Chorar no espelho?" };
const CVLIE = { emo: "Eu entrei em pânico. Desculpa.", leal: "Foi errado. Eu assumo.", comp: "Foi jogo. Eu queria ficar.", estr: "Você teria feito o mesmo no meu lugar.", mani: "Eu? Inventar? Que imaginação a sua.", imp: "Menti, sim. E faria de novo." };
const CVMEN = { emo: "Eu… só disse o que eu sentia.", leal: "Falei, sim. E falo na sua cara: você é perigosa.", comp: "Disse que você é forte. É um elogio, querida.", estr: "Isso aqui é um jogo. Você também tá jogando.", mani: "Eu? Imagina. Alguém tá querendo separar a gente.", imp: "Falei e falo de novo!" };
const cvVit = (i) => {
  const n = S.stars[i] || 0;
  return n ? `${n} vitória${n > 1 ? "s" : ""}` : "nenhuma vitória";
};
function cvVars(x, w, o) {
  const h = S.hist[x] || [],
    eb = h.findIndex((v, k) => k < S.ep && v == "BOTTOM"),
    p = cvS(),
    pr = p.pm.filter((m) => m.de === w && m.pa === x).pop(),
    q = p.mem.filter((e) => e.k == "quebra" && e.a === w && e.b === x).pop();
  return { w: w === S.me ? nm1(S.me) : cvN(w), o: cvN(o), x: cvN(x), nv: cvVit(x), ov: cvVit(o), epb: eb >= 0 ? cvEpN(eb) : "", epp: pr ? cvEpN(pr.ep) : "ep. passado", epq: q ? cvEpN(q.ep) : "ep. passado" };
}
// o tipo de pedido que uma queen do jogo faz para a vencedora
function cvTipo(x, w) {
  const p = cvS(),
    st = cvEst(x),
    o = p.cv.b.find((i) => i !== x);
  if (cvPmAb((m) => cvPmVale(m, w) && m.pa === x && m.k != "alvo").length || cvAl(w, x)) return "cobra";
  if (p.mem.some((e) => e.k == "quebra" && e.a === w && e.b === x)) return st == "imp" || st == "comp" ? "confronto" : "emo";
  if (st == "emo") return "emo";
  if (st == "leal") return Math.random() < 0.4 ? "deal" : "emo";
  if (st == "comp") return (S.stars[x] || 0) >= (S.stars[o] || 0) ? "comp" : "ameaca";
  if (st == "estr") return "deal";
  if (st == "mani") return Math.random() < 0.55 ? "mentira" : "ameaca";
  return cvAff(w, x) < -20 ? "confronto" : "ameaca";
}
function cvTipoTxt(t, x, w, o) {
  const v = cvVars(x, w, o);
  let L = CVL[t] || CVL.emo;
  if (t == "emo" && v.epb && Math.random() < 0.5) L = CVL.emoB;
  if (t == "comp" && !(S.stars[x] || 0)) L = CVL.compN;
  return cvFmt(cvP(L), v);
}
const cvInc = (w, x, d) => {
  const c = cvS().cv;
  if (!c) return;
  c.inc[w] = c.inc[w] || {};
  c.inc[w][x] = (c.inc[w][x] || 0) + d;
};
// aplica um pedido de x para w (o = a outra em risco). Devolve 1 se a mentira colou.
function cvPedeFx(t, x, w, o) {
  const sw = cvEst(w),
    fr = 1 + cvAff(w, x) / 200;
  let ok = 1;
  if (t == "ameaca") {
    const fraco = cvThreat(o) < cvThreat(x) ? 0.5 : 1;
    cvInc(w, o, -CV_EF.ameaca[sw] * fraco);
  } else if (t == "mentira") {
    ok = Math.random() < (sw == "mani" ? 0.4 : sw == "estr" ? 0.55 : 0.75) ? 1 : 0;
    cvLi(x, w, o, t, "boato");
    if (ok) {
      cvInc(w, o, -CV_EF.mentira[sw]);
      cvAffD(w, o, -12);
    } else cvInc(w, x, -6);
  } else if (t == "cobra") {
    const tem = cvPmAb((m) => cvPmVale(m, w) && m.pa === x && m.k != "alvo").length || cvAl(w, x);
    cvInc(w, x, tem ? CV_EF.cobra[sw] * CV_HON[sw] * 1.2 : -4);
  } else cvInc(w, x, (CV_EF[t] || CV_EF.emo)[sw] * fr);
  return ok;
}
// depois do pedido: a vencedora promete? (uma manipuladora promete até para as duas)
function cvPromete(w, x) {
  const c = cvS().cv,
    st = cvEst(w),
    v = ((c.inc[w] || {})[x] || 0) + cvAff(w, x) * 0.3,
    ja = cvPmAb((m) => m.de === w && m.k == "salvar" && m.ep === S.ep);
  if (ja.some((m) => m.pa === x)) return null;
  if (ja.length && st != "mani" && st != "imp") return null;
  if (st == "mani" ? Math.random() < 0.6 : v > 16 && Math.random() < 0.65) return cvPm(w, x, "salvar");
  return null;
}

// ---------- o camarim ----------
function cvOk() {
  try {
    if (!S || !S.as || !S.qs || S.fn || ce().f) return false;
    const ls = S.ls || [],
      bt = (S.bt || []).filter((i) => S.qs.includes(i) && !ls.includes(i));
    return ls.length == 2 && bt.length == 2;
  } catch (e) {
    return false;
  }
}
function cvT(fn, ms) {
  const tok = CVX.tok;
  setTimeout(() => {
    if (tok === CVX.tok && S && S.pol && S.pol.cv) {
      try {
        fn();
      } catch (e) {
        console.error("[camarim]", e);
      }
    }
  }, ms);
}
const CV_SP = { w: [[136, 122], [184, 122]], b: [[52, 132], [268, 138]], me: [160, 146], cant: [[92, 70], [228, 72], [40, 96], [280, 150]], s: [[28, 72], [80, 66], [236, 104], [300, 124], [100, 150], [220, 150], [20, 116], [300, 150]] };
const cvE = (i) => WD && WD.ents.find((e) => e.id === i);
function cvMove(i, x, y, fd) {
  const e = cvE(i);
  if (!e || e.me) return;
  if (e.wsv == null) e.wsv = e.wander || 0;
  e.wander = 0;
  e.path = cvRota(e, x, y);
  e.spd = 46;
  e.fd = fd;
}
function cvHome(i) {
  const e = cvE(i);
  if (!e || e.me) return;
  if (e.home) e.path = cvRota(e, e.home[0], e.home[1]);
  e.fd = e.hd;
  setTimeout(() => {
    if (e.wsv) e.wander = e.wsv;
    e.wsv = null;
  }, 1800);
}
// rota pelo chão livre (antes: linha reta, atravessando sofá, bar e bancadas)
function cvRota(e, x, y) {
  try {
    const t = nearFree(WD, ...tOf(WD, x, y), e),
      r = t && bfs(WD, ...tOf(WD, e.x, e.y), t[0], t[1]);
    if (!r) return [];
    if (free(WD, x, y) && t[0] === tOf(WD, x, y)[0] && t[1] === tOf(WD, x, y)[1]) r.push([x, y]);
    return r;
  } catch (er) {
    return [];
  }
}
const cvRx = (i, em, ms) => (CVX.em[i] = { e: em, u: performance.now() + (ms || 3800) });
function cvEmo(i) {
  const r = CVX.em[i];
  if (r && performance.now() < r.u) return r.e;
  const c = cvS().cv;
  if (!c) return "";
  if (c.quer && c.quer[i]) return "💬";
  if (c.w.includes(i)) return "💄";
  if (c.b.includes(i)) return "😰";
  return "";
}
function cvFeed(ic, t, priv) {
  const c = cvS().cv;
  if (!c) return;
  c.feed.push({ ic, t, p: priv ? 1 : 0 });
  if (!CVX.dlg) cvPainel();
}

// entrada: o júri acabou, o lip sync espera
function cvAbre(next) {
  const p = cvS(),
    ls = S.ls.slice(),
    bt = S.bt.filter((i) => S.qs.includes(i) && !ls.includes(i));
  p.cv = { k: cvKey(), w: ls, b: bt, n: cvMeOn() ? 3 : 0, used: 0, inc: {}, feed: [], did: {}, quer: {}, falou: {}, ment: {}, def: {}, fim: 0 };
  CVX.tok++;
  CVX.next = next;
  CVX.busy = 0;
  CVX.ob = 0;
  CVX.em = {};
  CVX.dlg = null;
  if (typeof BUB != "undefined") for (const k in BUB) delete BUB[k];
  gm("dock");
  cvMundo();
  cvFeed("🥂", `${ls.map(cvN).join(" e ")} têm o batom nas mãos. ${bt.map(cvN).join(" e ")} estão em risco.`);
  if (typeof snd == "function") snd("sash");
  cvPainel();
  cvT(() => cvAuto(), 1600);
}
function cvMundo() {
  const c = cvS().cv,
    me = S.me,
    ents = [];
  const pos = (i) => {
    const kw = c.w.indexOf(i),
      kb = c.b.indexOf(i);
    return kw >= 0 ? [CV_SP.w[kw], 0] : kb >= 0 ? [CV_SP.b[kb], kb ? 1 : 2] : null;
  };
  if (cvMeOn()) {
    const p0 = pos(me);
    ents.push(qE(me, { me: 1, x: p0 ? p0[0][0] : CV_SP.me[0], y: p0 ? p0[0][1] : CV_SP.me[1], name: "Você" }));
  }
  let ks = 0;
  S.qs
    .filter((i) => i !== me || !cvMeOn())
    .forEach((i) => {
      if (i === me) return;
      let p0 = pos(i);
      const safe = !p0;
      if (safe) p0 = [CV_SP.s[ks++ % CV_SP.s.length], 0];
      const tx = Math.floor(p0[0][0] / 16),
        ty = Math.floor(p0[0][1] / 16);
      ents.push(
        qE(i, {
          x: p0[0][0],
          y: p0[0][1],
          dir: p0[1],
          fixed: 1,
          wander: safe ? 1 : 0,
          zone: [Math.max(0, tx - 1), Math.max(3, ty - 1), Math.min(19, tx + 1), Math.min(9, ty)],
          emo: () => cvEmo(i),
          label: () => cvLbl(i),
          use: () => cvFala(i),
        }),
      );
    });
  world({
    kind: "cv20",
    rows: 10,
    camTop: 0,
    bg: cvBg,
    fx: cvFx,
    ents,
    props: [
      { x: 252, y: 60, w: 60, h: 44, rr: 12, label: "🍸 Ficar no bar, de olho em tudo", use: () => cvBar() },
      { x: 10, y: 44, w: 30, h: 10, rr: 12, label: "🎤 Porta do palco: encerrar o camarim", use: () => cvFim() },
    ],
    btn: 1,
    hint: () => (cvMeOn() ? "Ande até uma queen e aperte E para conversar · conversas em particular só se ouvem de perto" : "Você assiste ao camarim de longe"),
  });
  WD.ents.forEach((e) => {
    if (!e.me) {
      e.home = [e.x, e.y];
      e.hd = e.dir;
    }
  });
}
function cvLbl(i) {
  const c = cvS().cv;
  if (!c || !cvMeOn()) return "";
  if (c.used >= c.n) return "⏳ Não dá tempo de mais nenhuma conversa";
  if (c.falou[i]) return `✔ Você já conversou com ${cvN(i)}`;
  if (c.quer[i]) return `💬 Ouvir ${cvN(i)}`;
  return `💬 Conversar com ${cvN(i)}`;
}

// ---------- cenário ----------
function cvBg(X, W) {
  F(X, 0, 0, 320, 160, "#24050f");
  for (let y = 56; y < 160; y += 16) for (let x = ((y / 16) % 2) * 16; x < 320; x += 32) F(X, x, y, 16, 16, "#2c0814");
  // parede de veludo
  for (let x = 0; x < 320; x += 8) {
    F(X, x, 0, 8, 56, x % 16 ? "#5a0a1e" : "#4a0618");
    F(X, x + (x % 16 ? 6 : 1), 0, 1, 56, x % 16 ? "#6e1428" : "#3a0412");
  }
  F(X, 0, 54, 320, 3, "#c8a030");
  F(X, 0, 57, 320, 2, "#5a3a10");
  // três espelhos de camarim com lâmpadas
  [44, 128, 212].forEach((mx) => {
    F(X, mx - 2, 14, 68, 30, "#8a6a10");
    F(X, mx, 16, 64, 26, "#c8a030");
    F(X, mx + 3, 19, 58, 20, "#2a1a3a");
    F(X, mx + 3, 19, 58, 2, "#4a3a6a");
    for (let k = 0; k < 6; k++) F(X, mx + 8 + k * 9 - k, 37 - k * 3, 6, 1, "#5a4a8a");
    for (let k = 0; k < 7; k++) {
      F(X, mx + 2 + k * 10, 12, 3, 3, "#ffe9a0");
      F(X, mx + 2 + k * 10, 43, 3, 3, "#ffe9a0");
    }
    // bancada
    F(X, mx - 6, 44, 76, 9, "#6b2a1a");
    F(X, mx - 6, 44, 76, 2, "#b0601a");
    F(X, mx + 6, 40, 3, 5, "#ff2d55");
    F(X, mx + 6, 39, 3, 1, "#ffd6e0");
    F(X, mx + 14, 41, 5, 4, "#c38bff");
    F(X, mx + 48, 40, 4, 5, "#7ae0ff");
    F(X, mx + 55, 42, 6, 3, "#ffd24a");
  });
  W.block(0, 0, 20, 3);
  // porta do palco
  F(X, 10, 16, 30, 38, "#140208");
  F(X, 12, 18, 26, 36, "#3a0a18");
  F(X, 33, 36, 2, 3, "#ffd24a");
  F(X, 14, 8, 22, 7, "#140208");
  F(X, 15, 9, 20, 5, "#ff2d55");
  // tapete redondo
  F(X, 96, 112, 128, 40, "#4a0c22");
  F(X, 104, 108, 112, 48, "#4a0c22");
  F(X, 100, 116, 120, 32, "#5e1430");
  for (let x = 108; x < 212; x += 8) F(X, x, 131, 4, 1, "#c8a030");
  // sofá de veludo
  F(X, 108, 80, 104, 14, "#7a0c2a");
  F(X, 108, 80, 104, 2, "#b02044");
  F(X, 104, 88, 112, 14, "#a8163a");
  F(X, 104, 88, 112, 2, "#d0305a");
  F(X, 100, 82, 8, 22, "#7a0c2a");
  F(X, 212, 82, 8, 22, "#7a0c2a");
  for (let x = 118; x < 208; x += 22) F(X, x, 83, 2, 2, "#ffd24a");
  F(X, 104, 102, 112, 2, "#3a0412");
  W.block(6, 5, 8, 1);
  // mesinha com champanhe
  F(X, 150, 108, 20, 6, "#c8a030");
  F(X, 156, 100, 8, 9, "#e8f4ff");
  F(X, 158, 96, 2, 5, "#2a6a3a");
  F(X, 162, 97, 2, 4, "#2a6a3a");
  // bar
  F(X, 256, 62, 56, 6, "#140208");
  for (let k = 0; k < 7; k++) {
    const c = ["#3ddc97", "#ffd24a", "#ff2bd6", "#7ae0ff", "#ff7a00", "#c38bff", "#ffffff"][k];
    F(X, 260 + k * 7, 26, 4, 10, c);
    F(X, 261 + k * 7, 23, 2, 3, c);
  }
  F(X, 256, 36, 56, 3, "#6b2a1a");
  F(X, 256, 72, 56, 30, "#3a1a10");
  F(X, 256, 70, 56, 4, "#8a5a3a");
  for (let x = 260; x < 312; x += 10) F(X, x, 78, 1, 22, "#2a0f08");
  F(X, 270, 64, 3, 6, "#ffd6e0");
  F(X, 290, 63, 4, 7, "#e8f4ff");
  W.block(16, 4, 4, 2);
  // pufes
  [[40, 150], [292, 112]].forEach(([x, y]) => {
    F(X, x - 8, y - 6, 16, 9, "#c01f5a");
    F(X, x - 8, y - 6, 16, 2, "#ff6fae");
  });
}
function cvFx(X, t, W) {
  if (typeof ntext == "function") ntext(X, "CAMARIM VERMELHO", 160, 10, 5, "#ffb0c8", "#ff2d55");
  [44, 128, 212].forEach((mx, k) => glow(X, mx + 32, 28, 40, "#ffe9a0", 0.16 + 0.04 * Math.sin(t * 2.3 + k)));
  glow(X, 160, 110, 70, "#ff2d55", 0.12);
  glow(X, 284, 40, 30, "#c38bff", 0.14 + 0.05 * Math.sin(t * 1.7));
  // silêncio e tensão: a sala escurece e só as duas ficam na luz
  if (W.spot && W.t < W.spot.u) {
    const a = Math.min(1, (W.spot.u - W.t) * 2, (W.t - W.spot.s) * 3);
    X.fillStyle = `rgba(8,0,12,${0.3 * a})`;
    X.fillRect(0, 0, W.w, W.h);
    W.spot.ids.forEach((id) => {
      const e = W.ents.find((z) => z.id === id);
      if (e) glow(X, e.x, e.y - 22, 34, "#ffd6e8", 0.4 * a);
    });
  }
}

// ---------- as cenas das queens do jogo ----------
function cvSpot(a, b) {
  const ea = cvE(a),
    eb = b != null ? cvE(b) : null;
  if (eb && eb.me) return [eb.x - 22, eb.y];
  if (eb && (!eb.wander || eb.wsv != null) && !ea) return [eb.x, eb.y];
  return cvP(CV_SP.cant);
}
// b: {a, b2, ln:[[i,t]], priv, ic, feed, cam, tense, em:{i:emoji}, fx(ouviu)}
function cvPlay(b) {
  const c = cvS().cv;
  if (!c) return;
  const me = cvMeOn() ? cvE(S.me) : null,
    eb = b.b2 != null ? cvE(b.b2) : null,
    vai = b.vai || (eb && !eb.wander && !eb.me ? "b" : null),
    sp = vai == "b" && eb ? [eb.x - 22 * (eb.x > 160 ? -1 : 1), eb.y] : b.b2 === S.me && me ? [me.x + (me.x > 160 ? -22 : 22), me.y] : cvSpot(b.a, b.b2),
    ouviu = !b.priv || b.a === S.me || b.b2 === S.me || CVX.ob > 0 || (me && Math.hypot(me.x - sp[0], me.y - sp[1]) < 72);
  if (b.priv && CVX.ob > 0 && !(me && Math.hypot(me.x - sp[0], me.y - sp[1]) < 72)) CVX.ob--;
  CVX.busy = 1;
  if (vai == "b" || b.b2 === S.me) cvMove(b.a, sp[0], sp[1], sp[0] < (eb ? eb.x : me ? me.x : 160) ? 2 : 1);
  else {
    cvMove(b.a, sp[0] - 11, sp[1], 2);
    if (b.b2 != null) cvMove(b.b2, sp[0] + 11, sp[1], 1);
  }
  const t0 = 1500;
  let d = t0;
  b.ln.forEach(([i, t]) => {
    const dd = d;
    cvT(() => {
      if (cvIn(i) && !CVX.dlg) say(i, ouviu ? t : "…", 1); // 23.x: não fala por cima da sua conversa
    }, dd);
    d += Math.max(2300, 1000 + t.length * 48);
  });
  if (b.em) Object.keys(b.em).forEach((i) => cvT(() => cvRx(+i, b.em[i], 4200), t0 + 500));
  if (b.tense) cvT(() => WD && (WD.spot = { ids: [b.a, b.b2], s: WD.t, u: WD.t + (d - t0) / 1000 }), t0);
  if (b.fx) b.fx(ouviu);
  if (ouviu) cvFeed(b.ic || "💬", b.feed);
  cvT(() => {
    cvHome(b.a);
    if (b.b2 != null && b.b2 !== S.me) cvHome(b.b2);
    CVX.busy = 0;
  }, d + 500);
}
// candidatas a cena, com peso; c.did evita repetir
function cvCands() {
  const p = cvS(),
    c = p.cv,
    W = c.w,
    B = c.b,
    aiW = W.filter(cvAI),
    aiB = B.filter(cvAI),
    safe = S.qs.filter((i) => !W.includes(i) && !B.includes(i)),
    aiS = safe.filter(cvAI),
    L = [],
    add = (k, w, mk) => {
      if (!c.did[k] && w > 0) L.push({ k, w, mk });
    };
  // 1 · quem está em risco procura a vencedora
  aiB.forEach((x) =>
    W.forEach((w) => {
      const o = B.find((i) => i !== x);
      if (w === S.me) {
        if (cvMeOn()) add("q" + x, 5, () => ({ a: x, b2: S.me, ln: [[x, cvP([`${nm1(S.me)}, tem um minuto? Preciso falar com você.`, `${nm1(S.me)}… a gente pode conversar? Só nós duas.`])]], ic: "💬", feed: `${cvN(x)} procura você. Ela quer conversar.`, fx: () => (c.quer[x] = { k: "pede" }) }));
        return;
      }
      if (!cvAI(w)) return;
      add("p" + x + "_" + w, 6 + (cvAff(x, w) > 0 ? 2 : 0), () => cvPedeCena(x, w, o));
    }),
  );
  // 2 · uma queen salva faz pressão (contra ou a favor de quem está em risco)
  aiS.forEach((s) =>
    B.forEach((x) => {
      const af = cvAff(s, x);
      if (Math.abs(af) < 30) return;
      aiW.forEach((w) => add("l" + s + "_" + x, 3 + Math.abs(af) / 30, () => cvLobbyCena(s, x, w, af < 0)));
    }),
  );
  // 3 · alguém aponta uma ameaça maior (pode ser você)
  aiS.concat(aiB).forEach((s) => {
    const st = cvEst(s);
    if (st != "estr" && st != "mani") return;
    const y = S.qs.filter((i) => i !== s && !W.includes(i)).sort((a, b) => cvThreat(b) - cvThreat(a))[0],
      t = cvP(S.qs.filter((i) => cvAI(i) && i !== s && i !== y));
    if (y != null && t != null) add("a" + s, 2.5, () => cvAmeacaCena(s, t, y));
  });
  // 4 · aliança nova, em segredo
  const ai = S.qs.filter(cvAI);
  ai.forEach((a) =>
    ai.forEach((b) => {
      if (a >= b || cvAl(a, b) || cvAff(a, b) < 25) return;
      if (!B.includes(a) && !B.includes(b) && Math.random() < 0.5) return;
      add("al" + a + "_" + b, 2.2, () => cvAliancaCena(a, b));
    }),
  );
  // 5 · aliança que racha (alguém falou da outra para a vencedora)
  p.al.filter((x) => x.on && x.m.every(cvAI)).forEach((x) => {
    const [a, b] = x.m,
      fal = c.ment[a] === b ? [a, b] : c.ment[b] === a ? [b, a] : null;
    if (fal || x.cf < 35 || cvAff(a, b) < -10) add("r" + x.id, fal ? 6 : 2, () => cvRachaCena(x, fal));
  });
  // 6 · promessa quebrada em outro episódio é cobrada
  p.mem.filter((e) => e.k == "quebra" && e.ep < S.ep && !e.cob && cvIn(e.a) && cvIn(e.b)).forEach((e, k) => add("c" + k + e.a + e.b, 7, () => cvCobraCena(e)));
  // 7 · uma mentira vem à tona
  p.li.filter((l) => !l.desc && cvIn(l.de) && cvIn(l.a) && (l.ep < S.ep ? 1 : Math.random() < 0.3)).forEach((l) => add("m" + l.id, l.ep < S.ep ? 5 : 2, () => cvDescobreCena(l)));
  // 8 · promessa dupla: as duas em risco comparam o que ouviram
  aiW.forEach((w) => {
    const pr = cvPmAb((m) => m.de === w && m.k == "salvar" && m.ep === S.ep && B.includes(m.pa));
    if (pr.length >= 2 && pr.every((m) => cvAI(m.pa))) add("d" + w, 8, () => cvDuplaCena(w, pr));
  });
  // 9 · choro e consolo
  aiB.forEach((x) => {
    const f = ai.filter((i) => i !== x && !B.includes(i) && cvAff(i, x) > 15).sort((a, b) => cvAff(b, x) - cvAff(a, x))[0];
    if (f != null && (cvEst(x) == "emo" || Math.random() < 0.4)) add("ch" + x, 2.5, () => cvChoroCena(x, f));
  });
  // 10 · "ouvi meu nome na sua boca"
  Object.keys(c.ment).forEach((x) => {
    x = +x;
    const s = c.ment[x];
    if (cvIn(x) && cvIn(s) && x !== S.me) add("n" + x, 5, () => cvMencaoCena(x, s));
  });
  // 11 · as duas vencedoras trocam um olhar
  if (aiW.length == 2) add("s", 1.5, () => cvOlharCena(aiW[0], aiW[1]));
  // 12 · trégua
  ai.forEach((a) =>
    ai.forEach((b) => {
      if (a < b && cvAff(a, b) < -25 && Math.random() < 0.25) add("t" + a + "_" + b, 1, () => cvTreguaCena(a, b));
    }),
  );
  return L;
}
function cvAuto() {
  const c = cvS().cv;
  if (!c || c.fim) return 0;
  // 23.x: enquanto você conversa, as outras esperam (antes as cenas delas falavam por cima da sua conversa)
  if (CVX.busy || CVX.dlg) {
    cvT(() => cvAuto(), 1200);
    return 0;
  }
  if ((c.nb || 0) >= 4) return 0; // no máximo 4 cenas das outras por noite
  const L = cvCands();
  if (!L.length) return 0;
  let r = Math.random() * L.reduce((a, x) => a + x.w, 0),
    pk = L[0];
  for (const x of L) if ((r -= x.w) <= 0) {
      pk = x;
      break;
    }
  c.did[pk.k] = 1;
  const b = pk.mk();
  if (b) (cvPlay(b), (c.nb = (c.nb || 0) + 1));
  cvPainel();
  return 1;
}

function cvPedeCena(x, w, o) {
  const t = cvTipo(x, w),
    pt = cvTipoTxt(t, x, w, o),
    sw = cvEst(w);
  let ok = 1,
    pm = null;
  const ln = [[x, pt]];
  ok = cvPedeFx(t, x, w, o);
  pm = cvPromete(w, x);
  ln.push([w, pm ? CVPROM[sw] : cvP(CVR[sw])]);
  cvS().cv.did["p" + x + "_" + w] = 1;
  return {
    a: x,
    b2: w,
    vai: "b",
    priv: 1,
    ln,
    ic: t == "mentira" ? "🐍" : t == "deal" ? "🤝" : t == "confronto" ? "🔥" : "🙏",
    feed: `${cvN(x)} pediu para ${cvN(w)} salvá-la.${pm ? " E ouviu uma promessa." : ""}`,
    em: { [x]: t == "confronto" ? "😤" : "🙏", [w]: pm ? "🤞" : "🤔" },
    fx: (ouviu) => {
      if (!ouviu) return;
      if (pm) cvSab("pm" + pm.id);
      const li = cvS().li.filter((l) => l.de === x && l.a === w && l.ep === S.ep).pop();
      if (li) cvSab("li" + li.id);
    },
  };
}
function cvLobbyCena(s, x, w, contra) {
  const c = cvS().cv,
    xs = x === S.me ? nm1(S.me) : cvN(x);
  let t;
  if (contra) {
    const fofoca = Math.random() < 0.35;
    t = fofoca ? `A ${xs} fala de você quando você sai do camarim. Só tô avisando.` : cvP([S.stars[x] ? `${cvN(w)}, pensa bem. A ${xs} já tem ${cvVit(x)}. Ela chega na final.` : `${cvN(w)}, pensa bem. A ${xs} ainda não venceu nada aqui e tá com fome. Isso é perigoso.`, `Se você deixar a ${xs} passar, ela não te poupa depois.`]);
    if (fofoca && cvAff(x, w) >= 0) cvLi(s, w, x, "fala de você", "boato");
    cvInc(w, x, -Math.max(3, 8 + cvAff(w, s) * 0.08));
    c.ment[x] = s;
  } else {
    t = cvP([`A ${xs} é das minhas. Se der, poupa ela.`, `Eu respondo pela ${xs}. Ela é leal.`]);
    cvInc(w, x, Math.max(3, 8 + cvAff(w, s) * 0.08));
    c.def[x] = s;
  }
  return { a: s, b2: w, vai: "b", priv: 1, ln: [[s, t], [w, cvP(CVR[cvEst(w)])]], ic: contra ? "🎯" : "🛡️", feed: contra ? `${cvN(s)} pediu a ${cvN(w)} a saída de ${x === S.me ? "você" : cvN(x)}.` : `${cvN(s)} defendeu ${x === S.me ? "você" : cvN(x)} para ${cvN(w)}.`, feedP: `${cvN(s)} cochicha com ${cvN(w)} perto do sofá.`, em: { [s]: contra ? "😏" : "🙏" } };
}
function cvAmeacaCena(s, t, y) {
  const ys = y === S.me ? nm1(S.me) : cvN(y),
    l = cvP([`Repara na ${ys}. Ela tá conversando com todo mundo hoje.`, `Se a ${ys} chegar na final, ninguém aqui ganha dela.`]);
  cvS().mira[y] = (cvS().mira[y] || 0) + 6;
  const c = cvS().cv;
  if (c.w.includes(t) && c.b.includes(y)) cvInc(t, y, -8);
  return { a: s, b2: t, priv: 1, ln: [[s, l], [t, cvP(["Já tinha percebido.", "Será? Vou ficar de olho."])]], ic: "♟️", feed: y === S.me ? `${cvN(s)} diz a ${cvN(t)} que você é a maior ameaça.` : `${cvN(s)} aponta ${cvN(y)} como ameaça para ${cvN(t)}.`, em: { [s]: "🕵️" } };
}
function cvAliancaCena(a, b) {
  const al = cvAlNew([a, b]),
    v = cvP([["Se a gente passar desta, segue junto até a final?", "Fechado. Nós duas, até o fim."], ["Ninguém precisa saber, mas eu tô contigo.", "E eu contigo. Calada."]]);
  return { a, b2: b, priv: 1, ln: [[a, v[0]], [b, v[1]]], ic: "🤝", feed: `${cvN(a)} e ${cvN(b)} fecham uma aliança em segredo.`, feedP: `${cvN(a)} e ${cvN(b)} cochicham no canto do espelho.`, em: { [a]: "🤝", [b]: "🤝" }, fx: (o) => o && cvSab("al" + al.id) };
}
function cvRachaCena(x, fal) {
  const [a, b] = fal || x.m,
    l = fal ? `Você falou de mim pra vencedora? A gente tinha um acordo, ${cvN(b)}.` : `Eu não sei mais se posso confiar em você, ${cvN(b)}.`,
    r = fal ? CVMEN[cvEst(b)] : cvP(["Então não confia. Problema seu.", "Se é assim, cada uma por si."]);
  cvAlEnd(x, a, fal ? "falou da aliada" : "desconfiança");
  cvAffD(a, b, -25);
  return { a, b2: b, ln: [[a, l], [b, r]], ic: "💔", feed: `A aliança de ${cvN(a)} e ${cvN(b)} acabou na frente de todo mundo.`, tense: 1, cam: 1, em: { [a]: "😠", [b]: "😒" } };
}
function cvCobraCena(e) {
  e.cob = 1;
  const a = e.a,
    b = e.b;
  if (a === S.me) {
    cvS().cv.quer[b] = { k: "cobra", e };
    return { a: b, b2: S.me, ln: [[b, `${nm1(S.me)}, a gente precisa falar sobre o ${cvEpN(e.ep)}.`]], ic: "⚖️", feed: `${cvN(b)} quer falar com você sobre o ${cvEpN(e.ep)}. Ela não esqueceu.`, em: { [b]: "😤" } };
  }
  if (b === S.me) {
    cvS().cv.quer[a] = { k: "deve", e };
    return { a, b2: S.me, ln: [[a, `${nm1(S.me)}… sobre o ${cvEpN(e.ep)}. Eu sei que te devo uma explicação.`]], ic: "⚖️", feed: `${cvN(a)} vem até você. Ela sabe que te deve uma explicação pelo ${cvEpN(e.ep)}.`, em: { [a]: "😬" } };
  }
  const st = cvEst(a),
    des = st == "emo" || st == "leal";
  cvAffD(a, b, des ? 10 : -15);
  return { a: b, b2: a, ln: [[b, `No ${cvEpN(e.ep)} você jurou que me salvava, ${cvN(a)}.`], [a, CVJUST[st]]], ic: "⚖️", feed: `${cvN(b)} cobra de ${cvN(a)} a promessa quebrada no ${cvEpN(e.ep)}. ${des ? "Ela pede desculpas." : "Ela não recua."}`, tense: 1, cam: 1, em: { [b]: "😤", [a]: des ? "😔" : "😏" } };
}
function cvDescobreCena(l) {
  l.desc = 1;
  const de = l.de,
    a = l.a,
    so = l.sobre;
  cvTrD(de, -15);
  cvMem("mentira", de, a);
  cvSab("li" + l.id);
  if (de === S.me) {
    cvAffD(a, de, -40);
    cvS().cv.quer[a] = { k: "mentira", l };
    return { a, b2: S.me, ln: [[a, `${nm1(S.me)}, eu sei o que você inventou${so != null ? " sobre a " + cvN(so) : ""}.`]], ic: "🐍", feed: `${cvN(a)} descobriu a história que você inventou. Ela vem até você.`, tense: 1, cam: 1, em: { [a]: "😠" } };
  }
  if (a === S.me) {
    cvAffD(a, de, -30);
    const q = so != null && cvAI(so) ? so : de;
    return { a: q, b2: S.me, ln: [[q, q === so ? `${nm1(S.me)}, aquilo que a ${cvN(de)} te contou sobre mim? Mentira.` : `Tá bom, ${nm1(S.me)}. Eu exagerei naquela história.`]], ic: "🐍", feed: `Você descobre que ${cvN(de)} mentiu para você.`, tense: 1, em: { [q]: "😬" } };
  }
  cvAffD(a, de, -45);
  if (so != null && cvIn(so)) cvAffD(so, de, -30);
  return { a, b2: de, ln: [[a, `${cvN(de)}, ${so != null && cvIn(so) ? "a " + cvN(so) + " me contou tudo. " : ""}Você inventou aquela história.`], [de, CVLIE[cvEst(de)]]], ic: "🐍", feed: `${cvN(a)} descobre que ${cvN(de)} mentiu para ela.`, tense: 1, cam: 1, em: { [a]: "😱", [de]: cvEst(de) == "mani" ? "😏" : "😬" } };
}
function cvDuplaCena(w, pr) {
  const [x, y] = pr.map((m) => m.pa);
  cvAffD(x, w, -20);
  cvAffD(y, w, -20);
  cvTrD(w, -12);
  cvMem("mentira", w, x);
  cvMem("mentira", w, y);
  pr.forEach((m) => cvSab("pm" + m.id));
  return { a: x, b2: y, ln: [[x, `Ela te prometeu também? A ${cvN(w)}?`], [y, "…Prometeu."]], ic: "😱", feed: `${cvN(x)} e ${cvN(y)} descobrem que ${cvN(w)} prometeu salvar as duas.`, tense: 1, cam: 1, em: { [x]: "😱", [y]: "😱", [w]: "😬" } };
}
function cvChoroCena(x, f) {
  cvAffD(f, x, 8);
  const v = cvP([["Eu não quero ir embora agora. Não assim.", "Ei. Respira. Você ainda tá aqui."], ["Desculpa, o rímel tá escorrendo… só preciso de um minuto.", "Seca esse rosto. Ainda não acabou."]]);
  return { a: f, b2: x, vai: "b", ln: [[x, v[0]], [f, v[1]]], ic: "😢", feed: `${cvN(x)} chora no espelho. ${cvN(f)} vai consolar.`, em: { [x]: "😢", [f]: "🫂" } };
}
function cvMencaoCena(x, s) {
  delete cvS().cv.ment[x];
  if (s === S.me) {
    cvS().cv.quer[x] = { k: "mencao" };
    cvAffD(x, s, -20);
    return { a: x, b2: S.me, ln: [[x, `Ouvi meu nome na sua boca, ${nm1(S.me)}. Fala na minha cara.`]], ic: "🔥", feed: `${cvN(x)} soube que você falou dela para a vencedora. Ela vem tirar satisfação.`, tense: 1, cam: 1, em: { [x]: "😠" } };
  }
  if (Math.random() < 0.4) return null;
  cvAffD(x, s, -25);
  return { a: x, b2: s, ln: [[x, `Ouvi meu nome na sua boca, ${cvN(s)}. Fala na minha cara.`], [s, CVMEN[cvEst(s)]]], ic: "🔥", feed: `${cvN(x)} confronta ${cvN(s)}: soube que foi citada para a vencedora.`, tense: 1, cam: 1, em: { [x]: "😠", [s]: "😳" } };
}
function cvOlharCena(w1, w2) {
  const c = cvS().cv;
  let f = "As duas vencedoras trocam um olhar demorado. Ninguém diz nada.";
  if (cvAff(w1, w2) > 15) {
    const t = c.b.slice().sort((a, b) => cvAff(w1, a) + cvAff(w2, a) - (cvAff(w1, b) + cvAff(w2, b)))[0];
    cvPm(w1, w2, "alvo", t);
    cvPm(w2, w1, "alvo", t);
    f += " Parece um acordo.";
  }
  return { a: w1, b2: w2, ln: [[w1, "…"], [w2, "…"]], ic: "💄", feed: f, tense: 1, em: { [w1]: "👀", [w2]: "👀" } };
}
function cvTreguaCena(a, b) {
  cvAffD(a, b, 20);
  return { a, b2: b, ln: [[a, "Ei… a gente pode baixar a guarda hoje?"], [b, "Hoje. Só hoje."]], ic: "🕊️", feed: `${cvN(a)} e ${cvN(b)} fazem uma trégua.`, em: { [a]: "🕊️", [b]: "🙂" } };
}

// ---------- você no camarim ----------
function cvRole(i) {
  const c = cvS().cv;
  return c.w.includes(i) ? "w" : c.b.includes(i) ? "b" : "s";
}
function cvBar() {
  const c = cvS().cv;
  if (!c || !cvMeOn() || c.fim) return;
  if (c.used >= c.n) return wmsg("⏳ A Tina já está chamando para o palco.");
  c.used++;
  CVX.ob = 2;
  cvFeed("🍸", "Você pega uma taça no bar e fica de olho. As próximas conversas em particular chegam até você.");
  if (WD && WD.me) WD.me.path = [[282, 120]];
  cvT(() => cvAuto(), 700);
}
// opções: {ic, t, d, f() → {ln:[[i,t]], feed, mais:[opções de seguimento]}}
function cvFala(i) {
  const c = cvS().cv;
  if (!c || c.fim || !cvMeOn() || !cvIn(i) || CVX.dlg) return;
  if (c.used >= c.n) return wmsg("⏳ Não dá tempo de mais nenhuma conversa: a Tina está chamando para o palco.");
  if (c.falou[i]) return wmsg(`Você já conversou com ${cvN(i)} esta noite.`);
  const me = S.me,
    q = c.quer[i],
    rm = cvRole(me),
    ri = cvRole(i);
  let abre = null,
    op = [];
  if (q && q.k == "cobra") [abre, op] = cvOpCobrada(i, q.e);
  else if (q && q.k == "deve") [abre, op] = cvOpDeve(i, q.e);
  else if (q && q.k == "mentira") [abre, op] = cvOpMentira(i, q.l);
  else if (q && q.k == "mencao") [abre, op] = cvOpMencao(i);
  else if (rm == "b" && ri == "w") [abre, op] = cvOpPedir(i);
  else if (rm == "w" && ri == "b") [abre, op] = cvOpOuvir(i);
  else if (rm == "w" && ri == "w") [abre, op] = cvOpParceira(i);
  else if (ri == "w") [abre, op] = cvOpInfluir(i);
  else if (ri == "b") [abre, op] = cvOpRisco(i);
  else [abre, op] = cvOpSalva(i);
  delete c.quer[i];
  c.falou[i] = 1;
  c.used++;
  if (WD && WD.me) WD.ctrl = 0;
  const e = cvE(i);
  if (e && WD && WD.me) e.dir = e.x > WD.me.x ? 1 : 2;
  if (typeof BUB != "undefined") for (const k in BUB) delete BUB[k]; // só a conversa de vocês na tela
  if (abre) say(i, abre, 1);
  CVX.dlg = { i, abre, op: op.slice(0, 3), res: null };
  cvPainel();
}
function cvOp(k) {
  const d = CVX.dlg;
  if (!d || d.res || !d.op[k]) return;
  const o = d.op[k],
    r = o.f() || {};
  (r.ln || []).forEach(([i, t], n) => {
    if (i === S.me) return;
    say(i, t, 1 + n * 2400);
  });
  if (r.feed) cvS().cv.feed.push({ ic: o.ic, t: r.feed, p: 0 });
  if (r.mais && r.mais.length) {
    d.abre = r.ln && r.ln.length ? r.ln[r.ln.length - 1][1] : d.abre;
    d.op = r.mais;
    d.res = null;
  } else d.res = r;
  cvPainel();
}
function cvSeg() {
  CVX.dlg = null;
  if (WD) WD.ctrl = 1;
  cvPainel();
  const c = cvS().cv;
  if (!c || c.fim) return;
  cvT(() => cvAuto(), 900);
  if (c.used >= c.n) cvFeed("🎤", "Tina Claquete, na porta: “Cinco minutos, queens! Vencedoras, para o palco.”");
}
const cvMeL = (t) => [S.me, t];
const cvR = (i, t) => [i, t];

// você está em risco e fala com uma vencedora
function cvOpPedir(w) {
  const c = cvS().cv,
    me = S.me,
    o = c.b.find((i) => i !== me),
    sw = cvEst(w),
    p = cvS(),
    op = [],
    resp = (extra) => {
      const pm = cvPromete(w, me),
        l = pm ? CVPROM[sw] : cvP(CVR[sw]);
      return { ln: [cvR(w, l)], feed: `${cvN(w)}: “${l}”${extra || ""}` };
    },
    pede = (t, txt, extra) => () => {
      cvPedeFx(t, me, w, o);
      const r = resp(extra);
      r.ln.unshift(cvMeL(txt));
      return r;
    };
  const prom = cvPmAb((m) => cvPmVale(m, w) && m.pa === me && m.k != "alvo")[0],
    al = cvAl(w, me),
    qb = p.mem.filter((e) => e.k == "quebra" && e.a === w && e.b === me).pop();
  if (prom || al) op.push({ ic: "⚖️", t: prom ? `Cobrar o que ela prometeu no ${cvEpN(prom.ep)}` : "Lembrar da aliança de vocês", d: "Ela deu a palavra. Agora é a hora de ver se vale.", f: pede("cobra", prom ? `Você me prometeu no ${cvEpN(prom.ep)}. Eu tô contando com isso.` : "A gente tem uma aliança. É hoje que ela vale.") });
  if (qb) op.push({ ic: "🔥", t: `Jogar na cara o que ela fez no ${cvEpN(qb.ep)}`, d: "Ela já quebrou uma promessa com você.", f: pede("confronto", `Você já me deixou na mão no ${cvEpN(qb.ep)}. Vai fazer de novo?`) });
  const eb = (S.hist[me] || []).findIndex((v, k) => k < S.ep && v == "BOTTOM");
  op.push({ ic: "😢", t: "Admitir que está com medo de sair", d: eb >= 0 ? `Falar da sua trajetória: você já caiu no ${cvEpN(eb)} e voltou.` : "Mostrar o que você sente, sem estratégia.", f: pede("emo", eb >= 0 ? `Eu já caí no ${cvEpN(eb)} e voltei. Me deixa voltar de novo.` : "Eu tô com medo. Ainda não mostrei quem eu sou de verdade.") });
  op.push({
    ic: "🤝",
    t: "Prometer proteção no futuro",
    d: `Se ${cvN(w)} cair no batom e você vencer, o nome dela não vai. Vale por 3 episódios.`,
    f: () => {
      cvPm(me, w, "proteger", null, S.ep + 3);
      cvPedeFx("deal", me, w, o);
      const r = resp(" Você prometeu proteção a ela por 3 episódios.");
      r.ln.unshift(cvMeL("Me salva hoje e eu te protejo depois. Palavra."));
      return r;
    },
  });
  if ((S.stars[me] || 0) > (S.stars[o] || 0)) op.push({ ic: "🏆", t: "Lembrar das suas vitórias", d: `Você tem ${cvVit(me)}; ${cvN(o)} tem ${cvVit(o)}.`, f: pede("comp", `Eu tenho ${cvVit(me)}. A ${cvN(o)} tem ${cvVit(o)}.`) });
  else op.push({ ic: "🎯", t: `Apontar ${cvN(o)} como ameaça maior`, d: S.stars[o] ? `Lembrar do que ${cvN(o)} já conquistou: ${cvVit(o)}.` : `${cvN(o)} ainda não venceu aqui, e quem chega com fome é perigosa.`, f: pede("ameaca", `Se a ${cvN(o)} ficar, ela vem atrás de você.`) });
  op.push({
    ic: "🐍",
    t: `Dizer que ${cvN(o)} falou mal dela`,
    d: `${cvN(o)} não falou. Mas ${cvN(w)} não tem como saber… por enquanto.`,
    f: () => {
      const ok = cvPedeFx("mentira", me, w, o);
      const l = ok ? cvP(CVR[sw]) : "Engraçado. Ela me disse a mesma coisa de você.";
      return { ln: [cvMeL(`A ${cvN(o)} disse que você só venceu por pena.`), cvR(w, l)], feed: `Você inventou uma fofoca sobre ${cvN(o)}. ${cvN(w)}: “${l}”` };
    },
  });
  const seg = Object.keys(p.sab).map((k) => (k[0] == "l" ? p.li.find((l) => "li" + l.id == k) : null)).find((l) => l && l.de === o && l.a !== me && !l.desc);
  if (seg) op.splice(1, 0, { ic: "🗝️", t: `Contar o que você ouviu de ${cvN(o)}`, d: `Você sabe que ${cvN(o)} inventou uma história para ${cvN(seg.a)}.`, f: () => ((seg.desc = 1), cvMem("mentira", o, seg.a), cvInc(w, o, -12), cvTrD(o, -10), { ln: [cvMeL(`A ${cvN(o)} inventou uma história pra ${cvN(seg.a)} hoje. Eu ouvi.`), cvR(w, "Sério? Isso muda muita coisa.")], feed: `Você revelou a mentira de ${cvN(o)} para ${cvN(w)}.` }) });
  op.push({ ic: "😶", t: "Não pedir nada", d: "Só ficar ali, do lado dela, em silêncio.", f: () => (cvPedeFx("quieto", me, w, o), { ln: [cvR(w, cvP(["Você não vai pedir nada?", "Gosto de quem não implora."]))], feed: `Você ficou em silêncio ao lado de ${cvN(w)}.` }) });
  const pri = op.filter((x) => /⚖️|🔥|🗝️/.test(x.ic)),
    rest = op.filter((x) => !pri.includes(x));
  const quieto = rest.pop(),
    lista = pri.concat(rest.sort(() => Math.random() - 0.5)).slice(0, 2);
  lista.push(quieto);
  const ab = { emo: `Oi, ${nm1(me)}… eu sei por que você veio.`, leal: `Pode falar, ${nm1(me)}. Eu tô ouvindo.`, comp: "Fala rápido. Eu ainda tô pensando.", estr: `${nm1(me)}. Senta. O que você tem pra mim?`, mani: "Querida! Vem, senta aqui.", imp: "Se for pra chorar, chora rápido." }[sw];
  return [ab, lista];
}
// você venceu o desafio e ouve quem está em risco
function cvOpOuvir(x) {
  const c = cvS().cv,
    me = S.me,
    o = c.b.find((i) => i !== x),
    t = cvTipo(x, me),
    pt = cvTipoTxt(t, x, me, o),
    sx = cvEst(x),
    op = [];
  if (t == "mentira") cvLi(x, me, o, "boato", "boato");
  op.push({ ic: "🤞", t: "Prometer que salva", d: "Se você vencer o lip sync, o nome dela não vai para o batom.", f: () => (cvPm(me, x, "salvar"), cvAffD(me, x, 8), { ln: [cvMeL("Se eu ganhar, você fica. Prometo."), cvR(x, "Obrigada. Eu não vou esquecer.")], feed: `Você prometeu salvar ${cvN(x)} se vencer o lip sync.` }) });
  op.push({
    ic: "🤝",
    t: "Pedir uma aliança em troca",
    d: "O seu voto em troca de uma aliança até a final.",
    f: () => {
      const ok = Math.random() < (sx == "imp" ? 0.6 : 0.88);
      if (ok) (cvAlNew([me, x], "até a final"), cvPm(me, x, "salvar"));
      else cvAffD(me, x, -5);
      return { ln: [cvMeL("Eu te salvo. Mas daqui pra frente, você joga comigo."), cvR(x, ok ? "Fechado. Até a final." : "Eu não vendo a minha lealdade assim.")], feed: ok ? `Aliança com ${cvN(x)} em troca do seu voto.` : `${cvN(x)} recusou a aliança.` };
    },
  });
  op.push({ ic: "🙊", t: "Dizer que ainda não decidiu", d: "A verdade, sem prometer nada.", f: () => ({ ln: [cvMeL("Eu ainda não decidi. É sério."), cvR(x, "Tá. Pelo menos você foi honesta.")], feed: `Você disse a ${cvN(x)} que ainda não decidiu.` }) });
  op.push({ ic: "😏", t: "Dar esperança sem prometer", d: "Um sorriso, um “fica tranquila”. Nada que dê para cobrar… em tese.", f: () => (cvLi(me, x, null, "esperança", "esperanca"), cvAffD(me, x, 5), { ln: [cvMeL("Fica tranquila. Confia em mim."), cvR(x, "Ai, que alívio.")], feed: `Você deu esperança a ${cvN(x)}.` }) });
  op.push({ ic: "❄️", t: "Dizer que ela é a escolha mais lógica", d: "Ser franca, mesmo que doa.", f: () => (cvAffD(me, x, -15), cvTrD(me, 4), { ln: [cvMeL("Pelo jogo, você é a escolha mais lógica. Desculpa."), cvR(x, sx == "imp" ? "Então vai, escreve logo!" : "Pelo menos você teve coragem de dizer.")], feed: `Você foi franca com ${cvN(x)}.` }) });
  if (t == "mentira") op.splice(2, 0, { ic: "🔎", t: "Perguntar como ela sabe disso", d: `Ela acabou de acusar ${cvN(o)}.`, f: () => { const l = cvS().li.filter((z) => z.de === x && z.a === me && z.ep === S.ep).pop(); if (l) ((l.desc = 1), cvMem("mentira", x, me), cvTrD(x, -8), cvSab("li" + l.id)); return { ln: [cvMeL("Como você sabe disso?"), cvR(x, "É… todo mundo sabe. Esquece.")], feed: `${cvN(x)} gaguejou. A história sobre ${cvN(o)} não se sustenta.` }; } });
  else if (t != "confronto") cvPedeFx(t, x, me, o);
  return [pt, op.slice(0, 4)];
}
// as duas vencedoras: você e outra
function cvOpParceira(w2) {
  const c = cvS().cv,
    me = S.me,
    s2 = cvEst(w2),
    [x, y] = c.b,
    op = [];
  const nome = (t) => ({
    ic: "🎯",
    t: `Combinar o nome de ${cvN(t)}`,
    d: "Se ela vencer o lip sync, escreve esse nome.",
    f: () => {
      const ok = cvAff(w2, me) > -10 && cvAff(w2, t) < 40 && Math.random() < 0.8;
      if (ok) cvPm(w2, me, "alvo", t);
      return { ln: [cvMeL(`Se você ganhar, escreve ${cvN(t)}?`), cvR(w2, ok ? "Combinado." : "Não. Eu decido sozinha.")], feed: ok ? `${cvN(w2)} prometeu escrever ${cvN(t)} se vencer.` : `${cvN(w2)} não aceitou combinar.` };
    },
  });
  op.push(nome(x), nome(y));
  op.push({
    ic: "🕵️",
    t: "Perguntar quem ela tiraria",
    d: "Ela pode responder a verdade. Ou não.",
    f: () => {
      const v = cvDecide(w2, c.b),
        fiel = CV_HON[s2] > 0.7 || cvAff(w2, me) > 30,
        dz = fiel ? v : c.b.find((i) => i !== v);
      if (!fiel) cvLi(w2, me, dz, "blefe", "blefe");
      return { ln: [cvMeL("Se fosse você, quem saía?"), cvR(w2, `Hoje? A ${cvN(dz)}.`)], feed: `${cvN(w2)} diz que tiraria ${cvN(dz)}.` };
    },
  });
  op.push({ ic: "🤝", t: "Propor uma aliança entre vencedoras", d: "Daqui para frente, vocês duas juntas.", f: () => { const ok = cvAff(w2, me) > 0 && Math.random() < 0.75; if (ok) cvAlNew([me, w2], "vencedoras juntas"); return { ln: [cvMeL("A gente junta forças daqui pra frente?"), cvR(w2, ok ? "Gosto da ideia." : "Melhor cada uma no seu canto.")], feed: ok ? `Aliança com ${cvN(w2)}.` : `${cvN(w2)} preferiu não se aliar.` }; } });
  return [`Duas com o batom na mão, ${nm1(me)}. E agora?`, op];
}
// você está salva (ou em risco) e fala com uma vencedora sobre as outras
function cvOpInfluir(w) {
  const c = cvS().cv,
    me = S.me,
    op = [];
  c.b
    .filter((x) => x !== me)
    .forEach((x) => {
      const af = cvAff(me, x);
      if (af > 10 || S.ally[x]) op.push({ ic: "🛡️", t: `Defender ${cvN(x)}`, d: S.ally[x] ? "Ela é sua aliada." : "Vocês se dão bem.", f: () => (cvInc(w, x, 8 + cvAff(w, me) * 0.1), (c.def[x] = me), { ln: [cvMeL(`A ${cvN(x)} merece ficar. Eu respondo por ela.`), cvR(w, cvP(CVR[cvEst(w)]))], feed: `Você defendeu ${cvN(x)} para ${cvN(w)}.` }) });
      if (af < -10) op.push({ ic: "🎯", t: `Pedir a cabeça de ${cvN(x)}`, d: "Vocês não se suportam. E ela pode ficar sabendo.", f: () => (cvInc(w, x, -(8 + cvAff(w, me) * 0.1)), (c.ment[x] = me), { ln: [cvMeL(`Se eu fosse você, tirava a ${cvN(x)}.`), cvR(w, cvP(CVR[cvEst(w)]))], feed: `Você pediu a eliminação de ${cvN(x)}.` }) });
      if (af <= 10 && af >= -10) op.push({ ic: "🐍", t: `Inventar que ${cvN(x)} quer tirá-la na próxima`, d: "Não é verdade.", f: () => { cvLi(me, w, x, "quer te tirar", "boato"); const ok = Math.random() < 0.65; if (ok) cvInc(w, x, -12); return { ln: [cvMeL(`A ${cvN(x)} disse que, se você cair, ela te tira.`), cvR(w, ok ? "Ah, é? Bom saber." : "Hum. Não sei se acredito.")], feed: `Você inventou uma história sobre ${cvN(x)}.` }; } });
    });
  op.push({ ic: "🤞", t: "Prometer apoio no futuro", d: "Se ela cair no batom e você vencer, você a salva. Vale por 3 episódios.", f: () => (cvPm(me, w, "proteger", null, S.ep + 3), cvAffD(me, w, 10), { ln: [cvMeL("O que você precisar daqui pra frente, conta comigo."), cvR(w, "Vou lembrar disso.")], feed: `Você prometeu proteger ${cvN(w)} por 3 episódios.` }) });
  if (cvAff(w, me) > 0 && !cvAl(w, me)) op.push({ ic: "🤝", t: "Propor uma aliança", d: "Até a final.", f: () => { const ok = Math.random() < 0.7; if (ok) cvAlNew([me, w]); return { ln: [cvMeL("A gente podia jogar junto até a final."), cvR(w, ok ? "Fechado." : "Hoje não é um bom dia pra prometer nada.")], feed: ok ? `Aliança com ${cvN(w)}.` : `${cvN(w)} recusou a aliança.` }; } });
  op.push({ ic: "😶", t: "Só puxar assunto e observar", d: "Sem pedir nada.", f: () => (cvAffD(me, w, 4), { ln: [cvR(w, "Que noite, hein?")], feed: `Você conversou com ${cvN(w)} sem pedir nada.` }) });
  return [cvP(["Veio pedir alguma coisa também?", "Todo mundo quer falar comigo hoje."]), op.slice(0, 4)];
}
// você fala com quem está em risco
function cvOpRisco(x) {
  const c = cvS().cv,
    me = S.me,
    af = cvAff(me, x),
    op = [],
    o = c.b.find((i) => i !== x);
  op.push({ ic: "🫂", t: "Consolar", d: "Um abraço e um lenço.", f: () => (cvAffD(me, x, 10), { ln: [cvMeL("Ei. Respira. Ainda não acabou."), cvR(x, "Obrigada. Precisava ouvir isso.")], feed: `Você consolou ${cvN(x)}.` }) });
  if (c.w.some(cvAI)) op.push({ ic: "🤞", t: "Prometer falar com as vencedoras por ela", d: "Se você não falar, ela vai saber.", f: () => (cvPm(me, x, "defender"), cvAffD(me, x, 8), { ln: [cvMeL("Vou falar com elas por você."), cvR(x, "Você faria isso por mim?")], feed: `Você prometeu defender ${cvN(x)} com as vencedoras.` }) });
  if (c.b.includes(me)) op.push({ ic: "🤝", t: "Propor um pacto entre as duas", d: "Quem vencer uma noite no futuro protege a outra.", f: () => { const ok = af > -20 && Math.random() < 0.7; if (ok) (cvPm(me, x, "proteger", null, S.ep + 3), cvPm(x, me, "proteger", null, S.ep + 3)); return { ln: [cvMeL("Se uma de nós passar, protege a outra depois?"), cvR(x, ok ? "Fechado." : "Hoje só uma sobe naquele palco. Não dá.")], feed: ok ? `Pacto de proteção com ${cvN(x)}.` : `${cvN(x)} recusou o pacto.` }; } });
  if (af < 0) op.push({ ic: "🔥", t: "Provocar", d: "Ela já não gosta de você mesmo.", f: () => (cvAffD(me, x, -15), (S.fame[me] = Math.min(100, (S.fame[me] || 0) + 3)), { ln: [cvMeL("Arruma a mala devagar, que dá tempo."), cvR(x, "Você vai engolir isso.")], feed: `Você provocou ${cvN(x)}.` }) });
  op.push({ ic: "❓", t: "Perguntar o que ela vai fazer", d: "Com quem ela vai falar e o que vai dizer.", f: () => { const w = c.w.find(cvAI), t = w != null ? cvTipo(x, w) : "emo", L = { emo: "abrir o coração", deal: "oferecer um acordo", comp: "mostrar o que já fiz", ameaca: `lembrar quem é a ${cvN(o)}`, mentira: `contar umas coisas sobre a ${cvN(o)}`, cobra: "cobrar uma promessa", confronto: "botar tudo na mesa" }; return { ln: [cvMeL("E aí, qual é o plano?"), cvR(x, w != null ? `Vou falar com a ${cvN(w)}. Vou ${L[t]}.` : "Não sei. Rezar?")], feed: `${cvN(x)} contou o plano dela.` }; } });
  return [cvP(["Veio se despedir?", "Fala logo, que eu tô por um fio."]), op.slice(0, 4)];
}
function cvOpSalva(s) {
  const c = cvS().cv,
    me = S.me,
    p = cvS(),
    op = [];
  if (!cvAl(s, me) && cvAff(s, me) > -10) op.push({ ic: "🤝", t: "Propor uma aliança", d: "Até a final.", f: () => { const ok = cvAff(s, me) > 0 && Math.random() < 0.7; if (ok) cvAlNew([me, s]); return { ln: [cvMeL("Que tal a gente jogar junto?"), cvR(s, ok ? "Já tava esperando você pedir." : "Ainda não sei em quem confiar.")], feed: ok ? `Aliança com ${cvN(s)}.` : `${cvN(s)} não quis se aliar.` }; } });
  op.push({
    ic: "🗝️",
    t: "Trocar informações",
    d: "O que ela viu. O que você viu.",
    f: () => {
      const seg = p.pm.filter((m) => m.ep === S.ep && !p.sab["pm" + m.id] && m.de !== me && m.pa !== me)[0] || p.al.filter((a) => a.on && !p.sab["al" + a.id] && !a.m.includes(me))[0];
      if (!seg || cvAff(s, me) < -20) return { ln: [cvMeL("Viu alguma coisa?"), cvR(s, "Eu? Nada. Tô só bebendo.")], feed: `${cvN(s)} não contou nada.` };
      if (seg.de != null) {
        cvSab("pm" + seg.id);
        return { ln: [cvMeL("Viu alguma coisa?"), cvR(s, `A ${cvN(seg.de)} prometeu coisa pra ${cvN(seg.pa)}. Eu vi.`)], feed: `${cvN(s)} contou: ${cvN(seg.de)} fez uma promessa a ${cvN(seg.pa)}.` };
      }
      cvSab("al" + seg.id);
      return { ln: [cvMeL("Viu alguma coisa?"), cvR(s, `A ${cvN(seg.m[0])} e a ${cvN(seg.m[1])} estão juntas. Em segredo.`)], feed: `${cvN(s)} contou da aliança de ${cvN(seg.m[0])} e ${cvN(seg.m[1])}.` };
    },
  });
  if (cvAff(s, me) < -10) op.push({ ic: "🔥", t: "Tirar satisfação", d: "Vocês não andam bem.", f: () => (cvAffD(me, s, -10), { ln: [cvMeL("Qual é o seu problema comigo?"), cvR(s, CVMEN[cvEst(s)])], feed: `Você e ${cvN(s)} discutiram.` }) });
  op.push({ ic: "🥂", t: "Brindar e jogar conversa fora", d: "Sem política.", f: () => (cvAffD(me, s, 6), { ln: [cvMeL("Um brinde a quem fica!"), cvR(s, "Saúde! E juízo.")], feed: `Você brindou com ${cvN(s)}.` }) });
  return [cvP(["Que clima, hein?", "Tá todo mundo cochichando."]), op.slice(0, 4)];
}
// alguém vem cobrar você
function cvOpCobrada(b, e) {
  const sb = cvEst(b);
  return [
    `No ${cvEpN(e.ep)} você me prometeu, ${nm1(S.me)}. Olhando nos meus olhos.`,
    [
      { ic: "🙏", t: "Pedir desculpas", d: "Assumir o erro.", f: () => (cvAffD(S.me, b, 12), cvTrD(S.me, 2), { ln: [cvMeL("Você tem razão. Eu errei com você."), cvR(b, sb == "imp" ? "Desculpa não apaga nada." : "…Eu precisava ouvir isso.")], feed: `Você pediu desculpas a ${cvN(b)}.` }) },
      { ic: "♟️", t: "Explicar que foi estratégia", d: "Era o jogo, não era pessoal.", f: () => { const ok = sb == "comp" || sb == "estr"; cvAffD(S.me, b, ok ? 4 : -6); return { ln: [cvMeL("Era jogo. Não foi pessoal."), cvR(b, ok ? "Tá. Eu entendo. Não gosto, mas entendo." : "Pra mim foi pessoal, sim.")], feed: `Você disse a ${cvN(b)} que foi estratégia.` }; } },
      { ic: "😤", t: "Não se arrepender", d: "Faria tudo de novo.", f: () => (cvAffD(S.me, b, -12), (S.fame[S.me] = Math.min(100, (S.fame[S.me] || 0) + 2)), { ln: [cvMeL("Faria de novo."), cvR(b, "Então tá. Agora eu sei quem você é.")], feed: `Você não recuou com ${cvN(b)}.` }) },
    ],
  ];
}
// uma queen que quebrou a promessa com você vem se explicar
function cvOpDeve(a, e) {
  return [
    CVJUST[cvEst(a)],
    [
      { ic: "🕊️", t: "Aceitar as desculpas", d: "Virar a página.", f: () => (cvAffD(S.me, a, 15), { ln: [cvMeL("Tá. Página virada."), cvR(a, "Obrigada. Não vou esquecer.")], feed: `Você perdoou ${cvN(a)}.` }) },
      { ic: "⚖️", t: "Cobrar uma compensação", d: "Uma promessa nova, para valer agora.", f: () => (cvPm(a, S.me, "proteger", null, S.ep + 3), { ln: [cvMeL("Então me protege nas próximas. Promete."), cvR(a, "Prometo. Dessa vez é sério.")], feed: `${cvN(a)} prometeu proteger você por 3 episódios.` }) },
      { ic: "🚪", t: "Virar as costas", d: "Não há o que conversar.", f: () => (cvAffD(S.me, a, -10), { ln: [cvR(a, "Tá bom. Eu mereço.")], feed: `Você deu as costas para ${cvN(a)}.` }) },
    ],
  ];
}
function cvOpMentira(a, l) {
  const sa = cvEst(a);
  return [
    `Eu sei o que você inventou, ${nm1(S.me)}.`,
    [
      { ic: "🙏", t: "Admitir e pedir desculpas", d: "Falar a verdade agora.", f: () => (cvAffD(S.me, a, 10), cvTrD(S.me, 3), { ln: [cvMeL("Inventei. Foi desespero. Desculpa."), cvR(a, "Pelo menos agora você foi sincera.")], feed: `Você admitiu a mentira para ${cvN(a)}.` }) },
      { ic: "🙅", t: "Negar tudo", d: "Sua palavra contra a dela.", f: () => { const ok = sa != "mani" && sa != "estr" && Math.random() < 0.5; if (!ok) (cvAffD(S.me, a, -12), cvTrD(S.me, -5)); else cvAffD(S.me, a, 10); return { ln: [cvMeL("Eu nunca disse isso."), cvR(a, ok ? "…Será que me contaram errado?" : "Mentindo na minha cara. De novo.")], feed: ok ? `${cvN(a)} ficou em dúvida.` : `${cvN(a)} não acreditou em você.` }; } },
      ...(l.sobre != null && cvAI(l.sobre) ? [{ ic: "🔄", t: `Pôr a culpa em ${cvN(l.sobre)}`, d: "Uma mentira nova para cobrir a antiga.", f: () => (cvAffD(a, l.sobre, -10), cvAffD(S.me, a, -4), cvLi(S.me, a, l.sobre, "culpa", "boato"), { ln: [cvMeL(`Quem começou essa história foi a ${cvN(l.sobre)}.`), cvR(a, "Vocês duas se merecem.")], feed: `Você jogou a culpa em ${cvN(l.sobre)}.` }) }] : []),
    ],
  ];
}
function cvOpMencao(x) {
  return [
    `Ouvi meu nome na sua boca. Fala na minha cara.`,
    [
      { ic: "😤", t: "Confirmar tudo", d: "Falou e fala de novo.", f: () => (cvAffD(S.me, x, -10), (S.fame[S.me] = Math.min(100, (S.fame[S.me] || 0) + 3)), { ln: [cvMeL("Falei, sim. Você é perigosa."), cvR(x, "Então se prepara.")], feed: `Você confirmou para ${cvN(x)} que pediu a saída dela.` }) },
      { ic: "🙊", t: "Desconversar", d: "“Foi um mal-entendido.”", f: () => { cvLi(S.me, x, null, "desconversou", "boato"); return { ln: [cvMeL("Foi um mal-entendido, juro."), cvR(x, "Sei.")], feed: `Você desconversou com ${cvN(x)}.` }; } },
      { ic: "🙏", t: "Pedir desculpas", d: "Recuar.", f: () => (cvAffD(S.me, x, 8), { ln: [cvMeL("Eu passei do ponto. Desculpa."), cvR(x, "Vou pensar se aceito.")], feed: `Você pediu desculpas a ${cvN(x)}.` }) },
    ],
  ];
}

// ---------- o painel (embaixo do cenário) ----------
function cvPainel() {
  const p = cvS(),
    c = p && p.cv;
  if (!c || c.fim || !A) return;
  let box = A.querySelector(".cv-p");
  if (!box) {
    A.innerHTML = `<div class="cv-p"><div class=cv-hd><b>🥂 Camarim Vermelho</b><span class=cv-who>💄 ${c.w.map((i) => (i === S.me ? "Você" : cvN(i))).join(" e ")} · 😰 ${c.b.map((i) => (i === S.me ? "Você" : cvN(i))).join(" e ")}</span><span class=cv-cnt></span></div><div class=cv-mid></div><div class="c cv-bt"></div></div>`;
    box = A.querySelector(".cv-p");
  }
  const put = (sel, h) => {
    const el = box.querySelector(sel);
    if (el && el._h !== h) (el.innerHTML = h), (el._h = h);
  };
  const d = CVX.dlg,
    rest = c.n - c.used;
  put(".cv-cnt", cvMeOn() ? (rest > 0 ? `${rest} conversa${rest > 1 ? "s" : ""}` : "Hora do palco") : "Você assiste");
  let mid;
  if (d) {
    // 23.x: a conversa no mesmo formato dos Bastidores: retrato grande, papel dela na noite, a fala em destaque
    // e as opções com a explicação embaixo; a resposta aparece no mesmo quadro
    const i = d.i,
      r = d.res,
      rr = cvRole(i),
      tag = rr == "w" ? "💄 TEM O BATOM" : rr == "b" ? "😰 EM RISCO" : "🥂 SALVA ESTA NOITE",
      fala = (q, t) => (q === S.me ? `<p class="u16-n cv-eu">Você: “${t}”</p>` : `<p class=u16-t>${q === i ? "" : `<b>${cvN(q)}:</b> `}“${t}”</p>`);
    mid = `<div class="u16-d cv-u"><div class=u16-p>${av(Q[i], 96, rr == "b" ? 2 : 0)}<b>${cvN(i)}</b><small>${typeof rl == "function" ? rl(i) : ""}</small></div><div class=u16-f><span class=u16-tag>${tag}</span>${
      r
        ? `${(r.ln || []).map(([q, t]) => fala(q, t)).join("")}<div class="u16-o um"><button type=button class=btn onclick=cvSeg()>Seguir ▸</button></div>`
        : `${d.abre ? `<p class=u16-t>“${d.abre}”</p>` : ""}<div class=u16-o>${d.op.map((o, k) => `<button type=button class="btn sm" onclick=cvOp(${k})><b>${o.ic} ${o.t}</b>${o.d ? `<small>${o.d}</small>` : ""}</button>`).join("")}</div>`
    }</div></div>`;
  } else {
    const f = c.feed.slice(-2);
    mid = `<div class=cv-f>${f.map((x) => `<p><span>${x.ic}</span>${x.t}</p>`).join("")}</div>`;
  }
  put(".cv-mid", mid);
  put(".cv-bt", d ? "" : `${cvMeOn() ? "" : `<button class="btn ghost" onclick=cvAuto()>▶ Próxima conversa</button>`}<button class=btn onclick=cvFim()>🎤 Ir para o palco</button>${cvAcordos().length ? `<button class="btn ghost sm" onclick=cvAcoV()>📒 Acordos</button>` : ""}`);
}
function cvAcordos() {
  const p = cvS(),
    me = S.me,
    L = [];
  p.al.filter((a) => a.on && a.m.includes(me) && a.m.every(cvIn)).forEach((a) => L.push(`🤝 Aliança com <b>${a.m.filter((i) => i !== me).map(cvN).join(" e ")}</b> desde o ${cvEpN(a.ep)}`));
  const k = { salvar: "salvar", proteger: "proteger", alvo: "escrever", defender: "defender" };
  p.pm.filter((m) => m.st == "aberta" && (m.de === me || m.pa === me) && cvIn(m.de) && cvIn(m.pa)).forEach((m) => {
    const prazo = m.k == "proteger" ? ` (até o ${cvEpN(m.ate)})` : " (esta noite)";
    L.push(m.de === me ? `🤞 Você prometeu ${k[m.k]} <b>${m.k == "alvo" ? cvN(m.alvo) : cvN(m.pa)}</b>${prazo}` : `🤞 <b>${cvN(m.de)}</b> prometeu ${m.k == "alvo" ? "escrever " + cvN(m.alvo) : k[m.k] + " você"}${prazo}`);
  });
  p.li.filter((l) => l.de === me && !l.desc && cvIn(l.a)).forEach((l) => L.push(`🐍 ${cvN(l.a)} ainda acredita no que você disse${l.sobre != null ? " sobre " + cvN(l.sobre) : ""}`));
  return L;
}
function cvAcoV() {
  const L = cvAcordos(),
    c = cvS().cv;
  if (!c) return;
  CVX.dlg = null;
  cvPainel();
  const f = A.querySelector(".cv-mid");
  if (f) (f.innerHTML = `<div class=cv-ac>${L.map((t) => `<p>${t}</p>`).join("")}</div>`), (f._h = null);
}

// saída: a Tina chama, as conversas que faltaram acontecem e o lip sync começa
function cvFim() {
  const p = cvS(),
    c = p && p.cv;
  if (!c || c.fim) return;
  c.fim = 1;
  CVX.tok++;
  CVX.busy = 0;
  CVX.dlg = null;
  if (WD) WD.ctrl = 1;
  c.b.forEach((x) => {
    if (!cvAI(x)) return;
    c.w.forEach((w) => {
      if (!cvAI(w) || c.did["p" + x + "_" + w]) return;
      c.did["p" + x + "_" + w] = 1;
      cvPedeFx(cvTipo(x, w), x, w, c.b.find((i) => i !== x));
      cvPromete(w, x);
    });
  });
  cvPmAb((m) => m.k == "defender" && m.de === S.me && m.ep === S.ep).forEach((m) => {
    if (c.def[m.pa] === S.me) m.st = "cumprida";
    else {
      m.st = "quebrada";
      cvAffD(S.me, m.pa, -15);
      cvTrD(S.me, -6);
      cvMem("quebra", S.me, m.pa, { pm: m.id });
    }
  });
  if (typeof camReset == "function") camReset();
  const nx = CVX.next;
  CVX.next = null;
  if (nx) nx();
}

// ---------- depois do batom ----------
function cvOut(w, x) {
  try {
    if (!S.as) return;
    const p = cvS(),
      bt = (S.bt || []).slice(),
      sv = bt.find((i) => i !== x),
      rx = [],
      W = (i) => (i === S.me ? nm1(S.me) : cvN(i)),
      add = (i, t, fo) => {
        if (i == null || rx.length >= 5 || rx.some((r) => r[0] === i)) return;
        if (i !== x && (!cvIn(i) || i === S.me)) return;
        rx.push([i, t, fo ? 1 : 0]);
      };
    // promessas desta decisão
    p.pm
      .filter((m) => m.st == "aberta" && cvPmVale(m, w) && (m.k == "alvo" ? bt.includes(m.alvo) : bt.includes(m.pa)))
      .forEach((m) => {
        const cum = m.k == "alvo" ? x === m.alvo : x !== m.pa,
          v = m.pa;
        m.st = cum ? "cumprida" : "quebrada";
        m.epR = S.ep;
        if (cum) {
          cvAffD(w, v, 18);
          cvTrD(w, 5);
          cvMem("cumpre", w, v);
          const al = cvAl(w, v);
          if (al) al.cf = cvCl(al.cf + 15, 0, 100);
          if (m.k != "alvo") add(v, w === S.me ? `Você cumpriu, ${nm1(S.me)}. Eu não esqueço.` : `A ${cvN(w)} cumpriu a palavra. Isso vale ouro aqui.`);
        } else {
          cvAffD(w, v, -45);
          cvTrD(w, -18);
          cvMem("quebra", w, v, { pm: m.id });
          if (v === x) add(x, w === S.me ? `Você me prometeu, ${nm1(S.me)}. Olhando nos meus olhos.` : `A ${cvN(w)} me prometeu. Olhando nos meus olhos.`, 1);
          else if (v !== S.me) add(v, `${W(w)}, você me deu a sua palavra.`);
        }
      });
    p.pm.filter((m) => m.st == "aberta" && (m.k == "salvar" || m.k == "alvo") && m.ep === S.ep).forEach((m) => (m.st = "sem efeito"));
    // aliada no batom = traição
    const al = cvAl(w, x);
    if (al) {
      cvAlEnd(al, w, "traição no batom");
      cvMem("traicao", w, x);
      cvTrD(w, -10);
    }
    // a esperança que você deu vira mentira descoberta
    p.li.filter((l) => l.k == "esperanca" && l.de === w && l.a === x && !l.desc).forEach((l) => ((l.desc = 1), cvMem("mentira", w, x)));
    cvMem("tirou", w, x);
    // quem fica reage
    const ai = S.qs.filter((i) => cvAI(i) && i !== w && i !== x);
    const fr = ai.filter((f) => cvAff(f, x) > 35).sort((a, b) => cvAff(b, x) - cvAff(a, x))[0];
    if (fr != null) {
      cvAffD(fr, w, -30);
      add(fr, w === S.me ? `Você tirou a ${cvN(x)}, ${nm1(S.me)}. Anotado.` : `${cvN(w)}, você tirou a minha amiga. Anotado.`);
      const g = ai.filter((i) => i !== fr && cvAff(i, w) < 0 && cvAff(i, fr) > -20)[0];
      if (g != null && Math.random() < 0.55) {
        cvAlNew([fr, g], "tirar " + W(w), w);
        cvMem("vinganca", fr, w);
      }
    }
    const rv = ai.filter((r) => cvAff(r, x) < -35)[0];
    if (rv != null) add(rv, cvP([`Não vou fingir que tô triste pela ${cvN(x)}.`, "Foi a decisão certa. Falei."]));
    const es = ai.filter((s) => /estr|comp/.test(cvEst(s)))[0];
    if (es != null && sv != null) {
      const sm = cvThreat(x) >= cvThreat(sv);
      if (sm) cvAffD(es, w, 6);
      add(es, sm ? `Jogada esperta${w === S.me ? ", " + nm1(S.me) : " da " + cvN(w)}. Tirou a mais perigosa.` : `Tirou a ${cvN(x)} e deixou a ${W(sv)}? Coragem.`);
    }
    const me = ai.filter((q) => cvAff(q, w) < -25)[0];
    if (me != null) add(me, `Se eu cair no batom com a ${W(w)} vencendo, já sei o meu destino.`);
    if (sv != null && sv !== S.me && cvIn(sv)) {
      cvAffD(sv, w, 12);
      add(sv, w === S.me ? `Obrigada, ${nm1(S.me)}. Fico te devendo uma.` : "Fiquei. Ainda nem acredito.");
      if (w === S.me && Math.random() < 0.6) cvPm(sv, S.me, "proteger", null, S.ep + 3);
      cvMem("salvou", w, sv);
    }
    if (x === S.me || sv === S.me) {
      /* a reação de você fica por sua conta */
    }
    p.rx = { ep: S.ep, sn: S.sn || 0, L: rx, w, x };
    p.cv = null;
  } catch (e) {
    console.error("[camarim] depois do batom", e);
  }
}
// o que você prometeu esta noite, na hora de escrever no batom
function cvLembra(bt) {
  try {
    const p = cvS(),
      me = S.me,
      L = [];
    p.pm.filter((m) => m.st == "aberta" && m.de === me && cvPmVale(m, me) && (m.k == "alvo" ? bt.includes(m.alvo) : bt.includes(m.pa))).forEach((m) => L.push(m.k == "alvo" ? `🤞 Você combinou escrever <b>${cvN(m.alvo)}</b>.` : `🤞 Você prometeu ${m.k == "proteger" ? "proteger" : "salvar"} <b>${cvN(m.pa)}</b>${m.k == "proteger" ? " (desde o " + cvEpN(m.ep) + ")" : ""}.`));
    bt.forEach((x) => {
      if (cvAl(me, x)) L.push(`🤝 <b>${cvN(x)}</b> é sua aliada.`);
    });
    p.li.filter((l) => l.k == "esperanca" && l.de === me && bt.includes(l.a) && !l.desc && l.ep === S.ep).forEach((l) => L.push(`😏 Você deu esperança a <b>${cvN(l.a)}</b>.`));
    p.mem.filter((e) => e.k == "quebra" && bt.includes(e.a) && e.b === me).forEach((e) => L.push(`💔 <b>${cvN(e.a)}</b> quebrou uma promessa com você no ${cvEpN(e.ep)}.`));
    return L.length ? `<div class=cv-lem>${[...new Set(L)].map((t) => `<p>${t}</p>`).join("")}</div>` : "";
  } catch (e) {
    return "";
  }
}

// ---------- ganchos no fluxo ----------
{
  const ls0 = lsyn;
  lsyn = window.lsyn = function () {
    const a = arguments,
      self = this;
    try {
      if (cvOk() && cvS().done !== cvKey()) {
        cvS().done = cvKey();
        return cvAbre(() => ls0.apply(self, a));
      }
    } catch (e) {
      console.error("[camarim] entrada", e);
    }
    return ls0.apply(this, a);
  };
}
// Bastidores depois da eliminação: a repercussão da escolha
{
  const ut0 = untuck;
  untuck = window.untuck = function () {
    const r = ut0.apply(this, arguments);
    try {
      const p = S && S.as && S.pol,
        rx = p && p.rx;
      if (rx && rx.ep === S.ep && rx.sn === (S.sn || 0) && !rx.vis) {
        rx.vis = 1;
        let d = 900;
        rx.L.forEach(([i, t, fo]) => {
          if (!fo && cvIn(i)) {
            say(i, t, d);
            d += 2600;
          }
          S.log.push([cvIn(i) ? i : -1, t]);
        });
        if (rx.L.length && A) A.insertAdjacentHTML("afterbegin", `<div class="pan cv-rx"><b>🗯️ Depois do batom</b>${rx.L.map(([i, t]) => `<p><span>${av(Q[i], 26)}</span><span><b>${cvN(i)}:</b> ${t}</span></p>`).join("")}</div>`);
      }
    } catch (e) {
      console.error("[camarim] repercussão", e);
    }
    return r;
  };
}
// novo episódio: proteções vencem, a mira esfria
{
  const nx0 = nxt;
  nxt = window.nxt = function () {
    try {
      if (S && S.as && S.pol) {
        const p = S.pol;
        p.pm.filter((m) => m.st == "aberta" && ((m.k == "proteger" && m.ate <= S.ep) || (m.k != "proteger" && m.ep <= S.ep))).forEach((m) => (m.st = m.k == "proteger" ? "expirou" : "sem efeito"));
        Object.keys(p.mira).forEach((k) => (p.mira[k] = Math.round(p.mira[k] * 0.6)));
        p.cv = null;
      }
    } catch (e) {
      console.error("[camarim] novo episódio", e);
    }
    return nx0.apply(this, arguments);
  };
}
// na Werk Room, elas lembram do que aconteceu com você
{
  const f0 = fala;
  fala = function (i) {
    try {
      if (S && S.as && S.pol && i !== S.me && Math.random() < 0.3) {
        const me = S.me,
          M = nm1(me),
          e = S.pol.mem.filter((x) => x.ep >= S.ep - 3 && ((x.a === me && x.b === i) || (x.a === i && x.b === me))).pop();
        if (e) {
          const ep = cvEpN(e.ep),
            L = {
              quebra: e.a === me ? `Ainda lembro do ${ep}, ${M}. Você prometeu.` : `Eu te devo uma pelo ${ep}, ${M}. Eu sei.`,
              cumpre: e.a === me ? `Você cumpriu a palavra no ${ep}. Isso eu não esqueço.` : `Eu cumpri o que te prometi no ${ep}. Lembra disso.`,
              mentira: e.a === me ? `Depois daquela história do ${ep}, eu confiro tudo o que você fala.` : `Sobre o ${ep}… eu exagerei. Foi mal.`,
              traicao: e.a === me ? `Aliança, né, ${M}? Eu vi o que você fez com a sua no ${ep}.` : `O que eu fiz no ${ep} foi jogo. Só jogo.`,
              alianca: `Nossa aliança ainda está de pé, né, ${M}?`,
              salvou: e.a === me ? `Desde o ${ep}, eu tô te devendo. E eu pago.` : `Eu te salvei no ${ep}. Só lembrando.`,
            };
          if (L[e.k]) return L[e.k];
        }
      }
    } catch (x) {}
    return f0.apply(this, arguments);
  };
}

// ---------- console: cvTest('estado') ----------
function cvTest(k) {
  const p = cvS();
  if (k == "estado") return JSON.stringify({ al: p.al, pm: p.pm, li: p.li, mem: p.mem, tr: p.tr, mira: p.mira }, null, 1);
  if (k == "pesos" && S.bt) return S.ls.map((w) => S.bt.map((x) => `${cvN(w)}→${cvN(x)}: ${cvWhy(w, x, S.bt).s.toFixed(1)} ${cvWhy(w, x, S.bt).r.join(",")}`).join(" | ")).join("\n");
  return "cvTest('estado') · cvTest('pesos')";
}
