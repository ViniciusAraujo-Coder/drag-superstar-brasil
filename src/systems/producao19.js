// =====================================================================
// 14.0 · A PRODUÇÃO: gravar não é lançar
// =====================================================================
// Toda temporada criada vira uma PRODUÇÃO com um id interno (nunca mostrado: na tela ela é "Temporada inédita"). O número oficial
// (Temporada 8, All Stars 2) só existe quando ela é LANÇADA, e nunca muda depois.
// dsb_prod = { seq: último número interno, off: { c, a } último número oficial de cada formato,
//              p: [ { id, sn, as, st, ant, cr, up, ep, fn, nm, cast, me, slot, sl, win, hof, rec, nota } ] }
// Estados: rascunho · gravacao · gravada · exibicao · finalizada · arquivada · cancelada
// O Hall da Fama (dsb_hof) passa a ser o registro OFICIAL: só guarda temporadas lançadas. O que foi gravado
// e ainda não foi ao ar espera em p[].hof. Entradas antigas do Hall continuam lá, com o número que já tinham.
// dsb_fran = { rep: reputação da franquia (0–100), t: [ registros das temporadas lançadas ] }
// =====================================================================
const F19 = { dom: typeof HTMLElement != "undefined" && typeof document != "undefined" && !!document.getElementById("game") };
const F19ST = {
  rascunho: ["📝", "Rascunho", "#9a8cc0"],
  gravacao: ["🎥", "Em gravação", "#ff9f43"],
  gravada: ["📼", "Gravada", "#2fd4c4"],
  exibicao: ["📺", "Em exibição", "#ff4fa8"],
  finalizada: ["🏁", "Finalizada", "#3ddc97"],
  arquivada: ["🗄️", "Arquivada", "#8a8aa8"],
  cancelada: ["✖️", "Cancelada", "#ff5f5f"],
};
const f19Ld = (k, d) => {
  try {
    return JSON.parse(localStorage.getItem(k)) || d;
  } catch (e) {
    return d;
  }
};
const f19Sv = (k, v) => {
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch (e) {}
};
const f19M = () => {
  const m = f19Ld("dsb_prod", {});
  return { seq: m.seq || 0, off: m.off || { c: 0, a: 0 }, p: m.p || [] };
};
const f19Fr = () => {
  const m = f19Ld("dsb_fran", {});
  return { rep: m.rep == null ? 60 : m.rep, t: m.t || [] };
};
const f19Hoje = () => new Date().toISOString().slice(0, 10);
const f19Data = (d) => (d ? d.split("-").reverse().join("/") : "—");
const f19Esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
// a produção da temporada que está aberta agora
const f19Eu = (M) => (S && S.pid ? (M || f19M()).p.find((p) => p.id === S.pid) : null);

// ---------- o número oficial ----------
// o próximo número de cada formato: maior entre o que o Hall da Fama já tem e o que a produção já deu
function f19Prox(as) {
  const M = f19M();
  let n = M.off[as ? "a" : "c"] || 0;
  try {
    hofl().forEach((x) => !!x.as == !!as && +x.sl > n && (n = +x.sl));
  } catch (e) {}
  return n + 1;
}
// rótulo de quem ainda não foi ao ar
const f19Rot = (x) => {
  const id = x ? (x === S ? S.pid : x.prod) : null;
  return x && x.as ? "All Stars inédito" : "Temporada inédita";
};

