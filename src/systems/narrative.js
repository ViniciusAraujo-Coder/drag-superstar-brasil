// ================= CONFESSIONÁRIO E NARRATIVA (v3.0) =================
// Depois de cada eliminação a sua queen grava um confessionário. O assunto e o tom escolhidos:
//  • mudam fama e moral na hora;
//  • mudam a relação com a queen citada quando o episódio "vai ao ar" (início do episódio seguinte);
//  • constroem a sua NARRATIVA na temporada, que dá um bônus real (prova ou lip sync).
const ARC = {
  vil: { ic: "😈", n: "Vilã da Temporada", d: "+6 na prova (a edição adora drama), mas a cada episódio alguém se irrita com você." },
  que: { ic: "😇", n: "Queridinha do Público", d: "+5 no lip sync e +3 de fama sempre que um episódio vai ao ar." },
  com: { ic: "😂", n: "Palhaça Oficial", d: "+10 na prova quando o desafio pede humor." },
  emo: { ic: "😭", n: "Coração Aberto", d: "+6 de moral e +5 de energia por episódio, e +4 no lip sync." },
  est: { ic: "🧠", n: "Estrategista", d: "+4 na prova e +2 de fama sempre que um episódio vai ao ar: a edição adora quem joga." },
  sin: { ic: "🎯", n: "A Autêntica", d: "+4 no lip sync, e quem você cita no confessionário passa a te respeitar mais." },
};
const TONES = {
  hum: { ic: "😇", n: "Humilde", h: "+moral · a citada gosta", arc: "que" },
  sha: { ic: "💅", n: "Shade", h: "++fama · a citada se irrita", arc: "vil" },
  pia: { ic: "😂", n: "Piada", h: "fama se a piada pegar (Humor)", arc: "com" },
  emo: { ic: "😭", n: "Emoção", h: "++moral · o público se comove", arc: "emo" },
  est: { ic: "🧠", n: "Estratégica", h: "+fama · a citada se sente usada", arc: "est" },
  sin: { ic: "🎯", n: "Sincera", h: "+moral +fama · sem ofender", arc: "sin" },
};
const CFL = {
  hum: {
    eu: [
      "Eu {p}, mas sei que ainda tenho muito a aprender. Cada semana aqui é uma aula.",
      "Não vim pra ser perfeita, vim pra ser verdadeira. E essa semana eu {p}.",
      "Eu {p} porque as meninas dessa sala me puxam pra cima. Gratidão, de verdade.",
    ],
    o: [
      "A {n} é uma artista enorme. Eu aprendo só de olhar pra ela.",
      "Tenho muito respeito pela {n}. Ela merece cada segundo nesse palco.",
      "Se eu tiver metade da garra da {n}, eu já tô feita.",
    ],
  },
  sha: {
    eu: [
      "Eu {p}? Querida, eu SOU a temporada. As outras são figurantes.",
      "Olha, eu {p} sem nem suar o rímel. Imagina quando eu tentar.",
      "Eu não compito com ninguém aqui dentro. Eu compito com o espelho.",
    ],
    o: [
      "A {n}? Ela é linda… de longe. Bem de longe.",
      "Amo a {n}! Do lado dela eu pareço ainda melhor na passarela.",
      "A {n} tem muito talento. Pena que ela esconde tão bem.",
    ],
  },
  pia: {
    eu: [
      "Eu {p}! Meu salto quebrou, minha peruca voou, mas a dignidade… essa eu nunca tive.",
      "Essa semana eu {p}. Minha mãe vai assistir e perguntar: “e o diploma?”",
      "Eu {p} e ainda tenho cola quente no cotovelo. Arte é sofrimento, meu bem.",
    ],
    o: [
      "Eu e a {n} somos iguais: as duas achamos que vamos ganhar. Uma tá enganada.",
      "Se a {n} fosse tempero, seria sal: necessária, mas ninguém pede mais.",
      "Eu e a {n} temos tudo em comum. Só que eu tenho talento também.",
    ],
  },
  emo: {
    eu: [
      "Eu {p}… e lembrei de quando eu me montava escondida no quarto. Olha onde eu tô agora.",
      "Tem dia que pesa. Essa semana eu {p}, e eu só queria um abraço da minha família.",
      "Eu {p} e chorei no camarim. De alívio, de medo, de tudo junto.",
    ],
    o: [
      "A {n} me lembrou por que eu comecei. A gente se enxerga uma na outra.",
      "Ver a {n} daquele jeito mexeu comigo. Aqui dentro a gente vira família.",
      "Eu queria dizer pra {n}: você não tá sozinha. Nunca esteve.",
    ],
  },
};
CFL.est = {
  eu: [
    "Eu {p}, e isso faz parte do plano. Ninguém aqui sabe qual é o meu próximo passo.",
    "Cada semana eu observo quem está forte e quem está cansada. Essa semana eu {p}. Anotado.",
    "Eu {p}. Agora eu sei exatamente em quem ficar de olho.",
  ],
  o: [
    "A {n} é uma peça importante no tabuleiro. Por enquanto, ela fica do meu lado.",
    "Eu gosto da {n}. E gosto mais ainda de saber o que ela vai fazer antes dela.",
    "A {n} acha que a gente é aliada. A gente é. Até a semana certa.",
  ],
};
CFL.sin = {
  eu: [
    "Eu {p} e vou ser honesta: dava para ter feito melhor.",
    "Sem pose: essa semana eu {p} e foi exatamente o que eu mereci.",
    "Eu {p}. Não vou fingir que foi fácil, nem que foi perfeito.",
  ],
  o: [
    "A {n} é talentosa e às vezes é difícil de conviver. As duas coisas são verdade.",
    "Eu não sou amiga da {n}, mas reconheço: ela trabalhou mais do que eu essa semana.",
    "A {n} me irrita e me inspira. Pronto, falei.",
  ],
};
const CFP = {
  WIN: "venci o desafio",
  HIGH: "fiquei entre as melhores",
  SAFE: "fiquei salva",
  LOW: "quase fui parar no bottom",
  BOTTOM: "dublei pela minha vida",
  TOP2: "cheguei ao top 2",
};
let CF = null;

