// =====================================================================
// ♟️ ESTRATÉGIA DO BATOM · All Stars (depois da 23.0.0)
// =====================================================================
// Não basta ser a melhor queen: também é preciso saber jogar.
// Cada queen tem um ESTILO DE JOGO (doutrina), nascido da personalidade e sorteado por temporada, que pode mudar
// com o que acontece (traição, luto, reta final). Na hora do batom ela pesa 7 MOTIVOS, cada um com o peso do
// estilo dela, mais o que ouviu nos Bastidores (camarim20) e a memória (legado39), mais o humor da noite:
//   forte    tirar a concorrente mais forte da temporada
//   pior     tirar quem foi pior na semana (a escolha justa)
//   protege  manter uma amiga/aliada, mesmo que a outra tenha ido melhor
//   futura   tirar quem ainda não domina, mas pode crescer até a final
//   rival    tirar uma rival / quem a traiu
//   quebra   trair uma aliada que deixou de ser vantajosa
//   conv     conveniência: a saída que melhora a posição dela (mesma especialidade, aliada da inimiga, saída sem revolta)
// A escolha ganha um motivo (o que mais pesou) e uma polêmica (0-4). Cada motivo tem consequências:
// fama, palavra (cvTr), mira, revolta das amigas de quem saiu, pacto de vingança, alianças que esfriam.
// Estado em S.pol.jog[i] = { d (estilo), vi (você já sabe), h:[{ep,x,m,c}], mud:[{ep,de,para,t}] }.
// Você também ganha fama de estilo pelas suas escolhas (S.pol.jog[S.me].h).

const ES_D = {
  justa: { ic: "⚖️", n: "Justa", d: "Tira quem foi pior na semana. Desempenho acima de tudo." },
  assassina: { ic: "🗡️", n: "Assassina", d: "Tira a mais forte, mesmo que ela tenha brilhado." },
  leal: { ic: "🛡️", n: "Leal", d: "Protege amigas e aliadas, custe o que custar." },
  visionaria: { ic: "🔭", n: "Visionária", d: "Tira quem pode crescer e chegar à final." },
  vingativa: { ic: "🔥", n: "Vingativa", d: "Não esquece: rivais e traidoras vão primeiro." },
  oportunista: { ic: "🎲", n: "Oportunista", d: "Aliança vale enquanto for útil." },
  calculista: { ic: "♟️", n: "Calculista", d: "Escolhe a saída que melhora a posição dela." },
};
const ES_M = {
  forte: { ic: "🗡️", n: "tirou a mais forte" },
  pior: { ic: "⚖️", n: "tirou a pior da semana" },
  protege: { ic: "🛡️", n: "protegeu uma aliada" },
  futura: { ic: "🔭", n: "tirou uma ameaça futura" },
  rival: { ic: "🔥", n: "tirou uma rival" },
  quebra: { ic: "🐍", n: "traiu uma aliada" },
  conv: { ic: "♟️", n: "jogou por conveniência" },
  camarim: { ic: "🗝️", n: "decidiu pelo que ouviu nos Bastidores" },
};
// peso de cada motivo por estilo
const ES_W = {
  justa: { forte: 0.3, pior: 1.7, protege: 0.5, futura: 0.2, rival: 0.3, quebra: 0, conv: 0.2 },
  assassina: { forte: 1.7, pior: 0.35, protege: 0.4, futura: 0.8, rival: 0.4, quebra: 0.7, conv: 0.4 },
  leal: { forte: 0.35, pior: 0.7, protege: 1.7, futura: 0.3, rival: 0.5, quebra: -1, conv: 0.2 },
  visionaria: { forte: 0.7, pior: 0.4, protege: 0.5, futura: 1.7, rival: 0.3, quebra: 0.4, conv: 0.5 },
  vingativa: { forte: 0.4, pior: 0.4, protege: 0.8, futura: 0.3, rival: 1.7, quebra: 0.3, conv: 0.3 },
  oportunista: { forte: 0.8, pior: 0.35, protege: 0.3, futura: 0.5, rival: 0.4, quebra: 1.5, conv: 1 },
  calculista: { forte: 0.7, pior: 0.4, protege: 0.6, futura: 0.8, rival: 0.3, quebra: 0.7, conv: 1.6 },
};
// de que estilos cada personalidade (camarim20: cvEst) costuma sair
const ES_DE = {
  emo: [["leal", 4], ["justa", 3], ["vingativa", 2], ["visionaria", 1]],
  leal: [["leal", 5], ["justa", 3], ["vingativa", 2]],
  comp: [["assassina", 5], ["justa", 2], ["visionaria", 2], ["calculista", 2]],
  estr: [["calculista", 4], ["visionaria", 3], ["assassina", 2], ["oportunista", 1]],
  mani: [["oportunista", 5], ["calculista", 3], ["vingativa", 2]],
  imp: [["vingativa", 4], ["assassina", 3], ["oportunista", 2], ["justa", 1]],
};
const ES_K = 13; // quanto um motivo cheio (valor 1, peso 1) vale na conta do batom
const ES_HS = { WIN: 3, TOP2: 2.5, HIGH: 2, SAFE: 1, LOW: 0, BOTTOM: -1 };
var ES42_LOG = []; // sim e testes: {d, m, c}

function esS() {
  const p = cvS();
  return (p.jog = p.jog || {});
}
function esJ(i) {
  const J = esS();
  if (!J[i]) {
    const L = ES_DE[cvEst(i)] || ES_DE.emo,
      t = L.reduce((a, x) => a + x[1], 0);
    let r = Math.random() * t,
      d = L[0][0];
    for (const [k, w] of L) if ((r -= w) <= 0) { d = k; break; }
    J[i] = { d, vi: 0, h: [], mud: [] };
  }
  return J[i];
}
const esD = (i) => esJ(i).d;
const esTag = (d) => `${ES_D[d].ic} ${ES_D[d].n}`;
// o estilo que o elenco enxerga em você: o motivo que mais aparece nas suas escolhas
function esFama(i) {
  const h = esJ(i).h;
  if (!h.length) return null;
  const c = {};
  h.forEach((e) => (c[e.m] = (c[e.m] || 0) + 1));
  const m = Object.keys(c).sort((a, b) => c[b] - c[a])[0];
  return { m, n: c[m], t: h.length };
}

