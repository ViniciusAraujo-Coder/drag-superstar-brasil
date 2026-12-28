// Drag Superstar Brasil 4.3 · musica7.js
// Frente MÚSICA, DANÇA E GRUPO (seções 15.6 e 15.8 do pedido).
//   1. Utilidades: S.mx7 do episódio, tela de preparação (escolhas antes da execução), "por que a nota".
//   2. GAMES.canto7: número vocal. Prepara (estilo, interpretação, agudo) → executa (ritmo, altura,
//      fôlego, presença, agudo, ad-libs). Girl Group, Show de Talentos e a parte cantada do Musical.
//   3. GAMES.coreo7: coreografia. Monta a rotina (blocos de 8 tempos ★/★★/★★★, formação, destaque)
//      → executa (memória, tempo, precisão; o time acompanha). Musical, Escola de Samba e Final.
//   4. teamsScr: formação dos grupos com funções, destaques, química e consequências (S.mx7.tm).
//   5. Auditoria dos minis: pose (intensidade), papa (fofoca e sequência), memo (espelho), salto (faixas).
//   6. Ligações: episódios, MG4S/MG4MX/MG4FIN, SKMAP, GH, demos do cartão.
// Contrato: done(p) com p de 0 a 100. Detalhes da nota ficam em S.mx7 (ver RELATORIO.md da frente).

// ---------- 1. utilidades ----------
const MX7 = { p: null, tm: null };
function mx7St() {
  if (!S.mx7 || S.mx7.ep !== S.ep) S.mx7 = { ep: S.ep };
  return S.mx7;
}
const mx7Cl = (v, a, b) => Math.max(a, Math.min(b, v));
const mx7Nm = (i) => (i == S.me ? "você" : Q[i] ? Q[i].n.split(" ")[0] : "?");
// itens [texto, impacto] → os n de maior impacto, com sinal
function mx7Why(L, n) {
  return L.filter((x) => x && x[0])
    .sort((a, b) => Math.abs(b[1]) - Math.abs(a[1]))
    .slice(0, n || 3)
    .map((x) => [x[0], x[1] >= 0 ? 1 : 0]);
}
const mx7Held = () => !!(KEY.e || KEY[" "] || KEY.enter || KEY.mx7h);
function mx7Mates() {
  return S.tm ? S.qs.filter((i) => i != S.me && S.tm[i] == S.tm[S.me]) : [];
}
function mx7TmNow() {
  return S.mx7tm && S.mx7tm.ep === S.ep ? S.mx7tm : null;
}
function mx7Role() {
  const m = mx7TmNow();
  return m && m.roles ? m.roles[S.me] : null;
}

// tela de preparação: um passo por vez, 3 cartões, ← → e E
function mx7Prep(g, steps, strip, done) {
  mx7PrepKill();
  const gEl = document.getElementById("game");
  if (!gEl) {
    const ch = {};
    steps.forEach((s) => (ch[s.k] = s.ops[s.def != null ? s.def : 0]));
    return done(ch);
  }
  const el = document.createElement("div");
  el.className = "mx7p";
  gEl.appendChild(el);
  const P7 = { el, g, si: 0, hi: steps[0].def != null ? steps[0].def : 1, ch: {}, t0: performance.now() };
  MX7.p = P7;
  const draw = () => {
    const s = steps[P7.si];
    P7.hi = mx7Cl(P7.hi, 0, s.ops.length - 1);
    el.innerHTML = `<div class=mx7p-card role=dialog aria-label="${s.t}"><div class=mx7p-hd><span class=mx7p-n>${P7.si + 1}/${steps.length}</span><b><span aria-hidden=true>${s.ic}</span> ${s.t}</b></div>${strip ? `<div class=mx7p-strip>${strip(P7.ch, P7.si)}</div>` : ""}<div class=mx7p-ops>${s.ops
      .map(
        (o, i) =>
          `<button type=button class="mx7o${i == P7.hi ? " on" : ""}" data-i=${i}><span class=mx7o-ic aria-hidden=true>${o.ic}</span><b>${o.n}</b>${o.lv ? `<span class=mx7o-lv>${"★".repeat(o.lv)}${"☆".repeat(3 - o.lv)}</span>` : ""}<small>${o.d}</small></button>`,
      )
      .join("")}</div></div>`;
    el.querySelectorAll(".mx7o").forEach((b) => {
      b.onclick = (e) => {
        e.stopPropagation();
        pick(+b.dataset.i);
      };
    });
    mx7Place(el);
  };
  const pick = (i) => {
    if (performance.now() - P7.t0 < 280) return;
    const s = steps[P7.si];
    P7.ch[s.k] = s.ops[i];
    typeof snd == "function" && snd("hit");
    P7.si++;
    P7.t0 = performance.now();
    if (P7.si >= steps.length) {
      mx7PrepKill();
      done(P7.ch);
    } else {
      P7.hi = steps[P7.si].def != null ? steps[P7.si].def : 1;
      draw();
    }
  };
  P7.key = (k) => {
    const n = steps[P7.si].ops.length;
    if (k == "arrowleft" || k == "a" || k == "arrowup" || k == "w") P7.hi = (P7.hi + n - 1) % n;
    else if (k == "arrowright" || k == "d" || k == "arrowdown" || k == "s") P7.hi = (P7.hi + 1) % n;
    else if (k == "e" || k == " " || k == "enter") {
      pick(P7.hi);
      return 1;
    } else return 0;
    draw();
    return 1;
  };
  draw();
  const watch = () => {
    if (MX7.p !== P7) return;
    if (!WD || WD.g !== g) return mx7PrepKill();
    requestAnimationFrame(watch);
  };
  requestAnimationFrame(watch);
}
function mx7PrepKill() {
  if (MX7.p && MX7.p.el) MX7.p.el.remove();
  MX7.p = null;
}
function mx7Place(el) {
  try {
    const gs = getComputedStyle(document.getElementById("game"));
    el.style.top = (parseFloat(gs.getPropertyValue("--hudh")) || 44) + "px";
    el.style.bottom = (parseFloat(gs.getPropertyValue("--barh")) || 0) + "px";
  } catch (e) {}
}
window.addEventListener("resize", () => MX7.p && mx7Place(MX7.p.el));
// teclas da preparação (antes do teclado do palco)
window.addEventListener(
  "keydown",
  (e) => {
    if (!MX7.p) return;
    const k = (e.key || "").toLowerCase();
    if (k == "escape") return;
    if (e.repeat) return e.preventDefault();
    if (MX7.p.key(k)) {
      e.preventDefault();
      e.stopImmediatePropagation();
    }
  },
  true,
);

// "por que a nota": 2 ou 3 itens no cartão de resultado (g.why = [[texto, bom?]])
{
  const gr0 = gfxResult;
  gfxResult = function (X, g, v) {
    if (g.mx7 && g.why && g.why.length) g._m4rec = null; // o espaço do recorde vira a explicação
    const r = gr0.apply(this, arguments);
    try {
      if (g.mx7 && g.why && g.why.length && g.endT >= 1.5 && !(g.cbd && g.endT > (g.endD || 4.4))) {
        if (g._rx && g._rx.length) g._rx = [];
        const W = v.cw,
          H = v.b - v.t,
          pw = Math.min(W * 0.9, 780),
          ph = Math.min(H * 0.8, 320),
          px = (W - pw) / 2,
          py = v.mid - ph / 2,
          s = Math.max(2, Math.floor((ph - 110) / 44)),
          rx = px + 18 + 32 * s + 16 + 20,
          n = g.why.length,
          y0 = Math.max(py + 182, py + ph - 34 - (n - 1) * 21),
          D = g.endD || 4.4,
          out = g.endT > D - 0.3 ? Math.max(0, (D - g.endT) / 0.3) : 1;
        X.save();
        X.globalAlpha = Math.min(1, (g.endT - 1.5) * 4) * out;
        X.font = "18px VT323, monospace";
        X.textAlign = "left";
        X.textBaseline = "alphabetic";
        g.why.forEach(([t, ok], i) => {
          const y = y0 + i * 21,
            mx = px + pw - 14 - rx;
          let s2 = (ok ? "✔ " : "✖ ") + t;
          while (s2.length > 8 && X.measureText(s2).width > mx) s2 = s2.slice(0, -2);
          X.lineWidth = 4;
          X.strokeStyle = "#12031c";
          X.strokeText(s2, rx, y);
          X.fillStyle = ok ? "#3ddc97" : "#ff9f43";
          X.fillText(s2, rx, y);
        });
        X.restore();
      }
    } catch (e) {}
    return r;
  };
}
// e no painel do fim da prova
{
  const mr0 = maxRes;
  maxRes = function (p) {
    const r = mr0.apply(this, arguments);
    try {
      // as outras provas trocam S.mx7 inteiro: o resultado do grupo volta para S.mx7.tm
      if (S.mx7tm && S.mx7tm.ep === S.ep && S.mx7 && S.mx7.ep === S.ep && !S.mx7.tm) S.mx7.tm = S.mx7tm;
      const m = S.mx7;
      if (m && m.ep === S.ep && /^(canto7|coreo7)/.test(m.k || "") && m.why && m.why.length && !A.querySelector(".mx7-why")) {
        const ul = document.createElement("ul");
        ul.className = "mx7-why";
        ul.innerHTML = m.why.map(([t, ok]) => `<li class=${ok ? "ok" : "no"}>${ok ? "✔" : "✖"} ${t}</li>`).join("");
        const jc = A.querySelector(".jc");
        if (jc) jc.after(ul);
      }
    } catch (e) {}
    return r;
  };
}

