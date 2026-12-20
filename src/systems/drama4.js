// ================= DRAMA 4.0 · cenas de conflito, traição, plantão e frases de entrada =================
// Carregado depois de cine.js, persona.js e story.js. Tudo aqui ESTENDE funções globais por reatribuição
// (nada de ES Modules) e usa o diretor de cenas do cine.js (cinePlay, cAt, cSpr, cCrop, cStamp, cQuote…).
//
// 1. Cenas novas e reutilizáveis (plano a plano):
//    shStandoff  frente a frente na Werk Room: as duas avançam, a sala assiste em silhueta, o coração bate
//    shSay       close de quem fala, com o ombro de quem ouve em primeiro plano (grito treme a câmera)
//    shHit       o impacto: investida, clarão, câmera lenta, a outra cambaleia, carimbo do golpe
//    shBrand     a consequência: retrato acinzentado e um carimbo de borracha (EXPULSA, PROMESSA QUEBRADA…)
//    shWhisper   traição/revelação: o cochicho, a virada de rosto e o "tum-tum-tum" de três cortes de zoom
//    shNews      "PLANTÃO DA WERK ROOM": TV ligando, letreiro, manchete e uma linha de cada vez
//    shHold      o suspense antes do Brilho Duplo / Apagão Duplo (holofote varrendo, coração acelerando)
//    shGold      depois do Brilho Duplo: as duas pulando sob chuva dourada
//    shExit2     depois do Apagão Duplo: as duas saem juntas pela porta, uma fala de cada vez
//    shBack      flashback em sépia ("SEMANA PASSADA: BOTTOM") antes de uma volta por cima
//    shReign     a coroada sozinha no fim da coroação
// 2. Onde entram (ganchos): agressão (aggress) → expulsão (expelScr) · desistência (quit) · pacto de batom
//    quebrado (elim 'as') · Brilho Duplo / Apagão Duplo (elim 'ds'/'dx') · volta por cima (cineFoc) ·
//    coroação (crown) · e um "diretor de drama" que, no início de cada episódio, escolhe no máximo UM
//    acontecimento entre sabotagem, traição (crônica f2r), romance (Dupla Coração) e barraco (S.dr).
//    Limite: cenas essenciais (agressão, expulsão, desistência) sempre; as outras passam por cineCan(2)
//    e por um teto próprio de 1 extra por episódio, para não interromper o jogo o tempo todo.
// 3. Frases de entrada (cineLines) por tom (humor, confiança, arrogância, teatral, insegurança, mistério),
//    habilidade forte e fraca, estilo drag, cidade e histórico no Hall da Fama; nenhuma se repete no elenco.
//    Coreografias de entrada (cEntAssign): além de não repetir, evitam duas entradas seguidas parecidas.
// 4. Ritmo: ajustes em CINE_PACE/cRead e nos tempos dos planos estão no próprio cine.js.

const D4 = { inj: null, used: 0 };

// ---------- sons novos (somados ao banco do audio.js) ----------
if (typeof SFX == "object" && typeof sOsc == "function" && typeof sNoise == "function") {
  // batida de coração: dois pulsos graves
  SFX.beat = (t) => {
    sOsc(t, 64, 0.13, "sine", 0.22, 44);
    sOsc(t + 0.18, 58, 0.11, "sine", 0.15, 40);
  };
  // impacto surdo
  SFX.thud = (t) => {
    sOsc(t, 96, 0.28, "sine", 0.26, 36);
    sNoise(t, 0.14, "lowpass", 800, 0.14);
  };
  // "tum, tum, TUM" da revelação
  SFX.dun = (t) => {
    [0, 0.22, 0.44].forEach((d, k) => sOsc(t + d, [147, 139, 104][k], k == 2 ? 0.8 : 0.18, "sawtooth", 0.05, 0, 760));
  };
  // vinheta de plantão
  SFX.news = (t) => {
    [0, 0.11, 0.22, 0.4].forEach((d, k) => sOsc(t + d, [784, 1047, 1319, 1568][k], k == 3 ? 0.22 : 0.09, "square", 0.028));
  };
  // refletor desligando
  SFX.lamp = (t) => {
    sNoise(t, 0.05, "highpass", 3200, 0.07);
    sOsc(t, 150, 0.22, "square", 0.045, 55, 600);
  };
}

// ---------- utilidades ----------
const d4Foot = (L) => (L.land ? L.b - L.h * 0.09 : L.h * 0.62);
const d4FS = (L) => Math.max(2, Math.floor(L.sF * 0.9));
// escala de busto (32×44) que cabe em kh da altura e kw da largura
const d4BS = (L, kh, kw) => Math.max(3, Math.floor(Math.min((L.h * kh) / 44, (L.W * kw) / 32)));
const d4Nm = (i) => (i === S.me && !S.spec ? "Você" : cNm(i));
const d4N1 = (i) => (Q[i] ? (typeof nm1 == "function" ? nm1(i) : Q[i].n.split(" ")[0]) : "");
const d4F = (s, m) => String(s).replace(/\{(\w+)\}/g, (_, k) => (m[k] != null ? m[k] : ""));
const d4Pick = (L, k) => L[Math.abs(k | 0) % L.length];

// vinheta (camada da interface): escurece as bordas com a cor dada
function d4Vig(X, L, col, a) {
  if (a <= 0) return;
  const g = X.createRadialGradient(L.W / 2, L.b / 2, Math.min(L.W, L.b) * 0.25, L.W / 2, L.b / 2, Math.max(L.W, L.b) * 0.75);
  g.addColorStop(0, "rgba(0,0,0,0)");
  g.addColorStop(1, col);
  X.save();
  X.globalAlpha = cCl(a);
  X.fillStyle = g;
  X.fillRect(0, 0, L.W, L.H);
  X.restore();
}
// batidas de coração: toca nos instantes dados e devolve há quanto tempo foi a última (para pulsar a vinheta)
function d4Beats(sh, t, times) {
  let last = 9;
  times.forEach((b, k) => {
    if (t >= b) {
      if (cAt(sh, "bt" + k, t, b)) cSfx("beat");
      last = t - b;
    }
  });
  return last;
}
const d4Pulse = (last) => Math.exp(-last * 5);
// carimbo de borracha: bate inclinado, com moldura
function d4Rubber(X, L, t, t0, s, x, y, col, sz, rot) {
  if (t < t0) return;
  const k = cCl((t - t0) / 0.16),
    z = cLerp(2.3, 1, cOut(k));
  X.save();
  X.globalAlpha = k;
  X.translate(x, y);
  X.rotate(rot == null ? -0.12 : rot);
  X.scale(z, z);
  let f = sz;
  X.font = f + "px VT323, monospace";
  while (f > 18 && X.measureText(s).width > L.W * 0.78) {
    f -= 2;
    X.font = f + "px VT323, monospace";
  }
  const w = X.measureText(s).width + f * 0.9,
    h = f * 1.1;
  X.fillStyle = "#0b0214b8";
  X.fillRect(-w / 2, -h * 0.74, w, h);
  X.lineWidth = Math.max(3, f / 11);
  X.strokeStyle = col;
  X.strokeRect(-w / 2, -h * 0.74, w, h);
  X.lineWidth = Math.max(1, f / 30);
  X.strokeRect(-w / 2 + f * 0.12, -h * 0.74 + f * 0.12, w - f * 0.24, h - f * 0.24);
  cTxt(X, s, 0, 0, col, f, "center");
  X.restore();
}
// linhas de velocidade irradiando de um ponto (grito, impacto)
function d4Speed(X, L, cx, cy, a, seed) {
  X.save();
  X.globalAlpha = a;
  X.strokeStyle = "#ffffff";
  X.lineWidth = 2;
  const n = 26,
    r0 = Math.min(L.W, L.b) * 0.32,
    r1 = Math.max(L.W, L.b);
  for (let k = 0; k < n; k++) {
    const ang = (k / n) * Math.PI * 2 + (((seed + k * 7) % 5) - 2) * 0.03,
      rr = r0 * (0.9 + ((seed * 3 + k * 11) % 7) / 18);
    X.beginPath();
    X.moveTo(cx + Math.cos(ang) * rr, cy + Math.sin(ang) * rr);
    X.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
    X.stroke();
  }
  X.restore();
}
// estrela de impacto (quadrinho)
function d4Burst(X, x, y, r, col, a) {
  X.save();
  X.globalAlpha = a;
  X.fillStyle = col;
  X.beginPath();
  for (let k = 0; k < 20; k++) {
    const ang = (k / 20) * Math.PI * 2,
      rr = k % 2 ? r * 0.45 : r;
    X[k ? "lineTo" : "moveTo"](x + Math.cos(ang) * rr, y + Math.sin(ang) * rr);
  }
  X.closePath();
  X.fill();
  X.restore();
}
// emoji que estoura ao lado de uma cabeça
function d4Emo(X, t, t0, em, x, y, sz) {
  if (t < t0 || !em) return;
  const k = cCl((t - t0) / 0.2),
    z = 1 + 0.6 * (1 - cOut(k));
  X.save();
  X.globalAlpha = k;
  X.font = Math.round(sz * z) + "px VT323, serif";
  X.textAlign = "center";
  X.fillText(em, x, y);
  X.restore();
}