// ---------- os motivos ----------
function esPot(i) {
  const s = Object.values((Q[i] && Q[i].s) || {}).sort((a, b) => b - a),
    top = s.length ? (s[0] + s[1] + s[2]) / 3 : 70,
    h = (S.hist[i] || []).slice(0, S.ep).map((v) => ES_HS[v]).filter((v) => v != null),
    rec = h.slice(-2),
    ant = h.slice(0, -2),
    md = (L) => (L.length ? L.reduce((a, b) => a + b, 0) / L.length : 1),
    tr = h.length >= 3 ? md(rec) - md(ant) : 0;
  return top - 75 + tr * 5 - Math.max(0, (S.stars[i] || 0) - 1) * 4;
}
const esBond = (w, i) => cvAff(w, i) + (cvAl(w, i) ? 30 : 0);
const esRv = (w, i) => Math.max(0, -cvAff(w, i)) + Math.min(60, cvS().mem.filter((e) => e.a === i && e.b === w && /quebra|mentira|traicao|tirou/.test(e.k)).length * 30);
const esLaco = (w, i) => i != null && (!!cvAl(w, i) || cvAff(w, i) > 30 || cvPmAb((m) => cvPmVale(m, w) && m.pa === i && m.k != "alvo").length > 0);
const esAmigas = (x, menos) => S.qs.filter((f) => f !== x && !menos.includes(f) && (cvAff(f, x) > 35 || cvAl(f, x)));
function esConv(w, i, L) {
  const sw = (Q[w] && Q[w].s) || {},
    si = (Q[i] && Q[i].s) || {},
    bw = Object.keys(sw).sort((a, b) => sw[b] - sw[a])[0];
  let c = 0;
  if (bw && si[bw] >= 75) c += 0.4; // briga pela mesma especialidade
  if (S.qs.some((e) => e !== w && e !== i && cvAff(w, e) < -25 && (cvAl(e, i) || cvAff(e, i) > 35))) c += 0.4; // braço direito de uma inimiga
  if (!esAmigas(i, L.concat([w])).length) c += 0.3; // ninguém vai se revoltar
  if (Math.abs((S.pts[i] || 0) - (S.pts[w] || 0)) < 4) c += 0.2; // disputa direta no placar
  return c;
}
const esC = (v) => Math.max(-1, Math.min(1, v));
// valores (-1..1): quanto cada motivo empurra x (e não a outra, o) para o batom
function esMot(w, x, o) {
  const v = { forte: 0, pior: 0, protege: 0, futura: 0, rival: 0, quebra: 0, conv: 0 };
  if (o == null) return v;
  v.forte = esC((cvThreat(x) - cvThreat(o)) / 18);
  const rx = S.res && S.res[x],
    ro = S.res && S.res[o];
  if (rx && ro && rx.t != null && ro.t != null) v.pior = esC((ro.t - rx.t) / 12);
  v.protege = esC((esBond(w, o) - esBond(w, x)) / 60);
  v.futura = esC((esPot(x) - esPot(o)) / 12 - Math.max(0, v.forte) * 0.6); // quem ainda NÃO domina
  v.rival = esC((esRv(w, x) - esRv(w, o)) / 60);
  // trair: aliada formal, amiga próxima ou quem ouviu "eu te salvo" (e a outra não é nada disso)
  if (esLaco(w, x) && !esLaco(w, o)) {
    const al = cvAl(w, x);
    v.quebra = esC(0.4 + (cvThreat(x) - cvThreat(w)) / 25 + (al ? (50 - al.cf) / 60 : 0.1));
  }
  v.conv = esC(esConv(w, x, [x, o]) - esConv(w, o, [x, o]));
  return v;
}
// o resto do cvWhy (promessas, mentiras, pedidos da noite, vingança, memória), sem o que os motivos já contam
function esSoc(w, x, o, L) {
  const r = cvWhy(w, x, L),
    st = cvEst(w);
  let s = r.s - cvThreat(x) * CV_W.comp[st] + cvAff(w, x) * 0.35;
  if (r.r.includes("pior noite")) s -= 10 * CV_W.just[st];
  const al = cvAl(w, x);
  if (al) s += 10 + al.cf * 0.15;
  if (o != null && cvAl(w, o)) s -= 5;
  return { s, r: r.r };
}
// a conta inteira: score de cada nome + o motivo dominante
function esPesa(w, L, humor) {
  const d = esD(w),
    W = ES_W[d],
    out = {};
  L.forEach((x) => {
    const o = L.find((i) => i !== x),
      v = esMot(w, x, o),
      soc = esSoc(w, x, o, L);
    let s = soc.s,
      ct = {};
    Object.keys(v).forEach((k) => {
      const c = (W[k] + (humor === k ? 0.5 : 0)) * v[k] * ES_K;
      ct[k] = c;
      s += c;
    });
    out[x] = { s, v, ct, soc: soc.s, r: soc.r };
  });
  return out;
}
function esMotivo(P, x, o) {
  const a = P[x],
    b = o != null ? P[o] : null,
    k = Object.keys(a.ct).filter((m) => a.ct[m] > 0).sort((m, n) => a.ct[n] - a.ct[m])[0],
    soc = b ? a.soc - b.soc : 0;
  if (k == null || (soc > 12 && soc > a.ct[k])) return soc > 6 ? "camarim" : "pior";
  return k;
}
// polêmica: tirou quem foi melhor, a mais forte, uma aliada, alguém querida
// ---------- o contexto da eliminação de uma aliada (a reação tem que ser proporcional) ----------
// k: nada (não era aliada) · traicao (havia outra opção) · amigas (as duas eram aliadas: sem saída) ·
//    desgaste (o laço já estava ruim) · merito (ela foi claramente a pior) · estrategica (ameaça grande demais) ·
//    pressao (uma aliada pediu a cabeça dela nos Bastidores). f = quanto da reação de traição se aplica.
const ES_CTX = {
  nada: { f: 1, t: "" },
  traicao: { f: 1, t: "traição no batom" },
  amigas: { f: 0.35, t: "escolha entre duas aliadas" },
  desgaste: { f: 0.4, t: "o laço já estava desgastado" },
  merito: { f: 0.5, t: "saiu pelo desempenho" },
  estrategica: { f: 0.75, t: "jogada estratégica" },
  pressao: { f: 0.6, t: "pressão de uma aliança" },
};
function esPressao(w, x) {
  const c = cvS().cv,
    L = (c && c.ped44) || [];
  return L.filter((z) => z.w === w && z.x === x && z.contra && esLaco(w, z.s)).map((z) => z.s)[0];
}
function esCtx(w, x, o, m) {
  if (!esLaco(w, x)) return { k: "nada", f: 1 };
  const r = (k, ex) => Object.assign({ k }, ES_CTX[k], ex || {});
  if (o != null && esLaco(w, o)) return r("amigas");
  const al = cvAl(w, x),
    ruim = cvAff(w, x) < 0 || (al && al.cf < 30) || cvS().mem.some((e) => e.a === x && e.b === w && /quebra|mentira|traicao/.test(e.k));
  if (ruim) return r("desgaste");
  const ps = esPressao(w, x);
  if (ps != null) return r("pressao", { por: ps });
  const rx = S.res && S.res[x],
    ro = o != null && S.res && S.res[o];
  if (rx && ro && rx.t < ro.t - 6) return r("merito");
  if (m == "forte" || m == "futura" || m == "conv") return r("estrategica");
  return r("traicao");
}
// quem reage (camarim20, legado39) pergunta aqui o tamanho da reação
function esCtxF(w, x) {
  const c = S && S.pol && S.pol.ctx44;
  return c && c.ep === S.ep && c.w === w && c.x === x ? c : { k: "traicao", f: 1, t: "traição no batom" };
}
// quem pediu o quê para quem, nos Bastidores (para saber se houve pressão, e para a memória de quem pediu)
{
  const lb0 = cvLobbyCena;
  cvLobbyCena = window.cvLobbyCena = function (s, x, w, contra) {
    const r = lb0.apply(this, arguments);
    try {
      const c = cvS().cv;
      if (c) (c.ped44 = c.ped44 || []).push({ s, x, w, contra: contra ? 1 : 0, ep: S.ep });
    } catch (e) {}
    return r;
  };
}

