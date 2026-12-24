// 11.0 · OS BASTIDORES: a sala onde a noite acaba (desenho)
// =====================================================================
// Mesma linguagem da Werk Room (objetos com altura em W.deco, letreiros, luz no chão), outra personalidade:
// madeira escura, veludo, luz âmbar baixa e a cidade acesa na janela. Aqui ninguém trabalha: conversa.
//
// PLANTA (30×17 quadros de 16 px = 480×272)
//   parede   BAR · janela com a cidade (letreiro) · retratos de quem saiu · espelho · porta de saída
//   meio     sofá grande de frente para a sala, poltronas dos lados, mesa de centro
//   frente   canto do abajur (sofazinho) · área livre (é onde os barracos acontecem) · canto das almofadas
// U16SEAT diz onde cada queen pode ficar: grupo (g) = quem está no mesmo grupo está conversando.
// =====================================================================
const U16SEAT = [
  { x: 194, y: 153, dir: 0, s: 1, g: "sofa" },
  { x: 225, y: 153, dir: 0, s: 1, g: "sofa" },
  { x: 256, y: 153, dir: 0, s: 1, g: "sofa" },
  { x: 287, y: 153, dir: 0, s: 1, g: "sofa" },
  { x: 153, y: 187, dir: 2, s: 1, g: "sofa" },
  { x: 328, y: 187, dir: 1, s: 1, g: "sofa" },
  { x: 46, y: 116, dir: 2, g: "bar" },
  { x: 76, y: 116, dir: 1, g: "bar" },
  { x: 52, y: 219, dir: 0, s: 1, g: "canto" },
  { x: 84, y: 219, dir: 0, s: 1, g: "canto" },
  { x: 396, y: 219, dir: 0, s: 1, g: "almofada" },
  { x: 428, y: 219, dir: 0, s: 1, g: "almofada" },
  { x: 402, y: 118, dir: 3, g: "espelho" },
];
const U16P = [[212, 226, 2], [268, 226, 1]]; // onde duas queens se enfrentam
const U16C = { neon: "#ff5fb8", amb: "#ffb45a", teal: "#2fd4c4" };
let U16VIG = null;

// sofá de frente: x0 = braço esquerdo, n = almofadas
function u16Sofa(W, x0, y, n, c, tufo) {
  const w = n * 31 + 22,
    H = shd(c, 2),
    D = shd(c, -2);
  wkObj(W, y, x0 - 3, y - 40, w + 6, 46, (X) => {
    s4Shadow(X, x0, y + 1, w, 3, 0.5);
    F(X, x0 + 5, y - 37, w - 10, 26, "#14031c");
    F(X, x0 + 6, y - 36, w - 12, 25, c);
    F(X, x0 + 6, y - 36, w - 12, 2, H);
    for (let r = 0; r < 4; r++) for (let x = x0 + 13 + (r % 2) * 5; x < x0 + w - 12; x += 10) F(X, x, y - 31 + r * 5, 1, 1, tufo);
    F(X, x0 + 5, y - 13, w - 10, 13, "#14031c");
    for (let k = 0; k < n; k++) {
      F(X, x0 + 11 + k * 31, y - 13, 30, 7, shd(c, 1));
      F(X, x0 + 11 + k * 31, y - 13, 30, 2, H);
    }
    F(X, x0 + 11, y - 6, w - 22, 5, D);
    [x0, x0 + w - 11].forEach((x) => {
      F(X, x, y - 25, 11, 25, "#14031c");
      F(X, x + 1, y - 24, 9, 23, D);
      F(X, x + 1, y - 24, 9, 4, H);
      F(X, x + 1, y - 20, 2, 18, c);
    });
    [x0 + 3, x0 + w - 6].forEach((x) => F(X, x, y - 1, 3, 3, "#ffd24a"));
  });
}
function u16Poltrona(W, x, y, c, esq) {
  // vista de lado: o encosto fica do lado de fora
  wkObj(W, y - 1, x - 16, y - 34, 32, 40, (X) => {
    const bx = esq ? x - 15 : x + 4;
    s4Shadow(X, x - 13, y + 2, 27, 3, 0.5);
    F(X, bx, y - 34, 12, 35, "#14031c");
    F(X, bx + 1, y - 33, 10, 33, c);
    F(X, bx + 1, y - 33, 10, 3, shd(c, 2));
    F(X, bx + (esq ? 8 : 1), y - 30, 3, 18, shd(c, -1));
    for (let k = 0; k < 4; k++) F(X, bx + 5, y - 28 + k * 6, 1, 1, shd(c, -3));
    F(X, esq ? x - 5 : x - 13, y - 13, 19, 14, "#14031c");
    F(X, esq ? x - 5 : x - 12, y - 12, 18, 6, shd(c, 1));
    F(X, esq ? x - 5 : x - 12, y - 12, 18, 2, shd(c, 2));
    F(X, esq ? x - 5 : x - 12, y - 6, 18, 6, shd(c, -2));
    [x - 11, x + 9].forEach((z) => F(X, z, y, 2, 3, "#ffd24a"));
  });
}
function u16Abajur(W, x, y, c) {
  wkObj(
    W,
    y,
    x - 12,
    y - 58,
    24,
    62,
    (X) => {
      F(X, x - 1, y - 42, 2, 42, "#c8901a");
      F(X, x - 6, y - 1, 12, 3, "#14031c");
      F(X, x - 5, y - 1, 10, 2, "#ffd24a");
      for (let k = 0; k < 15; k++) F(X, x - 5 - Math.floor(k / 3), y - 56 + k, 10 + Math.floor(k / 3) * 2, 1, k > 12 ? shd(c, -1) : k % 5 == 4 ? c : "#ffe2a8");
    },
    (X, t) => glow(X, x, y - 46, 38, U16C.amb, 0.3 + Math.sin(t * 0.9 + x) * 0.02),
  );
}

