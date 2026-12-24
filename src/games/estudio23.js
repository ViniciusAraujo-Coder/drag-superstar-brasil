// =====================================================================================
// estudio23.js · 17.0 · ESTÚDIO DE CINEMA: provas de atuação como produções audiovisuais
// -------------------------------------------------------------------------------------
// Poucas produções, bem feitas. Cada uma tem título, gênero, sinopse, 3–4 cenários desenhados
// (com luz e objetos animados), 4 personagens com figurino próprio (peças do visual + acessório
// desenhado por cima: chifres, chapéu, antenas…), roteiro em cenas e falas próprias de cada papel.
//
// Fluxo (o jogador controla o ritmo nas telas de escolha; as passagens de cena podem ser puladas):
//   cartaz → elenco (escolher o papel) → bordão (decorar) → CENAS:
//     claquete + plano geral do cenário → momentos (beats) → corte → próxima cena → créditos.
// Momentos (cada um mede uma coisa diferente):
//   apres  apresentação: close em cada personagem com legenda (nome, papel, jeito)
//   tom    interpretar a fala: escolher a intenção (o papel e a direção da cena decidem o que funciona)
//   tempo  timing cômico: a colega fala e você responde no respiro ✦ (cedo atropela, tarde perde)
//   expr   expressão em close: a cara certa e o tamanho certo (o gênero decide se o close aguenta exagero)
//   quim   química: a colega sai do roteiro; dar o momento, jogar junto, roubar a cena ou seguir o texto
//   memo   o bordão decorado no começo, de memória
//   mono   momento de destaque: montar o monólogo na ordem do arco (calma → virada → clímax)
//   take2  (All Stars) a mesma fala com outra intenção: versatilidade
// Nota: interpretação, timing, expressão, química, texto, destaque e adaptação ao papel (talentos x papel).
// Contrato: done(p) 0–100; detalhes em S.mx7 (notas por critério + motivos).
// =====================================================================================

// ---------- tons, caras e talentos ----------
const E23T = {
  seca: { ic: "🗡️", n: "Seca e cortante" },
  firme: { ic: "🧱", n: "Firme e contida" },
  exag: { ic: "🎭", n: "Exagerada, de novela" },
  doce: { ic: "🍬", n: "Doce e falsa" },
  sus: { ic: "🤫", n: "Sussurrada, perigosa" },
  com: { ic: "😜", n: "Cômica, piscando pra câmera" },
};
const E23F = {
  choque: { ic: "😱", n: "Choque" },
  deboche: { ic: "😏", n: "Deboche" },
  magoa: { ic: "😢", n: "Mágoa" },
  raiva: { ic: "😤", n: "Raiva" },
  medo: { ic: "😨", n: "Medo" },
  encanto: { ic: "😍", n: "Encanto" },
};
const E23ST = { atu: ["🎭", "Atuação"], hum: ["😂", "Humor"], pas: ["✨", "Carisma"], lip: ["🎤", "Lip sync"], dan: ["💃", "Dança"], cos: ["🧵", "Costura"] };

// ---------- desenho: utilidades ----------
const e23V = (X, y0, y1, a, b) => {
  for (let y = y0; y < y1; y++) F(X, 0, y, 320, 1, mixc(a, b, (y - y0) / Math.max(1, y1 - y0)));
};
const e23Xadrez = (X, y0, a, b, h) => {
  for (let y = y0, r = 0; y < 192; y += h, r++) {
    const w = 16 + r * 3;
    for (let x = -w + ((r % 2) * w) / 2, k = 0; x < 320; x += w, k++) F(X, Math.round(x), y, Math.ceil(w), h, k % 2 ? a : b);
  }
};
const e23Tabua = (X, y0, c) => {
  for (let y = y0, r = 0; y < 192; y += 7, r++) {
    F(X, 0, y, 320, 7, r % 2 ? c : shd(c, -1));
    F(X, 0, y, 320, 1, shd(c, -2));
    for (let x = (r * 37) % 60; x < 320; x += 60) F(X, x, y, 1, 7, shd(c, -2));
  }
};
const e23Sombra = (X, x, y, w) => {
  X.globalAlpha = 0.35;
  F(X, x - w / 2, y, w, 3, "#000");
  X.globalAlpha = 1;
};
const e23Chama = (X, x, y, w, h, t, k) => {
  for (let i = 0; i < w; i += 2) {
    const hh = Math.round(h * (0.55 + 0.45 * Math.abs(Math.sin(t * 7 + i * 1.7 + k))));
    F(X, x + i, y - hh, 2, hh, "#ff5a1a");
    F(X, x + i, y - Math.round(hh * 0.6), 2, Math.round(hh * 0.6), "#ffb02a");
    F(X, x + i, y - Math.round(hh * 0.25), 2, Math.round(hh * 0.25), "#fff2a0");
  }
};
const e23Neon = (X, t, txt, x, y, c, sz) => {
  const on = Math.sin(t * 11) > -0.85 || Math.sin(t * 3.1) > 0;
  if (on) glow(X, x, y, 30, c, 0.28);
  ntext(X, txt, x, y, sz || 5, on ? c : shd(c, -3));
};