function esPol(w, x, o, m) {
  if (o == null) return 0;
  let c = 0;
  if (cvThreat(x) > cvThreat(o) + 6) c++;
  const rx = S.res && S.res[x],
    ro = S.res && S.res[o];
  if (rx && ro && rx.t > ro.t + 5) c++;
  const cx = esCtx(w, x, o, m);
  c += cx.k == "traicao" ? 2 : cx.k == "estrategica" || cx.k == "pressao" ? 1 : 0;
  if (esAmigas(x, [w, o]).length >= 2) c++;
  return Math.min(4, c);
}

// ---------- a decisão das queens do jogo ----------
{
  const cd0 = cvDecide;
  cvDecide = window.cvDecide = function (w, bt) {
    try {
      if (!S.as || !S.pol) return cd0.apply(this, arguments);
      const L = bt.filter((i) => S.qs.includes(i));
      if (L.length < 2) return L[0];
      if (S.opact && S.opact.who == w && L.includes(S.opact.target) && Math.random() < 0.75) return S.opact.target;
      // humor da noite: às vezes um motivo fala mais alto que o estilo
      const hm = Math.random() < 0.35 ? cvP(Object.keys(ES_M).filter((k) => k != "camarim")) : null,
        P = esPesa(w, L, hm),
        nz = cvEst(w) == "imp" ? 16 : 12;
      let best = null,
        bs = -1e9;
      L.forEach((x) => {
        const v = P[x].s + R(-nz, nz);
        if (v > bs) (bs = v), (best = x);
      });
      return best;
    } catch (e) {
      console.error("[estrategia] decisão", e);
      return cd0.apply(this, arguments);
    }
  };
}

// ---------- falas ----------
const ES_JUS = {
  forte: ["A {x} era a maior ameaça ao título. Se eu não tirasse agora, ela me tirava depois.", "Ninguém ganha um All Stars deixando a mais forte passar. Desculpa, {x}.", "Eu tirei a melhor queen da temporada. E dormi tranquila."],
  pior: ["Foi pela semana. Quem entregou menos, sai. Simples.", "Eu olhei a passarela e a prova. A {x} entregou menos que a {s}.", "Sem jogo, sem rancor. Foi o desempenho de hoje."],
  protege: ["Eu não ia mandar a {s} embora. Ela é minha. Fim.", "A {x} foi melhor? Talvez. Mas a {s} fica comigo.", "Amizade aqui dentro também é estratégia. A {s} fica."],
  futura: ["Ninguém tava vendo, mas eu vi: a {x} tava crescendo. E ia crescer até a final.", "Hoje a {x} não era a favorita. Daqui a três semanas ia ser.", "Eu não tirei quem estava na frente. Tirei quem ia passar na frente."],
  rival: ["Eu esperei por isso. A {x} sabe por quê.", "Uma de nós duas não ia chegar na final. Escolhi qual.", "Não foi o lip sync. Foi tudo o que veio antes dele."],
  quebra: ["Aliança é até onde dá. Com a {x} na final, eu não ganhava.", "Eu gosto da {x}. Gosto mais da coroa.", "A gente era aliada. Era. O jogo mudou e eu mudei junto."],
  conv: ["Com a {x} fora, o caminho fica mais limpo pra mim. É matemática.", "Não era a maior ameaça. Era a saída que mais me ajudava.", "Ninguém vai entender agora. Na final, vão."],
  camarim: ["O que eu ouvi lá atrás pesou. Muito.", "Os Bastidores falaram mais alto que o palco hoje.", "Cada conversa daquela sala entrou nessa caneta."],
};
const ES_Q = {
  forte: ["Ela tirou a melhor do elenco. Coragem ou medo?", "Tirar a {x} assim? Agora ninguém está segura."],
  pior: ["Justo. Doeu, mas foi justo.", "Pelo menos ela olhou a semana."],
  protege: ["Panelinha. Ela salvou a amiga e todo mundo viu.", "A {x} foi melhor que a {s}. Todo mundo sabe."],
  futura: ["Tirou a {x} antes da {x} acontecer. Frio.", "Ela tá jogando três episódios na frente."],
  rival: ["Isso foi pessoal. Não teve nada de jogo.", "Rixa não ganha coroa. Ou ganha?"],
  quebra: ["Traiu a própria aliada. Quem confia nela agora?", "Se fez isso com a {x}, faz com qualquer uma."],
  conv: ["Por que a {x}? Não entendi nada.", "Isso tem cara de jogada. Só não sei qual."],
  camarim: ["Quem falou o quê lá atrás? Alguém mexeu os pauzinhos.", "Essa escolha foi feita no sofá, não no palco."],
};
const esFmt = (t, w, x, s) => cvFmt(t, { x: cvN(x), s: s != null ? (s === S.me ? nm1(S.me) : cvN(s)) : "", w: w === S.me ? nm1(S.me) : cvN(w) });

