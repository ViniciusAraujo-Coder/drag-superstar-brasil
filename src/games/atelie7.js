// Drag Superstar Brasil 4.3 · atelie7.js — frente ATELIÊ (Maxis de criação)
// 1. GAMES.costura7 — Ateliê de Criação: a queen CONSTRÓI a peça.
//      (👑 categoria, no Baile) → 📐 molde → 🧵 tecido (orçamento) → 🎨 cor → 🧩 encaixe dos moldes
//      → ✂️ corte → 🪡 máquina (pedal + linha) → 📏 prova (ajuste) → ✨ acabamento (decisão + aplicação).
//      Cada etapa da confecção é um micro-jogo diferente. A peça vira o look real da passarela.
// 2. GAMES.make7 — Make de Conceito: conceito → base (igualar o tom) → olhos (cor + esfumar no ponto)
//      → contorno (guiar o pincel) → delineado (ângulo) → cílios (encaixe) → acabamento (boca + brilho).
//    mk7Face(opts, done): sequência curta de maquiagem (base, olhos, delineado, cílios) para outras frentes.
// 3. Episódios: Lixo de Luxo (EP[0]) e Baile (EP[4]) → costura7; episódio novo "Capa de Revista" → make7.
//    Cozinha da Diva e Lance sua Marca não são roupa: ficam com a frente HUMOR (cozinha7/marca7).
// Contrato: done(p) com p 0–100. Detalhes em S.mx7 = {k, p, notas, fit, why}.

// ---------- 0. utilidades ----------
const A7 = { b: null, sc: {}, scn: 0 };
const a7C = (x, a, b) => Math.max(a, Math.min(b, x));
const a7R = (a, b) => a + Math.random() * (b - a);
const a7Sh = (L) => L.map((x) => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
const a7U = (L) => [...new Set(L)];
const a7E = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const a7Mix = (a, b, t) => {
  try {
    return mixc(a, b, a7C(t, 0, 1));
  } catch (e) {
    return a;
  }
};
function a7S(k) {
  try {
    if (typeof sfx == "function" && (k == "pop" || k == "swoosh" || k == "open")) return sfx(k);
    if (typeof snd == "function") snd(k == "pop" ? "hit" : k);
  } catch (e) {}
}
const a7L = (th, k) => {
  try {
    return typeof wdL == "function" ? wdL(th, k) : [];
  } catch (e) {
    return [];
  }
};
const a7Th = (th) => (typeof TEMA != "undefined" && (TEMA[th] || TEMA.Camp)) || { oc: [], op: [], ac: [], nk: [], ec: [], lc: [] };
const a7Me = () => (typeof Q != "undefined" && typeof S != "undefined" && S && Q[S.me]) || null;
function a7Fit(L, th) {
  try {
    if (typeof wdFit == "function") return wdFit(Object.assign({}, (a7Me() && a7Me().o) || {}, L), th);
  } catch (e) {}
  return 0.5;
}
const a7Ce = () => {
  try {
    return ce();
  } catch (e) {
    return null;
  }
};
const a7Sk = (k) => {
  try {
    return skf(k);
  } catch (e) {
    return 0;
  }
};
const A7COR = ["Vermelho", "Pink", "Laranja", "Dourado", "Verde", "Turquesa", "Azul", "Roxo", "Ameixa", "Preto", "Branco", "Prata", "Rosa-bebê", "Caramelo"];
const A7KN = { fl: ["〰️", "fluido"], es: ["🧱", "estruturado"], vo: ["☁️", "volume"] };
const a7Dots = (n) => `<span class=at-dots>${"<i class=on></i>".repeat(n)}${"<i></i>".repeat(3 - n)}</span>`;
const a7Star = (n) => `<span class=at-q>${"★".repeat(n)}<s>${"★".repeat(3 - n)}</s></span>`;

// textura do tecido (as 9 primeiras vêm do mg4; 9–16 são as estampas novas do guarda-roupa)
function a7Paint(X, op, hex, x0, y0, w, h) {
  if (op <= 8 && typeof at4Paint == "function") return at4Paint(X, op, hex, x0, y0, w, h);
  const F2 = (x, y, ww, hh, c) => {
    X.fillStyle = c;
    X.fillRect(x0 + x, y0 + y, ww, hh);
  };
  const dk = a7Mix(hex, "#12031c", 0.35),
    lt = a7Mix(hex, "#ffffff", 0.45);
  F2(0, 0, w, h, hex);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const r = (x * 7 + y * 13 + x * y) % 11;
      if (op == 9 && x % 5 == 2 && y % 5 == 2) {
        F2(x - 1, y, 3, 1, lt);
        F2(x, y - 1, 1, 3, lt);
        F2(x, y, 1, 1, "#ffffff");
      } else if (op == 10 && (x + y) % 6 < 2) F2(x, y, 1, 1, lt);
      else if (op == 11 && x % 6 == 3 && y % 6 == 3) {
        F2(x - 1, y, 3, 1, "#ff9bd0");
        F2(x, y - 1, 1, 3, "#ff9bd0");
        F2(x, y, 1, 1, "#ffd24a");
      } else if (op == 12 && (Math.floor(x / 3) + Math.floor(y / 3)) % 2 == 0) F2(x, y, 1, 1, lt);
      else if (op == 13 && (y * 3 + r) % 7 == 0) F2(x, y, 1, 2, lt);
      else if (op == 14 && (r == 0 || r == 6)) F2(x, y, 1, 1, r ? "#ffd24a" : dk);
      else if (op == 15 && (x + y) % 4 == 0) F2(x, y, 1, 1, ["#ff9bd0", "#9be8ff", "#fff59b", "#c8a0ff"][(x + 2 * y) % 4]);
      else if (op == 16 && (x * 3 + y) % 9 == 0) F2(x, y, 2, 1, "#2a7a3a");
    }
}
function a7Sw(op, hex, W) {
  W = W || 16;
  const k = op + hex + W;
  if (A7.sc[k]) return A7.sc[k];
  if (++A7.scn > 240) {
    A7.sc = {};
    A7.scn = 0;
  }
  const c = document.createElement("canvas");
  c.width = c.height = W;
  const X = c.getContext("2d");
  a7Paint(X, op, hex, 0, 0, W, W);
  X.fillStyle = "#ffffff44";
  X.fillRect(0, 0, W, 1);
  X.fillStyle = "#00000044";
  X.fillRect(0, W - 1, W, 1);
  return (A7.sc[k] = c.toDataURL());
}
const a7Spr = (o, dir, fr) => {
  try {
    return typeof at4Spr == "function" ? at4Spr(o, dir, fr) : sprC(a7Me(), dir | 0, fr | 0, o).toDataURL();
  } catch (e) {
    return "";
  }
};
function a7Tool(X, x, y, ic, s) {
  X.fillStyle = "#14031f";
  X.fillRect(Math.round(x - s / 2 - 2), Math.round(y - s / 2 - 2), s + 4, s + 4);
  X.fillStyle = "#c0c0d0";
  X.fillRect(Math.round(x - s / 2), Math.round(y - s / 2), s, s);
  X.font = Math.round(s * 0.78) + "px VT323, serif";
  X.textAlign = "center";
  X.textBaseline = "middle";
  X.fillText(ic, x, y + 1);
  X.textBaseline = "alphabetic";
}
// escolhe 2–3 motivos da nota: [peso, texto]; peso > 0 elogio, < 0 crítica
function a7Why(L, p) {
  const s = L.filter(Boolean).sort((a, b) => Math.abs(b[0]) - Math.abs(a[0]));
  const out = s.slice(0, 3);
  if (p >= 60 && !out.some((x) => x[0] > 0)) {
    const g = s.find((x) => x[0] > 0);
    if (g) out[out.length - 1] = g;
  }
  if (p < 50 && !out.some((x) => x[0] < 0)) {
    const b = s.find((x) => x[0] < 0);
    if (b) out[out.length - 1] = b;
  }
  return out.slice(0, 3);
}

// ---------- 1. a bancada (DOM por cima do palco, no estilo do Ateliê da 4.1) ----------
const A7K = { arrowup: "u", w: "u", arrowdown: "d", s: "d", arrowleft: "l", a: "l", arrowright: "r", d: "r", e: "e", " ": "e", enter: "e" };
function a7Close(soft) {
  const b = A7.b;
  A7.b = null;
  if (!b) return;
  if (b.raf) cancelAnimationFrame(b.raf);
  if (b.ro) b.ro.disconnect();
  if (soft) {
    b.el.classList.add("out");
    setTimeout(() => b.el.remove(), 260);
  } else b.el.remove();
}
window.addEventListener(
  "keydown",
  (ev) => {
    const b = A7.b;
    if (!b) return;
    const k = (ev.key || "").toLowerCase(),
      K = A7K[k];
    if (!K) return;
    if (b.blk()) return;
    if (typeof MG4 != "undefined" && MG4.on && !b.c.top) return;
    const tg = ev.target;
    if (tg && (tg.tagName == "INPUT" || tg.tagName == "TEXTAREA")) return;
    ev.preventDefault();
    ev.stopImmediatePropagation();
    const first = !b.held[K];
    b.held[K] = 1;
    if (first && !ev.repeat) b.press(K);
  },
  true,
);
window.addEventListener(
  "keyup",
  (ev) => {
    const b = A7.b,
      K = A7K[(ev.key || "").toLowerCase()];
    if (b && K) delete b.held[K];
  },
  true,
);
window.addEventListener("blur", () => A7.b && (A7.b.held = {}));