// ---------- cenários: bg = parte parada (desenhada uma vez); fx = animação; fr = móveis na frente ----------
const E23SET = {
  // ===== HERDEIRAS DO INFERNINHO =====
  sala: {
    n: "Salão da Mansão Labareda",
    bg(X) {
      e23V(X, 0, 112, "#4a0a16", "#26050c");
      for (let y = 6, r = 0; y < 86; y += 12, r++)
        for (let x = (r % 2) * 9; x < 320; x += 18) {
          F(X, x + 3, y, 2, 1, "#6a1624");
          F(X, x + 2, y + 1, 4, 1, "#6a1624");
          F(X, x + 3, y + 2, 2, 1, "#6a1624");
        }
      F(X, 0, 86, 320, 26, "#22040a");
      F(X, 0, 86, 320, 2, "#d4a03a");
      for (let x = 4; x < 320; x += 26) {
        F(X, x, 91, 21, 17, "#36080f");
        F(X, x, 91, 21, 1, "#7a5020");
      }
      // retrato da matriarca falecida
      F(X, 128, 8, 64, 62, "#d4a03a");
      F(X, 130, 10, 60, 58, "#8a6020");
      F(X, 132, 12, 56, 54, "#16040a");
      for (let y = 12; y < 66; y++) F(X, 132, y, 56, 1, mixc("#3a0a14", "#16040a", (y - 12) / 54));
      F(X, 151, 30, 18, 22, "#701024");
      F(X, 146, 50, 28, 16, "#701024");
      F(X, 152, 22, 3, 8, "#e0303a");
      F(X, 165, 22, 3, 8, "#e0303a");
      F(X, 154, 36, 3, 2, "#ffd24a");
      F(X, 163, 36, 3, 2, "#ffd24a");
      F(X, 146, 70, 28, 4, "#d4a03a");
      // lareira
      F(X, 14, 50, 76, 6, "#efe6d6");
      F(X, 12, 48, 80, 3, "#d4a03a");
      F(X, 18, 56, 68, 56, "#e2d8c4");
      F(X, 18, 56, 4, 56, "#cfc4ae");
      F(X, 82, 56, 4, 56, "#cfc4ae");
      F(X, 28, 68, 48, 44, "#0e0206");
      F(X, 26, 66, 52, 2, "#b8aa90");
      F(X, 32, 104, 40, 4, "#3a1a0a");
      F(X, 36, 100, 30, 4, "#5a2a12");
      // velas na lareira
      [24, 40, 64, 80].forEach((x) => {
        F(X, x, 40, 3, 8, "#fff4e0");
      });
      // cortinas
      [[96, 0], [212, 0]].forEach(([x]) => {
        for (let i = 0; i < 14; i++) F(X, x + i, 0, 1, 84, i % 4 == 0 ? "#5a0814" : "#8a1020");
        F(X, x, 0, 14, 6, "#d4a03a");
      });
      // sofá de veludo
      F(X, 228, 78, 84, 36, "#12030a");
      F(X, 230, 80, 80, 16, "#a8121f");
      for (let x = 236; x < 306; x += 8) F(X, x, 86, 1, 1, "#ff6a7a");
      F(X, 230, 96, 80, 14, "#7a0a16");
      F(X, 226, 88, 10, 24, "#8a0e1a");
      F(X, 304, 88, 10, 24, "#8a0e1a");
      F(X, 230, 110, 3, 4, "#d4a03a");
      F(X, 307, 110, 3, 4, "#d4a03a");
      // piso
      e23Xadrez(X, 112, "#120206", "#5a0a16", 8);
      F(X, 0, 112, 320, 1, "#d4a03a");
      // tapete
      F(X, 88, 146, 144, 40, "#d4a03a");
      F(X, 90, 148, 140, 36, "#6a0a18");
      F(X, 96, 152, 128, 28, "#8a1222");
      for (let x = 100; x < 222; x += 12) F(X, x, 165, 6, 2, "#d4a03a");
    },
    fx(X, t) {
      e23Chama(X, 34, 104, 36, 24, t, 0);
      glow(X, 52, 92, 34, "#ff7a1a", 0.22 + 0.06 * Math.sin(t * 9));
      [25.5, 41.5, 65.5, 81.5].forEach((x, i) => {
        F(X, Math.round(x), 37 - (Math.sin(t * 13 + i) > 0 ? 1 : 0), 1, 3, "#ffd24a");
        glow(X, x, 37, 6, "#ffcc66", 0.3);
      });
      // lustre
      F(X, 159, 0, 2, 10, "#d4a03a");
      F(X, 140, 10, 40, 3, "#d4a03a");
      F(X, 146, 13, 28, 2, "#b08020");
      for (let i = 0; i < 6; i++) {
        const x = 142 + i * 7;
        F(X, x, 6, 2, 4, "#fff4e0");
        F(X, x, 4 - (Math.sin(t * 12 + i * 2) > 0.2 ? 1 : 0), 2, 2, "#ffd24a");
        F(X, x, 15, 1, 3 + (i % 2) * 2, "#e8f4ff");
      }
      glow(X, 160, 10, 40, "#ffd890", 0.18);
    },
  },
  cozinha: {
    n: "Cozinha da mansão",
    bg(X) {
      e23V(X, 0, 112, "#1a1014", "#0e080a");
      for (let y = 4; y < 80; y += 8) for (let x = ((y / 8) % 2) * 4; x < 320; x += 8) F(X, x, y, 7, 7, "#1e1418");
      for (let y = 4; y < 80; y += 8) F(X, 0, y + 7, 320, 1, "#8a6a2a");
      // janela com céu de lava
      F(X, 120, 10, 80, 46, "#d4a03a");
      for (let y = 12; y < 54; y++) F(X, 122, y, 76, 1, mixc("#ff6a1a", "#6a0a14", (y - 12) / 42));
      F(X, 134, 34, 20, 20, "#2a0406");
      F(X, 140, 26, 8, 8, "#2a0406");
      F(X, 168, 40, 30, 14, "#2a0406");
      F(X, 159, 12, 2, 42, "#d4a03a");
      F(X, 122, 32, 76, 2, "#d4a03a");
      // panelas de cobre
      F(X, 18, 14, 86, 2, "#5a4a3a");
      [24, 44, 64, 84].forEach((x, i) => {
        F(X, x + 5, 16, 1, 6 + i, "#5a4a3a");
        F(X, x, 22 + i, 12, 10, "#c8743a");
        F(X, x, 22 + i, 12, 2, "#f0a060");
        F(X, x - 3, 25 + i, 3, 2, "#8a4a20");
      });
      // geladeira vermelha
      F(X, 232, 22, 46, 90, "#12030a");
      F(X, 234, 24, 42, 86, "#c8102a");
      F(X, 234, 24, 42, 3, "#ff5a6a");
      F(X, 234, 56, 42, 2, "#7a0a16");
      F(X, 270, 34, 2, 14, "#e8e0d0");
      F(X, 270, 64, 2, 18, "#e8e0d0");
      F(X, 244, 70, 10, 10, "#ffd24a");
      F(X, 246, 72, 6, 2, "#c8102a");
      // fogão com caldeirão
      F(X, 18, 62, 86, 50, "#2a2a2e");
      F(X, 18, 62, 86, 3, "#4a4a52");
      for (let x = 24; x < 100; x += 20) F(X, x, 74, 14, 14, "#16161a");
      F(X, 30, 44, 40, 20, "#1a1a1a");
      F(X, 28, 42, 44, 4, "#3a3a3a");
      F(X, 34, 46, 32, 4, "#6a2a8a");
      // ilha de mármore (fundo)
      F(X, 110, 78, 110, 34, "#e8e4ea");
      F(X, 110, 78, 110, 4, "#ffffff");
      for (let i = 0; i < 9; i++) F(X, 116 + i * 12, 86 + (i % 3) * 6, 8, 1, "#b8b0c0");
      F(X, 110, 108, 110, 4, "#b8b0c0");
      // bolo da herança
      F(X, 146, 60, 30, 18, "#ffb0c8");
      F(X, 146, 60, 30, 3, "#ffffff");
      F(X, 150, 52, 22, 8, "#ff8ab0");
      F(X, 150, 52, 22, 2, "#ffffff");
      F(X, 160, 46, 2, 6, "#fff4e0");
      // piso
      e23Xadrez(X, 112, "#e8e0d0", "#1a1014", 8);
      F(X, 0, 112, 320, 1, "#8a6a2a");
    },
    fx(X, t) {
      for (let i = 0; i < 5; i++) {
        const u = (t * 0.6 + i / 5) % 1;
        X.globalAlpha = 0.5 * (1 - u);
        F(X, 40 + i * 5 + Math.round(Math.sin(t * 2 + i) * 3), 42 - u * 30, 4, 3, "#d0b0e8");
      }
      X.globalAlpha = 1;
      e23Chama(X, 28, 62, 44, 6, t, 2);
      F(X, 160, 43 - (Math.sin(t * 12) > 0 ? 1 : 0), 2, 3, "#ffd24a");
      glow(X, 161, 44, 8, "#ffcc66", 0.3);
      glow(X, 160, 32, 50, "#ff6a1a", 0.1 + 0.04 * Math.sin(t * 2));
    },
    fr(X) {
      // balcão na frente
      F(X, 0, 172, 70, 20, "#2a1a14");
      F(X, 0, 170, 72, 3, "#e8e4ea");
      F(X, 252, 172, 68, 20, "#2a1a14");
      F(X, 250, 170, 70, 3, "#e8e4ea");
      F(X, 262, 160, 8, 10, "#c8743a");
      F(X, 276, 156, 14, 14, "#ffffff");
      F(X, 278, 152, 10, 4, "#ffd24a");
    },
  },
  piscina: {
    n: "Jardim com piscina de lava",
    bg(X) {
      e23V(X, 0, 70, "#ff8a3a", "#a0141e");
      F(X, 0, 54, 60, 16, "#3a0608");
      for (let i = 0; i < 40; i++) F(X, 200 + i * 2, 70 - Math.min(i, 40 - i) * 1.6, 2, Math.min(i, 40 - i) * 1.6, "#2a0406");
      F(X, 236, 34, 8, 4, "#ffb02a");
      F(X, 0, 66, 320, 46, "#3a1a12");
      for (let x = 0; x < 320; x += 10) F(X, x, 66, 9, 3, "#5a2a1a");
      // piscina de lava
      F(X, 40, 76, 240, 30, "#2a2420");
      F(X, 44, 79, 232, 24, "#ff4a10");
      for (let y = 79; y < 103; y++) F(X, 44, y, 232, 1, mixc("#ffb02a", "#c81a08", (y - 79) / 24));
      F(X, 44, 79, 232, 1, "#fff0a0");
      // palmeiras
      [[16, 20], [296, 14]].forEach(([x, y]) => {
        for (let k = 0; k < 9; k++) F(X, x + (k % 2), y + 10 + k * 9, 5, 9, k % 2 ? "#1a0a06" : "#2a120a");
        [[-18, 2], [-10, -4], [0, -6], [10, -4], [18, 2]].forEach(([dx, dy]) => {
          for (let j = 0; j < 12; j++) F(X, x + 2 + Math.round((dx * j) / 12), y + 10 + dy + Math.round((j * j) / 18), 3, 2, "#c01828");
        });
      });
      // espreguiçadeiras
      [[64, 112], [232, 112]].forEach(([x, y]) => {
        F(X, x, y - 10, 30, 4, "#f0e6d6");
        F(X, x + 22, y - 18, 8, 10, "#f0e6d6");
        F(X, x + 2, y - 6, 2, 6, "#8a6a2a");
        F(X, x + 26, y - 6, 2, 6, "#8a6a2a");
      });
      // deck de pedra
      for (let y = 106, r = 0; y < 192; y += 9, r++) for (let x = (r % 2) * 14; x < 320; x += 28) {
        F(X, x, y, 27, 8, r % 2 ? "#6a4a3a" : "#5a3e30");
        F(X, x, y, 27, 1, "#7a5a48");
      }
    },
    fx(X, t) {
      for (let i = 0; i < 7; i++) {
        const u = (t * 0.7 + i * 0.37) % 1,
          x = 54 + ((i * 47) % 210);
        F(X, x, 90 - Math.round(u * 6), 3, 2, u < 0.7 ? "#fff0a0" : "#ff8a3a");
      }
      glow(X, 160, 90, 90, "#ff6a1a", 0.16 + 0.05 * Math.sin(t * 3));
      // boia de flamingo com chifres
      const fx = 120 + Math.round(Math.sin(t * 0.8) * 30),
        fy = 86 + Math.round(Math.sin(t * 2) * 1);
      F(X, fx, fy, 22, 6, "#ff6ab0");
      F(X, fx + 16, fy - 12, 4, 12, "#ff6ab0");
      F(X, fx + 16, fy - 14, 7, 4, "#ff6ab0");
      F(X, fx + 22, fy - 13, 3, 2, "#2a0406");
      F(X, fx + 16, fy - 17, 2, 3, "#c01828");
      F(X, fx + 20, fy - 17, 2, 3, "#c01828");
    },
  },
  conf: {
    n: "Confessionário",
    bg(X) {
      F(X, 0, 0, 320, 192, "#0a0408");
      for (let x = 0; x < 320; x += 8) F(X, x, 0, 4, 120, "#120810");
      F(X, 0, 120, 320, 72, "#160a10");
      // poltrona
      F(X, 178, 70, 50, 60, "#12030a");
      F(X, 180, 72, 46, 40, "#8a1020");
      for (let x = 186; x < 222; x += 7) for (let y = 78; y < 106; y += 7) F(X, x, y, 1, 1, "#ff6a7a");
      F(X, 174, 98, 12, 30, "#6a0a16");
      F(X, 220, 98, 12, 30, "#6a0a16");
      F(X, 180, 112, 46, 14, "#a8121f");
      F(X, 182, 126, 3, 8, "#d4a03a");
      F(X, 221, 126, 3, 8, "#d4a03a");
      // câmera no tripé
      F(X, 44, 70, 34, 22, "#1a1a1e");
      F(X, 74, 74, 10, 14, "#2a2a30");
      F(X, 34, 76, 10, 10, "#2a2a30");
      F(X, 58, 92, 3, 50, "#2a2a30");
      F(X, 46, 140, 28, 3, "#2a2a30");
    },
    fx(X, t) {
      e23Neon(X, t, "CONFESSA", 160, 26, "#ff2b6a", 7);
      const r = 0.5 + 0.5 * Math.sin(t * 2);
      glow(X, 268, 70, 40, "#ffffff", 0.08 + 0.03 * r);
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        F(X, Math.round(268 + Math.cos(a) * 22), Math.round(70 + Math.sin(a) * 22), 3, 3, "#fff4e0");
      }
      F(X, 267, 92, 2, 60, "#2a2a30");
      F(X, 50, 76, 3, 3, Math.sin(t * 4) > 0 ? "#ff2b3a" : "#5a0a10");
    },
  },
  // ===== DELEGACIA 24 CÍLIOS =====
  dp: {
    n: "Delegacia Central",
    bg(X) {
      e23V(X, 0, 112, "#3a4a5a", "#22303e");
      F(X, 0, 80, 320, 32, "#2a3644");
      F(X, 0, 80, 320, 2, "#5a6a7a");
      // janela com persianas
      F(X, 220, 10, 84, 62, "#1a2430");
      for (let y = 12; y < 70; y += 4) F(X, 222, y, 80, 2, "#c8b890");
      F(X, 220, 10, 84, 2, "#5a6a7a");
      // quadro de provas com barbante
      F(X, 20, 10, 110, 64, "#7a5a3a");
      F(X, 23, 13, 104, 58, "#b89060");
      const fotos = [[30, 18], [60, 22], [92, 16], [40, 46], [84, 46], [108, 40]];
      fotos.forEach(([x, y], i) => {
        F(X, x, y, 16, 18, "#f4f0e8");
        F(X, x + 2, y + 2, 12, 10, ["#4a3a5a", "#5a2a3a", "#2a4a5a", "#3a3a3a", "#5a4a2a", "#4a2a4a"][i]);
        F(X, x + 6, y - 1, 3, 3, "#e0103a");
      });
      [[37, 19, 67, 23], [67, 23, 99, 17], [37, 19, 47, 47], [99, 17, 91, 47], [91, 47, 115, 41]].forEach(([a, b, c, d]) => {
        const n = Math.max(Math.abs(c - a), Math.abs(d - b));
        for (let k = 0; k <= n; k += 1) F(X, Math.round(a + ((c - a) * k) / n), Math.round(b + ((d - b) * k) / n), 1, 1, "#e0103a");
      });
      // peruca roubada (foto central)
      F(X, 62, 30, 12, 5, "#ffd24a");
      ntext(X, "PROCURA-SE", 75, 66, 4, "#3a1a0a");
      // mesas
      [[150, 84], [250, 92]].forEach(([x, y]) => {
        F(X, x, y, 58, 8, "#6a4a2a");
        F(X, x, y, 58, 2, "#8a6a3a");
        F(X, x + 2, y + 8, 3, 20, "#4a3020");
        F(X, x + 53, y + 8, 3, 20, "#4a3020");
        F(X, x + 8, y - 14, 20, 14, "#2a2a2e");
        F(X, x + 10, y - 12, 16, 9, "#2a6a5a");
        F(X, x + 36, y - 6, 14, 6, "#f4f0e8");
        F(X, x + 40, y - 9, 6, 3, "#8a4a2a");
      });
      // máquina de café
      F(X, 132, 50, 14, 34, "#1a1a1e");
      F(X, 134, 54, 10, 8, "#e0103a");
      F(X, 136, 70, 6, 6, "#f4f0e8");
      // piso
      for (let y = 112, r = 0; y < 192; y += 10, r++) for (let x = (r % 2) * 10; x < 320; x += 20) F(X, x, y, 20, 10, (x / 20 + r) % 2 ? "#4a5664" : "#56626e");
      F(X, 0, 112, 320, 1, "#7a8a9a");
    },
    fx(X, t) {
      // ventilador de teto
      F(X, 159, 0, 2, 8, "#2a2a2e");
      F(X, 155, 8, 10, 3, "#2a2a2e");
      const a = t * 9,
        L = Math.round(Math.cos(a) * 22);
      F(X, 160 + Math.min(0, L), 9, Math.abs(L) + 1, 2, "#4a3a2a");
      F(X, 160 - Math.max(0, L), 9, Math.abs(L) + 1, 2, "#4a3a2a");
      // luz da janela nas persianas
      X.globalAlpha = 0.07;
      for (let i = 0; i < 6; i++) F(X, 180 + i * 6, 112 + i * 10, 140, 3, "#fff4c0");
      X.globalAlpha = 1;
      for (let i = 0; i < 3; i++) {
        const u = (t * 0.5 + i / 3) % 1;
        X.globalAlpha = 0.4 * (1 - u);
        F(X, 138 + i, 66 - u * 14, 2, 2, "#e8e8f0");
      }
      X.globalAlpha = 1;
      F(X, 177, 74, 3, 2, Math.sin(t * 5) > 0 ? "#3ddc97" : "#1a4a3a");
    },
  },
  int: {
    n: "Sala de interrogatório",
    bg(X) {
      e23V(X, 0, 120, "#2a2e34", "#1a1d22");
      for (let x = 0; x < 320; x += 32) F(X, x, 0, 1, 120, "#22262c");
      // espelho falso
      F(X, 90, 18, 140, 66, "#4a5058");
      F(X, 93, 21, 134, 60, "#141a22");
      for (let i = 0; i < 40; i++) F(X, 100 + i * 2, 24 + i, 6, 1, "#2a3440");
      for (let i = 0; i < 20; i++) F(X, 160 + i * 2, 24 + i, 3, 1, "#232c38");
      // relógio
      F(X, 34, 22, 20, 20, "#e8e4da");
      F(X, 36, 24, 16, 16, "#f8f4ea");
      F(X, 43, 26, 2, 7, "#1a1a1a");
      F(X, 43, 31, 6, 2, "#1a1a1a");
      // placa
      F(X, 254, 30, 44, 18, "#e8e4da");
      ntext(X, "SILÊNCIO", 276, 42, 4, "#3a1a1a");
      F(X, 0, 120, 320, 72, "#30343a");
      for (let y = 124; y < 192; y += 12) F(X, 0, y, 320, 1, "#2a2e34");
    },
    fx(X, t) {
      const fl = Math.sin(t * 17) > 0.92 ? 0.4 : 1;
      F(X, 159, 0, 2, 40, "#1a1a1a");
      F(X, 148, 40, 24, 8, "#3a3e44");
      F(X, 152, 48, 16, 2, "#fff4c0");
      X.globalAlpha = 0.1 * fl;
      for (let y = 50; y < 176; y += 2) {
        const w = 16 + (y - 50) * 0.9;
        F(X, Math.round(160 - w / 2), y, Math.round(w), 2, "#fff4c0");
      }
      X.globalAlpha = 1;
      glow(X, 160, 160, 60, "#fff4c0", 0.12 * fl);
      F(X, 49, 30, 1, 1, "#e0103a");
    },
    fr(X) {
      // mesa de metal e cadeiras na frente
      F(X, 110, 168, 100, 6, "#8a929a");
      F(X, 110, 168, 100, 1, "#c8d0d8");
      F(X, 114, 174, 4, 18, "#5a626a");
      F(X, 202, 174, 4, 18, "#5a626a");
      F(X, 140, 162, 20, 6, "#f4f0e8");
      F(X, 166, 164, 10, 4, "#2a2a2e");
    },
  },
  beco: {
    n: "Beco do Salto Quebrado",
    bg(X) {
      e23V(X, 0, 120, "#0e0a1a", "#1a1028");
      for (let y = 0, r = 0; y < 120; y += 6, r++) for (let x = (r % 2) * 7; x < 320; x += 14) F(X, x, y, 13, 5, r % 3 ? "#2a1620" : "#321a26");
      // céu entre os prédios
      F(X, 130, 0, 60, 30, "#0a0816");
      for (let i = 0; i < 8; i++) F(X, 134 + ((i * 23) % 52), 4 + ((i * 7) % 20), 1, 1, "#fff4e0");
      // escada de incêndio
      F(X, 20, 20, 70, 2, "#3a3a44");
      F(X, 20, 50, 70, 2, "#3a3a44");
      for (let x = 20; x < 92; x += 8) F(X, x, 14, 1, 38, "#3a3a44");
      for (let k = 0; k < 6; k++) F(X, 60 + k * 4, 22 + k * 5, 6, 1, "#3a3a44");
      // porta da boate
      F(X, 214, 44, 40, 76, "#120a10");
      F(X, 216, 46, 36, 74, "#3a1020");
      F(X, 246, 82, 3, 6, "#d4a03a");
      // lixeiras
      [[96, 96], [118, 100]].forEach(([x, y]) => {
        F(X, x, y, 18, 22, "#2a3a2a");
        F(X, x - 1, y - 2, 20, 3, "#3a4a3a");
        F(X, x + 3, y + 6, 12, 1, "#1a2a1a");
      });
      F(X, 0, 120, 320, 72, "#16121c");
      for (let y = 124; y < 192; y += 8) for (let x = ((y / 8) % 2) * 10; x < 320; x += 20) F(X, x, y, 19, 7, "#1c1824");
      // poças
      [[60, 150, 40], [200, 170, 56], [270, 140, 30]].forEach(([x, y, w]) => F(X, x, y, w, 4, "#2a2440"));
    },
    fx(X, t) {
      e23Neon(X, t, "BOATE", 234, 36, "#ff2bd6", 6);
      [[60, 150, 40], [200, 170, 56], [270, 140, 30]].forEach(([x, y, w], i) => {
        X.globalAlpha = 0.25 + 0.1 * Math.sin(t * 3 + i);
        F(X, x + 4, y + 1, w - 8, 2, i == 1 ? "#ff2bd6" : "#6a5aa0");
        X.globalAlpha = 1;
      });
      X.globalAlpha = 0.35;
      for (let i = 0; i < 40; i++) {
        const x = (i * 53 + t * 40) % 330,
          y = (i * 37 + t * 220) % 192;
        F(X, Math.round(x), Math.round(y), 1, 4, "#9ab0e0");
      }
      X.globalAlpha = 1;
    },
  },
  // ===== FILME DE TERROR (terror7, humor7.js): o salão do Castelo do Brejo =====
  castelo: {
    n: "Castelo do Brejo",
    bg(X) {
      e23V(X, 0, 104, "#1a1626", "#0e0c16");
      // paredes de pedra
      for (let y = 0, r = 0; y < 104; y += 8, r++)
        for (let x = (r % 2) * 10; x < 320; x += 20) {
          F(X, x, y, 19, 7, (x * 7 + y * 3) % 5 ? "#24202e" : "#2a2636");
          F(X, x, y, 19, 1, "#302c3e");
        }
      // janelões góticos com a lua
      [[40, 8], [252, 8]].forEach(([x, y], k) => {
        F(X, x - 2, y + 10, 32, 56, "#0a0810");
        for (let i = 0; i < 14; i++) F(X, x + 14 - i, y + 10 - Math.round(Math.sqrt(196 - i * i) * 0.7), i * 2 + 2, 2, "#0a0810");
        for (let yy = y + 2; yy < y + 64; yy++) F(X, x, yy, 28, 1, mixc("#2a3a6a", "#141a34", (yy - y) / 64));
        if (!k) for (let yy = 0; yy < 10; yy++) F(X, x + 14 - Math.round(Math.sqrt(25 - (yy - 5) * (yy - 5))), y + 14 + yy, Math.round(Math.sqrt(25 - (yy - 5) * (yy - 5)) * 2), 1, "#f4f0d8");
        F(X, x + 13, y, 2, 66, "#3a3448");
        F(X, x, y + 34, 28, 2, "#3a3448");
        F(X, x - 4, y + 64, 36, 4, "#4a4458");
      });
      // retrato com olhos (os olhos se mexem no fx)
      F(X, 140, 10, 40, 48, "#8a6a2a");
      F(X, 143, 13, 34, 42, "#1a1222");
      F(X, 152, 22, 16, 22, "#3a2a3a");
      F(X, 148, 40, 24, 15, "#2a1a2e");
      F(X, 151, 18, 18, 6, "#4a3a2a");
      // escadaria ao fundo
      for (let k = 0; k < 8; k++) F(X, 96 + k * 4, 96 - k * 6, 128 - k * 8, 6, k % 2 ? "#3a3446" : "#342e40");
      F(X, 92, 46, 4, 54, "#5a4a3a");
      F(X, 224, 46, 4, 54, "#5a4a3a");
      // armaduras
      [[18, 98], [298, 98]].forEach(([x, y]) => {
        F(X, x - 5, y - 40, 10, 10, "#8a8a9a");
        F(X, x - 3, y - 36, 6, 2, "#1a1a1a");
        F(X, x - 7, y - 30, 14, 16, "#7a7a8a");
        F(X, x - 5, y - 14, 4, 14, "#6a6a7a");
        F(X, x + 1, y - 14, 4, 14, "#6a6a7a");
        F(X, x + 8, y - 46, 2, 44, "#5a5a6a");
        F(X, x + 6, y - 50, 6, 5, "#9a9aaa");
      });
      // teias nos cantos
      for (let i = 0; i < 14; i++) {
        F(X, i, i, 1, 1, "#8a8a9a");
        F(X, 319 - i, i, 1, 1, "#8a8a9a");
      }
      for (let i = 0; i < 10; i++) {
        F(X, i, 8, 1, 1, "#6a6a7a");
        F(X, 8, i, 1, 1, "#6a6a7a");
        F(X, 311 + (i % 9), 8, 1, 1, "#6a6a7a");
        F(X, 311, i, 1, 1, "#6a6a7a");
      }
      // piso de lajotas e tapete vinho
      for (let y = 104, r = 0; y < 192; y += 11, r++) for (let x = (r % 2) * 16; x < 320; x += 32) {
        F(X, x, y, 31, 10, r % 2 ? "#2a2634" : "#322e3e");
        F(X, x, y, 31, 1, "#3a3648");
      }
      F(X, 128, 104, 64, 88, "#4a0a16");
      F(X, 130, 104, 2, 88, "#8a6a2a");
      F(X, 188, 104, 2, 88, "#8a6a2a");
    },
    fx(X, t) {
      // relâmpago
      const rl = (t % 7.3) < 0.12 || ((t % 7.3) > 0.22 && (t % 7.3) < 0.3);
      if (rl) [[40, 8], [252, 8]].forEach(([x, y]) => {
        X.globalAlpha = 0.7;
        F(X, x, y + 2, 28, 62, "#e8f0ff");
        X.globalAlpha = 1;
      });
      // candelabros
      [[110, 70], [210, 70]].forEach(([x, y], k) => {
        F(X, x - 1, y, 3, 34, "#6a5a3a");
        F(X, x - 9, y, 19, 2, "#6a5a3a");
        [-8, 0, 8].forEach((dx, i) => {
          F(X, x + dx, y - 6, 2, 6, "#efe6d0");
          F(X, x + dx, y - 9 - (Math.sin(t * 11 + i + k) > 0.3 ? 1 : 0), 2, 3, "#ffb02a");
          glow(X, x + dx + 1, y - 8, 7, "#ffcc66", 0.28);
        });
      });
      // olhos do retrato acompanham
      const ox = Math.round(Math.sin(t * 0.7) * 2);
      F(X, 155 + ox, 29, 2, 2, "#ff2b3a");
      F(X, 163 + ox, 29, 2, 2, "#ff2b3a");
      // morcegos
      for (let i = 0; i < 3; i++) {
        const bx = ((t * (22 + i * 7) + i * 110) % 380) - 30,
          by = 16 + i * 9 + Math.round(Math.sin(t * 3 + i) * 4),
          a = Math.sin(t * 18 + i) > 0;
        F(X, Math.round(bx), by, 3, 2, "#0a0610");
        F(X, Math.round(bx) - 3, by - (a ? 1 : -1), 3, 1, "#0a0610");
        F(X, Math.round(bx) + 3, by - (a ? 1 : -1), 3, 1, "#0a0610");
      }
      if (rl) {
        X.globalAlpha = 0.16;
        F(X, 0, 0, 320, 192, "#c8d8ff");
        X.globalAlpha = 1;
      }
    },
    fr(X, t) {
      // névoa rasteira passando na frente das queens
      // recorta no cenário (320×192): a névoa não vaza para a margem escura em telas largas
      X.save();
      X.beginPath();
      X.rect(0, 0, 320, 192);
      X.clip();
      X.globalAlpha = 0.18;
      for (let i = 0; i < 9; i++) {
        const x = Math.round(((t * 9 + i * 47) % 380) - 40);
        F(X, x, 168 + (i % 3) * 7, 60, 5, "#b8c0d8");
        F(X, x + 10, 165 + (i % 3) * 7, 40, 3, "#b8c0d8");
      }
      X.restore();
    },
  },
  // ===== PLANETA PURPURINA =====
  ponte: {
    n: "Ponte da Nave Lantejoula",
    bg(X) {
      e23V(X, 0, 112, "#2a2a44", "#1a1a2e");
      // janelão
      F(X, 50, 8, 220, 74, "#8a8aa8");
      F(X, 54, 12, 212, 66, "#060414");
      F(X, 158, 12, 4, 66, "#8a8aa8");
      // planeta
      for (let y = 0; y < 30; y++) {
        const w = Math.round(Math.sqrt(30 * 30 - (y - 15) * (y - 15) * 4));
        if (w > 0) F(X, 210 - w / 2, 34 + y, w, 1, mixc("#ff7ad8", "#7b2cff", y / 30));
      }
      F(X, 186, 47, 48, 2, "#ffd24a");
      // consoles
      [[18, 86], [100, 92], [200, 92], [270, 86]].forEach(([x, y]) => {
        F(X, x, y, 50, 22, "#3a3a58");
        F(X, x, y, 50, 3, "#6a6a8a");
        F(X, x + 4, y + 5, 42, 8, "#12122a");
      });
      // cadeira da capitã
      F(X, 146, 60, 28, 34, "#c0c0d8");
      F(X, 150, 64, 20, 24, "#7b2cff");
      F(X, 142, 82, 8, 16, "#a0a0c0");
      F(X, 170, 82, 8, 16, "#a0a0c0");
      // piso de placas
      for (let y = 112, r = 0; y < 192; y += 12, r++) for (let x = 0; x < 320; x += 32) {
        F(X, x, y, 31, 11, r % 2 ? "#3a3a54" : "#44445e");
        F(X, x, y, 31, 1, "#5a5a7a");
        F(X, x + 2, y + 2, 1, 1, "#8a8aa8");
      }
    },
    fx(X, t) {
      for (let i = 0; i < 40; i++) {
        const x = 54 + ((i * 97 + Math.floor(t * (8 + (i % 4) * 6))) % 212);
        if (x > 156 && x < 164) continue;
        F(X, x, 14 + ((i * 29) % 62), i % 5 ? 1 : 2, 1, i % 3 ? "#ffffff" : "#ffd2f4");
      }
      [[18, 86], [100, 92], [200, 92], [270, 86]].forEach(([x, y], k) => {
        for (let i = 0; i < 6; i++) F(X, x + 6 + i * 7, y + 7, 4, 4, Math.sin(t * (3 + i) + k * 2) > 0 ? ["#3ddc97", "#ff2bd6", "#ffd24a", "#2fd4c4"][(i + k) % 4] : "#22223a");
        F(X, x + 4, y + 16, Math.round(20 + 20 * Math.abs(Math.sin(t + k))), 2, "#2fd4c4");
      });
      glow(X, 210, 48, 40, "#ff7ad8", 0.12);
    },
  },
  sup: {
    n: "Superfície de Purpurina",
    bg(X) {
      e23V(X, 0, 100, "#1a0634", "#6a1a8a");
      for (let i = 0; i < 30; i++) F(X, (i * 61) % 320, (i * 23) % 60, 1, 1, "#fff4ff");
      // duas luas
      for (let y = 0; y < 22; y++) {
        const w = Math.round(Math.sqrt(121 - (y - 11) * (y - 11)) * 2);
        F(X, 60 - w / 2, 14 + y, w, 1, "#ffe8a0");
      }
      for (let y = 0; y < 12; y++) {
        const w = Math.round(Math.sqrt(36 - (y - 6) * (y - 6)) * 2);
        F(X, 92 - w / 2, 30 + y, w, 1, "#9ae8ff");
      }
      // nave pousada
      F(X, 214, 52, 80, 22, "#c0c0d8");
      F(X, 224, 44, 60, 10, "#e0e0f0");
      F(X, 240, 38, 28, 8, "#9ae8ff");
      F(X, 220, 74, 6, 18, "#8a8aa8");
      F(X, 282, 74, 6, 18, "#8a8aa8");
      ntext(X, "LANTEJOULA", 254, 66, 4, "#7b2cff");
      // morros
      for (let x = 0; x < 320; x++) F(X, x, 86 + Math.round(Math.sin(x * 0.04) * 6 + Math.sin(x * 0.11) * 3), 1, 20, "#4a1270");
      F(X, 0, 100, 320, 92, "#5a1a80");
      for (let y = 100; y < 192; y += 3) for (let x = (y * 7) % 11; x < 320; x += 11) F(X, x, y, 1, 1, ["#ff7ad8", "#ffd24a", "#9ae8ff"][(x + y) % 3]);
      // cristais
      [[24, 132, 10, "#2fd4c4"], [48, 140, 7, "#ff7ad8"], [282, 128, 12, "#ffd24a"], [302, 142, 7, "#2fd4c4"], [130, 108, 6, "#ff7ad8"]].forEach(([x, y, h, c]) => {
        for (let k = 0; k < h * 2; k++) F(X, x - Math.floor((h * 2 - k) / 4), y - k, Math.max(1, Math.floor((h * 2 - k) / 2)), 1, k % 3 ? c : shd(c, 2));
      });
      // plantas alienígenas
      [[80, 120], [236, 116]].forEach(([x, y]) => {
        F(X, x, y - 20, 2, 20, "#3ddc97");
        F(X, x - 4, y - 26, 10, 7, "#ff2bd6");
        F(X, x - 2, y - 24, 2, 2, "#ffd24a");
      });
    },
    fx(X, t) {
      for (let i = 0; i < 24; i++) {
        const u = (t * 0.25 + i / 24) % 1,
          x = (i * 41) % 320 + Math.round(Math.sin(t + i) * 4);
        X.globalAlpha = Math.sin(u * Math.PI);
        F(X, x, 186 - u * 120, 1, 1, ["#ff7ad8", "#ffd24a", "#9ae8ff", "#ffffff"][i % 4]);
      }
      X.globalAlpha = 1;
      [[24, 120], [282, 114], [48, 132], [302, 134]].forEach(([x, y], i) => glow(X, x, y, 14, "#9ae8ff", 0.12 + 0.08 * Math.sin(t * 2 + i)));
    },
  },
  maq: {
    n: "Sala de máquinas",
    bg(X) {
      e23V(X, 0, 120, "#1e1a2a", "#14101e");
      // canos
      [[0, 16, 320, 6], [0, 30, 120, 4], [210, 30, 110, 4]].forEach(([x, y, w, h]) => {
        F(X, x, y, w, h, "#5a5a6a");
        F(X, x, y, w, 1, "#8a8a9a");
      });
      for (let x = 20; x < 320; x += 50) F(X, x, 14, 4, 10, "#3a3a48");
      // reator
      F(X, 126, 20, 68, 96, "#3a3a4a");
      F(X, 130, 24, 60, 88, "#22202e");
      F(X, 140, 30, 40, 76, "#1a1030");
      // faixas de aviso
      for (let x = 0; x < 320; x += 12) {
        F(X, x, 112, 6, 6, "#ffd24a");
        F(X, x + 6, 112, 6, 6, "#1a1a1a");
      }
      // painéis
      [[20, 50], [240, 50]].forEach(([x, y]) => {
        F(X, x, y, 60, 50, "#2a2a3a");
        F(X, x + 4, y + 4, 52, 20, "#0e0e1a");
        for (let i = 0; i < 4; i++) F(X, x + 8 + i * 12, y + 32, 6, 10, "#4a4a5a");
      });
      F(X, 0, 118, 320, 74, "#24202e");
      for (let y = 122; y < 192; y += 6) for (let x = ((y / 6) % 2) * 6; x < 320; x += 12) F(X, x, y, 2, 2, "#2e2a3a");
    },
    fx(X, t) {
      const p = 0.5 + 0.5 * Math.sin(t * 4);
      for (let y = 32; y < 104; y++) F(X, 144, y, 32, 1, mixc("#ff2bd6", "#ffd24a", (Math.sin(y * 0.2 - t * 6) + 1) / 2));
      glow(X, 160, 68, 60, "#ff7ad8", 0.18 + 0.12 * p);
      [[20, 50], [240, 50]].forEach(([x, y], k) => {
        for (let i = 0; i < 26; i++) F(X, x + 6 + i * 2, y + 14 - Math.round(Math.abs(Math.sin(t * 3 + i * 0.6 + k)) * 8), 1, 1, "#3ddc97");
      });
      if (Math.sin(t * 2) > 0.3) glow(X, 300, 10, 14, "#ff2b3a", 0.5);
      for (let i = 0; i < 4; i++) {
        const u = (t * 0.8 + i / 4) % 1;
        X.globalAlpha = 0.4 * (1 - u);
        F(X, 100 + i * 2, 30 - u * 18, 3, 3, "#c8c8d8");
        X.globalAlpha = 1;
      }
    },
  },
};