// ---------- criar e acompanhar ----------
function f19Nova() {
  if (!S || S.mm || S.pid != null) return;
  const M = f19M();
  // o save que esta temporada vai ocupar: se havia uma gravação inacabada nele, ela se perde
  M.p.forEach((p) => {
    if (p.slot === S.slot && ["rascunho", "gravacao"].includes(p.st)) {
      p.ant = p.st;
      p.st = "cancelada";
      p.mot = "o jogo salvo foi usado por outra produção";
    }
  });
  S.pid = ++M.seq;
  S.sl = null;
  M.p.unshift({ id: S.pid, sn: S.sn, as: S.as ? 1 : 0, st: "rascunho", cr: f19Hoje(), up: f19Hoje(), ep: 0, slot: S.slot, cast: Q.map((q) => q.n), me: S.me != null && Q[S.me] ? Q[S.me].n : null, spec: S.spec ? 1 : 0 });
  M.p = M.p.slice(0, 80);
  f19Sv("dsb_prod", M);
}
// guarda o andamento: episódio, tema, estado
function f19Anda() {
  if (!S || S.mm || S.pid == null) return;
  const M = f19M(),
    p = f19Eu(M);
  if (!p) return;
  p.ep = S.ep;
  p.fn = S.fn ? 1 : 0;
  p.up = f19Hoje();
  p.slot = S.slot;
  try {
    p.nm = shwId().n;
  } catch (e) {}
  if (p.st == "rascunho" && (S.ep > 0 || S.ph == "show")) p.st = "gravacao";
  f19Sv("dsb_prod", M);
}
// save antigo, de antes da 14.0: vira uma produção. Se o número dele nunca foi ao Hall da Fama, ele é devolvido
function f19Migra() {
  if (!S || S.mm || S.pid != null || !S.qs) return;
  let no = false;
  try {
    no = hofl().some((h) => h.ss == S.sn && !!h.as == !!S.as && h.sl != null);
  } catch (e) {}
  if (!no) S.sl = null;
  f19Nova();
  const M = f19M(),
    p = f19Eu(M);
  if (p) {
    p.st = S.win != null ? "gravada" : "gravacao";
    p.mig = 1;
    p.cr = "antes da 14.0";
    f19Sv("dsb_prod", M);
  }
  f19Anda();
}

// ---------- o Hall da Fama recebe só o que foi ao ar ----------
// depois de hof(): as entradas desta temporada saem do Hall oficial e esperam na produção
function f19Segura() {
  if (!S || S.pid == null) return;
  const M = f19M(),
    p = f19Eu(M);
  if (!p || p.sl != null) return;
  const h = hofl(),
    // quem volta num All Stars traz o número da temporada de origem na ficha: aqui ele é apagado
    minhas = h.filter((x) => x.ss == S.sn && !!x.as == !!S.as);
  if (!minhas.length) return;
  minhas.forEach((x) => ((x.prod = p.id), (x.sl = null)));
  p.hof = minhas;
  f19Sv("dsb_hof", h.filter((x) => !minhas.includes(x)));
  if (S.win != null) {
    p.st = "gravada";
    p.win = Q[S.win] ? Q[S.win].n : null;
    p.ep = S.ep;
    p.fn = 1;
  }
  f19Sv("dsb_prod", M);
}

// ---------- lançar ----------
function f19Lanca(id) {
  const M = f19M(),
    p = M.p.find((x) => x.id === id);
  if (!p || !(p.st == "gravada" || (p.st == "arquivada" && p.ant == "gravada")) || p.sl != null) return null;
  const k = p.as ? "a" : "c",
    n = f19Prox(p.as);
  M.off[k] = n;
  // quem estava em exibição termina a temporada no ar
  M.p.forEach((x) => x.st == "exibicao" && (x.st = "finalizada"));
  p.sl = n;
  p.st = "exibicao";
  p.lanc = f19Hoje();
  const h = hofl();
  (p.hof || []).forEach((x) => {
    x.sl = n;
    h.unshift(x);
  });
  p.hof = [];
  f19Sv("dsb_hof", h.slice(0, 160));
  f19Sv("dsb_prod", M);
  // a temporada que está aberta (fim de temporada na tela) ganha o número também
  if (S && S.pid === id) {
    S.sl = n;
    try {
      save();
    } catch (e) {}
  }
  const r = typeof a19Lanca == "function" ? a19Lanca(p, n) : null;
  return { n, r, p };
}
function f19Muda(id, st) {
  const M = f19M(),
    p = M.p.find((x) => x.id === id);
  if (!p) return;
  if (st == "volta") {
    p.st = p.ant || "gravacao";
    p.ant = null;
  } else {
    if (["exibicao", "finalizada"].includes(p.st)) return; // o que foi ao ar não se desfaz
    p.ant = p.st;
    p.st = st;
    if (st == "cancelada") {
      p.mot = "cancelada por você";
      // o jogo salvo dela vai junto
      try {
        const d = load(p.slot);
        if (d && d.S && d.S.pid === id) localStorage.removeItem("dsb_" + p.slot);
      } catch (e) {}
    }
  }
  f19Sv("dsb_prod", M);
}
function f19Tira(id) {
  const M = f19M(),
    p = M.p.find((x) => x.id === id);
  if (!p || p.sl != null) return;
  M.p = M.p.filter((x) => x !== p);
  f19Sv("dsb_prod", M);
}
// dá para continuar se o jogo salvo ainda é desta produção
const f19Save = (p) => {
  try {
    const d = load(p.slot);
    return d && d.S && d.S.pid === p.id && d.S.win == null ? p.slot : 0;
  } catch (e) {
    return 0;
  }
};