// c: {ic, ttl, th, steps, cash, mood:[hex], face, bg(X,W,H,m), alive()}
// 17.6 · a penteadeira da make: espelho com lâmpadas (o rosto é o reflexo), bancada com um item por etapa e a cadeira
const A7MESA = { "💡": "📒", "🧴": "🧴", "👁️": "🎨", "🗿": "🖌️", "✒️": "✒️", "🪶": "🪶", "💋": "💄" };
const A7PALCO = [1040, 540]; // tamanho de projeto do camarim (px); o CSS .a7-palco usa os mesmos números
function a7Penteadeira() {
  return `<div class="at-spot a7-cam"><div class=a7-esp><canvas class=a7-face></canvas><i class=a7-vidro aria-hidden=true></i><i class=a7-luz aria-hidden=true></i></div></div>`;
}
function a7Mesa(steps) {
  const it = steps.map(([ic, n], k) => `<span data-k=${k} title="${a7E(n)}">${A7MESA[ic] || ic}<small>${a7E(n)}</small></span>`).join("");
  return `<div class=a7-mesa><span class=a7-deco aria-hidden=true>🌸</span><div class=a7-it aria-label="etapas na bancada">${it}</div><span class=a7-deco aria-hidden=true>🧋💅</span></div><p class=a7-teclas aria-hidden=true></p>`;
}
function a7Bench(c) {
  const gEl = c.top ? document.body : document.getElementById("game");
  if (!gEl) return null;
  a7Close();
  const el = document.createElement("div");
  el.className = "mg4at a7" + (c.face ? " a7-mk" : "") + (c.top ? " a7-top" : "");
  el.innerHTML = `<div class=at-box>
<header class=at-h><div class=at-t><small>${c.ic} ${a7E(c.ttl)} · tema</small><b class=a7-th>${a7E(c.th)}</b></div>
<div class=at-mood aria-label="paleta do tema"${c.mood && c.mood.length ? "" : " hidden"}>${(c.mood || []).map((h) => `<i style="background:${h}"></i>`).join("")}</div>
<ol class=at-steps>${c.steps.map(([i, n], k) => `<li data-k=${k}><b aria-hidden=true>${i}</b><span>${n}</span></li>`).join("")}</ol>
${c.cash != null ? `<div class=at-cash aria-label="orçamento"><span aria-hidden=true>🪙</span><b>${c.cash}</b><s></s></div>` : ""}</header>
<div class=at-time><i></i></div>
<div class=at-main>${c.face ? "<div class=a7-palco>" : ""}<div class=at-stage>${c.face ? a7Penteadeira(c.steps) : `<div class=at-spot><img class=at-big alt=""></div>`}<div class=at-chips></div></div><div class=at-work></div>${c.face ? a7Mesa(c.steps) + "</div>" : ""}</div></div>`;
  gEl.appendChild(el);
  const $ = (s) => el.querySelector(s);
  const b = { el, c, work: $(".at-work"), big: $(".at-big"), face: $(".a7-face"), chips: $(".at-chips"), tbar: $(".at-time i"), cash: c.cash, held: {}, lock: 0, after: null, m: null, mfin: null, ch: null, cv: null, raf: 0, bigK: "", t: 0, onFrame: null };
  el.addEventListener("mousedown", (ev) => ev.target.closest && ev.target.closest("button") && ev.preventDefault());
  A7.b = b;
  if (c.face && window.ResizeObserver) {
    // 17.9: o camarim tem tamanho fixo de projeto (A7PALCO) e escala inteiro para caber: mesmas proporções em qualquer tela
    const mn = $(".at-main"),
      pc = $(".a7-palco"),
      fit = () => {
        const W = mn.clientWidth,
          H = mn.clientHeight;
        if (W && H) pc.style.setProperty("--k", Math.min(W / A7PALCO[0], H / A7PALCO[1]).toFixed(4));
      };
    b.ro = new ResizeObserver(fit);
    b.ro.observe(mn);
    fit();
  }
  b.step = (i) => el.querySelectorAll(".at-steps li, .a7-it > span").forEach((li) => {
    const k = +li.dataset.k;
    li.className = k < i ? "done" : k == i ? "now" : "";
  });
  b.setTh = (th, mood) => {
    $(".a7-th").textContent = th;
    const m = $(".at-mood");
    if (mood) {
      m.innerHTML = mood.map((h) => `<i style="background:${h}"></i>`).join("");
      m.hidden = !mood.length;
    }
  };
  b.setCash = (v, minus) => {
    if (b.cash == null) return;
    b.cash = v;
    const cb = $(".at-cash b"),
      cs = $(".at-cash s");
    if (cb) cb.textContent = v;
    if (cs) {
      cs.textContent = minus ? "−" + minus : "";
      cs.classList.toggle("bad", minus > v);
    }
  };
  b.fb = (t, col) => {
    const f = b.work.querySelector(".at-fb");
    if (!f) return;
    f.textContent = t;
    f.style.color = col || "#fff";
    f.classList.remove("pop");
    void f.offsetWidth;
    f.classList.add("pop");
  };
  b.setBig = (L, dir, fr) => {
    if (!b.big) return;
    const u = a7Spr(L, dir, fr);
    if (u == b.bigK) return;
    b.bigK = u;
    b.big.src = u;
    if (fr != 33 && dir == 0) {
      b.big.classList.remove("swap");
      void b.big.offsetWidth;
      b.big.classList.add("swap");
    }
  };
  b.chipsSet = (L) => (b.chips.innerHTML = L.join(""));
  b.teclas = c.face ? (t) => ((el.querySelector(".a7-teclas") || {}).innerHTML = t ? "⌨️ " + t : "") : null;
  const cols = (n) => (n == 6 || n == 3 ? 3 : 2);
  // ---- escolha em cartões ----
  // cf: {opts, card(x,i)->{tw,nm,meta}, ok, T, cost(x), multi, slot(x), prev(x|[x]), pick(x|[x], auto), cls}
  b.choice = (cf) => {
    b.m = b.mfin = null;
    b.cv = null;
    const T0 = (cf.T || 12) * 1.8, // 12.0: dá tempo de ler as opções antes de decidir
      ch = (b.ch = { sel: 0, pk: [], td: T0, T: T0 });
    const items = cf.multi ? cf.opts.concat([{ _done: 1 }]) : cf.opts;
    const cost = (x) => (x && !x._done && cf.cost ? cf.cost(x) : 0);
    const spent = () => ch.pk.reduce((a, x) => a + cost(x), 0);
    if (cf.cost && !cf.multi) {
      const k = items.findIndex((x) => cost(x) <= b.cash);
      ch.sel = k < 0 ? 0 : k;
    }
    const html = (x, i) => {
      if (x._done) return `<button type=button tabindex=-1 class="at-c a7-done" data-i=${i}><span class=at-tw><span class=at-none aria-hidden=true>✔</span></span><span class=at-cn>Pronto</span><span class=at-cm></span></button>`;
      const cc = cf.card(x, i),
        off = cf.cost && cost(x) > b.cash;
      return `<button type=button tabindex=-1 class="at-c${off ? " off" : ""}" data-i=${i}><span class=at-tw>${cc.tw}</span><span class=at-cn>${a7E(cc.nm)}</span><span class=at-cm>${cc.meta || ""}</span></button>`;
    };
    b.work.className = "at-work ch a7-ch" + (cf.cls ? " " + cf.cls : "");
    if (b.teclas) b.teclas("<kbd>clique</kbd> para escolher · ou <kbd>← → ↑ ↓</kbd> e <kbd>E</kbd> confirma");
    b.work.innerHTML = `<div class=at-rack data-n=${items.length}>${items.map(html).join("")}</div><div class=at-ft><span class=at-fb aria-live=polite></span><button type=button tabindex=-1 class="btn big at-ok">${cf.ok}</button></div>`;
    b.tbar.parentNode.classList.remove("hide");
    const no = (t) => {
      a7S("miss");
      b.fb(t, "#ff7a6b");
      const e2 = b.work.querySelector(".at-c.on");
      if (e2) {
        e2.classList.remove("no");
        void e2.offsetWidth;
        e2.classList.add("no");
      }
    };
    const upd = () => {
      b.work.querySelectorAll(".at-c").forEach((e2, k) => {
        e2.classList.toggle("on", k == ch.sel);
        e2.classList.toggle("pk", ch.pk.includes(items[k]));
        if (cf.multi && !items[k]._done) e2.classList.toggle("off", !ch.pk.includes(items[k]) && spent() + cost(items[k]) > b.cash);
      });
      const x = items[ch.sel];
      if (cf.prev) cf.prev(cf.multi ? (x && !x._done && !ch.pk.includes(x) ? ch.pk.concat([x]) : ch.pk) : x);
      if (b.cash != null) b.setCash(b.cash, cf.multi ? spent() : cost(x));
    };
    const act = () => {
      const x = items[ch.sel];
      if (x._done) return ch.go();
      const k = ch.pk.indexOf(x);
      if (k >= 0) ch.pk.splice(k, 1);
      else {
        let L = ch.pk.slice();
        if (cf.slot) L = L.filter((y) => cf.slot(y) != cf.slot(x));
        L.push(x);
        if (L.length > cf.multi) L.shift();
        if (L.reduce((a, y) => a + cost(y), 0) > b.cash) return no("Não cabe no orçamento!");
        ch.pk = L;
      }
      a7S("tick");
      upd();
    };
    b.work.querySelectorAll(".at-c").forEach(
      (e2) =>
        (e2.onclick = () => {
          if (b.ch !== ch || b.lock > 0) return;
          const i = +e2.dataset.i;
          if (cf.multi) {
            ch.sel = i;
            act();
          } else if (i == ch.sel) ch.go();
          else {
            ch.sel = i;
            a7S("tick");
            upd();
          }
        }),
    );
    b.work.querySelector(".at-ok").onclick = () => ch.go();
    ch.key = (K) => {
      const n = items.length,
        cl = cols(n),
        mv = (d) => {
          ch.sel = (ch.sel + d + n) % n;
          a7S("tick");
          upd();
        };
      if (K == "l") mv(-1);
      else if (K == "r") mv(1);
      else if (K == "u") mv(-cl);
      else if (K == "d") mv(cl);
      else if (K == "e") cf.multi ? act() : ch.go();
    };
    ch.go = (auto) => {
      if (b.ch !== ch || b.lock > 0) return;
      let x;
      if (cf.multi) x = ch.pk.slice();
      else {
        x = items[ch.sel];
        if (cf.cost && cost(x) > b.cash) {
          if (!auto) return no("Não cabe no orçamento!");
          const ok = items.map((y, i) => [cost(y), i]).filter(([c2]) => c2 <= b.cash).sort((a, z) => a[0] - z[0])[0];
          ch.sel = ok ? ok[1] : 0;
          x = items[ch.sel];
          upd();
        }
      }
      const c2 = cf.multi ? spent() : cost(x);
      if (b.cash != null) b.setCash(b.cash - c2);
      b.work.querySelectorAll(".at-c").forEach((e2, k) => (cf.multi ? ch.pk.includes(items[k]) : k == ch.sel) && e2.classList.add("ok"));
      a7S("pop");
      if (auto) b.fb("Tempo! Fica assim.", "#ffd24a");
      b.ch = null;
      b.lock = 0.55;
      b.after = () => cf.pick(x, auto);
    };
    upd();
  };
  // ---- micro-jogo na mesa (ou no rosto) ----
  b.mini = (m, cb, pads) => {
    b.ch = null;
    b.mfin = null;
    b.held = {};
    m.cb = cb;
    // 9.2: cada botão mostra a tecla do teclado no canto, e a legenda embaixo diz tecla + ação (mouse e teclado)
    const KC = { l: "←", r: "→", u: "↑", d: "↓", e: "E" },
      pb = pads.map(([K, ic, al]) => `<button type=button tabindex=-1 data-k=${K} aria-label="${a7E(al)}">${ic}<kbd class=a7-kc aria-hidden=true>${KC[K] || K.toUpperCase()}</kbd></button>`).join(""),
      leg = pads.map(([K, , al]) => `<span><kbd>${KC[K] || K.toUpperCase()}</kbd> ${a7E(al)}</span>`).join(""),
      ph = pb + `<p class=a7-keys aria-hidden=true>${leg}<span class=a7-keys-or>ou clique nos botões</span></p>`;
    // 17.8: na make as teclas ficam na faixa de baixo, longe das opções
    if (b.face && b.teclas) b.teclas(m.keys || (leg ? leg + " · ou clique no botão" : ""));
    if (m.grid) {
      // 17.5: cartela de base — compara pescoço × amostra e escolhe clicando
      const G = m.grid;
      b.work.innerHTML = `<div class="a7-ctl a7-tons"><div class=a7-cmp><span class=a7-split><i class=a7-c0></i><i class=a7-c1></i></span><small>pescoço | base</small></div><div class=a7-cart><span class=a7-ce></span><span class=a7-cx>☀️ clara</span><span class=a7-cx2>escura 🌙</span>${["🌸 mais rosada", "⚪ meio-termo", "🌾 mais dourada"].map((t2, r) => `<span class=a7-cr style="grid-row:${r + 2}">${t2}</span>` + G.cel.slice(r * G.nc, r * G.nc + G.nc).map((x, c2) => `<button type=button tabindex=-1 class=a7-tom data-i=${r * G.nc + c2} style="grid-row:${r + 2};grid-column:${c2 + 2};background:${x.h}" aria-label="amostra ${r * G.nc + c2 + 1}"></button>`).join("")).join("")}</div><div class=a7-tft><button type=button tabindex=-1 class="a7-apl" data-k=e>✔ Aplicar esta base <kbd>E</kbd></button></div></div><div class=at-ft><span class=at-fb aria-live=polite></span></div>`;
      b.work.querySelectorAll(".a7-tom").forEach((bt) => (bt.onclick = () => b.lock <= 0 && m.pick(+bt.dataset.i)));
      b.work.querySelector(".a7-apl").onclick = () => b.press("e");
      m.onSel = (i) => b.work.querySelectorAll(".a7-tom").forEach((e2, k) => e2.classList.toggle("on", k == i));
    } else if (b.face) b.work.innerHTML = `<div class=a7-ctl>${m.hint ? `<div class=a7-dica>${m.hint}</div>` : ""}${m.cmp ? `<div class=a7-cmp><span><i class=a7-c0></i>pele</span><span><i class=a7-c1></i>base</span></div>` : ""}${pads.length ? `<div class="at-pad a7-pad n${pads.length}">${pb}</div>` : ""}</div><div class=at-ft><span class=at-fb aria-live=polite></span></div>`;
    else b.work.innerHTML = `<div class=at-mesa><canvas class=at-cv></canvas><div class="at-pad a7-pad n${pads.length}">${ph}</div></div><div class=at-ft><span class=at-fb aria-live=polite></span></div>`;
    b.work.className = "at-work a7-mini a7-" + m.k;
    b.cv = b.face || b.work.querySelector(".at-cv");
    b.work.querySelectorAll(".a7-pad button").forEach((bt) => {
      const K = bt.dataset.k,
        on = (ev) => {
          ev.preventDefault();
          if (b.lock > 0) return;
          b.held[K] = 1;
          b.press(K);
        },
        off = () => delete b.held[K];
      bt.addEventListener("pointerdown", on);
      bt.addEventListener("pointerup", off);
      bt.addEventListener("pointerleave", off);
      bt.addEventListener("pointercancel", off);
      bt.onclick = (ev) => ev.detail === 0 && b.press(K); // clique sintético (robô de QA)
    });
    if (b.face) {
      // 17.6: no espelho, minijogos de arrastar (contorno) recebem o mouse
      const fc = b.face,
        pt = (ev, dn) => {
          if (b.m !== m || !m.drag || b.lock > 0) return;
          const r = fc.getBoundingClientRect(),
            z = fc.offsetWidth / (r.width || 1); // o camarim é escalado: converte para os px do canvas (sem a borda)
          m.drag((ev.clientX - r.left) * z - fc.clientLeft, (ev.clientY - r.top) * z - fc.clientTop, dn);
        };
      fc.onpointerdown = m.drag
        ? (ev) => {
            ev.preventDefault();
            try {
              fc.setPointerCapture(ev.pointerId);
            } catch (e) {}
            pt(ev, 1);
          }
        : null;
      fc.onpointermove = m.drag ? (ev) => pt(ev, ev.buttons ? 2 : 0) : null;
      fc.onpointerup = fc.onpointercancel = m.drag ? (ev) => pt(ev, -1) : null;
      fc.classList.toggle("a7-drag", !!m.drag);
    }
    if (m.point && !b.face) {
      const cv = b.cv,
        drag = (ev) => {
          if (b.m !== m || (ev.type == "pointermove" && !ev.buttons && ev.pointerType == "mouse")) return;
          const r = cv.getBoundingClientRect();
          m.point((ev.clientX - r.left) / r.width, (ev.clientY - r.top) / r.height, r.width, r.height);
        };
      cv.addEventListener("pointerdown", drag);
      cv.addEventListener("pointermove", drag);
      cv.addEventListener("pointerup", () => (m.ty = null));
    }
    b.tbar.parentNode.classList.remove("hide");
    b.m = m;
  };
  b.press = (K) => {
    if (b.lock > 0) return;
    if (b.ch) return b.ch.key(K);
    if (b.m && b.m.press) return b.m.press(K);
    if (b.onKey) b.onKey(K);
  };
  b.paint = () => {
    const cv = b.face || (b.cv && b.cv.isConnected ? b.cv : null);
    if (!cv) return;
    const dp = window.devicePixelRatio || 1,
      W = cv.clientWidth,
      H = cv.clientHeight;
    if (!W || !H) return;
    if (cv.width != Math.round(W * dp) || cv.height != Math.round(H * dp)) {
      cv.width = Math.round(W * dp);
      cv.height = Math.round(H * dp);
    }
    const X = cv.getContext("2d");
    X.setTransform(dp, 0, 0, dp, 0, 0);
    X.imageSmoothingEnabled = false;
    const m = b.m || b.mfin;
    if (c.bg) c.bg(X, W, H, m);
    if (m && m.draw) m.draw(X, W, H);
  };
  b.frame = (dt) => {
    b.t += dt;
    if (b.lock > 0) {
      b.lock -= dt;
      if (b.lock <= 0 && b.after) {
        const a = b.after;
        b.after = null;
        a();
      }
    } else if (b.ch) {
      b.ch.td -= dt;
      b.tbar.style.transform = `scaleX(${a7C(b.ch.td / b.ch.T, 0, 1)})`;
      if (b.ch.td <= 0) b.ch.go(1);
    } else if (b.m) {
      const m = b.m;
      m.tick(dt, b.held);
      if (m.fb) {
        b.fb(m.fb[0], m.fb[1]);
        m.fb = null;
      }
      if (m.cmp) {
        const c0 = b.work.querySelector(".a7-c0"),
          c1 = b.work.querySelector(".a7-c1");
        if (c0) c0.style.background = m.cmp[0];
        if (c1) c1.style.background = m.cmp[1]();
      }
      if (m.prog) b.tbar.style.transform = `scaleX(${a7C(m.prog(), 0, 1)})`;
      if (m.done) {
        b.m = null;
        b.mfin = m;
        if (m.msg) b.fb(m.msg[0], m.msg[1]);
        a7S(m.q >= 0.5 ? "hit" : "miss");
        b.lock = 0.9;
        b.after = () => {
          b.mfin = null;
          m.cb(m.q, m);
        };
      }
    }
    if (b.onFrame) b.onFrame(dt);
    b.paint();
  };
  b.blk = () => {
    try {
      if (c.top) return !!((typeof TAB != "undefined" && TAB) || (typeof G != "undefined" && G.paused) || (document.getElementById("m") && document.getElementById("m").innerHTML.trim()));
      return typeof wblk == "function" && !!wblk();
    } catch (e) {
      return false;
    }
  };
  let last = performance.now();
  const loop = (now) => {
    if (A7.b !== b) return;
    if (c.alive && !c.alive()) return a7Close();
    const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
    last = now;
    const blk = b.blk();
    el.classList.toggle("blk", !!blk && !(typeof G != "undefined" && G.paused));
    if (!blk && !(typeof MG4 != "undefined" && MG4.on && !c.top))
      try {
        b.frame(dt);
      } catch (e) {
        console.error("[atelie7]", e);
      }
    b.raf = requestAnimationFrame(loop);
  };
  b.raf = requestAnimationFrame(loop);
  return b;
}