// ---------- 2. CANTO: número vocal ----------
const CT7 = {
  st: [
    { k: "balada", ic: "🎹", n: "Balada", d: "notas longas, pede fôlego" },
    { k: "pop", ic: "🎧", n: "Pop", d: "batida marcada, equilíbrio" },
    { k: "pagode", ic: "🥁", n: "Pagode", d: "rápido e cheio de síncope" },
  ],
  it: [
    { k: "contida", ic: "🤍", n: "Contida", d: "janela maior, vale menos" },
    { k: "emotiva", ic: "💗", n: "Emotiva", d: "no meio do caminho" },
    { k: "explosiva", ic: "🔥", n: "Explosiva", d: "janela menor, vale mais, cansa" },
  ],
  ag: [
    { k: "seguro", ic: "🛟", n: "Final seguro", d: "sem nota alta" },
    { k: "agudo", ic: "⭐", n: "Agudo no clímax", d: "nota alta longa: tudo ou nada" },
    { k: "show", ic: "🌟", n: "Agudo + ad-libs", d: "mais brilho, mais fôlego gasto" },
  ],
  // o estilo que cada desafio pede (encaixe 0–1)
  fit: { girl: { pop: 1, pagode: 0.85, balada: 0.5 }, talento: { balada: 0.9, pop: 0.75, pagode: 0.9 }, musical: { balada: 0.95, pop: 0.8, pagode: 0.6 }, final: { balada: 1, pop: 0.85, pagode: 0.7 } },
  lc: ["#9b6fff", "#2fd4c4", "#ff2bd6"],
  // 9.2: dificuldade. Muda a execução (janela, densidade, obstáculos) e pesa pouco na nota:
  // quem canta bem no Fácil ainda vence quem canta mal no Difícil.
  dif: [
    { k: "facil", ic: "🌱", n: "Fácil", lv: 1, d: "mais tempo para cada nota, sem obstáculos" },
    { k: "normal", ic: "🎙️", n: "Normal", lv: 2, d: "sequências rápidas no meio da música" },
    { k: "dificil", ic: "🔥", n: "Difícil", lv: 3, d: "janela curta, saltos de tom e o ritmo acelera" },
  ],
};
GAMES.canto7 = function (o, cb) {
  o = o || {};
  const v = CT7.fit[o.v] ? o.v : "girl",
    tk = trackPick(),
    beat = 60 / (tk.b || 110),
    skL = skf("lip"),
    skD = skf("dan"),
    skA = skf("atu"),
    role = mx7Role(),
    me = qE(S.me, { x: 160, y: 132, fixed: 1, tag: 1 }),
    mates = o.lip ? [] : mx7Mates().slice(0, 3),
    g = { mx7: 1, tt: -3, title: o.title || "Solta a voz!", ph: "prep", notes: [], lane: 1, B: 1, P: 0.35, combo: 0, best: 0, cr: 0, crT: 0, adOk: 0, adBad: 0, off: 0, brOk: 0, brMiss: 0, hi: null, end: 99, endD: 5.6 };
  const pres = (d) => (g.P = mx7Cl(g.P + (d > 0 ? d * g.pm : d), 0, 1));
  const build = () => {
    const st = g.ch.st.k,
      it = g.ch.it.k,
      ag = g.ch.ag.k,
      b = beat,
      T = o.short ? 14 : o.t || 26;
    const dk = (g.ch.dif && g.ch.dif.k) || "normal",
      fac = dk == "facil",
      dif = dk == "dificil";
    g.dk = dk;
    g.W = Math.max(0.07, (0.105 + 0.06 * skL) * (it == "contida" ? 1.25 : it == "explosiva" ? 0.8 : 1) * (fac ? 1.35 : dif ? 0.82 : 1));
    g.mult = (it == "contida" ? 0.9 : it == "explosiva" ? 1.15 : 1) * (fac ? 0.93 : dif ? 1.06 : 1);
    g.pm = (1 + 0.3 * skA) * (it == "explosiva" ? 1.25 : 1) * (role == "voz" ? 1.15 : role == "apoio" ? 0.9 : 1);
    g.drain = (0.16 * (1 + (st == "balada" ? 0.12 : 0) + (ag == "show" ? 0.1 : 0) + (it == "explosiva" ? 0.12 : 0))) / (1 + 0.3 * skD);
    g.fit = CT7.fit[v][st];
    const N = [],
      climax = T * 0.72,
      adA = T * 0.42;
    let t = 2 * b,
      l = 1,
      cnt = 0,
      ad = 0,
      runs = fac ? [] : dif ? [T * 0.28, T * 0.6] : [T * 0.32],
      fast = 0;
    // obstáculo "sequência": notas curtas trocando de tom, anunciadas na pauta
    const run = () => {
      N.push({ k: "cue", t: t - b * 1.5, txt: "⚡ SEQUÊNCIA!" });
      const ls = dif ? [0, 2, 1, 2, 0, 1] : [0, 1, 2, 1];
      ls.forEach((x) => {
        N.push({ k: "tap", t, l: x, run: 1 });
        t += b * 0.75;
      });
      t += b;
      l = 1;
    };
    while (t < climax) {
      if (runs.length && t >= runs[0]) {
        runs.shift();
        run();
        continue;
      }
      // Difícil: um trecho em que o ritmo acelera
      if (dif && !fast && t >= T * 0.45) {
        fast = 1;
        N.push({ k: "cue", t: t - b, txt: "🔥 O RITMO ACELEROU!" });
        let e = t + T * 0.14;
        while (t < e) {
          l = mx7Cl(l + P([-2, -1, 1, 2]), 0, 2);
          N.push({ k: "tap", t, l });
          t += b * 0.62;
        }
        N.push({ k: "cue", t, txt: "RITMO NORMAL" });
        t += b;
        continue;
      }
      if (!ad && t >= adA) {
        N.push({ k: "ad", t, d: b * 4 });
        t += b * 4.5;
        ad = 1;
        continue;
      }
      cnt++;
      if (cnt % (st == "balada" ? 4 : st == "pop" ? 6 : 8) == 0) {
        N.push({ k: "br", t, d: b * 1.5 });
        t += b * 2;
        continue;
      }
      l = mx7Cl(l + (fac ? P([0, 0, 1, -1]) : dif ? P([-1, 1, 2, -2, 1, -1]) : P([-1, 0, 1, 1, -1, 0])), 0, 2);
      const hp = st == "balada" ? 0.5 : st == "pop" ? 0.3 : 0.15;
      if (Math.random() < hp) {
        const d = b * (st == "balada" ? P([2, 3]) : st == "pop" ? P([1, 2]) : 1);
        N.push({ k: "hold", t, d, l });
        t += d + b * (st == "pagode" ? 0.5 : 1) * (fac ? 1.4 : 1);
      } else {
        N.push({ k: "tap", t, l });
        t += b * (st == "pagode" ? P([0.5, 0.5, 1, 1.5]) : st == "pop" ? P([1, 1, 0.5, 2]) : P([1, 2])) * (fac ? 1.5 : 1);
      }
    }
    if (ag == "seguro") {
      N.push({ k: "hold", t, d: b * 2, l: 1 });
      t += b * 3;
    } else {
      N.push({ k: "br", t, d: b * 2 });
      t += b * 2.5;
      const d = b * (st == "balada" ? 5 : 4);
      N.push({ k: "hi", t, d, l: 2 });
      t += d + b;
    }
    if (ag == "show") {
      N.push({ k: "ad", t, d: b * 4 });
      t += b * 4.5;
    }
    N.push({ k: "tap", t, l: 1 });
    t += b;
    N.push({ k: "hold", t, d: b * 2, l: 0 });
    t += b * 2;
    // 35.0: obstáculos na pauta. Quanto menos voz e menos ensaio, mais aparecem. Ficam só onde dá para desviar.
    const nv = Math.max(0, Math.min(1, (typeof nerv35 == "function" ? nerv35("lip") : 0) + (dif ? 0.15 : fac ? -0.2 : 0))),
      cant = N.filter((n) => n.k != "cue" && n.k != "ad").sort((x, y) => x.t - y.t),
      vaga = [];
    cant.forEach((n, i) => {
      const s = cant[i + 1];
      if (n.k == "br") {
        // na respiração, uma ou duas linhas ficam sujas: respire desviando
        const lv = i ? cant[i - 1].l : 1, fica = s && s.l != null ? s.l : 1;
        vaga.push([{ k: "ob", t: n.t + n.d * 0.2, d: n.d * 0.6, l: lv == fica ? (lv + 1) % 3 : lv }]);
        if (nv > 0.45) vaga[vaga.length - 1].push({ k: "ob", t: n.t + n.d * 0.2, d: n.d * 0.6, l: [0, 1, 2].find((x) => x != fica && x != (lv == fica ? (lv + 1) % 3 : lv)) });
        return;
      }
      if (!s || s.l == null || s.l == n.l) return;
      const a = Math.max(n.t + (n.d || 0) + 0.16, s.t - 1.6), z = s.t - g.W - 0.1;
      if (N.some((x) => x.k == "ad" && x.t < z && x.t + x.d > a)) return; // no ad-lib, só os pontinhos
      if (z - a < 0.14) return;
      // dois tipos: a linha antiga suja (mude logo) ou a linha nova suja no começo (espere abrir). Sempre sobra um caminho.
      const meio = a + (z - a) * 0.55;
      vaga.push(z - a >= 0.4 && Math.random() < 0.6 ? [{ k: "ob", t: a, d: meio - a - 0.06, l: s.l }, { k: "ob", t: meio + 0.12, d: z - meio - 0.12, l: n.l }] : [{ k: "ob", t: a, d: z - a, l: n.l }]);
    });
    const nOb = PR35.on ? Math.round(nv * 14) : 0;
    vaga.sort(() => Math.random() - 0.5).slice(0, nOb).forEach((L) => L.forEach((x) => N.push(Object.assign(x, { n: P(["MICROFONIA", "PIGARRO", "RETORNO MUDO", "SALTO PRESO"]) }))));
    if (nOb && vaga.length) N.push({ k: "cue", t: 0.4, txt: "⚠ DESVIE DOS BLOCOS!" });
    g.ob = 0;
    g.notes = N;
    g.end = t + 1.2;
  };
  const crack = () => {
    g.cr++;
    g.crT = 0.7;
    g.B = 0.25;
    g.combo = 0;
    pres(-0.06);
    g.notes.forEach((n) => {
      if (n.act) {
        n.crk = 1;
        endHold(n);
      }
    });
    snd("miss");
    typeof fxShake == "function" && fxShake(2.5, 0.25);
    gFB(g, "A VOZ FALHOU!", "#ff2d55", 0.7);
  };
  const endHold = (n) => {
    if (!n.act) return;
    n.act = 0;
    const fr = n.crk ? Math.min(0.5, n.hq / n.d) : mx7Cl(n.hq / (n.d * 0.9), 0, 1);
    n.q = 0.35 * n.q + 0.65 * fr;
    if (n.k == "hi") {
      if (fr > 0.85 && !n.crk) {
        g.hi = "ok";
        pres(0.15);
        gCut("AGUDO DE ARREPIAR!", "#ffd24a", S.me, 33);
        confetti(WD, 30, me.x - 30, me.x + 30, 60);
      } else {
        g.hi = "fail";
        if (!n.crk) gFB(g, "O AGUDO QUEBROU!", "#ff2d55", 0.7);
      }
    } else if (fr > 0.85) {
      gFB(g, "SUSTENTOU!", "#3ddc97", 0.45);
      pres(0.02);
    } else if (!n.crk) gFB(g, "SOLTOU CEDO", "#ff9f43", 0.45);
  };
  const press = () => {
    if (g.ph != "go" || g.tt < 0 || g.endT != null || g.crT > 0) return;
    const now = g.tt;
    let best = null,
      bd = 1e9;
    for (const n of g.notes)
      if (!n.j && (n.k == "tap" || n.k == "hold" || n.k == "hi")) {
        const d = Math.abs(n.t - now);
        if (d <= g.W && d < bd) {
          bd = d;
          best = n;
        }
      }
    if (best) {
      const n = best,
        ok = g.lane == n.l;
      n.j = 1;
      n.q = ok ? (bd < g.W * 0.45 ? 1 : 0.75) : 0.3;
      if (ok) {
        g.combo++;
        g.best = Math.max(g.best, g.combo);
        pres(n.q == 1 ? 0.025 : 0.012);
        snd("hit");
        if (n.k == "tap") gFB(g, n.q == 1 ? "PERFEITO!" : "BOA!", n.q == 1 ? "#ffd24a" : "#3ddc97", 0.4);
      } else {
        g.combo = 0;
        pres(-0.03);
        snd("miss");
        gFB(g, "DESAFINOU!", "#ff2d55", 0.45);
      }
      if (n.k != "tap") {
        n.act = 1;
        n.hq = 0;
      }
      return;
    }
    const ad = g.notes.find((n) => n.k == "ad" && now >= n.t - 0.1 && now <= n.t + n.d + 0.1);
    if (ad) {
      const ph = (now - ad.t) / (beat / 2),
        dd = Math.abs(ph - Math.round(ph));
      if (dd < 0.24) {
        g.adOk++;
        pres(0.05);
        gFB(g, P(["YEAH! ✨", "UOU!", "AD-LIB!", "ÊÊÊ!"]), "#ffd24a", 0.35);
      } else {
        g.adBad++;
        pres(-0.03);
        gFB(g, "ATROPELOU", "#ff9f43", 0.35);
      }
      return;
    }
    g.off++;
    pres(-0.02);
    gFB(g, "FORA DO TEMPO", "#ff9f43", 0.35);
  };
  const fin = () => {
    const ns = g.notes.filter((n) => n.k == "tap" || n.k == "hold" || n.k == "hi"),
      acc = ns.reduce((a, n) => a + (n.q || 0), 0) / Math.max(1, ns.length),
      ag = g.ch.ag.k,
      hiB = g.hi == "ok" ? 10 : g.hi == "fail" ? -8 : 0;
    const p = Math.round(mx7Cl(acc * 70 * g.mult + g.P * 15 + g.fit * 10 + hiB + Math.min(8, g.adOk * 1.2) - g.adBad * 1.5 - g.cr * 5 - g.brMiss * 2 - g.off * 0.7 - (g.ob || 0) * 5, 0, 100));
    const L = [
      [acc >= 0.85 ? "afinação e tempo impecáveis" : acc >= 0.6 ? "afinação boa, algumas entradas perdidas" : "muitas notas perdidas ou desafinadas", (acc - 0.65) * 40],
      g.ob >= 2 ? [`tropeçou em ${g.ob} imprevistos no meio da música`, -g.ob * 5] : null,
      g.cr ? [`faltou fôlego: a voz falhou ${g.cr}x`, -g.cr * 6] : g.brOk >= 2 ? ["respiração bem administrada", 4] : null,
      ag == "seguro" ? ["final seguro, sem nota alta", -1] : g.hi == "ok" ? ["o agudo arrepiou a bancada", 10] : ["o agudo não saiu", -9],
      [g.fit >= 0.9 ? `${g.ch.st.n.toLowerCase()} combinou com o desafio` : g.fit <= 0.6 ? `${g.ch.st.n.toLowerCase()} destoou do desafio` : "", (g.fit - 0.75) * 30],
      g.adOk >= 4 ? ["ad-libs no tempo, presença de estrela", 5] : g.adBad >= 3 ? ["ad-libs atropelados", -4] : null,
      g.dk == "dificil" ? [acc >= 0.7 ? "encarou o Difícil e segurou" : "o Difícil cobrou o preço", acc >= 0.7 ? 4 : -2] : g.dk == "facil" ? ["número no Fácil, sem riscos", -1] : null,
    ];
    g.why = mx7Why(L, 3);
    const m = mx7St();
    m.canto = { dif: g.dk, st: g.ch.st.k, it: g.ch.it.k, ag, acc: Math.round(acc * 100), cr: g.cr, hi: g.hi, fit: g.fit, pres: Math.round(g.P * 100), p };
    if (!o.part) Object.assign(m, { k: "canto7", p, why: g.why });
    me.pose = 0;
    gFin(g, p, cb);
  };
  const steps = [
    { k: "dif", ic: "🎚️", t: "Dificuldade", ops: CT7.dif, def: S.modo == "hist" && S.ep < 2 ? 0 : 1 },
    { k: "st", ic: "🎼", t: "Estilo vocal", ops: CT7.st, def: v == "girl" ? 1 : v == "talento" ? 2 : 0 },
    { k: "it", ic: "🎭", t: "Interpretação", ops: CT7.it },
    { k: "ag", ic: "🎯", t: "O clímax", ops: CT7.ag },
  ];
  const strip = (ch) => ["dif", "st", "it", "ag"].map((k) => `<span class="mx7c${ch[k] ? "" : " vz"}">${ch[k] ? ch[k].ic + " " + ch[k].n : "…"}</span>`).join("");
  world({
    kind: "game",
    cine: 1,
    bg: bgStage,
    fx: fxStage,
    top: topStage,
    spots: () => [[me.x, me.y]],
    ents: [me].concat(mates.map((i, k) => qE(i, { bx: [112, 208, 76][k], x: [112, 208, 76][k], y: 118, fixed: 1, tag: 1, amp: 4, sp: R(0, 2), auto: dance }))),
    hint: "",
    onKey: (k, e) => {
      if (g.ph == "prep") return 1;
      if (k == "arrowup" || k == "w") {
        g.lane = Math.min(2, g.lane + 1);
        return 1;
      }
      if (k == "arrowdown" || k == "s") {
        g.lane = Math.max(0, g.lane - 1);
        return 1;
      }
      if (k == "e" || k == " " || k == "enter" || k == "mx7p") {
        if (e && e.repeat) return 1;
        if (k != "mx7p") KEY[k] = 1;
        press();
        return 1;
      }
      return k == "arrowleft" || k == "arrowright" ? 1 : 0;
    },
    tick: (W, dt) => {
      if (gTick(g, dt)) return;
      if (g.ph == "prep") {
        g.tt = -3;
        if (!g.pp) {
          g.pp = 1;
          mx7Prep(g, steps, strip, (ch) => {
            g.ch = ch;
            build();
            g.ph = "go";
            g.tt = -3;
          });
        }
        return;
      }
      if (g.tt < 0) return;
      if (!g.mus) {
        g.mus = 1;
        if (!MUTE)
          try {
            tk.start();
          } catch (e) {}
      }
      const now = g.tt;
      g.crT -= dt;
      const hd = mx7Held() && g.crT <= 0;
      if (hd) g.B -= dt * g.drain;
      else g.B = Math.min(1, g.B + dt * 0.12);
      if (g.B <= 0 && hd) crack();
      let onN = 0;
      for (const n of g.notes) {
        if (n.k == "br") {
          if (now >= n.t && now <= n.t + n.d) n.fr = (n.fr || 0) + (hd ? 0 : dt);
          else if (now > n.t + n.d && !n.j) {
            n.j = 1;
            if ((n.fr || 0) >= n.d * 0.55) {
              g.brOk++;
              g.B = Math.min(1, g.B + 0.35);
              gFB(g, "RESPIROU 💨", "#8ad4ff", 0.5);
            } else {
              g.brMiss++;
              g.B = Math.max(0.02, g.B - 0.12);
              gFB(g, "SEM AR!", "#ff9f43", 0.5);
            }
          }
          continue;
        }
        if (n.k == "cue") {
          if (!n.j && now >= n.t) {
            n.j = 1;
            gFB(g, n.txt, "#ffd24a", 0.9);
            snd("tick");
          }
          continue;
        }
        if (n.k == "ad") continue;
        if (n.k == "ob") {
          if (!n.j && now >= n.t && now <= n.t + n.d && g.lane == n.l) {
            n.j = 1;
            g.ob++;
            g.combo = 0;
            g.B = Math.max(0.05, g.B - 0.22);
            g.crT = 0.22; // perde um instante de voz
            pres(-0.08);
            snd("miss");
            typeof fxShake == "function" && fxShake(3, 0.25);
            gFB(g, n.n + "!", "#ff2d55", 0.6);
          }
          continue;
        }
        if (n.act) {
          if (hd && now < n.t + n.d) {
            if (g.lane == n.l) {
              n.hq += dt;
              onN = 1;
            }
          } else endHold(n);
        } else if (!n.j && now > n.t + g.W) {
          n.j = 1;
          n.q = 0;
          g.combo = 0;
          pres(-0.04);
          if (n.k == "hi") g.hi = "fail";
          gFB(g, n.k == "hi" ? "O AGUDO NÃO SAIU" : "PERDEU A ENTRADA", "#ff2d55", 0.5);
        }
      }
      me.pose = hd ? (g.lane == 2 ? 3 : 4) : 0;
      me.jy = hd && onN ? Math.abs(Math.sin(now * 8)) * 2 : 0;
      if (onN && Math.random() < dt * 5) confetti(W, 1, me.x - 10, me.x + 10, me.y - 50);
      if (now > g.end) fin();
    },
    ui: (X, W, SP) => {
      if (g.ph == "prep" || !g.notes.length) return;
      const v2 = gVis(),
        cw = v2.cw,
        w = Math.min(600, cw - 90),
        x0 = cw / 2 - w / 2,
        y0 = v2.t + 86,
        head = SP(0, me.y - 72)[1] - 14,
        h = mx7Cl(head - y0, 96, 150),
        lh = h / 3,
        nowX = x0 + w * 0.18,
        span = 3,
        tx = (t) => nowX + ((t - g.tt) / span) * w,
        ly = (l) => y0 + h - (l + 0.5) * lh,
        LC = CT7.lc;
      X.fillStyle = "#0b0214f4";
      X.fillRect(x0 - 6, y0 - 6, w + 12, h + 12);
      X.strokeStyle = "#ff2bd6";
      X.lineWidth = 2;
      X.strokeRect(x0 - 6, y0 - 6, w + 12, h + 12);
      for (let l = 0; l < 3; l++) {
        X.fillStyle = LC[l] + "30";
        X.fillRect(x0, ly(l) - lh / 2 + 2, w, lh - 4);
        X.fillStyle = LC[l];
        X.fillRect(x0, ly(l) - lh / 2 + 2, 4, lh - 4);
      }
      X.save();
      X.beginPath();
      X.rect(x0, y0, w, h);
      X.clip();
      for (const n of g.notes) {
        const a = tx(n.t),
          b2 = tx(n.t + (n.d || 0));
        if (b2 < x0 - 20 || a > x0 + w + 20) continue;
        if (n.k == "cue") {
          X.fillStyle = "#ffd24a55";
          X.fillRect(a - 1, y0, 2, h);
          X.font = "18px VT323, serif";
          X.textAlign = "left";
          X.fillStyle = "#ffd24a";
          X.fillText(n.txt, a + 4, y0 + 14);
          continue;
        }
        if (n.k == "br") {
          X.fillStyle = "#4a8cff30";
          X.fillRect(a, y0, b2 - a, h);
          X.font = "16px VT323, serif";
          X.textAlign = "center";
          X.fillText("💨", (a + b2) / 2, y0 + 20);
          continue;
        }
        if (n.k == "ad") {
          X.fillStyle = "#ffd24a1a";
          X.fillRect(a, y0, b2 - a, h);
          for (let s = 0; s <= n.d / (beat / 2) + 0.01; s++) {
            const px2 = tx(n.t + (s * beat) / 2);
            X.fillStyle = "#12031c";
            X.fillRect(px2 - 4, y0 + h / 2 - 4, 8, 8);
            X.fillStyle = "#ffd24a";
            X.fillRect(px2 - 3, y0 + h / 2 - 3, 6, 6);
          }
          continue;
        }
        if (n.k == "ob") {
          // bloco listrado de perigo
          const by = ly(n.l) - lh / 2 + 5, bh = lh - 10, bw = Math.max(12, b2 - a);
          X.fillStyle = "#12031c";
          X.fillRect(a - 2, by - 2, bw + 4, bh + 4);
          X.fillStyle = n.j ? "#6a2a44" : "#ff2d55";
          X.fillRect(a, by, bw, bh);
          X.fillStyle = "#12031c";
          for (let s = 0; s < bw; s += 12) X.fillRect(a + s, by, Math.min(5, bw - s), bh);
          continue;
        }
        const y = ly(n.l),
          c = n.k == "hi" ? "#ffd24a" : LC[n.l],
          dead = n.j && !n.act && n.q === 0;
        if (n.k != "tap") {
          const hh = n.k == "hi" ? 16 : 10;
          X.fillStyle = "#12031c";
          X.fillRect(a - 1, y - hh / 2 - 1, b2 - a + 2, hh + 2);
          X.fillStyle = dead ? "#55506a" : n.act ? c : c + "99";
          X.fillRect(a, y - hh / 2, b2 - a, hh);
          if (n.act) {
            X.fillStyle = "#ffffff";
            X.fillRect(a, y - 1, Math.max(0, nowX - a), 2);
          }
        }
        if (!(n.j && n.q > 0 && n.k == "tap")) {
          X.fillStyle = "#12031c";
          X.fillRect(a - 8, y - 8, 16, 16);
          X.fillStyle = dead ? "#55506a" : c;
          X.fillRect(a - 6, y - 6, 12, 12);
          X.fillStyle = "#ffffff88";
          X.fillRect(a - 6, y - 6, 12, 3);
        }
        if (n.k == "hi" && !n.j) {
          X.font = "14px VT323, serif";
          X.textAlign = "center";
          X.fillText("⭐", a, y - 12);
        }
      }
      X.restore();
      X.fillStyle = "#ffffff77";
      X.fillRect(nowX - 1, y0, 2, h);
      const my = ly(g.lane),
        sing = mx7Held() && g.crT <= 0;
      X.fillStyle = "#12031c";
      X.beginPath();
      X.arc(nowX, my, 12, 0, 6.283);
      X.fill();
      X.fillStyle = g.crT > 0 ? "#ff2d55" : sing ? "#3ddc97" : "#ffffff";
      X.beginPath();
      X.arc(nowX, my, 9, 0, 6.283);
      X.fill();
      X.font = "13px VT323, serif";
      X.textAlign = "center";
      X.fillText("🎤", nowX, my + 5);
      // fôlego (esquerda) e presença (direita)
      const bar = (bx, val, col, low) => {
        X.fillStyle = "#12031c";
        X.fillRect(bx, y0 - 6, 14, h + 12);
        const fh = Math.round(h * mx7Cl(val, 0, 1));
        X.fillStyle = low && Math.floor(g.tt * 6) % 2 ? "#ff2d55" : col;
        X.fillRect(bx + 3, y0 + h - fh, 8, fh);
      };
      bar(x0 - 30, g.B, "#8ad4ff", g.B < 0.25);
      bar(x0 + w + 16, g.P, "#ffd24a", 0);
      X.fillStyle = "#ffffff22";
      X.fillRect(x0, y0 + h + 8, w, 3);
      X.fillStyle = "#ff2bd6";
      X.fillRect(x0, y0 + h + 8, (w * mx7Cl(g.tt, 0, g.end)) / g.end, 3);
      gOver(X, g);
    },
  });
  WD.g = g;
};

