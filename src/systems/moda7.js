// Drag Superstar Brasil 4.3 · moda7.js
// ================= MODA 4.3 =================
// 1. Madame Lantejoula: um guarda-roupa de looks DESENHADOS (não sorteados peça a peça). Cada look é um
//    conjunto completo (silhueta, material, cor, ombro, adereço, peruca, joias e make) com nome e ocasião.
//    O episódio escolhe o look que combina com o tema da passarela e que ainda não saiu na temporada.
//    O rosto é sempre o dela (estilo 3.2): só roupa, cabelo, joias e maquiagem mudam.
// 2. Harmonia dos looks montados por wdBuild: sombra, batom e cor da peruca conversam com a roupa
//    (análogas, complementares ou neutras), e o material não se repete entre as queens da mesma passarela.
// 3. GAMES.transf7: desafio de transformação (Makeover "Mães, Tias e Vizinhos" = EP[6], e "Drag Família").
//    Escolher quem transformar → montar o PAR de looks no guarda-roupa (prévia dupla) → transformação
//    relâmpago (habilidade) → desfile em dupla → nota com 2–3 motivos.

// ---------- utilidades de cor ----------
function md7Hsl(h) {
  try {
    const [r, g, b] = [1, 3, 5].map((i) => parseInt(String(h).slice(i, i + 2), 16) / 255),
      mx = Math.max(r, g, b),
      mn = Math.min(r, g, b),
      l = (mx + mn) / 2,
      d = mx - mn;
    if (!d) return [0, 0, l];
    const s = d / (1 - Math.abs(2 * l - 1));
    let hh = mx == r ? ((g - b) / d) % 6 : mx == g ? (b - r) / d + 2 : (r - g) / d + 4;
    return [(hh * 60 + 360) % 360, s, l];
  } catch (e) {
    return [0, 0, 0.5];
  }
}
// neutra: preto, branco, prata, caramelo apagado (combina com tudo)
const md7Neu = (h) => {
  const [, s, l] = md7Hsl(h);
  return s < 0.22 || l < 0.12 || l > 0.92;
};
const md7Dh = (a, b) => {
  const d = Math.abs(md7Hsl(a)[0] - md7Hsl(b)[0]) % 360;
  return d > 180 ? 360 - d : d;
};
// relação entre duas cores: 'igual' | 'analoga' | 'comp' | 'neutra' | 'choque' | 'livre'
function md7Rel(a, b) {
  if (a == b) return "igual";
  if (md7Neu(a) || md7Neu(b)) return "neutra";
  const d = md7Dh(a, b);
  if (d < 36) return "analoga";
  if (d > 145) return "comp";
  if (d > 62 && d < 118) return "choque";
  return "livre";
}
const md7Col = (k, v) => {
  const a = OP[k][1];
  return a[(((v | 0) % a.length) + a.length) % a.length];
};

