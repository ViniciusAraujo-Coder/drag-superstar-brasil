// =====================================================================
// 🧠 MEMÓRIA 45 · as queens lembram do que aconteceu com você (e as conversas consultam isso)
// =====================================================================
// Antes, cada sistema guardava um pedaço (S.rel, cvMem, S.u16f…) e cada conversa era gerada do zero: uma queen
// ficava chateada por você não seguir o pedido dela e, no Untucked, concordava com a sua decisão.
// Agora existe UMA memória por queen (S.pol.m45), com o fato, a intensidade e o que ela fez com isso:
//   aberta     acabou de acontecer: ela está magoada (ou grata)
//   ressentida continua magoada e diz isso          fingindo   diz que está tudo bem, mas solta indiretas
//   entendeu   pensou melhor e explica por quê        vinganca   guarda para usar depois (pesa no batom dela)
//   espalhou   contou para as amigas (elas esfriam com você)
//   reconciliada / respeito  depois que vocês conversaram       superou  o tempo apagou
// A virada acontece na troca de episódio, pela personalidade dela, pela amizade e pelo contexto (uma escolha
// sem saída é mais fácil de entender que uma traição). Você pode conversar sobre o assunto (Werk Room e Untucked).
// Quem consulta: Werk Room (falas e menu), Untucked (cumprimento, assuntos, opinião sobre o batom),
// painel de Amizades e a decisão do batom (estrategia42: esSoc).
// Também aqui: o menu de conversa organizado (memória → hoje → jogo) e as perguntas de jogo por formato.

const M45K = {
  ped: { ic: "📣", t: (x) => `você não fez o que ela pediu sobre ${x}`, n: -1 },
  pacto: { ic: "💄", t: (x) => `você quebrou o pacto de tirar ${x}`, n: -1 },
  recusa: { ic: "🙅", t: (x) => `você recusou o pacto contra ${x}`, n: -1 },
  quebra: { ic: "🤞", t: () => "você quebrou uma promessa", n: -1 },
  amiga: { ic: "🕯️", t: (x) => `você tirou ${x}, amiga dela`, n: -1 },
  lado: { ic: "🔥", t: (x) => `você ficou do lado de ${x} no barraco`, n: -1 },
  rompeu: { ic: "✂️", t: () => "você rompeu a aliança de vocês", n: -1 },
  shade: { ic: "💅", t: () => "você deu shade nela", n: -1 },
  barraco: { ic: "💢", t: () => "você armou um barraco com ela", n: -1 },
  sabot: { ic: "🧨", t: () => "ela pegou você sabotando", n: -1 },
  cumpriu: { ic: "🤝", t: (x) => `você cumpriu o que ela pediu sobre ${x}`, n: 1 },
  salvou: { ic: "🛟", t: () => "você a salvou no batom", n: 1 },
  ladoB: { ic: "💖", t: () => "você ficou do lado dela no barraco", n: 1 },
};
const M45E = { ressentida: "😤 ressentida", fingindo: "🙂 diz que está tudo bem", entendeu: "🤔 entendeu os seus motivos", vinganca: "🧊 guardando para depois", espalhou: "🗣️ comentou com as outras", reconciliada: "🫶 fizeram as pazes", respeito: "🫡 respeita a sua decisão", aberta: "😠 magoada", grata: "💗 grata", superou: "😌 superou" };
const m45L = () => {
  const p = cvS();
  return (p.m45 = p.m45 || []);
};
const m45N = (i) => (i == null ? "" : i === S.me ? "você" : cvN(i));
// registra um fato (um por queen e tipo por episódio; se repetir, soma intensidade)
function m45Add(i, k, x, int, ex) {
  if (i == null || i === S.me || !Q[i] || !M45K[k]) return null;
  const L = m45L(),
    j = L.find((m) => m.i === i && m.k === k && m.ep === S.ep && m.x === x);
  if (j) return ((j.int = Math.min(100, j.int + int)), j);
  const m = Object.assign({ id: L.length + 1, ep: S.ep, i, k, x: x == null ? null : x, int: Math.min(100, Math.round(int)), st: M45K[k].n > 0 ? "grata" : "aberta", h: [] }, ex || {});
  L.push(m);
  if (L.length > 80) L.splice(0, L.length - 80);
  return m;
}
// o que ela sente agora por você: a lembrança mais forte e ainda viva
function m45Tom(i) {
  return m45L()
    .filter((m) => m.i === i && m.int > 0 && !/superou|reconciliada/.test(m.st) && S.ep - m.ep <= 5)
    .sort((a, b) => (M45K[a.k].n - M45K[b.k].n) * 100 + (b.int - a.int) + (b.ep - a.ep) * 3)[0];
}
const m45Neg = (m) => m && M45K[m.k].n < 0 && !/entendeu|respeito/.test(m.st);
const m45Ep = (m) => `ep. ${m.ep + 1}`;
const m45Txt = (m) => M45K[m.k].t(m45N(m.x));