// ---------- 3. COREOGRAFIA: monta e executa ----------
const CO7 = {
  mv: {
    samba: [
      ["Samba no pé", "Miudinho", "Ginga de lado"],
      ["Giro de passista", "Rebolado com leque", "Passo marcado"],
      ["Pirueta de porta-bandeira", "Tesoura no ar", "Quebra de mestre-sala"],
    ],
    musical: [
      ["Passo cruzado", "Braço de Broadway", "Caminhada de diva"],
      ["Giro com chapéu", "Chute de corista", "Mãos de jazz em onda"],
      ["Sapateado em sequência", "Salto em tesoura", "Pirueta dupla"],
    ],
    final: [
      ["Caminhada de rainha", "Bate-ombro", "Pose de capa"],
      ["Bate-cabelo", "Giro de leque", "Vogue de mãos"],
      ["Duckwalk", "Mergulho com giro", "Vogue completo"],
    ],
  },
  ic: ["👣", "🌀", "🔥"],
  at: [
    [3, 7],
    [2, 5, 7],
    [2, 4, 4.5, 7],
  ],
  hl: [
    { k: "pose", ic: "📸", n: "Pose final", d: "um toque no último tempo", lv: 1 },
    { k: "giro", ic: "🌀", n: "Giro triplo", d: "três toques no tempo", lv: 2 },
    { k: "drop", ic: "💥", n: "Death drop", d: "segure e solte no auge", lv: 3 },
  ],
  fmT: [
    { k: "linha", ic: "↔️", n: "Linha", d: "fácil de sincronizar", lv: 1, sy: 0.08, cr: 0.3, w: 1 },
    { k: "v", ic: "🔺", n: "Em V", d: "você na frente", lv: 2, sy: 0, cr: 0.6, w: 1 },
    { k: "cascata", ic: "🌊", n: "Cascata", d: "efeito lindo, tempo exigente", lv: 3, sy: -0.08, cr: 1, w: 0.92 },
  ],
  fmS: [
    { k: "centro", ic: "🎯", n: "Centro do palco", d: "seguro", lv: 1, sy: 0, cr: 0.3, w: 1.08 },
    { k: "passarela", ic: "🛤️", n: "Passarela inteira", d: "mais energia", lv: 2, sy: 0, cr: 0.6, w: 1 },
    { k: "plateia", ic: "🙌", n: "Boca do palco", d: "colada na plateia: presença máxima, mais difícil", lv: 3, sy: 0, cr: 1, w: 0.88 },
  ],
  pos: { linha: [[112, 132], [208, 132], [64, 132], [256, 132]], v: [[124, 118], [196, 118], [92, 108], [228, 108]], cascata: [[124, 124], [196, 116], [88, 108], [232, 100]] },
};
GAMES.coreo7 = function (o, cb) {
  o = o || {};
  const sty = CO7.mv[o.v] ? o.v : "musical",
    NB = o.n || (sty == "final" ? 5 : 4),
    tk = trackPick(),
    beat = 60 / (tk.b || 110),
    skD = skf("dan"),
    role = mx7Role(),
    team = mx7Mates().slice(0, 4),
    tmI = mx7TmNow(),
    me = qE(S.me, { x: 160, y: 132, fixed: 1, tag: 1 }),
    mates = team.map((i) => qE(i, { x: 160, y: 120, bx: 160, fixed: 1, tag: 1, amp: 3, sp: R(0, 2), auto: dance })),
    g = { mx7: 1, tt: -3, title: o.title || "Monte e dance!", ph: "prep", tg: [], off: 0, combo: 0, best: 0, dts: [], ma: 0, mok: 0, hq: null, dr: 0, endD: 5.6 };
  const seqs = {};
  const seqOf = (nm, lv) => (seqs[nm] = seqs[nm] || CO7.at[lv - 1].map(() => Math.floor(Math.random() * 4)));
  const steps = [];
  for (let b = 0; b < NB; b++)
    steps.push({
      k: "b" + b,
      ic: "🧩",
      t: `Bloco ${b + 1} de ${NB} · 8 tempos`,
      def: b == 0 ? 0 : 1,
      ops: [0, 1, 2].map((t) => {
        const n = CO7.mv[sty][t][(b + t) % 3];
        return { n, ic: CO7.ic[t], lv: t + 1, d: t == 0 ? "2 passos, seguro" : t == 1 ? "3 passos" : "4 passos, some da tela", s: seqOf(n, t + 1) };
      }),
    });
  steps.push({ k: "fm", ic: team.length ? "👯" : "🗺️", t: team.length ? "Formação do grupo" : "Uso do palco", ops: team.length ? CO7.fmT : CO7.fmS });
  steps.push({ k: "hl", ic: "✨", t: "Momento de destaque", ops: CO7.hl });
  const strip = (ch) => {
    let lv = 0,
      k = 0;
    const chips = [];
    for (let b = 0; b < NB; b++) {
      const c = ch["b" + b];
      if (c) {
        lv += c.lv;
        k++;
      }
      chips.push(`<span class="mx7c${c ? "" : " vz"}">${c ? c.ic + " " + "★".repeat(c.lv) : b + 1}</span>`);
    }
    if (ch.fm) chips.push(`<span class=mx7c>${ch.fm.ic}</span>`);
    const r = k ? (lv / k - 1) / 2 : 0;
    return chips.join("") + `<span class=mx7r title="risco e recompensa">risco <i style="--v:${Math.round(r * 100)}%"></i></span>`;
  };
  const build = () => {
    const fm = g.ch.fm;
    g.W = Math.max(0.08, (0.13 + 0.04 * skD) * fm.w);
    let T = 0;
    g.blk = [];
    for (let b = 0; b < NB; b++) {
      const c = g.ch["b" + b],
        b0 = b * 12,
        at = CO7.at[c.lv - 1];
      g.blk.push({ c, b0 });
      at.forEach((cnt, j) => g.tg.push({ t: (b0 + 4 + cnt - 1) * beat, l: c.s[j], b, lv: c.lv, cnt }));
      T = b0 + 12;
    }
    g.hb = T;
    const hl = g.ch.hl.k;
    if (hl == "pose") g.hl = [{ t: (T + 4) * beat, k: "e" }];
    else if (hl == "giro") g.hl = [0, 1, 2].map((i) => ({ t: (T + 4 + i) * beat, k: "e" }));
    else g.hl = [];
    g.end = (T + 9) * beat;
    // posições da formação
    const P0 = CO7.pos[fm.k] || CO7.pos.linha;
    mates.forEach((e, i) => {
      e.bx = e.x = P0[i][0];
      e.y = P0[i][1];
    });
    if (fm.k == "v") me.y = 136;
    // 8.0: a beira do palco fica em y≈138; antes era 150 e a queen aparecia "voando" por cima da plateia
    if (fm.k == "plateia") me.y = 138;
    // chance de cada colega acertar: dança, função, formação, clima do grupo
    const cf = tmI && tmI.conflicts ? tmI.conflicts.length : 0;
    g.mp = team.map((i) => mx7Cl(0.62 + ((Q[i].s.dan - 50) / 100) * 0.8 + (tmI && tmI.roles && tmI.roles[i] == "coreo" ? 0.06 : 0) + fm.sy - cf * 0.04, 0.2, 0.97));
  };
  const curB = () => Math.floor(g.tt / beat);
  const pose = (e, l) => {
    e.pose = l == 1 ? 3 : 4;
    e.dir = l == 0 ? 1 : l == 3 ? 2 : 0;
    e.jy = 4;
    e.pt = 0.25;
  };
  const press = (l) => {
    if (g.ph != "go" || g.tt < 0 || g.endT != null) return 1;
    const now = g.tt;
    let best = null,
      bd = 1e9;
    for (const t of g.tg)
      if (!t.j) {
        const d = Math.abs(t.t - now);
        if (d <= g.W && d < bd) {
          bd = d;
          best = t;
        }
      }
    pose(me, l);
    if (!best) {
      g.off++;
      gFB(g, "FORA DO TEMPO", "#ff9f43", 0.35);
      return 1;
    }
    best.j = 1;
    if (best.l == l) {
      best.q = bd < g.W * 0.45 ? 1 : 0.7;
      g.dts.push(bd / g.W);
      g.combo++;
      g.best = Math.max(g.best, g.combo);
      snd("hit");
      gFB(g, best.q == 1 ? "PERFEITO!" : "BOA!", best.q == 1 ? "#ffd24a" : "#3ddc97", 0.35);
    } else {
      best.q = 0.2;
      g.combo = 0;
      snd("miss");
      gFB(g, "PASSO ERRADO!", "#ff2d55", 0.45);
    }
    return 1;
  };
  const hlKey = (down) => {
    if (g.ph != "go" || g.tt < 0 || g.endT != null) return;
    const now = g.tt,
      k = g.ch.hl.k;
    if (k == "drop") return;
    let best = null,
      bd = 1e9;
    for (const t of g.hl)
      if (!t.j) {
        const d = Math.abs(t.t - now);
        if (d <= g.W * 1.2 && d < bd) {
          bd = d;
          best = t;
        }
      }
    if (!best) return;
    best.j = 1;
    best.q = bd < g.W * 0.5 ? 1 : 0.65;
    snd("hit");
    me.dir = (me.dir + 1) % 4;
    me.pose = 3;
    gFB(g, k == "pose" ? "POSE!" : "GIRO!", "#ffd24a", 0.35);
  };
  const fin = () => {
    const tg = g.tg,
      e = tg.reduce((a, t) => a + (t.q || 0), 0) / Math.max(1, tg.length),
      lvs = g.blk.map((b) => b.c.lv),
      c = lvs.reduce((a, b) => a + b, 0) / lvs.length,
      names = new Set(g.blk.map((b) => b.c.n)),
      vr = names.size / NB,
      dyn = lvs.slice(1).filter((x, i) => x != lvs[i]).length / Math.max(1, NB - 1),
      cr = 0.4 * vr + 0.3 * dyn + 0.3 * g.ch.fm.cr,
      sync = team.length ? (g.ma ? g.mok / g.ma : 1) : mx7Cl(1 - (g.dts.length ? g.dts.reduce((a, b) => a + b, 0) / g.dts.length : 1), 0, 1),
      hlv = g.ch.hl.lv,
      hq = g.hq == null ? 0 : g.hq,
      hB = hq * hlv * 4 - (hq < 0.3 ? hlv * 3 : 0),
      en = e * c;
    const p = Math.round(mx7Cl(e * 100 * (0.78 + 0.11 * (c - 1)) + (cr - 0.5) * 12 + (sync - 0.7) * 20 + hB - g.off * 0.6, 0, 100));
    const L = [
      [e >= 0.85 ? "execução precisa, passo a passo" : e >= 0.6 ? "execução boa, com tropeços" : "muitos passos perdidos", (e - 0.65) * 40],
      [c >= 2.4 ? (e >= 0.7 ? "rotina ousada e bem dançada" : "rotina difícil demais para a execução") : c <= 1.5 ? "rotina segura, pouco risco" : "", c >= 2.4 ? (e >= 0.7 ? 8 : -8) : c <= 1.5 ? -3 : 0],
      [team.length ? (sync >= 0.8 ? "grupo sincronizado" : sync < 0.6 ? "o grupo saiu do tempo" : "") : sync >= 0.75 ? "tempo cravado" : "", (sync - 0.7) * 25],
      [vr < 0.75 ? "rotina repetitiva" : dyn >= 0.66 ? "boa variação entre os blocos" : "", vr < 0.75 ? -5 : dyn >= 0.66 ? 3 : 0],
      [hq >= 0.8 ? `${g.ch.hl.n.toLowerCase()} cravado` : hq < 0.3 ? `${g.ch.hl.n.toLowerCase()} deu errado` : "", hq >= 0.8 ? hlv * 3 : hq < 0.3 ? -hlv * 3 : 0],
    ];
    g.why = mx7Why(L, 3);
    const m = mx7St();
    m.coreo = { v: sty, rot: g.blk.map((b) => [b.c.n, b.c.lv]), fm: g.ch.fm.k, hl: g.ch.hl.k, exec: Math.round(e * 100), cx: +c.toFixed(2), sync: Math.round(sync * 100), cria: Math.round(cr * 100), energia: Math.round(en * 33), dest: Math.round(hq * 100), p };
    m.k = "coreo7";
    m.p = p;
    m.why = g.why;
    gFin(g, p, o.canto ? (p1) => mx7Musical(p1, g.why, cb) : cb);
  };
  world({
    kind: "game",
    cine: 1,
    bg: bgStage,
    fx: fxStage,
    top: topStage,
    spots: () => [[me.x, me.y]],
    ents: [me].concat(mates),
    hint: "",
    onKey: (k, e) => {
      if (g.ph == "prep") return 1;
      const l = GK[k];
      if (l != null) {
        if (e && e.repeat) return 1;
        return press(l);
      }
      if (k == "e" || k == " " || k == "enter" || k == "mx7p") {
        if (e && e.repeat) return 1;
        if (k != "mx7p") KEY[k] = 1;
        hlKey(1);
        return 1;
      }
      return 0;
    },
    tap: (x, y) => {
      if (g.ph != "go") return;
      if (g.tt > g.hb * beat) return hlKey(1);
      const dx = x - me.x,
        dy = y - (me.y - 24);
      press(Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 0 : 3) : dy < 0 ? 1 : 2);
    },
    tick: (W, dt) => {
      if (gTick(g, dt)) return;
      if (g.ph == "prep") {
        g.tt = -3;
        if (!g.pp) {
          g.pp = 1;
          mx7Prep(g, steps, strip, (ch) => {
            g.ch = ch;
            build();
            g.ph = "go";
            g.tt = -3;
          });
        }
        return;
      }
      if (g.tt < 0) return;
      if (!g.mus) {
        g.mus = 1;
        if (!MUTE)
          try {
            tk.start();
          } catch (e) {}
      }
      const now = g.tt;
      if (me.pt > 0) {
        me.pt -= dt;
        if (me.pt <= 0) {
          me.pose = 0;
          me.jy = 0;
        }
      }
      for (const t of g.tg) {
        if (!t.mt && now >= t.t) {
          t.mt = 1;
          // o time executa o mesmo passo
          mates.forEach((e, i) => {
            g.ma++;
            const ok = Math.random() < g.mp[i] - (t.lv - 1) * 0.14;
            if (ok) {
              g.mok++;
              pose(e, t.l);
            } else {
              e.pose = 0;
              e.jy = 0;
              e.pt = 0.4;
              for (let k = 0; k < 5; k++) W.parts.push({ x: e.x + R(-6, 6), y: e.y - R(40, 56), vx: R(-20, 20), vy: R(-30, -10), c: "#ff2d55", l: 0.4 });
            }
          });
        }
        if (!t.j && now > t.t + g.W) {
          t.j = 1;
          t.q = 0;
          g.combo = 0;
          gFB(g, "ATRASOU!", "#ff2d55", 0.4);
        }
      }
      mates.forEach((e) => {
        if (e.pt > 0) {
          e.pt -= dt;
          if (e.pt <= 0) {
            e.pose = 0;
            e.jy = 0;
          }
        }
      });
      // destaque
      const hk = g.ch.hl.k,
        h0 = (g.hb + 4) * beat;
      if (hk == "drop" && now >= h0 - beat * 0.3 && g.hq == null) {
        if (mx7Held()) {
          g.dr += dt / (beat * 2);
          me.pose = 3;
          me.jy = Math.round(g.dr * 10);
          if (g.dr > 1.04) {
            g.hq = 0;
            me.jy = 0;
            me.pose = 0;
            snd("miss");
            typeof fxShake == "function" && fxShake(3, 0.3);
            gFB(g, "CAIU FEIO!", "#ff2d55", 0.8);
          }
        } else if (g.dr > 0.05) {
          const d = g.dr;
          g.hq = d >= 0.8 && d <= 0.96 ? 1 : d >= 0.65 ? 0.55 : 0.15;
          me.jy = 0;
          me.sfr = 45;
          snd(g.hq >= 0.55 ? "hit" : "miss");
          if (g.hq == 1) {
            gCut("DEATH DROP!", "#ffd24a", S.me, 33);
            confetti(W, 40, me.x - 40, me.x + 40, 60);
          } else gFB(g, g.hq > 0.5 ? "DROP OK" : "DROP MOLE", g.hq > 0.5 ? "#3ddc97" : "#ff9f43", 0.6);
        } else if (now > h0 + beat * 3) {
          g.hq = 0;
          gFB(g, "PERDEU O DESTAQUE", "#ff2d55", 0.6);
        }
      } else if (hk != "drop" && g.hq == null && now > g.hl[g.hl.length - 1].t + g.W * 1.2) {
        g.hl.forEach((t) => (t.q = t.q || 0));
        g.hq = g.hl.reduce((a, t) => a + t.q, 0) / g.hl.length;
        if (g.hq >= 0.8) {
          gCut(hk == "pose" ? "POSE DE CAPA!" : "GIRO TRIPLO!", "#ffd24a", S.me, 33);
          confetti(W, 30, me.x - 30, me.x + 30, 60);
        } else if (g.hq < 0.3) gFB(g, "PERDEU O DESTAQUE", "#ff2d55", 0.6);
      }
      if (g.ch.fm.k == "passarela") me.x = 160 + Math.sin(now * 0.6) * 40;
      if (now > g.end) fin();
    },
    ui: (X, W, SP) => {
      if (g.ph == "prep" || !g.blk) return;
      const v2 = gVis(),
        cw = v2.cw,
        w = Math.min(560, cw - 40),
        x0 = cw / 2 - w / 2,
        y0 = v2.t + 86,
        sh = 54,
        bt = g.tt / beat,
        bi = Math.floor(bt / 12),
        inHl = bt >= g.hb,
        blk = !inHl && g.blk[Math.max(0, bi)],
        lb = inHl ? bt - g.hb : bt - (blk ? blk.b0 : 0),
        prev = lb < 4,
        sw = w / 8,
        sx = (cnt) => x0 + (cnt - 0.5) * sw;
      X.fillStyle = "#0b0214f4";
      X.fillRect(x0 - 6, y0 - 6, w + 12, sh + 12);
      X.strokeStyle = prev ? (Math.floor(bt * 2) % 2 ? "#ffd24a" : "#ff2bd6") : "#ff2bd6";
      X.lineWidth = 2;
      X.strokeRect(x0 - 6, y0 - 6, w + 12, sh + 12);
      for (let c = 1; c <= 8; c++) {
        X.fillStyle = c % 2 ? "#ffffff10" : "#ffffff1c";
        X.fillRect(x0 + (c - 1) * sw + 1, y0, sw - 2, sh);
      }
      if (g.tt < 0) return gOver(X, g);
      if (prev) {
        // contagem 5-6-7-8 e o bloco que vem
        const n = 5 + Math.floor(lb);
        txtC(X, String(n), x0 + 26, y0 + sh / 2 + 10, "#ffd24a", 34);
      } else {
        const ph = x0 + (lb - 3.5) * sw;
        X.fillStyle = "#ffffff";
        X.fillRect(Math.round(ph), y0 - 3, 2, sh + 6);
      }
      if (blk && !inHl) {
        const hide = blk.c.lv == 3 && !prev && role != "coreo";
        g.tg
          .filter((t) => t.b == bi)
          .forEach((t) => {
            const x = sx(t.cnt),
              y = y0 + sh / 2;
            if (t.j) {
              X.fillStyle = t.q >= 0.7 ? "#3ddc97" : t.q > 0 ? "#ff9f43" : "#ff2d55";
              X.fillRect(x - 8, y + 16, 16, 4);
            }
            if (prev && blk.c.lv == 3 && lb > 2 && role != "coreo") txtC(X, "?", x, y + 8, "#ffffff", 26);
            else if (hide && !t.j) txtC(X, "?", x, y + 8, "#ffffff", 26);
            else {
              const z = Math.max(2, Math.min(3, Math.floor(sw / 22)));
              X.save();
              X.translate(Math.round(x), Math.round(y - 2));
              X.scale(z, z);
              arrowPx(X, 0, 0, t.l, t.j ? "#ffffff55" : LCOL[t.l]);
              X.restore();
            }
          });
      }
      if (inHl) {
        const hk = g.ch.hl.k;
        if (hk == "drop") {
          const bw = w - 80,
            bx = x0 + 60,
            by = y0 + sh / 2 - 8;
          X.fillStyle = "#12031c";
          X.fillRect(bx - 2, by - 2, bw + 4, 20);
          X.fillStyle = "#3ddc9755";
          X.fillRect(bx + bw * 0.8, by, bw * 0.16, 16);
          X.fillStyle = "#ff2d55";
          X.fillRect(bx + bw * 0.98, by, bw * 0.02, 16);
          X.fillStyle = "#ffd24a";
          X.fillRect(bx, by, bw * mx7Cl(g.dr, 0, 1), 16);
          X.font = "20px VT323, serif";
          X.textAlign = "center";
          X.fillText("💥", x0 + 28, by + 15);
        } else
          g.hl.forEach((t) => {
            const cnt = t.t / beat - g.hb - 3,
              x = sx(cnt + 0),
              y = y0 + sh / 2;
            txtC(X, "★", x, y + 10, t.j ? (t.q >= 0.65 ? "#3ddc97" : "#ff9f43") : "#ffd24a", 30);
          });
      }
      // a rotina (blocos montados), o atual aceso
      const cy = y0 + sh + 12,
        cw2 = Math.min(64, (w - (NB - 1) * 4) / (NB + 1));
      g.blk.forEach((b, i) => {
        const x = x0 + i * (cw2 + 4);
        X.fillStyle = i == bi && !inHl ? "#ff2bd6" : i < bi || inHl ? "#3a2a52" : "#1b1226";
        X.fillRect(x, cy, cw2, 14);
        txtC(X, "★".repeat(b.c.lv), x + cw2 / 2, cy + 12, "#ffd24a", 14);
      });
      X.fillStyle = inHl ? "#ff2bd6" : "#1b1226";
      X.fillRect(x0 + NB * (cw2 + 4), cy, cw2, 14);
      txtC(X, g.ch.hl.ic ? "✨" : "", x0 + NB * (cw2 + 4) + cw2 / 2, cy + 12, "#ffd24a", 13);
      gOver(X, g);
    },
  });
  WD.g = g;
};
// Musical: depois da coreografia, a parte cantada (curta). Nota final = 60% dança + 40% canto.
function mx7Musical(p1, why1, cb) {
  if (typeof MG4 != "undefined") {
    MG4.ctx = "MUSICAL · PARTE 2";
    MG4.title = "";
  }
  const o2 = { v: "musical", short: 1, part: 1, title: "Agora, a parte cantada!" };
  if (typeof GFX != "undefined") {
    GFX.k = "canto7";
    GFX.o = o2;
  }
  MX7.canto(o2, (p2) => {
    const p = Math.round(p1 * 0.6 + p2 * 0.4),
      m = mx7St(),
      c = (m.canto && m.canto.acc) || 0;
    m.k = "coreo7+canto7";
    m.p = p;
    m.why = (why1 || []).slice(0, 2).concat([[c >= 75 ? "a parte cantada segurou o número" : "a parte cantada derrubou o número", c >= 75 ? 1 : 0]]);
    cb(p);
  });
}