// ---------- 2. micro-jogos ----------
// Todos: {k, tick(dt, held), press(K), draw(X,W,H), prog(), done, q 0..1, msg, fb}
// ✂️ GUIAR: a ferramenta anda sozinha; ↑ ↓ mantêm ela na linha. p.map(W,H) → {P(u,y), amp, ts}
function a7Steer(p) {
  const m = { k: "steer", u: -0.15, y: 0, ty: null, acc: 0, tr: [], t: 0, ph: Math.random() * 6, done: 0, q: 0 };
  m.p = p;
  m.prog = () => 1 - a7C(m.u, 0, 1);
  m.tick = (dt, h) => {
    if (m.done) return;
    m.t += dt;
    const sp = dt * p.spd;
    if (h.u || h.d) {
      m.y += ((h.d ? 1 : 0) - (h.u ? 1 : 0)) * sp;
      m.ty = null;
    } else if (m.ty != null) m.y += a7C(m.ty - m.y, -sp, sp);
    if (p.drift && m.u > 0) m.y += Math.sin(m.t * 1.9 + m.ph) * p.drift * dt;
    m.y = a7C(m.y, -1.3, 1.3);
    m.u += dt / p.D;
    if (m.u >= 0 && m.u <= 1) {
      const er = Math.abs(m.y - p.f(m.u)),
        ok = a7C(1 - (er - p.tol) / p.tol, 0, 1);
      m.acc += ok * dt;
      m.tr.push([m.u, m.y, ok]);
    }
    if (m.u > 1.04) {
      m.done = 1;
      m.q = a7C(m.acc / p.D, 0, 1);
      m.msg = m.q >= 0.8 ? [p.ok || "PERFEITO!", "#3ddc97"] : m.q >= 0.5 ? ["Bom", "#ffd24a"] : [p.bad || "Torto…", "#ff9f43"];
    }
  };
  m.point = (nx, ny, W, H) => p.inv && (m.ty = p.inv(nx * W, ny * H, W, H));
  m.draw = (X, W, H) => {
    const G = p.map(W, H);
    X.save();
    X.lineCap = X.lineJoin = "round";
    X.beginPath();
    for (let k = 0; k <= 60; k++) {
      const u = k / 60,
        [x, y] = G.P(u, p.f(u));
      k ? X.lineTo(x, y) : X.moveTo(x, y);
    }
    X.strokeStyle = p.band || "#fff6dc3a";
    X.lineWidth = Math.max(5, p.tol * G.amp * 2);
    X.stroke();
    X.setLineDash([7, 5]);
    X.strokeStyle = p.line || "#fff6dc";
    X.lineWidth = 2;
    X.stroke();
    X.setLineDash([]);
    const z = Math.max(3, Math.round(G.amp / 14));
    m.tr.forEach(([u, y, ok], k) => {
      if (k % 2) return;
      const [x, yy] = G.P(u, y);
      X.fillStyle = ok > 0.7 ? "#3ddc97" : ok > 0.3 ? "#ffd24a" : "#ff2d55";
      X.fillRect(Math.round(x - z / 2), Math.round(yy - z / 2), z, z);
    });
    const [sx, sy] = G.P(a7C(m.u, 0, 1), m.y);
    a7Tool(X, sx, sy, p.tool || "✂️", G.ts || 30);
    X.restore();
  };
  return m;
}
// 🖌️ LIGAR OS PONTOS (17.8, contorno): os pontos do contorno aparecem um de cada vez com um anel fechando;
// clique no ponto quando o anel encostar nele. Cada clique puxa o traço até ali (o outro lado espelha).
// p: {S:[{n, pts:[[x,y]…] em Q}], T (s por ponto), r (raio do acerto, Q), P, inv, sc, live(linhas)}
function a7Liga(p) {
  const F = [];
  p.S.forEach((st, si) => st.pts.forEach((pt, k) => F.push({ si, k, pt, n: st.n })));
  const m = { k: "dots", i: 0, t: 0, rt: 0, done: 0, q: 0, res: [], lin: p.S.map(() => []), pop: null };
  m.p = p;
  m.prog = () => 1 - m.i / F.length;
  const ALVO = 0.78; // momento ideal: o anel encosta no ponto em 78% do tempo
  const anelU = () => m.rt / p.T;
  const proximo = (q, onde) => {
    const f = F[m.i];
    m.res.push(q);
    if (onde) m.lin[f.si].push(onde);
    if (p.live) p.live(m.lin);
    const [a, b2] = p.P(...f.pt);
    m.pop = { x: a, y: b2, q, t: 0 };
    a7S(q >= 0.5 ? "hit" : "miss");
    m.i++;
    m.rt = 0;
    if (m.i >= F.length) {
      m.q = m.res.reduce((x, y) => x + y, 0) / F.length;
      m.done = 1;
      m.msg = m.q >= 0.8 ? [p.ok || "CONTORNO ESCULPIDO!", "#3ddc97"] : m.q >= 0.5 ? ["Contorno bom", "#ffd24a"] : [p.bad || "Contorno torto…", "#ff9f43"];
    } else if (F[m.i].si != f.si) m.fb = [F[m.i].n + "!", "#ffd24a"];
  };
  const toque = (x, y, mira) => {
    const f = F[m.i];
    if (!f || m.done) return;
    const u = anelU(),
      tq = a7C(1 - Math.max(0, Math.abs(u - ALVO) - 0.06) / 0.3, 0, 1),
      d = mira ? Math.hypot(x - f.pt[0], y - f.pt[1]) : 0;
    if (mira && d > p.r * 2.2) return; // clique longe do ponto: não conta
    const pq = mira ? a7C(1 - Math.max(0, d - p.r * 0.7) / (p.r * 1.3), 0, 1) : 0.85,
      q = tq * pq;
    // traço tremido quando erra: o ponto do traço cai onde o pincel escorregou
    const tremo = (1 - q) * 1.4,
      onde = mira ? [x, y] : [f.pt[0] + (Math.random() - 0.5) * tremo, f.pt[1] + (Math.random() - 0.5) * tremo];
    proximo(q, onde);
  };
  m.drag = (sx, sy, dn) => {
    if (dn != 1) return;
    const [x, y] = p.inv(sx, sy);
    toque(x, y, 1);
  };
  m.press = (K) => K == "e" && toque(0, 0, 0);
  m.tick = (dt) => {
    if (m.done) return;
    m.t += dt;
    m.rt += dt;
    if (m.pop) m.pop.t += dt;
    const f = F[m.i];
    if (f && m.rt > p.T * 1.12) {
      const tremo = 1.6;
      proximo(0, [f.pt[0] + (Math.random() - 0.5) * tremo, f.pt[1] + (Math.random() - 0.5) * tremo]);
    }
  };
  m.draw = (X) => {
    const P = p.P,
      sc = p.sc(),
      f = F[m.i];
    X.save();
    if (f) {
      // os próximos pontos do mesmo traço aparecem apagadinhos, para ver o caminho
      F.forEach((g, j) => {
        if (j <= m.i || g.si != f.si) return;
        const [a, b2] = P(...g.pt);
        X.fillStyle = "#ffffff55";
        X.fillRect(Math.round(a - 2), Math.round(b2 - 2), 4, 4);
      });
      const [a, b2] = P(...f.pt),
        r0 = Math.max(9, p.r * sc * 0.75),
        u = anelU(),
        R = r0 + (1 - u / ALVO) * r0 * 3.5,
        ok = Math.abs(u - ALVO) < 0.08;
      X.fillStyle = "#14031f";
      X.beginPath();
      X.arc(a, b2, r0 + 2, 0, 7);
      X.fill();
      X.fillStyle = "#ffd24a";
      X.beginPath();
      X.arc(a, b2, r0, 0, 7);
      X.fill();
      X.fillStyle = "#14031f";
      X.font = Math.round(r0 * 1.5) + "px VT323, monospace";
      X.textAlign = "center";
      X.textBaseline = "middle";
      X.fillText(String(f.k + 1), a, b2 + 1);
      X.textBaseline = "alphabetic";
      X.lineWidth = 4;
      X.strokeStyle = "#000";
      X.beginPath();
      X.arc(a, b2, Math.max(r0, R), 0, 7);
      X.stroke();
      X.lineWidth = 2.5;
      X.strokeStyle = ok ? "#3ddc97" : "#ffffff";
      X.beginPath();
      X.arc(a, b2, Math.max(r0, R), 0, 7);
      X.stroke();
    }
    if (m.pop && m.pop.t < 0.5) {
      X.globalAlpha = 1 - m.pop.t / 0.5;
      X.font = "18px VT323, monospace";
      X.textAlign = "center";
      X.lineWidth = 3;
      X.strokeStyle = "#000";
      X.fillStyle = m.pop.q >= 0.8 ? "#3ddc97" : m.pop.q >= 0.5 ? "#ffd24a" : "#ff6b6b";
      const t2 = m.pop.q >= 0.8 ? "perfeito!" : m.pop.q >= 0.5 ? "bom" : "tremeu";
      X.strokeText(t2, m.pop.x, m.pop.y - 14 - m.pop.t * 20);
      X.fillText(t2, m.pop.x, m.pop.y - 14 - m.pop.t * 20);
    }
    X.restore();
  };
  return m;
}
// 🧩 ENCAIXAR: a peça desliza; ↑ gira (se p.rot), E solta em cima do contorno. p.map(W,H) → {P(x), sc}
function a7Drop(p) {
  const m = { k: "drop", i: 0, x: 0, dir: 1, r: 0, t: 0, res: [], done: 0, q: 0 };
  m.p = p;
  const nx = () => {
    m.x = Math.random() < 0.5 ? 0.02 : 0.98;
    m.dir = m.x < 0.5 ? 1 : -1;
    m.r = p.rot ? (Math.random() < 0.5 ? 0 : 1) : p.slots[m.i].r;
    m.t = 0;
  };
  nx();
  m.prog = () => 1 - (m.i + a7C(m.t / p.Tp, 0, 1)) / p.slots.length;
  const drop = () => {
    const s = p.slots[m.i],
      d = Math.abs(m.x - s.x),
      rOk = m.r == s.r;
    let q = d <= p.tol * 0.35 ? 1 : a7C(1 - (d - p.tol * 0.35) / (p.tol * 1.4), 0, 1);
    if (!rOk) q *= 0.3;
    m.res.push({ x: m.x, r: m.r, q, rOk });
    if (p.onDrop) p.onDrop(m.i, m.x, q);
    m.fb = !rOk ? [p.rotBad || "Fora do fio!", "#ff9f43"] : q >= 0.85 ? [p.ok || "ENCAIXE PERFEITO!", "#3ddc97"] : q >= 0.45 ? ["Encaixou", "#ffd24a"] : [p.bad || "Desperdício!", "#ff9f43"];
    a7S(q >= 0.45 ? "hit" : "miss");
    m.i++;
    if (m.i >= p.slots.length) {
      m.done = 1;
      m.q = m.res.reduce((a, r) => a + r.q, 0) / m.res.length;
      m.msg = m.q >= 0.8 ? [p.okAll || "ENCAIXE PERFEITO!", "#3ddc97"] : m.q >= 0.5 ? ["Bom encaixe", "#ffd24a"] : [p.badAll || "Muito desperdício…", "#ff9f43"];
    } else nx();
  };
  m.tick = (dt) => {
    if (m.done) return;
    m.t += dt;
    m.x += m.dir * p.spd * dt * (1 + m.i * 0.1);
    if (m.x > 1) {
      m.x = 1;
      m.dir = -1;
    }
    if (m.x < 0) {
      m.x = 0;
      m.dir = 1;
    }
    if (m.t > p.Tp) drop();
  };
  m.press = (K) => {
    if (m.done) return;
    if (K == "u" && p.rot) {
      m.r ^= 1;
      a7S("tick");
    } else if (K == "e" || K == "d") drop();
  };
  m.draw = (X, W, H) => {
    const G = p.map(W, H);
    p.slots.forEach((s, k) => {
      if (m.res[k]) return;
      const [px, py] = G.P(s.x);
      p.piece(X, px, py, s.r, k == m.i ? "target" : "ghost", s, G);
    });
    m.res.forEach((r, k) => {
      const [px, py] = G.P(r.x);
      p.piece(X, px, py, r.r, r.q >= 0.45 ? "set" : "bad", p.slots[k], G);
    });
    if (!m.done) {
      const [px, py] = G.P(m.x);
      p.piece(X, px, py - (G.lift || 0) + Math.sin(m.t * 6) * 2, m.r, "cur", p.slots[m.i], G);
    }
  };
  return m;
}
// 🪡 MÁQUINA: segure o pedal (↑) para acelerar, ← → guiam a agulha; nos cantos ◆, vá devagar.
function a7Sew(p) {
  const m = { k: "sew", s: 0, v: 0, nx: p.pts[0][1], t: 0, good: 0, tr: [], ci: 1, cOk: 0, cBad: 0, ls: 0, shk: 0, done: 0, q: 0 };
  m.p = p;
  const NC = p.pts.length - 2,
    ST = 0.012;
  const X0 = (s) => {
    const P = p.pts;
    for (let i = 1; i < P.length; i++)
      if (s <= P[i][0]) {
        const [s0, x0] = P[i - 1],
          [s1, x1] = P[i];
        return x0 + ((x1 - x0) * (s - s0)) / (s1 - s0);
      }
    return P[P.length - 1][1];
  };
  m.X0 = X0;
  m.prog = () => 1 - m.t / p.T;
  m.tick = (dt, h) => {
    if (m.done) return;
    m.t += dt;
    const ped = h.u || h.e;
    m.v = a7C(m.v + (ped ? p.acc : -p.acc * 1.8) * dt, 0, p.vmax);
    m.nx += ((h.r ? 1 : 0) - (h.l ? 1 : 0)) * p.steer * dt;
    if (p.jit) m.nx += Math.sin(m.t * 17) * p.jit * dt * (m.v / p.vmax);
    m.nx = a7C(m.nx, -1.2, 1.2);
    m.s = Math.min(1, m.s + m.v * dt);
    while (m.ls + ST <= m.s) {
      m.ls += ST;
      const er = Math.abs(m.nx - X0(m.ls)),
        ok = er <= p.tol ? 1 : er <= p.tol * 2 ? 0.4 : 0;
      m.good += ok;
      m.tr.push([m.ls, m.nx, ok]);
    }
    while (m.ci <= NC && m.s >= p.pts[m.ci][0]) {
      if (m.v > p.vlim) {
        m.cBad++;
        m.fb = ["PULOU O PONTO!", "#ff5a6b"];
        m.shk = 0.3;
        a7S("miss");
      } else {
        m.cOk++;
        m.fb = ["Curva limpa", "#3ddc97"];
        a7S("hit");
      }
      m.ci++;
    }
    if (m.shk > 0) m.shk -= dt;
    if (m.s >= 1 || m.t >= p.T) {
      m.done = 1;
      const acc = m.good / Math.round(1 / ST);
      m.q = a7C(0.72 * acc + 0.28 * (NC ? m.cOk / NC : 1) * Math.min(1, m.s), 0, 1);
      m.msg = m.s < 1 ? ["Não deu tempo!", "#ff9f43"] : m.q >= 0.8 ? ["COSTURA IMPECÁVEL!", "#3ddc97"] : m.q >= 0.5 ? ["Costura firme", "#ffd24a"] : ["Linha embolada…", "#ff9f43"];
    }
  };
  m.scroll = (H) => m.s * H * 1.7;
  m.draw = (X, W, H) => {
    const ny = H * 0.3,
      sx = (x) => W * 0.46 + x * W * 0.3,
      sy = (s) => ny + (s - m.s) * H * 1.7,
      sk = m.shk > 0 ? Math.round(Math.sin(m.t * 60) * 3) : 0;
    // faixa de folga + linha de giz que falta costurar
    X.save();
    X.lineCap = X.lineJoin = "round";
    X.beginPath();
    for (let k = 0; k <= 60; k++) {
      const s = m.s + (k / 60) * 0.7;
      if (s > 1.001) break;
      const x = sx(X0(Math.min(1, s))),
        y = sy(s);
      k ? X.lineTo(x, y) : X.moveTo(x, y);
    }
    X.strokeStyle = "#fff6dc30";
    X.lineWidth = Math.max(6, p.tol * W * 0.6);
    X.stroke();
    X.setLineDash([8, 6]);
    X.strokeStyle = "#fff6dc";
    X.lineWidth = 2;
    X.stroke();
    X.setLineDash([]);
    X.restore();
    m.tr.forEach(([s, x, ok]) => {
      const y = sy(s);
      if (y < -6) return;
      X.fillStyle = ok >= 1 ? "#3ddc97" : ok > 0 ? "#ffd24a" : "#ff2d55";
      X.fillRect(Math.round(sx(x) - 1), Math.round(y - 3), 3, 6);
    });
    const dia = (x, y, r, c) => {
      X.fillStyle = c;
      X.beginPath();
      X.moveTo(x, y - r);
      X.lineTo(x + r, y);
      X.lineTo(x, y + r);
      X.lineTo(x - r, y);
      X.closePath();
      X.fill();
    };
    for (let i = 1; i <= NC; i++) {
      const [s, x] = p.pts[i],
        y = sy(s);
      if (y < -12 || y > H + 12) continue;
      const near = s > m.s && s - m.s < 0.13,
        r = near ? 8 + Math.sin(m.t * 14) * 2 : 7;
      dia(sx(x), y, r + 2, "#14031f");
      dia(sx(x), y, r, i < m.ci ? "#3ddc97" : near ? "#ffd24a" : "#ff9f43");
    }
    // calcador e agulha
    const nxp = Math.round(sx(m.nx) + sk);
    X.fillStyle = "#14031f";
    X.fillRect(nxp - 13, ny - 9, 26, 18);
    X.fillRect(nxp - 4, 0, 8, ny - 6);
    X.fillStyle = "#c8c8d8";
    X.fillRect(nxp - 11, ny - 7, 22, 14);
    X.fillStyle = "#9a9ab0";
    X.fillRect(nxp - 2, 0, 4, ny - 8);
    X.fillStyle = "#ffffff";
    X.fillRect(nxp, ny - 7, 1, 14);
    // velocímetro: a linha dourada é o limite seguro dos cantos
    const gx = W - 24,
      gh = H * 0.72,
      gy = H * 0.14,
      f = m.v / p.vmax,
      fl = p.vlim / p.vmax;
    X.fillStyle = "#14031f";
    X.fillRect(gx - 3, gy - 3, 18, gh + 6);
    X.fillStyle = "#2a0845";
    X.fillRect(gx, gy, 12, gh);
    X.fillStyle = f > fl ? "#ff9f43" : "#3ddc97";
    X.fillRect(gx, Math.round(gy + gh * (1 - f)), 12, Math.round(gh * f));
    X.fillStyle = "#ffd24a";
    X.fillRect(gx - 5, Math.round(gy + gh * (1 - fl)) - 1, 22, 3);
  };
  return m;
}
// 📏 AJUSTAR: a medida escorrega sozinha (o tecido cede); ← → corrigem, E alfineta.
function a7Pin(p) {
  const m = { k: "pin", i: 0, v: 0, vel: 0, t: 0, res: [], done: 0, q: 0 };
  m.p = p;
  const nx = () => {
    m.v = (Math.random() < 0.5 ? -1 : 1) * a7R(0.45, 0.85);
    m.vel = 0;
    m.t = 0;
  };
  nx();
  m.prog = () => 1 - m.t / p.Tp;
  const pin = () => {
    const d = Math.abs(m.v),
      q = d <= p.tol ? 1 : a7C(1 - (d - p.tol) / (p.tol * 2.2), 0, 1);
    m.res.push({ v: m.v, q });
    m.fb = q >= 0.85 ? ["AJUSTE PERFEITO!", "#3ddc97"] : q >= 0.45 ? ["Quase", "#ffd24a"] : [m.v > 0 ? "Ficou folgado!" : "Ficou apertado!", "#ff9f43"];
    a7S(q >= 0.45 ? "hit" : "miss");
    m.i++;
    if (m.i >= p.rows.length) {
      m.done = 1;
      m.q = m.res.reduce((a, r) => a + r.q, 0) / m.res.length;
      m.msg = m.q >= 0.8 ? ["VESTE COMO LUVA!", "#3ddc97"] : m.q >= 0.5 ? ["Caimento bom", "#ffd24a"] : ["Caimento torto…", "#ff9f43"];
    } else nx();
  };
  m.tick = (dt, h) => {
    if (m.done) return;
    m.t += dt;
    m.vel += a7R(-1, 1) * p.drift * dt * 6;
    m.vel *= Math.pow(0.4, dt);
    m.v += m.vel * dt + ((h.r ? 1 : 0) - (h.l ? 1 : 0)) * 0.85 * dt;
    m.v = a7C(m.v, -1.2, 1.2);
    if (m.t > p.Tp) pin();
  };
  m.press = (K) => K == "e" && !m.done && pin();
  m.draw = (X, W, H) => {
    const n = p.rows.length,
      lw = Math.min(110, W * 0.24),
      x0 = lw + 14,
      x1 = W - 18,
      cx = (x0 + x1) / 2,
      half = (x1 - x0) / 2 / 1.2,
      rh = H / n;
    p.rows.forEach((nm, k) => {
      const y = rh * k + rh / 2,
        cur = k == m.i && !m.done,
        r = m.res[k];
      X.fillStyle = cur ? "#12031cd8" : "#12031c99";
      X.fillRect(6, y - rh / 2 + 4, W - 12, rh - 8);
      X.font = "20px VT323, monospace";
      X.textAlign = "left";
      X.textBaseline = "middle";
      X.fillStyle = cur ? "#ffd24a" : r ? "#cdb8ec" : "#7a6a98";
      X.fillText(nm, 14, y);
      // fita métrica
      X.fillStyle = "#f4e6b0";
      X.fillRect(x0, y - 7, x1 - x0, 14);
      X.fillStyle = "#3a2a10";
      for (let i = 0; i <= 24; i++) X.fillRect(Math.round(x0 + ((x1 - x0) * i) / 24), y - 7, 1, i % 4 ? 5 : 9);
      X.fillStyle = "#3ddc9788";
      X.fillRect(Math.round(cx - p.tol * half), y - 7, Math.round(p.tol * half * 2), 14);
      X.fillStyle = "#1a8a4a";
      X.fillRect(Math.round(cx) - 1, y - 9, 2, 18);
      const v = r ? r.v : cur ? m.v : null;
      if (v != null) {
        const px = Math.round(cx + v * half);
        X.fillStyle = "#14031f";
        X.fillRect(px - 5, y - 16, 10, 8);
        X.fillStyle = r ? (r.q >= 0.85 ? "#3ddc97" : r.q >= 0.45 ? "#ffd24a" : "#ff2d55") : "#ff2bd6";
        X.fillRect(px - 3, y - 14, 6, 5);
        X.fillRect(px - 1, y - 9, 2, 18);
      }
    });
    X.textBaseline = "alphabetic";
  };
  return m;
}
// 🎯 TOCAR NO PONTO: o marcador passeia; E quando ele estiver no alvo. p.pos(t,i) e p.tg em unidades do mapa.
function a7Tap(p) {
  const m = { k: "tap", i: 0, t: 0, tt: 0, res: [], done: 0, q: 0 };
  m.p = p;
  m.prog = () => 1 - m.t / p.Tp;
  m.cur = () => p.pos(m.tt, m.i);
  const hit = () => {
    const [x, y] = m.cur(),
      [tx, ty] = p.tg[m.i],
      d = Math.hypot(x - tx, y - ty),
      q = d <= p.r * 0.4 ? 1 : a7C(1 - (d - p.r * 0.4) / (p.r * 1.1), 0, 1);
    m.res.push({ x, y, q });
    if (p.onHit) p.onHit(m.i, x, y, q);
    m.fb = q >= 0.85 ? [p.ok || "NO PONTO!", "#3ddc97"] : q >= 0.45 ? ["Quase", "#ffd24a"] : [p.bad || "Fora do lugar!", "#ff9f43"];
    a7S(q >= 0.45 ? "hit" : "miss");
    m.i++;
    m.t = 0;
    if (!p.keepT) m.tt = 0;
    if (m.i >= p.tg.length) {
      m.done = 1;
      m.q = m.res.reduce((a, r) => a + r.q, 0) / m.res.length;
      m.msg = m.q >= 0.8 ? [p.okAll || "ACABAMENTO PERFEITO!", "#3ddc97"] : m.q >= 0.5 ? ["Bom acabamento", "#ffd24a"] : [p.badAll || "Ficou torto…", "#ff9f43"];
    }
  };
  m.tick = (dt) => {
    if (m.done) return;
    m.t += dt;
    m.tt += dt;
    if (m.t > p.Tp) hit();
  };
  m.press = (K) => K == "e" && !m.done && hit();
  m.draw = (X, W, H) => {
    const G = p.map(W, H);
    p.tg.forEach(([tx, ty], k) => {
      if (k < m.i) return p.drawHit && p.drawHit(X, G, m.res[k], k);
      const [px, py] = G.P(tx, ty),
        r = Math.max(4, p.r * G.s),
        cur = k == m.i;
      X.strokeStyle = cur ? "#ffd24a" : "#fff6dc55";
      X.lineWidth = cur ? 2 : 1;
      X.setLineDash(cur ? [] : [3, 3]);
      X.beginPath();
      X.arc(px, py, r, 0, Math.PI * 2);
      X.stroke();
      X.setLineDash([]);
      if (cur) {
        X.fillStyle = "#ffd24a";
        X.fillRect(Math.round(px) - 1, Math.round(py - r * 0.5), 2, Math.round(r));
        X.fillRect(Math.round(px - r * 0.5), Math.round(py) - 1, Math.round(r), 2);
      }
    });
    if (m.done) return;
    const [x, y] = m.cur(),
      [px, py] = G.P(x, y);
    if (p.line) p.line(X, G, x, y, m.i);
    const r = Math.max(5, p.mr ? p.mr * G.s : 9);
    X.strokeStyle = "#14031f";
    X.lineWidth = 4;
    X.beginPath();
    X.arc(px, py, r, 0, Math.PI * 2);
    X.stroke();
    X.strokeStyle = "#ff2bd6";
    X.lineWidth = 2;
    X.stroke();
  };
  return m;
}
// órbita do marcador do alvo i: círculo de raio R, centro puxado para (cx,cy), período T; começa do lado oposto
function a7Orbit(tg, R, T, cx, cy) {
  const ph = tg.map(([x, y]) => Math.atan2(cy - y, cx - x)),
    w = (Math.PI * 2) / T;
  return (t, i) => {
    const [x, y] = tg[i],
      a = ph[i],
      ox = x + R * Math.cos(a),
      oy = y + R * Math.sin(a);
    return [ox + R * Math.cos(a + w * t), oy + R * Math.sin(a + w * t)];
  };
}
// 🖌️ SEGURAR E SOLTAR: segure E para esfumar; solte dentro da faixa (pouco = marcado, muito = borrado).
function a7Hold(p) {
  const m = { k: "hold", i: 0, val: 0, was: 0, t: 0, z: null, res: [], done: 0, q: 0 };
  m.p = p;
  const nz = () => {
    const a = a7R(0.4, 0.62);
    m.z = [a, a + p.w];
    m.val = 0;
    m.t = 0;
    m.was = 0;
  };
  nz();
  m.prog = () => 1 - m.t / p.Tp;
  const commit = () => {
    const v = m.val,
      [a, b] = m.z;
    let q;
    if (v >= a && v <= b) q = 1 - 0.25 * Math.abs((v - (a + b) / 2) / ((b - a) / 2));
    else if (v < a) q = 0.55 * a7C(v / a, 0, 1);
    else q = 0.55 * a7C(1 - (v - b) / 0.3, 0, 1);
    m.res.push({ v, q, lo: v < a, hi: v > b });
    if (p.onSet) p.onSet(m.i, v, q);
    m.fb = q >= 0.8 ? [p.ok || "NO PONTO!", "#3ddc97"] : v < a ? [p.lo || "Marcado demais", "#ff9f43"] : v > b ? [p.hi || "Borrou!", "#ff9f43"] : ["Quase", "#ffd24a"];
    a7S(q >= 0.5 ? "hit" : "miss");
    m.i++;
    if (m.i >= p.n) {
      m.done = 1;
      m.q = m.res.reduce((x, r) => x + r.q, 0) / m.res.length;
      m.msg = m.q >= 0.8 ? [p.okAll || "ESFUMADO PERFEITO!", "#3ddc97"] : m.q >= 0.5 ? ["Bom esfumado", "#ffd24a"] : ["Faltou mão…", "#ff9f43"];
    } else nz();
  };
  m.tick = (dt, h) => {
    if (m.done) return;
    m.t += dt;
    const on = !!h.e;
    if (on) {
      m.val += p.rate * dt * (0.55 + m.val);
      m.was = 1;
    }
    if (p.live) p.live(m.i, m.val);
    if ((m.was && !on) || m.val > 1.2 || m.t > p.Tp) commit();
  };
  m.press = () => {};
  m.draw = (X, W, H) => {
    if (m.done) return;
    const gh = H * 0.64,
      gx = W - 30,
      gy = H * 0.16,
      Y = (v) => gy + gh * (1 - a7C(v / 1.2, 0, 1));
    X.fillStyle = "#14031f";
    X.fillRect(gx - 3, gy - 3, 22, gh + 6);
    X.fillStyle = "#2a0845";
    X.fillRect(gx, gy, 16, gh);
    X.fillStyle = "#3ddc9766";
    X.fillRect(gx, Y(m.z[1]), 16, Y(m.z[0]) - Y(m.z[1]));
    X.fillStyle = "#3ddc97";
    X.fillRect(gx - 4, Math.round(Y(m.z[1])), 24, 2);
    X.fillRect(gx - 4, Math.round(Y(m.z[0])), 24, 2);
    X.fillStyle = m.val > m.z[1] ? "#ff9f43" : "#ff2bd6";
    X.fillRect(gx + 3, Y(m.val), 10, gy + gh - Y(m.val));
  };
  return m;
}
// 🧴 IGUALAR O TOM (17.5): cartela de amostras. Colunas = mais clara → mais escura; linhas = rosada · neutra · dourada.
// Clique (ou ← → ↑ ↓) para testar a amostra no rosto e comparar com o pescoço; ✔ / E aplica. Sem segurar seta.
const a7Skin = (s, u) => a7Mix(a7Mix("#ffe4cf", "#3a2216", s), u < 0.5 ? "#e8707f" : "#d8a030", Math.abs(u - 0.5) * 0.6);
function a7Match(p) {
  const NC = 5,
    NR = 3,
    sp = a7C(0.085 + 0.05 * ((p.kf || 1) - 1), 0.065, 0.11), // passo entre colunas: mais habilidade → amostras mais distintas
    up = 0.2,
    // posição do tom certo na cartela: sorteada, mas sem empurrar amostras para fora da escala (evita amostras repetidas)
    fx = (v, st, N) => {
      const lo = Math.max(0, N - 1 - Math.floor((1 - v) / st)),
        hi = Math.min(N - 1, Math.floor(v / st));
      return lo <= hi ? lo + ((Math.random() * (hi - lo + 1)) | 0) : (Math.random() * N) | 0;
    },
    cc = fx(p.ts, sp, NC),
    rc = fx(p.tu, up, NR);
  const cel = [];
  for (let r = 0; r < NR; r++)
    for (let c2 = 0; c2 < NC; c2++) {
      const s = a7C(p.ts + (c2 - cc) * sp + (c2 == cc && r == rc ? 0 : a7R(-0.012, 0.012)), 0, 1),
        u = a7C(p.tu + (r - rc) * up, 0, 1);
      cel.push({ s, u, h: a7Skin(s, u) });
    }
  const m = { k: "match", grid: { nc: NC, nr: NR, cel }, sel: -1, t: 0, done: 0, q: 0, keys: "<kbd>clique</kbd> numa amostra · ou <kbd>← → ↑ ↓</kbd> e <kbd>E</kbd> aplica" };
  m.p = p;
  m.prog = () => 1 - m.t / p.Tp;
  const cur = () => cel[m.sel] || null;
  const set = (auto) => {
    if (m.done) return;
    if (m.sel < 0) m.sel = ((NR / 2) | 0) * NC + ((NC / 2) | 0);
    const x = cur(),
      d = Math.hypot(x.s - p.ts, (x.u - p.tu) * 0.6);
    m.q = a7C(1 - (d - p.tol) / 0.17, 0, 1);
    m.done = 1;
    m.msg = m.q >= 0.8 ? ["MESMO TOM DA PELE!", "#3ddc97"] : m.q >= 0.5 ? ["Tom próximo", "#ffd24a"] : ["Tom errado: o pescoço denuncia!", "#ff9f43"];
    if (p.onSet) p.onSet(x.h, m.q);
  };
  m.pick = (i) => {
    if (m.done || !cel[i]) return;
    m.sel = i;
    if (p.live) p.live(cel[i].h);
    if (m.onSel) m.onSel(i);
  };
  m.tick = (dt) => {
    if (m.done) return;
    m.t += dt;
    if (m.t > p.Tp) set(1);
  };
  m.press = (K) => {
    if (m.done) return;
    if (K == "e") return m.sel < 0 ? (m.fb = ["Clique numa amostra para testar", "#ffd24a"]) : set();
    let i = m.sel < 0 ? ((NR / 2) | 0) * NC + ((NC / 2) | 0) : m.sel,
      r = (i / NC) | 0,
      c2 = i % NC;
    if (m.sel >= 0) {
      if (K == "l") c2 = Math.max(0, c2 - 1);
      if (K == "r") c2 = Math.min(NC - 1, c2 + 1);
      if (K == "u") r = Math.max(0, r - 1);
      if (K == "d") r = Math.min(NR - 1, r + 1);
    }
    m.pick(r * NC + c2);
  };
  m.cmp = [p.sk, () => (cur() ? cur().h : "transparent")];
  return m;
}

