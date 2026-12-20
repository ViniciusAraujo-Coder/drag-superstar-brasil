// 4.0 · reformulação geral (ver DEVELOPMENT_LOG.md)
// ================= CENÁRIOS 4.0 · palco, passarela e Werk Room =================
// Tudo aqui é desenho de cenário e direção de câmera; regras e notas não mudam.
//   • PALCO (title, mini, line, judge, lip, elim, crown): estúdio de TV com proscênio, telão de LED,
//     torres de luz, piso laqueado em perspectiva, ribalta e plateia em silhueta. Cada momento tem
//     o seu "clima" de luz (S4M): julgamento frio, lip sync em festa, veredito azul, coroação dourada.
//   • PASSARELA: portal de LED no fundo, passarela laqueada em perspectiva, plateia em arquibancada,
//     fosso de fotógrafos. A direção (s4Runway) planeja os planos de cada queen: entrada em contraluz,
//     plano médio acompanhando, pose na marca, closes (make, peruca, look, salto, corpo inteiro) e volta.
//   • WERK ROOM: ver o bloco "WERK ROOM" mais abaixo.
// Regras de câmera: só planos planejados (camShot do gamefx), nada de zoom aleatório; os closes são
// "inserts" desenhados por cima, com escala calculada só pelo tamanho da tela (nunca pelo painel).

const S4 = { ins: null, lt: null, burst: 0, strobe: 0 };
const s4Mo = () => typeof CFG == "undefined" || CFG.motion !== false;
const s4Fl = () => typeof CFG == "undefined" || (CFG.fx !== 0 && CFG.fx !== false);
const s4H = (n) => {
  n = Math.imul(n ^ 0x9e3779b9, 0x85ebca6b) >>> 0;
  n = Math.imul(n ^ (n >>> 13), 0xc2b2ae35) >>> 0;
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
};