// ---------- depois do batom: motivo, polêmica e consequências ----------
{
  const co0 = cvOut;
  cvOut = window.cvOut = function (w, x) {
    let pre = null;
    try {
      if (S && S.as && S.pol && w != null && x != null) {
        const bt = (S.bt || []).filter((i) => S.qs.includes(i)),
          o = bt.find((i) => i !== x),
          P = esPesa(w, bt.length >= 2 ? bt : [x]),
          m0 = w === S.me ? esMotivoEu(x, o) : esMotivo(P, x, o),
          cx = esCtx(w, x, o, m0),
          m = m0 == "quebra" && cx.k != "traicao" ? (cx.k == "desgaste" ? "rival" : cx.k == "merito" ? "pior" : "forte") : m0;
        cvS().ctx44 = Object.assign({ ep: S.ep, w, x }, cx);
        pre = { o, m, cx, al: esLaco(w, x) ? 2 : esLaco(w, o) ? 1 : 0, c: esPol(w, x, o, m), am: esAmigas(x, [w]), thr: S.qs.filter((i) => i !== w && i !== x).sort((a, b) => cvThreat(b) - cvThreat(a)).slice(0, 2), alW: cvS().al.filter((a) => a.on && a.m.includes(w) && !a.m.includes(x)) };
      }
    } catch (e) {
      console.error("[estrategia] antes", e);
    }
    const r = co0.apply(this, arguments);
    if (pre) {
      try {
        esDepois(w, x, pre);
      } catch (e) {
        console.error("[estrategia] depois", e);
      }
    }
    return r;
  };
}
// o motivo da SUA escolha, lido pelo elenco: pesos neutros, o que mais salta aos olhos
function esMotivoEu(x, o) {
  if (o == null) return "pior";
  const v = esMot(S.me, x, o);
  const k = Object.keys(v).filter((m) => m != "quebra" && v[m] > 0.15).sort((a, b) => v[b] - v[a])[0] || "conv";
  // só é traição quando havia outra opção e nada justifica (desempenho, laço gasto, sem saída)
  return esCtx(S.me, x, o, k).k == "traicao" ? "quebra" : k;
}
function esDepois(w, x, pre) {
  const p = cvS(),
    rx = p.rx || (p.rx = { ep: S.ep, sn: S.sn || 0, L: [], w, x }),
    cq = (rx.cq = rx.cq || []),
    { o, m, c } = pre,
    J = esJ(w),
    eu = w === S.me,
    W = eu ? "Você" : cvN(w),
    X = cvN(x),
    fam = (i, d) => (S.fame[i] = cvCl((S.fame[i] || 50) + d, 0, 100)),
    mira = (i, d) => (p.mira[i] = (p.mira[i] || 0) + d),
    novas = [];
  J.h.push({ ep: S.ep, x, m, c });
  J.vi = 1; // todo mundo viu como ela joga
  rx.m = m;
  rx.c = c;
  ES42_LOG.push({ d: J.d, m, c, eu: eu ? 1 : 0, al: pre.al });
  // a fala de quem escreveu o nome vem primeiro
  if (!eu && cvIn(w)) {
    rx.L = rx.L.filter((z) => z[0] !== w);
    rx.L.unshift([w, esFmt(cvP(ES_JUS[m]), w, x, o), 0]);
  }
  const ai = S.qs.filter((i) => cvAI(i) && i !== w && i !== o && i !== x);
  const diz = (i, t) => {
    if (i == null || !cvAI(i) || rx.L.length >= 7 || rx.L.some((z) => z[0] === i)) return;
    rx.L.push([i, t, 0]);
  };
  // efeitos de cada motivo
  if (m == "pior") {
    cvTrD(w, 4);
    fam(w, 1);
    ai.forEach((i) => cvAffD(i, w, 2));
    novas.push(`⚖️ ${W} ${eu ? "escolheu" : "escolheu"} pela semana: ${X} foi a pior. Ninguém pode reclamar.`);
  } else if (m == "forte") {
    fam(w, 4);
    mira(w, 10);
    pre.thr.filter((i) => cvIn(i) && i !== S.me).forEach((i) => cvAffD(i, w, -6));
    ai.filter((i) => /assassina|calculista/.test(esD(i))).forEach((i) => cvAffD(i, w, 4));
    novas.push(`🗡️ ${W} tirou ${X}, uma das mais fortes da temporada. Agora as favoritas sabem que ninguém está segura.`);
  } else if (m == "futura") {
    fam(w, 2);
    mira(w, 6);
    novas.push(`🔭 ${W} ${eu ? "tirou" : "tirou"} ${X} antes que ela crescesse. Jogada de quem pensa lá na frente.`);
  } else if (m == "protege") {
    mira(w, 5);
    if (o != null && cvIn(o)) mira(o, 5);
    if (o != null && o !== S.me && cvIn(o) && !eu) cvAffD(o, w, 6);
    novas.push(`🛡️ ${W} salvou ${o != null ? cvN(o) : "a aliada"} e tirou ${X}. O camarim já fala em panelinha.`);
  } else if (m == "rival") {
    fam(w, 3);
    novas.push(`🔥 ${W} usou o batom para acertar as contas com ${X}. Foi pessoal.`);
  } else if (m == "quebra") {
    fam(w, 3);
    cvTrD(w, -12);
    ai.forEach((i) => cvAffD(i, w, -5));
    // as outras alianças dela esfriam: quem garante que não é a próxima?
    pre.alW.filter((a) => a.on).forEach((a) => {
      a.cf = cvCl(a.cf - 25, 0, 100);
      const b = a.m.find((i) => i !== w);
      if (a.cf < 20 && b != null && cvIn(b)) {
        cvAlEnd(a, b, "medo de ser a próxima");
        novas.push(`🧊 ${b === S.me ? "Você desfez" : cvN(b) + " desfez"} a aliança com ${eu ? "você" : cvN(w)}: medo de ser a próxima.`);
      } else if (b != null) a.h.push({ ep: S.ep, t: "a confiança caiu: ela traiu outra aliada" });
    });
    novas.push(`🐍 ${W} traiu ${X}, ${eu ? "sua aliada" : "aliada dela"}. A palavra ${eu ? "sua" : "dela"} vale menos agora.`);
  } else if (m == "conv") {
    cvTrD(w, -3);
    novas.push(`♟️ Ninguém entendeu de primeira por que ${X}. ${W} ${eu ? "sabe" : "sabe"} o que está fazendo… ou acha que sabe.`);
  } else if (m == "camarim") novas.push(`🗝️ A decisão foi feita nos Bastidores: o que ${eu ? "você ouviu" : cvN(w) + " ouviu"} lá atrás pesou mais que o palco.`);
  // tirou uma aliada por outro motivo: o laço sofre do mesmo jeito (menos do que numa traição pura)
  const cx = pre.cx || { k: "nada", f: 1 };
  if (pre.al == 2 && m != "quebra" && cx.k != "nada") {
    cvTrD(w, -Math.round(6 * cx.f));
    pre.alW.filter((a) => a.on).forEach((a) => (a.cf = cvCl(a.cf - Math.round(12 * cx.f), 0, 100)));
    const S2 = o != null ? (o === S.me ? "você" : cvN(o)) : "a outra",
      T = {
        amigas: `⚖️ ${X} e ${S2} eram aliadas de ${eu ? "você" : cvN(w)}. Não havia como salvar as duas: a amizade balança, mas ninguém chama isso de traição.`,
        desgaste: `🥀 A aliança com ${X} já estava desgastada. O batom só confirmou o que todo mundo via.`,
        merito: `📉 ${X} era aliada, mas foi claramente a pior da noite. Doeu, e foi justo.`,
        estrategica: `♟️ ${W} tirou a aliada ${X} por estratégia: ela era perigosa demais para chegar à final junto.`,
        pressao: `📣 ${W} cedeu à pressão de ${cx.por != null ? (cx.por === S.me ? "você" : cvN(cx.por)) : "uma aliança"} e tirou ${X}. Metade da culpa ficou com quem pediu.`,
        traicao: `💔 ${X} era ${eu ? "sua aliada" : "aliada de " + cvN(w)}, e havia outra opção.`,
      };
    novas.push(T[cx.k] || T.traicao);
    // pressão: quem pediu leva parte da culpa com as amigas de quem saiu
    if (cx.k == "pressao" && cx.por != null) pre.am.filter((f) => cvIn(f) && f !== cx.por && f !== S.me).forEach((f) => cvAffD(f, cx.por, -10));
  }
  // polêmica: revolta e vingança
  if (c >= 2) {
    fam(w, 2);
    const rev = pre.am.filter((i) => cvIn(i) && i !== w);
    rev.forEach((i) => i !== S.me && cvAffD(i, w, -8));
    if (rev.length) novas.push(`😤 Escolha polêmica: ${rev.map((i) => (i === S.me ? "você" : cvN(i))).join(" e ")} ${rev.length > 1 ? "não engoliram" : "não engoliu"} a saída de ${X}.`);
    const vg = rev.filter(cvAI);
    if (vg.length >= 2 && !p.al.some((a) => a.on && a.alvo === w && vg.some((i) => a.m.includes(i)))) {
      cvAlNew([vg[0], vg[1]], "vingar " + X, w);
      cvMem("vinganca", vg[0], w);
      novas.push(`⚔️ ${cvN(vg[0])} e ${cvN(vg[1])} fecharam um pacto: na primeira chance, ${eu ? "o seu nome" : "o nome de " + cvN(w)} vai para o batom.`);
    }
  }
  // o camarim comenta (e questiona)
  const q = ai.filter((i) => !rx.L.some((z) => z[0] === i)).sort(() => Math.random() - 0.5)[0];
  if (q != null) diz(q, esFmt(cvP(ES_Q[m]), w, x, o));
  // quem é atingida muda de estilo
  esMuda(w, x, pre, novas);
  rx.cq = [...new Set(novas.concat(cq))].slice(0, 6);
}
// o estilo muda com o que acontece
function esMuda(w, x, pre, novas) {
  const muda = (i, para, t) => {
    const J = esJ(i);
    if (J.d == para || i === S.me) return;
    J.mud.push({ ep: S.ep, de: J.d, para, t });
    J.d = para;
    if (J.vi) novas.push(`🔄 ${cvN(i)} mudou o jeito de jogar: agora é ${esTag(para)}. ${t}`);
    if (typeof SYK != "undefined" && !SYK.estrat) SYK.estrat = ["♟️", 2];
    if (typeof syChr == "function") syChr("estrat", { a: i, b: w, t: `${cvN(i)} virou ${ES_D[para].n.toLowerCase()}: ${t.toLowerCase()}` });
  };
  // quem perdeu a amiga para o batom de w pode virar vingativa
  pre.am.filter(cvAI).forEach((f) => {
    if (esD(f) != "vingativa" && Math.random() < (esD(f) == "leal" ? 0.55 : 0.35)) muda(f, "vingativa", `Perdeu ${cvN(x)} e não vai esquecer.`);
  });
  // aliadas traídas cansam de ser boazinhas
  if (pre.m == "quebra")
    pre.alW.forEach((a) => {
      const b = a.m.find((i) => i !== w);
      if (b != null && cvAI(b) && esD(b) == "leal" && Math.random() < 0.5) muda(b, "oportunista", "Cansou de ser leal sozinha.");
    });
  // reta final: as justas e leais começam a jogar para ganhar
  if (S.qs.length <= 5)
    S.qs.filter((i) => cvAI(i) && /justa|leal/.test(esD(i)) && !esJ(i).fin).forEach((i) => {
      esJ(i).fin = 1;
      if (Math.random() < 0.35) muda(i, cvP(["assassina", "calculista"]), "Na reta final, ser boazinha não ganha coroa.");
    });
}

