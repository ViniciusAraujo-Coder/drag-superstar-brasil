// =====================================================================================
// sets26.js · 18.0 · CENÁRIOS TEMÁTICOS DAS PROVAS
// -------------------------------------------------------------------------------------
// O set genérico (bgSet: sala de azulejo com uma placa) era o mesmo para costura, make, novela e foto.
// Agora o set escolhe um tema pelo título da prova (ou por cfg.set) e desenha um lugar com cara própria:
//   atelie  ateliê de costura: papel listrado, prateleiras de tecido, manequim, arara, máquina
//   make    estúdio de beleza: espelhos com lâmpadas, bancada, cadeira e carrinho de maquiagem
//   novela  set de novela: sala de estar falsa (janela, sofá, quadro) com o estúdio escuro nos lados
//   foto    estúdio de foto: fundo infinito de papel, softboxes, rebatedor
// Sem tema reconhecido, o set antigo continua igual. Mesma grade 320×192, mesmos bloqueios no topo,
// e o centro (onde as queens ficam) sempre livre.
// =====================================================================================
(() => {
  if (typeof bgSet != "function" || typeof fxSet != "function") return;
  const bg0 = bgSet,
    fx0 = fxSet;
  const tema = (cfg) => {
    const t = String((cfg && (cfg.set || cfg.ttl)) || "").toUpperCase();
    if (/ATELI|LIXO|COSTURA|LOOK/.test(t)) return "atelie";
    if (/MAKE|COSM|MAQUIA/.test(t)) return "make";
    if (/NOVELA|NOIVA|CHORO|CENA/.test(t)) return "novela";
    if (/FOTO|PAPARAZZI|LUZ/.test(t)) return "foto";
    return "";
  };
  window.set26Tema = tema;
  const R = (X, x, y, w, h, c) => F(X, Math.round(x), Math.round(y), w, h, c);
  // placa do título (o fxSet escreve em roxo escuro em cima: o fundo da placa é sempre claro)
  function placa(X, moldura, a, b) {
    R(X, 66, 1, 188, 36, "#12031c");
    R(X, 67, 2, 186, 34, moldura);
    for (let y = 4; y < 34; y++) R(X, 70, y, 180, 1, mixc(a, b, (y - 4) / 30));
  }
  // assoalho de tábuas compridas (cada tábua com um tom e um veio)
  function chao(X, c1, c2, sulco) {
    for (let y = 48, r = 0; y < 192; y += 8, r++) {
      const off = (r * 37) % 96;
      for (let x = -off; x < 320; x += 96) {
        const c = (x / 96 + r) % 2 ? c1 : c2;
        R(X, x, y, 96, 7, c);
        R(X, x + 10 + ((r * 13) % 50), y + 3, 22, 1, shd(c, -1));
        R(X, x, y, 1, 7, sulco);
      }
      R(X, 0, y + 7, 320, 1, sulco);
    }
  }
  const SETS = {
    atelie(X, W) {
      // parede: papel listrado lilás e rodapé
      R(X, 0, 0, 320, 48, "#d9c8e8");
      for (let x = 0; x < 320; x += 8) R(X, x, 0, 4, 44, "#cdb9df");
      R(X, 0, 44, 320, 4, "#5a3a6a");
      placa(X, "#8a5a3a", "#fff8ea", "#f0e0c8");
      for (let x = 72; x < 248; x += 4) R(X, x, 6, 2, 1, "#e04a8a"), R(X, x, 31, 2, 1, "#e04a8a");
      // prateleiras de rolos de tecido dos dois lados
      const CORES = ["#ff5f9e", "#3ddc97", "#ffd24a", "#7b5cff", "#ff8a3d", "#2fd4c4", "#e8e8f0", "#c01f5a"];
      [6, 256].forEach((x0, s) => {
        [12, 24, 36].forEach((y, r) => {
          for (let k = 0; k < 6; k++) {
            const c = CORES[(k + r * 3 + s * 5) % CORES.length];
            R(X, x0 + 2 + k * 9, y - 9, 7, 9, c);
            R(X, x0 + 2 + k * 9, y - 9, 7, 1, shd(c, 1));
            R(X, x0 + 4 + k * 9, y - 6, 3, 3, shd(c, -1));
          }
          R(X, x0, y, 58, 2, "#7a4a2a");
          R(X, x0, y + 2, 58, 1, "#4a2a18");
        });
      });
      chao(X, "#9a6a42", "#8f6039", "#6a4426");
      // manequim (esquerda)
      R(X, 31, 100, 2, 22, "#3a2a2a");
      R(X, 24, 121, 16, 3, "#2a1a1a");
      [[26, 64, 12], [25, 68, 14], [26, 76, 12], [27, 82, 10], [25, 88, 14], [24, 94, 16]].forEach(([x, y, w], i) => R(X, x, y, w, i < 5 ? 6 : 6, i % 2 ? "#ead9c6" : "#e2cfba"));
      R(X, 30, 60, 4, 4, "#3a2a2a");
      R(X, 25, 74, 14, 2, "#c01f5a");
      for (let i = 0; i < 4; i++) R(X, 27 + i * 3, 78, 1, 1, "#ffd24a");
      W.block(1, 4, 1, 3);
      // arara com roupas (direita)
      R(X, 262, 60, 50, 2, "#c8c8d8");
      R(X, 262, 60, 2, 50, "#9a9ab0");
      R(X, 310, 60, 2, 50, "#9a9ab0");
      R(X, 258, 109, 58, 2, "#5a5a70");
      ["#ff5f9e", "#ffd24a", "#7b5cff", "#3ddc97", "#e8e8f0"].forEach((c, k) => {
        const x = 268 + k * 8;
        R(X, x + 2, 62, 1, 3, "#c8c8d8");
        R(X, x, 65, 6, 3, c);
        R(X, x - 1, 68, 8, 18 + (k % 2) * 6, c);
        R(X, x - 1, 68, 1, 18 + (k % 2) * 6, shd(c, -1));
      });
      W.block(16, 3, 4, 4);
      // máquina de costura na mesa (frente, esquerda)
      R(X, 8, 152, 58, 5, "#a07040");
      R(X, 8, 157, 58, 2, "#6a4422");
      R(X, 11, 159, 3, 20, "#6a4422");
      R(X, 60, 159, 3, 20, "#6a4422");
      R(X, 18, 140, 30, 12, "#f2f0f6");
      R(X, 18, 136, 8, 4, "#f2f0f6");
      R(X, 40, 136, 8, 16, "#f2f0f6");
      R(X, 18, 140, 30, 1, "#ffffff");
      R(X, 22, 144, 14, 3, "#c01f5a");
      R(X, 44, 152, 1, 4, "#9a9ab0");
      W.block(0, 9, 4, 2);
      // mesa de corte com tecido e tesoura (frente, direita)
      R(X, 254, 152, 60, 5, "#a07040");
      R(X, 254, 157, 60, 2, "#6a4422");
      R(X, 257, 159, 3, 20, "#6a4422");
      R(X, 308, 159, 3, 20, "#6a4422");
      R(X, 258, 146, 48, 6, "#ff7ab0");
      for (let x = 260; x < 304; x += 6) R(X, x, 148, 3, 1, "#ffffff");
      R(X, 290, 142, 10, 2, "#c0c0d0");
      R(X, 288, 141, 3, 3, "#c01f5a");
      R(X, 288, 144, 3, 3, "#c01f5a");
      W.block(16, 9, 4, 2);
      W.block(0, 0, 20, 3);
    },
    make(X, W) {
      for (let y = 0; y < 48; y++) R(X, 0, y, 320, 1, mixc("#f6c9dc", "#e2a2bf", y / 48));
      for (let x = 0; x < 320; x += 16) R(X, x, 30, 1, 14, "#d48fae");
      placa(X, "#ff5fb8", "#fff4fa", "#ffd9ec");
      for (let x = 70; x < 252; x += 9) R(X, x, 2, 2, 2, "#fff6c8");
      // espelhos com lâmpadas
      [8, 36, 258, 286].forEach((x) => {
        R(X, x - 2, 4, 28, 30, "#b98222");
        R(X, x, 6, 24, 26, "#ecc055");
        for (let y = 7; y < 31; y++) R(X, x + 2, y, 20, 1, mixc("#cfe6f2", "#8fb2cc", (y - 7) / 24));
        R(X, x + 5, 9, 2, 10, "#ffffff88");
        for (let k = 0; k < 6; k++) R(X, x + 1 + k * 4, 4, 2, 2, "#fff6c8");
        for (let k = 0; k < 6; k++) R(X, x - 2, 7 + k * 4, 2, 2, "#fff6c8"), R(X, x + 24, 7 + k * 4, 2, 2, "#fff6c8");
      });
      // bancada com maquiagem
      R(X, 0, 38, 320, 7, "#fff0f6");
      R(X, 0, 44, 320, 2, "#c07a9a");
      R(X, 0, 46, 320, 2, "#6a2a4a");
      [[12, "#c01f5a"], [16, "#ff5fb8"], [44, "#7b2cff"], [50, "#c01f5a"], [262, "#ff5fb8"], [268, "#c01f5a"], [292, "#7b2cff"], [298, "#ffd24a"]].forEach(([x, c]) => {
        R(X, x, 33, 3, 5, c);
        R(X, x, 32, 3, 1, shd(c, 1));
      });
      [24, 278].forEach((x) => {
        R(X, x, 33, 6, 5, "#e8e8f0");
        R(X, x + 1, 29, 1, 4, "#5a3320");
        R(X, x + 3, 28, 1, 5, "#5a3320");
        R(X, x + 1, 28, 1, 1, "#ff5fb8");
        R(X, x + 3, 27, 1, 1, "#ffd24a");
      });
      // chão quadriculado discreto
      for (let y = 48; y < 192; y += 16) for (let x = 0; x < 320; x += 16) tileF(X, x, y, ((x + y) / 16) % 2 ? "#4a3550" : "#5a4262");
      // cadeira de maquiagem (frente, esquerda)
      R(X, 22, 128, 26, 18, "#ff5fb8");
      R(X, 22, 128, 26, 2, "#ff9bd0");
      R(X, 18, 144, 34, 8, "#e0409a");
      R(X, 33, 152, 4, 14, "#9a9ab0");
      R(X, 24, 166, 22, 3, "#5a5a70");
      W.block(1, 8, 2, 3);
      // carrinho de maquiagem (frente, direita)
      R(X, 266, 132, 40, 34, "#2a1a36");
      R(X, 268, 134, 36, 9, "#4a2a5a");
      R(X, 268, 145, 36, 9, "#4a2a5a");
      R(X, 268, 156, 36, 8, "#4a2a5a");
      [140, 151, 161].forEach((y) => R(X, 284, y - 2, 4, 1, "#ffd24a"));
      ["#ff5fb8", "#ffd24a", "#3ddc97", "#7b2cff", "#c01f5a", "#2fd4c4"].forEach((c, k) => R(X, 268 + k * 6, 128, 5, 4, c));
      R(X, 268, 166, 3, 3, "#111"), R(X, 301, 166, 3, 3, "#111");
      W.block(16, 8, 3, 3);
      W.block(0, 0, 20, 3);
    },
    novela(X, W) {
      // estúdio escuro nos lados, a "sala" falsa no meio
      R(X, 0, 0, 320, 192, "#141020");
      for (let y = 0; y < 48; y++) R(X, 40, y, 240, 1, mixc("#2f5a54", "#24463f", y / 48));
      for (let y = 4; y < 44; y += 8) for (let x = 44 + ((y / 8) % 2) * 4; x < 278; x += 8) R(X, x, y, 2, 2, "#3f7268");
      R(X, 40, 44, 240, 4, "#5a3320");
      placa(X, "#b98222", "#fff8ea", "#efe2c6");
      // janela com cortina (esquerda) e quadro (direita), dentro da sala
      R(X, 44, 8, 20, 26, "#f0ece0");
      R(X, 46, 10, 16, 22, "#1a2a5a");
      R(X, 53, 10, 2, 22, "#f0ece0");
      R(X, 46, 20, 16, 2, "#f0ece0");
      R(X, 57, 12, 3, 3, "#fff6c8");
      R(X, 41, 6, 4, 32, "#a01a3a"), R(X, 63, 6, 4, 32, "#a01a3a");
      R(X, 256, 10, 20, 16, "#b98222");
      R(X, 258, 12, 16, 12, "#7aa0c0");
      R(X, 258, 19, 16, 5, "#3a7a4a");
      R(X, 266, 14, 4, 4, "#ffd24a");
      // chão: taco dentro da sala, cimento fora; tapete no meio
      for (let y = 48; y < 192; y += 6) R(X, 40, y, 240, 6, (y / 6) % 2 ? "#6a4228" : "#5e3a22");
      R(X, 0, 48, 40, 144, "#1c1828");
      R(X, 280, 48, 40, 144, "#1c1828");
      R(X, 38, 0, 2, 192, "#3a3040");
      R(X, 280, 0, 2, 192, "#3a3040");
      for (let y = 112; y < 172; y++) {
        const hw = Math.round(96 * Math.sqrt(Math.max(0, 1 - ((y - 142) / 30) ** 2)));
        R(X, 160 - hw, y, hw * 2, 1, y % 4 ? "#8a1a3a" : "#9a2446");
        R(X, 160 - hw, y, 2, 1, "#d4a838"), R(X, 158 + hw, y, 2, 1, "#d4a838");
      }
      // sofá (esquerda) e abajur (direita)
      R(X, 46, 62, 44, 10, "#a01a3a");
      R(X, 44, 70, 48, 14, "#c0284a");
      R(X, 44, 70, 48, 2, "#e0506a");
      R(X, 44, 66, 5, 18, "#8a1030"), R(X, 87, 66, 5, 18, "#8a1030");
      R(X, 47, 84, 3, 4, "#3a1a10"), R(X, 86, 84, 3, 4, "#3a1a10");
      W.block(3, 4, 3, 2);
      R(X, 246, 76, 22, 3, "#5a3320");
      R(X, 249, 79, 2, 10, "#5a3320"), R(X, 263, 79, 2, 10, "#5a3320");
      R(X, 255, 64, 4, 12, "#c8b080");
      R(X, 250, 56, 14, 9, "#fff0c8");
      R(X, 250, 56, 14, 1, "#ffffff");
      W.block(15, 4, 2, 2);
      // equipamento do estúdio nos lados: refletor (esquerda) e câmera (direita)
      R(X, 18, 96, 2, 40, "#555566");
      R(X, 10, 134, 18, 2, "#333344");
      R(X, 8, 84, 22, 13, "#222233");
      R(X, 10, 86, 18, 9, "#fff6dc");
      R(X, 290, 120, 20, 12, "#1b1226");
      R(X, 286, 123, 5, 6, "#333344");
      R(X, 287, 124, 2, 3, "#7fb8d8");
      R(X, 304, 122, 3, 2, "#e0103a");
      R(X, 299, 132, 2, 22, "#555566");
      R(X, 292, 154, 16, 2, "#333344");
      W.block(0, 5, 2, 4);
      W.block(18, 7, 2, 3);
      W.block(0, 0, 20, 3);
    },
    foto(X, W) {
      R(X, 0, 0, 320, 192, "#1c1826");
      // fundo infinito de papel (parede que vira chão numa curva)
      R(X, 56, 2, 208, 5, "#c0c0c8");
      R(X, 56, 2, 208, 1, "#e8e8f0");
      R(X, 54, 0, 4, 140, "#555566"), R(X, 262, 0, 4, 140, "#555566");
      for (let y = 7; y < 150; y++) R(X, 60, y, 200, 1, mixc("#c02a8a", "#ff6ab8", Math.min(1, y / 150)));
      for (let y = 140; y < 150; y++) R(X, 60, y, 200, 1, mixc("#ff6ab8", "#ff8ac8", (y - 140) / 10));
      placa(X, "#ffffff", "#ffffff", "#f0eef6");
      R(X, 100, 0, 2, 3, "#888"), R(X, 218, 0, 2, 3, "#888");
      // chão de cimento fora do papel
      for (let y = 150; y < 192; y++) R(X, 0, y, 320, 1, (y * 7) % 11 ? "#2a2633" : "#2e2a38");
      R(X, 0, 0, 54, 150, "#1c1826");
      R(X, 266, 0, 54, 150, "#1c1826");
      // softboxes dos dois lados
      [[8, 34], [276, 34]].forEach(([x, y]) => {
        R(X, x + 16, y + 22, 2, 90, "#555566");
        R(X, x + 6, y + 110, 22, 2, "#333344");
        R(X, x - 2, y - 2, 38, 26, "#111");
        R(X, x, y, 34, 22, "#f6f4ff");
        R(X, x, y, 34, 2, "#ffffff");
        R(X, x + 2, y + 2, 30, 18, "#fffdf2");
      });
      W.block(0, 2, 3, 6);
      W.block(17, 2, 3, 6);
      // rebatedor dourado (frente, direita) e banquinho (frente, esquerda)
      for (let y = 0; y < 20; y++) {
        const hw = Math.round(10 * Math.sqrt(1 - ((y - 9.5) / 10) ** 2));
        R(X, 292 - hw, 156 + y, hw * 2, 1, y % 3 ? "#ffd24a" : "#ffe680");
      }
      R(X, 291, 176, 2, 10, "#555566");
      R(X, 20, 166, 20, 4, "#e8e8f0");
      R(X, 22, 170, 2, 14, "#9a9ab0"), R(X, 36, 170, 2, 14, "#9a9ab0");
      W.block(17, 10, 3, 2);
      W.block(0, 0, 20, 3);
    },
  };
  // brilho animado por tema (desenhado por cima do fundo, a cada quadro)
  const FX = {
    make(X, t) {
      [8, 36, 258, 286].forEach((x, k) => glow(X, x + 12, 18, 22, "#fff6c8", 0.16 + 0.06 * Math.sin(t * 3 + k)));
    },
    novela(X, t) {
      glow(X, 19, 90, 34, "#fff6dc", 0.28);
      glow(X, 257, 60, 18, "#fff0c8", 0.3);
      if (Math.sin(t * 2.4) > 0.2) R(X, 304, 122, 3, 2, "#ff4060");
    },
    foto(X, t) {
      glow(X, 25, 45, 40, "#ffffff", 0.22);
      glow(X, 293, 45, 40, "#ffffff", 0.22);
      const f = (t * 0.6) % 4;
      if (f < 0.12) {
        X.globalAlpha = 0.25 * (1 - f / 0.12);
        F(X, 0, 0, 320, 192, "#ffffff");
        X.globalAlpha = 1;
      }
    },
    atelie(X, t) {
      glow(X, 160, 70, 90, "#fff2d8", 0.08 + 0.02 * Math.sin(t));
    },
  };
  bgSet = function (X, W) {
    const k = tema(W && W.cfg);
    return k && SETS[k] ? SETS[k](X, W) : bg0(X, W);
  };
  fxSet = function (X, t, W) {
    const k = tema(W && W.cfg);
    if (!k) return fx0(X, t, W);
    if (FX[k]) FX[k](X, t, W);
    ntext(X, W.cfg.ttl || "", 160, 21, 7, "#3a1a5a");
    ntext(X, W.cfg.tagl || "", 160, 30, 4, "#7b2cff");
    // objetos interativos da prova (igual ao set antigo)
    W.props.forEach((p, i) => {
      if (!p.o) return;
      const g = 0.55 + 0.25 * Math.sin(t * 4 + i);
      glow(X, p.x + 16, p.y + 16, 30, p.o.col, 0.35 * g);
      F(X, p.x - 1, p.y - 1, p.w + 2, p.h + 2, "#12031c");
      F(X, p.x, p.y, p.w, p.h, shd(p.o.col, -1));
      F(X, p.x + 2, p.y + 2, p.w - 4, p.h - 4, p.o.col);
      F(X, p.x + 4, p.y + 4, p.w - 8, p.h - 8, shd(p.o.col, -2));
      X.globalAlpha = g;
      F(X, p.x + 4, p.y + 4, p.w - 8, 2, shd(p.o.col, 1));
      X.globalAlpha = 1;
    });
  };
})();
