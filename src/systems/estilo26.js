// 18.1: assinatura estética — cada queen tem um estilo de make que muda a construção do rosto
// (sobrancelha, olho, blush, boca), uma paleta e preferências de moda. A identidade ajuda na
// coerência, mas não garante nota: fora do tema ela vira crítica.
(function () {
  // os dois campos novos vão no FIM de OP, para não mudar a sequência dos sorteios antigos
  OP.ms = ["Assinatura de make", ["Nenhuma", "Editorial P&B", "Palhaça glam", "Boneca pop", "Glamour vintage", "Burlesca", "Avant-garde", "Soft glam", "Teatral", "Cyber", "Punk", "Gótica", "Futurista", "Cartoon", "Miss"]];
  OP.mi = ["Força da make", ["Leve", "Marcante", "Extrema"]];
  if (typeof TABS != "undefined" && TABS[1] && !TABS[1][1].includes("ms")) TABS[1][1].unshift("ms", "mi");
  if (typeof VIS != "undefined" && !VIS.includes("ms")) VIS.push("ms");
  if (typeof SYK != "undefined") SYK.estilo = ["🎨", 1];
})();

// t: temperamentos que combinam · re: persona · m: moda preferida · listas = opções de OP preferidas
const SIG26 = [
  null,
  { m: "Alta-costura minimalista", t: ["misteriosa", "vaidosa"], re: /alta-costura|editorial|moda/, ws: [7, 9, 1, 6], wc: [17, 8, 18, 14], oc: [9, 10, 11], ec: [9, 6], lc: [10, 4, 3], et: [2], cw: [4], bw: [0], ls: [2], bl: [0], ez: [0, 4], ft: [8, 7, 13, 6], op: [0, 2, 7], ac: [0, 7, 15], nk: [3, 0], er: [0, 1], gf: [0, 4], sh: [1, 3] },
  { m: "Camp", t: ["debochada", "caótica"], re: /comedi|camp|palha|improv/, ws: [15, 2, 3, 10, 14], wc: [3, 6, 11, 7, 19], oc: [0, 3, 6, 1], ec: [3, 5, 0], lc: [3, 6], et: [3], cw: [2], bw: [3], ls: [1], bl: [2], ez: [1], ft: [0, 9, 4, 14, 15], op: [6, 2, 1], ac: [7, 4, 6, 18], nk: [0], er: [3, 4], gf: [1, 0], sh: [2, 4] },
  { m: "Maximalista pop", t: ["doce", "festeira"], re: /pop|boneca|y2k/, ws: [15, 5, 14, 0, 17], wc: [0, 19, 2, 8], oc: [12, 1, 10], ec: [8, 0, 5], lc: [6, 5, 1], et: [4, 3], cw: [3], bw: [2], ls: [1], bl: [2], ez: [1], ft: [0, 10, 14, 15], op: [6, 1, 12], ac: [4, 2], nk: [2], er: [2, 1], gf: [0], sh: [2] },
  { m: "Hollywood vintage", t: ["vaidosa", "dramática"], re: /glamour|retr|vintage|diva/, ws: [12, 5, 4, 9], wc: [0, 5, 17, 8], oc: [0, 9, 8], ec: [10, 7], lc: [3, 4], et: [0, 1], cw: [1], bw: [2], ls: [2], bl: [1], ez: [4, 0], ft: [1, 13, 5, 18], op: [0, 6, 1], ac: [3, 11, 2], nk: [2], er: [1, 2], gf: [2, 0], sh: [0] },
  { m: "Burlesco", t: ["vaidosa", "festeira"], re: /cabaré|burles/, ws: [12, 0, 4], wc: [5, 17, 4, 0], oc: [0, 9, 1], ec: [7, 0], lc: [3, 4, 6], et: [4, 1], cw: [2], bw: [2], ls: [1], bl: [1], ez: [4], ft: [1, 6, 12, 5], op: [1, 5, 13], ac: [3, 9, 7], nk: [3, 1], er: [4, 2], gf: [0], sh: [0] },
  { m: "Conceitual", t: ["misteriosa", "caótica"], re: /arte|conceit|vanguard/, ws: [6, 16, 4, 7], wc: [18, 8, 13, 12], oc: [10, 11, 9, 4], ec: [4, 11, 6], lc: [11, 10, 7], et: [2, 3], cw: [4], bw: [0], ls: [2], bl: [0], ez: [2, 0], ft: [17, 8, 13, 14], op: [4, 0, 15], ac: [15, 17, 19, 0], nk: [3], er: [0], gf: [3, 0], sh: [3, 4] },
  { m: "Glamour clássico", t: ["doce", "raiz", "vaidosa"], re: /dublagem|sensual|beleza/, ws: [0, 12, 10, 1], wc: [1, 15, 16, 0], oc: [12, 13, 10, 3], ec: [2, 3], lc: [0, 5, 9], et: [0, 1], cw: [1], bw: [1], ls: [1], bl: [1], ez: [0, 3], ft: [13, 1, 0, 19], op: [0, 8, 10], ac: [0, 2, 3], nk: [1, 2], er: [1], gf: [0], sh: [0] },
  { m: "Fantasia teatral", t: ["dramática"], re: /teatr|novela|drama|ópera/, ws: [15, 2, 16, 5], wc: [5, 10, 4, 3], oc: [7, 8, 0, 3], ec: [6, 7, 9], lc: [4, 3, 7], et: [1, 2], cw: [2], bw: [3], ls: [2], bl: [2], ez: [0], ft: [8, 10, 18, 16], op: [14, 13, 1], ac: [1, 9, 19, 13], nk: [1, 3], er: [4], gf: [0], sh: [4, 3] },
  { m: "Futurismo de rua", t: ["festeira", "caótica"], re: /cyber|neon|néon|y2k|gamer/, ws: [13, 6, 17, 7], wc: [12, 3, 13, 11], oc: [9, 5, 4], ec: [4, 11, 5], lc: [11, 6, 10], et: [3], cw: [4], bw: [0], ls: [2], bl: [0], ez: [4, 2], ft: [11, 6, 3, 9], op: [15, 10, 7], ac: [15, 8], nk: [3], er: [0, 3], gf: [3, 4], sh: [3, 1] },
  { m: "Punk", t: ["debochada", "caótica", "raiz"], re: /punk|rock|rebel/, ws: [6, 7, 11, 3], wc: [3, 5, 13, 17], oc: [9, 0, 13], ec: [9, 7], lc: [10, 4, 7], et: [1], cw: [4], bw: [1], ls: [1], bl: [0], ez: [2, 5], ft: [4, 3, 9, 6], op: [3, 4, 2], ac: [17, 12, 0], nk: [3], er: [1, 4], gf: [4, 0], sh: [1] },
  { m: "Gótico", t: ["misteriosa", "dramática"], re: /gótic|terror|sombr|vamp/, ws: [0, 16, 4, 9], wc: [17, 4, 5, 10], oc: [9, 8, 7], ec: [9, 6, 1], lc: [4, 10, 7], et: [1], cw: [2], bw: [2], ls: [2], bl: [0], ez: [3, 5], ft: [8, 1, 18, 13], op: [14, 0, 3], ac: [16, 17, 7], nk: [3], er: [3], gf: [0], sh: [4, 1] },
  { m: "Futurismo", t: ["misteriosa", "vaidosa"], re: /futur|espac|cromad/, ws: [7, 16, 13, 1], wc: [18, 8, 9, 12], oc: [11, 10, 5, 6], ec: [5, 11, 4], lc: [11, 0, 1], et: [4, 3], cw: [4], bw: [0], ls: [0], bl: [0], ez: [0, 2], ft: [11, 17, 13, 2], op: [10, 15, 0], ac: [15, 19], nk: [3, 0], er: [0], gf: [3, 0], sh: [3, 1] },
  { m: "Camp de desenho", t: ["caótica", "festeira", "doce"], re: /cartoon|anime|brinc|criança/, ws: [17, 14, 15, 10], wc: [11, 13, 7, 3, 12], oc: [4, 3, 1, 5], ec: [4, 5, 0], lc: [8, 6, 3], et: [3], cw: [3], bw: [3], ls: [1], bl: [2], ez: [1], ft: [14, 9, 4, 0], op: [6, 2, 15], ac: [8, 6, 4, 18], nk: [0, 2], er: [3, 1], gf: [1, 0], sh: [2] },
  { m: "Gala de concurso", t: ["vaidosa", "festeira"], re: /miss|realeza|concurso/, ws: [15, 12, 0, 2], wc: [0, 16, 15, 8], oc: [10, 11, 1, 6], ec: [3, 10], lc: [3, 6, 1], et: [4], cw: [1], bw: [2], ls: [1], bl: [1], ez: [0], ft: [10, 5, 1, 13], op: [9, 1, 10], ac: [1, 5, 2], nk: [2, 1], er: [2, 4], gf: [0], sh: [0] },
];
// níveis de elaboração: Simples, Comercial, Conceitual, Experimental
const SIG26LV = ["Simples", "Comercial", "Conceitual", "Experimental"];
const SIG26ROSTO = ["ec", "lc", "et", "cw", "bw", "ls", "bl", "ez"],
  SIG26LOOK = ["ws", "wc", "oc", "ft", "op", "ac", "nk", "er", "gf", "sh"];