// ---------- 4. FORMAÇÃO DOS GRUPOS: funções, destaques e química ----------
const RL7 = {
  voz: { ic: "🎤", n: "Voz principal", st: "lip" },
  coreo: { ic: "💃", n: "Coreografia", st: "dan" },
  humor: { ic: "😂", n: "Humor", st: "hum" },
  cena: { ic: "🎭", n: "Atuação", st: "atu" },
  cap: { ic: "👑", n: "Capitã", st: "cap" },
  look: { ic: "🧵", n: "Figurino", st: "cos" },
  pres: { ic: "👠", n: "Presença", st: "pas" },
  apoio: { ic: "✨", n: "Apoio", st: "" },
};
const RL7MAP = { lip: "voz", dan: "coreo", hum: "humor", atu: "cena", cos: "look", pas: "pres" };
function mx7RSt(i, r) {
  const s = Q[i].s;
  return r == "cap" ? (s.atu + s.pas) / 2 : r == "apoio" ? 58 : s[RL7[r].st] || 50;
}
function mx7Roles() {
  const w = ce().w || {},
    L = Object.keys(w)
      .filter((k) => RL7MAP[k])
      .sort((a, b) => w[b] - w[a])
      .map((k) => RL7MAP[k]);
  if (!L.length) L.push("cena");
  return L.concat(["apoio"]); // 11.0: capitã é cargo (S.t16.caps), não função
}
// o que cada colega quer fazer (estável no episódio)
function mx7Pref(i, roles) {
  const h = (((i * 37 + (S.ep || 0) * 11) % 100) + 100) % 100 / 100,
    main = roles.filter((r) => r != "apoio").sort((a, b) => mx7RSt(i, b) - mx7RSt(i, a));
  return h < 0.25 ? roles[0] : main[0] || roles[0];
}
const mx7Pair = (L, a, b) => (L || []).some((p) => p && p.includes(a) && p.includes(b));
const mx7Bad = (a, b) => mx7Pair(S.pr, a, b) || (a == S.me && (S.rel[b] || 500) < 200) || (b == S.me && (S.rel[a] || 500) < 200);
const mx7Good = (a, b) => mx7Pair(S.pa, a, b) || (a == S.me && S.ally && S.ally[b]) || (b == S.me && S.ally && S.ally[a]);
function mx7TmEval(m, ro, sh, pref) {
  const roles = mx7Roles(),
    main = roles[0],
    cf = [],
    ok = [];
  const fit = m.reduce((a, i) => a + (ro[i] ? mx7RSt(i, ro[i]) / 100 : 0.45), 0) / m.length;
  roles
    .filter((r) => r != "apoio")
    .forEach((r) => {
      const h = m.filter((i) => ro[i] == r);
      if (h.length > 1) cf.push({ a: h[0], b: h[1], w: 1, t: `${RL7[r].ic} duas na mesma função: ${mx7Nm(h[0])} e ${mx7Nm(h[1])}` });
    });
  if (m.length > 1 && !m.some((i) => ro[i] == main)) cf.push({ a: -1, b: -1, w: 1, t: `ninguém na função que o desafio pede (${RL7[main].ic})` });
  m.forEach((i) => {
    const p = pref && pref[i];
    if (i == S.me || !p) return;
    if (ro[i] != p) {
      if ((S.rel[i] || 500) < 350) cf.push({ a: i, b: S.me, w: 1, t: `${mx7Nm(i)} queria ${RL7[p].ic} e ficou contrariada` });
      else ok.push({ w: 0, t: `${mx7Nm(i)} aceitou abrir mão de ${RL7[p].ic}` });
    } else ok.push({ w: 0.5, t: `${mx7Nm(i)} ganhou a função que queria` });
  });
  for (let x = 0; x < m.length; x++)
    for (let y = x + 1; y < m.length; y++) {
      const a = m[x],
        b = m[y];
      if (mx7Bad(a, b)) {
        const cp = S.t16 && S.t16.caps ? Object.values(S.t16.caps) : [],
          cap = cp.includes(a) ? a : cp.includes(b) ? b : -1;
        if (cap >= 0) cf.push({ a, b, w: 1.5, t: `🔥 ${mx7Nm(cap == a ? b : a)} não aceita ordens de ${mx7Nm(cap)}` });
        else cf.push({ a, b, w: 0.5, t: `🔥 ${mx7Nm(a)} × ${mx7Nm(b)}: clima tenso` });
      } else if (mx7Good(a, b)) ok.push({ w: 1, t: `🤝 ${mx7Nm(a)} e ${mx7Nm(b)} se ajudam` });
      if ((a == S.me || b == S.me) && (S.rom[a == S.me ? b : a] || 0) >= 70) ok.push({ w: 0.5, t: `💘 química com ${mx7Nm(a == S.me ? b : a)}` });
    }
  // 16.0 · com outra capitã, cada mudança na divisão dela é uma sugestão sua: ela reage
  const T7 = MX7.tm;
  if (T7 && T7.chefe != null && T7.base) {
    const cf0 = T7.chefe,
      rc = S.rel[cf0] || 500;
    m.forEach((i) => {
      const b0 = T7.base[i];
      if (!b0 || ro[i] == b0) return;
      const melhor = mx7RSt(i, ro[i]) >= mx7RSt(i, b0) + 4;
      if (melhor || rc >= 520) ok.push({ w: melhor ? 0.5 : 0, t: `${mx7Nm(cf0)} topou: ${mx7Nm(i)} em ${RL7[ro[i]].ic}` });
      else cf.push({ a: cf0, b: S.me, w: 1, t: `${mx7Nm(cf0)} não gostou de mexerem em ${mx7Nm(i)}` });
    });
  }
  let sf = 0.45;
  if (m.length > 1) {
    const ab = sh.ab != null ? (Q[sh.ab].s.pas + Q[sh.ab].s.atu) / 200 : 0.3,
      cl = sh.cl != null ? mx7RSt(sh.cl, main == "cap" ? "cena" : main) / 100 : 0.3;
    sf = (ab + cl) / 2;
    if (sh.ab === S.me && sh.cl === S.me && m.length > 1) cf.push({ a: S.me, b: -1, w: 1, t: "você pegou todos os destaques: o grupo torceu o nariz" });
    [sh.ab, sh.cl].forEach((i, k) => {
      if (i != null && i != S.me && mx7Bad(i, S.me) && !(k && sh.ab === sh.cl)) ok.push({ w: 0.5, t: `deu o palco a ${mx7Nm(i)}, mesmo de mal: elegância` });
    });
  }
  const cw = cf.reduce((a, c) => a + c.w, 0),
    ow = ok.reduce((a, c) => a + c.w, 0);
  return { fit, cf, ok, shine: sf, mod: Math.round(mx7Cl((fit - 0.6) * 25 + ow * 1.2 - cw * 2.5 + (sf - 0.6) * 10, -10, 10)) };
}
// colegas de outros grupos: distribuição automática (cada uma na sua melhor função livre)
function mx7AutoRoles(m, roles) {
  const ro = {},
    used = new Set();
  m.slice()
    .sort((a, b) => Math.max(...roles.map((r) => mx7RSt(b, r))) - Math.max(...roles.map((r) => mx7RSt(a, r))))
    .forEach((i) => {
      const r = roles.filter((r) => r == "apoio" || !used.has(r)).sort((x, y) => mx7RSt(i, y) - mx7RSt(i, x))[0];
      ro[i] = r;
      used.add(r);
    });
  return ro;
}
teamsScr = function () {
  gm("full");
  const g = {};
  S.qs.forEach((i) => (g[S.tm[i]] = g[S.tm[i]] || []).push(i));
  const roles = mx7Roles(),
    my = g[S.tm[S.me]] || [S.me],
    pref = {};
  my.forEach((i) => i != S.me && (pref[i] = mx7Pref(i, roles)));
  const ro = {};
  my.forEach((i) => (ro[i] = i == S.me ? roles[0] : pref[i]));
  // 11.0 · quem manda na divisão é a capitã: se não for você, a função que ela te deu pode ser negociada
  const cap = S.t16 && S.t16.caps && my.includes(S.t16.caps[S.tm[S.me]]) ? S.t16.caps[S.tm[S.me]] : null,
    chefe = cap != null && cap !== S.me ? cap : null;
  if (chefe != null) {
    const liv = mx7AutoRoles(my, roles);
    Object.assign(ro, liv);
    pref[S.me] = roles.slice().sort((a, b) => mx7RSt(S.me, b) - mx7RSt(S.me, a))[0];
  }
  const br = chefe != null ? my.slice().sort((a, b) => Q[b].s.pas + (b === chefe ? 12 : 0) - Q[a].s.pas - (a === chefe ? 12 : 0)) : null;
  MX7.tm = { g, roles, my, pref, ro, chefe, msg: "", sh: br ? { ab: br[0], cl: br[1] != null ? br[1] : br[0] } : { ab: S.me, cl: S.me } };
  MX7.tm.base = Object.assign({}, ro); // 16.0: a divisão inicial (da capitã, ou a sugerida) para desfazer e comparar
  MX7.tm.sh0 = Object.assign({}, MX7.tm.sh);
  const tc = document.getElementById("tcard"); // o letreiro do episódio não cobre a formação
  if (tc) tc.classList.remove("show");
  mx7TmRender();
};
function mx7TmRender() {
  const T = MX7.tm;
  if (!T) return;
  // 16.0 · tela enxuta: cada card mostra só o atributo de cada função (no próprio botão); todas as escolhas são clicáveis
  const ev = mx7TmEval(T.my, T.ro, T.sh, T.pref),
    solo = T.my.length < 2,
    fp = Math.round(ev.fit * 100),
    mud = T.my.some((i) => T.ro[i] != T.base[i]) || T.sh.ab !== T.sh0.ab || T.sh.cl !== T.sh0.cl,
    cap = (i) => (S.t16 && S.t16.caps && S.t16.caps[S.tm[i]] === i ? "👑 " : "");
  const card = (i) =>
    `<div class="mx7t-q${i == S.me ? " me" : ""}${T.ro[i] != T.base[i] ? " mud" : ""}">${av(Q[i], 56)}<div class=mx7t-qb><b>${cap(i)}${i == S.me ? "Você" : mx7Nm(i)}</b>${i != S.me && T.pref[i] ? `<small>quer ${RL7[T.pref[i]].ic} ${RL7[T.pref[i]].n}</small>` : "<small>&nbsp;</small>"}<div class=mx7t-rl role=radiogroup aria-label="Função de ${i == S.me ? "você" : mx7Nm(i)}">${T.roles
      .map((r) => {
        const v = r == "apoio" ? "" : Math.round(mx7RSt(i, r));
        return `<button type=button role=radio aria-checked=${T.ro[i] == r} class="${T.ro[i] == r ? "on" : ""}" onclick="mx7TmSet(${i},'${r}')" title="${RL7[r].n}${v ? " · " + v : ""}"><i aria-hidden=true>${RL7[r].ic}</i>${v ? `<em>${v}</em>` : ""}</button>`;
      })
      .join("")}</div></div></div>`;
  const lines = ev.cf
    .map((c) => `<li class=no>⚠ ${c.t}</li>`)
    .concat(ev.ok.filter((c) => c.w > 0).map((c) => `<li class=ok>✔ ${c.t}</li>`))
    .slice(0, 3);
  const tit = T.chefe != null ? `${mx7Nm(T.chefe)} é a capitã` : S.fmt == "duplas" ? "A sua dupla: quem faz o quê?" : "Divida as funções";
  const sub = T.chefe != null ? "Ela já dividiu. Mude o que quiser: cada mudança é uma sugestão sua, e ela reage." : `A prova pede ${RL7[T.roles[0]].ic} ${RL7[T.roles[0]].n} acima de tudo.`;
  A.innerHTML = `<div class=mx7t><h2>👥 ${tit}</h2><p class=mx7t-cf>${sub}</p>
<div class=mx7t-grid><div class=mx7t-my>${T.my.map(card).join("")}</div>
<div class=mx7t-side>${
    solo
      ? `<p class=sm>Sozinha neste grupo: escolha a sua função.</p>`
      : `<div class=mx7t-sh><b>⭐ Quem brilha</b>${["ab", "cl"].map((k) => `<div class=mx7t-shr role=radiogroup><span>${k == "ab" ? "Abertura" : "Clímax"}</span>${T.my.map((i) => `<button type=button role=radio aria-checked=${T.sh[k] === i} class="${T.sh[k] === i ? "on" : ""}" onclick="mx7TmSh('${k}',${i})">${i == S.me ? "você" : mx7Nm(i)}</button>`).join("")}</div>`).join("")}</div>`
  }<div class=mx7t-ev><div class=mx7t-bar><span>Encaixe</span><i style="--v:${fp}%"></i><b class=${ev.mod >= 0 ? "ok" : "no"}>${ev.mod > 0 ? "+" : ""}${ev.mod}</b></div><ul>${lines.join("") || "<li>Sem atritos à vista.</li>"}</ul></div></div></div>
<div class="c mx7t-act">${mud ? `<button class="btn ghost" onclick="mx7TmDes()">↺ Desfazer</button>` : ""}<button class=btn onclick="mx7TmGo()">✔ Confirmar e começar</button></div></div>`;
}
function mx7TmSet(i, r) {
  const T0 = MX7.tm;
  if (!T0 || !T0.my.includes(i) || !T0.roles.includes(r) || T0.ro[i] == r) return;
  T0.ro[i] = r;
  typeof snd == "function" && snd("tick");
  mx7TmRender();
}
function mx7TmDes() {
  const T0 = MX7.tm;
  if (!T0) return;
  T0.ro = Object.assign({}, T0.base);
  T0.sh = Object.assign({}, T0.sh0);
  mx7TmRender();
}
function mx7TmSh(k, i) {
  if (!MX7.tm || !MX7.tm.my.includes(i)) return;
  MX7.tm.sh[k] = i;
  typeof snd == "function" && snd("tick");
  mx7TmRender();
}
function mx7TmGo() {
  const T = MX7.tm;
  if (T) {
    const ev = mx7TmEval(T.my, T.ro, T.sh, T.pref),
      roles = Object.assign({}, T.ro),
      groups = {};
    Object.entries(T.g).forEach(([k, m]) => {
      if (m.includes(S.me)) return (groups[k] = { fit: +ev.fit.toFixed(2), mod: ev.mod });
      const r2 = mx7AutoRoles(m, T.roles);
      Object.assign(roles, r2);
      let cfn = 0;
      for (let x = 0; x < m.length; x++) for (let y = x + 1; y < m.length; y++) if (mx7Bad(m[x], m[y])) cfn++;
      const f = m.reduce((a, i) => a + mx7RSt(i, r2[i]) / 100, 0) / m.length;
      groups[k] = { fit: +f.toFixed(2), mod: Math.round(mx7Cl((f - 0.6) * 25 - cfn * 2.5, -10, 10)) };
    });
    if (T.chefe != null && T.base) {
      const n = T.my.filter((i) => T.ro[i] != T.base[i]).length,
        neg = ev.cf.filter((c) => c.a === T.chefe && c.b === S.me && /mexerem/.test(c.t)).length;
      if (n) S.rel[T.chefe] = Math.max(0, Math.min(1000, (S.rel[T.chefe] || 500) + (n - neg) * 6 - neg * 10));
    }
    S.mx7tm = mx7St().tm = {
      ep: S.ep,
      roles,
      shine: Object.assign({}, T.sh),
      fit: +ev.fit.toFixed(2),
      conflicts: ev.cf.map((c) => ({ a: c.a, b: c.b, t: c.t })),
      collab: ev.ok.filter((c) => c.w > 0).length,
      mod: ev.mod,
      me: T.ro[S.me],
      grp: T.my.slice(),
      groups,
    };
  }
  MX7.tm = null;
  mround();
}

