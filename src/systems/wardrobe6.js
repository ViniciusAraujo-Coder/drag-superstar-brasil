// 4.2 · FIGURINOS (ver DEVELOPMENT_LOG.md)
// ================= GUARDA-ROUPA 4.2 =================
// 1. Vocabulário novo: silhuetas, estampas, ombros e adereços (sempre no FIM das listas de OP: saves antigos
//    continuam com os mesmos índices). O desenho fica em body.js (corpo) e avatar.js (adereços de cabeça).
// 2. Perfil de cada tema de passarela (WD6): peças que combinam, peças que destoam.
//    wdFit(o, tema) mede a coerência de um look com o tema (0..1).
// 3. wdBuild(i, tema): monta um look para a queen i a partir do tema, da persona, do temperamento,
//    dos atributos, da assinatura dela (cor, peruca, brincos) e do histórico da temporada.
// 4. Na passarela, cada queen veste o look do episódio (S.wd). Nenhum look se repete na mesma passarela
//    nem na temporada da mesma queen. sprC/px leem S.wd quando o cenário não manda outro look.
// 5. madLook(ep): look da Madame Lantejoula por episódio (JG[0].o passa a ler daqui).
// 6. genLooks: as 4 sugestões do Ateliê nascem do mesmo sistema (mesma lógica de nota em lkp).
// 7. Editor de peças (wdOpen): no Ateliê ("✂️ Ajustar peças") e na arara da Werk Room ("Guarda-roupa").

// ---------- 1. vocabulário ----------
OP.ft[1].push("Vestido de baile", "Macacão colado", "Maiô", "Vestido coluna", "Vestido balonê", "Vestido de babados", "Fraque com cauda", "Armadura", "Vestido de época", "Top e saia longa");
OP.op[1].push("Pedrarias", "Metálico", "Floral", "Vichy", "Plumas", "Brocado", "Holográfico", "Folhagem");
OP.sh[1].push("Mangas bufantes", "Ombros esculturais", "Gola rufo");
OP.ac[1].push("Chapéu de palha", "Viseira futurista", "Véu", "Chifres", "Cesta de frutas", "Resplendor");

// ---------- 2. perfis dos temas ----------
// f: família (texto) · listas em ordem de preferência · x: peças que destoam do tema · oc0: cores obrigatórias
const WD6 = {
  "Alta-Costura": { f: "estruturado e sofisticado", ft: [10, 13, 1, 18, 8, 5], op: [0, 14, 9, 10], sh: [3, 1, 4], ac: [19, 13, 11, 2, 16], cw: [4, 1], x: { op: [5, 6, 12, 16, 11], ft: [9, 4, 12] } },
  Divas: { f: "glamour clássico", ft: [1, 5, 13, 10, 8], op: [1, 9, 8, 0], sh: [0, 1], ac: [2, 1, 0, 6], cw: [1, 2], x: { op: [12, 16], ft: [9, 17] } },
  "Anos 2000": { f: "pop e brilho de clipe", ft: [14, 9, 3, 4, 11, 6], op: [15, 6, 1, 8], sh: [0, 2], ac: [4, 5, 8, 15], gf: [2, 4], cw: [3, 1], x: { ft: [18, 16, 10], op: [14] } },
  Terror: { f: "sombrio e teatral", ft: [18, 8, 1, 13, 16, 10], op: [0, 14, 4, 13], sh: [4, 3, 1], ac: [17, 16, 7, 13], cw: [4, 2], x: { op: [11, 12, 16, 6], ac: [18, 14, 10], oc: [12, 4, 3] } },
  Camp: { f: "criativo e cômico", ft: [14, 15, 10, 4, 17], op: [5, 6, 11, 12, 15], sh: [2, 1], ac: [18, 9, 7, 11, 8], cw: [3, 2], x: { ft: [13], op: [0] } },
  "Preto e Branco": { f: "gráfico, só preto e branco", ft: [16, 13, 7, 1, 10, 11], op: [2, 3, 6, 7, 0, 12], sh: [3, 4, 1], ac: [7, 12, 2, 16], cw: [4, 2], oc0: [9, 10, 11], wc0: [17, 8, 9, 18], x: { op: [8, 11, 15, 16, 1] } },
  "Fantasia Futurista": { f: "silhuetas e materiais do futuro", ft: [11, 17, 6, 13, 2], op: [10, 15, 8, 9], sh: [3, 1], ac: [15, 19, 6, 0], gf: [4], cw: [4, 1], x: { op: [11, 12, 14, 16, 5], ft: [18, 15] } },
  Realness: { f: "verossímil e afiado", ft: [7, 13, 2, 0, 16], op: [0, 3, 7, 2], sh: [1, 0], ac: [12, 0, 2], cw: [0, 1], x: { op: [15, 13, 9, 6, 5], ft: [10, 17, 12, 9], ac: [18, 17, 19, 9, 15] } },
  Fantasia: { f: "conceitual e exagerado", ft: [10, 8, 15, 17, 1], op: [13, 9, 1, 15, 11], sh: [3, 2], ac: [19, 9, 18, 6, 10], cw: [2, 3], x: { ft: [7, 2], op: [3, 12] } },
  Neon: { f: "fluorescente e elétrico", ft: [11, 6, 14, 4, 9], op: [15, 10, 8, 1], sh: [3, 1], ac: [15, 6, 5], gf: [4, 2], cw: [4, 3], x: { op: [14, 12, 11], ft: [18] } },
  Realeza: { f: "histórico e imponente", ft: [18, 10, 8, 5, 1], op: [14, 9, 1, 0], sh: [4, 2, 1], ac: [1, 19, 2, 13], cw: [2, 1], x: { ft: [9, 12, 11, 4], op: [6, 12, 5] } },
  Tropical: { f: "solar e estampado", ft: [19, 15, 12, 14, 0], op: [16, 11, 6, 8], sh: [2, 0], ac: [18, 10, 3, 11, 14], cw: [3, 1], x: { op: [14, 3, 10], ft: [16, 7, 18] } },
  "Brega Chique": { f: "exagero com orgulho", ft: [4, 15, 1, 14, 9], op: [5, 1, 6, 11, 9], sh: [2, 1], ac: [11, 4, 10, 18], cw: [2, 3], x: { ft: [17, 11] } },
  "Noite de Gala": { f: "gala de tapete vermelho", ft: [1, 10, 13, 5, 16], op: [9, 1, 0, 10], sh: [0, 1, 3], ac: [2, 1, 16, 19], cw: [1, 2], x: { ft: [9, 4, 12, 6, 17], op: [12, 16, 5, 6] } },
  "Festa Junina": { f: "arraiá de luxo", ft: [15, 0, 14, 19], op: [12, 11, 3, 6], sh: [2, 0], ac: [14, 10, 3, 4], ws: [8, 14], cw: [3, 0], x: { op: [10, 15, 9], ft: [11, 17, 16, 1] } },
  "Praia e Glamour": { f: "verão de luxo", ft: [12, 19, 13, 9, 1], op: [16, 2, 8, 11], sh: [0], ac: [11, 14, 3, 19], gf: [4, 2], cw: [1, 0], x: { ft: [16, 7, 18, 11, 17], op: [14, 12] } },
  Carnaval: { f: "brilho, plumas e ousadia", ft: [6, 12, 10, 17, 15], op: [9, 13, 1, 15], sh: [3, 2], ac: [9, 19, 18, 6], cw: [2, 3], x: { ft: [7, 16, 13], op: [3, 12, 0] } },
  "Materiais Inusitados": { f: "reciclado e inventivo", ft: [17, 14, 10, 4, 8], op: [4, 3, 2, 7, 10], sh: [3, 1], ac: [6, 3, 12, 15], cw: [3, 4], x: { op: [1, 9] } },
};
// peças de cabeça que pedem cabelo mais baixo (chapéus) e cabelos muito altos
const WD_HAT = [7, 11, 12, 13, 14],
  WD_TALL = [2, 3, 5, 15, 4, 6, 13, 14, 17, 23, 24, 25, 27];
