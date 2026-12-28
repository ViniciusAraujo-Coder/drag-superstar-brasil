// =====================================================================================
// lab24.js · 17.1 · LABORATÓRIO DE PROVAS: jogar qualquer prova solta, sem temporada
// -------------------------------------------------------------------------------------
// Abre pelo menu principal (🧪 Laboratório de provas). Lista as provas principais (uma por episódio,
// com a variante certa), os minidesafios e os jogos da final. Escolha clássica ou All Stars e jogue.
// A prova roda numa temporada de mentira (slot 9, que nenhuma prateleira lê): nada de save, Hall da
// Fama ou trajetória é tocado. No fim mostra a nota e deixa jogar de novo ou voltar à lista.
// =====================================================================================
const LAB24 = { on: 0, run: 0, L: null, f: "todas", c: "todas", as: 0, ult: null };
// 18.0: categorias da galeria. Uma prova pode estar em mais de uma (ex.: o hino do grupo é musical e em grupo).
const LAB24CAT = [
  ["atuacao", "🎬", "Atuação"],
  ["comedia", "🎤", "Comédia e Roast"],
  ["impro", "💬", "Improviso"],
  ["costura", "🧵", "Costura e criação"],
  ["make", "💄", "Design e maquiagem"],
  ["danca", "💃", "Dança e performance"],
  ["musical", "🎶", "Musical"],
  ["imita", "🃏", "Imitação de famosas"],
  ["grupo", "👯", "Desafios em grupo"],
  ["especial", "✨", "Especiais e final"],
];
function lab24Tags(x) {
  const k = x.k,
    v = (x.o && x.o.v) || "",
    T = [];
  if (/^(cena7|terror7|filme23|comercial7)$/.test(k)) T.push("atuacao");
  if (/^(roast7|veneno7|fantoche33)$/.test(k) || (k == "comedia7" && v != "imita")) T.push("comedia");
  if (/^(impro|stand|talk)$/.test(k)) T.push("impro");
  if (/^(costura7|look)$/.test(k)) T.push("costura");
  if (/^(make7|make|transf7|marca7)$/.test(k)) T.push("make");
  if (/^(danca|memo|salto|fio|pose|papa|luz)$/.test(k) || (k == "coreo7" && v != "musical")) T.push("danca");
  if (/^(canto7|canto)$/.test(k) || (k == "coreo7" && v == "musical")) T.push("musical");
  if (k == "comedia7" && v == "imita") T.push("imita");
  if (v == "girl" || k == "filme23" || k == "transf7" || v == "musical") T.push("grupo");
  if (x.tipo == "final" || /^(cozinha7|marca7)$/.test(k)) T.push("especial");
  if (!T.length) T.push("especial");
  return T;
}
const LAB24SLOT = 9;

function lab24Cat() {
  const L = [],
    vis = new Set(),
    off = typeof PV21OFF != "undefined" ? PV21OFF : new Set();
  const add = (k, o, ep, tipo, epi) => {
    if (!k || !GAMES[k]) return;
    o = o || {};
    const v = o.v || (o.mash ? "mash" : o.blind ? "blind" : o.terror ? "terror" : ""),
      id = tipo + ":" + k + ":" + v;
    if (vis.has(id)) return;
    vis.add(id);
    const sp = typeof mg4Spec == "function" ? mg4Spec(k, o) : null;
    L.push({ k, o, tipo, epi, ep, n: (sp && sp.n) || ep || k, ic: (sp && sp.ic) || "🎮", cat: (sp && sp.cat) || "" });
  };
  EPOOL.forEach((e, i) => {
    if (off.has(e.t)) return;
    const x = xkOf(e);
    if (x) add(x[0], x[1], e.t, "maxi", i);
  });
  EPOOL.forEach((e, i) => {
    if (off.has(e.t)) return;
    const m = typeof mkOf == "function" ? mkOf(e) : e.mk;
    if (m) add(m[0], m[1], (e.mi && e.mi.n) || e.t, "mini", i);
  });
  if (typeof MG4MX != "undefined") for (const k in MG4MX) (MG4MX[k] || []).forEach((x) => add(x[0], x[1], "", "mini", 0));
  if (typeof MG4FIN != "undefined") (MG4FIN.xk || []).concat(MG4FIN.mk || []).forEach(([x]) => add(x[0], x[1], "Grande Final", "final", 0));
  return L;
}