function arcOf() {
  const a = S && S.arc;
  if (!a) return null;
  const e = Object.entries(a).sort((x, y) => y[1] - x[1]);
  return e[0][1] >= 2 && e[0][1] > e[1][1] ? e[0][0] : null;
}
function arcTxt() {
  const k = arcOf();
  return k ? `📺 Narrativa: ${ARC[k].ic} ${ARC[k].n}` : "📺 Narrativa: ainda em aberto";
}
const arcHtml = () => {
  const k = arcOf(),
    a = (S && S.arc) || {};
  return `<div class=narr><b>📺 Sua narrativa na temporada</b>${
    k
      ? `<p><span class=chip style=background:#ffd24a>${ARC[k].ic} ${ARC[k].n}</span> ${ARC[k].d}</p>`
      : "<p class=sm>Ainda em aberto. O tom dos seus confessionários decide: repita um estilo (2 vezes e mais que os outros) para assumir uma narrativa.</p>"
  }<div class=row>${Object.entries(TONES)
    .map(([t, o]) => `<span class=chip style="background:${ARC[o.arc] && k == o.arc ? "#ffd24a" : "#c9a0e8"}">${o.ic} ${o.n}: ${a[o.arc] || 0}</span>`)
    .join("")}</div></div>`;
};

// ---------- tela do confessionário ----------
function confSubj() {
  const me = S.me,
    L2 = [{ k: "eu", x: null, t: "Sobre a minha semana", ic: "🪞" }],
    w = (S.ord || [])[0],
    gone = (S.elo || []).filter((i) => (S.eep || {})[i] == S.ep && i != me),
    used = new Set([me]);
  if (w != null && w != me && S.qs.includes(w)) {
    L2.push({ k: "w", x: w, t: "Sobre a vencedora da semana", ic: "👑" });
    used.add(w);
  }
  if (gone.length) {
    L2.push({ k: "g", x: gone[0], t: "Sobre quem acabou de sair", ic: "👋" });
    used.add(gone[0]);
  }
  const rv =
    S.riv != null && S.qs.includes(S.riv) && !used.has(S.riv)
      ? S.riv
      : S.qs.filter((x) => !used.has(x)).sort((a, b) => S.rel[a] - S.rel[b])[0];
  if (rv != null && L2.length < 4) {
    L2.push({ k: "r", x: rv, t: S.riv === rv ? "Sobre a minha rival" : "Sobre quem não vai com a minha cara", ic: "⚔️" });
    used.add(rv);
  }
  const cr = S.qs.filter((x) => !used.has(x) && (S.rom[x] || 0) >= 40)[0];
  if (cr != null && L2.length < 4) L2.push({ k: "c", x: cr, t: "Sobre o meu crush", ic: "💘" });
  return L2;
}
function confScr() {
  S.cfe = S.ep;
  CF = { subj: confSubj(), s: null, tone: null, line: "", ty: 0, done: 0, talk: 0, md: 0 };
  gm("dock");
  scene("conf", { ep: S.ep }, 1);
  typeof sfx == "function" && sfx("rec");
  confUI();
}
function confUI() {
  const ep = ce().f ? "Grande Final" : "Episódio " + (S.ep + 1);
  if (CF.s == null) {
    A.innerHTML = `<div class=dhd>🎥 Confessionário · ${ep}</div><p class=sm>Sobre o que você vai falar? Vai ao ar no próximo episódio.</p><div class=cfg>${CF.subj
      .map(
        (s, i) =>
          `<button type=button class="btn cfb" onclick="confPick(${i})">${s.x != null ? av(Q[s.x], 40) : av(Q[S.me], 40)}<span><b>${s.ic} ${s.t}</b><small>${s.x != null ? Q[s.x].n + " · " + rl(s.x) : "o seu desempenho"}</small></span></button>`,
      )
      .join("")}</div>`;
    return;
  }
  if (CF.tone == null) {
    const s = CF.subj[CF.s];
    A.innerHTML = `<div class=dhd>🎥 ${s.ic} ${s.t}${s.x != null ? " · " + Q[s.x].n : ""}</div><p class=sm>Qual é o tom?</p><div class=cfg>${Object.entries(TONES)
      .map(([k, t]) => `<button type=button class="btn cft" onclick="confTone('${k}')"><span class=cfi>${t.ic}</span><span><b>${t.n}</b><small>${t.h}</small></span></button>`)
      .join("")}</div><div class=c><button class="btn sm ghost" onclick="CF.s=null;confUI()">← Outro assunto</button></div>`;
    return;
  }
  A.innerHTML = `<div class=dhd>🎥 Gravando…</div><p class=cfl>“${CF.line}”</p><div class=cfr>${CF.fx.map((f) => `<span class="chip ${f[1]}">${f[0]}</span>`).join("")}</div><p class=sm>${arcTxt()}${arcOf() ? " · " + ARC[arcOf()].d : ""}</p><div class=c><button class=btn onclick="confEnd()">🍷 Ir para os Bastidores</button></div>`;
}
function confPick(i) {
  CF.s = i;
  confUI();
}
function confTone(tn) {
  const s = CF.subj[CF.s],
    x = s.x,
    me = Q[S.me],
    nm = x != null ? nm1(x) : "",
    myp = S.hist[S.me][S.ep],
    fx = [],
    cl = (v) => Math.max(0, Math.min(100, v)),
    fame = (d) => {
      S.fame[S.me] = cl(S.fame[S.me] + d);
      fx.push([`${d >= 0 ? "+" : ""}${d} fama`, d >= 0 ? "up" : "dn"]);
    },
    moral = (d) => {
      S.mo = cl(S.mo + d);
      fx.push([`${d >= 0 ? "+" : ""}${d} moral`, d >= 0 ? "up" : "dn"]);
    },
    air = (d) => {
      if (x == null) return;
      (S.air = S.air || []).push({ x, d, t: tn });
      fx.push([`${Q[x].n.split(" ")[0]} vai assistir (${d >= 0 ? "+" : ""}${d} amizade)`, d >= 0 ? "up" : "dn"]);
    };
  S.arc = S.arc || { vil: 0, que: 0, com: 0, emo: 0 };
  ["est", "sin"].forEach((k) => (S.arc[k] = S.arc[k] || 0));
  let line = P((s.bk && typeof CF17 != "undefined" && CF17[s.bk][tn]) || CFL[tn][x == null ? "eu" : "o"])
    .replace(/{n}/g, nm)
    .replace(/{p}/g, CFP[myp] || "sobrevivi");
  if (tn == "hum") {
    moral(4);
    fame(1);
    air(40);
  } else if (tn == "sha") {
    fame(x != null && x == (S.ord || [])[0] ? 6 : 4);
    if (x == null) moral(2);
    air(-70);
  } else if (tn == "pia") {
    const ok = Math.random() < 0.35 + me.s.hum / 150;
    if (ok) {
      fame(4);
      air(10);
      fx.push(["a equipe gargalhou", "up"]);
    } else {
      fame(-1);
      moral(-3);
      line += " …(silêncio constrangedor da equipe)";
      fx.push(["a piada não pegou", "dn"]);
    }
  } else if (tn == "est") {
    fame(3);
    moral(1);
    air(-15);
    fx.push(["a produção adorou a jogada", "up"]);
  } else if (tn == "sin") {
    moral(3);
    fame(2);
    air(10);
  } else {
    moral(6);
    fame(["LOW", "BOTTOM"].includes(myp) || s.k == "g" ? 4 : 1);
    air(25);
  }
  const before = arcOf();
  S.arc[TONES[tn].arc]++;
  const after = arcOf();
  if (after && after != before) {
    fx.push([`nova narrativa: ${ARC[after].ic} ${ARC[after].n}`, "gd"]);
    typeof toast == "function" && toast(`Nova narrativa: <b>${ARC[after].n}</b>`, ARC[after].ic);
  }
  S.cfn = (S.cfn || 0) + 1;
  lg(S.me, "(confessionário) " + line);
  CF.tone = tn;
  CF.line = line;
  CF.ty = 0;
  CF.talk = 1;
  CF.md = tn == "emo" ? 2 : tn == "sha" ? 0 : 1;
  CF.fx = fx;
  typeof sfx == "function" && sfx(tn == "sha" ? "shade" : tn == "pia" && fx.some((f) => f[0].includes("gargalhou")) ? "cheer" : "rec");
  typeof achAdd == "function" && achAdd("conf");
  confUI();
}
function confEnd() {
  CF = null;
  untuck();
}

// ---------- cenário do confessionário (close na sua queen) ----------
function bgConf(X, W) {
  for (let y = 0; y < 192; y += 2) F(X, 0, y, 320, 2, mixc("#3a0f4a", "#12031c", y / 192));
  // papel de parede com losangos
  for (let y = 6; y < 150; y += 16)
    for (let x = ((y / 16) % 2) * 12 + 4; x < 320; x += 24) {
      F(X, x, y, 2, 2, "#4a1a60");
      F(X, x - 2, y + 2, 6, 2, "#4a1a60");
      F(X, x, y + 4, 2, 2, "#4a1a60");
    }
  // ring light
  for (let a = 0; a < 6.283; a += 0.05) {
    const x = Math.round(48 + Math.cos(a) * 30),
      y = Math.round(66 + Math.sin(a) * 30);
    F(X, x - 1, y - 1, 3, 3, "#fff6e0");
    F(X, x, y, 1, 1, "#ffffff");
  }
  F(X, 47, 96, 3, 96, "#2a1a30");
  F(X, 40, 186, 17, 3, "#2a1a30");
  // poltrona de veludo atrás da queen
  const cx = 160;
  for (let y = 52; y < 192; y++) {
    const r = y < 70 ? Math.round(Math.sqrt(Math.max(0, 18 * 18 - (70 - y) * (70 - y)))) + 36 : 54;
    F(X, cx - r, y, r * 2, 1, y % 14 < 1 ? "#5a0f3a" : "#8a1c5a");
  }
  for (let y = 66; y < 150; y += 14) for (let x = cx - 40; x <= cx + 40; x += 20) F(X, x + (y % 28 ? 10 : 0), y, 2, 2, "#ffd24a");
  F(X, cx - 62, 120, 14, 72, "#7a1650");
  F(X, cx + 48, 120, 14, 72, "#7a1650");
  F(X, cx - 62, 118, 14, 4, "#a02a70");
  F(X, cx + 48, 118, 14, 4, "#a02a70");
  // mesinha com champanhe e lenços
  F(X, 236, 138, 54, 4, "#ffd24a");
  F(X, 238, 142, 50, 3, "#a8801a");
  F(X, 260, 145, 6, 47, "#3a2448");
  F(X, 270, 122, 6, 16, "#9ad0ff");
  F(X, 271, 116, 4, 6, "#fff6c0");
  F(X, 246, 128, 16, 10, "#ff9bd0");
  F(X, 249, 124, 6, 4, "#ffffff");
  // placa de neon e logo
  F(X, 214, 16, 92, 26, "#1a0626");
  F(X, 214, 16, 92, 2, "#ff2bd6");
  F(X, 214, 40, 92, 2, "#ff2bd6");
  F(X, 214, 16, 2, 26, "#ff2bd6");
  F(X, 304, 16, 2, 26, "#ff2bd6");
}
function fxConf(X, t, W) {
  ntext(X, "CONFESSIONÁRIO", 260, 32, 6, "#ffb3f3", "#ff2bd6");
  glow(X, 48, 66, 46, "#fff2d0", 0.18 + 0.03 * Math.sin(t * 2));
  glow(X, 160, 70, 90, "#ff4fa8", 0.1);
}
function topConf(X, t, W) {
  if (!S || !Q[S.me]) return;
  const talk = CF && CF.talk && CF.ty < (CF.line || "").length,
    fr = talk && Math.sin(t * 9) > 0.55 ? 3 : 0,
    b = Math.round(Math.sin(t * 1.6) * 1.2),
    cv = sprC(Q[S.me], 0, fr, S.lk || null);
  X.imageSmoothingEnabled = false;
  X.drawImage(cv, 160 - 48, 30 + b, 96, cv.height * 3); // 4.0: sprite de 64 px (os pés ficam atrás da poltrona)
  // braço da poltrona na frente (profundidade)
  F(X, 98, 168, 18, 24, "#7a1650");
  F(X, 204, 168, 18, 24, "#7a1650");
  F(X, 98, 166, 18, 3, "#a02a70");
  F(X, 204, 166, 18, 3, "#a02a70");
}
function uiConf(X, W, SP) {
  const v = gVis(),
    [wx0, wy0] = SP(0, 0),
    [wx1, wy1] = SP(320, 192),
    x0 = Math.max(wx0, 0),
    x1 = Math.min(wx1, v.cw),
    y0 = Math.max(wy0, v.t + 4),
    y1 = Math.min(wy1, v.b - 4),
    t = W.t,
    pad = 10,
    L2 = 18;
  // cantos do visor
  X.fillStyle = "#ffffffcc";
  [
    [x0 + pad, y0 + pad, 1, 1],
    [x1 - pad, y0 + pad, -1, 1],
    [x0 + pad, y1 - pad, 1, -1],
    [x1 - pad, y1 - pad, -1, -1],
  ].forEach(([x, y, sx, sy]) => {
    X.fillRect(sx > 0 ? x : x - L2, sy > 0 ? y : y - 3, L2, 3);
    X.fillRect(sx > 0 ? x : x - 3, sy > 0 ? y : y - L2, 3, L2);
  });
  // REC e tempo
  if (Math.floor(t * 2) % 2 == 0) {
    X.fillStyle = "#ff2d55";
    X.beginPath();
    X.arc(x0 + pad + 14, y0 + pad + 16, 6, 0, 6.283);
    X.fill();
  }
  const tc = (s) => String(Math.floor(s)).padStart(2, "0");
  X.font = "18px VT323, monospace";
  X.textAlign = "left";
  X.textBaseline = "middle";
  X.fillStyle = "#ffffff";
  X.fillText("REC", x0 + pad + 26, y0 + pad + 17);
  X.fillStyle = "#ffffffaa";
  X.fillText(`00:${tc(t / 60)}:${tc(t % 60)}:${tc((t * 30) % 30)}`, x0 + pad + 64, y0 + pad + 17);
  // legenda com o texto sendo dito
  if (CF && CF.line) {
    if (CF.ty < CF.line.length) {
      const n0 = Math.floor(CF.ty);
      CF.ty += (W.dt || 1 / 60) * 42;
      if (Math.floor(CF.ty) != n0 && n0 % 3 == 0 && typeof sfx == "function") sfx("type");
    }
    const s = CF.line.slice(0, Math.floor(CF.ty)),
      mw = Math.min(560, x1 - x0 - 60);
    X.font = "20px VT323, monospace";
    const ws = s.split(" "),
      ls = [];
    let ln = "";
    ws.forEach((w) => {
      const tt = ln ? ln + " " + w : w;
      if (X.measureText(tt).width > mw && ln) {
        ls.push(ln);
        ln = w;
      } else ln = tt;
    });
    ls.push(ln);
    const lh = 21,
      by = y1 - pad - 30 - ls.length * lh;
    X.textAlign = "center";
    ls.forEach((l, k) => {
      const w = X.measureText(l).width;
      X.fillStyle = "#0b0214cc";
      X.fillRect((x0 + x1) / 2 - w / 2 - 8, by + k * lh - 11, w + 16, lh);
      X.fillStyle = "#ffffff";
      X.fillText(l, (x0 + x1) / 2, by + k * lh);
    });
  }
  // tarja com o nome (entra deslizando)
  const sl = Math.min(1, t / 0.6),
    e = 1 - Math.pow(1 - sl, 3),
    nm = Q[S.me].n,
    sub = (ce().f ? "Grande Final" : "Episódio " + (S.ep + 1)) + " · " + Q[S.me].p;
  X.font = "16px 'Press Start 2P', 'VT323', monospace";
  const w1 = Math.max(X.measureText(nm).width, 140) + 28,
    lx = x0 + pad + 6 - (1 - e) * (w1 + 40),
    ly = y1 - pad - 26;
  X.fillStyle = "#ff2bd6";
  X.fillRect(lx, ly - 30, w1, 26);
  X.fillStyle = "#ffd24a";
  X.fillRect(lx, ly - 4, w1 * 0.8, 3);
  X.fillStyle = "#0b0214e6";
  X.fillRect(lx, ly - 1, w1 * 0.8, 20);
  X.textAlign = "left";
  X.fillStyle = "#ffffff";
  X.fillText(nm, lx + 12, ly - 16);
  X.font = "16px VT323, monospace";
  X.fillStyle = "#ffd6f6";
  X.fillText(sub, lx + 10, ly + 9);
}
SCENES.conf = function () {
  world({
    kind: "conf",
    cine: 1,
    bg: bgConf,
    fx: fxConf,
    top: topConf,
    ui: uiConf,
    cam: () => [160, 96],
    ents: [],
    tick: (W, dt) => {
      W.dt = dt;
    },
  });
};

// ---------- encaixe no fluxo da temporada ----------
{
  const ut0 = untuck;
  untuck = function () {
    if (S && !S.spec && S.qs.includes(S.me) && S.cfe !== S.ep && !ce().f) return confScr();
    return ut0();
  };
  // o episódio "vai ao ar": as queens assistem aos confessionários e a narrativa rende bônus
  const nx0 = nxt;
  nxt = function () {
    const air = (S.air || []).slice();
    S.air = [];
    const r = nx0();
    try {
      confAir(air);
    } catch (e) {
      console.error(e);
    }
    return r;
  };
  // narrativa na prova
  const rn0 = run;
  run = function (perf) {
    const k = arcOf(),
      w = ce().w || {};
    let b = 0;
    if (!S.spec && S.qs.includes(S.me)) {
      if (k == "vil") b += 6;
      if (k == "est") b += 4;
      if (k == "com" && (w.hum || 0) >= 0.4) b += 10;
    }
    S.arcB = b;
    const r = rn0(perf + b);
    if (b) {
      const h = A.querySelector("h2");
      h && h.insertAdjacentHTML("afterend", `<p class=sm>📺 ${ARC[k].ic} ${ARC[k].n}: <b>+${b}</b> na sua prova.</p>`);
    }
    return r;
  };
  // narrativa no lip sync
  const d0 = dols;
  dols = function (mv) {
    const k = arcOf(),
      add = (k == "que" ? 5 : k == "emo" || k == "sin" ? 4 : 0) + (typeof chOn == "function" && chOn("salto") ? 5 : 0);
    S.lsb = (S.lsb || 0) + add;
    try {
      return d0(mv);
    } finally {
      S.lsb -= add;
    }
  };
  // o painel de desempenho mostra a narrativa
  const pd0 = PANE.des;
  PANE.des = function () {
    return arcHtml() + pd0();
  };
  // o confessionário da produção (evento na Werk Room) também conta para a narrativa
  const pr0 = prodR;
  prodR = function (j) {
    const p = S.prod;
    if (p && !p.done) {
      S.arc = S.arc || { vil: 0, que: 0, com: 0, emo: 0 };
      if (p.k == "conf" && j == 0) S.arc.que++;
      if (p.k == "conf" && j == 1) S.arc.vil++;
      if (p.k == "fofo" && j == 2) S.arc.vil++;
      if (p.k == "fofo" && j == 1) S.arc.que++;
    }
    return pr0(j);
  };
}
function confAir(air) {
  if (!S || S.spec || !S.qs.includes(S.me)) return;
  const k = arcOf(),
    cl = (v) => Math.max(0, Math.min(1000, v)),
    seen = [];
  air.forEach((a) => {
    if (!S.qs.includes(a.x) || Math.random() > 0.8) return;
    S.rel[a.x] = cl(S.rel[a.x] + a.d + (k == "sin" && a.d > 0 ? 10 : 0)); // A Autêntica: quem ela cita respeita mais
    seen.push(a.x);
    lg(
      a.x,
      a.d < 0
        ? P(["Eu vi o seu confessionário. Bonito, hein?", "Então é isso que você fala de mim pelas costas?", "Assisti ao episódio. Vamos conversar, querida."])
        : P(["Vi o que você falou de mim no confessionário. Obrigada, de coração.", "Chorei vendo o seu confessionário, sua boba.", "Você falou de mim na TV! Que fofa."]),
    );
  });
  if (k == "que") S.fame[S.me] = Math.min(100, S.fame[S.me] + 3);
  if (k == "est") S.fame[S.me] = Math.min(100, S.fame[S.me] + 2);
  if (k == "emo") {
    S.mo = Math.min(100, S.mo + 6);
    S.en = Math.min(100, S.en + 5);
  }
  if (k == "vil") {
    const o = S.qs.filter((x) => x != S.me);
    if (o.length) {
      const x = P(o);
      S.rel[x] = cl(S.rel[x] - 30);
      lg(x, "A edição tá te pintando de vilã… e eu tô começando a acreditar.");
    }
  }
  if (air.length || k)
    typeof toast == "function" &&
      toast(
        `O episódio foi ao ar!${seen.length ? ` ${seen.map((i) => Q[i].n.split(" ")[0]).join(", ")} assistiu ao seu confessionário.` : ""}${k ? ` ${ARC[k].ic} ${ARC[k].n} em alta.` : ""}`,
        "📺",
      );
}