// ---------- 5. AUDITORIA DOS MINIS ----------
// 📸 Foto Relâmpago (antes: seta no instante do clique, igual ao Paparazzi e à Coreografia Espelho).
// Agora: SEGURAR e SOLTAR. Segurar sobe a intensidade da pose, soltar baixa; no flash ela precisa
// estar na faixa do clima pedido (sutil, fierce, explosiva). A faixa estreita e o ritmo sobe.
GAMES.pose = function (o, cb) {
  o = o || {};
  const N = o.n || 5,
    sk = skf("pas"),
    me = qE(S.me, { x: 148, y: 132, fixed: 1, tag: 1 }),
    MO = [
      { n: "Sutil", ic: "🤍", c: 0.28 },
      { n: "Fierce", ic: "🐆", c: 0.57 },
      { n: "Explosiva", ic: "💥", c: 0.85 },
    ],
    ord = [0, 1, 2, 0, 1, 2, 0, 1, 2].sort(() => Math.random() - 0.5),
    g = { mx7: 1, tt: -3, title: o.title || "Faça a pose no ponto certo!", k: -1, sum: 0, ph: "", pt: 0, I: 0, pol: [], endD: 5 };
  const next = () => {
    g.k++;
    if (g.k >= N) {
      const p = g.sum / N;
      g.why = mx7Why([[g.best >= 2 ? `${g.best} fotos de capa` : "", 4], [g.over ? `${g.over} poses passaram do ponto` : "", -g.over * 3], [g.weak ? `${g.weak} poses fracas demais` : "", -g.weak * 3]], 3);
      return gFin(g, p, cb);
    }
    g.mo = MO[ord[g.k % ord.length]];
    g.hw = mx7Cl((0.11 - g.k * 0.007 - (S.dif || 0) * 0.008) * (1 + sk * 0.25), 0.05, 0.14);
    g.rate = 0.55 + g.k * 0.06 + (S.dif || 0) * 0.04;
    g.T = Math.max(1.5, 2.6 - g.k * 0.14) * (1 + sk * 0.12);
    g.ph = "cd";
    g.pt = g.T;
    me.badge = null;
  };
  const shot = () => {
    const d = Math.abs(g.I - g.mo.c),
      v = d <= g.hw ? Math.round(100 - (d / g.hw) * 25) : Math.round(Math.max(0, 55 - (d - g.hw) * 260));
    g.sum += v;
    if (v >= 90) g.best = (g.best || 0) + 1;
    if (v < 60 && g.I > g.mo.c) g.over = (g.over || 0) + 1;
    if (v < 60 && g.I < g.mo.c) g.weak = (g.weak || 0) + 1;
    WD.flash = 0.25;
    snd(v >= 60 ? "hit" : "miss");
    me.badge = v;
    me.bcol = v > 75 ? "#3ddc97" : v > 45 ? "#ffd24a" : "#ff9f43";
    g.pol.push({ fr: me.sfr || 0, dir: 0, v, rot: R(-0.1, 0.1), t: 0, cap: v >= 90 ? "CAPA!" : v >= 60 ? "linda!" : g.I > g.mo.c ? "careta…" : "apagada…" });
    if (v >= 90 && !g.cap1) {
      g.cap1 = 1;
      gCut("CAPA DE REVISTA!", "#ffd24a", S.me, me.sfr || 33);
    }
    gFB(g, v >= 90 ? "CAPA DE REVISTA!" : v >= 60 ? "LINDA!" : g.I > g.mo.c ? "PASSOU DO PONTO!" : "SEM POSE!", v >= 60 ? "#ffd24a" : "#ff9f43", 0.7);
    g.ph = "gap";
    g.pt = 0.9;
  };
  const cam = { id: "ph", q: { o: JG[2].o }, x: 268, y: 150, dir: 1, fixed: 1, tag: 1, name: "Fotógrafa" };
  world({
    kind: "game",
    cine: 1,
    ttl: o.ttl || "FOTO RELÂMPAGO",
    bg: bgSet,
    fx: (X, t, W) => {
      fxSet(X, t, W);
      // a câmera com 3 lâmpadas da contagem
      F(X, 233, 139, 2, 16, "#555566");
      F(X, 229, 153, 10, 2, "#555566");
      F(X, 226, 128, 16, 11, "#1b1226");
      F(X, 220, 131, 7, 6, "#7fb8d8");
      const on = g.ph == "cd" ? Math.ceil((g.pt / g.T) * 3) : 0;
      for (let k = 0; k < 3; k++) F(X, 227 + k * 5, 124, 3, 3, k < on ? "#ffd24a" : "#3a2a52");
    },
    ents: [me, cam],
    hint: "",
    onKey: (k, e) => {
      if (k == "e" || k == " " || k == "enter") {
        KEY[k] = 1;
        return 1;
      }
      return GK[k] != null ? 1 : 0;
    },
    tick: (W, dt) => {
      if (gTick(g, dt)) return;
      if (g.tt < 0) return;
      if (g.k < 0) next();
      g.pt -= dt;
      if (g.ph == "cd") {
        if (mx7Held()) g.I = Math.min(1.05, g.I + g.rate * dt);
        else g.I = Math.max(0, g.I - (0.45 + g.k * 0.04) * dt);
        if (g.pt <= 0) shot();
      } else if (g.ph == "gap") {
        g.I = Math.max(0, g.I - dt * 1.5);
        if (g.pt <= 0) next();
      }
      me.sfr = g.I < 0.2 ? 0 : g.I < 0.45 ? 31 : g.I < 0.72 ? 30 : 33;
      me.pose = g.I < 0.2 ? 0 : g.I < 0.72 ? 3 : 4;
      me.jy = g.I > 0.9 ? Math.abs(Math.sin(g.tt * 20)) * 2 : 0;
    },
    ui: (X, W, SP) => {
      const v = gVis();
      txtC(X, `foto ${Math.max(1, Math.min(N, g.k + 1))}/${N}`, v.cw / 2, v.t + 34, "#ffd24a", 18);
      if ((g.ph == "cd" || g.ph == "gap") && g.mo) {
        const [mx, mt] = SP(me.x + 26, me.y - 60),
          [, mb] = SP(me.x + 26, me.y - 4),
          h = mb - mt,
          [hx, hy] = SP(me.x, me.y - 70);
        X.fillStyle = "#12031c";
        X.fillRect(mx - 9, mt - 3, 18, h + 6);
        X.fillStyle = "#3ddc9766";
        X.fillRect(mx - 6, mb - (g.mo.c + g.hw) * h, 12, g.hw * 2 * h);
        X.fillStyle = "#ffd24a";
        const fh = mx7Cl(g.I, 0, 1) * h;
        X.fillRect(mx - 4, mb - fh, 8, fh);
        X.fillStyle = "#ffffff";
        X.fillRect(mx - 8, Math.round(mb - fh) - 1, 16, 2);
        txtC(X, g.mo.ic + " " + g.mo.n, hx, hy - 8, "#ffffff", 24);
      }
      gPolaroids(X, g, me, v);
      gOver(X, g);
    },
  });
  WD.g = g;
};