// temporada de mentira: mesmos campos de start(), sem salvar, sem cenas, sem contar temporada
function lab24Temp(it) {
  if (!Array.isArray(Q) || Q.length < 6) reset([]);
  const me = LAB24.me != null && Q[LAB24.me] ? LAB24.me : 0;
  ASM = LAB24.as ? 1 : 0;
  S = { me, qs: Q.map((q) => q.id), ep: 0, rel: {}, en: 80, mo: 70, fame: {}, hist: {}, pts: {}, stars: {}, log: [], prep: LAB24.ens ? 30 : 0, glam: 0, ap: 4, ally: {}, mw: -1, elo: [], fn: 0, spec: 0, ret: 0, rom: {}, dif: typeof DIF != "undefined" ? DIF : 0, as: ASM, rt: 0, sn: 0, sab: {}, guard: 0, dr: null, hd: null, fmt: "solo", tm: null, un: [], pactT: 0, pp: null, pact: null, opact: null, eep: {}, win: null, slot: LAB24SLOT, pa: [], pr: [], lab: 1 };
  S.epi = Array(8).fill(it.epi || 0);
  Q.forEach((q) => {
    S.fame[q.id] = 50;
    S.hist[q.id] = [];
    S.pts[q.id] = 0;
    S.stars[q.id] = 0;
    S.rel[q.id] = 400;
  });
  INS = 1;
}

