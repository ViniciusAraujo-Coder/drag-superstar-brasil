// =====================================================================
// 13.0 · SEMANAS QUE QUEBRAM A ROTINA: episódios especiais e a visita de quem já passou por aqui
// =====================================================================
// Duas por temporada, em semanas sorteadas e nunca vizinhas. S.t18.esp = { episódio: chave }.
// T18E[k] = { f: "c"/"a"/"ca", n, ic, de: primeiro episódio possível, abre(cb): a carta de chegada }
// A visita (S.t18.vis) usa queens reais das suas temporadas: elas voltam como jurada, mentora ou rival.
// =====================================================================
const T18E = {
  semmini: {
    f: "ca", ic: "⏩", n: "Direto para a prova", de: 1,
    abre: (cb) => t18Carta({ c: "#ff9f43", ic: "⏩", sup: "Semana especial", tt: "Hoje não tem mini", tx: ["“Cortaram a mini. O caminhão com o cenário está preso na Dutra.”"], li: [["🎬", "A porta do palco leva direto para a Maxi Challenge"], ["🚫", "Ninguém começa com vantagem"], ["🎭", "Quem ensaiou antes largou na frente"]] }, cb),
  },
  roda: {
    f: "ca", ic: "🫵", n: "Roda da verdade", de: 2,
    abre: (cb) => {
      const ot = S.qs.filter((x) => x !== S.me);
      t18Carta(
        {
          c: "#ff5f7a", ic: "🫵", sup: "Semana especial · Roda da verdade", tt: "Quem deveria sair hoje?", tx: ["Uma a uma, em voz alta, na frente de todas. Ninguém passa a vez."],
          op: ot.map((i) => [nm1(i), rl(i), () => (S.t18.roda = i), i]),
        },
        () => {
          const V = [[S.me, S.t18.roda]].concat(ot.map((x) => [x, S.qs.filter((y) => y !== x).sort((a, b) => t18Af(x, a) - (S.pts[a] || 0) / 70 + R(-0.2, 0.2) - t18Af(x, b) + (S.pts[b] || 0) / 70 - R(-0.2, 0.2))[0]])),
            n = {};
          V.forEach(([, y]) => (n[y] = (n[y] || 0) + 1));
          const top = Object.entries(n).sort((a, b) => b[1] - a[1])[0],
            alvo = +top[0],
            meu = V.filter(([x, y]) => y === S.me).map(([x]) => x);
          t18Rel(S.t18.roda, -70);
          meu.forEach((x) => t18Rel(x, -25));
          S.fame[alvo] = syCl(S.fame[alvo] + 8, 0, 100);
          if (alvo === S.me) t18Add("mo", -10);
          syChr("riv", { a: alvo, t: `Roda da verdade: ${Q[alvo].n} foi o nome mais citado` });
          t18Carta(
            {
              c: "#ff5f7a", ic: "🫵", sup: "Roda da verdade", tt: alvo === S.me ? "Foi o seu nome" : `Deu ${nm1(alvo)}`, av: [alvo],
              tx: [`${top[1]} ${top[1] == 1 ? "voto" : "votos"}. ${alvo === S.me ? "Dói. Mas o público adora quem apanha de pé." : "“Obrigada pela sinceridade. Eu anotei cada uma.”"}`],
              li: [["💔", `${nm1(S.t18.roda)} ouviu você dizer o nome dela`], ["👂", meu.length ? `Disseram o seu nome: ${meu.map(nm1).join(", ")}` : "Ninguém disse o seu nome"], ["⭐", `${alvo === S.me ? "Você ganhou" : nm1(alvo) + " ganhou"} 8 de fama`]],
            },
            cb,
          );
        },
      );
    },
  },
  familia: {
    f: "c", ic: "🚪", n: "Visita em casa", de: 2,
    abre: (cb) => {
      const L = [
        ["👵", "Sua avó", "Trouxe comida para o elenco inteiro.", () => (t18Add("en", 30), S.qs.forEach((i) => t18Rel(i, 25))), "“Você está magra. A de laranja também. Quem é a de laranja? Senta, come.”", [["⚡", "+30 de energia"], ["💗", "O elenco inteiro comeu. E gostou mais de você"]]],
        ["👩", "Sua mãe", "Vai chorar. Você também.", () => (t18Add("mo", 25), t18Add("fame", 4)), "“Eu não entendo de peruca. Mas entendo de você.”", [["💜", "+25 de moral"], ["⭐", "+4 de fama"]]],
        ["🧑‍🎤", "Sua mãe drag", "Não vai elogiar. Vai consertar.", () => (t18Add("prep", 12), t18Add("mo", -4)), "“Esse passo está errado desde a boate. Levanta. De novo.”", [["🎭", "+12 de ensaio"], ["💜", "-4 de moral"]]],
      ];
      S.qs.forEach((i) => i !== S.me && ((S.form = S.form || {})[i] = syCl((S.form[i] || 0) + R(0, 4), -10, 10)));
      let k = 0;
      t18Carta({ c: "#ff9bd0", ic: "🚪", sup: "Semana especial", tt: "Bateram na porta", tx: ["A produção trouxe alguém para cada uma. Quem entra para te ver?"], op: L.map((x, n) => [`${x[0]} ${x[1]}`, x[2], () => (k = n)]) }, () => {
        L[k][3]();
        t18Carta({ c: "#ff9bd0", ic: L[k][0], sup: "Visita", tt: L[k][1], tx: [L[k][4]], li: L[k][5] }, cb);
      });
    },
  },
  troca: {
    f: "ca", ic: "🧳", n: "Troca de malas", de: 1,
    abre: (cb) => t18Carta({ c: "#2fd4c4", ic: "🧳", sup: "Semana especial", tt: "Troca de malas", tx: ["Duas malas estão marcadas: uma é um presente, a outra é um castigo."], li: [["⚡", "Quem vencer a mini decide quem abre cada uma"], ["✨", "Mala dourada: desfile melhor"], ["🧦", "Mala do porão: desfile pior"]] }, cb),
  },
  pov: {
    f: "ca", ic: "🎥", n: "Pelos olhos dela", de: 2,
    abre: (cb) => {
      const L = S.qs.filter((x) => x !== S.me),
        i = L.sort((a, b) => Math.abs(S.rel[b] - 450) - Math.abs(S.rel[a] - 450) + R(-80, 80))[0],
        af = t18Af(i, S.me),
        ot = L.filter((x) => x !== i),
        am = ot.slice().sort((a, b) => t18Af(i, b) - t18Af(i, a))[0],
        ini = ot.slice().sort((a, b) => t18Af(i, a) - t18Af(i, b))[0],
        w = ce().w || {},
        fav = S.qs.slice().sort((a, b) => Object.keys(w).reduce((s, k) => s + (Q[b].s[k] - Q[a].s[k]) * w[k], 0))[0],
        eu = af > 0.3 ? "Se eu cair, quero que seja contra ela. Porque aí pelo menos uma de nós fica." : af < -0.25 ? "Ela sorri para mim todo dia. Todo dia eu conto os dentes." : "Eu ainda não decidi se ela é ingênua ou muito, muito boa nisso.";
      t18Carta({ c: "#ff2d55", ic: "🎥", sup: "Semana especial · O episódio é dela", tt: `Confessionário de ${nm1(i)}`, av: [i], tx: ["Hoje a câmera segue outra pessoa. Você vê o que ela não te diria."], li: [["🪞", `Sobre você: “${eu}”`], ["🤝", `“A ${nm1(am)} eu levo para a vida. A ${nm1(ini)}, eu levo até a porta.”`], ["🎯", `“Esta prova tem dona. ${fav === i ? "Eu." : fav === S.me ? "Infelizmente, a " + nm1(S.me) + "." : "É a " + nm1(fav) + "."}”`]] }, () =>
        t18Carta({ c: "#ff2d55", ic: "🎥", sup: "Fim da gravação", tt: "O que você faz com isso?", op: [[`Procurar ${nm1(i)}`, "contar que ouviu", () => t18Rel(i, af > -0.25 ? 80 : 45), i], ["Estudar a prova", "+7 de ensaio", () => t18Add("prep", 7)], [`Contar para ${nm1(ini)}`, "ela vai adorar saber", () => (t18Rel(ini, 80), t18Rel(i, -80), t18Add("fame", 3)), ini]] }, cb),
      );
    },
  },
  apagao: {
    f: "ca", ic: "🕯️", n: "Faltou luz", de: 1,
    abre: (cb) => {
      S.ap = Math.min(S.ap, 2);
      S.qs.forEach((i) => i !== S.me && ((S.form = S.form || {})[i] = R(-11, 11)));
      t18Carta({ c: "#ffd24a", ic: "🕯️", sup: "Semana especial", tt: "Faltou luz", tx: ["“O gerador pediu demissão. Vocês têm vela, espelho e fé.”"], li: [["⏳", "Só duas ações na Werk Room hoje"], ["🎲", "As outras também ensaiaram no escuro: qualquer uma pode surpreender"]] }, cb);
    },
  },
  fantasma: {
    f: "ca", ic: "👻", n: "A volta das que foram", de: 3,
    abre: (cb) => {
      const L = [...new Set(S.elo)].filter((x) => !syIn(x)).slice(-4);
      if (!L.length) return cb();
      const f = L.slice().sort((a, b) => S.rel[b] - S.rel[a])[0],
        r = L.slice().sort((a, b) => S.rel[a] - S.rel[b])[0],
        bom = S.rel[f] >= 380,
        mau = r !== f && S.rel[r] < 330;
      const li = [];
      if (bom) t18Add("prep", 8), li.push(["💗", `${nm1(f)}: “Usa o meu truque. Eu não vou precisar.” +8 de ensaio`]);
      else li.push(["😐", `${nm1(f)}: “Vim pelo lanche.”`]);
      if (mau) t18Add("mo", -6), li.push(["🗯️", `${nm1(r)}: “Está usando o meu espelho? Interessante.” -6 de moral`]);
      const pr = P(S.qs.filter((x) => x !== S.me));
      S.form = S.form || {};
      S.form[pr] = syCl((S.form[pr] || 0) + 6, -10, 10);
      li.push(["🕯️", `As outras se juntaram em volta de ${nm1(pr)}. Ela ficou mais forte para a prova`]);
      t18Carta({ c: "#c9b8ff", ic: "👻", sup: "Semana especial", tt: "A volta das que foram", av: L, tx: ["As eliminadas passaram a tarde na Werk Room. Só visita. Mas visita fala."], li }, cb);
    },
  },
};
function t18Especiais(M, prim) {
  const T = S.t18,
    as = !!S.as,
    us = M.s.flatMap((x) => x.esp || []),
    L = t18Livre(Object.keys(T18E).filter((k) => T18E[k].f.includes(as ? "a" : "c")), us, 4).sort(() => Math.random() - 0.5),
    eps = P(prim ? [[3, 5], [2, 5], [2, 4]] : [[1, 3], [1, 4], [2, 4], [2, 5], [3, 5], [3, 6], [2, 6]]);
  eps.forEach((ep) => {
    const k = L.find((x) => T18E[x].de <= ep && !Object.values(T.esp).includes(x));
    if (k) T.esp[ep] = k;
  });
  // a visita: quem já competiu com você e não está neste elenco
  let G = {};
  try {
    G = hofQ();
  } catch (e) {}
  const dentro = new Set(Q.map((q) => q.uid)),
    R0 = (() => {
      try {
        return relM();
      } catch (e) {
        return {};
      }
    })(),
    um = Q[S.me].uid,
    C = Object.values(G).filter((g) => !dentro.has(g.k) && g.last && g.last.s && g.last.o),
    // você é lembrada por esta queen e por todas as que já jogou: vale a relação mais marcante
    laco = (g) =>
      [um, ...new Set(M.s.map((x) => x.uid))]
        .filter((u) => u && u !== g.k)
        .map((u) => ({ u, e: R0[rpk(u, uidOf(g.last))] }))
        .filter((x) => x.e && x.e.r != null)
        .sort((a, b) => (b.u === um) - (a.u === um) || Math.abs(b.e.r - 450) - Math.abs(a.e.r - 450))[0],
    peso = (g) => {
      const e = (laco(g) || {}).e;
      return (g.crowns ? 2 : 0) + (e && e.r != null ? 2 + Math.abs(e.r - 450) / 150 : 0) + R(0, 2);
    },
    livres = [1, 2, 3, 4, 5].filter((e) => !T.esp[e] && e >= T.de + 1);
  if (!C.length || !livres.length) return;
  const g = C.sort((a, b) => peso(b) - peso(a))[0],
    q = g.last,
    lc = laco(g),
    e = lc && lc.e,
    vc = lc && lc.u !== um && G[lc.u] ? G[lc.u].last.n.split(" ")[0] : null,
    r = e && e.r != null ? e.r : null,
    k = Object.keys(q.s).sort((a, b) => q.s[b] - q.s[a])[0];
  T.vis = { ep: P(livres), vc, vu: lc ? lc.u : null, n: q.n, o: q.o, s: q.s, k, r, sn: r != null && e.s ? e.s[0] : null, pos: posShort(q), tp: r != null && (e.riv || r < 220) ? "rival" : r != null && r > 620 ? "mentora" : P(["jurada", "jurada", "mentora"]) };
}
const t18EspAbre = (cb) => {
  const e = T18E[S.t18.esp[S.ep]];
  return e ? e.abre(cb) : cb();
};