// ================= 1. MADAME LANTEJOULA =================
// t: temas em que o look brilha (o primeiro pesa mais) · f: guardado para a final
// Campos: ft op oc sh nl · ac ws wc · nk er gf · cw et ec lc mk
const MAD7 = [
  { n: "Rainha de Lantejoula", f: 1, t: ["Noite de Gala", "Divas", "Realeza", "Alta-Costura"], o: { ft: 10, op: 1, oc: 3, sh: 3, nl: 2, ac: 1, ws: 15, wc: 8, nk: 1, er: 4, gf: 0, cw: 2, et: 4, ec: 3, lc: 4, mk: 2 } },
  { n: "Noite de Ópera", t: ["Realeza", "Terror", "Alta-Costura", "Noite de Gala"], o: { ft: 18, op: 14, oc: 8, sh: 4, nl: 3, ac: 2, ws: 5, wc: 17, nk: 2, er: 4, gf: 0, cw: 2, et: 1, ec: 1, lc: 4, mk: 2 } },
  { n: "Sereia de Pedraria", t: ["Praia e Glamour", "Divas", "Fantasia", "Noite de Gala"], o: { ft: 1, op: 9, oc: 5, sh: 0, nl: 0, ac: 6, ws: 12, wc: 8, nk: 3, er: 4, gf: 0, cw: 1, et: 4, ec: 11, lc: 5, mk: 1 } },
  { n: "Coluna Gráfica", t: ["Preto e Branco", "Alta-Costura", "Realness"], o: { ft: 13, op: 7, oc: 9, sh: 1, nl: 3, ac: 16, ws: 9, wc: 8, nk: 3, er: 3, gf: 0, cw: 4, et: 2, ec: 9, lc: 3, mk: 0 } },
  { n: "Mestre de Cerimônias", t: ["Camp", "Brega Chique", "Noite de Gala", "Realness"], o: { ft: 16, op: 10, oc: 11, sh: 3, nl: 0, ac: 7, ws: 13, wc: 4, nk: 3, er: 4, gf: 0, cw: 2, et: 4, ec: 7, lc: 3, mk: 2 } },
  { n: "Imperatriz das Plumas", t: ["Carnaval", "Fantasia", "Brega Chique", "Divas"], o: { ft: 8, op: 13, oc: 0, sh: 3, nl: 2, ac: 9, ws: 15, wc: 7, nk: 1, er: 4, gf: 0, cw: 2, et: 4, ec: 3, lc: 3, mk: 2 } },
  { n: "Gala Orbital", t: ["Fantasia Futurista", "Neon", "Anos 2000"], o: { ft: 11, op: 15, oc: 11, sh: 3, nl: 3, ac: 15, ws: 7, wc: 9, nk: 3, er: 2, gf: 0, cw: 4, et: 3, ec: 11, lc: 11, mk: 3 } },
  { n: "Bombom de Baile", t: ["Anos 2000", "Camp", "Brega Chique"], o: { ft: 14, op: 1, oc: 1, sh: 2, nl: 2, ac: 4, ws: 2, wc: 3, nk: 2, er: 2, gf: 0, cw: 3, et: 4, ec: 7, lc: 6, mk: 1 } },
  { n: "Viúva de Veludo", t: ["Terror", "Preto e Branco", "Divas"], o: { ft: 5, op: 0, oc: 9, sh: 4, nl: 3, ac: 16, ws: 16, wc: 17, nk: 3, er: 4, gf: 0, cw: 2, et: 1, ec: 9, lc: 10, mk: 2 } },
  { n: "Sol de Verão", t: ["Tropical", "Praia e Glamour", "Festa Junina"], o: { ft: 19, op: 16, oc: 2, sh: 0, nl: 2, ac: 11, ws: 12, wc: 1, nk: 1, er: 2, gf: 0, cw: 1, et: 3, ec: 2, lc: 8, mk: 1 } },
  { n: "Rainha do Arraiá de Gala", t: ["Festa Junina", "Tropical", "Brega Chique"], o: { ft: 15, op: 11, oc: 0, sh: 2, nl: 4, ac: 10, ws: 8, wc: 15, nk: 1, er: 4, gf: 0, cw: 2, et: 3, ec: 7, lc: 3, mk: 1 } },
  { n: "Armadura do Sol", t: ["Fantasia", "Fantasia Futurista", "Materiais Inusitados"], o: { ft: 17, op: 10, oc: 3, sh: 3, nl: 3, ac: 19, ws: 4, wc: 17, nk: 3, er: 4, gf: 0, cw: 4, et: 2, ec: 3, lc: 4, mk: 3 } },
  { n: "Brocado Imperial", f: 1, t: ["Realeza", "Alta-Costura", "Divas"], o: { ft: 10, op: 14, oc: 7, sh: 1, nl: 2, ac: 13, ws: 4, wc: 17, nk: 2, er: 4, gf: 0, cw: 2, et: 1, ec: 6, lc: 7, mk: 2 } },
  { n: "Néon de Madrugada", t: ["Neon", "Anos 2000", "Fantasia Futurista"], o: { ft: 13, op: 8, oc: 5, sh: 3, nl: 0, ac: 6, ws: 13, wc: 3, nk: 3, er: 2, gf: 0, cw: 4, et: 3, ec: 11, lc: 6, mk: 3 } },
  { n: "Sucata de Luxo", t: ["Materiais Inusitados", "Camp", "Fantasia"], o: { ft: 8, op: 4, oc: 13, sh: 3, nl: 3, ac: 12, ws: 10, wc: 6, nk: 3, er: 3, gf: 0, cw: 4, et: 2, ec: 2, lc: 9, mk: 3 } },
  { n: "Carnaval de Ouro", t: ["Carnaval", "Neon", "Tropical"], o: { ft: 12, op: 9, oc: 3, sh: 3, nl: 2, ac: 9, ws: 15, wc: 4, nk: 1, er: 4, gf: 0, cw: 2, et: 4, ec: 10, lc: 6, mk: 2 } },
  { n: "Tapete Vermelho", f: 1, t: ["Noite de Gala", "Divas", "Realness"], o: { ft: 1, op: 1, oc: 0, sh: 0, nl: 0, ac: 2, ws: 12, wc: 17, nk: 2, er: 4, gf: 0, cw: 2, et: 1, ec: 0, lc: 3, mk: 1 } },
  { n: "Xadrez de Vanguarda", t: ["Preto e Branco", "Realness", "Camp", "Alta-Costura"], o: { ft: 7, op: 3, oc: 10, sh: 3, nl: 3, ac: 12, ws: 1, wc: 17, nk: 3, er: 3, gf: 2, cw: 4, et: 2, ec: 9, lc: 3, mk: 0 } },
];
// qual look a Madame veste no episódio ep (o mesmo durante todo o episódio; nunca repete na temporada)
function md7MadIdx(ep, th, fin) {
  const live = typeof S != "undefined" && S && S.qs && S.qs.length,
    U = live ? (S.madU = S.madU && S.madU.sn === S.sn ? S.madU : { sn: S.sn, e: {} }) : { e: {} };
  if (U.e[ep] != null && MAD7[U.e[ep]]) return U.e[ep];
  const used = new Set(Object.keys(U.e).filter((k) => k != ep).map((k) => U.e[k])),
    sn = live ? S.sn | 0 : 0,
    rot = (i) => (i + sn * 5 + ep * 3) % MAD7.length,
    score = (i) => {
      const L = MAD7[i];
      let s = used.has(i) ? 100 : 0;
      const k = th ? L.t.indexOf(th) : -1;
      s += k < 0 ? 10 : k * 1.5;
      if (L.f && !fin) s += 6; // os looks de final ficam guardados
      if (fin && L.f) s -= 4;
      return s + rot(i) * 0.01;
    };
  const best = MAD7.map((x, i) => i).sort((a, b) => score(a) - score(b))[0];
  if (live && th) U.e[ep] = best; // só grava quando o tema do episódio é conhecido
  return best;
}
{
  const ml6 = madLook;
  madLook = function (ep) {
    try {
      const live = typeof S != "undefined" && S && S.qs && S.qs.length;
      if (ep == null) ep = live ? (S.fn ? 8 : S.ep | 0) : 0;
      ep = Math.max(0, ep | 0);
      const cur = live && ep == (S.fn ? 8 : S.ep),
        e = cur ? ce() || {} : {},
        th = cur ? e.run || "" : "",
        fin = cur && !!e.f,
        i = md7MadIdx(ep, th, fin),
        key = "7|" + (live ? S.sn : 0) + "|" + ep + "|" + i + "|" + th;
      if (MADC[key]) return MADC[key];
      const L = MAD7[i],
        o = Object.assign({}, MAD0, L.o, { mnm: L.n });
      // preto e branco manda na roupa: o look vira a versão gráfica dele
      if (th && WD6[th] && WD6[th].oc0 && !L.t.includes(th)) {
        o.oc = [9, 10][ep % 2];
        o.wc = [17, 8][ep % 2];
        o.ec = 9;
      }
      // um aceno ao tema na make (só quando o look não foi pensado para ele)
      if (th && !L.t.includes(th)) {
        const lc = wdL(th, "lc");
        if (lc.length) o.lc = lc[0];
      }
      return (MADC[key] = o);
    } catch (err) {
      return ml6.apply(this, arguments);
    }
  };
}

