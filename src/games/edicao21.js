// =====================================================================================
// edicao21.js · 17.3 · ILHA DE EDIÇÃO: QUEBRA-CABEÇA COM PEÇAS DE VERDADE, CARA DE VHS
// (provas de humor, imitação, roast, comercial, cozinha, marca, novela e terror: as que usam jgMesa)
// -------------------------------------------------------------------------------------
// Uma FITA com uma vaga por parte do roteiro, entre a claquete 🎬 e o FIM. Embaixo de cada vaga, 3 peças
// (4 no All Stars). Cada peça tem:
//   · ENCAIXES: buraco à esquerda e pino à direita (triângulo rosa · bolinha amarela · onda verde ·
//     quadrado lilás). Pino = buraco → ✓; diferente → fresta e ✕. (17.4: sem coringa, confundia.)
//   · CUSTO em moedas 🪙 e um ATRIBUTO com força ●●●○ (os da prova: humor/impacto, drama/medo…).
//     Os dois dependem do seu talento: queen forte paga menos e tira mais força de cada peça.
// Não existe uma fileira "certa" desenhada de propósito: os encaixes são sorteados, a VERBA é curta e a
// emissora faz um PEDIDO por rodada (um atributo vale o dobro, às vezes com verba cortada ou patrocínio).
// A melhor fita é a que dá mais audiência NAQUELA situação: às vezes vale um encaixe torto por uma peça
// fortíssima; às vezes a fileira inteira barata ganha. O IBOPE ao vivo (sem número) mostra o quanto falta.
// Visual de fita VHS (REC, timecode, linhas de varredura) com as cores de cada desafio (ED21T).
// Clique (ou arraste) uma peça para a fita; clique na peça da fita para tirar.
// Teclado: ← → parte · ↑ ↓ peça · E coloca · Backspace tira.
// CONTRATO: jgMesa(g, cfg, done) → { st, key, tick, close };
//   done({ pl, fits, fitAvg, q, orc, prod, auto, slots, jg: { ok, n, frac, prod, ed: 1, combos, ruins, rg } }).
// =====================================================================================
const ED21F = {
  t: { c: "#ff4fa3", n: "triângulo" },
  r: { c: "#ffd24a", n: "bolinha" },
  e: { c: "#2fd4c4", n: "onda" },
  b: { c: "#a98bff", n: "quadrado" },
  x: { c: "#ffffff", n: "coringa" },
};
// cores e enfeite de cada desafio
const ED21T = {
  imita: { ac: "#ffd24a", pc: "#43206a", b1: "#2a1242", b2: "#0b0214", ic: "🎭", tag: "AO VIVO" },
  roast: { ac: "#ff7a2b", pc: "#4a1a0c", b1: "#3a1206", b2: "#0d0302", ic: "🔥", tag: "AO VIVO" },
  veneno: { ac: "#9dff5a", pc: "#26163c", b1: "#18240f", b2: "#05080a", ic: "🐍", tag: "AO VIVO" },
  comercial: { ac: "#3ad1ff", pc: "#123a5c", b1: "#0f3050", b2: "#040c18", ic: "🧴", tag: "INTERVALO" },
  cozinha: { ac: "#ffcf3a", pc: "#4a2a10", b1: "#3a2208", b2: "#0e0703", ic: "🍳", tag: "AO VIVO" },
  marca: { ac: "#ff4fc3", pc: "#3a0e30", b1: "#300a28", b2: "#0a0208", ic: "💋", tag: "INTERVALO" },
  terror: { ac: "#8dff9e", pc: "#1c2a20", b1: "#0d1c12", b2: "#020504", ic: "🧟", tag: "SESSÃO DA MEIA-NOITE" },
  novela: { ac: "#ffb3d6", pc: "#4a1838", b1: "#3a1030", b2: "#0c0208", ic: "🌹", tag: "CAPÍTULO DE HOJE" },
};
const ED21 = { g: null };
const ed21Cl = (v, a, b) => Math.max(a, Math.min(b, v));
const ed21Esc = (s) => (typeof jgEsc == "function" ? jgEsc(s) : String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]));
const ed21Sh = (a) => (typeof h7Sh == "function" ? h7Sh(a) : a.slice().sort(() => Math.random() - 0.5));
const ed21P = (a) => a[Math.floor(Math.random() * a.length)];
const ed21Liga = (r, l) => r == "x" || l == "x" || r == l;
// ---------- desenho das peças (SVG; peça = 200×120, corpo de x 20 a 180, encaixe de y 40 a 80) ----------
function ed21Down(s, x) {
  if (s == "b") return ` L${x + 20} 40 L${x + 20} 80 L${x} 80`;
  if (s == "t") return ` L${x + 22} 60 L${x} 80`;
  if (s == "r") return ` A20 20 0 0 1 ${x} 80`;
  if (s == "e") return ` A10 10 0 0 1 ${x} 60 A10 10 0 0 1 ${x} 80`;
  return ` L${x} 80`;
}
function ed21Up(s, x) {
  if (s == "b") return ` L${x + 20} 80 L${x + 20} 40 L${x} 40`;
  if (s == "t") return ` L${x + 22} 60 L${x} 40`;
  if (s == "r") return ` A20 20 0 0 0 ${x} 40`;
  if (s == "e") return ` A10 10 0 0 0 ${x} 60 A10 10 0 0 0 ${x} 40`;
  return ` L${x} 40`;
}
// o nome em até 2 linhas curtas
function ed21Lin(s, mx) {
  const w = String(s || "").replace(/^Conflito: /, "").split(/\s+/),
    L = [""];
  w.forEach((p) => {
    const a = L[L.length - 1];
    if ((a + " " + p).trim().length <= mx || !a) L[L.length - 1] = (a + " " + p).trim();
    else L.push(p);
  });
  if (L.length > 2) L.splice(1, L.length, (L.slice(1).join(" ").slice(0, mx - 1) + "…").trim());
  return L;
}
// pino/buraco: coringa é uma borda reta com estrela
const ed21Pino = (s, x) => (s == "x" ? `<text class=ed-cor x=${x + 9} y=66>★</text>` : `<path class=ed-pino d="M${x} 40${ed21Down(s, x)} Z" fill="${ED21F[s].c}"/>`);
const ed21Furo = (s, x) => (s == "x" ? `<text class=ed-cor x=${x + 9} y=66>★</text>` : `<path class=ed-furo d="M${x} 80${ed21Up(s, x)}" stroke="${ED21F[s].c}"/>`);
// uma peça inteira em (0,0). big = nas opções de baixo (letra maior, linhas mais curtas)
function ed21Peca(c, big) {
  const nm = ed21Lin(c.n, big ? 11 : 15),
    fs = big ? 23 : 18,
    y0 = nm.length > 1 ? 86 : 94;
  let cu = "";
  if (!c.cost) cu = `<text class=ed-gr x=34 y=27>grátis</text>`;
  else for (let k = 0; k < c.cost; k++) cu += `<circle class=ed-moeda cx=${36 + k * 15} cy=21 r=6.5 />`;
  let at = `<text class="ed-at${c.dobro ? " dobro" : ""}" x=${178 - 11 * 4 - 14} y=28>${c.aic}</text>`;
  for (let k = 0; k < 4; k++) at += `<circle class="ed-pip${k < c.pw ? " on" : ""}" cx=${178 - 11 * (3 - k) - 6} cy=21 r=4 />`;
  return `<g class=ed-pc><path class=ed-body d="M20 4 L180 4 L180 40${ed21Down(c.R, 180)} L180 116 L20 116 L20 80${ed21Up(c.L, 20)} Z"/>
${ed21Pino(c.R, 180)}${ed21Furo(c.L, 20)}${cu}${at}
<text class=ed-ic x=100 y=${nm.length > 1 ? 62 : 66}>${c.ic}</text>${nm.map((t, i) => `<text class=ed-nm x=100 y=${y0 + i * (fs + 1)} style="font-size:${fs}px">${ed21Esc(t)}</text>`).join("")}</g>`;
}