// ---------- acessórios desenhados por cima do figurino (x, y = pés da queen) ----------
const E23OV = {
  chifres(X, e, c) {
    const x = Math.round(e.x),
      y = Math.round(e.y) - 63;
    F(X, x - 8, y + 6, 3, 5, c);
    F(X, x - 9, y + 3, 2, 4, c);
    F(X, x + 5, y + 6, 3, 5, c);
    F(X, x + 7, y + 3, 2, 4, c);
  },
  avental(X, e) {
    const x = Math.round(e.x),
      y = Math.round(e.y);
    F(X, x - 5, y - 33, 10, 14, "#ffffff");
    F(X, x - 5, y - 33, 10, 1, "#d0d0e0");
    F(X, x - 4, y - 23, 8, 1, "#e0e0ea");
  },
  chapeu(X, e, c) {
    const x = Math.round(e.x),
      y = Math.round(e.y) - 63;
    F(X, x - 11, y + 7, 22, 3, c);
    F(X, x - 7, y + 1, 14, 7, c);
    F(X, x - 7, y + 5, 14, 2, "#1a1a1a");
  },
  distintivo(X, e) {
    const x = Math.round(e.x),
      y = Math.round(e.y);
    F(X, x - 5, y - 33, 4, 4, "#ffd24a");
    F(X, x - 4, y - 32, 2, 2, "#c89a20");
  },
  lupa(X, e) {
    const x = Math.round(e.x) + (e.dir == 1 ? -12 : 9),
      y = Math.round(e.y) - 30;
    F(X, x, y, 6, 6, "#c8c8d8");
    F(X, x + 1, y + 1, 4, 4, "#9ae8ff");
    F(X, x + 2, y + 6, 2, 6, "#6a4a2a");
  },
  antenas(X, e, c, t) {
    const x = Math.round(e.x),
      y = Math.round(e.y) - 63,
      b = Math.round(Math.sin((t || 0) * 5));
    F(X, x - 6, y - 3, 1, 8, "#c0c0d8");
    F(X, x + 5, y - 3, 1, 8, "#c0c0d8");
    F(X, x - 8, y - 6 + b, 4, 4, c);
    F(X, x + 4, y - 6 - b, 4, 4, c);
  },
  painel(X, e, c, t) {
    const x = Math.round(e.x),
      y = Math.round(e.y);
    for (let i = 0; i < 3; i++) F(X, x - 4 + i * 3, y - 32, 2, 2, Math.sin((t || 0) * 4 + i * 2) > 0 ? c : "#2a2a3a");
  },
  insignia(X, e) {
    const x = Math.round(e.x),
      y = Math.round(e.y);
    F(X, x - 6, y - 33, 5, 3, "#ffd24a");
    F(X, x - 5, y - 35, 3, 2, "#ffd24a");
  },
  tubo(X, e, c, t) {
    const x = Math.round(e.x) + (e.dir == 1 ? -11 : 8),
      y = Math.round(e.y) - 32;
    F(X, x, y, 4, 10, "#e8f4ff");
    F(X, x, y + 4, 4, 6, c);
    if (Math.sin((t || 0) * 6) > 0.4) F(X, x + 1, y - 3, 2, 2, c);
  },
  jornal(X, e) {
    const x = Math.round(e.x) + (e.dir == 1 ? -13 : 7),
      y = Math.round(e.y) - 32;
    F(X, x, y, 7, 9, "#f4f0e8");
    for (let i = 0; i < 3; i++) F(X, x + 1, y + 2 + i * 2, 5, 1, "#5a5a5a");
  },
  espanador(X, e) {
    const x = Math.round(e.x) + (e.dir == 1 ? -12 : 9),
      y = Math.round(e.y) - 38;
    F(X, x + 1, y + 6, 2, 10, "#6a4a2a");
    F(X, x - 1, y, 6, 7, "#ff6ab0");
    F(X, x, y - 1, 4, 2, "#ffd24a");
  },
};