const WD_W = { ft: 0.26, op: 0.16, oc: 0.2, ac: 0.1, sh: 0.06, ws: 0.06, wc: 0.04, nl: 0.03, er: 0.03, nk: 0.02, cw: 0.04 };
const WD_K = ["ft", "op", "oc", "sh", "nl", "ws", "wc", "ac", "gf", "er", "nk", "cw", "et", "ec", "lc", "mk"];

function wdTh(th) {
  if (WD6[th]) return th;
  return typeof TEMA != "undefined" && TEMA[th] ? th : "Camp";
}
// lista de preferência de uma peça para um tema (perfil 4.2 + listas antigas do TEMA)
function wdL(th, k) {
  th = wdTh(th);
  const P = WD6[th] || {},
    T = (typeof TEMA != "undefined" && TEMA[th]) || {};
  if (k == "oc" && P.oc0) return P.oc0.slice();
  if (k == "wc" && P.wc0) return P.wc0.concat(T.wc || []).filter((v, i, a) => a.indexOf(v) == i);
  return (P[k] || []).concat(T[k] || []).filter((v, i, a) => a.indexOf(v) == i);
}
const wdBad = (th, k, v) => {
  const P = WD6[wdTh(th)] || {};
  if (k == "oc" && P.oc0) return !P.oc0.includes(v);
  return !!(P.x && P.x[k] && P.x[k].includes(v));
};
// compatibilidade entre peças (0 = ok; negativo = choque)
function wdClash(o) {
  let p = 0;
  if (WD_HAT.includes(o.ac | 0) && WD_TALL.includes(o.ws | 0)) p += 0.05; // chapéu sobre cabelo armado
  if ((o.ac | 0) == 15 && (o.gf | 0)) p += 0.06; // viseira + óculos
  if ((o.ft | 0) == 12 && (o.sh | 0) == 4) p += 0.05; // maiô com gola rufo
  if (((o.ft | 0) == 8 || (o.ac | 0) == 16) && (o.sh | 0) == 3 && (o.ft | 0) == 8) p += 0.03; // capa sobre ombro esculpido
  if ([7, 16].includes(o.ft | 0) && [2, 4].includes(o.sh | 0)) p += 0.03; // terno com manga bufante/rufo
  if ((o.ac | 0) && (o.gf | 0) && WD_HAT.includes(o.ac | 0)) p += 0.02;
  return p;
}
// coerência do look com o tema, 0..1 (um look todo no tema fica perto de 0,95)
function wdFit(o, th) {
  let r = 0;
  for (const k in WD_W) {
    const v = o[k] | 0,
      L = wdL(th, k);
    let s;
    if (wdBad(th, k, v)) s = 0;
    else {
      const i = L.indexOf(v);
      s = i >= 0 ? Math.max(0.72, 1 - i * 0.06) : k == "ac" && !v ? 0.55 : 0.38;
    }
    r += WD_W[k] * s;
  }
  // óculos de tema contam como adereço
  if (wdL(th, "gf").includes(o.gf | 0) && (o.gf | 0)) r += 0.03;
  return Math.max(0.05, Math.min(1, 0.1 + r * 0.92 - wdClash(o)));
}

