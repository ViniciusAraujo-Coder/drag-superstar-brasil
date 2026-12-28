// ================= RECAP 5 (4.1) · "Anteriormente", flashbacks e a eliminação em suspense =================
// Carregado depois de drama4.js e judge5.js. Tudo ESTENDE funções globais por reatribuição (sem ES Modules)
// e usa o diretor de cenas do cine.js (cinePlay, cAt, cSpr, cCrop, cStamp, cQuote…) e os utilitários do drama4.
//
// 1. "ANTERIORMENTE" (syRecap reatribuída): uma retrospectiva de reality em linguagem de ARQUIVO
//    (moldura de TV, linhas de varredura, granulação, contador de fita, data do episódio):
//    vinheta "ANTERIORMENTE…" → 3 a 5 planos curtos escolhidos da crônica (S.chr), do track record (S.hist)
//    → fecho "NESTA SEMANA" (ao vivo) com o desafio novo e o que pesa nele. Depois, o mesmo botão de sempre.
// 2. FLASHBACKS (shF5): lembrança curta (2–4 s) com estilo de memória (lilás, bordas brancas, ondas),
//    sempre com um fato real. No máximo 1 por episódio, e só pegando carona numa cena já aprovada:
//    vitória de quem já venceu antes · volta por cima · rivais/revanche no lip sync · aliada salva · briga antiga.
// 3. ELIMINAÇÃO: d5ElimShots(w, l, t) devolve os planos da eliminação (o gancho "elim" do cine.js, da frente
//    JULGAMENTO, chama esta função). Sequência normal:
//      [lembrança] → tensão (cortes entre as duas) → Madame ("Quando eu apagar a luz…") → APAGA A LUZ (blecaute)
//      → revelação (o holofote volta só em quem fica) → reações → trajetória da eliminada → saída no estilo dela.
//    t == "ds" / "dx": a mesma construção de suspense, com o palco do Brilho Duplo / Apagão Duplo como revelação.
//    t == "as": sem a tensão do par (a vencedora do Legado já escolheu); Madame → apagão → revelação → …
//    Se o gancho ainda montar a eliminação antiga, a injeção em cinePlay troca pelos planos novos (uma vez só).
// 4. SAÍDAS: 6 estilos (triste, revoltada, digna, piada ácida, despedida das amigas, promessa de volta),
//    escolhidos pelo temperamento (cTemp), relações (syRel) e histórico, sem repetir o estilo na temporada.
// Gatilhos de teste no console: d5Test('rec'|'el'|'as'|'ds'|'dx'|'trk'|'fb'|'ex:triste'…|'log').

const D5 = { log: [], el: null, nz: null };

// ---------- sons novos ----------
if (typeof SFX == "object" && typeof sOsc == "function" && typeof sNoise == "function") {
  // "ba-dum-tss" da piada final
  SFX.rim = (t) => {
    sOsc(t, 150, 0.12, "sine", 0.16, 80);
    sOsc(t + 0.16, 130, 0.12, "sine", 0.16, 70);
    sNoise(t + 0.32, 0.4, "highpass", 6500, 0.07);
  };
  // chiado de fita
  SFX.tape = (t) => sNoise(t, 0.3, "bandpass", 2400, 0.05);
}

// ---------- utilidades ----------
const d5Nm = (i) => (Q[i] ? Q[i].n : "?");
const d5N1 = (i) => (Q[i] ? (typeof nm1 == "function" ? nm1(i) : Q[i].n.split(" ")[0]) : "?");
const d5H = (i) => (S && S.hist && S.hist[i]) || [];
const d5Ep = (k) => (k >= 7 || (S.fn && k == S.ep) ? "FINAL" : "EP. " + (k + 1));
const d5Tt = (k) => {
  try {
    if (typeof tlTitle == "function") return tlTitle(k);
    const e = S.epi && typeof EPOOL != "undefined" ? EPOOL[S.epi[k]] : null;
    return e ? e.t : "Episódio " + (k + 1);
  } catch (e) {
    return "Episódio " + (k + 1);
  }
};
// título do desafio vencido: o da crônica (quando houver), senão o do episódio
const d5WinT = (i, k) => {
  const e = (S.chr || []).find((x) => (x.k == "win" || x.k == "mywin") && x.a === i && x.ep == k);
  return (e && e.c) || d5Tt(k);
};
const d5Rel = (x, y) => (typeof syRel == "function" ? syRel(x, y) : "neu");
const d5X2 = (L) => (L.land ? [L.W * 0.38, L.W * 0.62] : [L.W * 0.3, L.W * 0.7]);
const d5Ell = (X, s, w) => {
  s = String(s);
  if (X.measureText(s).width <= w) return s;
  while (s.length > 3 && X.measureText(s + "…").width > w) s = s.slice(0, -1);
  return s + "…";
};

// ---------- fatos: tudo o que a retrospectiva e os flashbacks mostram vem daqui, e é conferido na hora ----------
function d5Chk(f) {
  try {
    if (f.src == "chr") return (S.chr || []).some((e) => e.k == f.k && e.ep == f.ep && e.a === f.a && (f.b == null || e.b === f.b));
    if (f.src == "hist") return d5H(f.i)[f.k] == f.v;
    if (f.src == "lph") return (S.lph || []).some((p) => p[2] == f.ep && p[3] === f.w && p.slice(0, 2).includes(f.a) && p.slice(0, 2).includes(f.b));
    if (f.src == "cnt") return d5H(f.i).slice(0, S.ep).filter((x) => x == f.v).length == f.n;
    if (f.src == "rel") return d5Rel(f.a, f.b) == f.r || (S.pr || []).some((p) => p.includes(f.a) && p.includes(f.b));
    if (f.src == "win") return d5H(f.i)[S.ep - 1] == "WIN";
    if (f.src == "seq") return f.ks.every((k, n) => f.vs[n].split("|").includes(d5H(f.i)[k]));
  } catch (e) {}
  return false;
}
function d5Fact(f) {
  if (!f || !S) return f;
  f.at = S.ep;
  f.sn = S.sn || 1;
  f.ok = d5Chk(f);
  if (!f.ok) console.warn("[recap] fato não conferido", JSON.stringify(f));
  D5.log.push(f);
  if (D5.log.length > 400) D5.log.shift();
  return f;
}

// ================= CAMADAS VISUAIS =================
function d5Tone(X, L, op, col, a) {
  X.save();
  X.globalCompositeOperation = op;
  X.globalAlpha = a;
  X.fillStyle = col;
  X.fillRect(0, 0, L.W, L.H);
  X.restore();
}
// chuvisco de TV (textura pequena ampliada, sem suavização)
function d5Noise(X, L, a) {
  if (a <= 0) return;
  if (!D5.nz) {
    D5.nz = document.createElement("canvas");
    D5.nz.width = 96;
    D5.nz.height = 54;
  }
  const g = D5.nz.getContext("2d");
  if (!g) return;
  const im = g.createImageData(96, 54),
    d = im.data;
  for (let k = 0; k < d.length; k += 4) {
    const v = (Math.random() * 230) | 0;
    d[k] = d[k + 1] = d[k + 2] = v;
    d[k + 3] = 255;
  }
  g.putImageData(im, 0, 0);
  X.save();
  X.globalAlpha = cCl(a);
  X.imageSmoothingEnabled = false;
  X.drawImage(D5.nz, 0, 0, L.W, L.H);
  X.restore();
}
function d5RR(X, x, y, w, h, r) {
  X.moveTo(x + r, y);
  X.arcTo(x + w, y, x + w, y + h, r);
  X.arcTo(x + w, y + h, x, y + h, r);
  X.arcTo(x, y + h, x, y, r);
  X.arcTo(x, y, x + w, y, r);
  X.closePath();
}
// moldura de televisor antigo (a tela de "arquivo")
function d5Bezel(X, L) {
  const lb = Math.round(L.h * 0.055),
    m = Math.max(8, Math.round(Math.min(L.W, L.b) * 0.022)),
    x0 = m,
    y0 = lb + Math.round(m * 0.4),
    x1 = L.W - m,
    y1 = L.b + 50 - lb - Math.round(m * 0.4),
    r = m * 2;
  X.save();
  // vidro curvo: bordas mais escuras
  const g = X.createRadialGradient(L.W / 2, (y0 + y1) / 2, Math.min(L.W, y1 - y0) * 0.35, L.W / 2, (y0 + y1) / 2, Math.max(L.W, y1 - y0) * 0.72);
  g.addColorStop(0, "rgba(0,0,0,0)");
  g.addColorStop(1, "rgba(0,0,0,0.6)");
  X.fillStyle = g;
  X.fillRect(0, 0, L.W, L.H);
  X.beginPath();
  X.rect(0, 0, L.W, L.H);
  d5RR(X, x0, y0, x1 - x0, y1 - y0, r);
  X.fillStyle = "#0d0913";
  X.fill("evenodd");
  X.beginPath();
  d5RR(X, x0, y0, x1 - x0, y1 - y0, r);
  X.strokeStyle = "#3d3050";
  X.lineWidth = 2;
  X.stroke();
  X.restore();
  return { x0, y0, x1, y1 };
}
// ARQUIVO: imagem desbotada, linhas de varredura, granulação, faixa de tracking, moldura e letreiros de fita
function d5Arch(X, L, t, o) {
  o = o || {};
  d5Tone(X, L, "saturation", "#808080", 0.62);
  d5Tone(X, L, "color", "#a9b6d6", 0.14);
  X.fillStyle = "rgba(0,0,0,0.17)";
  for (let y = 0; y < L.b + 50; y += 3) X.fillRect(0, y, L.W, 1);
  X.fillStyle = "rgba(255,255,255,0.07)";
  for (let k = 0; k < 70; k++) X.fillRect(R(0, L.W), R(0, L.b + 50), 2, 1);
  const by = ((t * 0.3 + (o.k || 0) * 0.37) % 1.4) * L.b - L.b * 0.2;
  X.fillStyle = "rgba(255,255,255,0.045)";
  X.fillRect(0, by, L.W, L.b * 0.05);
  const B = d5Bezel(X, L),
    fs = L.fs(L.land ? 24 : 21),
    py = B.y0 + fs + 4,
    px = B.x0 + 12;
  X.font = fs + "px VT323, monospace";
  if (Math.floor(t * 1.6) % 2 == 0) cTxt(X, "●", px, py, "#ff3355", fs);
  cTxt(X, "ARQUIVO", px + fs * 0.75, py, "#e8ffe8", fs);
  if (o.ep) {
    X.font = fs + "px VT323, monospace";
    const s = d5Ell(X, o.ep + (o.sub ? " · " + o.sub : ""), (B.x1 - B.x0) * (L.land ? 0.55 : 0.6));
    cTxt(X, s, B.x1 - 12, py, "#e8ffe8", fs, "right");
  }
  const sec = Math.floor(((o.k || 0) * 47 + t * 1) % 60),
    fr = Math.floor((t * 30) % 30),
    tc = `${snTag()}  00:${String(12 + (o.k || 0) * 3).padStart(2, "0")}:${String(sec).padStart(2, "0")}:${String(fr).padStart(2, "0")}`;
  cTxt(X, tc, px, B.y1 - 10, "#e8ffe8b0", L.fs(L.land ? 20 : 17));
  if (!o.noNoise && t < 0.3) d5Noise(X, L, 0.8 * (1 - t / 0.3));
  return B;
}
// LEMBRANÇA: tom lilás, bordas brancas (como um sonho), ondas na entrada e na saída
function d5Mem(X, L, t, d) {
  d5Tone(X, L, "saturation", "#808080", 0.5);
  d5Tone(X, L, "color", "#bfa8ff", 0.38);
  const g = X.createRadialGradient(L.W / 2, L.b / 2, Math.min(L.W, L.b) * 0.26, L.W / 2, L.b / 2, Math.max(L.W, L.b) * 0.66);
  g.addColorStop(0, "rgba(255,255,255,0)");
  g.addColorStop(1, "rgba(242,234,255,0.92)");
  X.fillStyle = g;
  X.fillRect(0, 0, L.W, L.H);
  for (let k = 0; k < 16; k++) {
    const x = (k * 197 + t * 26) % L.W,
      y = (k * 131 + Math.sin(t + k) * 18 + L.b) % L.b,
      a = 0.25 + 0.25 * Math.sin(t * 3 + k);
    X.fillStyle = `rgba(255,255,255,${a})`;
    X.fillRect(x, y, 2, 2);
  }
  const kin = cCl(1 - t / 0.45),
    kout = cCl((t - (d - 0.4)) / 0.4),
    k = Math.max(kin, kout);
  if (k > 0) {
    X.fillStyle = `rgba(255,255,255,${0.85 * k})`;
    X.fillRect(0, 0, L.W, L.H);
    for (let j = 0; j < 7; j++) {
      const y = (j / 7) * L.b + Math.sin(t * 14 + j * 1.7) * 14;
      X.fillStyle = `rgba(200,180,255,${0.45 * k})`;
      X.fillRect(0, y, L.W, 4);
    }
  }
}
// texto digitado, centralizado e quebrado em linhas
function d5Type(X, L, t, t0, s, cx, y, w, col, sz) {
  if (t < t0 || !s) return 0;
  X.font = sz + "px VT323, monospace";
  const lines = cWrap(X, s, w);
  let left = Math.floor((t - t0) * cPace().cps);
  lines.forEach((l, k) => {
    const part = left >= l.length ? l : l.slice(0, Math.max(0, left));
    left -= l.length + 1;
    if (part) cTxt(X, part, cx, y + k * sz * 0.95, col, sz, "center");
  });
  return lines.length;
}
// título com aberração de cor (fita gasta)
function d5Chroma(X, L, t, t0, s, x, y, sz) {
  if (t < t0) return;
  const k = cCl((t - t0) / 0.2),
    j = (1 - k) * 10 + (Math.random() < 0.08 ? 4 : 0);
  X.save();
  X.font = sz + "px VT323, monospace";
  let f = sz;
  while (f > 20 && X.measureText(s).width > L.W * 0.84) {
    f -= 2;
    X.font = f + "px VT323, monospace";
  }
  X.textAlign = "center";
  X.globalAlpha = 0.7 * k;
  X.fillStyle = "#ff2d55";
  X.fillText(s, x - 3 - j, y);
  X.fillStyle = "#2de1ff";
  X.fillText(s, x + 3 + j, y);
  X.globalAlpha = k;
  cTxt(X, s, x, y, "#ffffff", f, "center");
  X.restore();
}