// ================= PLANOS =================
// FRENTE A FRENTE: as duas atravessam a Werk Room uma em direção à outra; a sala assiste em silhueta
function shStandoff(a, b, o) {
  o = o || {};
  const crowd = (S.qs || []).filter((x) => x !== a && x !== b).slice(0, 6),
    beats = [0.3, 1.1, 1.8, 2.4, 2.9, 3.35];
  return {
    lab: o.lab || "Frente a frente",
    d: 3.8,
    jump: 2.3,
    init: () => cSfx("swoosh"),
    cam(t, L) {
      const k = cEase((t - 0.4) / 3.2);
      return { z: 1 + 0.2 * k, x: L.W / 2, y: cLerp(L.b / 2, d4Foot(L) - 40 * d4FS(L), k) };
    },
    bg(X, t, L) {
      cBgWerk(X, t, L, 0);
      X.fillStyle = "rgba(36,0,12,0.58)";
      X.fillRect(-L.W, -L.b, L.W * 3, L.b * 3);
      // a sala parou: as outras queens viram silhuetas no fundo, todas olhando para o centro
      const s = Math.max(1, Math.round(d4FS(L) * 0.5));
      crowd.forEach((i, k) => {
        const side = k % 2 ? 1 : -1,
          x = L.W / 2 + side * L.W * (0.2 + Math.floor(k / 2) * 0.13);
        cSpr(X, i, side < 0 ? 2 : 1, 20 + (k % 2), x, L.yF + 4 + (k % 3) * 3, s, 1, 0, 0, 0.86);
      });
    },
    draw(X, t, L, sh) {
      const s = d4FS(L),
        f = d4Foot(L),
        p = cOut(cCl((t - 0.1) / 1.4)),
        gap = L.land ? 0.12 : 0.2,
        lean = 0.025 * cEase((t - 2.2) / 0.5),
        xa = cLerp(L.W * 0.06, L.W * (0.5 - gap + lean), p),
        xb = cLerp(L.W * 0.94, L.W * (0.5 + gap - lean), p),
        walk = p < 1 ? 10 + (Math.floor(t * 10) % 8) : 20;
      cCone(X, xa, -20, f + 4, 60 * s, cCol(a, 60), 0.28);
      cCone(X, xb, -20, f + 4, 60 * s, cCol(b, 60), 0.28);
      cSpr(X, a, 2, walk, xa, f, s, 1, 0, 1);
      cSpr(X, b, 1, p < 1 ? 10 + (Math.floor(t * 10 + 3) % 8) : 21, xb, f, s, 1, 0, 1);
      // tensão elétrica entre os olhares
      if (t > 1.6) {
        const y = f - 54 * s,
          x0 = xa + 6 * s,
          x1 = xb - 6 * s;
        X.save();
        X.globalAlpha = 0.5 + 0.5 * Math.random();
        X.strokeStyle = Math.random() < 0.5 ? "#ffd24a" : "#ffffff";
        X.lineWidth = 2;
        X.beginPath();
        X.moveTo(x0, y);
        for (let k = 1; k < 9; k++) X.lineTo(cLerp(x0, x1, k / 9), y + R(-6, 6) * (s / 3));
        X.lineTo(x1, y);
        X.stroke();
        X.restore();
      }
      if (cAt(sh, "stop", t, 1.5)) {
        cSfx("hit");
        if (cMot()) CINE.shk = 0.35;
      }
      sh._last = d4Beats(sh, t, beats);
    },
    ui(X, t, L, sh) {
      d4Vig(X, L, "rgba(120,0,24,1)", 0.35 + 0.35 * d4Pulse(sh._last || 9));
      if (o.tag) cChip(X, L, o.tag, o.col || "#ff2d55");
      cStamp(X, L, t, 1.7, o.title || "FRENTE A FRENTE", L.W / 2, L.h * 0.17, o.col || "#ff2d55", L.fs(64));
      if (o.sub) cStamp(X, L, t, 2.5, o.sub, L.W / 2, L.h * 0.17 + L.fs(46), "#ffffff", L.fs(28));
    },
  };
}

// CLOSE COM FALA: quem fala de frente; quem ouve de costas, grande e escura, no canto (ombro em primeiro plano)
// o: { vs, side:'l'|'r', shout, whisper, cold, turn:'PALAVRA', lab, tag }
function shSay(i, line, o) {
  o = o || {};
  const pc = cPace(),
    t0 = o.shout ? 0.35 : 0.5,
    ty = (line || "").length / pc.cps,
    rd = cRead(line),
    tT = t0 + ty + rd,
    end = tT + (o.turn ? 1.7 : 0.4),
    seed = (Math.random() * 1000) | 0;
  const pos = (L) => {
    const s = d4BS(L, L.land ? 0.66 : 0.42, L.land ? 0.34 : 0.62);
    return L.land ? { s, cx: o.side == "r" ? L.W * 0.68 : L.W * 0.3, cy: L.b * 0.5 } : { s, cx: L.W / 2, cy: L.h * 0.33 };
  };
  return {
    lab: o.lab || (i === S.me && !S.spec ? "Você" : cNm(i)),
    d: end,
    jump: t0 + ty,
    init: () => cSfx(o.whisper ? "shade" : o.shout ? "swoosh" : "pop"),
    cam(t, L) {
      const P0 = pos(L),
        k = cEase(t / end);
      return { z: 1 + (o.shout ? 0.1 : 0.05) * k, x: cLerp(L.W / 2, P0.cx, 0.25 * k), y: L.b / 2 };
    },
    bg(X, t, L) {
      const P0 = pos(L),
        h = ((cQ(i) || {}).h | 0) % 360;
      cBgVoid(X, t, L, o.shout ? "#62091e" : o.cold || (o.turn && t > tT) ? "#132a52" : `hsl(${h},55%,20%)`, P0.cx, P0.cy, 0);
      if (o.shout && t > t0) d4Speed(X, L, P0.cx, P0.cy, 0.1 + 0.08 * Math.sin(t * 30), seed + Math.floor(t * 12));
    },
    draw(X, t, L, sh) {
      const P0 = pos(L),
        jit = o.shout && t > t0 && t < t0 + 0.35 && cMot() ? Math.sin(t * 90) * 3 : 0,
        back = o.turn && t > tT;
      cCrop(X, i, "bust", P0.cx + jit, P0.cy, P0.s, back ? 3 : 0, o.fr || 20);
      if (o.shout && cAt(sh, "sh", t, t0)) {
        CINE.fl = Math.max(CINE.fl, 0.3);
        if (cMot()) CINE.shk = 0.75;
        cSfx("hit");
      }
      if (back && cAt(sh, "turn", t, tT)) {
        cSfx("dun");
        if (cMot()) CINE.shk = 0.3;
      }
      // o ombro de quem ouve, de costas e no escuro
      if (o.vs != null && cQ(o.vs)) {
        const s2 = Math.round(P0.s * 1.05),
          x = L.land ? (o.side == "r" ? L.W * 0.94 : L.W * 0.06) : L.W * 0.9,
          top = L.land ? L.b * 0.42 : L.h * 0.3;
        cSpr(X, o.vs, 3, 20, x, top + 64 * s2, s2, 1, 0, 0, 0.6);
      }
      if (o.emo) d4Emo(X, t, tT - 0.2, o.emo, P0.cx + 15 * P0.s, P0.cy - 14 * P0.s, 10 * P0.s);
    },
    ui(X, t, L) {
      if (o.shout || o.turn) d4Vig(X, L, o.turn && t > tT ? "rgba(0,10,40,1)" : "rgba(110,0,20,1)", o.turn && t > tT ? 0.55 : 0.4);
      if (o.tag) cChip(X, L, o.tag, o.col || cCol(i));
      const w = L.land ? L.W * 0.38 : L.W - 40,
        x = L.land ? (o.side == "r" ? L.W * 0.06 : L.W * 0.56) : 20,
        y = L.land ? L.h * 0.3 : L.h * 0.63,
        who = (o.whisper ? "🤫 " : "") + (i === S.me && !S.spec ? "VOCÊ" : cNm(i).toUpperCase());
      if (!(o.turn && t > tT + 0.25)) cQuote(X, L, t, t0, line, x, y, w, who, o.shout ? "#ff2d55" : o.whisper ? "#b9a6d9" : cCol(i));
      if (o.turn) d4Rubber(X, L, t, tT + 0.3, o.turn, L.W / 2, L.land ? L.h * 0.82 : L.h * 0.74, "#ff2d55", L.fs(52));
    },
  };
}

// IMPACTO: investida, clarão, câmera lenta e a outra cambaleando
// o: { word: texto ou função (lido na hora), cap: legenda curta, lab }
function shHit(a, b, o) {
  o = o || {};
  const T = 0.62;
  const slow = (t) => (t < T ? t : T + Math.min(t - T, 0.9) * 0.35 + Math.max(0, t - T - 0.9));
  return {
    lab: o.lab || "O golpe",
    d: 3.6,
    jump: 2.0,
    init: () => cSfx("swoosh"),
    cam(t, L) {
      const k = cEase((t - T) / 0.45),
        s = d4FS(L),
        f = d4Foot(L);
      return { z: 1 + 0.18 * k, x: cLerp(L.W / 2, L.W * 0.58, k), y: cLerp(L.b / 2, f - 38 * s, k) };
    },
    bg(X, t, L) {
      cBgWerk(X, t, L, 0);
      X.fillStyle = "rgba(50,0,14,0.55)";
      X.fillRect(-L.W, -L.b, L.W * 3, L.b * 3);
    },
    draw(X, t, L, sh) {
      const s = d4FS(L),
        f = d4Foot(L),
        W = L.W,
        tl = slow(t),
        hitX = W * 0.6 - 15 * s;
      let xa,
        fa = 20,
        xb = W * 0.6,
        rb = 0;
      if (tl < 0.4) {
        xa = cLerp(W * 0.3, W * 0.25, cEase(tl / 0.4));
        fa = 21;
      } else if (tl < T) {
        xa = cLerp(W * 0.25, hitX, cOut((tl - 0.4) / (T - 0.4)));
        fa = 14;
      } else xa = hitX;
      if (tl >= T) {
        const k = cOut((tl - T) / 0.55);
        xb = cLerp(W * 0.6, W * 0.75, k);
        rb = 0.4 * k - 0.12 * cEase((tl - T - 0.8) / 0.6);
      }
      cCone(X, W / 2, -20, f + 4, 120 * s, "#ff6f8a", 0.18);
      // rastro da investida
      if (tl > 0.4 && tl < T + 0.05) {
        X.save();
        X.globalAlpha = 0.45;
        X.fillStyle = "#ffffff";
        for (let k = 0; k < 7; k++) X.fillRect(xa - (24 + k * 9) * s * 0.6, f - (14 + k * 7) * s, (10 + (k % 3) * 6) * s, Math.max(1, s * 0.5));
        X.restore();
      }
      cSpr(X, a, 2, fa, xa, f, s, 1, 0, 1);
      cSpr(X, b, 1, tl >= T ? 21 : 20, xb, f, s, 1, rb, 1);
      if (cAt(sh, "hit", t, T)) {
        CINE.fl = 0.8;
        if (cMot()) CINE.shk = 1.15;
        cSfx("thud");
        cSfx("hit");
        cPart("spark", 24, hitX + 8 * s, f - 46 * s, { w: 6 * s, h: 10 * s });
        cPart("dust", 18, W * 0.62, f - 6, { w: 22 * s });
      }
      if (t >= T && t < T + 0.5) d4Burst(X, hitX + 9 * s, f - 44 * s, (14 + (t - T) * 30) * s, "#ffd24a", 1 - (t - T) / 0.5);
    },
    ui(X, t, L, sh) {
      d4Vig(X, L, "rgba(120,0,24,1)", t < T ? 0.3 : 0.55);
      const w = (sh._w = sh._w || (typeof o.word == "function" ? o.word() : o.word) || "💥");
      d4Rubber(X, L, t, T + 0.08, w, L.W / 2, L.h * 0.17, "#ffd24a", L.fs(62), -0.08);
      if (o.cap) cStamp(X, L, t, T + 1.3, o.cap, L.W / 2, L.h * 0.17 + L.fs(50), "#ffffff", L.fs(26));
    },
  };
}

