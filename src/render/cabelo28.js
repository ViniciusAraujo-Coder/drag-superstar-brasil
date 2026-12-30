// 21.0: CABELEIREIRO — todas as perucas e acessórios das queens, desenhados uma vez só.
// Cada peça é uma lista de formas em "unidades do boneco" (quadro de 32 px, rosto em 16×18).
// O mesmo desenho sai no boneco (frente, perfil, costas) e no retrato (1,41× maior): os dois sempre combinam.
// Formas: fita (mecha curva), bola (cacho, coque), poli (pontas). Cada uma tem luz própria, vinda de cima
// à esquerda, e uma borda de sombra embaixo: é o encontro delas que dá o volume do cabelo.
// Camadas: 1 = atrás do corpo e do rosto · 6 = na frente do rosto · 7 = acessório.

// ---------- cores ----------
function pal28(c) {
  const v = hx(c),
    l = (v[0] * 0.3 + v[1] * 0.59 + v[2] * 0.11) / 255;
  if (l < 0.16) {
    // preto e castanho escuro: base um pouco mais clara e brilho violeta, senão o desenho some
    const b = mixc(c, "#5a4a7a", 0.2);
    return [mixc(c, "#07020c", 0.6), mixc(c, "#0c0514", 0.3), mixc(b, "#0c0514", 0.3), b, mixc(b, "#8a7ab8", 0.32), mixc(b, "#c4b8ec", 0.55)];
  }
  const cl = l > 0.75;
  return [mixc(c, "#1a0618", 0.74), mixc(c, cl ? "#6a4a78" : "#3a0f34", cl ? 0.5 : 0.48), mixc(c, cl ? "#8a6a98" : "#4a1840", 0.25), c, mixc(c, "#fff4dc", 0.36), mixc(c, "#ffffff", 0.72)];
}
const rampa28 = (c) => [mixc(c, "#14060e", 0.7), mixc(c, "#1c0a26", 0.45), mixc(c, "#2a0b36", 0.22), c, mixc(c, "#ffffff", 0.38), mixc(c, "#ffffff", 0.75)];
const OURO28 = ["#5a3208", "#94600f", "#d0932a", "#ffc93c", "#ffe58a", "#fffbe0"],
  PRATA28 = ["#3a4266", "#6f7fa8", "#a9b9dc", "#dfe8fa", "#ffffff", "#ffffff"];

// ---------- pintor ----------
// curva suave passando pelos pontos (Catmull-Rom); w = larguras em cada ponto
function curva28(P, w) {
  const R = [],
    n = P.length,
    wa = (i) => (Array.isArray(w) ? w[Math.min(w.length - 1, i)] : w);
  for (let i = 0; i < n - 1; i++) {
    const a = P[Math.max(0, i - 1)],
      b = P[i],
      c = P[i + 1],
      d = P[Math.min(n - 1, i + 2)],
      m = Math.max(3, Math.ceil(Math.hypot(c[0] - b[0], c[1] - b[1]) / 1.2));
    for (let j = 0; j < m; j++) {
      const t = j / m,
        q = (k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t);
      R.push([q(0), q(1), (wa(i) + (wa(i + 1) - wa(i)) * t) / 2]);
    }
  }
  R.push([P[n - 1][0], P[n - 1][1], wa(n - 1) / 2]);
  return R;
}
// pinta as formas numa grade: map(x,y)→[u,v]; put(x,y,cor,camada); un = unidades por pixel
function pinta28(F, W, H, map, inv, un, put, get) {
  for (const f of F) {
    const PAL = f.pal,
      pts = f.t == "fita" ? f.c : null;
    let a = 99, b = 99, c = -99, d = -99;
    if (pts) for (const [x, y, w] of pts) (a = Math.min(a, x - w)), (b = Math.min(b, y - w)), (c = Math.max(c, x + w)), (d = Math.max(d, y + w));
    else if (f.t == "bola") (a = f.x - f.rx), (b = f.y - f.ry), (c = f.x + f.rx), (d = f.y + f.ry);
    else for (const [x, y] of f.p) (a = Math.min(a, x)), (b = Math.min(b, y)), (c = Math.max(c, x)), (d = Math.max(d, y));
    // brilho: mais ou menos 3 unidades de comprimento, seja a mecha curta ou longa
    const bl = pts ? Math.min(0.09, 1.6 / Math.max(6, pts.reduce((s, p, i) => (i ? s + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0), 0))) : 0;
    const [x0, y0] = inv(a, b),
      [x1, y1] = inv(c, d);
    for (let y = Math.max(0, Math.floor(y0) - 1); y <= Math.min(H - 1, Math.ceil(y1) + 1); y++)
      for (let x = Math.max(0, Math.floor(x0) - 1); x <= Math.min(W - 1, Math.ceil(x1) + 1); x++) {
        const [u, v] = map(x, y);
        if (f.so && !f.so(u, v)) continue;
        let nx, ny, dd, r, t = 0, k = 3;
        if (pts) {
          // distância até o eixo da mecha, medida em relação à largura naquele ponto
          let m = 9801, qx = 0, qy = 0;
          for (let i = 0; i < pts.length - 1; i++) {
            const [ax, ay, aw] = pts[i],
              [bx, by, bw] = pts[i + 1],
              ex = bx - ax,
              ey = by - ay,
              s = Math.max(0, Math.min(1, ((u - ax) * ex + (v - ay) * ey) / (ex * ex + ey * ey || 1))),
              px = ax + ex * s,
              py = ay + ey * s,
              w = Math.max(0.3, aw + (bw - aw) * s),
              q = ((u - px) * (u - px) + (v - py) * (v - py)) / (w * w); // 23.0: compara ao quadrado; a raiz só no fim
            if (q < m) (m = q), (qx = px), (qy = py), (r = w), (t = (i + s) / (pts.length - 1));
          }
          if (m > 1) continue;
          m = Math.sqrt(m);
          if (f.reto && v > pts[pts.length - 1][1] + 0.2) continue;
          dd = m;
          nx = (u - qx) / r;
          ny = (v - qy) / r;
        } else if (f.t == "bola") {
          nx = (u - f.x) / f.rx;
          ny = (v - f.y) / f.ry;
          dd = Math.sqrt(nx * nx + ny * ny);
          if (dd > 1) continue;
          r = Math.min(f.rx, f.ry);
        } else {
          let dentro = false;
          for (let i = 0, j = f.p.length - 1; i < f.p.length; j = i++) {
            const [xi, yi] = f.p[i],
              [xj, yj] = f.p[j];
            if (yi > v != yj > v && u < ((xj - xi) * (v - yi)) / (yj - yi) + xi) dentro = !dentro;
          }
          if (!dentro) continue;
          nx = ((u - a) / (c - a)) * 2 - 1;
          ny = ((v - b) / (d - b)) * 2 - 1;
          dd = 0;
          r = 1;
        }
        const lit = -(nx * 0.62 + ny * 0.78);
        if (f.chapa != null) k = f.chapa;
        else {
          k = lit > 0.42 ? 4 : lit < -0.42 ? 2 : 3;
          if (f.luz && lit > 0.05 && lit < 0.75 && (pts ? Math.abs(t - f.luz) < bl : dd > 0.35 && dd < 0.72 && nx < 0.1)) k = 5;
          // borda de sombra: separa uma mecha da outra
          if (dd > 1 - (0.95 * un) / Math.max(0.6, r) && lit < -0.12) k = 1;
          // fios: riscos curtos ao longo da mecha; nos cachos, a volta de dentro
          else if (pts && r > 1.25 * un + 0.35 && f.fio !== 0) {
            const s = Math.abs(nx) > Math.abs(ny) ? nx : ny;
            if (s > 0.05 && s < 0.05 + un / r && (t * 7 + (f.n || 0)) % 3 < 1.9) k = Math.max(2, k - 1);
          } else if (f.t == "bola" && r > 2.1 * un && f.fio !== 0) {
            const an = Math.atan2(ny, nx);
            if (dd > 0.36 && dd < 0.36 + (0.8 * un) / r && an > -0.5 && an < 2.4) k = 2;
          }
          if (f.pt && t > 0.8) k = Math.max(1, k - 1);
          k = Math.max(1, Math.min(5, k + (f.dk || 0)));
        }
        // f.g: ponta de outra cor, com um degrau de mistura
        let cor = f.g && t > 0.62 ? f.g[k] : f.g && t > 0.45 ? mixc(PAL[k], f.g[k], 0.5) : PAL[k];
        if (f.al) {
          const g = get(x, y);
          if (!g) continue;
          cor = mixc(g, cor, f.al);
        }
        put(x, y, cor, f.al ? null : f.l); // translúcido: mantém a camada de baixo
      }
  }
}