const sig26Nome = (a) => OP.ms[1][a | 0] || "";

// veste a assinatura num conjunto de opções; não mexe na anatomia (pele, rosto, nariz, íris, sardas)
function sig26Apply(o, a, lv, rnd) {
  const A = SIG26[a | 0];
  if (!A) return o;
  rnd = rnd || Math.random;
  lv = lv == null ? 1 : lv;
  const pk = (L) => L[Math.floor(Math.pow(rnd(), 1.3) * L.length) % L.length];
  SIG26ROSTO.forEach((k) => (o[k] = pk(A[k])));
  // quanto mais elaborada, mais o visual inteiro segue a assinatura
  const pl = [0.5, 0.7, 0.85, 0.95][lv] || 0.7;
  SIG26LOOK.forEach((k) => {
    if (rnd() < pl) o[k] = pk(A[k]);
  });
  // óculos tapam a make, que é a assinatura: só de vez em quando
  o.gf = rnd() < 0.12 ? pk(A.gf) : 0;
  if (lv == 0 && rnd() < 0.6) o.ac = 0;
  o.ms = a | 0;
  o.mi = [0, 1, 1, 2][lv] | 0;
  return o;
}
// quanto um look carrega a assinatura (0..1)
function sig26Match(i, o) {
  const q = Q[i],
    a = q && q.o && q.o.ms | 0,
    A = SIG26[a];
  if (!A || !o) return 0;
  const K = ["ws", "wc", "oc", "op", "ft", "ac"]; // a make sempre acompanha; conta o resto do visual
  return K.filter((k) => A[k].includes(o[k] | 0)).length / K.length;
}
const sig26Lv = (i) => {
  const q = Q[i];
  return q && q.sg ? q.sg.lv | 0 : q && q.o ? [0, 1, 3][q.o.mi | 0] | 0 : 0;
};
// escolhe a assinatura que mais combina com a personalidade (sem repetir no elenco)
function sig26Pick(q, used, rnd) {
  rnd = rnd || Math.random;
  let t = "doce";
  try {
    t = bio(q).temp || "doce";
  } catch (e) {}
  const p = (q.p || "").toLowerCase(),
    W = SIG26.map((A, a) => (!A || used.has(a) ? 0 : 1 + (A.t.includes(t) ? 3 : 0) + (A.re.test(p) ? 4 : 0)));
  let s = W.reduce((x, y) => x + y, 0) * rnd();
  for (let a = 1; a < W.length; a++) if ((s -= W[a]) < 0) return a;
  return 1 + Math.floor(rnd() * 14);
}