// ================= 2. HARMONIA DOS LOOKS MONTADOS =================
// Depois que wdBuild escolhe as peças, a make e a peruca são afinadas com a cor da roupa:
// sombra análoga ou complementar, batom que conversa com a roupa, peruca que não "briga" com ela.
function md7Tune(o, rnd) {
  rnd = rnd || Math.random;
  const oc = md7Col("oc", o.oc),
    best = (k, want, keep) => {
      const a = OP[k][1];
      let bi = o[k] | 0,
        bs = -1;
      a.forEach((c, i) => {
        const r = md7Rel(oc, c),
          s = (want.includes(r) ? 2 : r == "choque" ? -2 : 0) + (i == (o[k] | 0) ? keep : 0) + rnd() * 0.6;
        if (s > bs) {
          bs = s;
          bi = i;
        }
      });
      return bi;
    };
  // a sombra: análoga (tom sobre tom) ou complementar (contraste), conforme o estilo de make
  if (md7Rel(oc, md7Col("ec", o.ec)) == "choque") o.ec = best("ec", (o.cw | 0) == 4 || (o.cw | 0) == 3 ? ["comp", "analoga"] : ["analoga", "neutra"], 1);
  if (md7Rel(oc, md7Col("lc", o.lc)) == "choque") o.lc = best("lc", ["analoga", "igual", "neutra"], 1);
  // peruca: se briga com a roupa, vai para um tom vizinho ou neutro (mantém a assinatura quando dá)
  if (md7Rel(oc, md7Col("wc", o.wc)) == "choque") o.wc = best("wc", ["neutra", "analoga", "comp"], 0.5);
  // estampas muito gráficas pedem adereço mais simples; brilho total pede make com brilho
  if ([2, 3, 5, 6, 12].includes(o.op | 0) && [9, 18, 19].includes(o.ac | 0)) o.ac = 0;
  if ([1, 9, 15].includes(o.op | 0) && !(o.et | 0)) o.et = 4;
  return o;
}
{
  const wb6 = wdBuild;
  wdBuild = function (i, th, opt) {
    const o = wb6.apply(this, arguments);
    try {
      md7Tune(o, opt && opt.rnd);
      // variedade de material na mesma passarela: o material de quem já se vestiu pesa contra
      const av = opt && opt.avoid;
      if (av && (o.op | 0) && av.has("op" + o.op)) {
        const L = wdL(wdTh(th), "op").filter((v) => v < OP.op[1].length && !av.has("op" + v) && !wdBad(th, "op", v));
        if (L.length) o.op = L[Math.floor(Math.random() * Math.min(3, L.length))];
      }
      if (av) av.add("op" + (o.op | 0));
    } catch (e) {}
    return o;
  };
}

// ================= 3. DESAFIO DE TRANSFORMAÇÃO (GAMES.transf7) =================
// Participantes: rosto próprio (civ), um desejo (material e cores que são a cara dela) e uma dificuldade
// (timidez: a transformação fica mais apertada). Na "Drag Família" ela herda traços da queen.
const TF7P = {
  viz: [
    { n: "Dona Cida", r: "vizinha costureira", e: "🧵", w: { op: [11, 14, 0], oc: [8, 0, 12] }, dif: 0.12, man: 0, fala: ["Eu costurei a vida inteira. Hoje me costuraram!", "Ninguém da rua vai acreditar.", "Eu disse que floral nunca sai de moda."] },
    { n: "Tia Rosângela", r: "rainha do karaokê", e: "🎤", w: { op: [1, 9, 13], oc: [1, 3, 7] }, dif: 0.02, man: 0, fala: ["Agora sim eu sou a estrela do karaokê!", "Brilho é comigo mesma.", "Me chamem de Tia Lantejoula."] },
    { n: "Seu Jair", r: "vizinho que nunca usou salto", e: "🔧", w: { op: [3, 2, 7], oc: [6, 9, 11] }, dif: 0.24, man: 1, fala: ["Minhas pernas tremem, mas o look não!", "A turma do dominó vai pirar.", "Quem diria: eu, de salto!"] },
  ],
  fam: [
    { n: "Dona Lurdes", r: "sua mãe", e: "💐", w: { op: [11, 0, 9], oc: [12, 0, 8] }, dif: 0.1, man: 0, fam: 1, fala: ["Essa é a minha filha. E essa sou eu!", "Agora eu entendo o seu brilho.", "Vou pendurar essa foto na sala."] },
    { n: "Vó Zezé", r: "sua avó", e: "🧶", w: { op: [14, 6, 11], oc: [7, 8, 3] }, dif: 0.2, man: 0, fam: 1, fala: ["Na minha época não tinha isso. Que pena!", "Oitenta anos e nunca brilhei tanto.", "Agora a família toda é drag."] },
    { n: "Kelly", r: "sua prima", e: "💅", w: { op: [15, 6, 1], oc: [1, 5, 4] }, dif: 0.04, man: 0, fam: 1, fala: ["Prima, a gente nasceu para isso.", "O grupo da família vai explodir.", "Dupla imbatível, né?"] },
  ],
};
const TF7 = { g: null };
const tf7Esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
// rosto e corpo da participante (o rosto nunca muda no editor: só roupa, cabelo, adereços e make)
function tf7Base(P, me) {
  const h = hsh(P.n + (S.sn | 0)),
    m = (Q[me] && Q[me].o) || {},
    o = typeof ro == "function" ? ro() : {};
  Object.assign(o, { civ: 1, fem: P.man ? 0 : 1, ws: P.man ? 7 : [4, 9, 10, 1][h % 4], wc: P.man ? 18 : [15, 14, 18, 16][h % 4], gf: [0, 1, 0][h % 3], ac: 0, mk: 0, cw: 0, et: 0, sh: 0 });
  // na família ela herda traços da queen (pele, olhos, nariz, formato do rosto)
  if (P.fam) ["k", "ic", "ns", "fs", "ez"].forEach((k) => m[k] != null && (o[k] = m[k]));
  return o;
}
// a participante transformada: corpo de drag, rosto dela, look do par
const tf7Drag = (base, oB) => Object.assign({}, base, oB, { civ: 0, fem: 1 });