// 📷 Paparazzi (antes: uma câmera por vez, só virar). Agora 3 tipos de rodada:
//   • uma câmera de revista (vermelha);
//   • sequência: duas revistas seguidas, vire de uma para a outra;
//   • fofoca: a câmera verde-limão dispara primeiro e é justamente a que você está olhando: fuja dela.
GAMES.papa = function (o, cb) {
  o = o || {};
  const N = o.n || 10,
    sk = skf("pas"),
    me = qE(S.me, { x: 160, y: 124, fixed: 1, tag: 1 }),
    CAM = [
      [56, 124],
      [160, 58],
      [160, 176],
      [264, 124],
    ],
    g = { mx7: 1, tt: -3, title: o.title || "Vire para a câmera certa!", k: -1, sum: 0, cnt: 0, ev: [], f: -1, rt: 0, fofOk: 0, fofBad: 0, miss: 0, endD: 5 };
  const next = () => {
    g.k++;
    if (g.k >= N) {
      g.why = mx7Why([[g.cnt && g.sum / g.cnt >= 80 ? "reflexo de estrela" : "", 4], [g.fofBad ? `${g.fofBad} fotos de fofoca` : g.fofOk ? "driblou a fofoca" : "", g.fofBad ? -g.fofBad * 4 : 3], [g.miss ? `${g.miss} cliques de costas` : "", -g.miss * 2]], 3);
      return gFin(g, g.sum / Math.max(1, g.cnt), cb);
    }
    const W0 = Math.max(0.5, 1.05 - g.k * 0.04 - (S.ep || 0) * 0.02) * (1 + sk * 0.3),
      r = Math.random(),
      ty = g.k < 2 ? "one" : r < 0.45 ? "one" : r < 0.75 ? "chain" : "fof",
      c1 = Math.floor(Math.random() * 4),
      c2 = (c1 + 1 + Math.floor(Math.random() * 3)) % 4;
    g.rt = g.tt;
    g.W0 = W0;
    if (ty == "one") g.ev = [{ c: c1, m: 1, at: g.tt + W0 }];
    else if (ty == "chain") g.ev = [{ c: c1, m: 1, at: g.tt + W0 }, { c: c2, m: 1, at: g.tt + W0 + 0.6 }];
    else {
      const cf = g.f >= 0 ? g.f : c1,
        cm = (cf + 1 + Math.floor(Math.random() * 3)) % 4;
      g.ev = [{ c: cf, m: 0, at: g.tt + W0 * 0.85 }, { c: cm, m: 1, at: g.tt + W0 * 1.25 }];
    }
    g.ph = "warn";
  };
  const turn = (l) => {
    if (g.tt < 0) return 1;
    if (g.f != l) g.tl = g.tt;
    g.f = l;
    me.pose = l == 1 ? 3 : 4;
    me.dir = l == 0 ? 1 : l == 3 ? 2 : l == 1 ? 3 : 0;
    return 1;
  };
  world({
    kind: "game",
    cine: 1,
    ttl: "PAPARAZZI",
    bg: bgSet,
    fx: (X, t, W) => {
      fxSet(X, t, W);
      CAM.forEach(([x, y], i) => {
        const e = g.ph == "warn" && g.ev.find((e) => !e.d && e.c == i),
          fof = e && !e.m,
          rate = e ? 14 + 30 * (1 - Math.max(0, e.at - g.tt) / g.W0) : 0,
          bl = e && Math.sin(t * rate) > 0;
        F(X, x - 7, y - 14, 14, 9, fof ? "#3d4a12" : "#1b1226");
        F(X, x - 3, y - 17, 6, 3, fof ? "#6b7f1c" : "#333344");
        F(X, x - 2, y - 11, 4, 4, fof ? "#d8ff5a" : "#7fb8d8");
        F(X, x + 4, y - 13, 2, 2, bl ? (fof ? "#b6ff3b" : "#ff2d55") : "#2a0a12");
        if (e) glow(X, x, y - 10, 14, fof ? "#b6ff3b" : "#ff2d55", 0.35);
      });
    },
    ents: [me],
    hint: "",
    onKey: (k) => {
      const l = GK[k];
      return l == null ? 0 : turn(l);
    },
    tap: (x, y) => {
      const dx = x - me.x,
        dy = y - (me.y - 24);
      turn(Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 0 : 3) : dy < 0 ? 1 : 2);
    },
    tick: (W, dt) => {
      if (gTick(g, dt)) return;
      if (g.tt < 0) return;
      if (g.k < 0) next();
      if (g.ph == "warn") {
        g.ev.forEach((e) => {
          if (e.d || g.tt < e.at) return;
          e.d = 1;
          W.flash = 0.2;
          const face = g.f == e.c;
          if (e.m) {
            g.cnt++;
            const re = g.tl != null && g.tl > g.rt ? (g.tl - g.rt) / g.W0 : 0.3,
              v = face ? Math.round(100 - Math.min(60, re * 45)) : 0;
            g.sum += v;
            if (!face) g.miss++;
            snd(face ? "hit" : "miss");
            me.badge = v;
            me.bcol = face ? "#3ddc97" : "#ff2d55";
            gFB(g, face ? P(["CLICK! ✨", "CAPA!", "LINDA!"]) : "DE COSTAS PRA FOTO!", face ? "#ffd24a" : "#ff2d55", 0.45);
            g.rt = g.tt;
          } else if (face) {
            g.fofBad++;
            g.cnt++;
            g.sum += 0;
            snd("miss");
            gFB(g, "FOTO DE FOFOCA!", "#ff2d55", 0.6);
          } else {
            g.fofOk++;
            gFB(g, "DRIBLOU A FOFOCA!", "#3ddc97", 0.45);
          }
        });
        if (g.ev.every((e) => e.d)) {
          g.ph = "gap";
          g.pt = 0.35;
        }
      } else if (g.ph == "gap") {
        g.pt -= dt;
        if (g.pt <= 0) next();
      }
    },
    ui: (X) => {
      const v = gVis();
      txtC(X, `rodada ${Math.max(1, Math.min(N, g.k + 1))}/${N}`, v.cw / 2, v.t + 34, "#ffd24a", 18);
      gOver(X, g);
    },
  });
  WD.g = g;
};