// ---------- você na hora do batom: a leitura de cada escolha ----------
{
  const lb0 = cvLembra;
  cvLembra = window.cvLembra = function (bt) {
    let h = lb0.apply(this, arguments);
    try {
      if (!S.as || !S.pol) return h;
      const L = bt.filter((i) => S.qs.includes(i));
      if (L.length < 2) return h;
      h += `<div class=es42-le><b>♟️ Como o elenco vai ler a sua escolha</b>${L.map((x) => {
        const o = L.find((i) => i !== x),
          m = esMotivoEu(x, o),
          c = esPol(S.me, x, o, m),
          am = esAmigas(x, [S.me, o]).filter(cvIn);
        const cx = esCtx(S.me, x, o, m);
        return `<p><b>Tirar ${cvN(x)}</b> · ${ES_M[m].ic} ${ES_M[m].n}${cx.k != "nada" && cx.k != "traicao" ? ` <i class=es42-cx>(${cx.t})</i>` : ""} · polêmica <span class="es42-p p${c}">${["nenhuma", "baixa", "média", "alta", "explosiva"][c]}</span>${am.length ? ` · ${am.map(cvN).join(" e ")} ${am.length > 1 ? "vão" : "vai"} sentir` : ""}</p>`;
      }).join("")}${esFamaTxt(S.me)}</div>`;
    } catch (e) {
      console.error("[estrategia] batom", e);
    }
    return h;
  };
}
function esFamaTxt(i) {
  const f = esFama(i);
  if (!f) return "";
  return `<p class=es42-f>A sua fama até aqui: <b>${ES_M[f.m].ic} ${ES_M[f.m].n}</b> (${f.n} de ${f.t} ${f.t > 1 ? "escolhas" : "escolha"}).</p>`;
}