// ---------- 17.4 · TUTORIAL EM PASSOS (usado pela edição e pelas provas de humor/atuação) ----------
// ed21Coach(chave, passos, fim, forçar, onde): na primeira vez de cada chave mostra os passos (com desenho)
// por cima do jogo; o jogo deve ficar parado até fim(). Visto = guardado em dsb_tut17. Robôs (webdriver) pulam.
function ed21Visto(k) {
  try {
    return !!JSON.parse(localStorage.getItem("dsb_tut17") || "{}")[k];
  } catch (e) {
    return false;
  }
}
function ed21Coach(k, P, fim, forca, onde) {
  const bot = typeof navigator != "undefined" && navigator.webdriver && !window.__coachTest;
  if ((!forca && ed21Visto(k)) || bot) return fim && fim(), false;
  const host = onde || document.getElementById("game") || document.body,
    ov = document.createElement("div");
  ov.className = "tut17";
  let i = 0;
  const marca = () => {
    try {
      const o = JSON.parse(localStorage.getItem("dsb_tut17") || "{}");
      o[k] = 1;
      localStorage.setItem("dsb_tut17", JSON.stringify(o));
    } catch (e) {}
  };
  const sai = () => {
    document.removeEventListener("keydown", tec, true);
    ov.remove();
    marca();
    fim && fim();
  };
  const vai = (d) => {
    i += d;
    if (i >= P.length) return sai();
    if (i < 0) i = 0;
    pinta();
  };
  const pinta = () => {
    const p = P[i];
    ov.innerHTML = `<div class=tut-c role=dialog aria-label="${ed21Esc(p.t)}"><header>${typeof PRODQ != "undefined" && typeof av == "function" ? `<span class=tut-pic>${av(PRODQ, 96)}</span>` : ""}<div class=tut-tt><small>Tina Claquete explica</small><h3><b class=tut-ic aria-hidden=true>${p.ic}</b>${ed21Esc(p.t)}</h3></div><span class=tut-n>${i + 1}/${P.length}</span></header>${p.v ? `<div class=tut-v>${p.v}</div>` : ""}<ul class=tut-d>${p.d.map((t) => `<li>${t}</li>`).join("")}</ul><footer>${i ? `<button type=button class="btn ghost" data-t=-1>◀ Voltar</button>` : `<button type=button class="btn ghost" data-t=pula>Pular</button>`}<span class=tut-dots>${P.map((_, j) => `<i class="${j == i ? "on" : ""}"></i>`).join("")}</span><button type=button class=btn data-t=1>${i == P.length - 1 ? "Entendi! ▶" : "Próximo ▶"}</button></footer></div>`;
    const b = ov.querySelector("[data-t='1']");
    b && b.focus({ preventScroll: true });
  };
  ov.addEventListener("click", (ev) => {
    ev.stopPropagation();
    const b = ev.target.closest("[data-t]");
    if (!b) return;
    if (b.dataset.t == "pula") return sai();
    vai(+b.dataset.t);
  });
  ov.addEventListener("pointerdown", (ev) => ev.stopPropagation());
  const tec = (ev) => {
    const k2 = ev.key.toLowerCase();
    if (k2 == "e" || k2 == "enter" || k2 == " " || k2 == "arrowright") vai(1);
    else if (k2 == "arrowleft") vai(-1);
    else if (k2 == "escape") sai();
    else return;
    ev.preventDefault();
    ev.stopPropagation();
  };
  document.addEventListener("keydown", tec, true);
  host.appendChild(ov);
  pinta();
  return true;
}