// ---------- 1 · de onde vêm as lembranças ----------
{
  // pacto do batom (S.pp): prometer, recusar
  const pp0 = pp;
  pp = window.pp = function (k) {
    const v = S.pp ? S.pp.slice() : null,
      r = pp0.apply(this, arguments);
    try {
      if (v) {
        if (k) (cvS().pac45 = cvS().pac45 || []).push({ ep: S.ep, q: v[0], x: v[1], ate: S.ep + 3 });
        else m45Add(v[0], "recusa", v[1], 20);
      }
    } catch (e) {}
    return r;
  };
  // barraco: escolher um lado
  const dr0 = dr;
  dr = window.dr = function (k) {
    const v = S.dr ? S.dr.slice() : null,
      r = dr0.apply(this, arguments);
    try {
      if (v && k < 2) {
        m45Add(v[1 - k], "lado", v[k], 35);
        m45Add(v[k], "ladoB", v[1 - k], 25);
      }
    } catch (e) {}
    return r;
  };
  // romper aliança
  const dl0 = dl;
  dl = window.dl = function (k, i) {
    const pl = k == "pl" && S.pact ? S.pact.slice() : null,
      r = dl0.apply(this, arguments);
    try {
      if (k == "al") m45Add(+i, "rompeu", null, 60);
      if (pl) m45Add(pl[0], "pacto", pl[1], 45);
    } catch (e) {}
    return r;
  };
  // shade, barraco, sabotagem descoberta
  const act0 = act;
  act = window.act = function (k, i) {
    const n0 = S && S.log ? S.log.length : 0,
      r = act0.apply(this, arguments);
    try {
      if (k == "xin") m45Add(i, "shade", null, 25);
      else if (k == "brx") m45Add(i, "barraco", null, 30);
      // a sabotagem só vira memória quando ela viu (core.js: "EU VI O QUE VOCÊ FEZ!")
      else if (/^sb/.test(k) && S.log.slice(n0).some((l) => l[0] === i && /EU VI O QUE VOCÊ FEZ/.test(l[1]))) m45Add(i, "sabot", null, 70);
    } catch (e) {}
    return r;
  };
}
// o batom: pedidos atendidos ou ignorados, pacto, promessas, a amiga que saiu, quem você salvou
{
  const co0 = cvOut;
  cvOut = window.cvOut = function (w, x) {
    let pre = null;
    try {
      if (S && S.as && w === S.me && x != null) {
        const c = cvS().cv,
          bt = (S.bt || []).filter((i) => S.qs.includes(i)),
          o = bt.find((i) => i !== x);
        pre = {
          bt,
          o,
          ped: ((c && c.ped44) || []).filter((z) => z.w === S.me && bt.includes(z.x)),
          pac: (cvS().pac45 || []).filter((z) => z.ate >= S.ep && bt.includes(z.x) && !z.fim),
          am: S.qs.filter((f) => f !== x && f !== S.me && (cvAff(f, x) > 35 || cvAl(f, x))),
        };
      }
    } catch (e) {}
    const r = co0.apply(this, arguments);
    // a outra ponta: quem guardou mágoa de você usa o batom e diz por quê (você ou uma aliada sua)
    try {
      if (S && S.as && w !== S.me && x != null && S.pol) {
        const m = m45L().filter((z) => z.i === w && M45K[z.k].n < 0 && /vinganca|ressentida|fingindo|espalhou|aberta/.test(z.st) && z.ep < S.ep).sort((a, b) => b.int - a.int)[0],
          ali = x !== S.me && (S.ally[x] || cvAl(S.me, x) || (S.rel[x] || 0) >= 650);
        if (m && (x === S.me || ali)) {
          const t = x === S.me ? cvP([`Lembra do ${m45Ep(m)}, ${nm1(S.me)}? Eu lembro. Todo dia.`, `Você achou que eu tinha esquecido o ${m45Ep(m)}. Eu só estava esperando.`]) : cvP([`Isso é pelo ${m45Ep(m)}, ${nm1(S.me)}. A ${cvN(x)} só estava no caminho.`, `Você tirou de mim no ${m45Ep(m)}. Hoje eu tirei de você.`]);
          lg(w, t);
          const rx = cvS().rx;
          if (rx) rx.cq = [`🧊 ${cvN(w)} usou o batom pelo ${m45Ep(m)}: “${t}”`].concat(rx.cq || []);
          m45Muda(m, "superou", "cobrou no batom");
          m.int = 0;
        }
      }
    } catch (e) {}
    if (pre) {
      try {
        const cx = typeof esCtxF == "function" ? esCtxF(S.me, x) : { f: 1 },
          ali = (s) => !!cvAl(S.me, s) || S.ally[s];
        pre.ped.forEach((z) => {
          if (!cvIn(z.s) || z.s === x) return;
          const ok = z.contra ? x === z.x : x !== z.x;
          if (ok) m45Add(z.s, "cumpriu", z.x, 20);
          else m45Add(z.s, "ped", z.x, ali(z.s) ? 55 : 35, { contra: z.contra });
        });
        pre.pac.forEach((z) => {
          z.fim = 1;
          if (!cvIn(z.q)) return;
          if (x === z.x) m45Add(z.q, "cumpriu", z.x, 35);
          else m45Add(z.q, "pacto", z.x, 70);
        });
        cvS()
          .mem.filter((e) => e.k == "quebra" && e.a === S.me && e.ep === S.ep && cvIn(e.b))
          .forEach((e) => m45Add(e.b, "quebra", null, 60));
        pre.am.filter(cvIn).forEach((f) => m45Add(f, "amiga", x, Math.round(40 * (cx.f || 1)), { cx: cx.k }));
        if (pre.o != null && cvIn(pre.o) && pre.o !== S.me) m45Add(pre.o, "salvou", null, 30);
      } catch (e) {
        console.error("[memoria45] batom", e);
      }
    }
    return r;
  };
}