// elenco novo: cada uma ganha uma assinatura diferente e níveis variados de elaboração
(function () {
  const gen0 = gen;
  gen = function (n) {
    const L = gen0(n),
      used = new Set(),
      lvs = [0, 1, 1, 2, 2, 3, 1, 2, 0, 3].sort(() => Math.random() - 0.5);
    L.forEach((q, k) => {
      if (used.size >= 14) used.clear();
      const a = sig26Pick(q, used);
      used.add(a);
      const lv = lvs[k % lvs.length];
      sig26Apply(q.o, a, lv);
      q.sg = { a, lv, m: SIG26[a].m };
    });
    return L;
  };
  // queens antigas do Hall sem assinatura recebem só o estilo de make (o visual delas fica)
  const reset0 = reset;
  reset = function (h) {
    reset0(h);
    const used = new Set(Q.map((q) => q.o && q.o.ms | 0).filter(Boolean));
    Q.forEach((q) => {
      if (!q.o || q.cu || q.o.ms != null) return;
      const a = sig26Pick(q, used, wdRnd(hsh(q.n + "|sg")));
      used.add(a);
      q.o = { ...q.o, ms: a, mi: 1 };
      q.sg = { a, lv: 1, m: SIG26[a].m };
    });
  };
  // criadora: o 🎲 sorteia um estilo inteiro e coerente
  const rnd0 = rnd;
  rnd = function () {
    rnd0();
    const a = 1 + Math.floor(Math.random() * 14);
    sig26Apply(CQ.o, a, 1 + Math.floor(Math.random() * 3));
  };
  // aba Rosto da criadora: aplicar o estilo completo da assinatura escolhida
  const cust0 = cust;
  cust = function (first) {
    cust0(first);
    if (CT != 1 || !CQ) return;
    const lb = [...A.querySelectorAll("b.rl")].find((e) => e.textContent == OP.ms[0]),
      pan = lb && lb.closest(".pan");
    if (!pan) return;
    const a = CQ.o.ms | 0;
    pan.insertAdjacentHTML(
      "beforebegin",
      `<div class=pan><b>🎨 Assinatura</b> <span class=sm>${a ? sig26Nome(a) + " · " + SIG26[a].m : "nenhuma"}</span><div class=row><button class="btn sm" ${a ? "" : "disabled"} onclick="sig26Vestir()">✨ Vestir o estilo completo</button><button class="btn sm ghost" onclick="sig26Vestir(1)">🎲 Outro estilo</button></div></div>`,
    );
  };
})();
function sig26Vestir(novo) {
  if (!CQ) return;
  let a = CQ.o.ms | 0;
  if (novo || !a) {
    const b = a;
    while (a == b) a = 1 + Math.floor(Math.random() * 14);
  }
  sig26Apply(CQ.o, a, Math.max(1, [0, 1, 3][CQ.o.mi | 0] | 0));
  cust();
}