// ================= PLANOS DA RETROSPECTIVA =================
// estilo de cada tipo de momento: fundo, carimbo, cor e som
const D5K = {
  win: { bg: "gold", st: "VENCEU!", col: "#ffd24a", sfx: "win" },
  come: { bg: "gold", st: "VOLTA POR CIMA!", col: "#ffd24a", sfx: "win" },
  fav: { bg: "pink", st: "FAVORITA DO PÚBLICO", col: "#ff6fae", sfx: "cheer" },
  favlost: { bg: "cold", st: "PERDEU O POSTO", col: "#9fd0ff", sfx: "bottom" },
  low: { bg: "cold", st: "ENTRE AS PIORES", col: "#9fd0ff", sfx: "bottom" },
  lip: { bg: "stage", st: "SOBREVIVEU!", col: "#ff2bd6", sfx: "hit" },
  rivlip: { bg: "stage", st: "LIP SYNC ENTRE RIVAIS", col: "#ff2bd6", sfx: "hit" },
  elim: { bg: "gray", st: "APAGOU A LUZ", col: "#ff2d55", sfx: "sash" },
  as: { bg: "gray", st: "ESCRITA NO BATOM", col: "#ff2d55", sfx: "sash" },
  exp: { bg: "gray", st: "EXPULSA", col: "#ff2d55", sfx: "thud" },
  des: { bg: "cold", st: "DESISTIU", col: "#6a7bd8", sfx: "sash" },
  ret: { bg: "werk", st: "ELA VOLTOU", col: "#3ddc97", sfx: "cheer" },
  fight: { bg: "red", st: "RIVAIS!", col: "#ff4f6a", sfx: "hit" },
  f2r: { bg: "red", st: "AMIZADE AZEDOU", col: "#ff4f6a", sfx: "hit" },
  ask: { bg: "red", st: "NA MIRA", col: "#ff4f6a", sfx: "hit" },
  ally: { bg: "pink", st: "ALIANÇA", col: "#3ddc97", sfx: "pop" },
  r2f: { bg: "pink", st: "PAZ SELADA", col: "#3ddc97", sfx: "pop" },
  rom: { bg: "pink", st: "CLIMA DE ROMANCE", col: "#ff6fae", sfx: "pop" },
  ds: { bg: "gold", st: "BRILHO DUPLO", col: "#ffd24a", sfx: "cheer" },
  dx: { bg: "gray", st: "APAGÃO DUPLO", col: "#b9b3c9", sfx: "bottom" },
  // 4.2 · relações (bonds6.js)
  loss: { bg: "cold", st: "SAUDADE", col: "#9fd0ff", sfx: "bottom" },
  regret: { bg: "cold", st: "SEM DESPEDIDA", col: "#9fd0ff", sfx: "bottom" },
  rivout: { bg: "gray", st: "UMA RIVAL A MENOS", col: "#ff6fae", sfx: "pop" },
  brig: { bg: "red", st: "BARRACO", col: "#ff4f6a", sfx: "hit" },
  betray: { bg: "red", st: "TRAIÇÃO", col: "#ff4f6a", sfx: "hit" },
  allyend: { bg: "red", st: "ALIANÇA DESFEITA", col: "#ff4f6a", sfx: "hit" },
  jeal: { bg: "red", st: "CIÚMES", col: "#7dff9a", sfx: "hit" },
  envy: { bg: "red", st: "INVEJA", col: "#7dff9a", sfx: "hit" },
  romcold: { bg: "cold", st: "O ROMANCE ESFRIOU", col: "#9fd0ff", sfx: "bottom" },
  romback: { bg: "pink", st: "REACENDEU", col: "#ff6fae", sfx: "pop" },
};
// falas curtas (reação, sem afirmar fatos novos)
const D5Q = {
  win: ["Eu vim pra isso.", "Essa vitória tem o meu nome.", "Alguém segura o meu coração!", "Anotem: eu avisei."],
  come: ["Do bottom ao topo, meu bem.", "Me deram como morta. Erraram."],
  fav: ["Gritem mais alto, eu deixo.", "O público sabe o que quer."],
  favlost: ["Eles vão voltar pra mim.", "Popularidade é uma onda. Eu surfo."],
  low: ["Eu sei que posso mais.", "Não era a minha noite.", "Essa semana doeu."],
  lip: ["Dublei pela minha vida.", "Hoje não, querida.", "Ninguém me tira deste palco."],
  fight: ["Isso não vai ficar assim.", "Fala na minha cara.", "Eu não esqueço. Nunca."],
  ally: ["Juntas até o fim.", "Ela é a minha família aqui dentro."],
  rom: ["Meu coração escolheu um lado.", "Não é nada… quer dizer…"],
  ds: ["Ninguém apaga a gente.", "Brilhamos juntas!"],
  ret: ["Voltei. E voltei com fome.", "Sentiram saudade?"],
};
const D5KIND = { win: "win", mywin: "win", come: "come", fav: "fav", favlost: "favlost", surv: "lip", rivlip: "rivlip", elim: "elim", as: "elim", exp: "exp", des: "des", ret: "ret", riv: "fight", f2r: "f2r", ask: "ask", ally: "ally", r2f: "r2f", rom: "rom", ds: "ds", dx: "dx", loss: "loss", regret: "regret", rivout: "rivout", brig: "brig", betray: "betray", allyend: "allyend", jeal: "jeal", envy: "envy", romcold: "romcold", romback: "romback" };
const D5ORD = { win: 0, come: 1, fav: 2, favlost: 3, low: 3, fight: 4, f2r: 4, ask: 4, ally: 5, r2f: 5, rom: 5, lip: 6, rivlip: 6, ds: 7, elim: 8, as: 8, dx: 8, exp: 9, des: 9, ret: 10, loss: 9, regret: 9, rivout: 9, brig: 4, betray: 4, allyend: 4, jeal: 5, envy: 4, romcold: 5, romback: 5 };
const D5TWO = /^(lip|rivlip|fight|f2r|ask|ally|r2f|rom|ds|dx|loss|regret|rivout|brig|betray|allyend|jeal|envy|romcold|romback)$/;
const D5REL = /^(loss|regret|rivout|brig|betray|allyend|jeal|envy|romcold|romback)$/;
// fala curta de reação para os planos de relação (quem fala é e.a; nada de fato novo além do que a tarja diz)
const D5QR = {
  loss: ["O lugar dela no espelho ficou vazio.", "Eu ainda guardo a cadeira dela.", "Ela era a minha família aqui dentro."],
  regret: ["A gente nunca fez as pazes.", "Eu nem dei tchau."],
  rivout: ["Não vou fingir tristeza.", "A Werk Room respira melhor."],
  brig: ["Isso não acaba aqui.", "Fala na minha cara!", "Ela começou. Eu termino."],
  betray: ["Eu confiava nela.", "Na frente da Madame…"],
  allyend: ["Aliança? Era só até ser conveniente.", "Eu não esqueço."],
  jeal: ["Só tô perguntando…", "Logo ela?"],
  envy: ["Os jurados estavam generosos.", "Sorte. Só isso."],
  romcold: ["Achei que a gente tinha algo.", "Tudo bem. Mais ou menos."],
  romback: ["Senti a sua falta.", "Não some mais, tá?"],
};

// um acontecimento da crônica vira um plano
function d5PlanOf(e) {
  let sk = D5KIND[e.k];
  if (!sk || e.a == null || !Q[e.a]) return null;
  if (e.k == "as") sk = "as";
  const two = D5TWO.test(sk) && e.b != null && Q[e.b],
    ids = two ? [e.a, e.b] : [e.a],
    p = { sk, ids, ep: e.ep, cap: e.t, ic: e.ic, fact: { src: "chr", k: e.k, ep: e.ep, a: e.a, b: e.b } };
  if (sk == "lip" || sk == "rivlip") p.w = e.a; // surv / rivlip: a venceu b
  if (sk == "elim" || sk == "as") {
    p.line = (Q[e.a].b || "").trim(); // a frase real de despedida dela
    p.who = e.a;
  } else if (sk == "dx") {
    p.line = (Q[e.a].b || "").trim();
    p.who = e.a;
  } else if (D5REL.test(sk)) {
    p.line = P(D5QR[sk]);
    p.who = e.a;
    if (/^(loss|regret|rivout)$/.test(sk)) p.gone = e.b; // quem saiu aparece apagada
  } else {
    const bank = D5Q[sk] || D5Q[sk == "rivlip" ? "lip" : sk == "f2r" || sk == "ask" ? "fight" : sk == "r2f" ? "ally" : ""];
    if (bank && bank.length && !/^(exp|des)$/.test(sk)) {
      p.line = P(bank);
      p.who = e.a;
    }
  }
  return p;
}
// quem esteve mal na semana passada, mesmo sem entrar na crônica (track record)
function d5HistPlans(prev) {
  const out = [];
  Q.forEach((q, i) => {
    if (d5H(i)[prev] == "LOW") out.push({ sk: "low", ids: [i], ep: prev, cap: `${d5Nm(i)} ficou entre as piores em “${d5Tt(prev)}”`, ic: "▼", line: P(D5Q.low), who: i, fact: { src: "hist", i, k: prev, v: "LOW" } });
  });
  return out;
}
// escolhe de 3 a 5 momentos (variando a cada vez) entre o que realmente aconteceu
function d5RecapPlans() {
  const prev = S.ep - 1,
    C = S.chr || [],
    cand = [];
  C.forEach((e) => {
    if (e.ep == prev && D5KIND[e.k]) cand.push([(e.imp || 1) * 10 + R(0, 12) + (/^(elim|as|dx|ds|exp|des)$/.test(e.k) ? 100 : 0), e]);
    // rivalidades e alianças recentes que continuam valendo nesta semana
    else if (e.ep < prev && e.ep >= prev - 3 && (/^(riv|f2r|r2f|ally|rom|rivlip|ask|brig|betray|allyend|jeal|romcold|romback)$/.test(e.k) ? syIn(e.a) && (e.b == null || syIn(e.b)) : /^(loss|regret)$/.test(e.k) && syIn(e.a) && e.ep >= prev - 1)) cand.push([(e.imp || 1) * 6 + R(0, 12), e]);
  });
  // 4.2: o que já passou na retrospectiva anterior perde prioridade (sem repetir o mesmo plano toda semana)
  const shown = (S.d5sh && S.d5sh.ep === S.ep - 1 && S.d5sh.k) || [],
    key = (e) => e.k + "|" + e.ep + "|" + e.a + "|" + e.b;
  cand.forEach((c) => shown.includes(key(c[1])) && !/^(elim|as|dx|ds|exp|des)$/.test(c[1].k) && (c[0] -= 40));
  const plans = cand
    .sort((x, y) => y[0] - x[0])
    .map(([, e]) => d5PlanOf(e))
    .filter(Boolean)
    .concat(d5HistPlans(prev).sort(() => Math.random() - 0.5));
  const N = Math.min(5, Math.max(3, plans.length >= 6 ? 3 + ((Math.random() * 3) | 0) : plans.length >= 4 ? 4 : 3)),
    out = [],
    seen = {},
    kinds = {};
  plans.forEach((p) => {
    if (out.length >= N) return;
    const kk = p.sk == "rivlip" ? "lip" : p.sk;
    if (kinds[kk] && !/^(elim|as|exp|des)$/.test(kk)) return; // um de cada tipo
    if (p.ids.some((i) => (seen[i] || 0) >= 2)) return; // ninguém aparece mais de duas vezes
    // o mesmo par não aparece duas vezes (sobreviveu + rivais = um plano só)
    if (p.ids.length == 2 && out.some((o) => o.ids.length == 2 && o.ids.includes(p.ids[0]) && o.ids.includes(p.ids[1]))) return;
    kinds[kk] = 1;
    p.ids.forEach((i) => (seen[i] = (seen[i] || 0) + 1));
    out.push(p);
  });
  S.d5sh = { ep: S.ep, k: out.filter((p) => p.fact && p.fact.src == "chr").map((p) => p.fact.k + "|" + p.fact.ep + "|" + p.fact.a + "|" + p.fact.b) };
  return out.sort((a, b) => a.ep - b.ep || (D5ORD[a.sk] || 0) - (D5ORD[b.sk] || 0));
}