// ---------- as produções ----------
const E23P = {
  herdeiras: {
    t: "Herdeiras do Inferninho",
    ic: "🔥",
    gen: "Sátira de reality · comédia dramática",
    sin: "Quatro socialites infernais disputam a herança da Mansão Labareda enquanto segredos e traições vêm à tona.",
    cor: "#ff5a3a",
    big: 1, // sátira: o close aguenta cara grande
    roles: [
      {
        id: "mat", n: "Dona Brasília Labareda", ic: "👑", papel: "A matriarca autoritária", per: "Manda em tudo, até no fogo da lareira.", st: { atu: 0.5, pas: 0.5 },
        tons: { seca: 1, firme: 0.8, exag: 0.6, sus: 0.6, doce: 0.2, com: 0.3 },
        cos: { ft: 5, oc: 0, op: 1, ws: 12, wc: 17, ac: 1, nk: 2, er: 4, et: 1, lc: 4, cw: 2, sh: 1, gf: 0 }, ov: [["chifres", "#ff2b3a"]],
        bordao: "Nesta casa, quem acende o {fogo|forno|incenso|charuto} sou eu.",
        fala: "Ninguém sai desta sala até eu decidir quem merece o meu sobrenome.",
        punch: "Testamento? Querida, eu não vou morrer. Eu vou me mudar pra um andar mais quente.",
        mono: ["Construí esta casa tijolo por tijolo, brasa por brasa.", "E vocês, minhas herdeiras, só souberam gastar o que eu acendi.", "Pois saibam: o testamento vai pegar fogo, e eu vou assistir de camarote!"],
        fim: "Acabou a festa! O testamento é meu, a mansão é minha e o inferno também!",
      },
      {
        id: "her", n: "Cinzia Labareda", ic: "💸", papel: "A herdeira interesseira", per: "Sorri pra câmera e conta moedas ao mesmo tempo.", st: { pas: 0.5, hum: 0.5 },
        tons: { doce: 1, com: 0.8, exag: 0.7, seca: 0.4, sus: 0.3, firme: 0.2 },
        cos: { ft: 4, oc: 1, op: 5, ws: 15, wc: 0, gf: 4, ac: 2, er: 2, cw: 3, lc: 6, nk: 0, sh: 0 }, ov: [["chifres", "#ff6ab0"]],
        bordao: "Eu não sou interesseira, eu sou {herdeira|princesa|sortuda|esperta}, meu bem.",
        fala: "Mamãe, eu vim só pelo jantar… e pra ver se a senhora já assinou aquele papelzinho.",
        punch: "Eu? Com a mansão? Imagina. Eu quero só o cofre, a piscina e o cartão.",
        mono: ["Eu sei o que vocês pensam de mim: mimada, fútil, cara.", "Mas fui eu quem segurou a mão dela em cada festa, em cada escândalo.", "Então sim, eu quero essa herança. E vou sair daqui com ela no bolso!"],
        fim: "Se eu não ficar com a herança, ninguém fica! Me dá esse papel!",
      },
      {
        id: "ami", n: "Pérfida Fagulha", ic: "🐍", papel: "A melhor amiga falsa", per: "Abraça com uma mão e apunhala com a outra.", st: { atu: 0.6, hum: 0.4 },
        tons: { doce: 1, sus: 0.9, seca: 0.5, firme: 0.5, com: 0.4, exag: 0.3 },
        cos: { ft: 1, oc: 7, op: 8, ws: 11, wc: 10, ac: 3, nk: 3, gf: 2, cw: 1, lc: 7, er: 3, sh: 0 }, ov: [["chifres", "#b07aff"]],
        bordao: "Amiga é pra essas {horas|coisas|festas|fofocas}… principalmente as piores.",
        fala: "Querida, eu jamais contaria pra ninguém. Já contei pra todo mundo, mas jamais contaria.",
        punch: "A mansão? Ah, isso eu nem sei. Mas o testamento eu já li duas vezes.",
        mono: ["Durante vinte anos, eu fui a amiga perfeita desta família.", "Guardei cada segredo, cada mentira, cada caixa de joias.", "E hoje, queridas, eu vou abrir todas elas na frente das câmeras!"],
        fim: "Surpresa, queridas: o testamento novo está no MEU nome!",
      },
      {
        id: "emp", n: "Dalva Fuligem", ic: "🧹", papel: "A empregada que sabe de tudo", per: "Limpa a casa e suja a reputação de todo mundo.", st: { hum: 0.7, atu: 0.3 },
        tons: { com: 1, seca: 0.8, sus: 0.6, firme: 0.5, exag: 0.5, doce: 0.2 },
        cos: { ft: 0, oc: 9, op: 0, nl: 4, ws: 4, wc: 14, ac: 4, nk: 0, er: 1, gf: 1, cw: 0, lc: 0, sh: 0 }, ov: [["chifres", "#8a1c2a"], ["avental"], ["espanador"]],
        bordao: "Eu só limpo a {sujeira|bagunça|poeira|cozinha}. Quem faz são vocês.",
        fala: "A senhora chamou? Porque eu ouvi tudo da cozinha, da escada e do lustre.",
        punch: "Fica com quem pagar o meu salário atrasado. Desde 1723.",
        mono: ["Trezentos anos espanando esses retratos, e ninguém nunca me perguntou nada.", "Mas eu vi quem trocou o testamento, eu vi quem envenenou o bolo.", "E agora, patroas, a faxina vai ser na reputação de vocês!"],
        fim: "Podem brigar à vontade. A escritura está no bolso do meu avental.",
      },
    ],
    cenas: [
      { set: "sala", n: "Apresentação", b: [{ k: "apres" }, { k: "tom", dir: "A cena abre com pose de dona da casa: segura, sem pressa.", want: { firme: 1, seca: 0.9, sus: 0.6, doce: 0.4, exag: 0.3, com: 0.3 } }] },
      { set: "cozinha", n: "A herança", b: [{ k: "tempo", setup: "E aí, quem fica com a mansão quando o testamento for lido?" }, { k: "quim", sit: "{p} saiu do roteiro: enfiou o dedo na cobertura do bolo da herança, olhando pra você." }] },
      { set: "piscina", n: "A traição", b: [{ k: "expr", rev: "{p} revela: “Eu vi você e o advogado da família na piscina, às três da manhã!”", want: { choque: 1, raiva: 0.7, deboche: 0.6, magoa: 0.4, medo: 0.3, encanto: 0.1 } }, { k: "memo" }] },
      { set: "conf", n: "Confronto final", b: [{ k: "mono" }, { k: "tom", set: "sala", fim: 1, dir: "Última cena, todas na sala: é o clímax da temporada.", want: { exag: 1, seca: 0.7, com: 0.6, firme: 0.5, sus: 0.4, doce: 0.3 } }] },
    ],
  },
  delegacia: {
    t: "Delegacia 24 Cílios",
    ic: "🔍",
    gen: "Comédia policial",
    sin: "Roubaram a peruca mais cara da cidade. Uma detetive, uma delegada, uma suspeita e uma informante passam a noite tentando descobrir quem foi.",
    cor: "#6ab0ff",
    big: 0, // policial: no close, menos é mais
    roles: [
      {
        id: "det", n: "Detetive Cílios Noir", ic: "🕵️", papel: "A detetive durona", per: "Fala pouco, desconfia de tudo, nunca tira o chapéu.", st: { atu: 0.7, pas: 0.3 },
        tons: { seca: 1, firme: 0.9, sus: 0.7, com: 0.4, exag: 0.2, doce: 0.1 },
        cos: { ft: 8, oc: 13, op: 0, ws: 9, wc: 17, ac: 0, gf: 0, nk: 0, er: 0, et: 1, cw: 2, lc: 4, sh: 1 }, ov: [["chapeu", "#5a3a1a"], ["lupa"]],
        bordao: "Na minha delegacia, até o {rímel|batom|esmalte|perfume} tem álibi.",
        fala: "A peruca sumiu às dez. Às dez e um, alguém aqui ficou careca de mentira.",
        punch: "Tenho três: um grampo, um fio loiro e uma mentirosa nesta sala.",
        mono: ["Vinte anos nas ruas, e eu nunca vi um caso tão cabeludo.", "Cada uma aqui tinha um motivo, um álibi e um cílio fora do lugar.", "E a culpada… está olhando pra mim agora!"],
        fim: "Caso encerrado. Algemas, por favor. E alguém traz um laquê.",
      },
      {
        id: "sus", n: "Madame Pérola Negra", ic: "💎", papel: "A suspeita glamourosa", per: "Nunca responde uma pergunta sem retocar o batom.", st: { pas: 0.6, atu: 0.4 },
        tons: { sus: 1, doce: 0.9, exag: 0.6, seca: 0.5, com: 0.4, firme: 0.3 },
        cos: { ft: 1, oc: 9, op: 1, ws: 12, wc: 4, nk: 2, er: 4, gf: 2, ac: 11, cw: 1, lc: 3, sh: 0 }, ov: [],
        bordao: "Eu não roubo perucas, querida. Elas me {seguem|procuram|adoram|escolhem}.",
        fala: "Detetive, se eu quisesse aquela peruca, eu teria comprado a loja.",
        punch: "Pista? A única pista aqui é a passarela por onde eu vou sair.",
        mono: ["Vocês me olham e veem uma ladra de lantejoula.", "Mas aquela peruca era da minha mãe, roubada há trinta anos.", "Eu não roubei nada, querida. Eu só peguei de volta o que é meu!"],
        fim: "Pode me prender. Mas o ângulo da foto do fichamento quem escolhe sou eu.",
      },
      {
        id: "del", n: "Delegada Ruth Carimbo", ic: "☕", papel: "A delegada estressada", per: "Não dorme há três dias e já tomou onze cafés.", st: { hum: 0.6, atu: 0.4 },
        tons: { exag: 1, com: 0.9, seca: 0.6, firme: 0.5, sus: 0.2, doce: 0.2 },
        cos: { ft: 7, oc: 6, op: 7, ws: 4, wc: 18, gf: 3, nk: 0, er: 1, ac: 0, cw: 0, lc: 0, sh: 1 }, ov: [["distintivo"]],
        bordao: "Eu quero esse caso resolvido antes do meu {café|almoço|plantão|cochilo}!",
        fala: "Ninguém sai! Ninguém entra! Ninguém respira sem preencher o formulário!",
        punch: "Pista? Eu tenho onze cafés no sangue e uma vontade enorme de prender alguém.",
        mono: ["Trinta anos de carreira, quatro divórcios, nenhum fim de semana.", "E agora eu tenho que achar uma peruca no meio desta delegacia de loucas.", "Pois eu vou achar! Nem que eu tenha que revistar cada coque desta cidade!"],
        fim: "Todo mundo pra cela! Depois a gente descobre quem é a culpada!",
      },
      {
        id: "inf", n: "Zezé Fofoca", ic: "📰", papel: "A informante", per: "Sabe de tudo por um preço: um pastel e um refrigerante.", st: { hum: 0.8, pas: 0.2 },
        tons: { com: 1, exag: 0.8, doce: 0.6, sus: 0.5, seca: 0.3, firme: 0.2 },
        cos: { ft: 3, oc: 4, op: 2, ws: 14, wc: 3, ac: 12, gf: 1, er: 2, nk: 0, cw: 3, lc: 5, sh: 0 }, ov: [["jornal"]],
        bordao: "Eu não sei de nada… mas por um {pastel|sorvete|café|bolinho} eu lembro.",
        fala: "Eu vi tudo, delegada! Quer dizer, eu ouvi. Quer dizer, me contaram.",
        punch: "Tenho! Mas pista boa é igual pastel: tem que pagar antes.",
        mono: ["Todo mundo acha que eu sou só a fofoqueira do bairro.", "Mas foi a fofoqueira aqui que anotou a placa do carro da fuga.", "Então anota aí, delegada: a culpada mora no terceiro andar!"],
        fim: "Eu disse que tinha sido ela! Eu disse! Alguém anota que eu disse!",
      },
    ],
    cenas: [
      { set: "dp", n: "O crime", b: [{ k: "apres" }, { k: "tom", dir: "Comédia policial: a cena abre séria; a graça vem do contraste.", want: { seca: 1, firme: 0.8, sus: 0.6, com: 0.5, exag: 0.3, doce: 0.3 } }] },
      { set: "int", n: "O interrogatório", b: [{ k: "tempo", setup: "E então? Alguém nesta sala tem alguma pista?" }, { k: "expr", rev: "{p} joga uma foto na mesa: “Essa é você saindo da loja com uma caixa de chapéu!”", want: { deboche: 1, choque: 0.8, raiva: 0.6, medo: 0.5, magoa: 0.3, encanto: 0.2 } }, { k: "quim", sit: "{p} saiu do roteiro e começou a te interrogar com a lanterna na sua cara." }] },
      { set: "beco", n: "A perseguição", b: [{ k: "memo" }, { k: "mono" }, { k: "tom", fim: 1, dir: "Final de comédia: fecha no riso, mas sem virar pastelão.", want: { com: 1, seca: 0.7, doce: 0.5, exag: 0.5, firme: 0.4, sus: 0.3 } }] },
    ],
  },
  planeta: {
    t: "Planeta Purpurina",
    ic: "🚀",
    gen: "Ficção científica · aventura",
    sin: "A nave Lantejoula pousa num planeta feito de purpurina. O brilho dele está acabando, e alguém a bordo é a culpada.",
    cor: "#b07aff",
    big: 0,
    roles: [
      {
        id: "cap", n: "Capitã Estrela Vega", ic: "🌟", papel: "A capitã da nave", per: "Corajosa e dramática: faz discurso até para pedir café.", st: { atu: 0.6, pas: 0.4 },
        tons: { firme: 1, exag: 0.7, seca: 0.6, sus: 0.4, doce: 0.3, com: 0.3 },
        cos: { ft: 6, oc: 10, op: 8, sh: 1, ws: 13, wc: 8, ac: 2, er: 1, cw: 4, et: 2, ec: 11, nk: 0, gf: 0, lc: 6 }, ov: [["insignia"]],
        bordao: "Tripulação, preparar o {brilho|motor|escudo|glitter} para a velocidade da luz!",
        fala: "Estamos a mil anos-luz de casa, mas ninguém nesta nave vai perder o glamour.",
        punch: "Primeiro a gente cumprimenta. Depois elogia o look. Nessa ordem.",
        mono: ["Quando eu era cadete, me disseram que o espaço era frio e escuro.", "Mas eu vi estrelas nascerem, vi galáxias inteiras dançarem.", "E eu não vou deixar o brilho deste universo se apagar. Não no meu comando!"],
        fim: "Motores no máximo! Se for pra explodir, que seja em purpurina!",
      },
      {
        id: "ali", n: "Zyx'Lalá", ic: "👽", papel: "A alienígena", per: "Fala ao contrário quando fica nervosa e coleciona saltos humanos.", st: { hum: 0.5, pas: 0.5 },
        tons: { com: 1, exag: 0.9, doce: 0.7, sus: 0.5, firme: 0.3, seca: 0.2 },
        cos: { ft: 2, oc: 4, op: 1, ws: 17, wc: 12, et: 4, mk: 1, cw: 4, lc: 11, ec: 11, er: 0, nk: 0, gf: 0, ac: 0, sh: 1 }, ov: [["antenas", "#3ddc97"]],
        bordao: "No meu planeta, a gente diz: {brilha|voa|dança|canta} ou desaparece.",
        fala: "Terráqueas… vocês chamam isso de sapato? No meu planeta isso é arma.",
        punch: "Vocês SÃO as alienígenas aqui, querida. Eu moro neste planeta.",
        mono: ["Por mil luas, o meu povo brilhou em paz neste planeta.", "Até que vocês chegaram com os seus aspiradores de purpurina.", "Se o meu planeta apagar, eu juro: vocês apagam junto!"],
        fim: "!sadot arap ohlirb O… Quer dizer: o brilho é pra todas!",
      },
      {
        id: "and", n: "Unidade K-Lice", ic: "🤖", papel: "A androide", per: "Calcula tudo, não sente nada… ou quase nada.", st: { atu: 0.6, hum: 0.4 },
        tons: { seca: 1, firme: 0.8, com: 0.6, sus: 0.5, exag: 0.2, doce: 0.2 },
        cos: { ft: 6, oc: 11, op: 4, ws: 7, wc: 9, gf: 3, cw: 4, et: 2, ec: 5, nk: 3, er: 0, ac: 0, lc: 9, sh: 1 }, ov: [["painel", "#2fd4c4"]],
        bordao: "Erro {404|500|303|101}: emoção não encontrada.",
        fala: "Probabilidade de sobrevivência: doze por cento. Probabilidade de estarmos lindas: cem.",
        punch: "Protocolo: analisar o alienígena. Se for fofo, adotar.",
        mono: ["Meus circuitos foram feitos para obedecer, calcular, pilotar.", "Mas desde que vi este planeta, alguma coisa aqui dentro pisca diferente.", "Se isso é sentir… então eu escolho sentir. Desligar não é mais uma opção!"],
        fim: "Reiniciando sistema… Nova versão: diva. Atualização concluída.",
      },
      {
        id: "cie", n: "Dra. Neutrina Faísca", ic: "🧪", papel: "A cientista maluca", per: "Explodiu três laboratórios e quer explodir o quarto.", st: { hum: 0.6, atu: 0.4 },
        tons: { exag: 1, com: 0.9, sus: 0.6, doce: 0.4, seca: 0.4, firme: 0.3 },
        cos: { ft: 8, oc: 10, op: 0, ws: 15, wc: 18, gf: 1, ac: 0, cw: 0, et: 3, ec: 10, nk: 0, er: 0, lc: 1, sh: 0 }, ov: [["tubo", "#3ddc97"]],
        bordao: "Não é explosão, é {experimento|inovação|ciência|descoberta}!",
        fala: "Calma, calma! Se a nave explodir, pelo menos vai ser científico!",
        punch: "A gente pega uma amostra! Do cabelo, de preferência. Pra ciência.",
        mono: ["Todo mundo riu quando eu disse que purpurina podia mover uma nave.", "Riram quando eu misturei estrela cadente com laquê.", "Pois agora quem ri sou eu: o motor funciona, e funciona com BRILHO!"],
        fim: "Eu avisei! Eu avisei que ia funcionar! Mais ou menos! Funcionou!",
      },
    ],
    cenas: [
      { set: "ponte", n: "A decolagem", b: [{ k: "apres" }, { k: "tom", dir: "Ficção científica com cara de épico: a cena pede grandeza, mas com verdade.", want: { firme: 1, exag: 0.6, seca: 0.6, sus: 0.4, com: 0.3, doce: 0.3 } }] },
      { set: "sup", n: "O planeta", b: [{ k: "tempo", setup: "E se a gente encontrar uma alienígena aqui fora?" }, { k: "expr", rev: "{p} aponta pro chão: “O brilho do planeta está apagando… e o rastro leva até a nossa nave!”", want: { choque: 1, medo: 0.8, magoa: 0.5, raiva: 0.4, deboche: 0.2, encanto: 0.2 } }, { k: "quim", sit: "{p} tropeçou num cristal e caiu no seu colo, no meio da tomada." }] },
      { set: "maq", n: "O núcleo", b: [{ k: "memo" }, { k: "mono" }, { k: "tom", fim: 1, dir: "Clímax de aventura: o reator vai explodir. Urgência total.", want: { exag: 1, firme: 0.8, com: 0.5, seca: 0.4, sus: 0.2, doce: 0.1 } }] },
    ],
  },
};
const E23MEM = { K: "dsb_est23" }; // última produção gravada (não repetir em seguida)