// ---------- 3. montagem ----------
// gosto pessoal: temperamento + persona + atributos (só pesa quando a peça também cabe no tema)
function wdTaste(i) {
  const q = Q[i] || {},
    s = q.s || {},
    p = (q.p || "").toLowerCase(),
    t = (() => {
      try {
        return (bio(i) || {}).temp || "doce";
      } catch (e) {
        return "doce";
      }
    })(),
    F = { ft: [], op: [], oc: [], ac: [], sh: [], cw: [] },
    add = (k, a) => F[k].push(...a);
  ({
    vaidosa: () => (add("op", [9, 1]), add("ac", [2, 1, 19])),
    misteriosa: () => (add("oc", [9, 8, 7]), add("ac", [16, 7])),
    festeira: () => (add("op", [1, 15, 9]), add("ft", [4, 6, 14])),
    debochada: () => (add("op", [5, 6, 12]), add("ac", [18, 7])),
    caótica: () => (add("op", [15, 6, 5]), add("ac", [18, 9])),
    doce: () => (add("oc", [12, 10, 3]), add("sh", [2])),
    raiz: () => (add("op", [11, 12, 16]), add("ft", [15, 19])),
    dramática: () => (add("ft", [8, 10, 1]), add("ac", [16, 19])),
  })[t]?.();
  if (/gótic|terror/.test(p)) add("oc", [9, 8]), add("ac", [17, 16]);
  if (/carnaval|maximal/.test(p)) add("op", [13, 9]), add("ac", [9, 18]);
  if (/futur|y2k|néon|neon/.test(p)) add("op", [10, 15]), add("ft", [11, 17]), add("ac", [15]);
  if (/realeza|alta-costura|diva/.test(p)) add("ft", [10, 18, 1]), add("op", [14, 9]), add("ac", [1, 19]);
  if (/folclore|forró|sertan/.test(p)) add("op", [11, 12]), add("ac", [14]);
  if (/comedi|camp|improv/.test(p)) add("ac", [18, 9, 7]), add("ft", [14, 15]);
  if ((s.cos | 0) >= 75) add("ft", [10, 17, 18, 8]), add("sh", [3, 4]);
  if ((s.dan | 0) >= 75) add("ft", [4, 6, 9, 11, 14]);
  if ((s.atu | 0) >= 75) add("ft", [8, 16]), add("ac", [16]);
  if ((s.hum | 0) >= 75) add("ac", [18, 9]), add("op", [6, 5]);
  return F;
}
const wdRnd = (seed) => {
  let h = seed >>> 0 || 1;
  return () => {
    h = (Math.imul(h ^ (h >>> 15), 2246822507) + 0x9e3779b9) >>> 0;
    h = Math.imul(h ^ (h >>> 13), 3266489909) >>> 0;
    return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
  };
};
const wdSig = (o) => [o.ft | 0, o.op | 0, o.oc | 0].join(".");
// opt: tgt (0..1, quanto obedece ao tema) · bold (ousado) · avoid (Set de assinaturas proibidas) · rnd
function wdBuild(i, th, opt) {
  opt = opt || {};
  const rnd = opt.rnd || Math.random,
    pk = (a) => a[Math.floor(rnd() * a.length) % a.length],
    q = Q[i] || { o: {} },
    b = q.o || {},
    T = wdTh(th),
    F = wdTaste(i),
    tgt = opt.tgt == null ? 0.85 : opt.tgt,
    H = (S && S.wdH && S.wdH[i]) || [],
    av = opt.avoid || new Set();
  // escolhe uma peça: do tema (os primeiros pesam mais) ou livre, sem nada que destoe; o gosto pessoal desempata
  const pick = (k, n) => {
    const L = wdL(T, k).filter((v) => v < n),
      mine = F[k] ? F[k].filter((v) => L.includes(v)) : [];
    if (mine.length && rnd() < 0.42) return pk(mine);
    if (L.length && rnd() < tgt) {
      const j = Math.floor(Math.pow(rnd(), 1.6) * L.length);
      return L[Math.min(L.length - 1, j)];
    }
    const all = [...Array(n).keys()].filter((v) => !wdBad(T, k, v));
    return pk(all.length ? all : [0]);
  };
  const N = (k) => OP[k][1].length;
  let best = null;
  for (let t = 0; t < 14; t++) {
    const o = {};
    o.ft = pick("ft", N("ft"));
    if (opt.bold && rnd() < 0.5) o.ft = pk([10, 17, 18, 8, 6, 14].filter((v) => !wdBad(T, "ft", v)));
    o.op = pick("op", N("op"));
    // assinatura de cor: a cor da queen fica quando cabe no tema
    const ocL = wdL(T, "oc");
    o.oc = ocL.includes(b.oc | 0) && rnd() < 0.55 ? b.oc | 0 : pick("oc", N("oc"));
    if (wdBad(T, "oc", o.oc)) o.oc = pk(ocL.length ? ocL : [9]);
    o.sh = rnd() < (opt.bold ? 0.75 : 0.5) ? pick("sh", N("sh")) : 0;
    o.nl = pick("nl", N("nl"));
    // peruca: às vezes a de sempre (identidade), senão a do tema
    o.ws = rnd() < 0.3 && !wdBad(T, "ws", b.ws | 0) ? b.ws | 0 : pick("ws", N("ws"));
    o.wc = rnd() < 0.45 && !(WD6[T] && WD6[T].wc0 && !WD6[T].wc0.includes(b.wc | 0)) ? b.wc | 0 : pick("wc", N("wc"));
    o.ac = rnd() < (opt.bold ? 0.75 : 0.5) ? pick("ac", N("ac")) : 0;
    // 21.0: chapéu é exceção, não uniforme: na maioria das vezes dá lugar a outra peça do tema
    if (WD_HAT.includes(o.ac) && rnd() < 0.7) o.ac = pk([0].concat(wdL(T, "ac").filter((v) => !WD_HAT.includes(v))));
    o.gf = wdL(T, "gf").some((v) => v) && rnd() < 0.3 ? pick("gf", N("gf")) : 0;
    o.er = rnd() < 0.5 && b.er ? b.er | 0 : pick("er", N("er")); // brincos: a assinatura
    o.nk = pick("nk", N("nk"));
    o.cw = pick("cw", N("cw"));
    o.et = opt.bold ? pk([2, 3, 4]) : rnd() < 0.5 ? pick("et", N("et")) : b.et | 0;
    o.ec = pick("ec", N("ec"));
    o.lc = pick("lc", N("lc"));
    o.mk = rnd() < 0.45 ? 1 + Math.floor(rnd() * 3) : 0;
    if (WD_HAT.includes(o.ac) && WD_TALL.includes(o.ws)) o.ws = pk([0, 1, 4, 9, 12].filter((v) => !wdBad(T, "ws", v)));
    if (o.ac == 15) o.gf = 0;
    const sg = wdSig(o),
      rep = av.has(sg) || av.has("ft" + o.ft + "oc" + o.oc) || H.includes(sg),
      sc = wdFit(o, T) - (rep ? 1 : 0) - (H.some((h) => h.split(".")[0] == o.ft) ? 0.05 : 0);
    if (!best || sc > best.sc) best = { o, sc };
    if (!rep && sc > 0.25 + tgt * 0.55) break;
  }
  return best.o;
}
// nome do look: peça + material + cor (sem repetir com o tema)
const WD_CN = ["vermelho", "pink", "laranja", "dourado", "menta", "turquesa", "azul", "violeta", "vinho", "preto", "branco", "prata", "rosa", "caramelo"];
function wdName(o) {
  const ft = OP.ft[1][(o.ft | 0) % OP.ft[1].length],
    op = o.op | 0 ? " de " + OP.op[1][(o.op | 0) % OP.op[1].length].toLowerCase() : "",
    c = WD_CN[(o.oc | 0) % WD_CN.length];
  return ft + op + " " + c;
}

