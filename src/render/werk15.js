// 10.0 · WERK ROOM: o backstage do programa
// =====================================================================
// Tudo sobre a sala mora aqui: planta, estações, assentos, desenho parado, desenho animado e luz.
//
// PLANTA (30×17 quadros de 16 px = 480×272). Um corredor central leva o olhar até a porta do PALCO,
// que é sempre o objetivo do episódio. De cada lado do corredor, zonas com função, cor e letreiro próprios:
//   parede   CAMARIM (rosa) · ELENCO | PALCO (dourado, centro) | MURAL · FIGURINO (azul)
//   meio     ATELIÊ (verde)          | tapete do corredor      | ENSAIO (roxo)
//   frente   LOUNGE (laranja)        | estrela do programa     | FOTO (rosa claro) · FLIPERAMA (turquesa)
// LINGUAGEM: letreiro aceso = nome da estação. Luz redonda no chão = é ali que se para e aperta E.
// PROFUNDIDADE: o que tem altura é um objeto de W.deco {y, draw}; o motor ordena junto com as queens,
// então dá para passar por trás da mesa, do sofá e do fliperama.
// =====================================================================
const WKM = [40, 88, 136]; // centro dos espelhos
const WKSEAT = [
  { x: 40, y: 100, dir: 3, k: "mk" },
  { x: 88, y: 100, dir: 3, k: "mk" },
  { x: 136, y: 100, dir: 3, k: "mk" },
  { x: 56, y: 178, dir: 3, k: "sew" },
  { x: 136, y: 178, dir: 3, k: "sew" },
  { x: 52, y: 226, dir: 0, k: "sofa" },
  { x: 78, y: 226, dir: 0, k: "sofa" },
];
// cor de cada estação
const WKC = { make: "#ff5fb8", elenco: "#ffb060", palco: "#ffd24a", mural: "#ffd24a", fig: "#4ab8ff", sew: "#3ddc97", inv: "#b8f050", ens: "#b07aff", som: "#b07aff", lounge: "#ff9a4a", lanche: "#ff9a4a", foto: "#ffc2e8", arc: "#2fd4c4" };
// k (chave), área de alcance (x, y, w, h, rr), pad = [x, y] da luz no chão, rótulo e ação
const WKST = () => {
  const sit = (k, s) => () => {
    const a = S.ap;
    wst(k);
    if (a) meSit(s);
  };
  return [
    { k: "make", x: 16, y: 56, w: 144, h: 26, rr: 13, pad: [112, 93], label: "💄 Penteadeira · fazer Glam (+10)", use: sit("gl", "mk") },
    { k: "elenco", x: 170, y: 44, w: 36, h: 36, rr: 14, pad: [188, 90], label: "📋 Quadro do elenco · ver amizades", use: () => tabO("ami") },
    { k: "palco", x: 214, y: 50, w: 52, h: 30, rr: 14, pad: [240, 91], label: "🚪 Porta do palco · ir para a Mini Challenge", use: () => mini() },
    { k: "mural", mural: 1, x: 278, y: 44, w: 24, h: 36, rr: 14, pad: [290, 90], label: "🏆 Mural da Fama · campeãs anteriores", use: () => typeof muralPlay == "function" && muralPlay() },
    { k: "fig", x: 316, y: 48, w: 148, h: 32, rr: 14, pad: [368, 91], label: "👗 Arara · proteger o look", use: () => wst("prot") },
    { k: "inv", x: 32, y: 130, w: 48, h: 30, rr: 12, pad: [56, 169], label: "🔍 Mesa de corte · investigar sabotagem", use: () => wst("inv") },
    { k: "sew", x: 112, y: 130, w: 48, h: 30, rr: 14, pad: [136, 169], label: "🧵 Máquina de costura · Glam (+10)", use: sit("gl", "sew") },
    { k: "ens", x: 324, y: 122, w: 120, h: 46, rr: 3, pad: [388, 146], label: "🎤 Tablado · ensaiar (+10)", use: () => wst("ens") },
    { k: "som", x: 464, y: 160, w: 16, h: 16, rr: 12, pad: [455, 188], label: "📻 Caixa de som · animar a Werk Room", use: () => (QL.party > 0 ? wmsg("A festa já está rolando! 🎶") : qlParty(WD)) },
    { k: "lounge", x: 32, y: 196, w: 64, h: 28, rr: 14, pad: [64, 236], label: "🛋️ Sofá · descansar (+30 energia)", use: sit("rest", "sofa") },
    { k: "lanche", x: 112, y: 208, w: 16, h: 14, rr: 11, pad: [120, 234], label: "🥂 Mesinha de petiscos · beliscar e ouvir fofoca", use: () => qlSnack() },
    { k: "foto", x: 310, y: 206, w: 52, h: 22, rr: 8, pad: [336, 224], label: "📸 Cantinho da foto · treinar a pose (de graça)", use: () => typeof t15Foto == "function" && t15Foto() },
    { k: "arc", x: 400, y: 200, w: 64, h: 24, rr: 13, pad: [416, 236], label: "🕹️ Fliperama · sala de jogos", use: () => (S.ap ? arcade() : wmsg("Sem ações restantes")) },
  ];
};
const wkSt = (k) => (typeof WD != "undefined" && WD && WD.props ? WD.props.find((p) => p.k == k) : null);

function wkCfg() {
  const nm = (i) => Q[i].n.split(" ")[0],
    ents = [{ id: S.me, me: 1, q: Q[S.me], x: 240, y: 222, name: "Você" }].concat(
      S.qs
        .filter((i) => i != S.me)
        .map((i) => ({
          id: i,
          q: Q[i],
          x: null,
          wander: 1,
          zone: [1, 5, 28, 15],
          name: nm(i),
          emo: function () {
            return this.watch ? "👀" : S.riv === i ? "⚔️" : S.hev && S.hev.i === i && !S.hev.done ? HEV[S.hev.e][1] : S.dr && S.dr.includes(i) ? "💢" : S.pp && S.pp[0] == i ? "❗" : S.hd && S.hd.includes(i) ? "💞" : this.act || rl(i).split(" ")[0];
          },
          label: () => `💬 ${Q[i].n} · ${rl(i)}`,
          use: () => menu(i),
        })),
    );
  return {
    kind: "werk",
    cols: 30,
    rows: 17,
    fit: 1,
    spd: 92,
    key: "w" + S.sn + "_" + S.slot + "_" + S.ep,
    ents,
    props: WKST(),
    pad: 1,
    btn: 1,
    wtarget: () => P([[P([1, 2, 3, 4, 5, 6, 7, 8, 9]), P([6, 7])], [P([12, 13, 16, 17]), P([6, 8, 10])], [P([20, 22, 24, 26, 28]), P([5, 8, 9])], [P([2, 4, 6, 8, 10]), 15], [P([18, 23, 25, 27]), 15]]),
    tick: (W, dt) => {
      rivApproach(W, dt);
      drStage(W, dt);
      W.ct = (W.ct == null ? 2.5 : W.ct) - dt;
      if (W.ct <= 0) {
        W.ct = R(6, 10);
        ambient(W);
      }
      W.ents.forEach((e) => {
        if (e.me || !e.wander) return;
        if (e.watch) {
          e.act = null;
          return;
        }
        e.act = e.mov ? null : stationAt(e.x, e.y);
        e.pose = e.act == "🎤" && Math.sin(W.t * 4 + e.ft) > 0.2 ? 3 : 0;
      });
      werkLife(W, dt);
    },
    bg: (X, W) => bgWerk(X, W),
    fx: (X, t, W) => {
      fxWerk(X, t, W);
      werkFx(X, t, W);
    },
    hint: () => `${"WASD/setas"} · E interage`,
  };
}