// ---------- 3. ATELIÊ DE CRIAÇÃO (costura7) ----------
// ft (OP.ft) · nome · curto · tipo · complexidade 1–3 · metros · caimentos que funcionam · decote · peças do molde · traço
const A7MOD = [
  { ft: 0, n: "Vestido evasê", c: "Evasê", tp: "Vestido", cx: 1, m: 3, ok: ["fl", "vo"], nl: 0, pc: 3, tr: "fácil e elegante" },
  { ft: 1, n: "Vestido sereia", c: "Sereia", tp: "Vestido", cx: 3, m: 3, ok: ["fl"], nl: 2, pc: 4, tr: "colado: exige precisão" },
  { ft: 10, n: "Vestido de baile", c: "Vestido de baile", tp: "Vestido", cx: 3, m: 4, ok: ["vo", "es"], nl: 2, pc: 5, tr: "muito tecido, muito impacto" },
  { ft: 13, n: "Vestido coluna", c: "Coluna", tp: "Vestido", cx: 2, m: 3, ok: ["fl", "es"], nl: 3, pc: 3, tr: "linhas retas e limpas" },
  { ft: 14, n: "Vestido balonê", c: "Balonê", tp: "Vestido", cx: 2, m: 3, ok: ["vo"], nl: 4, pc: 4, tr: "volume divertido" },
  { ft: 15, n: "Vestido de babados", c: "Babados", tp: "Vestido", cx: 2, m: 3, ok: ["fl", "vo"], nl: 2, pc: 4, tr: "camadas e movimento" },
  { ft: 18, n: "Vestido de época", c: "Vestido de época", tp: "Vestido", cx: 3, m: 4, ok: ["es", "vo"], nl: 4, pc: 5, tr: "histórico e trabalhoso" },
  { ft: 3, n: "Top cropped e calça", c: "Conjunto cropped", tp: "Conjunto", cx: 2, m: 2, ok: ["es", "fl"], nl: 4, pc: 4, tr: "duas peças, dois caimentos" },
  { ft: 19, n: "Top e saia longa", c: "Conjunto de saia longa", tp: "Conjunto", cx: 2, m: 3, ok: ["fl", "vo"], nl: 0, pc: 4, tr: "leve e versátil" },
  { ft: 4, n: "Minissaia e bota", c: "Minissaia", tp: "Conjunto", cx: 1, m: 2, ok: ["es", "vo"], nl: 0, pc: 3, tr: "rápido de fazer" },
  { ft: 2, n: "Macacão pantalona", c: "Pantalona", tp: "Macacão", cx: 2, m: 3, ok: ["fl", "es"], nl: 1, pc: 4, tr: "o caimento é tudo" },
  { ft: 11, n: "Macacão colado", c: "Macacão colado", tp: "Macacão", cx: 3, m: 2, ok: ["fl"], nl: 3, pc: 4, tr: "sem folga para erro" },
  { ft: 6, n: "Body e bota", c: "Body", tp: "Macacão", cx: 1, m: 2, ok: ["es", "fl"], nl: 4, pc: 3, tr: "pouco tecido, pouco risco" },
  { ft: 7, n: "Terno drag", c: "Terno", tp: "Estruturada", cx: 3, m: 3, ok: ["es"], nl: 0, pc: 5, tr: "alfaiataria afiada", sh: 1 },
  { ft: 16, n: "Fraque com cauda", c: "Fraque", tp: "Estruturada", cx: 3, m: 4, ok: ["es"], nl: 0, pc: 5, tr: "cauda dramática" },
  { ft: 17, n: "Armadura", c: "Armadura", tp: "Estruturada", cx: 3, m: 3, ok: ["es"], nl: 3, pc: 5, tr: "escultura de vestir" },
  { ft: 8, n: "Capa dramática", c: "Capa", tp: "Fantasia", cx: 2, m: 4, ok: ["vo", "fl"], nl: 3, pc: 3, tr: "entrada de impacto", sh: 1 },
  { ft: 12, n: "Maiô de passarela", c: "Maiô", tp: "Passarela", cx: 1, m: 1, ok: ["fl", "es"], nl: 4, pc: 3, tr: "corpo em destaque" },
  { ft: 9, n: "Shortinho e plataforma", c: "Shortinho", tp: "Passarela", cx: 1, m: 2, ok: ["es", "vo"], nl: 1, pc: 3, tr: "atitude pop" },
];
// p preço por metro · kd caimento · op textura · q impacto · d dificuldade de costurar · oc cor natural · cor cores que valorizam
const A7MAT = {
  ball: [
    { n: "Crepe", p: 1, kd: "fl", op: 0, q: 1, d: 1, oc: 9, cor: [9, 0, 8, 6, 10] },
    { n: "Tule de poá", s: "Tule", p: 1, kd: "vo", op: 6, q: 1, d: 2, oc: 12, cor: [12, 10, 1, 9] },
    { n: "Cetim", p: 2, kd: "fl", op: 0, q: 2, d: 2, oc: 8, cor: [0, 8, 7, 9, 6, 10] },
    { n: "Brocado", p: 2, kd: "es", op: 14, q: 2, d: 2, oc: 3, cor: [3, 8, 0, 9, 7] },
    { n: "Lamê metálico", s: "Lamê", p: 2, kd: "fl", op: 10, q: 2, d: 2, oc: 11, cor: [11, 3, 9, 5] },
    { n: "Paetês", p: 3, kd: "fl", op: 1, q: 3, d: 3, oc: 3, cor: [3, 11, 1, 9, 5] },
    { n: "Plumas", p: 3, kd: "vo", op: 13, q: 3, d: 3, oc: 1, cor: [1, 10, 12, 3, 5] },
    { n: "Vinil holográfico", s: "Vinil", p: 3, kd: "es", op: 15, q: 3, d: 3, oc: 11, cor: [11, 5, 7, 1] },
  ],
  lixo: [
    { n: "Jornal dobrado", s: "Jornal", p: 1, kd: "fl", op: 2, q: 1, d: 1, oc: 10, cor: [9, 10, 11, 0] },
    { n: "Sacolas plissadas", s: "Sacolas", p: 1, kd: "vo", op: 3, q: 1, d: 1, oc: 4, cor: [4, 1, 2, 12, 5] },
    { n: "Papelão dourado", s: "Papelão", p: 1, kd: "es", op: 4, q: 1, d: 2, oc: 13, cor: [13, 3, 9] },
    { n: "Tampinhas", p: 2, kd: "vo", op: 6, q: 2, d: 2, oc: 0, cor: [0, 3, 1, 2, 4] },
    { n: "Arame e fita", s: "Arame", p: 2, kd: "es", op: 7, q: 2, d: 2, oc: 11, cor: [11, 9, 3, 7] },
    { n: "Plástico bolha", s: "Plástico bolha", p: 2, kd: "vo", op: 8, q: 2, d: 2, oc: 5, cor: [5, 10, 12, 6] },
    { n: "Latinhas", p: 3, kd: "es", op: 10, q: 3, d: 3, oc: 11, cor: [11, 3, 0, 9] },
    { n: "Escamas de CD", s: "CDs", p: 3, kd: "fl", op: 15, q: 3, d: 3, oc: 11, cor: [11, 5, 7, 6, 12] },
  ],
};
// acabamentos: sl = peça que trocam (um por vez) · c custo · q beleza · or originalidade · d dificuldade de aplicar
const A7FIN = [
  { ic: "💎", n: "Bordado de pedrarias", o: { op: 9 }, sl: "op", c: 3, q: 3, or: 1, d: 3 },
  { ic: "✨", n: "Banho de brilho", o: { op: 8 }, sl: "op", c: 2, q: 2, or: 1, d: 2 },
  { ic: "🌸", n: "Apliques florais", o: { op: 11 }, sl: "op", c: 2, q: 2, or: 2, d: 2 },
  { ic: "🪶", n: "Barrado de plumas", o: { op: 13 }, sl: "op", c: 3, q: 3, or: 2, d: 3 },
  { ic: "🌈", n: "Película holográfica", o: { op: 15 }, sl: "op", c: 3, q: 3, or: 3, d: 3 },
  { ic: "🌿", n: "Pintura de folhagem", o: { op: 16 }, sl: "op", c: 2, q: 2, or: 3, d: 2 },
  { ic: "💪", n: "Ombreiras", o: { sh: 1 }, sl: "sh", c: 1, q: 1, or: 0, d: 1 },
  { ic: "🎈", n: "Mangas bufantes", o: { sh: 2 }, sl: "sh", c: 2, q: 2, or: 2, d: 2 },
  { ic: "🗿", n: "Ombros esculturais", o: { sh: 3 }, sl: "sh", c: 2, q: 3, or: 3, d: 3 },
  { ic: "🪭", n: "Gola rufo", o: { sh: 4 }, sl: "sh", c: 2, q: 2, or: 3, d: 2 },
];
const A7CAT = { Realness: "🕴️", Fantasia: "🦄", Camp: "🤡" };
// formas das peças do molde (unidades da caixa: w = 0,55·h)
const A7SHP = [
  [[-0.35, -0.5], [0.35, -0.5], [0.5, 0.5], [-0.5, 0.5]],
  [[-0.22, -0.5], [0.22, -0.5], [0.62, 0.5], [-0.62, 0.5]],
  [[-0.5, -0.28], [0, -0.5], [0.5, -0.28], [0.3, 0.5], [-0.3, 0.5]],
  [[-0.24, -0.5], [0.24, -0.5], [0.24, 0.5], [-0.24, 0.5]],
  [[-0.5, -0.2], [0.5, -0.2], [0.3, 0.32], [0, 0.5], [-0.3, 0.32]],
];
function a7Piece(X, px, py, r, mode, s, G) {
  const h = G.sc,
    w = h * 0.55;
  X.save();
  X.translate(Math.round(px), Math.round(py));
  if (r) X.rotate(Math.PI / 2);
  X.beginPath();
  A7SHP[s.s].forEach(([a, b2], k) => (k ? X.lineTo(a * w, b2 * h) : X.moveTo(a * w, b2 * h)));
  X.closePath();
  const ghost = mode == "ghost" || mode == "target";
  if (mode == "cur") {
    X.fillStyle = "#f4ecd8e8";
    X.fill();
  } else if (mode == "set" || mode == "bad") {
    X.fillStyle = "#ffffff26";
    X.fill();
  }
  X.setLineDash(ghost ? [5, 4] : []);
  X.lineWidth = mode == "target" || mode == "cur" ? 3 : 2;
  X.strokeStyle = mode == "target" ? "#ffd24a" : mode == "ghost" ? "#fff6dc77" : mode == "set" ? "#3ddc97" : mode == "bad" ? "#ff2d55" : "#14031f";
  X.stroke();
  X.setLineDash([]);
  // fio do tecido (a seta tem que ficar na mesma direção do contorno)
  const c = mode == "cur" ? "#7a0f4a" : mode == "target" ? "#ffd24a" : "#fff6dc66";
  X.fillStyle = c;
  X.fillRect(-1, -h * 0.28, 2, h * 0.56);
  X.beginPath();
  X.moveTo(0, -h * 0.34);
  X.lineTo(5, -h * 0.24);
  X.lineTo(-5, -h * 0.24);
  X.closePath();
  X.fill();
  X.restore();
}