// ---------- 4. a passarela de cada uma ----------
// S.wd = { ep, sn, lk: {id: o}, nm: {id: nome}, th } · S.wdH[id] = assinaturas usadas na temporada
function wdOn() {
  return typeof S != "undefined" && S && S.wd && S.wd.ep === S.ep && S.wd.sn === S.sn;
}
function wdDress() {
  if (!S || !S.qs || wdOn()) return;
  const e = ce() || {},
    base = e.run || "Noite de Gala",
    avoid = new Set();
  if (S.lk) {
    avoid.add(wdSig(S.lk));
    avoid.add("ft" + (S.lk.ft | 0) + "oc" + (S.lk.oc | 0));
  }
  S.wdH = S.wdH || {};
  const lk = {},
    nm = {};
  S.qs
    .filter((i) => i != S.me || S.spec)
    .sort(() => Math.random() - 0.5)
    .forEach((i) => {
      const th = e.ball ? P(["Realness", "Fantasia", "Camp"]) : base,
        q = Q[i] || {},
        s = q.s || {},
        o = wdBuild(i, th, { tgt: Math.min(0.97, 0.6 + ((s.cos | 0) + (s.pas | 0)) / 400), bold: (s.cos | 0) > 80 || Math.random() < 0.2, avoid });
      lk[i] = o;
      nm[i] = wdName(o);
      avoid.add(wdSig(o));
      avoid.add("ft" + o.ft + "oc" + o.oc);
      (S.wdH[i] = S.wdH[i] || []).push(wdSig(o));
    });
  if (S.lk && S.me != null) (S.wdH[S.me] = S.wdH[S.me] || []).push(wdSig(S.lk));
  S.wd = { ep: S.ep, sn: S.sn, lk, nm, th: base };
  // 14.6: a última roupa de cada uma na temporada (vai para o Hall da Fama: é com ela que a queen aparece lá)
  S.ul = S.ul || {};
  Object.assign(S.ul, lk);
  if (S.lk && S.me != null) S.ul[S.me] = { ...S.lk };
}
// o look que a queen veste agora (null = o de sempre)
function wdCur(q) {
  if (!q || !wdOn()) return null;
  const id = q.id;
  if (id == null || Q[id] !== q) return null;
  if (id === S.me && !S.spec) return S.lk || null;
  return S.wd.lk[id] || null;
}
{
  const sc6 = sprC;
  sprC = function (q, dir, fr, o2) {
    if (!o2) {
      const w = wdCur(q);
      if (w) o2 = w;
    }
    return sc6.call(this, q, dir, fr, o2);
  };
  const px6 = px;
  px = function (q, md) {
    const w = wdCur(q);
    return w ? px6.call(this, Object.assign({}, q, { o: Object.assign({}, q.o || {}, w) }), md) : px6.apply(this, arguments);
  };
  const rw6 = s4Runway;
  s4Runway = function () {
    try {
      wdDress();
    } catch (e) {
      console.error("figurinos", e);
    }
    return rw6.apply(this, arguments);
  };
  const rn6 = run;
  run = function () {
    try {
      wdDress();
    } catch (e) {
      console.error("figurinos", e);
    }
    return rn6.apply(this, arguments);
  };
}