// ---------- ferramentas de desenho ----------
// objeto com altura: pintado uma vez, em coordenadas da sala; y = linha do chão onde ele apoia
function wkObj(W, y, x0, y0, w, h, paint, live) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d");
  g.translate(-x0, -y0);
  paint(g);
  W.deco.push({
    y,
    draw: (X, t, W2) => {
      X.drawImage(c, x0, y0);
      live && live(X, s4Mo() ? t : 0, W2);
    },
  });
}
// caixa com contorno, luz em cima e sombra embaixo
function wkBox(X, x, y, w, h, c) {
  F(X, x - 1, y - 1, w + 2, h + 2, "#14031c");
  F(X, x, y, w, h, c);
  F(X, x, y, w, 1, shd(c, 2));
  F(X, x, y + h - 1, w, 1, shd(c, -2));
}
function wkDisc(X, cx, cy, r, c) {
  for (let y = -r; y <= r; y++) {
    const w = Math.round(Math.sqrt(r * r - y * y));
    F(X, cx - w, cy + y, w * 2 + 1, 1, c);
  }
}
// caixa de letreiro (parada) e o nome aceso com lâmpadas correndo (animado)
function wkSignBox(X, x, y, w, h, c) {
  F(X, x - 2, y - 2, w + 4, h + 4, "#0a0210");
  F(X, x - 1, y - 1, w + 2, h + 2, shd(c, -2));
  F(X, x, y, w, h, "#1a0626");
}
function wkSignLit(X, s, x, y, w, h, c, t, sz, seed) {
  const off = Math.sin(t * 1.3 + seed * 2.1) > 0.985;
  for (let k = 0, n = Math.floor((w - 2) / 4); k <= n; k++) {
    const a = (Math.floor(t * 3) + k) % 3 == 0;
    F(X, x + 1 + k * 4, y - 1, 1, 1, a ? "#fff6c8" : c);
    F(X, x + 1 + k * 4, y + h, 1, 1, a ? c : "#fff6c8");
  }
  ntext(X, s, x + w / 2 + 0.5, y + h / 2 + sz * 0.5, sz, off ? shd(c, -1) : shd(c, 2), off ? null : c);
  if (!off) glow(X, x + w / 2, y + h / 2, w * 0.62, c, 0.16);
}
// letreiro de pé, para as estações que ficam no meio da sala
function wkPost(W, s, cx, base, w, c, seed) {
  const h = 11,
    y = base - 46;
  wkObj(
    W,
    base,
    cx - w / 2 - 3,
    y - 3,
    w + 6,
    50,
    (X) => {
      F(X, cx - 1, y + h, 3, 46 - h, "#14031c");
      F(X, cx, y + h, 1, 45 - h, "#c8a030");
      F(X, cx - 5, base - 2, 11, 2, "#14031c");
      F(X, cx - 4, base - 2, 9, 1, "#c8a030");
      wkSignBox(X, cx - w / 2, y, w, h, c);
    },
    (X, t) => wkSignLit(X, s, cx - w / 2, y, w, h, c, t, 5, seed),
  );
}

// letreiro montado em cima do próprio móvel
function wkTopSign(W, s, cx, base, y, w, c, seed) {
  wkObj(W, base, cx - w / 2 - 3, y - 3, w + 6, 17, (X) => wkSignBox(X, cx - w / 2, y, w, 11, c), (X, t) => wkSignLit(X, s, cx - w / 2, y, w, 11, c, t, 5, seed));
}