// CONSEQUÊNCIA: retrato acinzentado e um carimbo de borracha
function shBrand(i, big, sub, col, lab) {
  const pos = (L) => ({ s: d4BS(L, L.land ? 0.64 : 0.4, L.land ? 0.34 : 0.6), cx: L.W / 2, cy: L.land ? L.b * 0.48 : L.h * 0.38 });
  return {
    lab: lab || big,
    d: 3.4,
    jump: 2.0,
    init: () => cSfx("bottom"),
    cam: (t, L) => ({ z: 1 + 0.06 * cEase(t / 3.4), x: L.W / 2, y: L.b / 2 }),
    bg(X, t, L) {
      const P0 = pos(L);
      cBgVoid(X, t, L, "#2b2638", P0.cx, P0.cy, 0);
    },
    draw(X, t, L, sh) {
      const P0 = pos(L);
      cCrop(X, i, "bust", P0.cx, P0.cy, P0.s, 0, 20);
      // a cor some do retrato depois do carimbo
      const g = 0.25 + 0.35 * cCl((t - 0.7) / 0.6);
      X.fillStyle = `rgba(28,24,40,${g})`;
      X.fillRect(P0.cx - 17 * P0.s, P0.cy - 23 * P0.s, 34 * P0.s, 46 * P0.s);
      if (cAt(sh, "st", t, 0.65)) {
        cSfx("thud");
        CINE.fl = 0.35;
        if (cMot()) CINE.shk = 0.7;
        cPart("dust", 14, P0.cx, P0.cy, { w: 14 * P0.s, h: 6 * P0.s });
      }
    },
    ui(X, t, L) {
      const P0 = pos(L);
      d4Vig(X, L, "rgba(0,0,0,1)", 0.6);
      d4Rubber(X, L, t, 0.65, big, L.W / 2, P0.cy + 4 * P0.s, col || "#ff2d55", L.fs(L.land ? 84 : 60), -0.14);
      if (sub) cStamp(X, L, t, 1.5, sub, L.W / 2, L.land ? L.h * 0.9 : L.h * 0.74, "#ffffff", L.fs(28));
    },
  };
}

// TRAIÇÃO / REVELAÇÃO: a cochicha no ouvido de c sobre b; b ouve, vira o rosto e a câmera bate três vezes
// o: { word, tag, lab, emoC }
function shWhisper(a, c, b, line, o) {
  o = o || {};
  const pc = cPace(),
    t0 = 0.7,
    ty = (line.length + 4) / (pc.cps * 0.8),
    rd = cRead(line),
    Tt = t0 + ty + rd * 0.85;
  const pos = (L) => {
    if (L.land) {
      const s = d4BS(L, 0.6, 0.28);
      return { s, cx: L.W * 0.66, ax: L.W * 0.66 - 19 * s, py: L.b * 0.44, sb: Math.round(s * 1.15), bx: L.W * 0.22, by: L.b * 0.58 };
    }
    const s = d4BS(L, 0.34, 0.48);
    return { s, cx: L.W * 0.64, ax: L.W * 0.64 - 19 * s, py: L.h * 0.42, sb: Math.round(s * 1.15), bx: L.W * 0.32, by: L.h * 0.77 };
  };
  return {
    lab: o.lab || "Cochicho",
    d: Tt + 2.0,
    jump: t0 + ty,
    init: () => cSfx("shade"),
    cam(t, L) {
      const P0 = pos(L),
        st = t < Tt ? 0 : t < Tt + 0.22 ? 1 : t < Tt + 0.44 ? 2 : 3,
        z = [1, 1.14, 1.3, 1.46][st],
        k = st / 3;
      return { z, x: cLerp(L.W / 2, P0.bx, k), y: cLerp(L.b / 2, P0.by - 4 * P0.sb, k) };
    },
    bg(X, t, L) {
      const P0 = pos(L);
      cBgWerk(X, t, L, 0);
      X.fillStyle = t < Tt ? "rgba(10,4,30,0.55)" : "rgba(40,0,20,0.62)";
      X.fillRect(-L.W, -L.b, L.W * 3, L.b * 3);
      cCone(X, (P0.cx + P0.ax) / 2, -20, P0.py + 26 * P0.s, 40 * P0.s, "#b49cff", 0.3);
    },
    draw(X, t, L, sh) {
      const P0 = pos(L),
        lean = cEase((t - 0.2) / 0.5) * 3 * P0.s;
      // as duas do cochicho
      cCrop(X, a, "bust", P0.ax + lean, P0.py + 2 * P0.s, P0.s, 2, 20);
      cCrop(X, c, "bust", P0.cx, P0.py, P0.s, 0, 20);
      d4Emo(X, t, t0 + ty * 0.7, o.emoC || "😮", P0.cx + 14 * P0.s, P0.py - 14 * P0.s, 8 * P0.s);
      // quem é traída: de frente, sem saber… e então vira o rosto
      const turned = t >= Tt;
      cCrop(X, b, "bust", P0.bx, P0.by, P0.sb, turned ? 2 : 0, 20);
      if (!turned) {
        X.fillStyle = "rgba(6,2,16,0.35)";
        X.fillRect(P0.bx - 17 * P0.sb, P0.by - 23 * P0.sb, 34 * P0.sb, 46 * P0.sb);
      }
      if (cAt(sh, "turn", t, Tt)) {
        cSfx("dun");
        CINE.fl = 0.3;
      }
      d4Emo(X, t, Tt + 0.6, o.emoB || "💢", P0.bx + 15 * P0.sb, P0.by - 14 * P0.sb, 8 * P0.sb);
    },
    ui(X, t, L) {
      const P0 = pos(L);
      if (t >= Tt) d4Vig(X, L, "rgba(120,0,24,1)", 0.55);
      if (o.tag) cChip(X, L, o.tag, "#b9a6d9");
      if (t < Tt + 0.1) {
        const w = L.land ? L.W * 0.44 : L.W - 40,
          x = L.land ? L.W * 0.44 : 20,
          y = L.land ? P0.py + 24 * P0.s : L.h * 0.12;
        cQuote(X, L, t, t0, line, x, y, w, "🤫 " + cNm(a).toUpperCase(), "#b9a6d9");
      }
      d4Rubber(X, L, t, Tt + 0.75, o.word || "TRAIÇÃO!", L.W / 2, L.land ? L.h * 0.16 : L.h * 0.13, "#ff2d55", L.fs(L.land ? 68 : 54), -0.1);
    },
  };
}