// ---------- 5. Madame Lantejoula ----------
// Um look de gala diferente por episódio: silhueta volumosa, pedrarias, penteado armado e adereço.
// As listas são embaralhadas uma vez por temporada (semente = temporada + slot); o episódio é o índice,
// então nenhuma combinação se repete na mesma temporada. O rosto (pele, olhos, boca) é sempre o dela.
const MAD0 = JG[0].o,
  MADC = {};
function madLook(ep) {
  try {
    const live = typeof S != "undefined" && S && S.qs && S.qs.length;
    if (ep == null) ep = live ? (S.fn ? 8 : S.ep | 0) : 0;
    ep = Math.max(0, ep | 0);
    const sn = live ? (S.sn | 0) * 31 + (String(S.slot || 0).charCodeAt(0) | 0) : 0,
      th = live && ep == (S.fn ? 8 : S.ep) ? (ce() || {}).run || "" : "",
      key = sn + "|" + ep + "|" + th;
    if (MADC[key]) return MADC[key];
    const r = wdRnd(sn * 7919 + 17),
      perm = (a) => {
        const b = a.slice();
        for (let k = b.length - 1; k > 0; k--) {
          const j = Math.floor(r() * (k + 1));
          [b[k], b[j]] = [b[j], b[k]];
        }
        return b;
      },
      at = (a, n) => a[n % a.length];
    const FT = perm([10, 1, 18, 5, 13, 8, 10]),
      OPp = perm([9, 1, 14, 10, 13, 8, 9]),
      OC = perm([3, 8, 9, 7, 0, 10, 11, 1, 5]),
      AC = perm([1, 2, 19, 13, 9, 11, 16, 1]),
      WS = perm([15, 5, 12, 4, 16, 2, 13, 0]),
      WC = perm([17, 7, 8, 4, 10, 0, 18, 9, 3]),
      SH = perm([3, 1, 0, 4, 3, 1, 2]);
    const o = Object.assign({}, MAD0, {
      ft: at(FT, ep),
      op: at(OPp, ep + 3),
      oc: at(OC, ep),
      ac: at(AC, ep),
      ws: at(WS, ep),
      wc: at(WC, ep),
      sh: at(SH, ep),
      nl: [2, 3, 0, 4][ep % 4],
      nk: [2, 1, 3][ep % 3],
      er: [4, 3][ep % 2],
      gf: 0,
      cw: [1, 2][ep % 2],
      et: [4, 1, 2][ep % 3],
      mk: [2, 1][ep % 2],
    });
    // um aceno ao tema do episódio (cor da sombra e do batom; preto e branco manda na roupa)
    if (th) {
      const ec = wdL(th, "ec"),
        lc = wdL(th, "lc");
      if (ec.length) o.ec = ec[ep % ec.length];
      if (lc.length) o.lc = lc[ep % lc.length];
      if (WD6[th] && WD6[th].oc0) {
        o.oc = [9, 10][ep % 2];
        o.op = 9;
        o.wc = [17, 8][ep % 2];
      }
    }
    if (WD_HAT.includes(o.ac) && WD_TALL.includes(o.ws)) o.ws = 12;
    return (MADC[key] = o);
  } catch (e) {
    return MAD0;
  }
}
try {
  Object.defineProperty(JG[0], "o", {
    configurable: true,
    enumerable: true,
    get() {
      try {
        if (typeof S != "undefined" && S && S.qs && S.qs.length) return madLook();
      } catch (e) {}
      return MAD0;
    },
    set() {},
  });
} catch (e) {}

// ---------- 6. Ateliê: sugestões do mesmo sistema ----------
// Mesmos papéis (seguro/equilibrado/ousado/curinga) e mesmas faixas de "fit" de antes: lkp não muda.
// l[6] guarda a coerência medida da sugestão; se a jogadora ajustar peças, o fit acompanha a diferença.
genLooks = function (th) {
  const T = (typeof TEMA != "undefined" && TEMA[th]) || TEMA.Camp,
    used = S.used || [],
    all = Object.keys(TEMA),
    nms = T.nm
      .filter((n) => !used.includes(n))
      .sort(() => Math.random() - 0.5)
      .concat(T.nm.filter((n) => used.includes(n)).sort(() => Math.random() - 0.5)),
    roles = [[0.95, 1], [0.62, 0], [0.88, 2], [R(0.28, 0.5), P([0, 1, 2])]].sort(() => Math.random() - 0.5),
    avoid = new Set();
  let ni = 0;
  const out = roles.map(([fit, r]) => {
    const off = fit < 0.55,
      src = off ? P(all.filter((x) => x != th)) : th,
      o = wdBuild(S.me, src, { tgt: off ? 0.9 : fit >= 0.9 ? 0.97 : fit >= 0.8 ? 0.88 : 0.55, bold: r == 2, avoid });
    avoid.add(wdSig(o));
    avoid.add("ft" + o.ft + "oc" + o.oc);
    const nm = off ? "Curinga: " + P((TEMA[src] || T).nm) : nms[ni++ % nms.length];
    return [nm, o, r, [], fit, th, wdFit(o, th)];
  });
  // look preparado no guarda-roupa da Werk Room para este tema: entra no lugar do "equilibrado"
  const pr = S.wdPrep;
  if (pr && pr.ep === S.ep && pr.th === th && !pr.used) {
    const k = out.findIndex((l) => l[4] > 0.55 && l[4] < 0.8),
      f = wdFit(pr.o, th);
    out[k >= 0 ? k : 1] = ["🧵 " + pr.nm, Object.assign({}, pr.o), 1, [], Math.max(0.05, Math.min(1, f + 0.02)), th, f];
  }
  return out;
};
{
  const lk6 = lkp;
  lkp = function (k) {
    try {
      const l = S.l4 && S.l4[k];
      if (l && String(l[0]).startsWith("🧵") && S.wdPrep) S.wdPrep.used = 1;
    } catch (e) {}
    return lk6.apply(this, arguments);
  };
}