// ---------- você em risco: falar a língua de quem tem o batom ----------
{
  const op0 = cvOpPedir;
  cvOpPedir = window.cvOpPedir = function (w) {
    const r = op0.apply(this, arguments);
    try {
      if (!S.as || !S.pol || !Array.isArray(r) || !r[1]) return r;
      const J = esJ(w),
        me = S.me,
        o = cvS().cv.b.find((i) => i !== me),
        d = J.vi ? J.d : J.dis ? J.dis.d : null,
        lista = r[1],
        q = lista.pop();
      if (!d) {
        lista.splice(1, 0, {
          ic: "🔍",
          t: `Perguntar como ${cvN(w)} vai decidir`,
          d: "Gastar a conversa para ler o jogo dela. Na próxima, você sabe que argumento usar.",
          f: () => {
            const r = esResponde(w);
            return { ln: [cvMeL("Me fala a verdade: como você vai escolher?"), cvR(w, r.t)], feed: r.blefe ? `🗣️ ${cvN(w)} diz que joga como ${esTag(r.d)}. Pode ser blefe.` : `Agora você sabe: ${cvN(w)} joga como ${esTag(r.d)}.` };
          },
        });
      } else {
        const A = esArg(w, me, o, d, d !== J.d);
        if (A) lista.splice(1, 0, A);
      }
      lista.splice(3);
      lista.push(q);
    } catch (e) {
      console.error("[estrategia] pedido", e);
    }
    return r;
  };
}
const J_DIS = (w) => !esJ(w).vi && !!esJ(w).dis;
function esArg(w, me, o, d, blefe) {
  const T = (i) => cvThreat(i),
    rm = S.res && S.res[me],
    ro = S.res && S.res[o],
    melhor = rm && ro && rm.t >= ro.t;
  const A = {
    justa: ["⚖️", "Falar só da semana", "Ela é justa: desempenho é o que conta.", `Olha a noite de hoje. Eu entreguei mais que a ${cvN(o)}.`, melhor ? [me, 16] : [me, -6]],
    assassina: ["🗡️", `Mostrar que ${cvN(o)} é a ameaça maior`, "Ela tira a mais forte. Melhor que não seja você.", `A ${cvN(o)} é quem pode te tirar a coroa. Eu não.`, T(o) > T(me) ? [o, -16] : [me, -8]],
    leal: ["🛡️", "Lembrar da amizade", "Ela protege as dela.", "A gente se cuida desde o começo. Não é hoje que isso muda.", cvAff(w, me) > 10 ? [me, 16] : [me, -4]],
    visionaria: ["🔭", `Dizer que ${cvN(o)} está crescendo`, "Ela pensa lá na frente.", `Repara na ${cvN(o)}: ela tá subindo. Eu sou a escolha segura.`, esPot(o) > esPot(me) ? [o, -14] : [me, -5]],
    vingativa: ["🔥", `Lembrar o que ${cvN(o)} já fez com ela`, "Ela não esquece.", `Você esqueceu o que a ${cvN(o)} fez com você?`, esRv(w, o) > 10 ? [o, -16] : [me, -6]],
    oportunista: ["🎲", "Oferecer o seu batom até a final", "Ela quer saber o que ganha. Vale por 4 episódios.", "Me salva e o meu batom é seu até a final.", null],
    calculista: ["♟️", "Mostrar que você é a saída menos útil", "Ela escolhe pela posição dela.", `Comigo aqui, o caminho fica mais limpo pra você. Com a ${cvN(o)}, não.`, esConv(w, o, [me, o]) >= esConv(w, me, [me, o]) ? [o, -12] : [me, -4]],
  }[d];
  if (!A) return null;
  const [ic, t, dd, fala, fx] = A;
  return {
    ic,
    t,
    d: `${esTag(d)}${J_DIS(w) ? " (foi o que disseram)" : ""} · ${dd}`,
    f: () => {
      // o estilo que você usou era blefe: o argumento soa falso e pesa contra você
      if (blefe) cvInc(w, me, -8);
      else if (fx) cvInc(w, fx[0], fx[1]);
      else (cvPm(me, w, "proteger", null, S.ep + 4), cvInc(w, me, 18));
      const ok = blefe ? 0 : fx ? (fx[0] === me ? fx[1] > 0 : fx[1] < 0) : 1;
      if (blefe) esJ(w).vi = 1;
      const l = ok ? cvP(["Agora sim você falou a minha língua.", "Hum. Isso faz sentido.", "Você me conhece melhor do que eu pensava."]) : cvP(["Bonito discurso. Não me convenceu.", "Você acha que eu não fiz as contas?", "Essa não cola comigo, querida."]);
      return { ln: [cvMeL(fala), cvR(w, blefe ? "Quem te disse que eu jogo assim? Errou feio." : l)], feed: blefe ? `❌ Era blefe: ${cvN(w)} joga como ${esTag(esJ(w).d)}. O argumento virou contra você.` : `${ok ? "✅" : "❌"} Você jogou com o estilo de ${cvN(w)}. ${cvN(w)}: “${l}”` };
    },
  };
}