// PLANTÃO DA WERK ROOM: a TV liga, o letreiro entra, a manchete e depois a linha de apoio (uma coisa por vez)
// o: { ids:[...], sil: id em silhueta (suspeita), head, sub, tick, col, ic, lab }
function shNews(o) {
  const head = o.head || "",
    sub = o.sub || "",
    tH = 0.75,
    tS = tH + 0.6 + cRead(head) * 0.6,
    end = tS + sub.length / cPace().cps + cRead(sub) * 0.7 + 0.6,
    col = o.col || "#ff2d55";
  const box = (L) => (L.land ? { x: L.W * 0.12, y: L.h * 0.1, w: L.W * 0.76, h: L.h * 0.76 } : { x: 10, y: L.h * 0.1, w: L.W - 20, h: L.h * 0.68 });
  return {
    lab: o.lab || "Plantão",
    d: end,
    jump: tS + sub.length / cPace().cps,
    init: () => cSfx("news"),
    bg(X, t, L) {
      cBgWerk(X, t, L, 0.2);
      X.fillStyle = "rgba(4,0,10,0.72)";
      X.fillRect(-L.W, -L.b, L.W * 3, L.b * 3);
    },
    ui(X, t, L, sh) {
      const B = box(L),
        on = cOut(t / 0.3),
        hh = Math.max(3, B.h * on);
      // moldura da TV
      X.fillStyle = "#1a0f24";
      X.fillRect(B.x - 8, B.y - 8, B.w + 16, B.h + 16);
      X.save();
      X.beginPath();
      X.rect(B.x, B.y + (B.h - hh) / 2, B.w, hh);
      X.clip();
      // estúdio
      const g = X.createLinearGradient(0, B.y, 0, B.y + B.h);
      g.addColorStop(0, "#1b1046");
      g.addColorStop(1, "#4a0d3e");
      X.fillStyle = g;
      X.fillRect(B.x, B.y, B.w, B.h);
      X.globalAlpha = 0.08;
      X.fillStyle = "#ffffff";
      for (let k = -6; k < 14; k++) {
        X.beginPath();
        const x0 = B.x + k * B.w * 0.1 + ((t * 20) % (B.w * 0.1));
        X.moveTo(x0, B.y);
        X.lineTo(x0 + B.w * 0.04, B.y);
        X.lineTo(x0 - B.w * 0.12, B.y + B.h);
        X.lineTo(x0 - B.w * 0.16, B.y + B.h);
        X.fill();
      }
      X.globalAlpha = 1;
      // retratos de quem está na notícia
      const ids = (o.ids || []).filter((i) => cQ(i)).slice(0, 2),
        all = ids.concat(o.sil != null && cQ(o.sil) ? [o.sil] : []),
        n = all.length,
        s = Math.max(2, Math.floor(Math.min((B.h * 0.44) / 44, (B.w / Math.max(1, n)) * 0.8 / 32))),
        py = B.y + B.h * 0.33;
      all.forEach((i, k) => {
        const px = B.x + (B.w * (k + 0.5)) / n,
          sil = i === o.sil && !ids.includes(i);
        if (sil) {
          cSpr(X, i, 0, 20, px, py + 24 * s, s, 1, 0, 0, 0.96);
          cTxt(X, "?", px, py + 4 * s, "#ffd24a", Math.round(18 * s));
        } else cCrop(X, i, "bust", px, py, s, n == 2 ? (k ? 1 : 2) : 0, 20);
      });
      if (o.ic && L.land) d4Emo(X, t, 0.4, o.ic, B.x + B.w - 40, B.y + 70, 44);
      // selo PLANTÃO + AO VIVO
      const fs = L.fs(26);
      X.font = fs + "px VT323, monospace";
      const pw = X.measureText("PLANTÃO DA WERK ROOM").width + 24;
      X.fillStyle = col;
      X.fillRect(B.x + 12, B.y + 12, pw, fs + 10);
      cTxt(X, "PLANTÃO DA WERK ROOM", B.x + 24, B.y + 12 + fs * 0.9, "#ffffff", fs);
      if (Math.floor(t * 2) % 2 == 0) {
        X.fillStyle = "#ff2d55";
        X.beginPath();
        X.arc(B.x + pw + 30, B.y + 12 + (fs + 10) / 2, 6, 0, Math.PI * 2);
        X.fill();
      }
      cTxt(X, "AO VIVO", B.x + pw + 42, B.y + 12 + fs * 0.9, "#ffffff", fs);
      // manchete (entra deslizando) e depois a linha de apoio (digitada)
      const fh = L.fs(L.land ? 44 : 32),
        ly = B.y + B.h * 0.58;
      if (t >= tH) {
        const k = cOut((t - tH) / 0.35);
        X.save();
        X.translate((1 - k) * -B.w, 0);
        X.fillStyle = col;
        X.fillRect(B.x, ly, B.w * 0.96, fh * 1.25);
        X.fillStyle = "#000";
        X.fillRect(B.x, ly + fh * 1.25, B.w * 0.96, 3);
        X.font = fh + "px VT323, monospace";
        let hs = fh;
        while (hs > 16 && X.measureText(head).width > B.w * 0.9) {
          hs -= 2;
          X.font = hs + "px VT323, monospace";
        }
        cTxt(X, head, B.x + 16, ly + fh * 0.98, "#ffffff", hs);
        X.restore();
        if (cAt(sh, "hd", t, tH)) cSfx("hit");
      }
      if (sub && t >= tS) {
        const fsb = L.fs(L.land ? 28 : 24),
          n2 = Math.floor((t - tS) * cPace().cps),
          y2 = ly + fh * 1.25 + 6;
        X.font = fsb + "px VT323, monospace";
        const lines = cWrap(X, sub, B.w * 0.9 - 24);
        X.fillStyle = "#0b0214e0";
        X.fillRect(B.x, y2, B.w * 0.96, lines.length * fsb + 12);
        let left = n2;
        lines.forEach((l, k) => {
          const part = left >= l.length ? l : l.slice(0, Math.max(0, left));
          left -= l.length + 1;
          cTxt(X, part, B.x + 16, y2 + 6 + fsb * (k + 0.85), "#ffffff", fsb);
        });
      }
      // letreiro correndo
      if (o.tick) {
        const ft = L.fs(20),
          ty = B.y + B.h - ft - 8;
        X.fillStyle = "#000000d0";
        X.fillRect(B.x, ty, B.w, ft + 8);
        X.font = ft + "px VT323, monospace";
        const tw = X.measureText(o.tick).width,
          x = B.x + B.w - ((t * 80) % (tw + B.w));
        cTxt(X, o.tick, x, ty + ft * 0.9, "#ffd24a", ft);
      }
      // linhas de TV
      X.fillStyle = "rgba(0,0,0,0.12)";
      for (let y = B.y; y < B.y + B.h; y += 3) X.fillRect(B.x, y, B.w, 1);
      X.restore();
      if (t < 0.3) {
        X.fillStyle = "#ffffff";
        X.globalAlpha = 1 - on;
        X.fillRect(B.x, B.y + (B.h - hh) / 2, B.w, hh);
        X.globalAlpha = 1;
      }
    },
  };
}

// SUSPENSE antes do Brilho Duplo / Apagão Duplo: o holofote varre as duas, cada vez mais rápido
const D4_HOLD = ["Eu olhei para as duas por muito tempo…", "Queridas… o que eu vi hoje eu nunca tinha visto.", "Esta decisão não é fácil. Nunca é. Hoje, menos ainda.", "Eu poderia fazer o de sempre. Poderia…"];
function shHold(a, b, mode) {
  const ds = mode == "ds",
    line = P(D4_HOLD),
    t0 = 0.5,
    Ts = Math.max(3, t0 + line.length / cPace().cps + cRead(line) * 0.7),
    beats = [];
  for (let tb = 0.3, g = 0.95; tb < Ts; tb += g, g *= 0.8) beats.push(tb);
  const xs = (L) => (L.land ? [L.W * 0.42, L.W * 0.58] : [L.W * 0.3, L.W * 0.7]);
  return {
    lab: "A decisão da Madame",
    d: Ts + 1.1,
    jump: Ts,
    init: () => cSfx("roll"),
    cam: (t, L) => {
      const k = cEase(t / (Ts + 1));
      return { z: 1 + 0.14 * k, x: L.W / 2, y: cLerp(L.b / 2, d4Foot(L) - 36 * d4FS(L), k) };
    },
    bg(X, t, L) {
      cBgStage(X, t, L);
      X.fillStyle = "rgba(0,0,0,0.62)";
      X.fillRect(-L.W, -L.b, L.W * 3, L.b * 3);
    },
    draw(X, t, L, sh) {
      const s = d4FS(L),
        f = d4Foot(L),
        [xa, xb] = xs(L);
      if (t < Ts) {
        const ph = t * 2 + t * t * 0.9,
          x = (xa + xb) / 2 + (Math.sin(ph) * (xb - xa)) / 2;
        cCone(X, x, -20, f + 4, 64 * s, "#ffffff", 0.42);
      } else {
        const k = cOut((t - Ts) / 0.3);
        if (ds) {
          cCone(X, xa, -20, f + 4, 70 * s, "#ffd24a", 0.5 * k);
          cCone(X, xb, -20, f + 4, 70 * s, "#ffd24a", 0.5 * k);
        } else cCone(X, (xa + xb) / 2, -20, f + 4, 150 * s, "#6a7bd8", 0.3 * k);
      }
      cSpr(X, a, 0, 20, xa, f, s, 1, 0, 1);
      cSpr(X, b, 0, 21, xb, f, s, 1, 0, 1);
      if (cAt(sh, "stop", t, Ts)) {
        cSfx(ds ? "hit" : "bottom");
        CINE.fl = ds ? 0.4 : 0.15;
      }
      sh._last = d4Beats(sh, t, beats);
    },
    ui(X, t, L, sh) {
      d4Vig(X, L, "rgba(0,0,0,1)", 0.45 + 0.3 * d4Pulse(sh._last || 9));
      cChip(X, L, "🥁 A DECISÃO DA MADAME", "#ffd24a");
      const w = L.land ? L.W * 0.6 : L.W - 40;
      cQuote(X, L, t, t0, line, (L.W - w) / 2, L.land ? L.h * 0.12 : L.h * 0.1, w, "MADAME LANTEJOULA", "#ffd24a");
    },
  };
}

// DEPOIS DO BRILHO DUPLO: as duas pulando juntas sob chuva dourada
function shGold(a, b) {
  return {
    lab: "Fiquem e brilhem",
    d: 3.8,
    jump: 2.2,
    init: () => (cSfx("win"), (CINE.fl = 0.5)),
    bg(X, t, L) {
      cBgVoid(X, t, L, "#7a5200", L.W / 2, L.b * 0.5, 1);
    },
    draw(X, t, L, sh) {
      const s = L.land ? d4BS(L, 0.56, 0.24) : d4BS(L, 0.32, 0.4),
        y = L.land ? L.b * 0.54 : L.h * 0.42;
      [a, b].forEach((i, k) => {
        const x = L.W * (L.land ? (k ? 0.63 : 0.37) : k ? 0.72 : 0.28),
          hop = t < 2 ? -Math.abs(Math.sin(t * 7 + k * 1.4)) * 3 * s : 0;
        cCrop(X, i, "bust", x, y + hop, s, 0, t < 0.4 ? 20 : cPose(i));
      });
      if (cAt(sh, "c", t, 0.1)) cPart("conf", 110, L.W / 2, L.h * 0.05, { w: L.W * 0.45 });
      if (Math.random() < 0.35) cPart("spark", 1, R(L.W * 0.1, L.W * 0.9), R(L.h * 0.1, y));
      if (t > 0.3 && t < 2.6 && Math.random() < 0.1) cPart("conf", 4, R(0, L.W), -10, { w: 20 });
    },
    ui(X, t, L) {
      cStamp(X, L, t, 0.35, "FIQUEM E BRILHEM!", L.W / 2, L.h * 0.15, "#ffd24a", L.fs(L.land ? 64 : 48));
      cStamp(X, L, t, 1.4, "Um Brilho Duplo por temporada. Foi o de vocês.", L.W / 2, L.land ? L.h * 0.9 : L.h * 0.68, "#ffffff", L.fs(26));
    },
  };
}

// DEPOIS DO APAGÃO DUPLO: as duas atravessam a Werk Room juntas até a porta; uma fala de cada vez
function shExit2(a, b) {
  const la = (Q[a] && Q[a].b) || "",
    lb = (Q[b] && Q[b].b) || "",
    pc = cPace(),
    ta = 0.5,
    tb = ta + la.length / pc.cps + cRead(la),
    end = tb + lb.length / pc.cps + cRead(lb) + 0.6;
  return {
    lab: "Apaguem a luz",
    d: end,
    jump: tb + lb.length / pc.cps,
    init: () => cSfx("sash"),
    bg(X, t, L) {
      cBgWerk(X, t, L, t < end - 0.5 ? 0.7 : 0.7 * (1 - cCl((t - end + 0.5) / 0.4)));
      X.fillStyle = "rgba(8,10,30,0.35)";
      X.fillRect(-L.W, -L.b, L.W * 3, L.b * 3);
    },
    draw(X, t, L) {
      const p = cCl((t - 0.3) / (end - 0.6)),
        e = cEase(p),
        floor = L.land ? L.b - L.h * 0.07 : L.h * 0.63,
        s = cLerp(L.sF, L.sF * 0.42, e),
        gap = cLerp(L.land ? L.W * 0.1 : L.W * 0.16, 9 * s, e);
      [
        [a, -1],
        [b, 1],
      ].forEach(([i, sd], k) =>
        cSpr(X, i, t < 0.3 ? 0 : 3, t < 0.3 ? 20 : 10 + ((Math.floor(p * 12) + k * 3) % 8), L.W / 2 + sd * gap, cLerp(floor, L.yF, e), s, 1 - cCl((p - 0.88) / 0.12), 0, 1),
      );
      if (Math.random() < 0.05) cPart("dust", 1, R(0, L.W), R(0, L.yF));
    },
    ui(X, t, L) {
      const x = L.land ? L.W * 0.25 : 20,
        w = L.land ? L.W * 0.5 : L.W - 40,
        y = L.h * 0.76;
      if (t < tb) cQuote(X, L, t, ta, la, x, y, w, cNm(a).toUpperCase(), cCol(a));
      else cQuote(X, L, t, tb, lb, x, y, w, cNm(b).toUpperCase(), cCol(b));
    },
  };
}