// ---------- 7. editor de peças (Ateliê e Werk Room) ----------
const WD_TABS = [
  ["👗", "Roupa", ["ft", "op", "oc", "sh", "nl"]],
  ["💇", "Cabelo", ["ws", "wc", "wt", "bg"]],
  ["💍", "Adereços", ["ac", "gf", "er", "nk"]],
  ["💄", "Make", ["cw", "et", "ec", "lc", "mk"]],
];
const WD_VIEWS = [
  ["Frente", 0],
  ["Perfil", 1],
  ["Costas", 3],
  ["Andando", "w"],
  ["Pose", "p"],
];
let WDE = null;
function wdImg(o, dir, fr, q) {
  const k = JSON.stringify(o) + "|" + dir + "|" + fr + (q ? "|b" : "");
  WDE.cache = WDE.cache || {};
  if (WDE.cache[k]) return WDE.cache[k];
  let u = "";
  try {
    u = sprC(q || Q[S.me], dir, fr, o).toDataURL();
  } catch (e) {}
  return (WDE.cache[k] = u);
}
const wdVal = (k, v) => {
  const a = OP[k][1],
    n = a.length,
    i = (((v | 0) % n) + n) % n;
  if (k == "oc") return `<i class=wd-sw style="background:${a[i]}"></i>${WD_CN[i] || ""}`;
  if (k == "wc" || k == "ec" || k == "lc") return `<i class=wd-sw style="background:${a[i]}"></i>`;
  return a[i];
};
// c: { mode:'look'|'werk', th, o, fit0, risk, done(o, fit) }
function wdOpen(c) {
  if (!S || S.me == null) return;
  const e = ce() || {};
  c = c || { mode: "werk" };
  if (!c.th) c.th = e.ball ? "Fantasia" : e.run || "Camp";
  if (!c.o) c.o = c.mode == "werk" ? Object.assign({}, Q[S.me].o) : {};
  WDE = Object.assign({ tab: 0, view: 0, wf: 0, cache: {} }, c, { o: Object.assign({}, c.o), o0: Object.assign({}, c.o) });
  // 4.3 · modo "pair" (desafio de transformação): dois looks editados no mesmo editor, com prévia dupla.
  // c.pair = { oA, oB, q (base da participante), nm, sel } · c.meter(c) devolve [ícone, texto, faixa, 0..1] · c.link(c)
  if (WDE.pair) {
    const p = WDE.pair;
    p.sel = p.sel | 0;
    p.oA0 = Object.assign({}, p.oA);
    p.oB0 = Object.assign({}, p.oB);
    WDE.o = p.sel ? p.oB : p.oA;
    WDE.o0 = p.sel ? p.oB0 : p.oA0;
  }
  let el = document.getElementById("wd6");
  if (!el) {
    el = document.createElement("div");
    el.id = "wd6";
    (document.getElementById("game") || document.body).appendChild(el);
  }
  el.hidden = false;
  wdDraw();
  clearInterval(wdOpen.t);
  wdOpen.t = setInterval(() => {
    if (!WDE || !document.getElementById("wd6") || document.getElementById("wd6").hidden) return clearInterval(wdOpen.t);
    if (WDE.view == 3) {
      WDE.wf = (WDE.wf + 1) % 8;
      wdBig();
    }
  }, 120);
  setTimeout(() => {
    const b = el.querySelector(".wd-go");
    if (b) b.focus({ preventScroll: true });
  }, 60);
}
function wdFitNow() {
  const c = WDE,
    f = wdFit(c.o, c.th);
  if (c.mode == "look" && c.fit0 != null) return Math.max(0.05, Math.min(1, c.fit0 + (f - wdFit(c.o0, c.th))));
  return f;
}
function wdBig() {
  const c = WDE,
    im = document.querySelector("#wd6 .wd-big");
  if (!im) return;
  const v = WD_VIEWS[c.view][1];
  let dir = 0,
    fr = 0;
  if (v === "w") {
    dir = 1;
    fr = 10 + c.wf;
  } else if (v === "p") {
    try {
      fr = POSE4[gaitOf(Q[S.me], Object.assign({}, Q[S.me].o, c.o))] || 4;
    } catch (e) {
      fr = 4;
    }
  } else dir = v;
  if (c.pair) {
    im.src = wdImg(c.pair.oA, dir, fr);
    const i2 = document.querySelector("#wd6 .wd-big2");
    if (i2) i2.src = wdImg(c.pair.oB, dir, fr, c.pair.q);
    return;
  }
  im.src = wdImg(c.o, dir, fr);
}
function wdDraw() {
  const c = WDE,
    el = document.getElementById("wd6");
  if (!c || !el) return;
  const M = c.meter ? c.meter(c) : null,
    f = M ? M[3] : wdFitNow(),
    lf = M || (typeof lkFit == "function" ? lkFit(f) : ["🎯", "", 3]),
    pr = c.pair,
    T = WD6[wdTh(c.th)] || {},
    rows = WD_TABS[c.tab][2]
      .map((k) => {
        const v = c.o[k] | 0,
          inT = wdL(c.th, k).includes(v) && (k != "ac" || v) && (k != "sh" || v),
          bad = wdBad(c.th, k, v);
        return `<div class=wd-row><span class=wd-lb>${OP[k][0]}</span><button type=button class="btn sm wd-ar" aria-label="anterior" onclick="wdCyc('${k}',-1)">◀</button><span class="wd-v${inT ? " in" : bad ? " bad" : ""}">${wdVal(k, v)}${inT ? ' <b title="combina com o tema">🎯</b>' : bad ? ' <b title="destoa do tema">⚠️</b>' : ""}</span><button type=button class="btn sm wd-ar" aria-label="próximo" onclick="wdCyc('${k}',1)">▶</button><button type=button class="btn sm ghost wd-th" title="peça do tema" onclick="wdTheme('${k}')">🎯</button></div>`;
      })
      .join(""),
    look = c.mode == "look" || !!pr;
  el.innerHTML = `<div class=wd role=dialog aria-modal=true aria-label="Guarda-roupa"><header class=wd-h><div class=atl-t><small>${pr ? "💞 Look em dupla · tema da passarela" : look ? "✂️ Ajustar peças · tema da passarela" : "👗 Guarda-roupa · prepare a passarela"}</small><b>${c.th}</b><em class=wd-fam>${T.f || ""}</em></div>${pr ? "" : `<button type=button class="btn sm ghost wd-x" onclick="wdClose()" aria-label="fechar">✖</button>`}</header>
<div class=wd-stage>${pr ? `<div class="wd-spot wd-duo"><button type=button class="wd-who${pr.sel ? "" : " on"}" onclick="wdSel(0)" aria-label="editar o seu look"><img class=wd-big alt="o seu look"><span>👑 ${Q[S.me].n.split(" ")[0]}</span></button><button type=button class="wd-who${pr.sel ? " on" : ""}" onclick="wdSel(1)" aria-label="editar o look da dupla"><img class=wd-big2 alt="o look da dupla"><span>💞 ${pr.nm}</span></button></div>` : `<div class=wd-spot><img class=wd-big alt="prévia do look"></div>`}<div class=wd-views role=tablist>${WD_VIEWS.map((x, k) => `<button type=button class="btn sm${k == c.view ? " on" : " ghost"}" onclick="wdView(${k})">${x[0]}</button>`).join("")}</div>
<div class=wd-fit><span class="atl-fit f${lf[2]}">${lf[0]} ${lf[1]}</span><span class=wd-bar><i style="width:${Math.round(f * 100)}%"></i></span><span class=wd-pc>${Math.round(f * 100)}%</span></div>${M && M[4] ? `<p class=wd-why>${M[4]}</p>` : ""}</div>
<div class=wd-pan><nav class=wd-tabs>${WD_TABS.map((t, k) => `<button type=button class="btn sm${k == c.tab ? " on" : " ghost"}" onclick="wdTab(${k})">${t[0]} ${t[1]}</button>`).join("")}</nav><div class=wd-rows>${rows}</div>
<p class=wd-nm>${wdName(c.o)}</p></div>
<footer class=wd-ft><button type=button class="btn sm ghost" onclick="wdReset()">↺ Desfazer</button><button type=button class="btn sm ghost" onclick="wdMix()">🎲 Combinar no tema</button>${pr ? `<button type=button class="btn sm ghost" onclick="wdLink()">🔗 Ligar à dupla</button>` : ""}${look ? "" : `<button type=button class="btn sm ghost" onclick="wdDay()">🪞 Usar no dia a dia</button><button type=button class="btn sm ghost" onclick="wdProt()">🔒 Proteger o look${S.ap ? "" : " (sem ações)"}</button>`}<button type=button class="btn big wd-go" onclick="wdOk()">${pr ? "✨ Fechar a dupla" : look ? "✨ Vestir este look" : "🧵 Guardar para a passarela"}</button></footer></div>`;
  wdBig();
}
function wdCyc(k, d) {
  const c = WDE;
  if (!c) return;
  const n = OP[k][1].length;
  c.o[k] = ((((c.o[k] | 0) + d) % n) + n) % n;
  if (k == "ac" && c.o.ac == 15) c.o.gf = 0;
  if (typeof snd == "function") snd("tick");
  wdDraw();
}
function wdTheme(k) {
  const c = WDE;
  if (!c) return;
  const L = wdL(c.th, k).filter((v) => v < OP[k][1].length && (k == "ac" || k == "sh" ? v : 1));
  if (!L.length) return;
  const i = L.indexOf(c.o[k] | 0);
  c.o[k] = L[(i + 1) % L.length];
  wdDraw();
}
function wdView(k) {
  WDE.view = k;
  wdDraw();
}
function wdTab(k) {
  WDE.tab = k;
  wdDraw();
}
// 4.3 · desfazer e combinar mudam o look ativo no lugar (no modo dupla, c.o é uma das duas referências)
function wdReset() {
  for (const k of WD_K.concat(["wt", "bg"])) if (k in WDE.o0) WDE.o[k] = WDE.o0[k];
  wdDraw();
}
function wdMix() {
  const c = WDE;
  Object.assign(c.o, wdBuild(S.me, c.th, { tgt: 0.95, avoid: new Set([wdSig(c.o)]) }));
  wdDraw();
}
// 4.3 · modo dupla: escolher quem está sendo vestida e puxar um elemento da outra
function wdSel(k) {
  const c = WDE;
  if (!c || !c.pair) return;
  c.pair.sel = k ? 1 : 0;
  c.o = k ? c.pair.oB : c.pair.oA;
  c.o0 = k ? c.pair.oB0 : c.pair.oA0;
  if (typeof snd == "function") snd("tick");
  wdDraw();
}
function wdLink() {
  const c = WDE;
  if (!c || !c.pair || !c.link) return;
  c.link(c);
  if (typeof snd == "function") snd("tick");
  wdDraw();
}
function wdClose(keep) {
  const el = document.getElementById("wd6");
  if (el) {
    el.hidden = true;
    el.innerHTML = "";
  }
  clearInterval(wdOpen.t);
  const c = WDE;
  WDE = null;
  if (!keep && c && c.cancel) c.cancel();
}
// Werk Room: veste no dia a dia (só roupa, cabelo, adereços e make; o rosto é o dela)
function wdDay() {
  const c = WDE;
  WD_K.concat(["wt", "bg"]).forEach((k) => {
    if (c.o[k] != null) Q[S.me].o[k] = c.o[k];
  });
  if (typeof wmsg == "function") wmsg("🪞 Look do dia trocado!");
  wdClose(1);
  typeof ofPosa == "function" && ofPosa(31, 1.4);
}
function wdProt() {
  wdClose(1);
  if (S.guard && typeof wmsg == "function") return wmsg("🔒 Seu look já está protegido neste episódio");
  if (typeof ofUsa == "function") ofUsa("prot"); // 23.0: fecha a capa e o cadeado de perto (oficina30.js)
  else if (typeof wst == "function") wst("prot");
}
function wdOk() {
  const c = WDE;
  if (!c) return;
  const f = wdFitNow(),
    o = Object.assign({}, c.o);
  if (c.mode == "look") {
    wdClose(1);
    c.done && c.done(o, f);
    return;
  }
  if (c.pair) {
    wdClose(1);
    c.done && c.done(Object.assign({}, c.pair.oA), Object.assign({}, c.pair.oB));
    return;
  }
  S.wdPrep = { ep: S.ep, th: c.th, o, nm: wdName(o), used: 0 };
  if (typeof wmsg == "function") wmsg(`🧵 Look guardado: vai aparecer no Ateliê (${Math.round(f * 100)}% no tema)`);
  wdClose(1);
}
// teclado: com o guarda-roupa aberto, nada vaza para o jogo nem para o Ateliê por baixo
addEventListener(
  "keydown",
  (e) => {
    const el = document.getElementById("wd6");
    if (!WDE || !el || el.hidden) return;
    e.stopPropagation();
    if (e.key == "Escape") {
      e.preventDefault();
      if (!WDE.pair) wdClose();
    } else if (e.key == "ArrowLeft" || e.key == "ArrowRight") {
      if (e.target && e.target.closest && e.target.closest(".wd-row")) return;
      e.preventDefault();
      WDE.view = (WDE.view + (e.key == "ArrowRight" ? 1 : WD_VIEWS.length - 1)) % WD_VIEWS.length;
      wdDraw();
    }
  },
  true,
);