// ---------- medição da dupla ----------
// devolve {h: harmonia, th: tema, lk: semelhança, ln: elos[], dif: diferenças, cl: choque}
function tf7Measure(oA, oB, th, P) {
  const cA = md7Col("oc", oA.oc),
    cB = md7Col("oc", oB.oc),
    rel = md7Rel(cA, cB),
    ln = [];
  let L = 0;
  if (rel == "igual") (L += 0.3), ln.push("a mesma cor");
  else if (rel == "analoga") (L += 0.22), ln.push("cores irmãs");
  else if (rel == "comp") (L += 0.22), ln.push("cores que se completam");
  else if (rel == "neutra") L += 0.08;
  if ((oA.op | 0) && oA.op == oB.op) (L += 0.25), ln.push("o mesmo material");
  if ((oA.ac | 0) && oA.ac == oB.ac) (L += 0.15), ln.push("o mesmo adereço");
  if (oA.wc == oB.wc) (L += 0.12), ln.push("a mesma cor de peruca");
  if (oA.ec == oB.ec || oA.lc == oB.lc) (L += 0.08), ln.push("a make combinando");
  if ((oA.sh | 0) && oA.sh == oB.sh) (L += 0.08), ln.push("os mesmos ombros");
  if (oA.cw == oB.cw) L += 0.05;
  // diferença: a silhueta pesa em dobro; mesma silhueta E mesma cor/material = uniforme
    const sameFt = (oA.ft | 0) == (oB.ft | 0),
      dif = Math.max(0, ["ft", "ft", "oc", "op", "ws", "ac"].filter((k) => (oA[k] | 0) != (oB[k] | 0)).length - (sameFt && (oA.oc == oB.oc || ((oA.op | 0) && oA.op == oB.op)) ? 2 : 0)),
    cl = rel == "choque",
    conn = Math.min(1, L / 0.55),
    h = Math.max(0, Math.min(1, 0.55 * conn + 0.3 * Math.min(1, dif / 3) + (cl ? 0 : 0.15))),
    thv = (wdFit(oA, th) + wdFit(oB, th)) / 2;
  let lk = 0.12;
  if (P.w.op.includes(oB.op | 0)) lk += 0.45;
  if (P.w.oc.includes(oB.oc | 0)) lk += 0.33;
  if (P.base && P.base.wc == oB.wc) lk += 0.1;
  return { h, th: thv, lk: Math.min(1, lk), ln, dif, cl, conn };
}
// a barra do editor: 0..1 e uma linha curta de retorno (o que liga, o que falta)
function tf7Meter(c) {
  const g = TF7.g,
    m = tf7Measure(c.pair.oA, c.pair.oB, c.th, g.P),
    v = 0.45 * m.h + 0.35 * m.th + 0.2 * m.lk,
    tag = v >= 0.78 ? ["💞", "Dupla de capa", 3] : v >= 0.58 ? ["🔗", "Dupla com ligação", 2] : ["🧩", "Ainda não é dupla", 1],
    bits = [];
  bits.push(m.ln.length ? "🔗 " + m.ln.slice(0, 2).join(" + ") : "🔗 nenhum elo entre os looks");
  if (m.dif <= 1) bits.push("👯 iguais demais: parece uniforme");
  if (m.cl) bits.push("⚠️ as cores brigam");
  if (m.lk >= 0.6) bits.push(`${g.P.e} a cara dela`);
  else bits.push(`${g.P.e} falta a cara dela`);
  return [tag[0], tag[1], tag[2], v, bits.map(tf7Esc).join(" · ")];
}
// "🔗 Ligar à dupla": puxa da outra o próximo elemento que ainda não as liga
function tf7Link(c) {
  const a = c.o,
    b = c.pair.sel ? c.pair.oA : c.pair.oB,
    K = ["oc", "op", "ac", "wc", "ec", "lc", "sh"];
  c._lk = c._lk | 0;
  for (let n = 0; n < K.length; n++) {
    const k = K[(c._lk + n) % K.length];
    if ((b[k] | 0) != (a[k] | 0) && (k != "ac" || b.ac)) {
      a[k] = b[k];
      c._lk = (c._lk + n + 1) % K.length;
      if (k == "ac" && a.ac == 15) a.gf = 0;
      return;
    }
  }
}