// ---------- Bastidores: a vencedora deixa escapar como pensa ----------
{
  const cd0 = cvCands;
  cvCands = window.cvCands = function () {
    const L = cd0.apply(this, arguments);
    try {
      const c = cvS().cv;
      if (!S.as || !c) return L;
      const B = c.b.filter(cvIn);
      if (B.length < 2) return L;
      c.w.filter(cvAI).forEach((w) => {
        const cf = S.qs.filter((i) => (cvAI(i) || (i === S.me && cvMeOn())) && i !== w && !B.includes(i) && !c.w.includes(i)).sort((a, b) => cvAff(w, b) - cvAff(w, a))[0];
        if (cf == null || c.did["es" + w]) return;
        L.push({ k: "es" + w, w: 4, mk: () => esPensa(w, cf, B) });
      });
    } catch (e) {
      console.error("[estrategia] cenas", e);
    }
    return L;
  };
}
function esPensa(w, cf, B) {
  const P = esPesa(w, B),
    x = P[B[0]].s >= P[B[1]].s ? B[0] : B[1],
    o = B.find((i) => i !== x),
    m = esMotivo(P, x, o),
    J = esJ(w),
    eu = (i) => (i === S.me ? "você" : cvN(i)),
    T = {
      forte: `Se a ${eu(x)} passar dessa, ela leva a coroa. Eu sei o que eu tenho que fazer.`,
      pior: `Eu vou olhar quem entregou menos. Hoje foi a ${eu(x)}.`,
      protege: `A ${eu(o)} fica. Não interessa o que aconteceu no palco.`,
      futura: `Todo mundo olha pra quem já ganhou. Eu tô olhando pra ${eu(x)}.`,
      rival: `Você acha mesmo que eu ia deixar a ${eu(x)} passar?`,
      quebra: `A ${eu(x)} é minha aliada… mas aliança não vai pra final comigo.`,
      conv: `Pensa comigo: com a ${eu(x)} fora, quem sobra pra me enfrentar?`,
      camarim: "Todo mundo veio falar comigo. Agora eu nem sei mais o que eu acho.",
    },
    R2 = { forte: "Ousado. Elas vão te odiar.", pior: "Justo. Ninguém vai poder reclamar.", protege: "Todo mundo vai chamar de panelinha.", futura: "Frio. Mas faz sentido.", rival: "Isso vai virar guerra.", quebra: "Cuidado. Traição tem preço aqui.", conv: "Não entendi. E acho que é esse o plano.", camarim: "Então decide com a cabeça, não com os ouvidos." };
  const ouviu = cf === S.me || Math.random() < 0.5;
  if (ouviu) J.vi = 1;
  return {
    a: w,
    b2: cf,
    priv: cf === S.me ? 0 : 1,
    ln: [[w, T[m]], [cf, R2[m]]],
    ic: ES_D[J.d].ic,
    feed: `${cvN(w)} pensa alto com ${eu(cf)}: ${ES_M[m].n.replace(/^tirou/, "vai tirar").replace(/^protegeu/, "vai proteger").replace(/^traiu/, "pode trair").replace(/^jogou/, "vai jogar").replace(/^decidiu/, "vai decidir")}.${ouviu ? ` Agora você sabe: ela joga como ${esTag(J.d)}.` : ""}`,
    feedP: `${cvN(w)} cochicha com ${cvN(cf)}. Dá para ver que ela já fez as contas.`,
    em: { [w]: ES_D[J.d].ic },
  };
}

// ---------- Werk Room: a última decisão é discutida ----------
{
  const f0 = fala;
  fala = window.fala = function (i) {
    try {
      const rx = S && S.as && S.pol && S.pol.rx;
      // a lembrança pessoal com você (camarim20) vem antes do comentário geral
      const pes = S && S.pol && S.pol.mem.some((x) => x.ep >= S.ep - 3 && ((x.a === S.me && x.b === i) || (x.a === i && x.b === S.me)));
      if (rx && rx.m && !pes && i !== S.me && rx.w !== i && S.ep - rx.ep <= 1 && Math.random() < 0.3) {
        const w = rx.w,
          W = w === S.me ? nm1(S.me) : cvN(w),
          X = cvN(rx.x),
          me = w === S.me,
          L = {
            forte: me ? [`Você tirou a ${X}, ${W}. Eu tô de olho em você agora.`, "Depois da sua escolha, eu durmo com um olho aberto."] : [`A ${W} tirou a ${X}. Quem é a próxima forte da lista?`, "Se a mais forte caiu, ninguém mais está segura."],
            pior: [`A saída da ${X} foi justa. Doeu, mas foi.`, "Pelo menos aquela decisão teve lógica."],
            protege: [`Salvar a amiga em vez da melhor… isso tem nome, ${me ? W : "né"}.`, "Panelinha ganha episódio. Não sei se ganha coroa."],
            futura: [`Tirar a ${X} antes dela crescer? Isso é jogar xadrez.`, "Eu não teria visto aquilo. Tô com medo de quem viu."],
            rival: ["Aquilo foi briga pessoal com batom na mão.", `A ${X} saiu por rixa, não por desempenho.`],
            quebra: [me ? `Aliança com você, ${W}? Não, obrigada.` : `Se a ${W} traiu a aliada, eu nem quero ser aliada dela.`, "Depois daquela traição, ninguém confia em ninguém."],
            conv: [`Até agora eu não entendi por que a ${X}.`, "Aquela escolha tinha um plano. Eu só não sei qual."],
            camarim: ["Quem foi que encheu a cabeça dela nos Bastidores?", "Aquela escolha foi feita no sofá."],
          }[rx.m];
        if (L) return cvP(L);
      }
    } catch (e) {}
    return f0.apply(this, arguments);
  };
}