// Ateliê: botão "Ajustar peças" ao lado de "Vestir este look"
{
  const ao6 = atlOpen;
  atlOpen = function (c) {
    const r = ao6.apply(this, arguments);
    try {
      if (c && c.mode == "look") {
        const ft = A.querySelector(".atl-ft"),
          go = ft && ft.querySelector(".atl-go");
        if (go && !ft.querySelector(".wd-adj")) go.insertAdjacentHTML("beforebegin", `<button type=button class="btn sm ghost wd-adj" onclick="wdAdj()">✂️ Ajustar peças</button>`);
      }
    } catch (e) {}
    return r;
  };
}
function wdAdj() {
  const c = ATL;
  if (!c || c.mode != "look" || !S.l4) return;
  const k = c.sel,
    l = S.l4[k];
  if (!l) return;
  ATL = null; // o Ateliê por baixo fica parado enquanto o editor está aberto
  clearTimeout(c.t);
  wdOpen({
    mode: "look",
    th: S.lth || l[5],
    o: l[1],
    fit0: l[4],
    risk: l[2],
    cancel: () => {
      ATL = c;
    },
    done: (o, f) => {
      const ch = JSON.stringify(o) != JSON.stringify(l[1]);
      if (ch) {
        S.l4[k] = [String(l[0]).replace(/^Curinga: /, "") + " ✂️", o, l[2], [], f, l[5], wdFit(o, S.lth || l[5])];
        c.items[k] = Object.assign({}, c.items[k], { o, fit: f });
      }
      ATL = null;
      try {
        document.removeEventListener("keydown", atlKey);
      } catch (e) {}
      if (typeof ATLP != "undefined") ATLP.push(o);
      lkp(k);
    },
  });
}

// Werk Room: a arara abre o guarda-roupa (proteger o look continua lá dentro)
{
  const wo6 = world;
  world = function (cfg) {
    try {
      if (cfg && cfg.kind == "werk" && Array.isArray(cfg.props)) {
        const p = cfg.props.find((x) => /Arara/.test(x.label || ""));
        if (p) {
          p.label = "👗 Arara · guarda-roupa";
          p.use = () => wdOpen({ mode: "werk" });
        }
      }
    } catch (e) {}
    return wo6.apply(this, arguments);
  };
}