// ---------- quem já passou por aqui ----------
function t18Visita(cb) {
  const v = S.t18.vis,
    nm = v.n.split(" ")[0],
    q = { n: v.n, o: v.o, id: 930 },
    conhece = v.r != null,
    c = "#ffd24a";
  if (v.tp == "jurada") {
    t18Jurada();
    return t18Carta({ c, ic: "⚖️", sup: "De volta ao programa", tt: `${v.n} julga hoje`, av: [q], tx: [`${v.pos} na temporada dela. ${v.vc ? `“Eu competi com a ${v.vc}. Você me lembra ela. Vamos ver se isso é bom.”` : conhece ? `“Eu te conheço, ${nm1(S.me)}. Isso não vai ajudar.”` : "“Eu já estive aí. Eu sei exatamente quando vocês estão fingindo.”"}`], li: [["👀", `Ela repara em <b>${L[v.k].toLowerCase()}</b> mais do que em qualquer coisa`]] }, cb);
  }
  if (v.tp == "mentora")
    return t18Carta(
      {
        c, ic: "🫖", sup: "De volta ao programa", tt: `${v.n} veio ver vocês`, av: [q], tx: [v.vc ? `“Você tem o mesmo jeito da ${v.vc}. Ela me ajudou muito. Agora eu ajudo você.”` : conhece ? `“${nm1(S.me)}! Você ainda deve um café, mas eu trouxe um conselho.”` : `“${v.pos}. Aprendi muito. Principalmente o que não fazer.”`],
        op: [["🎭 “Me ensina o seu truque.”", `ela é forte em ${L[v.k].toLowerCase()} · +9 de ensaio`, () => t18Add("prep", 9)], ["💜 “Como você aguentou?”", "+14 de moral, +10 de energia", () => (t18Add("mo", 14), t18Add("en", 10))], ["👂 “Quem ela não engana?”", "ela lê a sala por você", () => {
          const x = S.qs.filter((i) => i !== S.me).sort((a, b) => S.rel[a] - S.rel[b])[0];
          setTimeout(() => lg(-1, `👂 ${nm} avisou: cuidado com ${nm1(x)}.`), 600);
          S.guard = 1;
        }]],
      },
      cb,
    );
  t18Carta(
    {
      c: "#ff5f7a", ic: "⚔️", sup: "De volta ao programa", tt: `${v.n} não esqueceu`, av: [q], tx: [v.vc ? `“Você anda igualzinho à ${v.vc}. Eu não suportava a ${v.vc}.”` : `“Vim assistir. Eu queria estar na primeira fila quando você caísse, ${nm1(S.me)}.”`],
      op: [["Responder à altura", "+6 de fama, -6 de moral", () => (t18Add("fame", 6), t18Add("mo", -6))], [v.vc ? `“Eu não sou a ${v.vc}.”` : "“Eu fui horrível com você.”", "+12 de moral", () => (t18Add("mo", 12), t18Paz(v))], ["Sair para ensaiar", "+6 de ensaio", () => t18Add("prep", 6)]],
    },
    cb,
  );
}
// a reconciliação fica guardada para as próximas temporadas
function t18Paz(v) {
  try {
    const m = relM(),
      g = Object.values(hofQ()).find((x) => x.last.n === v.n),
      k = g && rpk(v.vu || uidOf(Q[S.me]), uidOf(g.last));
    if (k && m[k]) (m[k].r = Math.max(420, m[k].r)), (m[k].riv = false), relSave(m);
  } catch (e) {}
}
// a ex-participante senta na cadeira da convidada (show6.js); o gosto dela pesa como o de qualquer convidada
function t18Jurada() {
  const v = S.t18 && S.t18.vis;
  if (!v || v.tp != "jurada" || v.ep !== S.ep || typeof SHW_G == "undefined") return;
  let g = SHW_G.find((x) => x.ex);
  if (!g) SHW_G.push((g = { ex: 1 }));
  const at = L[v.k].toLowerCase();
  Object.assign(g, {
    n: v.n, a: "já esteve aí", e: "👠", h: 320, k: v.k, o: v.o, look: {}, p: `${v.pos} na temporada dela. Agora, do outro lado da mesa.`, hi: "Desta cadeira dá para ver TUDO. Eu não fazia ideia.",
    ct: ["Eu já caí nessa!", "Na minha época isso dava bottom.", "Ai, que saudade. Que alívio."],
    good: ["{n}, eu teria medo de competir com você.", "{n}, eu quis descer aí e dublar junto.", "{n}, isso eu nunca consegui fazer. Que raiva boa."],
    mid: ["{n}, eu já fiz esse “bom o bastante”. Não foi o bastante.", "{n}, você se escondeu. Eu sei porque eu me escondia igual."],
    bad: ["{n}, eu conheço essa cara. É a cara de quem vai dublar.", "{n}, eu saí por muito menos."],
    like: `E ${at}? Eu entendo do assunto. Impecável.`, hate: `Em ${at} eu não perdoo. Nem a mim eu perdoei.`,
  });
  const gi = SHW_G.indexOf(g);
  S.gUsed = S.gUsed || [];
  if (!S.gUsed.includes(gi)) S.gUsed.push(gi);
  S.gst = { ep: S.ep, gi, seat: S.gst && S.gst.ep === S.ep ? S.gst.seat : 1 + ((S.ep + (S.sn || 0)) % 3) };
}