// FLASHBACK em sépia: "semana passada ela estava no bottom"
function shBack(i, what) {
  const pos = (L) => ({ s: d4BS(L, L.land ? 0.6 : 0.4, L.land ? 0.32 : 0.6), cx: L.W / 2, cy: L.land ? L.b * 0.5 : L.h * 0.4 });
  return {
    lab: "Semana passada",
    d: 2.9,
    jump: 1.7,
    init: () => cSfx("rec"),
    bg(X, t, L) {
      const P0 = pos(L);
      cBgVoid(X, t, L, "#4a3a28", P0.cx, P0.cy, 0);
    },
    draw(X, t, L) {
      const P0 = pos(L);
      cCrop(X, i, "bust", P0.cx, P0.cy, P0.s, 0, 20);
      X.fillStyle = "rgba(112,84,40,0.42)";
      X.fillRect(-L.W, -L.b, L.W * 3, L.b * 3);
      // grão de filme
      X.fillStyle = "rgba(255,240,210,0.25)";
      for (let k = 0; k < 40; k++) X.fillRect(R(0, L.W), R(0, L.b), 2, 2);
      if (Math.random() < 0.2) X.fillRect(R(0, L.W), 0, 1, L.b);
    },
    ui(X, t, L) {
      const P0 = pos(L);
      d4Vig(X, L, "rgba(20,10,0,1)", 0.7);
      cChip(X, L, "⏪ SEMANA PASSADA", "#d9b77a");
      d4Rubber(X, L, t, 0.5, what || "BOTTOM", L.W / 2, P0.cy + 6 * P0.s, "#ff2d55", L.fs(L.land ? 80 : 58), -0.1);
      cStamp(X, L, t, 1.5, "E hoje…", L.W / 2, L.land ? L.h * 0.9 : L.h * 0.72, "#ffffff", L.fs(34));
    },
  };
}

// A COROADA sozinha: close dourado com a coroa, para fechar a temporada
function shReign(i) {
  const sub = `${cNm(i)} · ${snLbl()}`;
  return {
    lab: "Parabrilhos!",
    d: 4,
    jump: 2.4,
    init: () => (cSfx("cheer"), (CINE.fl = 0.45)),
    cam: (t, L) => ({ z: 1 + 0.08 * cEase(t / 4), x: L.W / 2, y: L.b / 2 }),
    bg(X, t, L) {
      cBgVoid(X, t, L, "#8a5e00", L.W / 2, L.land ? L.b * 0.52 : L.h * 0.42, 1);
    },
    draw(X, t, L, sh) {
      const s = d4BS(L, L.land ? 0.62 : 0.4, L.land ? 0.34 : 0.6),
        cx = L.W / 2,
        cy = L.land ? L.b * 0.54 : L.h * 0.42;
      cCrop(X, i, "bust", cx, cy, s, 0, cPose(i));
      const k = cOut(t / 0.6);
      X.font = Math.round(14 * s) + "px VT323, serif";
      X.textAlign = "center";
      X.fillText("👑", cx, cLerp(cy - 60 * s, cy - 18 * s, k));
      if (cAt(sh, "c", t, 0.2)) cPart("conf", 120, cx, L.h * 0.05, { w: L.W * 0.45 });
      if (Math.random() < 0.3) cPart("spark", 1, cx + R(-18, 18) * s, cy + R(-22, 22) * s);
    },
    ui(X, t, L) {
      cStamp(X, L, t, 0.5, "PARABRILHOS!", L.W / 2, L.h * 0.14, "#ffd24a", L.fs(L.land ? 66 : 50));
      cStamp(X, L, t, 1.4, sub, L.W / 2, L.land ? L.h * 0.92 : L.h * 0.72, "#ffffff", L.fs(30));
    },
  };
}

// ================= FALAS DOS CONFLITOS =================
const D4L = {
  shout: {
    debochada: ["Cansei do seu teatrinho. Acabou!", "Você vai engolir cada palavra!"],
    caótica: ["CHEGA! Eu não aguento mais você!", "Segura a minha peruca, que eu vou!"],
    dramática: ["Você destruiu tudo o que eu construí!", "Eu avisei! EU AVISEI!"],
    vaidosa: ["Ninguém me humilha. NINGUÉM!", "Você estragou o meu look pela última vez!"],
    misteriosa: ["Eu esperei a temporada inteira por isso.", "Agora você vai saber quem eu sou."],
    festeira: ["Acabou a festa pra você!", "Você passou de todos os limites!"],
    raiz: ["Eu engoli calada até hoje. Hoje não!", "Lá de onde eu venho, isso se resolve agora!"],
    doce: ["Eu fui boa com você! Boa demais!", "Você me machucou pela última vez!"],
  },
  // a sala reagindo a uma agressão
  room: [
    ["😱", "GENTE, SEPARA!"],
    ["😨", "Chama a produção!"],
    ["🫢", "Ela não fez isso…"],
    ["🙄", "Eu avisei que ia dar nisso."],
    ["😳", "Alguém filmou? Filmaram, né?"],
  ],
  // última frase de quem é expulsa
  exit: {
    debochada: "Podem me tirar daqui. A audiência vai comigo.",
    caótica: "Valeu a pena? Valeu. Mais ou menos. Não.",
    dramática: "Vocês vão lembrar de mim. Pelo motivo errado, mas vão.",
    vaidosa: "Saio linda. Isso ninguém me tira.",
    misteriosa: "Isso não acabou. Nada acaba.",
    festeira: "Fui expulsa da festa. Que ironia.",
    raiz: "Errei. Vou pra casa de cabeça baixa.",
    doce: "Eu… eu não sou assim. Me desculpem.",
  },
  // cochicho de quem trai (sobre {b})
  whisper: ["Cá entre nós: a {b} não é confiável. Nunca foi.", "Eu só fingi ser amiga da {b}. Agora ela não me serve mais.", "Se a {b} cair no bottom, eu voto nela. Sem pensar duas vezes.", "Sabe aquela aliança com a {b}? Acabou. Ela só não sabe ainda.", "A {b} acha que somos amigas. Coitada."],
  // resposta de quem ouviu (para {a})
  heard: ["Eu ouvi. Eu ouvi TUDO, {a}.", "Repete. Repete olhando na minha cara.", "Então é assim, {a}? Depois de tudo?", "Pode cochichar mais alto. Eu já sei de tudo."],
  // pacto de batom quebrado (fala para {me})
  pact: ["Você prometeu, {me}. Olhando nos meus olhos.", "Promessa de batom não se quebra. Você quebrou.", "Guardei o seu segredo. Você não guardou a sua palavra."],
  // barraco: [quem começa, quem responde]
  brx: [
    ["Para de me copiar, {b}! Até a peruca!", "Copiar você? Eu tenho bom gosto, querida."],
    ["Você riu do meu look na frente de todo mundo!", "Eu ri do look. Imagina se eu risse de você."],
    ["Quem mexeu na minha bancada foi você, {b}!", "Prova! Prova, se tiver coragem!"],
    ["Você só está aqui por causa da edição!", "E você só está aqui porque a Madame teve pena!"],
    ["Fala de mim pelas costas de novo, {b}. Fala!", "Falo na cara. Seu contorno tá torto."],
  ],
};
// o tipo de golpe, lido do painel da agressão (season.js escreve a frase)
function d4HitWord() {
  const h = (typeof A != "undefined" && A && A.innerHTML) || "";
  if (/peruca/.test(h)) return "ARRANCOU A PERUCA!";
  if (/empurrou/.test(h)) return "EMPURRÃO!";
  if (/spray/.test(h)) return "SPRAY NA CARA!";
  if (/partiu/.test(h)) return "PARTIU PRA CIMA!";
  return "AGRESSÃO!";
}

// ================= GANCHOS =================
// injeção: um gancho pode pedir planos antes/depois da próxima cena que o jogo abrir
{
  const cp0 = cinePlay;
  cinePlay = function (shots, ttl, done) {
    const j = D4.inj;
    if (j && !j.used) {
      j.used = 1;
      shots = (j.pre || []).concat(shots || [], j.post || []);
    }
    return cp0.call(this, shots, ttl, done);
  };
}
function d4With(pre, post, fn) {
  const j = (D4.inj = { pre: pre || [], post: post || [], used: 0 });
  try {
    return fn();
  } finally {
    if (D4.inj === j) D4.inj = null;
    D4.used = j.used;
  }
}
// orçamento: cenas essenciais sempre; as outras, no máximo 1 extra por episódio (e ainda passam pelo cineCan)
const d4Ep = () => (S.d4 = S.d4 && S.d4.ep === S.ep ? S.d4 : { ep: S.ep, n: 0 });
function d4Can(imp, p) {
  if (!S || !S.qs || typeof CFG == "undefined" || !CFG.cine) return false;
  const e = d4Ep();
  if (imp < 3 && e.n >= 1) return false;
  if (!cineCan(imp, p)) return false;
  e.n++;
  return true;
}
const d4Temp = (i) => (typeof cTemp == "function" ? cTemp(i) : "doce");