// ---------- 2 · o que cada uma faz com a lembrança (na troca de episódio) ----------
const M45P = {
  doce: { entendeu: 4, fingindo: 2, ressentida: 1 },
  dramática: { ressentida: 4, espalhou: 3, entendeu: 1 },
  raiz: { ressentida: 3, entendeu: 3, vinganca: 1 },
  festeira: { entendeu: 4, fingindo: 2, espalhou: 1 },
  vaidosa: { fingindo: 4, vinganca: 2, ressentida: 1 },
  misteriosa: { vinganca: 4, fingindo: 2, entendeu: 1 },
  debochada: { espalhou: 3, fingindo: 3, vinganca: 1 },
  caótica: { vinganca: 3, ressentida: 3, espalhou: 1 },
};
function m45Vira(m) {
  const tp = typeof psT == "function" ? psT(m.i) : "doce",
    W = Object.assign({ ressentida: 2, fingindo: 1, entendeu: 1, vinganca: 1, espalhou: 1 }, M45P[tp] || {}),
    r = S.rel[m.i] == null ? 500 : S.rel[m.i];
  // sem saída (escolha entre amigas, desempenho) ou amizade forte: mais fácil entender
  if (m.cx && /amigas|merito|desgaste/.test(m.cx)) W.entendeu += 4;
  if (r > 650) (W.entendeu += 3), (W.vinganca = Math.max(0, W.vinganca - 1));
  if (r < 300) (W.vinganca += 2), (W.espalhou += 1), (W.entendeu = Math.max(0, W.entendeu - 1));
  if (m.int >= 60) (W.vinganca += 1), (W.ressentida += 1);
  if (m.k == "recusa" || m.k == "shade") W.entendeu += 1;
  const t = Object.values(W).reduce((a, b) => a + b, 0);
  let x = Math.random() * t;
  for (const k in W) if ((x -= W[k]) <= 0) return k;
  return "ressentida";
}
function m45Muda(m, st, t) {
  m.h.push({ ep: S.ep, de: m.st, st, t: t || "" });
  m.st = st;
}
{
  const nx0 = nxt;
  nxt = window.nxt = function () {
    const ep = S && S.ep,
      r = nx0.apply(this, arguments);
    try {
      if (S && S.pol && S.ep !== ep) m45Passa();
    } catch (e) {
      console.error("[memoria45] episódio", e);
    }
    return r;
  };
}
function m45Passa() {
  m45L().forEach((m) => {
    if (!cvIn(m.i) && m.i !== S.me) return;
    if (m.st == "aberta" && m.ep < S.ep) {
      const st = m45Vira(m);
      m45Muda(m, st);
      if (st == "espalhou") {
        // conta para as amigas: elas esfriam com você
        const am = S.qs.filter((f) => f !== m.i && f !== S.me && typeof qlQv == "function" && qlQv(m.i, f) > 30).slice(0, 2);
        am.forEach((f) => (S.rel[f] = Math.max(0, (S.rel[f] || 500) - 25)));
        S.log.push([m.i, `🗣️ ${cvN(m.i)} contou para ${am.length ? am.map(cvN).join(" e ") : "o camarim"} que ${m45Txt(m)}.`]);
      } else if (st == "vinganca") {
        S.log.push([-1, `🧊 ${cvN(m.i)} ficou quieta depois do ${m45Ep(m)}. Quieta demais.`]);
      } else if (st == "entendeu") {
        m.int = Math.round(m.int * 0.3);
        S.rel[m.i] = Math.min(1000, (S.rel[m.i] || 500) + 20);
      }
    } else if (/ressentida|fingindo|espalhou/.test(m.st)) m.int = Math.max(0, m.int - 12);
    else if (m.st == "vinganca") m.int = Math.max(0, m.int - 5);
    else if (m.st == "grata") m.int = Math.max(0, m.int - 8);
    if (m.int <= 0 && !/superou|reconciliada|respeito/.test(m.st)) m45Muda(m, "superou");
  });
}