// ---------- a semana sem mini ----------
function t18SemMini() {
  if (S.t18.esp[S.ep] != "semmini" || d16Fase() > 1 || S.fn) return 0;
  if (d16Sala()) d16Sai();
  d16Vai(1);
  S.ph = "show";
  S.mw = -1;
  maxi();
  return 1;
}
// ---------- as malas: decididas entre a mini e a prova ----------
function t18PreMaxi(f) {
  if (S.t18.esp[S.ep] != "troca" || S.t18.mala === S.ep || S.mw < 0) return f();
  S.t18.mala = S.ep;
  const poe = (i, d) => {
      const s = (S.sab[i] = S.sab[i] || { m: 0, r: 0 });
      s.r += d;
    },
    fim = (boa, ma) => {
      poe(boa, -7);
      poe(ma, 7);
      if (S.mw === S.me) t18Rel(boa, 60), t18Rel(ma, -90);
      else if (ma === S.me) t18Rel(S.mw, -60);
      else if (boa === S.me) t18Rel(S.mw, 60);
      const n = (i) => (i === S.me ? "Você" : nm1(i));
      t18Carta({ c: "#2fd4c4", ic: "🧳", sup: "Troca de malas", tt: "As malas foram abertas", av: [boa, ma], li: [["✨", `${n(boa)} abriu a dourada. Dentro: tudo o que ela precisava`], ["🧦", `${n(ma)} abriu a do porão. Dentro: uma meia, molhada`]] }, f);
    };
  if (S.mw === S.me && T18.dom) {
    let b = null;
    return t18Carta({ c: "#2fd4c4", ic: "✨", sup: "Você venceu a mini", tt: "Para quem vai a mala dourada?", op: S.qs.map((i) => [i === S.me ? "Ficar com ela" : nm1(i), i === S.me ? "ninguém vai gostar" : rl(i), () => ((b = i), i === S.me && S.qs.forEach((x) => t18Rel(x, -20))), i]) }, () => {
      let m = null;
      t18Carta({ c: "#2fd4c4", ic: "🧦", sup: "E o castigo", tt: "E a do porão?", op: S.qs.filter((i) => i !== b && i !== S.me).map((i) => [nm1(i), rl(i), () => (m = i), i]) }, () => fim(b, m));
    });
  }
  const o = S.qs.filter((x) => x !== S.mw).sort((a, b) => t18Af(S.mw, b) - t18Af(S.mw, a));
  fim(Math.random() < 0.35 ? S.mw : o[0], o[o.length - 1]);
}
{
  const gs0 = shwGuestSync;
  shwGuestSync = function () {
    try {
      if (S && S.qs && S.t18 && S.t18.cg === S.ep) t18Jurada();
    } catch (e) {}
    return gs0.apply(this, arguments);
  };
}
