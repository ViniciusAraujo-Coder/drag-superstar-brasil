// 11.0 · O DIRETOR DO EPISÓDIO: onde a jogadora está, o que pode acontecer ali e com que frequência
// =====================================================================
// O episódio só anda para a frente: Werk Room → prova → palco → jurados → Bastidores → próximo episódio.
//   S.fase = { ep, sn, z } guarda a etapa. Três regras valem para tudo:
//   1. EVENTO TEM LUGAR. Briga, provocação e cutscene de drama só começam na Werk Room, com a sala na tela.
//      Tudo o que foi agendado por tempo confere o lugar de novo na hora de abrir.
//   2. NINGUÉM VOLTA. Depois que a competição começou, werk() é ignorado até o próximo episódio
//      (antes, responder a uma provocação que abria atrasada, já no palco, devolvia a jogadora para a sala).
//   3. NADA ABRE SOZINHO. Quem quer falar com você ganha um "!" e espera. A janela abre quando você vai lá.
// O que ficou sem resposta na sala não some: vira assunto nos Bastidores (S.u16p → lounge16.js).
// =====================================================================
const D16 = { force: 0, dom: 0, bloq: 0, nx: -1, nxT: 0, psiu: "" };
const D16Z = ["werk", "prova", "palco", "juri", "bast"];
const d16Fase = () => (S && S.fase && S.fase.ep === S.ep && S.fase.sn === S.sn ? S.fase.z : 0);
function d16Vai(z) {
  if (S && S.qs) S.fase = { ep: S.ep, sn: S.sn, z };
}
// está mesmo na Werk Room, com a sala na tela?
const d16Sala = () => !!(S && S.qs && d16Fase() == 0 && S.ph != "show" && typeof WD != "undefined" && WD && WD.cfg && WD.cfg.kind == "werk");
// assunto pendente que vai para os Bastidores
function d16Pend(o) {
  const L = (S.u16p = (S.u16p || []).filter((x) => S.ep - x.ep <= 1));
  if (!L.some((x) => x.k == o.k && x.a === o.a && x.b === o.b)) L.push(Object.assign({ ep: S.ep }, o));
}

// ---------- 1 e 2 · as etapas e a volta proibida ----------
(() => {
  const poe = (k, z) => {
    const f = window[k];
    if (typeof f != "function") return;
    window[k] = function () {
      if (S && S.qs && !S.mm) d16Vai(z);
      return f.apply(this, arguments);
    };
  };
  poe("maxi", 1);
  poe("look", 2);
  poe("runway", 2);
  poe("judge", 3);
  poe("lsyn", 3);
  poe("untuck", 4);
  const mi0 = mini;
  mini = window.mini = function () {
    if (S && S.qs && !S.mm && d16Fase() > 1) return; // a mini já passou neste episódio
    if (d16Sala()) d16Sai();
    d16Vai(1);
    return mi0.apply(this, arguments);
  };
  const wk0 = werk;
  werk = window.werk = function () {
    if (S && S.qs && !S.mm && S.ph == "show" && d16Fase() > 0) {
      D16.bloq++;
      return;
    }
    const r = wk0.apply(this, arguments);
    try {
      d16Chega();
    } catch (e) {
      console.error("[diretor] chegada", e);
    }
    return r;
  };
  // um episódio não pode virar duas vezes (toque duplo no botão de seguir)
  const nx0 = nxt;
  nxt = window.nxt = function () {
    const t = performance.now(),
      id = S.sn + "|" + S.ep;
    if (D16.nx === id && t - D16.nxT < 900 && d16Fase() == 0) return;
    S.fase = null;
    const r = nx0.apply(this, arguments);
    // a novidade do novo episódio acontece na Werk Room, não na sala dos Bastidores
    if (D16.dom && S && S.qs && !S.spec && !S.fn && WD && WD.cfg.kind == "unt16" && !CINE.on && typeof wkCfg == "function") {
      world(wkCfg());
      SCN = "werkpre";
      WD.ctrl = false;
    }
    D16.nx = S.sn + "|" + S.ep;
    D16.nxT = t;
    return r;
  };
})();

