// 12.0 · O LIP SYNC DAS OUTRAS É UM SHOW
// =====================================================================
// Quando a jogadora não está na dublagem ela é plateia, e a plateia merece espetáculo:
//   apresentação das duas (uma de cada vez) → a música → três atos → a última nota → o veredito.
// Cada queen tem um ESTILO (atributos + temperamento), com passos, momento de assinatura e reação próprios.
//   ato 1  uma de cada vez, com a luz só nela
//   ato 2  refrão: as duas juntas, um momento de sincronia e a disputa pelo centro
//   ato 3  a assinatura de cada uma e a pose na última nota
// O resultado continua vindo do dols (core.js): aqui ele só é mostrado. Quem vai mal numa nota erra em cena.
// =====================================================================
const L17ST = {
  drama: { n: "Dramática", d: "Cada verso é o último da vida dela.", at: ["atu"], tp: ["dramática", "misteriosa"], mv: ["mao", "costas", "joelho", "gira", "pose", "mao"], sig: "joelho", st: ["{n} cai de joelhos.", "O estúdio inteiro prende a respiração."], cor: "#8a6bff" },
  danca: { n: "Bailarina", d: "O corpo dela decorou a música antes da boca.", at: ["dan"], tp: ["festeira"], mv: ["passo", "gira", "salto", "passo", "cabelo", "salto"], sig: "queda", st: ["{n} salta… e desce até o chão!", "Alguém confere se o palco está inteiro."], cor: "#ff2bd6" },
  comico: { n: "Comediante", d: "Se ela tropeçar, foi ensaiado. Provavelmente.", at: ["hum"], tp: ["debochada", "caótica"], mv: ["treme", "mao", "passo", "tropeca", "costas", "treme"], sig: "tropeca", st: ["{n} tropeça no próprio salto!", "Era piada. Ela já está de pé, mandando beijo."], cor: "#ff9f43" },
  diva: { n: "Diva", d: "Ela não corre atrás da música. A música vem.", at: ["pas", "cos"], tp: ["vaidosa"], mv: ["anda", "pose", "cabelo", "anda", "costas", "pose"], sig: "troca", st: ["{n} puxa um fio e a roupa cai…", "Tinha outro look por baixo!"], cor: "#ffd24a" },
  alma: { n: "Intérprete", d: "Ela dubla como quem conta um segredo.", at: ["lip"], tp: ["doce", "raiz"], mv: ["mao", "passo", "mao", "gira", "joelho", "mao"], sig: "luz", st: ["As luzes se apagam. Só {n}.", "Nem a plateia se mexe."], cor: "#2fd4c4" },
};
let L17 = null;
const l17Pts = (i, k) => {
  const e = L17ST[k],
    s = Q[i].s || {};
  return Math.max(...e.at.map((a) => s[a] || 50)) + (e.tp.includes(psT(i)) ? 22 : 0);
};
// estilo de cada uma; se as duas forem iguais, a segunda mostra o outro lado dela
function l17Estilos(a, b) {
  const o = (i) => Object.keys(L17ST).sort((x, y) => l17Pts(i, y) - l17Pts(i, x)),
    A1 = o(a),
    B1 = o(b);
  if (A1[0] != B1[0]) return { [a]: A1[0], [b]: B1[0] };
  return l17Pts(a, A1[1]) - l17Pts(a, A1[0]) > l17Pts(b, B1[1]) - l17Pts(b, B1[0]) ? { [a]: A1[1], [b]: B1[0] } : { [a]: A1[0], [b]: B1[1] };
}
const l17N = (i) => nm1(i);
const l17E = (i) => (WD && WD.ents ? WD.ents.find((e) => e.id === i) : null);
// ---------- passos: u vai de 0 a 1 dentro do passo ----------
const L17MV = {
  leve: { d: 1.2, f: (e, u, s) => ((e.sfr = [20, 21, 22, 23][Math.floor(s * 3) % 4]), (e.dir = 0), (e.ox = 0)) },
  passo: { d: 1.8, f: (e, u, s) => ((e.dir = 0), (e.sfr = Math.floor(s * 4) % 2 ? 32 : 33), (e.ox = Math.sin(u * 12.56) * 12), (e.jy = Math.abs(Math.sin(u * 12.56)) * 4)) },
  gira: {
    d: 1.1,
    f: (e, u) => ((e.dir = [0, 2, 3, 1][Math.floor(u * 11.9) % 4]), (e.sfr = u > 0.85 ? 34 : 0), (e.jy = Math.sin(u * 3.14) * 5)),
    fim: (e, W) => l17Po(W, e, 8, ["#ffffff", "#ffd24a"]),
  },
  salto: { d: 1, f: (e, u) => ((e.dir = e.lado), (e.sfr = u < 0.18 ? 40 : u < 0.4 ? 41 : u < 0.62 ? 42 : u < 0.82 ? 43 : 44), (e.jy = u > 0.18 && u < 0.82 ? Math.sin(((u - 0.18) / 0.64) * 3.14) * 24 : 0), (e.ox = Math.sin(u * 3.14) * (e.lado == 1 ? -14 : 14))) },
  cabelo: { d: 1.2, f: (e, u, s) => ((e.dir = Math.floor(u * 7) % 2 ? 1 : 2), (e.sfr = 34), (e.jy = Math.abs(Math.sin(u * 22)) * 2)), fim: (e, W) => l17Po(W, e, 10, ["#ff9bd0", "#ffffff"], -44) },
  pose: { d: 1.3, f: (e, u) => ((e.dir = 0), (e.sfr = 0), (e.pose = 4), (e.ox = 0)), ini: (e, W) => (W.flash = 0.18) },
  anda: { d: 2.2, f: (e, u, s) => ((e.dir = u < 0.45 ? e.lado : u < 0.55 ? 0 : 3 - e.lado), (e.sfr = u > 0.45 && u < 0.55 ? 33 : 10 + (Math.floor(s * 9) % 8)), (e.ox = (u < 0.45 ? u / 0.45 : u < 0.55 ? 1 : (1 - u) / 0.45) * (e.lado == 1 ? -34 : 34))) },
  costas: { d: 1.8, f: (e, u) => ((e.dir = u < 0.62 ? 3 : 0), (e.sfr = u < 0.62 ? 0 : 33), (e.jy = u > 0.6 && u < 0.7 ? 4 : 0)), fim: null },
  joelho: { d: 2, f: (e, u) => ((e.dir = e.lado == 1 ? 2 : 1), (e.sfr = u < 0.8 ? 5 : 34), (e.jy = u < 0.8 ? -6 : 0)), fim: null },
  mao: { d: 1.6, f: (e, u, s) => ((e.dir = 0), (e.sfr = Math.floor(s * 1.6) % 2 ? 4 : 34), (e.ox = Math.sin(u * 3.14) * 8)) },
  treme: { d: 1.4, f: (e, u, s) => ((e.dir = Math.floor(s * 7) % 3 ? 0 : 2), (e.sfr = Math.floor(s * 9) % 2 ? 3 : 34), (e.ox = Math.sin(s * 34) * 3), (e.jy = Math.abs(Math.sin(s * 13)) * 5)) },
  tropeca: { d: 1.9, f: (e, u) => ((e.dir = e.lado), (e.sfr = u < 0.2 ? 13 : u < 0.62 ? 45 : u < 0.72 ? 40 : 33), u > 0.72 && (e.dir = 0), (e.ox = Math.min(1, u * 3) * (e.lado == 1 ? -12 : 12) * (u > 0.72 ? 0.4 : 1))), fim: null },
  erro: { d: 1.6, f: (e, u) => ((e.dir = u < 0.3 ? 0 : e.lado), (e.sfr = u < 0.3 ? 0 : u < 0.55 ? 45 : 0), (e.ox = 0)), ini: (e) => (e.em17 = "😳") },
};
function l17Po(W, e, n, cs, dy) {
  for (let k = 0; k < n; k++) W.parts.push({ x: e.x + R(-8, 8), y: e.y + (dy == null ? -20 : dy), vx: R(-42, 42), vy: R(-40, 6), g: 60, c: P(cs), l: R(0.5, 1), k: 1 });
}
function l17Move(i, k) {
  const e = l17E(i);
  if (!e || !L17MV[k]) return;
  Object.assign(e, { m17: k, m17t: 0, pose: 0, jy: 0, em17: "" });
  const m = L17MV[k];
  if (m.ini) m.ini(e, WD);
}
function l17Auto(e, dt, W) {
  const L = L17;
  if (!L) return;
  const m = L17MV[e.m17 || "leve"];
  e.m17t = (e.m17t || 0) + dt;
  const u = Math.min(1, e.m17t / m.d);
  e.pose = 0;
  m.f(e, u, W.t);
  e.x = e.bx + (e.ox || 0);
  e.mov = 0;
  if (u < 1) return;
  if (m.fim) m.fim(e, W);
  // próximo passo do repertório dela
  if (e.fila && e.fila.length) return l17Move(e.id, e.fila.shift());
  if (e.solo) {
    const M = L17ST[L.est[e.id]].mv;
    e.nm = ((e.nm == null ? -1 : e.nm) + 1) % M.length;
    l17Move(e.id, M[e.nm]);
  } else l17Move(e.id, "leve");
}
// ---------- painel do show ----------
const l17Tx = (t, q) => {
  const p = $("#st .l17-tx");
  if (!p) return;
  p.innerHTML = `${q || ""}<span>${t}</span>`;
  p.classList.remove("pop");
  void p.offsetWidth;
  p.classList.add("pop");
};
// uma reação: jurada ou colega, com o rosto dela
function l17Reage(bom) {
  const L = L17;
  if (!L) return;
  if (L.nr++ % 2) {
    const k = P([1, 2, 3]),
      F = bom ? { 1: "“Eu pago para ver de novo.”", 2: "“…Tá. Isso foi bom.”", 3: "“Olha esse controle!”" } : { 1: "“Eita.”", 2: "“Hum.”", 3: "“Perdeu o tempo ali.”" };
    return l17Tx(F[k], av(JG[k], 36, bom ? 1 : 2));
  }
  const o = S.qs.filter((x) => !L.p.includes(x) && l17E(x));
  if (!o.length) return;
  const i = P(o),
    e = l17E(i);
  e.em17 = bom ? P(["😱", "🤩", "👏"]) : P(["😬", "🫣"]);
  e.jy17 = bom ? 1 : 0;
  // 23.x: no All Stars quem está em risco assiste ao próprio destino; ela torce por quem prometeu salvá-la
  if (S.as && (S.bt || []).includes(i) && !L.p.includes(i)) {
    const pm = typeof cvPmAb == "function" ? cvPmAb((m) => m.pa === i && m.k == "salvar" && m.ep === S.ep && L.p.includes(m.de))[0] : null;
    e.em17 = pm ? "🙏" : P(["😰", "🙏", "🫣"]);
    e.jy17 = 0;
    say(i, pm ? P([`Vai, ${l17N(pm.de)}! Lembra do que você me disse!`, `Vai, ${l17N(pm.de)}, vai!`]) : P(["Meu destino está dançando ali.", "Eu nem sei para quem torcer.", "Não consigo respirar."]), 1);
  } else say(i, bom ? P(["VAI, AMIGA!", "GENTE!", "Ela não fez isso!", "Eu estou GRITANDO!"]) : P(["Ai…", "Segura!", "Não para, não para!"]), 1);
  setTimeout(() => ((e.em17 = ""), (e.jy17 = 0)), 2600);
}
const l17Hold = (k, i, d) => {
  const e = i != null ? l17E(i) : null;
  j5Hold(k, e ? e.bx : 160, 96, d || 1);
};
function l17Solo(i) {
  L17.p.forEach((x) => {
    const e = l17E(x);
    if (!e) return;
    e.solo = i == null || x === i ? 1 : 0;
    e.flt = i == null || x === i ? null : "brightness(.5) saturate(.7)";
    l17Move(x, e.solo ? L17ST[L17.est[x]].mv[0] : "leve");
    e.nm = 0;
  });
  L17.luz = i;
}
// assinatura: o momento que só ela faz
function l17Assina(i) {
  const L = L17,
    k = L.est[i],
    E = L17ST[k],
    e = l17E(i),
    W = WD,
    outra = l17E(L.p.find((x) => x !== i)),
    vv = L.rows[L.p.indexOf(i)],
    ruim = vv && Math.min(...vv) < 38;
  if (!e) return;
  l17Solo(i);
  l17Hold("medium", i, 0.7);
  l17Tx(E.st[0].replace("{n}", l17N(i)), av(Q[i], 36));
  const at = (ms, f) => L.tm.push(setTimeout(() => L17 === L && WD === W && f(), ms));
  if (E.sig == "queda") {
    e.fila = [];
    l17Move(i, "salto");
    at(620, () => {
      Object.assign(e, { m17: "chao", m17t: 0 });
      W.flash = 0.3;
      typeof fxShake == "function" && fxShake(3, 0.35);
      snd("hit");
      l17Po(W, e, 26, ["#ffffff", "#ff9bd0", E.cor], -4);
    });
  } else if (E.sig == "joelho") {
    Object.assign(e, { m17: "ajoelha", m17t: 0 });
    L.petala = E.cor;
  } else if (E.sig == "tropeca") {
    e.fila = ["mao"];
    l17Move(i, "tropeca");
    at(500, () => snd("miss"));
  } else if (E.sig == "troca") {
    l17Move(i, "gira");
    e.fila = ["pose", "mao"];
    at(900, () => {
      try {
        e.o2 = wdBuild(i, ce().run || "Camp", { tgt: 0.95, bold: 1, avoid: new Set([wdSig(wdCur(Q[i]) || {})]) });
      } catch (x) {}
      W.flash = 0.35;
      confetti(W, 34, e.x - 26, e.x + 26, 60);
      typeof sfx == "function" && sfx("reveal");
    });
  } else {
    L.noite = 1;
    e.fila = ["mao", "mao"];
    l17Move(i, "mao");
    at(2600, () => (L.noite = 0));
  }
  at(2300, () => {
    l17Tx(E.st[1].replace("{n}", l17N(i)));
    typeof sfx == "function" && sfx(ruim ? "gasp" : "cheer");
    S.qs.forEach((x) => {
      const o = l17E(x);
      if (o && !L.p.includes(x)) (o.em17 = P(["😱", "👏", "🤩", ""])), (o.jy17 = Math.random() < 0.6 ? 1 : 0);
    });
    if (outra) outra.em17 = P(["😤", "👀", "😮"]);
  });
}
Object.assign(L17MV, {
  chao: { d: 2.6, f: (e, u, s) => ((e.dir = e.lado), (e.sfr = u < 0.75 ? 44 : 33), (e.jy = u < 0.75 ? -7 : 0), u > 0.75 && (e.dir = 0)), fim: null },
  ajoelha: { d: 4, f: (e, u, s) => ((e.dir = u > 0.8 ? 0 : e.lado == 1 ? 2 : 1), (e.sfr = u < 0.8 ? 5 : 34), (e.jy = u < 0.8 ? -6 : 0)), fim: null },
});