// ---------- perucas ----------
// devolve {F: formas, orelha: 1 quando o cabelo é preso e a orelha aparece}
function peruca28(o, view) {
  const I = (k) => {
      const n = OP[k][1].length;
      return (((o[k] | 0) % n) + n) % n;
    },
    ws = I("ws"),
    wt = I("wt"),
    S = view == 1,
    B = view == 3,
    T = !S && !B; // frente
  const VEC = ["#ff5fae", "#b04aff", "#ff8a3d", "#ffc83a", "#22d6a6", "#3a9aff", "#8a3cff", "#ff2b6a", "#ff9bd0", "#7a3ac0", "#ffd24a", "#3ddc97"],
    ec = o._ec || VEC[I("ec")],
    sk = o._k || OP.k[1][I("k")],
    P = pal28(OP.wc[1][I("wc")]),
    P2 = pal28(ec),
    EC = rampa28(ec),
    F = [];
  let n = 0;
  // luzes (textura "Mechas"): uma mecha a cada três é mais clara
  const PL = [P[0], P[1], mixc(P[2], P[4], 0.45), mixc(P[3], P[5], 0.5), P[5], "#ffffff"],
    cor = () => (wt == 2 && n % 3 == 0 ? PL : P);
  const fita = (l, p, w, e) => (n++, F.push(Object.assign({ t: "fita", l, c: curva28(p, w), pal: cor(), n }, e))),
    bola = (l, x, y, rx, ry, e) => (n++, F.push(Object.assign({ t: "bola", l, x, y, rx, ry: ry || rx, pal: cor(), n }, e))),
    poli = (l, p, e) => (n++, F.push(Object.assign({ t: "poli", l, p, pal: P, n }, e))),
    esp = (p) => p.map(([x, y]) => [32 - x, y]),
    dois = (l, p, w, e) => (fita(l, p, w, e), fita(l, esp(p), w, e && e.luz ? Object.assign({}, e, { luz: 0 }) : e));

  // ---- topo e linha da testa, por penteado ----
  const frente = (k) => {
    if (B) return;
    if (S) {
      // perfil: o cabelo sai da testa e é penteado para trás, por cima da orelha
      if (k == "reta") {
        for (let u = 15.5; u >= 9.6; u -= 1.9) fita(6, [[u + 2.4, 5.6], [u + 0.4, 8.5], [u - 0.1, 12.9]], [2.6, 2.7, 2.3], { reto: 1, luz: u < 13 ? 0.35 : 0, fio: 0 });
        fita(6, [[17.5, 8], [16.6, 13], [16.8, 19]], [4, 3.6, 2.2]);
      } else if (k == "topete") {
        fita(6, [[17, 12], [12.5, 11], [10.6, 7.8], [13, 4.2], [18, 3.4]], [3, 3.6, 4.6, 5.2, 4], { luz: 0.6 });
        fita(6, [[13, 11.6], [14.5, 8], [18.5, 7], [22, 9.5]], [2.6, 4, 4.4, 3], { luz: 0.35 });
      } else if (k == "cortina") {
        fita(6, [[15.5, 6.6], [11.6, 8.6], [11.4, 12.4], [14.6, 17]], [3.4, 3.8, 3.4, 1.6], { luz: 0.35 });
      } else fita(6, [[11.4, 10.4], [13.4, 7.4], [17.5, 7], [21.5, 10]], [2.4, 4, 4.8, 4], { luz: 0.4 });
      return;
    }
    if (k == "centro") {
      dois(6, [[16.3, 6.4], [11.8, 7.6], [8.4, 11.6], [7, 17.4]], [4, 4.8, 4, 2.4], { luz: 0.36 });
      dois(6, [[16.2, 8.8], [13, 9.3], [10, 12]], [2.6, 2.8, 1.4], { fio: 0 });
    } else if (k == "lado") {
      fita(6, [[12, 7.4], [8.8, 9.4], [7.2, 13.4], [6.9, 18]], [3.6, 4.2, 3.6, 2.2], { luz: 0.3 });
      fita(6, [[11, 6.4], [17, 5.4], [22.6, 8], [25, 13], [25, 18.6]], [3.4, 5.4, 5.4, 4.2, 2.4], { luz: 0.3 });
      fita(6, [[11.2, 8.6], [16, 8.8], [20.6, 10.6], [23.6, 14.4]], [2.4, 4.2, 4, 1.8], { luz: 0.3 });
    } else if (k == "reta") {
      dois(6, [[16, 5], [11.2, 6.4], [7.6, 11], [6.8, 18]], [4, 4.8, 4, 2.8], { luz: 0.32 });
      for (let i = 0; i < 8; i++) {
        const u = 9 + i * 2;
        fita(6, [[16 + (u - 16) * 0.75, 6.2], [u, 9], [u + (u < 16 ? -0.2 : 0.2), 12.7 + Math.abs(u - 16) * 0.07]], [2.4, 2.6, 2.4], { reto: 1, fio: 0, luz: i > 0 && i < 6 ? 0.45 : 0 });
      }
    } else if (k == "cortina") {
      dois(6, [[16.4, 5.4], [11.6, 6.8], [8, 11.4], [6.6, 17]], [3.8, 4.6, 3.8, 2.2], { luz: 0.34 });
      dois(6, [[16.4, 7.8], [13.2, 9.4], [10.6, 13], [7.4, 16.8]], [2.8, 4, 3.6, 1.4], { luz: 0.35 });
    } else if (k == "topete") {
      // onda alta sobre a testa, como um rolo de diva
      dois(6, [[14.6, 9.2], [10, 9.6], [7.6, 13], [7, 18]], [3.4, 4, 3.4, 2.2], { luz: 0.3 });
      fita(6, [[9.6, 9.4], [9.4, 5.4], [13.6, 3], [19.4, 3], [23.2, 6], [22.8, 9.8]], [3.4, 4.8, 5.2, 5.4, 5, 3], { luz: 0.42 });
      fita(6, [[11.6, 9.4], [13.6, 6.8], [17.8, 6.2], [20.8, 8.2], [19.4, 10]], [2.6, 4, 4.4, 3.4, 1.8], { luz: 0.35 });
    }
  };
  // fundo: massa escura que fecha o cabelo atrás do rosto e do pescoço
  const fundo = (w, y1, top) => {
    if (S) bola(1, 18.6, 14.6, 7.8, 9, { chapa: 2 });
    else bola(1, 16, 13.6, Math.max(8.8, w), 13.6 - (top || 4), { chapa: 2 });
    if (y1 > 18) {
      if (S) fita(1, [[21, 13], [21.6, (13 + y1) / 2], [21.6, y1 - 2]], [6, 6, 5], { chapa: 1 });
      else fita(1, [[16, 14], [16, (14 + y1) / 2], [16, y1 - w]], [w * 1.9, w * 1.9, w * 1.7], { chapa: B ? 2 : 1 });
    }
  };
  // cúpula: mechas do alto da cabeça (perfil e costas são penteadas a partir da coroa)
  const cupula = (w, alt) => {
    const a = alt || 0;
    if (S) {
      fita(6, [[12.4, 9.2 - a * 0.4], [16.4, 5.6 - a], [21.4, 7 - a], [25, 12], [25, 19]], [3.6, 5, 6, 5.4, 3.6], { luz: 0.36 });
      fita(6, [[14, 10.6], [18, 9.6], [22, 13], [23, 20]], [3.4, 4.8, 5.2, 3.6], { luz: 0.36 });
      fita(6, [[15.4, 12.6], [18.4, 13.6], [20.4, 17.4], [20.6, 22.6]], [3, 4.2, 4.4, 3], { luz: 0.4 });
    } else if (B) {
      if (caiu) return; // cabelo longo: a queda já sai da coroa
      for (const [k, e] of [[-1, 0], [1, 0], [-0.62, 0.28], [0.62, 0], [-0.25, 0.3], [0.22, 0]])
        fita(1, [[16 + k * 2, 6 - a], [16 + k * w * 0.8, 9 - a * 0.6], [16 + k * w, 15], [16 + k * w * 0.96, 22]], [4, 5.6, w * 0.62, w * 0.5], { luz: e });
    } else {
      dois(6, [[16.4, 4.2 - a], [11.4, 5.4 - a * 0.9], [16 - w * 0.86, 9.4 - a * 0.3], [16 - w, 17]], [4, 5, 5, 3.6], { luz: 0.32 });
    }
  };
  // queda: comprimento do cabelo. tx: liso · onda · cacho (nuvem) · e.w meia-largura · e.y ponta · e.r raio do cacho
  let caiu = 0;
  const queda = (tx, e) => {
    if (B && tx != "cacho") caiu = 1;
    const w = e.w,
      y1 = e.y,
      y0 = e.y0 || 12,
      cols = S ? [25.6, 23.6, 21.4] : B ? [-1, 1, -0.6, 0.6, -0.2, 0.22] : [-1, 1, -0.7, 0.72];
    if (tx == "cacho") {
      const r = e.r || 3,
        st = r * 1.35;
      let j = 0;
      for (let y = y0; y < y1 - r * 0.6; y += st, j++) {
        const t = (y - y0) / (y1 - y0),
          ww = w * (0.94 + Math.sin(Math.min(1, t * 1.15) * Math.PI) * 0.12) - (t > 0.75 ? (t - 0.75) * w * 0.9 : 0),
          z = j % 2 ? 0.8 : -0.3;
        if (S) {
          const x1 = 16.6 + ww * 0.72;
          for (let x = 20 + (j % 2) * 1.2; x <= x1; x += r * 1.45) bola(1, x, y + (x > x1 - r ? 0.4 : 0), r * 1.06, r, { luz: j % 2 });
          bola(1, x1 - 0.4 + z * 0.6, y, r, r * 0.95, { luz: 1 });
        } else if (B) {
          // colunas desencontradas: nada de fileiras de tijolo
          const nc = Math.max(3, Math.round((ww * 2) / (r * 1.7)));
          for (let i = 0; i <= nc; i++) {
            const x = 16 - ww + r + ((ww - r) * 2 * i) / nc,
              q = ((i * 7 + j * 3) % 5) / 5;
            bola(1, x + (q - 0.4) * 0.8, y + (i % 2 ? st * 0.5 : 0) + q * 0.9 - 0.6, r * (0.95 + q * 0.25), r * (0.92 + q * 0.18), { luz: q > 0.3 });
          }
        } else {
          for (const m of [-1, 1]) {
            const xe = 16 + m * (ww - r + z * 0.7);
            if (ww > 10.5) bola(1, xe - m * r * 1.5, y + 1, r, r, { dk: -1 });
            bola(1, xe, y, r * 1.08, r, { luz: m < 0 || j % 2 });
          }
        }
      }
      return;
    }
    const am = tx == "onda" || wt == 1 ? 1.25 : 0.25,
      fr = tx == "onda" || wt == 1 ? 0.62 : 0.2;
    cols.forEach((k, i) => {
      const xb = S ? k + (w - 9) * 0.35 * (i < 2 ? 1 : 0.3) : 16 + k * (w - 2),
        m = S ? 1 : k < 0 ? -1 : 1,
        yf = y1 - (S ? i * 1.6 : B ? (1 - Math.abs(k)) * -1.5 + (i % 2) * 0.8 : (i % 4 > 1 ? 1.8 : 0) + (i % 2) * 0.7),
        pts = [];
      if (B) pts.push([16 + k * 1.5, 6 - (e.w > 11.5 ? 1 : 0)], [16 + k * (w - 2) * 0.72, 8.6]);
      for (let y = y0; y < yf - 1.5; y += 3) pts.push([xb - (T ? Math.max(0, 17 - y) * 0.3 * m : 0) + Math.sin((y - y0) * fr + (e.f || 0)) * am * m, y]);
      pts.push([xb + (e.pt || 0) * m + Math.sin((yf - y0) * fr) * am * m * 0.5, yf]);
      const lw = (S ? 5 : B ? w * 0.72 : 5.2) * (e.g || 1);
      fita(1, pts, pts.map((_, q) => (B && q == 0 ? 4 : q == pts.length - 1 ? (e.reto ? lw * 0.9 : 1.3) : q == pts.length - 2 && !e.reto ? lw * 0.8 : lw)), { luz: B ? (i == 0 || i == 2 || i == 4 ? 0.2 : 0) : S && i % 2 == 0 ? 0.22 : 0, reto: e.reto, n: i });
      // reflexo nas curvas das ondas
      if (am > 1) for (let q = 1; q < pts.length - 1; q += 2) bola(1, pts[q][0] - 0.5, pts[q][1], 1.5, 1.1, { chapa: q == 1 ? 5 : 4 });
    });
  };
  // mechas que passam na frente dos ombros
  const ombro = (y, x, onda) => T && dois(6, [[7, 15], [x || 6.4, 20], [(x || 6.4) + (onda || 0), 25], [(x || 6.4) + 0.4, y]], [2.6, 3.4, 3.2, 1]);
  // detalhes: ponto de brilho, argola, laço, flor
  const joia = (l, x, y, r, c) => bola(l, x, y, r, r, { pal: c, fio: 0, luz: 1 }),
    aro = (l, x, y, rx, c) => fita(l, [[x - rx, y], [x, y + 0.5], [x + rx, y]], 1.8, { pal: c, fio: 0, luz: 0.3 }),
    flor = (l, x, y, r, c) => flor28(F, l, x, y, r, c),
    franja = (padrao) => ["", "reta", "lado", "cortina", "topete"][I("bg")] || padrao;
  let orelha = 0;
  // rabo volumoso em curva
  const rabo = (l, p, w, tx, e) => {
    if (tx == "cacho") {
      const c = curva28(p, 1);
      let ac = 0;
      for (let i = 0; i < c.length; i++) {
        ac += i ? Math.hypot(c[i][0] - c[i - 1][0], c[i][1] - c[i - 1][1]) : 9;
        if (ac < w * 0.62) continue;
        ac = 0;
        const t = i / c.length,
          r = (w / 2) * (0.85 + Math.sin(Math.min(1, t * 1.2) * Math.PI) * 0.25) * (t > 0.85 ? 0.75 : 1);
        bola(l, c[i][0] + (i % 2 ? 0.5 : -0.5), c[i][1], r, r * 0.92, { luz: 1 });
      }
      return;
    }
    fita(l, p, p.map((_, i) => (i == 0 ? w * 0.6 : i == p.length - 1 ? 1.2 : w)), Object.assign({ luz: 0.2 }, e));
    const q = p.map(([x, y], i) => [x + (i ? w * 0.16 : 0), y + (i == p.length - 1 ? -3 : 0.6)]);
    fita(l, q, q.map((_, i) => (i == 0 ? 1.5 : i == q.length - 1 ? 0.8 : w * 0.42)), { luz: 0.35 });
  };
  // cabelo preso: tudo puxado para o alto
  const preso = (cx, cy) => {
    orelha = 1;
    if (S) {
      fita(6, [[20.6, 23], [22.4, 17], [21.4, 10], [cx + 2, cy + 2]], [2.6, 5.6, 6.4, 4], { luz: 0.5 });
      fita(6, [[17.4, 18.4], [18.6, 13.4], [18.6, 9], [cx + 1, cy + 2]], [2, 4.6, 5, 3.4], { luz: 0.5 });
      fita(6, [[11.4, 10.6], [13.4, 7.6], [17, 5.8], [cx, cy + 1.6]], [2, 4.4, 4.6, 3.4], { luz: 0.4 });
      fita(6, [[13.6, 12], [16, 9.6], [19, 7.6]], [1.8, 3.4, 3], { luz: 0.4 });
    } else if (B) {
      for (const k of [-1, 1, -0.5, 0.5, 0]) fita(1, [[16 + k * 5.6, 25.4 - Math.abs(k) * 1.5], [16 + k * 8, 18], [16 + k * 7, 10], [cx, cy + 2]], [2.6, 5.6, 5.4, 3], { luz: k < 0 ? 0.55 : 0 });
    } else {
      dois(6, [[7, 17.4], [7.8, 12], [11, 7.6], [cx, cy + 2]], [1.6, 3.4, 4.8, 4], { luz: 0.55 });
      dois(6, [[10.2, 11.6], [12.6, 8.8], [cx, cy + 3]], [1.4, 3, 3.4], { luz: 0.5 });
    }
  };
  const pinM = (f) => (S ? f(1) : (f(-1), f(1)));

  switch (ws) {
    case 0: // Longa: lisa, brilhante, até o quadril
      fundo(10, 47);
      queda("liso", { w: 11, y: 49 });
      cupula(9.8);
      frente(franja("centro"));
      ombro(33, 6);
      break;
    case 1: // Bob: arredondado, pontas para dentro
      fundo(10, 26);
      if (S) fita(1, [[24.6, 12], [26.6, 18], [25, 24], [21, 25.4]], [5, 6, 5, 2.4], { luz: 0.3 }), fita(6, [[17.6, 13], [19.6, 18], [18.6, 23.4], [16, 24.6]], [4, 5, 4, 1.4], { luz: 0.3 });
      else if (B) for (const k of [-1, 1, -0.5, 0.5, 0]) fita(1, [[16 + k * 6, 10], [16 + k * 10.4, 17], [16 + k * 9.8, 23], [16 + k * 7.4, 26.4]], [5, 6.4, 6, 3.4], { luz: k < 0 ? 0.3 : 0 });
      else dois(1, [[8, 11], [5.2, 17], [5.4, 23], [8.6, 26]], [5, 6, 5.4, 2.4], { luz: 0.35 });
      cupula(10.4);
      frente(franja("lado"));
      if (T) dois(6, [[7, 13], [5.4, 18], [6, 23], [8.6, 25.2]], [3, 4, 3.6, 1.2], { luz: 0.4 });
      break;
    case 2: // Volumosa: escovão de diva em nuvens largas
      fundo(12, 32, 1.5);
      queda("cacho", { w: 13.4, y: 36, y0: 9, r: 3.6 });
      cupula(12, 1.6);
      frente(["reta", "lado"].includes(franja("")) ? franja("") : "topete");
      break;
    case 3: { // Afro: redondo e cheio, cachinhos com luz de esfera
      const cx = S ? 18.6 : 16,
        rx = S ? 12.4 : 14.4;
      bola(1, cx, 14, rx, 13.4, { chapa: 2 });
      let j = 0;
      for (let y = 2.4; y < 27; y += 2.3, j++)
        for (let x = cx - rx + 1.6 + (j % 2) * 1.35; x < cx + rx - 1; x += 2.7) {
          const a = (x - cx) / rx,
            b = (y - 14) / 13.4,
            d = a * a + b * b;
          if (d > 0.86) continue;
          const face = T ? Math.abs(x - 16) < 8.2 && y > 9.4 : S ? y > 9.6 && x < 14.6 + (y - 10) * 0.36 : false;
          if (face) continue;
          const l = -(a * 0.6 + b * 0.8);
          bola(S || (y < 11 && T) ? 6 : 1, x, y, 1.75, 1.6, { fio: 0, dk: l > 0.45 ? 1 : l < -0.4 ? -1 : 0 });
        }
      if (T) for (let i = 0; i < 7; i++) bola(6, 8.6 + i * 2.46, 10.6 + Math.abs(i - 3) * Math.abs(i - 3) * 0.32, 1.7, 1.6, { fio: 0 });
      if (S) for (const [x, y] of [[11, 10], [12.8, 10.9], [14.8, 12], [16, 14], [16.8, 16.4], [17.6, 18.8]]) bola(6, x, y, 1.7, 1.6, { fio: 0 });
      break;
    }
    case 4: { // Coque: alto, enrolado, com anel dourado e fios soltos no rosto
      const cx = S ? 20 : 16;
      preso(cx, 6);
      bola(6, cx, 3.8, 5.6, 3.9, { luz: 1 });
      fita(6, [[cx - 4.6, 4.4], [cx - 1, 2], [cx + 3.4, 2.8], [cx + 3.6, 5.2]], [1.6, 2.6, 2.6, 1.4], { luz: 0.35 });
      fita(6, [[cx - 2.4, 5.4], [cx + 0.4, 4.2], [cx + 2.2, 5]], [1.2, 1.8, 1.2]);
      aro(6, cx, 7.3, 3.2, OURO28);
      if (T) dois(6, [[8, 12.4], [6.4, 16], [7.2, 20], [6.2, 24]], [1.6, 1.9, 1.6, 0.8]);
      if (S) fita(6, [[14.6, 12.4], [14.8, 16], [15.6, 20], [14.8, 23.6]], [1.6, 1.8, 1.6, 0.8]);
      break;
    }
    case 5: { // Colmeia: penteado alto em voltas, bem anos 60
      const c = S ? 19 : 16;
      if (S) preso(19, 6);
      else if (B) preso(16, 6);
      orelha = 1;
      bola(6, c, 7.4, S ? 9.4 : 10, 7, { chapa: 2, so: (u, v) => B || v < 9.6 });
      fita(6, [[c - 8.6, 12.6], [c - 7.6, 8.4], [c, 7.4], [c + 8, 10.6]], [3, 4.6, 4.8, 3.4], { luz: 0.3 });
      fita(6, [[c + 8.6, 11], [c + 7.6, 6.6], [c + 0.6, 5], [c - 7.6, 7.2]], [2.6, 4.2, 4.6, 2.6], { luz: 0.72 });
      fita(6, [[c - 7, 5.6], [c - 3, 2.4], [c + 3, 2], [c + 6.8, 5]], [2.6, 4, 4.2, 2.8], { luz: 0.3 });
      bola(6, c + 0.4, 3.4, 2.6, 1.9, { luz: 1 });
      if (T) {
        fita(6, [[7.2, 17.6], [8.4, 12.8], [12, 10], [17, 9], [21.4, 10.4]], [1.4, 3.6, 4, 3.8, 2.6], { luz: 0.4 });
        fita(6, [[24.8, 17.6], [23.6, 12.8], [21, 10], [17.6, 8.6]], [1.4, 3.4, 3.6, 2], { luz: 0 });
        dois(6, [[7.4, 17], [6.4, 20.4], [7.4, 23.4]], [1.8, 1.8, 0.8]);
      }
      if (S) fita(6, [[11.4, 10.8], [15, 10], [18, 13.4], [17.6, 18.6]], [2.4, 3.8, 3.8, 1.6], { luz: 0.35 });
      break;
    }
    case 6: { // Moicano: crista alta de cachos, laterais raspadas
      const R = pal28(mixc(sk, OP.wc[1][I("wc")], 0.3));
      orelha = 1;
      if (T) fita(6, [[7.8, 15.4], [9, 10.8], [16, 9], [23, 10.8], [24.2, 15.4]], [1.4, 2.8, 2.4, 2.8, 1.4], { pal: R, chapa: 2 });
      else bola(S ? 6 : 1, S ? 18.8 : 16, 15, S ? 7.4 : 8.6, S ? 8.4 : 9.4, { pal: R, chapa: 2, so: S ? (u, v) => v < 11 || u > 13.6 + (v - 11) * 0.42 : null });
      if (S) for (const [x, y, r] of [[25, 21, 2.6], [26.4, 17, 3], [26, 12.6, 3.4], [23.6, 8.2, 3.7], [19.4, 5, 3.9], [14.6, 4.6, 3.7], [11.6, 7.4, 3]]) bola(6, x, y, r, r * 0.95, { luz: 1 });
      else if (B) for (const [x, y, r] of [[16, 24, 2.4], [15.4, 20.6, 3], [16.6, 16.6, 3.4], [15.2, 12.2, 3.7], [16.8, 7.8, 4], [14.8, 4.2, 3.6], [18.2, 4, 3.2]]) bola(1, x, y, r, r * 0.92, { luz: 1 });
      else for (const [x, y, r] of [[13.2, 4.4, 3.3], [19, 4, 3.3], [16, 2.9, 2.9], [12.6, 7.8, 2.9], [19.4, 7.6, 3], [15.8, 6.4, 3.4], [16.2, 9.4, 2.5]]) bola(6, x, y, r, r * 0.92, { luz: 1 });
      break;
    }
    case 7: // Pixie: curtinho repicado com franja varrida
      orelha = 1;
      if (T) bola(1, 16, 13, 9.6, 9, { chapa: 1, so: (u, v) => v < 17 });
      if (S) {
        fita(6, [[13, 9], [18, 5.6], [23.4, 9], [24.6, 14.6], [21.6, 21]], [4, 5.4, 6, 5.6, 2], { luz: 0.32 });
        fita(6, [[14.6, 11], [19, 10.4], [21.6, 14.6], [20.4, 20.4]], [3.4, 4.6, 4.6, 1.4], { luz: 0.35 });
        fita(6, [[18, 6.4], [12.4, 6.6], [9.8, 9.6], [9.6, 13.6]], [4, 4.6, 3.6, 1], { luz: 0.4 });
        fita(6, [[16, 10.6], [16, 14], [15, 17.6]], [3, 2.6, 0.8]);
      } else if (B) {
        cupula(8.8);
        for (const k of [-0.8, 0.8, -0.3, 0.3]) fita(1, [[16 + k * 6, 14], [16 + k * 8, 20], [16 + k * 5, 25.4]], [5, 5, 1.2], { luz: k < 0 ? 0.3 : 0 });
      } else {
        fita(6, [[9.8, 7], [7.4, 10.4], [7, 14.4], [8, 17.8]], [4, 4, 2.8, 0.9], { luz: 0.3 });
        fita(6, [[21, 5.4], [24.2, 9], [25, 13.4], [24, 17.6]], [4.4, 4.2, 3, 0.9]);
        fita(6, [[22.6, 7.6], [17, 4.6], [11.4, 5.4], [8.4, 9.8]], [3, 5, 5, 3], { luz: 0.55 });
        fita(6, [[22, 8.8], [17.4, 7.6], [12.8, 9.4], [9.4, 14]], [3, 4.6, 4.4, 0.9], { luz: 0.4 });
        fita(6, [[22.4, 9.6], [19, 10], [15.4, 12.2]], [2.4, 2.8, 0.8]);
      }
      break;
    case 8: { // Tranças: duas tranças grossas com anéis dourados
      fundo(8.8, 18);
      cupula(9);
      frente(franja("centro"));
      const tr = (x, l) => {
        let j = 0;
        for (let y = 19; y < 42; y += 2.5, j++) {
          const r = 2.5 - (y > 36 ? 0.5 : 0);
          fita(l, [[x - 2.1, y - 1.1], [x + 0.2, y + 0.9]], [r, r + 0.3], { fio: 0, luz: j % 2 ? 0 : 0.4 });
          fita(l, [[x + 2.1, y + 0.1], [x - 0.2, y + 2.1]], [r, r + 0.3], { fio: 0 });
          if (j == 3 || j == 6) aro(l, x, y + 1, 1.8, OURO28);
        }
        aro(l, x, 41.4, 1.5, EC);
        fita(l, [[x, 42], [x, 44], [x + 0.3, 46.4]], [2.4, 3, 0.8]);
      };
      if (S) tr(22, 1);
      else tr(6.4, B ? 1 : 6), tr(25.6, B ? 1 : 6);
      break;
    }
    case 9: // Chanel: corte preciso com pontas para a frente
      fundo(9.6, 24);
      if (S) fita(1, [[24, 12], [25.2, 18], [24, 22.6]], [6, 6, 5], { luz: 0.3, reto: 1 }), fita(6, [[18.4, 12], [18.8, 18], [16.8, 25]], [5, 6, 4], { reto: 1, luz: 0.3 });
      else if (B) for (const k of [-1, 1, -0.5, 0.5, 0]) fita(1, [[16 + k * 6, 10], [16 + k * 9, 17], [16 + k * 9, 24]], [5, 5.6, 5.6], { reto: 1, luz: k < 0 ? 0.3 : 0 });
      cupula(9.8);
      if (T) dois(6, [[8.4, 9], [6, 15], [6.4, 25.4]], [4.4, 4.8, 4], { reto: 1, luz: 0.42 });
      frente("reta");
      break;
    case 10: // Cachos: molas definidas até o peito
      fundo(11.4, 34, 2);
      queda("cacho", { w: 13, y: 39, y0: 7, r: 2.6 });
      if (!B) {
        const L = S ? [[12, 9], [14.6, 6.6], [18, 5.6], [21.6, 6.8], [24.4, 9.6], [15.6, 10.4], [19, 10.2], [22.4, 12.4], [17.8, 14], [21, 16.4], [18.8, 18.4]] : [[16, 4], [11.6, 4.8], [20.4, 4.8], [7.8, 7.6], [24.2, 7.6], [13.6, 7.4], [18.4, 7.4], [10, 10], [22, 10], [16, 8.6], [7.2, 13], [24.8, 13], [6.4, 17.4], [25.6, 17.4]];
        L.forEach(([x, y], i) => bola(6, x, y, 2.75, 2.5, { luz: i % 2 == 0 }));
      } else for (const [x, y] of [[16, 5], [11.6, 6], [20.4, 6], [8, 9], [24, 9], [14, 9.4], [18.6, 9.6]]) bola(1, x, y, 2.9, 2.6, { luz: x < 17 });
      break;
    case 11: // Rabo lateral: baixo, cheio, jogado sobre um ombro
      fundo(8.6, 20);
      cupula(9);
      frente(["reta", "cortina"].includes(franja("")) ? franja("") : "lado");
      orelha = 1;
      {
        const l = B ? 1 : S ? 1 : 6,
          m = B ? -1 : 1,
          x = S ? 23 : 16 + 9.6 * m;
        rabo(l, [[x, 20.4], [x + 2.4 * m, 25], [x + 0.6 * m, 30.5], [x + 2.2 * m, 36], [x - 0.6 * m, 42]], 6.4, "liso");
        aro(l, x, 20.8, 2.2, OURO28);
      }
      break;
    case 12: // Ondas Hollywood: risca lateral e ondas em S com brilho
      fundo(11, 32, 3);
      queda("onda", { w: 12.4, y: 35, y0: 10, g: 1.15 });
      cupula(11, 0.6);
      if (S) frente("lado");
      if (T) {
        fita(6, [[11.4, 6.8], [8, 9], [6, 13.4], [6.8, 18], [5, 23], [6.4, 28]], [3.4, 4.6, 4, 3.6, 3.8, 1.2], { luz: 0.2 });
        fita(6, [[10.6, 6], [17, 4.4], [23, 7], [26, 12], [24.8, 17], [27, 22], [25, 28]], [3, 5.6, 6, 5, 4.4, 4.4, 1.2], { luz: 0.22 });
        fita(6, [[10.8, 8.2], [16, 8], [21, 9.8], [23.8, 13.6]], [2, 4, 3.8, 1.4], { luz: 0.35 });
        for (const [x, y] of [[25, 13], [24.4, 18.4], [26.4, 22.6], [6.2, 14.4], [5.2, 22.4]]) bola(6, x - 0.6, y, 1.2, 0.9, { chapa: 5 });
      }
      break;
    case 13: { // Rabo alto: salta do alto e cascateia até a cintura
      const cx = S ? 20.6 : 16,
        m = B ? -1 : 1;
      if (S) rabo(1, [[20.6, 5], [25.4, 3.4], [28.4, 9], [27.4, 18], [28.6, 28], [26.4, 40]], 6.6, "liso");
      else rabo(B ? 6 : 1, [[16, 4.6], [16 + 6 * m, 2.6], [16 + 11.4 * m, 7], [16 + 11.2 * m, 17], [16 + 12.4 * m, 28], [16 + 10 * m, 41]], 6.8, "liso");
      preso(cx, 5);
      bola(6, cx, 3.8, 3.4, 2.6, { luz: 1 });
      aro(6, cx, 6.2, 2.7, OURO28);
      if (T && I("bg")) frente(franja(""));
      if (T) dois(6, [[8, 12.6], [6.8, 16.4], [7.2, 21]], [1.6, 1.8, 0.8]);
      break;
    }
    case 14: // Maria-chiquinha: altas, fofas, com pompons coloridos
      orelha = 1;
      pinM((m) => {
        const x = S ? 22.6 : 16 + 9 * m;
        rabo(1, S ? [[22.6, 9], [26.4, 11], [27, 18], [25.6, 27], [27, 34]] : [[x, 9], [x + 3.4 * m, 11.6], [x + 3 * m, 19], [x + 3.6 * m, 27], [x + 2 * m, 34]], 6, "cacho");
      });
      cupula(8.6);
      frente(franja("cortina"));
      pinM((m) => {
        const x = S ? 22.6 : 16 + 8.8 * m;
        joia(B ? 1 : 6, x, 8.8, 2, EC);
      });
      break;
    case 15: // Mega volume: a nuvem maior de todas
      fundo(13.4, 32, 0);
      queda("cacho", { w: 15, y: 37, y0: 7, r: 4.4 });
      if (B) for (const [x, y] of [[9.6, 5.4], [22.4, 5.4], [16, 3.8], [12, 9.4], [20, 9.4]]) bola(1, x, y, 4.8, 4, { luz: x < 18 });
      else if (S) for (const [x, y, r] of [[25, 8, 4.6], [20, 4.4, 4.4], [14, 5, 4.2], [22, 13, 4.4], [17, 9.4, 4], [19, 16.6, 3.4], [12, 8.6, 2.8]]) bola(6, x, y, r, r * 0.88, { luz: 1 });
      else for (const [x, y, r] of [[4.8, 9.6, 4.4], [27.2, 9.6, 4.4], [9, 4.8, 4.4], [23, 4.8, 4.4], [16, 3.6, 4.6], [6, 14.6, 3.2], [26, 14.6, 3.2], [11.6, 8, 3.6], [20.6, 7.8, 3.8], [16, 7.2, 3]]) bola(6, x, y, r, r * 0.86, { luz: x < 24 });
      break;
    case 16: // Cleópatra: longa, reta, com contas douradas nas pontas
      fundo(9.8, 36);
      queda("liso", { w: 11, y: 37, reto: 1 });
      cupula(9.8);
      if (T) dois(6, [[8.2, 9], [5.8, 15], [5.6, 24], [5.8, 34]], [4.4, 4.8, 4.8, 4.4], { reto: 1, luz: 0.3 });
      frente("reta");
      if (T) for (const y of [29.4, 32.6]) aro(6, 5.8, y, 2, OURO28), aro(6, 26.2, y, 2, OURO28);
      if (S) for (const y of [31, 34]) aro(1, 23.6, y, 3.6, OURO28);
      if (B) for (const y of [31, 34]) fita(1, [[6.4, y], [16, y + 0.6], [25.6, y]], 1.5, { pal: OURO28, fio: 0, luz: 0.25 });
      if (!B) S ? fita(6, [[10, 8], [15, 6.4], [21, 7.6], [25, 12]], 1.5, { pal: OURO28, fio: 0 }) : fita(6, [[7, 9.4], [11, 6.8], [16, 6], [21, 6.8], [25, 9.4]], 1.5, { pal: OURO28, fio: 0, luz: 0.3 });
      if (T) joia(6, 16, 6.2, 1.3, EC);
      break;
    case 17: // Space buns: dois coques enrolados e mechas longas
      fundo(8.8, 32);
      queda("onda", { w: 10.4, y: 34, y0: 13, g: 0.85 });
      cupula(9);
      frente(franja("cortina"));
      pinM((m) => {
        const x = S ? 20.4 : 16 + 8.4 * m,
          l = B ? 1 : 6;
        bola(l, x, 4.8, 4.5, 4.1, { luz: 1 });
        fita(l, [[x - 2.6, 5.8], [x - 1, 3], [x + 2, 3.6], [x + 1.6, 6]], [1.2, 1.9, 1.9, 1], { luz: 0.35 });
        aro(l, x, 8.6, 2, EC);
      });
      break;
    case 18: // Blowout anos 80: escova cheia, pontas viradas para fora
      fundo(12, 24, 1.5);
      if (S) {
        fita(1, [[23, 8], [28, 14], [26.6, 20], [30.2, 25]], [6, 6.4, 6, 1.4], { luz: 0.3 });
        fita(1, [[21, 12], [24, 19], [24, 24], [28, 28.4]], [6, 6, 5, 1.2], { luz: 0.35 });
      } else if (B)
        for (const k of [-1, 1, -0.55, 0.55, 0]) fita(1, [[16 + k * 6, 8], [16 + k * 12.6, 14], [16 + k * 11.6, 21], [16 + k * 14.6, 26 + (1 - Math.abs(k)) * 2]], [6, 7, 6.4, 1.4], { luz: k < 0 ? 0.3 : 0 });
      else {
        dois(1, [[9, 6], [3.6, 11], [4, 17], [4.4, 21], [1, 25.4]], [6, 6.4, 6, 4.6, 1.2], { luz: 0.35 });
        dois(1, [[9, 9], [6.4, 15], [6.6, 21], [6, 25], [3, 29]], [5, 5.4, 5, 3.8, 1], { luz: 0.4 });
      }
      cupula(11.6, 2);
      if (T) {
        dois(6, [[15.6, 4.4], [9.4, 5], [5.4, 9.6], [5.6, 14.4], [2, 18.4]], [4.4, 5.6, 5, 4.2, 1.2], { luz: 0.3 });
        dois(6, [[15.8, 7.4], [11.4, 8.2], [8.2, 12], [7.4, 15.4], [4.6, 18.6]], [3.4, 4.4, 3.8, 2.8, 0.9], { luz: 0.34 });
      }
      if (S) frente("topete");
      break;
    case 19: // Wolf cut: camadas repicadas com pontas viradas
      fundo(9.6, 28);
      if (S) for (const [y, x] of [[31, 27], [26, 28], [21, 28.4]]) fita(1, [[22, y - 14], [24.4, y - 7], [23.8, y - 3], [x, y]], [5.4, 5.4, 4.4, 1], { luz: 0.3 });
      else if (B) for (const y of [33, 28, 23]) for (const k of [-1, 1, -0.4, 0.4]) fita(1, [[16 + k * 6, y - 15], [16 + k * 9.6, y - 7], [16 + k * 8.6, y - 3], [16 + k * 11.4, y - (Math.abs(k) < 0.5 ? -1 : 0)]], [5, 6, 5, 1], { luz: k < 0 ? 0.35 : 0 });
      else for (const [y, x] of [[33, 3.4], [28, 2.8], [23, 2.6]]) dois(1, [[8.4, y - 14], [6, y - 7], [6.6, y - 3], [x, y]], [4.6, 5, 4.2, 1], { luz: 0.4 });
      cupula(10);
      frente(franja("cortina"));
      if (T) dois(6, [[7.2, 13], [5.8, 17], [6.6, 21], [4.4, 24.4]], [2.6, 3.4, 3, 0.9], { luz: 0.4 });
      break;
    case 20: // Bob geométrico: assimétrico, corte de navalha e uma mecha colorida
      fundo(9.4, 21);
      if (S) fita(1, [[23.6, 12], [25, 17], [24.4, 21]], [6, 6, 5], { reto: 1, luz: 0.3 }), fita(6, [[18.4, 11], [18.6, 18], [16.6, 24.4]], [5, 5.6, 4.4], { reto: 1, luz: 0.3 });
      else if (B) [-1, 1, -0.5, 0.5, 0].forEach((k) => fita(1, [[16 + k * 6, 10], [16 + k * 9, 17], [16 + k * 9, 25 + k * 3.4]], [5, 5.6, 5.6], { reto: 1, luz: k < 0 ? 0.3 : 0 }));
      cupula(9.8);
      if (T) {
        fita(6, [[8.4, 9], [5.8, 16], [6.2, 30]], [4.4, 5.2, 4.6], { reto: 1, luz: 0.36 });
        fita(6, [[23.6, 9], [26, 14], [25.6, 21]], [4.4, 5, 4.4], { reto: 1 });
        fita(6, [[7.6, 12], [7.4, 20], [7.6, 30]], [1.2, 1.5, 1.6], { reto: 1, pal: P2, fio: 0 });
      }
      frente("reta");
      break;
    case 21: // Cachos gigantes: babyliss largo até a cintura
      fundo(12, 42, 2);
      queda("cacho", { w: 14.4, y: 47, y0: 11, r: 3.9 });
      cupula(12, 1.2);
      frente(["lado", "topete"].includes(franja("")) ? franja("") : "centro");
      if (T) for (const [y, x] of [[20, 5.6], [24.6, 6.6], [29, 5.8]]) bola(6, x, y, 2.9, 2.6, { luz: 1 }), bola(6, 32 - x, y, 2.9, 2.6, { luz: 1 });
      break;
    case 22: // Bicolor: metade de cada cor
      fundo(10.4, 43);
      queda("onda", { w: 11.8, y: 46, y0: 12 });
      cupula(10.2);
      frente("centro");
      ombro(32, 5.8, 1);
      F.forEach((f) => {
        const xs = f.t == "fita" ? f.c.reduce((a, c) => a + c[0], 0) / f.c.length : f.x;
        if (S ? f.l == 6 && f.c && f.c[0][0] < 13 : B ? xs > 16.1 : xs < 15.9) f.pal = P2;
      });
      break;
    case 23: { // Torre escultural: rolos empilhados com anéis de ouro
      const c = S ? 19.4 : 16;
      preso(c, 7);
      for (const [y, rx, ry] of [[8.2, 7.4, 2.6], [4.9, 6, 2.4], [2, 4.4, 1.9]]) {
        bola(6, c, y, rx, ry, { luz: 1, fio: 0 });
        fita(6, [[c - rx * 0.7, y + 0.6], [c, y - ry * 0.35], [c + rx * 0.7, y + 0.5]], [0.7, 1.1, 0.7], { chapa: 4 });
      }
      for (const [y, rx] of [[6.7, 5.4], [3.6, 4.2]]) fita(6, [[c - rx, y], [c, y + 0.5], [c + rx, y]], 1.3, { pal: OURO28, fio: 0, luz: 0.3 });
      joia(6, c, 1, 1.2, EC);
      if (T) dois(6, [[8, 12.6], [6.6, 17], [7.4, 22]], [1.6, 2, 0.8]);
      break;
    }
    case 24: { // Chamas: labaredas para cima, pontas na cor da sombra
      const c = S ? 19 : 16,
        q = S ? 0.72 : 1,
        l = B ? 1 : 6;
      preso(c, 8);
      orelha = 1;
      // uma fogueira só: massa cheia embaixo, línguas largas que se curvam e pontas na cor da sombra
      const PG = P.map((x, i) => mixc(P2[i], x, 0.25));
      bola(l, c, 8.6, 9 * q, 5.6, { chapa: 2 });
      for (const [a, b, x, y, w, g] of [[-8.6, 11.4, -9.6, 3.4, 5.4, -1], [8.6, 11.4, 9.8, 3.8, 5.4, 1], [-5.4, 9, -6.8, 0.9, 6.6, 1], [5.6, 9, 6, 0.8, 6.6, -1], [0.2, 9.4, 0.4, -0.6, 7.4, 1]])
        fita(l, [[c + a * 0.8 * q, b + 2], [c + (a + g * 0.9) * q, b - 1.6], [c + ((a + x) / 2 - g * 0.9) * q, (b + y) / 2], [c + x * q, y]], [w * 0.8, w, w * 0.8, 1.1], { g: PG, luz: 0.3 });
      if (T) dois(6, [[16.6, 10], [12, 9.6], [8.6, 12.6], [7.4, 17]], [2.6, 3.4, 3, 1], { luz: 0.35 });
      break;
    }
    case 25: { // Cristais: coroa de lascas facetadas e cabelo liso longo
      fundo(9.4, 38);
      queda("liso", { w: 10.4, y: 41 });
      cupula(9.4, -1.4);
      frente(franja("centro"));
      const G = [P2[1], mixc(P2[2], "#ffffff", 0.2), mixc(P2[3], "#ffffff", 0.35), mixc(P2[3], "#ffffff", 0.7), "#ffffff", "#ffffff"],
        l = B ? 1 : 6,
        c = S ? 18 : 16,
        q = S ? 0.75 : 1;
      for (const [x, dx, h, w] of [[-7.6, -4, 6.6, 2], [7.6, 4, 6.6, 2], [-3.9, -1.8, 7.6, 2.1], [3.9, 1.8, 7.6, 2.1], [0, 0, 8.4, 2.4]]) {
        const b = 7.8 + Math.abs(x) * 0.3,
          X = c + x * q,
          t = [X + dx, b - h];
        poli(l, [[X - w, b - 1.2], t, [X + 0.1, b + 0.8]], { pal: G, chapa: 4 });
        poli(l, [[X, b + 0.8], t, [X + w, b - 1.2]], { pal: G, chapa: 1 });
      }
      break;
    }
    case 26: // Jardim: ondas longas com flores
      fundo(10.4, 42);
      queda("onda", { w: 11.8, y: 46, y0: 12 });
      cupula(10);
      frente(franja("lado"));
      ombro(32, 5.8, 1);
      {
        const l = B ? 1 : 6;
        (S ? [[13, 7.4, 1.9, 0], [17.4, 5, 2.2, 1], [22, 7, 1.9, 2], [24.4, 13, 2, 0], [22.6, 21, 1.8, 1], [24.4, 30, 1.7, 2]] : [[7.4, 8.6, 2.2, 0], [12, 5.2, 1.9, 1], [20.4, 5, 2, 2], [24.6, 8.8, 2.3, 0], [5.4, 17, 1.8, 2], [26.8, 18, 1.9, 1], [5, 27, 1.7, 0], [27, 28, 1.7, 2]]).forEach(([x, y, r, i]) => flor(l, x, y, r, ["#ff5fa8", "#ffffff", "#ffb347"][i]));
      }
      break;
    case 27: // Rabos gigantes: dois rabos altos e lisos até o joelho, com laços
      orelha = 1;
      pinM((m) => {
        const x = S ? 22 : 16 + 8.6 * m;
        rabo(1, S ? [[22, 7], [27, 8], [28, 18], [26.6, 32], [27.6, 44], [26, 53]] : [[x, 7], [x + 4 * m, 7.6], [x + 4.2 * m, 18], [x + 3.4 * m, 32], [x + 4.2 * m, 44], [x + 2.6 * m, 53]], 6.2, "liso");
      });
      cupula(8.6);
      frente(franja("reta"));
      pinM((m) => {
        const x = S ? 22 : 16 + 8.6 * m;
        laco28(F, B ? 1 : 6, x, 6.6, 0.62, EC);
      });
      break;
    // ---- 49.0: seis penteados novos ----
    case 28: { // Coroa de tranças: tudo preso e uma trança grossa contornando a cabeça como uma tiara
      preso(S ? 19 : 16, 6);
      orelha = 1;
      const tr = (l, path, r) => {
        const c = curva28(path, 1);
        let ac = 9,
          j = 0;
        for (let i = 1; i < c.length; i++) {
          ac += Math.hypot(c[i][0] - c[i - 1][0], c[i][1] - c[i - 1][1]);
          if (ac < r * 0.8) continue;
          ac = 0;
          j++;
          const [x, y] = c[i],
            d = Math.hypot(x - c[i - 1][0], y - c[i - 1][1]) || 1,
            tx = (x - c[i - 1][0]) / d,
            ty = (y - c[i - 1][1]) / d,
            nx = -ty,
            ny = tx;
          // gomos redondos, um de cada lado do eixo, desencontrados: lido de longe como trança
          const m = j % 2 ? 1 : -1;
          bola(l, x + nx * r * 0.42 * m, y + ny * r * 0.42 * m, r * 0.95, r * 0.8, { fio: 0, luz: m < 0 ? 1 : 0 });
        }
      };
      if (S) tr(6, [[11.4, 11], [13, 6.4], [18, 3.6], [23.4, 5.4], [26, 10.4], [25, 15]], 2.7);
      else if (B) tr(1, [[6.6, 15], [8, 8.4], [16, 4.6], [24, 8.4], [25.4, 15]], 2.8), tr(1, [[8, 17], [16, 18.6], [24, 17]], 2.4);
      else tr(6, [[7, 14.4], [7.6, 8.8], [11.6, 4.8], [16, 3.8], [20.4, 4.8], [24.4, 8.8], [25, 14.4]], 2.7);
      if (!B) joia(6, S ? 18 : 16, S ? 3.4 : 3.6, 1.1, EC);
      break;
    }
    case 29: // Pompadour: lados presos e um rolo altíssimo sobre a testa
      orelha = 1;
      if (T) bola(1, 16, 13, 9.4, 8.6, { chapa: 1, so: (u, v) => v < 16 });
      if (S) {
        fita(6, [[21.6, 18], [23.6, 12.4], [21.4, 7.4], [16, 5]], [2.4, 5, 5.4, 4], { luz: 0.4 });
        bola(6, 13.6, 4.4, 5.6, 3.8, { luz: 1 });
        fita(6, [[9.4, 6.2], [11, 1.8], [16.6, 1.2], [19.6, 4.4]], [2.6, 4, 3.8, 2], { luz: 0.5 });
      } else if (B) {
        cupula(9, 1);
        for (const k of [-0.8, 0.8, -0.3, 0.3]) fita(1, [[16 + k * 6, 12], [16 + k * 8.4, 17], [16 + k * 6, 21]], [5, 4.6, 1.2], { luz: k < 0 ? 0.3 : 0 });
      } else {
        dois(6, [[8, 16.4], [8, 11.6], [11.4, 7.8], [15, 6.6]], [1.6, 3.6, 4.4, 3], { luz: 0.45 });
        bola(6, 16, 3.6, 8.2, 3.6, { luz: 1 });
        fita(6, [[8.6, 5.4], [10.6, 1.2], [16, 0.4], [21.6, 1.2], [23.6, 5.2]], [2.6, 4.2, 4.6, 4.2, 2.4], { luz: 0.55 });
        fita(6, [[10.4, 4.6], [16, 2.8], [21, 4.8]], [1.4, 2, 1.2], { chapa: 4 });
      }
      break;
    case 30: // Sereia: ondas até os joelhos, pérolas no alto e uma estrela-do-mar
      fundo(10.6, 50);
      queda("onda", { w: 12.4, y: 53, y0: 12, g: 1.1 });
      cupula(10.2);
      frente(franja("centro"));
      ombro(36, 5.4, 1);
      {
        const l = B ? 1 : 6,
          PE = ["#8a8fb0", "#c4c8e0", "#e8ecff", "#ffffff", "#ffffff", "#ffffff"];
        (S ? [[13, 7.6], [18, 5.4], [23, 7.4], [25, 12.6]] : [[8, 9.4], [12, 6.2], [16, 5.4], [20, 6.2], [24, 9.4]]).forEach(([x, y]) => joia(l, x, y, 0.9, PE));
        if (T) for (const y of [22, 27, 32]) joia(6, 6 + (y % 2), y, 0.8, PE), joia(6, 26 - (y % 2), y + 1.5, 0.8, PE);
        if (!B) {
          const x = S ? 22 : 23,
            y = 6;
          for (let a = 0; a < 5; a++) {
            const t = -Math.PI / 2 + (a * 2 * Math.PI) / 5;
            fita(l, [[x, y], [x + Math.cos(t) * 2.4, y + Math.sin(t) * 2.4]], [1.4, 0.6], { pal: EC, fio: 0, luz: 0.4 });
          }
          joia(l, x, y, 0.9, EC);
        }
      }
      break;
    case 31: { // Locs: mechas finas e firmes até a cintura, com anéis dourados
      fundo(9.6, 40);
      cupula(9.6);
      const lc = (l, x0, x1, y1, k) => {
        fita(l, [[x0, 10], [x0 + (x1 - x0) * 0.5 + Math.sin(k) * 0.6, (10 + y1) / 2], [x1, y1]], [2.2, 2.3, 1.6], { luz: k % 2 ? 0.35 : 0, fio: 0 });
        if (k % 3 == 0) aro(l, x0 + (x1 - x0) * 0.4, 10 + (y1 - 10) * 0.45, 1.3, OURO28);
      };
      if (S) for (let k = 0; k < 6; k++) lc(1, 19 + k * 1.4, 21 + k * 1.6, 38 - k * 1.5, k);
      else if (B) for (let k = 0; k < 9; k++) lc(1, 8.4 + k * 1.9, 7 + k * 2.25, 40 - Math.abs(k - 4) * 0.8, k);
      else for (let k = 0; k < 4; k++) lc(1, 8.4 - k * 0.1, 6.4 - k * 0.9, 38 - k * 2, k), lc(1, 23.6 + k * 0.1, 25.6 + k * 0.9, 38 - k * 2, k + 1);
      if (T) {
        dois(6, [[16.2, 5.4], [11.6, 6.4], [8.4, 10.6], [7.4, 18]], [2.4, 2.6, 2.4, 1.6], { luz: 0.4, fio: 0 });
        dois(6, [[14, 6], [10.6, 8.4], [8.8, 14], [8.4, 26]], [2.2, 2.4, 2.2, 1.6], { luz: 0.2, fio: 0 });
      }
      if (S) fita(6, [[12.4, 9], [16.4, 5.6], [21, 7], [22.4, 12]], [2.4, 3.4, 3.4, 2.4], { luz: 0.4 });
      break;
    }
    case 32: { // Coração: penteado preso em forma de coração no alto da cabeça
      const c = S ? 19 : 16,
        l = B ? 1 : 6,
        q = S ? 0.55 : 1;
      preso(c, 7);
      orelha = 1;
      poli(l, [[c - 8.4 * q, 3.6], [c + 8.4 * q, 3.6], [c, 11.4]], { chapa: 2 });
      bola(l, c - 4.3 * q, 3.2, 4.6 * q, 3.4, { luz: 1 });
      bola(l, c + 4.3 * q, 3.2, 4.6 * q, 3.4, { luz: S ? 1 : 0 });
      if (!S) fita(l, [[c, 0.4], [c, 2.6]], [1.2, 0.5], { chapa: 1 }); // a fenda entre os dois lados
      fita(l, [[c - 6 * q, 2], [c - 4.2 * q, 0.8], [c - 2.4 * q, 2]], [0.8, 1.2, 0.7], { chapa: 5 });
      if (T) joia(6, c, 6.8, 1.1, EC), dois(6, [[8, 12.6], [6.6, 17], [7.4, 22]], [1.6, 2, 0.8]);
      break;
    }
    case 33: { // Leque: mechas armadas em arco atrás da cabeça, pontas na cor da sombra
      fundo(9.6, 22);
      const cx = S ? 20 : 16,
        N = S ? 6 : 9;
      for (let k = 0; k < N; k++) {
        const t = S ? (-0.55 + k * 0.17) * Math.PI : Math.PI * (1.04 + (k / (N - 1)) * 0.92),
          rx = S ? 11 : 15,
          x = cx + Math.cos(t) * rx,
          y = 12 + Math.sin(t) * 11;
        fita(1, [[cx + Math.cos(t) * 3, 12 + Math.sin(t) * 3], [cx + Math.cos(t) * rx * 0.55, 12 + Math.sin(t) * 11 * 0.55], [x, y]], [2.6, 4.4, 4.2], k % 3 == 1 ? { luz: 0.35, pal: P2 } : { luz: k % 2 ? 0.35 : 0 });
      }
      cupula(9.4);
      frente(franja("lado"));
      break;
    }
    default: // índice desconhecido (save de uma versão futura): peruca longa
      fundo(10, 47);
      queda("liso", { w: 11, y: 49 });
      cupula(9.8);
      frente(franja("centro"));
  }
  return { F, orelha };
}
function flor28(F, l, x, y, r, c, folha) {
  const P = rampa28(c),
    G = rampa28("#35a457");
  if (folha !== 0) for (const [a, b] of [[-0.95, 0.75], [0.95, 0.85]]) F.push({ t: "bola", l, x: x + a * r, y: y + b * r, rx: r * 0.42, ry: r * 0.34, pal: G, fio: 0 });
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + (i * Math.PI * 2) / 5;
    F.push({ t: "bola", l, x: x + Math.cos(a) * r * 0.62, y: y + Math.sin(a) * r * 0.62, rx: r * 0.56, ry: r * 0.54, pal: P, fio: 0, dk: i == 2 || i == 1 ? -1 : 0 });
  }
  F.push({ t: "bola", l, x, y, rx: Math.max(0.55, r * 0.3), ry: Math.max(0.55, r * 0.3), pal: OURO28, chapa: 3 });
}
function laco28(F, l, x, y, s, P) {
  const f = (p, w, e) => F.push(Object.assign({ t: "fita", l, c: curva28(p, w), pal: P, fio: 0 }, e));
  for (const m of [-1, 1]) {
    f([[x, y + 0.6 * s], [x + 2 * m * s, y + 3 * s], [x + 3.4 * m * s, y + 5.4 * s]], [1.6 * s, 2.2 * s, 2.4 * s], { reto: 1, dk: -1 });
    F.push({ t: "poli", l, p: [[x, y - 0.6 * s], [x + 3 * m * s, y - 3.2 * s], [x + 5.8 * m * s, y - 2.8 * s], [x + 6.2 * m * s, y + 1.6 * s], [x + 3.2 * m * s, y + 2.4 * s], [x, y + 0.8 * s]], pal: P });
    f([[x + 0.8 * m * s, y], [x + 3 * m * s, y - 0.5 * s], [x + 4.6 * m * s, y - 0.4 * s]], [0.7 * s, 1.5 * s, 0.9 * s], { chapa: 2 });
  }
  F.push({ t: "bola", l, x, y, rx: 1.5 * s, ry: 1.7 * s, pal: P, luz: 1, fio: 0 });
}