// a decisão do batom dela sobre você leva a lembrança em conta (score menor = mais perto de sair)
const M45S = { vinganca: -0.3, ressentida: -0.15, espalhou: -0.12, fingindo: -0.08, aberta: -0.15, grata: 0.18, respeito: 0.03 };
function m45Peso(w, x) {
  if (x !== S.me || !S.pol) return 0;
  return m45L()
    .filter((m) => m.i === w && m.int > 0 && S.ep - m.ep <= 6)
    .reduce((t, m) => t + (M45S[m.st] || 0) * m.int, 0);
}
if (typeof esSoc == "function") {
  const so0 = esSoc;
  esSoc = window.esSoc = function (w, x) {
    const r = so0.apply(this, arguments);
    try {
      const d = m45Peso(w, x);
      if (d) {
        r.s += d;
        if (d < -6) r.r = (r.r || []).concat(["ela não esqueceu o que você fez"]);
      }
    } catch (e) {}
    return r;
  };
}

// ---------- 3 · como ela fala com você ----------
function m45Fala(m) {
  const x = m45N(m.x),
    e = m45Ep(m),
    eu = nm1(S.me),
    L = {
      aberta: [`Eu ainda tô processando o que você fez, ${eu}.`, `Agora não, ${eu}. Sério.`],
      ressentida: [`Eu não esqueci o ${e}, ${eu}. Só pra você saber.`, `Engraçado você vir falar comigo depois do ${e}.`],
      fingindo: [`Oi, querida! Tá tudo ótimo. Óóótimo.`, `Imagina, já passou. Igual a confiança que eu tinha em você.`],
      entendeu: [`Sobre o ${e}… pensei melhor. Eu entendo por que você fez aquilo.`, `Fiquei brava no ${e}. Depois eu vi que você não tinha muita saída.`],
      vinganca: [`Oi.`, `Tudo bem, ${eu}. Tudo no seu tempo. No meu também.`],
      espalhou: [`Todo mundo já sabe o que aconteceu no ${e}. Não fui eu que inventei.`, `As meninas perguntaram. Eu contei. Algum problema?`],
      respeito: [`Você bancou a sua escolha no ${e}. Não gostei, mas respeito.`],
      grata: [`Eu não esqueço o que você fez por mim no ${e}.`, `Te devo uma, ${eu}. Das grandes.`],
    }[m.st];
  return L ? cvP(L) : null;
}
// Werk Room: as falas dela levam a lembrança em conta
{
  const f0 = fala;
  fala = window.fala = function (i) {
    try {
      const m = S && S.pol && m45Tom(i);
      if (m && Math.random() < (M45K[m.k].n < 0 ? 0.55 : 0.3)) {
        const t = m45Fala(m);
        if (t) return t;
      }
    } catch (e) {}
    return f0.apply(this, arguments);
  };
}
// conversar sobre o assunto: pedir desculpas, explicar, bancar
function m45Conversa(i, m) {
  const tp = typeof psT == "function" ? psT(i) : "doce",
    sem = m.cx && /amigas|merito|desgaste/.test(m.cx),
    duro = /vaidosa|misteriosa|caótica/.test(tp),
    ok = (b) => Math.random() < b;
  return [
    ["🙏 Pedir desculpas", "assumir que errou", () => {
      const v = ok(duro ? 0.4 : 0.8) && m.st != "vinganca";
      if (v) (m45Muda(m, "reconciliada", "você pediu desculpas"), (m.int = 0), (S.rel[i] = Math.min(1000, S.rel[i] + 60)));
      else (m.int = Math.max(0, m.int - 10)), (S.rel[i] = Math.min(1000, S.rel[i] + 10));
      return { t: v ? cvP(["Obrigada por dizer isso. De verdade.", "Tá. Aceito. Vamos recomeçar."]) : cvP(["Desculpa não desfaz o que aconteceu.", "Vou pensar. Não espera muito."]), n: v ? `🫶 Você e ${cvN(i)} fizeram as pazes.` : `${cvN(i)} ouviu, mas ainda não perdoou.` };
    }],
    ["💬 Explicar o motivo", sem ? "você não tinha muita saída" : "contar o seu lado", () => {
      const v = ok(sem ? 0.85 : 0.45);
      if (v) (m45Muda(m, "entendeu", "você explicou"), (m.int = Math.round(m.int * 0.3)), (S.rel[i] = Math.min(1000, S.rel[i] + 30)));
      else (m.int = Math.min(100, m.int + 5));
      return { t: v ? cvP(["Visto assim… faz sentido. Não gostei, mas entendo.", "Tá. Eu teria feito parecido, acho."]) : cvP(["Isso é desculpa, não motivo.", "Você ensaiou esse discurso, né?"]), n: v ? `🤔 ${cvN(i)} entendeu os seus motivos.` : `${cvN(i)} não comprou a explicação.` };
    }],
    ["😤 Bancar a decisão", "faria tudo de novo", () => {
      const v = /vaidosa|raiz|misteriosa/.test(tp) && ok(0.6);
      if (v) (m45Muda(m, "respeito", "você bancou"), (m.int = Math.round(m.int * 0.5)));
      else (m45Muda(m, m.st == "vinganca" ? "vinganca" : "ressentida", "você bancou"), (m.int = Math.min(100, m.int + 20)), (S.rel[i] = Math.max(0, S.rel[i] - 40)));
      S.fame[S.me] = Math.min(100, (S.fame[S.me] || 50) + 1);
      return { t: v ? "Pelo menos você tem coragem. Isso eu respeito." : cvP(["Então tá. Agora eu sei quem você é.", "Ótimo. Eu também faria tudo de novo. Você vai ver."]), n: v ? `🫡 ${cvN(i)} respeita quem banca as próprias escolhas.` : `${cvN(i)} saiu mais magoada.` };
    }],
  ];
}