// ---------- AGRESSÃO: frente a frente → grito → golpe → a sala para ----------
function d4Aggro(i) {
  const me = S.me,
    others = S.qs.filter((x) => x !== i && x !== me),
    rel = (x) => (typeof syRel == "function" ? syRel(x, me) : "neu"),
    watch = others
      .slice()
      .sort((x, y) => (rel(y) == "ally" || rel(y) == "rom" ? 1 : 0) - (rel(x) == "ally" || rel(x) == "rom" ? 1 : 0))
      .slice(0, 3),
    rx = watch.map((x, k) => [x].concat(D4L.room[(k + (S.ep || 0)) % D4L.room.length]));
  const shout = P(D4L.shout[d4Temp(i)] || D4L.shout.doce);
  cinePlay(
    [
      shStandoff(i, me, { tag: "💥 WERK ROOM", title: "PERDEU A CABEÇA", lab: "Agressão" }),
      shSay(i, shout, { vs: me, shout: 1, lab: cNm(i) }),
      shHit(i, me, { word: d4HitWord, cap: "As outras correm para separar.", lab: "O golpe" }),
      rx.length ? shRx(rx, "A sala parou", "A PRODUÇÃO ENTRA!", "#ff2d55") : null,
    ],
    "Agressão na Werk Room",
  );
}
{
  const ag0 = aggress;
  aggress = function (i) {
    const had = S && S.agg;
    const r = ag0.apply(this, arguments);
    try {
      if (S && S.agg && S.agg.i === i && !had && Q[i] && d4Can(3)) d4Aggro(i);
    } catch (e) {
      console.error("[drama] agressão", e);
    }
    return r;
  };
}
// ---------- EXPULSÃO: a Madame decide, o carimbo bate, ela sai pela porta ----------
{
  const ex0 = expelScr;
  expelScr = function (i, why, txt) {
    const r = ex0.apply(this, arguments);
    try {
      if (Q[i] && d4Can(3)) {
        const h = (A && A.innerHTML) || "",
          m = h.match(/Madame Lantejoula:<\/b>\s*“([^”]+)”/),
          line = m ? m[1] : "Aqui é uma competição de talento, não um ringue.",
          host = shCritHost(line);
        host.lab = "A Madame decide";
        cinePlay([host, shBrand(i, "EXPULSA", why == "trapaça" ? "Trapaça comprovada pela produção." : "Agressão física na Werk Room.", "#ff2d55", "Expulsa"), shExit(i, D4L.exit[d4Temp(i)] || D4L.exit.doce)], "Expulsão");
      }
    } catch (e) {
      console.error("[drama] expulsão", e);
    }
    return r;
  };
}
// ---------- DESISTÊNCIA: plantão e a saída pela porta ----------
{
  const qu0 = quit;
  quit = function (q, msg) {
    const r = qu0.apply(this, arguments);
    try {
      if (Q[q] && d4Can(3)) {
        const love = /amor|dupla/i.test(msg || "");
        cinePlay(
          [
            shNews({ ids: [q], head: `${cNm(q).toUpperCase()} DESISTIU`, sub: love ? "Sem a sua dupla, ela escolheu ir embora." : "Ela deixou a competição no meio da semana.", tick: "A Werk Room está em silêncio · As colegas foram pegas de surpresa · A produção confirmou a saída", col: "#6a7bd8", ic: love ? "💔" : "😢", lab: "Desistência" }),
            shExit(q, String(msg || "").replace(/^\S*💔\s*/, "")),
          ],
          "Desistência",
        );
      }
    } catch (e) {
      console.error("[drama] desistência", e);
    }
    return r;
  };
}
// ---------- ELIMINAÇÃO: Brilho Duplo, Apagão Duplo e o pacto de batom quebrado ----------
{
  const el1 = elim;
  elim = function (w, l, t) {
    const self = this,
      args = arguments;
    let pre = [],
      post = [],
      solo = null;
    try {
      if (!CINE.pend && S && !S.fn && S.ls && S.ls.length == 2 && typeof CFG != "undefined" && CFG.cine) {
        const [a, b] = S.ls;
        if (t == "ds") {
          pre = [shHold(a, b, "ds")];
          post = [shGold(a, b)];
        } else if (t == "dx") {
          pre = [shHold(a, b, "dx")];
          post = [shExit2(a, b)];
        } else if (t == "as") {
          // asout acabou de registrar a promessa quebrada (lg) antes de chamar elim
          const lst = (S.log || []).slice(-3).reverse().find((e) => e && e[1] == "Você quebrou a promessa! Não esqueço.");
          if (lst && Q[lst[0]] && lst[0] !== S.me) {
            const q = lst[0];
            solo = [shSay(q, d4F(P(D4L.pact), { me: d4N1(S.me) }), { vs: S.me, turn: "PROMESSA QUEBRADA", lab: cNm(q), tag: "💄 O PACTO DO BATOM" })];
            post = solo;
          }
        }
      }
    } catch (e) {
      console.error("[drama] eliminação", e);
    }
    if (!pre.length && !post.length) return el1.apply(self, args);
    const r = d4With(pre, post, () => el1.apply(self, args));
    try {
      if (!D4.used && solo && d4Can(3)) cinePlay(solo, "O pacto do batom");
    } catch (e) {}
    return r;
  };
}
// ---------- VOLTA POR CIMA: 4.1 · a lembrança agora fica no recap5.js (cineFoc → shF5, com fato real e no máximo 1 por episódio) ----------
// ---------- COROAÇÃO: depois do palco, a coroada sozinha ----------
{
  const cr1 = crown;
  crown = function (w, l) {
    const self = this,
      args = arguments;
    try {
      if (Q[w] && typeof CFG != "undefined" && CFG.cine) return d4With([], [shReign(w)], () => cr1.apply(self, args));
    } catch (e) {
      console.error("[drama] coroa", e);
    }
    return cr1.apply(self, args);
  };
}

// ================= DIRETOR DE DRAMA (início de cada episódio) =================
// Os acontecimentos ficam anotados em S.d4p; na primeira Werk Room do episódio o diretor escolhe UM.
const d4Push = (o) => {
  if (!S) return;
  o.ep = S.ep;
  (S.d4p = S.d4p || []).push(o);
  if (S.d4p.length > 8) S.d4p.splice(0, S.d4p.length - 8);
};
// traições da crônica (amizade que azedou)
{
  const sc0 = syChr;
  syChr = function (k, o) {
    const e = sc0.apply(this, arguments);
    try {
      if (e && k == "f2r" && e.a != null && e.b != null) d4Push({ k: "f2r", a: e.a, b: e.b });
    } catch (x) {}
    return e;
  };
}
// sabotagens e romance anunciados quando o episódio vira
{
  const nx0 = nxt;
  nxt = function () {
    const n0 = (S && S.log ? S.log.length : 0),
      hd0 = S && S.hd;
    const r = nx0.apply(this, arguments);
    try {
      (S.log || []).slice(n0).forEach(([, t]) => {
        const m = /^🧨 (.+) sabotou (.+) nos bastidores!$/.exec(t || "");
        if (m) {
          const ti = Q.findIndex((q) => q.n == m[1]),
            vi = Q.findIndex((q) => q.n == m[2]);
          if (ti >= 0 && vi >= 0) d4Push({ k: "sab", t: ti, v: vi });
        } else if (/^🧨 Alguém mexeu nas suas coisas/.test(t || "")) d4Push({ k: "mysab", x: S.sus });
      });
      if (S.hd && !hd0) d4Push({ k: "hd", a: S.hd[0], b: S.hd[1] });
    } catch (e) {
      console.error("[drama] episódio", e);
    }
    return r;
  };
}
function d4Dir() {
  if (!S || !S.qs || CINE.on || S.fn || S.ep < 1 || S.spec) return;
  if (!(typeof WD != "undefined" && WD && WD.cfg && WD.cfg.kind == "werk")) return;
  const e = d4Ep();
  if (e.dir) return;
  e.dir = 1;
  const pend = (S.d4p || []).filter((p) => S.ep - p.ep <= 1),
    me = S.me,
    C = [];
  S.d4p = [];
  pend.forEach((p) => {
    if (p.k == "f2r" && syIn(p.a) && syIn(p.b)) C.push([p.a === me || p.b === me ? 5 : 3, p]);
    if (p.k == "sab" && syIn(p.t) && syIn(p.v)) C.push([p.v === me || p.t === me ? 4.5 : 4, p]);
    if (p.k == "mysab" && syIn(me)) C.push([3.5, p]);
    if (p.k == "hd" && syIn(p.a) && syIn(p.b)) C.push([4.2, p]);
  });
  if (S.dr && S.drs !== S.ep && syIn(S.dr[0]) && syIn(S.dr[1])) {
    const riv = (S.pr || []).some((q) => q.includes(S.dr[0]) && q.includes(S.dr[1]));
    C.push([riv ? 3.2 : 1.2, { k: "dr", a: S.dr[0], b: S.dr[1] }]);
  }
  if (!C.length) return;
  C.sort((x, y) => y[0] - x[0]);
  const [w, p] = C[0];
  if (!d4Can(w >= 3 ? 2 : 1, 0.45)) return;
  const shots = d4Shots(p);
  if (shots && shots.length) cinePlay(shots, { f2r: "Traição", sab: "Sabotagem", mysab: "Sabotagem", hd: "Romance", dr: "Barraco" }[p.k] || "Drama");
}
function d4Shots(p) {
  const me = S.me;
  if (p.k == "f2r") {
    // quem trai cochicha com uma terceira; a traída ouve
    const [x, y] = p.a === me ? [p.b, me] : p.b === me ? [p.a, me] : Math.random() < 0.5 ? [p.a, p.b] : [p.b, p.a],
      conf = S.qs.filter((z) => z !== x && z !== y && z !== me),
      c = conf.find((z) => typeof syRel == "function" && syRel(x, z) == "ally") ?? P(conf);
    if (c == null) return null;
    const wl = d4F(P(D4L.whisper), { b: d4N1(y) }),
      hl = d4F(P(D4L.heard), { a: d4N1(x) });
    return [shWhisper(x, c, y, wl, { tag: "🤫 BASTIDORES", word: "TRAIÇÃO!", lab: "O cochicho" }), shSay(y, hl, { vs: x, shout: 1, lab: d4Nm(y) })];
  }
  if (p.k == "sab") {
    return [
      shNews({ ids: [p.v], sil: p.t, head: "SABOTAGEM NOS BASTIDORES", sub: `Alguém mexeu nas coisas de ${d4N1(p.v)}. A produção desconfia de alguém próximo.`, tick: "As câmeras do camarim estavam desligadas · Ninguém assume nada · A Werk Room está dividida", ic: "🧨", lab: "Sabotagem" }),
      shSay(p.v, P(["Quem fez isso vai pagar caro.", "Eu sei quem foi. Eu SEI.", "Pode mexer no meu look. No meu talento, ninguém mexe."]), { shout: 1, tag: "🧨 SABOTAGEM", lab: d4Nm(p.v) }),
    ];
  }
  if (p.k == "mysab") {
    return [shNews({ ids: [me], sil: p.x != null && Q[p.x] ? p.x : null, head: "MEXERAM NAS SUAS COISAS", sub: "Sumiu um pedaço do seu look. E ninguém viu nada. Ou viu?", tick: "Investigue na Werk Room · Desconfie de quem anda longe de você · A produção não comenta", ic: "🧨", lab: "Sabotagem" })];
  }
  if (p.k == "hd") {
    return [shNews({ ids: [p.a, p.b], head: "ROMANCE NA WERK ROOM", sub: `${d4N1(p.a)} e ${d4N1(p.b)} estão apaixonadas. Se uma sair, a outra vai junto.`, tick: "Dupla Coração · Elas dividem a nota e o destino · A Madame aprovou", col: "#ff6fae", ic: "💞", lab: "Dupla Coração" })];
  }
  if (p.k == "dr") {
    const [l1, l2] = P(D4L.brx),
      w = S.qs.filter((z) => z !== p.a && z !== p.b && z !== me).slice(0, 2),
      rx = w.map((z, k) => [z, ["🍿", "😬"][k], ["Pega a pipoca.", "Gente, calma…"][k]]);
    return [
      shStandoff(p.a, p.b, { tag: "🔥 WERK ROOM", title: "BARRACO!", lab: "Barraco" }),
      shSay(p.a, d4F(l1, { b: d4N1(p.b) }), { vs: p.b, side: "l", shout: 1 }),
      shSay(p.b, d4F(l2, { b: d4N1(p.a) }), { vs: p.a, side: "r" }),
      rx.length ? shRx(rx, "A sala assiste", "E AGORA?", "#ff4f6a") : null,
    ];
  }
  return null;
}
{
  const wk4 = werk;
  werk = function () {
    const r = wk4.apply(this, arguments);
    try {
      if (S && S.ep >= 1 && !(S.d4 && S.d4.ep === S.ep && S.d4.dir)) setTimeout(() => {
        try {
          d4Dir();
        } catch (e) {
          console.error("[drama] diretor", e);
        }
      }, 700);
    } catch (e) {}
    return r;
  };
}