function a7Costura(o, cb) {
  const v = o.v == "lixo" ? "lixo" : "ball",
    e = a7Ce(),
    ball = o.v == "ball" && !!(e && e.ball),
    me = qE(S.me, { x: 136, y: 134, dir: 2, fixed: 1, tag: 1 }),
    cs = a7Sk("cos"),
    K = (1 + 0.3 * cs) * (1 - 0.07 * (S.dif || 0)),
    B = 16,
    g = { tt: -3, title: "", st: -1, p: 0 };
  let th = (e && e.run) || "Camp";
  const pk = { fin: [] },
    ex = {},
    det = {};
  const mood = () => a7U(a7L(th, "oc")).slice(0, 4).map((c) => PC[c]);
  const ttl = v == "lixo" ? "Lixo de Luxo" : ball ? "Ateliê do Baile" : "Ateliê de Criação";
  const STEPS = (ball ? [["👑", "Categoria"]] : []).concat([
    ["📐", "Molde"],
    ["🧵", "Tecido"],
    ["🎨", "Cor"],
    ["🧩", "Encaixe"],
    ["✂️", "Corte"],
    ["🪡", "Costura"],
    ["📏", "Prova"],
    ["✨", "Acabamento"],
  ]);
  const so = ball ? 1 : 0;
  const lookOf = (q) => {
    q = Object.assign({}, pk, q || {});
    const m = q.mod;
    if (!m) return {};
    const L = { ft: m.ft, nl: m.nl, sh: m.sh ? 1 : 0, oc: 10, op: 0, ac: 0, nk: 0 };
    if (q.mat) Object.assign(L, { op: q.mat.op, oc: q.mat.oc });
    if (q.oc != null) L.oc = q.oc;
    (q.fin || []).forEach((f) => Object.assign(L, f.o));
    return L;
  };
  let b = null;
  const fabric = (X, W, H, m) => {
    const mat = pk.mat,
      hex = PC[pk.oc != null ? pk.oc : mat ? mat.oc : 10] || "#fff",
      key = (mat ? mat.op : 0) + hex;
    if (!g.pat || g.patK != key) {
      const c = document.createElement("canvas");
      c.width = c.height = 64;
      const P2 = c.getContext("2d");
      P2.imageSmoothingEnabled = false;
      const s = document.createElement("canvas");
      s.width = s.height = 16;
      a7Paint(s.getContext("2d"), mat ? mat.op : 0, hex, 0, 0, 16, 16);
      P2.drawImage(s, 0, 0, 64, 64);
      g.pat = X.createPattern(c, "repeat");
      g.patK = key;
    }
    X.fillStyle = "#3a2210";
    X.fillRect(0, 0, W, H);
    for (let x = 0; x < W; x += 28) {
      X.fillStyle = "#4a2c16";
      X.fillRect(x, 0, 14, H);
    }
    const pad = Math.max(10, W * 0.035);
    X.save();
    X.beginPath();
    X.rect(pad, pad, W - pad * 2, H - pad * 2);
    X.clip();
    const oy = m && m.scroll ? -(m.scroll(H) % 64) : 0;
    X.translate(0, oy);
    X.fillStyle = g.pat;
    X.fillRect(pad, pad - 64, W - pad * 2, H - pad * 2 + 128);
    X.restore();
    X.fillStyle = "#12031c5a";
    X.fillRect(pad, pad, W - pad * 2, H - pad * 2);
    X.fillStyle = "#00000066";
    X.fillRect(pad, H - pad, W - pad * 2, 4);
    g.fr = { x: pad, y: pad, w: W - pad * 2, h: H - pad * 2 };
  };
  const chips = () => {
    const L = [];
    if (pk.mod) L.push(`<span>📐 ${a7E(pk.mod.c)}</span>`);
    if (pk.mat) L.push(`<span>🧵 ${a7E(pk.mat.s || pk.mat.n)}</span>`);
    if (pk.oc != null) L.push(`<span><i style="background:${PC[pk.oc]}"></i>${A7COR[pk.oc]}</span>`);
    pk.fin.forEach((f) => L.push(`<span>${f.ic} ${a7E(f.n)}</span>`));
    b.chipsSet(L);
  };
  const big = (q) => b.setBig(lookOf(q), 0, 0);
  // ---- etapas ----
  const stCat = () => {
    b.step(0);
    const opts = ["Realness", "Fantasia", "Camp"];
    b.choice({
      opts,
      ok: "👑 Criar este look",
      T: 12,
      cls: "a7-cat",
      card: (x) => ({ tw: `<span class=a7-ico aria-hidden=true>${A7CAT[x]}</span>`, nm: x, meta: `<span>${a7E((typeof WD6 != "undefined" && WD6[x] && WD6[x].f) || "")}</span>` }),
      prev: (x) => b.setTh(x, a7U(a7L(x, "oc")).slice(0, 4).map((c) => PC[c])),
      pick: (x) => {
        th = x;
        det.cat = x;
        b.setTh(th, mood());
        stMod();
      },
    });
  };
  const stMod = () => {
    b.step(so);
    const ft = a7L(th, "ft"),
      inn = a7Sh(A7MOD.filter((m) => ft.includes(m.ft))),
      out = a7Sh(A7MOD.filter((m) => !ft.includes(m.ft))),
      L = [];
    // 2 do tema + 2 de fora, sem repetir tipo quando der, e com níveis de dificuldade variados
    for (const m of inn) if (L.length < 2 && !L.some((y) => y.tp == m.tp)) L.push(m);
    for (const m of inn) if (L.length < 2 && !L.includes(m)) L.push(m);
    for (const m of out) if (L.length < 4 && !L.some((y) => y.tp == m.tp || y.cx == m.cx)) L.push(m);
    for (const m of out) if (L.length < 4 && !L.includes(m)) L.push(m);
    b.choice({
      opts: a7Sh(L),
      ok: "📐 Usar este molde",
      T: 13,
      cls: "s0",
      card: (x) => ({ tw: `<img class=at-th src="${a7Spr(lookOf({ mod: x }), 0, 0)}" alt="">`, nm: x.n, meta: `<span>${x.tp}</span><span title="dificuldade">${a7Dots(x.cx)}</span><span>🧵 ${x.m} m</span><span class=a7-tr>${a7E(x.tr)}</span>` }),
      prev: (x) => big({ mod: x }),
      pick: (x) => {
        pk.mod = x;
        b.p17Molde && b.p17Molde(x);
        chips();
        stMat();
      },
    });
  };
  const stMat = () => {
    b.step(so + 1);
    const all = A7MAT[v],
      L = [1, 2, 3].flatMap((p) => a7Sh(all.filter((m) => m.p == p)).slice(0, 2));
    b.choice({
      opts: L,
      ok: "🧵 Comprar",
      T: 13,
      cls: "s1",
      cost: (x) => x.p * pk.mod.m,
      card: (x) => ({ tw: `<img class=at-sw src="${a7Sw(x.op, PC[x.oc], 16)}" alt="">`, nm: x.n, meta: `<span>${A7KN[x.kd][0]} ${A7KN[x.kd][1]}</span>${a7Star(x.q)}<span class=at-pr>🪙 ${x.p * pk.mod.m}</span>` }),
      prev: (x) => big({ mat: x }),
      pick: (x) => {
        pk.mat = x;
        chips();
        stCor();
      },
    });
  };
  const stCor = () => {
    b.step(so + 2);
    const mat = pk.mat,
      L = a7U(a7L(th, "oc")).slice(0, 2);
    if (!L.includes(mat.oc)) L.push(mat.oc);
    const fit = mat.cor.find((c) => !L.includes(c));
    if (fit != null) L.push(fit);
    for (const c of a7Sh(PC.map((_, i) => i))) {
      if (L.length >= 6) break;
      if (!L.includes(c)) L.push(c);
    }
    const ref = a7L(th, "oc").slice(0, 4);
    b.choice({
      opts: a7Sh(L.slice(0, 6)),
      ok: v == "lixo" ? "🎨 Pintar" : "🎨 Tingir",
      T: 12,
      cls: "s2",
      card: (x) => ({ tw: `<img class=at-sw src="${a7Sw(mat.op, PC[x], 16)}" alt="">`, nm: A7COR[x], meta: ref.includes(x) ? `<span class=at-ref title="na paleta do tema">◆</span>` : "" }),
      prev: (x) => big({ oc: x }),
      pick: (x) => {
        pk.oc = x;
        chips();
        me.o2 = lookOf();
        stEnc();
      },
    });
  };
  const stEnc = () => {
    b.step(so + 3);
    big();
    const m = pk.mod,
      n = m.pc,
      pos = Array.from({ length: n }, (_, k) => (k + 0.5) / n + a7R(-0.04, 0.04)),
      slots = a7Sh(pos.map((x) => ({ x: a7C(x, 0.06, 0.94), r: Math.random() < 0.5 ? 0 : 1, s: Math.floor(Math.random() * A7SHP.length) })));
    const mm = a7Drop({
      slots,
      rot: 1,
      spd: 0.4 + 0.08 * m.cx,
      tol: 0.085 * K * (pk.mat.kd == "vo" ? 0.85 : 1),
      Tp: 4.2,
      map: (W, H) => {
        const f = g.fr || { x: 10, y: 10, w: W - 20, h: H - 20 },
          sc = Math.min((f.w / n) * 0.92, f.h * 0.74);
        return { P: (x) => [f.x + f.w * 0.05 + x * f.w * 0.9, f.y + f.h * 0.5], sc };
      },
      piece: a7Piece,
    });
    b.mini(mm, (q, mm2) => {
      ex.enc = q;
      det.rot = mm2.res.filter((r) => !r.rOk).length;
      stCut();
    }, [
      ["u", "⟳", "girar a peça"],
      ["e", "⬇", "soltar a peça"],
    ]);
  };
  const stCut = () => {
    b.step(so + 4);
    const m = pk.mod,
      mat = pk.mat,
      F = [(u) => 0.55 * Math.sin(u * 6.283), (u) => 0.6 * Math.sin(u * 6.283) * (u < 0.5 ? 1 : 0.6) + 0.25 * Math.sin(u * 18.85), (u) => 0.62 * Math.sin(u * 12.566) * (0.55 + 0.45 * u)][m.cx - 1];
    const map = (W, H) => {
      const f = g.fr || { x: 10, y: 10, w: W - 20, h: H - 20 },
        amp = f.h * 0.36,
        my = f.y + f.h / 2,
        x0 = f.x + 22,
        w = f.w - 44;
      return { P: (u, y) => [x0 + u * w, my + y * amp], amp, ts: 30 };
    };
    const mm = a7Steer({
      f: F,
      D: 5.2,
      tol: a7C(0.2 * K - (mat.d - 1) * 0.025, 0.09, 0.3),
      drift: mat.kd == "fl" ? 0.55 : mat.kd == "vo" ? 0.3 : 0.12,
      spd: 2 + 0.3 * cs,
      map,
      inv: (px, py, W, H) => {
        const f = g.fr || { y: 10, h: H - 20 };
        return a7C((py - (f.y + f.h / 2)) / (f.h * 0.36), -1.3, 1.3);
      },
      ok: "CORTE PERFEITO!",
      bad: "Corte torto…",
    });
    b.mini(mm, (q) => {
      ex.cor = q;
      stSew();
    }, [
      ["u", "▲", "subir a tesoura"],
      ["d", "▼", "descer a tesoura"],
    ]);
  };
  const stSew = () => {
    b.step(so + 5);
    const m = pk.mod,
      mat = pk.mat,
      NC = 1 + m.cx,
      pts = [[0, 0]];
    let x = 0;
    for (let i = 1; i <= NC; i++) {
      x = (x <= 0 ? 1 : -1) * a7R(0.3, 0.75);
      pts.push([i / (NC + 1), x]);
    }
    pts.push([1, a7R(-0.3, 0.3)]);
    const mm = a7Sew({ pts, T: 8 + 1.3 * NC, vmax: mat.kd == "es" ? 0.18 : 0.21, acc: 0.5, vlim: 0.1 * (1 + 0.15 * cs), tol: 0.15 * K, steer: 1.5, jit: (mat.d - 1) * 0.35 });
    b.mini(mm, (q, mm2) => {
      ex.cos = q;
      det.cBad = mm2.cBad;
      stPro();
    }, [
      ["l", "◀", "agulha para a esquerda"],
      ["u", "🦶", "pedal (segure)"],
      ["r", "▶", "agulha para a direita"],
    ]);
  };
  const stPro = () => {
    b.step(so + 6);
    b.setBig(lookOf(), 0, 0);
    const mat = pk.mat;
    const mm = a7Pin({ rows: ["Busto", "Cintura", "Barra"], tol: 0.1 * K * (pk.mod.cx == 3 ? 0.85 : 1), drift: { fl: 0.5, vo: 0.33, es: 0.18 }[mat.kd] * (1 - 0.2 * cs), Tp: 4.6 });
    b.mini(mm, (q, mm2) => {
      ex.pro = q;
      det.fit = mm2.res.reduce((a, r) => a + (r.q < 0.6 ? Math.sign(r.v) : 0), 0);
      stFin();
    }, [
      ["l", "◀", "apertar"],
      ["e", "📌", "alfinetar"],
      ["r", "▶", "folgar"],
    ]);
  };
  const stFin = () => {
    b.step(so + 7);
    const pool = A7FIN.slice(),
      T = a7Th(th),
      acs = a7U(a7L(th, "ac")).filter((a) => a),
      ac = acs[0],
      acx = a7Sh(OP.ac[1].map((_, i) => i).filter((a) => a && !acs.includes(a)))[0];
    if (ac) pool.push({ ic: "👑", n: OP.ac[1][ac], o: { ac }, sl: "ac", c: 2, q: 2, or: 1, d: 1 });
    if (acx) pool.push({ ic: "🎩", n: OP.ac[1][acx], o: { ac: acx }, sl: "ac", c: 1, q: 1, or: 3, d: 1 });
    const nk = a7U(T.nk || []).filter((x) => x)[0];
    if (nk) pool.push({ ic: "📿", n: "Colar " + OP.nk[1][nk].toLowerCase(), o: { nk }, sl: "nk", c: 1, q: 1, or: 0, d: 1 });
    const inT = (f) => a7L(th, f.sl).includes(f.o[f.sl]),
      a = a7Sh(pool.filter(inT)),
      bb = a7Sh(pool.filter((f) => !inT(f))),
      L = [];
    a.slice(0, 3).forEach((f) => L.push(f));
    for (const f of bb) if (L.length < 5 && !L.some((y) => y.sl == f.sl && L.filter((z) => z.sl == f.sl).length >= 2)) L.push(f);
    for (const f of bb) if (L.length < 5 && !L.includes(f)) L.push(f);
    b.choice({
      opts: a7Sh(L),
      multi: 2,
      slot: (f) => f.sl,
      ok: "✨ Aplicar",
      T: 14,
      cls: "s5",
      cost: (f) => f.c,
      card: (f) => ({ tw: `<img class=at-th src="${a7Spr(lookOf({ fin: [f] }), 0, 0)}" alt="">`, nm: f.ic + " " + f.n, meta: `${a7Star(f.q)}<span title="dificuldade de aplicar">${a7Dots(f.d)}</span><span class=at-pr>🪙 ${f.c}</span>` }),
      prev: (L2) => big({ fin: L2 }),
      pick: (L2) => {
        pk.fin = L2;
        chips();
        me.o2 = lookOf();
        L2.length ? stApl() : res();
      },
    });
  };
  const stApl = () => {
    const tg = [],
      ic = [],
      ds = [];
    pk.fin.forEach((f) => {
      for (let k = 0; k < (f.d >= 3 ? 2 : 1); k++) {
        let p2;
        for (let z = 0; z < 20; z++) {
          p2 = [a7R(0.18, 0.82), a7R(0.22, 0.78)];
          if (!tg.some((q) => Math.hypot(q[0] - p2[0], q[1] - p2[1]) < 0.22)) break;
        }
        tg.push(p2);
        ic.push(f.ic);
        ds.push(f.d);
      }
    });
    // o carimbo gira numa órbita que passa pelo alvo uma vez por volta: é questão de ler o ritmo
    const dmax = Math.max(...ds),
      orb = a7Orbit(tg, 0.2, 2.3 - 0.3 * dmax, 0.5, 0.5);
    const mm = a7Tap({
      tg,
      Tp: 5,
      r: 0.1 * K * (dmax == 3 ? 0.75 : dmax == 2 ? 0.9 : 1),
      pos: orb,
      map: (W, H) => {
        const f = g.fr || { x: 10, y: 10, w: W - 20, h: H - 20 };
        return { P: (x, y) => [f.x + x * f.w, f.y + y * f.h], s: Math.min(f.w, f.h) };
      },
      drawHit: (X, G, r, k) => {
        const [px, py] = G.P(r.x, r.y);
        X.font = "22px VT323, serif";
        X.textAlign = "center";
        X.textBaseline = "middle";
        X.globalAlpha = r.q >= 0.45 ? 1 : 0.5;
        X.fillText(ic[k], px, py);
        X.globalAlpha = 1;
        X.textBaseline = "alphabetic";
      },
      ok: "APLICADO NO PONTO!",
      bad: "Aplicou torto!",
    });
    b.mini(mm, (q) => {
      ex.apl = q;
      res();
    }, [["e", "✨", "aplicar"]]);
  };
  // ---- resultado: a ficha, os motivos e a queen vestindo a peça ----
  const res = () => {
    b.step(STEPS.length);
    const m = pk.mod,
      mat = pk.mat,
      L = lookOf(),
      fins = pk.fin,
      W8 = { enc: 0.15, cor: 0.25, cos: 0.3, pro: 0.15, apl: fins.length ? 0.15 : 0 },
      wt = Object.values(W8).reduce((a, x) => a + x, 0),
      exec = Object.keys(W8).reduce((a, k) => a + W8[k] * (ex[k] || 0), 0) / wt,
      tema = a7Fit(L, th),
      cai = m.ok.includes(mat.kd),
      corM = mat.cor.includes(pk.oc),
      fc = fins.length ? fins.reduce((a, f) => a + (f.sl == "sh" ? (["Estruturada", "Fantasia"].includes(m.tp) || m.cx >= 2 ? 1 : 0.6) : f.sl == "op" ? (mat.q == 3 ? 0.5 : 1) : 0.9), 0) / fins.length : 0.75,
      coer = 0.55 * (cai ? 1 : 0.3) + 0.25 * (corM ? 1 : 0.45) + 0.2 * fc,
      ous = a7C(0.3 * ((m.cx - 1) / 2) + 0.3 * ((mat.q - 1) / 2) + 0.25 * Math.min(1, fins.reduce((a, f) => a + f.q, 0) / 4) + 0.15 * Math.min(1, fins.reduce((a, f) => a + f.or, 0) / 4 + (pk.oc != mat.oc ? 0.4 : 0)), 0, 1),
      p = Math.round(100 * a7C(0.25 * tema + 0.15 * coer + 0.15 * ous * (0.35 + 0.65 * exec) + 0.45 * exec, 0, 1));
    // motivos
    const W = [];
    const lowK = Object.keys(W8).filter((k) => W8[k] && ex[k] < 0.5).sort((a, z) => ex[a] - ex[z])[0];
    if (exec >= 0.8) W.push([(exec - 0.55) * 2, "✂️ Execução impecável: corte, costura e caimento limpos"]);
    if (lowK) {
      const t = { enc: det.rot ? "🧩 Moldes fora do fio: o tecido repuxa" : "🧩 Moldes mal encaixados: sobrou retalho", cor: "✂️ Corte torto: as peças não fecharam bem", cos: det.cBad ? "🪡 Pontos pulados nas curvas da costura" : "🪡 A costura saiu da linha", pro: det.fit > 0 ? "📏 Ficou folgado no corpo" : "📏 Ficou apertado no corpo", apl: "✨ Aplicações tortas no acabamento" }[lowK];
      W.push([-(0.6 - ex[lowK]) * 2 - 0.1, t]);
    }
    if (tema >= 0.8) W.push([(tema - 0.55) * 1.6, `🎯 Conversa direto com o tema ${th}`]);
    else if (tema < 0.6) {
      const part = !a7L(th, "ft").includes(L.ft) ? "O molde" : !a7L(th, "oc").includes(L.oc) ? "A cor" : !a7L(th, "op").includes(L.op) ? (v == "lixo" ? "Os materiais" : "A textura") : "O conjunto";
      W.push([-(0.7 - tema) * 1.6, `🎯 ${part} destoou do tema ${th}`]);
    }
    if (!cai) W.push([-0.5, `🧵 ${mat.s || mat.n} não segura um ${m.c.toLowerCase()}`]);
    else if (coer >= 0.85) W.push([0.25, "🧵 Tecido, cor e molde em harmonia"]);
    if (ous >= 0.55 && exec >= 0.65) W.push([0.55, "💎 Ousadia que se pagou"]);
    else if (ous >= 0.55 && exec < 0.5) W.push([-0.6, "💎 Ambição maior que a execução"]);
    else if (ous < 0.3) W.push([-0.3, "💎 Seguro demais: faltou impacto"]);
    const why = a7Why(W, p);
    const nm = `${m.c} de ${mat.s || mat.n} ${A7COR[pk.oc].toLowerCase()}` + (fins.length ? " com " + fins.map((f) => f.n.toLowerCase()).join(" e ") : "");
    const fit = a7C(0.45 + 0.5 * (0.6 * tema + 0.4 * exec), 0.4, 0.97);
    S.atLook = { ep: S.ep, nm: "✂️ " + nm, o: Object.assign({}, L), fit, q: exec, th, force: 1, k: "costura7" };
    S.mx7 = { k: "costura7", p, ep: S.ep, th, fit, notas: { tema: Math.round(tema * 100), coer: Math.round(coer * 100), ousadia: Math.round(ous * 100), exec: Math.round(exec * 100) }, ex: Object.assign({}, ex), why: why.map((x) => x[1]) };
    me.o2 = Object.assign({}, L);
    g.p = p;
    const row = (ic, n, val, k) => `<div class=at-row style="--w:${Math.round(val * 100)}%;--d:${k * 0.3}s"><span>${ic} ${n}</span><i><u></u></i><b>${Math.round(val * 100)}</b></div>`;
    b.work.className = "at-work res";
    b.work.innerHTML = `<div class="at-ficha a7-ficha"><small>Ficha técnica${ball ? " · " + a7E(th) : ""}</small><h3>${a7E(nm)}</h3>
${row("🎯", "Tema", tema, 0)}${row("🧵", "Coerência", coer, 1)}${row("💎", "Ousadia", ous, 2)}${row("✂️", "Execução", exec, 3)}
<ul class=a7-why>${why.map(([s, t]) => `<li class=${s > 0 ? "y" : "n"}>${a7E(t)}</li>`).join("")}</ul>
<p class=at-arara>👗 Vai para a passarela${ball ? " na categoria " + a7E(th) : ""} · 🪙 ${B - b.cash} de ${B}</p></div><div class=at-ft><span class=at-fb aria-live=polite></span><button type=button tabindex=-1 class="btn big at-ok">👠 Desfilar</button></div>`;
    b.tbar.parentNode.classList.add("hide");
    a7S(p >= 55 ? "win" : "miss");
    g.rt = 0;
    b.work.querySelector(".at-ok").onclick = () => g.rt > 1 && fin();
    b.onKey = (K) => K == "e" && g.rt > 1.2 && fin();
    // a volta: frente, perfil, costas, perfil, pose e o close
    b.onFrame = (dt) => {
      g.rt += dt;
      const k = Math.floor(g.rt / 0.5);
      b.setBig(L, k < 4 ? [0, 2, 3, 1][k] : 0, k < 4 ? 0 : 33);
      if (b.big) b.big.classList.toggle("a7-close", g.rt > 2.6 && g.rt < 5.2);
      if (g.rt > 60) fin(); // a ficha espera você ler
    };
  };
  const fin = () => {
    if (g.st != 1) return;
    g.st = 2;
    g.ot = 1.4;
    a7Close(1);
    me.o2 = Object.assign({}, S.atLook.o);
    me.sfr = 33;
    me.dir = 0;
    try {
      confetti(WD, 30, 100, 220, 40);
    } catch (x) {}
    if (g.p >= 75 && typeof gCut == "function") gCut(v == "lixo" ? "LIXO DE LUXO!" : "ALTA-COSTURA!", "#ffd24a", S.me, 33);
  };
  const start = () => {
    b = a7Bench({ ic: "🪡", ttl, th: ball ? "Baile · 3 categorias" : th, steps: STEPS, cash: B, mood: ball ? [] : mood(), bg: fabric, alive: () => WD && WD.g === g });
    if (!b) {
      g.p = 50;
      g.st = 2;
      g.ot = 0;
      return;
    }
    b.setBig({}, 0, 0);
    ball ? stCat() : stMod();
  };
  world({
    kind: "game",
    cine: 1,
    ttl: ttl.toUpperCase(),
    bg: bgSet,
    fx: fxSet,
    ents: [me],
    hint: "",
    onKey: () => 0,
    tap: () => {},
    tick: (W, dt) => {
      if (gTick(g, dt)) return;
      if (g.tt < 0) return;
      if (g.st < 0) {
        g.st = 1;
        start();
        return;
      }
      if (g.st == 2) {
        g.ot -= dt;
        if (g.ot <= 0 && !g.fd) {
          g.fd = 1;
          me.sfr = 0;
          gFin(g, g.p, cb);
        }
      }
    },
    ui: (X) => gOver(X, g),
  });
  WD.g = g;
}