// 🪞 Coreografia Espelho (antes: Simon com setas). Agora as rodadas com a moldura de espelho
// pedem o lado DELA: ◀ vira ▶ e ▶ vira ◀. Rodadas crescem e alternam normal/espelho.
GAMES.memo = function (o, cb) {
  o = o || {};
  const RN2 = o.n || 3,
    host = { id: "host", q: { o: JG[3].o }, x: 112, y: 124, dir: 0, fixed: 1, tag: 1, name: "Coreógrafa" },
    me = qE(S.me, { x: 208, y: 124, fixed: 1, tag: 1 }),
    g = { mx7: 1, tt: -3, title: o.title || "Repita a coreografia!", r: -1, seq: [], ph: "", pt: 0, i: 0, sum: 0, mir: 0, mOk: 0, mN: 0, endD: 5 },
    PZ2 = (e, l) => {
      e.pose = l == 1 ? 3 : 4;
      e.dir = l == 0 ? 1 : l == 3 ? 2 : 0;
      e.jy = 4;
    },
    FL = (l) => (l == 0 ? 3 : l == 3 ? 0 : l);
  const round = () => {
    g.r++;
    if (g.r >= RN2) {
      const p = (g.sum / RN2) * 100;
      g.why = mx7Why([[p >= 85 ? "memória afiada" : p < 50 ? "a sequência escapou" : "", (p - 65) / 4], [g.mN ? (g.mOk == g.mN ? "não caiu na armadilha do espelho" : "o espelho confundiu você") : "", g.mOk == g.mN ? 4 : -4]], 3);
      return gFin(g, p, cb);
    }
    const len = 3 + g.r + Math.floor((S.dif || 0) / 2);
    g.mir = g.r % 2 == 1 || (RN2 > 2 && g.r == RN2 - 1 && Math.random() < 0.5);
    if (g.mir) g.mN++;
    g.seq = Array.from({ length: len }, () => Math.floor(Math.random() * 4));
    if (g.mir && !g.seq.some((l) => l == 0 || l == 3)) g.seq[0] = Math.random() < 0.5 ? 0 : 3;
    g.ph = "show";
    g.i = -1;
    g.pt = g.mir ? 1.1 : 0.6;
    g.spd = Math.max(0.32, 0.62 - g.r * 0.06 - (S.ep || 0) * 0.015) * (1 + skf("dan") * 0.2);
    if (g.mir) gFB(g, "🪞 ESPELHO!", "#cfd8e8", 0.9);
    say("host", g.mir ? "Espelho! Estou de frente pra você: o meu ◀ é o seu ▶." : P(["Presta atenção!", "Olha o meu pé!", "Cinco, seis, sete, oito!"]), 1);
    me.pose = 0;
  };
  const press = (l) => {
    if (g.ph != "you") return 1;
    PZ2(me, l);
    g.lt = 0;
    const want = g.mir ? FL(g.seq[g.i]) : g.seq[g.i];
    if (l == want) {
      g.i++;
      snd("hit");
      if (g.i >= g.seq.length) {
        g.sum += 1;
        if (g.mir) g.mOk++;
        g.ph = "ok";
        g.pt = 1;
        gFB(g, "PERFEITO!", "#3ddc97", 0.8);
        confetti(WD, 20, me.x - 20, me.x + 20, 60);
      }
    } else {
      g.sum += g.i / g.seq.length;
      g.ph = "ok";
      g.pt = 1.1;
      snd("miss");
      gFB(g, g.mir && l == g.seq[g.i] ? "ERA O LADO DELA!" : "ERROU O PASSO!", "#ff2d55", 0.8);
    }
    return 1;
  };
  world({
    kind: "game",
    cine: 1,
    bg: bgStage,
    fx: (X, t, W) => {
      fxStage(X, t, W);
      if (g.mir && g.ph != "") {
        // moldura de espelho prateada em volta da coreógrafa
        const x = host.x,
          y = host.y;
        F(X, x - 17, y - 66, 34, 3, "#cfd8e8");
        F(X, x - 17, y - 66, 3, 68, "#cfd8e8");
        F(X, x + 14, y - 66, 3, 68, "#cfd8e8");
        F(X, x - 15, y - 64, 2, 10, "#ffffff");
        F(X, x - 19, y - 68, 38, 1, "#8a94a8");
      }
    },
    top: topStage,
    spots: () => [
      [host.x, host.y],
      [me.x, me.y],
    ],
    ents: [host, me],
    hint: "",
    onKey: (k) => {
      const l = GK[k];
      if (l == null) return 0;
      press(l);
      return 1;
    },
    tap: (x, y) => {
      const dx = x - me.x,
        dy = y - (me.y - 24);
      press(Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 0 : 3) : dy < 0 ? 1 : 2);
    },
    tick: (W, dt) => {
      if (gTick(g, dt)) return;
      if (g.tt < 0) return;
      if (g.r < 0) round();
      g.pt -= dt;
      const he = W.ents.find((e) => e.id == "host");
      if (g.ph == "show" && g.pt <= 0) {
        g.i++;
        if (g.i < g.seq.length) {
          PZ2(he, g.seq[g.i]);
          snd("tick");
          g.pt = g.spd;
        } else {
          he.pose = 0;
          he.dir = 0;
          he.jy = 0;
          g.ph = "you";
          g.i = 0;
          g.lt = 0;
          say("host", "Sua vez!", 1);
        }
      }
      if (g.ph == "show" && g.pt < g.spd * 0.4) he.jy = 0;
      if (g.ph == "you") {
        g.lt += dt;
        if (g.lt > 2.2) {
          g.sum += g.i / g.seq.length;
          g.ph = "ok";
          g.pt = 1;
          gFB(g, "TRAVOU!", "#ff9f43", 0.8);
        }
      }
      if (g.ph == "ok" && g.pt <= 0) round();
      if (me.jy > 0) me.jy = Math.max(0, me.jy - dt * 20);
    },
    ui: (X, W, SP) => {
      const v = gVis();
      txtC(X, `rodada ${Math.max(1, Math.min(RN2, g.r + 1))}/${RN2}`, v.cw / 2, v.t + 34, "#ffd24a", 18);
      if (g.ph == "show" && g.i >= 0 && g.i < g.seq.length) {
        const he = W.ents.find((e) => e.id == "host"),
          [x, y] = SP(he.x, he.y - 74);
        txtC(X, AR[g.seq[g.i]], x, y, g.mir ? "#cfd8e8" : "#ffd24a", 40);
        // 8.0: no espelho, cada passo dela já mostra a tecla que vale para você
        if (g.mir) txtC(X, "você: " + AR[FL(g.seq[g.i])], x, y + 26, "#3ddc97", 20);
      }
      // 8.0: a regra do espelho fica na tela enquanto a rodada de espelho dura
      if (g.mir && (g.ph == "show" || g.ph == "you")) {
        const bw = Math.min(560, v.cw - 24),
          bx = v.cw / 2 - bw / 2,
          by = v.b - 66;
        X.fillStyle = "#0b0214e6";
        X.fillRect(bx, by, bw, 50);
        X.fillStyle = "#cfd8e8";
        X.fillRect(bx, by, bw, 3);
        txtC(X, "🪞 RODADA ESPELHO · ela está de frente para você", v.cw / 2, by + 21, "#cfd8e8", 17);
        txtC(X, `${AR[0]} vira ${AR[3]}  ·  ${AR[3]} vira ${AR[0]}  ·  ${AR[1]} e ${AR[2]} não mudam`, v.cw / 2, by + 42, "#ffffff", 17);
      }
      if (g.ph == "you") {
        const [x, y] = SP(me.x, me.y - 70);
        txtC(X, "?".repeat(Math.max(0, g.seq.length - g.i)), x, y, "#ffffff", 28);
        txtC(X, g.seq.slice(0, g.i).map((l) => AR[g.mir ? FL(l) : l]).join(" "), x, y + 26, "#3ddc97", 22);
      }
      gOver(X, g);
    },
  });
  WD.g = g;
};

// === SALTO (gerado) ===
// 👠 Corrida do Salto 15 (4.3): gerado a partir do gSalto (avatar.js) por scratchpad/v43/musica/gensalto.js.
// Saíram as estrelas no ar (coletar sem propósito). Entraram faixas penduradas: embaixo delas NÃO se pula.
// Ler o que vem (chão = pular, alto = ficar no chão) é a decisão; segurar o pulo continua valendo nos duplos.
GAMES.salto=function(o,cb){o=o||{};const T=o.t||18,sk=skf('dan'),me=qE(S.me,{x:84,y:134,fixed:1,tag:1,dir:2}),gt=GAITS4[gaitOf(me.q,me.o2)]||GAITS4.neutra,
 g={tt:-3,title:'Não caia do salto!',ob:[],sp:1.2,hits:0,stars:0,under:0,endD:5,mx7:1,close:0,combo:0,best:0,vy:0,scr:0,wp:0,st:'run',stT:0,buf:0,inv:0,slow:1,th:0,fin:0},
 HH={bolsa:13,poca:4,cone:11,salto:12,duplo:12},KD2=['bolsa','poca','cone','salto'],
 held=()=>g.th>0||KEY[' ']||KEY['arrowup']||KEY['w']||KEY['e']||KEY['enter'],
 dust=(n,vx)=>{for(let i=0;i<n;i++)WD.parts.push({x:me.x+R(-5,5),y:134-R(0,2),vx:R(-25,5)+(vx||0),vy:R(-22,-6),g:40,c:P(['#d9c9ff','#b8a6e8','#ffffff']),l:R(.25,.45)})},
 jump=()=>{if(g.tt<0||g.endT!=null||g.fin)return 1;if(g.st=='run'||g.st=='land'){g.st='crouch';g.stT=.06}else g.buf=.14;return 1};
world({kind:'game',cine:1,bg:bgStage,fx:(X,t,W)=>{fxStage(X,t,W);
  // fundo em camadas (paralaxe): fotógrafos ao longe, postes de corda no meio, faixas no chão na frente
  const o1=Math.floor(g.scr*.3)%40;for(let x=-o1;x<340;x+=40){const fl=Math.sin(t*3+x*.7)>.97;F(X,x,98,6,8,'#2a1d3d');F(X,x+1,94,4,4,'#3a2a52');F(X,x+5,99,3,2,'#1b1226');if(fl)glow(X,x+6,99,12,'#ffffff',.55)}
  const o2=Math.floor(g.scr*.7)%64;for(let x=-o2;x<340;x+=64){F(X,x,112,2,14,'#ffd24a');F(X,x-1,111,4,2,'#fff1a8');for(let k=0;k<62;k+=2)F(X,x+2+k,114+Math.round(Math.sin(k/62*Math.PI)*4),2,1,'#c01f5a')}
  const off=Math.floor(g.scr)%24;for(let x=-off;x<320;x+=24)F(X,x,140,12,1,'#ffd24a66');
  // linha de chegada
  if(g.tt>T-2.2&&g.tt>0){const fx=Math.round(me.x+(T-g.tt)*(g.spd||100));for(let y=96;y<141;y+=4)for(let k=0;k<2;k++)F(X,fx+k*3,y+(k?2:0),3,2,(y/4+k)%2?'#ffffff':'#12031c');F(X,fx-1,92,8,4,'#ff2bd6')}
  g.ob.forEach(b=>{const x=Math.round(b.x),y=b.air?Math.round(134-b.h):Math.round(134-(b.fy||0));if(b.done&&b.air)return;if(b.air){if(b.done&&!b.bk)return;const hy=71-b.cl;F(X,x,92,1,hy-102,'#8a7aa8');F(X,x-9,hy-10,18,10,b.bk?'#7a3050':'#ff2bd6');F(X,x-9,hy-10,18,2,'#ff7ae6');for(let k=0;k<6;k++)F(X,x-8+k*3,hy,2,2,'#ffd24a');return}
   X.save();if(b.rot){X.translate(x,y-5);X.rotate(b.rot);X.translate(-x,-(y-5))}
   if(b.k=='bolsa'){F(X,x-6,y-9,12,9,'#ff2bd6');F(X,x-4,y-13,8,2,'#c01f5a');F(X,x-4,y-12,1,3,'#c01f5a');F(X,x+3,y-12,1,3,'#c01f5a');F(X,x-1,y-6,2,2,'#ffd24a');F(X,x-6,y-9,12,1,'#ff7ae6')}
   else if(b.k=='poca'){F(X,x-9,y-2,18,3,'#4a8cff');F(X,x-6,y-3,12,1,'#8ad4ff');if(Math.sin(t*8+x)>.6)F(X,x-3+Math.round(Math.sin(t*3)*4),y-2,2,1,'#ffffff')}
   else if(b.k=='cone'){for(let k=0;k<10;k++)F(X,x-1-Math.floor(k/2),y-10+k,3+Math.floor(k/2)*2,1,k%4<2?'#ff7a00':'#ffffff')}
   else{F(X,x-6,y-4,12,4,'#111111');F(X,x+3,y-12,3,8,'#111111');F(X,x-6,y-6,6,2,'#e0103a');F(X,x-5,y-4,3,1,'#555566')}
   X.restore()})},
 top:topStage,judges:0,spots:()=>[[me.x,me.y]],ents:[me],hint:'',
 onKey:k=>{if(k=='arrowup'||k=='w'||k=='e'||k==' '||k=='enter'){KEY[k]=1;return jump()}return 0},tap:()=>{g.th=.16;return jump()},
 tick:(W,dt)=>{me.pose=0;if(gTick(g,dt)){me.sfr=g.fin?33:me.sfr||20;return}if(g.tt<0){me.sfr=20+Math.floor(W.t*1.6)%4;return}
  g.slow=Math.min(1,g.slow+dt*.8);const spd=(95+g.tt*4.5+(S.ep||0)*5)*g.slow;g.spd=spd;g.scr+=spd*dt;g.th-=dt;g.buf-=dt;g.inv-=dt;g.stT-=dt;
  // estados da queen
  if(g.st=='crouch'){if(g.stT<=0){g.st='air';g.vy=150*(1+sk*.08);snd('tick');dust(4,-10)}}
  else if(g.st=='air'){const up=g.vy>0;g.vy-=(up&&held()?285:560)*dt;me.jy=(me.jy||0)+g.vy*dt;if(me.jy<=0){me.jy=0;g.vy=0;g.st='land';g.stT=.11;dust(6);if(g.buf>0){g.st='crouch';g.stT=.04}}}
  else if(g.st=='trip'){if(g.stT<=0)g.st='run'}
  else if(g.st=='land'){if(g.stT<=0)g.st='run'}
  if(g.st!='air'&&g.st!='trip')me.jy=0;
  // quadro: corrida amarrada ao chão (o pé não patina) · pulo pela velocidade vertical
  if(g.st=='run'){g.wp+=spd*dt/(gt.step*1.25);me.sfr=10+Math.floor(g.wp)%8;if(Math.floor(g.wp)%4==0&&Math.random()<dt*6)WD.parts.push({x:me.x+4,y:133,vx:-spd*.3,vy:-8,c:'#b8a6e8',l:.25})}
  else if(g.st=='crouch')me.sfr=40;
  else if(g.st=='land')me.sfr=44;
  else if(g.st=='trip'){me.sfr=45;me.jy=Math.max(0,(me.jy||0)-dt*60)}
  else me.sfr=g.vy>45?41:g.vy>-45?42:43;
  me.alpha=g.inv>0?(Math.floor(g.inv*14)%2?.45:1):1;
  // obstáculos: mais frequentes e às vezes em dupla com o tempo
  g.sp-=dt;if(g.sp<=0&&g.tt<T-2.4){g.sp=R(.8,1.4)/(1+g.tt/40);const r=Math.random();if(r<.28)g.ob.push({x:335,air:1,cl:R(6,12)});else{g.ob.push({x:335,k:P(KD2)});if(g.tt>T*.45&&r>.8)g.ob.push({x:349,k:P(['poca','cone'])})}}
  g.ob.forEach(b=>{b.x-=(b.fly?spd*.4:spd)*dt;if(b.fly){b.fy+=b.fvy*dt;b.fvy-=300*dt;b.rot+=dt*10;if(b.fy<-10)b.gone=1;return}
   if(b.done)return;const dx=Math.abs(b.x-me.x);
   if(b.air){if(dx<8&&me.jy>b.cl&&g.inv<=0&&!b.done){b.done=1;b.bk=1;g.hits++;g.bonk=(g.bonk||0)+1;g.combo=0;g.st='trip';g.stT=.45;g.inv=.9;g.slow=.55;snd('miss');W.flash=.15;typeof fxShake=='function'&&fxShake(3,.25);gFB(g,'BATEU NA FAIXA!','#ff2d55',.6)}else if(b.x<me.x-8&&!b.done){b.done=1;if(g.inv>0)return;g.under++;g.combo++;g.best=Math.max(g.best,g.combo);gFB(g,'POR BAIXO!','#3ddc97',.45)}return}
   const hh=HH[b.k]||10;
   if(dx<6){b.min=Math.min(b.min==null?99:b.min,me.jy-hh);if(me.jy<hh-1&&g.inv<=0){b.done=1;b.fly=1;b.fy=0;b.fvy=110;b.rot=0;g.hits++;g.combo=0;g.st='trip';g.stT=.45;g.inv=.9;g.slow=.55;snd('miss');W.flash=.15;typeof fxShake=='function'&&fxShake(3,.25);say(S.me,P(['Ai, meu salto!','Opa, opa!','Quem colocou isso aqui?!','😵']),1);gFB(g,'TROPEÇOU!','#ff2d55',.6)}else if(me.jy<hh-1)b.gh=1/* 3.7.2: atravessou invencível: não conta */}
   else if(b.x<me.x-6){b.done=1;if(b.gh)return;g.combo++;g.best=Math.max(g.best,g.combo);
    if(b.min!=null&&b.min<4){g.close++;gFB(g,'POR UM FIO!','#ff9f43',.6);gSlow(.35,.28);camZoom(1.18,me.x,me.y-30,.45)}else gFB(g,g.combo>2?'LIMPO ×'+g.combo:'LIMPO!','#3ddc97',.45);
    if(g.combo>0&&g.combo%6==0){gCut('SALTO DE OURO ×'+g.combo,'#ffd24a',S.me,33);confetti(W,25,me.x-30,me.x+30,70)}}});
  g.ob=g.ob.filter(b=>b.x>-20&&!b.gone);
  if(g.tt>=T&&!g.fin){g.fin=1;me.jy=0;me.sfr=33;me.alpha=1;confetti(W,40,me.x-40,me.x+40,60);g.why=mx7Why([[g.hits?`${g.hits} tropeços`:"nenhum tropeço",g.hits?-g.hits*5:5],[g.bonk?`pulou embaixo da faixa ${g.bonk}x`:g.under>=2?"leu as faixas no alto":"",g.bonk?-g.bonk*4:3],[g.close?`${g.close} passagens por um fio`:"",g.close]],3);gFin(g,100-g.hits*14+g.under*2+g.close*2+Math.min(6,g.best),cb)}},
 ui:X=>{const v=gVis(),p=Math.max(0,Math.min(1,g.tt/T));txtC(X,`⏱ ${Math.max(0,T-Math.max(0,g.tt)).toFixed(0)}s · tropeços ${g.hits}`+(g.combo>1?` · sequência ${g.combo}`:''),v.cw/2,v.t+34,'#ffd24a',20);
  if(g.tt>0&&g.endT==null){const w=Math.min(420,v.cw*.5),x0=v.cw/2-w/2,y=v.t+44;X.fillStyle='#12031ccc';X.fillRect(x0-2,y-2,w+4,10);X.fillStyle='#ff2bd6';X.fillRect(x0,y,w*p,6);txtC(X,'👠',x0+w*p,y+14,'#fff',16);txtC(X,'🏁',x0+w+12,y+10,'#fff',16)}
  gOver(X,g)}});WD.g=g};