// ---------- 4 · perguntas de jogo (por formato e pela confiança) ----------
// confiança: amizade alta fala a verdade; baixa desconversa ou mente (manipuladoras mais)
function m45Confia(i) {
  const r = S.rel[i] == null ? 500 : S.rel[i],
    tp = typeof psT == "function" ? psT(i) : "doce",
    m = m45Tom(i);
  if (m45Neg(m) && m.int > 30) return "fecha";
  if (r >= 550) return "conta";
  if (r < 300) return /debochada|misteriosa|vaidosa/.test(tp) ? "mente" : "fecha";
  return Math.random() < 0.6 ? "conta" : "fecha";
}
function m45Perguntas(i, noite) {
  const as = !!S.as,
    o = S.qs.filter((x) => x !== i && x !== S.me),
    pts = (x) => (S.pts[x] || 0) + (S.stars[x] || 0) * 6,
    nm = (x) => (x === S.me ? "você" : cvN(x)),
    resp = (fn) => () => {
      const c = m45Confia(i);
      if (c == "fecha") return { t: cvP(["Isso eu guardo pra mim.", "Pergunta pra outra.", m45Neg(m45Tom(i)) ? `Depois do ${m45Ep(m45Tom(i))}? Você quer que eu te conte o meu jogo?` : "Ainda não confio em ninguém o suficiente pra isso."]), n: `${cvN(i)} desconversou.` };
      return fn(c == "mente");
    },
    Q4 = [];
  if (as) {
    Q4.push(["💄 “Como você decide o batom?”", "o estilo de jogo dela", resp((mente) => {
      const r = typeof esResponde == "function" ? esResponde(i) : null;
      return r ? { t: r.t, n: r.blefe ? `🗣️ Ela diz que joga como ${esTag(r.d)}. Pode ser blefe.` : `♟️ ${cvN(i)} joga como ${esTag(r.d)}.` } : { t: "Depende da noite.", n: "" };
    })]);
    const rx = S.pol && S.pol.rx && S.pol.rx.ep === S.ep ? S.pol.rx : null,
      bt = (S.bt || []).filter((x) => S.qs.includes(x) || (rx && x === rx.x));
    if (noite && bt.length == 2 && typeof esPesa == "function" && !bt.includes(i))
      Q4.push(["🗳️ “Com o batom, quem você tirava hoje?”", "o voto dela, se fosse ela", resp((mente) => {
        const P2 = esPesa(i, bt),
          v = P2[bt[0]].s >= P2[bt[1]].s ? bt[0] : bt[1],
          d = mente ? bt.find((x) => x !== v) : v;
        return { t: cvP([`A ${nm(d)}. Sem pensar duas vezes.`, `Eu? Escrevia ${nm(d)}.`]), n: `🗳️ ${cvN(i)} diz que tiraria ${nm(d)}.` };
      })]);
    if (o.some((x) => !esJ(x).vi))
      Q4.push(["🔎 “E as outras, como jogam?”", "ela conta o que sabe (nem sempre certo)", resp(() => {
        const f = esFofoca(i);
        return f ? { t: `A ${cvN(f.x)}? ${ES_ELA[f.d]}`, n: `🗣️ Segundo ${cvN(i)}, ${cvN(f.x)} é ${esTag(f.d)}.` } : { t: "Todo mundo já mostrou as cartas.", n: "" };
      })]);
  } else {
    Q4.push(["📉 “Quem você acha mais fraca aqui?”", "quem ela vê no fim da fila", resp((mente) => {
      const L = o.concat(S.rel[i] < 300 ? [S.me] : []).sort((a, b) => pts(a) - pts(b)),
        d = mente ? cvP(L.slice(-2)) : L[0];
      return { t: d === S.me ? "Sinceramente? Você." : `A ${nm(d)}. Ela tá por um fio.`, n: `📉 Para ${cvN(i)}, a mais fraca é ${nm(d)}.` };
    })]);
    Q4.push(["🎯 “Quem é a maior ameaça?”", "quem ela teme", resp((mente) => {
      const L = o.concat([S.me]).sort((a, b) => pts(b) - pts(a)),
        d = mente ? cvP(L.slice(2, 5)) || L[0] : L[0];
      return { t: d === S.me ? "Você. E eu tô de olho." : `A ${nm(d)}. Ela não erra.`, n: `🎯 ${cvN(i)} vê ${nm(d)} como a maior ameaça.` };
    })]);
    Q4.push(["💋 “Quem você queria enfrentar num lip sync?”", "contra quem ela acha que ganha", resp((mente) => {
      const riv = o.find((x) => typeof qlQv == "function" && qlQv(i, x) < -35),
        fr = o.slice().sort((a, b) => ((Q[a].s || {}).lip || 60) - ((Q[b].s || {}).lip || 60))[0],
        d = mente ? cvP(o) : riv != null ? riv : fr;
      return { t: d === riv ? `A ${nm(d)}. É pessoal.` : `A ${nm(d)}. Eu dublo melhor que ela.`, n: `💋 ${cvN(i)} queria dublar contra ${nm(d)}.` };
    })]);
    const safe = noite && S.res ? o.filter((x) => S.res[x] && /SAFE/.test(S.res[x].p || "")).sort((a, b) => S.res[a].t - S.res[b].t) : [];
    if (safe.length)
      Q4.push(["⚖️ “Quem devia ter ido pro bottom hoje?”", "a opinião dela sobre os jurados", resp((mente) => {
        const d = mente ? cvP(safe) : safe[0];
        return { t: `A ${nm(d)} se salvou no carisma. Todo mundo viu.`, n: `⚖️ Para ${cvN(i)}, ${nm(d)} devia estar no bottom.` };
      })]);
  }
  return Q4;
}