// ---------- cenário parado ----------
function s4BgWerk(X, W) {
  W.deco = [];
  const RG = wPal().rug;
  for (let y = 5; y < W.R; y++) for (let x = 0; x < W.C; x++) werkTile(X, x, y);
  wkFloor(X, W.w, W.h, RG);
  wkWall(X, W.w);
  W.block(0, 0, W.C, 5);
  wkCamarim(X, W);
  wkCentro(X, W);
  wkFigurino(X, W);
  wkAtelie(X, W);
  wkEnsaio(X, W);
  wkLounge(X, W);
  wkFotoArc(X, W);
}
function wkStar(X, cx, cy, r, c) {
  X.fillStyle = c;
  for (let y = Math.floor(-r); y <= r; y++)
    for (let x = Math.floor(-r); x <= r; x++) {
      const a = Math.atan2(x, -y / 0.55),
        d = Math.hypot(x, y / 0.55),
        u = Math.abs(((a / 6.2832) * 5 + 10.5) % 1 - 0.5) * 2; // 0 na ponta, 1 no vão
      if (d <= r * (1 - 0.58 * u)) X.fillRect(cx + x, cy + y, 1, 1);
    }
}
function wkFloor(X, w, h, RG) {
  // rodapé: a parede faz sombra no chão
  for (let y = 0; y < 14; y++) {
    X.globalAlpha = 0.5 * (1 - y / 14);
    F(X, 0, 80 + y, w, 1, "#05000c");
  }
  X.globalAlpha = 1;
  // luz da sala: corredor claro, cantos mais fechados
  X.save();
  X.globalCompositeOperation = "multiply";
  const g = X.createRadialGradient(240, 150, 60, 240, 160, 300);
  g.addColorStop(0, "#ffffff");
  g.addColorStop(0.55, "#cfc2e2");
  g.addColorStop(1, "#6a5a88");
  X.fillStyle = g;
  X.fillRect(0, 80, w, h - 80);
  X.restore();
  // ---- corredor: passadeira com barra dourada, da estrela até a porta (cores do tema da temporada) ----
  F(X, 214, 80, 52, 130, "#14031c");
  F(X, 215, 80, 50, 130, RG[3]);
  F(X, 217, 80, 46, 130, RG[0]);
  F(X, 219, 80, 42, 130, RG[2]);
  F(X, 225, 80, 30, 130, RG[1]);
  for (let y = 96; y < 196; y += 14) {
    for (let k = 0; k < 4; k++) F(X, 240 - k, y + k, k * 2 + 1, 1, RG[4]);
    for (let k = 0; k < 3; k++) F(X, 238 + k, y + 4 + k, 5 - k * 2, 1, RG[4]);
    F(X, 240, y + 3, 1, 1, RG[3]);
  }
  // ---- a estrela do programa, no fim do corredor ----
  s4PEll(X, 240, 222, 50, 24, "#14031c");
  s4PEll(X, 240, 222, 48, 22, "#ffd24a");
  s4PEll(X, 240, 222, 45, 20, RG[0]);
  s4PEll(X, 240, 222, 41, 17, RG[1]);
  s4PEll(X, 240, 222, 41, 17, RG[4], 1);
  wkStar(X, 240, 223, 32, "#a8701a");
  wkStar(X, 240, 221, 31, "#ffd24a");
  wkStar(X, 240, 221, 18, "#fff2b0");
}
function wkWall(X, w) {
  s4VGrad(X, 0, 0, w, 66, "#22062e", "#58186e");
  // papel de parede: leques art déco
  for (let y = 4, r = 0; y < 62; y += 10, r++)
    for (let x = r % 2 ? 8 : 0; x < w; x += 16) {
      F(X, x + 3, y, 2, 1, "#7a2e90");
      F(X, x + 1, y + 1, 6, 1, "#6a247e");
      F(X, x, y + 3, 1, 2, "#6a247e");
      F(X, x + 7, y + 3, 1, 2, "#6a247e");
      F(X, x + 3, y + 3, 2, 3, "#7a2e90");
    }
  F(X, 0, 0, w, 3, "#0c0214");
  F(X, 0, 3, w, 1, "#a8801a");
  // lambri
  F(X, 0, 62, w, 18, "#3a0c4a");
  F(X, 0, 61, w, 2, "#c8901a");
  F(X, 0, 61, w, 1, "#ffd24a");
  for (let x = 4; x < w; x += 24) {
    F(X, x, 66, 20, 10, "#2c0838");
    F(X, x, 66, 20, 1, "#1e0528");
    F(X, x, 75, 20, 1, "#58206a");
  }
  F(X, 0, 78, w, 2, "#14031c");
  // pilastras: separam as partes da parede
  [163, 206, 268, 305].forEach((x) => {
    F(X, x - 1, 3, 8, 77, "#14031c");
    F(X, x, 3, 6, 75, "#7a2a8a");
    F(X, x, 3, 2, 75, "#a04ab0");
    F(X, x + 5, 3, 1, 75, "#4a1258");
    F(X, x - 1, 60, 8, 3, "#c8901a");
    F(X, x + 2, 26, 3, 5, "#ffe0a8");
    F(X, x + 1, 31, 5, 1, "#c8901a");
  });
}
function wkCamarim(X, W) {
  WKM.forEach((c) => {
    // moldura dourada (as lâmpadas acendem no fx) e vidro com reflexo
    F(X, c - 21, 14, 43, 44, "#14031c");
    F(X, c - 20, 15, 41, 42, "#c8901a");
    F(X, c - 20, 15, 41, 1, "#fff0b0");
    F(X, c - 16, 19, 33, 35, "#14031c");
    for (let y = 20; y < 53; y++) F(X, c - 15, y, 31, 1, mixc("#d8c8f4", "#5a4890", (y - 20) / 33));
    for (let n = 0; n < 2; n++) for (let d = 0; d < 18; d++) F(X, Math.round(c - 13 + n * 12 + d * 0.6), Math.round(48 - d * 1.5), 3, 2, "#f0eaff");
  });
  // bancada de mármore rosa com gavetas
  s4Shadow(X, 12, 82, 152, 4, 0.5);
  wkBox(X, 16, 63, 145, 18, "#b0386e");
  wkBox(X, 14, 56, 148, 6, "#ffe4f2");
  for (let n = 0; n < 16; n++) F(X, 18 + ((n * 41) % 140), 58 + (n % 3), 4, 1, "#e8bcd4");
  WKM.forEach((c) =>
    [-20, 3].forEach((d) =>
      [65, 73].forEach((y) => {
        F(X, c + d, y, 18, 6, "#8a2454");
        F(X, c + d, y, 18, 1, "#d05a90");
        F(X, c + d + 7, y + 2, 4, 1, "#ffd24a");
      }),
    ),
  );
  // kits de maquiagem
  WKM.forEach((c, k) => {
    F(X, c - 17, 55, 11, 4, "#1b1226");
    ["#ff2bd6", "#ffd24a", "#3ddc97", "#4a8cff", "#ffffff", "#ff7a4d"].forEach((q, i) => F(X, c - 16 + (i % 3) * 3, 56 + (i > 2 ? 1 : 0), 2, 1, q));
    F(X, c - 3, 52, 5, 7, "#c8c8dc");
    F(X, c - 3, 52, 5, 1, "#ffffff");
    [-2, 0, 1].forEach((d, i) => F(X, c + d, 46 + i, 1, 6 - i, "#8a5a3a"));
    F(X, c - 2, 45, 1, 2, "#ff9bd0");
    ["#e0103a", "#ff2bd6", "#a01050"].forEach((q, i) => {
      F(X, c + 5 + i * 3, 53, 2, 3, q);
      F(X, c + 5 + i * 3, 56, 2, 3, "#ffd24a");
    });
    F(X, c + 15, 51, 4, 8, ["#ffb6dd", "#9fd8ff", "#ffe9a0"][k]);
    F(X, c + 16, 49, 2, 2, "#ffd24a");
  });
  // perucas em cabeças de isopor, entre os espelhos
  [
    [64, "#ff4fa8"],
    [112, "#2fd4c4"],
  ].forEach(([x, hc]) => {
    F(X, x - 1, 50, 3, 7, "#9aa0b8");
    F(X, x - 3, 56, 7, 2, "#6a6a80");
    wkDisc(X, x, 41, 7, "#14031c");
    F(X, x - 7, 41, 15, 14, "#14031c");
    wkDisc(X, x, 41, 6, hc);
    F(X, x - 6, 41, 4, 13, hc);
    F(X, x + 3, 41, 4, 13, shd(hc, -1));
    F(X, x - 6, 41, 1, 13, shd(hc, 2));
    F(X, x - 2, 42, 5, 8, "#f6eefa");
    F(X, x - 2, 45, 1, 1, "#14031c");
    F(X, x + 2, 45, 1, 1, "#14031c");
    F(X, x, 48, 1, 1, "#e0103a");
    F(X, x - 3, 37, 4, 1, shd(hc, 2));
  });
  wkSignBox(X, 50, 3, 76, 9, WKC.make);
  // cadeiras
  WKM.forEach((x) => {
    s4Shadow(X, x - 9, 100, 18, 3, 0.45);
    wkBox(X, x - 8, 83, 17, 11, "#d81f6a");
    for (let n = 0; n < 3; n++) F(X, x - 5 + n * 5, 87, 1, 1, "#7a0a3a");
    F(X, x - 9, 92, 19, 4, "#a01250");
    F(X, x - 1, 96, 3, 3, "#c0c0d0");
    F(X, x - 6, 99, 13, 1, "#8a8aa0");
  });
  // biombo de seda na entrada do camarim
  wkObj(W, 126, 0, 80, 20, 48, (Y) => {
    [0, 6, 12].forEach((x, n) => {
      const o = (n % 2) * 2;
      F(Y, x, 84 + o, 6, 42 - o, "#14031c");
      F(Y, x + 1, 85 + o, 4, 39 - o, ["#ff9bd0", "#ffc2e8", "#ff9bd0"][n]);
      for (let k = 0; k < 3; k++) {
        F(Y, x + 2, 92 + k * 11, 1, 5, "#2fae7a");
        F(Y, x + 2, 90 + k * 11, 2, 2, "#e0103a");
      }
    });
    F(Y, 2, 82, 9, 10, "#7b2cff"); // robe jogado por cima
    F(Y, 2, 82, 9, 1, "#c8a0ff");
    F(Y, 3, 92, 3, 3, "#5a18c0");
  });
  W.block(0, 6, 1, 2);
}
function wkCentro(X, W) {
  // ---- quadro do ELENCO (fotos: wkBoard) ----
  wkBox(X, 171, 20, 34, 38, "#8a4a1a");
  F(X, 173, 22, 30, 34, "#d08a48");
  wkSignBox(X, 171, 6, 34, 9, WKC.elenco);
  wkBoard(X);
  // ---- Mural da Fama ----
  wkMural(X);
  wkSignBox(X, 276, 6, 28, 9, WKC.mural);
  // ---- PORTA DO PALCO: arco de teatro ----
  F(X, 213, 0, 54, 80, "#14031c");
  F(X, 214, 3, 52, 77, "#c8901a");
  F(X, 214, 3, 2, 77, "#ffe08a");
  F(X, 217, 20, 46, 60, "#14031c");
  // luz do palco vazando pela fresta
  for (let y = 22; y < 80; y++) F(X, 219, y, 42, 1, mixc("#ffb0e0", "#fff6dc", (y - 22) / 58));
  s4Curtain(X, 218, 20, 18, 60, "#6a0626", "#d01a4c", 5);
  s4Curtain(X, 244, 20, 18, 60, "#6a0626", "#d01a4c", 5);
  F(X, 218, 52, 16, 3, "#ffd24a");
  F(X, 246, 52, 16, 3, "#ffd24a");
  for (let k = 0; k < 6; k++) {
    s4PEll(X, 222 + k * 7, 21, 4, 6, "#a01040");
    F(X, 219 + k * 7, 27, 7, 1, "#ffd24a");
  }
  wkSignBox(X, 216, 4, 48, 14, WKC.palco);
  F(X, 212, 80, 56, 4, "#14031c");
  F(X, 213, 80, 54, 2, "#ffd24a");
  F(X, 213, 82, 54, 2, "#a8701a");
  // balizadores com cordão de veludo
  [206, 273].forEach((x, n) =>
    wkObj(W, 104, x - 16, 82, 34, 24, (Y) => {
      F(Y, x - 1, 84, 3, 20, "#14031c");
      F(Y, x, 86, 1, 17, "#ffd24a");
      wkDisc(Y, x, 85, 2, "#ffd24a");
      F(Y, x - 4, 102, 9, 2, "#c8901a");
    }),
  );
}
// fotos do elenco: quem saiu fica em preto e branco com X, vencedora com estrela, você com alfinete rosa
function wkBoard(X) {
  if (typeof S == "undefined" || !S || !S.qs || typeof sprC != "function") return;
  const cast = S.qs
    .concat(S.elo || [])
    .filter((i, k, a) => Q[i] && a.indexOf(i) == k)
    .sort((a, b) => a - b);
  if (!cast.length) return;
  const cols = cast.length > 12 ? 5 : cast.length > 9 ? 4 : 3,
    rows = Math.ceil(cast.length / cols),
    cw = Math.floor(30 / cols),
    rh = Math.min(11, Math.floor(33 / rows)),
    x0 = 173 + Math.floor((30 - cols * cw) / 2);
  cast.forEach((i, k) => {
    const x = x0 + (k % cols) * cw,
      y = 23 + Math.floor(k / cols) * rh,
      pw = cw - 1,
      ph = rh - 1,
      out = (S.elo || []).includes(i),
      won = S.hist && S.hist[i] && S.hist[i].includes("WIN");
    F(X, x, y, pw, ph, out ? "#a8a0b0" : "#fdf4ff");
    try {
      X.save();
      if (out) X.filter = "grayscale(1) brightness(.7)";
      X.drawImage(sprC(Q[i], 0, 0, null), 7, 4, 18, 22, x + 1, y + 1, pw - 2, ph - 2);
      X.restore();
    } catch (e) {}
    if (out)
      for (let d = 0; d < ph; d++) {
        const q = Math.round((d * (pw - 1)) / (ph - 1));
        F(X, x + q, y + d, 1, 1, "#e0103a");
        F(X, x + pw - 1 - q, y + d, 1, 1, "#e0103a");
      }
    F(X, x + Math.floor(pw / 2), y - 1, 1, 2, i === S.me ? "#ff2bd6" : "#e0103a");
    if (won && !out) F(X, x + pw - 2, y + ph - 2, 2, 2, "#ffd24a");
  });
}
function wkMural(X) {
  wkBox(X, 278, 20, 24, 38, "#ffd24a");
  F(X, 280, 22, 20, 34, "#4a0a33");
  F(X, 280, 22, 20, 1, "#2a0420");
  let q = null,
    n = 0;
  try {
    const l = typeof muralList == "function" ? muralList() : [];
    q = l[0];
    n = l.length;
  } catch (e) {}
  F(X, 285, 27, 11, 3, "#ffd24a");
  [285, 290, 295].forEach((x, k) => F(X, x, k == 1 ? 23 : 25, 1, 4, "#ffd24a"));
  F(X, 290, 28, 1, 1, "#e0103a");
  if (q && typeof sprC == "function") {
    try {
      X.drawImage(sprC(q, 0, 0, null), 6, 2, 20, 26, 281, 31, 18, 22);
    } catch (e) {}
  } else {
    wkDisc(X, 290, 37, 4, "#7a1a50");
    F(X, 284, 43, 13, 10, "#7a1a50");
    ntext(X, "?", 290.5, 50, 7, "#ffd24a");
  }
  for (let k = 0; k < Math.min(6, n); k++) F(X, 281 + k * 3, 54, 2, 1, "#fff6c0");
}
function wkFigurino(X, W) {
  // painel de luz por trás das roupas
  s4Shadow(X, 312, 81, 124, 4, 0.5);
  F(X, 314, 18, 118, 60, "#14031c");
  s4VGrad(X, 315, 19, 116, 59, "#1c3a6a", "#4a2a7a");
  for (let x = 315; x < 431; x += 12) F(X, x, 19, 1, 59, "#2a4a80");
  // arara: cano dourado e peças de verdade
  F(X, 317, 26, 3, 54, "#c8901a");
  F(X, 426, 26, 3, 54, "#c8901a");
  F(X, 317, 25, 112, 4, "#14031c");
  F(X, 317, 26, 112, 2, "#ffd24a");
  F(X, 317, 26, 112, 1, "#fff2b0");
  const L = [["#ff2bd6", 1], ["#ffd24a", 0], ["#3ddc97", 1], ["#4a8cff", 2], ["#e0103a", 1], ["#ffffff", 3], ["#8a3cff", 1], ["#ff7a00", 2], ["#3a3a4e", 0], ["#ff9bd0", 3]];
  L.forEach(([c, kd], i) => {
    const x = 324 + i * 10,
      len = [30, 42, 24, 38][kd];
    F(X, x + 3, 28, 1, 3, "#d8d8e8");
    F(X, x, 31, 7, 1, "#d8d8e8");
    for (let y = 0; y < len; y++) {
      const ww = kd == 0 ? 7 : kd == 1 ? 5 + Math.max(0, Math.floor((y - 12) / 6)) : kd == 2 ? 8 : 6 + (y > 26 ? 3 : 0),
        x1 = x + 3 - Math.floor(ww / 2);
      F(X, x1 - 1, 32 + y, ww + 2, 1, "#14031c");
      F(X, x1, 32 + y, ww, 1, y % 7 == 5 ? shd(c, -1) : c);
      F(X, x1, 32 + y, 1, 1, shd(c, 2));
      if (kd != 2 && y == 12) F(X, x1, 32 + y, ww, 1, shd(c, -2));
      if (kd == 1 && y % 6 == 3) F(X, x + 3, 32 + y, 1, 1, "#ffffff");
    }
    F(X, x, 32 + len, 7, 1, "#14031c");
  });
  // boá pendurado na ponta
  for (let y = 0; y < 34; y++) F(X, 424 + Math.round(Math.sin(y * 0.7) * 1.5), 29 + y, 4, 1, y % 2 ? "#ff9bd0" : "#ff5fb8");
  // estante de sapatos e chapéus
  wkBox(X, 436, 20, 40, 60, "#5a2a6a");
  for (let r = 0; r < 4; r++) {
    F(X, 438, 23 + r * 14, 36, 12, "#1c0a2a");
    F(X, 438, 34 + r * 14, 36, 2, "#8a4a9a");
    for (let n = 0; n < 3; n++) {
      const x = 440 + n * 12,
        y = 34 + r * 14,
        c = ["#e0103a", "#ffd24a", "#ff2bd6", "#3ddc97", "#ffffff", "#4a8cff"][(r * 3 + n) % 6];
      if (r == 0) {
        F(X, x, y - 2, 9, 1, c);
        F(X, x + 2, y - 6, 5, 4, c);
        F(X, x + 2, y - 3, 5, 1, "#14031c");
      } else {
        F(X, x, y - 5, 2, 5, c); // salto alto
        F(X, x + 1, y - 5, 3, 2, c);
        F(X, x + 3, y - 3, 3, 2, c);
        F(X, x + 5, y - 2, 4, 2, c);
        F(X, x, y - 5, 1, 1, shd(c, 2));
      }
    }
  }
  wkSignBox(X, 330, 4, 84, 11, WKC.fig);
  F(X, 156, 0, 1, 7, "#c8c8dc"); // cabo do globo
  // plantas nos cantos
  [0, 29].forEach((tx) => {
    const x = tx * 16,
      b = 96;
    wkObj(W, b, x - 2, b - 42, 20, 44, (Y) => {
      wkBox(Y, x + 3, b - 13, 10, 12, "#ffd24a");
      F(Y, x + 3, b - 8, 10, 2, "#c8801a");
      [[0, -26, 8, 7], [8, -30, 8, 8], [4, -38, 7, 10], [1, -18, 6, 6], [10, -20, 6, 7]].forEach(([dx, dy, a, c], n) => {
        F(Y, x + dx - 1, b + dy - 1, a + 2, c + 2, "#0c2a18");
        F(Y, x + dx, b + dy, a, c, ["#2f8a40", "#3a9a4a", "#4ab85a", "#2a7a38", "#3aa04a"][n]);
        F(Y, x + dx + 1, b + dy + 1, 1, c - 2, "#8af09a");
      });
    });
    W.block(tx, 5, 1, 1);
  });
}
function wkAtelie(X, W) {
  // tapete-base de corte, com quadriculado e barra
  s4Shadow(X, 18, 192, 188, 3, 0.3);
  F(X, 20, 116, 184, 74, "#14031c");
  F(X, 21, 117, 182, 72, WKC.sew);
  F(X, 23, 119, 178, 68, "#0e4a40");
  F(X, 26, 122, 172, 62, "#14604e");
  for (let x = 34; x < 196; x += 10) F(X, x, 122, 1, 62, "#1e7a62");
  for (let y = 130; y < 184; y += 10) F(X, 26, y, 172, 1, "#1e7a62");
  for (let x = 26; x < 196; x += 10) F(X, x, 120, x % 20 == 6 ? 3 : 1, 1, "#ffffff");
  [[34, 182, "#ff2bd6"], [98, 180, "#ffd24a"], [104, 128, "#ffffff"], [160, 182, "#4a8cff"]].forEach(([x, y, c]) => {
    F(X, x, y, 5, 2, c);
    F(X, x + 1, y + 2, 3, 1, shd(c, -1));
  });
  // bancos da costura (no chão: a queen senta por cima)
  [56, 136].forEach((x) => {
    s4Shadow(X, x - 9, 179, 18, 3, 0.4);
    F(X, x - 6, 171, 2, 8, "#8a8aa0");
    F(X, x + 5, 171, 2, 8, "#8a8aa0");
    wkBox(X, x - 8, 166, 17, 5, "#8a3cff");
  });
  const mesa = (x, paint) =>
    wkObj(W, 160, x - 3, 104, 56, 60, (Y) => {
      s4Shadow(Y, x - 2, 161, 52, 3, 0.45);
      [x + 2, x + 42].forEach((q) => {
        F(Y, q - 1, 146, 6, 15, "#14031c");
        F(Y, q, 146, 4, 14, "#b89ad0");
        F(Y, q, 146, 1, 14, "#e8d8f4");
      });
      wkBox(Y, x, 126, 48, 16, "#fdf4ff");
      F(Y, x, 142, 48, 6, "#c0a8d4");
      F(Y, x, 142, 48, 1, "#8a70a0");
      F(Y, x - 1, 148, 50, 1, "#14031c");
      paint(Y);
    });
  // mesa de corte: molde, tecidos em rolo, tesoura e a lupa de quem investiga
  mesa(32, (Y) => {
    F(Y, 35, 128, 22, 12, "#ff2bd6");
    F(Y, 35, 128, 22, 1, "#ff9bf0");
    F(Y, 39, 130, 13, 8, "#fff0c8");
    for (let n = 0; n < 13; n += 2) F(Y, 39 + n, 130, 1, 1, "#8a7a5a");
    F(Y, 60, 139, 9, 1, "#8a8aa0");
    F(Y, 58, 136, 3, 2, "#e0103a");
    F(Y, 58, 140, 3, 1, "#e0103a");
    [["#3ddc97", 0], ["#ffd24a", 5], ["#4a8cff", 10]].forEach(([c, d]) => {
      F(Y, 63 + d, 115, 5, 19, "#14031c");
      F(Y, 64 + d, 116, 3, 17, c);
      F(Y, 64 + d, 116, 1, 17, shd(c, 2));
      F(Y, 64 + d, 115, 3, 1, "#fff0c8");
    });
    wkDisc(Y, 44, 118, 7, "#14031c");
    wkDisc(Y, 44, 118, 6, "#ffd24a");
    wkDisc(Y, 44, 118, 4, "#bfe8ff");
    F(Y, 41, 115, 2, 2, "#ffffff");
    for (let k = 0; k < 6; k++) F(Y, 49 + k, 122 + k, 3, 2, "#8a4a1a");
  });
  // máquina de costura, grande o bastante para reconhecer de longe
  mesa(112, (Y) => {
    F(Y, 115, 129, 12, 11, "#8a3cff");
    F(Y, 115, 129, 12, 1, "#c8a0ff");
    for (let n = 0; n < 3; n++) F(Y, 117 + n * 4, 132, 1, 8, "#5a18c0");
    F(Y, 126, 134, 34, 6, "#14031c");
    F(Y, 127, 135, 32, 4, "#d8dce8");
    F(Y, 127, 135, 32, 1, "#ffffff");
    F(Y, 130, 113, 28, 10, "#14031c");
    F(Y, 149, 113, 10, 22, "#14031c");
    F(Y, 131, 114, 26, 8, "#ff5fa8");
    F(Y, 150, 114, 8, 21, "#ff5fa8");
    F(Y, 131, 114, 27, 1, "#ffc2e0");
    F(Y, 131, 122, 7, 7, "#14031c");
    F(Y, 132, 121, 5, 7, "#d84a88");
    F(Y, 134, 128, 1, 6, "#8a8aa0");
    wkDisc(Y, 154, 120, 2, "#ffd24a");
    F(Y, 139, 108, 5, 6, "#14031c");
    F(Y, 140, 109, 3, 5, "#3ddc97");
    F(Y, 143, 116, 3, 3, "#fff2b0");
  });
  W.block(2, 8, 3, 2);
  W.block(7, 8, 3, 2);
  // manequins com looks em produção
  [
    [184, 144, "#ff2bd6", 0],
    [184, 176, "#ffd24a", 1],
  ].forEach(([x, b, c, k]) => {
    wkObj(W, b, x - 13, b - 46, 27, 48, (Y) => {
      s4Shadow(Y, x - 8, b, 16, 2, 0.45);
      F(Y, x - 1, b - 11, 3, 10, "#14031c");
      F(Y, x, b - 11, 1, 10, "#c8c8dc");
      F(Y, x - 6, b - 2, 13, 2, "#6a6a80");
      F(Y, x - 1, b - 44, 3, 3, "#c8901a");
      const sil = [3, 5, 6, 6, 6, 5, 5, 5, 4, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 8, 9, 9, 9, 10, 10, 10, 11, 11, 11, 11];
      F(Y, x - 4, b - 41, 9, 1, "#14031c");
      sil.forEach((q, n) => F(Y, x - q - 1, b - 40 + n, q * 2 + 3, 1, "#14031c"));
      sil.forEach((q, n) => {
        const cc = n < 4 ? "#f0dcc8" : c;
        F(Y, x - q, b - 40 + n, q * 2 + 1, 1, cc);
        F(Y, x - q, b - 40 + n, 1, 1, shd(cc, 2));
        F(Y, x + q, b - 40 + n, 1, 1, shd(cc, -1));
      });
      F(Y, x - 4, b - 31, 9, 2, k ? "#e0103a" : "#ffd24a");
      for (let n = 0; n < 9; n++) F(Y, x - 7 + ((n * 5) % 15), b - 26 + ((n * 7) % 15), 1, 1, "#ffffff");
      if (k) for (let n = 0; n < 12; n++) F(Y, x - 11 + n * 2, b - 11, 1, 3, "#fff6d0");
      else for (let n = 0; n < 6; n++) F(Y, x - 6 + n, b - 38 + n * 2, 2, 1, "#ffffff");
    });
    W.block(11, Math.floor((b - 2) / 16), 1, 1);
  });
  wkPost(W, "COSTURA", 96, 146, 48, WKC.sew, 3);
  W.block(5, 8, 2, 1);
}
function wkEnsaio(X, W) {
  // tablado: borda de lâmpadas, piso de linóleo e marcas de fita
  s4Shadow(X, 300, 184, 168, 5, 0.5);
  F(X, 303, 111, 162, 72, "#14031c");
  F(X, 304, 172, 160, 10, "#4a1a8a");
  F(X, 304, 172, 160, 1, "#ffd24a");
  F(X, 304, 181, 160, 1, "#2a0a5a");
  s4VGrad(X, 304, 112, 160, 60, "#2e1460", "#5a2aa8");
  for (let y = 120; y < 172; y += 8) F(X, 304, y, 160, 1, "#3a1a78");
  F(X, 304, 112, 160, 1, "#b07aff");
  F(X, 304, 112, 2, 60, "#b07aff");
  F(X, 462, 112, 2, 60, "#3a1470");
  for (let y = 113; y < 171; y++) {
    X.globalAlpha = 0.08;
    F(X, Math.round(316 + (y - 113) * 0.8), y, 26, 1, "#ffffff");
    F(X, Math.round(390 + (y - 113) * 0.8), y, 12, 1, "#ffffff");
  }
  X.globalAlpha = 1;
  [[340, 142], [432, 142]].forEach(([x, y]) => {
    F(X, x - 4, y, 9, 1, "#ffd24a");
    F(X, x, y - 4, 1, 9, "#ffd24a");
  });
  // microfone de pedestal
  wkObj(W, 132, 400, 88, 14, 46, (Y) => {
    F(Y, 406, 98, 2, 33, "#14031c");
    F(Y, 406, 98, 1, 32, "#e8e8f4");
    F(Y, 402, 130, 10, 2, "#c8c8dc");
    wkDisc(Y, 407, 94, 4, "#14031c");
    wkDisc(Y, 407, 94, 3, "#c8c8dc");
    F(Y, 405, 93, 5, 1, "#6a6a80");
    F(Y, 405, 95, 5, 1, "#6a6a80");
  });
  // treliça do tablado: letreiro no meio e refletores pendurados
  wkObj(
    W,
    116,
    304,
    92,
    160,
    30,
    (Y) => {
      [305, 459].forEach((x) => {
        F(Y, x, 100, 4, 17, "#14031c");
        F(Y, x + 1, 100, 1, 16, "#8a8ab0");
      });
      F(Y, 305, 98, 158, 6, "#14031c");
      for (let x = 306; x < 462; x += 6) {
        for (let k = 0; k < 4; k++) F(Y, x + k, 99 + k, 1, 1, "#9a9ac0");
        F(Y, x, 99, 6, 1, "#6a6a90");
        F(Y, x, 102, 6, 1, "#6a6a90");
      }
      [322, 342, 424, 444].forEach((x, n) => {
        wkBox(Y, x - 3, 104, 8, 5, "#3a3a50");
        F(Y, x - 2, 109, 6, 2, ["#ff9bf0", "#fff2b0", "#fff2b0", "#9fd8ff"][n]);
      });
      wkSignBox(Y, 356, 95, 56, 12, WKC.ens);
    },
    (Y, t) => {
      wkSignLit(Y, "ENSAIO", 356, 95, 56, 12, WKC.ens, t, 6, 8);
      [322, 342, 424, 444].forEach((x, n) => glow(Y, x + 1, 111, 12, ["#ff9bf0", "#fff2b0", "#fff2b0", "#9fd8ff"][n], 0.35));
    },
  );
  W.block(19, 6, 1, 1);
  W.block(28, 6, 1, 1);
  // caixa de som
  wkObj(
    W,
    176,
    462,
    134,
    18,
    44,
    (Y) => {
      wkBox(Y, 464, 137, 15, 38, "#3a2450");
      [[471, 146, 4], [471, 161, 6]].forEach(([x, y, r]) => {
        wkDisc(Y, x, y, r, "#8a7a9a");
        wkDisc(Y, x, y, r - 1, "#14031c");
        wkDisc(Y, x, y, 1, "#b07aff");
      });
    },
    (Y, t) => {
      const on = typeof QL != "undefined" && QL.party > 0,
        k = on ? Math.abs(Math.sin(t * 9)) : 0.2;
      if (on) wkDisc(Y, 471, 161, 2 + Math.round(k * 2), "#ff2bd6");
      F(Y, 466, 171, 2, 1, on ? "#3ddc97" : "#e0103a");
      glow(Y, 471, 156, 10 + k * 8, "#b07aff", on ? 0.4 : 0.12);
    },
  );
  W.block(29, 10, 1, 1);
}
function wkLounge(X, W) {
  s4PEll(X, 74, 236, 72, 28, "#14031c");
  s4PEll(X, 74, 236, 70, 26, "#ff9a4a");
  s4PEll(X, 74, 236, 67, 24, "#7a2a1a");
  s4PEll(X, 74, 236, 58, 20, "#9a3a20");
  s4PEll(X, 74, 236, 58, 20, "#ffb870", 1);
  s4PEll(X, 74, 236, 40, 13, "#b04a28");
  // sofá capitonê
  wkObj(W, 223, 26, 188, 76, 38, (Y) => {
    s4Shadow(Y, 28, 223, 72, 3, 0.5);
    F(Y, 32, 190, 64, 20, "#14031c");
    F(Y, 34, 191, 60, 18, "#e0245e");
    F(Y, 34, 191, 60, 2, "#ff8ab0");
    for (let y = 197, r = 0; y < 208; y += 5, r++) for (let x = 40; x < 90; x += 9) F(Y, x + (r % 2) * 4, y, 1, 1, "#7a0a34");
    F(Y, 32, 208, 64, 12, "#14031c");
    F(Y, 34, 208, 29, 8, "#ff4a80");
    F(Y, 65, 208, 29, 8, "#ff4a80");
    F(Y, 34, 208, 29, 2, "#ffa0c0");
    F(Y, 65, 208, 29, 2, "#ffa0c0");
    F(Y, 34, 216, 60, 4, "#a01248");
    [27, 91].forEach((x) => {
      F(Y, x, 199, 10, 22, "#14031c");
      F(Y, x + 1, 200, 8, 20, "#c81a54");
      F(Y, x + 1, 200, 8, 3, "#ff8ab0");
    });
    [30, 95].forEach((x) => F(Y, x, 221, 3, 3, "#ffd24a"));
    wkBox(Y, 38, 199, 10, 9, "#ffd24a");
    wkBox(Y, 80, 200, 10, 8, "#8a3cff");
  });
  W.block(2, 12, 4, 2);
  // abajur
  wkObj(
    W,
    222,
    4,
    176,
    22,
    48,
    (Y) => {
      F(Y, 14, 194, 2, 26, "#c8901a");
      F(Y, 10, 220, 10, 2, "#ffd24a");
      for (let y = 0; y < 14; y++) F(Y, 11 - Math.floor(y / 3), 180 + y, 8 + Math.floor(y / 3) * 2, 1, y == 13 ? "#c87a30" : "#ffe6b0");
      F(Y, 11, 180, 1, 14, "#ffffff");
    },
    (Y) => glow(Y, 15, 190, 30, "#ffcf80", 0.34),
  );
  W.block(0, 13, 1, 1);
  // mesinha de petiscos
  wkObj(W, 222, 108, 188, 26, 36, (Y) => {
    s4Shadow(Y, 111, 222, 18, 2, 0.4);
    F(Y, 119, 210, 3, 11, "#14031c");
    F(Y, 120, 210, 1, 11, "#ffd24a");
    s4PEll(Y, 120, 208, 12, 5, "#14031c");
    s4PEll(Y, 120, 207, 11, 4, "#ffd24a");
    F(Y, 111, 203, 10, 2, "#ffffff");
    [["#4a2a1a", 112], ["#ff9bd0", 115], ["#4a2a1a", 118]].forEach(([c, x]) => F(Y, x, 201, 2, 2, c));
    [123, 127].forEach((x, n) => {
      F(Y, x, 196, 3, 6, "#e8f4ff");
      F(Y, x, 198, 3, 3, n ? "#ff6fa0" : "#ffd24a");
      F(Y, x + 1, 202, 1, 3, "#e8f4ff");
    });
  });
  W.block(7, 13, 1, 1);
  wkPost(W, "LOUNGE", 110, 206, 40, WKC.lounge, 5);
  W.block(6, 12, 1, 1);
}
function wkFotoArc(X, W) {
  // ---- cantinho da foto: fundo infinito rosa ----
  s4PEll(X, 337, 222, 36, 17, "#14031c");
  s4PEll(X, 337, 221, 35, 16, "#ff8ac8");
  s4PEll(X, 337, 221, 31, 13, "#ffa8d8");
  wkObj(W, 206, 300, 158, 74, 50, (Y) => {
    F(Y, 302, 160, 70, 3, "#14031c");
    F(Y, 302, 160, 70, 2, "#d8d8e8");
    [303, 368].forEach((x) => {
      F(Y, x, 160, 3, 46, "#14031c");
      F(Y, x, 160, 1, 45, "#d8d8e8");
    });
    s4VGrad(Y, 307, 162, 60, 44, "#ffd0ec", "#ff8ac8");
    F(Y, 307, 162, 60, 1, "#ffffff");
    for (let n = 0; n < 5; n++) F(Y, 312 + n * 12, 168 + (n % 2) * 7, 3, 3, "#fff0fa");
  });
  W.block(19, 12, 4, 1);
  // tripé com a câmera, de costas para você
  wkObj(W, 264, 326, 236, 22, 30, (Y) => {
    for (let k = 0; k < 12; k++) {
      F(Y, 336 - Math.round(k * 0.5), 252 + k, 1, 1, "#c8c8dc");
      F(Y, 337 + Math.round(k * 0.5), 252 + k, 1, 1, "#c8c8dc");
    }
    wkBox(Y, 330, 242, 14, 10, "#4a4060");
    wkDisc(Y, 337, 247, 3, "#6a7bd8");
    F(Y, 340, 239, 4, 3, "#ffffff");
    F(Y, 331, 243, 2, 1, "#e0103a");
  });
  W.block(20, 16, 2, 1);
  // sombrinha de luz
  wkObj(
    W,
    208,
    368,
    160,
    26,
    54,
    (Y) => {
      F(Y, 380, 176, 2, 31, "#14031c");
      F(Y, 375, 206, 12, 2, "#14031c");
      for (let y = 0; y < 14; y++) {
        const q = 5 + Math.floor(y / 2);
        F(Y, 381 - q, 164 + y, q * 2, 1, y < 2 ? "#ffffff" : "#e4dcf4");
      }
      F(Y, 370, 178, 22, 1, "#14031c");
    },
    (Y) => glow(Y, 380, 174, 22, "#ffffff", 0.22),
  );
  W.block(23, 12, 1, 1);
  wkTopSign(W, "FOTO", 337, 207, 149, 36, WKC.foto, 7);
  // ---- fliperama: duas máquinas sobre piso quadriculado ----
  F(X, 396, 222, 74, 26, "#14031c");
  for (let y = 0; y < 3; y++) for (let x = 0; x < 9; x++) F(X, 397 + x * 8, 223 + y * 8, 8, 8, (x + y) % 2 ? "#126a70" : "#0a2a3a");
  [
    [401, "#ff2bd6", "#7b2cff"],
    [433, "#ffd24a", "#ff5a3a"],
  ].forEach(([x, a, b], k) =>
    wkObj(
      W,
      224,
      x - 1,
      172,
      34,
      54,
      (Y) => {
        F(Y, x, 174, 31, 50, "#14031c");
        F(Y, x + 1, 175, 29, 48, "#2a0845");
        F(Y, x + 1, 175, 3, 48, a);
        F(Y, x + 27, 175, 3, 48, b);
        wkBox(Y, x + 5, 176, 21, 8, a);
        F(Y, x + 5, 186, 21, 16, "#06101a");
        F(Y, x + 4, 203, 23, 7, "#4a1a6a");
        F(Y, x + 8, 202, 2, 5, "#e8e8f4");
        wkDisc(Y, x + 9, 202, 1, "#e0103a");
        [["#ffd24a", 16], ["#3ddc97", 20], ["#ff2bd6", 24]].forEach(([c, d]) => F(Y, x + d, 206, 2, 2, c));
        F(Y, x + 10, 213, 11, 5, "#14031c");
        F(Y, x + 14, 214, 3, 1, "#ffd24a");
      },
      (Y, t) => {
        if (k) {
          F(Y, x + 5, 186, 21, 7, "#ff7a4d");
          F(Y, x + 5, 193, 21, 9, "#2a2a4a");
          for (let n = 0; n < 3; n++) F(Y, x + 15, 193 + ((n * 3 + Math.floor(t * 8)) % 8), 1, 2, "#ffffff");
          F(Y, x + 13 + Math.round(Math.sin(t * 2) * 5), 198, 5, 3, "#e0103a");
        } else {
          for (let i = 0; i < 4; i++) F(Y, x + 7 + i * 5, 199 - Math.round(((t * 3 + i) % 4) * 2.4), 3, 2, ["#ff2bd6", "#ffd24a", "#3ddc97", "#4a8cff"][i]);
          F(Y, x + 6 + Math.round((t * 16) % 18), 188, 2, 2, "#ffffff");
        }
        glow(Y, x + 15, 194, 20, k ? "#ff9a4a" : "#2fd4c4", 0.24);
        ntext(Y, k ? "PISTA" : "SALTO", x + 15.5, 182, 4, "#14031c");
      },
    ),
  );
  W.block(25, 12, 4, 2);
  wkTopSign(W, "FLIPERAMA", 432, 225, 162, 58, WKC.arc, 9);
}