// =====================================================================
// A CENTRAL DA FRANQUIA
// =====================================================================
const F19AB = [
  ["prod", "🎬", "Produção"],
  ["aud", "📈", "Audiência"],
  ["hist", "📚", "Histórico"],
  ["pop", "⭐", "Popularidade"],
  ["as", "💄", "All Stars"],
];
let F19A = "prod";
function f19Central(aba) {
  if (aba) F19A = aba;
  gm("full");
  try {
    scene("title");
  } catch (e) {}
  const Fr = f19Fr(),
    corpo = { prod: f19Prods, aud: () => (typeof a19Painel == "function" ? a19Painel() : ""), hist: f19Hist, pop: () => (typeof a19Pop == "function" ? a19Pop() : ""), as: () => (typeof a19AS == "function" ? a19AS() : "") }[F19A] || f19Prods;
  A.innerHTML = `<div class=f19><header class=f19-hd><div><small>Drag Superstar Brasil · central da franquia</small><h2>📺 Central da Franquia</h2></div><div class=f19-rep title="Reputação da franquia"><b>${Math.round(Fr.rep)}</b><span>reputação</span><i style="--v:${Math.round(Fr.rep)}%"></i></div></header>
  <nav class=f19-tab role=tablist>${F19AB.map(([k, ic, n]) => `<button type=button role=tab class="btn sm${k == F19A ? " on" : ""}" aria-selected=${k == F19A} onclick="f19Central('${k}')">${ic} ${n}</button>`).join("")}</nav>
  <div class=f19-c>${corpo()}</div>
  <div class=c><button class="btn ghost" onclick="window.title()">◂ Voltar</button></div></div>`;
}
function f19Prods() {
  const M = f19M(),
    L = M.p.filter((p) => !(p.st == "rascunho" && !f19Save(p) && p.ep == 0 && p.cr != f19Hoje())); // rascunho vazio e antigo não ocupa a lista
  if (!L.length) return `<p class=f19-vz>Nenhuma produção ainda. Comece uma temporada e ela aparece aqui.</p>`;
  const no = L.filter((p) => p.sl != null),
    fora = L.filter((p) => p.sl == null);
  const card = (p) => {
    const [ic, n, c] = F19ST[p.st] || F19ST.rascunho,
      cont = f19Save(p),
      pode = p.st == "gravada" || (p.st == "arquivada" && p.ant == "gravada"),
      tot = 8,
      pr = p.st == "gravada" || p.sl != null ? 100 : Math.round(((p.ep || 0) / tot) * 100),
      bt = [];
    if (cont && !["cancelada"].includes(p.st)) bt.push(`<button type=button class="btn sm" onclick="cont(${cont})">▶ Continuar</button>`);
    if (pode) bt.push(`<button type=button class="btn sm" onclick="f19Vai(${p.id})">📺 Lançar como ${p.as ? "All Stars" : "Temporada"} ${f19Prox(p.as)}</button>`);
    if (["rascunho", "gravacao", "gravada"].includes(p.st)) bt.push(`<button type=button class="btn sm ghost" onclick="f19Muda(${p.id},'arquivada');f19Central()">🗄️ Arquivar</button>`);
    if (p.st == "arquivada") bt.push(`<button type=button class="btn sm ghost" onclick="f19Muda(${p.id},'volta');f19Central()">↩ Desarquivar</button>`);
    if (["rascunho", "gravacao", "arquivada"].includes(p.st) && !(p.st == "arquivada" && p.ant == "gravada")) bt.push(`<button type=button class="btn sm ghost" onclick="f19Cancela(${p.id})">✖ Cancelar</button>`);
    if (["cancelada", "arquivada"].includes(p.st)) bt.push(`<button type=button class="btn sm ghost" onclick="f19Tira(${p.id});f19Central()">🗑 Tirar da lista</button>`);
    if (p.sl != null) bt.push(`<button type=button class="btn sm ghost" onclick="f19Rec(${p.id})">📈 Repercussão</button>`);
    return `<article class="f19-p${p.sl != null ? " no" : ""}" style="--c:${c}"><div class=f19-ph><span class=f19-id>${p.sl != null ? (p.as ? "AS" : "T") + p.sl : "REC"}</span><div><b>${p.sl != null ? (p.as ? "All Stars " : "Temporada ") + p.sl : p.as ? "All Stars inédito" : "Temporada inédita"}</b><small>${f19Esc(p.nm || "Tema ainda não anunciado")}</small></div><span class=f19-st>${ic} ${n}</span></div>
    <div class=f19-pb><span>📅 ${p.mig ? p.cr : f19Data(p.cr)}</span><span>${p.st == "gravada" || p.sl != null ? "🎬 gravação completa" : `🎬 ${p.fn ? "final" : "episódio " + ((p.ep || 0) + 1)} de ${tot}`}</span>${p.me ? `<span>💄 ${f19Esc(p.me.split(" ")[0])}</span>` : ""}${p.win ? `<span>👑 ${f19Esc(p.win)}</span>` : ""}${p.nota != null ? `<span>📈 ${p.nota} · ${a19Faixa(p.nota)[0]}</span>` : ""}</div>
    <div class=f19-bar><i style="width:${pr}%"></i></div>
    <p class=f19-cast>${(p.cast || []).map((n) => f19Esc(n.split(" ")[0])).join(" · ")}</p>${p.mot ? `<p class=f19-mot>${f19Esc(p.mot)}</p>` : ""}
    <div class=f19-bt>${bt.join("")}</div></article>`;
  };
  return `<p class=f19-sub>O número oficial só é dado quando a temporada vai ao ar. Gravação inacabada, arquivada ou cancelada não gasta número.</p>
  ${fora.length ? `<h3 class=f19-h>Nos bastidores <span>${fora.length}</span></h3><div class=f19-gr>${fora.map(card).join("")}</div>` : ""}
  ${no.length ? `<h3 class=f19-h>No ar e no arquivo <span>${no.length}</span></h3><div class=f19-gr>${no.map(card).join("")}</div>` : ""}`;
}
function f19Cancela(id) {
  const p = f19M().p.find((x) => x.id === id);
  if (!p) return;
  A.innerHTML = `<div class=f19><h2>✖ Cancelar esta gravação?</h2><div class=pan><p>Ela não vai ao ar e não gasta número.${f19Save(p) ? " <b>O jogo salvo dela será apagado.</b>" : ""}</p><div class=c><button class="btn ghost" onclick="f19Central()">Voltar</button><button class=btn onclick="f19Muda(${id},'cancelada');f19Central()">Cancelar a gravação</button></div></div></div>`;
}
// lançamento a partir da central ou do fim da temporada
function f19Vai(id) {
  const r = f19Lanca(id);
  if (!r) return f19Central();
  if (typeof a19Estreia == "function") return a19Estreia(r);
  f19Central();
}
function f19Rec(id) {
  const t = f19Fr().t.find((x) => x.prod === id);
  if (t && typeof a19Relatorio == "function") return a19Relatorio(t, "f19Central('prod')");
  f19Central();
}
function f19Hist() {
  const Fr = f19Fr();
  let H = [];
  try {
    const g = {};
    hofl().forEach((x) => {
      if (x.sl == null) return; // fita sem final (15.0) não foi ao ar
      const k = (x.as ? "a" : "c") + x.sl;
      (g[k] = g[k] || { as: x.as, sl: x.sl, ss: x.ss, q: [] }).q.push(x);
    });
    H = Object.values(g);
  } catch (e) {}
  if (!H.length) return `<p class=f19-vz>Nenhuma temporada foi ao ar ainda.</p>`;
  H.sort((a, b) => (b.as ? 1 : 0) - (a.as ? 1 : 0) || b.sl - a.sl);
  return `<div class=f19-gr>${H.map((s) => {
    const t = Fr.t.find((x) => !!x.as == !!s.as && x.sl == s.sl && x.rec && x.aud),
      w = s.q.find((x) => (x.pl || "").includes("Venc")),
      fin = s.q.filter((x) => x.pos != null && +x.pos <= 4 && x !== w).sort((a, b) => a.pos - b.pos);
    return `<article class="f19-p no" style="--c:${t ? a19Faixa(t.rec.nota)[1] : "#8a8aa8"}"><div class=f19-ph><span class=f19-id>${s.as ? "AS" : "T"}${s.sl}</span><div><b>${s.as ? "All Stars" : "Temporada"} ${s.sl}</b><small>${t ? f19Esc(t.nm || "") : "antes da 14.0: sem dados de audiência"}</small></div>${t ? `<span class=f19-st>${a19Faixa(t.rec.nota)[2]} ${t.rec.nota}</span>` : ""}</div>
    <div class=f19-pb>${w ? `<span>👑 ${f19Esc(w.n)}</span>` : ""}${fin.length ? `<span>🏁 ${fin.map((x) => f19Esc(x.n.split(" ")[0])).join(", ")}</span>` : ""}${t ? `<span>📺 média ${String(t.aud.med).replace(".", ",")}</span><span>⭐ ${f19Esc(t.ind.pop || "—")}</span>` : ""}</div>
    ${t && t.leg ? `<p class=f19-cast>${f19Esc(t.leg)}</p>` : ""}
    <div class=f19-bt>${t ? `<button type=button class="btn sm ghost" onclick="a19Relatorio(f19Fr().t.find(x=>x.prod==${t.prod}),'f19Central(\\'hist\\')')">📈 Repercussão</button>` : ""}</div></article>`;
  }).join("")}</div>`;
}

