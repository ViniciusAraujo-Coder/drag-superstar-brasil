// 9.2 · CONTROLES NA TELA, DURANTE A JOGADA
// =====================================================================
// Camada carregada por último. Cada prova de palco (canvas) já tem a sua ficha de teclas em MG4S
// (k = teclado, t = toque) e uma linha curta em GCTL, mas elas só apareciam no cartão de abertura.
// Aqui elas ficam na tela enquanto você joga: um painel pequeno, fixo no alto à esquerda,
// sempre no mesmo lugar (o mesmo do comando da passarela). Some em cenas, cartões e janelas.
// Não muda nenhuma regra de jogo.

const UX = { el: null, h: "", off: 0 };
const uxEsc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

// "← ↑ ↓ →" vira teclas desenhadas; palavras ficam como texto
function uxCaps(s) {
  return String(s)
    .split(/\s+/)
    .filter(Boolean)
    .map((x) => (x == "/" || x == "·" ? `<i>${x}</i>` : /^(←|↑|↓|→|◀|▲|▼|▶|E|W|A|S|D|espaço|ESPAÇO|enter|clique|toque|setas)$/i.test(x) ? `<kbd>${uxEsc(x)}</kbd>` : `<i>${uxEsc(x)}</i>`))
    .join("");
}
// linhas [tecla, ação] da prova que está rodando
function uxRows(k, o) {
  if (!k) return null;
  let sp = null;
  try {
    sp = typeof mg4Spec == "function" ? mg4Spec(k, o || {}) || mg4Spec(k.replace(/7$/, ""), o || {}) : null;
  } catch (e) {}
  const L = sp ? sp.k : null;
  if (L && L.length) return L;
  const t = typeof GCTL != "undefined" && (GCTL[k] || GCTL[k.replace(/7$/, "")]);
  return t ? [[null, t]] : null;
}
// ---------- o aviso do momento: [tecla, ordem curta, é agora?] ----------
// Lê a fase do jogo e diz o que fazer NAQUELE instante. As provas que já dizem isso no próprio palco
// (fio, luz, piada na escolha, setores da plateia, cartas de emoção) ficam de fora.
// (No palco, gamefx.js apaga desde a 3.7.2 todo texto que começa com "aperte/segure/ande/toque": por isso
// as ordens moram aqui, num lugar só.) 4º valor = 1: aviso no alto, para não cobrir medidores de baixo.
const UXA = ["←", "↑", "↓", "→"];
const UXNOW = {
  // foto: segurar até a faixa verde e manter até o flash
  pose(g) {
    if (g.ph != "cd" || !g.mo) return null;
    const d = g.I - g.mo.c;
    return d < -g.hw ? ["E", "SEGURE: suba até a faixa verde"] : d > g.hw ? ["E", "SOLTE! Passou da faixa verde"] : ["E", d < 0 ? "NO VERDE! Segure mais um pouco" : "NO VERDE! Solte um pouco", 1];
  },
  // paparazzi: nas 2 primeiras rodadas diz a seta; depois, só a cor
  papa(g) {
    if (g.ph != "warn") return null;
    const e = g.ev.filter((x) => !x.d).sort((a, b) => a.at - b.at)[0];
    if (!e) return null;
    if (!e.m && g.f == e.c) return [null, "FOFOCA! Fuja da câmera verde-limão", 1];
    const v = g.ev.filter((x) => !x.d && x.m).sort((a, b) => a.at - b.at)[0];
    if (!v) return null;
    if (g.f == v.c) return [null, "ISSO! Segure a pose", 1];
    return g.k < 2 ? [UXA[v.c], "VIRE PARA A CÂMERA VERMELHA!"] : ["← ↑ ↓ →", "VIRE PARA A CÂMERA VERMELHA!"];
  },
  memo: (g) => (g.ph == "show" ? [null, g.mir ? "OLHE E DECORE: espelho, ◀ e ▶ trocados" : "OLHE E DECORE OS PASSOS"] : g.ph == "you" ? ["← ↑ ↓ →", `SUA VEZ! Repita: passo ${Math.min(g.i + 1, g.seq.length)} de ${g.seq.length}`, 1] : null),
  fio(g) {
    if (g.ph == "ready") return [UXA[g.l], "PREPARE: espere o anel fechar", 0, 1];
    if (g.ph == "pose") return Math.abs(g.pe - g.pc) / g.pc < 0.15 ? [UXA[g.l], "AGORA!", 1, 1] : [UXA[g.l], g.pe < g.pc ? "ESPERE O ANEL ENCOSTAR…" : "APERTE!", 0, 1];
    if (g.ph != "walk") return null;
    if (Math.abs(g.b) > 0.3) return [g.b > 0 ? "←" : "→", "SEGURE PARA VOLTAR AO CENTRO", 0, 1];
    return g.tt < 5 ? ["← →", "MANTENHA O PONTEIRO NO VERDE", 0, 1] : null;
  },
  luz(g) {
    if (g.cd > 0) return g.cd < 0.6 ? ["E", "APERTE E: POSE!", 1, 1] : ["E", "PREPARE A POSE…", 0, 1];
    const inn = WD.me && Math.hypot(WD.me.x - g.lx, (WD.me.y - g.ly) * 1.8) < 40;
    return inn ? (g.shots && !g.shots.length ? [null, "FIQUE NA LUZ E ESPERE O FLASH", 0, 1] : null) : ["← ↑ ↓ →", "ANDE ATÉ O HOLOFOTE", 0, 1];
  },
  cena: (g) => (g.ph == "go" ? ["← ↑ ↓ →", "ANDE ATÉ O ✚ NO CHÃO"] : null),
  novela: (g) => (/^Chore/.test(g.title || "") ? ["E", "APERTE SEM PARAR!", 1, 1] : null),
  look: (g) => (g.ph == "pick" ? (g.tt < 9 ? ["← →", "PROVE AS PEÇAS. E escolhe a que combina com o tema", 0, 1] : null) : g.ph == "pin" ? ["E", "PARE O ALFINETE NO VERDE", 0, 1] : null),
  stand: (g) => (g.tt < 10 ? ["← →", "VÁ ATÉ O SETOR QUE CHAMAR", 0, 1] : null),
  tips: (g) => (g.tt < 10 ? ["← →", "VÁ ATÉ O SETOR QUE CHAMAR", 0, 1] : null),
  make: (g) => (g.ph == "aim" ? ["E", "APERTE QUANDO O BATOM ENTRAR NO CÍRCULO VERDE"] : null),
  piada: (g) => (g.ph == "q" ? [null, "ESCUTE A PERGUNTA"] : g.ph == "meter" ? ["E", "SOLTE A PIADA NA FAIXA VERDE!", g.m != null && Math.abs(g.m - g.zc) <= g.zw ? 1 : 0] : null),
  talk: (g) => (g.ph == "react" ? (g.rd > 1.4 ? ["E", "CONTINUAR", 0, 1] : null) : g.ph == "tell" ? ["E", "REPARE NO HUMOR DELA. PRONTA?"] : g.ph == "ans" ? ["← ↑ ↓ →", "RESPONDA DE UM JEITO QUE FUNCIONE COM ELA AGORA", 0, 1] : null),
  impro: (g) => (/setup|react|end/.test(g.ph) ? (g.rd > 1.4 || g.ph == "setup" ? ["E", g.ph == "setup" ? "ENTRAR EM CENA" : "CONTINUAR", 0, 1] : null) : g.ph == "line" ? [null, "ESCUTE A DEIXA DA PARCEIRA", 0, 1] : g.ph == "pick" ? ["← ↑ ↓ →", "ESCOLHA A RESPOSTA QUE CONTINUA A CENA", 0, 1] : null),
  // canto: o que a próxima nota pede. No Difícil, só nos primeiros segundos
  canto7(g) {
    if (g.ph != "go" || !g.notes || (g.dk == "dificil" && g.tt > 8)) return null;
    const t = g.tt,
      act = g.notes.find((n) => n.act);
    if (act) return g.lane == act.l ? ["E", "SEGURE A NOTA!", 1] : [g.lane < act.l ? "↑" : "↓", "VOLTE PARA A NOTA!"];
    const n = g.notes.find((x) => x.k != "cue" && (x.k == "br" || x.k == "ad" ? t < x.t + x.d : !x.j) && x.t - t < 1.6);
    if (!n) return null;
    if (n.k == "br") return [null, "SOLTE E RESPIRE 💨"];
    if (n.k == "ad") return ["E", "APERTE NO RITMO DOS PONTINHOS"];
    if (g.lane != n.l) return [g.lane < n.l ? "↑" : "↓", g.lane < n.l ? "SUBA A VOZ" : "DESÇA A VOZ"];
    return n.t - t <= g.W ? ["E", "CANTE!", 1] : ["E", "PREPARE: aperte quando a nota chegar na linha"];
  },
  // provas contínuas: o comando essencial nos primeiros segundos
  danca: (g) => (g.tt < 8 ? ["← ↑ ↓ →", "APERTE QUANDO A SETA ENCOSTAR NA LINHA DOURADA"] : null),
  coreo7: (g) => (g.tt < 9 ? ["← ↑ ↓ →", "APERTE A SETA QUANDO ELA CHEGAR NA LINHA"] : null),
  salto: (g) => (g.tt < 7 ? ["↑", "PULE O QUE ESTÁ NO CHÃO (segure = mais alto)"] : null),
  canto: (g) => (g.tt < 8 ? ["↑ ↓", "SIGA A LINHA DOURADA COM A VOZ"] : null),
};
function uxNow(k, on) {
  const gEl = document.getElementById("game");
  if (!gEl) return;
  let el = document.getElementById("uxn"),
    r = null;
  if (on && UXNOW[k])
    try {
      r = UXNOW[k](WD.g);
    } catch (e) {}
  if (!r) {
    if (el) el.hidden = true;
    return;
  }
  if (!el) {
    el = document.createElement("div");
    el.id = "uxn";
    el.setAttribute("role", "status");
    gEl.appendChild(el);
  }
  const h = `${r[0] ? `<span class=uxk-c>${uxCaps(r[0])}</span>` : ""}<b>${uxEsc(r[1])}</b>`;
  if (el._h !== h) {
    el._h = h;
    el.innerHTML = h;
  }
  el.classList.toggle("go", !!r[2]);
  el.classList.toggle("up", !!r[3]);
  el.hidden = false;
}
// telas de escolha (ateliê, make, transformação) não diziam as teclas
function uxPick() {
  if (UX.off || document.querySelector("#mg4i:not(.out), .a7-keys")) return null;
  const tf = document.getElementById("tf7");
  if (tf && !tf.hidden && tf.innerHTML) return tf.querySelector(".tf7-x") ? [["E", "parar na faixa verde"]] : [["← →", "escolher"], ["E", "confirmar"], ["clique", "também serve"]];
  if (document.querySelector(".at-work.ch")) return [["← ↑ ↓ →", "escolher"], ["E", "confirmar"], ["clique", "também serve"]];
  return null;
}
function uxOn() {
  if (UX.off || typeof WD == "undefined" || !WD || !WD.cfg || WD.cfg.kind != "game") return false;
  const g = WD.g;
  if (!g || g.endT != null || !(g.tt >= 0) || g._ok === 0) return false;
  if (typeof CINE != "undefined" && CINE && CINE.on) return false;
  if (g.ph == "prep") return false;
  const m = document.getElementById("m");
  if (m && m.innerHTML.trim()) return false;
  // telas que já mostram as próprias teclas: humor (mesa/palco), ateliê, preparação de canto/coreografia, cartão
  if (document.getElementById("h7") || document.querySelector(".mx7p, .at-work, #mg4i:not(.out)")) return false;
  return true;
}
function uxBar() {
  const gEl = document.getElementById("game");
  if (!gEl) return;
  let el = UX.el;
  const k = typeof GFX != "undefined" && GFX ? GFX.k : null,
    on = uxOn(),
    rows = on ? uxRows(k, GFX && GFX.o) : uxPick();
  uxNow(k, on);
  // com as cartas de resposta na tela, o painel sairia por cima da primeira: o aviso do alto já diz as teclas
  if (!rows || (on && WD.g && WD.g.cards && UXNOW[k])) {
    if (el) el.hidden = true;
    return;
  }
  if (!el || !el.isConnected) {
    el = UX.el = document.createElement("div");
    el.id = "uxk";
    el.setAttribute("aria-hidden", "true");
    gEl.appendChild(el);
  }
  const h = `<b class=uxk-t>CONTROLES</b>${rows
    .slice(0, 5)
    .map(([c, a]) => `<span class=uxk-r>${c ? `<span class=uxk-c>${uxCaps(c)}</span>` : ""}<span class=uxk-a>${uxEsc(a)}</span></span>`)
    .join("")}`;
  if (UX.h !== h) {
    UX.h = h;
    el.innerHTML = h;
  }
  el.hidden = false;
}

(() => {
  if (typeof window == "undefined" || typeof document == "undefined" || typeof HTMLElement == "undefined") return;
  // transformação: as setas andam entre as opções e E confirma (antes só dava para clicar)
  window.addEventListener(
    "keydown",
    (e) => {
      const tf = document.getElementById("tf7"),
        k = (e.key || "").toLowerCase();
      if (!tf || tf.hidden || !tf.innerHTML || tf.querySelector(".tf7-x") || document.querySelector("#mg4i:not(.out)")) return;
      const L = [...tf.querySelectorAll("button:not([disabled])")].filter((b) => b.offsetParent),
        i = L.indexOf(document.activeElement),
        d = { arrowright: 1, arrowdown: 1, arrowleft: -1, arrowup: -1 }[k];
      if (!L.length || (!d && k != "e")) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      if (d) L[(i + d + L.length) % L.length].focus();
      else if (i >= 0 && !e.repeat) L[i].click();
    },
    true,
  );
  const loop = () => {
    try {
      uxBar();
    } catch (e) {}
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
})();