// ---------- acessórios ----------
// chapéu = o que fica acima da aba some (o cabelo não atravessa a copa)
// peça da mesma cor do cabelo some: troca pela primeira cor que aparece bem
function contraste28(c, hc, L) {
  const d = (a, b) => {
    const x = hx(a),
      y = hx(b);
    return Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]);
  };
  return [c].concat(L).find((k) => d(k, hc) > 125) || c;
}
const CHAPEU28 = { 7: 7.4, 11: 7.4, 12: 6.6, 13: 9, 14: 7.4 };
function acessorio28(o, view) {
  const nA = OP.ac[1].length,
    ac = (((o.ac | 0) % nA) + nA) % nA,
    S = view == 1,
    B = view == 3,
    I = (k) => (((o[k] | 0) % OP[k][1].length) + OP[k][1].length) % OP[k][1].length,
    VEC = ["#ff5fae", "#b04aff", "#ff8a3d", "#ffc83a", "#22d6a6", "#3a9aff", "#8a3cff", "#ff2b6a", "#ff9bd0", "#7a3ac0", "#ffd24a", "#3ddc97"],
    hc = OP.wc[1][I("wc")],
    ec = contraste28(o._ec || VEC[I("ec")], hc, ["#ff2b7a", "#3a9aff", "#ffffff"]),
    ROSA = contraste28("#ff4f9a", hc, ["#ffffff", "#b04aff"]),
    EC = rampa28(ec),
    OC = rampa28(OP.oc[1][I("oc")]),
    HC = pal28(OP.wc[1][I("wc")]),
    F = [],
    l = 7;
  // frente → perfil: a peça fica mais estreita e recua para o meio da cabeça; costas: espelhada
  const X = (x, q) => (S ? 17.4 + (x - 16) * (q || 0.72) : B ? 32 - x : x),
    fita = (p, w, e, q) => F.push(Object.assign({ t: "fita", l, c: curva28(p.map(([x, y]) => [X(x, q), y]), w), pal: OURO28, fio: 0 }, e)),
    bola = (x, y, rx, ry, e, q) => F.push(Object.assign({ t: "bola", l, x: X(x, q), y, rx: S ? rx * (q || 0.86) : rx, ry: ry || rx, pal: OURO28, fio: 0 }, e)),
    poli = (p, e, q) => F.push(Object.assign({ t: "poli", l, p: p.map(([x, y]) => [X(x, q), y]), pal: OURO28 }, e)),
    lado = S ? 21 : B ? 7.4 : 24.6, // lado visível da queen
    gema = (x, y, r, c) => bola(x, y, r, r, { pal: rampa28(c), luz: 1 });
  switch (ac) {
    case 1: // coroa
      for (const [x, y, w] of [[9.4, 4, 1.7], [22.6, 4, 1.7], [12.6, 2.6, 1.8], [19.4, 2.6, 1.8], [16, 1, 2]]) {
        poli([[x - w, 8], [x + (x - 16) * 0.12, y], [x, 8]], { chapa: 4 });
        poli([[x, 8], [x + (x - 16) * 0.12, y], [x + w, 8]], { chapa: 2 });
        bola(x + (x - 16) * 0.12, y, 0.95, 0.95, { luz: 1 });
      }
      fita([[8.4, 8.6], [12, 7.6], [16, 7.2], [20, 7.6], [23.6, 8.6]], 2.4, { luz: 0.3 });
      gema(16, 7.2, 1.15, "#ff2b7a");
      gema(12, 7.7, 0.85, "#4ab4ff");
      gema(20, 7.7, 0.85, "#4ab4ff");
      break;
    case 2: // tiara de brilhantes
      for (const [x, y] of [[10.6, 5.6], [21.4, 5.6], [13, 4.2], [19, 4.2], [16, 2.4]]) {
        fita([[x - 1.5, 7.6 + Math.abs(x - 16) * 0.08], [x, y], [x + 1.5, 7.6 + Math.abs(x - 16) * 0.08]], 0.95, { pal: PRATA28 });
        bola(x, y, 0.8, 0.8, { pal: PRATA28, chapa: 4 });
      }
      fita([[8, 9.4], [11.4, 7.9], [16, 7.3], [20.6, 7.9], [24, 9.4]], 1.5, { pal: PRATA28, luz: 0.3 });
      gema(16, 5.6, 1.2, "#7ad0ff");
      break;
    case 3: // flor grande na têmpora
      flor28(F, l, lado, 9.6, 4, ROSA);
      flor28(F, l, lado + (B ? 2.6 : -3.8) * (S ? -1 : 1), 6, 2, contraste28("#ffffff", hc, ["#ffb347"]), 0);
      break;
    case 4: // laço gigante no alto
      laco28(F, l, S ? 17.6 : 16, 4.2, S ? 0.95 : 1.12, EC);
      break;
    case 5: // faixa de cetim com nó
      if (S) F.push({ t: "fita", l, c: curva28([[14, 4.6], [16, 8], [17.4, 13], [18, 18]], [2.4, 2.8, 2.6, 1.6]), pal: EC, fio: 0, luz: 0.3 });
      else fita([[6.6, 12], [9.4, 8.6], [16, 6.6], [22.6, 8.6], [25.4, 12]], 2.8, { pal: EC, luz: 0.28 });
      if (!B) laco28(F, l, S ? 14.4 : 20.6, S ? 4.8 : 6.4, 0.6, EC);
      break;
    case 6: // presilhas de estrela
      (S ? [[19, 6.4, 1.5], [22.6, 10, 1.25], [18.8, 11.4, 1]] : [[22, 5.8, 1.55], [25, 10.4, 1.3], [18, 4, 1.05], [8.4, 7.6, 1.2]]).forEach(([x0, y, s], i) => {
        const x = B ? 32 - x0 : x0,
          p = [];
        for (let k = 0; k < 10; k++) {
          const a = -Math.PI / 2 + (k * Math.PI) / 5,
            r = k % 2 ? s * 0.72 : s * 1.75;
          p.push([x + Math.cos(a) * r, y + Math.sin(a) * r]);
        }
        F.push({ t: "poli", l, p, pal: i % 2 ? rampa28(contraste28("#dfe8fa", hc, ["#ff4f9a"])) : rampa28(contraste28("#ffc93c", hc, ["#ff4f9a"])) });
        F.push({ t: "bola", l, x, y, rx: 0.6, ry: 0.6, pal: OURO28, chapa: 5 });
      });
      break;
    case 7: { // cartola com fita e pedra
      const K = ["#0c0716", "#1a1230", "#2a1f46", "#3a2c5e", "#5a4a88", "#8a7ac0"];
      poli([[10.4, 7], [9.6, 0.4], [22.4, 0.4], [21.6, 7]], { pal: K }, 0.86);
      bola(16, 0.8, 6.3, 0.9, { pal: K, chapa: 4 });
      fita([[10.2, 5.8], [16, 6.6], [21.8, 5.8]], 2.4, { pal: EC, luz: 0.25 }, 0.86);
      fita([[5, 7.6], [10, 8.4], [16, 8.7], [22, 8.4], [27, 7.6]], [1.6, 2.2, 2.2, 2.2, 1.6], { pal: K, luz: 0.25 }, 0.92);
      if (!B) gema(S ? 12 : 19.6, 6.2, 1.3, "#ffffff");
      break;
    }
    case 8: // orelhas de gato
      for (const m of [-1, 1]) {
        const x = 16 + m * 7.4;
        poli([[x - 3.4, 7.4], [x + m * 1.6, 0.2], [x + 3.4, 7.4]], { pal: HC, chapa: 2 }, 0.5);
        poli([[x - 3, 7.4], [x + m * 1.4, 1], [x + 0.6, 7.4]], { pal: HC, chapa: 4 }, 0.5);
        if (!B) poli([[x - 1.7, 6.8], [x + m * 1.1, 2.6], [x + 1.9, 6.8]], { pal: rampa28("#ff9bd0"), chapa: 3 }, 0.5);
      }
      fita([[8, 9], [11.6, 7.4], [16, 6.8], [20.4, 7.4], [24, 9]], 1.1, { pal: HC, chapa: 1 });
      break;
    case 9: { // cocar de plumas de vedete
      const A = [EC, rampa28("#ffffff"), rampa28(mixc(ec, "#ffffff", 0.45))];
      [[-3, 0], [3, 0], [-2, 1], [2, 1], [-1, 2], [1, 2], [0, 0]].forEach(([k, c]) => {
        const a = k * 0.36,
          r = 8.4 - Math.abs(k) * 0.35,
          tx = 16 + Math.sin(a) * r * 1.35,
          ty = 8.6 - Math.cos(a) * r;
        fita([[16 + k * 1.1, 8], [16 + k * 1.1 + (tx - 16 - k * 1.1) * 0.6, 8 + (ty - 8) * 0.7], [tx, ty]], [1.4, 3.4, 2.6], { pal: A[c], luz: 0.7 });
        fita([[16 + k * 1.1, 8], [tx, ty + 0.6]], 0.5, { pal: A[c], chapa: 2 });
      });
      fita([[8.8, 9], [12, 7.9], [16, 7.5], [20, 7.9], [23.2, 9]], 2, { luz: 0.3 });
      gema(16, 7.4, 1.4, ec);
      break;
    }
    case 10: // guirlanda de flores
      for (const [i, x] of [[1, 8.6], [3, 12.4], [5, 16], [7, 19.6], [9, 23.4]].concat([[0, 6.8], [2, 10.4], [4, 14.2], [6, 17.8], [8, 21.6], [10, 25.2]])) {
        const y = 6.8 + ((x - 16) / 8.6) ** 2 * 3.6;
        if (i % 2) flor28(F, l, X(x, 0.85), y, 1.75, ["#ff4f9a", "#ffd24a", "#ffffff"][((i / 2) | 0) % 3], 0);
        else F.unshift({ t: "bola", l, x: X(x, 0.85), y: y + 0.3, rx: 1.5, ry: 1.1, pal: rampa28("#35a457"), fio: 0 });
      }
      break;
    case 11: // pamela: aba larga e flor
      bola(16, 5.4, 7, 4.8, { pal: OC });
      fita([[9.4, 6.4], [16, 7.6], [22.6, 6.4]], 2, { pal: EC, luz: 0.25 });
      fita([[1.4, 7], [8, 8.8], [16, 9.2], [24, 8.8], [30.6, 7]], [1.6, 2.6, 2.8, 2.6, 1.6], { pal: OC, luz: 0.24 }, 0.94);
      flor28(F, l, S ? 21 : B ? 10 : 22, 6, 2.2, "#ff4f9a");
      break;
    case 12: // boina inclinada
      bola(18, 4.6, 9.6, 4.3, { pal: OC, luz: 1 });
      fita([[8.4, 7.6], [15, 7.6], [23.4, 6.8]], 1.7, { pal: OC, chapa: 1 });
      bola(18.4, 0.6, 0.8, 0.8, { pal: OC, chapa: 4 });
      if (!B) gema(11.4, 6.2, 1.1, "#ffd24a");
      break;
    case 13: // turbante com broche e pluma
      if (!B) fita([[16, 5.6], [18.4, 2], [21.6, 0.6]], [1, 2.6, 1.4], { pal: PRATA28, luz: 0.5 });
      bola(16, 6.6, 9.4, 6, { pal: EC, chapa: 2 });
      fita([[7.4, 11.4], [9.4, 7], [16, 3.4], [22, 4.4]], [2.8, 3.8, 3.8, 2], { pal: EC, luz: 0.4 });
      fita([[24.6, 11.4], [22.6, 7.4], [16, 5], [10, 4.6]], [2.8, 3.8, 3.6, 1.8], { pal: EC });
      fita([[7.6, 11.6], [11, 9], [16, 7.2], [21, 9], [24.4, 11.6]], [2.2, 3, 3, 3, 2.2], { pal: EC, luz: 0.3 });
      if (!B) bola(16, 6.8, 1.9, 1.9, { luz: 1 }), gema(16, 6.8, 1.05, "#ffffff");
      break;
    case 14: { // chapéu de palha
      const PA = rampa28("#eec56a");
      bola(16, 5.2, 6.8, 4.6, { pal: PA });
      for (const y of [2.6, 4.4]) fita([[10.6, y + 0.6], [16, y + 1.2], [21.4, y + 0.6]], 0.6, { pal: PA, chapa: 2 });
      fita([[9.6, 6.4], [16, 7.4], [22.4, 6.4]], 1.8, { pal: EC, luz: 0.25 });
      fita([[3, 7.6], [9, 8.8], [16, 9.1], [23, 8.8], [29, 7.6]], [1.5, 2.3, 2.4, 2.3, 1.5], { pal: PA, luz: 0.24 }, 0.94);
      break;
    }
    case 15: // viseira futurista translúcida: a make aparece por baixo
      if (B) break;
      if (S) F.push({ t: "fita", l, c: curva28([[8.6, 18.4], [12, 18.2], [16, 17.8]], [4.4, 4, 2.4]), pal: EC, al: 0.5, chapa: 4 }), F.push({ t: "fita", l, c: curva28([[8.6, 16], [13, 15.9], [20.6, 16.4]], 1.1), pal: PRATA28, fio: 0 });
      else {
        fita([[8, 18.6], [16, 18.9], [24, 18.6]], [4.6, 4.4, 4.6], { pal: EC, al: 0.45, chapa: 4 });
        fita([[6.8, 16.2], [11, 15.9], [16, 16.1], [21, 15.9], [25.2, 16.2]], 1.1, { pal: PRATA28, luz: 0.3 });
        fita([[10, 20.4], [12.6, 17.4]], 0.7, { chapa: 5, al: 0.7, pal: PRATA28 });
      }
      break;
    case 16: { // véu de renda com pente de pérolas
      const V = rampa28("#fff4fb"),
        so = (u, v) => (S ? u > 15 + Math.max(0, v - 10) * 0.35 : B || v < 9 || Math.abs(u - 16) > 8.4);
      F.push({ t: "bola", l: 6, x: S ? 20 : 16, y: 17, rx: S ? 10 : 15.4, ry: 15, pal: V, al: 0.36, chapa: 4, so });
      fita([[8.6, 8.2], [12, 6.2], [16, 5.4], [20, 6.2], [23.4, 8.2]], 1.6, { luz: 0.3 });
      for (const [x, y] of [[9.4, 6.8], [12.6, 4.8], [16, 3.9], [19.4, 4.8], [22.6, 6.8]]) bola(x, y, 1.15, 1.15, { pal: PRATA28, luz: 1 });
      break;
    }
    case 17: { // chifres envernizados com anéis
      const K = rampa28(mixc(ec, "#2a0a22", 0.72));
      for (const m of [-1, 1]) {
        fita([[16 + m * 6, 8], [16 + m * 9, 5.4], [16 + m * 9.6, 2.6], [16 + m * 7.4, 0.4]], [3.8, 3.4, 2.4, 0.9], { pal: K, luz: 0.35 }, 0.55);
        fita([[16 + m * 7 - 1.3, 6], [16 + m * 7 + 1.4, 7.8]], 1.1, { chapa: 3 }, 0.55);
      }
      break;
    }
    case 18: // cesta de frutas
      for (const [a, b] of [[-1.8, 0.6], [1.8, 0.6], [0, -0.4]]) fita([[16, 4], [16 + a, 2], [16 + a * 1.9, b]], [1.4, 1.6, 0.7], { pal: rampa28("#35a457") });
      bola(16, 5, 2.7, 3.2, { pal: rampa28("#ffb52e"), luz: 1 });
      bola(11.4, 6, 2.4, 2.3, { pal: rampa28("#ff3355"), luz: 1 });
      bola(20.8, 6, 2.5, 2.3, { pal: rampa28("#ff8a2a"), luz: 1 });
      for (const [x, y] of [[23.4, 6.6], [24.4, 8.2], [22.8, 8.4]]) bola(x, y, 1.25, 1.25, { pal: rampa28("#8a3cff"), luz: 1 });
      for (const [x, y] of [[8.6, 6.8], [7.8, 8.4], [9.6, 8.6]]) bola(x, y, 1.25, 1.25, { pal: rampa28("#d0113a"), luz: 1 });
      fita([[7.4, 9.8], [11.6, 8.6], [16, 8.1], [20.4, 8.6], [24.6, 9.8]], 2, { pal: EC, luz: 0.3 });
      break;
    case 19: // resplendor: raios de sol
      for (let k = -5; k <= 5; k++) {
        const a = k * 0.23,
          r = k % 2 ? 14.6 : 12,
          c = Math.cos(a),
          s = Math.sin(a),
          y1 = Math.max(0.6, 14 - c * r);
        fita([[16 + s * 8.4, 14 - c * 7.4], [16 + s * r, y1]], [1.7, 0.9], { chapa: k < 0 ? 4 : 3 });
        fita([[16 + s * 8.4 + 0.7, 14 - c * 7.4 + 0.3], [16 + s * r + 0.4, y1 + 0.4]], 0.6, { chapa: 1 });
        if (k % 2) bola(16 + s * r, y1, 0.9, 0.9, { chapa: 5 });
      }
      fita([[8, 10.6], [11.4, 8.2], [16, 7.2], [20.6, 8.2], [24, 10.6]], 2.2, { luz: 0.3 });
      gema(16, 7.2, 1.3, ec);
      break;
  }
  return { F, corte: CHAPEU28[ac] || 0 };
}