// layout dos rostos de um plano (1 ou 2 queens)
function d5Lay(L, n) {
  const cy = L.land ? L.b * 0.5 : L.h * 0.36,
    s = n > 1 ? (L.land ? d4BS(L, 0.5, 0.22) : d4BS(L, 0.27, 0.36)) : L.land ? d4BS(L, 0.6, 0.3) : d4BS(L, 0.34, 0.55),
    xs = n > 1 ? (L.land ? [L.W * 0.37, L.W * 0.63] : [L.W * 0.28, L.W * 0.72]) : [L.W / 2];
  return { cy, s, xs };
}
function d5Bg(p, X, t, L) {
  const K = D5K[p.sk] || D5K.win,
    Y = d5Lay(L, p.ids.length);
  if (K.bg == "gold") cBgVoid(X, t, L, "#7a5200", L.W / 2, Y.cy, 1);
  else if (K.bg == "pink") cBgVoid(X, t, L, "#5a1a4a", L.W / 2, Y.cy, 1);
  else if (K.bg == "cold") {
    cBgVoid(X, t, L, "#0d1d3a", L.W / 2, Y.cy, 0);
    cCone(X, Y.xs[0], -10, L.b, L.W * 0.32, "#9fd0ff", 0.22);
  } else if (K.bg == "gray") cBgVoid(X, t, L, "#2a2036", L.W / 2, Y.cy, 0);
  else if (K.bg == "werk") cBgWerk(X, t, L, 0.7);
  else if (K.bg == "stage") {
    cBgStage(X, t, L);
    X.fillStyle = "rgba(0,0,0,0.45)";
    X.fillRect(-L.W, -L.b, L.W * 3, L.b * 3);
    Y.xs.forEach((x, k) => cCone(X, x, -20, L.b, L.W * 0.26, k ? "#2de1ff" : "#ff2bd6", 0.3));
  } else if (K.bg == "red") {
    X.fillStyle = "#3a0616";
    X.fillRect(-L.W, -L.b, L.W * 3, L.b * 3);
    X.fillStyle = "#5c0d26";
    X.beginPath();
    X.moveTo(-L.W, -L.b);
    X.lineTo(L.W * 0.56, -L.b);
    X.lineTo(L.W * 0.44, L.b * 2);
    X.lineTo(-L.W, L.b * 2);
    X.fill();
  }
}
function d5Fig(p, X, t, L, sh) {
  const Y = d5Lay(L, p.ids.length),
    s = Y.s;
  if (p.ids.length == 1) {
    const i = p.ids[0],
      fade = /^(elim|as|exp|des|favlost)$/.test(p.sk),
      happy = /^(win|come|fav|ret)$/.test(p.sk),
      hop = happy && t > 0.35 && t < 1 ? -Math.abs(Math.sin(t * 9)) * 2 * s : 0;
    X.save();
    X.globalAlpha = fade ? cLerp(1, 0.45, cEase((t - 0.7) / 1.6)) : 1;
    cCrop(X, i, "bust", Y.xs[0], Y.cy + hop, s, 0, happy && t > 0.35 ? cPose(i) : 20);
    X.restore();
    if (happy && cAt(sh, "c", t, 0.35)) cPart(p.sk == "fav" ? "spark" : "conf", p.sk == "fav" ? 20 : 50, Y.xs[0], L.h * 0.12, { w: L.W * 0.25, h: 20 });
    if (p.sk == "fav" && Math.random() < 0.12) cPart("flash", 1, R(L.W * 0.1, L.W * 0.9), R(L.b * 0.2, L.b * 0.8));
    if (fade && Math.random() < 0.08) cPart("dust", 1, Y.xs[0] + R(-14, 14) * s, Y.cy + R(-18, 18) * s);
    if (p.sk == "low" && t > 0.8 && Math.random() < 0.04) cPart("tear", 1, Y.xs[0] + P([-4, 3]) * s, Y.cy - 8 * s);
    return;
  }
  const [a, b] = p.ids,
    close = /^(ally|r2f|rom|ds|dx|romback)$/.test(p.sk),
    fight = /^(fight|f2r|ask|brig|betray|allyend|jeal|envy)$/.test(p.sk),
    lip = /^(lip|rivlip)$/.test(p.sk),
    push = fight ? cEase((t - 0.3) / 1.6) * s * 4 : 0;
  let xa = Y.xs[0] + push,
    xb = Y.xs[1] - push;
  if (close) {
    xa = cLerp(xa, L.W / 2, 0.3);
    xb = cLerp(xb, L.W / 2, 0.3);
  }
  [
    [a, xa, close ? 0 : 2, 0],
    [b, xb, close ? 0 : 1, 1],
  ].forEach(([i, x, dir, k]) => {
    const bob = lip && t < 2.2 ? Math.sin(t * 8 + k * 1.7) * 1.5 * s : 0,
      lost = lip && p.w != null && i !== p.w && t > 1.4;
    X.save();
    X.globalAlpha = p.sk == "dx" ? 0.6 : lost ? cLerp(1, 0.45, cCl((t - 1.4) / 0.6)) : p.gone != null && i === p.gone ? 0.38 : 1;
    cCrop(X, i, "bust", x, Y.cy + bob, s, dir, (p.sk == "ds" || (lip && i === p.w && t > 1.4)) && t > 0.35 ? cPose(i) : lip ? 20 + (Math.floor(t * 4 + k) % 2) : 20);
    X.restore();
  });
  if (fight && t > 0.9) {
    const y = Y.cy - 10 * s;
    X.save();
    X.globalAlpha = 0.5 + 0.5 * Math.random();
    X.strokeStyle = Math.random() < 0.5 ? "#ffd24a" : "#ffffff";
    X.lineWidth = 3;
    X.beginPath();
    X.moveTo(xa + 12 * s, y);
    for (let k = 1; k < 8; k++) X.lineTo(cLerp(xa + 12 * s, xb - 12 * s, k / 8), y + R(-5, 5) * (s / 3));
    X.lineTo(xb - 12 * s, y);
    X.stroke();
    X.restore();
    if (cAt(sh, "f", t, 0.9)) {
      cSfx("hit");
      if (cMot()) CINE.shk = 0.3;
    }
  }
  if (p.sk == "rom" && Math.random() < 0.08) cPart("heart", 1, L.W / 2 + R(-20, 20), Y.cy - 10 * s);
  if ((p.sk == "ally" || p.sk == "r2f") && Math.random() < 0.15) cPart("spark", 1, L.W / 2 + R(-30, 30), Y.cy + R(-20, 20) * s);
  if (p.sk == "ds" && cAt(sh, "c", t, 0.35)) cPart("conf", 70, L.W / 2, L.h * 0.1, { w: L.W * 0.4 });
}
// tarja inferior: o fato (linha 1) e a fala de quem esteve lá (linha 2, digitada)
function d5Lower(X, L, t, t0, o) {
  if (t < t0) return;
  const k = cOut((t - t0) / 0.3),
    x = L.land ? L.W * 0.15 : 16,
    w = L.land ? L.W * 0.7 : L.W - 32,
    y = L.land ? L.b * 0.72 : L.h * 0.6,
    f1 = L.fs(L.land ? 26 : 25),
    f2 = L.fs(28),
    fw = L.fs(19);
  X.font = f1 + "px VT323, monospace";
  const c1 = cWrap(X, (o.ic ? o.ic + " " : "") + o.cap, w - 30).slice(0, 3);
  X.font = f2 + "px VT323, monospace";
  const q = o.line ? cWrap(X, "“" + o.line + "”", w - 30) : [],
    showQ = q.length && t >= o.t1,
    h = 14 + c1.length * f1 * 0.95 + (q.length ? 10 + fw + q.length * f2 * 0.95 : 0) + 8;
  X.save();
  X.translate((1 - k) * -(x + w + 20), 0);
  X.fillStyle = "#0b0214e8";
  X.fillRect(x, y, w, h);
  X.fillStyle = o.col || "#ffd24a";
  X.fillRect(x, y, 5, h);
  X.fillRect(x, y, w, 2);
  let yy = y + 10;
  c1.forEach((l) => {
    cTxt(X, l, x + 18, yy + f1 * 0.8, "#ffe9a8", f1);
    yy += f1 * 0.95;
  });
  if (showQ) {
    yy += 8;
    cTxt(X, o.who != null ? cNm(o.who).toUpperCase() : "", x + 18, yy + fw * 0.8, o.who != null ? cCol(o.who) : "#fff", fw);
    yy += fw;
    let left = Math.floor((t - o.t1) * cPace().cps);
    q.forEach((l) => {
      const part = left >= l.length ? l : l.slice(0, Math.max(0, left));
      left -= l.length + 1;
      cTxt(X, part, x + 18, yy + f2 * 0.8, "#ffffff", f2);
      yy += f2 * 0.95;
    });
  }
  X.restore();
}
function shR5Plan(p, k) {
  const K = D5K[p.sk] || D5K.win,
    line = p.line || "",
    tt = line.length / cPace().cps,
    rd = line ? cRead(line) : 0,
    t1 = 1.35,
    d = line ? t1 + tt + rd * 0.85 + 0.2 : 1.1 + cRead(p.cap) * 0.9,
    cv = k % 4,
    st = p.sk == "lip" && p.fact && p.fact.k == "surv" ? K.st : K.st;
  return {
    lab: `${d5Ep(p.ep)} · ${st.charAt(0) + st.slice(1).toLowerCase()}`,
    d,
    jump: line ? t1 + tt : Math.max(0.8, d - 0.6),
    init: () => cSfx("tape"),
    // movimento de câmera planejado, diferente a cada plano (aproximar, panorâmica, afastar, inclinar)
    cam(t, L) {
      const q = cEase(t / (d + 1));
      if (cv == 0) return { z: cLerp(1.02, 1.14, q), x: L.W / 2, y: L.b / 2 };
      if (cv == 1) return { z: 1.1, x: cLerp(L.W * 0.46, L.W * 0.54, q), y: L.b / 2 };
      if (cv == 2) return { z: cLerp(1.16, 1.02, q), x: L.W / 2, y: L.b / 2 };
      return { z: 1.08, x: L.W / 2, y: cLerp(L.b * 0.46, L.b * 0.53, q) };
    },
    bg: (X, t, L) => d5Bg(p, X, t, L),
    draw(X, t, L, sh) {
      d5Fig(p, X, t, L, sh);
      if (cAt(sh, "s", t, 0.4)) cSfx(K.sfx);
    },
    ui(X, t, L) {
      d5Arch(X, L, t, { ep: d5Ep(p.ep), sub: d5Tt(p.ep), k });
      d4Rubber(X, L, t, 0.4, st, L.W / 2, L.land ? L.h * 0.17 : L.h * 0.13, K.col, L.fs(L.land ? 54 : 44), k % 2 ? 0.08 : -0.1);
      d5Lower(X, L, t, 0.65, { ic: p.ic, cap: p.cap, line, who: p.who, t1, col: K.col });
    },
  };
}
// vinheta de abertura: a TV liga, chuvisco, "ANTERIORMENTE…"
function shR5Open() {
  return {
    lab: "Anteriormente…",
    d: 2.9,
    jump: 1.9,
    init: () => (cSfx("tape"), cSfx("rec")),
    bg(X, t, L) {
      X.fillStyle = "#05030a";
      X.fillRect(-L.W, -L.b, L.W * 3, L.b * 3);
    },
    draw(X, t, L) {
      // fantasmas do elenco passando ao fundo
      if (t > 0.5) {
        const ids = (S.qs || []).slice(0, 8),
          s = Math.max(2, Math.floor(L.sF * 0.6)),
          f = L.land ? L.b * 0.86 : L.h * 0.62;
        ids.forEach((i, k) => cSpr(X, i, 0, 20, ((k + 0.5) / ids.length) * L.W + Math.sin(t * 0.8 + k) * 8, f, s, 0.22, 0, 0, 0.75));
      }
    },
    ui(X, t, L, sh) {
      if (t < 0.45) {
        const k = cOut(t / 0.45),
          h = Math.max(2, L.b * k);
        X.fillStyle = "#000";
        X.fillRect(0, 0, L.W, L.H);
        X.fillStyle = "#ffffff";
        X.globalAlpha = 1 - k * 0.5;
        X.fillRect(0, L.b / 2 - h / 2, L.W, h);
        X.globalAlpha = 1;
        return;
      }
      d5Noise(X, L, t < 0.95 ? cLerp(0.8, 0.12, (t - 0.45) / 0.5) : 0.1);
      d5Arch(X, L, t, { noNoise: 1 });
      if (cAt(sh, "h", t, 0.95)) cSfx("hit");
      d5Chroma(X, L, t, 0.95, "ANTERIORMENTE…", L.W / 2, L.b * 0.46, L.fs(L.land ? 96 : 64));
      cStamp(X, L, t, 1.5, "EM DRAG SUPERSTAR BRASIL", L.W / 2, L.b * 0.46 + L.fs(L.land ? 52 : 40), "#ffd24a", L.fs(L.land ? 34 : 28));
      if (t > 1.9) cTxt(X, `${snLbl()} · até o ${d5Ep(S.ep - 1).toLowerCase().replace("ep.", "episódio")}`, L.W / 2, L.b * 0.46 + L.fs(L.land ? 90 : 72), "#e8ffe8", L.fs(L.land ? 24 : 21), "center");
    },
  };
}
// o que pesa nesta semana (só fatos: track record, relações, vitória da semana passada)
function d5Stakes() {
  const L = [];
  S.qs.forEach((i) => {
    const n = d5H(i).slice(0, S.ep).filter((x) => x == "BOTTOM").length;
    if (n >= 2) L.push([5 + n + R(0, 2), `${i === S.me && !S.spec ? "Você já dublou" : d5N1(i) + " já dublou"} ${n} vezes pela vida.`, [i], { src: "cnt", i, v: "BOTTOM", n }]);
  });
  const pw = S.qs.find((i) => d5H(i)[S.ep - 1] == "WIN");
  if (pw != null) L.push([4 + R(0, 3), `${pw === S.me && !S.spec ? "Você vem" : d5N1(pw) + " vem"} de vitória. Repete?`, [pw], { src: "win", i: pw }]);
  const rp = (S.pr || []).filter((p) => syIn(p[0]) && syIn(p[1]));
  if (rp.length) {
    const [a, b] = P(rp);
    L.push([4 + R(0, 3), `${d5N1(a)} × ${d5N1(b)}: a rivalidade continua.`, [a, b], { src: "rel", a, b, r: "riv" }]);
  } else if (S.riv != null && syIn(S.riv) && syIn(S.me)) L.push([4 + R(0, 3), `Você × ${d5N1(S.riv)}: a rivalidade continua.`, [S.me, S.riv], { src: "rel", a: S.me, b: S.riv, r: "riv" }]);
  // 4.2: quem está se recuperando de uma perda, quem cresce, quem fica para trás
  (S.chr || []).forEach((e) => {
    if (e.k == "loss" && e.ep >= S.ep - 2 && e.ep < S.ep - 1 && syIn(e.a) && !syIn(e.b)) L.push([4 + R(0, 3), `${e.a === S.me && !S.spec ? "Você ainda sente" : d5N1(e.a) + " ainda sente"} a falta de ${d5N1(e.b)}.`, [e.a], { src: "chr", k: "loss", ep: e.ep, a: e.a, b: e.b }]);
  });
  S.qs.forEach((i) => {
    const h1 = d5H(i)[S.ep - 1],
      h0 = d5H(i)[S.ep - 2],
      who = i === S.me && !S.spec ? "Você" : d5N1(i);
    if (/WIN|HIGH/.test(h1 || "") && /LOW|BOTTOM/.test(h0 || "")) L.push([4.5 + R(0, 2), `${who} vem crescendo: do fundo da tabela ao topo.`, [i], { src: "seq", i, ks: [S.ep - 2, S.ep - 1], vs: ["LOW|BOTTOM", "WIN|HIGH"] }]);
    if (/LOW|BOTTOM/.test(h1 || "") && /LOW|BOTTOM/.test(h0 || "")) L.push([4.5 + R(0, 2), `${who} está ficando para trás: duas semanas entre as piores.`, [i], { src: "seq", i, ks: [S.ep - 2, S.ep - 1], vs: ["LOW|BOTTOM", "LOW|BOTTOM"] }]);
  });
  if (!L.length) L.push([1, `${S.qs.length} queens. Uma luz a menos por semana.`, [], null]);
  return L.sort((x, y) => y[0] - x[0]).slice(0, 2);
}
// fecho: corta do arquivo para o AO VIVO, com o desafio desta semana
function shR5Hook() {
  const e = ce(),
    st = d5Stakes(),
    lit = new Set([].concat(...st.map((x) => x[2]))),
    ids = S.qs.slice(),
    pc = cPace(),
    tl0 = 1.6,
    times = [];
  let tt = tl0;
  st.forEach((x) => {
    times.push(tt);
    tt += x[1].length / pc.cps + 1.1;
  });
  st.forEach((x) => x[3] && d5Fact(x[3]));
  const D = Math.max(3.4, tt + 0.2);
  return {
    lab: "Nesta semana",
    d: D,
    jump: Math.max(1.2, tt - 1),
    init: () => cSfx("tape"),
    cam: (t, L) => ({ z: 1 + 0.06 * cEase(t / D), x: L.W / 2, y: L.b * 0.55 }),
    bg(X, t, L) {
      cBgWerk(X, t, L, 0.35);
      X.fillStyle = "rgba(0,0,0,0.45)";
      X.fillRect(-L.W, -L.b, L.W * 3, L.b * 3);
    },
    draw(X, t, L) {
      const n = ids.length,
        sp = (L.W * 0.9) / n,
        s = Math.max(1.4, Math.min(L.sF * 0.6, sp / 21)),
        foot = L.land ? L.b - L.h * 0.08 : L.h * 0.52;
      ids.forEach((i, k) => {
        const x = L.W * 0.05 + sp * (k + 0.5),
          on = lit.has(i) && t > 0.9;
        if (on) cCone(X, x, -20, foot + 4, 40 * s, "#ffd24a", 0.32);
        cSpr(X, i, 0, on ? cPose(i) : 20, x, foot - (k % 2) * 5 * s, s, 1, 0, 1, on ? 0 : 0.72);
      });
    },
    ui(X, t, L) {
      if (t < 0.4) d5Arch(X, L, t, { noNoise: 1 });
      if (t < 0.5) d5Noise(X, L, 0.9 * (1 - t / 0.5));
      if (t > 0.5) {
        cChip(X, L, (Math.floor(t * 1.6) % 2 ? "○" : "●") + " AO VIVO", "#ff2d55");
        cStamp(X, L, t, 0.55, "NESTA SEMANA…", L.W / 2, L.h * 0.15, "#ffffff", L.fs(L.land ? 40 : 32));
        cStamp(X, L, t, 1.0, e.f ? "A GRANDE FINAL" : String(e.t || "").toUpperCase(), L.W / 2, L.h * 0.15 + L.fs(L.land ? 60 : 46), "#ffd24a", L.fs(L.land ? 62 : 44));
        if (e.tag && !e.f && t > 1.3) cTxt(X, String(e.tag), L.W / 2, L.h * 0.15 + L.fs(L.land ? 94 : 74), "#e9e6ff", L.fs(24), "center");
      }
      const y0 = L.land ? L.h * 0.15 + L.fs(150) : L.h * 0.66,
        w = L.land ? L.W * 0.6 : L.W - 36;
      st.forEach((x, k) => {
        if (t < times[k]) return;
        const fs = L.fs(L.land ? 32 : 28),
          y = y0 + k * fs * 1.25;
        X.save();
        X.fillStyle = "#0b0214c0";
        X.globalAlpha = cCl((t - times[k]) / 0.2);
        X.font = fs + "px VT323, monospace";
        const tw = Math.min(w, X.measureText(x[1]).width + 30);
        X.fillRect(L.W / 2 - tw / 2, y - fs * 0.85, tw, fs * 1.15);
        X.restore();
        d5Type(X, L, t, times[k], x[1], L.W / 2, y, w, k ? "#ffffff" : "#ffd24a", fs);
      });
    },
  };
}
function d5RecapShots() {
  if (!S || !S.qs || S.ep < 1) return null;
  const P0 = d5RecapPlans();
  if (P0.length < 2) return null;
  P0.forEach((p) => d5Fact(p.fact));
  return [shR5Open()].concat(P0.map((p, k) => shR5Plan(p, k)), [shR5Hook()]);
}