// ---------- 5 · Untucked: cumprimento, assuntos organizados, opinião coerente ----------
{
  const uf0 = u16Fala;
  u16Fala = window.u16Fala = function (i) {
    try {
      const m = S.pol && m45Tom(i);
      if (m && U16.cena != 1 && u16On() && S.u16.mom > 0) {
        const L = u16Topicos(i);
        if (L.length) {
          U16.tutF && U16.tutF("fala");
          u16Cam(i);
          return u16Dlg({ i, t: m45Fala(m) || "Oi.", hu: M45K[m.k].n < 0 ? 2 : 1, op: L.concat([["Deixar para lá", "", () => (u16CamOff(), u16Fecha())]]) });
        }
      }
    } catch (e) {
      console.error("[memoria45] untucked", e);
    }
    return uf0.apply(this, arguments);
  };
}
{
  const tp0 = u16Topicos;
  u16Topicos = window.u16Topicos = function (i) {
    let L = tp0.apply(this, arguments);
    try {
      if (i === S.me || !cvIn(i)) return L;
      const D = S.u16.ditos,
        m = m45Tom(i),
        top = [],
        fim = [],
        rx = S.as && S.pol && S.pol.rx && S.pol.rx.ep === S.ep && S.pol.rx.m ? S.pol.rx : null;
      // 1 · o que ficou entre vocês (vem primeiro: é o assunto da noite para ela)
      if (m && m45Neg(m) && !/reconciliada|respeito|entendeu/.test(m.st) && !D[i + "m45"])
        top.push([`🩹 “Sobre o ${m45Ep(m)}…”`, `memória · ${M45K[m.k].ic} ${m45Txt(m)}`, () => {
          u16Usa(i, "m45");
          u16Dlg({ i, t: m45Fala(m) || "Fala.", hu: 2, op: m45Conversa(i, m).map(([t, d, f]) => [t, d, () => { const r = f(); u16Seg({ i, t: r.t, n: r.n, hu: /pazes|entendeu|respeita/.test(r.n) ? 1 : 2 }); }]) });
        }]);
      // 2 · a escolha do batom desta noite: a opinião dela leva em conta o que ela pediu e quem ela perdeu
      if (rx && rx.w !== i && !D[i + "esb"])
        fim.push([`💄 “O que você achou ${rx.w === S.me ? "da minha escolha" : "da escolha da " + nm1(rx.w)}?”`, "jogo · a opinião dela sobre o batom", () => {
          u16Usa(i, "esb");
          const mm = m45L().filter((z) => z.i === i && z.ep === S.ep && M45K[z.k].n < 0).sort((a, b) => b.int - a.int)[0],
            X = cvN(rx.x),
            t = mm && rx.w === S.me
              ? { ped: mm.contra ? `Eu te pedi pra tirar a ${m45N(mm.x)}. Você tirou a ${X}. Achei o quê?` : `Eu te pedi pela ${m45N(mm.x)}. Você ignorou.`, pacto: `A gente tinha um pacto, ${nm1(S.me)}. Você escolheu esquecer.`, quebra: "Você me prometeu uma coisa e fez outra. É isso que eu acho.", amiga: mm.cx && /amigas|merito/.test(mm.cx) ? `Eu sei que você não tinha muita saída. Mas a ${X} era minha amiga.` : `Você tirou a ${X}. Não espera que eu aplauda.` }[mm.k] || "Prefiro não comentar."
              : rx.m == "pior" || (rx.w !== S.me ? cvAff(i, rx.w) > 20 : (S.rel[i] || 0) > 550)
                ? cvP(["Foi o certo. Doeu, mas foi.", "Eu faria igual, sinceramente."])
                : esFmt(cvP(ES_Q[rx.m]), rx.w, rx.x, null);
          u16Seg({ i, hu: mm ? 2 : 1, t });
        }]);
      // 3 · falar de jogo: um só assunto, que abre as perguntas do formato
      if (!D[i + "jog"]) {
        const Q4 = m45Perguntas(i, 1);
        if (Q4.length)
          fim.push([S.as ? "♟️ Falar do jogo" : "♟️ Falar da competição", "jogo · " + (S.as ? "batom, votos, estilos" : "quem está fraca, ameaças, lip sync"), () =>
            u16Dlg({ i, t: cvP(["Lá vem você querendo saber das coisas.", "Fala baixo. O que você quer saber?", "Hum. Depende da pergunta."]), op: Q4.slice(0, 3).map(([t, d, f]) => [t, d, () => { u16Usa(i, "jog"); const r = f(); u16Seg({ i, t: r.t, n: r.n }); }]).concat([["Deixa pra lá", "", () => u16Fecha()]]) }),
          ]);
      }
      // a ordem: memória → o que aconteceu hoje (assuntos de sempre) → jogo
      L = top.concat(L.filter((z) => !/Como você decide o batom|E as outras, como jogam|O que você achou da escolha/.test(z[0])).slice(0, 6 - top.length - Math.min(2, fim.length)), fim.slice(0, 2));
    } catch (e) {
      console.error("[memoria45] assuntos", e);
    }
    return L;
  };
}