// nome curto da personagem (sem título): "Dona Brasília Labareda" → "Brasília"
const e23Curto = (r) => r.n.split(" ").find((w) => !/^(Dona|Detetive|Madame|Delegada|Capitã|Dra\.|Unidade)$/.test(w)) || r.n;
function e23Parse(s) {
  const m = s.match(/\{([^}]+)\}/),
    w = m[1].split("|");
  return { a: s.slice(0, m.index), b: s.slice(m.index + m[0].length), ok: w[0], ds: w.slice(1) };
}

function gFilme23(o, cb) {
  o = o || {};
  const AS = !!((S && S.as) || (typeof ASM != "undefined" && ASM)),
    mini = !o.maxi;
  let pk = o.v && E23P[o.v] ? o.v : null;
  if (!pk) {
    let ult = null;
    try {
      ult = localStorage.getItem(E23MEM.K);
    } catch (e) {}
    pk = P(Object.keys(E23P).filter((k) => k != ult));
  }
  try {
    localStorage.setItem(E23MEM.K, pk);
  } catch (e) {}
  const PR = E23P[pk],
    cenas = (mini ? PR.cenas.slice(0, 2) : PR.cenas).map((c) => Object.assign({}, c, { b: c.b.slice() }));
  // All Stars: o take 2 (versatilidade) entra logo depois da primeira fala interpretada
  if (AS && !mini) cenas[0].b.push({ k: "take2" });
  const outras = h7Sh(S.qs.filter((i) => i != S.me)),
    g = { tt: -3, title: "", ph: "pre", sel: -1, fb: "", fbt: 0, ci: -1, bi: -1, R: [], err: [] };
  let el = null,
    pap = null,
    me = null,
    cast = [],
    vez = 0;
  const statF = (k) => h7St(k);
  const fbk = (t, c) => {
    const f = el && el.querySelector(".h7-fb");
    if (f) {
      f.textContent = t;
      f.style.color = c;
      f.classList.remove("pop");
      void f.offsetWidth;
      f.classList.add("pop");
    }
  };
  const look = (i, r) => Object.assign({}, i == S.me && S.lk ? S.lk : {}, r.cos);
  const spr = (r) => {
    try {
      return sprC(Q[S.me], 0, 0, look(S.me, r)).toDataURL();
    } catch (e) {
      return "";
    }
  };
  // ---------- o filme no canvas ----------
  const LB = { a: 0, alvo: 0, fade: 0, fadeT: 0 };
  const parceira = () => {
    const L = cast.filter((c) => c.i != S.me);
    return L[vez++ % L.length];
  };
  const pos = (c, x, y, dir) => Object.assign(c.e, { x, y, dir, pose: 0, sfr: 0 });
  const marca = (focoNpc) => {
    // marcação: você e a colega da vez na frente; as outras ao fundo
    const L = cast.filter((c) => c.i != S.me),
      f = focoNpc || L[0];
    cast.forEach((c) => (c.e.hid = 0));
    if (g.set == "conf") {
      // confessionário: só você, sentada na poltrona
      L.forEach((c) => (c.e.hid = 1));
      pos(cast.find((c) => c.i == S.me), 203, 132, 0);
      return;
    }
    pos(cast.find((c) => c.i == S.me), 196, 150, 1);
    pos(f, 128, 150, 2);
    L.filter((c) => c != f).forEach((c, k) => pos(c, k ? 270 : 52, 134, k ? 1 : 2));
  };
  const abrir = (set) => {
    const SE = E23SET[set];
    g.set = set;
    world({
      kind: "game",
      cine: 1,
      ttl: PR.t.toUpperCase(),
      bg: (X) => SE.bg(X),
      fx: (X, t) => SE.fx && SE.fx(X, t),
      top: (X, t, W) => {
        cast.forEach((c) => (c.r.ov || []).forEach(([k, cor]) => E23OV[k] && !c.e.hid && E23OV[k](X, c.e, cor, t)));
        if (SE.fr) SE.fr(X);
        if (g.spot) {
          // momento de destaque: o resto do set escurece
          const x = Math.round(me.x),
            y = Math.round(me.y);
          X.globalAlpha = 0.62;
          F(X, 0, 0, x - 26, 192, "#05010a");
          F(X, x + 26, 0, 320 - x - 26, 192, "#05010a");
          F(X, x - 26, 0, 52, y - 76, "#05010a");
          X.globalAlpha = 1;
          glow(X, x, y - 30, 40, "#fff4d0", 0.22);
        }
      },
      ents: cast.map((c) => c.e),
      hint: "",
      onKey,
      tick,
      ui: (X) => {
        gOver(X, g);
        // tarja de cinema e escurecimento das passagens de cena
        const v = gVis();
        LB.a += (LB.alvo - LB.a) * 0.12;
        const h = Math.round((v.b - v.t) * 0.08 * LB.a);
        if (h > 0) {
          X.fillStyle = "#000";
          X.fillRect(0, v.t, v.cw, h);
          X.fillRect(0, v.b - h, v.cw, h);
        }
        if (LB.fade > 0.01) {
          X.globalAlpha = Math.min(1, LB.fade);
          X.fillStyle = "#000";
          X.fillRect(0, v.t, v.cw, v.b - v.t);
          X.globalAlpha = 1;
        }
      },
    });
    WD.g = g;
  };
  const cam = (k, e, dy) => typeof camHold == "function" && camHold(k, e ? e.x : 160, e ? e.y - (dy == null ? 34 : dy) : 100, k == "wide" ? 1 : 0.8);
  const camPar = (a, b) => typeof camHold == "function" && camHold("medium", (a.x + b.x) / 2, Math.min(a.y, b.y) - 34, 0.8);
  const camSolta = () => {
    if (typeof CAM == "undefined") return;
    CAM.lock = null;
    CAM.pri = 0;
    CAM.hold = 0;
    typeof camShot == "function" && camShot("wide", null, null, 0, 9);
  };
  // ---------- telas ----------
  const cartaz = () => {
    g.ph = "cartaz";
    LB.alvo = 1;
    el = h7Root(g, "build a23");
    el.innerHTML = `<div class="h7-box a23-cz" style="--a23:${PR.cor}"><small>${AS ? "🌟 Produção All Stars · " : ""}Estúdio Lantejoula apresenta</small>
<h2>${PR.ic} ${h7Esc(PR.t)}</h2><p class=a23-gen>${h7Esc(PR.gen)}</p><p class=a23-sin>${h7Esc(PR.sin)}</p>
<ol class=a23-cn>${cenas.map((c, i) => `<li><b>${i + 1}</b>${h7Esc(c.n)}<small>${h7Esc(E23SET[c.set].n)}</small></li>`).join("")}</ol>
<button type=button class="btn a23-go">🎬 Escolher o papel</button></div>`;
    el.querySelector(".a23-go").onclick = (ev) => (ev.stopPropagation(), elenco());
  };
  const elenco = () => {
    g.ph = "elenco";
    g.sel = -1;
    el = h7Root(g, "build a23");
    const card = (r, i) =>
      `<button type=button class="h7-c a23-pp${i == g.sel ? " on" : ""}" data-i=${i}><img src="${spr(r)}" alt=""><span class=h7-cn>${r.ic} ${h7Esc(r.n)}</span><small>${h7Esc(r.papel)}</small><em>${h7Esc(r.per)}</em><i>pede ${Object.keys(r.st).map((k) => (E23ST[k] || ["", k])[0] + " " + (E23ST[k] || ["", k])[1]).join(" · ")}</i></button>`;
    el.innerHTML = `<div class="h7-box a23-el" style="--a23:${PR.cor}"><header class=h7-h><div class=h7-t><small>${PR.ic} ${h7Esc(PR.t)} · elenco</small><b>Quem você vai interpretar?</b></div></header>
<div class="h7-rack a23-r">${PR.roles.map(card).join("")}</div>
<div class=a23-ft><span>As outras personagens ficam com as colegas.</span><button type=button class="btn a23-ok" ${g.sel < 0 ? "disabled" : ""}>✔ Confirmar</button></div></div>`;
    el.querySelectorAll(".a23-pp").forEach((b) => (b.onclick = (ev) => (ev.stopPropagation(), (g.sel = +b.dataset.i), h7Sel(el, g.sel), (el.querySelector(".a23-ok").disabled = false))));
    el.querySelector(".a23-ok").onclick = (ev) => (ev.stopPropagation(), g.sel >= 0 && escalar());
  };
  const escalar = () => {
    pap = PR.roles[g.sel];
    // com poucas queens na competição (reta final), o elenco fica do tamanho de quem sobrou
    const resto = PR.roles.filter((r) => r != pap).slice(0, Math.max(1, outras.length));
    cast = [{ i: S.me, r: pap }].concat(resto.map((r, k) => ({ i: outras[k % Math.max(1, outras.length)], r })));
    cast.forEach((c) => {
      c.e = qE(c.i, { x: 160, y: 150, fixed: 1, tag: 1, o2: look(c.i, c.r), name: c.i == S.me ? "Você" : h7First(c.i) });
    });
    me = cast[0].e;
    me.emo = () => g.emo || "";
    // adaptação ao papel: os talentos que o papel pede
    g.adapt = Object.keys(pap.st).reduce((s, k) => s + pap.st[k] * statF(k), 0) / Object.values(pap.st).reduce((a, b) => a + b, 0);
    // química: relação média com as colegas de cena
    const rels = cast.filter((c) => c.i != S.me).map((c) => (S.rel && S.rel[c.i] != null ? S.rel[c.i] : 400));
    g.chem = h7Cl((rels.reduce((a, b) => a + b, 0) / rels.length - 200) / 500, 0, 1);
    typeof snd == "function" && snd("hit");
    if (mini) return proxCena();
    bordao();
  };
  const bordao = () => {
    g.ph = "bordao";
    const x = e23Parse(pap.bordao);
    el = h7Root(g, "build a23");
    el.innerHTML = `<div class="h7-box a23-bd" style="--a23:${PR.cor}"><header class=h7-h><div class=h7-t><small>${pap.ic} ${h7Esc(pap.n)} · leitura</small><b>O bordão da sua personagem</b></div></header>
<p class=a23-big>“${h7Esc(x.a)}<b class=a22-k>${h7Esc(x.ok)}</b>${h7Esc(x.b)}”</p><p class=a23-dica>Decore. Ele volta no meio da gravação, sem colinha.</p>
<div class=a23-ft><span>${h7Esc(pap.per)}</span><button type=button class="btn a23-go">🎬 Gravar</button></div></div>`;
    el.querySelector(".a23-go").onclick = (ev) => (ev.stopPropagation(), proxCena());
  };
  // ---------- cenas ----------
  const proxCena = () => {
    g.ci++;
    g.bi = -1;
    if (g.ci >= cenas.length) return creditos();
    const c = cenas[g.ci];
    g.ph = "claq";
    g.pt = 1.9;
    if (typeof BUB != "undefined") for (const k in BUB) delete BUB[k];
    LB.fade = 1;
    abrir(c.set);
    marca();
    el = h7Root(g, "live a23 claq");
    el.innerHTML = `<div class=a23-claq style="--a23:${PR.cor}"><i></i><small>CENA ${g.ci + 1}${mini ? "" : " de " + cenas.length}</small><b>${h7Esc(c.n)}</b><span>${h7Esc(E23SET[c.set].n)}</span></div>`;
    el.onclick = () => g.ph == "claq" && (g.pt = 0);
    cam("wide");
    typeof snd == "function" && snd("tick");
  };
  const proxBeat = () => {
    g.spot = 0;
    g.emo = "";
    me.pose = 0;
    const c = cenas[g.ci];
    g.bi++;
    if (g.bi >= c.b.length) return proxCena();
    const b = c.b[g.bi];
    if (b.set && b.set != g.set) {
      abrir(b.set);
      marca();
      cam("wide");
    }
    g.b = b;
    ({ apres, tom: tomAbre, take2: tomAbre, tempo: tempoAbre, expr: exprAbre, quim: quimAbre, memo: memoAbre, mono: monoAbre })[b.k]();
  };
  const corta = (t, c, s, chave, nota) => {
    if (nota != null) g.R.push({ k: chave, s: Math.round(h7Cl(nota, 0, 100)) });
    fbk(t, c);
    typeof snd == "function" && snd(s);
    g.ph = "corta";
    g.pt = 1.6;
  };
  // apresentação: close em cada uma com legenda
  const apres = () => {
    g.ph = "apres";
    g.ai = -1;
    proxApres();
  };
  const proxApres = () => {
    g.ai++;
    if (g.ai >= cast.length) {
      cam("wide");
      return proxBeat();
    }
    const c = cast[g.ai];
    c.e.pose = 3;
    cam("close", c.e);
    g.pt = 1.5;
    el = h7Root(g, "live a23 lt");
    el.innerHTML = `<div class=a23-lt style="--a23:${PR.cor}"><b>${c.r.ic} ${h7Esc(c.r.n)}</b><span>${h7Esc(c.r.papel)} · ${c.i == S.me ? "você" : h7Esc(h7First(c.i))}</span><small>${h7Esc(c.r.per)}</small></div>`;
    el.onclick = () => (g.pt = 0);
  };
  const opcoes = (L, cls) => `<div class="h7-hk ${cls}">${L.map((x, i) => `<button type=button class="h7-c${x.sm ? " sm" : ""}" data-i=${i}>${x.ic ? `<b class=h7-ic>${x.ic}</b>` : ""}<span class=h7-cn>${h7Esc(x.n)}</span></button>`).join("")}</div>`;
  const tela = (topo, ops, cls, tempo) => {
    el = h7Root(g, "live a23");
    el.innerHTML = `<div class=h7-live><div class=h7-say>${topo}</div>${ops || ""}${tempo ? "<div class=h7-time><i></i></div>" : ""}<div class=h7-fb></div><div class=h7-sc>${cenas.map((_, i) => `<i class="${i < g.ci ? "d" : i == g.ci ? "n" : ""}"></i>`).join("")}</div></div>`;
    el.querySelectorAll(".h7-hk .h7-c").forEach((bt) => (bt.onclick = (ev) => (ev.stopPropagation(), escolhe(+bt.dataset.i))));
  };
  const relogio = (s) => {
    g.td0 = g.td = s * (AS ? 0.8 : 1) * (1 + 0.2 * h7Sk(PR.big ? "hum" : "atu"));
  };
  const escolhe = (i) => {
    if (g.ph == "tom" || g.ph == "take2") tomPick(i);
    else if (g.ph == "expr") exprPick(i);
    else if (g.ph == "exprT") exprTam(i);
    else if (g.ph == "quim") quimPick(i);
    else if (g.ph == "memo") memoPick(i);
    else if (g.ph == "mono") monoPick(i);
  };
  // TOM: interpretar a fala
  const tomAbre = () => {
    const b = g.b,
      t2 = b.k == "take2";
    g.ph = t2 ? "take2" : "tom";
    cam("medium", me);
    const want = t2 ? {} : b.want,
      melhor = Object.keys(E23T).sort((a, c) => (pap.tons[c] || 0) + (want[c] || 0) - (pap.tons[a] || 0) - (want[a] || 0)),
      L = h7Sh([melhor[0], melhor[melhor.length - 1], P(melhor.slice(1, -1))].filter((x, i, A) => A.indexOf(x) == i));
    while (L.length < 3) L.push(melhor.find((x) => !L.includes(x)));
    g.ops = L;
    const fala = t2 ? g.tom1 && g.tom1.fala : b.fim ? pap.fim : pap.fala;
    tela(`<p class=hk><b>🎬</b>${t2 ? "Take 2! A diretora quer a mesma fala com outra intenção." : "Direção: " + h7Esc(b.dir)}</p><p class=a23-fala><b>${pap.ic}</b>“${h7Esc(fala)}”</p>`, opcoes(L.map((k) => ({ ic: E23T[k].ic, n: E23T[k].n, sm: 1 })), "a23-op3"), "", 1);
    g.fala = fala;
    relogio(12);
  };
  const tomPick = (i) => {
    const b = g.b,
      t2 = g.ph == "take2";
    const k = i == null ? null : g.ops[i];
    if (!k) {
      g.err.push("travou na fala");
      return corta("🫥 Travou na fala…", "#ff9f43", "miss", t2 ? "versa" : "interp", 15);
    }
    let nota;
    if (t2) {
      const dif = g.tom1 && k != g.tom1.k;
      nota = (dif ? 55 : 15) + 45 * (pap.tons[k] || 0.2) + (statF("atu") - 50) * 0.3;
      if (!dif) g.err.push("repetiu a mesma intenção no take 2");
    } else {
      const fit = 0.55 * (pap.tons[k] || 0.2) + 0.45 * (b.want[k] || 0.2);
      nota = 100 * fit + (statF(PR.big ? "hum" : "atu") - 50) * 0.35;
      if (k == "exag" && (b.want.exag || 0) < 0.5) {
        nota -= 18;
        g.err.push("exagerou onde a cena pedia contenção");
      }
      if (!g.tom1) g.tom1 = { k, fala: g.fala };
    }
    g.emo = E23T[k].ic;
    me.pose = nota >= 70 ? 3 : 4;
    say(S.me, E23T[k].ic, 1);
    const ok = nota >= 72;
    if (ok && typeof confetti == "function" && WD) confetti(WD, 14, me.x - 24, me.x + 24, 60);
    corta(ok ? P(["🎬 Corta! Que entrega!", "✨ A fala ganhou vida!", "🎬 Perfeita!"]) : nota >= 50 ? "Boa, mas dava pra mais" : k == "exag" ? "🎭 Canastrona!" : "A intenção não casou com a cena", ok ? "#ffd24a" : nota >= 50 ? "#ffd24a" : "#ff5a6b", ok ? "win" : nota >= 50 ? "hit" : "miss", t2 ? "versa" : "interp", nota);
  };
  // TEMPO: timing cômico
  const tempoAbre = () => {
    const pc = parceira();
    marca(pc);
    camPar(me, pc.e);
    g.ph = "tempo";
    g.pc = pc;
    const pal = g.b.setup.split(" ");
    g.tw = { pal, t: 0, dur: pal.length * 0.22, w: 0.42 + 0.22 * h7Sk("hum") + (AS ? -0.08 : 0), ok: null };
    tela(`<p><b>🎬</b><span class=who>${h7Esc(e23Curto(pc.r))}:</span> <span class=a23-tw></span></p><p class=a23-fala><b>${pap.ic}</b>“${h7Esc(pap.punch)}”</p>`, `<div class=a23-beat><i></i><s></s><u>✦</u></div><p class=a23-hint>Responda no respiro ✦: <kbd>E</kbd> ou clique</p>`);
    const bt = el.querySelector(".a23-beat");
    bt.onclick = (ev) => (ev.stopPropagation(), tempoBate());
    el.querySelector(".a23-hint").onclick = (ev) => (ev.stopPropagation(), tempoBate());
  };
  const tempoTick = (dt) => {
    const z = g.tw;
    z.t += dt;
    const n = Math.min(z.pal.length, Math.floor(z.t / 0.22) + 1),
      tw = el.querySelector(".a23-tw");
    if (tw && tw.dataset.n != n) {
      tw.dataset.n = n;
      tw.textContent = "“" + z.pal.slice(0, n).join(" ") + (n >= z.pal.length ? "”" : "");
      g.pc.e.pose = n < z.pal.length && n % 2 ? 4 : 0;
    }
    const T = z.dur + 0.15 + z.w + 0.9,
      bar = el.querySelector(".a23-beat");
    if (bar) {
      bar.querySelector("i").style.width = Math.min(100, (100 * z.t) / T) + "%";
      const s = bar.querySelector("s");
      s.style.left = (100 * (z.dur + 0.15)) / T + "%";
      s.style.width = (100 * z.w) / T + "%";
      bar.querySelector("u").style.left = (100 * (z.dur + 0.15 + z.w / 2)) / T + "%";
    }
    if (z.t > T) tempoBate(1);
  };
  const tempoBate = (auto) => {
    if (g.ph != "tempo") return;
    const z = g.tw,
      a = z.dur + 0.15,
      b = a + z.w;
    let nota, t, c;
    if (auto) (nota = 25), (t = "⌛ Perdeu o tempo da piada"), (c = "#ff9f43"), g.err.push("perdeu o tempo da piada");
    else if (z.t < a) (nota = h7Cl(20 + 40 * (z.t / a), 10, 55)), (t = "💥 Atropelou a fala dela!"), (c = "#ff5a6b"), g.err.push("atropelou a fala da colega");
    else if (z.t <= b) {
      const d = Math.abs(z.t - (a + b) / 2) / (z.w / 2);
      (nota = d < 0.5 ? 100 : 84), (t = d < 0.5 ? "😂 No tempo exato!" : "😄 Boa resposta"), (c = "#3ddc97");
    } else (nota = h7Cl(70 - (z.t - b) * 60, 20, 65)), (t = "😬 Demorou um pouco"), (c = "#ff9f43");
    nota += (statF("hum") - 50) * 0.2;
    me.pose = nota >= 80 ? 3 : 4;
    g.emo = nota >= 80 ? "😂" : "😅";
    say(S.me, "💬", 1);
    if (nota >= 80) {
      g.pc.e.pose = 3;
      typeof confetti == "function" && WD && confetti(WD, 12, me.x - 20, me.x + 20, 60);
    }
    corta(t, c, nota >= 80 ? "win" : "miss", "tempo", nota);
  };
  // EXPRESSÃO em close
  const exprAbre = () => {
    const pc = parceira();
    marca(pc);
    g.pc = pc;
    g.ph = "expr";
    cam("close", me);
    const w = g.b.want,
      ks = Object.keys(E23F).sort((a, b) => w[b] - w[a]),
      L = h7Sh([ks[0], ks[1], ks[3], ks[5]]);
    g.ops = L;
    pc.e.pose = 4;
    tela(`<p class=hk><b>🎥</b>Close em você.</p><p>${h7Esc(g.b.rev.replace("{p}", e23Curto(pc.r)))}</p>`, opcoes(L.map((k) => ({ ic: E23F[k].ic, n: E23F[k].n, sm: 1 })), "a23-op4"), "", 1);
    relogio(10);
  };
  const exprPick = (i) => {
    if (i == null) {
      g.err.push("ficou sem expressão no close");
      return corta("🫥 Cara de paisagem no close", "#ff9f43", "miss", "expr", 15);
    }
    g.cara = g.ops[i];
    g.emo = E23F[g.cara].ic;
    g.ph = "exprT";
    g.ops = ["sutil", "grande"];
    tela(`<p class=hk><b>🎥</b>${E23F[g.cara].ic} ${E23F[g.cara].n}: em que tamanho?</p>`, opcoes([{ ic: "🤏", n: "Sutil, só no olhar", sm: 1 }, { ic: "🙌", n: "Grande, com o corpo todo", sm: 1 }], "a23-op2"), "", 1);
    relogio(6);
  };
  const exprTam = (i) => {
    const w = g.b.want[g.cara] || 0.1,
      tam = i == null ? "sutil" : g.ops[i],
      certo = PR.big ? "grande" : "sutil",
      ex = (statF("atu") + statF("pas")) / 2;
    let nota = 100 * w * (tam == certo ? 1 : 0.65) + (ex - 50) * 0.3;
    if (tam != certo) g.err.push(tam == "grande" ? "exagerou na expressão do close" : "expressão pequena demais para a sátira");
    if (w < 0.45) g.err.push("expressão fora do momento");
    me.pose = tam == "grande" ? 3 : 4;
    if (tam == "grande") me.sfr = P([31, 33, 34]);
    const ok = nota >= 72;
    corta(ok ? "🎥 Que close! A câmera ama você" : tam != certo ? (tam == "grande" ? "😵 Exagerou no close" : "😐 Faltou tamanho") : "Expressão sem força", ok ? "#ffd24a" : "#ff9f43", ok ? "win" : "miss", "expr", nota);
  };
  // QUÍMICA
  const QOP = [
    { id: "dar", ic: "🤝", n: "Dar o momento pra ela" },
    { id: "jogo", ic: "🎾", n: "Entrar no jogo dela" },
    { id: "roubar", ic: "⭐", n: "Roubar a cena" },
    { id: "texto", ic: "📜", n: "Voltar pro texto" },
  ];
  const quimAbre = () => {
    const pc = parceira();
    marca(pc);
    g.pc = pc;
    g.ph = "quim";
    camPar(me, pc.e);
    pc.e.pose = 3;
    g.ops = h7Sh(QOP);
    tela(`<p class=hk><b>🎬</b>${h7Esc(g.b.sit.replace("{p}", e23Curto(pc.r)))}</p>`, opcoes(g.ops.map((x) => ({ ic: x.ic, n: x.n })), "a23-op4"), "", 1);
    relogio(12);
  };
  const quimPick = (i) => {
    const x = i == null ? QOP[3] : g.ops[i],
      ch = g.chem,
      ca = statF("pas");
    let nota,
      rel = 0;
    if (x.id == "dar") (nota = 55 + ch * 30 + R(-5, 5)), (rel = 6);
    else if (x.id == "jogo") nota = 28 + ch * 70 + (statF("hum") - 50) * 0.2 + R(-6, 6);
    else if (x.id == "roubar") {
      nota = 32 + (ca - 50) * 0.9 + R(-10, 10);
      rel = -10;
      if (nota < 55) g.err.push("roubou a cena e não segurou");
    } else nota = 56;
    if (x.id == "jogo" && nota < 50) g.err.push("faltou química com " + h7First(g.pc.i));
    if (rel && S.rel && S.rel[g.pc.i] != null && g.pc.i != S.me) S.rel[g.pc.i] = h7Cl(S.rel[g.pc.i] + rel, 0, 1000);
    g.emo = x.ic;
    me.pose = nota >= 70 ? 3 : 4;
    g.pc.e.pose = rel < 0 ? 0 : 3;
    say(g.pc.i, rel < 0 ? "😒" : nota >= 70 ? "😍" : "🙂", 1);
    const ok = nota >= 70;
    corta(ok ? (x.id == "roubar" ? "⭐ Roubou a cena… e brilhou!" : "💞 Química de verdade!") : x.id == "roubar" ? "😒 Atropelou a colega" : x.id == "texto" ? "📜 Seguiu o texto. Seguro." : "A cena esfriou", ok ? "#3ddc97" : x.id == "texto" ? "#ffd24a" : "#ff9f43", ok ? "win" : "hit", "quim", nota);
  };
  // MEMÓRIA: o bordão
  const memoAbre = () => {
    g.ph = "memo";
    cam("medium", me);
    const x = e23Parse(pap.bordao);
    g.ops = h7Sh([x.ok].concat(x.ds));
    g.memo = x;
    tela(`<p class=hk><b>🎬</b>A deixa do seu bordão chegou!</p><p class=a23-fala><b>${pap.ic}</b>“${h7Esc(x.a)}<b class="a22-w cur">____</b>${h7Esc(x.b)}”</p>`, opcoes(g.ops.map((w) => ({ n: w, sm: 1 })), "a23-op4"), "", 1);
    relogio(7);
  };
  const memoPick = (i) => {
    const w = i == null ? null : g.ops[i],
      ok = w == g.memo.ok,
      vel = h7Cl(g.td / g.td0, 0, 1);
    const nota = ok ? 65 + 35 * vel : w ? 15 : 0;
    if (!ok) g.err.push(w ? "trocou o bordão" : "esqueceu o bordão");
    g.emo = ok ? "💋" : "😳";
    me.pose = ok ? 3 : 0;
    say(S.me, ok ? `“…${g.memo.ok}…”` : "😳", 1);
    corta(ok ? "✨ Bordão na ponta da língua!" : w ? "😬 Trocou o bordão!" : "🫥 Deu branco!", ok ? "#3ddc97" : "#ff5a6b", ok ? "win" : "miss", "memo", nota);
  };
  // MONÓLOGO: momento de destaque
  const monoAbre = () => {
    g.ph = "mono";
    g.spot = 1;
    cam("close", me);
    g.monoO = h7Sh([0, 1, 2]);
    g.monoE = [];
    monoTela();
    relogio(22);
  };
  const monoTela = () => {
    const ops = g.monoO.map((k) => ({ n: pap.mono[k], usado: g.monoE.includes(k) }));
    tela(
      `<p class=hk><b>🔦</b>Seu momento de destaque. Monte o monólogo na ordem em que você diria.</p><ol class=a23-mo>${g.monoE.map((k) => `<li>${h7Esc(pap.mono[k])}</li>`).join("") || "<li class=v>…</li>"}</ol>`,
      `<div class="h7-hk a23-mono">${ops.map((x, i) => `<button type=button class="h7-c" data-i=${i} ${x.usado ? "disabled" : ""}><span class=h7-cn>${h7Esc(x.n)}</span></button>`).join("")}</div>`,
      "",
      1
    );
  };
  const monoPick = (i) => {
    if (i == null) {
      // o tempo acabou: o que faltou entra na ordem em que estava
      g.monoO.forEach((k) => !g.monoE.includes(k) && g.monoE.push(k));
    } else {
      const k = g.monoO[i];
      if (g.monoE.includes(k)) return;
      g.monoE.push(k);
      typeof snd == "function" && snd("tick");
      if (g.monoE.length < 3) return monoTela();
    }
    const E = g.monoE,
      inv = (E[0] > E[1]) + (E[0] > E[2]) + (E[1] > E[2]),
      nota = [100, 62, 40, 22][inv] + (statF("atu") - 50) * 0.35 - (i == null ? 30 : 0);
    if (i == null) g.err.push("travou no monólogo");
    if (inv >= 2) g.err.push("o monólogo perdeu o arco");
    g.emo = inv ? "😮" : "🔥";
    me.pose = 3;
    me.sfr = inv ? 0 : 33;
    say(S.me, inv ? "…" : "🔥", 1);
    if (!inv && typeof confetti == "function" && WD) confetti(WD, 26, me.x - 30, me.x + 30, 60);
    const ok = nota >= 72;
    corta(ok ? "🔥 O set inteiro aplaudiu!" : inv == 1 ? "Quase: a virada veio fora de hora" : "O monólogo ficou sem rumo", ok ? "#ffd24a" : "#ff9f43", ok ? "win" : "miss", "dest", nota);
  };
  // ---------- créditos e nota ----------
  const creditos = () => {
    g.spot = 0;
    camSolta();
    LB.alvo = 0;
    const med = (k) => {
      const L = g.R.filter((x) => x.k == k);
      return L.length ? L.reduce((a, x) => a + x.s, 0) / L.length : null;
    };
    const interp = med("interp"),
      versa = med("versa"),
      N = {
        interp: versa != null ? (interp * 2 + versa) / 3 : interp,
        tempo: med("tempo"),
        expr: med("expr"),
        quim: med("quim"),
        memo: med("memo"),
        dest: med("dest"),
        adapt: g.adapt,
      };
    Object.keys(N).forEach((k) => N[k] == null && delete N[k]);
    const PW = { interp: 0.2, tempo: 0.15, expr: 0.15, quim: 0.12, memo: 0.13, dest: 0.15, adapt: 0.1 };
    let sw = 0,
      sp = 0;
    for (const k in N) (sw += PW[k]), (sp += PW[k] * N[k]);
    const p = Math.round(h7Cl(sp / sw, 0, 100));
    const NM = { interp: "Interpretação", tempo: "Timing", expr: "Expressão", quim: "Química", memo: "Texto decorado", dest: "Momento de destaque", adapt: "Adaptação ao papel" };
    const W = [];
    const hi = Object.keys(N).sort((a, b) => N[b] - N[a]);
    if (N[hi[0]] >= 75) W.push([1, { interp: "intenções certas em cada fala", tempo: "timing cômico afiado", expr: "a câmera amou os seus closes", quim: "química de verdade com o elenco", memo: "sabia o texto de cor", dest: "o monólogo foi o ponto alto", adapt: "papel feito sob medida para você" }[hi[0]]]);
    if (hi[1] && N[hi[1]] >= 80) W.push([1, { interp: "falas bem interpretadas", tempo: "respostas no tempo exato", expr: "expressões fortes", quim: "jogou junto com as colegas", memo: "bordão na ponta da língua", dest: "monólogo com arco", adapt: "personagem com a sua cara" }[hi[1]]]);
    [...new Set(g.err)].slice(0, 3 - W.length).forEach((t) => W.push([-1, t]));
    if (!W.length) W.push([p >= 55 ? 1 : -1, p >= 55 ? "produção honesta, sem tropeços" : "faltou presença em cena"]);
    try {
      S.mx7 = { ep: S.ep, k: "filme23", v: pk, p, notas: N, razoes: W, papel: pap.n, obj: PR.t };
    } catch (e) {}
    g.res = { p };
    g.ph = "res";
    g.rt = 0;
    el = h7Root(g, "res a23");
    el.innerHTML = `<div class="h7-ficha a23-cr" style="--a23:${PR.cor}"><small>${PR.ic} ${h7Esc(PR.t)} · ${h7Esc(PR.gen)}</small>
<h3>${pap.ic} Você como ${h7Esc(pap.n)}</h3>
<ul class=a23-el2>${cast.slice(1).map((c) => `<li>${c.r.ic} ${h7Esc(c.r.n)} <i>${h7Esc(h7First(c.i))}</i></li>`).join("")}</ul>
<div class=h7-bars>${Object.keys(N).map((k, i) => `<div class=h7-bar><span>${NM[k]}</span><i><u style="--w:${Math.round(N[k])}%;--d:${i * 0.08}s"></u></i></div>`).join("")}</div>
<ul class=h7-why>${W.map((x) => `<li class=${x[0] > 0 ? "y" : "n"}><b>${x[0] > 0 ? "✓" : "✗"}</b>${h7Esc(x[1])}</li>`).join("")}</ul>
<div class=h7-ft><button type=button class="btn h7-ok">▶ Continuar</button></div></div>`;
    el.querySelector(".h7-ok").onclick = (ev) => (ev.stopPropagation(), fim());
  };
  const fim = () => {
    if (g.ph == "end") return;
    g.ph = "end";
    camSolta();
    h7Close();
    gFin(g, g.res.p, cb);
  };
  // ---------- teclado e relógio ----------
  function onKey(k, ev) {
    if (g.tt < 0) return 0;
    const ok = k == "e" || k == " " || k == "enter";
    if (ev && ev.repeat && ok) return 1;
    const btns = el ? [...el.querySelectorAll(".h7-hk .h7-c:not([disabled]), .a23-r .h7-c")] : [];
    if (g.ph == "tempo" && ok) return tempoBate(), 1;
    if ((g.ph == "claq" || g.ph == "apres") && ok) return (g.pt = 0), 1;
    if (["cartaz", "bordao"].includes(g.ph) && ok) {
      const b = el.querySelector(".a23-go");
      b && b.click();
      return 1;
    }
    if (g.ph == "res" && ok) return g.rt > 0.6 && fim(), 1;
    if (btns.length && /^arrow|^[wasd]$/.test(k)) {
      const all = [...el.querySelectorAll(".h7-hk .h7-c, .a23-r .h7-c")];
      let i = g.sel;
      const d = k == "arrowleft" || k == "a" || k == "arrowup" || k == "w" ? -1 : 1;
      for (let j = 0; j < all.length; j++) {
        i = (i + d + all.length) % all.length;
        if (!all[i].disabled) break;
      }
      g.sel = i;
      h7Sel(el, g.sel);
      if (g.ph == "elenco") el.querySelector(".a23-ok").disabled = false;
      typeof snd == "function" && snd("tick");
      return 1;
    }
    if (btns.length && ok && g.sel >= 0) {
      if (g.ph == "elenco") return el.querySelector(".a23-ok").click(), 1;
      const all = [...el.querySelectorAll(".h7-hk .h7-c, .a23-r .h7-c")];
      all[g.sel] && !all[g.sel].disabled && all[g.sel].click();
      return 1;
    }
    if (/^[1-4]$/.test(k) && btns.length) {
      const all = [...el.querySelectorAll(".h7-hk .h7-c, .a23-r .h7-c")];
      all[+k - 1] && !all[+k - 1].disabled && all[+k - 1].click();
      return 1;
    }
    return 0;
  }
  function tick(W, dt) {
    if (LB.fade > 0 && g.ph != "claq") LB.fade = Math.max(0, LB.fade - dt * 2.5);
    if (gTick(g, dt)) {
      if (H7.el) H7.el.classList.toggle("blk", !!(typeof wblk == "function" && wblk()) && g.endT == null);
      return;
    }
    if (H7.el) H7.el.classList.remove("blk");
    if (g.tt < 0) return;
    if (g.ph == "pre") {
      // a abertura acontece no set do primeiro capítulo
      return cartaz();
    }
    if (H7.g !== g && g.ph != "end") return;
    const sel = ["tom", "take2", "expr", "exprT", "quim", "memo", "mono"].includes(g.ph);
    if (sel) {
      if (g.sel == null || g.sel < -1) g.sel = -1;
      g.td -= dt;
      const t = el && el.querySelector(".h7-time i");
      if (t) t.style.transform = `scaleX(${h7Cl(g.td / g.td0, 0, 1)})`;
      if (g.td <= 0) escolhe(null);
    } else if (g.ph == "tempo") tempoTick(dt);
    else if (g.ph == "claq") {
      g.pt -= dt;
      LB.fade = Math.max(0, Math.min(1, g.pt));
      if (g.pt <= 0) {
        LB.fade = 0;
        g.sel = -1;
        proxBeat();
      }
    } else if (g.ph == "apres") {
      g.pt -= dt;
      if (g.pt <= 0) {
        cast[g.ai].e.pose = 0;
        proxApres();
      }
    } else if (g.ph == "corta") {
      g.pt -= dt;
      if (g.pt <= 0) {
        me.sfr = 0;
        cast.forEach((c) => (c.e.pose = 0));
        g.sel = -1;
        proxBeat();
      }
    } else if (g.ph == "res") g.rt += dt;
  }
  // abertura: set do primeiro capítulo, ainda sem elenco escalado (as queens entram vestidas depois)
  cast = [];
  abrir(cenas[0].set);
}