function lab24() {
  LAB24.on = 1;
  LAB24.run++;
  lab24X(0);
  if (typeof h7Close == "function") h7Close();
  if (typeof CAM != "undefined") (CAM.lock = null), (CAM.pri = 0), (CAM.hold = 0);
  if (typeof scene == "function") scene("title", {}, 1);
  if (S && S.lab) S = undefined; // sem temporada de mentira na lista (some a barra da queen)
  gm("full");
  LAB24.L = lab24Cat();
  lab24Lista();
}
function lab24Lista() {
  const F0 = [["todas", "Todas"], ["maxi", "Principais"], ["mini", "Minis"], ["final", "Final"]],
    TP = { maxi: "Prova principal", mini: "Minidesafio", final: "Final" },
    L0 = LAB24.L.map((x, i) => [x, i]).filter(([x]) => LAB24.f == "todas" || x.tipo == LAB24.f),
    tg = (x) => x.tags || (x.tags = lab24Tags(x)),
    nC = (c) => L0.filter(([x]) => c == "todas" || tg(x).includes(c)).length,
    card = ([x, i]) => `<button type=button class="lab24-c${LAB24.ult === i ? " on" : ""}" onclick="lab24Go(${i})"><b>${x.ic}</b><span>${h7Esc(x.n)}</span><small>${TP[x.tipo]}${x.tipo == "mini" && x.ep && x.ep != x.n ? " · " + h7Esc(x.ep) : ""}</small></button>`,
    // em "Todas" a lista vem separada por categoria (cada prova só na primeira categoria dela)
    corpo =
      LAB24.c == "todas"
        ? LAB24CAT.map(([c, ic, n]) => {
            const it = L0.filter(([x]) => tg(x)[0] == c);
            return it.length ? `<h3 class=lab24-h>${ic} ${n}</h3>${it.map(card).join("")}` : "";
          }).join("")
        : L0.filter(([x]) => tg(x).includes(LAB24.c)).map(card).join("") || `<p class=lab24-0>Nenhuma prova deste tipo aqui.</p>`;
  A.innerHTML = `<div class=lab24><header><h2>🧪 Galeria de provas</h2><p>Jogue qualquer prova solta, sem temporada. Nada aqui conta para os seus saves.</p></header>
<nav class=lab24-f>${F0.map(([k, n]) => `<button type=button class="btn small ${LAB24.f == k ? "" : "ghost"}" onclick="lab24F('${k}')">${n}</button>`).join("")}
<label class=lab24-as><input type=checkbox ${LAB24.as ? "checked" : ""} onchange="LAB24.as=this.checked?1:0"> 🌟 All Stars</label>
<label class=lab24-as title="muda a dificuldade das provas principais"><input type=checkbox ${LAB24.ens ? "checked" : ""} onchange="LAB24.ens=this.checked?1:0"> 🎭 Ensaiada</label></nav>
<div class=lab24-b><nav class=lab24-cats aria-label=categorias>${[["todas", "📚", "Todas"]].concat(LAB24CAT).map(([c, ic, n]) => {
    const q = nC(c);
    return `<button type=button class="${LAB24.c == c ? "on" : ""}"${q ? "" : " disabled"} onclick="lab24C('${c}')"><b>${ic}</b><span>${n}</span><i>${q}</i></button>`;
  }).join("")}</nav>
<div class=lab24-l>${corpo}</div></div>
<footer><button type=button class="btn ghost" onclick="lab24Sai()">⏏ Voltar ao menu</button></footer></div>`;
}
function lab24C(c) {
  LAB24.c = c;
  lab24Lista();
}
function lab24F(k) {
  LAB24.f = k;
  lab24Lista();
}
function lab24Go(n) {
  const it = LAB24.L[n];
  if (!it) return;
  LAB24.ult = n;
  const rid = ++LAB24.run;
  lab24Temp(it);
  A.innerHTML = "";
  gm("dock");
  lab24X(1);
  const o = Object.assign({}, it.o, it.tipo == "mini" ? {} : { maxi: 1 });
  try {
    GAMES[it.k](o, (p) => rid == LAB24.run && lab24Fim(it, p));
  } catch (e) {
    console.error("[lab24]", e);
    lab24Fim(it, null, e);
  }
}
// botão de sair no meio do teste
function lab24X(on) {
  let b = document.getElementById("lab24x");
  if (!on) return b && b.remove();
  if (!b) {
    b = document.createElement("button");
    b.id = "lab24x";
    b.type = "button";
    b.className = "btn ghost";
    b.textContent = "✕ Sair do teste";
    b.onclick = () => lab24();
    (document.getElementById("game") || document.body).appendChild(b);
  }
}
function lab24Fim(it, p, err) {
  lab24X(0);
  if (typeof h7Close == "function") h7Close();
  if (typeof CAM != "undefined") (CAM.lock = null), (CAM.pri = 0), (CAM.hold = 0);
  const m = S && S.mx7 && S.mx7.razoes ? S.mx7.razoes : [];
  if (typeof scene == "function") scene("title", {}, 1); // para o mundo da prova
  if (S && S.lab) S = undefined;
  gm("full");
  A.innerHTML = `<div class="lab24 lab24-r"><header><h2>${it.ic} ${h7Esc(it.n)}</h2><p>${err ? "A prova deu erro: " + h7Esc(String(err.message || err)) : "Fim do teste."}</p></header>
${p != null ? `<div class=lab24-p><b>${Math.round(p)}</b><small>nota da prova (0 a 100)</small></div>` : ""}
${m.length ? `<ul class=h7-why2>${m.map((x) => `<li>${x[0] > 0 ? "✓" : "✗"} ${h7Esc(x[1])}</li>`).join("")}</ul>` : ""}
<footer><button type=button class=btn onclick="lab24Go(${LAB24.L.indexOf(it)})">↻ Jogar de novo</button><button type=button class="btn ghost" onclick="lab24()">🧪 Outras provas</button><button type=button class="btn ghost" onclick="lab24Sai()">⏏ Menu</button></footer></div>`;
}
function lab24Sai() {
  LAB24.on = 0;
  LAB24.run++;
  lab24X(0);
  if (S && S.lab) S = undefined;
  ASM = 0;
  window.title();
}

// recorde pessoal das provas (mg4Best) não conta no laboratório: só lê o recorde, não grava
if (typeof mg4Best == "function") {
  const best0 = mg4Best;
  mg4Best = function (key, p) {
    if (LAB24.on && S && S.lab) {
      try {
        const b = JSON.parse(localStorage.getItem("dsb_mg4b") || "{}");
        return b[key] == null ? null : b[key];
      } catch (e) {
        return null;
      }
    }
    return best0.apply(this, arguments);
  };
}