// ---------- 3 · convites: quem quer falar com você ----------
// devolve { ic, lb, go } quando a queen i tem algo a dizer; a ordem é a de importância
function d16Convite(i) {
  if (!S || !D16.dom || S.spec) return null;
  if (S.pp && S.pp[0] === i) return { ic: "💄", lb: "tem um pedido para você", go: d16Pedido };
  if (S.dr && S.dr.includes(i) && S.drs === S.ep) return { ic: "🔥", lb: "está brigando · se meter", go: d16Briga };
  if (S.ask && S.ask.riv && S.ask.i === i) return { ic: "⚔️", lb: "está te provocando · responder", go: () => d16Forca(askShow) };
  const s = S.bd && S.bd.sit;
  if (s && !s.none && !s.done && s.ep === S.ep && s.i === i && bdIn(i)) return { ic: "❗", lb: "quer falar com você", go: () => d16Sit(s) };
  const p = S.prod;
  if (p && !p.done && p.ep === S.ep && p.x === i && D16.prod && D16.prod.ep === S.ep) return { ic: "🎥", lb: "a produção quer gravar vocês duas", go: () => d16Jan(D16.prod.h) };
  return null;
}
function d16Forca(f) {
  D16.force = 1;
  try {
    f();
  } finally {
    D16.force = 0;
  }
}
function d16Jan(h) {
  const m = $("#m");
  if (m) m.innerHTML = `<div class="pie d16-j">${h}</div>`;
}
function d16Pedido() {
  const [a, b] = S.pp;
  d16Jan(`<div class=pie-h>${av(Q[a], 64, 0)}<div style=flex:1;min-width:0><b>💄 ${Q[a].n} faz um pedido</b><p>“Se você vencer o Lip Sync pelo Legado, elimina a ${nm1(b)}?”</p></div></div><div class=pie-b><button class="btn sm" onclick="pp(1)">🤝 Prometer</button><button class="btn sm ghost" onclick="pp(0)">🙅 Não prometo</button></div><p class=sm>A promessa vale por 3 episódios.</p>`);
}
function d16Briga() {
  const [a, b] = S.dr,
    w = S.drw && S.drw.a === a ? S.drw.why : "";
  d16Jan(`<div class=pie-h>${av(Q[a], 64, 2)}<div style=flex:1;min-width:0><b>🔥 ${nm1(a)} × ${nm1(b)}</b><p>${w ? w[0].toUpperCase() + w.slice(1) + "." : "As duas não se aguentam mais."}</p></div>${av(Q[b], 64, 2)}</div><div class=pie-b><button class="btn sm" onclick="dr(0)">Ficar com ${nm1(a)}</button><button class="btn sm" onclick="dr(1)">Ficar com ${nm1(b)}</button><button class="btn sm ghost" onclick="dr(2)">Deixar as duas</button></div>`);
}
function d16Sit(s) {
  const d = bdSitBuild(s);
  if (!d) return void (s.done = 1);
  BD.open = 1;
  BD.d = d;
  $("#m").innerHTML = bdSitHTML(s, d);
  say(s.i, d.line, 1);
}
// ao chegar: no máximo um "psiu" discreto, em balão, depois de um tempo para respirar
function d16Chega() {
  if (!D16.dom || !d16Sala() || S.spec) return;
  const id = S.sn + "|" + S.ep;
  if (D16.psiu === id) return;
  D16.psiu = id;
  setTimeout(() => {
    if (!d16Sala() || (typeof g9Cur == "function" && g9Cur()) || CINE.on || wblk()) return;
    const i = S.qs.find((x) => x !== S.me && d16Convite(x));
    if (i != null && !(S.ask && S.ask.riv)) say(i, P([`Psiu, ${nm1(S.me)}… depois passa aqui.`, `${nm1(S.me)}, quando der, quero falar com você.`, `Ei, ${nm1(S.me)}. Sem pressa, mas passa aqui.`]), 1);
  }, 9000);
}
// ao sair da sala: o que não foi resolvido fica para os Bastidores
function d16Sai() {
  if (S.dr) {
    if (S.dr.every(syIn)) d16Pend({ k: "dr", a: S.dr[0], b: S.dr[1], why: S.drw ? S.drw.why : "" });
    S.dr = S.drw = null;
  }
  if (S.ask) S.ask = null;
  const s = S.bd && S.bd.sit;
  if (s && !s.none && !s.done && s.ep === S.ep) {
    s.done = 1;
    if (bdIn(s.i) && /accuse|prov|envy|jealous/.test(s.k)) d16Pend({ k: "ignorou", a: s.i, b: S.me, s: s.k });
  }
  if (S.prod && S.prod.ep === S.ep) S.prod.done = 1;
  D16.prod = null;
  clearTimeout(BD.tm);
  const m = $("#m");
  if (m) m.innerHTML = "";
}