// ---------- registro ----------
GAMES.filme23 = (o, cb) => gFilme23(o, cb);
{
  if (typeof SYFAM != "undefined") SYFAM.filme23 = "ator";
  if (typeof SKMAP != "undefined") SKMAP.filme23 = ["atu", "mais tempo nas cenas; Humor ajuda no timing e Carisma no close"];
  if (typeof GFX_TALKGAMES != "undefined") GFX_TALKGAMES.add("filme23");
  if (typeof MX7NM != "undefined") Object.assign(MX7NM, { interp: "interpretação", tempo: "timing", expr: "expressão", quim: "química", dest: "momento de destaque", adapt: "adaptação ao papel", versa: "versatilidade" });
  if (typeof MG4S != "undefined")
    MG4S.filme23 = {
      ic: "🎬", n: "Estúdio de Cinema", cat: "atuacao", demo: "filme23", vk: "filme23", go: "LUZ, CÂMERA, AÇÃO!",
      obj: "Escolha o papel e grave a produção: cada cena pede uma coisa diferente.",
      r: ["Escolha a personagem: o papel pede talentos e tem um jeito próprio.", "Em cada cena: intenção da fala, timing, close, química, bordão e monólogo.", "Leia a direção e o gênero: comédia, policial e ficção pedem coisas diferentes."],
      k: [["mouse", "escolher"], ["← → E", "escolher pelo teclado"], ["E", "responder no respiro ✦"]],
      rk: ["Estrela de cinema", "Boa atuação", "Cortada na edição"],
    };
  if (typeof MG4SV != "undefined") Object.assign(MG4SV, { "filme23:herdeiras": { n: "Herdeiras do Inferninho", ic: "🔥" }, "filme23:delegacia": { n: "Delegacia 24 Cílios", ic: "🔍" }, "filme23:planeta": { n: "Planeta Purpurina", ic: "🚀" } });
  if (typeof G9T != "undefined") G9T.filme23 = ["Estúdio de Cinema: uma produção de verdade, cena por cena.", ["interpretação", "timing", "expressão", "química"], "Em comédia e sátira o close aguenta cara grande; em policial e ficção, menos é mais. E não esqueça o bordão!"];
  if (typeof GH == "function") {
    const gh0 = GH;
    GH = function (k) {
      if (k == "filme23") return "Grave a produção cena por cena: fala, timing, close, química e monólogo.";
      return gh0.apply(this, arguments);
    };
  }
  // as produções entram no sorteio da temporada (família "ator": no máximo 2 por temporada)
  if (typeof EPOOL != "undefined") {
    const N = [
      { t: "Herdeiras do Inferninho", tag: "Sátira de reality na Mansão Labareda", d: "Gravem uma sátira de reality: socialites infernais disputando a herança de uma mansão.", w: { atu: 0.45, hum: 0.35, pas: 0.2 }, rw: { cos: 0.35, pas: 0.35, atu: 0.3 }, run: "Noite de Gala", mi: { n: "Improviso a Dois", d: "Improvisem uma cena com uma colega: reajam rápido e sem travar.", o: ["atu", "hum", "lip"] }, mk: ["impro", { sc: 1 }], xk: ["filme23", { v: "herdeiras" }] },
      { t: "Delegacia 24 Cílios", tag: "Comédia policial", d: "Gravem uma comédia policial: quem roubou a peruca mais cara da cidade?", w: { atu: 0.5, hum: 0.35, pas: 0.15 }, rw: { cos: 0.35, pas: 0.35, atu: 0.3 }, run: "Preto e Branco", mi: { n: "Paparazzi", d: "Vire para a câmera certa antes do clique.", o: ["pas", "atu", "lip"] }, mk: ["papa", {}], xk: ["filme23", { v: "delegacia" }] },
      { t: "Planeta Purpurina", tag: "Ficção científica", d: "Gravem uma aventura espacial: a nave Lantejoula pousa num planeta feito de purpurina.", w: { atu: 0.55, pas: 0.25, hum: 0.2 }, rw: { cos: 0.4, pas: 0.3, atu: 0.3 }, run: "Neon", mi: { n: "Foto Relâmpago", d: "Faça a pose certa antes do flash.", o: ["pas", "atu", "dan"] }, mk: ["luz", {}], xk: ["filme23", { v: "planeta" }] },
    ];
    N.forEach((e) => {
      if (EPOOL.some((x) => x.t == e.t)) return;
      e._sy0 = { mk: e.mk, xk: e.xk, mi: e.mi };
      EPOOL.push(e);
    });
  }
  // aula da Tina antes da primeira produção
  const A23AU = () => [
    `<h3>Como se grava uma produção</h3><div class=a16-li><div><b>🎭</b><span>O papel pede talentos. Escolher um que combina com você já é meio caminho.</span></div><div><b>📣</b><span>Leia a direção da cena: ela diz o clima, não a resposta.</span></div><div><b>🎥</b><span>No close, comédia e sátira aguentam cara grande. Em policial e ficção, menos é mais.</span></div><div><b>😂</b><span>Piada boa espera a colega terminar: responda no respiro ✦.</span></div><div><b>🔦</b><span>Monólogo tem arco: começa calmo, vira e explode no fim.</span></div></div>`,
  ];
  const a23Aula = async () => {
    await t15Falas(["Estúdio de cinema! Hoje vocês gravam uma produção inteira: figurino, cenário, roteiro e câmera."], 1);
    await a16Quadro("como funciona o estúdio", A23AU());
    await t15Falas(["Cada cena pede uma coisa diferente. Escute a direção e vista a personagem!"], 1);
  };
  if (typeof A16L != "undefined") A16L.estudio = ["🎬", "Estúdio de Cinema", A23AU];
  if (typeof a17Prova == "function") {
    const ap0 = a17Prova;
    a17Prova = window.a17Prova = function (go) {
      if (xkOf(ce())[0] == "filme23" && typeof a16Aula == "function") return a16Aula("estudio23", a23Aula, go);
      return ap0.apply(this, arguments);
    };
  }
  // demonstração do cartão: claquete batendo e a câmera entrando em close
  if (typeof M4DEMO != "undefined" && typeof M4F == "function")
    M4DEMO.filme23 = (X, t, c) => {
      typeof m4Stage == "function" && m4Stage(X, c);
      const tt = t % 5,
        ab = tt < 0.6 ? 1 - tt / 0.6 : 0;
      M4F(X, 12, 30, 44, 26, "#1a1a1a");
      M4F(X, 12, 34, 44, 2, "#ffffff");
      M4F(X, 12, 22 - Math.round(ab * 8), 44, 7, "#1a1a1a");
      for (let i = 0; i < 4; i++) M4F(X, 15 + i * 11, 23 - Math.round(ab * 8), 5, 5, "#ffffff");
      M4F(X, 0, 0, 168, 6, "#000000");
      M4F(X, 0, 90, 168, 6, "#000000");
      typeof m4Q == "function" && m4Q(X, tt > 2.5 ? 3 : 4, 120, 90, 1);
      return tt > 2.5 ? 1 : -1;
    };
}