// ---------- 6 · Werk Room: falar do jogo e resolver o que ficou (no menu da queen) ----------
function m45Janela(i, tit, t, op) {
  const m = $("#m");
  if (!m) return;
  M45J.op = op;
  m.innerHTML = `<div class="pie m45-j"><div class=pie-h>${av(Q[i], 64, 0)}<div style=flex:1;min-width:0><b>${tit}</b><p>“${t}”</p></div><button class="btn sm ghost" onclick="$('#m').innerHTML=''" aria-label="fechar">✕</button></div><div class="pie-b m45-o">${op.map((o, k) => `<button class="btn sm" onclick="m45Op(${k})"><b>${o[0]}</b>${o[1] ? `<small>${o[1]}</small>` : ""}</button>`).join("")}</div></div>`;
}
const M45J = { op: null };
function m45Op(k) {
  const o = M45J.op && M45J.op[k];
  if (o) o[2]();
}
function m45Jogo(i) {
  if (!S || S.ap <= 0) return;
  const Q4 = m45Perguntas(i);
  m45Janela(i, `♟️ Falar ${S.as ? "do jogo" : "da competição"} com ${cvN(i)}`, cvP(["Fala baixo. O que você quer saber?", "Depende da pergunta."]), Q4.slice(0, 4).map(([t, d, f]) => [t, d, () => {
    S.ap--;
    S.en = Math.max(0, S.en - 5);
    const r = f();
    lg(i, r.t);
    if (r.n) lg(-1, r.n);
    $("#m").innerHTML = "";
    werk();
  }]));
}
function m45Resolve(i) {
  const m = m45Tom(i);
  if (!m || !S || S.ap <= 0) return;
  m45Janela(i, `🩹 Sobre o ${m45Ep(m)}`, m45Fala(m) || "Fala.", m45Conversa(i, m).map(([t, d, f]) => [t, d, () => {
    S.ap--;
    const r = f();
    lg(i, r.t);
    lg(-1, r.n);
    $("#m").innerHTML = "";
    werk();
  }]));
}
{
  const mn0 = menu;
  menu = window.menu = function (i, cat) {
    const r = mn0.apply(this, arguments);
    try {
      if (!S || !cvIn(i) || i === S.me) return r;
      const b = document.querySelector("#m .pie-b"),
        a = S.ap > 0,
        m = m45Tom(i);
      if (!b) return r;
      if (MCAT == "ami" && m && m45Neg(m) && !/reconciliada|respeito|entendeu/.test(m.st)) b.insertAdjacentHTML("afterbegin", `<button class="btn sm m45-b" ${a ? "" : "disabled"} onclick="m45Resolve(${i})">🩹 Falar sobre o ${m45Ep(m)}<small> · ${M45E[m.st]}</small></button>`);
      if (MCAT == "est") b.insertAdjacentHTML("beforeend", `<button class="btn sm m45-b" ${a ? "" : "disabled"} onclick="m45Jogo(${i})">♟️ Falar ${S.as ? "do jogo" : "da competição"}</button>`);
      // menos poluição: o que ainda está bloqueado (amizade, paquera…) vai para um grupo recolhido no fim
      if (a) {
        const L = [...b.querySelectorAll(":scope > .btn[disabled]")].filter((x) => x.querySelector("small"));
        if (L.length >= 2) {
          const d = document.createElement("details");
          d.className = "m45-lk";
          d.innerHTML = `<summary>🔒 Ainda bloqueadas · ${L.length}</summary>`;
          L.forEach((x) => d.appendChild(x));
          b.appendChild(d);
        }
      }
    } catch (e) {
      console.error("[memoria45] menu", e);
    }
    return r;
  };
}