// ---------- animação atrás das queens ----------
function s4FxWerk(X, t0, W) {
  const t = s4Mo() ? t0 : 0,
    fx = QL.fx,
    party = QL.party > 0;
  // lâmpadas dos espelhos
  WKM.forEach((c, k) => {
    let n = 0;
    const bl = (x, y) => {
      const off = Math.sin(t * 0.9 + ++n * 2.3 + k * 5) > 0.98;
      F(X, x, y, 3, 3, off ? "#a8701a" : "#fff8d8");
      if (!off) glow(X, x + 1, y + 1, 6, "#ffe9a0", 0.3);
    };
    for (let x = c - 18; x <= c + 16; x += 8) bl(x, 15);
    for (let y = 24; y < 54; y += 9) {
      bl(c - 19, y);
      bl(c + 17, y);
    }
    s4Pool(X, c, 100, 24, 9, "#ffd9a0", 0.16);
  });
  // brilho que atravessa o espelho
  const sw = fx.espelho != null && t0 - fx.espelho < 1 ? t0 - fx.espelho : (t % 6) / 1.4;
  if (sw < 1) {
    X.save();
    X.beginPath();
    WKM.forEach((c) => X.rect(c - 15, 20, 31, 33));
    X.clip();
    X.globalAlpha = 0.35;
    for (let y = 20; y < 53; y++) F(X, 5 + sw * 170 + (53 - y) * 0.6, y, 6, 1, "#ffffff");
    X.restore();
  }
  // letreiros da parede
  wkSignLit(X, "CAMARIM", 50, 3, 76, 9, WKC.make, t, 6, 1);
  wkSignLit(X, "ELENCO", 171, 6, 34, 9, WKC.elenco, t, 4, 2);
  wkSignLit(X, "FAMA", 276, 6, 28, 9, WKC.mural, t, 4, 4);
  wkSignLit(X, "FIGURINO", 330, 4, 84, 11, WKC.fig, t, 7, 6);
  wkSignLit(X, "PALCO", 216, 4, 48, 14, WKC.palco, t, 8, 0);
  if (fx.neon != null && t0 - fx.neon < 1) glow(X, 372, 10, 60, WKC.fig, 0.5 * (1 - (t0 - fx.neon)));
  // luz do palco vazando no corredor e as luzes de pista correndo até a porta
  X.save();
  X.globalCompositeOperation = "lighter";
  X.globalAlpha = 0.1 + 0.03 * Math.sin(t * 2);
  X.fillStyle = "#ffd9a0";
  X.beginPath();
  X.moveTo(226, 84);
  X.lineTo(254, 84);
  X.lineTo(276, 200);
  X.lineTo(204, 200);
  X.fill();
  X.restore();
  for (let k = 0; k < 11; k++) {
    const y = 198 - k * 11,
      on = (((Math.floor(t * 7) - k) % 11) + 11) % 11 < 2;
    [215, 263].forEach((x) => {
      F(X, x, y, 2, 2, on ? "#ffffff" : "#ffe08a");
      if (on) glow(X, x + 1, y + 1, 8, "#ffe9a0", 0.6);
    });
  }
  // lâmpadas da borda do tablado
  for (let k = 0; k < 26; k++) F(X, 308 + k * 6, 176, 2, 2, (k + Math.floor(t * 4)) % 3 ? "#8a5ae0" : "#fff6c8");
  // arandelas
  [166, 209, 271, 308].forEach((x) => glow(X, x + 0.5, 28, 14, "#ffd9a0", 0.35));
  // globo espelhado
  const spin = t * (party ? 6 : 1.5) + (fx.globo != null && t0 - fx.globo < 2 ? (2 - (t0 - fx.globo)) * 8 : 0);
  if (party || (fx.globo != null && t0 - fx.globo < 2)) {
    const C4 = ["#ff2bd6", "#2fd4c4", "#ffd24a", "#7b2cff", "#3ddc97"];
    for (let n = 0; n < 14; n++) {
      const a = spin * 0.5 + n * 0.45;
      glow(X, 240 + Math.cos(a) * (80 + (n % 4) * 45), 170 + Math.sin(a * 1.3) * 70, 15, C4[n % 5], 0.22);
    }
    if (party) {
      X.save();
      X.globalAlpha = typeof CFG != "undefined" && !CFG.fx ? 0.04 : 0.05 + 0.03 * Math.sin(t * 4);
      F(X, 0, 80, W.w, W.h - 80, C4[Math.floor(t * 2) % 5]);
      X.restore();
    }
  }
  // ---- a luz no chão de cada estação: é ali que se usa ----
  W.props.forEach((p) => {
    if (!p.pad) return;
    const [x, y] = p.pad,
      c = WKC[p.k] || "#ffd24a",
      near = W.near === p,
      on = near || W.wkHi === p.k,
      r = 9 + (on ? Math.round(Math.sin(t0 * 6) + 1) : 0),
      ry = Math.round(r * 0.45);
    s4PEll(X, x, y, r + 1, ry + 1, "#14031c");
    s4PEll(X, x, y, r, ry, on ? "#ffffff" : c);
    s4PEll(X, x, y, r - 3, Math.max(1, ry - 2), on ? c : shd(c, -2));
    glow(X, x, y, on ? 26 : 15, c, on ? 0.5 : 0.24 + 0.08 * Math.sin(t * 2 + x));
    if (on) {
      // coluna de luz: a estação escolhida fica óbvia de longe
      X.save();
      X.globalCompositeOperation = "lighter";
      const g = X.createLinearGradient(0, y - 44, 0, y);
      g.addColorStop(0, "rgba(0,0,0,0)");
      g.addColorStop(1, c);
      X.globalAlpha = 0.28;
      X.fillStyle = g;
      X.fillRect(x - r, y - 44, r * 2, 44);
      X.restore();
    }
  });
  // quem está ocupada ganha a sua luz
  W.ents.forEach((e) => {
    const a = QL.act[e.id];
    if (!a || a.st != "do") return;
    if (a.k == "ensaio" || (a.k == "danca" && e.x > 304 && e.y < 180)) cone(X, e.x + Math.sin(t0) * 6, e.x, e.y, 3, 14, a.k == "danca" ? P(["#ff2bd6", "#2fd4c4", "#ffd24a"]) : "#ffe9f4", 0.12);
    if (a.k == "selfie" && e.y > 210 && Math.sin(t0 * 1.7 + e.x) > 0.97) glow(X, e.x, e.y - 30, 40, "#ffffff", 0.6);
    if (a.k == "taro") {
      [[-7, 0, "#e8dcff"], [-2, 2, "#ffd24a"], [3, 0, "#e8dcff"]].forEach(([dx, dy, c]) => {
        F(X, e.x + dx, e.y + 4 + dy, 4, 5, "#2a0a40");
        F(X, e.x + dx, e.y + 4 + dy, 3, 4, c);
      });
      glow(X, e.x, e.y + 6, 10, "#b07aff", 0.2);
    }
  });
  // cabides balançando quando a arara foi usada
  const ar = fx.p316;
  if (ar != null && t0 - ar < 1.6) {
    X.globalAlpha = (0.6 * (1.6 - (t0 - ar))) / 1.6;
    for (let n = 0; n < 10; n++) F(X, 324 + n * 10 + Math.round(Math.sin(t0 * 14 + n) * 2), 36, 7, 1, "#ffffff");
    X.globalAlpha = 1;
  }
  // o globo gira por cima da parede
  for (let yy = -5; yy <= 4; yy += 2)
    for (let xx = -5; xx <= 4; xx += 2) {
      if ((xx + 0.5) ** 2 + (yy + 0.5) ** 2 > 30) continue;
      const v = Math.sin(spin + xx * 0.9 + yy * 1.3);
      F(X, 156 + xx, 11 + yy, 2, 2, v > 0.6 ? "#ffffff" : v > 0 ? "#c8ccec" : "#7a7aa0");
    }
  // glitter na luz
  for (let n = 0; n < 16; n++) {
    const x = (n * 67 + Math.sin(t * 0.4 + n) * 18 + t * 3) % W.w,
      y = 60 + ((n * 47 + t * (4 + (n % 3))) % 200),
      a = Math.sin(t * 2.3 + n * 1.7);
    if (a < 0.2) continue;
    X.globalAlpha = a * 0.7;
    F(X, Math.round(x), Math.round(y), 1, 1, ["#ffffff", "#ffd24a", "#ff9bf0"][n % 3]);
  }
  X.globalAlpha = 1;
  if (typeof t15Floor == "function") t15Floor(X, t0, W);
}
// ---------- primeiro plano: feixes de luz e sombra nas bordas ----------
let WK_VIG = null;
function wkTop(X, t0, W) {
  const t = s4Mo() ? t0 : 0;
  F(X, 0, 0, W.w, 2, "#0a0410");
  [[88, "#ffe9f4", 104], [384, "#d8b8ff", 160], [112, "#c8ffe0", 170]].forEach(([x, c, y], n) => cone(X, x + 40, x + Math.sin(t * 0.35 + n) * 14, y, 3, 34, c, 0.05));
  if (!WK_VIG) {
    WK_VIG = document.createElement("canvas");
    WK_VIG.width = W.w;
    WK_VIG.height = W.h;
    const g = WK_VIG.getContext("2d"),
      r = g.createRadialGradient(240, 150, 120, 240, 150, 310);
    r.addColorStop(0, "rgba(5,0,12,0)");
    r.addColorStop(1, "rgba(5,0,12,.42)");
    g.fillStyle = r;
    g.fillRect(0, 0, W.w, W.h);
  }
  X.drawImage(WK_VIG, 0, 0);
  if (typeof wkTopHook == "function") wkTopHook(X, t0, W);
}