// ---------- 4. MAKE DE CONCEITO (make7) e mk7Face ----------
// cw (OP.cw) · et (OP.et) · paleta de sombra (EYC) e batom (LIP) do conceito · d dificuldade
const A7CON = [
  { cw: 0, et: 0, n: "Natural iluminada", m: "Linha Pele de Seda", ic: "🌤️", ec: [2, 0, 8], lc: [0, 1, 9], d: 1, tr: "pouco risco, pele perfeita" },
  { cw: 1, et: 1, n: "Glam esfumado", m: "Linha Esfumada", ic: "💫", ec: [3, 1, 9], lc: [3, 4, 2], d: 2, tr: "esfumado no ponto" },
  { cw: 2, et: 1, n: "Drag clássica", m: "Linha Drag Raiz", ic: "👄", ec: [7, 6, 10], lc: [3, 6, 4], d: 3, tr: "contorno forte, cílios enormes" },
  { cw: 3, et: 3, n: "Boneca color pop", m: "Linha Bonequinha", ic: "🎀", ec: [8, 11, 10], lc: [5, 6, 8], d: 2, tr: "cor e delicadeza" },
  { cw: 4, et: 2, n: "Gráfica", m: "Linha Vanguarda", ic: "📐", ec: [9, 5, 11], lc: [7, 10, 11], d: 3, tr: "linhas sem tremer" },
];
const A7EYN = ["Malva", "Ameixa", "Bronze", "Dourado", "Verde", "Azul", "Roxo", "Magenta", "Rosa", "Preto", "Amarelo", "Menta"];
const A7LPN = ["Nude rosado", "Rosé", "Framboesa", "Vermelho", "Vinho", "Coral rosa", "Pink neon", "Roxo", "Coral", "Chocolate", "Bordô", "Lilás"];
const A7MKD = [
  { mk: 0, ic: "🚫", n: "Sem detalhe", c: 0 },
  { mk: 1, ic: "✨", n: "Glitter", c: 0.6, nt: 3, r: 2.4 },
  { mk: 2, ic: "💎", n: "Strass", c: 0.75, nt: 3, r: 1.8 },
  { mk: 3, ic: "🎨", n: "Pintura no rosto", c: 1, nt: 2, r: 1.4 },
];
const A7MKTH = { Realness: [0], "Noite de Gala": [2, 1], Divas: [2, 1], Carnaval: [1, 3], Neon: [1, 3], "Anos 2000": [1, 2], Camp: [3, 1], Fantasia: [3, 1], Terror: [3, 0], "Brega Chique": [1, 2], Tropical: [3, 1], "Festa Junina": [3, 0], "Alta-Costura": [0, 2], "Preto e Branco": [3, 0], "Fantasia Futurista": [2, 3], Realeza: [2, 0], "Praia e Glamour": [1, 0], "Materiais Inusitados": [3, 2] };
// geometria do rosto (grade 64×64)
const A7EYE = [25, 39],
  A7LN = [
    [21.5, 26, Math.PI + 0.35],
    [42.5, 26, -0.35],
  ],
  A7CT = { a: [18.9, 30.5], b: [25.5, 41], amp: 2.6 };
const a7CtP = (u, y) => {
  const [ax, ay] = A7CT.a,
    [bx, by] = A7CT.b,
    dx = bx - ax,
    dy = by - ay,
    l = Math.hypot(dx, dy);
  return [ax + u * dx + (-dy / l) * y * A7CT.amp, ay + u * dy + (dx / l) * y * A7CT.amp];
};
function a7Fm(src) {
  src = src || {};
  const sk0 = (typeof SK != "undefined" && SK[src.k | 0]) || "#e9b78e";
  let ts = 0.4,
    bd = 1e9;
  const hx = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const A = hx(sk0);
  for (let s = 0; s <= 1; s += 0.02) {
    const C = hx(a7Skin(s, 0.5)),
      d = C.reduce((a, v, i) => a + (v - A[i]) ** 2, 0);
    if (d < bd) {
      bd = d;
      ts = s;
    }
  }
  const tu = a7R(0.28, 0.72);
  return {
    o: src,
    ts,
    tu,
    sk: a7Skin(ts, tu),
    base: null,
    hair: (typeof HC != "undefined" && HC[src.wc | 0]) || "#2a1a14",
    iris: (typeof OP != "undefined" && OP.ic && OP.ic[1][src.ic | 0]) || "#6b3f1e",
    cloth: (typeof PC != "undefined" && PC[src.oc | 0]) || "#2a0845",
    blot: Array.from({ length: 16 }, () => [Math.round(a7R(20, 44)), Math.round(a7R(17, 44))]),
    ec: null,
    bl: [null, null],
    ct: null,
    ln: [null, null],
    ls: [null, null],
    lc: null,
    gl: [],
    mk: 0,
  };
}
// 7.0: rosto de boneca em pixel art. Desenha numa grade própria de 96×96 (1,5 px por unidade da grade
// 64×64 que as etapas usam) e amplia sem suavizar. Mesmo traço dos retratos: contorno escuro, rampas de
// tons, olho grande com bloco de brilho e a peruca da própria queen (hairModel).
const A7PX = 96,
  A7INK = "#14060e",
  A7OLHO = ["....KKKKKKKK....", "..KKKKKKKKKKKK..", ".KKKwiiiiiiwKKK.", "KKKwwiPPPPiwwwKK", "KK.WHHiPPPiWWWK.", "K..WHHPPPPiWWWK.", "...WiIPPPIIWWW..", "...WWIIPIIIWWW..", "...wWIIHHIIWWw..", "....wWIIIIWWw...", ".....kkkkkkkk..."],
  A7BOCA = ["....LLL..LLL....", "..LLhhLLLLhLLL..", ".LLLLLLLLLLLLLL.", "DDDDDDDDDDDDDDDD", "..LLLLLLLLLLLd..", "..LLHHHLLLLLLd..", "...LLHHLLLLdd...", ".....dddddd....."],
  A7HW = [[14, 4], [16, 10], [19, 15], [23, 18.5], [28, 20], [34, 20.6], [46, 20.6], [51, 19.4], [56, 17], [61, 13.6], [65, 10], [68, 7], [70, 4.4], [71, 2.6]];