function u16Bg(X, W) {
  W.deco = [];
  // piso: tacos de madeira em espinha
  F(X, 0, 80, W.w, W.h - 80, "#2c1220");
  for (let y = 80, r = 0; y < W.h; y += 8, r++)
    for (let x = -16 + (r % 4) * 8; x < W.w; x += 32) {
      const s = (x * 7 + r * 31) & 7;
      F(X, x, y, 31, 7, s < 2 ? "#4a2030" : s < 5 ? "#42192a" : "#3a1626");
      F(X, x, y, 31, 1, "#58283a");
      s == 3 && F(X, x + 6, y + 4, 9, 1, "#2c1220");
    }
  // parede de veludo verde-petróleo com friso dourado
  s4VGrad(X, 0, 0, W.w, 66, "#06222c", "#0f4a52");
  for (let x = 0; x < W.w; x += 12) {
    F(X, x, 4, 1, 58, "#0a3640");
    F(X, x + 6, 4, 2, 58, "#13565e");
  }
  F(X, 0, 0, W.w, 3, "#04101a");
  F(X, 0, 3, W.w, 1, "#c8901a");
  F(X, 0, 61, W.w, 1, "#ffd24a");
  F(X, 0, 62, W.w, 18, "#07202a");
  for (let x = 4; x < W.w; x += 24) {
    F(X, x, 65, 20, 11, "#0c3640");
    F(X, x, 65, 20, 1, "#04161e");
    F(X, x, 75, 20, 1, "#1a5a64");
  }
  F(X, 0, 78, W.w, 2, "#04101a");
  W.block(0, 0, W.C, 5);
  // tapete redondo
  s4PEll(X, 240, 194, 128, 50, "#14031c");
  s4PEll(X, 240, 194, 126, 48, "#e0a030");
  s4PEll(X, 240, 194, 123, 46, "#6a0f34");
  s4PEll(X, 240, 194, 112, 41, "#ff8ab0", 1);
  s4PEll(X, 240, 194, 108, 39, "#861845");
  s4PEll(X, 240, 194, 78, 27, "#c23a6a", 1);
  for (let k = 0; k < 20; k++) {
    const a = (k / 20) * 6.283;
    F(X, Math.round(240 + Math.cos(a) * 93) - 1, Math.round(194 + Math.sin(a) * 33), 3, 1, "#ffd24a");
  }
  [[68, 232, 58, 17, "#1a5a64"], [412, 232, 58, 17, "#4a2a7a"]].forEach(([x, y, a, b, c]) => {
    s4PEll(X, x, y, a + 2, b + 2, "#14031c");
    s4PEll(X, x, y, a, b, c);
    s4PEll(X, x, y, a - 5, b - 3, shd(c, 2), 1);
  });
  u16Janela(X);
  u16Bar(X, W);
  u16Retratos(X);
  // penteadeira de parede e porta de saída
  F(X, 382, 14, 40, 48, "#14031c");
  F(X, 383, 15, 38, 46, "#c8901a");
  F(X, 386, 18, 32, 40, "#2a5a70");
  for (let k = 0; k < 40; k++) F(X, 386, 18 + k, 32, 1, mixc("#5a98a8", "#1c4256", k / 40));
  for (let k = 0; k < 12; k++) F(X, 390 + k, 40 - k, 2, 1, "#a8dce0"), F(X, 398 + k, 48 - k, 1, 1, "#a8dce0");
  F(X, 432, 16, 38, 64, "#14031c");
  F(X, 434, 18, 34, 62, "#c8901a");
  F(X, 436, 20, 30, 60, "#7a1838");
  [[439, 24], [453, 24], [439, 52], [453, 52]].forEach(([x, y]) => {
    F(X, x, y, 10, 24, "#5a0f28");
    F(X, x, y, 10, 1, "#3a0818");
    F(X, x, y + 23, 10, 1, "#b03a5a");
  });
  F(X, 462, 50, 3, 3, "#ffd24a");
  s4PEll(X, 451, 88, 17, 5, "#14031c");
  s4PEll(X, 451, 88, 15, 4, "#8a6a20");
  wkObj(W, 98, 376, 76, 52, 26, (Y) => {
    s4Shadow(Y, 378, 98, 48, 2, 0.4);
    wkBox(Y, 379, 80, 46, 7, "#f0d8e4");
    wkBox(Y, 381, 87, 42, 9, "#a03a62");
    F(Y, 401, 90, 2, 2, "#ffd24a");
    [["#ff4f8a", 384, 4], ["#ffd24a", 390, 6], ["#7dd8ff", 413, 5], ["#ffffff", 418, 3]].forEach(([c, x, h]) => F(Y, x, 80 - h + 1, 3, h, c));
  });
  W.block(23, 5, 4, 1);
  // móveis
  u16Sofa(W, 168, 150, 4, "#1f9a7a", "#0c5a48");
  W.block(10, 8, 10, 1);
  u16Poltrona(W, 153, 187, "#e08a2a", 1);
  u16Poltrona(W, 328, 187, "#e08a2a", 0);
  W.block(9, 11, 1, 1);
  W.block(20, 11, 1, 1);
  u16Sofa(W, 27, 216, 2, "#c02a58", "#7a0a34");
  W.block(2, 12, 5, 1);
  u16Sofa(W, 371, 216, 2, "#7a4ae0", "#3a1a8a");
  W.block(23, 12, 5, 1);
  u16Abajur(W, 16, 214, "#ff8ab0");
  W.block(0, 12, 2, 1);
  u16Abajur(W, 464, 214, "#b89aff");
  W.block(28, 12, 2, 1);
  // mesa de centro com a noite em cima
  wkObj(W, 196, 204, 170, 72, 32, (Y) => {
    s4Shadow(Y, 208, 197, 64, 4, 0.5);
    F(Y, 237, 186, 6, 11, "#14031c");
    F(Y, 238, 186, 4, 10, "#c8901a");
    s4PEll(Y, 240, 185, 34, 8, "#14031c");
    s4PEll(Y, 240, 184, 33, 7, "#c8901a");
    s4PEll(Y, 240, 183, 32, 6, "#f6e6c8");
    s4PEll(Y, 240, 183, 28, 5, "#e6c8a0", 1);
    F(Y, 235, 171, 6, 12, "#14502a"); // garrafa
    F(Y, 236, 171, 1, 11, "#5ac07a");
    F(Y, 237, 175, 3, 4, "#ffe6a0");
    [[218, "#ff6fa0"], [226, "#ffd24a"], [250, "#ff6fa0"], [258, "#7dd8ff"]].forEach(([x, c]) => {
      F(Y, x, 175, 4, 5, "#ffffff");
      F(Y, x, 177, 4, 3, c);
      F(Y, x + 1, 180, 2, 3, "#e8f4ff");
    });
    F(Y, 243, 182, 9, 3, "#8a3a1a");
    F(Y, 244, 181, 7, 1, "#ffb060");
  });
  W.block(13, 11, 4, 1);
}
// a cidade acesa do lado de fora
function u16Janela(X) {
  F(X, 164, 8, 152, 52, "#14031c");
  F(X, 166, 10, 148, 48, "#c8901a");
  s4VGrad(X, 168, 12, 144, 44, "#0a0a30", "#7a2a6a");
  for (let k = 0; k < 26; k++) F(X, 170 + ((k * 53) % 140), 13 + ((k * 17) % 18), 1, 1, k % 3 ? "#8a8ad0" : "#ffffff");
  wkDisc(X, 292, 22, 5, "#fff0c0");
  wkDisc(X, 290, 21, 4, "#fffbe8");
  let x = 168,
    s = 5;
  while (x < 312) {
    s = (s * 37 + 11) % 97;
    const w = Math.min(8 + (s % 8), 312 - x),
      h = 10 + (s % 19);
    F(X, x, 56 - h, w, h, s % 2 ? "#1a0a34" : "#24104a");
    for (let y = 58 - h; y < 54; y += 3) for (let z = x + 1; z < x + w - 1; z += 3) if ((z * 7 + y * 13) % 5 < 2) F(X, z, y, 1, 1, (z + y) % 4 ? "#ffd27a" : "#ff8ac8");
    x += w;
  }
  [216, 264].forEach((z) => F(X, z, 12, 2, 44, "#c8901a"));
  // cortinas de veludo
  [[156, 1], [308, -1]].forEach(([z]) => {
    F(X, z - 1, 5, 18, 58, "#14031c");
    for (let k = 0; k < 16; k += 4) {
      F(X, z + k, 5, 4, 57, "#8a1438");
      F(X, z + k, 5, 1, 57, "#c8305a");
      F(X, z + k + 3, 5, 1, 57, "#5a0a24");
    }
    F(X, z, 40, 16, 3, "#ffd24a");
  });
  F(X, 152, 4, 176, 3, "#ffd24a");
}
function u16Bar(X, W) {
  // prateleiras iluminadas
  F(X, 12, 12, 122, 48, "#14031c");
  F(X, 14, 14, 118, 44, "#3a1a10");
  const C = ["#5ac07a", "#ff6fa0", "#ffd24a", "#7dd8ff", "#c07aff", "#ff8a4a", "#e8f4ff"];
  [27, 42, 56].forEach((y, r) => {
    F(X, 14, y, 118, 2, "#c8901a");
    F(X, 14, y - 12, 118, 1, "#7a4420");
    for (let x = 18 + r * 2, k = r; x < 126; x += 7, k++) {
      const h = 6 + ((k * 5) % 5),
        c = C[(k * 3 + r) % C.length];
      F(X, x, y - h, 4, h, shd(c, -1));
      F(X, x, y - h, 1, h, shd(c, 1));
      F(X, x + 1, y - h - 2, 2, 2, "#f6e6c8");
    }
  });
  wkObj(W, 100, 8, 74, 132, 30, (Y) => {
    s4Shadow(Y, 10, 100, 128, 2, 0.45);
    F(Y, 10, 78, 128, 22, "#14031c");
    F(Y, 11, 84, 126, 15, "#6a2a1c");
    for (let x = 13; x < 134; x += 18) {
      F(Y, x, 87, 15, 10, "#4a1a12");
      F(Y, x, 87, 15, 1, "#8a4a30");
    }
    F(Y, 9, 79, 130, 5, "#ffd24a");
    F(Y, 9, 79, 130, 1, "#fff6c8");
    F(Y, 9, 83, 130, 1, "#a8701a");
    F(Y, 98, 70 + 6, 12, 3, "#c0c8d0");
    [[100, "#ff6fa0"], [105, "#ffd24a"], [118, "#7dd8ff"]].forEach(([x, c]) => (F(Y, x, 74, 3, 5, "#e8f4ff"), F(Y, x, 76, 3, 2, c)));
  });
  W.block(0, 5, 9, 1);
}
// quem já saiu continua na parede
function u16Retratos(X) {
  const L = typeof S != "undefined" && S && S.elo ? S.elo.filter((i) => Q[i]).slice(-6) : [];
  for (let k = 0; k < 6; k++) {
    const x = 332 + (k % 3) * 16,
      y = 12 + Math.floor(k / 3) * 24,
      i = L[k];
    F(X, x - 1, y - 1, 15, 20, "#14031c");
    F(X, x, y, 13, 18, i == null ? "#7a5418" : "#ffd24a");
    F(X, x + 1, y + 1, 11, 16, i == null ? "#0a2a32" : "#f6d8ea");
    if (i != null && typeof sprC == "function")
      try {
        X.drawImage(sprC(Q[i], 0, 0, null), 7, 2, 18, 26, x + 1, y + 1, 11, 16);
      } catch (e) {}
  }
}
function u16Fx(X, t0, W) {
  const t = s4Mo() ? t0 : 0;
  // letreiro na janela, prateleiras do bar e porta
  wkSignBox(X, 186, 4, 108, 12, U16C.neon);
  wkSignLit(X, "BASTIDORES", 186, 4, 108, 12, U16C.neon, t, 7, 3);
  glow(X, 72, 40, 62, U16C.amb, 0.2);
  glow(X, 402, 38, 30, "#c8f0ff", 0.14);
  F(X, 439, 8, 24, 8, "#14031c");
  F(X, 440, 9, 22, 6, "#0d3a22");
  ntext(X, "SAÍDA", 451.5, 14, 4, "#7dff9a", "#7dff9a");
  // prédios piscando
  if (t) for (let k = 0; k < 6; k++) if (Math.sin(t * 0.7 + k * 2.4) > 0.6) F(X, 172 + ((k * 47) % 136), 44 + ((k * 7) % 10), 1, 1, "#fff6c8");
  const L = W.u16luz;
  s4Pool(X, 240, 196, 120, 44, U16C.amb, L ? 0.1 : 0.2);
  s4Pool(X, 68, 230, 56, 16, "#ff9ac0", L ? 0.08 : 0.16);
  s4Pool(X, 412, 230, 56, 16, "#b89aff", L ? 0.08 : 0.16);
  if (W.ctrl) {
    // luz de quem ainda tem algo a dizer e marca da saída
    s4Pool(X, 451, 88, 18, 6, "#7dff9a", 0.35 + Math.sin(t * 2.4) * 0.1);
    W.near && W.near.q && s4Pool(X, W.near.x, W.near.y, 14, 5, "#ffd24a", 0.5);
  }
}
function u16Top(X, t0, W) {
  if (!U16VIG) {
    U16VIG = document.createElement("canvas");
    U16VIG.width = W.w;
    U16VIG.height = W.h;
    const g = U16VIG.getContext("2d"),
      r = g.createRadialGradient(240, 160, 110, 240, 160, 300);
    r.addColorStop(0, "rgba(10,2,8,0)");
    r.addColorStop(1, "rgba(10,2,8,.55)");
    g.fillStyle = r;
    g.fillRect(0, 0, W.w, W.h);
  }
  X.drawImage(U16VIG, 0, 0);
  const t = s4Mo() ? t0 : 0,
    L = W.u16luz;
  // no barraco a sala escurece e a luz fecha nas duas
  if (L) {
    X.save();
    X.globalAlpha = 0.34 * Math.min(1, (W.t - L.t) / 0.8);
    X.fillStyle = "#0a0208";
    X.beginPath();
    X.rect(0, 0, W.w, W.h);
    X.ellipse(L.x, L.y - 26, 84, 60, 0, 0, 6.283, true);
    X.fill("evenodd");
    X.restore();
    cone(X, L.x, L.x, L.y, 6, 60, L.c || "#ff9a9a", 0.1);
  }
  // poeira dourada no ar
  for (let k = 0; k < 14; k++) {
    const x = (k * 71 + t * (2 + (k % 3))) % W.w,
      y = 90 + ((k * 43 + Math.sin(t * 0.4 + k) * 8) % 150);
    X.globalAlpha = 0.16 + 0.12 * Math.sin(t + k);
    F(X, Math.round(x), Math.round(y), 1, 1, "#ffd9a0");
  }
  X.globalAlpha = 1;
}