// mata a narração pendente da tela anterior (seq com tk antigo + o que esperava em CINE.wait)
function d5Kill() {
  try {
    SQ++;
    SQL = [];
    if (CINE.wait) CINE.wait.length = 0;
  } catch (e) {}
}
// ---------- "ANTERIORMENTE": a função do story.js, reatribuída aqui ----------
{
  const rc0 = syRecap;
  syRecap = function () {
    try {
      if (typeof CFG != "undefined" && CFG.cine && S && !S.spec) {
        const shots = d5RecapShots();
        if (shots) {
          S.rcp = S.ep;
          // 4.2 · BUG "a tela antiga volta depois da cutscene": duas causas.
          //  1) a narração (seq) da tela anterior ficava pendurada em CINE.wait e voltava a rodar quando a cena acabava;
          //  2) o "depois" da cena redesenhava o painel antigo do "Anteriormente" (cabeçalho + resumo + botão).
          // Agora: a sequência pendente morre aqui, nada é desenhado por baixo e o fim da cena entra direto na Werk Room.
          d5Kill();
          gm("dock");
          A.innerHTML = "";
          try {
            if (typeof FX != "undefined" && FX.tr) FX.tr.l = "ANTERIORMENTE";
          } catch (e) {}
          typeof auScene == "function" && auScene("recap");
          cinePlay(shots, "Anteriormente", () => {
            // werk() passa pelo story.js sem repetir a retrospectiva (S.rcp == S.ep)
            if (S && S.rcp === S.ep && !S.fin) werk();
          });
          return;
        }
      }
    } catch (e) {
      console.error("[recap] anteriormente", e);
    }
    return rc0.apply(this, arguments);
  };
}