// guarda-roupa: o gosto puxa para a assinatura; a make (paleta, olho, boca) acompanha a queen
(function () {
  const taste0 = wdTaste;
  wdTaste = function (i) {
    const F = taste0(i),
      q = Q[i],
      A = q && q.o && SIG26[q.o.ms | 0];
    if (A) ["ft", "op", "oc", "ac", "sh", "cw"].forEach((k) => F[k].unshift(...A[k]));
    return F;
  };
  const build0 = wdBuild;
  wdBuild = function (i, th, opt) {
    opt = opt || {};
    const q = Q[i] || {},
      b = q.o || {},
      A = SIG26[b.ms | 0];
    if (!A) return build0(i, th, opt);
    const lv = sig26Lv(i),
      rnd = opt.rnd || Math.random;
    if (lv >= 2 && !opt.bold && rnd() < 0.3) opt = { ...opt, bold: 1 };
    const o = build0(i, th, opt),
      T = wdTh(th),
      ok = (k, v) => !wdBad(T, k, v);
    // a make é a assinatura: fica sempre que não briga com o tema
    ["ec", "lc", "et", "cw"].forEach((k) => {
      if (b[k] != null && ok(k, b[k] | 0)) o[k] = b[k] | 0;
    });
    // peruca e cor de cabelo marcantes voltam com frequência
    if (rnd() < 0.35 + lv * 0.12 && ok("ws", b.ws | 0)) o.ws = b.ws | 0;
    if (rnd() < 0.45 + lv * 0.1 && ok("wc", b.wc | 0)) o.wc = b.wc | 0;
    if (rnd() < 0.3 + lv * 0.1) {
      const c = A.oc.filter((v) => ok("oc", v));
      if (c.length) o.oc = c[Math.floor(rnd() * c.length)];
    }
    // as experimentais às vezes teimam na própria estética, mesmo fora do tema
    if (lv >= 3 && rnd() < 0.22) {
      o.ws = b.ws | 0;
      o.wc = b.wc | 0;
      o.oc = A.oc[0];
      o.ft = A.ft[0];
    }
    return o;
  };
})();