// 18.0: a fita foi substituída pela Sala de Roteiro (roteiro26.js define o jgMesa); esta fica como jgMesa21
function jgMesa21(g, cfg, done) {
  const SL = cfg.slots,
    N = SL.length,
    first = !(typeof jgSeen == "function" ? jgSeen("ed21") : 0),
    AS = typeof ASM != "undefined" && ASM ? 1 : 0,
    TK = ED21T[cfg.art] ? cfg.art : cfg.modo == "cena" ? "novela" : "imita",
    TH = ED21T[TK],
    sem = (o, k) => {
      const c = Object.assign({}, o);
      delete c[k];
      return c;
    },
    fitOf = (o, k) => {
      if (!o[k]) return 0;
      try {
        const f = cfg.fit(k, o[k], sem(o, k));
        return f == null ? 2 : f;
      } catch (e) {
        return 2;
      }
    },
    nota = (o) => SL.reduce((a, s) => a + fitOf(o, s.k), 0) / N / 3;
  // ---------- 1. atributos da prova (a coerência vem dos encaixes da história, não é atributo) ----------
  const ATR = (cfg.stats || [["hum", "😂", "Humor"], ["imp", "💥", "Impacto"]])
    .filter(([k]) => k != "coe")
    .map(([k, ic, n]) => (TK == "terror" && k == "dra" ? [k, "😱", "Medo"] : [k, ic, n]));
  // talento: comédia usa Humor; cena usa Atuação
  const skN = typeof h7St == "function" ? h7St(cfg.modo == "cena" ? "atu" : "hum") : 55,
    bonus = skN >= 75 ? 1 : skN < 45 ? -1 : 0,
    desc = skN >= 70 ? 1 : skN < 40 ? -1 : 0;
  // ---------- 2. o pedido da emissora (sorteado a cada rodada) ----------
  const ped = ed21P(ATR),
    W = Object.fromEntries(ATR.map(([k]) => [k, k == ped[0] ? 2 : 1]));
  let ORC = (cfg.budget || 7) - (AS ? 1 : 0);
  const giro = ed21P(["", "", "corte", "patro"]);
  if (giro == "corte") ORC -= 1;
  if (giro == "patro") ORC += 1;
  // ---------- 3. as peças: custo e força pelo talento, encaixes sorteados ----------
  const FK = ["t", "r", "e", "b"];
  const NOP = AS ? 4 : 3;
  const COL = SL.map((sl, i) => {
    const op = ed21Sh(cfg.pieces.filter((p) => p.k == sl.k)).slice(0, NOP);
    return op.map((p, j) => {
      const q = p.q || {},
        a = ATR.map(([k]) => [k, (q[k] || 0) + Math.random() * 0.5]).sort((x, y) => y[1] - x[1])[0][0],
        aa = ATR.find((x) => x[0] == a);
      return {
        id: i + ":" + j,
        col: i,
        p,
        ic: p.ic || sl.ic,
        n: p.n,
        a,
        aic: aa[1],
        an: aa[2],
        dobro: a == ped[0],
        pw: ed21Cl(Math.round(q[a] || 1) + bonus + (p.raro ? 1 : 0), 1, 4),
        cost: ed21Cl((p.cost == null ? 1 : p.cost) - desc, 0, 4),
        L: ed21P(FK),
        R: ed21P(FK),
      };
    });
  });
  const s0 = ed21P(FK),
    sN = ed21P(FK);
  // ---------- 4. todas as fitas possíveis: a melhor naquela situação ----------
  const pont = (C) => {
    // C = uma peça por coluna (ou null)
    let J = 0,
      A = 0;
    for (let j = 0; j <= N; j++) {
      const a = j == 0 ? { R: s0 } : C[j - 1],
        b = j == N ? { L: sN } : C[j];
      if (a && b && ed21Liga(a.R, b.L)) J++;
    }
    const pl = {};
    C.forEach((c, i) => c && (pl[SL[i].k] = c.p));
    C.forEach((c) => c && (A += c.pw * W[c.a]));
    const coe = C.every(Boolean) ? nota(pl) : 0;
    return { J, A, coe, sc: 3 * J + A + 4 * coe };
  };
  const todas = () => {
    const L = [];
    const rec = (i, C, cu) => {
      if (cu > ORC) return;
      if (i == N) return L.push(C);
      COL[i].forEach((c) => rec(i + 1, C.concat([c]), cu + c.cost));
    };
    rec(0, [], 0);
    return L;
  };
  let TODAS = todas();
  if (!TODAS.length) {
    // verba curta demais para qualquer fita: a produção libera o mínimo necessário
    ORC = COL.reduce((a, L) => a + Math.min(...L.map((c) => c.cost)), 0);
    TODAS = todas();
  }
  // garante pelo menos uma fita inteira que caiba na verba (sem dizer qual)
  if (!TODAS.some((C) => pont(C).J == N + 1)) {
    const C = ed21P(TODAS);
    C.forEach((c, i) => {
      c.L = i == 0 ? s0 : C[i - 1].R;
    });
    C[N - 1].R = sN;
    for (let i = 1; i < N; i++) C[i].L = C[i - 1].R;
  }
  let BEST = 0;
  TODAS.forEach((C) => (BEST = Math.max(BEST, pont(C).sc)));
  const byId = (id) => {
    const [a, b] = String(id).split(":");
    return COL[+a] && COL[+a][+b];
  };
  const st = { f: Array(N).fill(null), cc: 0, oc: 0, t: Math.round((cfg.time || 75) * (first ? 1.8 : 1.45) * (AS ? 0.85 : 1)), end: 0, novo: -1, kb: 0, tut: first, msg: "" };
  // ---------- 5. conta ----------
  const cur = () => st.f.map((id) => (id ? byId(id) : null));
  const gasto = () => cur().reduce((a, c) => a + (c ? c.cost : 0), 0);
  const juntas = () => {
    const C = cur(),
      J = [];
    for (let j = 0; j <= N; j++) {
      const a = j == 0 ? { R: s0 } : C[j - 1],
        b = j == N ? { L: sN } : C[j];
      J.push(a && b ? (ed21Liga(a.R, b.L) ? 1 : -1) : 0);
    }
    return J;
  };
  const calc = () => {
    const C = cur(),
      J = juntas(),
      ok = J.filter((v) => v > 0).length,
      pl = {};
    C.forEach((c, i) => c && (pl[SL[i].k] = c.p));
    const falta = SL.filter((x) => !pl[x.k]);
    // parte que faltou: a produção põe a pior peça da coluna
    falta.forEach((x) => {
      const i = SL.indexOf(x),
        op = COL[i].map((c) => [fitOf(Object.assign({}, pl, { [x.k]: c.p }), x.k), c.p]).sort((a, b) => a[0] - b[0])[0];
      if (op) pl[x.k] = op[1];
    });
    const P = pont(C),
      rel = BEST > 0 ? ed21Cl(P.sc / BEST, 0, 1) : 0,
      tal = (skN - 55) / 100,
      prod = Math.round(ed21Cl(20 + 80 * rel + tal * 6 - 12 * falta.length, 0, 100));
    return { J, ok, pl, falta, coe: nota(pl), prod, rel, melhor: !falta.length && P.sc >= BEST - 1e-6, inteira: ok == N + 1 };
  };
  // ---------- 6. tela ----------
  const root = typeof h7Root == "function" ? h7Root(g, "ed21") : document.getElementById("game");
  const box = document.createElement("div");
  box.className = "ed ed-" + TK;
  box.style.cssText = `--ac:${TH.ac};--pc:${TH.pc};--b1:${TH.b1};--b2:${TH.b2}`;
  root.innerHTML = "";
  root.appendChild(box);
  const Wd = 160 + 160 * N,
    E = 80 + 160 * N;
  const tc = (t) => {
    const s = Math.max(0, Math.ceil(t));
    return `00:${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  };
  const fita = (R, fim) => {
    // as pontas da fita são os carretéis da VHS
    let h = `<path class=ed-plug d="M2 4 L80 4 L80 40${ed21Down(s0, 80)} L80 116 L2 116 Z"/>${ed21Pino(s0, 80)}<circle class=ed-reel cx=40 cy=60 r=24 /><circle class=ed-reel2 cx=40 cy=60 r=8 /><text class=ed-ic x=40 y=106 style="font-size:16px">🎬</text>`;
    h += `<path class=ed-plug d="M${E} 4 L${E + 78} 4 L${E + 78} 116 L${E} 116 L${E} 80${ed21Up(sN, E)} Z"/>${ed21Furo(sN, E)}<circle class=ed-reel cx=${E + 44} cy=60 r=24 /><circle class=ed-reel2 cx=${E + 44} cy=60 r=8 /><text class=ed-fim x=${E + 44} y=108>FIM</text>`;
    SL.forEach((sl, i) => {
      const id = st.f[i],
        X = 60 + 160 * i;
      if (!id) {
        h += `<g class="ed-vaga${!fim && st.kb && st.cc == i ? " on" : ""}" data-v=${i}><rect x=${X + 24} y=8 width=152 height=104 rx=8 /><text class=ed-ic x=${X + 100} y=54>${sl.ic}</text><text class=ed-vn x=${X + 100} y=86>${ed21Esc(sl.n)}</text></g>`;
        return;
      }
      const dx = R.J[i] < 0 ? 10 : 0;
      h += `<g transform="translate(${X + dx} 0)"><g data-f=${i} class="ed-na${st.novo == i && !fim ? " ed-entra" : ""}">${ed21Peca(byId(id))}</g></g>`;
    });
    R.J.forEach((v, j) => {
      if (!v) return;
      const x = 80 + 160 * j + (v < 0 ? 5 : 0);
      h += `<g class="ed-mk ${v > 0 ? "ok" : "no"}${!fim && st.novo >= 0 && (j == st.novo || j == st.novo + 1) ? " pop" : ""}"><circle cx=${x} cy=60 r=12 /><text x=${x} y=67>${v > 0 ? "✓" : "✕"}</text></g>`;
    });
    return `<svg class=ed-fita viewBox="-4 0 ${Wd + 8} 120" role=img aria-label="fita da edição">${h}</svg>`;
  };
  const pedido = () => {
    const extra = giro == "corte" ? " · ✂️ A emissora cortou a verba!" : giro == "patro" ? " · 💰 Patrocínio: +1 moeda!" : "";
    return `📺 A emissora pediu <b>${ped[1]} ${ed21Esc(ped[2])}</b> hoje: vale o dobro${extra}`;
  };
  const draw = () => {
    if (st.end) return;
    const R = calc(),
      gs = gasto(),
      cols = `grid-template-columns:80fr repeat(${N},160fr) 80fr`;
    const tray = COL.map((L, i) => `<div class=ed-col>${L.map((c, j) => `<button type=button class="ed-op${st.f[i] == c.id ? " usado" : ""}${st.kb && st.cc == i && st.oc == j ? " on" : ""}${st.tut && i == 0 ? " dica" : ""}" data-o="${c.id}" aria-label="${ed21Esc(c.n)}: custa ${c.cost}, ${ed21Esc(c.an)} ${c.pw}"><svg viewBox="0 0 200 120">${ed21Peca(c, 1)}</svg></button>`).join("")}</div>`).join("");
    box.innerHTML = `<div class=ed-osd><span class=ed-rec>● REC</span><b>${TH.ic} ${ed21Esc(cfg.n)}</b><span class=ed-tag>${ed21Esc(TH.tag)}</span><button type=button class=ed-ajuda data-ajuda title="como funciona">❓ Como funciona</button><span class=ed-tm>▶ ${tc(st.t)}</span></div>
<div class=ed-tk><span class=ed-ped>${pedido()}</span>${cfg.brief ? `<span class=ed-brief>${ed21Esc(cfg.brief)}</span>` : ""}<span class=ed-verba title="verba">🪙 ${Array.from({ length: ORC }, (_, k) => `<i class="${k < gs ? "g" : ""}"></i>`).join("")}</span></div>
${st.tut ? `<p class=ed-como>👇 Clique (ou arraste) uma peça de cada coluna para a vaga de cima.</p>` : ""}
<div class=ed-mesa>${fita(R)}<div class=ed-tray style="${cols}"><i></i>${tray}<i></i></div></div>
<footer class=ed-f><div class=ed-ibope><span>📈 Audiência</span><i style="--v:${Math.round(R.rel * 100)}%"></i>${R.melhor ? `<em>★ melhor fita!</em>` : ""}</div><span class=ed-cont>${R.J.map((v) => `<i class="${v > 0 ? "ok" : v < 0 ? "no" : ""}"></i>`).join("")}</span><span class=ed-msg role=status>${ed21Esc(st.msg)}</span><button type=button class=btn data-fim ${R.falta.length ? "disabled" : ""}>${ed21Esc(cfg.cta || "🎬 Gravar!")}</button></footer>`;
    st.novo = -1;
    st.msg = "";
    // as peças de baixo cabem na altura que sobrou (3 fileiras, ou 4 no All Stars)
    const tr = box.querySelector(".ed-tray"),
      nr = Math.max(...COL.map((c) => c.length));
    if (tr) tr.style.setProperty("--ow", Math.max(100, Math.floor(((tr.clientHeight - 8 * (nr - 1)) / nr) * (200 / 120))) + "px");
  };
  // ---------- 7. ações ----------
  const semVerba = (id) => {
    st.msg = "💸 Sem verba! Tire uma peça ou escolha uma mais barata.";
    typeof jgSnd == "function" && jgSnd("miss");
    draw();
    const b = box.querySelector(`[data-o="${id}"]`);
    b && b.classList.add("treme");
  };
  const coloca = (id) => {
    const c = byId(id);
    if (!c || st.end) return;
    if (st.f[c.col] == id) return tira(c.col);
    const antes = st.f[c.col] ? byId(st.f[c.col]).cost : 0;
    if (gasto() - antes + c.cost > ORC) return semVerba(id);
    st.f[c.col] = id;
    st.novo = c.col;
    st.tut = 0;
    const J = juntas(),
      a = J[c.col],
      b = J[c.col + 1];
    typeof jgSnd == "function" && jgSnd(a < 0 || b < 0 ? "miss" : a > 0 && b > 0 ? "hit" : "tick");
    draw();
    if (calc().melhor && typeof jgSnd == "function") setTimeout(() => !st.end && jgSnd("win"), 160);
  };
  const tira = (i) => {
    if (st.f[i] == null) return;
    st.f[i] = null;
    typeof jgSnd == "function" && jgSnd("tick");
    draw();
  };
  // arrastar: a peça segue o mouse; soltar em cima da fita põe na vaga dela
  let dr = null;
  const down = (ev) => {
    const b = ev.target.closest("[data-o]");
    if (!b || st.end || ev.button > 0) return;
    dr = { b, id: b.dataset.o, x: ev.clientX, y: ev.clientY, on: 0, gh: null };
  };
  const move = (ev) => {
    if (!dr) return;
    if (!dr.on && Math.hypot(ev.clientX - dr.x, ev.clientY - dr.y) > 7) {
      dr.on = 1;
      const r = dr.b.getBoundingClientRect();
      dr.gh = document.createElement("div");
      dr.gh.className = "ed-ghost";
      dr.gh.style.cssText = box.style.cssText + `;width:${r.width}px`;
      dr.gh.innerHTML = dr.b.innerHTML;
      document.body.appendChild(dr.gh);
      dr.ox = r.width / 2;
      dr.oy = r.height / 2;
      box.classList.add("arrasta");
      const v = box.querySelector(`[data-v="${byId(dr.id).col}"]`);
      v && v.classList.add("alvo");
    }
    if (dr.on) {
      dr.gh.style.left = ev.clientX - dr.ox + "px";
      dr.gh.style.top = ev.clientY - dr.oy + "px";
    }
  };
  const up = (ev) => {
    if (!dr) return;
    const d = dr;
    dr = null;
    if (!d.on) return;
    d.gh.remove();
    box.classList.remove("arrasta");
    st.semClick = 1;
    setTimeout(() => (st.semClick = 0), 0);
    const el = document.elementFromPoint(ev.clientX, ev.clientY);
    if (el && el.closest && el.closest(".ed-fita")) {
      const c = byId(d.id);
      if (st.f[c.col] != d.id) return coloca(d.id);
    }
    draw();
  };
  box.addEventListener("pointerdown", down);
  window.addEventListener("pointermove", move);
  window.addEventListener("pointerup", up);
  box.addEventListener("click", (ev) => {
    if (st.end || st.semClick) return;
    if (ev.target.closest("[data-fim]")) return fecha(0);
    if (ev.target.closest("[data-ajuda]")) return ajuda(1);
    const o = ev.target.closest("[data-o]");
    if (o) return (st.kb = 0), coloca(o.dataset.o);
    const f = ev.target.closest("[data-f]");
    if (f) return tira(+f.dataset.f);
  });
  // ---------- 8. fim ----------
  const solta = () => {
    window.removeEventListener("pointermove", move);
    window.removeEventListener("pointerup", up);
    if (dr && dr.gh) dr.gh.remove();
    dr = null;
  };
  const fecha = (auto) => {
    if (st.end) return;
    const R = calc();
    if (R.falta.length && !auto) return;
    st.end = 1;
    solta();
    const fits = {};
    SL.forEach((x) => (fits[x.k] = fitOf(R.pl, x.k)));
    const n = N - R.falta.length,
      combos = R.melhor ? ["Melhor fita possível"] : R.inteira ? ["Fita inteira"] : [],
      ruins = R.J.filter((v) => v < 0).length + R.falta.length;
    try {
      typeof jgMark == "function" && jgMark("ed21");
    } catch (e) {}
    const res = { pl: R.pl, fits, fitAvg: R.coe, q: n / N, orc: R.prod, prod: R.prod, auto: !!auto, slots: SL, jg: { ok: n, n: N, frac: n / N, prod: R.prod, ed: 1, combos, ruins, rg: [] } };
    ED21.g = { prod: R.prod, combos };
    // a produção completa o que faltou (a peça mais barata), para a fita final aparecer inteira
    R.falta.forEach((x) => {
      const i = SL.indexOf(x),
        c = COL[i].find((c) => c.p === R.pl[x.k]);
      if (c) st.f[i] = c.id;
    });
    const R2 = calc(),
      est = R.prod >= 90 ? 5 : R.prod >= 76 ? 4 : R.prod >= 62 ? 3 : R.prod >= 46 ? 2 : 1,
      fr = R.melhor ? "A melhor fita possível para hoje!" : R.inteira ? "Tudo encaixou, mas dava para render mais audiência." : ruins == 1 ? "Um encaixe ficou torto." : `${ruins} encaixes ficaram tortos.`;
    box.innerHTML = `<div class=ed-osd><span class=ed-rec off>■ STOP</span><b>${TH.ic} ${ed21Esc(cfg.n)}</b><span class=ed-tag>${ed21Esc(TH.tag)}</span><span class=ed-tm>⏏ ${tc(st.t)}</span></div><div class=ed-res><b>${auto && R.falta.length ? "⏱ Acabou o tempo! A produção completou a fita." : "📼 Fita montada"}</b>${fita(R2, 1)}<div class=ed-est aria-label="${est} de 5 estrelas">${"★".repeat(est)}<em>${"★".repeat(5 - est)}</em></div><p>${fr}</p><button type=button class=btn data-go>${ed21Esc(cfg.cta || "🎬 Gravar!")}</button></div>`;
    if (R.melhor && typeof confetti == "function" && typeof WD != "undefined" && WD) confetti(WD, 40);
    const go = box.querySelector("[data-go]");
    let foi = 0;
    const vai = () => {
      if (foi) return;
      foi = 1;
      done(res);
    };
    go.onclick = vai;
    go.focus({ preventScroll: true });
    st.vai = vai;
  };
  st.COL = COL; // (para os robôs de teste)
  st.s = [s0, sN];
  st.best = () => {
    let b = null,
      bs = -1;
    TODAS.forEach((C) => {
      const v = pont(C).sc;
      if (v > bs) (bs = v), (b = C);
    });
    return b.map((c) => c.id);
  };
  // ---------- tutorial (primeira vez, ou no ❓) ----------
  const ajuda = (forca) => {
    const ex = (L, R, extra) => Object.assign({ ic: "🎭", n: "Peça", cost: 1, pw: 2, aic: ATR[0][1], L, R }, extra || {});
    const par = (A, B, ok) =>
      `<svg viewBox="-4 0 368 120" class=tut-svg><g>${ed21Peca(A)}</g><g transform="translate(${ok ? 160 : 172} 0)">${ed21Peca(B)}</g><g class="ed-mk ${ok ? "ok" : "no"}"><circle cx=${ok ? 180 : 186} cy=60 r=13 /><text x=${ok ? 180 : 186} y=67>${ok ? "✓" : "✕"}</text></g></svg>`;
    const fala = cfg.modo == "cena" ? "a gravação da cena, com a colega" : "o palco, na frente da plateia";
    st.coach = 1;
    ed21Coach(
      "ed",
      [
        { ic: "🧩", t: "Monte a fita", d: ["Cada parte do roteiro tem uma vaga na fita.", "Escolha <b>uma peça de cada coluna</b>: clique nela ou arraste para a vaga de cima.", "Clicou errado? Clique na peça da fita para tirar."] },
        { ic: "🔺", t: "Encaixe certo e encaixe torto", v: `<div class=tut-par>${par(ex("t", "r", { ic: "🎬", n: "Esta" }), ex("r", "b", { ic: "🎭", n: "Encaixa" }), 1)}<small>pino e buraco iguais = ✓</small></div><div class=tut-par>${par(ex("t", "e", { ic: "🎬", n: "Esta" }), ex("b", "r", { ic: "😬", n: "Não" }), 0)}<small>formatos diferentes = ✕</small></div>`, d: ["Olhe a <b>ponta direita</b> de uma peça e a <b>ponta esquerda</b> da próxima.", "Mesmo formato e mesma cor = encaixa. Formato diferente = fica torto e perde audiência."] },
        { ic: "🪙", t: "Moedas e força", v: `<div class=tut-um><svg viewBox="0 0 200 120" class=tut-svg1>${ed21Peca(ex("t", "r", { cost: 2, pw: 3, ic: "💎", n: "Peça forte" }))}</svg><ul><li><span class=tut-m>🟡🟡</span> custo da peça</li><li><span class=tut-m>${ATR[0][1]} ●●●</span> força da peça</li></ul></div>`, d: ["Toda peça custa moedas e a <b>verba</b> (no alto, à direita) é curta: não dá para pegar só as melhores.", "Quanto mais talento a sua queen tem, mais barata e mais forte cada peça fica."] },
        { ic: "📺", t: "O pedido da emissora", d: [`Em cada rodada a emissora pede uma coisa: <b>${ped[1]} ${ed21Esc(ped[2])}</b> vale o dobro hoje.`, "Por isso a melhor fita muda toda vez: às vezes vale um encaixe torto por uma peça muito forte.", "Acompanhe a <b>📈 Audiência</b> embaixo. Cheia = <b>★ melhor fita!</b>"] },
        { ic: "🎬", t: "Gravar", d: ["Com todas as vagas cheias, clique em <b>🎬 Gravar!</b>", `Depois vem ${fala}: o jogo explica na hora.`] },
      ],
      () => {
        st.coach = 0;
        draw();
      },
      forca,
      box,
    );
  };
  draw();
  ajuda(0);
  return {
    st,
    key(k) {
      if (st.coach) return 1;
      if (st.end) return k == "e" || k == "enter" || k == " " ? (st.vai && st.vai(), 1) : 0;
      if (/^arrow(left|right)$|^[ad]$/.test(k)) {
        st.kb = 1;
        st.cc = (st.cc + (/left|^a$/.test(k) ? N - 1 : 1)) % N;
        st.oc = Math.min(st.oc, COL[st.cc].length - 1);
        draw();
        return 1;
      }
      if (/^arrow(up|down)$|^[ws]$/.test(k)) {
        st.kb = 1;
        const n = COL[st.cc].length;
        st.oc = (st.oc + (/up|^w$/.test(k) ? n - 1 : 1)) % n;
        draw();
        return 1;
      }
      if (k == "e" || k == "enter" || k == " ") {
        if (!st.kb) {
          if (!calc().falta.length) fecha(0);
          else (st.kb = 1), draw();
          return 1;
        }
        coloca(COL[st.cc][st.oc].id);
        const nx = st.f.findIndex((x) => x == null);
        if (nx >= 0) (st.cc = nx), (st.oc = 0), draw();
        else st.kb = 0;
        return 1;
      }
      if (k == "backspace") {
        const i = st.f.map((x, n) => (x ? n : -1)).filter((n) => n >= 0).pop();
        if (i != null) tira(i);
        return 1;
      }
      return 0;
    },
    tick(dt) {
      if (st.end || st.coach) return;
      const a = Math.ceil(st.t);
      st.t -= dt;
      if (st.t <= 0) return fecha(1);
      if (Math.ceil(st.t) !== a) {
        const t = box.querySelector(".ed-tm");
        if (t) {
          t.textContent = `▶ ${tc(st.t)}`;
          t.classList.toggle("pouco", st.t < 10);
        }
      }
    },
    close() {
      solta();
      box.remove();
    },
  };
}
// a fita, no resultado da prova (mesmo lugar onde aparecia o cenário montado)
function jgStrip(res) {
  if (!res || !res.jg || !res.jg.ed) return "";
  const j = res.jg;
  return `<div class=jg-strip aria-label="edição"><span class=jg-sum>📼 Edição${j.combos && j.combos.length ? ` · ✦ ${j.combos.map(ed21Esc).join(" · ")}` : j.ruins ? ` · ${j.ruins} encaixe${j.ruins > 1 ? "s" : ""} torto${j.ruins > 1 ? "s" : ""}` : ""}</span>${res.slots.map((s) => `<span class=jg-sp><small>${ed21Esc(s.n)}</small>${res.pl[s.k].ic} ${ed21Esc(res.pl[s.k].n)}</span>`).join("")}</div>`;
}