// ================= FLASHBACKS =================
// f: { sk, ids, ep, cap, w, fact }
function shF5(f) {
  const d = 2.1 + Math.min(0.7, cRead(f.cap) * 0.25);
  return {
    lab: "Lembrança",
    d,
    jump: d - 0.5,
    init: () => cSfx("rec"),
    cam: (t, L) => ({ z: cLerp(1.12, 1.02, cEase(t / (d + 1))), x: L.W / 2, y: L.b / 2 }),
    bg: (X, t, L) => d5Bg(f, X, t, L),
    draw: (X, t, L, sh) => d5Fig(f, X, t + 1.4, L, sh), // a lembrança já mostra o desfecho (quem venceu, quem saiu)
    ui(X, t, L, sh) {
      d5Mem(X, L, t, sh.d);
      if (t > 0.3) cChip(X, L, `💭 LEMBRANÇA · ${d5Ep(f.ep)} · ${d5Tt(f.ep)}`, "#bfa8ff");
      if (t > 0.5) {
        const fs = L.fs(L.land ? 32 : 26),
          w = L.land ? L.W * 0.7 : L.W - 40,
          y = L.land ? L.b * 0.84 : L.h * 0.66;
        X.save();
        X.globalAlpha = cCl((t - 0.5) / 0.3);
        X.font = fs + "px VT323, monospace";
        const ls = cWrap(X, f.cap, w);
        X.fillStyle = "#1a0e30c8";
        X.fillRect(L.W / 2 - w / 2 - 12, y - fs, w + 24, ls.length * fs * 0.95 + fs * 0.5);
        ls.forEach((l, k) => cTxt(X, l, L.W / 2, y + k * fs * 0.95, "#ffffff", fs, "center"));
        X.restore();
      }
    },
  };
}
// orçamento: no máximo 1 lembrança por episódio; ela pega carona numa cena já aprovada (não abre outra)
function d5FbOk() {
  if (!S || !S.qs || typeof CFG == "undefined" || !CFG.cine || S.ep < 1 || S.fn) return false;
  const f = (S.d5f = S.d5f && S.d5f.ep === S.ep ? S.d5f : { ep: S.ep, n: 0 });
  return f.n < 1;
}
function d5FbUse(f) {
  S.d5f.n++;
  const c = (S.cine = S.cine || {});
  if (c.ep !== S.ep) {
    c.ep = S.ep;
    c.n = 0;
  }
  c.n++; // conta como cena opcional do episódio (o cineCan fica mais exigente depois)
  d5Fact(f.fact);
}
// já venceu antes
function d5FbWin(i) {
  const ks = d5H(i)
    .slice(0, S.ep)
    .map((x, k) => (x == "WIN" ? k : -1))
    .filter((k) => k >= 0);
  if (!ks.length) return null;
  const k = ks[ks.length - 1];
  return { sk: "win", ids: [i], ep: k, cap: `${d5Nm(i)} venceu “${d5WinT(i, k)}”`, fact: { src: "hist", i, k, v: "WIN" } };
}
// estava mal e virou o jogo
function d5FbCome(i) {
  const k = S.ep - 1,
    r = d5H(i)[k];
  if (r == "LOW") return { sk: "low", ids: [i], ep: k, cap: `${d5Nm(i)} ficou entre as piores`, fact: { src: "hist", i, k, v: "LOW" } };
  if (r != "BOTTOM") return null;
  const p = (S.lph || []).find((x) => x[2] == k && x.slice(0, 2).includes(i));
  if (p && Q[p[0]] && Q[p[1]]) {
    const o = p[0] === i ? p[1] : p[0];
    return { sk: "lip", ids: [i, o], w: p[3], ep: k, cap: `${d5Nm(i)} dublou pela vida contra ${d5Nm(o)}`, fact: { src: "lph", a: i, b: o, ep: k, w: p[3] } };
  }
  return { sk: "low", ids: [i], ep: k, cap: `${d5Nm(i)} foi para o bottom`, fact: { src: "hist", i, k, v: "BOTTOM" } };
}
// as duas já se enfrentaram: revanche no lip sync, ou a briga que volta à tona
function d5FbPair(a, b) {
  const pr = (S.lph || []).filter((p) => p[2] < S.ep && p.slice(0, 2).includes(a) && p.slice(0, 2).includes(b));
  if (pr.length) {
    const p = pr[pr.length - 1],
      w = p[3],
      l = w === a ? b : a;
    return { sk: "lip", ids: [a, b], w, ep: p[2], cap: `${d5Nm(w)} venceu ${d5Nm(l)} no lip sync`, fact: { src: "lph", a, b, ep: p[2], w } };
  }
  const fe = (S.chr || []).filter((e) => /^(riv|f2r|rivlip|ask|brig|betray|allyend|jeal|envy)$/.test(e.k) && e.ep < S.ep && [e.a, e.b].includes(a) && [e.a, e.b].includes(b));
  if (!fe.length) return null;
  const e = fe[fe.length - 1];
  return { sk: e.k == "rivlip" ? "rivlip" : /^(f2r|ask|brig|betray|allyend|jeal|envy)$/.test(e.k) ? e.k : "fight", ids: [e.a, e.b], w: e.k == "rivlip" ? e.a : null, ep: e.ep, cap: e.t, fact: { src: "chr", k: e.k, ep: e.ep, a: e.a, b: e.b } };
}
// aliada salva: a aliança (ou o romance) de quem acabou de ser salva com você
function d5FbAlly(w) {
  const me = S.me;
  if (me == null || w === me || S.spec || !syIn(me) || !/^(ally|rom)$/.test(d5Rel(w, me))) return null;
  const ae = (S.chr || []).filter((e) => /^(ally|r2f|rom)$/.test(e.k) && e.ep < S.ep && [e.a, e.b].includes(w) && [e.a, e.b].includes(me));
  if (!ae.length) return null;
  const e = ae[ae.length - 1];
  return { sk: e.k, ids: [e.a, e.b], ep: e.ep, cap: e.t, fact: { src: "chr", k: e.k, ep: e.ep, a: e.a, b: e.b } };
}
// 4.2: o laço que a eliminada deixa para trás (aliança/romance com quem fica)
function d5FbBond(l) {
  const ae = (S.chr || []).filter((e) => /^(ally|r2f|rom)$/.test(e.k) && e.ep < S.ep && [e.a, e.b].includes(l) && [e.a, e.b].some((x) => x !== l && syIn(x)));
  if (!ae.length) return null;
  const e = ae[ae.length - 1];
  return { sk: e.k, ids: [e.a, e.b], ep: e.ep, cap: e.t, fact: { src: "chr", k: e.k, ep: e.ep, a: e.a, b: e.b } };
}
// tenta encaixar uma lembrança antes da próxima cena que fn abrir
function d5FbInject(f, fn) {
  const r = d4With([shF5(f)], [], fn);
  if (D4.used) d5FbUse(f);
  return r;
}
// vitória no painel: quem já venceu antes, ou quem veio do bottom (substitui o "SEMANA PASSADA" do drama4)
{
  const cf5 = cineFoc;
  cineFoc = function (h) {
    const self = this,
      args = arguments;
    try {
      const m = h && h.match(/data-q="(\d+)" data-t="WIN"/);
      if (m && S && !S.as && !ce().f && d5FbOk()) {
        const i = +m[1],
          prev = d5H(i)[S.ep - 1],
          f = prev == "BOTTOM" || prev == "LOW" ? d5FbCome(i) : Math.random() < 0.85 ? d5FbWin(i) : null;
        if (f) return d5FbInject(f, () => cf5.apply(self, args));
      }
    } catch (e) {
      console.error("[recap] lembrança da vitória", e);
    }
    return cf5.apply(self, args);
  };
}
// lip sync: revanche ou rivais que se reencontram (antes do frente a frente)
{
  const ls5 = lsyn;
  lsyn = function () {
    const self = this,
      args = arguments;
    try {
      const [a, b] = (S && S.ls) || [];
      if (a != null && b != null && !ce().f && d5FbOk()) {
        const f = d5FbPair(a, b);
        if (f) return d5FbInject(f, () => ls5.apply(self, args));
      }
    } catch (e) {
      console.error("[recap] lembrança do lip sync", e);
    }
    return ls5.apply(self, args);
  };
}
// briga antiga que volta à tona antes de um barraco / traição do diretor de drama
{
  const ds5 = d4Shots;
  d4Shots = function (p) {
    const out = ds5.apply(this, arguments);
    try {
      if (out && out.length && p && (p.k == "dr" || p.k == "f2r") && d5FbOk() && Math.random() < 0.7) {
        const f = d5FbPair(p.a, p.b);
        if (f && f.ep < S.ep - 0) {
          d5FbUse(f);
          return [shF5(f)].concat(out);
        }
      }
    } catch (e) {
      console.error("[recap] lembrança do barraco", e);
    }
    return out;
  };
}