// === /SALTO ===

// ---------- 6. LIGAÇÕES: episódios, fichas do cartão, plano sem repetição, controles ----------
// episódios (EPN em avatar.js, MAXIK em scenes.js)
{
  const ep = (t) => EPN.find((e) => e.t == t);
  const gg = ep("Girl Group"),
    tl = ep("Show de Talentos"),
    sb = ep("Escola de Samba");
  // _sy0 é a cópia que o plano da temporada (story.js, syGRestore) restaura
  const set = (e, x) => {
    if (!e) return;
    e.xk = x;
    if (e._sy0) e._sy0.xk = x;
  };
  set(gg, ["canto7", { v: "girl", title: "Gravem o hino do grupo!" }]);
  set(tl, ["canto7", { v: "talento", title: "Seu número de talento: a voz!" }]);
  set(sb, ["coreo7", { v: "samba", title: "Samba no pé na avenida!" }]);
  MAXIK[2] = ["coreo7", { v: "musical", canto: 1, title: "Musical: dance e cante!" }];
  MAXIK[7] = ["coreo7", { v: "final", title: "Número final!" }];
}
// fichas do cartão de introdução (mg4.js)
Object.assign(MG4S, {
  canto7: {
    ic: "🎤",
    n: "Número Vocal",
    cat: "ritmo",
    obj: "Cante na altura certa, sustente as barras, respire no 💨 e brilhe no clímax.",
    r: ["Antes: escolha estilo, interpretação e o risco do clímax.", "↑ ↓ trocam a altura da voz: grave, médio, agudo.", "Aperte nas notas, segure nas barras e solte no 💨 para respirar."],
    k: [["↑ ↓", "altura da voz"], ["E", "cantar (segure nas barras)"]],
    demo: "voz7",
    go: "SOLTA A VOZ!",
    rk: ["Voz de diva", "Segurou a nota", "Desafinou geral"],
  },
  coreo7: {
    ic: "💃",
    n: "Coreografia",
    cat: "criacao",
    obj: "Monte a rotina e execute cada passo no tempo.",
    r: ["Antes: escolha os blocos. ★★★ vale mais, mas some da tela.", "No 5-6-7-8, decore os passos do bloco.", "Aperte cada seta no tempo e feche com o destaque."],
    k: [["← ↑ ↓ →", "os passos, no tempo"], ["E", "destaque (no drop: segure e solte)"]],
    demo: "coreo7",
    go: "CINCO, SEIS, SETE, OITO!",
    rk: ["Coreografia histórica", "Rotina bem dançada", "Tropeçou na rotina"],
  },
});
Object.assign(MG4S.pose, {
  vk: "pose:43",
  obj: "Segure para dar intensidade à pose; no flash, ela precisa estar na faixa verde.",
  r: ["A fotógrafa pede um clima: sutil, fierce ou explosiva.", "Segure para subir a intensidade, solte para baixar.", "As lâmpadas da câmera contam até o flash."],
  k: [["E", "segure: intensidade"]],
  demo: "pose7",
});
Object.assign(MG4S.papa, {
  vk: "papa:43",
  obj: "Vire para a câmera vermelha antes do clique. A verde-limão é fofoca: fuja dela.",
  r: ["A câmera que vai disparar pisca, cada vez mais rápido.", "Às vezes vêm duas seguidas: vire de uma para a outra.", "A verde-limão é da fofoca: não esteja olhando para ela."],
});
Object.assign(MG4S.memo, {
  vk: "memo:43",
  obj: "Repita os passos da coreógrafa, na mesma ordem.",
  r: ["Ela mostra os passos, um de cada vez; depois é a sua vez de repetir tudo.", "Rodada com moldura prateada = ESPELHO: ela está de frente para você, então o ◀ dela é o seu ▶ (e o ▶ dela é o seu ◀). ▲ e ▼ não mudam.", "Na rodada espelho, embaixo de cada passo dela aparece a tecla que vale para você."],
});
Object.assign(MG4S.salto, {
  vk: "salto:43",
  obj: "Pule o que está no chão e passe por baixo das faixas.",
  r: ["Sua queen corre sozinha.", "Segure o pulo para ir mais alto.", "Faixa pendurada no alto: não pule."],
});
Object.assign(MG4SV, {
  "canto7:girl": { n: "Hino do Girl Group" },
  "canto7:talento": { n: "Show de Talentos: a Voz" },
  "canto7:musical": { n: "Musical: a Parte Cantada" },
  "canto7:final": { n: "Número Final: ao Vivo" },
  "coreo7:samba": { n: "Samba na Avenida", go: "OLHA O APITO!" },
  "coreo7:musical": { n: "Musical: a Coreografia" },
  "coreo7:final": { n: "Número Final" },
});
// plano de jogos: as provas novas entram no catálogo e na final
Object.assign(MG4MX, { canto7: [["canto7", { v: "talento" }]], coreo7: [["coreo7", { v: "musical" }]] });
MG4FIN.xk.splice(0, MG4FIN.xk.length, [["canto7", { v: "final", title: "Número final: ao vivo!" }], 5], [["memo", { n: 6, title: "Coreografia final!" }], 6]);
if (typeof SYFAM != "undefined") Object.assign(SYFAM, { canto7: "voz", coreo7: "mov" });
Object.assign(SKMAP, {
  canto7: ["lip", "a janela de acerto fica maior (dança dá fôlego, atuação dá presença)"],
  coreo7: ["dan", "as janelas de tempo ficam maiores e o time acompanha melhor"],
  pose: ["pas", "a faixa certa fica maior e o flash demora mais"],
});
{
  const gh0 = GH;
  GH = function (k, o) {
    if (k == "canto7") return `Escolha estilo, interpretação e clímax. Depois ${"↑ ↓"} trocam a altura da voz e ${"E"} canta: aperte nas notas, segure nas barras e solte no 💨.`;
    if (k == "coreo7") return `Monte a rotina bloco a bloco (★ fácil, ★★★ vale mais e some da tela). Depois aperte cada seta no tempo e feche com o destaque.`;
    if (k == "pose") return `Segure ${"E"} para subir a intensidade da pose e solte para baixar: no flash, ela tem que estar na faixa verde.`;
    return gh0.apply(this, arguments);
  };
}
// demonstrações do cartão (168×96)
Object.assign(M4DEMO, {
  voz7(X, t, c) {
    m4Stage(X, c);
    const L = [70, 50, 30],
      tt = t % 4,
      nx = 34;
    L.forEach((y, l) => M4F(X, 8, y - 6, 112, 12, CT7.lc[l] + "22"));
    M4F(X, nx, 22, 1, 56, "#ffffff77");
    const N = [
      [0.6, 1, 0],
      [1.4, 2, 0.8],
      [2.6, 0, 0],
      [3.2, 2, 0],
    ];
    let lane = 1,
      hl = -1;
    N.forEach(([tn, l, d]) => {
      const x = nx + (tn - tt) * 40,
        x2 = nx + (tn + d - tt) * 40;
      if (tt > tn - 0.5 && tt < tn + d + 0.1) lane = l;
      if (x2 < 6 || x > 122) return;
      if (d) M4F(X, Math.max(8, x), L[l] - 3, Math.min(122, x2) - Math.max(8, x), 6, CT7.lc[l]);
      M4F(X, x - 4, L[l] - 4, 8, 8, CT7.lc[l]);
      if (Math.abs(tn - tt) < 0.12 || (d && tt > tn && tt < tn + d)) hl = 1;
    });
    if (hl < 0 && Math.abs(tt - 1) < 0.3) hl = 0;
    M4F(X, nx - 4, L[lane] - 4, 9, 9, hl == 1 ? "#3ddc97" : "#ffffff");
    m4Q(X, hl == 1 ? 31 : 20, 146, 90, 0);
    return hl;
  },
  coreo7(X, t, c) {
    m4Stage(X, c);
    const tt = t % 4,
      sw = 16,
      x0 = 8,
      cnt = Math.floor(tt * 2) + 1;
    for (let k = 0; k < 8; k++) M4F(X, x0 + k * sw + 1, 10, sw - 2, 18, k % 2 ? "#ffffff10" : "#ffffff1c");
    const S2 = [
      [3, 1],
      [5, 3],
      [7, 0],
    ];
    let hl = -1;
    S2.forEach(([k, l]) => {
      const on = cnt == k;
      m4Arrow(X, x0 + (k - 0.5) * sw, 19, l, on ? "#ffffff" : LCOL[l]);
      if (on) hl = 0;
    });
    M4F(X, x0 + (tt * 2) * sw, 8, 2, 22, "#ffffff");
    const pz = S2.find(([k]) => k == cnt);
    m4Q(X, pz ? [31, 33, 34, 32][pz[1]] : [20, 21, 22, 23][Math.floor(t * 4) % 4], 84, 90, pz && pz[1] == 0 ? 1 : pz && pz[1] == 3 ? 2 : 0);
    return hl;
  },
  pose7(X, t, c) {
    m4Stage(X, c);
    const tt = t % 3,
      I = tt < 1.6 ? tt / 2 : Math.max(0, 0.8 - (tt - 1.6) * 0.5),
      hold = tt < 1.6;
    M4F(X, 112, 20, 10, 64, "#12031c");
    M4F(X, 113, 84 - 64 * 0.66, 8, 64 * 0.18, "#3ddc9766");
    M4F(X, 114, 84 - 64 * I, 6, 64 * I, "#ffd24a");
    m4Q(X, I < 0.2 ? 20 : I < 0.45 ? 31 : I < 0.72 ? 30 : 33, 84, 90, 0);
    if (Math.abs(tt - 1.6) < 0.08) M4F(X, 0, 0, 168, 96, "#ffffff55");
    return hold ? 0 : -1;
  },
});

// contagem de jogos da temporada (story.js embrulha os GAMES que existiam quando carregou)
MX7.canto = GAMES.canto7; // a parte cantada do Musical não conta como outro jogo da temporada
["canto7", "coreo7", "pose", "papa", "memo", "salto"].forEach((k) => {
  const f0 = GAMES[k];
  if (!f0 || f0._sy) return;
  const f1 = function (o, cb) {
    try {
      if (S && S.qs && typeof INS != "undefined" && INS) {
        (S.gk = S.gk || {})[k] = (S.gk[k] || 0) + 1;
        (S.gkH = S.gkH || []).push([S.ep, k, typeof SYLIP != "undefined" && SYLIP ? "lip" : "prova"]);
      }
    } catch (e) {}
    return f0.apply(this, arguments);
  };
  f1._sy = 1;
  GAMES[k] = f1;
});

// "Segure e Solte" (Sala de Jogos, core.js mg 'hd'): a rodada esperava para sempre por um toque e um
// mousedown sem mouseup (robô de QA) travava o jogo. Agora: 6 s sem segurar = rodada perdida;
// 8 s segurando = solta sozinho. O jogo sempre termina.
{
  const mg0 = mg;
  mg = function (g) {
    const r = mg0.apply(this, arguments);
    if (g == "hd") {
      let el = null,
        t0 = 0;
      const iv = setInterval(() => {
        const b = document.getElementById("hb");
        if (!b) {
          if (el) clearInterval(iv);
          return;
        }
        if (b !== el) {
          el = b;
          t0 = Date.now();
        }
        const dt = Date.now() - t0,
          held = /segurando/.test(b.textContent);
        if (!held && dt > 6000) {
          b.onmousedown && b.onmousedown();
          b.onmouseup && b.onmouseup();
          t0 = Date.now();
        } else if (held && dt > 8000 && b.onmouseup) {
          b.onmouseup();
          t0 = Date.now();
        }
      }, 250);
      setTimeout(() => clearInterval(iv), 90000);
    }
    return r;
  };
}