// ---------- a tela do jogo (#tf7) ----------
function tf7El() {
  let el = document.getElementById("tf7");
  if (!el) {
    el = document.createElement("div");
    el.id = "tf7";
    (document.getElementById("game") || document.body).appendChild(el);
  }
  el.hidden = false;
  return el;
}
function tf7Hide() {
  const el = document.getElementById("tf7");
  if (el) {
    el.hidden = true;
    el.innerHTML = "";
  }
  cancelAnimationFrame(TF7.raf || 0);
}
const tf7Img = (q, o, dir, fr) => {
  try {
    return sprC(q, dir || 0, fr || 0, o).toDataURL();
  } catch (e) {
    return "";
  }
};
// etapa 1: quem vai ser transformada
function tf7Pick() {
  const g = TF7.g,
    el = tf7El(),
    me = Q[S.me];
  el.innerHTML = `<div class=tf7 role=dialog aria-label="Quem você vai transformar?"><header class=tf7-h><small>${g.fam ? "💞 Drag Família" : "💞 Transformação"} · passarela: <b>${tf7Esc(g.th)}</b></small><b>Quem você vai transformar?</b></header>
<div class=tf7-cands>${g.C.map(
    (P, k) => `<button type=button class=tf7-c onclick="tf7Choose(${k})"><img src="${tf7Img({ o: P.base }, P.base, 0, 0)}" alt=""><b>${P.e} ${tf7Esc(P.n)}</b><small>${tf7Esc(P.r)}</small><span class=tf7-w>ama ${tf7Esc(OP.op[1][P.w.op[0]].toLowerCase())} e ${tf7Esc(WD_CN[P.w.oc[0]])}</span><span class=tf7-d>${"🔥".repeat(1 + Math.round(P.dif * 8))}${P.dif > 0.15 ? " · tímida" : P.dif < 0.05 ? " · solta" : ""}</span></button>`,
  ).join("")}</div>
<p class=tf7-me><img src="${tf7Img(me, null, 0, 0)}" alt=""> ${tf7Esc(me.n)} · ⭐ Costura ${Math.round(SKL("cos"))}</p></div>`;
  setTimeout(() => {
    const b = el.querySelector(".tf7-c");
    if (b) b.focus({ preventScroll: true });
  }, 60);
}
function tf7Choose(k) {
  const g = TF7.g;
  if (!g || g.P) return;
  g.P = g.C[k];
  if (typeof snd == "function") snd("tick");
  tf7Hide();
  // os dois looks de partida: o da queen pelo tema; o dela pelo tema, puxado para o desejo dela
  const oA = wdBuild(S.me, g.th, { tgt: 0.8 }),
    oB = wdBuild(S.me, g.th, { tgt: 0.6, avoid: new Set([wdSig(oA)]) });
  oB.oc = g.P.w.oc[1];
  oB.ws = g.P.base.ws;
  oB.wc = g.P.base.wc;
  g.q2 = { o: g.P.base, n: g.P.n, h: 300 };
  wdOpen({
    mode: "pair",
    th: g.th,
    o: oA,
    pair: { oA, oB, q: { o: Object.assign({}, g.P.base, { civ: 0, fem: 1 }) }, nm: g.P.n.split(" ").slice(-1)[0], sel: 1 },
    meter: tf7Meter,
    link: tf7Link,
    done: (a, b) => {
      g.oA = a;
      g.oB = b;
      g.m = tf7Measure(a, b, g.th, g.P);
      tf7Exec();
    },
  });
}

// etapa 3: a transformação relâmpago — quatro estações; o marcador corre e é preciso parar na faixa.
// Cada erro deixa marca no look final (é o que vai para a passarela da dupla).
const TF7ST = [
  ["🎨", "Pele", ["cw", "mk"]],
  ["👁️", "Olhos e boca", ["et", "ec", "lc", "gf"]],
  ["💇", "Peruca", ["ws", "wc", "wt", "bg", "ac"]],
  ["👗", "Figurino", ["ft", "op", "oc", "sh", "nl", "nk", "er"]],
];
function tf7Exec() {
  const g = TF7.g;
  g.res = [];
  g.st = 0;
  // ATELIÊ (4.3): se o jogo de maquiagem novo existir, ele faz a pele e os olhos; senão, a nossa etapa
  if (typeof mk7Face == "function" && !g.noMk)
    try {
      g.noMk = 1;
      return mk7Face({ maxi: 1, short: 1, q: { o: tf7Drag(g.P.base, g.oB), n: g.P.n }, o: g.oB, th: g.th }, (p) => {
        const v = Math.max(0, Math.min(100, +p || 0)) / 100;
        g.res.push(v, v);
        g.st = 2;
        tf7Beat();
      });
    } catch (e) {
      console.error("[moda] mk7Face", e);
      g.res = [];
      g.st = 0;
    }
  tf7Beat();
}
// o look parcial: o que já foi feito + o que falhou (versão simples)
function tf7Cur(n) {
  const g = TF7.g,
    o = Object.assign({}, g.P.base);
  if (!n) return o;
  Object.assign(o, { civ: 0, fem: 1 });
  for (let k = 0; k < 4; k++) {
    const ks = TF7ST[k][2],
      done = k < n,
      ok = g.res[k] == null || g.res[k] > 0;
    if (!done) {
      // ainda não chegou: roupa simples de camarim (robe na cor dela)
      if (k == 3) Object.assign(o, { ft: 0, op: 0, oc: g.P.w.oc[0], sh: 0, nk: 0, er: 0 });
      continue;
    }
    ks.forEach((x) => g.oB[x] != null && (o[x] = g.oB[x]));
    if (!ok) {
      // falhou: borrou a pele, a sombra saiu sem graça, a peruca ficou a dela, o figurino perdeu o acabamento
      if (k == 0) Object.assign(o, { cw: 0, mk: 0 });
      if (k == 1) Object.assign(o, { et: 0, ec: g.P.base.ec | 0 });
      if (k == 2) Object.assign(o, { ws: g.P.base.ws, wc: g.P.base.wc, ac: 0 });
      if (k == 3) Object.assign(o, { op: 0, sh: 0, nk: 0 });
    }
  }
  return o;
}
function tf7Beat() {
  const g = TF7.g,
    el = tf7El();
  if (g.st >= 4) return tf7Show();
  const k = g.st,
    sk = typeof skf == "function" ? skf("cos") : 0,
    zone = Math.max(0.07, 0.17 + 0.06 * sk - g.P.dif * 0.22 - k * 0.012),
    zc = 0.22 + Math.random() * 0.56;
  g.b = { t0: performance.now(), zone, zc, sp: 0.55 + k * 0.16 + g.P.dif * 0.9, hit: null, tHit: 0 };
  el.innerHTML = `<div class="tf7 tf7-x" role=dialog aria-label="Transformação"><header class=tf7-h><small>💞 Transformação · ${tf7Esc(g.P.n)}</small><b>${TF7ST[k][0]} ${TF7ST[k][1]}</b><span class=tf7-steps>${TF7ST.map((s, i) => `<i class="${i < k ? (g.res[i] > 0 ? "ok" : "bad") : i == k ? "on" : ""}">${s[0]}</i>`).join("")}</span></header>
<div class=tf7-stage><img class=tf7-fig alt=""><canvas class=tf7-bar width=480 height=60 aria-label="marcador"></canvas><b class=tf7-fb aria-live=polite></b></div>
<button type=button class="btn big tf7-go" onclick="tf7Hit()">✨ ${TF7ST[k][1]}</button></div>`;
  el.querySelector(".tf7-fig").src = tf7Img({ o: g.P.base }, tf7Cur(k), 0, 0);
  const cv = el.querySelector(".tf7-bar"),
    X = cv.getContext("2d");
  const loop = () => {
    if (!TF7.g || TF7.g !== g || !g.b || !document.getElementById("tf7") || !cv.isConnected) return;
    const b = g.b,
      t = (performance.now() - b.t0) / 1000,
      ph = t * b.sp,
      x = b.hit ? b.hx : ph % 2 < 1 ? ph % 1 : 1 - (ph % 1);
    X.clearRect(0, 0, 480, 60);
    X.fillStyle = "#14062a";
    X.fillRect(0, 18, 480, 24);
    X.fillStyle = "#3ddc9766";
    X.fillRect((b.zc - b.zone / 2) * 480, 18, b.zone * 480, 24);
    X.fillStyle = "#3ddc97";
    X.fillRect((b.zc - b.zone / 6) * 480, 18, (b.zone / 3) * 480, 24);
    X.fillStyle = b.hit == null ? "#ffd24a" : b.hit > 0.9 ? "#3ddc97" : b.hit > 0 ? "#b9f0c9" : "#ff4d6d";
    X.fillRect(x * 480 - 3, 6, 6, 48);
    // passou 3 vezes sem tocar: a etapa se perde (o tempo do camarim acabou)
    if (b.hit == null && ph > 6) {
      b.hx = x;
      tf7Res(0);
    }
    TF7.raf = requestAnimationFrame(loop);
  };
  cancelAnimationFrame(TF7.raf || 0);
  TF7.raf = requestAnimationFrame(loop);
}
function tf7Hit() {
  const g = TF7.g;
  if (!g || !g.b || g.b.hit != null) return;
  const b = g.b,
    t = (performance.now() - b.t0) / 1000;
  if (t < 0.25) return;
  const ph = t * b.sp,
    x = ph % 2 < 1 ? ph % 1 : 1 - (ph % 1),
    d = Math.abs(x - b.zc);
  b.hx = x;
  tf7Res(d <= b.zone / 6 ? 1 : d <= b.zone / 2 ? 0.7 : 0);
}
function tf7Res(v) {
  const g = TF7.g,
    b = g.b;
  b.hit = v;
  g.res[g.st] = v;
  const fb = document.querySelector("#tf7 .tf7-fb"),
    fig = document.querySelector("#tf7 .tf7-fig");
  if (fb) {
    fb.textContent = v >= 1 ? "PERFEITO!" : v > 0 ? "BOM!" : ["BORROU!", "BORROU!", "TORTA!", "DESCOSTUROU!"][g.st];
    fb.className = "tf7-fb " + (v >= 1 ? "ok" : v > 0 ? "mid" : "bad");
  }
  if (fig) fig.src = tf7Img({ o: g.P.base }, tf7Cur(g.st + 1), 0, v > 0 ? 3 : 0);
  if (typeof snd == "function") snd(v > 0 ? "ok" : "err");
  setTimeout(() => {
    if (TF7.g !== g) return;
    g.st++;
    tf7Beat();
  }, 900);
}
addEventListener(
  "keydown",
  (e) => {
    const k = (e.key || "").toLowerCase();
    // o cartão de intro deste jogo (DOM): E/espaço/Enter começa
    if (typeof MG4 != "undefined" && MG4.on && MG4.on.op && MG4.on.op._tf7 && ["e", " ", "enter"].includes(k) && !e.repeat) {
      e.preventDefault();
      e.stopPropagation();
      return mg4Go();
    }
    const el = document.getElementById("tf7");
    if (!TF7.g || !el || el.hidden) return;
    if (el.querySelector(".tf7-x") && (k == "e" || k == " " || k == "enter")) {
      e.preventDefault();
      e.stopPropagation();
      tf7Hit();
    }
  },
  true,
);