// =====================================================================
// ENCAIXE
// =====================================================================
(() => {
  const st0 = start;
  start = window.start = function () {
    const r = st0.apply(this, arguments);
    try {
      f19Nova();
      f19Anda();
    } catch (e) {
      console.error("[f19] start", e);
    }
    return r;
  };
  const ct0 = cont;
  cont = window.cont = function () {
    const r = ct0.apply(this, arguments);
    try {
      f19Migra();
    } catch (e) {
      console.error("[f19] cont", e);
    }
    return r;
  };
  const wk0 = werk;
  werk = window.werk = function () {
    const r = wk0.apply(this, arguments);
    try {
      f19Anda();
    } catch (e) {}
    return r;
  };
  const hf0 = hof;
  hof = window.hof = function () {
    const r = hf0.apply(this, arguments);
    try {
      f19Segura();
    } catch (e) {
      console.error("[f19] hof", e);
    }
    return r;
  };
  // um save apagado leva junto a gravação inacabada dele
  if (typeof del == "function") {
    const dl0 = del;
    del = window.del = function (n) {
      let id = null;
      try {
        const d = load(n);
        id = d && d.S && d.S.pid;
      } catch (e) {}
      const r = dl0.apply(this, arguments);
      try {
        if (id != null && !load(n)) {
          const M = f19M(),
            p = M.p.find((x) => x.id === id);
          if (p && ["rascunho", "gravacao"].includes(p.st)) (p.ant = p.st), (p.st = "cancelada"), (p.mot = "o jogo salvo foi apagado"), f19Sv("dsb_prod", M);
        }
      } catch (e) {}
      return r;
    };
  }
  const rs0 = rst;
  rst = window.rst = function () {
    try {
      ["dsb_prod", "dsb_fran"].forEach((k) => localStorage.removeItem(k));
    } catch (e) {}
    return rs0.apply(this, arguments);
  };
  // fim de temporada: a gravação está pronta, falta ir ao ar
  const poe = () => {
    if (!F19.dom || !S || S.pid == null || S.win == null) return;
    const M = f19M(),
      p = f19Eu(M);
    if (!p || A.querySelector(".f19-fim")) return;
    const m = A.querySelector(".fe-more") || A.querySelector(".c:last-child");
    const h = p.sl != null ? `<div class="pan f19-fim"><b>📺 No ar como ${p.as ? "All Stars" : "Temporada"} ${p.sl}</b><p>Ela já está no Hall da Fama.</p><button type=button class="btn sm ghost" onclick="f19Rec(${p.id})">📈 Ver a repercussão</button></div>` : `<div class="pan f19-fim"><b>📼 Gravação concluída</b><p>Ela só entra no Hall da Fama e ganha número quando for ao ar.</p><div class=f19-bt><button type=button class=btn onclick="f19Vai(${p.id})">📺 Lançar como ${p.as ? "All Stars" : "Temporada"} ${f19Prox(p.as)}</button><button type=button class="btn ghost" onclick="f19Central('prod')">Guardar para depois</button></div></div>`;
    m && m.insertAdjacentHTML ? m.insertAdjacentHTML("beforebegin", h) : A.insertAdjacentHTML("beforeend", h);
  };
  const fe0 = flowEnd;
  flowEnd = window.flowEnd = function () {
    const r = fe0.apply(this, arguments);
    try {
      poe();
    } catch (e) {
      console.error("[f19] fim", e);
    }
    return r;
  };
})();