// ---------- confessionário: o assunto do batom vira o motivo da sua jogada ----------
const ES_CF = {
  forte: { hum: ["Tirar a {n} foi a coisa mais difícil que eu já fiz. Ela merecia a final. Eu também."], sha: ["A {n} era a favorita. Era. Agora a favorita sou eu."], emo: ["Eu tirei a melhor de nós. E eu sei que muita gente vai me odiar por isso."], est: ["Quem quer a coroa tira a maior ameaça na primeira chance. A {n} era a maior."], sin: ["Foi uma jogada. Eu não vou fingir que foi o desempenho dela, porque não foi."] },
  pior: { hum: ["A semana decidiu por mim. A {n} vai voltar mais forte, eu tenho certeza."], sha: ["Eu só li o placar. Se a {n} quer culpar alguém, culpa a passarela dela."], emo: ["Mesmo sendo justo, escrever o nome da {n} doeu."], est: ["Escolher pela semana me deixa limpa. Ninguém pode me acusar de nada."], sin: ["A {n} foi a pior hoje. Simples assim, e eu durmo em paz."] },
  protege: { hum: ["Eu sei que a {n} foi melhor. Mas eu não abandono quem anda comigo."], sha: ["Panelinha? Pode chamar. A minha panelinha está inteira, a da {n} não."], emo: ["Eu escolhi o coração. Se isso me custar a coroa, pelo menos eu não me traí."], est: ["Aliada viva vale mais que um elogio dos jurados. A {n} entendeu tarde."], sin: ["A {n} merecia ficar mais que a minha amiga. E mesmo assim eu salvei a minha amiga."] },
  futura: { hum: ["A {n} ia crescer muito. Ela ainda vai, só que lá fora."], sha: ["A {n} tava aquecendo. Eu desliguei o forno."], emo: ["Ninguém vai entender agora. Eu vi a {n} subindo e fiquei com medo."], est: ["Não se espera a ameaça ficar grande. A {n} ia ficar."], sin: ["Hoje a {n} não era a mais forte. Daqui a três semanas ia ser. Por isso eu tirei."] },
  rival: { hum: ["Talvez eu tenha deixado a rixa falar alto. Mas a {n} também não facilitou."], sha: ["A {n} passou a temporada me provocando. Hoje ela recebeu a resposta."], emo: ["Foi um alívio. E eu me sinto um pouco culpada pelo alívio."], est: ["Rival na final é risco. Eu tirei o risco."], sin: ["Foi pessoal. Eu não vou mentir pra câmera."] },
  quebra: { hum: ["Eu traí a {n}. Vou ter que conviver com isso, e com o olhar das outras."], sha: ["Aliança é contrato com prazo. O da {n} venceu hoje."], emo: ["Eu prometi andar com a {n} até o fim. E fui eu quem acabou com isso."], est: ["Com a {n} do meu lado na final, eu perdia. Então ela não chega na final."], sin: ["Traí, sim. Foi a jogada certa e a coisa mais feia que eu já fiz aqui."] },
  conv: { hum: ["A {n} não fez nada de errado. Foi só o caminho que eu precisava abrir."], sha: ["Ninguém entendeu. Que bom. A {n} também não."], emo: ["Eu ainda não sei se fiz certo. A {n} não era a vilã."], est: ["Com a {n} fora, a minha especialidade fica sem concorrente. Simples."], sin: ["Não foi pela semana nem por rixa. Foi pela minha posição no jogo."] },
};
ES_CF.camarim = ES_CF.conv;
Object.keys(ES_CF).forEach((m) => (CF17["es42" + m] = ES_CF[m]));
{
  const cs0 = confSubj;
  confSubj = window.confSubj = function () {
    const L = cs0.apply(this, arguments);
    try {
      const rx = S.as && S.pol && S.pol.rx;
      if (!rx || rx.ep !== S.ep || rx.w !== S.me || !rx.m) return L;
      const s = L.find((z) => /^lgw/.test(z.bk || ""));
      if (s) {
        s.bk = "es42" + rx.m;
        s.t = `Sobre a minha jogada: ${ES_M[rx.m].n.replace(/^tirou /, "tirar ").replace(/^protegeu /, "proteger ").replace(/^traiu /, "trair ").replace(/^jogou /, "jogar ").replace(/^decidiu /, "decidir ")}`;
        s.ic = ES_M[rx.m].ic;
        s.tons = Object.keys(ES_CF[rx.m]);
      }
    } catch (e) {
      console.error("[estrategia] confessionário", e);
    }
    return L;
  };
}

// console: esTest() mostra o estilo e a leitura de cada vencedora sobre as duas em risco
function esTest() {
  if (!S || !S.pol) return "sem temporada";
  const B = (S.bt || []).filter((i) => S.qs.includes(i));
  return S.qs.map((i) => `${cvN(i)}: ${esTag(esD(i))}${B.length == 2 && !B.includes(i) ? " → " + B.map((x) => `${cvN(x)} ${esPesa(i, B)[x].s.toFixed(0)}`).join(" / ") : ""}`).join("\n");
}

// =====================================================================
// 2ª parte · perguntar, painel próprio, lip sync equilibrado
// =====================================================================
// o que ela responde quando perguntam como ela decide (verdade)
const ES_EU = { justa: "Eu olho a semana. Só a semana.", assassina: "Eu tiro quem pode me tirar a coroa.", leal: "Eu cuido das minhas. Sempre.", visionaria: "Eu penso três episódios na frente.", vingativa: "Eu tenho memória boa. Muito boa.", oportunista: "Depende. O que você tem pra mim?", calculista: "Eu escolho o que me deixa mais perto da final." };
// o mesmo, contado por outra queen
const ES_ELA = { justa: "Ela olha a semana. Só a semana.", assassina: "Ela tira quem pode tirar a coroa dela.", leal: "Ela cuida das dela. Sempre.", visionaria: "Ela pensa três episódios na frente.", vingativa: "Ela não esquece nada. Nada.", oportunista: "Ela vai pra onde o vento soprar.", calculista: "Ela faz conta de tudo. Tudo." };
// quem mente sobre o próprio jogo (e com que chance, se não for sua amiga)
const ES_MENTE = { oportunista: 0.7, calculista: 0.6, vingativa: 0.35, assassina: 0.3, visionaria: 0.3, justa: 0, leal: 0 };
// ela responde sobre o próprio estilo: verdade, ou um blefe (vira J.dis, "o que ela disse")
function esResponde(i) {
  const J = esJ(i),
    r = S.rel[i] == null ? 500 : S.rel[i],
    mente = r < 600 && Math.random() < (ES_MENTE[J.d] || 0) * (r < 350 ? 1 : 0.6);
  if (!mente) {
    J.vi = 1;
    delete J.dis;
    return { d: J.d, t: ES_EU[J.d], blefe: 0 };
  }
  const f = cvP(["justa", "leal"].filter((k) => k != J.d));
  J.dis = { d: f, ep: S.ep, por: i };
  return { d: f, t: ES_EU[f], blefe: 1 };
}
// uma queen conta como OUTRA joga (fofoca: às vezes erra)
function esFofoca(i) {
  const o = S.qs.filter((x) => x !== i && x !== S.me && !esJ(x).vi);
  if (!o.length) return null;
  const x = cvP(o),
    J = esJ(x),
    certo = Math.random() < 0.75,
    d = certo ? J.d : cvP(Object.keys(ES_D).filter((k) => k != J.d));
  if (certo && Math.random() < 0.5) (J.vi = 1), delete J.dis;
  else J.dis = { d, ep: S.ep, por: i };
  return { x, d };
}

// (as perguntas de jogo na Werk Room e no Untucked passaram para memoria45.js: um só assunto, "♟️ Falar do jogo", que leva em conta a memória e a confiança)

// (o painel da antiga aba ♟️ Jogo saiu: o estilo de cada queen aparece em 👥 Amizades, por memoria45.js)

// (o Lip Sync pelo Legado equilibrado passou para lip44.js, que vale para todas as dublagens)
