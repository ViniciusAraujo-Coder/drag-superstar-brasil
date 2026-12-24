// =====================================================================================
// roteiro26.js · 18.0 · SALA DE ROTEIRO: montar o número combinando TONS (substitui a fita de encaixe)
// (provas de humor, imitação, roast, comercial, cozinha, marca, novela e terror: as que chamam jgMesa)
// -------------------------------------------------------------------------------------
// A fita da 17.3 era fácil: o medidor de audiência enchia na hora e avisava "melhor fita". Aqui não há
// medidor ao vivo. O jogador precisa entender as combinações, testar e administrar recursos:
//   · cada PEÇA (uma por parte do roteiro) tem um TOM fixo (a mesma peça tem sempre o mesmo tom, então dá
//     para aprender), uma FORÇA (pelo talento) e um CUSTO em moedas;
//   · tons vizinhos CONVERSAM: uns combinam ✓, outros brigam ✕, outros são neutros –; repetir o tom ↻
//     deixa previsível. Ninguém conta a tabela: ela vai para o CADERNO 📒 conforme o jogador descobre
//     (fica guardado entre partidas, em localStorage);
//   · a PLATEIA de hoje quer um tom (aparece) e detesta outro (escondido: só um ensaio revela);
//   · ENSAIOS 🎙️ são poucos (3; 2 no All Stars): ensaiar a fita montada revela as junções, o tom que a
//     plateia detesta e mostra a reação (😍 🙂 😐 😬, sem número). Gravar uma fita já ensaiada rende mais.
//   · a VERBA 🪙 é curta (não dá para pegar só as peças mais fortes).
// A nota final compara a sua fita com a melhor possível naquela rodada (com curva: o "quase" vale menos).
// CONTRATO (o mesmo da fita): jgMesa(g, cfg, done) → { st, key, tick, close };
//   done({ pl, fits, fitAvg, q, orc, prod, auto, slots, jg: { ok, n, frac, prod, ed: 1, combos, ruins, rg } }).
// Teclado: ← → parte · ↑ ↓ peça · E escolhe · R ensaia · G grava.
// =====================================================================================
const RT26 = {
  K: "dsb_cad26",
  TOM: {
    com: [
      ["aci", "🔥", "Ácido", "#ff6a3d"],
      ["abs", "🌀", "Absurdo", "#a98bff"],
      ["esp", "🧠", "Esperto", "#2fd4c4"],
      ["fof", "💖", "Fofo", "#ff8ad8"],
    ],
    cena: [
      ["emo", "😢", "Emoção", "#6aa8ff"],
      ["vil", "😈", "Vilania", "#e0306a"],
      ["ten", "😱", "Tensão", "#8dff9e"],
      ["lev", "😂", "Leveza", "#ffd24a"],
    ],
  },
  // relação entre dois tons diferentes: 1 combina · 0 neutro · -1 briga (a mesma em toda partida)
  REL: {
    com: { "aci|esp": 1, "abs|fof": 1, "aci|fof": -1, "abs|esp": -1, "abs|aci": 0, "esp|fof": 0 },
    cena: { "emo|vil": 1, "ten|vil": 1, "emo|lev": -1, "lev|ten": -1, "emo|ten": 0, "lev|vil": 0 },
  },
  REACT: [
    [0.92, "😍", "A plateia amou!"],
    [0.74, "🙂", "Funciona, mas dá para melhorar."],
    [0.55, "😐", "Morno…"],
    [0, "😬", "Climão. Algo não conversa."],
  ],
};
const rt26Par = (a, b) => [a, b].sort().join("|");
function rt26Cad(modo) {
  try {
    const o = JSON.parse(localStorage.getItem(RT26.K) || "{}");
    return o[modo] || {};
  } catch (e) {
    return {};
  }
}
function rt26CadSave(modo, cad) {
  try {
    const o = JSON.parse(localStorage.getItem(RT26.K) || "{}");
    o[modo] = cad;
    localStorage.setItem(RT26.K, JSON.stringify(o));
  } catch (e) {}
}
// tom fixo de uma peça (pelo nome): a mesma piada é sempre ácida, a mesma fala é sempre vilã
function rt26TomDe(p, n) {
  const s = String(p.id || p.n || "");
  let h = 7;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h % n;
}
const rt26Esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const rt26Cl = (v, a, b) => Math.max(a, Math.min(b, v));
const rt26Sh = (a) => (typeof h7Sh == "function" ? h7Sh(a) : a.slice().sort(() => Math.random() - 0.5));
const rt26P = (a) => a[Math.floor(Math.random() * a.length)];
const rt26Snd = (k) => typeof jgSnd == "function" && jgSnd(k);