// ---------- o roteiro ----------
function l17Atos() {
  const L = L17,
    [a, b] = L.p,
    t = (s, f) => L.cue.push([s, f]),
    vi = (i, r) => L.rows[L.p.indexOf(i)][r],
    solo = (i, x) => () => {
      l17Solo(i);
      l17Hold("medium", i, 0.9);
      const r = [0, 1, 2, 3].sort((p, q) => vi(i, q) - vi(i, p))[0],
        F = [["{n} não perde uma sílaba.", "O pé de {n} encontra a batida.", "{n} chega e o palco encolhe.", "O rosto de {n} conta a história."], ["{n} responde boca a boca.", "{n} devolve em dança.", "{n} entra como dona da casa.", "{n} nem precisa das mãos: é tudo no olhar."]][x];
      l17Tx(F[r].replace("{n}", `<b>${l17N(i)}</b>`), av(Q[i], 36));
    };
  // ato 1 · versos
  t(0.2, solo(a, 0));
  t(4.6, () => l17Reage(vi(a, 0) >= 45));
  t(8, solo(b, 1));
  t(12.4, () => l17Reage(vi(b, 0) >= 45));
  // ato 2 · refrão
  t(16, () => {
    $("#st .l17-at").textContent = "Refrão";
    l17Solo(null);
    L.sinc = 1;
    j5Hold("medium", 160, 100, 1);
    l17Tx("Por um instante, as duas dançam <b>exatamente</b> igual.");
  });
  t(20.4, () => {
    L.sinc = 0;
    l17Solo(null);
    const m = [a, b].map((i) => [i, Math.min(vi(i, 0), vi(i, 1))]).sort((x, y) => x[1] - y[1])[0];
    if (m[1] < 44) {
      const e = l17E(m[0]);
      if (e) (e.fila = []), l17Move(m[0], "erro");
      snd("miss");
      l17Tx(`<b>${l17N(m[0])}</b> perde uma frase e disfarça com o cabelo.`, av(Q[m[0]], 36, 2));
    } else l17Tx(P(["E agora ninguém divide mais nada.", "Acabou a gentileza: as duas querem o centro.", "Uma avança. A outra avança mais."]));
  });
  t(25, () => l17Reage(1));
  // ato 3 · assinaturas
  t(28.4, () => (($("#st .l17-at").textContent = "Final"), l17Assina(a)));
  t(34, () => l17Assina(b));
  t(39.6, () => {
    l17Solo(null);
    L.petala = null;
    j5Hold("medium", 160, 100, 1);
    l17Tx("Última nota…");
  });
  t(42, () => {
    L.p.forEach((i) => l17Move(i, "pose"));
    L.fim = 1;
    WD.flash = 0.3;
    confetti(WD, 50, 90, 230, 40);
    typeof sfx == "function" && sfx("cheer");
    lipOff();
    S.qs.forEach((x) => {
      const o = l17E(x);
      if (o && !L.p.includes(x)) (o.em17 = "👏"), (o.jy17 = 1);
    });
  });
  t(44, l17Fim);
}
function l17Tick(W, dt) {
  const L = L17;
  if (!L || !L.on || L.done) return;
  L.t += dt;
  const bar = $("#st .l17-b i");
  if (bar) bar.style.transform = `scaleX(${Math.min(1, L.t / 42)})`;
  while (L.cue.length && L.cue[0][0] <= L.t && !L.done) L.cue.shift()[1]();
  if (L.sinc) {
    // sincronia: os mesmos passos, no mesmo instante
    const M = ["passo", "gira", "passo", "salto"],
      e = l17E(L.p[0]),
      f = l17E(L.p[1]);
    if (e && f && e.m17t == null) e.m17t = 0;
    if (e && f && (L.st17 = (L.st17 || 0) - dt) <= 0) {
      const k = M[(L.sk = (L.sk == null ? -1 : L.sk) + 1) % M.length];
      L.st17 = L17MV[k].d;
      l17Move(L.p[0], k);
      l17Move(L.p[1], k);
      e.solo = f.solo = 0;
    }
  }
  if (L.petala && Math.random() < dt * 26) W.parts.push({ x: R(60, 260), y: 20, vx: R(-8, 8), vy: R(14, 30), g: 4, c: P([L.petala, "#ff9bd0", "#ffffff"]), l: 3, k: 1 });
}
// acabou (ou a jogadora pulou): as duas esperam, sem fôlego
function l17Fim() {
  const L = L17;
  if (!L || L.done) return;
  L.done = 1;
  L.noite = 0;
  L.petala = null;
  L.tm.forEach(clearTimeout);
  lipOff();
  j5Hold("medium", 160, 100, 1);
  L.p.forEach((i) => {
    const e = l17E(i);
    if (e) Object.assign(e, { auto: null, x: e.bx, jy: 0, pose: 0, sfr: 0, dir: 0, flt: null, em17: "😮‍💨", m17: null });
  });
  S.qs.forEach((x) => {
    const o = l17E(x);
    if (o && !L.p.includes(x)) (o.em17 = ""), (o.jy17 = 0);
  });
  L.luz = null;
  const [a, b] = L.p;
  seq([
    [600, (el) => ap(el, `<div class="pan pop j5-mad"><p>As luzes voltam. <b>${l17N(a)}</b> e <b>${l17N(b)}</b> tentam recuperar o fôlego.</p></div>`), { anim: 700 }],
    [300, (el) => ap(el, j5Mad(P(["Obrigada, queens. Eu já sei.", "Foi um show. Mas só um nome fica.", "Eu vi o que precisava ver."]))), { auto: 1 }],
    [2000, (el) => L.fin(el)],
  ]);
}
// a porta de saída durante o show
function l17Pula() {
  if (!L17 || L17.done) return;
  $("#nb").innerHTML = "";
  l17Fim();
}
function l17Vai() {
  const L = L17;
  if (!L || L.on) return;
  L.on = 1;
  S.song = L.tk.name;
  L.tk.start();
  L.t = 0;
  $("#st").innerHTML = `<div class="pan l17-p"><div class=l17-h><b class=l17-at>Primeiro verso</b><span>🎵 ${S.song}</span></div><p class=l17-tx></p><div class=l17-b><i></i></div></div>`;
  $("#nb").innerHTML = `<button type=button class="btn ghost sm" onclick="l17Pula()">Pular ⏩</button>`;
  l17Atos();
}
const L17SI = {
  drama: ["Vocês vão chorar. Eu já estou.", "Isso não é uma dublagem. É um testamento."],
  danca: ["Espero que o piso esteja no seguro.", "Aquece as mãos, jurado. Você vai aplaudir."],
  comico: ["Se eu cair, finjam que era arte.", "Eu trouxe uma piada e um plano. O plano eu esqueci."],
  diva: ["Podem acender a minha luz.", "Eu não vim dublar. Eu vim ser vista."],
  alma: ["Essa música é a minha história.", "Eu só preciso de um minuto de vocês."],
};
// o que existe entre as duas, numa linha
function l17Entre(a, b) {
  const n = (i) => (S.lph || []).filter((p) => p.includes(i)).length,
    v = [a, b].find((i) => n(i) >= 2);
  // 23.x: no All Stars as duas venceram a semana; ninguém sai deste lip sync, ele vale o batom
  if (S.as && !ce().f) {
    if (psHas(S.pa, a, b)) return "As duas são aliadas. Só uma vai segurar o batom.";
    if (psHas(S.pr, a, b)) return "Rivais desde o começo. Quem vencer decide o destino de outra queen.";
    if (v != null) return `${l17N(v)} já dublou pelo legado antes. Quer o batom de novo.`;
    return "Duas vencedoras, uma música, um batom.";
  }
  if (psHas(S.pa, a, b)) return "As duas são aliadas. Uma vai ter que mandar a outra embora.";
  if (psHas(S.pr, a, b)) return "Rivais desde o começo. Hoje não tem mediadora.";
  if (v != null) return `${l17N(v)} já esteve aqui antes. E ficou.`;
  if (typeof qlQv == "function" && qlQv(a, b) > 45) return "Elas se abraçam antes de começar. Por muito tempo.";
  if (typeof qlQv == "function" && qlQv(a, b) < -35) return "Ninguém desejou boa sorte a ninguém.";
  return "Duas queens, uma música, uma vaga.";
}
function l17Show(st, rows, ttl) {
  const [a, b] = S.ls,
    est = l17Estilos(a, b),
    W = WD;
  L17 = { p: [a, b], est, rows, on: 0, t: 0, cue: [], tm: [], nr: 0, luz: undefined, tk: trackPick(), fin: st[st.length - 1][1] };
  const L = L17;
  mStop();
  W.vs = null;
  [a, b].forEach((i, k) => {
    const e = l17E(i);
    if (e) Object.assign(e, { bx: k ? 214 : 106, x: k ? 214 : 106, y: 130, lado: k ? 1 : 2, auto: l17Auto, m17: "leve", m17t: 0, fila: [], solo: 0, emo: () => (e.em17 || ""), flt: "brightness(.35)" });
  });
  W.ents.forEach((e) => {
    if (L.p.includes(e.id) || typeof e.id != "number") return;
    e.emo = () => e.em17 || "";
    e.auto = (z, dt) => ((z.ph17 = (z.ph17 || R(0, 6)) + dt * 9), (z.jy = z.jy17 ? Math.abs(Math.sin(z.ph17)) * 5 : 0), (z.sfr = z.jy17 ? 3 : 0));
  });
  // luz: só quem está em foco; no escuro da assinatura, um cone só
  const cf = W.cfg;
  cf.spots = () =>
    L.p
      .filter((i) => L.luz == null || L.luz === i)
      .map(l17E)
      .filter(Boolean)
      .map((e) => [e.x, e.y, L17ST[est[e.id]].cor, L.luz === undefined ? 0 : 1]);
  if (W.spots) W.spots = cf.spots;
  const tk0 = cf.tick,
    top0 = cf.top;
  cf.tick = (w, dt) => (tk0 && tk0(w, dt), l17Tick(w, dt));
  cf.top = (X, t, w) => {
    if (L.noite && L.luz != null) {
      const e = l17E(L.luz);
      X.save();
      X.fillStyle = "rgba(4,0,12,.78)";
      X.beginPath();
      X.rect(-200, -200, 720, 620);
      X.ellipse(Math.round(e.x), Math.round(e.y - 28), 26, 44, 0, 0, 6.283, true);
      X.fill("evenodd");
      X.restore();
    }
    top0 && top0(X, t, w);
  };
  const apr = (i, k) => (el) => {
    const e = l17E(i),
      E = L17ST[est[i]];
    if (e) (e.flt = null), l17Move(i, E.mv[0] == "anda" ? "pose" : "mao");
    L.luz = i;
    l17Hold("medium", i, 1);
    say(i, P(L17SI[est[i]]), 700);
    // 15.1: sem cartão de estilo no painel; a luz e o balão já apresentam cada uma
  };
  A.innerHTML = `<div class=j5-hd><h2>${ttl}</h2></div><div id=st></div><div class=c id=nb></div>`;
  j5Hold("wide");
  seq([
    [900, apr(a), { anim: 900 }],
    [200, (el) => ((l17E(a) || {}).flt = "brightness(.45)", apr(b)(el)), { anim: 900 }],
    [
      300,
      (el) => {
        [a, b].forEach((i) => ((l17E(i) || {}).flt = null));
        L.luz = null;
        j5Hold("wide", null, null, 1.2);
        ap(el, `<div class="pan pop l17-mu"><p>${l17Entre(a, b)}</p><b>🎵 ${L.tk.name}</b></div>`);
        const o = S.qs.filter((x) => !L.p.includes(x));
        const br = S.as ? o.filter((x) => (S.bt || []).includes(x)) : [];
        if (br.length) say(P(br), P(["Eu tô assistindo o meu destino subir no palco.", "Uma delas vai escrever o meu nome. Ou não.", "Ninguém fala comigo agora."]), 600);
        else if (o.length) say(P(o), P(["Eu não consigo olhar.", "Boa sorte, meninas!", "Minhas unhas já eram.", "Começa logo, eu vou infartar!"]), 600);
      },
      { auto: 1 },
    ],
    [
      700,
      () => {
        $("#nb").innerHTML = `<button type=button class="btn r17-c on" onclick="l17Vai()">🎶 Que comece!</button>`;
      },
    ],
  ]);
}
// ---------- encaixe: o cálculo continua no lugar dele; só a apresentação muda ----------
function l17Pega(f, me, args) {
  const L = [],
    s0 = seq;
  seq = (st) => L.push(...st);
  try {
    f.apply(me, args);
  } finally {
    seq = s0;
  }
  return L;
}
// as notas de cada round, sem mostrar nada
function l17Notas(st) {
  const rows = [[], []],
    v0 = wVS;
  wVS = function (ra, rb) {
    rows[0].push(+ra);
    rows[1].push(+rb);
    return v0.apply(this, arguments);
  };
  const H = [];
  try {
    st.forEach(([, f]) => {
      const n = rows[0].length,
        d = document.createElement("div");
      if (!/wVS/.test(String(f))) return;
      f(d);
      if (rows[0].length > n) H.push(d.innerHTML);
    });
  } finally {
    wVS = v0;
  }
  for (const k in BUB) delete BUB[k];
  return { rows, H };
}
// a jogadora estava em cena: as notas se acumulam numa ficha só, e ela lê quando quiser
function l17Meu(st, H) {
  const ini = $("#nb");
  if (ini) ini.innerHTML = "";
  if (WD) WD.vs = null;
  // 15.1: as notas de cada rodada ficam recolhidas; abre quem quiser
  const sec = H.map((h, k) => {
    const t = document.createElement("div");
    t.innerHTML = h;
    return `<section><b>${["Sincronia", "Dança", "Presença", "Expressão", "Surpresa"][k] || ""}</b>${[...t.querySelectorAll(".bar")].map((x) => x.outerHTML).join("")}</section>`;
  }).join("");
  seq([
    [500, (el) => ap(el, `<details class="pan pop l17-r"><summary>📊 Ver as notas da dublagem</summary><div>${sec}</div></details>`), { auto: 1 }],
    [300, (el) => ap(el, j5Mad("Eu tomei a minha decisão.")), { auto: 1 }],
    [1900, (el) => st[st.length - 1][1](el)],
  ]);
}
if (R17.man) {
  const d0 = dols,
    s0 = smkRes;
  const liga = (f, ttl) =>
    function () {
      L17 = null;
      try {
        const st = l17Pega(f, this, arguments),
          { rows, H } = l17Notas(st);
        if (rows[0].length < 4 || !WD || WD.cfg.kind != "lip") return seq(st);
        lipOff();
        const eu = S.ls.includes(S.me) && !S.spec;
        if (eu) return l17Meu(st, H);
        l17Show(st, rows, ttl(arguments));
      } catch (e) {
        console.error("[palco17]", e);
        L17 = null;
        return f.apply(this, arguments);
      }
    };
  dols = liga(d0, () => (ce().f ? "🏆 Lip Sync pela Coroa" : S.as ? "💄 Lip Sync pelo Legado" : "💋 Lip Sync de Sobrevivência"));
  smkRes = liga(s0, (a) => "🔥 " + a[1]);
}