// ---------- ganchos (só no navegador: nas simulações de texto as janelas continuam abrindo direto) ----------
(() => {
  // agressão agendada confere o lugar antes de começar
  const ag0 = aggress;
  aggress = window.aggress = function () {
    if (!d16Sala()) return;
    return ag0.apply(this, arguments);
  };
  const as0 = askShow;
  askShow = window.askShow = function () {
    if (!d16Sala()) return void (S.ask = null);
    if (D16.dom && S.ask && S.ask.riv && !D16.force) return; // fica o balão e o ⚔️; você decide se responde
    return as0.apply(this, arguments);
  };
  // barraco na Werk Room é exceção: no máximo um a cada três episódios. Os outros amadurecem até os Bastidores
  const ev0 = event;
  event = window.event = function () {
    const r = ev0.apply(this, arguments);
    if (S.dr) {
      if (S.ep - (S.d16b == null ? -9 : S.d16b) < 3 || Math.random() < 0.4) {
        if (S.dr.every(syIn)) d16Pend({ k: "dr", a: S.dr[0], b: S.dr[1], why: S.drw ? S.drw.why : "" });
        S.dr = S.drw = null;
      } else S.d16b = S.ep;
    }
    return r;
  };
  const dd0 = d4Dir;
  d4Dir = window.d4Dir = function () {
    if (!d16Sala() || S.ep - (S.d16c == null ? -9 : S.d16c) < 2) return;
    const dr = S.dr; // o barraco acontece no chão da sala: não vira cutscene também
    S.dr = null;
    try {
      dd0.apply(this, arguments);
    } finally {
      S.dr = dr;
    }
    if (CINE.on) S.d16c = S.ep;
  };
  // a rival provoca no máximo uma vez por episódio, e não logo na chegada
  const ra0 = rivApproach;
  rivApproach = window.rivApproach = function (W) {
    if (((S.provN || {})[S.ep] || 0) >= 1 || S.dr || !d16Sala()) return;
    if (W.rv == null) W.rv = R(35, 55);
    return ra0.apply(this, arguments);
  };
  // acontecimentos espontâneos: mais silêncio entre um e outro
  const qp0 = qlEvPick;
  qlEvPick = window.qlEvPick = function (W) {
    if (S.dr || S.ep - (S.d16b == null ? -9 : S.d16b) < 2) qlE().briga = 1;
    const r = qp0.apply(this, arguments);
    if (QL.ev && QL.ev.k == "briga") S.d16b = S.ep;
    QL.evT = R(45, 70);
    return r;
  };
  const qe0 = qlEvEnd;
  qlEvEnd = window.qlEvEnd = function () {
    const r = qe0.apply(this, arguments);
    QL.evT = R(40, 65);
    return r;
  };
  if (typeof HTMLElement == "undefined" || !document.getElementById("game")) return;
  D16.dom = 1;
  bdSitLater = window.bdSitLater = () => {};
  const pe0 = prodEv;
  prodEv = window.prodEv = function () {
    const n = A.children.length,
      r = pe0.apply(this, arguments);
    if (A.children.length > n) {
      const el = A.firstElementChild;
      D16.prod = { ep: S.ep, h: el.innerHTML };
      el.remove();
      // uma conversa por vez: a produção não disputa com outro convite
      if (S.qs.some((x) => x !== S.prod.x && d16Convite(x))) S.prod.done = 1;
    }
    return r;
  };
  const pr0 = prodR;
  prodR = window.prodR = function () {
    D16.prod = null;
    return pr0.apply(this, arguments);
  };
  const pd0 = g9Pend;
  g9Pend = window.g9Pend = (i) => pd0(i) || !!d16Convite(i);
  const mn0 = menu;
  menu = window.menu = function (i) {
    const c = d16Sala() && !(typeof T15 != "undefined" && T15.on) ? d16Convite(i) : null;
    if (c && !$("#m").innerHTML.trim()) return c.go();
    return mn0.apply(this, arguments);
  };
  // o nome da ação, perto da queen, já diz o que ela quer
  const wd0 = world;
  world = window.world = function (cfg) {
    const W = wd0.apply(this, arguments);
    if (cfg && cfg.kind == "werk")
      W.ents.forEach((e) => {
        if (e.me || typeof e.id != "number") return;
        const l0 = e.label;
        e.label = () => {
          const c = d16Convite(e.id);
          return c ? `${c.ic} ${nm1(e.id)} ${c.lb}` : typeof l0 == "function" ? l0() : l0;
        };
      });
    return W;
  };
})();