// etapa 4: o desfile em dupla (cena) e a nota
function tf7Show() {
  const g = TF7.g;
  tf7Hide();
  const ex = g.res.reduce((a, b) => a + b, 0) / 4,
    m = g.m,
    oB = tf7Cur(4);
  g.oBf = Object.assign({}, oB);
  // a execução também mexe na harmonia final: o que falhou pode quebrar o elo
  const m2 = tf7Measure(g.oA, Object.assign({}, g.oB, oB), g.th, g.P),
    parts = { h: m2.h, th: m2.th, ex, lk: m2.lk },
    p = Math.round(Math.max(0, Math.min(100, 100 * (0.3 * parts.h + 0.25 * parts.th + 0.3 * parts.ex + 0.15 * parts.lk))));
  g.p = p;
  g.parts = parts;
  // motivos: os mais fortes (bons e ruins), no máximo 3
  const R = [];
  R.push([parts.h - 0.6, parts.h >= 0.7 ? `💞 Dupla de verdade: ${m2.ln.slice(0, 2).join(" e ") || "os looks conversam"}` : m2.dif <= 1 ? "👯 Iguais demais: pareceu uniforme, não dupla" : m2.cl ? "⚠️ As cores das duas brigaram" : "🧩 Faltou um elo entre os dois looks"]);
  R.push([parts.th - 0.65, parts.th >= 0.72 ? `🎯 As duas no tema ${g.th}` : `🎯 Os looks fugiram do tema ${g.th}`]);
  const miss = g.res.map((v, i) => (v > 0 ? null : TF7ST[i][1].toLowerCase())).filter(Boolean);
  R.push([ex - 0.65, ex >= 0.85 ? "⏱️ Transformação no tempo certo" : miss.length ? `⏱️ Deslizes na transformação: ${miss.join(", ")}` : "⏱️ Transformação sem brilho extra"]);
  R.push([parts.lk - 0.55, parts.lk >= 0.6 ? `${g.P.e} ${g.P.n.split(" ").slice(-1)[0]} continuou sendo ela` : `${g.P.e} O look não tinha a cara de ${g.P.n.split(" ").slice(-1)[0]}`]);
  g.why = R.sort((a, b) => Math.abs(b[0]) - Math.abs(a[0]))
    .slice(0, 3)
    .map((r) => [r[0] >= 0 ? "bom" : "ruim", r[1]]);
  // o resultado vira look de verdade
  try {
    S.mx7 = { k: "transf7", ep: S.ep, p, notas: { harmonia: Math.round(parts.h * 100), tema: Math.round(parts.th * 100), execucao: Math.round(ex * 100), semelhanca: Math.round(parts.lk * 100) }, fit: wdFit(g.oA, g.th), par: g.P.n };
    S.tf7 = { ep: S.ep, nm: g.P.n, o: Object.assign({}, g.oA), o2: Object.assign({}, g.P.base, oB) };
    const f = wdFit(g.oA, g.th);
    if (f >= 0.5) S.atLook = { ep: S.ep, nm: "✂️ Look em dupla com " + g.P.n, o: Object.assign({}, g.oA), fit: Math.max(0.05, Math.min(1, f * 0.7 + parts.h * 0.3)), q: ex, used: 0 };
  } catch (e) {}
  const end = () => tf7Card();
  if (typeof CFG != "undefined" && CFG.cine && typeof cinePlay == "function") {
    try {
      return cinePlay(tf7Shots(g), "Desfile em dupla", end);
    } catch (e) {
      console.error("[moda] desfile em dupla", e);
    }
  }
  end();
}
function tf7Shots(g) {
  const A = { o: Object.assign({}, Q[S.me].o, g.oA), n: Q[S.me].n, h: Q[S.me].h },
    B = { o: Object.assign({}, g.P.base, g.oBf), n: g.P.n, h: 300 },
    nmB = g.P.n,
    fala = g.P.fala[(S.ep + (S.sn | 0)) % g.P.fala.length],
    col = "#ff8ad8",
    pose = g.p >= 60,
    W = 2.6;
  const xs = (L) => [L.W * (L.land ? 0.42 : 0.36), L.W * (L.land ? 0.58 : 0.66)];
  return [
    {
      lab: "A revelação",
      d: 2.2,
      jump: 1.6,
      init: () => cSfx("roll"),
      cam: (t, L) => ({ z: 1.05, x: L.W / 2, y: L.b / 2 }),
      bg: (X, t, L) => cBgVoid(X, t, L, "#2a0b3a", L.W / 2, L.b * 0.45, 0),
      draw(X, t, L, sh) {
        const [x1, x2] = xs(L),
          foot = L.land ? L.b - L.h * 0.1 : L.h * 0.62,
          s = L.sF * (L.land ? 0.7 : 0.62),
          k = cCl((t - 0.7) / 0.6);
        cCone(X, x1, -20, foot + 4, 60 * s, "#ffe9a8", 0.45 * k);
        cCone(X, x2, -20, foot + 4, 60 * s, col, 0.4 * k);
        cSpr(X, A, 0, 0, x1, foot, s, 1, 0, 1, 1 - k);
        cSpr(X, B, 0, 0, x2, foot, s, 1, 0, 1, 1 - k);
        if (cAt(sh, "r", t, 0.7)) {
          CINE.fl = Math.max(CINE.fl, 0.35);
          cSfx("cheer");
        }
      },
      ui(X, t, L) {
        cChip(X, L, "💞 DESFILE EM DUPLA", col);
      },
    },
    {
      lab: "Juntas na passarela",
      d: W + 0.3,
      jump: W,
      init: () => cSfx("swoosh"),
      cam: (t, L) => ({ z: cLerp(1.0, 1.08, cEase(t / W)), x: L.W / 2, y: L.b / 2 }),
      bg: (X, t, L) => cBgVoid(X, t, L, "#2a0b3a", L.W / 2, L.b * 0.45, 0),
      draw(X, t, L) {
        const [x1, x2] = xs(L),
          k = cOut(cCl(t / W)),
          f0 = L.land ? L.b - L.h * 0.3 : L.h * 0.45,
          f1 = L.land ? L.b - L.h * 0.08 : L.h * 0.64,
          foot = cLerp(f0, f1, k),
          s = cLerp(L.sF * 0.45, L.sF * (L.land ? 0.74 : 0.66), k),
          fr = t < W ? 10 + (Math.floor(t * 7) % 8) : 31;
        cCone(X, (x1 + x2) / 2, -20, foot + 4, 120 * s, "#ffe9a8", 0.35);
        cSpr(X, A, 0, fr, x1, foot, s, 1, 0, 1);
        cSpr(X, B, 0, t < W ? 10 + ((Math.floor(t * 7) + 4) % 8) : 30, x2, foot, s, 1, 0, 1);
        if (t > 0.3 && t < W && Math.random() < 0.18) cPart("flash", 1, R(L.W * 0.05, L.W * 0.95), R(L.h * 0.2, L.b));
      },
      ui(X, t, L) {
        const bx = L.land ? L.W * 0.06 : 24,
          bw = L.land ? L.W * 0.34 : L.W - 48,
          by = L.land ? L.h * 0.08 : L.h * 0.05;
        cBand(X, L, t, 0.6, `${A.n.split(" ")[0]} & ${nmB}`, `${g.P.r} · tema ${g.th}`, col, bx, by, bw);
      },
    },
    {
      lab: "A pose da dupla",
      d: 1.2 + cRead(fala),
      jump: 0.8 + cRead(fala),
      cam: (t, L) => ({ z: 1.35, x: L.W / 2, y: (L.land ? L.b - L.h * 0.08 : L.h * 0.64) - 34 * L.sF * 0.7 }),
      bg: (X, t, L) => cBgVoid(X, t, L, "#2a0b3a", L.W / 2, L.b * 0.45, 0),
      draw(X, t, L, sh) {
        const [x1, x2] = xs(L),
          foot = L.land ? L.b - L.h * 0.08 : L.h * 0.64,
          s = L.sF * (L.land ? 0.74 : 0.66);
        cCone(X, (x1 + x2) / 2, -20, foot + 4, 120 * s, pose ? "#ffe9a8" : "#9aa0c8", 0.4);
        // dupla bem resolvida posa em espelho; dupla desencontrada posa cada uma para um lado
        cSpr(X, A, pose ? 0 : 1, pose ? 33 : 30, x1, foot, s, 1, 0, 1);
        cSpr(X, B, pose ? 0 : 2, pose ? 33 : 4, x2, foot, s, 1, 0, 1);
        if (cAt(sh, "p", t, 0.2)) {
          CINE.fl = Math.max(CINE.fl, pose ? 0.4 : 0.15);
          if (pose) cPart("spark", 18, (x1 + x2) / 2, foot - 40 * s, { w: 30 * s, h: 24 * s });
        }
      },
      ui(X, t, L) {
        const w = L.land ? L.W * 0.4 : L.W - 40;
        cQuote(X, L, t, 0.4, fala, L.land ? L.W * 0.56 : 20, L.land ? L.h * 0.1 : L.h * 0.72, w, nmB, col);
      },
    },
  ];
}
function tf7Card() {
  const g = TF7.g,
    el = tf7El(),
    A = Object.assign({}, Q[S.me].o, g.oA),
    B = Object.assign({}, g.P.base, g.oBf);
  el.innerHTML = `<div class="tf7 tf7-r" role=dialog aria-label="Resultado da dupla"><header class=tf7-h><small>💞 ${g.fam ? "Drag Família" : "Transformação"} · ${tf7Esc(g.th)}</small><b>${g.p >= 80 ? "Dupla de capa!" : g.p >= 60 ? "Dupla afinada" : g.p >= 40 ? "Dupla desencontrada" : "Transformação desastrosa"}</b><span class=nota>${g.p}</span></header>
<div class=tf7-duo><img src="${tf7Img({ o: A }, A, 0, 33)}" alt="${tf7Esc(Q[S.me].n)}"><img src="${tf7Img({ o: B }, B, 0, 33)}" alt="${tf7Esc(g.P.n)}"></div>
<ul class=tf7-why>${g.why.map(([k, s]) => `<li class=${k}>${tf7Esc(s)}</li>`).join("")}</ul>
${S.atLook && S.atLook.ep === S.ep && /dupla/.test(S.atLook.nm) ? `<p class=tf7-note>👗 O seu look da dupla vai para a arara do camarim.</p>` : ""}
<button type=button class="btn big tf7-ok" onclick="tf7End()">Continuar</button></div>`;
  setTimeout(() => {
    const b = el.querySelector(".tf7-ok");
    if (b) b.focus({ preventScroll: true });
  }, 60);
}
function tf7End() {
  const g = TF7.g;
  if (!g || g.out) return;
  g.out = 1;
  tf7Hide();
  TF7.g = null;
  g.cb && g.cb(g.p);
}