const a7Hw = (y) => {
  if (y < 14 || y > 71) return 0;
  let k = 1;
  while (A7HW[k][0] < y) k++;
  const [a, p] = A7HW[k - 1],
    [b, q] = A7HW[k];
  return p + ((q - p) * (y - a)) / (b - a);
};
const a7Px = (w, h) => {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return c;
};
// peruca e fundo não mudam durante a make: ficam prontos na primeira pintura
function a7Hair(fm) {
  if (fm.hr) return fm.hr;
  const N = A7PX,
    o = fm.o || {},
    key = "mk" + ["ws", "wt", "bg", "fs", "wc"].map((k) => o[k] | 0).join("."),
    M = hairModel(o, key),
    h = fm.hair,
    H = [a7Mix(h, "#0a0210", 0.78), a7Mix(h, "#1a0626", 0.5), a7Mix(h, "#2a0b36", 0.26), h, a7Mix(h, "#fff6dc", 0.34), a7Mix(h, "#ffffff", 0.66)],
    U = (x) => 27.5 + (x + 0.5 - 48) * 0.575,
    V = (y) => 13 + (y + 0.5 - 17) * 0.51,
    layer = (n) => {
      const c = a7Px(N, N),
        X = c.getContext("2d"),
        id = new Int16Array(N * N).fill(-1),
        tom = new Int8Array(N * N);
      if (n == 1 && M.UNDER) for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (M.UNDER(U(x), V(y))) ((id[y * N + x] = 998), (tom[y * N + x] = 2));
      for (const L of M.LOCKS) {
        if ((L.layer == 6) != (n == 6)) continue;
        for (let y = 0; y < N; y++)
          for (let x = 0; x < N; x++) {
            const u = U(x),
              v = V(y),
              g = M.segInfo(L, u, v);
            if (!g) continue;
            // franja para na sobrancelha: os olhos precisam ficar livres para a make
            if (n == 6 && y > 26 && Math.abs(x + 0.5 - 48) < a7Hw(y) - 2) continue;
            let k = M.hairTone(L, g);
            // fios: na grade maior cada mecha ganha riscos que seguem o comprimento
            if (!L.curl) {
              const f = Math.floor((g.s + 1) * 3.2 + L.id);
              if (f % 3 == 0 && k > 1) k--;
            }
            id[y * N + x] = L.id;
            tom[y * N + x] = k;
          }
      }
      for (let y = 0; y < N; y++)
        for (let x = 0; x < N; x++) {
          const p = y * N + x;
          if (id[p] < 0) continue;
          const q = [x ? id[p - 1] : id[p], x < N - 1 ? id[p + 1] : id[p], y ? id[p - N] : id[p], y < N - 1 ? id[p + N] : id[p]];
          X.fillStyle = q.some((i) => i < 0) ? A7INK : q[1] != id[p] || q[3] != id[p] ? H[1] : H[tom[p]];
          X.fillRect(x, y, 1, 1);
        }
      return c;
    };
  return (fm.hr = [layer(1), layer(6)]);
}
let A7LOW = null;
// 8.0 · a make é feita no próprio retrato da participante (pxDraw, 56×56): mesmo rosto, olhos, nariz,
// peruca e traço das fotos de perfil. As etapas usam a grade 64×64 de sempre; ela é levada ao retrato por
// uma escala (14 unidades da grade = 13 pixels do retrato, a distância entre os olhos) e pelo deslocamento
// que põe os olhos da grade (25/39, 26) sobre os olhos do retrato (21/34, 25,5).
const A7Q = { k: 14 / 13, bx: 25 - (21 * 14) / 13, by: 26 - (25.5 * 14) / 13 };
const a7Q = (u, v) => [Math.round((u - A7Q.bx) / A7Q.k), Math.round((v - A7Q.by) / A7Q.k)];
function a7Retrato(fm) {
  const o = fm.o || {},
    c = fm.con,
    v = fm.bl[0] == null ? fm.bl[1] : fm.bl[1] == null ? fm.bl[0] : (fm.bl[0] + fm.bl[1]) / 2,
    temSombra = !!fm.ec && v != null,
    over = temSombra && v > 0.95,
    ec = temSombra ? (over ? a7Mix(fm.ec, "#4a3030", a7C((v - 0.95) * 2, 0, 0.6)) : v < 0.3 ? a7Mix(fm.ec, A7INK, 0.25) : fm.ec) : null,
    // a expressão e as sementes seguem o retrato original da queen
    key0 = typeof OP != "undefined" ? Object.keys(OP).map((k) => o[k] | 0).join(".") + "|" + (o.bd | 0) + (o.civ ? "c" : "") + (o.fem ? "f" : "") : "x",
    q = Object.assign({}, o, {
      civ: 0,
      gf: 0, // óculos saem para a make
      _k: fm.base || fm.sk,
      _ec: ec || undefined,
      _lc: fm.lc || a7Mix(fm.base || fm.sk, "#c06070", 0.45),
      et: temSombra ? (c ? c.et : 1) : 0,
      cw: temSombra && c ? c.cw : 0,
      mk: 0,
      bl: fm.base ? (c && c.cw == 3 ? 2 : c && c.cw == 0 ? 0 : 1) : 0,
    }),
    sig = [q._k, q._ec, q._lc, q.et, q.cw, q.bl].join("|");
  if (fm.rt && fm.rt.sig == sig) return fm.rt.c;
  const cv = fm.rt ? fm.rt.c : a7Px(56, 56),
    X = cv.getContext("2d");
  try {
    const d = pxDraw(q, 0, key0 + "|m7|0"),
      id = X.createImageData(56, 56);
    id.data.set(d);
    X.putImageData(id, 0, 0);
  } catch (e) {
    console.error("make: retrato", e);
  }
  fm.rt = { sig, c: cv };
  return cv;
}
function a7FacePaint(X, W, H, fm, t) {
  const N = 56,
    lado = Math.min(W, H),
    NZ = fm.zoom ? 44 : N, // 17.6: no espelho o rosto aparece mais de perto (corta um pouco do cabelo e dos ombros)
    p = lado >= 2 * NZ ? Math.floor(lado / NZ) : lado / NZ,
    sw = fm.sw || 0, // 17.6: a cliente se mexe na cadeira — o reflexo balança e os alvos andam junto
    ox = Math.floor((W - N * p) / 2) + (sw ? sw * p * (Math.sin(t * 1.3) + 0.5 * Math.sin(t * 2.9 + 1)) * 0.67 : 0),
    oy = Math.round(H - N * p) + (fm.zoom ? Math.round(5 * p) : 0) + (sw ? sw * p * 0.45 * Math.sin(t * 1.7 + 2) : 0);
  // o mesmo mapa grade→tela que as etapas usam para acertar os alvos
  const sc = p / A7Q.k;
  fm._g = { sc, ox: ox - A7Q.bx * sc, oy: oy - A7Q.by * sc };
  const rt = a7Retrato(fm),
    low = A7LOW || (A7LOW = a7Px(N, N)),
    G = low.getContext("2d"),
    sk = fm.base || fm.sk,
    S0 = [a7Mix(sk, "#2a0818", 0.62), a7Mix(sk, "#5a1a30", 0.33), a7Mix(sk, "#8a3040", 0.16), sk, a7Mix(sk, "#fff4e8", 0.32)],
    R = (x, y, w, h, c) => {
      G.fillStyle = c;
      G.fillRect(Math.round(x), Math.round(y), w, h);
    };
  G.clearRect(0, 0, N, N);
  G.drawImage(rt, 0, 0);
  // só pinta sobre a pele do retrato (nunca sobre olho, cabelo ou fundo)
  const px = G.getImageData(0, 0, N, N).data,
    pele = (x, y) => {
      if (x < 0 || y < 0 || x >= N || y >= N) return false;
      const i = (y * N + x) * 4,
        h = sk;
      return Math.abs(px[i] - parseInt(h.slice(1, 3), 16)) + Math.abs(px[i + 1] - parseInt(h.slice(3, 5), 16)) + Math.abs(px[i + 2] - parseInt(h.slice(5, 7), 16)) < 90;
    },
    dot = (x, y, c) => pele(x, y) && R(x, y, 1, 1, c),
    sym = (x, y, c) => {
      dot(x, y, c);
      dot(55 - x, y, c);
    };
  // pele sem base: manchinhas
  if (!fm.base)
    fm.blot.forEach(([u, v], k) => {
      const [x, y] = a7Q(u, v);
      dot(x, y, k % 2 ? a7Mix(sk, "#c0405a", 0.45) : S0[1]);
    });
  // 18.0: o contorno não é desenhado no rosto (virava riscos); ele continua valendo na nota
  // sombra que passou do ponto escorre um pixel abaixo do olho
  for (let i = 0; i < 2; i++) {
    const v = fm.bl[i];
    if (fm.ec && v != null && v > 0.95) for (let x = 18; x <= 24; x++) x % 2 && dot(i ? 55 - x : x, 29, a7Mix(fm.ec, "#4a3030", 0.4));
  }
  // delineado gatinho: segue o ângulo que ela traçou, saindo do canto de fora do olho
  for (let i = 0; i < 2; i++) {
    if (fm.ln[i] == null) continue;
    const a = A7LN[i][2] + fm.ln[i],
      sx = i ? 55 - 16 : 16,
      sy = 24;
    for (let q = 1; q <= 3; q++) R(Math.round(sx + Math.cos(a) * q), Math.round(sy + Math.sin(a) * q), 1, 1, A7INK);
    for (let x = 17; x <= 25; x++) R(i ? 55 - x : x, 23, 1, 1, A7INK);
  }
  // cílios postiços: três tufos acima do olho, deslocados para onde ela colou
  for (let i = 0; i < 2; i++) {
    if (fm.ls[i] == null) continue;
    const dx = Math.round(fm.ls[i] / A7Q.k),
      d = i ? -1 : 1;
    [17, 20, 23].forEach((x0, k) => {
      const x = (i ? 55 - x0 : x0) + dx;
      R(x, 22, 1, 1, A7INK);
      k != 1 && R(x - d, 21, 1, 1, A7INK);
    });
  }
  // brilho, strass e pintura: um pixel de luz em cada ponto acertado
  fm.gl.forEach(([u, v, q, mk], k) => {
    const [x, y] = a7Q(u, v),
      tw = Math.sin(t * 6 + k * 1.7) > 0;
    if (mk == 3) {
      R(x, y, 1, 1, q >= 0.45 ? "#ff2bd6" : "#a06080");
      R(x + 1, y, 1, 1, "#ffd24a");
    } else if (mk == 2) R(x, y, 1, 1, tw ? "#ffffff" : "#3a9aff");
    else {
      R(x, y, 1, 1, tw ? "#ffd24a" : "#ffffff");
      tw && R(x + 1, y + 1, 1, 1, "#ffffff");
    }
  });
  // fundo: a cor do canto do retrato preenche a tela, para o retrato não parecer um quadro solto
  const bg = px[0] + "," + px[1] + "," + px[2];
  X.fillStyle = "rgb(" + bg + ")";
  X.fillRect(0, 0, W, H);
  X.imageSmoothingEnabled = false;
  X.drawImage(low, ox, oy, N * p, N * p);
}
const a7FaceUrl = (fm) => {
  const c = a7Px(192, 192);
  a7FacePaint(c.getContext("2d"), 192, 192, fm, 0);
  return c.toDataURL();
};
// cf: {full, ttl, th, o (rosto), cw, marca, alive}. done(p, r) com r = {o:{cw,et,ec,lc,mk,bl}, notas, why}
function a7MkRun(cf, done) {
  const src = cf.o || (a7Me() && a7Me().o) || {},
    th = cf.th || "Camp",
    T = a7Th(th),
    ms = a7Sk("mak"),
    dif = (typeof S != "undefined" && S && S.dif) || 0,
    full = !!cf.full,
    fm = Object.assign(a7Fm(src), { zoom: 1 }),
    ex = {},
    pk = {};
  const STEPS = full
    ? [
        ["💡", "Conceito"],
        ["🧴", "Base"],
        ["👁️", "Olhos"],
        ["🗿", "Contorno"],
        ["✒️", "Delineado"],
        ["🪶", "Cílios"],
        ["💋", "Acabamento"],
      ]
    : [
        ["🧴", "Base"],
        ["👁️", "Olhos"],
        ["✒️", "Delineado"],
        ["🪶", "Cílios"],
      ];
  const EY = typeof EYC != "undefined" ? EYC : ["#b07a8c"],
    LP = typeof LIP != "undefined" ? LIP : ["#c9686b"];
  const mood = full ? a7U(T.ec || []).slice(0, 3).map((i) => EY[i]).concat(a7U(T.lc || []).slice(0, 2).map((i) => LP[i])) : [];
  let con = cf.cw != null ? A7CON.find((c) => c.cw == cf.cw) : null;
  if (!full && !con) con = A7CON[1];
  Object.defineProperty(fm, "con", { get: () => con }); // o retrato da make mostra o conceito escolhido
  const b = a7Bench({ ic: cf.marca ? "🧴" : "💄", ttl: cf.ttl || "Make de conceito", th, steps: STEPS, cash: null, face: 1, mood, alive: cf.alive, top: cf.top, bg: (X, W, H) => a7FacePaint(X, W, H, fm, b ? b.t : 0) });
  const out = () => ({ cw: con ? con.cw : 1, et: pk.mk == 1 ? 4 : con ? con.et : 1, ec: pk.ec != null ? pk.ec : 1, lc: pk.lc != null ? pk.lc : 3, mk: pk.mk || 0, bl: con && con.cw == 3 ? 2 : con && con.cw == 0 ? 0 : 1 });
  if (!b) {
    setTimeout(() => done(50, { o: out(), notas: {}, why: [] }), 30);
    return null;
  }
  const KF = () => (0.88 + 0.3 * ms) * (1 - 0.07 * dif) * (con.d == 1 ? 1.15 : con.d == 3 ? 0.85 : 1);
  const G = () => fm._g || { sc: 4, ox: 0, oy: 0 },
    gp = (x, y) => {
      const g = G();
      return [g.ox + x * g.sc, g.oy + y * g.sc];
    };
  let si = 0;
  const next = (fn) => {
    b.step(si++);
    fn();
  };
  const chips = () => {
    const L = [];
    if (con) L.push(`<span>${con.ic} ${a7E(cf.marca ? con.m : con.n)}</span>`);
    if (pk.ec != null) L.push(`<span><i style="background:${EY[pk.ec]}"></i>${A7EYN[pk.ec]}</span>`);
    if (pk.lc != null) L.push(`<span><i style="background:${LP[pk.lc]}"></i>${A7LPN[pk.lc]}</span>`);
    b.chipsSet(L);
  };
  const stCon = () => {
    const pref = a7L(th, "cw"),
      a = A7CON.filter((c) => pref.includes(c.cw)).slice(0, 2),
      L = a.concat(a7Sh(A7CON.filter((c) => !a.includes(c))).slice(0, 4 - a.length));
    const thumb = (c) => {
      const f = Object.assign({}, fm, { base: fm.sk, ec: EY[c.ec[0]], bl: [0.62, 0.62], ln: c.d >= 2 ? [0, 0] : [null, null], ls: c.cw == 0 ? [null, null] : [0, 0], lc: LP[c.lc[0]], gl: [], ct: c.d >= 2 ? Array.from({ length: 12 }, (_, k) => [k / 11, 0]) : null });
      return a7FaceUrl(f);
    };
    b.choice({
      opts: a7Sh(L),
      ok: cf.marca ? "🧴 Lançar esta linha" : "💡 Este é o conceito",
      T: 13,
      cls: "a7-con",
      card: (c) => ({ tw: `<img class=a7-fth src="${thumb(c)}" alt="">`, nm: c.ic + " " + (cf.marca ? c.m : c.n), meta: `<span title="dificuldade">${a7Dots(c.d)}</span><span class=a7-pal>${c.ec.map((i) => `<i style="background:${EY[i]}"></i>`).join("")}${c.lc.slice(0, 2).map((i) => `<i style="background:${LP[i]}"></i>`).join("")}</span><span class=a7-tr>${a7E(c.tr)}</span>` }),
      pick: (c) => {
        con = c;
        chips();
        next(stBase);
      },
    });
  };
  const stBase = () => {
    const mm = a7Match({ ts: fm.ts, tu: fm.tu, sk: fm.sk, Tp: 11, kf: KF(), tol: 0.03 * KF(), live: (h) => (fm.base = h), onSet: (h) => (fm.base = h) });
    b.mini(mm, (q) => {
      ex.base = q;
      next(stEyeC);
    }, []);
  };
  const stEyeC = () => {
    if (!full) {
      pk.ec = con.ec[0];
      fm.ec = EY[pk.ec];
      chips();
      return stEye();
    }
    const L = a7U(con.ec.slice(0, 2).concat(a7U(T.ec || []).slice(0, 2)));
    for (const i of a7Sh(EY.map((_, i) => i))) {
      if (L.length >= 6) break;
      if (!L.includes(i)) L.push(i);
    }
    b.choice({
      opts: a7Sh(L.slice(0, 6)),
      ok: "👁️ Esta sombra",
      T: 11,
      cls: "s2",
      card: (i) => ({ tw: `<span class=a7-dot style="background:${EY[i]}"></span>`, nm: A7EYN[i], meta: (T.ec || []).includes(i) ? `<span class=at-ref title="na paleta do tema">◆</span>` : "" }),
      prev: (i) => {
        fm.ec = EY[i];
        fm.bl = [0.62, 0.62];
      },
      pick: (i) => {
        pk.ec = i;
        fm.ec = EY[i];
        fm.bl = [null, null];
        chips();
        stEye();
      },
    });
  };
  const stEye = () => {
    b.step(full ? 2 : 1);
    fm.bl = [null, null];
    const mm = a7Hold({ n: 2, rate: 0.5 + (con.d - 1) * 0.06, w: 0.16 * KF(), Tp: 5.5, live: (i, v) => (fm.bl[i] = v), onSet: (i, v) => (fm.bl[i] = v), ok: "ESFUMADO NO PONTO!", lo: "Marcado demais", hi: "Borrou!" });
    mm.hint = `<b>👁️ Sombra</b><p>Segure e solte na faixa verde.</p>`;
    b.mini(mm, (q, m2) => {
      ex.olho = q;
      pk.oHi = m2.res.filter((r) => r.hi).length - m2.res.filter((r) => r.lo).length;
      next(full ? stCt : stLn);
    }, [["e", "🖌️", "esfumar (segure)"]]);
  };
  // 17.8: contorno = ligar os pontos — clique em cada ponto quando o anel encostar (o outro lado espelha)
  const A7TR = {
    mac: { n: "Maçã do rosto", pts: [[21.4, 30.6], [23.6, 33.4], [26.6, 35.4]] },
    nar: { n: "Nariz", pts: [[29.6, 26.4], [29.3, 30.4], [29.9, 34.4]] },
    man: { n: "Mandíbula", pts: [[23.2, 37], [25.6, 40.2], [29, 41.8]] },
  };
  const SW = () => a7C(0.35 + 0.22 * (con ? con.d : 1) - 0.3 * ms + 0.08 * dif, 0.15, 1.1);
  const stCt = () => {
    fm.cts = [];
    fm.sw = SW() * 0.8;
    const L = [A7TR.mac].concat(con.d >= 2 ? [A7TR.nar] : []).concat(con.d >= 3 ? [A7TR.man] : []);
    const mm = a7Liga({
      S: L,
      T: a7C(1.25 * KF(), 0.8, 1.7),
      r: 1.3 * a7C(KF(), 0.7, 1.3),
      P: gp,
      inv: (x, y) => {
        const g = G();
        return [(x - g.ox) / g.sc, (y - g.oy) / g.sc];
      },
      sc: () => G().sc,
      live: (l) => (fm.cts = l),
      ok: "CONTORNO ESCULPIDO!",
      bad: "Contorno torto…",
    });
    mm.hint = `<b>🖌️ Contorno</b><p>Clique no ponto quando o anel encostar nele.</p><span class=a7-anel aria-hidden=true><i></i><b>1</b></span><div class=a7-trn>${L.map((t2) => `<span>${t2.n}</span>`).join("<em>›</em>")}</div>`;
    mm.keys = `<kbd>clique</kbd> no ponto · ou <kbd>E</kbd> no tempo`;
    b.mini(mm, (q) => {
      ex.cont = q;
      next(stLn);
    }, []);
  };
  const stLn = () => {
    fm.sw = SW();
    const tg = A7LN.map(([x, y, a]) => [x + Math.cos(a) * 5, y - 1.5 + Math.sin(a) * 5]),
      w = 2.1 + 0.45 * con.d,
      ph = Math.random() * 6;
    const mm = a7Tap({
      tg,
      Tp: 5,
      r: 1 * KF(),
      mr: 0.8,
      pos: (t, i) => {
        const [x, y, a] = A7LN[i],
          e = 0.95 * Math.sin(t * w + ph + i);
        return [x + Math.cos(a + e) * 5, y - 1.5 + Math.sin(a + e) * 5];
      },
      map: () => ({ P: gp, s: G().sc }),
      line: (X, Gm, x, y, i) => {
        const [x0, y0] = A7LN[i],
          [p0x, p0y] = gp(x0, y0 - 1.5),
          [p1x, p1y] = gp(x, y);
        const u = G().sc / 1.5,
          n = Math.max(1, Math.round(Math.hypot(p1x - p0x, p1y - p0y) / u));
        X.fillStyle = "#14060e";
        for (let k = 0; k <= n; k++) X.fillRect(Math.round((p0x + ((p1x - p0x) * k) / n) / u) * u, Math.round((p0y + ((p1y - p0y) * k) / n) / u) * u, u, u * (k < n / 2 ? 2 : 1));
      },
      onHit: (i, x, y) => {
        const [x0, y0, a] = A7LN[i];
        let e = Math.atan2(y - (y0 - 1.5), x - x0) - a;
        e = Math.atan2(Math.sin(e), Math.cos(e));
        fm.ln[i] = e;
      },
      ok: "TRAÇO PERFEITO!",
      bad: "Delineado torto!",
      okAll: "GATINHO PERFEITO!",
      badAll: "Delineado tremido…",
    });
    mm.hint = `<b>✒️ Delineado</b><p>Aperte quando a pontinha passar no ponto dourado.</p>`;
    b.mini(mm, (q) => {
      ex.deli = q;
      next(stLs);
    }, [["e", "✒️", "traçar"]]);
  };
  const stLs = () => {
    fm.sw = SW() * 0.8;
    const sl = A7EYE.map((x) => ({ x: (x - 14) / 36, r: 0, s: 0 }));
    const mm = a7Drop({
      slots: sl,
      rot: 0,
      spd: 0.5 + 0.1 * con.d,
      tol: 0.065 * KF(),
      Tp: 4.5,
      map: () => ({ P: (x) => gp(14 + x * 36, 22.5), sc: G().sc }),
      piece: (X, px, py, r, mode, s, Gm) => {
        const u = Gm.sc / 1.5,
          x0 = Math.round(px - 8 * u),
          y0 = Math.round(py - 2 * u);
        if (mode == "ghost" || mode == "target") {
          // moldura tracejada em blocos
          X.fillStyle = mode == "target" ? "#ffd24a" : "#fff6dc66";
          for (let k = 0; k < 17; k += 2) {
            X.fillRect(x0 + (k - 0.5) * u, y0 - u, u, u);
            X.fillRect(x0 + (k - 0.5) * u, y0 + 6 * u, u, u);
          }
          return;
        }
        if (mode == "set" || mode == "bad") return; // o rosto já desenha os cílios colados
        const px1 = (q, w, dy, c) => ((X.fillStyle = c), X.fillRect(x0 + q * u, y0 + dy * u, w * u, u));
        [["#ffffff", 1], ["#14060e", 0]].forEach(([c, o]) => {
          for (let dx = -o; dx <= o; dx++)
            for (let dy = -o; dy <= o; dy++) {
              px1(1 + dx, 14, 4 + dy, c);
              px1(dx, 16, 5 + dy, c);
              for (let k = 0; k < 6; k++) for (let e = 0; e < 3 + (k % 2); e++) px1(k * 3 + dx, 1, 3 - e + dy, c);
            }
        });
      },
      onDrop: (i, x) => (fm.ls[i] = (x - sl[i].x) * 36),
      ok: "COLADO NO LUGAR!",
      bad: "Cílio torto!",
      okAll: "CÍLIOS PERFEITOS!",
      badAll: "Cílios desalinhados…",
    });
    mm.hint = `<b>🪶 Cílios</b><p>Solte quando o cílio estiver em cima da moldura.</p>`;
    b.mini(mm, (q) => {
      ex.cil = q;
      if (full) next(stLip);
      else end();
    }, [["e", "🪶", "colar o cílio"]]);
  };
  const stLip = () => {
    const L = a7U(con.lc.slice(0, 2).concat(a7U(T.lc || []).slice(0, 2)));
    for (const i of a7Sh(LP.map((_, i) => i))) {
      if (L.length >= 6) break;
      if (!L.includes(i)) L.push(i);
    }
    b.choice({
      opts: a7Sh(L.slice(0, 6)),
      ok: "💋 Este batom",
      T: 10,
      cls: "s2",
      card: (i) => ({ tw: `<span class=a7-dot style="background:${LP[i]}"></span>`, nm: A7LPN[i], meta: (T.lc || []).includes(i) ? `<span class=at-ref title="na paleta do tema">◆</span>` : "" }),
      prev: (i) => (fm.lc = LP[i]),
      pick: (i) => {
        pk.lc = i;
        fm.lc = LP[i];
        chips();
        stDet();
      },
    });
  };
  const stDet = () => {
    b.choice({
      opts: A7MKD,
      ok: "✨ Finalizar",
      T: 10,
      cls: "a7-det",
      card: (d) => ({ tw: `<span class=a7-ico aria-hidden=true>${d.ic}</span>`, nm: d.n, meta: d.mk ? `<span title="dificuldade">${a7Dots(d.mk)}</span>` : `<span>make limpa</span>` }),
      pick: (d) => {
        pk.mk = d.mk;
        if (!d.mk) return end();
        fm.sw = SW();
        const pts = { 1: [[21, 33], [43, 33], [32, 17]], 2: [[24, 29.5], [40, 29.5], [32, 21]], 3: [[20, 36], [44, 36]] }[d.mk];
        const mm = a7Tap({
          tg: pts,
          Tp: 5,
          r: d.r * KF(),
          mr: 1.2,
          pos: a7Orbit(pts, 6, 2.2 - 0.25 * d.mk, 32, 30),
          map: () => ({ P: gp, s: G().sc }),
          onHit: (i, x, y, q) => fm.gl.push([x, y, q, d.mk]),
          ok: "BRILHO NO PONTO!",
          bad: "Espalhou!",
          okAll: "ACABAMENTO DE CAPA!",
          badAll: "Brilho sem direção…",
        });
        b.mini(mm, (q) => {
          ex.bri = q;
          end();
        }, [["e", d.ic, "aplicar"]]);
      },
    });
  };
  const end = () => {
    fm.sw = 0;
    b.step(STEPS.length);
    const W8 = full ? { base: 0.2, olho: 0.2, cont: 0.2, deli: 0.15, cil: 0.15, bri: pk.mk ? 0.1 : 0 } : { base: 0.3, olho: 0.3, deli: 0.2, cil: 0.2 },
      wt = Object.values(W8).reduce((a, x) => a + x, 0),
      tec = Object.keys(W8).reduce((a, k) => a + W8[k] * (ex[k] || 0), 0) / wt,
      o = out();
    let p, notas, why;
    if (full) {
      const pref = a7L(th, "cw"),
        ci = pref.indexOf(con.cw),
        mkd = A7MKD[pk.mk || 0],
        mkT = (A7MKTH[th] || [1, 2]).includes(pk.mk || 0),
        q0 = (a7Me() && a7Me().o) || {},
        harm = 0.5 * (con.ec.includes(pk.ec) ? 1 : 0.35) + 0.5 * (con.lc.includes(pk.lc) ? 1 : 0.35),
        tema = 0.4 * (ci == 0 ? 1 : ci > 0 ? 0.85 : 0.35) + 0.25 * ((T.ec || []).includes(pk.ec) ? 1 : 0.4) + 0.25 * ((T.lc || []).includes(pk.lc) ? 1 : 0.4) + 0.1 * (mkT ? 1 : 0.3),
        cria = a7C(0.6 * ((con.d - 1) / 2) + 0.4 * mkd.c, 0, 1),
        orig = a7C(0.35 * (con.cw != (q0.cw | 0) ? 1 : 0) + 0.25 * (pk.ec != (q0.ec | 0) ? 1 : 0) + 0.2 * (pk.lc != (q0.lc | 0) ? 1 : 0) + 0.2 * mkd.c, 0, 1);
      p = Math.round(100 * a7C(0.45 * tec + 0.18 * tema + 0.15 * harm + 0.12 * cria * (0.4 + 0.6 * tec) + 0.1 * orig, 0, 1));
      notas = { cria, tec, harm, orig, tema };
      const Wh = [];
      const lowK = Object.keys(W8).filter((k) => W8[k] && ex[k] < 0.5).sort((a, z) => ex[a] - ex[z])[0];
      if (tec >= 0.8) Wh.push([(tec - 0.55) * 2, "🖌️ Técnica impecável: pele, olhos e traço no ponto"]);
      if (lowK) Wh.push([-(0.6 - ex[lowK]) * 2 - 0.1, { base: "🧴 Base de outro tom: o pescoço denunciou", olho: pk.oHi > 0 ? "👁️ Sombra borrada, sem acabamento" : "👁️ Sombra marcada, faltou esfumar", cont: "🗿 Contorno tremido", deli: "✒️ Delineado torto", cil: "🪶 Cílios fora do lugar", bri: "✨ Brilho espalhado sem direção" }[lowK]]);
      if (tema >= 0.8) Wh.push([(tema - 0.55) * 1.5, `🎯 A make conversa com o tema ${th}`]);
      else if (tema < 0.55) Wh.push([-(0.7 - tema) * 1.5, `🎯 Conceito e cores longe do tema ${th}`]);
      if (harm >= 0.99) Wh.push([0.3, "🎨 Paleta harmoniosa com o conceito"]);
      else if (harm < 0.5) Wh.push([-0.45, "🎨 Sombra e batom brigando com o conceito"]);
      if (cria >= 0.6 && tec >= 0.65) Wh.push([0.5, "💡 Conceito ousado e bem executado"]);
      else if (cria >= 0.6 && tec < 0.5) Wh.push([-0.55, "💡 Conceito difícil demais para a mão de hoje"]);
      if (orig >= 0.75) Wh.push([0.35, "✨ Original: nada parecido com o que ela costuma usar"]);
      why = a7Why(Wh, p);
    } else {
      p = Math.round(100 * tec);
      notas = { tec };
      why = [];
    }
    const r = { o, notas, why: why.map((x) => x[1]), p };
    if (!full) {
      b.work.className = "at-work res";
      b.work.innerHTML = `<div class="at-ficha a7-ficha"><small>Maquiagem</small><h3>${p >= 75 ? "Make de capa!" : p >= 50 ? "Make honesta" : "Borrou…"}</h3>${`<div class=at-row style="--w:${p}%;--d:0s"><span>🖌️ Técnica</span><i><u></u></i><b>${p}</b></div>`}</div><div class=at-ft><span class=at-fb></span></div>`;
      b.lock = 1.6;
      b.after = () => {
        a7Close(1);
        done(p, r);
      };
      return;
    }
    const row = (ic, n, val, k) => `<div class=at-row style="--w:${Math.round(val * 100)}%;--d:${k * 0.25}s"><span>${ic} ${n}</span><i><u></u></i><b>${Math.round(val * 100)}</b></div>`;
    b.work.className = "at-work res";
    b.work.innerHTML = `<div class="at-ficha a7-ficha"><small>${cf.marca ? "Lançamento · " + a7E(con.m) : "Make · " + a7E(con.n)}</small><h3>${p >= 80 ? "Make de capa de revista" : p >= 60 ? "Make que segura o palco" : p >= 40 ? "Make com tropeços" : "Make borrada"}</h3>
${row("💡", "Criatividade", notas.cria, 0)}${row("🖌️", "Técnica", notas.tec, 1)}${row("🎨", "Harmonia", notas.harm, 2)}${row("✨", "Originalidade", notas.orig, 3)}${row("🎯", "Tema", notas.tema, 4)}
<ul class=a7-why>${why.map(([s, t]) => `<li class=${s > 0 ? "y" : "n"}>${a7E(t)}</li>`).join("")}</ul></div><div class=at-ft><span class=at-fb aria-live=polite></span><button type=button tabindex=-1 class="btn big at-ok">💄 Pronta pro palco</button></div>`;
    b.tbar.parentNode.classList.add("hide");
    a7S(p >= 55 ? "win" : "miss");
    let rt = 0,
      ok = 0;
    const fin = () => {
      if (ok || rt < 1) return;
      ok = 1;
      a7Close(1);
      done(p, r);
    };
    b.work.querySelector(".at-ok").onclick = fin;
    b.onKey = (K) => K == "e" && fin();
    b.onFrame = (dt) => {
      rt += dt;
      if (rt > 9) fin();
    };
  };
  if (full) next(stCon);
  else next(stBase);
  chips();
  return { close: () => a7Close() };
}
// API para outras frentes (MODA, transformação): roda base → olhos → delineado → cílios e devolve
// done(p 0–100, {o:{cw,et,ec,lc,mk,bl}}). opts: {o (rosto de quem recebe a make), th, cw, ttl, alive}
function mk7Face(opts, done) {
  opts = opts || {};
  const face = Object.assign({}, (opts.q && opts.q.o) || {}, opts.o || {}),
    cw = opts.cw != null ? opts.cw : opts.o && opts.o.cw != null ? opts.o.cw | 0 : null;
  return a7MkRun({ full: 0, o: face, th: opts.th, cw: cw != null && A7CON.some((c) => c.cw == cw) ? cw : null, ttl: opts.ttl || (opts.q && opts.q.n ? "Maquiagem · " + opts.q.n : "Maquiagem"), alive: opts.alive, top: 1 }, (p, r) => done && done(p, r));
}
function a7Make(o, cb) {
  const e = a7Ce(),
    th = (e && e.run) || "Camp",
    marca = o.v == "marca",
    me = qE(S.me, { x: 136, y: 134, dir: 2, fixed: 1, tag: 1 }),
    g = { tt: -3, title: "", st: -1, p: 0 };
  const ttl = marca ? "Drag Cosméticos" : "Make de Conceito";
  world({
    kind: "game",
    cine: 1,
    ttl: ttl.toUpperCase(),
    bg: bgSet,
    fx: fxSet,
    ents: [me],
    hint: "",
    onKey: () => 0,
    tap: () => {},
    tick: (W, dt) => {
      if (gTick(g, dt)) return;
      if (g.tt < 0) return;
      if (g.st < 0) {
        g.st = 1;
        a7MkRun({ full: 1, th, marca, ttl, alive: () => WD && WD.g === g }, (p, r) => {
          g.p = p;
          S.mk7 = { ep: S.ep, o: r.o };
          S.mx7 = { k: "make7", p, ep: S.ep, th, notas: Object.fromEntries(Object.entries(r.notas).map(([k, v]) => [k, Math.round(v * 100)])), why: r.why, mk: r.o };
          me.o2 = Object.assign({}, me.o2 || {}, r.o);
          me.sfr = 33;
          g.st = 2;
          g.ot = 1.3;
          if (p >= 75 && typeof gCut == "function") gCut(marca ? "PRODUTO ICÔNICO!" : "MAKE DE CAPA!", "#ffd24a", S.me, 33);
        });
        return;
      }
      if (g.st == 2) {
        g.ot -= dt;
        if (g.ot <= 0 && !g.fd) {
          g.fd = 1;
          me.sfr = 0;
          gFin(g, g.p, cb);
        }
      }
    },
    ui: (X) => gOver(X, g),
  });
  WD.g = g;
}