function jgMesa(g, cfg, done) {
  const SL = cfg.slots,
    N = SL.length,
    AS = typeof ASM != "undefined" && ASM ? 1 : 0,
    first = !(typeof jgSeen == "function" ? jgSeen("rt26") : 0),
    modo = cfg.modo == "cena" ? "cena" : "com",
    TK = typeof ED21T != "undefined" && ED21T[cfg.art] ? cfg.art : modo == "cena" ? "novela" : "imita",
    TH = (typeof ED21T != "undefined" && ED21T[TK]) || { ac: "#ffd24a", pc: "#43206a", b1: "#2a1242", b2: "#0b0214", ic: "🎬", tag: "AO VIVO" },
    TOM = RT26.TOM[modo],
    REL = RT26.REL[modo],
    tomK = (k) => TOM.find((t) => t[0] == k);
  const sem = (o, k) => {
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
  // ---------- 1. talento, plateia e recursos ----------
  const skN = typeof h7St == "function" ? h7St(modo == "cena" ? "atu" : "hum") : 55,
    bonus = skN >= 78 ? 1 : skN < 42 ? -1 : 0,
    desc = skN >= 72 ? 1 : skN < 38 ? -1 : 0;
  const quer = rt26P(TOM),
    odeia = rt26P(TOM.filter((t) => t[0] != quer[0]));
  let ORC = (cfg.budget || 7) - (AS ? 1 : 0) - 1;
  // ---------- 2. as peças ----------
  const NOP = AS ? 4 : 3;
  const COL = SL.map((sl, i) => {
    const op = rt26Sh(cfg.pieces.filter((p) => p.k == sl.k)).slice(0, NOP);
    return op.map((p, j) => {
      const q = p.q || {},
        mx = Math.max(1, ...Object.values(q).map(Number).filter((v) => !isNaN(v)));
      return {
        id: i + ":" + j,
        col: i,
        p,
        ic: p.ic || sl.ic,
        n: p.n,
        tom: TOM[rt26TomDe(p, TOM.length)][0],
        pw: rt26Cl(Math.round(mx) + bonus + (p.raro ? 1 : 0), 1, 4),
        cost: rt26Cl((p.cost == null ? 1 : p.cost) + (Math.round(mx) >= 3 ? 1 : 0) - desc, 0, 4),
      };
    });
  });
  // a plateia precisa ter pelo menos uma peça do tom que ela quer
  if (!COL.some((L) => L.some((c) => c.tom == quer[0]))) COL[rt26P(COL.map((_, i) => i))][0].tom = quer[0];
  // ---------- 3. conta ----------
  const junc = (a, b) => (!a || !b ? null : a.tom == b.tom ? "rep" : REL[rt26Par(a.tom, b.tom)]);
  const JV = { 1: 3, 0: 0, "-1": -3, rep: -1 };
  const pont = (C, ens) => {
    let s = 0;
    C.forEach((c) => {
      if (!c) return;
      s += c.pw * (c.tom == quer[0] ? 1.6 : 1);
      if (c.tom == odeia[0]) s -= 2.5;
    });
    for (let i = 1; i < C.length; i++) {
      const j = junc(C[i - 1], C[i]);
      if (j != null) s += JV[j];
    }
    const pl = {};
    C.forEach((c, i) => c && (pl[SL[i].k] = c.p));
    if (C.every(Boolean)) s += 4 * nota(pl);
    if (ens) s += 2;
    return s;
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
    ORC = COL.reduce((a, L) => a + Math.min(...L.map((c) => c.cost)), 0);
    TODAS = todas();
  }
  let BEST = 1e-6,
    WORST = 0;
  TODAS.forEach((C) => {
    BEST = Math.max(BEST, pont(C, 1));
    WORST = Math.min(WORST, pont(C, 0));
  });
  const byId = (id) => {
    const [a, b] = String(id).split(":");
    return COL[+a] && COL[+a][+b];
  };
  const cad = rt26Cad(modo);
  const st = { f: Array(N).fill(null), cc: 0, oc: 0, ens: AS ? 2 : 3, tst: [], viuOdeia: 0, gostos: {}, reac: null, t: Math.round((cfg.time || 75) * (first ? 2 : 1.6) * (AS ? 0.9 : 1)), end: 0, kb: 0, msg: "", coach: 0 };
  const cur = () => st.f.map((id) => (id ? byId(id) : null));
  const gasto = () => cur().reduce((a, c) => a + (c ? c.cost : 0), 0);
  const chave = () => st.f.join(",");
  const rel = (C, ens) => rt26Cl((pont(C, ens) - WORST) / (BEST - WORST || 1), 0, 1);
  // ---------- 4. tela ----------
  const root = typeof h7Root == "function" ? h7Root(g, "rt26h") : document.getElementById("game");
  const box = document.createElement("div");
  box.className = "rt26 rt26-" + modo;
  box.style.cssText = `--ac:${TH.ac};--pc:${TH.pc};--b1:${TH.b1};--b2:${TH.b2}`;
  root.innerHTML = "";
  root.appendChild(box);
  const tc = (t) => {
    const s = Math.max(0, Math.ceil(t));
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  };
  const badge = (k, big) => {
    const t = tomK(k);
    return `<span class="rt-tom${big ? " big" : ""}" style="--tc:${t[3]}" title="${t[2]}">${t[1]}</span>`;
  };
  const JIC = { 1: ["✓", "combina"], 0: ["–", "neutro"], "-1": ["✕", "briga"], rep: ["↻", "repetiu o tom"] };
  const juncHtml = (a, b, revela) => {
    if (!a || !b) return `<i class=rt-j>·</i>`;
    const j = junc(a, b),
      sabe = revela || j == "rep" || cad[rt26Par(a.tom, b.tom)] != null;
    if (!sabe) return `<i class="rt-j q" title="ainda não sabe">?</i>`;
    const [ic, n] = JIC[j];
    return `<i class="rt-j r${j}" title="${n}">${ic}</i>`;
  };
  const caderno = () => {
    const L = Object.keys(REL)
      .filter((k) => cad[k] != null)
      .map((k) => {
        const [a, b] = k.split("|");
        return `<span class=rt-cad-i>${badge(a)}${badge(b)}<i class="rt-j sm r${REL[k]}">${JIC[REL[k]][0]}</i></span>`;
      });
    return `<div class=rt-cad><b>📒 Caderno</b>${L.length ? L.join("") : `<em>vazio: ensaie para descobrir o que combina</em>`}</div>`;
  };
  const card = (c, i, j) => {
    const on = st.f[i] == c.id,
      foco = st.kb && st.cc == i && st.oc == j,
      gt = st.gostos[c.tom];
    return `<button type=button class="rt-op${on ? " on" : ""}${foco ? " foco" : ""}" data-o="${c.id}" aria-label="${rt26Esc(c.n)}, tom ${tomK(c.tom)[2]}, custa ${c.cost}, força ${c.pw}">${badge(c.tom, 1)}<span class=rt-nm>${c.ic} ${rt26Esc(c.n)}</span><span class=rt-pw><b style="color:${tomK(c.tom)[3]}">${tomK(c.tom)[2]}</b> ${"●".repeat(c.pw)}<em>${"●".repeat(4 - c.pw)}</em></span><span class=rt-cost>${c.cost ? "🪙".repeat(c.cost) : "grátis"}</span>${gt ? `<i class=rt-gt>${gt}</i>` : ""}</button>`;
  };
  const draw = () => {
    if (st.end) return;
    const C = cur(),
      gs = gasto(),
      cheia = C.every(Boolean),
      ja = st.tst.includes(chave());
    let cols = "",
      lin = "";
    SL.forEach((sl, i) => {
      cols += `<div class=rt-col><header>${sl.ic} ${rt26Esc(sl.n)}</header>${COL[i].map((c, j) => card(c, i, j)).join("")}</div>`;
      // a linha do roteiro: o que foi escolhido em cada parte e como as vizinhas conversam
      if (i) lin += `<div class=rt-jc>${juncHtml(C[i - 1], C[i])}</div>`;
      lin += C[i] ? `<div class="rt-slot on">${badge(C[i].tom)}<span>${C[i].ic} ${rt26Esc(C[i].n)}</span></div>` : `<div class=rt-slot><span>${sl.ic} ${rt26Esc(sl.n)}</span></div>`;
    });
    box.innerHTML = `<div class=rt-top><b class=rt-ttl>${TH.ic} ${rt26Esc(cfg.n)} · <span>Sala de Roteiro</span></b>
<span class=rt-pl>👥 Plateia quer ${badge(quer[0])} <small>${quer[2]}</small>${st.viuOdeia ? ` · detesta ${badge(odeia[0])}` : ` · detesta <i class=rt-q>?</i>`}</span>
<span class=rt-verba title="verba">${Array.from({ length: ORC }, (_, k) => `<i class="${k < gs ? "g" : ""}">🪙</i>`).join("")}</span>
<span class=rt-ens title="ensaios">${Array.from({ length: AS ? 2 : 3 }, (_, k) => `<i class="${k < st.ens ? "" : "g"}">🎙️</i>`).join("")}</span>
<span class=rt-tm>⏱ ${tc(st.t)}</span><button type=button class=rt-aj data-ajuda title="como funciona">❓</button></div>
${cfg.brief ? `<p class=rt-brief>${rt26Esc(cfg.brief)}</p>` : ""}
<div class=rt-linha style="grid-template-columns:${SL.map(() => "minmax(0,1fr)").join(" 44px ")}">${lin}</div>
<div class=rt-board style="grid-template-columns:repeat(${N},minmax(0,1fr))">${cols}</div>
${caderno()}
<footer class=rt-f><span class=rt-reac role=status>${st.reac ? `<b>${st.reac[1]}</b> ${rt26Esc(st.reac[2])}` : rt26Esc(st.msg || "Monte uma peça por parte. Ensaie para descobrir o que combina.")}</span>
<button type=button class="btn ghost" data-ens ${cheia && st.ens > 0 && !ja ? "" : "disabled"}>🎙️ Ensaiar${ja ? " ✓" : ""}</button>
<button type=button class=btn data-fim ${cheia ? "" : "disabled"}>${rt26Esc(cfg.cta || "🎬 Gravar!")}</button></footer>`;
    st.msg = "";
  };
  // ---------- 5. ações ----------
  const coloca = (id) => {
    const c = byId(id);
    if (!c || st.end) return;
    if (st.f[c.col] == id) return tira(c.col);
    const antes = st.f[c.col] ? byId(st.f[c.col]).cost : 0;
    if (gasto() - antes + c.cost > ORC) {
      st.msg = "💸 Sem verba! Troque por uma peça mais barata.";
      st.reac = null;
      rt26Snd("miss");
      draw();
      const b = box.querySelector(`[data-o="${id}"]`);
      b && b.classList.add("treme");
      return;
    }
    st.f[c.col] = id;
    st.reac = null;
    rt26Snd("tick");
    draw();
  };
  const tira = (i) => {
    if (st.f[i] == null) return;
    st.f[i] = null;
    st.reac = null;
    rt26Snd("tick");
    draw();
  };
  const aprende = (C) => {
    for (let i = 1; i < C.length; i++) if (C[i - 1] && C[i] && C[i - 1].tom != C[i].tom) cad[rt26Par(C[i - 1].tom, C[i].tom)] = 1;
    rt26CadSave(modo, cad);
  };
  const ensaia = () => {
    const C = cur();
    if (st.end || !C.every(Boolean) || st.ens <= 0 || st.tst.includes(chave())) return;
    st.ens--;
    st.tst.push(chave());
    aprende(C);
    C.forEach((c) => {
      if (c.tom == quer[0]) st.gostos[c.tom] = "👍";
      if (c.tom == odeia[0]) (st.gostos[c.tom] = "👎"), (st.viuOdeia = 1);
    });
    const r = rel(C, 1); // como ela ficaria gravada (já ensaiada)
    st.reac = RT26.REACT.find((x) => r >= x[0]);
    rt26Snd(r >= 0.74 ? "hit" : "miss");
    draw();
  };
  box.addEventListener("click", (ev) => {
    if (st.end || st.coach) return;
    if (ev.target.closest("[data-fim]")) return fecha(0);
    if (ev.target.closest("[data-ens]")) return ensaia();
    if (ev.target.closest("[data-ajuda]")) return ajuda(1);
    const o = ev.target.closest("[data-o]");
    if (o) return (st.kb = 0), coloca(o.dataset.o);
  });
  // ---------- 6. fim ----------
  const fecha = (auto) => {
    if (st.end) return;
    let C = cur();
    const falta = SL.filter((_, i) => !C[i]);
    // parte que faltou (só quando o tempo acaba): a produção põe a peça mais barata
    falta.forEach((x) => {
      const i = SL.indexOf(x);
      C[i] = COL[i].slice().sort((a, b) => a.cost - b.cost)[0];
      st.f[i] = C[i].id;
    });
    st.end = 1;
    const ens = st.tst.includes(chave()),
      r = rel(C, ens),
      prod = Math.round(rt26Cl(8 + 92 * Math.pow(r, 1.35) + ((skN - 55) / 100) * 6 - 14 * falta.length, 0, 100)),
      pl = {};
    C.forEach((c, i) => (pl[SL[i].k] = c.p));
    aprende(C);
    const fits = {};
    SL.forEach((x) => (fits[x.k] = fitOf(pl, x.k)));
    const J = [];
    for (let i = 1; i < N; i++) J.push(junc(C[i - 1], C[i]));
    const bons = J.filter((j) => j == 1).length,
      ruins = J.filter((j) => j == -1).length + C.filter((c) => c.tom == odeia[0]).length,
      combos = [];
    if (bons) combos.push(bons > 1 ? `${bons} tons que combinam` : "Tons que combinam");
    if (ens) combos.push("Fita ensaiada");
    if (C.some((c) => c.tom == quer[0])) combos.push("O tom que a plateia queria");
    try {
      typeof jgMark == "function" && jgMark("rt26");
    } catch (e) {}
    const res = { pl, fits, fitAvg: nota(pl), q: (N - falta.length) / N, orc: prod, prod, auto: !!auto, slots: SL, jg: { ok: N - falta.length, n: N, frac: (N - falta.length) / N, prod, ed: 1, combos, ruins, rg: [] } };
    if (typeof ED21 != "undefined") ED21.g = { prod, combos };
    const est = prod >= 90 ? 5 : prod >= 75 ? 4 : prod >= 58 ? 3 : prod >= 40 ? 2 : 1,
      fr = prod >= 90 ? "Roteiro afiadíssimo: cada parte puxa a próxima!" : ruins ? `${ruins == 1 ? "Uma coisa" : ruins + " coisas"} não conversou com a plateia.` : bons ? "Bom roteiro, mas dava para render mais." : "Correto, sem brilho: faltou química entre as partes.";
    let fil = "";
    C.forEach((c, i) => {
      if (i) fil += `<div class=rt-jc>${juncHtml(C[i - 1], c, 1)}</div>`;
      fil += `<div class=rt-fin>${badge(c.tom, 1)}<small>${rt26Esc(SL[i].n)}</small><span>${c.ic} ${rt26Esc(c.n)}</span>${c.tom == odeia[0] ? `<i class=rt-gt>👎</i>` : c.tom == quer[0] ? `<i class=rt-gt>👍</i>` : ""}</div>`;
    });
    box.innerHTML = `<div class=rt-top><b class=rt-ttl>${TH.ic} ${rt26Esc(cfg.n)} · <span>roteiro fechado</span></b><span class=rt-pl>👥 queria ${badge(quer[0])} · detestava ${badge(odeia[0])}</span></div>
<div class=rt-res><b>${auto && falta.length ? "⏱ Acabou o tempo! A produção completou o roteiro." : "📜 Roteiro pronto"}</b><div class=rt-fila style="grid-template-columns:${SL.map(() => "minmax(0,1fr)").join(" 44px ")}">${fil}</div>
<div class=rt-est aria-label="${est} de 5 estrelas">${"★".repeat(est)}<em>${"★".repeat(5 - est)}</em></div><p>${fr}</p><button type=button class=btn data-go>${rt26Esc(cfg.cta || "🎬 Gravar!")}</button></div>`;
    rt26Snd(prod >= 75 ? "win" : "tick");
    if (prod >= 90 && typeof confetti == "function" && typeof WD != "undefined" && WD) confetti(WD, 40);
    let foi = 0;
    const vai = () => {
      if (foi) return;
      foi = 1;
      done(res);
    };
    const go = box.querySelector("[data-go]");
    go.onclick = vai;
    go.focus({ preventScroll: true });
    st.vai = vai;
  };
  // (para os robôs de teste)
  st.COL = COL;
  st.best = () => {
    let b = null,
      bs = -1e9;
    TODAS.forEach((C) => {
      const v = pont(C, 1);
      if (v > bs) (bs = v), (b = C);
    });
    return b.map((c) => c.id);
  };
  st.quer = quer[0];
  st.odeia = odeia[0];
  // ---------- 7. tutorial em partes (primeira vez, ou no ❓) ----------
  const ajuda = (forca) => {
    const [a, b, c2, d] = TOM.map((t) => t[0]),
      par = Object.keys(REL).find((k) => REL[k] == 1).split("|"),
      bri = Object.keys(REL).find((k) => REL[k] == -1).split("|");
    st.coach = 1;
    const abriu =
      typeof ed21Coach == "function" &&
      ed21Coach(
        "rt26",
        [
          { ic: "📜", t: "Monte o roteiro", v: `<div class=rt-tut>${SL.map((s) => `<span class=rt-tut-v>${s.ic}<small>${rt26Esc(s.n)}</small></span>`).join("<b>→</b>")}</div>`, d: ["Escolha <b>uma peça para cada parte</b>.", "Cada peça tem um <b>tom</b>, uma <b>força</b> (●) e um <b>custo</b> (🪙). A verba é curta."] },
          { ic: "🤝", t: "Tons que conversam", v: `<div class=rt-tut>${badge(par[0], 1)}<i class="rt-j r1">✓</i>${badge(par[1], 1)}<i></i>${badge(bri[0], 1)}<i class="rt-j r-1">✕</i>${badge(bri[1], 1)}<i></i>${badge(a, 1)}<i class="rt-j rrep">↻</i>${badge(a, 1)}</div>`, d: ["Peças <b>vizinhas</b> conversam: umas combinam <b class=rt-ok>✓</b>, outras brigam <b class=rt-no>✕</b>.", "Repetir o mesmo tom <b class=rt-rep>↻</b> fica previsível."] },
          { ic: "👥", t: "A plateia de hoje", v: `<div class=rt-tut><span>👍 ${badge(b, 1)}</span><span>👎 <i class=rt-q>?</i></span></div>`, d: ["A plateia <b>quer</b> um tom (aparece lá em cima).", "E <b>detesta</b> outro, que fica escondido."] },
          { ic: "🎙️", t: "Ensaie para descobrir", v: `<div class=rt-tut><span class=rt-tut-v>🎙️<small>ensaio</small></span><b>→</b><span class=rt-tut-v>${badge(c2)}<i class=rt-j>?</i>${badge(d)}<small>vira</small></span><span class=rt-tut-v>${badge(c2)}<i class="rt-j r1">✓</i>${badge(d)}</span></div>`, d: ["Os ensaios são poucos. Ensaiar mostra as junções, o tom detestado e a cara da plateia.", "O que você descobre vai para o <b>📒 Caderno</b> e fica guardado para as próximas provas.", "Gravar uma fita <b>já ensaiada</b> rende mais."] },
        ],
        () => {
          st.coach = 0;
          draw();
        },
        forca,
        box,
      );
    if (!abriu) st.coach = 0;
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
      if (k == "r") return ensaia(), 1;
      if (k == "g") return cur().every(Boolean) && fecha(0), 1;
      if (k == "e" || k == "enter" || k == " ") {
        if (!st.kb) {
          if (cur().every(Boolean)) fecha(0);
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
        const t = box.querySelector(".rt-tm");
        if (t) {
          t.textContent = `⏱ ${tc(st.t)}`;
          t.classList.toggle("pouco", st.t < 10);
        }
      }
    },
    close() {
      box.remove();
    },
  };
}