// ================= FRASES DE ENTRADA =================
// Cada queen recebe um TOM (do temperamento, ajustado pelas notas e pelo histórico) e uma frase desse tom.
// Os tons se espalham pelo elenco (ninguém repete demais) e nenhuma frase se repete.
const D4_TONE = {
  debochada: ["arrogancia", "humor", "misterio"],
  caótica: ["humor", "inseguranca", "teatral"],
  dramática: ["teatral", "inseguranca", "arrogancia"],
  vaidosa: ["arrogancia", "confianca", "teatral"],
  misteriosa: ["misterio", "confianca", "teatral"],
  festeira: ["humor", "confianca", "teatral"],
  raiz: ["confianca", "inseguranca", "humor"],
  doce: ["inseguranca", "humor", "confianca"],
};
const D4_ENT = {
  humor: [
    "Boa noite! Vim pela coroa, mas aceito também o lanche.",
    "Gastei o aluguel nesse look. Agora eu PRECISO ganhar.",
    "Minha mãe pediu pra eu não passar vergonha. Já começou mal.",
    "Sou famosa em {cid}. Na minha rua. Num lado da rua.",
    "Trouxe três perucas, duas desculpas e nenhuma vergonha.",
    "Se eu tropeçar, finjam que foi coreografia, tá?",
    "Doze horas de ônibus desde {cid}. A maquiagem aguentou. Eu não.",
    "Prometi pra terapeuta que não ia chorar na entrada. Vamos ver.",
  ],
  confianca: [
    "Eu não vim participar. Vim terminar.",
    "Podem anotar: {hab} desta temporada tem nome e sobrenome.",
    "Treinei a vida inteira pra esses dez segundos de porta.",
    "Saí de {cid} com um plano. Ele termina com uma coroa.",
    "Pressão? Pressão é o salto. O resto eu tiro de letra.",
    "Respira, Werk Room. Vai ficar tudo bem. Pra mim.",
    "Cheguei pronta. Pronta de verdade.",
  ],
  arrogancia: [
    "Olhei o elenco. Dormi tranquila.",
    "Desculpem o atraso. A coroa demorou pra se arrumar pra mim.",
    "Não vim fazer amizade. Vim fazer história.",
    "Eu acenaria, mas vocês estão abaixo da minha linha de visão.",
    "Alguém avisa as meninas que a vaga na final já tem dona?",
    "Podem tirar foto. Daqui a pouco eu começo a cobrar.",
    "{cid} mandou a melhor. As outras cidades mandaram vocês.",
  ],
  teatral: [
    "Que se abram as cortinas… Ah, já abriram? Então que se curvem.",
    "Eu não entro. Eu aconteço.",
    "Cada passo meu tem trilha sonora. Vocês só não ouvem ainda.",
    "Esta porta esperou por mim a vida inteira. E eu por ela.",
    "Luz, por favor! Mais! MAIS! Agora sim.",
    "Trago {cid} no peito e o drama na ponta do cílio.",
    "Se eu cair, caio em câmera lenta. E aplaudida.",
  ],
  inseguranca: [
    "Oi… é aqui mesmo? Achei que iam me barrar na porta.",
    "Tô fingindo que não tô tremendo. Tá funcionando?",
    "Todo mundo aqui é tão… brilhante. Eu trouxe o que deu.",
    "Se eu esquecer o meu nome, alguém me lembra?",
    "Ensaiei uma frase de efeito no caminho. Esqueci.",
    "Em {cid} eu me achava grande. Essa sala é maior.",
  ],
  misterio: [
    "Boa noite. Para mim, é sempre noite.",
    "Eu sei um segredo de cada uma aqui. Ainda não decidi o que fazer com eles.",
    "Vocês não me viram chegar. Ninguém vê.",
    "Não sou de falar. Sou de acontecer.",
    "Dizem que eu vim de {cid}. Eu não confirmo.",
    "A coroa me chamou pelo nome. Eu só atendi.",
  ],
};
// habilidade mais forte: [tom, frase]
const D4_HAB = {
  hum: [["humor", "Trouxe piada pronta. Inclusive sobre vocês."], ["confianca", "Me deem um microfone e cinco minutos. O resto é história."], ["arrogancia", "A mais engraçada da sala? Eu. A segunda? Ninguém chegou perto."]],
  cos: [["confianca", "Esse look? Costurei ontem. No ônibus. Sem errar um ponto."], ["arrogancia", "Minha agulha é mais afiada que a língua de vocês."], ["teatral", "Cada ponto deste vestido tem uma lágrima e um sonho."]],
  dan: [["confianca", "Cinco, seis, sete, oito… pronto, já ganhei o aquecimento."], ["humor", "Meus pés estão aquecidos. Meus joelhos, nem tanto."], ["arrogancia", "Se tiver prova de dança, podem ir fazendo as malas."]],
  atu: [["teatral", "Ensaiei esta entrada quarenta vezes. Parece natural?"], ["misterio", "Vocês nunca vão saber quando eu estou atuando."], ["confianca", "Me deem um papel e eu devolvo um prêmio."]],
  pas: [["arrogancia", "Abram caminho: a passarela é a minha sala de estar."], ["confianca", "Eu não ando. Eu desfilo até no mercado."], ["teatral", "A passarela chora quando eu saio dela."]],
  lip: [["confianca", "Pode botar qualquer música. Eu sei a letra. E a coreografia."], ["arrogancia", "Lip sync? Por mim, podia ser toda semana."], ["humor", "Não sei cantar, mas dublo até o hino do meu time."]],
};
// habilidade mais fraca (insegurança ou humor sobre ela)
const D4_LOW = {
  hum: [["inseguranca", "Me pediram pra ser engraçada. Eu ri de nervoso. Conta?"], ["humor", "Piada não é comigo. Eu sou a piada, às vezes."]],
  cos: [["inseguranca", "Só peço uma coisa: que a primeira prova não seja de costura."], ["humor", "Costura? Eu prendo tudo com fita dupla-face e fé."]],
  dan: [["inseguranca", "Se tiver coreografia no primeiro dia, me segurem."], ["humor", "Dançar eu não sei. Mas tropeço com muita convicção."]],
  atu: [["inseguranca", "Atuar? Eu mal consigo fingir que tô calma agora."], ["humor", "Já atuei uma vez. Fiz a árvore. Esqueci a fala da árvore."]],
  pas: [["inseguranca", "Salto quinze e passarela. Rezem por mim."], ["humor", "Na passarela eu sou um perigo. Para mim mesma."]],
  lip: [["inseguranca", "Rezando pra não cair no lip sync. Eu esqueço até a letra do parabéns."], ["humor", "Lip sync? Eu mexo a boca. Às vezes na hora certa."]],
};
// estilo drag (persona)
const D4_STY = [
  [/alta-costura|costura/, [["arrogancia", "Alta-costura não se explica. Se aplaude de joelhos."], ["confianca", "Tecido de Paris, linha de {cid}. A mistura perfeita."]]],
  [/comedi|improv|caótic/, [["humor", "Eu sou a comediante. O resto do elenco é a plateia."], ["humor", "Improviso é a minha especialidade. Inclusive esta entrada."]]],
  [/funk|pop|y2k|dançarina/, [["confianca", "O baile chegou e trouxe o grave."], ["humor", "Funk, glitter e um pouco de dor nas costas."]]],
  [/folclore|sertan/, [["confianca", "Trago o sertão no salto e o futuro na peruca."], ["teatral", "Cada lantejoula minha conta uma lenda."]]],
  [/drama|teatral|atriz|novela|vilã/, [["teatral", "O primeiro ato começa agora. Spoiler: eu venço no terceiro."], ["inseguranca", "Dizem que eu sou exagerada. Eu choro só de ouvir isso."]]],
  [/terror|gótic/, [["misterio", "Não se assustem. Ainda."], ["misterio", "Trouxe um caixão de lantejoulas. Alguém vai precisar."]]],
  [/carnaval|maximal/, [["humor", "Menos é mais? Nunca ouvi falar."], ["teatral", "Vim com a escola de samba inteira. Ela só ficou presa na porta."]]],
  [/realeza|camp/, [["arrogancia", "Podem me chamar de Vossa Majestade. Ou de vencedora, tanto faz."], ["humor", "Sou da realeza. Do reino de {cid}, mas é realeza."]]],
  [/diva/, [["arrogancia", "Uma diva não entra. Uma diva é recebida."], ["confianca", "Diva não é estilo. É profissão."]]],
  [/dublagem/, [["confianca", "Rainha da dublagem não pede música. Escolhe."], ["arrogancia", "Me coloquem no lip sync. Por favor. Eu imploro."]]],
  [/anos 80|glamour/, [["teatral", "Ombreira, laquê e atitude: os anos oitenta não morreram. Vim buscá-los."], ["confianca", "Glamour não sai de moda. Eu sou a prova."]]],
];
// histórico no Hall da Fama (temporadas anteriores neste aparelho)
const D4_VET = {
  crown: [["arrogancia", "Já fui coroada na temporada {cs}. Voltei porque a coroa sentiu saudade."], ["confianca", "Campeã da temporada {cs}. Vim provar que não foi sorte."]],
  fin: [["confianca", "Bati na trave na temporada {pss}. Dessa vez a bola entra."], ["teatral", "Fiquei a um passo da coroa na temporada {pss}. Vim dar esse passo."]],
  out: [["teatral", "Apaguei a luz na temporada {pss}. Voltei pra acender de novo."], ["inseguranca", "Da última vez eu saí cedo. Dessa vez eu fico. Eu acho."], ["humor", "Voltei! Sim, de novo. Não, eu não aprendi nada."]],
  exp: [["arrogancia", "Me expulsaram uma vez. Pelo visto não foi suficiente."], ["humor", "Prometi pra produção que vou me comportar. Mentira."]],
};
const D4_HABN = { hum: "humor", cos: "costura", dan: "dança", atu: "atuação", pas: "passarela", lip: "dublagem" };
function d4Vet(i) {
  try {
    if (typeof hofQ != "function" || typeof qKey != "function") return null;
    const g = hofQ()[qKey(Q[i])];
    if (!g) return null;
    const prev = g.e.filter((x) => x.ss !== S.sn);
    if (!prev.length) return null;
    const last = prev[prev.length - 1],
      cr = prev.filter((x) => (x.pl || "").includes("Venc")),
      best = Math.min.apply(null, prev.map((x) => (x.pos == null || isNaN(+x.pos) ? 99 : +x.pos)));
    return { cat: cr.length ? "crown" : prev.some((x) => (x.pl || "").includes("Expulsa")) ? "exp" : best <= 3 || (last.pl || "").includes("Finalista") ? "fin" : "out", cs: cr.length ? cr[cr.length - 1].ss : null, pss: last.ss };
  } catch (e) {
    return null;
  }
}
{
  const cl0 = cineLines;
  cineLines = function (ids) {
    try {
      const out = {},
        used = new Set(),
        cnt = {},
        cap = Math.max(2, Math.ceil(ids.length / 4)),
        tones = {};
      ids.forEach((i) => {
        const b = bio(i) || {},
          sk = Q[i].s || {},
          ks = Object.keys(D4_HABN)
            .filter((k) => sk[k] != null)
            .sort((x, y) => sk[y] - sk[x]),
          top = ks[0],
          low = ks[ks.length - 1],
          v = d4Vet(i),
          sty = (Q[i].p || "").toLowerCase(),
          hv = (k) => hsh(Q[i].n + "|" + (S.sn || 0) + "|" + k);
        let pref = (D4_TONE[b.temp] || D4_TONE.doce).slice();
        const front = (t) => (pref = [t].concat(pref.filter((x) => x !== t)));
        if (sk[low] <= 45 && /doce|raiz|caótica|dramática|festeira/.test(b.temp || "")) front("inseguranca");
        if (sk[top] >= 92) front(/vaidosa|debochada/.test(b.temp || "") ? "arrogancia" : "confianca");
        if (v && v.cat == "crown") front(/doce|raiz/.test(b.temp || "") ? "confianca" : "arrogancia");
        const tone = pref.find((t) => (cnt[t] || 0) < cap) || Object.keys(D4_ENT).find((t) => (cnt[t] || 0) < cap) || pref[0];
        const fill = (s) =>
          d4F(s, { cid: b.cid || "longe", hab: CINE_HAB[top] || "o talento", cs: v && v.cs, pss: v && v.pss }).replace(/(^|[.!?] )([a-zà-ú])/g, (m, a, c) => a + c.toUpperCase());
        // candidatas: [peso, tom, frase]
        const C = [];
        if (v) (D4_VET[v.cat] || []).forEach(([t, s]) => C.push([t == tone ? 6 : 5, t, s]));
        D4_STY.forEach(([re, L]) => re.test(sty) && L.forEach(([t, s]) => t == tone && C.push([3, t, s])));
        (D4_HAB[top] || []).forEach(([t, s]) => t == tone && C.push([3, t, s]));
        if (sk[low] <= 55) (D4_LOW[low] || []).forEach(([t, s]) => t == tone && C.push([3, t, s]));
        (D4_ENT[tone] || []).forEach((s) => C.push([1, tone, s]));
        const free = C.filter((c) => !used.has(c[2]));
        if (!free.length) throw new Error("sem frase");
        const mx = Math.max.apply(null, free.map((c) => c[0])),
          spec = free.filter((c) => c[0] == mx),
          gen = free.filter((c) => c[0] == 1),
          // a frase específica ganha quase sempre; às vezes uma geral do mesmo tom, para variar
          grp = mx >= 5 || !gen.length || hv("g") % 4 ? spec : gen,
          pick = grp[hv("p") % grp.length];
        used.add(pick[2]);
        cnt[pick[1]] = (cnt[pick[1]] || 0) + 1;
        tones[i] = pick[1];
        out[i] = fill(pick[2]);
      });
      (S.cine = S.cine || {}).tone = tones;
      return out;
    } catch (e) {
      console.error("[drama] frases de entrada", e);
      return cl0.apply(this, arguments);
    }
  };
}
// coreografias: além de não repetir, duas entradas seguidas não usam a mesma porta nem o mesmo efeito
{
  const ea0 = cEntAssign;
  cEntAssign = function (ids, me) {
    try {
      const used = new Set(),
        out = {},
        all = Object.keys(CINE_ST),
        mine = me != null && ids.includes(me);
      const sim = (k1, k2) => {
        if (!k1 || !k2) return 0;
        const a = CINE_ST[k1],
          b = CINE_ST[k2];
        return (a.door == b.door ? 2 : 0) + (a.fx == b.fx ? 1 : 0);
      };
      const choose = (i, near) => {
        const pref = (CINE_PREF[cTemp(i)] || CINE_PREF.doce).filter((s) => !used.has(s)),
          rest = all.filter((s) => !used.has(s) && !pref.includes(s)).sort(() => Math.random() - 0.5),
          cand = pref.concat(rest);
        if (!cand.length) return (CINE_PREF[cTemp(i)] || CINE_PREF.doce)[0];
        let best = cand[0],
          bs = 99;
        cand.forEach((s, n) => {
          const sc = near.reduce((a, k) => a + sim(s, k), 0) * 2 + (n < pref.length ? n * 0.6 : 4 + n * 0.1);
          if (sc < bs) {
            bs = sc;
            best = s;
          }
        });
        return best;
      };
      // a jogadora escolhe primeiro (a coreografia favorita do temperamento dela)
      if (mine) {
        const k = (CINE_PREF[cTemp(me)] || CINE_PREF.doce)[0];
        used.add(k);
        out[me] = k;
      }
      ids.forEach((i, n) => {
        if (out[i]) return;
        const near = [ids[n - 1], ids[n + 1]].filter((x) => x != null && out[x]).map((x) => out[x]),
          k = choose(i, near);
        used.add(k);
        out[i] = k;
      });
      return out;
    } catch (e) {
      console.error("[drama] coreografias", e);
      return ea0.apply(this, arguments);
    }
  };
}