// ---------- registro ----------
GAMES.transf7 = function (o, done) {
  o = o || {};
  tf7Hide();
  const fam = o.v == "fam",
    e = ce() || {},
    th = e.run || "Alta-Costura",
    me = S.me;
  const C = (fam ? TF7P.fam : TF7P.viz).map((P) => Object.assign({}, P, { base: null }));
  C.forEach((P) => (P.base = tf7Base(P, me)));
  TF7.g = { fam, th, C, cb: done, P: null };
  const go = () => tf7Pick();
  try {
    if (typeof mg4Show == "function" && typeof mg4Spec == "function") {
      const sp = mg4Spec("transf7", o),
        seen = typeof mg4Seen == "function" ? mg4Seen() : {};
      return mg4Show(sp, {
        full: !seen[sp.vkey],
        ctx: "MAXI CHALLENGE · EPISÓDIO " + ((S.ep | 0) + 1),
        title: e.t || sp.n,
        _tf7: 1,
        onGo: () => {
          if (typeof mg4Mark == "function") mg4Mark(sp.vkey);
          go();
        },
      });
    }
  } catch (err) {
    console.error("[moda] cartão", err);
  }
  go();
};
// ficha do cartão de intro, ajuda do painel e habilidade
try {
  MG4S.transf7 = { ic: "💞", n: "Transformação em Dupla", cat: "criacao", obj: "Monte dois looks que formem uma dupla e transforme a sua convidada a tempo.", r: ["Escolha quem você vai transformar.", "Vista as duas: diferentes, mas ligadas por algum elemento.", "Na transformação, pare o marcador na faixa verde."], k: [["◀ ▶", "trocar peça"], ["E", "parar o marcador"]], t: [["toque", "trocar peça"], ["toque", "parar o marcador"]], demo: "make", go: "MÃOS À OBRA!", rk: ["Dupla de capa", "Dupla afinada", "Dupla desencontrada"] };
  MG4SV["transf7:fam"] = { n: "Drag Família", obj: "Vista você e alguém da família como dupla e transforme-a a tempo." };
} catch (e) {}
if (typeof SKMAP != "undefined") SKMAP.transf7 = ["cos", "a faixa verde da transformação fica maior"];
if (typeof SYFAM != "undefined") SYFAM.transf7 = "moda";
{
  const gh7 = GH;
  GH = function (k, o) {
    if (k == "transf7") return "Monte o seu look e o da convidada como uma dupla. Depois, transforme-a parando o marcador na faixa verde.";
    return gh7.apply(this, arguments);
  };
}
// os dois desafios de transformação apontam para o jogo novo
try {
  MAXIK[6] = ["transf7", { v: "viz" }];
  const fe = typeof EPN != "undefined" ? EPN.find((x) => x && /Drag Família/.test(x.t || "")) : null;
  if (fe) fe.xk = ["transf7", { v: "fam" }];
} catch (e) {}
// teste no console: tf7Test() (comece uma temporada antes: pick();start(0))
function tf7Test(v) {
  if (!S || !S.qs) return "comece uma temporada";
  GAMES.transf7({ maxi: 1, v: v || "viz" }, (p) => console.log("transf7 p =", p, S.mx7));
}