// ================= ELIMINAÇÃO =================
const D5H = {
  n: [
    "Quando eu apagar a luz, uma de vocês ficará no escuro. A outra continua brilhando.",
    "Duas queens. Um holofote. Quando a luz voltar, só uma estará nele.",
    "Respirem fundo. Quando eu apagar a luz, a decisão está tomada.",
    "Eu vou apagar a luz. E quando ela voltar… uma de vocês já terá ido.",
  ],
  as: ["A vencedora do Legado escreveu um nome no batom. Quando eu apagar a luz, ele será revelado.", "Um nome foi escrito no batom. Apaguem a luz."],
  dd: ["Quando eu apagar a luz, vocês vão saber o que eu decidi. E talvez não seja o que esperam.", "Hoje eu não vou seguir o roteiro. Apaguem a luz.", "Eu olhei para as duas por muito tempo. Agora… apaguem a luz."],
};
// a música conta a eliminação: suspense → silêncio total no blecaute → a balada entra depois do nome.
// d5Mus() cala; d5Mus("ballad") volta com a faixa. Pular a cena não quebra: a tela seguinte pede a música dela (auScene)
function d5Mus(k) {
  try {
    if (!k) return AU.cur && mStop();
    AU.want = k;
    if (MUS && !MUTE && AU.cur != k) mPlay(k);
  } catch (e) {}
}
// a faixa entra junto com o plano
const d5Com = (sh, k) => {
  const i0 = sh.init;
  sh.init = function () {
    d5Mus(k);
    return i0 && i0.apply(this, arguments);
  };
  return sh;
};
// TENSÃO: o palco, as duas lado a lado, cortes de uma para a outra e o coração acelerando
function shE5Tension(a, b) {
  const D = 3.3,
    beats = [0.25, 0.95, 1.5, 1.95, 2.35, 2.65, 2.9, 3.1];
  return {
    lab: "O veredito",
    d: D,
    init: () => cSfx("roll"),
    cam(t, L) {
      const [xa, xb] = d5X2(L),
        y = d4Foot(L) - 42 * d4FS(L);
      if (t < 1.1) return { z: 1 + 0.04 * t, x: L.W / 2, y: L.b / 2 };
      if (t < 1.9) return { z: 1.5, x: xa, y };
      if (t < 2.65) return { z: 1.5, x: xb, y };
      return { z: 1.08, x: L.W / 2, y: L.b / 2 };
    },
    bg(X, t, L) {
      cBgStage(X, t, L);
      X.fillStyle = "rgba(0,0,0,0.6)";
      X.fillRect(-L.W, -L.b, L.W * 3, L.b * 3);
    },
    draw(X, t, L, sh) {
      const s = d4FS(L),
        f = d4Foot(L),
        [xa, xb] = d5X2(L),
        pa = t < 1.1 || (t >= 1.1 && t < 1.9) || t >= 2.65,
        pb = t < 1.1 || (t >= 1.9 && t < 2.65) || t >= 2.65,
        pul = 0.3 + 0.12 * Math.sin(t * 10);
      if (pa) cCone(X, xa, -20, f + 4, 64 * s, "#ffffff", pul);
      if (pb) cCone(X, xb, -20, f + 4, 64 * s, "#ffffff", pul);
      cSpr(X, a, 0, 20 + (Math.floor(t * 1.5) % 2), xa, f, s, 1, 0, 1, pa ? 0 : 0.6);
      cSpr(X, b, 0, 21 - (Math.floor(t * 1.5) % 2), xb, f, s, 1, 0, 1, pb ? 0 : 0.6);
      [1.1, 1.9, 2.65].forEach((c, k) => cAt(sh, "c" + k, t, c) && cSfx("tick"));
      sh._last = d4Beats(sh, t, beats);
    },
    ui(X, t, L, sh) {
      d4Vig(X, L, "rgba(0,0,0,1)", 0.4 + 0.35 * d4Pulse(sh._last || 9));
      cChip(X, L, "🥁 O VEREDITO", "#ffd24a");
    },
  };
}
// MADAME: a fala dramática; no fim a luz fecha sobre o rosto dela
function shE5Host(line) {
  const pc = cPace(),
    t0 = 0.55,
    tt = line.length / pc.cps,
    D = t0 + tt + cRead(line) + 0.4,
    hx = (L) => (L.land ? L.W * 0.28 : L.W / 2),
    hy = (L) => (L.land ? L.b * 0.47 : L.h * 0.3),
    hs = (L) => d4BS(L, L.land ? 0.7 : 0.4, L.land ? 0.4 : 0.6);
  return {
    lab: "Madame Lantejoula",
    d: D,
    jump: t0 + tt,
    init: () => cSfx("gasp"),
    cam: (t, L) => ({ z: 1 + 0.06 * cEase(t / D), x: L.W / 2, y: L.b / 2 }),
    bg(X, t, L) {
      cBgVoid(X, t, L, "#3a0b3f", hx(L), hy(L), 0);
      cCone(X, hx(L), -10, L.b, L.W * 0.38, "#ff9fe6", 0.22);
    },
    draw(X, t, L) {
      cCrop(X, "host", "bust", hx(L), hy(L), hs(L), 0, 20);
    },
    ui(X, t, L) {
      // a luz vai fechando (íris) até sobrar só o rosto: o apagão vem aí
      const k = cEase((t - (D - 0.9)) / 0.8);
      if (k > 0) {
        const z = 1 + 0.06 * cEase(t / D),
          cx = L.W / 2 + (hx(L) - L.W / 2) * z,
          cy = L.b / 2 + (hy(L) - 8 * hs(L) - L.b / 2) * z,
          r = cLerp(Math.max(L.W, L.H), 20 * hs(L), k);
        X.save();
        X.fillStyle = "#000";
        X.beginPath();
        X.rect(0, 0, L.W, L.H);
        X.arc(cx, cy, r, 0, Math.PI * 2, true);
        X.fill("evenodd");
        X.restore();
      }
      const x = L.land ? L.W * 0.52 : 24,
        w = L.land ? L.W * 0.44 : L.W - 48,
        y = L.land ? L.h * 0.34 : L.h * 0.62;
      X.save();
      X.globalAlpha = 1 - k;
      cQuote(X, L, t, t0, line, x, y, w, "MADAME LANTEJOULA", "#ff9fe6");
      X.restore();
    },
  };
}
// APAGA A LUZ: as luzes caem uma a uma; blecaute total, sem música, e só o coração, cada vez mais devagar
function shE5Black(a, b) {
  const D = 3,
    off = [0.6, 0.85, 1.1];
  return {
    lab: "Apaga a luz",
    d: D,
    init: () => cSfx("hit"),
    bg(X, t, L) {
      cBgStage(X, t, L);
      X.fillStyle = `rgba(0,0,0,${t < off[0] ? 0.45 : t < off[1] ? 0.65 : t < off[2] ? 0.85 : 1})`;
      X.fillRect(-L.W, -L.b, L.W * 3, L.b * 3);
    },
    draw(X, t, L, sh) {
      const s = d4FS(L),
        f = d4Foot(L),
        [xa, xb] = d5X2(L);
      off.forEach((o, k) => cAt(sh, "o" + k, t, o) && cSfx("lamp"));
      if (cAt(sh, "mudo", t, off[2])) d5Mus();
      if (t >= off[2]) {
        X.fillStyle = "#000";
        X.fillRect(-L.W, -L.b, L.W * 3, L.b * 3);
      } else {
        if (t < off[0]) cCone(X, xa, -20, f + 4, 64 * s, "#ffffff", 0.4);
        if (t < off[1]) cCone(X, xb, -20, f + 4, 64 * s, "#ffffff", 0.4);
        cSpr(X, a, 0, 20, xa, f, s, 1, 0, 1, t < off[0] ? 0 : 0.85);
        cSpr(X, b, 0, 21, xb, f, s, 1, 0, 1, t < off[1] ? 0 : 0.85);
      }
      sh._last = d4Beats(sh, t, [1.45, 2, 2.7]);
    },
    ui(X, t, L, sh) {
      if (t < off[2] + 0.3) {
        X.save();
        X.globalAlpha = 1 - cCl((t - off[2]) / 0.3);
        cStamp(X, L, t, 0.12, "APAGA A LUZ!", L.W / 2, L.h * 0.2, "#ff2d55", L.fs(L.land ? 76 : 54));
        X.restore();
      }
      if (t > 1.4) cTxt(X, "…", L.W / 2, L.b * 0.5, `rgba(180,170,200,${0.3 + 0.4 * d4Pulse(sh._last || 9)})`, L.fs(48), "center");
    },
  };
}
// 23.x · ALL STARS: o resultado do Lip Sync pelo Legado. As duas ficam na luz (as duas venceram a semana);
// a vencedora ganha o holofote dourado e o batom, a outra fica com a luz rosa de Top 2. Ninguém apaga aqui.
function shAsLegado(w, o) {
  const tW = 1.1,
    D = 4.6;
  return {
    lab: "Lip Sync pelo Legado",
    d: D,
    jump: tW + 0.4,
    init: () => cSfx("roll"),
    bg(X, t, L) {
      cBgStage(X, t, L);
      X.fillStyle = "rgba(0,0,0,0.55)";
      X.fillRect(-L.W, -L.b, L.W * 3, L.b * 3);
    },
    draw(X, t, L, sh) {
      const s = d4FS(L),
        f = d4Foot(L),
        [xa, xb] = d5X2(L);
      cCone(X, xa, -20, f + 4, 70 * s, t >= tW ? "#ffd24a" : "#ffffff", t >= tW ? 0.5 : 0.32);
      cCone(X, xb, -20, f + 4, 64 * s, t >= tW ? "#ff6fae" : "#ffffff", 0.32);
      cSpr(X, w, 0, t > tW + 0.2 ? cPose(w) : 20, xa, f, s, 1, 0, 1, 0);
      cSpr(X, o, 0, 20, xb, f, s, 1, 0, 1, 0);
      if (cAt(sh, "w", t, tW)) {
        cSfx("win");
        CINE.fl = 0.3;
        cPart("conf", 50, xa, L.h * 0.1, { w: L.W * 0.16 });
      }
    },
    ui(X, t, L) {
      const ty = L.h * 0.14,
        [xa, xb] = d5X2(L);
      cStamp(X, L, t, 0.2, "QUEM VENCEU O LIP SYNC PELO LEGADO?", L.W / 2, ty, "#ffffff", L.fs(L.land ? 34 : 24));
      cStamp(X, L, t, tW + 0.1, `💄 ${cNm(w)}`, L.W / 2, ty + L.fs(L.land ? 52 : 40), "#ffd24a", L.fs(L.land ? 48 : 34));
      cStamp(X, L, t, tW + 0.6, "ganha o batom e escolhe quem sai", L.W / 2, ty + L.fs(L.land ? 92 : 72), "#ffe9a8", L.fs(L.land ? 24 : 18));
      cStamp(X, L, t, tW + 1.1, `${d5N1(o).toUpperCase()} · TOP 2 DA SEMANA`, L.W / 2, L.land ? L.h * 0.9 : L.h * 0.8, "#ff6fae", L.fs(L.land ? 30 : 22));
    },
  };
}
// REVELAÇÃO: no escuro, um holofote acende em quem fica; depois, uma luz fria e fraca em quem sai
function shE5Reveal(w, l, a, b, as) {
  const tW = 0.8,
    tL = 2.9,
    D = 5.2;
  return {
    lab: "A revelação",
    d: D,
    jump: tL + 0.6,
    init: () => d5Mus(), // quem adiantou o blecaute também chega aqui em silêncio
    cam(t, L) {
      const [xa, xb] = d5X2(L),
        xw = w === a ? xa : xb,
        xl = w === a ? xb : xa,
        y = d4Foot(L) - 40 * d4FS(L),
        k1 = cEase((t - tW) / 0.9),
        k2 = cEase((t - tL) / 0.8),
        z = 1 + 0.2 * k1 * (1 - k2) + 0.16 * k2;
      return { z, x: cLerp(cLerp(L.W / 2, xw, k1), xl, k2), y: cLerp(L.b / 2, y, Math.max(k1 * (1 - k2), k2)) };
    },
    bg(X, t, L) {
      cBgStage(X, t, L);
      X.fillStyle = `rgba(0,0,0,${t < tW ? 1 : 0.82})`;
      X.fillRect(-L.W, -L.b, L.W * 3, L.b * 3);
    },
    draw(X, t, L, sh) {
      const s = d4FS(L),
        f = d4Foot(L),
        [xa, xb] = d5X2(L),
        xw = w === a ? xa : xb,
        xl = w === a ? xb : xa;
      if (t >= tW) {
        const flick = t < tW + 0.15 ? (Math.random() < 0.5 ? 0.15 : 0.5) : 0.5;
        cCone(X, xw, -20, f + 4, 74 * s, "#ffd24a", flick);
      }
      if (t >= tL) {
        const fl = t < tL + 0.5 ? (Math.random() < 0.4 ? 0.04 : 0.16) : 0.13;
        cCone(X, xl, -20, f + 4, 60 * s, "#7f9bd8", fl);
      }
      cSpr(X, w, 0, t > tW + 0.25 ? cPose(w) : 20, xw, f, s, 1, 0, 1, t < tW ? 0.95 : 0);
      cSpr(X, l, 0, 20, xl, f, s, t < tL ? 0.5 : 0.7, 0, 1, t < tL ? 0.96 : 0.35);
      if (cAt(sh, "w", t, tW)) {
        cSfx("lamp");
        cSfx(as ? "pop" : "cheer");
        CINE.fl = 0.35;
      }
      if (cAt(sh, "c", t, tW + 0.25)) cPart(as ? "spark" : "conf", as ? 20 : 60, xw, L.h * 0.1, { w: L.W * 0.18 });
      if (cAt(sh, "l", t, tL)) cSfx("bottom");
      if (cAt(sh, "m", t, tL + 0.9)) d5Mus("ballad");
      if (t > tL && Math.random() < 0.08) cPart("dust", 1, xl + R(-14, 14) * s, f - R(10, 60) * s);
    },
    ui(X, t, L) {
      const ty = L.h * 0.15,
        dim = t > tL + 0.2 ? 0.4 : 1;
      X.save();
      X.globalAlpha = dim;
      cStamp(X, L, t, tW + 0.15, as ? "💄 O NOME NO BATOM É…" : "FICA E BRILHA!", L.W / 2, ty, as ? "#ff6fae" : "#ffd24a", L.fs(L.land ? 60 : 44));
      if (!as) cStamp(X, L, t, tW + 0.75, cNm(w), L.W / 2, ty + L.fs(L.land ? 46 : 38), "#ffffff", L.fs(L.land ? 34 : 28));
      X.restore();
      cStamp(X, L, t, tL + 0.35, `${d5N1(l).toUpperCase()}, APAGA A LUZ.`, L.W / 2, L.land ? L.h * 0.9 : L.h * 0.78, "#ff2d55", L.fs(L.land ? 50 : 36));
    },
  };
}
// TRAJETÓRIA da eliminada: o caminho em ícones, o melhor momento e a maior dificuldade
const D5TC = { win: "#ffd24a", top: "#ff6fae", safe: "#6d6488", low: "#ff9f43", btm: "#ff2d55", out: "#2a2333", brz: "#d08a4a" };
function d5TrackData(l) {
  const ep = S.ep,
    h = d5H(l).slice(0, ep).concat(["ELIM"]),
    idx = (v) => h.map((x, k) => (x == v && k < ep ? k : -1)).filter((k) => k >= 0),
    wins = idx("WIN"),
    highs = idx("HIGH"),
    bots = idx("BOTTOM").concat([ep]),
    lows = idx("LOW"),
    sv = (S.lsw || {})[l] || 0,
    safe = idx("SAFE").length,
    pos = S.qs.includes(l) ? S.qs.length : S.qs.length + 1;
  let best, worst;
  if (wins.length) best = { ic: "♛", t: wins.length > 1 ? `${wins.length} vitórias. A primeira em “${d5WinT(l, wins[0])}”` : `Venceu “${d5WinT(l, wins[0])}” (${d5Ep(wins[0]).toLowerCase()})`, fact: { src: "hist", i: l, k: wins[0], v: "WIN" } };
  else if (sv) best = { ic: "♪", t: `Sobreviveu a ${sv} lip sync${sv > 1 ? "s" : ""}` };
  else if (highs.length) best = { ic: "▲", t: `Entre as melhores em “${d5Tt(highs[0])}”`, fact: { src: "hist", i: l, k: highs[0], v: "HIGH" } };
  else if ((S.chr || []).some((e) => e.k == "fav" && e.a === l)) best = { ic: "📣", t: "Foi a favorita do público" };
  else if (safe) best = { ic: "•", t: `${safe} semana${safe > 1 ? "s" : ""} a salvo` };
  else best = { ic: "✦", t: `Estreou em “${d5Tt(0)}”` };
  const rv = (S.chr || []).filter((e) => /^(riv|f2r)$/.test(e.k) && (e.a === l || e.b === l)).pop();
  if (bots.length >= 2) worst = { ic: "♪", t: `${bots.length} lip syncs pela vida (${bots.map((k) => k + 1).join(", ")})` };
  else if (lows.length) worst = { ic: "▼", t: `Entre as piores ${lows.length > 1 ? lows.length + " vezes" : "em “" + d5Tt(lows[0]) + "”"}` };
  else if (rv) worst = { ic: "⚔️", t: `A rivalidade com ${d5N1(rv.a === l ? rv.b : rv.a)}` };
  else worst = { ic: "✖", t: `Uma noite ruim em “${d5Tt(ep)}” bastou` };
  return { h, pos, best, worst, wins: wins.length, bots: bots.length };
}
function shE5Track(l) {
  const T = d5TrackData(l),
    n = T.h.length,
    tTr = 1.0,
    tB = tTr + n * 0.16 + 0.4,
    tWo = tB + 1.1,
    D = tWo + 1.9;
  if (T.best.fact) d5Fact(T.best.fact);
  return {
    lab: "A trajetória de " + d5N1(l),
    d: D,
    jump: tWo + 0.3,
    init: () => cSfx("rec"),
    bg(X, t, L) {
      cBgVoid(X, t, L, "#1d1030", L.land ? L.W * 0.26 : L.W / 2, L.land ? L.b * 0.5 : L.h * 0.22, 0);
    },
    draw(X, t, L) {
      const s = L.land ? d4BS(L, 0.58, 0.28) : d4BS(L, 0.25, 0.42),
        cx = L.land ? L.W * 0.26 : L.W / 2,
        cy = L.land ? L.b * 0.52 : L.h * 0.22;
      cCone(X, cx, -10, L.b, L.W * 0.3, "#c9c0ff", 0.16);
      X.save();
      X.globalAlpha = cLerp(1, 0.62, cEase((t - 0.5) / 2));
      cCrop(X, l, "bust", cx, cy, s, 0, 20);
      X.restore();
    },
    ui(X, t, L, sh) {
      d4Vig(X, L, "rgba(0,0,0,1)", 0.5);
      const land = L.land,
        x0 = land ? L.W * 0.47 : 22,
        w = land ? L.W * 0.48 : L.W - 44,
        al = land ? "left" : "center",
        ax = land ? x0 : L.W / 2,
        f1 = L.fs(land ? 54 : 40),
        f2 = L.fs(land ? 26 : 23),
        f3 = L.fs(land ? 28 : 24);
      let y = land ? L.h * 0.26 : L.h * 0.44;
      if (t > 0.2) {
        X.save();
        X.globalAlpha = cCl((t - 0.2) / 0.3);
        X.font = f1 + "px VT323, monospace";
        cTxt(X, d5Ell(X, cNm(l), w), ax, y, cCol(l, 72), f1, al);
        X.restore();
      }
      y += f2 * 1.3;
      if (t > 0.55) cTxt(X, `Episódio ${S.ep + 1} · ${T.pos}º lugar`, ax, y, "#c9c5ea", f2, al);
      // o caminho: uma luz por episódio
      y += f2 * 1.6;
      const r = Math.max(7, Math.min(L.fs(17), w / (n * 2.5))),
        gap = r * 2.5,
        tx0 = land ? x0 + r : L.W / 2 - ((n - 1) * gap) / 2;
      if (t > tTr) {
        X.save();
        X.strokeStyle = "#ffffff30";
        X.lineWidth = 2;
        X.beginPath();
        X.moveTo(tx0, y);
        X.lineTo(tx0 + (n - 1) * gap * cCl((t - tTr) / (n * 0.16)), y);
        X.stroke();
        X.restore();
      }
      T.h.forEach((v, k) => {
        const tk = tTr + k * 0.16;
        if (t < tk) return;
        if (cAt(sh, "k" + k, t, tk)) cSfx(k == n - 1 ? "bottom" : "tick");
        const R0 = (typeof TL_RES != "undefined" && TL_RES[v]) || null,
          c = R0 ? D5TC[R0.c] || "#6d6488" : "#1a1424",
          z = 1 + 0.5 * (1 - cOut((t - tk) / 0.18)),
          x = tx0 + k * gap,
          rr = r * z * (v == "SAFE" ? 0.6 : 1);
        X.save();
        X.fillStyle = c;
        X.strokeStyle = v == "ELIM" ? "#ff2d55" : "#000";
        X.lineWidth = 2;
        X.beginPath();
        X.arc(x, y, rr, 0, Math.PI * 2);
        X.fill();
        X.stroke();
        X.restore();
        if (R0 && R0.t) cTxt(X, R0.t, x, y + r * 0.45, v == "ELIM" ? "#ff2d55" : "#1b0b2a", Math.round(r * 1.25), "center");
        if (land || n <= 8) cTxt(X, String(k + 1), x, y + r + L.fs(18), "#8d86aa", L.fs(16), "center");
      });
      y += r + L.fs(18) + f3 * 1.4;
      const row = (t0, o, col, lbl) => {
        if (t < t0) return;
        X.save();
        X.globalAlpha = cCl((t - t0) / 0.3);
        cTxt(X, lbl, ax, y, col, L.fs(land ? 20 : 18), al);
        X.font = f3 + "px VT323, monospace";
        const ls = cWrap(X, o.ic + " " + o.t, w).slice(0, 2);
        ls.forEach((s, k) => cTxt(X, s, ax, y + f3 * (0.95 + k * 0.92), "#ffffff", f3, al));
        X.restore();
        y += f3 * (1.1 + ls.length * 0.92) + 6;
      };
      row(tB, T.best, "#ffd24a", "MELHOR MOMENTO");
      if (t < tB) y += f3 * 3;
      row(tWo, T.worst, "#ff6f8a", "MAIOR DIFICULDADE");
    },
  };
}