// passarela: identidade conta, mas nunca garante nota
(function () {
  const conta0 = m17Conta;
  m17Conta = function (i, risco, fit, o, th) {
    const u = conta0(i, risco, fit, o, th),
      q = Q[i];
    if (!q || !q.o || !q.o.ms || !o) return u;
    const id = sig26Match(i, o),
      lv = sig26Lv(i);
    let d = 0;
    if (id >= 0.66 && fit >= 0.75) (d = 1 + lv), (u.idt = "boa");
    else if (id >= 0.66 && fit < 0.7) (d = -3), (u.idt = "fora");
    else if (id < 0.2 && S.ep >= 3 && lv >= 1) (d = -2), (u.idt = "perdida");
    u.id = id;
    u.v = Math.max(0, Math.min(100, u.v + d));
    return u;
  };
})();

// jurados: reconhecem a identidade e cobram quando ela não conversa com o tema
Object.assign(J17G, {
  idBoa: {
    b: ["Eu vi você de longe e soube que era a {n}. Isso é assinatura.", "Você trouxe {tema} sem deixar de ser você."],
    l: ["Até no escuro eu reconheço essa make, {n}.", "O tema passou por você e saiu com o seu sobrenome."],
    z: ["Confundir você com outra? Jamais. Você é marca registrada!", "Se esse estilo fosse perfume, eu levava o vidro inteiro."],
  },
  idFora: {
    b: ["Eu reconheci você, {n}. Só não reconheci o tema.", "Identidade forte é ótimo, mas o pedido era {tema}."],
    l: ["Você veio de você mesma. O convite dizia {tema}.", "Assinatura não é desculpa para ignorar o tema."],
    z: ["Amei te ver igualzinha… mas o tema chorou no camarim.", "Você é linda sendo você. O tema ficou esperando na porta."],
  },
  idPerdida: {
    b: ["Hoje eu não reconheci a {n}. Cadê aquela make sua?", "Você vestiu o tema e esqueceu de trazer você junto."],
    l: ["Se eu tampar o nome, não sei quem desfilou.", "Bonito, mas podia ser de qualquer uma."],
    z: ["Quem é essa moça? Devolvam a {n} que eu conheço!", "Procurei sua marca como quem procura a chave de casa."],
  },
});
J17NEG.idFora = 1;
J17NEG.idPerdida = 1;
(function () {
  const fatos0 = j17Fatos;
  j17Fatos = function (i) {
    const L = fatos0(i),
      u = typeof m17De == "function" ? m17De(i) : null;
    if (u && u.idt) {
      const k = { boa: "idBoa", fora: "idFora", perdida: "idPerdida" }[u.idt],
        bem = /WIN|HIGH|TOP2/.test(S.res[i].p);
      L.push({ k, w: (u.idt == "boa" ? 2.2 : 2.7) + Math.random() * 0.7 + (!!J17NEG[k] == bem ? -1.8 : 0.6) });
      L.sort((a, b) => b.w - a.w);
    }
    return L;
  };
})();

// evolução: quem brilha assume a assinatura; quem afunda repensa um pedaço da estética
(function () {
  const elim0 = elim;
  elim = function (w, l, t) {
    const r = elim0.apply(this, arguments);
    try {
      sig26Evolui();
    } catch (e) {
      console.error("estilo", e);
    }
    return r;
  };
})();
function sig26Evolui() {
  if (!S || !S.qs || !S.hist) return;
  S.qs.forEach((i) => {
    const q = Q[i];
    if (!q || !q.o || !q.o.ms || i === S.me) return;
    const H = S.hist[i] || [],
      h = H[S.ep],
      A = SIG26[q.o.ms | 0];
    q.sg = q.sg || { a: q.o.ms | 0, lv: sig26Lv(i), m: A.m };
    if ((h == "WIN" || h == "TOP2") && q.sg.lv < 3 && Math.random() < 0.6) {
      q.o = { ...q.o, mi: Math.min(2, (q.o.mi | 0) + 1) };
      q.sg.lv++;
      syChr("estilo", { a: i, t: `${q.n} assumiu de vez a estética ${sig26Nome(q.o.ms).toLowerCase()}` });
    } else if (h == "BOTTOM" && H[S.ep - 1] == "BOTTOM" && Math.random() < 0.7) {
      // muda um pedaço, sem perder quem ela é
      const k = ["wc", "lc", "ws", "oc"][Math.floor(Math.random() * 4)],
        L = A[k].filter((v) => v != (q.o[k] | 0));
      if (L.length) {
        q.o = { ...q.o, [k]: L[Math.floor(Math.random() * L.length)] };
        syChr("estilo", { a: i, t: `${q.n} repensou o visual depois de duas semanas no Bottom` });
      }
    }
  });
}