// ---------- ligação com o retrato e com o boneco ----------
// camadas prontas: {tr: atrás, fr: frente, ac: acessório} em pixels [x, y, cor, camada]
function cabelo28(o, view, W, H, map, inv, un) {
  const { F, orelha } = peruca28(o, view),
    A = acessorio28(o, view),
    grade = () => ({ C: new Array(W * H).fill(null), R: new Uint8Array(W * H) }),
    g1 = grade(),
    g6 = grade();
  const so = A.corte ? (f) => Object.assign({}, f, { so: (u, v) => v > A.corte && (!f.so || f.so(u, v)) }) : (f) => f;
  const P = (g) => (x, y, c, l) => ((g.C[y * W + x] = c), l == null || (g.R[y * W + x] = l)),
    G = (g) => (x, y) => g.C[y * W + x];
  pinta28(F.filter((f) => f.l == 1).map(so), W, H, map, inv, un, P(g1), G(g1));
  pinta28(F.filter((f) => f.l == 6).map(so), W, H, map, inv, un, P(g6), G(g6));
  // limpeza: tira pixel solto na lateral e fecha furo de um pixel
  for (const g of [g1, g6]) {
    const tem = (x, y) => x >= 0 && y >= 0 && x < W && y < H && !!(g1.C[y * W + x] || g6.C[y * W + x]),
      sai = [];
    for (let y = 0; y < H; y++)
      for (let x = 0; x < W; x++) {
        const p = y * W + x,
          v = tem(x, y - 1) + tem(x, y + 1),
          h = tem(x - 1, y) + tem(x + 1, y);
        if (g.C[p] && !v && h < 2) sai.push([p, null]);
        else if (g == g1 && !tem(x, y) && v + h >= 3) sai.push([p, g.C[p - 1] || g.C[p + 1] || g.C[p - W] || g6.C[p - 1] || g6.C[p + 1]]);
      }
    sai.forEach(([p, c]) => ((g.C[p] = c), (g.R[p] = c ? 1 : 0)));
  }
  const lista = (g) => {
    const L = [];
    for (let p = 0; p < W * H; p++) if (g.C[p]) L.push([p % W, (p / W) | 0, g.C[p], g.R[p], -1]);
    return L;
  };
  const tr = lista(g1),
    fr = lista(g6);
  let topo = H;
  tr.concat(fr).forEach((e) => (topo = Math.min(topo, e[1])));
  // o acessório é pintado por cima do desenho pronto (o véu e a viseira deixam ver o que está embaixo)
  const acess = (put, get) => pinta28(A.F, W, H, map, inv, un, put, get);
  return { tr, fr, orelha, topo, acess };
}
const SPR28 = { W: 32, map: (x, y) => [x + 0.5, y + 0.5], inv: (u, v) => [u, v] },
  RET28 = { map: (x, y) => [16 + (x + 0.5 - 28) * (17 / 24), 8.5 + (y + 0.5 - 13) * (17 / 24)], inv: (u, v) => [28 + ((u - 16) * 24) / 17, 13 + ((v - 8.5) * 24) / 17] };
for (const k in PXC) delete PXC[k];
for (const k in SPC) delete SPC[k];
for (const k in HEAD4) delete HEAD4[k];
for (const k in SPHC3) delete SPHC3[k];