// ---------- SAÍDAS: 6 estilos ----------
const D5X = {
  triste: ["Eu queria tanto ficar mais um pouco…", "Dói. Mas foi lindo enquanto durou.", "Vou chorar o caminho todo até {cid}.", "Eu não tava pronta pra apagar essa luz."],
  revolta: {
    win: ["Eu venci “{best}” e saio assim? Sério?", "Ganhei “{best}” e agora isso? Não faz sentido!"],
    riv: ["Logo pra {w}? Isso só pode ser piada.", "Perder pra {w}? Eu não aceito."],
    first: ["Uma noite ruim e acabou? Isso é justo?"],
    gen: ["Eu não concordo. E não vou fingir que concordo.", "Vocês vão se arrepender disso."],
  },
  digna: ["Obrigada, Madame. Foi uma honra pisar neste palco.", "Saio de cabeça erguida. Obrigada, meninas.", "Eu dei tudo. E tudo foi o bastante pra mim."],
  piada: {
    riv: ["Cuida bem do meu lugar, {w}. Ou tenta.", "Parabéns, {w}. Peruca nova, né? Combina com a sorte."],
    gen: ["Pelo menos agora eu durmo mais de três horas.", "Podem apagar a luz. Meu brilho volta sozinho.", "Avisem a produção: o buffet perdeu a melhor cliente.", "Tudo bem. Eu já tava cansada de carregar este elenco."],
  },
  amigas: { L: ["{ami}, ganha isso por nós duas.", "{ami}, não chora. Eu te espero lá fora.", "{ami}, brilha por mim, tá?"], R: ["Vou ganhar por você!", "Te amo, amiga!", "Isso não é um adeus!"] },
  promessa: { early: ["Saí cedo demais. Eu volto.", "Primeira a sair, não a última a voltar."], gen: ["Eu volto. Podem anotar.", "Isso não é um adeus. É um até logo.", "Guardem a minha cadeira. Eu vou voltar."] },
};
const D5XT = { triste: "Lágrimas", revolta: "Inconformada", digna: "De cabeça erguida", piada: "A última piada", amigas: "As amigas", promessa: "Uma promessa" };
const D5XW = {
  doce: { triste: 3, amigas: 2 },
  dramática: { triste: 2, revolta: 2 },
  vaidosa: { revolta: 2, digna: 1 },
  debochada: { piada: 4 },
  caótica: { piada: 2, revolta: 2 },
  misteriosa: { promessa: 3, digna: 1 },
  festeira: { amigas: 3, piada: 1 },
  raiz: { digna: 3, triste: 1 },
};
// amigas que ficam (para a despedida)
const d5Friends = (l) => S.qs.filter((x) => x !== l && /^(ally|rom)$/.test(d5Rel(x, l)));
function d5ExitStyle(l, w) {
  const tp = cTemp(l),
    T = d5TrackData(l),
    fr = d5Friends(l),
    wt = { triste: 1, revolta: 1, digna: 1, piada: 1, amigas: fr.length ? 1 : 0, promessa: 1 };
  Object.entries(D5XW[tp] || {}).forEach(([k, v]) => (wt[k] += v));
  if (T.wins) (wt.revolta += 2), (wt.promessa += 1);
  if (T.bots >= 2) (wt.digna += 2), (wt.triste += 1);
  if (S.ep <= 1) wt.promessa += 2;
  if (w != null && d5Rel(w, l) == "riv") (wt.revolta += 1), (wt.piada += 2);
  if (fr.length) wt.amigas += 3;
  else wt.amigas = 0;
  const used = (S.d5x = S.d5x && S.d5x.sn === (S.sn || 1) ? S.d5x : { sn: S.sn || 1, u: [] }).u;
  used.forEach((k) => (wt[k] *= 0.15));
  const tot = Object.values(wt).reduce((a, b) => a + b, 0);
  let r = Math.random() * tot,
    pick = "digna";
  for (const k in wt) {
    r -= wt[k];
    if (r <= 0 && wt[k] > 0) {
      pick = k;
      break;
    }
  }
  used.push(pick);
  return pick;
}
function d5ExitLine(l, sty, w) {
  const b = (typeof bio == "function" && bio(l)) || {},
    T = d5TrackData(l),
    winK = d5H(l)
      .slice(0, S.ep)
      .map((x, k) => (x == "WIN" ? k : -1))
      .filter((k) => k >= 0)
      .pop(),
    riv = w != null && d5Rel(w, l) == "riv",
    fr = d5Friends(l).sort((x, y) => (x === S.me ? -1 : y === S.me ? 1 : 0)),
    m = { cid: b.cid || "casa", w: d5N1(w), best: winK != null ? d5WinT(l, winK) : "", ami: fr.length ? d5N1(fr[0]) : "" },
    o = { ami: fr[0] };
  let bank;
  if (sty == "revolta") {
    bank = winK != null ? D5X.revolta.win : riv ? D5X.revolta.riv : T.bots <= 1 ? D5X.revolta.first : D5X.revolta.gen;
    if (winK != null) o.fact = { src: "hist", i: l, k: winK, v: "WIN" };
  } else if (sty == "piada") bank = riv ? D5X.piada.riv : D5X.piada.gen;
  else if (sty == "amigas") {
    bank = D5X.amigas.L;
    o.reply = P(D5X.amigas.R);
  } else if (sty == "promessa") bank = S.ep <= 1 ? D5X.promessa.early : D5X.promessa.gen;
  else bank = D5X[sty] || D5X.digna;
  o.line = d4F(P(bank), m);
  if (o.fact) d5Fact(o.fact);
  return o;
}
// a saída propriamente dita
function shE5Exit(l, sty, w) {
  if (sty == "amigas" && !d5Friends(l).length) sty = "triste"; // sem amiga no elenco, não há a quem se despedir
  const O = d5ExitLine(l, sty, w),
    line = O.line,
    pc = cPace(),
    tt = line.length / pc.cps,
    rd = cRead(line),
    q0 = sty == "promessa" ? 1.7 : 0.5,
    qE = q0 + tt + rd,
    rep = O.reply || "",
    q1 = qE,
    rE = rep ? q1 + rep.length / pc.cps + cRead(rep) : qE,
    D = { triste: qE + 2.1, revolta: qE + 1.0, digna: qE + 1.7, piada: qE + 1.0, amigas: rE + 1.7, promessa: qE + 1.4 }[sty] || qE + 1.2,
    werk = /^(triste|amigas|promessa)$/.test(sty);
  // posição da queen indo para a porta da Werk Room (p: 0 = na frente, 1 = na porta)
  const walk = (L, p, x0) => {
    const e = cEase(p),
      floor = L.land ? L.b - L.h * 0.07 : L.h * 0.63;
    return { x: cLerp(x0, L.W / 2, e), f: cLerp(floor, L.yF, e), s: cLerp(L.sF, L.sF * 0.42, e) };
  };
  const quoteBox = (X, L, t, t0, s, who) => {
    const x = L.land ? (werk ? L.W * 0.5 : L.W * 0.52) : 20,
      w = L.land ? L.W * 0.44 : L.W - 40,
      y = L.land ? L.h * 0.36 : L.h * 0.74;
    cQuote(X, L, t, t0, s, x, y, w, cNm(who).toUpperCase(), cCol(who));
  };
  return {
    lab: D5XT[sty] + " · " + d5N1(l),
    sty,
    d: D,
    jump: rep ? q1 + rep.length / pc.cps : q0 + tt,
    init() {
      cSfx(sty == "revolta" ? "hit" : sty == "piada" ? "pop" : "sash");
    },
    cam(t, L) {
      if (sty == "revolta") return { z: 1 + 0.08 * cEase(t / D), x: L.W / 2, y: L.b / 2 };
      return { z: 1 + 0.04 * cEase(t / D), x: L.W / 2, y: L.b / 2 };
    },
    bg(X, t, L) {
      if (werk) {
        const shut = sty == "promessa" && t > qE ? 0 : 0.7;
        cBgWerk(X, t, L, shut);
        X.fillStyle = sty == "triste" ? "rgba(10,20,60,0.45)" : sty == "promessa" ? "rgba(30,0,40,0.35)" : "rgba(40,0,30,0.2)";
        X.fillRect(-L.W, -L.b, L.W * 3, L.b * 3);
      } else if (sty == "revolta") cBgVoid(X, t, L, "#4a0a14", L.land ? L.W * 0.3 : L.W / 2, L.b * 0.45, 1);
      else if (sty == "digna") {
        cBgStage(X, t, L);
        X.fillStyle = "rgba(0,0,0,0.5)";
        X.fillRect(-L.W, -L.b, L.W * 3, L.b * 3);
      } else if (sty == "piada") {
        // parede de tijolos do stand-up
        X.fillStyle = "#2a0f12";
        X.fillRect(-L.W, -L.b, L.W * 3, L.b * 3);
        const bw = 46 * L.u,
          bh = 20 * L.u;
        X.fillStyle = "#3d1a1c";
        for (let y = 0, r = 0; y < L.b; y += bh, r++) for (let x = (r % 2) * -bw * 0.5; x < L.W; x += bw) X.fillRect(x + 2, y + 2, bw - 4, bh - 4);
        const cx = L.land ? L.W * 0.3 : L.W / 2,
          g = X.createRadialGradient(cx, L.b * 0.45, 10, cx, L.b * 0.45, Math.max(L.W, L.b) * 0.5);
        g.addColorStop(0, "rgba(255,230,180,0.35)");
        g.addColorStop(1, "rgba(0,0,0,0.75)");
        X.fillStyle = g;
        X.fillRect(-L.W, -L.b, L.W * 3, L.b * 3);
      }
    },
    draw(X, t, L, sh) {
      const x0 = L.land ? L.W * 0.3 : L.W / 2;
      if (sty == "triste") {
        // fala parada; depois anda devagar, para na porta e olha para trás
        const w1 = qE - 0.3,
          p = t < w1 ? 0 : t < w1 + 1.0 ? 0.72 * cCl((t - w1) / 1.0) : t < w1 + 1.6 ? 0.72 : 0.72 + 0.28 * cCl((t - w1 - 1.6) / 0.5),
          look = t >= w1 + 1.0 && t < w1 + 1.6,
          P0 = walk(L, p, x0),
          moving = t >= w1 && !look && p < 1;
        cSpr(X, l, moving ? 3 : 0, moving ? 10 + (Math.floor(t * 7) % 8) : 20, P0.x, P0.f, P0.s, 1 - cCl((p - 0.9) / 0.1), 0, 1);
        if (t > 0.6 && t < w1 && Math.random() < 0.07) cPart("tear", 1, P0.x + P([-4, 3]) * P0.s, P0.f - 52 * P0.s);
      } else if (sty == "revolta") {
        const s = d4BS(L, L.land ? 0.66 : 0.4, L.land ? 0.36 : 0.6),
          cy = L.land ? L.b * 0.5 : L.h * 0.34;
        cCrop(X, l, "bust", x0, cy, s, 0, 20);
        if (cAt(sh, "y", t, q0)) {
          CINE.fl = 0.3;
          if (cMot()) CINE.shk = 0.6;
        }
      } else if (sty == "digna") {
        const s = d4FS(L),
          f = d4Foot(L),
          up = cEase((t - qE + 0.2) / 1.4),
          x = cLerp(x0, x0, up),
          ff = cLerp(f, L.yF + 10, up),
          ss = cLerp(s, s * 0.6, up);
        cCone(X, x, -20, ff + 4, 70 * ss, "#ffd24a", 0.4 * (1 - up * 0.6));
        cSpr(X, l, up > 0 ? 3 : 0, up > 0 ? 10 + (Math.floor(t * 6) % 8) : t > 0.3 ? cPose(l) : 20, x, ff, ss, 1 - cCl((up - 0.8) / 0.2), 0, 1);
      } else if (sty == "piada") {
        const s = d4BS(L, L.land ? 0.62 : 0.38, L.land ? 0.34 : 0.58),
          cy = L.land ? L.b * 0.5 : L.h * 0.34;
        cCrop(X, l, "bust", x0, cy, s, 0, t > q0 + tt ? cPose(l) : 20);
        d4Emo(X, t, 0.35, "😏", x0 + 14 * s, cy - 14 * s, 12 * s);
        if (cAt(sh, "rim", t, q0 + tt + 0.2)) cSfx("rim");
      } else if (sty == "amigas") {
        const fr = O.ami,
          hug = cEase((t - 0.2) / 0.7),
          leave = cCl((t - (rE - 0.1)) / 1.5),
          P0 = walk(L, leave, x0),
          s = L.sF,
          floor = L.land ? L.b - L.h * 0.07 : L.h * 0.63,
          fx = cLerp(x0 + (L.land ? L.W * 0.2 : L.W * 0.3), x0 + 16 * s, hug * (1 - leave * 0.6));
        if (fr != null && Q[fr]) cSpr(X, fr, 1, leave > 0 ? 20 : 21, Math.min(L.W - 12 * s, fx), floor, s, 1, 0, 1);
        cSpr(X, l, leave > 0 ? 3 : 2, leave > 0 ? 10 + (Math.floor(t * 7) % 8) : 20, P0.x, P0.f, P0.s, 1 - cCl((leave - 0.9) / 0.1), 0, 1);
        if (t > 0.6 && t < rE && Math.random() < 0.1) cPart("heart", 1, x0 + 8 * s, floor - 60 * s);
      } else if (sty == "promessa") {
        // vai até a porta, vira, promete; a porta bate
        const p = cEase(cCl((t - 0.2) / 1.4)) * 0.86,
          P0 = walk(L, p, x0),
          gone = t > qE + 0.1,
          turned = t >= 1.6;
        if (!gone) cSpr(X, l, turned ? 0 : 3, turned ? 20 : 10 + (Math.floor(t * 7) % 8), P0.x, P0.f, P0.s, 1, 0, 1);
        if (cAt(sh, "bam", t, qE + 0.1)) {
          cSfx("thud");
          CINE.fl = 0.4;
          if (cMot()) CINE.shk = 0.5;
          cPart("dust", 18, L.W / 2, L.yF - L.h * 0.1, { w: L.h * 0.1, h: L.h * 0.1 });
        }
      }
    },
    ui(X, t, L) {
      if (sty == "revolta") d4Vig(X, L, "rgba(120,0,24,1)", 0.5);
      if (sty == "triste") d4Vig(X, L, "rgba(0,10,40,1)", 0.45);
      cChip(X, L, { triste: "😢 A DESPEDIDA", revolta: "😤 A DESPEDIDA", digna: "🙏 A DESPEDIDA", piada: "🎤 A ÚLTIMA PIADA", amigas: "🫂 A DESPEDIDA", promessa: "🚪 A DESPEDIDA" }[sty], cCol(l));
      if (sty == "amigas" && rep && t >= q1 && O.ami != null) quoteBox(X, L, t, q1, rep, O.ami);
      else quoteBox(X, L, t, q0, line, l);
      if (sty == "revolta") d4Rubber(X, L, t, qE - 0.1, "INCONFORMADA", L.W / 2, L.h * 0.16, "#ff2d55", L.fs(L.land ? 60 : 44), -0.08);
      if (sty == "piada") cStamp(X, L, t, q0 + tt + 0.25, "BA-DUM-TSS!", L.land ? L.W * 0.3 : L.W / 2, L.h * 0.16, "#ffd24a", L.fs(L.land ? 50 : 38));
      if (sty == "digna") cStamp(X, L, t, 0.4, "DE CABEÇA ERGUIDA", L.W / 2, L.h * 0.14, "#ffd24a", L.fs(L.land ? 44 : 34));
      if (sty == "promessa") d4Rubber(X, L, t, qE + 0.15, "ELA PROMETEU VOLTAR", L.W / 2, L.h * 0.18, "#c9a0ff", L.fs(L.land ? 52 : 38), -0.1);
    },
  };
}