// ---------- o rosto de cada assinatura (chamado pelo retrato, antes dos contornos) ----------
// só mexe dentro da área do rosto; o contorno continua sendo atributo, nunca é desenhado
function sig26Face(c) {
  const { F, FS, FL, FR, sk, S: SS, ec, lc, LD, LL, hc, KL, gold, md, man, o, ez, cw } = c;
  const a = o.ms | 0,
    mi = o.mi | 0;
  if (!a || man) return;
  const rowsN = ez == 2 || ez == 5 ? 1 : ez == 1 || md == 3 || cw == 3 ? 3 : 2,
    low = 24 + rowsN + 2,
    up = md == 3 ? -1 : 0,
    W = "#ffffff",
    mx = mixc,
    open = md != 1;
  // tira a sobrancelha de base para desenhar a da assinatura
  const limpa = () => {
    for (let y = 14; y <= 20; y++) for (let x = 16; x <= 26; x++) FS(x, y, sk);
  };
  const sob = (Y, cor, gross) =>
    Y.forEach((y, k) => {
      FS(17 + k, y + up, cor);
      if (gross && k > 0 && k < 8) FS(17 + k, y + 1 + up, gross === 1 ? cor : gross);
    });
  const palp = (cor, y0) => {
    for (let y = y0 || 21; y <= 23; y++) for (let x = 18; x <= 24; x++) FS(x, y, cor);
  };
  const blushR = (cor) =>
    [[18, 29], [19, 29], [20, 29], [17, 30], [18, 30], [19, 30], [20, 30], [21, 30], [18, 31], [19, 31], [20, 31]].forEach(([x, y]) => FS(x, y, cor));
  const cilios = () => {
    FS(17, 22, KL);
    FS(16, 21, KL);
    FS(19, 23, KL);
    FS(19, 22, KL);
    FS(21, 23, KL);
  };
  const baixo = () => {
    if (open) [18, 20, 22, 24].forEach((x) => FS(x, low + 1, KL));
  };
  const dark = mx(KL, sk, 0.18);
  switch (a) {
    case 1: // editorial P&B: sobrancelha reta e fina, côncavo gráfico flutuante
      limpa();
      sob([18, 18, 17, 17, 17, 17, 17, 18, 18], dark);
      palp("#4a4252", 22);
      for (let x = 17; x <= 25; x++) FS(x, 21, KL);
      FS(16, 21, KL);
      FS(15, 20, KL);
      FS(14, 19, KL);
      if (mi >= 1) for (let x = 18; x <= 24; x++) FS(x, 20, W);
      if (mi >= 2) {
        FS(13, 18, KL);
        FS(12, 17, KL);
        if (open) for (let x = 19; x <= 23; x++) FS(x, low + 1, KL);
      }
      break;
    case 2: // palhaça glam: arco alto, pálpebra branca, bochecha redonda, sorriso desenhado
      limpa();
      sob([18, 16, 15, 14, 14, 14, 15, 16, 18], mx(hc, KL, 0.55), 1);
      palp(W, 21);
      for (let x = 18; x <= 24; x++) FS(x, 20, ec);
      blushR("#ff3a6a");
      if (mi >= 1 && open) {
        FS(21, low + 1, KL);
        FS(21, low + 2, KL);
        FS(20, low + 1, KL);
        FS(22, low + 1, KL);
      }
      if (md != 3) {
        F(23, 33, LD);
        F(32, 33, LD);
        if (mi >= 1) {
          F(22, 32, LD);
          F(33, 32, LD);
        }
      }
      if (mi >= 2) [[27, 30], [28, 30], [27, 31], [28, 31]].forEach(([x, y]) => F(x, y, "#ff2b4a")), F(27, 30, "#ff9aa8");
      break;
    case 3: // boneca pop: arco fino, sombra pastel, cílios de cima e de baixo, bochecha redonda
      limpa();
      sob([20, 18, 17, 16, 16, 16, 17, 18, 19], mx(hc, KL, 0.45));
      palp(mx(ec, W, 0.5));
      if (open) cilios();
      baixo();
      blushR("#ff8ab8");
      if (mi >= 1) FS(19, 29, W);
      if (mi >= 2 && open) [18, 21, 24].forEach((x) => FS(x, low + 2, KL));
      if (md != 3) F(27, 36, W);
      break;
    case 4: // glamour vintage: arco definido, delineado gatinho longo, pinta
      limpa();
      sob([20, 19, 18, 17, 17, 17, 18, 19, 20], mx(hc, KL, 0.7), mx(hc, sk, 0.5));
      palp(mx(ec, sk, 0.6));
      FS(17, 23, KL);
      FS(16, 23, KL);
      FS(15, 22, KL);
      FS(16, 22, KL);
      FS(14, 21, KL);
      if (mi >= 1) FL(20, 32, KL);
      if (mi >= 2) FS(13, 20, KL);
      break;
    case 5: // burlesca: gatinho até a têmpora, strass, sombra brilhante
      limpa();
      sob([20, 18, 17, 16, 16, 17, 18, 19, 20], mx(hc, KL, 0.7), 1);
      palp(mx(ec, KL, 0.15));
      [[19, 21], [22, 22], [24, 21]].forEach(([x, y]) => FS(x, y, gold));
      FS(17, 23, KL);
      FS(16, 22, KL);
      FS(15, 21, KL);
      FS(14, 20, KL);
      FS(13, 19, KL);
      if (open) cilios();
      if (mi >= 1) FS(15, 23, W), FS(14, 22, "#9af4ff");
      if (mi >= 2) FR(20, 32, KL), FS(12, 18, gold);
      break;
    case 6: // avant-garde: sem sobrancelha, bloco gráfico de cor que sobe pela testa
      limpa();
      for (let y = 17; y <= 23; y++) for (let x = Math.max(17, 24 - (y - 17)); x <= 24; x++) FS(x, y, ec);
      for (let y = 17; y <= 23; y++) FS(Math.max(17, 24 - (y - 17)) - 1, y, KL);
      if (mi >= 1) for (let x = 18; x <= 24; x++) FS(x, 16, KL);
      if (mi >= 2) [[22, 14], [24, 15], [20, 15]].forEach(([x, y]) => FS(x, y, W));
      break;
    case 7: // soft glam: mantém a sobrancelha, sombra quente, iluminador e gloss
      palp(mx(sk, "#b06a50", 0.32));
      for (let x = 19; x <= 23; x++) FS(x, 21, mx(sk, "#ffe6c8", 0.5));
      FS(16, 23, KL);
      FS(26, 25, mx(sk, W, 0.6));
      for (let x = 16; x <= 19; x++) FS(x, 28, mx(sk, W, 0.4));
      if (mi >= 1 && md != 3) F(28, 37, W), F(26, 35, mx(lc, W, 0.6));
      if (mi >= 2) FS(20, 27, mx(sk, "#fff2d0", 0.6));
      break;
    case 8: // teatral: arco grosso e alto, pálpebra até a sobrancelha, cílio de baixo pintado
      limpa();
      sob([20, 17, 16, 15, 15, 15, 16, 17, 19], KL, mx(KL, sk, 0.4));
      palp(ec, 18);
      for (let x = 18; x <= 24; x++) FS(x, 18, mx(ec, KL, 0.35));
      FS(16, 22, KL);
      FS(15, 21, KL);
      FS(14, 20, KL);
      baixo();
      if (mi >= 1) [[15, 28], [16, 29], [17, 30], [16, 28], [17, 29]].forEach(([x, y]) => FS(x, y, mx(ec, sk, 0.4)));
      if (mi >= 2) [19, 21, 23].forEach((x) => FS(x, 19, gold));
      break;
    case 9: // cyber: sobrancelha com corte, linha neon reta, pontos cromados
      limpa();
      sob([18, 18, 18, 18, 18, 18, 18, 18, 18], dark);
      FS(21, 18 + up, sk);
      for (let x = 14; x <= 25; x++) FS(x, 21, ec);
      if (open) for (let x = 18; x <= 24; x++) FS(x, low + 1, mx(ec, W, 0.25));
      if (mi >= 1) [[15, 26], [15, 28], [16, 30]].forEach(([x, y]) => FS(x, y, "#d8f4ff"));
      if (mi >= 2) for (let y = 27; y <= 31; y++) FL(14, y, ec);
      break;
    case 10: // punk: sobrancelha grossa reta com corte, delineado borrado
      limpa();
      sob([19, 18, 18, 18, 18, 18, 18, 18, 19], dark, 1);
      FS(23, 18 + up, sk);
      FS(23, 19 + up, sk);
      palp(mx(KL, ec, 0.2), 22);
      if (open) for (let x = 18; x <= 24; x++) if ((x + low) % 3) FS(x, low + 1, mx(KL, sk, 0.4));
      if (mi >= 1) FS(16, 22, KL), FS(16, 23, mx(KL, sk, 0.3));
      if (mi >= 2) [[18, 29], [19, 30], [18, 31], [19, 32]].forEach(([x, y]) => FL(x, y, ec));
      break;
    case 11: // gótica: arco fino e afiado, olho todo escurecido
      limpa();
      sob([20, 18, 16, 16, 17, 18, 18, 19, 20], KL);
      palp(mx(KL, "#4a1060", 0.3));
      FS(16, 22, KL);
      FS(15, 21, KL);
      if (open) for (let x = 18; x <= 24; x++) FS(x, low + 1, mx(KL, sk, 0.3));
      if (mi >= 1) FS(16, 23, KL), FS(15, 20, KL);
      if (mi >= 2 && open) FL(19, low + 2, KL), FL(19, low + 3, mx(KL, sk, 0.3));
      break;
    case 12: // futurista: sem sobrancelha, pálpebra prateada, arco de pontos metálicos
      limpa();
      palp("#cfd6e6", 20);
      for (let x = 19; x <= 23; x++) FS(x, 21, W);
      FS(16, 22, "#8a96b8");
      if (mi >= 1) [17, 19, 21, 23, 25].forEach((x) => FS(x, 18, "#e8eefc"));
      if (mi >= 1 && open) for (let x = 18; x <= 24; x++) FS(x, low + 1, "#a8b4d0");
      if (mi >= 2) [18, 20, 22, 24].forEach((x) => FS(x, 16, "#c0cbe6"));
      break;
    case 13: // cartoon: sobrancelha grossa e curva, cílios em leque, bochecha e sardas
      limpa();
      sob([19, 17, 16, 16, 16, 16, 16, 17, 19], KL, 1);
      palp(ec);
      if (open) {
        FS(17, 22, KL);
        FS(16, 21, KL);
        FS(15, 20, KL);
        FS(18, 22, KL);
        FS(18, 21, KL);
      }
      blushR(mx(sk, "#ff4f86", 0.6));
      if (mi >= 1) [[17, 28], [19, 28], [21, 29]].forEach(([x, y]) => FS(x, y, mx(sk, "#6a3010", 0.5)));
      if (mi >= 2 && open) [18, 21, 24].forEach((x) => FS(x, low + 1, KL));
      break;
    case 14: // miss: arco polido, sombra dourada, iluminador e gloss
      limpa();
      sob([20, 19, 18, 17, 17, 17, 18, 19, 20], mx(hc, KL, 0.6));
      palp(mx(ec, gold, 0.5));
      FS(20, 21, W);
      FS(26, 25, mx(sk, W, 0.6));
      FS(16, 23, KL);
      if (open) FS(17, 22, KL), FS(19, 22, KL);
      for (let x = 16; x <= 19; x++) FS(x, 28, mx(sk, W, 0.4));
      if (mi >= 1 && md != 3) F(28, 37, W);
      if (mi >= 2) FS(15, 24, "#9af4ff"), FS(14, 23, W);
      break;
  }
}