// ---------- 5. registro, cartões, episódios e ganchos ----------
{
  const reg = (k, f) => {
    const f1 = function (o, cb) {
      o = o || {};
      try {
        if (S && S.qs && typeof INS != "undefined" && INS) {
          (S.gk = S.gk || {})[k] = (S.gk[k] || 0) + 1;
          (S.gkH = S.gkH || []).push([S.ep, k, typeof SYLIP != "undefined" && SYLIP ? "lip" : "prova"]);
        }
      } catch (e) {}
      if (typeof GFX != "undefined") {
        GFX.k = k;
        GFX.o = o;
      }
      return f(o, cb);
    };
    f1._sy = f1._gfx = 1;
    GAMES[k] = f1;
  };
  reg("costura7", a7Costura);
  reg("make7", a7Make);
  try {
    MG4S.costura7 = { ic: "🪡", n: "Ateliê de Criação", cat: "criacao", obj: "Crie a peça do zero: escolha, monte, corte, costure e finalize.", r: ["Molde, tecido e cor: orçamento curto, escolhas com peso.", "Cada etapa da confecção é um desafio diferente.", "Acabamento ousado brilha mais, se for bem aplicado."], k: [["← → ↑ ↓", "escolher · guiar"], ["E", "confirmar · soltar"], ["↑ segure", "pedal da máquina"]], demo: "costura", go: "MÃOS À OBRA!", rk: ["Alta-costura", "Peça usável", "Desmontou"] };
    MG4S.make7 = { ic: "💄", n: "Make de Conceito", cat: "criacao", obj: "Escolha o conceito e execute a make etapa por etapa.", r: ["Base: clique nas amostras e escolha a que some no pescoço.", "Olhos: segure para esfumar e solte no ponto.", "Contorno: clique em cada ponto quando o anel encostar.", "Ela se mexe na cadeira: delineado e cílios pedem mira."], k: [["mouse", "clicar"], ["← → ↑ ↓", "escolher · mover"], ["E", "aplicar · segure para esfumar"]], demo: "pincel", go: "PINCEL NA MÃO!", rk: ["Make de capa", "Make honesta", "Borrou tudo"] };
    MG4SV["costura7:lixo"] = { n: "Lixo de Luxo", obj: "Transforme sucata num look de verdade: monte, corte, costure e finalize." };
    MG4SV["costura7:ball"] = { n: "Ateliê do Baile", obj: "Escolha a categoria do Baile e crie esse look do zero." };
    MG4SV["make7:marca"] = { n: "Drag Cosméticos", obj: "Crie a linha de make da sua marca e mostre na própria cara." };
  } catch (e) {}
  try {
    SKMAP.costura7 = ["cos", "corte, máquina e prova ficam com mais folga"];
    SKMAP.make7 = ["mak", "as áreas certas ficam maiores"];
  } catch (e) {}
  try {
    SYFAM.costura7 = "moda";
    SYFAM.make7 = "moda";
  } catch (e) {}
  // as vagas genéricas de maxi passam a sortear os jogos novos (o pincel e a bancada antigos ficam para as minis)
  try {
    delete MG4MX.atelie;
    delete MG4MX.make;
    MG4MX.costura7 = [
      ["costura7", { v: "ball" }],
      ["costura7", { v: "lixo" }],
    ];
    MG4MX.make7 = [["make7", {}]];
  } catch (e) {}
  // episódios: Lixo de Luxo e Baile costuram de verdade. Lance sua Marca e Cozinha da Diva são da frente
  // HUMOR (marca7/cozinha7). Todas as vagas de EPN já têm dono: a make ganha um episódio próprio no fim da
  // lista (índices antigos de S.epi continuam valendo). Para tirar, basta apagar o bloco "Capa de Revista".
  try {
    MAXIK[0] = ["costura7", { v: "lixo" }];
    MAXIK[4] = ["costura7", { v: "ball" }];
  } catch (e) {}
  try {
    if (!EPN.some((x) => x.t == "Capa de Revista")) {
      const ep = { t: "Capa de Revista", tag: "Close Sem Filtro", d: "Criem a make de conceito da capa da revista Brilho e encarem o close sem filtro.", w: { cos: 0.45, pas: 0.3, atu: 0.25 }, rw: { pas: 0.4, cos: 0.35, atu: 0.25 }, run: "Divas", mi: { n: "Paparazzi", d: "Vire para a câmera certa antes do flash.", o: ["pas", "atu", "hum"] }, mk: ["papa", { n: 10 }], xk: ["make7", {}] };
      ep._sy0 = { mk: ep.mk, xk: ep.xk, mi: ep.mi };
      EPN.push(ep);
      if (typeof EPOOL != "undefined" && !EPOOL.includes(ep)) EPOOL.push(ep);
    }
  } catch (e) {}
  try {
    SYCAT.x = SYCAT.x.filter((c) => !(c.k[0] == "atelie" && ["lixo", "ball"].includes(c.k[1] && c.k[1].v)));
    [["costura7", { v: "lixo" }], ["costura7", { v: "ball" }], ["make7", {}]].forEach((k) => SYCAT.x.push({ k }));
  } catch (e) {}
  // textos do painel ("Como jogar") e sem botões de toque do palco (a bancada tem os próprios)
  {
    const gh0 = GH;
    GH = function (k, o) {
      if (k == "costura7") return "Crie a peça do zero: molde, tecido e cor com orçamento; depois encaixe, corte, costure na máquina, ajuste no corpo e finalize. Escolhas e execução decidem a nota.";
      if (k == "make7") return "Escolha o conceito e execute: base no tom da pele, sombra esfumada no ponto, contorno, delineado, cílios e acabamento.";
      return gh0.apply(this, arguments);
    };
  }
  // a peça criada é o look da passarela (no Baile, só na categoria que ela costurou).
  // O show6 adia o look() atrás da cena da Madame, então o gancho fica dentro dele: genLooks (antes de o
  // Ateliê pôr o Curinga) esconde a peça nas outras categorias; atlOpen devolve e já veste a peça.
  {
    const own = (a) => a && a.force && a.ep == S.ep && !a.used;
    const gl7 = genLooks;
    genLooks = function (th) {
      try {
        const a = S.atLook;
        if (own(a) && a.th && th != a.th) {
          A7.hid = a;
          S.atLook = null;
        }
      } catch (e) {}
      return gl7.apply(this, arguments);
    };
    const ao7 = atlOpen;
    atlOpen = function (c) {
      if (A7.hid) {
        S.atLook = A7.hid;
        A7.hid = null;
      }
      const r = ao7.apply(this, arguments);
      try {
        const a = S.atLook;
        if (c && c.mode == "look" && own(a) && (!a.th || a.th == S.lth) && S.l4) {
          const k = S.l4.findIndex((l) => String(l[0]).startsWith("✂️"));
          if (k >= 0)
            setTimeout(() => {
              if (typeof ATL == "undefined" || ATL !== c || a.used) return;
              try {
                document.removeEventListener("keydown", atlKey);
              } catch (e) {}
              ATL = null;
              if (c.pick) c.pick(k);
              else lkp(k);
            }, 0);
        }
      } catch (e) {
        console.error("[atelie7] look", e);
      }
      return r;
    };
    // a make do desafio vai junto com o look escolhido
    const lk7 = lkp;
    lkp = function (k) {
      try {
        const m = S.mk7;
        if (m && m.ep == S.ep && S.l4 && S.l4[k]) S.l4[k][1] = Object.assign({}, S.l4[k][1], m.o);
      } catch (e) {}
      return lk7.apply(this, arguments);
    };
  }
}