// ================= GATILHOS DE TESTE (console) =================
// d4Test('agr') agressão · 'exp' expulsão · 'bar' barraco · 'tra' traição · 'sab' sabotagem · 'des' desistência
// 'ds' / 'dx' Brilho Duplo / Apagão Duplo · 'pac' pacto quebrado · 'vol' volta por cima · 'rei' coroada · 'ent' frases
function d4Test(k) {
  if (!S || !S.qs) return "comece uma temporada: pick();start(0)";
  while (CINE.on) cineSkip();
  const o = S.qs.filter((x) => x !== S.me),
    [a, b] = o;
  const go = (sh, t) => cinePlay(sh, t || "Teste");
  if (k == "agr") return d4Aggro(a);
  if (k == "exp") return go([Object.assign(shCritHost("Eu não admito isso no meu programa. A produção já tomou as providências."), { lab: "A Madame decide" }), shBrand(a, "EXPULSA", "Agressão física na Werk Room.", "#ff2d55"), shExit(a, D4L.exit[d4Temp(a)])]);
  if (k == "bar") return go(d4Shots({ k: "dr", a, b }));
  if (k == "tra") return go(d4Shots({ k: "f2r", a, b }));
  if (k == "trame") return go(d4Shots({ k: "f2r", a, b: S.me }));
  if (k == "sab") return go(d4Shots({ k: "sab", t: a, v: b }));
  if (k == "mysab") return go(d4Shots({ k: "mysab", x: a }));
  if (k == "hd") return go(d4Shots({ k: "hd", a, b }));
  if (k == "des") return go([shNews({ ids: [a], head: `${cNm(a).toUpperCase()} DESISTIU`, sub: "Ela deixou a competição no meio da semana.", tick: "A Werk Room está em silêncio · A produção confirmou a saída", col: "#6a7bd8", ic: "😢" }), shExit(a, "Cheguei até aqui, mas preciso me cuidar. Estou saindo.")]);
  if (k == "ds") return go([shHold(a, b, "ds"), shStage(a, b, "ds"), shGold(a, b)]);
  if (k == "dx") return go([shHold(a, b, "dx"), shStage(a, b, "dx"), shExit2(a, b)]);
  if (k == "pac") return go([shSay(a, d4F(D4L.pact[0], { me: d4N1(S.me) }), { vs: S.me, turn: "PROMESSA QUEBRADA", tag: "💄 O PACTO DO BATOM" })]);
  if (k == "vol") return go([shBack(a), shWin(a, "VENCEU O DESAFIO!", "Do bottom à vitória")]);
  if (k == "rei") return go([shReign(a)]);
  if (k == "ent") {
    const L = cineLines(S.qs);
    return S.qs.map((i) => `${Q[i].n} [${(S.cine.tone || {})[i]}] ${L[i]}`).join("\n");
  }
  return "?";
}