// lembrança encaixada na eliminação: briga/revanche antes da tensão, ou a aliada salva depois da revelação
function d5ElimFb(kind, a, b) {
  if (!d5FbOk() || Math.random() > 0.8) return null;
  const f = kind == "pair" ? d5FbPair(a, b) : kind == "bond" ? d5FbBond(a) : d5FbAlly(a);
  if (!f) return null;
  d5FbUse(f);
  return shF5(f);
}
// ---------- A ENTREGA PARA O JULGAMENTO ----------
// d5ElimShots(w, l, t): os planos da eliminação, prontos para cinePlay.
//   t vazio/normal: [lembrança] → tensão → Madame → APAGA A LUZ → revelação → [aliada salva] → reações → trajetória → saída
//   t == "as" (Legado): Madame → APAGA A LUZ → revelação (o nome no batom) → reações → trajetória → saída
//   t == "ds": [lembrança] → tensão → Madame → APAGA A LUZ → palco BRILHO DUPLO → chuva dourada
//   t == "dx": [lembrança] → tensão → Madame → APAGA A LUZ → palco APAGÃO DUPLO → reações → as duas saem
// Em ds/dx, os planos extras que o drama4 injetaria (shHold/shGold/shExit2) são desligados: já estão aqui.
function d5ElimShots(w, l, t) {
  if (D5.el) D5.el.done = 1;
  const ls = ((S && S.ls) || []).slice(),
    [a, b] = ls.length == 2 ? ls : [w, l],
    out = [];
  try {
    if (t == "ds" || t == "dx") {
      if (typeof D4 != "undefined" && D4.inj && !D4.inj.used) {
        D4.inj.pre = [];
        D4.inj.post = [];
      }
      out.push(d5ElimFb("pair", a, b), shE5Tension(a, b), shE5Host(P(D5H.dd)), shE5Black(a, b), shStage(a, b, t));
      if (t == "ds") out.push(d5Com(shGold(a, b), "dsave"));
      else out.push(d5Com(shRx(cineGoneRx(a, b), "Na Werk Room…", "AS DUAS?!", "#b9b3c9"), "dx"), shExit2(a, b));
    } else if (l != null && Q[l] && Q[w]) {
      const as = t == "as";
      if (!as) out.push(d5ElimFb("pair", a, b), shE5Tension(a, b), shE5Host(P(D5H.n)), shE5Black(a, b), shE5Reveal(w, l, a, b, false));
      else {
        // 23.x · All Stars: as duas do lip sync venceram a semana. Primeiro a vencedora do Legado ganha o batom
        // (a outra continua iluminada, como Top 2); depois o blecaute é das DUAS EM RISCO, e a luz só apaga
        // para quem teve o nome escrito no batom.
        const o = ls.length == 2 ? ls.find((i) => i !== w) : null,
          bt = ((S && S.bt) || []).filter((i) => i != null && Q[i]),
          fica = bt.find((i) => i !== l),
          [pa, pb] = fica != null ? (bt.indexOf(l) < bt.indexOf(fica) ? [l, fica] : [fica, l]) : [w, l];
        if (o != null && Q[o]) out.push(shAsLegado(w, o));
        out.push(shE5Host(P(D5H.as)), shE5Black(pa, pb), shE5Reveal(fica != null ? fica : w, l, pa, pb, true));
      }
      out.push(d5ElimFb("ally", w) || d5ElimFb("bond", l));
      out.push(d5Com(shRx(cineGoneRx(l), "Na Werk Room…", "Apagou a luz…", "#ff2d55"), "ballad"), shE5Track(l), shE5Exit(l, d5ExitStyle(l, w), w));
    }
  } catch (e) {
    console.error("[recap] eliminação", e);
  }
  const r = out.filter(Boolean);
  r._d5 = 1;
  return r;
}
// a eliminação em andamento (w, l, t) fica à mão para a injeção abaixo
{
  const el5 = elim;
  elim = function (w, l, t) {
    const prev = D5.el;
    D5.el = { w, l, t, done: 0 };
    try {
      return el5.apply(this, arguments);
    } finally {
      D5.el = prev;
    }
  };
}
// se o gancho do cine.js ainda montar a eliminação antiga, troca pelos planos novos (uma vez só)
{
  const cp5 = cinePlay;
  cinePlay = function (shots, ttl, done) {
    try {
      const e = D5.el;
      if (e && !e.done && shots && !shots._d5 && /^(Eliminação|Brilho Duplo|Apagão Duplo)$/.test(ttl || "")) {
        const n = d5ElimShots(e.w, e.l, e.t);
        if (n.length) shots = n;
      }
    } catch (x) {
      console.error("[recap] troca da eliminação", x);
    }
    return cp5.call(this, shots, ttl, done);
  };
}

// ================= GATILHOS DE TESTE (console) =================
// d5Test('rec') anteriormente · 'el' eliminação · 'as' Legado · 'ds' / 'dx' · 'trk' trajetória
// 'fb' uma lembrança de cada tipo disponível · 'ex:triste|revolta|digna|piada|amigas|promessa' · 'log' fatos usados
function d5Test(k) {
  if (!S || !S.qs) return "comece uma temporada: pick();start(0)";
  while (CINE.on) cineSkip();
  const o = S.qs.filter((x) => x !== S.me),
    [a, b] = S.ls && S.ls.length == 2 && S.qs.includes(S.ls[0]) && S.qs.includes(S.ls[1]) ? S.ls : [o[0], o[1]],
    go = (sh, t) => (cinePlay(sh, t || "Teste"), CINE.list.map((s) => s.lab + ":" + (s.d || 0).toFixed(1)).join(" | "));
  if (k == "rec") {
    const sh = d5RecapShots();
    return sh ? go(sh, "Anteriormente") : "sem fatos para a retrospectiva (S.ep < 1?)";
  }
  if (k == "log") return D5.log.map((f) => JSON.stringify(f)).join("\n");
  const keep = S.ls;
  S.ls = [a, b];
  try {
    if (k == "el") return go(d5ElimShots(a, b, ""), "Eliminação");
    if (k == "as") return go(d5ElimShots(a, b, "as"), "Eliminação");
    if (k == "ds" || k == "dx") return go(d5ElimShots(a, b, k), k == "ds" ? "Brilho Duplo" : "Apagão Duplo");
  } finally {
    S.ls = keep;
  }
  if (k == "trk") return go([shE5Track(b)]);
  if (k.startsWith("ex:")) return go([shE5Exit(b, k.slice(3), a)]);
  if (k == "fb") {
    const L = [];
    S.qs.forEach((i) => L.push(d5FbWin(i), d5FbCome(i)));
    for (let x = 0; x < S.qs.length; x++) for (let y = x + 1; y < S.qs.length; y++) L.push(d5FbPair(S.qs[x], S.qs[y]));
    S.qs.forEach((i) => L.push(d5FbAlly(i)));
    const seen = {},
      F = L.filter((f) => f && !seen[f.sk] && (seen[f.sk] = 1));
    F.forEach((f) => d5Fact(f.fact));
    return F.length ? go(F.map(shF5), "Lembranças") : "nenhuma lembrança disponível ainda";
  }
  return "?";
}