// ---------- 7 · painel de Amizades: o que ela lembra (e como joga, no All Stars) ----------
if (typeof PANE == "object" && PANE.ami) {
  const pa0 = PANE.ami;
  PANE.ami = function () {
    let h = pa0.apply(this, arguments);
    try {
      const i = typeof RSEL != "undefined" ? RSEL : null;
      if (i == null || !S || !S.pol) return h;
      const L = m45L()
          .filter((m) => m.i === i && S.ep - m.ep <= 5 && m.st != "superou")
          .slice(-3)
          .reverse(),
        J = S.as && typeof esJ == "function" ? esJ(i) : null,
        jog = J ? `<p class=m45-js>♟️ <b>${J.vi ? esTag(J.d) : J.dis ? "🗣️ diz ser " + esTag(J.dis.d) : "❔ ainda não mostrou como joga"}</b>${J.vi ? ` · ${ES_D[J.d].d}` : ""}${J.h.length ? ` · último batom: tirou ${cvN(J.h[J.h.length - 1].x)} (${ES_M[J.h[J.h.length - 1].m].n})` : ""}</p>` : "",
        mem = L.length ? `<div class=m45-p><b>🧠 O que ela lembra</b>${L.map((m) => `<p>${M45K[m.k].ic} ${m45Ep(m)}: ${m45Txt(m)} · <i>${M45E[m.st]}</i></p>`).join("")}</div>` : "";
      if (jog || mem) h = h.replace("<h4>Quem ela é</h4>", `${mem}${jog}<h4>Quem ela é</h4>`);
    } catch (e) {}
    return h;
  };
}