// ---------- utilidades de desenho ----------
function s4VGrad(X, x, y, w, h, c0, c1) {
  for (let i = 0; i < h; i++) F(X, x, y + i, w, 1, mixc(c0, c1, h > 1 ? i / (h - 1) : 0));
}
// elipse em pixels (nítida)
function s4PEll(X, cx, cy, rx, ry, col, ring) {
  for (let y = -ry; y <= ry; y++) {
    const w = Math.round(rx * Math.sqrt(Math.max(0, 1 - (y / ry) ** 2)));
    if (ring) {
      const wi = Math.round((rx - 1) * Math.sqrt(Math.max(0, 1 - (y / Math.max(1, ry - 1)) ** 2)));
      if (Math.abs(y) >= ry) F(X, cx - w, cy + y, w * 2 + 1, 1, col);
      else {
        F(X, cx - w, cy + y, Math.max(1, w - wi), 1, col);
        F(X, cx + wi + 1, cy + y, Math.max(1, w - wi), 1, col);
      }
    } else F(X, cx - w, cy + y, w * 2 + 1, 1, col);
  }
}
// poça de luz (elipse com degradê, somando luz)
function s4Pool(X, cx, cy, rx, ry, col, a, comp) {
  if (a <= 0) return;
  X.save();
  X.globalCompositeOperation = comp || "lighter";
  X.globalAlpha = Math.min(1, a);
  X.translate(cx, cy);
  X.scale(1, ry / rx);
  const g = X.createRadialGradient(0, 0, 0, 0, 0, rx);
  g.addColorStop(0, col);
  g.addColorStop(1, "rgba(0,0,0,0)");
  X.fillStyle = g;
  X.fillRect(-rx, -rx, rx * 2, rx * 2);
  X.restore();
}
// cortina de veludo com dobras (luz vinda de cima)
function s4Curtain(X, x, y, w, h, dark, lit, fw) {
  fw = fw || 10;
  for (let i = 0; i < w; i++) {
    const f = (Math.cos(((i + x) / fw) * Math.PI * 2) + 1) / 2;
    for (let j = 0; j < h; j += 2) {
      const v = j / h;
      F(X, x + i, y + j, 1, Math.min(2, h - j), mixc(mixc(dark, lit, 0.12 + f * 0.8), "#0a0108", v * 0.55));
    }
  }
}
// silhuetas de plateia (estáticas); rim = cor da luz que bate no alto das cabeças
function s4Crowd(X, x0, x1, y, seed, rim, base) {
  base = base || "#1a0a28";
  const dk = "#12061e",
    CL = ["#ff2bd6", "#4a8cff", "#3ddc97", "#ffd24a", "#7b2cff", "#ff7a00", "#e8dcec", "#c01f5a"];
  for (let x = x0 + 2; x < x1 - 4; x += 9) {
    const h = s4H(x * 31 + y * 7 + seed),
      h2 = s4H(x * 17 + y * 3 + seed * 5),
      xx = x + Math.round(h * 3),
      hy = y - 11 - (h > 0.5 ? 1 : 0),
      sk = mixc(SKH[Math.floor(h2 * SKH.length)], dk, 0.58),
      hr = mixc(HRH[Math.floor(h * 9) % HRH.length], dk, 0.5),
      cl = mixc(CL[Math.floor(h2 * 97) % CL.length], dk, 0.66);
    // ombros e roupa
    F(X, xx - 4, y - 3, 11, 7, cl);
    F(X, xx - 3, y - 4, 9, 1, cl);
    F(X, xx - 4, y - 3, 11, 1, mixc(rim, cl, 0.5));
    // cabeça: rosto na penumbra, cabelo por cima (às vezes peruca volumosa ou coque)
    F(X, xx - 1, hy + 1, 7, 6, sk);
    F(X, xx, hy + 7, 5, 1, sk);
    if (h > 0.8) {
      F(X, xx - 3, hy - 3, 11, 5, hr);
      F(X, xx - 3, hy + 2, 2, 6, hr);
      F(X, xx + 6, hy + 2, 2, 6, hr);
      F(X, xx - 2, hy - 4, 9, 1, rim);
    } else {
      if (h < 0.15) {
        F(X, xx + 1, hy - 4, 3, 3, hr);
        F(X, xx + 1, hy - 4, 3, 1, rim);
      }
      F(X, xx - 1, hy - 1, 7, 3, hr);
      F(X, xx, hy - 2, 5, 1, rim);
      F(X, xx - 1, hy - 1, 1, 1, mixc(rim, hr, 0.5));
      F(X, xx + 5, hy - 1, 1, 1, mixc(rim, hr, 0.5));
    }
    // olhos brilhando de leve
    if (h2 > 0.3) {
      F(X, xx + 1, hy + 3, 1, 1, mixc(sk, "#ffffff", 0.25));
      F(X, xx + 3, hy + 3, 1, 1, mixc(sk, "#ffffff", 0.25));
    }
  }
}
// plateia animada por cima das silhuetas: mãos para o alto, celulares e bastões de luz
function s4CrowdFx(X, x0, x1, y, seed, t, hype, cols) {
  const tt = s4Mo() ? t : 0;
  for (let x = x0 + 2; x < x1 - 4; x += 8) {
    const h = s4H(x * 31 + y * 7 + seed),
      xx = x + Math.round(h * 3),
      ph = Math.sin(tt * (2 + h * 3) + h * 40);
    if (h < 0.18 + hype * 0.25 && ph > 0.1) {
      const up = ph > 0.6 ? 3 : 2;
      F(X, xx - 3, y - 9 - up * 2, 1, up * 2 + 4, "#120620");
      F(X, xx + 5, y - 9 - up * 2, 1, up * 2 + 4, "#120620");
    }
    if (h > 0.93) {
      F(X, xx + 4, y - 14, 2, 3, "#cfe8ff");
      glow(X, xx + 5, y - 13, 4, "#9fd0ff", 0.35);
    } else if (h > 0.86 && h < 0.9) {
      const c = cols[(x >> 3) % cols.length],
        sw = Math.round(Math.sin(tt * 4 + h * 9) * 2);
      F(X, xx + 4 + sw, y - 16, 1, 5, c);
      glow(X, xx + 4 + sw, y - 14, 5, c, 0.3);
    }
  }
}
// leitura do frame de uma entidade sem mexer no ciclo de caminhada (para reflexos)
function s4Frame(e) {
  if (e.sfr) return e.sfr;
  if (e.pose) return e.pose == 4 && typeof POSE4 != "undefined" && typeof gaitOf == "function" ? POSE4[gaitOf(e.q, e.o2)] || 4 : e.pose == 4 ? 4 : 3;
  if (e.mov && e._wp != null) return 10 + (Math.floor(e._wp) % 8);
  return 20 + (Math.floor(e.ft * 1.6 + (typeof e.id == "number" ? e.id * 0.37 : 0)) % 4);
}
// reflexo da queen no piso laqueado (4.1): só o brilho de verniz dos pés e da barra da roupa.
// O sprite é espelhado num quadro à parte, achatado, e some num degradê curto (len px): nada de
// "segunda queen" de cabeça para baixo. As linhas alternadas imitam o verniz riscado pela luz, e a
// força (a) vem da luz que bate ali (holofote = reflexo; penumbra = quase nada).
const S4RC = document.createElement("canvas");
S4RC.width = 32;
S4RC.height = 24;
function s4Refl(X, e, a, len) {
  if (!e || e.hid || a <= 0.004 || (e.alpha != null && e.alpha <= 0)) return;
  try {
    const c = sprC(e.q, e.dir, s4Frame(e), e.o2),
      L = Math.max(4, Math.min(24, len || 12)),
      r = S4RC.getContext("2d");
    r.setTransform(1, 0, 0, 1, 0, 0);
    r.globalCompositeOperation = "source-over";
    r.globalAlpha = 1;
    r.clearRect(0, 0, 32, 24);
    r.imageSmoothingEnabled = false;
    // espelho achatado: a linha 63 do sprite (sola) encosta no piso
    r.setTransform(1, 0, 0, -0.6, 0, 64 * 0.6);
    r.drawImage(c, 0, 0);
    r.setTransform(1, 0, 0, 1, 0, 0);
    // some rápido: degradê de cima (pés) para baixo
    r.globalCompositeOperation = "destination-in";
    const g = r.createLinearGradient(0, 0, 0, L);
    g.addColorStop(0, "rgba(0,0,0,1)");
    g.addColorStop(0.45, "rgba(0,0,0,.45)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    r.fillStyle = g;
    r.fillRect(0, 0, 32, 24);
    // verniz: uma linha sim, outra quase não
    r.globalCompositeOperation = "destination-out";
    r.fillStyle = "rgba(0,0,0,.55)";
    for (let y = 1; y < L; y += 2) r.fillRect(0, y, 32, 1);
    X.save();
    X.globalAlpha = Math.min(1, a) * (e.alpha == null ? 1 : e.alpha);
    X.drawImage(S4RC, Math.round(e.x) - 16, Math.round(e.y) + 1);
    X.restore();
  } catch (err) {}
}
// quanta luz chega ao piso nesse ponto: holofotes (spots) valem muito, o resto quase nada
function s4LitAt(x, y, spots) {
  let v = 0;
  (spots || []).forEach((s) => {
    if (!s) return;
    const d = Math.hypot((x - s[0]) / 30, (y - s[1]) / 12),
      k = s[3] == null ? 1 : s[3];
    v = Math.max(v, Math.max(0, 1 - d) * k);
  });
  return v;
}

// ================= PALCO =================
// clima de cada momento: ciclorama, piso, feixes, intensidade, névoa, telão e luz na plateia
const S4M = {
  def: { cyc: ["#2c0a44", "#0e0318"], fl: ["#170929", "#2c1450"], b: ["#ff2bd6", "#2fd4c4", "#ffd24a", "#b07aff"], ba: 0.075, haze: "#c9a0ff", led: "show", rim: "#ff7ad8", lip: "#ffd24a" },
  judge: { cyc: ["#1b1042", "#07030f"], fl: ["#120826", "#241446"], b: ["#7b6cff", "#ff2bd6", "#5a8cff"], ba: 0.055, haze: "#8a8cff", led: "judge", rim: "#9a8cff", lip: "#c9b0ff" },
  lip: { cyc: ["#46082f", "#100214"], fl: ["#1a0722", "#36103f"], b: ["#ff2bd6", "#2fd4c4", "#ffffff", "#ff2d55"], ba: 0.11, haze: "#ff8ad8", led: "lip", rim: "#ff5fc8", lip: "#ff2bd6" },
  elim: { cyc: ["#0e1338", "#03030a"], fl: ["#0b0b20", "#191b3c"], b: ["#6a7bd8", "#9aa0c8"], ba: 0.045, haze: "#7a8ad8", led: "elim", rim: "#7a8ad8", lip: "#8a9ae8" },
  crown: { cyc: ["#40220a", "#120606"], fl: ["#200f08", "#3a2010"], b: ["#ffd24a", "#fff2b0", "#ff9f43"], ba: 0.085, haze: "#ffd9a0", led: "crown", rim: "#ffd24a", lip: "#ffd24a" },
};
const s4Mood = (k) => S4M[k] || S4M.def;
// ponto de fuga do piso do palco
const S4VP = [160, -140];
function s4BgStage(X, W) {
  const k = W.cfg.kind,
    M = s4Mood(k);
  // ciclorama (fundo) com estrelas
  s4VGrad(X, 0, 0, 320, 54, M.cyc[1], M.cyc[0]);
  for (let n = 0; n < 46; n++) {
    const x = Math.floor(s4H(n * 3) * 320),
      y = 4 + Math.floor(s4H(n * 7 + 1) * 40);
    F(X, x, y, 1, 1, n % 5 ? mixc(M.rim, M.cyc[0], 0.55) : "#ffffff");
  }
  // torres de luz (treliça) dos dois lados
  [22, 284].forEach((x) => {
    F(X, x, 4, 14, 50, "#0a0412");
    F(X, x, 4, 1, 50, "#3a2a4e");
    F(X, x + 13, 4, 1, 50, "#3a2a4e");
    for (let y = 6; y < 52; y += 6) {
      for (let d = 0; d < 6; d++) {
        F(X, x + 1 + d * 2, y + d, 1, 1, "#2a1e3c");
        F(X, x + 12 - d * 2, y + d, 1, 1, "#2a1e3c");
      }
    }
  });
  // painéis de LED laterais e telão central (o conteúdo é desenhado no fx)
  [
    [44, 14, 38, 30],
    [238, 14, 38, 30],
  ].forEach(([x, y, w, h]) => {
    F(X, x - 2, y - 2, w + 4, h + 4, "#05020a");
    F(X, x - 1, y - 1, w + 2, 1, "#3a2a4e");
    F(X, x, y, w, h, "#06020c");
  });
  F(X, 90, 7, 140, 40, "#05020a");
  F(X, 91, 8, 138, 1, "#a8801a");
  F(X, 91, 45, 138, 1, "#5a4410");
  F(X, 91, 8, 1, 38, "#a8801a");
  F(X, 228, 8, 1, 38, "#5a4410");
  F(X, 94, 11, 132, 32, "#06020c");
  // praticável do fundo: dois degraus com fita de luz
  F(X, 0, 44, 320, 5, "#120820");
  F(X, 0, 44, 320, 1, mixc(M.rim, "#120820", 0.4));
  F(X, 0, 49, 320, 4, "#1a0c2c");
  F(X, 0, 49, 320, 1, mixc(M.rim, "#1a0c2c", 0.55));
  F(X, 0, 53, 320, 1, "#05020a");
  // piso laqueado em perspectiva
  const y0 = 54,
    y1 = 138;
  s4VGrad(X, 0, y0, 320, y1 - y0, M.fl[0], M.fl[1]);
  // reflexo do telão no verniz
  for (let y = y0; y < y0 + 30; y++) {
    X.globalAlpha = 0.16 * (1 - (y - y0) / 30);
    F(X, 96 + (y - y0) * 0.3, y, 128 - (y - y0) * 0.6, 1, M.rim);
  }
  X.globalAlpha = 1;
  // tábuas: linhas que convergem para o ponto de fuga e emendas mais espaçadas na frente
  const lc = mixc(M.fl[1], "#000000", 0.35),
    hl = mixc(M.fl[1], "#ffffff", 0.1);
  for (let f = -480; f <= 800; f += 28) {
    for (let y = y0; y < y1; y++) {
      const x = Math.round(S4VP[0] + (f - S4VP[0]) * ((y - S4VP[1]) / (y1 - S4VP[1])));
      if (x >= 0 && x < 320) F(X, x, y, 1, 1, lc);
    }
  }
  for (let n = 1; n < 7; n++) {
    const y = Math.round(y0 + (y1 - y0) * Math.pow(n / 7, 1.5));
    F(X, 0, y, 320, 1, lc);
    F(X, 0, y + 1, 320, 1, hl);
  }
  // brilho do verniz (faixa clara diagonal)
  for (let y = y0; y < y1; y++) {
    X.globalAlpha = 0.05;
    F(X, 30 + (y - y0) * 1.4, y, 40, 1, "#ffffff");
    F(X, 210 + (y - y0) * 0.6, y, 14, 1, "#ffffff");
  }
  X.globalAlpha = 1;
  // 4.2: saiu o medalhão dourado (elipse no chão, artificial). No lugar: a luz de serviço que já aquece o
  // centro do piso (degradê suave, sem contorno) e marcas de fita discretas na linha da frente, como num palco
  // de verdade (pequenos 'T' de fita, quase da cor do verniz).
  s4Pool(X, 160, 112, 120, 26, mixc(M.lip, M.fl[1], 0.55), 0.1, "source-over");
  const tape = mixc(M.lip, M.fl[1], 0.62);
  [64, 112, 160, 208, 256].forEach((x) => {
    F(X, x - 2, 129, 5, 1, tape);
    F(X, x, 130, 1, 2, tape);
  });
  // pernas de cortina (laterais) e bambolina com sanefas no alto
  s4Curtain(X, 0, 0, 16, 140, "#3a0414", "#d0305a", 8);
  s4Curtain(X, 304, 0, 16, 140, "#3a0414", "#d0305a", 8);
  F(X, 15, 0, 1, 140, "#1a0108");
  F(X, 304, 0, 1, 140, "#1a0108");
  s4Curtain(X, 0, 0, 320, 6, "#4a0618", "#c8305a", 12);
  for (let s = 0; s < 8; s++) {
    const cx = 20 + s * 40;
    for (let x = -20; x < 20; x++) {
      const d = Math.round(Math.cos((x / 20) * (Math.PI / 2)) * 6);
      F(X, cx + x, 6, 1, d, mixc("#a8183e", "#4a0618", Math.abs(x) / 20));
      F(X, cx + x, 6 + d, 1, 1, "#ffd24a");
      if ((x & 1) == 0) F(X, cx + x, 7 + d, 1, 2, "#a8801a");
    }
  }
  F(X, 0, 0, 320, 1, "#ffd24a");
  // ribalta (frente do palco)
  F(X, 0, 138, 320, 1, "#fff2b0");
  F(X, 0, 139, 320, 1, "#ffd24a");
  F(X, 0, 140, 320, 6, "#1c0a24");
  F(X, 0, 145, 320, 1, "#0a0410");
  for (let x = 6; x < 320; x += 12) F(X, x, 141, 4, 3, "#2a1236");
  // fosso e plateia em silhueta
  s4VGrad(X, 0, 146, 320, 46, "#0a0314", "#050109");
  [
    [160, 3],
    [174, 11],
    [188, 19],
  ].forEach(([y, s]) => s4Crowd(X, 0, 320, y, s, mixc(M.rim, "#1a0a28", 0.2 + (y - 160) / 70), mixc("#1e0c30", "#0c0516", (y - 160) / 30)));
  W.block(0, 0, 20, 3);
  W.block(0, 9, 20, 3);
}
// telão de LED: o conteúdo muda com o momento
function s4Led(X, x, y, w, h, mode, t, M) {
  const tt = s4Mo() ? t : 0;
  X.save();
  X.beginPath();
  X.rect(x, y, w, h);
  X.clip();
  F(X, x, y, w, h, "#06020c");
  const cx = x + w / 2,
    cy = y + h / 2;
  if (mode == "lip") {
    // equalizador pulsando atrás do título
    const n = Math.floor(w / 4);
    for (let i = 0; i < n; i++) {
      const v = Math.abs(Math.sin(tt * (5 + (i % 5)) + i * 1.7)) * 0.8 + 0.2,
        hh = Math.round(v * h * 0.8),
        c = i % 2 ? "#2fd4c4" : "#ff2bd6";
      X.globalAlpha = 0.35;
      F(X, x + i * 4, y + h - hh, 3, hh, c);
    }
    X.globalAlpha = 1;
    const fl = Math.floor(tt * 4) % 2;
    ntext(X, "LIP SYNC", cx, cy + 2, 9, fl ? "#ffffff" : "#ffd6f6", "#ff2bd6");
    const sub = typeof ce == "function" && ce() && ce().f ? "PELA COROA" : typeof S != "undefined" && S && S.as ? "PELO LEGADO" : "DE SOBREVIVÊNCIA";
    ntext(X, sub, cx, cy + 11, 4, "#ffd24a");
  } else if (mode == "judge") {
    for (let i = 0; i < 3; i++) s4Pool(X, cx + Math.sin(tt * 0.4 + i * 2) * 40, cy, 30, 14, i % 2 ? "#ff2bd6" : "#5a4aff", 0.18);
    ntext(X, "PAINEL DE", cx, cy - 2, 4, "#c9b8ff");
    ntext(X, "JURADOS", cx, cy + 8, 6, "#ffffff", "#7b6cff");
  } else if (mode == "elim") {
    s4Pool(X, cx, cy, 50, 14, "#3a4ab8", 0.2 + 0.08 * Math.sin(tt * 1.2));
    ntext(X, "O VEREDITO", cx, cy + 3, 6, "#c8d0ff", "#4a5ad8");
  } else if (mode == "crown") {
    X.save();
    X.translate(cx, cy);
    X.rotate(tt * 0.3);
    X.fillStyle = "#ffd24a";
    for (let i = 0; i < 10; i++) {
      X.globalAlpha = 0.18;
      X.beginPath();
      X.moveTo(0, 0);
      X.arc(0, 0, w, (i / 10) * 6.283, (i / 10) * 6.283 + 0.25);
      X.fill();
    }
    X.restore();
    // coroa em pixel
    const kx = Math.round(cx) - 8,
      ky = y + 3;
    F(X, kx, ky + 6, 17, 5, "#ffd24a");
    [0, 4, 8, 12, 16].forEach((d, i) => F(X, kx + d, ky + (i % 2 ? 3 : 1), 1, 5, "#ffd24a"));
    F(X, kx + 7, ky + 7, 3, 2, "#e0103a");
    ntext(X, "A COROAÇÃO", cx, y + h - 4, 5, "#fff2b0", "#ffb000");
  } else {
    // vitrine do programa: faixas diagonais correndo e o nome em néon
    for (let i = -8; i < w / 6 + 8; i++) {
      const xx = x + i * 6 + ((tt * 14) % 12);
      X.globalAlpha = 0.14;
      X.fillStyle = i % 2 ? "#ff2bd6" : "#7b2cff";
      X.beginPath();
      X.moveTo(xx, y);
      X.lineTo(xx + 6, y);
      X.lineTo(xx - 10, y + h);
      X.lineTo(xx - 16, y + h);
      X.fill();
    }
    X.globalAlpha = 1;
    ntext(X, "DRAG", cx, cy - 1, 6, "#ffd24a", "#ff9f43");
    ntext(X, "SUPERSTAR", cx, cy + 9, 7, "#ff9bf0", "#ff2bd6");
  }
  // linhas do LED
  X.globalAlpha = 0.22;
  for (let yy = y + 1; yy < y + h; yy += 2) F(X, x, yy, w, 1, "#000000");
  X.globalAlpha = 1;
  X.restore();
}
function s4FxStage(X, t, W) {
  const cf = W.cfg,
    k = cf.kind,
    M = s4Mood(k),
    tt = s4Mo() ? t : 0,
    hype = Math.min(1, ((typeof FX != "undefined" && FX.hype) || 0) / 3),
    on = Math.floor(tt * 4) % 2;
  // telão e painéis laterais
  s4Led(X, 94, 11, 132, 32, M.led, t, M);
  [44, 238].forEach((x, s) => {
    X.save();
    X.beginPath();
    X.rect(x, 14, 38, 30);
    X.clip();
    F(X, x, 14, 38, 30, "#06020c");
    for (let i = 0; i < 6; i++) {
      const yy = 14 + ((i * 6 + tt * (k == "lip" ? 30 : 10) * (s ? 1 : -1)) % 36 + 36) % 36 - 3;
      X.globalAlpha = 0.5;
      F(X, x, Math.round(yy), 38, 2, M.b[i % M.b.length]);
    }
    X.globalAlpha = 0.25;
    for (let yy = 15; yy < 44; yy += 2) F(X, x, yy, 38, 1, "#000000");
    X.restore();
  });
  // lâmpadas das torres
  [29, 291].forEach((x, s) => {
    for (let n = 0; n < 7; n++) {
      const y = 8 + n * 6.5,
        a = Math.sin(tt * 3 - n * 0.8 + s * 2) > -0.1;
      F(X, x - 1, Math.round(y), 3, 3, a ? "#fff2b0" : "#5a4410");
      if (a) glow(X, x, y + 1, 6, M.b[0], 0.35);
    }
  });
  // névoa no ar (atrás das queens)
  for (let n = 0; n < 3; n++) s4Pool(X, (n * 130 + tt * (5 + n * 2)) % 440 - 60, 70 + n * 18, 80, 22, M.haze, 0.05, "source-over");
  // feixes de luz móveis vindos do alto
  const nb = k == "lip" ? 6 : 4;
  for (let i = 0; i < nb; i++) {
    const x0 = 40 + (i * 240) / (nb - 1),
      sw = Math.sin(tt * (k == "lip" ? 0.9 : 0.45) + i * 1.9) * (k == "lip" ? 90 : 60),
      a = M.ba * (0.7 + 0.3 * Math.sin(tt * 1.3 + i)) * (1 + hype * 0.8);
    cone(X, x0, x0 + sw, 132, 2, 18, M.b[i % M.b.length], a);
    s4Pool(X, x0 + sw, 132, 24, 6, M.b[i % M.b.length], a * 2.4);
  }
  // estroboscópio no lip sync
  S4.strobe = Math.max(0, S4.strobe - 0.02);
  if (k == "lip" && s4Fl() && (S4.strobe > 0 || Math.sin(tt * 2.1) > 0.985)) {
    X.save();
    X.globalAlpha = 0.07;
    F(X, 0, 0, 320, 146, "#ffffff");
    X.restore();
  }
  // holofotes nas queens em destaque
  (cf.spots ? cf.spots(W) : []).forEach((s, i) => {
    const c = s[2] || ["#ff2bd6", "#2fd4c4", "#ffd24a"][i % 3],
      a = s[3] == null ? 1 : s[3];
    cone(X, s[0] + Math.sin(tt * 0.7 + i) * 14, s[0], s[1], 5, 20, c, 0.13 * a);
    s4Pool(X, s[0], s[1], 26, 7, c, 0.55 * a);
    s4Pool(X, s[0], s[1], 12, 3, "#ffffff", 0.35 * a);
  });
  // brilho no ar
  for (let i = 0; i < 9; i++) {
    const x = (Math.sin(tt * 1.3 + i * 7) * 0.5 + 0.5) * 290 + 15,
      y = (Math.cos(tt * 0.9 + i * 3) * 0.5 + 0.5) * 80 + 50;
    F(X, x, y, 1, 1, "#ffffff");
    F(X, x - 1, y, 3, 1, mixc(M.b[0], "#ffffff", 0.4) + "88");
  }
  // ribalta acendendo em onda
  for (let x = 6; x < 320; x += 12) {
    const a = Math.sin(tt * 4 - x * 0.06) > -0.3 || k == "crown";
    F(X, x, 141, 4, 2, a ? "#fff6c8" : "#6a4a20");
    F(X, x + 1, 143, 2, 1, a ? M.lip : "#3a2210");
    if (a) glow(X, x + 2, 141, 8, M.lip, 0.28);
  }
  // luz da ribalta lambendo o piso
  s4Pool(X, 160, 138, 170, 10, M.lip, 0.07);
  // plateia viva
  [
    [160, 3],
    [174, 11],
    [188, 19],
  ].forEach(([y, s]) => s4CrowdFx(X, 0, 320, y, s, t, hype + (k == "lip" || k == "crown" ? 0.4 : 0), M.b));
  // reflexo no verniz (4.1): só onde há holofote; fora dele, um brilho mínimo nos pés
  X.save();
  X.beginPath();
  X.rect(0, 54, 320, 84);
  X.clip();
  const spl = cf.spots ? cf.spots(W) : [];
  W.ents.forEach((e) => {
    if (e.hid || !e.q || e.y <= 54 || e.y >= 140 || String(e.id)[0] == "j") return;
    const lit = s4LitAt(e.x, e.y, spl);
    s4Refl(X, e, 0.045 + lit * 0.2, 7 + lit * 7);
  });
  X.restore();
  // marca da Mini Challenge
  W.props.forEach((p) => {
    if (!p.mk) return;
    const g = 0.5 + 0.3 * Math.sin(tt * 5);
    glow(X, p.x + p.w / 2, p.y + p.h / 2, 26, "#ffd24a", g * 0.5);
    F(X, p.x, p.y, p.w, p.h, "#a8801a");
    F(X, p.x + 1, p.y + 1, p.w - 2, p.h - 2, "#ffd24a");
    F(X, p.x + 3, p.y + 3, p.w - 6, p.h - 6, "#5a1870");
    for (let q = 0; q < 4; q++) F(X, p.x + 12 + q, p.y + 4 + q, 2, 8 - q * 2, "#ffd24a");
  });
}
// na frente: bancada das juradas (e o púlpito da Mini)
function s4TopStage(X, t, W) {
  const k = W.cfg.kind,
    tt = s4Mo() ? t : 0;
  if (k == "mini") {
    F(X, 26, 106, 30, 26, "#12061c");
    F(X, 27, 107, 28, 24, "#3a0f50");
    F(X, 27, 107, 28, 2, "#ffd24a");
    F(X, 29, 112, 24, 15, "#24082e");
    F(X, 31, 114, 20, 11, "#5a1870");
    F(X, 37, 116, 8, 6, "#ffd24a");
    F(X, 38, 117, 6, 1, "#fff2b0");
    F(X, 27, 128, 28, 1, "#ff2bd6");
    return;
  }
  if (!W.cfg.judges) return;
  if (k == "lip") {
    // duas bancadas nas pontas
    [[12, 0], [244, 2]].forEach(([x0, j0]) => {
      F(X, x0, 175, 64, 17, "#0c0414");
      F(X, x0 + 1, 176, 62, 16, "#2a0a3a");
      F(X, x0, 174, 64, 2, "#ffd24a");
      for (let i = 0; i < 2; i++) {
        const x = x0 + 6 + i * 32;
        F(X, x, 180, 20, 7, "#12031c");
        F(X, x + 1, 181, 18, 5, "#ffd24a");
        F(X, x + 2, 182, 16, 1, "#fff2b0");
        glow(X, x + 10, 184, 12, "#ffd24a", 0.12);
      }
      for (let x = x0 + 2; x < x0 + 62; x += 4) F(X, x, 190, 2, 1, (Math.floor(tt * 6) + x / 4) % 8 < 4 ? "#ff2bd6" : "#5a1050");
    });
    return;
  }
  // bancada laqueada com tampo dourado, fita de LED e plaquinhas acesas
  F(X, 80, 175, 160, 17, "#0c0414");
  F(X, 82, 176, 156, 16, "#2a0a3a");
  F(X, 80, 174, 160, 2, "#ffd24a");
  F(X, 80, 176, 160, 1, "#a8801a");
  for (let x = 84; x < 236; x += 4) {
    const a = (Math.floor(tt * 6) + x / 4) % 8 < 4;
    F(X, x, 190, 2, 1, a ? "#ff2bd6" : "#5a1050");
  }
  for (let i = 0; i < 4; i++) {
    const x = 98 + i * 32;
    F(X, x, 180, 28, 8, "#12031c");
    F(X, x + 1, 181, 26, 6, "#ffd24a");
    F(X, x + 2, 182, 24, 1, "#fff2b0");
    F(X, x + 2, 186, 24, 1, "#c8a030");
    glow(X, x + 14, 184, 14, "#ffd24a", 0.12);
    // luminária de mesa
    F(X, x + 24, 170, 1, 5, "#9aa0b8");
    F(X, x + 21, 168, 6, 2, "#c0c0d0");
    s4Pool(X, x + 24, 175, 8, 2, "#fff2b0", 0.4);
  }
}
// no lip sync as juradas ficam nas pontas e deixam o centro livre para o duelo
const S4JX = { lip: [30, 62, 258, 290] };
const s4Judges = (k) => (typeof JG == "undefined" ? [] : JG.map((j, n) => ({ id: "j" + n, q: { o: j.o }, x: (S4JX[k] || [112, 144, 176, 208])[n], y: 186, dir: 3, fixed: 1, name: j.n, tag: 0, flt: "brightness(.34) saturate(.55)" })));

// ================= PASSARELA =================
// meia-largura da passarela em cada altura (perspectiva: estreita no fundo, larga na frente).
// 4.1: mais larga (na marca: 61 → 97 px) para a dupla andar lado a lado sem encostar e sobrar espaço de pose.
const s4Hw = (y) => Math.round(28 + Math.max(0, y - 34) * 0.25);
function s4BgRun(X, W) {
  // fundo: escuro com arquibancada alta perdida na sombra
  s4VGrad(X, 0, 0, 320, 192, "#10031a", "#1a0628");
  // treliça de luz no alto
  F(X, 0, 3, 320, 2, "#2a1e3c");
  for (let x = 0; x < 320; x += 4) F(X, x, 2 + ((x / 4) % 2), 1, 1, "#3a2a4e");
  [20, 60, 260, 300].forEach((x) => {
    F(X, x - 3, 5, 7, 5, "#0a0412");
    F(X, x - 2, 10, 5, 1, "#3a3050");
  });
  // portal de LED (de onde as queens saem)
  F(X, 104, 0, 112, 42, "#07020c");
  [104, 206].forEach((x) => {
    F(X, x, 2, 10, 40, "#05020a");
    F(X, x + 1, 3, 8, 38, "#0c0616");
  });
  F(X, 122, 0, 76, 40, "#a8801a");
  F(X, 123, 0, 74, 39, "#ffd24a");
  F(X, 125, 0, 70, 37, "#3a2a10");
  F(X, 127, 4, 66, 30, "#05020a");
  F(X, 140, 34, 40, 6, "#0a0410");
  // arquibancadas laterais
  const rows = [56, 78, 100, 122, 144, 166];
  rows.forEach((y, r) => {
    const xl = 160 - s4Hw(y) - 8,
      xr = 160 + s4Hw(y) + 8;
    F(X, 0, y + 2, xl, 6, "#14061f");
    F(X, 0, y + 2, xl, 1, "#2a1238");
    F(X, xr, y + 2, 320 - xr, 6, "#14061f");
    F(X, xr, y + 2, 320 - xr, 1, "#2a1238");
    const rim = mixc("#ff7ad8", "#1e0c30", 0.25 + r * 0.06);
    s4Crowd(X, 0, xl - 2, y, r * 5 + 1, rim, "#1e0c30");
    s4Crowd(X, xr + 2, 320, y, r * 5 + 7, rim, "#1e0c30");
  });
  // fosso escuro em volta da passarela
  for (let y = 34; y < 192; y++) {
    const hw = s4Hw(y);
    F(X, 160 - hw - 6, y, 6, 1, "#06010b");
    F(X, 160 + hw, y, 6, 1, "#06010b");
  }
  // passarela laqueada: degradê, faixa de brilho no meio e emendas
  for (let y = 34; y < 192; y++) {
    const hw = s4Hw(y),
      v = (y - 34) / 158;
    F(X, 160 - hw, y, hw * 2, 1, mixc("#2a1040", "#4a2266", v));
    X.globalAlpha = 0.18 + v * 0.1;
    F(X, 160 - Math.round(hw * 0.35), y, Math.round(hw * 0.7), 1, "#ffd6f6");
    X.globalAlpha = 0.08;
    F(X, 160 - Math.round(hw * 0.1), y, Math.max(1, Math.round(hw * 0.2)), 1, "#ffffff");
    X.globalAlpha = 1;
    F(X, 160 - hw, y, 1, 1, "#ffd24a");
    F(X, 160 + hw - 1, y, 1, 1, "#ffd24a");
  }
  for (let n = 1; n < 9; n++) {
    const y = Math.round(34 + 158 * Math.pow(n / 9, 1.3)),
      hw = s4Hw(y);
    F(X, 160 - hw + 1, y, hw * 2 - 2, 1, "#24103a");
  }
  // fosso dos fotógrafos no fim da passarela
  [
    [38, 1],
    [246, -1],
  ].forEach(([x0, d]) => {
    F(X, x0, 176, 36, 16, "#0a0312");
    for (let k = 0; k < 4; k++) {
      const x = x0 + 4 + k * 9;
      F(X, x, 184, 8, 8, "#1e0c30");
      F(X, x + 1, 177, 6, 6, "#1a0a28");
      F(X, x + 1, 177, 6, 1, "#ff7ad8");
      F(X, x + (d > 0 ? 4 : -2), 179, 5, 4, "#0a0410");
      F(X, x + (d > 0 ? 8 : -3), 180, 2, 2, "#3a4a6a");
    }
  });
  W.block(0, 0, 20, 2);
  W.block(0, 2, 8, 10);
  W.block(12, 2, 8, 10);
  W.block(0, 11, 20, 1);
}
function s4FxRun(X, t, W) {
  const tt = s4Mo() ? t : 0,
    R4 = S4.rw || {},
    cur = R4.cur,
    th = (typeof ce == "function" && ce() && ce().run) || "",
    walking = cur && !cur.hid && cur.mov;
  // telão do portal
  X.save();
  X.beginPath();
  X.rect(127, 4, 66, 30);
  X.clip();
  F(X, 127, 4, 66, 30, "#06020c");
  for (let i = 0; i < 12; i++) {
    X.globalAlpha = 0.16;
    F(X, 127 + ((i * 11 + tt * 20) % 80) - 8, 4, 3, 30, i % 2 ? "#ff2bd6" : "#7b2cff");
  }
  X.globalAlpha = 1;
  ntext(X, "PASSARELA", 160, 16, 5, "#ffffff", "#ff2bd6");
  const ts = String(th).toUpperCase();
  ntext(X, ts, 160, 27, ts.length > 14 ? 3 : 4, "#ffd24a");
  X.globalAlpha = 0.22;
  for (let y = 5; y < 34; y += 2) F(X, 127, y, 66, 1, "#000000");
  X.restore();
  // lâmpadas do arco do portal
  for (let k = 0; k < 18; k++) {
    const a = Math.sin(tt * 5 - k * 0.7) > 0;
    const [x, y] = k < 6 ? [123, 2 + k * 6.5] : k < 12 ? [125 + (k - 6) * 13.5, 0] : [196, 2 + (k - 12) * 6.5];
    F(X, Math.round(x), Math.round(y), 2, 2, a ? "#fff6c8" : "#a8801a");
  }
  // pilares de LED ao lado do portal
  [105, 207].forEach((x, s) => {
    for (let y = 4; y < 40; y += 3) {
      const v = Math.sin(tt * 4 + y * 0.3 + s * 3);
      F(X, x + 1, y, 8, 2, v > 0.3 ? "#ff2bd6" : v > -0.3 ? "#5a1a6a" : "#2fd4c4");
    }
  });
  // contraluz no portal (mais forte quando a queen surge)
  const back = R4.back || 0;
  s4Pool(X, 160, 38, 60, 24, "#ff9bf0", 0.18 + back * 0.5);
  s4Pool(X, 160, 38, 26, 10, "#ffffff", 0.12 + back * 0.6);
  // névoa saindo do portal
  for (let n = 0; n < 4; n++) s4Pool(X, 160 + Math.sin(tt * 0.5 + n * 2) * 30, 46 + n * 7, 46, 9, "#e8c8ff", 0.06, "source-over");
  // luzes da borda correndo em direção à câmera
  const spd = walking ? 9 : 4;
  for (let y = 36; y < 190; y += 7) {
    const hw = s4Hw(y),
      a = Math.sin(y * 0.22 - tt * spd) > 0.35;
    [160 - hw - 2, 160 + hw + 1].forEach((x) => {
      F(X, x, y, 1, 2, a ? "#ffffff" : "#ff2bd6");
      if (a) glow(X, x, y + 1, 5, "#ff9bf0", 0.35);
    });
  }
  // marca ✖ (4.1): um ✖ dourado de verdade, sob a queen que desfila. Na sua vez ela pulsa mais,
  // ganha um aro e duas setas nas bordas da passarela apontando a linha certa.
  const my = W.cfg.my,
    mx = R4.mx || 160,
    mine = cur && !cur.hid && cur.id == S.me && (R4.ph == "in" || R4.ph == "down"),
    pu = 0.5 + 0.5 * Math.sin(tt * (mine ? 7 : 4));
  s4Pool(X, mx, my, 26, 7, "#ffd24a", (mine ? 0.42 : 0.26) + 0.15 * pu);
  for (let i = -6; i <= 6; i++) {
    const dy = Math.round(i * 0.5);
    F(X, mx - 1 + i, my + dy - 1, 3, 3, "#5a3a08");
    F(X, mx - 1 + i, my - dy - 1, 3, 3, "#5a3a08");
  }
  for (let i = -6; i <= 6; i++) {
    const dy = Math.round(i * 0.5),
      c = Math.abs(i) < 2 ? "#fff6c8" : "#ffd24a";
    F(X, mx - 1 + i, my + dy, 3, 1, c);
    F(X, mx - 1 + i, my - dy, 3, 1, c);
  }
  s4PEll(X, mx, my, 15 + Math.round(pu * (mine ? 4 : 2)), 4, "#ffd24a", 1);
  if (mine) {
    s4PEll(X, mx, my, 22 + Math.round(pu * 3), 6, "#fff2b0", 1);
    const hw = s4Hw(my);
    [-1, 1].forEach((d) => {
      const x = 160 + d * (hw - 4);
      for (let k = 0; k < 4; k++) F(X, x - (d > 0 ? k : 0), my - k, 1 + k, 1, "#ffd24a");
      for (let k = 0; k < 4; k++) F(X, x - (d > 0 ? k : 0), my + k, 1 + k, 1, "#ffd24a");
      F(X, Math.min(x, x - d * 6), my, 7, 1, "#fff6c8");
    });
  }
  // reflexo no verniz (4.1): curto e sob o canhão seguidor, que acompanha quem desfila
  if (cur && !cur.hid) {
    X.save();
    X.beginPath();
    X.rect(160 - s4Hw(192), 34, s4Hw(192) * 2, 158);
    X.clip();
    s4Refl(X, cur, 0.2, 13);
    const c = W.ents.find((x) => x.id === "c" + cur.id);
    if (c && !c.hid) s4Refl(X, c, 0.15, 11);
    X.restore();
  }
  // canhão seguidor
  if (cur && !cur.hid) {
    const c2 = W.ents.find((x) => x.id === "c" + cur.id),
      sx = c2 && !c2.hid ? (cur.x + c2.x) / 2 : cur.x,
      sw = c2 && !c2.hid ? 26 : 16;
    cone(X, 160 + Math.sin(tt * 0.6) * 8, sx, cur.y, 4, sw, "#fff2f8", 0.1 + (R4.ph == "pose" ? 0.06 : 0));
    s4Pool(X, sx, cur.y, 24 + (sw - 16), 6, "#ffffff", 0.32);
  }
  // fachos cruzados vindos do alto
  [
    [20, "#ff2bd6"],
    [300, "#2fd4c4"],
  ].forEach(([x, c], i) => cone(X, x, 160 + Math.sin(tt * 0.5 + i * 2) * 50, 150, 2, 18, c, 0.05));
  // plateia viva
  [56, 78, 100, 122, 144, 166].forEach((y, r) => {
    const xl = 160 - s4Hw(y) - 8,
      xr = 160 + s4Hw(y) + 8,
      hy = (R4.ph == "pose" ? 0.5 : 0.1) + (S4.burst > 0 ? 0.3 : 0);
    s4CrowdFx(X, 0, xl - 2, y, r * 5 + 1, t, hy, ["#ff2bd6", "#2fd4c4", "#ffd24a"]);
    s4CrowdFx(X, xr + 2, 320, y, r * 5 + 7, t, hy, ["#ff2bd6", "#2fd4c4", "#ffd24a"]);
  });
  // flashes dos fotógrafos e da plateia
  if (!S4.fl) S4.fl = [];
  const now = performance.now(),
    dt = Math.min(0.05, (now - (S4.flT || now)) / 1000);
  S4.flT = now;
  if (S4.burst > 0) S4.burst -= dt;
  if (s4Fl() && Math.random() < (S4.burst > 0 ? 26 : 1.2) * dt) {
    const pit = Math.random() < 0.6,
      side = Math.random() < 0.5;
    S4.fl.push({ x: pit ? (side ? R(42, 74) : R(250, 282)) : side ? R(4, 86) : R(234, 316), y: pit ? R(176, 184) : R(44, 170), l: 0.16 });
  }
  for (let i = S4.fl.length - 1; i >= 0; i--) {
    const f = S4.fl[i];
    f.l -= dt;
    if (f.l <= 0) {
      S4.fl.splice(i, 1);
      continue;
    }
    glow(X, f.x, f.y, 12, "#ffffff", f.l * 4);
    F(X, f.x - 1, f.y, 3, 1, "#ffffff");
    F(X, f.x, f.y - 1, 1, 3, "#ffffff");
  }
}

// ---------- closes da passarela: recortes do sprite, com legenda ----------
// [x, y, l, a] no sprite de 32×64 · frame: "pose" usa a pose da queen, número fixo usa esse quadro
// 4.1: planos de transmissão, cada um com propósito (medidos na cabeça nova da 4.0: cabelo 0–30,
// olhos 18–22, boca 24–27, queixo 28, ombros 30, barra 62–64):
//   corpo  = corpo inteiro: a silhueta e o look de cima a baixo (o plano principal);
//   look   = a roupa como conjunto, do pescoço aos pés (sem recortar só a calça ou só o sapato);
//   rosto  = retrato com o cabelo, do topo da peruca ao colo;
//   make   = maquiagem: sobrancelha, olhos e boca;
//   acess  = o adereço de cabeça (coroa, tiara, chapéu, flor…), só quando a queen usa um.
// Saíram os recortes sem sentido da 4.0 (o "salto", que mostrava só calça e sapato, e o "look"
// que cortava dos olhos aos joelhos).
const S4PART = {
  corpo: { r: [0, 0, 32, 64], fr: "pose", lab: "CORPO INTEIRO", h: 0.6 },
  look: { r: [0, 27, 32, 37], fr: "pose", lab: "O LOOK", h: 0.5 },
  rosto: { r: [3, 1, 26, 31], fr: 0, lab: "O ROSTO", h: 0.46 },
  make: { r: [6, 12, 20, 18], fr: 0, lab: "A MAKE", h: 0.26 },
  acess: { r: [0, 0, 32, 28], fr: 0, lab: "O ADEREÇO", h: 0.42 },
};
// adereço de cabeça que vale um close (o 6 são brilhos soltos em volta, não um adereço)
const s4HeadAc = (o) => !!(o && ((o.ac && o.ac != 6) || o.gf));
function s4InsStart(e, shots, col) {
  if (!e || !s4Mo()) return 0;
  const fr = s4Frame(e),
    list = shots.map(([p, d, lab]) => ({ p, d, lab }));
  S4.ins = { id: e.id, q: e.q, o2: e.o2, fr, list, k: 0, a: 0, col: col || "#ff2bd6", name: e.id === S.me ? "VOCÊ · " + Q[e.id].n : Q[e.id] ? Q[e.id].n : "" };
  return list.reduce((a, x) => a + x.d, 0);
}
function s4InsDraw(dt) {
  const n = S4.ins;
  if (!n) return;
  if (!WD || WD.cfg.kind != "run" || (typeof CINE != "undefined" && CINE.on)) return (S4.ins = null);
  if (!G.paused) n.a += dt;
  let sh = n.list[n.k];
  if (n.a > sh.d) {
    n.a -= sh.d;
    n.k++;
    if (n.k >= n.list.length) return (S4.ins = null);
    sh = n.list[n.k];
    typeof snd == "function" && snd("tick");
  }
  const P4 = S4PART[sh.p] || S4PART.make,
    X = G.X,
    v = gVis(),
    cw = v.cw,
    ch = G.cv.height / G.dpr,
    rh = v.b - v.t,
    a = n.a,
    k = n.k == 0 ? Math.min(1, a / 0.12) : 1,
    out = n.k == n.list.length - 1 ? Math.min(1, (sh.d - a) / 0.18) : 1,
    al = Math.max(0, Math.min(k, out)),
    [sx, sy, sw, sw2] = P4.r,
    // escala inteira pelo tamanho da tela (não depende do painel); 4.1: e nunca maior do que o
    // espaço entre as faixas de cinema (no corpo inteiro a cabeça saía cortada no alto)
    s = Math.max(2, Math.min(Math.floor(Math.min((ch * P4.h) / sw2, (cw * 0.62) / sw)), Math.floor((rh - 2 * Math.round(Math.max(26, rh * 0.1)) - 16) / sw2))),
    land = cw > rh * 1.25,
    cx = Math.round(land ? cw * 0.4 : cw / 2),
    cy = Math.round(v.t + rh / 2),
    t = performance.now() / 1000;
  X.setTransform(G.dpr, 0, 0, G.dpr, 0, 0);
  X.save();
  X.globalAlpha = al;
  X.fillStyle = "#000000";
  X.fillRect(0, 0, cw, v.t);
  X.beginPath();
  X.rect(0, v.t, cw, rh);
  X.clip();
  // fundo: estúdio desfocado na cor da queen, com bokeh
  const g = X.createRadialGradient(cx, cy, 10, cx, cy, Math.max(cw, rh) * 0.75);
  g.addColorStop(0, mixc(n.col, "#2a0a3a", 0.55));
  g.addColorStop(1, "#07020d");
  X.fillStyle = g;
  X.fillRect(0, v.t, cw, rh);
  X.save();
  X.globalCompositeOperation = "lighter";
  for (let i = 0; i < 14; i++) {
    const bx = ((s4H(i * 13) * cw + t * (8 + i)) % (cw + 80)) - 40,
      by = v.t + s4H(i * 7 + 3) * rh,
      r = 10 + s4H(i * 5) * 30;
    X.globalAlpha = al * (0.06 + 0.04 * Math.sin(t * 1.5 + i));
    X.fillStyle = i % 3 ? n.col : "#ffd24a";
    X.beginPath();
    X.arc(bx, by, r, 0, 6.283);
    X.fill();
  }
  for (let i = 0; i < 5; i++) {
    X.globalAlpha = al * 0.05;
    X.fillStyle = "#ffffff";
    X.beginPath();
    const bx = cw * (0.1 + i * 0.2) + Math.sin(t * 0.6 + i) * 40;
    X.moveTo(bx - 6, v.t);
    X.lineTo(bx + 6, v.t);
    X.lineTo(bx + 90 + i * 10, v.b);
    X.lineTo(bx - 90 - i * 10, v.b);
    X.fill();
  }
  X.restore();
  // chão de luz sob a queen no plano de corpo inteiro
  if (sh.p == "corpo" || sh.p == "look") {
    X.save();
    X.globalAlpha = al * 0.35;
    X.fillStyle = "#ffffff";
    X.beginPath();
    X.ellipse(cx, cy + (sw2 * s) / 2 - 2, sw * 5, 10, 0, 0, 6.283);
    X.fill();
    X.restore();
  }
  // a queen: recorte grande com leve aproximação contínua (só em pixels inteiros)
  const w = sw * s,
    h = sw2 * s,
    push = Math.round(Math.min(1, a / sh.d) * s * 2),
    fr = P4.fr === "pose" ? n.fr : P4.fr;
  X.imageSmoothingEnabled = false;
  X.globalAlpha = al;
  try {
    // 4.1: onde o recorte corta a figura (ex.: o colo no retrato, o pescoço no look), a borda some
    // num degradê curto, como profundidade de campo; antes o close parecia um adesivo quadrado
    const C = S4.insC || (S4.insC = document.createElement("canvas")),
      r = C.getContext("2d"),
      fe = [sx > 0, sx + sw < 32, sy > 0, sy + sw2 < 64];
    if (C.width != w || C.height != h) {
      C.width = w;
      C.height = h;
    }
    r.globalCompositeOperation = "source-over";
    r.clearRect(0, 0, w, h);
    r.imageSmoothingEnabled = false;
    r.drawImage(sprC(n.q, 0, fr, n.o2), sx, sy, sw, sw2, 0, 0, w, h);
    r.globalCompositeOperation = "destination-in";
    const fd = (x0, y0, x1, y1) => {
      const g = r.createLinearGradient(x0, y0, x1, y1);
      g.addColorStop(0, "rgba(0,0,0,0)");
      g.addColorStop(1, "rgba(0,0,0,1)");
      return g;
    };
    const kx = Math.round(w * 0.14),
      ky = Math.round(h * 0.14);
    if (fe[0]) (r.fillStyle = fd(0, 0, kx, 0)), r.fillRect(0, 0, w, h);
    if (fe[1]) (r.fillStyle = fd(w, 0, w - kx, 0)), r.fillRect(0, 0, w, h);
    if (fe[2]) (r.fillStyle = fd(0, 0, 0, ky)), r.fillRect(0, 0, w, h);
    if (fe[3]) (r.fillStyle = fd(0, h, 0, h - ky)), r.fillRect(0, 0, w, h);
    r.globalCompositeOperation = "source-over";
    X.drawImage(C, cx - Math.round(w / 2), cy - Math.round(h / 2) - push);
  } catch (err) {}
  // brilho de estúdio passando
  const sp = (a / sh.d) * 1.6 - 0.3;
  if (sp > 0 && sp < 1) {
    X.save();
    X.globalCompositeOperation = "lighter";
    X.globalAlpha = al * 0.12;
    X.fillStyle = "#ffffff";
    X.beginPath();
    const x0 = cx - w / 2 + sp * w * 1.4 - w * 0.2;
    X.moveTo(x0, cy - h / 2);
    X.lineTo(x0 + s * 4, cy - h / 2);
    X.lineTo(x0 - s * 6, cy + h / 2);
    X.lineTo(x0 - s * 10, cy + h / 2);
    X.fill();
    X.restore();
  }
  // faixas de cinema e moldura de câmera
  const bh = Math.round(Math.max(26, rh * 0.1));
  X.globalAlpha = al;
  X.fillStyle = "#000000";
  X.fillRect(0, v.t, cw, bh);
  X.fillRect(0, v.b - bh, cw, bh);
  X.strokeStyle = "#ffffffaa";
  X.lineWidth = 2;
  const m = 14,
    L = 18,
    x0 = m,
    y0 = v.t + bh + m,
    x1 = cw - m,
    y1 = v.b - bh - m;
  [
    [x0, y0, 1, 1],
    [x1, y0, -1, 1],
    [x0, y1, 1, -1],
    [x1, y1, -1, -1],
  ].forEach(([x, y, dx, dy]) => {
    X.beginPath();
    X.moveTo(x, y + dy * L);
    X.lineTo(x, y);
    X.lineTo(x + dx * L, y);
    X.stroke();
  });
  if (Math.floor(t * 2) % 2) {
    X.fillStyle = "#ff2d55";
    X.beginPath();
    X.arc(x0 + 10, y0 + 12, 4, 0, 6.283);
    X.fill();
  }
  X.font = "16px VT323, monospace";
  X.textAlign = "left";
  X.textBaseline = "middle";
  X.fillStyle = "#ffffff";
  X.fillText("CAM " + (n.k + 2), x0 + 20, y0 + 12);
  // legenda: o que o close mostra e o nome dela
  const fs = Math.round(Math.min(30, Math.max(20, cw / 30)));
  X.textAlign = "left";
  X.font = fs + "px VT323, monospace";
  X.lineWidth = 4;
  X.strokeStyle = "#12031c";
  const lx = 18,
    ly = v.b - bh / 2;
  X.fillStyle = "#ffd24a";
  const lab = "✦ " + (sh.lab || P4.lab);
  X.strokeText(lab, lx, ly);
  X.fillText(lab, lx, ly);
  const lw = X.measureText(lab + "   ").width;
  X.fillStyle = "#ffffff";
  X.strokeText(n.name, lx + lw, ly);
  X.fillText(n.name, lx + lw, ly);
  // corte com clarão de flash
  if (a < 0.08 && s4Fl()) {
    X.globalAlpha = (1 - a / 0.08) * 0.5;
    X.fillStyle = "#ffffff";
    X.fillRect(0, v.t, cw, rh);
  }
  X.restore();
}
// placa com o nome (terço inferior) quando a queen começa a desfilar
function s4LtDraw() {
  const L4 = S4.lt;
  if (!L4) return;
  if (!WD || WD.cfg.kind != "run" || S4.ins || (typeof CINE != "undefined" && CINE.on)) return;
  const a = (performance.now() - L4.t0) / 1000;
  if (a > 2.2) return (S4.lt = null);
  const X = G.X,
    v = gVis(),
    e = Math.min(1, a / 0.25),
    o = Math.min(1, (2.2 - a) / 0.3),
    sl = (1 - (1 - Math.pow(1 - e, 3))) * -260,
    fs = Math.round(Math.min(30, Math.max(20, v.cw / 34)));
  X.setTransform(G.dpr, 0, 0, G.dpr, 0, 0);
  X.save();
  X.globalAlpha = Math.max(0, o);
  X.font = fs + "px VT323, monospace";
  const w = Math.max(X.measureText(L4.n).width, X.measureText(L4.s).width) + 40,
    x = 12 + sl,
    y = v.t + 12;
  X.fillStyle = "#12031ce6";
  X.fillRect(x, y, w, fs * 2.4);
  X.fillStyle = L4.c;
  X.fillRect(x, y, 5, fs * 2.4);
  X.fillStyle = "#ffd24a";
  X.fillRect(x + 5, y + fs * 2.4 - 2, w - 5, 2);
  X.textAlign = "left";
  X.textBaseline = "alphabetic";
  X.fillStyle = "#ffffff";
  X.fillText(L4.n, x + 18, y + fs * 1.05);
  X.font = Math.round(fs * 0.75) + "px VT323, monospace";
  X.fillStyle = "#ff9bf0";
  X.fillText(L4.s, x + 18, y + fs * 2);
  X.restore();
}
{
  const gd = gdraw;
  gdraw = function (dt) {
    gd.apply(this, arguments);
    try {
      s4InsDraw(dt);
      s4LtDraw();
    } catch (err) {
      console.error(err);
    }
  };
}
// ---------- notas da passarela: plaquinha no chão, aos pés de cada queen (4.1) ----------
// Antes a nota era um "badge" sobre a cabeça e, quando o palco rolava para caber acima do painel,
// descia até cobrir o rosto. Agora cada queen tem uma placa de placar aos pés (apagada até a nota
// sair; acende com um pulo) e o nome logo abaixo. Nada fica sobre o corpo nem sobre o rosto.
function s4Plq(X, W, SP, u) {
  const now = performance.now(),
    fs = u >= 2.5 ? 15 : 13,
    ch = u >= 2.5 ? 18 : 15;
  W.ents.forEach((e) => {
    if (e.hid || e.plq == null || (e.alpha != null && e.alpha < 0.3)) return;
    const [nx, ny] = SP(e.x, e.y),
      on = e.plq !== "",
      a = on ? Math.min(1, (now - (e.plqT || 0)) / 260) : 1,
      pop = on ? 1 + 0.35 * Math.sin(Math.PI * a) : 1,
      t = on ? String(e.plq) : "··",
      x = Math.round(nx),
      y = Math.round(ny + 4);
    X.save();
    X.font = "bold " + Math.round(fs * pop) + "px VT323, monospace";
    const w = Math.max(ch + 8, Math.round(X.measureText(t).width + 12)),
      h = Math.round(ch * pop);
    X.fillStyle = "#12031c";
    X.fillRect(x - w / 2 - 2, y - 2, w + 4, h + 4);
    X.fillStyle = on ? e.bcol || "#ffd24a" : "#2a1a3c";
    X.fillRect(x - w / 2, y, w, h);
    if (on) {
      X.fillStyle = "#ffffff55";
      X.fillRect(x - w / 2, y, w, 2);
    }
    X.textAlign = "center";
    X.textBaseline = "middle";
    X.fillStyle = on ? "#14031f" : "#6a5a80";
    X.fillText(t, x, y + h / 2 + 1);
    X.restore();
    if (e.name) txtC(X, e.name, x, y + h + 16, e.id === S.me ? "#ffd24a" : "#ffffff", fs);
  });
}
// cor da queen (para a placa e o fundo do close)
const s4Col = (i) => (Q[i] ? "hsl(" + (((Q[i].h | 0) % 360) + 360) % 360 + ",85%,62%)" : "#ff2bd6");
const s4Hex = (i) => {
  const c = document.createElement("canvas").getContext("2d");
  c.fillStyle = s4Col(i);
  return c.fillStyle.length == 7 ? c.fillStyle : "#ff2bd6";
};

// ---------- direção do desfile ----------
// Cada queen: ENTRADA (contraluz no portal) → CAMINHADA (plano médio acompanhando) → POSE na marca
// (flash + close: corpo inteiro, rosto/adereço, look ou make; a sua vez tem uma sequência de três) → VOLTA (plano geral).
// 4.1: na sua vez a câmera fica aberta e enquadra do portal até a marca ✖ com folga, acima da dica,
// dos botões de toque e do painel (a escala-base não muda; só o ponto de mira). Nas provas em dupla
// a queen e a convidada desfilam lado a lado, cada uma na sua metade da passarela.
// Uma queen por desfile ganha o "momento especial": giro antes da pose, chuva de flashes e confete.
// A jogabilidade é a mesma: na sua vez, E/toque em cima da marca ✖ (perfeito ±3 px, ótimo ±8, ok ±15).
function s4Runway(perf) {
  if (S.spec) return run(perf);
  const ord = S.qs.slice().sort(() => Math.random() - 0.5),
    MY = 116,
    e = ce();
  S.pose = 0;
  gm("dock");
  A.innerHTML = '<div class=dhd>👠 Passarela · tema ' + e.run + '</div><p class=sm>Na sua vez: ' + (TOUCH ? "toque" : "<b>E</b>") + ' em cima do <b style="color:#ffd24a">✖</b>.</p><div class=c><button class="btn ghost sm" onclick="RWS&&RWS()">Pular ⏩</button></div>';
  let k = -1,
    cur = null,
    ph = "",
    pt = 0,
    sp = 0,
    done = 0,
    meDone = 0,
    W = null,
    nShot = 0;
  const R4 = (S4.rw = { cur: null, ph: "", back: 0 }),
    npc = ord.filter((i) => i != S.me),
    special = npc.length ? npc[Math.floor(Math.random() * npc.length)] : null,
    // rodízio de planos das outras queens: corpo inteiro, rosto (ou o adereço, se houver), look, make
    SHOTS = ["corpo", "rosto", "look", "make"],
    mkEp = xkOf(ce())[0] == "make",
    PX = mkEp ? 143 : 160, // x da queen: na dupla ela anda na metade esquerda e a convidada na direita
    GX = 34, // distância entre as duas (sprite de 32 px: nunca se encostam)
    ents = ord
      .map((i) => qE(i, { x: 160, y: 24, hid: 1, fixed: 1, tag: 0 }))
      .concat(mkEp ? ord.map((i) => ({ id: "c" + i, q: { o: i == S.me && S.guestO && S.guestEp == S.ep ? S.guestO : Object.assign(ro(), { ac: P([0, 1, 2, 6]), cw: P([1, 2, 3]) }) }, x: 160, y: 20, hid: 1, fixed: 1, tag: 1, name: i == S.me ? S.guestN || "Convidada" : "Convidada" })) : [])
      .concat(judgesE().map((j) => Object.assign(j, { y: 190 })));
  const cam = (kind, hold, pri, trk) => {
    try {
      typeof camShot == "function" && camShot(kind, trk ? trk.x : 160, trk ? trk.y - 30 : 100, hold, pri, trk || null);
    } catch (err) {}
  };
  // volta ao plano geral de verdade: o plano médio da pose tem prioridade alta e, na 4.0, o pedido
  // de "geral" era ignorado enquanto ele durava (o zoom vazava para a vez seguinte e escondia o ✖)
  const wide = () => {
    try {
      if (typeof CAM != "undefined") {
        CAM.pri = 0;
        CAM.hold = 0;
        CAM.trk = null;
      }
    } catch (err) {}
    cam("wide");
  };
  // na sua vez: mira para que a marca (com folga) fique acima de tudo o que cobre o fundo do canvas
  // (dica, botões de toque) e o alto da cabeça, se couber, abaixo do HUD; a escala não muda
  const meAim = () => {
    let ex = 0;
    try {
      const dock = $("#app"),
        dt = GMODE == "dock" && dock && dock.innerHTML.trim() ? dock.getBoundingClientRect().top : G.cv.getBoundingClientRect().bottom;
      ["#whint", "#tctl"].forEach((q) => {
        const el = $(q);
        if (!el || el.hidden || !el.offsetHeight || getComputedStyle(el).display == "none") return;
        const r = el.getBoundingClientRect();
        if (r.top < dt && r.bottom > dt - 260) ex = Math.max(ex, dt - r.top);
      });
    } catch (err) {}
    const avl = G.vh - (G.hudH || 0) - (G.dockH || 0),
      exW = (ex * G.dpr) / G.sc,
      need = MY + 16 + exW - avl / 2, // mira mínima para a marca aparecer com folga
      head = cur.y - 70 + avl / 2; // mira máxima para a cabeça não sair por cima
    return Math.max(need, Math.min(cur.y - 10, head));
  };
  const fin = () => {
    if (done) return;
    done = 1;
    RWS = null;
    S4.ins = null;
    S4.lt = null;
    setTimeout(() => run(perf), 600);
  };
  const nextQ = () => {
    if (cur) cur.hid = 1;
    k++;
    if (k >= ord.length) return fin();
    cur = W.ents.find((x) => x.id === ord[k]);
    Object.assign(cur, { hid: 0, x: PX, y: 36, dir: 0, pose: 0, sfr: 0, off: R(-7, 7), flt: "brightness(.08)" });
    R4.cur = cur;
    R4.mx = PX;
    ph = R4.ph = "in";
    pt = cur.id == S.me ? 0.9 : 0.55;
    sp = cur.id == S.me ? 30 : 64;
    wide();
    W.cfg.hint = cur.id == S.me ? (TOUCH ? "É A SUA VEZ! Toque na tela em cima do ✖" : "É A SUA VEZ! Aperte E em cima do ✖") : "";
    typeof sfx == "function" && sfx("swoosh");
  };
  const startWalk = () => {
    ph = R4.ph = "down";
    cur.flt = null;
    if (cur.id != S.me) {
      cam("medium", 30, 2, cur);
      S4.lt = { t0: performance.now(), n: Q[cur.id].n, s: "desfila · " + e.run, c: s4Hex(cur.id) };
    }
  };
  const pose = () => {
    ph = R4.ph = "pose";
    W.cfg.hint = "";
    cur.mov = 0;
    cur.pose = 4;
    const me = cur.id == S.me,
      sp4 = cur.id === special || (me && S.pose >= 8);
    W.flash = 0.22;
    S4.burst = sp4 ? 1.6 : 0.7;
    typeof snd == "function" && snd("tick");
    typeof fxHype == "function" && fxHype(sp4 ? 3 : 1.4);
    say(cur.id, me ? "📸" : P(["Clique!", "Pose!", "✨", "Arrasei!", "Fotografa!"]));
    confetti(W, sp4 ? 40 : 12, 130, 190, sp4 ? 60 : 100);
    if (sp4 && typeof sfx == "function") sfx("cheer");
    // closes planejados
    const o = cur.o2 || (cur.q && cur.q.o) || {},
      hd = s4HeadAc(o),
      // rosto ou, se ela usa um adereço de cabeça, o adereço (com o rosto junto)
      face = hd ? ["acess", 1.15, o.ac && o.ac != 6 ? "O ADEREÇO" : "OS ÓCULOS"] : ["rosto", 1.15];
    let shots;
    // a sua vez: do geral para o detalhe, como numa transmissão (silhueta → roupa → maquiagem)
    if (me) shots = [["corpo", 1.1], ["look", 1], ["make", 1.1]];
    else if (sp4) shots = [face.slice(0, 1).concat([0.8], face.slice(2)), ["corpo", 1.1]];
    else {
      const p = SHOTS[nShot++ % SHOTS.length];
      shots = [p == "rosto" ? face : [p, 1.15]];
    }
    const d = s4InsStart(cur, shots, s4Hex(cur.id));
    pt = Math.max(me ? 1.6 : 0.8, d + 0.3);
    // plano médio só pelo tempo da pose (antes: 9 s, e vazava para a queen seguinte)
    cam("medium", pt, 3, cur);
  };
  const spin = () => {
    ph = R4.ph = "spin";
    pt = 0.6;
    cur.mov = 0;
    typeof sfx == "function" && sfx("swoosh");
  };
  const meE = () => {
    if (!cur || cur.id != S.me || ph != "down" || done) return;
    const dd = Math.abs(cur.y - MY),
      b = dd <= 3 ? 8 : dd <= 8 ? 5 : dd <= 15 ? 2 : -3;
    S.pose = b;
    meDone = 1;
    snd(b > 0 ? "hit" : "miss");
    wmsg(b >= 8 ? "💥 POSE PERFEITA! +8 na passarela" : b >= 5 ? "📸 Ótima pose! +5" : b > 0 ? "Pose ok… +2" : "Fora da marca… −3");
    if (b >= 8) spin();
    else pose();
  };
  W = world({
    kind: "run",
    my: MY,
    bg: bgRun,
    fx: fxRun,
    top: topStage,
    judges: 1,
    ents,
    btn: 1,
    cine: 1,
    hint: "",
    cam: (W) => (!cur ? [160, 100] : cur.id == S.me && (ph == "in" || ph == "down") ? [160, meAim()] : [160, cur.y - 10]),
    onE: meE,
    tap: meE,
    tick: (W, dt) => {
      if (cur && mkEp) {
        const c = W.ents.find((x) => x.id === "c" + cur.id);
        W.ents.forEach((x) => {
          if (String(x.id)[0] == "c" && x !== c) x.hid = 1;
        });
        // lado a lado, um passo atrás (−2 px) para a ordem de desenho ficar estável; na volta, de costas
        if (c) Object.assign(c, { hid: cur.hid, x: cur.x + GX, y: cur.y - 2, dir: cur.dir, mov: cur.mov, pose: cur.pose, ft: (cur.ft || 0) + 0.31, flt: cur.flt });
      }
      R4.back = Math.max(0, R4.back - dt * 1.5);
      if (!cur || done) return;
      if (ph == "in") {
        // contraluz: surge como silhueta e ganha cor
        pt -= dt;
        R4.back = 1;
        const v = Math.max(0, Math.min(1, 1 - pt / 0.5));
        cur.flt = v >= 1 ? null : "brightness(" + (0.08 + v * 0.92).toFixed(2) + ")";
        cur.mov = 0;
        if (pt <= 0) startWalk();
      } else if (ph == "down") {
        if (cur.id == S.me) {
          sp += dt * 30;
          if (cur.y > MY + 26) {
            S.pose = -4;
            meDone = 1;
            snd("miss");
            wmsg("😵 Passou do ponto e tropeçou! −4");
            pose();
            return;
          }
        } else if (cur.y >= MY + cur.off - (cur.id === special ? 6 : 0)) {
          if (cur.id === special) spin();
          else pose();
          return;
        }
        cur.y += sp * dt;
        cur.mov = 1;
        cur.dir = 0;
      } else if (ph == "spin") {
        // giro: frente, lado, costas, lado… e pose
        pt -= dt;
        cur.dir = [0, 2, 3, 1][Math.floor((0.6 - pt) / 0.075) % 4];
        if (Math.random() < dt * 30) W.parts.push({ x: cur.x + R(-10, 10), y: cur.y - R(10, 50), vx: R(-30, 30), vy: R(-30, 0), l: 0.6, c: P(["#ffffff", "#ffd24a", "#ff9bf0"]), k: 1 });
        if (pt <= 0) {
          cur.dir = 0;
          pose();
        }
      } else if (ph == "pose") {
        pt -= dt;
        cur.mov = 0;
        if (pt <= 0) {
          ph = R4.ph = "up";
          cur.pose = 0;
          wide();
        }
      } else if (ph == "up") {
        cur.dir = 3;
        cur.mov = 1;
        cur.y -= 84 * dt;
        if (cur.y <= 34) nextQ();
      }
    },
  });
  W.ctrl = false;
  RWS = () => {
    if (done) return;
    S4.ins = null;
    S4.lt = null;
    if (!meDone && ord.includes(S.me)) {
      if (cur && cur.id == S.me) return;
      if (cur) cur.hid = 1;
      k = ord.indexOf(S.me) - 1;
      cur = null;
      nextQ();
    } else fin();
  };
  nextQ();
}

// ================= WERK ROOM =================
// Planta (mesmos lugares de antes, para não mexer em colisão, assentos e atividades):
//   parede do fundo  → três penteadeiras com espelho de lâmpadas | globo | quadro do ELENCO + Mural | letreiro WERK ROOM + arara
//   meio             → ilha do ateliê sobre o tapete (mesa de corte, mesa da máquina, dois manequins)
//   frente esquerda  → canto de descanso (sofá, mesinha de petiscos, abajur, tapete redondo)
//   frente direita   → tablado de ensaio (microfone, ring light, caixa de som) e o fliperama
//   frente centro    → a porta do PALCO com letreiro de lâmpadas e cordão de veludo
// Profundidade: fundo (parede, AO no rodapé) · meio (móveis com sombra de contato e luz própria) ·
// frente (treliça de luz no teto, câmera do programa, sombra na borda, vinheta).
const WKM = [34, 80, 126]; // centro de cada espelho (= assentos de maquiagem)
function s4Shadow(X, x, y, w, h, a) {
  X.save();
  X.globalAlpha = a == null ? 0.3 : a;
  X.fillStyle = "#05000c";
  X.beginPath();
  X.ellipse(x + w / 2, y, w / 2, h, 0, 0, 6.283);
  X.fill();
  X.restore();
}
function s4BgWerk(X, W) {
  // ---- piso (paleta do tema) ----
  for (let y = 3; y < 12; y++) for (let x = 0; x < 20; x++) werkTile(X, x, y);
  // sombra do rodapé no piso
  for (let y = 0; y < 10; y++) {
    X.globalAlpha = 0.4 * (1 - y / 10);
    F(X, 0, 48 + y, 320, 1, "#05000c");
  }
  X.globalAlpha = 1;
  // poças de luz fixas: lâmpadas dos espelhos, néon, fliperama e porta
  glow(X, 80, 54, 80, "#ffd9a0", 0.14);
  glow(X, 266, 54, 50, "#ff4fd8", 0.1);
  glow(X, 288, 186, 30, "#2fd4c4", 0.1);
  glow(X, 160, 190, 40, "#ffcf80", 0.12);
  glow(X, 280, 118, 50, "#9a6aff", 0.07);
  // ---- tapete do ateliê (cores do tema) ----
  const RG = wPal().rug;
  s4Shadow(X, 62, 129, 164, 3, 0.25);
  F(X, 64, 62, 160, 66, RG[0]);
  F(X, 66, 64, 156, 62, RG[1]);
  F(X, 70, 68, 148, 54, RG[2]);
  F(X, 72, 70, 144, 50, RG[2]);
  for (let x = 70; x < 218; x += 6) {
    F(X, x, 65, 3, 2, RG[3]);
    F(X, x + 3, 123, 3, 2, RG[3]);
  }
  for (let y = 68; y < 122; y += 6) {
    F(X, 67, y, 2, 3, RG[3]);
    F(X, 219, y + 3, 2, 3, RG[3]);
  }
  for (let x = 78; x < 214; x += 16)
    for (let y = 74; y < 118; y += 14) {
      F(X, x + 4, y, 2, 2, RG[4]);
      F(X, x + 3, y + 1, 4, 1, RG[4]);
    }
  // franjas nas pontas
  for (let y = 64; y < 126; y += 2) {
    F(X, 62, y, 2, 1, RG[3]);
    F(X, 224, y, 2, 1, RG[3]);
  }
  // ---- tapete redondo do canto de descanso ----
  s4PEll(X, 46, 170, 44, 16, "#2a0a36");
  s4PEll(X, 46, 170, 42, 14, "#6a2a5a");
  s4PEll(X, 46, 170, 34, 11, "#7a3468", 1);
  s4PEll(X, 46, 170, 24, 7, "#8a3c74", 1);
  // ---- luz da sala: o piso escurece longe das fontes (as estações ficam em destaque) ----
  X.save();
  X.globalCompositeOperation = "multiply";
  const lg = X.createRadialGradient(150, 76, 20, 160, 100, 240);
  lg.addColorStop(0, "#ffffff");
  lg.addColorStop(0.5, "#d8cce6");
  lg.addColorStop(1, "#5a4a74");
  X.fillStyle = lg;
  X.fillRect(0, 48, 320, 144);
  X.restore();
  glow(X, 80, 62, 70, "#ffd9a0", 0.12);
  glow(X, 302, 112, 30, "#ffffff", 0.08);
  glow(X, 6, 172, 30, "#ffcf80", 0.12);
  // ---- parede do fundo (3 fileiras: teto, papel de parede, lambri) ----
  s4VGrad(X, 0, 0, 320, 38, "#1c0628", "#4a1462");
  for (let y = 6; y < 36; y += 8)
    for (let x = (y / 8) % 2 ? 6 : 0; x < 320; x += 12) {
      F(X, x + 1, y, 1, 1, "#6a2a88");
      F(X, x, y + 1, 3, 1, "#5a1e78");
      F(X, x + 1, y + 2, 1, 1, "#6a2a88");
    }
  F(X, 0, 0, 320, 2, "#0c0214");
  F(X, 0, 2, 320, 1, "#a8801a");
  F(X, 0, 3, 320, 1, "#3a1050");
  F(X, 0, 38, 320, 10, "#2a0838");
  F(X, 0, 38, 320, 1, "#ffd24a");
  F(X, 0, 39, 320, 1, "#7a5a10");
  for (let x = 4; x < 320; x += 20) {
    F(X, x, 41, 16, 1, "#3a1250");
    F(X, x, 41, 1, 5, "#3a1250");
    F(X, x, 46, 16, 1, "#1a0526");
    F(X, x + 15, 41, 1, 6, "#1a0526");
  }
  F(X, 0, 47, 320, 1, "#0c0214");
  W.block(0, 0, 20, 3);
  // pilastras com arandelas
  [[146, 14], [306, 14]].forEach(([x, w]) => {
    F(X, x, 3, w, 35, "#3a0f52");
    F(X, x, 3, 1, 35, "#5a2a78");
    F(X, x + w - 1, 3, 1, 35, "#1e0630");
    F(X, x + 4, 22, 6, 3, "#c8a030");
    F(X, x + 5, 18, 4, 4, "#ffe0a8");
  });
  // ---- penteadeiras: três espelhos de camarim com lâmpadas ----
  WKM.forEach((c, k) => {
    const x0 = c - 19,
      x1 = c + 18;
    F(X, x0 - 1, 3, x1 - x0 + 3, 31, "#14031c");
    F(X, x0, 4, x1 - x0 + 1, 29, "#a8801a");
    F(X, x0 + 1, 5, x1 - x0 - 1, 27, "#ffd24a");
    F(X, x0 + 3, 7, x1 - x0 - 5, 24, "#5a3a10");
    // vidro com o reflexo da sala
    for (let y = 8; y < 31; y++) F(X, c - 15, y, 30, 1, mixc("#c9b8e8", "#4a3a7a", (y - 8) / 23));
    for (let n = 0; n < 3; n++) for (let d = 0; d < 11; d++) F(X, c - 12 + n * 9 + d, 9 + d * 2, 2, 2, "#eae2ff");
    F(X, c - 15, 26, 30, 5, "#3a2a60");
    for (let x = x0 + 2; x <= x1 - 2; x += 5) F(X, x, 4, 3, 2, "#c8a030");
    for (let y = 9; y < 31; y += 5) {
      F(X, x0 + 1, y, 2, 3, "#c8a030");
      F(X, x1 - 2, y, 2, 3, "#c8a030");
    }
  });
  // bancada de mármore rosa com gavetas
  F(X, 13, 33, 135, 2, "#14031c");
  F(X, 14, 34, 133, 4, "#f0d8e8");
  F(X, 14, 34, 133, 1, "#ffffff");
  for (let n = 0; n < 14; n++) F(X, 16 + ((n * 37) % 128), 35 + (n % 2), 3, 1, "#d8b8cc");
  F(X, 14, 38, 133, 9, "#8a3a62");
  F(X, 14, 38, 133, 1, "#c46a96");
  WKM.forEach((c) => {
    F(X, c - 16, 40, 14, 5, "#7a2e56");
    F(X, c + 2, 40, 14, 5, "#7a2e56");
    F(X, c - 16, 40, 14, 1, "#9a4a76");
    F(X, c + 2, 40, 14, 1, "#9a4a76");
    F(X, c - 11, 42, 4, 1, "#ffd24a");
    F(X, c + 7, 42, 4, 1, "#ffd24a");
  });
  F(X, 14, 47, 133, 1, "#2a0a20");
  // cabeças de peruca entre os espelhos
  [[57, "#ff4fa8"], [103, "#ffd24a"]].forEach(([x, hc]) => {
    F(X, x - 1, 28, 3, 7, "#9aa0b8");
    F(X, x - 3, 33, 7, 2, "#6a6a80");
    for (let y = 0; y < 9; y++) {
      const w = Math.round(Math.sqrt(1 - ((y - 4) / 5) ** 2) * 3.5);
      F(X, x - w, 18 + y, w * 2 + 1, 1, y < 2 ? "#d8d0e0" : "#ece4f0");
    }
    for (let y = 0; y < 8; y++) {
      const w = Math.round(Math.sqrt(1 - ((y - 2.5) / 5) ** 2) * 4.5);
      F(X, x - w, 14 + y, w * 2 + 1, 1, y < 2 ? shd(hc, 1) : hc);
    }
    F(X, x - 5, 18, 2, 12, shd(hc, -1));
    F(X, x + 4, 18, 2, 12, shd(hc, -1));
  });
  // objetos de cada estação: paleta, copo de pincéis, batons, perfume
  WKM.forEach((c, k) => {
    const pc = ["#ff2bd6", "#ffd24a", "#3ddc97", "#4a8cff", "#ffffff", "#7b2cff"];
    F(X, c - 13, 35, 9, 3, "#1b1226");
    pc.forEach((q, i) => F(X, c - 12 + (i % 3) * 3, 35 + (i > 2 ? 1 : 0), 2, 1, q));
    F(X, c - 2, 31, 4, 6, "#c0c0d0");
    F(X, c - 2, 31, 4, 1, "#e8e8f0");
    F(X, c - 1, 27, 1, 4, "#8a5a3a");
    F(X, c + 1, 26, 1, 5, "#8a5a3a");
    F(X, c - 1, 26, 1, 1, ["#ff2bd6", "#3ddc97", "#ffd24a"][k]);
    ["#e0103a", "#ff2bd6", "#c01f5a"].forEach((q, i) => {
      F(X, c + 4 + i * 2, 33, 1, 4, q);
      F(X, c + 4 + i * 2, 36, 1, 1, "#ffd24a");
    });
    F(X, c + 11, 30, 3, 7, ["#ffb6dd", "#9fd8ff", "#ffe9a0"][k]);
    F(X, c + 11, 29, 3, 1, "#ffffff");
    F(X, c + 12, 28, 1, 1, "#ffd24a");
  });
  // cadeiras de camarim (vistas de costas)
  WKM.forEach((x) => {
    s4Shadow(X, x - 8, 67, 16, 2, 0.35);
    F(X, x - 7, 51, 15, 10, "#a8801a");
    F(X, x - 6, 52, 13, 8, "#c01f5a");
    F(X, x - 6, 52, 13, 1, "#ff6fa0");
    for (let n = 0; n < 3; n++) F(X, x - 4 + n * 4, 55, 1, 1, "#7a0a3a");
    F(X, x - 7, 60, 15, 3, "#8a1848");
    F(X, x - 1, 63, 3, 3, "#c0c0d0");
    F(X, x - 5, 66, 11, 1, "#8a8aa0");
  });
  // ---- globo espelhado: suporte ----
  F(X, 154, 0, 1, 6, "#9aa0b8");
  // ---- quadro do ELENCO (as fotos vêm do qlBoard) e plaquinha ----
  F(X, 159, 11, 50, 25, "#1e0a08");
  F(X, 160, 12, 48, 23, "#5a2a10");
  F(X, 161, 13, 46, 21, "#3a1a10");
  F(X, 163, 14, 42, 18, "#b5651d");
  F(X, 172, 36, 24, 6, "#7a5a10");
  F(X, 173, 36, 22, 5, "#c8a030");
  F(X, 173, 36, 22, 1, "#ffe08a");
  // cartazes de temporadas passadas acima do quadro
  [[166, "#ff2bd6"], [190, "#2fd4c4"]].forEach(([x, c]) => {
    F(X, x, 4, 14, 6, "#12031c");
    F(X, x + 1, 5, 12, 4, c);
    F(X, x + 3, 6, 8, 1, "#ffffff");
    F(X, x + 5, 7, 4, 1, "#ffd24a");
  });
  // ---- letreiro: painel escuro onde o néon acende ----
  F(X, 226, 4, 80, 20, "#0c0214");
  F(X, 227, 5, 78, 18, "#1a0626");
  [[228, 6], [303, 6], [228, 20], [303, 20]].forEach(([x, y]) => F(X, x, y, 1, 1, "#9aa0b8"));
  // ---- arara de figurinos (encostada no lambri) ----
  s4Shadow(X, 222, 48, 84, 2, 0.35);
  F(X, 224, 27, 2, 20, "#c0c0d0");
  F(X, 302, 27, 2, 20, "#c0c0d0");
  F(X, 224, 27, 80, 2, "#e0e0ec");
  F(X, 224, 28, 80, 1, "#8a8aa0");
  F(X, 220, 46, 10, 2, "#555566");
  F(X, 298, 46, 10, 2, "#555566");
  [221, 228, 299, 306].forEach((x) => F(X, x, 47, 2, 1, "#222233"));
  const GW = [
    ["#ff2bd6", 16, 1],
    ["#ffd24a", 12, 0],
    ["#3ddc97", 17, 1],
    ["#4a8cff", 11, 2],
    ["#e0103a", 16, 1],
    ["#ffffff", 14, 0],
    ["#7b2cff", 17, 1],
    ["#ff7a00", 10, 2],
    ["#111111", 15, 1],
  ];
  GW.forEach(([c, len, kind], i) => {
    const x = 229 + i * 8;
    F(X, x + 2, 29, 1, 2, "#c0c0d0");
    F(X, x, 31, 6, 1, "#c0c0d0");
    if (kind == 2) {
      F(X, x - 1, 32, 8, len, c);
      F(X, x + 2, 32, 2, len, shd(c, -1));
      F(X, x - 1, 32, 8, 1, shd(c, 1));
    } else
      for (let y = 0; y < len; y++) {
        const w = 6 + (kind ? Math.floor(y / 5) : 0);
        F(X, x + 3 - Math.ceil(w / 2), 32 + y, w, 1, y % 4 == 0 ? shd(c, 1) : c);
      }
    if (i % 3 == 0) for (let n = 0; n < 3; n++) F(X, x + 1 + n * 2, 35 + n * 4, 1, 1, "#ffffff");
  });
  for (let y = 29; y < 45; y++) F(X, 302 + Math.round(Math.sin(y * 0.8) * 1.5), y, 3, 1, y % 2 ? "#ff9bd0" : "#ff6fc0");
  // ---- objetos de chão que contam a rotina (não bloqueiam a passagem) ----
  // biombo de seda no canto esquerdo
  s4Shadow(X, 0, 80, 14, 2, 0.4);
  [0, 5, 10].forEach((x, n) => {
    F(X, x, 50 + (n % 2), 5, 30 - (n % 2), "#3a1a10");
    F(X, x + 1, 51 + (n % 2), 3, 27 - (n % 2), ["#ffb6dd", "#ffd6a0", "#ffb6dd"][n]);
    F(X, x + 2, 56 + n * 4, 1, 3, "#3ddc97");
    F(X, x + 1, 60 + n * 4, 2, 1, "#ff2bd6");
  });
  W.block(0, 3, 1, 2);
  // vaporizadora de roupa e sacola de compras à direita da arara
  s4Shadow(X, 304, 63, 14, 2, 0.4);
  F(X, 310, 50, 2, 12, "#c0c0d0");
  F(X, 306, 61, 10, 3, "#5a5a70");
  F(X, 307, 48, 8, 3, "#e8e8f0");
  F(X, 313, 52, 4, 8, "#4a8cff");
  F(X, 313, 52, 4, 1, "#8ab8ff");
  W.block(19, 3, 1, 1);
  // retalhos, fio de luz e fita no chão
  [[30, 92, "#ff2bd6"], [214, 140, "#3ddc97"], [240, 70, "#ffd24a"], [118, 152, "#7b2cff"]].forEach(([x, y, c]) => {
    F(X, x, y, 5, 3, c);
    F(X, x + 1, y + 3, 3, 1, shd(c, -1));
  });
  for (let x = 241; x < 304; x++) F(X, x, 146 + Math.round(Math.sin(x * 0.15) * 2), 1, 1, "#0a0410");
  // sacolas e caixa de sapato perto do sofá
  F(X, 88, 168, 8, 9, "#ff2bd6");
  F(X, 89, 166, 1, 3, "#12031c");
  F(X, 94, 166, 1, 3, "#12031c");
  F(X, 88, 168, 8, 1, "#ff8ae8");
  F(X, 97, 172, 10, 5, "#12031c");
  F(X, 97, 171, 10, 2, "#ffd24a");
  // ---- plantas dos cantos (costela-de-adão em vaso dourado) ----
  [[0, 2], [19, 2]].forEach(([tx, ty]) => {
    const x = tx * 16,
      y = ty * 16;
    s4Shadow(X, x + 2, y + 16, 12, 2, 0.4);
    F(X, x + 3, y + 7, 10, 9, "#1a0a14");
    F(X, x + 4, y + 7, 8, 8, "#c8a030");
    F(X, x + 4, y + 7, 8, 1, "#ffe08a");
    F(X, x + 4, y + 10, 8, 1, "#8a6a10");
    [[x + 1, y - 4, 7, 6], [x + 8, y - 8, 7, 7], [x + 4, y - 12, 6, 8], [x + 2, y + 1, 5, 5], [x + 10, y, 5, 5]].forEach(([lx, ly, w, h], n) => {
      F(X, lx, ly, w, h, ["#2f8a40", "#3a9a4a", "#4ab85a", "#2a7a38", "#3aa04a"][n]);
      F(X, lx + 1, ly + 1, 1, h - 2, "#6ad47a");
      F(X, lx + Math.floor(w / 2), ly + 2, 1, 1, "#1a4a20");
    });
    F(X, x + 7, y - 4, 1, 11, "#1f5a2a");
    W.block(tx, ty, 1, 1);
  });
  // ---- ilha do ateliê ----
  // mesa de corte (investigar) e mesa da máquina
  [[5, 5], [10, 5]].forEach(([tx, ty], k) => {
    const x = tx * 16,
      y = ty * 16;
    s4Shadow(X, x - 2, y + 31, 52, 3, 0.4);
    F(X, x + 2, y + 22, 3, 9, "#6a5a7a");
    F(X, x + 41, y + 22, 3, 9, "#6a5a7a");
    F(X, x + 2, y + 22, 1, 9, "#9a8aaa");
    F(X, x, y + 1, 46, 21, "#14031c");
    F(X, x, y, 46, 20, "#efe6f2");
    F(X, x, y, 46, 1, "#ffffff");
    F(X, x, y + 20, 46, 3, "#b8a8c4");
    F(X, x, y + 22, 46, 1, "#7a6a8a");
    if (k == 0) {
      // molde de papel, tecido aberto, tesoura, fita métrica e alfineteira
      F(X, x + 3, y + 3, 22, 14, "#ff2bd6");
      F(X, x + 3, y + 3, 22, 1, "#ff8ae8");
      for (let n = 0; n < 5; n++) F(X, x + 5 + n * 4, y + 5 + (n % 2) * 6, 2, 2, "#ffd24a");
      F(X, x + 8, y + 9, 12, 6, "#f4ead0");
      for (let n = 0; n < 12; n += 2) F(X, x + 8 + n, y + 9, 1, 1, "#8a7a5a");
      F(X, x + 28, y + 4, 14, 3, "#3ddc97");
      F(X, x + 28, y + 7, 14, 3, "#4a8cff");
      F(X, x + 28, y + 10, 14, 3, "#ffd24a");
      F(X, x + 28, y + 4, 1, 9, "#1a0a26");
      F(X, x + 30, y + 15, 6, 1, "#c0c0d0");
      F(X, x + 30, y + 16, 1, 2, "#e0103a");
      F(X, x + 35, y + 16, 1, 2, "#e0103a");
      for (let n = 0; n < 14; n++) F(X, x + 18 + n, y + 17 + Math.round(Math.sin(n * 0.6)), 1, 1, "#ffd24a");
      F(X, x + 40, y + 14, 4, 4, "#e0103a");
      F(X, x + 41, y + 13, 1, 1, "#ffffff");
      F(X, x + 43, y + 14, 1, 1, "#ffffff");
    } else {
      // máquina de costura, carretéis e tecido saindo da agulha
      F(X, x + 4, y + 4, 16, 12, "#4a8cff");
      F(X, x + 4, y + 4, 16, 1, "#8ab8ff");
      for (let n = 0; n < 4; n++) F(X, x + 6 + n * 4, y + 8, 2, 6, "#2a5ab0");
      F(X, x + 24, y + 15, 18, 4, "#a8acc0");
      F(X, x + 25, y + 4, 16, 4, "#f0f2f8");
      F(X, x + 37, y + 4, 4, 12, "#f0f2f8");
      F(X, x + 25, y + 4, 16, 1, "#ffffff");
      F(X, x + 26, y + 8, 3, 7, "#d8dce8");
      F(X, x + 27, y + 15, 1, 3, "#555555");
      F(X, x + 31, y + 2, 3, 3, "#ff2bd6");
      F(X, x + 38, y + 7, 2, 2, "#e0103a");
      F(X, x + 33, y + 5, 3, 1, "#ff2bd6");
      ["#ff2bd6", "#ffd24a", "#3ddc97", "#ffffff"].forEach((c, n) => {
        F(X, x + 6 + n * 4, y + 17, 3, 2, c);
        F(X, x + 7 + n * 4, y + 16, 1, 1, "#8a5a3a");
      });
    }
    W.block(tx, ty, 3, 2);
  });
  // banquinhos da costura
  [103, 183].forEach((x) => {
    s4Shadow(X, x - 7, 127, 14, 2, 0.35);
    F(X, x - 6, 120, 2, 7, "#5a5a70");
    F(X, x + 4, 120, 2, 7, "#5a5a70");
    F(X, x - 7, 115, 15, 5, "#14031c");
    F(X, x - 7, 115, 15, 4, "#7b2cff");
    F(X, x - 7, 115, 15, 1, "#b07aff");
  });
  // manequins com looks em produção
  [[3, 6, "#ff2bd6", 0], [14, 5, "#3ddc97", 1]].forEach(([tx, ty, c, k]) => {
    const x = tx * 16 + 8,
      y = ty * 16;
    s4Shadow(X, x - 6, y + 15, 12, 2, 0.4);
    F(X, x, y + 8, 1, 7, "#9aa0b8");
    F(X, x - 5, y + 14, 11, 1, "#6a6a80");
    F(X, x - 4, y + 15, 2, 1, "#6a6a80");
    F(X, x + 3, y + 15, 2, 1, "#6a6a80");
    F(X, x - 1, y - 13, 3, 2, "#c8a030");
    F(X, x - 4, y - 11, 9, 3, "#e8dcc8");
    F(X, x - 5, y - 8, 11, 6, c);
    F(X, x - 6, y - 2, 13, 3, shd(c, -1));
    for (let yy = 0; yy < 9; yy++) F(X, x - 6 - Math.floor(yy / 3), y + 1 + yy, 13 + Math.floor(yy / 3) * 2, 1, yy % 3 == 0 ? shd(c, 1) : c);
    F(X, x - 5, y - 8, 1, 17, shd(c, 1));
    if (k) {
      // tule ainda alfinetado
      for (let n = 0; n < 6; n++) F(X, x - 6 + n * 2, y + 9, 1, 2, "#e8fff4");
    } else {
      F(X, x - 3, y - 6, 7, 1, "#ffd24a");
      for (let n = 0; n < 4; n++) F(X, x - 4 + n * 3, y + 3 + (n % 2) * 3, 1, 1, "#ffffff");
    }
    F(X, x + 2, y - 5, 1, 1, "#c0c0d0");
    F(X, x - 2, y - 3, 1, 1, "#c0c0d0");
    W.block(tx, ty, 1, 1);
  });
  // ---- tablado de ensaio ----
  s4Shadow(X, 238, 141, 84, 3, 0.45);
  F(X, 240, 134, 80, 7, "#14031c");
  F(X, 240, 134, 80, 1, "#ffd24a");
  F(X, 240, 96, 80, 38, "#1e0c34");
  for (let y = 98; y < 134; y += 6) F(X, 240, y, 80, 1, "#2a1446");
  for (let n = 0; n < 5; n++) F(X, 244 + n * 16, 96 + (n % 2) * 6, 1, 6, "#160828");
  F(X, 240, 96, 80, 2, "#3a1a5a");
  F(X, 240, 96, 80, 1, "#ff2bd6");
  F(X, 240, 96, 1, 38, "#ffd24a");
  // brilho do verniz e marcas de fita
  for (let y = 98; y < 132; y++) {
    X.globalAlpha = 0.06;
    F(X, 250 + (y - 98), y, 18, 1, "#ffffff");
  }
  X.globalAlpha = 1;
  [[262, 120], [290, 112]].forEach(([x, y]) => {
    F(X, x - 3, y, 7, 1, "#ffd24a");
    F(X, x, y - 3, 1, 7, "#ffd24a");
  });
  // ring light e pedestal de microfone
  for (let a = 0; a < 44; a++) {
    const t = (a / 44) * 6.283;
    F(X, Math.round(302 + Math.cos(t) * 7), Math.round(103 + Math.sin(t) * 7), 1, 1, "#ffffff");
  }
  F(X, 301, 110, 2, 24, "#555566");
  F(X, 296, 133, 11, 2, "#333344");
  F(X, 282, 106, 1, 26, "#c0c0d0");
  F(X, 280, 103, 5, 4, "#2a2a3a");
  F(X, 281, 102, 3, 1, "#555555");
  F(X, 278, 131, 9, 2, "#c0c0d0");
  // ---- canto de descanso ----
  // abajur de pé
  F(X, 6, 160, 1, 14, "#c8a030");
  F(X, 3, 174, 7, 2, "#8a6a10");
  F(X, 2, 150, 9, 10, "#ffe0a8");
  F(X, 2, 150, 9, 1, "#fff6dc");
  F(X, 2, 159, 9, 1, "#c8a070");
  W.block(0, 10, 1, 1);
  // sofá capitonê de veludo
  s4Shadow(X, 12, 176, 56, 3, 0.45);
  F(X, 14, 142, 52, 14, "#6a0a30");
  F(X, 16, 143, 48, 12, "#c01f5a");
  F(X, 16, 143, 48, 1, "#ff6fa0");
  for (let x = 22; x < 60; x += 8) for (let y = 146; y < 154; y += 4) F(X, x + ((y / 4) % 2) * 4, y, 1, 1, "#6a0a30");
  F(X, 16, 155, 48, 12, "#a01a48");
  F(X, 16, 155, 48, 1, "#d84a7a");
  F(X, 18, 166, 44, 7, "#7a0a34");
  F(X, 18, 166, 44, 1, "#b0305a");
  [[12, 1], [60, -1]].forEach(([x]) => {
    F(X, x, 148, 8, 26, "#6a0a30");
    F(X, x + 1, 148, 6, 24, "#9a1640");
    F(X, x + 1, 148, 6, 2, "#e0507a");
  });
  F(X, 22, 156, 16, 9, "#e0507a");
  F(X, 22, 156, 16, 2, "#ff8ab0");
  F(X, 42, 156, 16, 9, "#e0507a");
  F(X, 42, 156, 16, 2, "#ff8ab0");
  F(X, 24, 150, 9, 7, "#ffd24a");
  F(X, 24, 150, 9, 1, "#fff2a0");
  F(X, 27, 153, 3, 1, "#c8a030");
  F(X, 47, 151, 9, 6, "#7b2cff");
  F(X, 47, 151, 9, 1, "#b07aff");
  for (let x = 40; x < 60; x++) F(X, x, 165 + Math.round(Math.sin(x * 0.7)), 1, 2, "#f4eef4");
  [14, 62].forEach((x) => F(X, x, 174, 2, 2, "#c8a030"));
  W.block(1, 9, 3, 2);
  // mesinha de petiscos
  s4Shadow(X, 64, 177, 18, 2, 0.4);
  F(X, 72, 168, 2, 9, "#c8a030");
  F(X, 68, 176, 10, 1, "#8a6a10");
  for (let y = 0; y < 5; y++) {
    const w = Math.round(Math.sqrt(1 - ((y - 2) / 2.5) ** 2) * 9);
    F(X, 73 - w, 163 + y, w * 2, 1, y < 2 ? "#ffe08a" : "#c8a030");
  }
  F(X, 66, 162, 8, 2, "#f4eef4");
  [[67, "#4a2a1a"], [69, "#ff9bd0"], [71, "#4a2a1a"]].forEach(([x, c]) => F(X, x, 161, 2, 2, c));
  F(X, 76, 156, 2, 7, "#e8f4ff");
  F(X, 76, 155, 2, 1, "#ffd6f6");
  F(X, 76, 158, 2, 3, "#ffd24a");
  F(X, 79, 157, 2, 6, "#e8f4ff");
  F(X, 79, 159, 2, 2, "#ff6fa0");
  W.block(4, 10, 1, 1);
  // ---- fliperama ----
  s4Shadow(X, 270, 192, 36, 2, 0.5);
  F(X, 272, 158, 32, 34, "#14031c");
  F(X, 273, 160, 30, 32, "#2a0845");
  F(X, 273, 160, 3, 32, "#ff2bd6");
  F(X, 300, 160, 3, 32, "#7b2cff");
  F(X, 276, 160, 24, 7, "#ff2bd6");
  F(X, 276, 167, 24, 13, "#0a0a14");
  F(X, 276, 180, 24, 6, "#1a0a26");
  F(X, 283, 181, 2, 3, "#c0c0d0");
  F(X, 282, 180, 4, 1, "#e0103a");
  F(X, 290, 182, 3, 2, "#ffd24a");
  F(X, 295, 182, 3, 2, "#3ddc97");
  F(X, 284, 188, 8, 3, "#0c0414");
  F(X, 287, 189, 2, 1, "#ffd24a");
  W.block(17, 10, 2, 2);
  // ---- porta do PALCO ----
  F(X, 140, 156, 40, 36, "#14031c");
  F(X, 142, 158, 36, 34, "#ffd24a");
  F(X, 144, 160, 32, 32, "#7a0a2a");
  F(X, 146, 162, 13, 30, "#a8102e");
  F(X, 161, 162, 13, 30, "#a8102e");
  F(X, 146, 162, 13, 1, "#d8305a");
  F(X, 161, 162, 13, 1, "#d8305a");
  [[148, 166], [163, 166]].forEach(([x, y]) => {
    F(X, x, y, 9, 8, "#ffe9b0");
    F(X, x + 1, y + 1, 7, 6, "#fff6dc");
    F(X, x + 4, y, 1, 8, "#c8a030");
  });
  F(X, 157, 178, 1, 3, "#ffd24a");
  F(X, 162, 178, 1, 3, "#ffd24a");
  F(X, 159, 160, 2, 32, "#3a0414");
  // passadeira e cordões de veludo
  F(X, 146, 186, 28, 6, "#b0103a");
  F(X, 146, 186, 28, 1, "#e0305a");
  [[132, "#ffd24a"], [186, "#ffd24a"]].forEach(([x, c]) => {
    F(X, x, 172, 3, 14, c);
    F(X, x - 1, 170, 5, 3, shd(c, 1));
    F(X, x - 2, 185, 7, 2, "#8a6a10");
  });
  for (let x = 118; x < 132; x++) F(X, x, 174 + Math.round(Math.sin(((x - 118) / 14) * 3.14) * 3), 1, 2, "#c01f5a");
  for (let x = 189; x < 203; x++) F(X, x, 174 + Math.round(Math.sin(((x - 189) / 14) * 3.14) * 3), 1, 2, "#c01f5a");
}
function s4FxWerk(X, t, W) {
  const tt = s4Mo() ? t : 0;
  // lâmpadas dos espelhos (acesas, com uma ou outra piscando)
  WKM.forEach((c, k) => {
    const x0 = c - 19,
      x1 = c + 18,
      bl = (x, y, n) => {
        const off = Math.sin(tt * 0.9 + n * 2.3 + k * 5) > 0.97;
        F(X, x, y, 3, 2, off ? "#a8801a" : "#fff6c8");
        if (!off) glow(X, x + 1, y + 1, 5, "#ffe9a0", 0.3);
      };
    let n = 0;
    for (let x = x0 + 2; x <= x1 - 2; x += 5) bl(x, 4, n++);
    for (let y = 9; y < 31; y += 5) {
      bl(x0 + 1, y, n++);
      bl(x1 - 3, y, n++);
    }
    glow(X, c, 36, 24, "#ffd9a0", 0.12);
  });
  // letreiro de néon
  const fl = Math.sin(tt * 1.7) > -0.92;
  X.globalAlpha = fl ? 0.8 : 0.3;
  F(X, 229, 6, 74, 1, "#ff2bd6");
  F(X, 229, 21, 74, 1, "#ff2bd6");
  F(X, 229, 6, 1, 16, "#ff2bd6");
  F(X, 302, 6, 1, 16, "#ff2bd6");
  X.globalAlpha = 1;
  ntext(X, "WERK ROOM", 266, 18, 8, fl ? "#ff9bf0" : "#6a2a72", fl ? "#ff2bd6" : null);
  if (fl) {
    glow(X, 266, 15, 40, "#ff2bd6", 0.18);
    s4Pool(X, 266, 52, 46, 8, "#ff2bd6", 0.1);
  }
  ntext(X, "ELENCO", 184, 41, 3, "#3a1a08");
  // fliperama
  F(X, 276, 167, 24, 13, "#0a1a2a");
  for (let i = 0; i < 4; i++) {
    const ph = (tt * 3 + i) % 4;
    F(X, 278 + i * 5, 177 - Math.round(ph * 2), 3, 2, ["#ff2bd6", "#ffd24a", "#3ddc97", "#4a8cff"][i]);
  }
  F(X, 278 + Math.round((tt * 20) % 18), 169, 2, 2, "#ffffff");
  glow(X, 288, 173, 18, "#2fd4c4", 0.25);
  ntext(X, "ARCADE", 288, 165, 3, "#ffffff");
  // arandelas das pilastras
  [153, 313].forEach((x) => glow(X, x, 20, 12, "#ffd9a0", 0.35));
  // ring light
  glow(X, 302, 103, 14, "#ffffff", 0.3 + 0.1 * Math.sin(tt * 2));
  // abajur
  glow(X, 6, 156, 18, "#ffcf80", 0.3);
  s4Pool(X, 6, 176, 20, 5, "#ffcf80", 0.18);
  // letreiro do PALCO com lâmpadas
  F(X, 138, 145, 44, 11, "#14031c");
  F(X, 139, 146, 42, 9, "#3a0a24");
  for (let x = 140; x < 181; x += 4) {
    const a = Math.sin(tt * 5 - x * 0.3) > 0;
    F(X, x, 146, 2, 1, a ? "#fff6c8" : "#a8801a");
    F(X, x, 154, 2, 1, a ? "#a8801a" : "#fff6c8");
  }
  ntext(X, "PALCO", 160, 153, 5, "#ffd24a", "#ff2bd6");
  glow(X, 160, 178, 30, "#ffcf80", 0.12 + 0.06 * Math.sin(tt * 3));
  const b = Math.round(Math.sin(tt * 4));
  F(X, 157, 196 - 14 + b, 6, 2, "#ffd24a");
  F(X, 158, 198 - 14 + b, 4, 1, "#ffd24a");
  F(X, 159, 199 - 14 + b, 2, 1, "#ffd24a");
}
// primeiro plano: treliça de luz no teto, com refletores apontando para a sala
function s4TopWerk(X, t, W) {
  // bokeh fora de foco no primeiro plano (borda de baixo)
  const tt = s4Mo() ? t : 0;
  [[22, 198, 18, "#ff2bd6"], [120, 200, 14, "#ffd24a"], [236, 199, 16, "#2fd4c4"], [306, 194, 20, "#ff9bf0"]].forEach(([x, y, r, c], n) => s4Pool(X, x + Math.sin(tt * 0.3 + n) * 4, y, r, r, c, 0.1 + 0.03 * Math.sin(tt + n)));
  F(X, 0, 0, 320, 3, "#0a0410");
  for (let x = 0; x < 320; x += 4) {
    F(X, x, 0, 1, 3, "#2a1e3c");
    F(X, x + 1, 1, 2, 1, "#1a1028");
  }
  [52, 150, 276].forEach((x) => {
    F(X, x - 3, 2, 7, 5, "#0a0410");
    F(X, x - 2, 3, 5, 3, "#2a2238");
    F(X, x - 2, 7, 5, 1, "#fff2d0");
    glow(X, x, 8, 8, "#fff2d0", 0.35);
  });
}
// ---------- cenas abertas antes deste arquivo carregar (tela-título): redesenha o fundo ----------
function s4Redraw() {
  try {
    if (typeof WD != "undefined" && WD && WD.s4re && WD.cfg.bg) {
      WD.s4re = 0;
      const B = WD.bg.getContext("2d");
      B.imageSmoothingEnabled = false;
      B.clearRect(0, 0, WD.bg.width, WD.bg.height);
      WD.cfg.bg(B, WD);
    }
  } catch (e) {
    console.error(e);
  }
}
s4Redraw();
