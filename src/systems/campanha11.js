// 7.0 · CAMPANHAS DA TEMPORADA. Cada um dos 12 temas tem a sua promo: cenário, formação, molduras e letreiro próprios.
// Tudo é desenhado em duas telas de pixel: a da capa (queen em tamanho 1) e a dos cartões (pixel maior, mesma queen).
// Nada de arco, cortina, pedestal, cone de luz ou brilho em volta das queens; e nenhuma queen sai cortada.
(() => {
  if (typeof MutationObserver == "undefined" || !window.PXB8 || !window.VT || !VT.X) return;
  const P8 = window.PXB8,
    { F, D, cv, mix, ell, ball, poly, text, textW, crown, ramp, pix, up } = P8,
    { ED, fit, logo, cut } = VT.X,
    rnd = (n) => {
      const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
      return x - Math.floor(x);
    },
    Th = (id) => {
      const i = SHW_ID.indexOf(id);
      return { ...ED[i], a: id.a, b: id.b, bg: i, i };
    },
    seas = () => (typeof snLbl == "function" ? up(snLbl()) : "TEMPORADA " + ((S && S.sn) || 1));

  // ---------- peças de desenho ----------
  const ring = (g, c, x, y, rx, ry, w) => {
    const n = Math.ceil((rx + ry) * 4);
    g.fillStyle = c;
    for (let k = 0; k < n; k++) g.fillRect(Math.round(x + Math.cos((k / n) * 6.2832) * rx), Math.round(y + Math.sin((k / n) * 6.2832) * ry), w || 1, w || 1);
  };
  const line = (g, c, x0, y0, x1, y1, w) => {
    const n = Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0))) || 1;
    g.fillStyle = c;
    for (let k = 0; k <= n; k++) g.fillRect(Math.round(x0 + ((x1 - x0) * k) / n), Math.round(y0 + ((y1 - y0) * k) / n), w || 1, w || 1);
  };
  // caixa com contorno e canto recortado
  const box = (g, x, y, w, h, c, b, lit) => {
    F(g, b, x + 1, y, w - 2, h);
    F(g, b, x, y + 1, w, h - 2);
    F(g, c, x + 1, y + 1, w - 2, h - 2);
    lit && F(g, lit, x + 1, y + 1, w - 2, 1);
  };
  const raysBg = (g, w, h, x, y, A, n) =>
    pix(g, 0, 0, w, h, (px, py) => A[Math.floor(((Math.atan2(py - y, px - x) + Math.PI) / 6.2832) * n) % A.length]);
  const burst = (g, c, x, y, r0, r1, n) => {
    const p = [];
    for (let k = 0; k < n * 2; k++) {
      const a = (k / n) * Math.PI,
        r = k % 2 ? r0 : r1 * (0.85 + rnd(k) * 0.3);
      p.push([x + Math.cos(a) * r, y + Math.sin(a) * r]);
    }
    poly(g, c, p);
  };
  const cloud = (g, x, y, w, c, sh) => {
    [[-0.32, 0, 0.22], [0, -0.1, 0.3], [0.3, 0, 0.22]].forEach(([u, v, r]) => ell(g, sh, x + u * w, y + v * w + 2, r * w, r * w * 0.62));
    [[-0.32, 0, 0.21], [0, -0.1, 0.29], [0.3, 0, 0.21]].forEach(([u, v, r]) => ell(g, c, x + u * w, y + v * w, r * w, r * w * 0.55));
  };
  const flower = (g, x, y, r, c, c2) => {
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * 6.2832 + 0.5;
      ell(g, mix(c, "#14031f", 0.45), x + Math.cos(a) * r * 0.62, y + Math.sin(a) * r * 0.5 + 1, r * 0.46, r * 0.4);
      ell(g, c, x + Math.cos(a) * r * 0.62, y + Math.sin(a) * r * 0.5, r * 0.42, r * 0.36);
      ell(g, mix(c, "#ffffff", 0.4), x + Math.cos(a) * r * 0.66, y + Math.sin(a) * r * 0.54 - r * 0.1, r * 0.18, r * 0.12);
    }
    ell(g, c2, x, y, r * 0.3, r * 0.24);
  };
  const leaf = (g, x, y, l, c, d) => poly(g, c, [[x, y], [x + d * l * 0.5, y - l * 0.45], [x + d * l, y - l * 0.35], [x + d * l * 0.6, y + l * 0.05]]);
  const plume = (g, x, y, a, l, w, c) => {
    const lt = mix(c, "#ffffff", 0.35),
      dk = mix(c, "#14031f", 0.4);
    for (let k = 0; k <= l; k++) {
      const u = k / l,
        r = w * Math.sin(Math.PI * Math.min(1, 0.12 + u * 0.8)) * (k % 4 == 3 ? 0.7 : 1);
      ell(g, k % 4 == 3 ? dk : c, x + Math.cos(a) * k, y + Math.sin(a) * k, r, Math.max(1, r));
    }
    line(g, lt, x, y, x + Math.cos(a) * l * 0.92, y + Math.sin(a) * l * 0.92, 1);
  };
  const flame = (g, x, y, h, t, k) => {
    const s = Math.round(Math.sin(t * 5 + k * 1.9) * 2);
    poly(g, "#c01828", [[x - h * 0.4, y], [x - h * 0.3, y - h * 0.5], [x + s, y - h], [x + h * 0.34, y - h * 0.45], [x + h * 0.4, y]]);
    poly(g, "#ff7a1a", [[x - h * 0.25, y], [x - h * 0.15, y - h * 0.35], [x + s * 0.6, y - h * 0.66], [x + h * 0.22, y - h * 0.3], [x + h * 0.25, y]]);
    poly(g, "#ffe06a", [[x - h * 0.12, y], [x, y - h * 0.36], [x + h * 0.12, y]]);
  };
  const stars = (g, w, h, n, cs) => {
    for (let k = 0; k < n; k++) F(g, cs[k % cs.length], rnd(k) * w, rnd(k + 99) * h, k % 9 ? 1 : 2, k % 9 ? 1 : 2);
  };

  // ---------- fundo de cada campanha: serve à capa e aos cartões (x = onde a queen está; e = escala do desenho) ----------
  const BG = [
    // 0 galáxia
    (g, w, h, x, e) => {
      pix(g, 0, 0, w, h, (px, py) => ramp(["#0b0626", "#1c0a4a", "#3a1078"], (px / w) * 0.5 + (py / h) * 0.5, px, py));
      stars(g, w, h, Math.round((w * h) / 130), ["#ffffff", "#c9b8ff", "#8a6ae0", "#ff8af0"]);
      ball(g, w * 0.12, h * 0.3, 9 * e, ["#3a0a5a", "#b02b8a", "#ff8ac8"]);
      ring(g, "#ffd24a", w * 0.12, h * 0.3, 15 * e, 4 * e, 1);
    },
    // 1 realeza: papel adamascado
    (g, w, h) => {
      F(g, "#4a0a24", 0, 0, w, h);
      for (let y = -4; y < h + 12; y += 14)
        for (let x = (Math.round(y / 14) % 2) * 8 - 4; x < w + 8; x += 16) {
          poly(g, "#5e1230", [[x, y - 6], [x + 5, y], [x, y + 6], [x - 5, y]]);
          F(g, "#7a1c3e", x - 1, y - 1, 2, 2);
        }
    },
    // 2 quadrinhos: raios e retícula
    (g, w, h, x) => {
      raysBg(g, w, h, x, h * 0.45, ["#ffd24a", "#ffb02a"], 28);
      for (let y = 0; y < h; y += 4) for (let i = (y / 4) % 2 ? 2 : 0; i < w; i += 4) Math.hypot(i - x, y - h * 0.45) > h * 0.62 && F(g, "#f0701a", i, y, 2, 2);
    },
    // 3 hollywood: cinza de cinema
    (g, w, h) => {
      pix(g, 0, 0, w, h, (px, py) => ramp(["#0a0a0e", "#24242c", "#4a4a56", "#24242c"], py / h, px, py));
      for (let k = 0; k < 60; k++) F(g, "#8a8a98", rnd(k) * w, rnd(k + 7) * h * 0.4, 1, 1);
    },
    // 4 discoteca: faixas curvas dos anos 70
    (g, w, h, x) => {
      const A = ["#3a1208", "#8a2a10", "#e0561a", "#ff9f2a", "#ffd86a", "#d02a6a", "#5a1040"];
      pix(g, 0, 0, w, h, (px, py) => A[Math.floor(Math.hypot(px - x * 0.4, (py - h * 1.15) * 1.1) / (h * 0.14)) % A.length]);
    },
    // 5 céu e inferno (k par = céu)
    (g, w, h, x, e, k) => {
      if (k % 2) {
        pix(g, 0, 0, w, h, (px, py) => ramp(["#1a0206", "#5a0812", "#a8141c"], py / h, px, py));
        for (let i = 0; i < w + 10; i += 13) poly(g, "#2a0408", [[i, 0], [i + 7, h * (0.12 + rnd(i) * 0.2)], [i + 14, 0]]);
      } else {
        pix(g, 0, 0, w, h, (px, py) => ramp(["#8ac8ff", "#c8e4ff", "#ffe0f0"], py / h, px, py));
        for (let i = 0; i < 6; i++) cloud(g, rnd(i + 3) * w, h * (0.1 + rnd(i) * 0.6), 26 * e, "#ffffff", "#c0d4f4");
      }
    },
    // 6 circo: cartaz listrado
    (g, w, h, x) => raysBg(g, w, h, x, h * 0.5, ["#c01828", "#fff0d0"], 24),
    // 7 fundo do mar
    (g, w, h) => {
      pix(g, 0, 0, w, h, (px, py) => {
        const f = py / h;
        return (px + py * 0.5) % 46 < 12 && D(px, py, 0.4 * (1 - f)) ? "#2a9ab0" : ramp(["#127a96", "#0a4a78", "#062450"], f, px, py);
      });
      for (let i = 0; i < w; i += 11) {
        const l = h * (0.12 + rnd(i) * 0.2);
        for (let y = 0; y < l; y++) F(g, i % 2 ? "#0e5a5a" : "#0a3a5a", i + Math.sin(y * 0.4 + i) * 2, h - y, 2, 1);
      }
    },
    // 8 neon: sol listrado e grade
    (g, w, h, x, e) => {
      const hz = Math.round(h * 0.66),
        r = h * 0.4;
      pix(g, 0, 0, w, hz, (px, py) => ramp(["#12042e", "#4a0a78", "#c01a98"], py / hz, px, py));
      pix(g, x - r, hz - r * 1.3, r * 2, r * 1.3, (px, py) => (Math.hypot(px - x, py - hz + r * 0.35) < r && !(py > hz - r * 0.5 && (hz - py) % 5 < 2) ? ramp(["#ffe06a", "#ff7a4a", "#ff2b9a"], (py - hz + r * 1.35) / (r * 1.3), px, py) : null));
      F(g, "#0a0420", 0, hz, w, h - hz);
      for (let y = hz, s = 2; y < h; y += s, s *= 1.5) F(g, "#ff2bd6", 0, y, w, 1);
      for (let k = -14; k <= 14; k++) line(g, "#8a1ac0", x + k * 5 * e, hz + 1, x + k * 22 * e, h);
    },
    // 9 prancha botânica
    (g, w, h) => {
      F(g, "#f4ecd0", 0, 0, w, h);
      for (let k = 0; k < 70; k++) F(g, "#e0d4ae", rnd(k) * w, rnd(k + 5) * h, 2, 1);
      for (let k = 0; k < w; k += 24) {
        const y = h + 2;
        line(g, "#8ab07a", k, y, k + 8, y - 24 - rnd(k) * 22, 1);
        leaf(g, k + 3, y - 10, 9, "#a8c890", 1);
        leaf(g, k + 5, y - 16, 8, "#8ab07a", -1);
      }
    },
    // 10 carnaval: noite de avenida com bandeirolas
    (g, w, h) => {
      pix(g, 0, 0, w, h, (px, py) => ramp(["#1a0440", "#5a0a6a", "#b02a6a"], py / h, px, py));
      for (let r = 0; r < 2; r++)
        for (let i = 0; i < w; i += 8) {
          const y = 8 + r * 11 + Math.sin(i * 0.05 + r) * 4;
          F(g, "#ffffff", i, y, 8, 1);
          poly(g, ["#ffd24a", "#2fd4c4", "#ff4a8a", "#3ddc97"][(i / 8 + r) % 4], [[i + 1, y + 1], [i + 7, y + 1], [i + 4, y + 8]]);
        }
    },
    // 11 veludo: gomos escuros
    (g, w, h) => {
      pix(g, 0, 0, w, h, (px, py) => {
        const a = (px + py * 1.4) % 22,
          b = (px - py * 1.4 + 2200) % 22;
        return a < 1 || b < 1 ? "#1a0208" : ramp(["#2a0410", "#5a0a20", "#3a0616"], (a + b) / 44, px, py);
      });
    },
  ];

  // ---------- elenco ----------
  const POSE = [30, 32, 33, 34, 31];
  function put(g, id, i, k, x, foot, o) {
    o = o || {};
    const q = Q[i],
      look = shwPromoO(id, i, k);
    if (!q) return;
    if (o.d) {
      // de perfil (1 = olha para a esquerda, 2 = para a direita)
      g.imageSmoothingEnabled = false;
      g.drawImage(sprC(q, o.d, o.p || 0, look), Math.round(x - 16), Math.round(foot - 64));
      return;
    }
    const p = o.p != null ? o.p : POSE[(k + hsh(q.n)) % 5];
    if (o.up) {
      // de cabeça para baixo, pendurada na linha do chão
      const c = cv(32, 64);
      cut(c.getContext("2d"), q, p, 16, 64, 1, look, null, o.sil, o.bw);
      g.save();
      g.translate(Math.round(x), Math.round(foot));
      g.scale(1, -1);
      g.drawImage(c, -16, -64);
      g.restore();
      return;
    }
    cut(g, q, p, x, foot, 1, look, null, o.sil, o.bw);
  }
  const BUST = {};
  function bust(id, i, k, bw) {
    const o = Object.assign({}, Q[i].o, shwPromoO(id, i, k)),
      key = "cp" + Object.keys(OP).map((x) => o[x] | 0).join(".") + (bw ? "b" : "");
    if (BUST[key]) return BUST[key];
    const c = cv(56, 56),
      X = c.getContext("2d"),
      d = pxDraw(o, 0, key),
      im = X.createImageData(56, 56);
    for (let n = 0; n < d.length; n += 4) {
      const v = bw ? Math.round(d[n] * 0.34 + d[n + 1] * 0.54 + d[n + 2] * 0.12) : 0;
      for (let j = 0; j < 3; j++) im.data[n + j] = bw ? v : d[n + j];
      im.data[n + 3] = d[n + 3];
    }
    X.putImageData(im, 0, 0);
    return (BUST[key] = c);
  }
  const shade = (g, x, y, w, c) => ell(g, c || "#14031f", x, y, w || 11, 2);
  // distribui n queens entre x0 e x1
  const span = (n, x0, x1) => Array.from({ length: n }, (_, k) => (n == 1 ? (x0 + x1) / 2 : x0 + ((x1 - x0) * k) / (n - 1)));

  // letreiros e pistas prontos, guardados por tamanho
  let LET = {};
  const letra = (key, fn) => {
    const k = key + "|" + VT.fonts;
    if (LET[k]) return LET[k];
    if (Object.keys(LET).length > 60) LET = {};
    return (LET[k] = fn());
  };

  // ---------- capas: uma composição por tema ----------
  // o = {w,h,top,base,land,t,ids,T,id}; cada capa devolve onde fica o letreiro: [x centro, y, largura, altura]
  // no celular o elenco se divide em dois andares, com o letreiro no alto
  const decks = (o, hT) => {
    if (o.land) return [{ ids: o.ids, base: o.base, k0: 0 }];
    const m = Math.ceil(o.ids.length / 2),
      alt = o.top + hT;
    return [
      { ids: o.ids.slice(0, m), base: Math.round(alt + (o.base - alt) * 0.47), k0: 0 },
      { ids: o.ids.slice(m), base: o.base, k0: m },
    ];
  };
  const CAPA = [
    // 0 · o elenco de pé na curva de um planeta, com duas sentinelas em asteroides
    (g, o) => {
      decks(o, 70).forEach((d) => {
        const n = d.ids.length,
          R0 = o.w * 1.6,
          cy = d.base - 20 + R0,
          X = span(n, o.land ? 18 : 22, o.w - (o.land ? 18 : 22));
        pix(g, 0, d.base - 26, o.w, 60, (x, y) => {
          const r = Math.hypot(x - o.w / 2, y - cy);
          return r < R0 ? ramp(["#ff8af0", "#b04ae0", "#5a1a9a", "#2a0a5a"], (R0 - r) / 44, x, y) : null;
        });
        for (let k = 0; k < 8; k++) ell(g, "#7a2ab8", rnd(k + n) * o.w, d.base + 4 + rnd(k + 4) * 8, 7, 2);
        d.ids.forEach((i, k) => {
          let y = cy - Math.sqrt(R0 * R0 - (X[k] - o.w / 2) ** 2) + 1;
          if (o.land && (k == 1 || k == n - 2)) {
            y = d.base - 42 + Math.round(Math.sin(o.t * 1.6 + k) * 2);
            ell(g, "#2a1050", X[k], y + 5, 17, 7);
            ell(g, "#6a4ab0", X[k], y + 2, 17, 5);
            ell(g, "#8a6ad0", X[k] - 4, y + 1, 8, 2);
          } else shade(g, X[k], y, 11, "#4a1280");
          put(g, o.id, i, d.k0 + k, X[k], y + 1);
        });
      });
      return [o.w / 2, o.top + 2, o.land ? 150 : 170, o.land ? 44 : 64];
    },
    // 1 · dez cartas da corte na mesa
    (g, o) => {
      const n = o.ids.length,
        cols = o.land ? Math.ceil(n / 2) : 4,
        rows = Math.ceil(n / cols),
        x0 = o.land ? o.w * 0.36 : 6,
        y0 = o.land ? o.top : o.top + 72,
        cw = (o.w - x0 - 6) / cols,
        ch = Math.min(76, (o.base + 8 - y0) / rows),
        W = Math.min(42, cw - 3);
      o.ids.forEach((i, k) => {
        const r = Math.floor(k / cols),
          m = Math.min(cols, n - r * cols),
          x = x0 + cw * ((k % cols) + 0.5 + (cols - m) / 2),
          y = y0 + r * ch,
          red = (k + r) % 2 == 0,
          c = red ? "#c01828" : "#14031f";
        F(g, "#22040f", x - W / 2 + 2, y + 2, W, ch - 1);
        box(g, x - W / 2, y, W, ch - 1, "#fff6dc", "#2a0b05");
        box(g, x - W / 2 + 2, y + 2, W - 4, ch - 5, red ? "#f0b8a8" : "#f0d488", "#b8801a");
        put(g, o.id, i, k, x, y + ch - 4);
        crown(g, x - W / 2 + 4, y + 4, 1, c);
        crown(g, x + W / 2 - 11, y + ch - 11, 1, c);
      });
      return o.land ? [o.w * 0.18, o.h * 0.3, o.w * 0.32, 52] : [o.w / 2, o.top + 4, 160, 58];
    },
    // 2 · página de quadrinhos: cada dupla salta de um quadro
    (g, o) => {
      F(g, "#fff8e8", 0, 0, o.w, o.h);
      const n = o.ids.length,
        land = o.land,
        C = land ? Math.ceil(n / 2) : 3,
        per = land ? 2 : Math.ceil(n / C),
        x0 = land ? o.w * 0.3 : 0,
        cor = [["#3a9aff", "#1c5ad0"], ["#ff4a6a", "#c01838"], ["#3ddc97", "#1a8a5a"], ["#c060ff", "#7a1ac0"], ["#ff9f2a", "#d0601a"]];
      const bx = land ? o.w * 0.14 : o.w / 2,
        by = land ? o.h * 0.42 : o.top + 34,
        pou = () => {
          burst(g, "#14031f", bx, by, land ? 42 : 52, land ? 62 : 84, 15);
          burst(g, "#e8203a", bx, by, land ? 38 : 48, land ? 56 : 78, 15);
        };
      land || pou();
      for (let c = 0; c < C; c++) {
        const w = land ? (o.w - x0) / C : o.w,
          h = land ? o.h : (o.base + 6 - o.top - 68) / C,
          x = land ? x0 + c * w : 0,
          y = land ? 0 : o.top + 68 + c * h,
          sl = land ? 7 : 0,
          [a, b] = cor[c % 5],
          P = land ? [[x + sl + 2, 0], [x + w + sl - 1, 0], [x + w - sl - 1, h], [x - sl + 2, h]] : [[3, y + 3], [w - 3, y + (c % 2 ? 1 : 6)], [w - 3, y + h - 1], [3, y + h - 2]];
        poly(g, "#14031f", P.map(([u, v], j) => [u + (j == 0 || j == 3 ? -1 : 1), v]));
        poly(g, a, P);
        // ação: risquinhos de velocidade
        for (let k = 0; k < 16; k++) F(g, b, x + w * 0.2 + rnd(k + c) * w * 0.5, y + 6 + rnd(k + c * 9) * (h - 12), 10, 1);
        o.ids.slice(c * per, c * per + per).forEach((i, j) => {
          const qx = land ? x + w / 2 + (j ? -3 : 3) : 6 + ((o.w - 12) / per) * (j + 0.5),
            f = Math.round(land ? (j ? o.base + 2 : o.top + 65) : y + h - 4 - (j % 2) * 3);
          if (land) poly(g, "#14031f", [[qx - 14, f], [qx + 14, f - 2], [qx + 12, f + 2], [qx - 12, f + 3]]);
          else shade(g, qx, f);
          put(g, o.id, i, c * per + j, qx, f);
        });
      }
      land && pou();
      return land ? [bx, by - 26, 84, 48] : [bx, by - 26, 120, 50];
    },
    // 3 · letras gigantes na colina, em preto e branco
    (g, o) => {
      const n = o.ids.length,
        pal = "DRAG",
        pe = o.land ? o.base : o.top + 184, // onde o letreiro toca a colina
        lw = (o.w * (o.land ? 0.52 : 0.94)) / 4,
        X0 = o.w / 2 - lw * 2,
        px = Math.floor(Math.min(9, (lw - 5) / 4)),
        pos = [];
      pix(g, 0, pe - 22, o.w, o.h - pe + 22, (x, y) => (y > pe - 12 - Math.sin((x / o.w) * Math.PI) * 6 + Math.sin(x * 0.3) ? ramp(["#4a4a56", "#16161c"], (y - pe + 20) / (o.land ? 30 : 160), x, y) : null));
      [...pal].forEach((c, k) => {
        const x = Math.round(X0 + k * lw + 3),
          y = pe - 10 - px * 5 - (k % 2) * 4;
        F(g, "#3a3a44", x + 4, y + px * 5 - 2, 2, 14);
        F(g, "#3a3a44", x + px * 3, y + px * 5 - 2, 2, 14);
        for (let e = 3; e > 0; e--) text(g, c, x + e, y + e, "#5a5a68", px);
        text(g, c, x, y, "#f4f2ff", px);
        pos.push([x + textW(c, px) / 2, y + 1]);
      });
      const chao = n - 4;
      for (let k = 0; k < chao; k++) {
        if (o.land) pos.push([k % 2 ? o.w - 16 - ((k - 1) / 2) * 25 : 16 + (k / 2) * 25, pe + (Math.floor(k / 2) % 2) * 2]);
        else {
          const m = Math.ceil(chao / 2),
            r = k < m ? 0 : 1,
            X = span(r ? chao - m : m, r ? 46 : 28, o.w - (r ? 46 : 28));
          pos.push([X[r ? k - m : k], r ? o.base : Math.round((pe + o.base) / 2 + 8)]);
        }
      }
      o.ids.forEach((i, k) => {
        if (!pos[k]) return;
        if (k >= 4) shade(g, pos[k][0], pos[k][1], 11, "#0a0a0e");
        put(g, o.id, i, k, pos[k][0], pos[k][1], { bw: 1 });
      });
      return o.land ? [o.w * 0.135, o.top + 6, o.w * 0.25, 46] : [o.w / 2, o.top + 2, 160, 50];
    },
    // 4 · pista acesa vista de cima, cada uma dançando para um lado
    (g, o) => {
      const A = ["#b04a12", "#c08a2a", "#9a1a50", "#5a1250", "#2a0c30"],
        f = Math.floor(o.t * 2.5);
      // ladrilhos em perspectiva; as cores trocam no ritmo, e cada troca é pintada uma vez só
      const c0 = letra(["pista", o.w, o.h, f % 4].join("|"), () => {
        const c = cv(o.w, o.h);
        pix(c.getContext("2d", { willReadFrequently: true }), 0, 0, o.w, o.h, (x, y) => {
          const z = (y + 70) / 70,
            u = (x - o.w / 2) / (z * 17) + 100.5,
            v = 60 - 11 / z,
            fu = u % 1,
            fv = v % 1;
          if (fu < 0.07 || fv < 0.1) return "#1a0620";
          const q = A[Math.floor(rnd(Math.floor(u) * 7 + Math.floor(v) * 13 + (f % 4) * 3) * 5)];
          return fv < 0.22 ? mix(q, "#ffffff", 0.3) : q;
        });
        return c;
      });
      g.drawImage(c0, 0, 0);
      const n = o.ids.length,
        h = Math.ceil(n / 2);
      o.ids.forEach((i, k) => {
        let x, y;
        if (o.land) {
          const lado = k >= h,
            j = lado ? k - h : k,
            tot = lado ? n - h : h,
            bk = Math.ceil(tot / 2),
            r = j >= bk,
            w = o.w / 2 - 60;
          x = (w * ((r ? j - bk : j) + 0.5)) / (r ? tot - bk : bk);
          y = r ? o.base + 2 : o.top + 66;
          if (lado) x = o.w - x;
        } else {
          const per = 4,
            r = Math.floor(k / per);
          x = 8 + ((o.w - 16) * ((k % per) + 0.5)) / Math.min(per, n - r * per);
          y = o.top + 142 + (r * (o.base - o.top - 142)) / Math.max(1, Math.ceil(n / per) - 1);
        }
        shade(g, x, y, 12);
        put(g, o.id, i, k, x, y - Math.round(Math.abs(Math.sin(o.t * 5 + k)) * 2), k % 5 == 3 ? { d: 1 + (k % 2), p: 20 } : null);
      });
      if (!o.land) {
        F(g, "#3a0a30", 0, 0, o.w, o.top + 70);
        F(g, "#ffd24a", 0, o.top + 70, o.w, 2);
        return [o.w / 2, o.top + 4, 160, 62];
      }
      // globo espelhado sobre o letreiro
      const bx = o.w / 2,
        by = o.top + 22,
        r = 20,
        y0 = Math.round(o.h * 0.42);
      F(g, "#14031f", bx - 1, 0, 2, by);
      ell(g, "#14031f", bx, by, r + 2, r + 2);
      for (let y = -r; y < r; y += 4) {
        const hw = Math.sqrt(r * r - (y + 2) ** 2);
        for (let x = -hw; x < hw; x += 4) F(g, ["#ffffff", "#ffb3d8", "#8a5ab0", "#ffd86a", "#5a2a7a"][Math.floor(rnd(Math.round(x) * 3 + y * 17 + f) * 5)], bx + x, by + y, 3, 3);
      }
      box(g, bx - 57, y0 - 4, 114, 76, "#ffd24a", "#14031f");
      F(g, "#3a0a30", bx - 54, y0 - 1, 108, 70);
      return [bx, y0 + 2, 100, 62];
    },
    // 5 · espelho: santas em cima da linha, demônias penduradas embaixo
    (g, o) => {
      const x0 = o.land ? o.w * 0.34 : 0,
        par = (r) => o.ids.map((i, k) => [i, k]).filter(([, k]) => k % 2 == r),
        m = Math.round(o.land ? (o.top + o.base) / 2 + 2 : o.top + 70 + (o.base - o.top - 70) / 2);
      F(g, "#a8141c", 0, m, o.w, o.h - m);
      pix(g, 0, m, o.w, o.h - m, (x, y) => ramp(["#ff5a2a", "#a8141c", "#3a040c"], (y - m) / (o.h - m), x, y));
      for (let k = 0; k * 9 < o.w; k++) flame(g, k * 9, o.h + 2, 12 + rnd(k) * 12, o.t, k);
      for (let k = 0; k * 22 < o.w + 22; k++) cloud(g, k * 22, m - 2, 26, "#ffffff", "#ffc0d8");
      F(g, "#ffd24a", 0, m, o.w, 2);
      const fila = (A, baixo) => {
        const X = span(A.length, x0 + 20, o.w - 20);
        A.forEach(([i, k], j) => put(g, o.id, i, k, X[j], baixo ? m + 2 : m + 1, baixo ? { up: 1, p: POSE[j % 5] } : null));
      };
      fila(par(0));
      fila(par(1), 1);
      return o.land ? [o.w * 0.165, m - 36, o.w * 0.3, 72] : [o.w / 2, o.top + 2, 150, 60];
    },
    // 6 · picadeiro em degraus: a pirâmide de tambores
    (g, o) => {
      decks(o, 62).forEach((d) => {
        const n = d.ids.length,
          X = span(n, o.land ? 18 : 22, o.w - (o.land ? 18 : 22)),
          c0 = (n - 1) / 2,
          st = o.land ? Math.min(13, 58 / c0) : 16;
        F(g, "#e0b060", 0, d.base - 1, o.w, o.land ? 40 : 10);
        F(g, "#8a1420", 0, d.base + 3, o.w, 3);
        d.ids.forEach((i, k) => {
          const hh = Math.round((c0 - Math.abs(k - c0)) * st) + 5,
            y = d.base - hh,
            c = ["#3a5ad0", "#d02a6a", "#1a9a7a"][k % 3];
          box(g, X[k] - 16, y, 32, hh + 3, c, "#14031f", mix(c, "#ffffff", 0.5));
          for (let q = 4; q + 10 < hh; q += 10) for (let u = 0; u < 3; u++) poly(g, "#ffd24a", [[X[k] - 9 + u * 9, y + q], [X[k] - 5 + u * 9, y + 4 + q], [X[k] - 9 + u * 9, y + 8 + q], [X[k] - 13 + u * 9, y + 4 + q]]);
          F(g, "#fff0d0", X[k] - 15, y + 1, 30, 3);
          put(g, o.id, i, d.k0 + k, X[k], y + 2);
        });
      });
      return o.land ? [o.w * 0.165, o.top + 6, o.w * 0.3, 44] : [o.w / 2, o.top + 3, 150, 54];
    },
    // 7 · vale de coral: as pontas no alto, o centro no fundo, todas boiando
    (g, o) => {
      decks(o, 62).forEach((d, di) => {
        const n = d.ids.length,
          X = span(n, o.land ? 18 : 22, o.w - (o.land ? 18 : 22)),
          c0 = (n - 1) / 2,
          st = o.land ? Math.min(14, 60 / c0) : 14;
        d.ids.forEach((i, k) => {
          const y = d.base - Math.round(Math.abs(k - c0) * st),
            c = ["#ff6a8a", "#ff9f5a", "#b05ad0", "#2fb4a8"][(k + di) % 4],
            dk = mix(c, "#06203a", 0.55);
          poly(g, dk, [[X[k] - 18, y], [X[k] + 18, y], [X[k] + 14, d.base + 14], [X[k] - 14, d.base + 14]]);
          for (let q = 0; q < 5; q++) ell(g, q % 2 ? c : mix(c, "#ffffff", 0.3), X[k] - 14 + q * 7, y + 2 + (q % 2) * 2, 5, 3);
          put(g, o.id, i, d.k0 + k, X[k], y + 1 - Math.round((Math.sin(o.t * 1.8 + k * 0.9) + 1) * 1.5));
        });
      });
      for (let k = 0; k < 26; k++) {
        const y = o.h - ((rnd(k) * o.h + o.t * (8 + rnd(k + 2) * 10)) % o.h);
        ring(g, "#bff4ff", rnd(k + 40) * o.w + Math.sin(o.t * 2 + k) * 2, y, 1 + (k % 3), 1 + (k % 3));
      }
      return [o.w / 2, o.top + 2, o.land ? 130 : 160, o.land ? 50 : 56];
    },
    // 8 · boombox gigante: o letreiro é o aparelho
    (g, o) => {
      const n = o.ids.length,
        bw = Math.round(o.land ? o.w * 0.62 : o.w - 8),
        bh = o.land ? 62 : 84,
        bx = Math.round(o.w / 2 - bw / 2),
        by = o.land ? o.base - bh + 2 : o.top + 76,
        sobe = o.land ? Math.min(6, Math.ceil(n * 0.6)) : 5,
        pul = Math.floor(o.t * 8) % 2,
        rr = o.land ? 23 : 20;
      box(g, bx + bw * 0.2, by - 9, bw * 0.6, 10, "#2a1a5a", "#0a0420");
      box(g, bx, by, bw, bh, "#3a2a8a", "#0a0420", "#8a7aff");
      F(g, "#2a1a6a", bx + 1, by + bh - 8, bw - 2, 7);
      [bx + rr + 5, bx + bw - rr - 5].forEach((x) => {
        ell(g, "#0a0420", x, by + bh / 2 + 2, rr, rr);
        ring(g, "#4af0ff", x, by + bh / 2 + 2, rr - 1, rr - 1);
        ell(g, "#2a1a6a", x, by + bh / 2 + 2, rr - 6 + pul, rr - 6 + pul);
        ell(g, "#ff2bd6", x, by + bh / 2 + 2, 8 + pul, 8 + pul);
        ell(g, "#ffffff", x - 2, by + bh / 2, 2, 2);
      });
      const jx = bx + rr * 2 + 9,
        jw = bw - rr * 4 - 18;
      box(g, jx, by + 5, jw, bh - 18, "#0a0420", "#4af0ff");
      for (let k = 0; k * 8 < jw - 6; k++) F(g, k % 3 ? "#4af0ff" : "#ffe06a", jx + 2 + k * 8, by + bh - 10, 5, 4);
      if (o.land) {
        const Xa = span(sobe, bx + 17, bx + bw - 17);
        o.ids.forEach((i, k) => {
          if (k < sobe) return put(g, o.id, i, k, Xa[k], by + 1);
          const j = k - sobe,
            x = j % 2 ? o.w - 16 - ((j - 1) / 2) * 30 : 16 + (j / 2) * 30;
          shade(g, x, o.base + 2);
          put(g, o.id, i, k, x, o.base + 2);
        });
      } else
        o.ids.forEach((i, k) => {
          // no celular a boombox fica no alto e o elenco em duas fileiras na pista
          const m = Math.ceil(n / 2),
            r = k < m ? 0 : 1,
            X = span(r ? n - m : m, 22, o.w - 22),
            y = r ? o.base : Math.round(by + bh + (o.base - by - bh) * 0.47);
          shade(g, X[r ? k - m : k], y);
          put(g, o.id, i, k, X[r ? k - m : k], y);
        });
      return [o.w / 2, by + 7, jw - 6, bh - 22];
    },
    // 9 · canteiro: cada queen nasce de uma flor, em alturas trocadas
    (g, o) => {
      const cor = ["#ff5a8a", "#ffb02a", "#b05ad0", "#ff7a5a", "#4a9ae0"],
        x0 = o.land ? o.w * 0.31 : 0;
      decks(o, 66).forEach((d) => {
        const X = span(d.ids.length, x0 + 18, o.w - 18),
          alto = d.base - (o.land ? 60 : 44);
        F(g, "#5a3a1a", 0, d.base + 6, o.w, o.land ? 40 : 6);
        F(g, "#7ab05a", 0, d.base + 4, o.w, 3);
        // as de trás (alto) primeiro
        d.ids.map((i, k) => [i, k]).sort((a, b) => (b[1] % 2) - (a[1] % 2)).forEach(([i, k]) => {
          const y = k % 2 ? alto : d.base - 1;
          if (k % 2) {
            line(g, "#2a6a2a", X[k], y, X[k] + Math.sin(k) * 2, d.base + 6, 3);
            leaf(g, X[k] + 2, y + 34, 14, "#4a9a3a", 1);
            leaf(g, X[k], y + 48, 14, "#3a8a3a", -1);
          }
          flower(g, X[k], y + 2, 18, cor[k % 5], "#ffe06a");
          put(g, o.id, i, d.k0 + k, X[k], y + 2);
        });
      });
      return o.land ? [o.w * 0.15, o.h * 0.22, o.w * 0.28, 62] : [o.w / 2, o.top + 3, 150, 58];
    },
    // 10 · carro alegórico com leque de plumas
    (g, o) => {
      const n = o.ids.length,
        land = o.land,
        cx = o.w / 2,
        b = o.base,
        y1 = b - (land ? 68 : 150),
        y2 = b - (land ? 38 : 78),
        C = ["#ffd24a", "#ff4a8a", "#2fd4c4", "#b04aff"],
        W1 = land ? 44 : 60,
        W2 = land ? 108 : 94;
      for (let k = 0; k < 15; k++) plume(g, cx, y1 + 10, Math.PI * (1.04 + (k / 14) * 0.92), (land ? 74 : 92) + Math.round(Math.sin(o.t * 2 + k) * 2), 6, mix(C[k % 4], "#3a0a5a", 0.35));
      const andar = (x, y, w, h, c) => {
        box(g, x - w, y, w * 2, h, c, "#14031f", mix(c, "#ffffff", 0.5));
        for (let k = 4; k < w * 2 - 4; k += 8) F(g, ((k - 4) / 8 + Math.floor(o.t * 4)) % 2 ? "#fff6c8" : "#ff9f2a", x - w + k - 1, y + 3, 3, 3);
      };
      andar(cx, y1, W1, b - y1 + 4, "#c8209a");
      andar(cx, y2, W2, b - y2 + 6, "#e0a01a");
      const p = [],
        G1 = land ? 2 : 3;
      span(G1, cx - (land ? 17 : 38), cx + (land ? 17 : 38)).forEach((x) => p.push([x, y1 + 1]));
      if (land) [-92, -62, 62, 92].forEach((x) => p.push([cx + x, y2 + 1]));
      else span(5, 22, o.w - 22).forEach((x) => p.push([x, y2 + 1]));
      const ca = p.length;
      for (let k = 0; k < n - ca; k++) {
        const q = Math.floor(k / 2) * (land ? 30 : 36);
        p.push([k % 2 ? o.w - (land ? 16 : 24) - q : (land ? 16 : 24) + q, b + 3]);
      }
      o.ids.forEach((i, k) => {
        if (k >= ca) shade(g, p[k][0], p[k][1]);
        put(g, o.id, i, k, p[k][0], p[k][1]);
      });
      for (let k = 0; k < 50; k++) F(g, C[k % 4], rnd(k) * o.w, (rnd(k + 9) * o.h + o.t * (10 + (k % 5) * 4)) % o.h, 2, k % 2 ? 1 : 2);
      return land ? [cx, y2 + 8, 86, b - y2 - 8] : [cx, o.top + 3, 150, 50];
    },
    // 11 · xadrez: cinco de cada lado, frente a frente, e o frasco no meio
    (g, o) => {
      decks(o, 60).forEach((d, di) => {
        const n = d.ids.length,
          m = Math.ceil(n / 2),
          hz = d.base - (o.land ? 64 : 40);
        pix(g, 0, hz, o.w, (o.land ? o.h : d.base + 8) - hz, (x, y) => {
          const z = 1 + (y - hz) / 26;
          return (Math.floor((x - o.w / 2) / (z * 10) + 100) + Math.floor(Math.log(z) * 7 + 100)) % 2 ? "#c8a8b0" : "#3a0414";
        });
        F(g, "#ffd24a", 0, hz, o.w, 1);
        // frasco de veneno
        const bx = Math.round(o.w / 2),
          by = o.land ? d.base - 46 : d.base;
        if (o.land || di) {
          shade(g, bx, by, 22, "#14020a");
          box(g, bx - 18, by - 42, 36, 42, "#6a0a7a", "#14020a", "#d060e0");
          F(g, "#a02ab8", bx - 15, by - 28, 30, 26);
          F(g, "#e08af0", bx - 15, by - 28, 4, 24);
          box(g, bx - 7, by - 52, 14, 11, "#ffd24a", "#14020a", "#fff6c8");
          ball(g, bx, by - 59, 8, ["#5a0418", "#c0143c", "#ff8aa0"]);
          crown(g, bx - 7, by - 20, 2, "#ffe3e8");
        }
        d.ids
          .map((i, k) => {
            const l = k < m,
              j = l ? k : k - m,
              x = 18 + j * (o.land ? 24 : 26);
            return [i, k, l ? x : o.w - x, d.base - j * (o.land ? 12 : 8), l ? 2 : 1];
          })
          .sort((a, b) => a[3] - b[3])
          .forEach(([i, k, x, y, dir]) => {
            shade(g, x, y, 10, "#14020a");
            put(g, o.id, i, d.k0 + k, x, y, { d: dir, p: k % 2 ? 20 : 30 });
          });
      });
      return o.land ? [o.w / 2, o.base - 40, 130, 40] : [o.w / 2, o.top + 2, 150, 52];
    },
  ];

  // ---------- telas ----------
  // divide a tela em pixels de tamanho ps; top/base descontam a tarja do canal e os botões
  const tela = {};
  const geo = (L, alvo, largo) => {
    const H = L.b + 24,
      ps = Math.max(1, L.land ? Math.round(H / alvo) : Math.floor(L.W / largo));
    return { ps, w: Math.ceil(L.W / ps), h: Math.ceil(H / ps), top: Math.ceil(38 / ps), base: Math.floor((L.b - 34) / ps), land: L.land };
  };
  const buf = (nm, o) => {
    let c = tela[nm];
    if (!c || c.width != o.w || c.height != o.h) c = tela[nm] = cv(o.w, o.h);
    const g = c.getContext("2d", { willReadFrequently: true });
    g.globalAlpha = 1;
    g.imageSmoothingEnabled = false;
    return g;
  };
  let FUNDO = {};
  const fundo = (T, o, x, e, k) => {
    const key = [T.i, o.w, o.h, Math.round(x), T.i == 5 ? k % 2 : 0].join();
    if (FUNDO[key]) return FUNDO[key];
    if (Object.keys(FUNDO).length > 12) FUNDO = {};
    const c = cv(o.w, o.h);
    BG[T.i](c.getContext("2d", { willReadFrequently: true }), o.w, o.h, x, e, k || 0);
    return (FUNDO[key] = c);
  };
  const solta = (X, c, o, x, y) => {
    X.save();
    X.imageSmoothingEnabled = false;
    X.drawImage(c, x || 0, y || 0, c.width * o.ps, c.height * o.ps);
    X.restore();
  };
  // etiqueta de texto corrido: caixa escura recortada com fio na cor do tema
  function tag(X, s, x, y, fs, cor, al) {
    fs = Math.max(18, fs);
    X.font = fs + "px VT323, monospace";
    const w = Math.ceil(X.measureText(s).width) + 20,
      h = fs + 10,
      x0 = Math.round(al == "center" ? x - w / 2 : x);
    y = Math.round(y);
    X.fillStyle = "#0b0214";
    X.fillRect(x0 + 4, y, w - 8, h);
    X.fillRect(x0, y + 4, w, h - 8);
    X.fillStyle = cor;
    X.fillRect(x0 + 4, y + h - 4, w - 8, 4);
    cTxt(X, s, x0 + 10, y + fs * 0.86, "#ffffff", fs);
    return h;
  }
  const deg = (v, n) => Math.floor(cCl(v) * n) / n; // movimento em degraus

  // ---------- 1. abertura: o elenco em silhueta e o letreiro da temporada ----------
  shwShPromoOpen = function (id) {
    const T = Th(id);
    return {
      lab: "Promo da temporada",
      d: 3,
      jump: 1.4,
      init: () => cSfx("roll"),
      bg(X, t, L) {
        const o = geo(L, 156, 190),
          g = buf("a", o),
          ids = (S.promo && S.promo.ids) || S.qs,
          n = Math.min(ids.length, L.land ? 10 : 5),
          pe = o.base - 12,
          cor = [0, 1, 3, 7, 8, 10, 11].includes(T.i) ? mix(T.a, T.o, 0.45) : T.o;
        g.drawImage(fundo(T, o, o.w / 2, 1, 0), 0, 0);
        ids.slice(0, n).forEach((i, k) => {
          const p = deg((t - 0.1 - k * 0.06) / 0.3, 5);
          p > 0 && put(g, id, i, k, 18 + ((o.w - 36) * k) / (n - 1), pe + (1 - p) * 70, { sil: cor });
        });
        F(g, T.o, 0, pe, o.w, o.h);
        const c = letra("op" + T.i + o.w, () => logo(T, Math.min(o.w - 16, 220), L.land ? 60 : 90)),
          q = deg((t - 0.6) / 0.35, 6);
        if (q > 0) g.drawImage(c, Math.round((o.w - c.width) / 2), Math.round(o.top + 2 - (1 - q) * 90));
        solta(X, g.canvas, o);
      },
      ui(X, t, L) {
        const o = geo(L, 156, 190);
        t > 1.1 && tag(X, seas() + " · " + id.s, L.W / 2, (o.base - 8) * o.ps, L.fs(L.land ? 28 : 22), T.a, "center");
      },
    };
  };

  // ---------- 2. cartões: três enquadramentos, sempre dentro do mundo do tema ----------
  // peça que acompanha a queen em cada campanha (fica atrás dela)
  const PECA = [
    (g, x, f) => {
      ball(g, x, f - 34, 30, ["#2a0a5a", "#8a2ac0", "#ff8af0"]);
      ring(g, "#ffd24a", x, f - 34, 42, 8, 1);
      ell(g, "#3a1a6a", x, f + 3, 20, 5);
      ell(g, "#7a5ac0", x, f + 1, 20, 4);
    },
    (g, x, f) => {
      F(g, "#22040f", x - 21, f - 67, 46, 74);
      box(g, x - 23, f - 69, 46, 74, "#fff6dc", "#2a0b05");
      box(g, x - 20, f - 66, 40, 68, "#f0d488", "#b8801a");
      crown(g, x - 18, f - 64, 1, "#c01828");
      crown(g, x + 11, f - 5, 1, "#c01828");
    },
    (g, x, f) => {
      burst(g, "#14031f", x, f - 32, 30, 48, 14);
      burst(g, "#e8203a", x, f - 32, 27, 44, 14);
      burst(g, "#ffffff", x, f - 32, 20, 33, 14);
    },
    (g, x, f, t) => {
      F(g, "#6a6a78", 0, f - 32, g.canvas.width, 1);
      F(g, "#6a6a78", x, 0, 1, g.canvas.height);
      ring(g, "#c8c8d4", x, f - 32, 34, 34, 1);
      ring(g, "#8a8a98", x, f - 32, 28, 28, 1);
      // ponteiro da contagem de cinema
      const a = -1.57 + Math.floor(t * 8) * 0.5;
      line(g, "#f4f2ff", x, f - 32, x + Math.cos(a) * 33, f - 32 + Math.sin(a) * 33, 1);
    },
    (g, x, f, t) => {
      ell(g, "#14031f", x, f - 32, 35, 35);
      for (let r = 33; r > 14; r -= 3) ring(g, "#3a2a48", x, f - 32, r, r);
      ell(g, "#ff7a1a", x, f - 32, 12, 12);
      const a = t * 3;
      line(g, "#8a7a98", x + Math.cos(a) * 14, f - 32 + Math.sin(a) * 14, x + Math.cos(a) * 33, f - 32 + Math.sin(a) * 33);
    },
    (g, x, f, t, k) => {
      if (k % 2) for (let i = -3; i <= 3; i++) flame(g, x + i * 10, f + 4, 34 - Math.abs(i) * 6, t, i);
      else {
        ell(g, "#ffe06a", x, f - 46, 26, 26);
        ell(g, "#fff6c8", x, f - 46, 21, 21);
        cloud(g, x, f + 2, 44, "#ffffff", "#c0d4f4");
      }
    },
    (g, x, f) => {
      ball(g, x, f + 10, 12, ["#1a2a8a", "#3a6aff", "#a8c8ff"]);
      F(g, "#ffd24a", x - 11, f + 9, 22, 2);
    },
    (g, x, f, t) => {
      ring(g, "#bff4ff", x, f - 31, 37, 37, 1);
      ring(g, "#5ab8d8", x, f - 31, 36, 36, 1);
      F(g, "#ffffff", x - 24, f - 54, 5, 2);
      F(g, "#ffffff", x - 27, f - 51, 2, 5);
      for (let k = 0; k < 7; k++) ring(g, "#bff4ff", x - 44 + rnd(k) * 90, f - ((rnd(k + 5) * 70 + t * 14) % 76), 1 + (k % 3), 1 + (k % 3));
    },
    (g, x, f) => shade(g, x, f, 13, "#0a0420"),
    (g, x, f) => {
      line(g, "#4a8a3a", x, f - 30, x - 6, f + 10, 3);
      leaf(g, x - 4, f - 2, 24, "#5a9a4a", -1);
      leaf(g, x + 4, f, 24, "#4a8a3a", 1);
      flower(g, x, f - 38, 40, "#ff8aa8", "#ffe06a");
    },
    (g, x, f, t) => {
      const C = ["#ffd24a", "#ff4a8a", "#2fd4c4", "#b04aff"];
      for (let k = 0; k < 11; k++) plume(g, x, f - 22, Math.PI * (0.98 + (k / 10) * 1.04), 44 + Math.round(Math.sin(t * 4 + k) * 1.5), 5, mix(C[k % 4], "#3a0a5a", 0.3));
      shade(g, x, f, 13);
    },
    (g, x, f) => {
      box(g, x - 25, f - 52, 50, 56, "#5a0a6a", "#14020a", "#c060d8");
      F(g, "#8a1aa0", x - 22, f - 38, 44, 40);
      F(g, "#d88af0", x - 22, f - 38, 4, 36);
      box(g, x - 9, f - 64, 18, 13, "#ffd24a", "#14020a", "#fff6c8");
    },
  ];
  const MOLD = [
    ["#c9b8ff", "#4a1a9a"], ["#ffd24a", "#8a5a12"], ["#ffffff", "#14031f"], ["#f4f2ff", "#14141a"], ["#ffd86a", "#8a2a10"], ["#ffe06a", "#5a0812"],
    ["#fff0d0", "#c01828"], ["#7af5e8", "#0a4a6a"], ["#4af0ff", "#ff2bd6"], ["#5a8a3a", "#c8b878"], ["#ffd24a", "#b02a8a"], ["#ffd24a", "#4a0418"],
  ];
  function moldura(g, T, x, y, t) {
    const [a, b] = MOLD[T.i],
      w = 56;
    F(g, "#14031f", x - 3, y - 2, w + 10, w + 10);
    box(g, x - 5, y - 5, w + 10, w + 10, b, "#14031f");
    box(g, x - 3, y - 3, w + 6, w + 6, a, "#14031f");
    if (T.i == 3) for (let q = 0; q < 8; q++) [-10, w + 6].forEach((d) => F(g, "#f4f2ff", x + q * 7, y + d, 4, 3));
    if (T.i == 2) poly(g, "#14031f", [[x + w - 10, y + w + 4], [x + w + 8, y + w + 12], [x + w, y + w + 2]]);
    if (T.i == 8) F(g, Math.floor(t * 3) % 2 ? "#ffe06a" : "#ff2bd6", x - 5, y + w + 6, w + 10, 2);
    if (T.i == 9) [[-4, -4], [w + 4, w + 4]].forEach(([u, v]) => flower(g, x + u, y + v, 9, "#ff5a8a", "#ffe06a"));
    if (T.i == 1) crown(g, x + w / 2 - 3, y - 10, 1, "#ffd24a", "#e8203a");
  }
  shwShPromoCard = function (i, k, n, id) {
    const T = Th(id),
      ep = shwEpi(i, k),
      q = Q[i],
      look = shwLookTxt(Object.assign({}, q.o || {}, shwPromoO(id, i, k))),
      v = k % 3, // 0 corpo inteiro à esquerda · 1 retrato emoldurado · 2 entra andando de perfil, pela direita
      bw = T.i == 3;
    return {
      lab: `Promo · ${cNm(i).split(" ")[0]}`,
      d: 1.9,
      jump: 0.7,
      init: () => cSfx("pop"),
      bg(X, t, L) {
        const o = geo(L, 89, 104),
          g = buf("c", o),
          x = Math.round(L.land ? o.w * (v == 0 ? 0.25 : v == 1 ? 0.24 : 0.76) : o.w / 2),
          f = L.land ? o.base - 2 : o.top + 82,
          p = deg(t / 0.28, 4);
        g.drawImage(fundo(T, o, x, 1, k), 0, 0);
        if (v == 1) {
          const bx = x - 28,
            by = L.land ? Math.round((o.top + o.base) / 2 - 27) : o.top + 18,
            dy = Math.round((1 - p) * -90);
          moldura(g, T, bx, by + dy, t);
          g.drawImage(bust(id, i, k, bw), bx, by + dy);
        } else {
          PECA[T.i](g, x, f, t, k);
          if (v == 2 && t < 0.5) put(g, id, i, k, x + (1 - deg(t / 0.5, 6)) * 60, f, { d: 1, p: Math.floor(t * 12) % 2 });
          else put(g, id, i, k, x, f + Math.round((1 - p) * 8), { p: t < 0.2 ? 20 : null, bw });
        }
        solta(X, g.canvas, o);
      },
      ui(X, t, L) {
        // nome no letreiro do tema, com metade do tamanho de pixel da cena para continuar legível
        const o = geo(L, 178, 208),
          larg = L.land ? L.W * 0.44 : L.W * 0.88,
          bx = L.land ? (v == 2 ? L.W * 0.08 : L.W * 0.5) : L.W * 0.06,
          by = L.land ? L.b * 0.24 : L.b * 0.62,
          p = deg((t - 0.15) / 0.25, 4);
        if (p <= 0) return;
        const P = q.n.split(" "),
          c = letra("n" + q.n + T.i + o.w, () => {
            const W = Math.floor(larg / o.ps),
              A = (P.length > 1 ? [P[0], P.slice(1).join(" ")] : [P[0]]).map((s) => fit(s, T, W, L.land ? 34 : 30)),
              r = cv(Math.max(...A.map((a) => a.width)), A.reduce((a, b) => a + b.height + 1, 0)),
              h = r.getContext("2d");
            let y = 0;
            A.forEach((a) => {
              h.drawImage(a, 0, y);
              y += a.height + 1;
            });
            return r;
          });
        solta(X, c, o, Math.round(bx + (1 - p) * (v == 2 ? -200 : 200)), Math.round(by));
        let y = by + c.height * o.ps + 10;
        if (t > 0.45) y += tag(X, ep.e, bx, y, L.fs(28), T.a) + 6;
        if (t > 0.65) y += tag(X, ep.s, bx, y, L.fs(22), T.a) + 6;
        if (t > 0.8 && look) tag(X, look, bx, y, L.fs(20), T.a);
        tag(X, `${k + 1}/${n}`, 14, 42, L.fs(20), T.a);
      },
    };
  };

  // ---------- 3. capa da temporada ----------
  function capa(g, o) {
    g.drawImage(fundo(o.T, o, o.w / 2, 1, 0), 0, 0);
    const [x, y, w, h] = CAPA[o.T.i](g, o);
    const c = letra(["cap", o.T.i, Math.round(w), Math.round(h)].join("|"), () => logo(o.T, Math.round(w), Math.round(h)));
    g.drawImage(c, Math.round(x - c.width / 2), Math.round(y + (h - c.height) / 2));
  }
  shwShPromoCast = function (ids, id) {
    const T = Th(id);
    return {
      lab: "Capa da temporada",
      d: 4.6,
      jump: 2,
      init: () => cSfx("cheer"),
      bg(X, t, L) {
        const o = Object.assign(geo(L, 156, 195), { t, ids, T, id }),
          g = buf("a", o);
        capa(g, o);
        // entra varrida em blocos, como troca de câmera
        if (t < 0.4) {
          g.fillStyle = T.o;
          for (let y = 0; y * 13 < o.h; y++) {
            const w = Math.round(o.w * (1 - cCl((t - (y % 4) * 0.03) / 0.28)));
            g.fillRect(y % 2 ? o.w - w : 0, y * 13, w, 13);
          }
        }
        solta(X, g.canvas, o);
      },
      ui(X, t, L) {
        // o crédito do programa vive na tarja do canal; aqui só o lema, no pé
        if (t > 0.8 && L.land) tag(X, `${seas()} · ${id.s}`, 14, L.b - L.fs(22) + 4, L.fs(22), T.a);
      },
    };
  };
  // capa parada, para testes
  VT.X.capa = (id, ids, w, h) => {
    const c = cv(w, h);
    capa(c.getContext("2d", { willReadFrequently: true }), { w, h, top: 4, base: h - 8, land: w > h, t: 2, ids, T: Th(id), id });
    return c;
  };
})();
