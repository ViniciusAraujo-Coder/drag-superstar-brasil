// 4.6 · cenários em pixel art
// Os fundos da promo, do "como funciona" e das entradas são desenhados numa tela pequena
// (1 ponto = 1 pixel do jogo) e ampliados sem suavização, no mesmo tamanho de pixel das queens.
// A parte parada de cada cenário fica em cache; só a animação é redesenhada a cada quadro.
(() => {
const PXB = { buf: null, vec: null, cache: {}, n: 0, off: 0 };
window.PXB8 = PXB;
const PX_BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const PXC = {};
const pxR = (k) => {
  const v = Math.sin(k * 127.1 + 311.7) * 43758.5453;
  return v - Math.floor(v);
};
const pxD = (x, y, k) => PX_BAY[(y & 3) * 4 + (x & 3)] < k * 16;
function pxCv(w, h) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return c;
}
function pxHex(c) {
  c = c.replace("#", "");
  if (c.length == 3) c = c.split("").map((x) => x + x).join("");
  return [parseInt(c.slice(0, 2), 16), parseInt(c.slice(2, 4), 16), parseInt(c.slice(4, 6), 16)];
}
const pxRGB = (c) => PXC[c] || (PXC[c] = pxHex(c));
function pxMix(a, b, k) {
  const A = pxRGB(a),
    B = pxRGB(b);
  return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, "0")).join("");
}
// cor de uma rampa no ponto f (0..1), com pontilhado entre os tons
function pxRp(cols, f, x, y) {
  const n = cols.length - 1,
    v = Math.max(0, Math.min(0.9999, f)) * n,
    i = Math.floor(v);
  return i >= n ? cols[n] : pxD(x, y, v - i) ? cols[i + 1] : cols[i];
}
function pxF(g, c, x, y, w, h) {
  w = Math.round(w);
  h = Math.round(h);
  if (w <= 0 || h <= 0) return;
  g.fillStyle = c;
  g.fillRect(Math.round(x), Math.round(y), w, h);
}
// pinta pixel a pixel (rápido, via ImageData); fn devolve a cor ou nada
function pxPix(g, x0, y0, w, h, fn) {
  x0 = Math.max(0, Math.round(x0));
  y0 = Math.max(0, Math.round(y0));
  w = Math.min(g.canvas.width - x0, Math.round(w));
  h = Math.min(g.canvas.height - y0, Math.round(h));
  if (w <= 0 || h <= 0) return;
  const im = g.getImageData(x0, y0, w, h),
    d = im.data;
  for (let j = 0; j < h; j++)
    for (let i = 0; i < w; i++) {
      const c = fn(x0 + i, y0 + j);
      if (!c) continue;
      const r = pxRGB(c),
        p = (j * w + i) * 4;
      d[p] = r[0];
      d[p + 1] = r[1];
      d[p + 2] = r[2];
      d[p + 3] = 255;
    }
  g.putImageData(im, x0, y0);
}
function pxVR(g, cols, x, y, w, h) {
  pxPix(g, x, y, w, h, (px, py) => pxRp(cols, (py - y) / Math.max(1, h - 1), px, py));
}
function pxEll(g, c, cx, cy, rx, ry) {
  g.fillStyle = c;
  for (let dy = -Math.floor(ry); dy <= ry; dy++) {
    const hw = Math.round(rx * Math.sqrt(Math.max(0, 1 - (dy / ry) ** 2)));
    if (hw > 0) g.fillRect(Math.round(cx - hw), Math.round(cy + dy), hw * 2, 1);
  }
}
// esfera sombreada (luz vinda de lx, ly)
function pxBall(g, cx, cy, r, ramp, lx, ly) {
  pxPix(g, cx - r, cy - r, r * 2 + 1, r * 2 + 1, (x, y) => {
    const nx = (x - cx) / r,
      ny = (y - cy) / r,
      q = nx * nx + ny * ny;
    if (q > 1) return null;
    const l = (nx * (lx == null ? -0.5 : lx) + ny * (ly == null ? -0.5 : ly) + Math.sqrt(1 - q) * 0.7) * 0.8 + 0.2;
    return pxRp(ramp, l, x, y);
  });
}
// polígono sem anti-serrilhado (preenchimento por linhas)
function pxPoly(g, c, pts) {
  let y0 = 1e9,
    y1 = -1e9;
  pts.forEach((p) => {
    y0 = Math.min(y0, p[1]);
    y1 = Math.max(y1, p[1]);
  });
  g.fillStyle = c;
  for (let y = Math.floor(y0); y <= y1; y++) {
    const yy = y + 0.5,
      xs = [];
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i],
        b = pts[(i + 1) % pts.length];
      if ((a[1] <= yy && b[1] > yy) || (b[1] <= yy && a[1] > yy)) xs.push(a[0] + ((yy - a[1]) / (b[1] - a[1])) * (b[0] - a[0]));
    }
    xs.sort((p, q) => p - q);
    for (let i = 0; i + 1 < xs.length; i += 2) {
      const xa = Math.round(xs[i]),
        xb = Math.round(xs[i + 1]);
      if (xb > xa) g.fillRect(xa, y, xb - xa, 1);
    }
  }
}
// névoa pontilhada (nebulosa, fumaça, brilho) que some nas bordas
function pxHaze(g, c, cx, cy, rx, ry, k0) {
  pxPix(g, cx - rx, cy - ry, rx * 2, ry * 2, (x, y) => {
    const d = Math.hypot((x - cx) / rx, (y - cy) / ry);
    return d < 1 && pxD(x, y, (1 - d) * (k0 || 0.6)) ? c : null;
  });
}
// piso em perspectiva: rampa de fundo + xadrez e/ou linhas de grade
function pxFloor(g, o, c0, c1, f) {
  f = f || {};
  const { w, h, hz } = o,
    H = h - hz,
    cx = f.cx != null ? f.cx : w / 2,
    T = f.T || 1;
  // perto da câmera um ladrilho tem ~1/9 da largura; longe ele encolhe até sumir no tom liso
  const kx = (9 * H) / (w * T),
    A = (3.2 * H) / T;
  pxPix(g, 0, hz, w, H, (x, y) => {
    const z = y - hz + 1,
      k = z / H,
      u = ((x - cx) * kx) / z,
      v = A / z,
      tw = z / kx,
      th = (z * z) / A;
    let col = pxRp([c0, c1], k, x, y);
    if (f.chk) {
      const fade = Math.max(0, Math.min(1, (Math.min(tw, th * 2) - 1.5) / 4));
      if (!pxD(x, y, 1 - fade)) col = f.chk[(Math.floor(u) + Math.floor(v)) & 1];
      else if (pxD(x + 1, y, 0.5)) col = pxMix(f.chk[0], f.chk[1], 0.5);
    }
    if (f.line) {
      const du = Math.abs(u - Math.round(u)) * tw,
        dv = Math.abs(v - Math.round(v)) * th;
      if ((du < 0.55 && tw > 2) || (dv < 0.55 && th > 1.2)) col = pxD(x, y, k * 0.8 + 0.25) ? f.line : col;
    }
    return col;
  });
  if (f.edge) pxF(g, f.edge, 0, hz, w, 1);
}
function pxStars(g, o, n, y1, seed, cA, cB) {
  for (let k = 0; k < n; k++) pxF(g, pxR(k * 5.1 + seed) > 0.8 ? cA : cB, pxR(k * 1.3 + seed) * o.w, pxR(k * 2.7 + seed) * y1, 1, 1);
}
function pxTwinkle(g, o, t, n, y1, col, seed) {
  for (let k = 0; k < n; k++) {
    const a = Math.sin(t * 3 + k * 2.1);
    if (a < 0.4) continue;
    const x = Math.round(pxR(k * 3.3 + seed) * o.w),
      y = Math.round(pxR(k * 7.7 + seed) * y1);
    g.globalAlpha = a;
    pxF(g, col, x, y, 1, 1);
    if (a > 0.85) {
      pxF(g, col, x - 1, y, 3, 1);
      pxF(g, col, x, y - 1, 1, 3);
    }
  }
  g.globalAlpha = 1;
}
// foco de luz sobre a queen
function pxSpot(g, o, cx, col, a) {
  const fy = o.hz + (o.h - o.hz) * 0.62,
    rw = Math.max(10, (o.h - o.hz) * 0.55);
  g.globalAlpha = a;
  pxPoly(g, col, [
    [cx - 4, 0],
    [cx + 4, 0],
    [cx + rw, fy],
    [cx - rw, fy],
  ]);
  g.globalAlpha = a * 1.6;
  pxEll(g, col, cx, fy, rw, Math.max(3, rw * 0.22));
  g.globalAlpha = 1;
}
function pxGeo(L) {
  const ps = Math.max(2, Math.round(L.h / 165)),
    x0 = -Math.round(L.W * 0.15),
    y0 = -Math.round(L.b * 0.12),
    w = Math.ceil((L.W * 1.3) / ps),
    h = Math.ceil((L.b * 1.12 + 70) / ps);
  return { ps, x0, y0, w, h, X: (v) => Math.round((v - x0) / ps), Y: (v) => Math.round((v - y0) / ps), hz: Math.round((L.yF - y0) / ps), land: L.land, L };
}
function pxScene(X, L, key, st, an, edge) {
  const o = pxGeo(L),
    ck = key + "|" + o.w + "x" + o.h + "|" + o.hz;
  let sc = PXB.cache[ck];
  if (!sc) {
    if (++PXB.n > 30) {
      PXB.cache = {};
      PXB.n = 1;
    }
    sc = pxCv(o.w, o.h);
    st(sc.getContext("2d"), o);
    PXB.cache[ck] = sc;
  }
  if (!PXB.buf || PXB.buf.width != o.w || PXB.buf.height != o.h) PXB.buf = pxCv(o.w, o.h);
  const g = PXB.buf.getContext("2d");
  g.globalAlpha = 1;
  g.drawImage(sc, 0, 0);
  if (an) an(g, o);
  g.globalAlpha = 1;
  X.save();
  X.fillStyle = edge || "#07020d";
  X.fillRect(-L.W, -L.b, L.W * 3, L.b * 3);
  X.imageSmoothingEnabled = false;
  X.drawImage(PXB.buf, o.x0, o.y0, o.w * o.ps, o.h * o.ps);
  X.restore();
}
// desenho vetorial já existente rasterizado na grade de pixels
function pxVec(X, L, fn) {
  if (PXB.inVec) return fn(X);
  const o = pxGeo(L);
  if (!PXB.vec || PXB.vec.width != o.w || PXB.vec.height != o.h) PXB.vec = pxCv(o.w, o.h);
  const g = PXB.vec.getContext("2d");
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.clearRect(0, 0, o.w, o.h);
  g.setTransform(1 / o.ps, 0, 0, 1 / o.ps, -o.x0 / o.ps, -o.y0 / o.ps);
  PXB.inVec = 1;
  try {
    fn(g);
  } finally {
    PXB.inVec = 0;
  }
  g.setTransform(1, 0, 0, 1, 0, 0);
  X.save();
  X.imageSmoothingEnabled = false;
  X.drawImage(PXB.vec, o.x0, o.y0, o.w * o.ps, o.h * o.ps);
  X.restore();
}

// ---------- peças reutilizadas ----------
function pxColumn(g, x, y0, y1, cw, ramp) {
  for (let i = 0; i < cw; i++) pxF(g, pxRp(ramp, 1 - Math.abs(i / (cw - 1) - 0.35) * 1.4, x + i, 0), x + i, y0 + 3, 1, y1 - y0 - 6);
  for (let i = 1; i < cw - 1; i += 3) pxF(g, ramp[0], x + i, y0 + 4, 1, y1 - y0 - 8);
  pxF(g, ramp[2], x - 2, y0, cw + 4, 3);
  pxF(g, ramp[0], x - 2, y0 + 2, cw + 4, 1);
  pxF(g, ramp[2], x - 2, y1 - 3, cw + 4, 3);
  pxF(g, ramp[3], x - 2, y1 - 3, cw + 4, 1);
}
function pxDrape(g, x, y0, w, h, dark, lite) {
  for (let i = 0; i < w; i++) {
    const f = 0.5 + 0.5 * Math.sin((i / w) * Math.PI * 5);
    for (let j = 0; j < h; j++) pxF(g, pxD(x + i, y0 + j, f) ? lite : dark, x + i, y0 + j, 1, 1);
  }
}
function pxBulbs(g, x, y, w, h, t, on, off, step) {
  step = step || 4;
  const pts = [];
  for (let i = 0; i <= w; i += step) pts.push([x + i, y]);
  for (let j = step; j <= h; j += step) {
    pts.push([x, y + j]);
    pts.push([x + w, y + j]);
  }
  pts.forEach((p, k) => pxF(g, (k + Math.floor(t * 6)) % 3 ? on : off, p[0] - 1, p[1] - 1, 2, 2));
}
function pxPalm(g, x, base, hgt, c) {
  for (let j = 0; j < hgt; j++) pxF(g, c, x + Math.round(Math.sin(j / hgt) * 4), base - j, 2, 1);
  const tx = x + Math.round(Math.sin(1) * 4),
    ty = base - hgt;
  for (let a = 0; a < 7; a++) {
    const ang = -Math.PI + (a / 6) * Math.PI,
      len = hgt * 0.45;
    for (let s = 0; s < len; s++) {
      const px = tx + Math.cos(ang) * s,
        py = ty + Math.sin(ang) * s * 0.5 + (s * s) / len / 2;
      pxF(g, c, px, py, 2, 1);
    }
  }
}
function pxCrowd(g, x0, x1, y0, rows, seed, cols) {
  for (let r = 0; r < rows; r++)
    for (let x = x0 + (r % 2) * 2; x < x1; x += 4) {
      const c = cols[Math.floor(pxR(x * 0.37 + r * 9 + seed) * cols.length)];
      pxF(g, c, x, y0 + r * 5, 3, 2);
      pxF(g, "#0a0412", x, y0 + r * 5 + 2, 3, 3);
    }
}

// ---------- os 12 ambientes da promo ----------
const PXT = {};
PXT.stars = {
  st(g, o, id) {
    const { w, h, hz } = o;
    pxVR(g, ["#04010c", "#0d0628", "#1e0d4a", "#3a1766"], 0, 0, w, hz);
    for (let k = 0; k < 6; k++) pxHaze(g, k % 2 ? id.a : "#4a7cff", pxR(k) * w, pxR(k + 9) * hz * 0.85, 16 + pxR(k + 3) * 30, 8 + pxR(k + 5) * 14, 0.45);
    pxStars(g, o, (w * hz) / 30, hz, 1, "#ffffff", "#8c7cc8");
    const px = w * 0.8,
      py = hz * 0.33,
      pr = Math.max(7, Math.round(Math.min(w, h) * 0.085));
    const ring = (front) => {
      for (let a = 0; a < 360; a += 0.5) {
        const r = (a * Math.PI) / 180,
          s = Math.sin(r);
        if (front ? s < 0 : s >= 0) continue;
        for (let k = 0; k < 3; k++) pxF(g, k == 1 ? "#ffe9a8" : "#c9a040", px + Math.cos(r) * (pr * 1.8 - k), py - s * (pr * 0.42 - k * 0.2), 1, 1);
      }
    };
    ring(0);
    pxBall(g, px, py, pr, ["#1a0626", "#4a1660", "#9a3a9a", "#e77ac8", "#ffd0f0"], -0.7, -0.4);
    ring(1);
    pxBall(g, w * 0.14, hz * 0.2, Math.max(3, pr * 0.35), ["#20203a", "#55557a", "#a0a0c8", "#e8e8ff"], -0.6, -0.6);
    // plataforma de vidro com grade
    pxFloor(g, o, "#140a32", "#05020e", { line: pxMix(id.a, "#000000", 0.35), edge: id.a });
  },
  an(g, o, id, t, cx) {
    pxTwinkle(g, o, t, 40, o.hz, "#ffffff", 3);
    const k = (t * 0.35) % 1;
    if (k < 0.3) {
      const x = o.w * (0.2 + k * 2),
        y = o.hz * (0.1 + k * 0.6);
      for (let i = 0; i < 10; i++) {
        g.globalAlpha = 1 - i / 10;
        pxF(g, "#ffffff", x - i * 2, y - i, 2, 1);
      }
      g.globalAlpha = 1;
    }
    pxSpot(g, o, cx, "#c9b8ff", 0.1);
  },
};
PXT.gold = {
  st(g, o, id) {
    const { w, h, hz } = o;
    pxVR(g, ["#1a0408", "#3a0a14", "#5a1220", "#3a0a14"], 0, 0, w, hz);
    // arcos e colunas do salão
    const gap = Math.max(46, Math.round(w / 7)),
      cw = 9,
      gr = ["#4a2e06", "#8a6414", "#d4a838", "#fff0b0"];
    for (let x = -gap / 2; x < w + gap; x += gap) {
      pxDrape(g, x + cw + 2, 6, gap - cw - 4, hz - 10, "#4a0716", "#9a1a3c");
      // amarração dourada da cortina
      pxF(g, "#d4a838", x + cw + 2, hz * 0.55, gap - cw - 4, 2);
      pxColumn(g, Math.round(x), 2, hz, cw, gr);
    }
    pxF(g, "#d4a838", 0, 0, w, 3);
    pxF(g, "#8a6414", 0, 3, w, 1);
    // lustre
    const lx = w / 2,
      ly = hz * 0.18;
    pxF(g, "#8a6414", lx, 0, 1, ly);
    for (let k = -3; k <= 3; k++) {
      pxF(g, "#d4a838", lx + k * 5 - 1, ly + Math.abs(k), 3, 2);
      pxF(g, "#ffffff", lx + k * 5, ly + Math.abs(k) + 3, 1, 3);
    }
    pxEll(g, "#d4a838", lx, ly, 16, 2);
    // mármore em xadrez com tapete vermelho
    pxFloor(g, o, "#2a1810", "#0c0604", { chk: ["#e8dcc0", "#2a2018"], edge: "#ffd24a" });
    const cxm = w / 2;
    pxPoly(g, "#8a0f24", [
      [cxm - 6, hz],
      [cxm + 6, hz],
      [cxm + w * 0.18, h],
      [cxm - w * 0.18, h],
    ]);
    pxPoly(g, "#b0182f", [
      [cxm - 4, hz],
      [cxm + 4, hz],
      [cxm + w * 0.14, h],
      [cxm - w * 0.14, h],
    ]);
  },
  an(g, o, id, t, cx) {
    const lx = o.w / 2,
      ly = o.hz * 0.18;
    for (let k = -3; k <= 3; k++) if (Math.sin(t * 9 + k * 3) > 0.3) pxF(g, "#fff6c8", lx + k * 5, ly + Math.abs(k) - 2, 1, 2);
    pxTwinkle(g, o, t, 18, o.hz, "#ffe9a8", 7);
    pxSpot(g, o, cx, "#ffe9a8", 0.1);
  },
};
PXT.comic = {
  st(g, o, id) {
    const { w, h, hz } = o;
    pxVR(g, ["#0a0a2a", "#1c1450", "#4a1a6a", "#8a2a7a"], 0, 0, w, hz);
    // retícula de quadrinho
    for (let y = 2; y < hz; y += 4) for (let x = (y / 4) % 2 ? 2 : 0; x < w; x += 4) if (pxR(x + y * 3) < y / hz) pxF(g, "#ff5aa0", x, y, 1, 1);
    pxBall(g, w * 0.18, hz * 0.25, 8, ["#c8c8a0", "#f0f0d0", "#ffffff"], -0.5, -0.3);
    // prédios ao fundo e à frente, com janelas
    const city = (y0, dark, lite, win, seed, mh) => {
      for (let x = -4; x < w; ) {
        const bw = 10 + Math.floor(pxR(x + seed) * 16),
          bh = mh * (0.4 + pxR(x * 3 + seed) * 0.6);
        pxF(g, dark, x, y0 - bh, bw, bh);
        pxF(g, lite, x, y0 - bh, 1, bh);
        if (pxR(x + seed * 2) > 0.7) pxF(g, dark, x + bw / 2, y0 - bh - 6, 1, 6);
        for (let yy = y0 - bh + 3; yy < y0 - 3; yy += 4) for (let xx = x + 2; xx < x + bw - 2; xx += 3) if (pxR(xx * 7 + yy * 13 + seed) > 0.55) pxF(g, win, xx, yy, 1, 2);
        x += bw + 1;
      }
    };
    city(hz, "#24184a", "#3a2a6a", "#6a5aa0", 11, hz * 0.55);
    city(hz, "#120a28", "#2a1a48", "#ffd24a", 37, hz * 0.4);
    // caixa d'água no telhado
    const tx = w * 0.82;
    pxF(g, "#0a0618", tx, hz - 16, 12, 10);
    pxF(g, "#0a0618", tx + 1, hz - 6, 1, 6);
    pxF(g, "#0a0618", tx + 10, hz - 6, 1, 6);
    // laje do terraço
    pxFloor(g, o, "#3a3048", "#141020", { line: "#2a2238" });
    pxF(g, "#5a4a70", 0, hz, w, 2);
  },
  an(g, o, id, t, cx) {
    // explosão de quadrinho pulsando atrás dela
    const cy = o.hz * 0.6,
      R = o.hz * (0.42 + 0.03 * Math.sin(t * 6)),
      pts = [];
    for (let k = 0; k < 24; k++) {
      const a = (k / 24) * Math.PI * 2,
        r = k % 2 ? R : R * 0.62;
      pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r * 0.8]);
    }
    g.globalAlpha = 0.85;
    pxPoly(g, "#ffd24a", pts);
    pxPoly(
      g,
      "#ff3b3b",
      pts.map((p) => [cx + (p[0] - cx) * 0.75, cy + (p[1] - cy) * 0.75])
    );
    g.globalAlpha = 1;
    // holofote varrendo o céu
    const a = Math.sin(t * 0.8) * 0.5;
    g.globalAlpha = 0.14;
    pxPoly(g, "#ffffff", [
      [o.w * 0.1, o.hz],
      [o.w * 0.1 + 3, o.hz],
      [o.w * 0.1 + Math.sin(a + 0.25) * o.hz * 1.4, -4],
      [o.w * 0.1 + Math.sin(a - 0.05) * o.hz * 1.4, -4],
    ]);
    g.globalAlpha = 1;
  },
};
PXT.noir = {
  st(g, o, id) {
    const { w, h, hz } = o;
    pxVR(g, ["#0a0a0a", "#1e1e1e", "#2e2e2e", "#1a1a1a"], 0, 0, w, hz);
    // luz da persiana na parede, em diagonal
    for (let k = 0; k < 9; k++) {
      const y = hz * 0.12 + k * 6;
      pxPoly(g, "#4a4a4a", [
        [w * 0.15 + k * 3, y],
        [w * 0.65 + k * 3, y - 8],
        [w * 0.65 + k * 3, y - 5],
        [w * 0.15 + k * 3, y + 3],
      ]);
    }
    // refletores de estúdio em tripés
    const lamp = (x, d) => {
      pxF(g, "#0e0e0e", x, hz * 0.45, 2, hz * 0.55);
      pxPoly(g, "#0e0e0e", [
        [x + 1, hz - 1],
        [x - 10, hz + 6],
        [x + 12, hz + 6],
      ]);
      pxPoly(g, "#202020", [
        [x - 7, hz * 0.3],
        [x + 9, hz * 0.3],
        [x + 11, hz * 0.48],
        [x - 9, hz * 0.48],
      ]);
      pxEll(g, "#d8d8d8", x + 1 + d * 2, hz * 0.39, 6, 5);
      pxEll(g, "#ffffff", x + 1 + d * 2, hz * 0.39, 3, 3);
    };
    lamp(w * 0.12, 1);
    lamp(w * 0.88, -1);
    // câmera de cinema
    const cxx = w * 0.72,
      cy = hz * 0.62;
    pxF(g, "#121212", cxx, cy, 16, 9);
    pxBall(g, cxx + 3, cy - 4, 4, ["#121212", "#3a3a3a", "#6a6a6a"]);
    pxBall(g, cxx + 12, cy - 4, 4, ["#121212", "#3a3a3a", "#6a6a6a"]);
    pxF(g, "#2a2a2a", cxx + 16, cy + 2, 5, 4);
    pxPoly(g, "#121212", [
      [cxx + 7, cy + 9],
      [cxx, hz + 4],
      [cxx + 16, hz + 4],
    ]);
    // cadeira de diretor
    const dx = w * 0.28;
    pxF(g, "#141414", dx, hz - 14, 12, 4);
    pxF(g, "#141414", dx, hz - 8, 12, 2);
    pxF(g, "#141414", dx, hz - 14, 1, 14);
    pxF(g, "#141414", dx + 11, hz - 14, 1, 14);
    pxFloor(g, o, "#262626", "#060606", { line: "#141414", T: 0.7 });
  },
  an(g, o, id, t, cx) {
    for (let k = 0; k < 40; k++) pxF(g, k % 2 ? "#ffffff" : "#000000", pxR(k + Math.floor(t * 14)) * o.w, pxR(k * 3 + Math.floor(t * 14)) * o.h, 1, 1);
    if (Math.sin(t * 11) > 0.6) {
      g.globalAlpha = 0.25;
      pxF(g, "#ffffff", Math.floor(pxR(Math.floor(t * 5)) * o.w), 0, 1, o.h);
      g.globalAlpha = 1;
    }
    pxSpot(g, o, cx, "#ffffff", 0.12);
  },
};
PXT.disco = {
  st(g, o, id) {
    const { w, h, hz } = o;
    pxVR(g, ["#0c0216", "#1e0836", "#300c4e"], 0, 0, w, hz);
    // parede de lantejoulas
    for (let y = 2; y < hz; y += 3) for (let x = (y % 2) * 2; x < w; x += 4) if (pxR(x * 3 + y) > 0.6) pxF(g, pxR(x + y * 7) > 0.5 ? "#5a2a8a" : "#7a2a6a", x, y, 1, 1);
    // caixas de som
    const spk = (x) => {
      for (let k = 0; k < 2; k++) {
        const y = hz - 22 * (k + 1);
        pxF(g, "#0a0610", x, y, 18, 21);
        pxF(g, "#2a2038", x, y, 18, 1);
        pxBall(g, x + 9, y + 7, 4, ["#050308", "#2a2a3a", "#5a5a7a"]);
        pxBall(g, x + 9, y + 16, 3, ["#050308", "#2a2a3a", "#5a5a7a"]);
      }
    };
    spk(w * 0.04);
    spk(w * 0.96 - 18);
    // globo espelhado
    const bx = w / 2,
      by = hz * 0.2,
      br = Math.max(8, Math.round(hz * 0.13));
    pxF(g, "#8a8aa0", bx, 0, 1, by - br);
    pxPix(g, bx - br, by - br, br * 2 + 1, br * 2 + 1, (x, y) => {
      const nx = (x - bx) / br,
        ny = (y - by) / br,
        q = nx * nx + ny * ny;
      if (q > 1) return null;
      if ((x - bx + 40) % 3 == 0 || (y - by + 40) % 3 == 0) return "#3a3a50";
      const l = -nx * 0.5 - ny * 0.6 + Math.sqrt(1 - q) * 0.6 + pxR(Math.floor(x / 3) * 7 + Math.floor(y / 3) * 13) * 0.4;
      return pxRp(["#5a5a78", "#a0a0c0", "#e8e8ff", "#ffffff"], l, x, y);
    });
  },
  an(g, o, id, t, cx) {
    const { w, h, hz } = o,
      bx = w / 2,
      by = hz * 0.2;
    // raios girando do globo
    const C = ["#ff2bd6", "#ffd24a", "#3ddcff", "#ffffff"];
    for (let k = 0; k < 10; k++) {
      const a = t * 0.9 + k * 0.63,
        L2 = w;
      g.globalAlpha = 0.12;
      pxPoly(g, C[k % 4], [
        [bx, by],
        [bx + Math.cos(a) * L2, by + Math.abs(Math.sin(a)) * L2],
        [bx + Math.cos(a + 0.05) * L2, by + Math.abs(Math.sin(a + 0.05)) * L2],
      ]);
    }
    g.globalAlpha = 1;
    // pista de luz com ladrilhos que trocam de cor
    pxF(g, "#08020e", 0, hz, w, h - hz);
    const rows = 7,
      cols = 14,
      ccx = w / 2,
      beat = Math.floor(t * 4);
    for (let r = 0; r < rows; r++) {
      const ya = hz + (h - hz) * (r / rows) ** 1.6,
        yb = hz + (h - hz) * ((r + 1) / rows) ** 1.6,
        sa = 0.4 + (r / rows) * 2.2,
        sb = 0.4 + ((r + 1) / rows) * 2.2;
      for (let c = -cols; c < cols; c++) {
        const lit = pxR(r * 31 + c * 7 + beat) > 0.45,
          col = lit ? C[(r + c + beat + 40) % 3] : "#1a0a2a",
          tw = w / cols / 1.4;
        pxPoly(g, col, [
          [ccx + c * tw * sa + 1, ya + 1],
          [ccx + (c + 1) * tw * sa - 1, ya + 1],
          [ccx + (c + 1) * tw * sb - 1, yb - 1],
          [ccx + c * tw * sb + 1, yb - 1],
        ]);
      }
    }
    pxSpot(g, o, cx, "#ffffff", 0.1);
  },
};
PXT.split = {
  st(g, o, id) {
    const { w, h, hz } = o,
      mid = o.X(o.L.W / 2);
    // céu de um lado, inferno do outro
    pxPix(g, 0, 0, w, hz, (x, y) => (x < mid + Math.sin(y * 0.4) * 3 ? pxRp(["#a8c8ff", "#e0e8ff", "#fff6e0"], y / hz, x, y) : pxRp(["#0a0204", "#3a0608", "#8a140a", "#ff5a1a"], y / hz, x, y)));
    for (let k = 0; k < 7; k++) {
      const cx = pxR(k * 4) * (mid - 20) + 10,
        cy = hz * (0.25 + pxR(k * 6) * 0.6);
      for (let b = 0; b < 4; b++) pxBall(g, cx + (b - 1.5) * 7, cy - (b % 2) * 3, 6 + (b % 2) * 2, ["#b8b0e0", "#e8e4ff", "#ffffff"], -0.4, -0.8);
    }
    // portão dourado
    const gx = mid * 0.45;
    for (let k = 0; k < 6; k++) pxF(g, "#d4a838", gx + k * 4, hz * 0.35, 1, hz * 0.62);
    for (let a = 0; a <= 20; a++) pxF(g, "#ffd24a", gx + 10 - Math.cos((a / 20) * Math.PI) * 12, hz * 0.35 - Math.sin((a / 20) * Math.PI) * 8, 2, 1);
    // rochas pontudas do inferno
    for (let k = 0; k < 6; k++) {
      const x = mid + 10 + pxR(k * 9) * (w - mid - 20),
        hh = hz * (0.3 + pxR(k * 2) * 0.5);
      pxPoly(g, "#1a0606", [
        [x - 10, hz],
        [x + 2, hz - hh],
        [x + 12, hz],
      ]);
      pxPoly(g, "#4a0e0a", [
        [x + 2, hz - hh],
        [x + 5, hz - hh * 0.5],
        [x + 2, hz],
      ]);
    }
    pxPix(g, 0, hz, w, h - hz, (x, y) => {
      const k = (y - hz) / (h - hz);
      if (x < mid) return pxRp(["#ffffff", "#d8d8f0", "#a8a8d0"], k, x, y);
      const crack = Math.abs(Math.sin(x * 0.21 + y * 0.6) + Math.sin(x * 0.07 - y * 0.3)) < 0.05;
      return crack ? "#ff7a1a" : pxRp(["#2a0a0a", "#140404", "#050101"], k, x, y);
    });
  },
  an(g, o, id, t, cx) {
    const { w, hz } = o,
      mid = o.X(o.L.W / 2);
    // chamas
    for (let x = mid + 2; x < w; x += 3) {
      const fh = 4 + Math.abs(Math.sin(x * 0.7 + t * 9)) * 9;
      pxF(g, "#ff5a1a", x, hz - fh, 2, fh);
      pxF(g, "#ffd24a", x, hz - fh * 0.5, 2, fh * 0.5);
    }
    // raios de luz celeste
    g.globalAlpha = 0.18 + 0.05 * Math.sin(t * 2);
    for (let k = 0; k < 4; k++)
      pxPoly(g, "#ffffff", [
        [mid * (0.2 + k * 0.2), 0],
        [mid * (0.2 + k * 0.2) + 5, 0],
        [mid * (0.1 + k * 0.2) + 14, hz],
        [mid * (0.1 + k * 0.2), hz],
      ]);
    g.globalAlpha = 1;
    pxTwinkle(g, o, t, 14, hz, "#ffd24a", 5);
  },
};
PXT.tent = {
  st(g, o, id) {
    const { w, h, hz } = o,
      cx = w / 2;
    // lona listrada saindo do mastro central
    pxPix(g, 0, 0, w, hz, (x, y) => {
      const a = Math.atan2(y + 20, x - cx),
        s = Math.floor(a * 9) & 1,
        sh = Math.abs(x - cx) / w + (1 - y / hz) * 0.3;
      return pxD(x, y, sh) ? (s ? "#5a0a14" : "#8a7a60") : s ? "#c8192f" : "#f2e6c8";
    });
    pxF(g, "#d4a838", cx - 2, 0, 4, 5);
    // bandeirinhas
    for (let r = 0; r < 2; r++)
      for (let x = 0; x < w; x += 6) {
        const y = 10 + r * 16 + Math.sin((x / w) * Math.PI) * 10;
        pxPoly(g, ["#ffd24a", "#2a8cff", "#ff2bd6", "#3ddc97"][(x / 6 + r) % 4], [
          [x, y],
          [x + 5, y],
          [x + 2.5, y + 5],
        ]);
      }
    // arquibancada com público
    pxF(g, "#1a0a10", 0, hz - 22, w, 22);
    pxCrowd(g, 0, w, hz - 21, 4, 3, ["#c86a4a", "#e8b088", "#8a4a2a", "#5a3020"]);
    pxF(g, "#ffd24a", 0, hz - 1, w, 1);
    // trapézio
    pxF(g, "#d4a838", w * 0.3, 0, 1, hz * 0.4);
    pxF(g, "#d4a838", w * 0.3 + 10, 0, 1, hz * 0.4);
    pxF(g, "#8a6414", w * 0.3, hz * 0.4, 11, 2);
    // picadeiro de serragem com borda
    pxFloor(g, o, "#a07a4a", "#5a3a1a", {});
    pxPix(g, 0, hz, w, h - hz, (x, y) => (pxR(x * 13 + y * 7) > 0.9 ? "#c8a070" : null));
    const ey = hz + (h - hz) * 0.55,
      ex = w * 0.42,
      ey2 = (h - hz) * 0.35;
    for (let a = 0; a < 360; a += 1) {
      const r = (a * Math.PI) / 180;
      pxF(g, Math.floor(a / 15) % 2 ? "#c8192f" : "#f2e6c8", cx + Math.cos(r) * ex, ey + Math.sin(r) * ey2, 3, 2);
    }
  },
  an(g, o, id, t, cx) {
    for (let x = 4; x < o.w; x += 8) pxF(g, (x / 8 + Math.floor(t * 5)) % 2 ? "#fff0a0" : "#ff9f43", x, o.hz - 24, 2, 2);
    pxSpot(g, o, cx, "#fff0c8", 0.12);
  },
};
PXT.sea = {
  st(g, o, id) {
    const { w, h, hz } = o;
    pxVR(g, ["#0a5a7a", "#0a3a5e", "#082648", "#061632"], 0, 0, w, hz);
    // rochas e colunas afundadas
    for (let k = 0; k < 5; k++) {
      const x = pxR(k * 3) * w,
        hh = hz * (0.2 + pxR(k) * 0.3);
      pxEll(g, "#0a2038", x, hz, 20 + pxR(k * 5) * 20, hh);
    }
    const col = (x, hh, tilt) => {
      for (let j = 0; j < hh; j++) {
        const xx = x + (j * tilt) / hh;
        pxF(g, "#2a5a70", xx, hz - j, 6, 1);
        pxF(g, "#4a8aa0", xx + 1, hz - j, 1, 1);
        pxF(g, "#183a50", xx + 4, hz - j, 2, 1);
      }
      pxF(g, "#4a8aa0", x - 1, hz - hh - 2, 8, 2);
    };
    col(w * 0.22, hz * 0.5, 2);
    col(w * 0.76, hz * 0.32, -3);
    // corais
    const coral = (x, c, seed) => {
      for (let b = 0; b < 5; b++) {
        let px = x,
          py = hz;
        for (let s = 0; s < 14; s++) {
          px += (pxR(seed + b * 9 + s) - 0.5) * 2.4 + (b - 2) * 0.35;
          py -= 1;
          pxF(g, c, px, py, 2, 1);
        }
        pxF(g, "#ffd0e0", px, py, 1, 1);
      }
    };
    coral(w * 0.08, "#ff6a8a", 1);
    coral(w * 0.62, "#ff9a4a", 7);
    coral(w * 0.9, "#c84aff", 13);
    // areia com ondulações, conchas e estrela-do-mar
    pxPix(g, 0, hz, w, h - hz, (x, y) => {
      const k = (y - hz) / (h - hz),
        rip = Math.sin(x * 0.3 + y * 0.9) > 0.85;
      return rip ? "#f0d8a0" : pxRp(["#8a7a5a", "#c8b080", "#e0c890"], k, x, y);
    });
    const sx = w * 0.3,
      sy = hz + (h - hz) * 0.7;
    for (let a = 0; a < 5; a++) {
      const r = (a / 5) * Math.PI * 2 - Math.PI / 2;
      for (let s = 0; s < 4; s++) pxF(g, "#ff7a4a", sx + Math.cos(r) * s, sy + Math.sin(r) * s, 1, 1);
    }
    pxEll(g, "#ffe0e8", w * 0.7, hz + (h - hz) * 0.6, 3, 2);
  },
  an(g, o, id, t, cx) {
    const { w, h, hz } = o;
    // raios de luz que balançam
    g.globalAlpha = 0.12;
    for (let k = 0; k < 6; k++) {
      const x = w * (k / 6) + Math.sin(t * 0.7 + k) * 10;
      pxPoly(g, "#bff4ff", [
        [x, 0],
        [x + 6, 0],
        [x + 22, hz + 20],
        [x + 10, hz + 20],
      ]);
    }
    g.globalAlpha = 1;
    // algas
    [0.15, 0.4, 0.55, 0.85].forEach((f, k) => {
      for (let j = 0; j < hz * 0.4; j++) pxF(g, j % 5 ? "#1f8a5a" : "#3ddc97", w * f + Math.sin(t * 2 + j * 0.25 + k) * (j / 10), hz - j, 2, 1);
    });
    // peixinhos
    for (let k = 0; k < 4; k++) {
      const x = ((t * (8 + k * 3) + k * 70) % (w + 40)) - 20,
        y = hz * (0.25 + k * 0.15);
      pxF(g, k % 2 ? "#ffd24a" : "#ff8ac8", x, y, 4, 2);
      pxF(g, k % 2 ? "#ffd24a" : "#ff8ac8", x - 2, y - 1, 1, 4);
    }
    // bolhas subindo
    for (let k = 0; k < 16; k++) {
      const x = pxR(k) * w + Math.sin(t * 2 + k) * 2,
        y = h - ((t * (10 + (k % 4) * 4) + pxR(k * 3) * h) % h);
      pxF(g, "#bff4ff", x, y, 1 + (k % 2), 1 + (k % 2));
    }
    pxSpot(g, o, cx, "#bff4ff", 0.08);
  },
};
PXT.grid = {
  st(g, o, id) {
    const { w, h, hz } = o;
    pxVR(g, ["#0b0221", "#1e0546", "#5a0c6a", "#ff2bd6"], 0, 0, w, hz);
    pxStars(g, o, (w * hz) / 60, hz * 0.6, 4, "#ffffff", "#8a6ac8");
    // sol listrado
    const sx = w / 2,
      sy = hz - 4,
      sr = Math.round(hz * 0.38);
    pxPix(g, sx - sr, sy - sr, sr * 2, sr, (x, y) => {
      const d = Math.hypot(x - sx, y - sy);
      if (d > sr) return null;
      const k = (sy - y) / sr;
      if (k < 0.5 && Math.floor(y * 0.5) % 3 == 0) return null;
      return pxRp(["#ff2bd6", "#ff6a5a", "#ffb03a", "#ffe36a"], k, x, y);
    });
    // montanhas em contorno neon
    const mtn = (seed, hh, fill, edge) => {
      const pts = [[0, hz]];
      for (let x = 0; x <= w; x += 14) pts.push([x, hz - hh * (0.3 + pxR(x + seed) * 0.7)]);
      pts.push([w, hz]);
      pxPoly(g, fill, pts);
      for (let i = 1; i < pts.length - 2; i++) {
        const [x0, y0] = pts[i],
          [x1, y1] = pts[i + 1];
        for (let s = 0; s <= 14; s++) pxF(g, edge, x0 + ((x1 - x0) * s) / 14, y0 + ((y1 - y0) * s) / 14, 1, 1);
      }
    };
    mtn(3, hz * 0.35, "#1a0430", "#ff2bd6");
    // palmeiras
    pxPalm(g, w * 0.08, hz, hz * 0.6, "#0a0214");
    pxPalm(g, w * 0.92, hz, hz * 0.5, "#0a0214");
    pxF(g, "#3ddcff", 0, hz, w, 1);
  },
  an(g, o, id, t, cx) {
    const { w, h, hz } = o;
    pxF(g, "#06010e", 0, hz + 1, w, h - hz);
    // grade neon correndo em direção à câmera
    const H = h - hz;
    for (let k = 0; k < 10; k++) {
      const y = hz + H * ((k + ((t * 0.8) % 1)) / 10) ** 2.2;
      g.globalAlpha = 0.4 + 0.6 * ((y - hz) / H);
      pxF(g, "#ff2bd6", 0, y, w, 1);
    }
    g.globalAlpha = 1;
    for (let c = -16; c <= 16; c++)
      for (let y = hz + 1; y < h; y += 1) {
        const x = w / 2 + (c * (y - hz + 2) * w) / 60 / 4;
        if (x >= 0 && x < w) pxF(g, "#3ddcff", x, y, 1, 1);
      }
    pxSpot(g, o, cx, "#ff8ae6", 0.1);
  },
};
PXT.petals = {
  st(g, o, id) {
    const { w, h, hz } = o;
    pxVR(g, ["#2a1a4a", "#5a3a7a", "#c87aa8", "#ffc8a8"], 0, 0, w, hz);
    // copas de árvores em camadas
    const trees = (y0, hh, c, edge, seed) => {
      for (let x = -10; x < w + 10; x += 9) {
        const r = 8 + pxR(x + seed) * hh;
        pxEll(g, c, x, y0 - r * 0.4, r, r * 0.8);
        pxEll(g, edge, x - r * 0.3, y0 - r * 0.9, r * 0.35, 1);
      }
      pxF(g, c, 0, y0 - 2, w, hz - y0 + 2);
    };
    trees(hz * 0.72, 10, "#3a3a6a", "#5a5a8a", 1);
    trees(hz * 0.92, 12, "#1a4a3a", "#3a7a5a", 5);
    // arco de rosas ao fundo
    const ax = w * 0.5,
      ar = hz * 0.42;
    for (let a = 0; a <= 180; a += 2) {
      const r = (a * Math.PI) / 180,
        x = ax - Math.cos(r) * ar * 0.8,
        y = hz - Math.sin(r) * ar;
      pxF(g, "#2a5a3a", x - 1, y - 1, 3, 3);
      if (a % 12 == 0) pxF(g, a % 24 ? "#ff6a9a" : "#ffffff", x - 1, y - 1, 2, 2);
    }
    // cogumelos brilhantes e fonte de pedra
    [0.12, 0.86].forEach((f, k) => {
      const x = w * f;
      pxF(g, "#e8dcc0", x, hz - 6, 3, 6);
      pxEll(g, k ? "#ff6ac8" : "#6ac8ff", x + 1, hz - 7, 6, 3);
      pxF(g, "#ffffff", x - 2, hz - 8, 1, 1);
    });
    const fx = w * 0.27;
    pxEll(g, "#8a8aa0", fx, hz - 2, 14, 3);
    pxF(g, "#8a8aa0", fx - 2, hz - 16, 4, 14);
    pxEll(g, "#a0a0b8", fx, hz - 16, 7, 2);
    // grama com caminho de pedras
    pxPix(g, 0, hz, w, h - hz, (x, y) => {
      const k = (y - hz) / (h - hz),
        pw = 6 + k * w * 0.16;
      if (Math.abs(x - w / 2) < pw) return (Math.floor(x / (3 + k * 6)) + Math.floor(y / (2 + k * 4))) % 2 ? "#a89880" : "#c8b8a0";
      if (pxR(x * 7 + y * 13) > 0.97) return ["#ff6a9a", "#ffd24a", "#ffffff"][Math.floor(pxR(x + y) * 3)];
      return pxRp(["#2a5a3a", "#3a7a4a", "#4a9a5a"], k, x, y);
    });
  },
  an(g, o, id, t, cx) {
    const { w, hz } = o,
      fx = w * 0.27;
    // água da fonte
    for (let k = 0; k < 8; k++) {
      const p = (t * 1.5 + k / 8) % 1;
      pxF(g, "#bfe8ff", fx + (k % 2 ? 1 : -1) * p * 8, hz - 18 - Math.sin(p * Math.PI) * 6 + p * 14, 1, 1);
    }
    // vagalumes
    for (let k = 0; k < 18; k++) {
      const a = Math.sin(t * 2.5 + k * 1.7);
      if (a < 0) continue;
      g.globalAlpha = a;
      pxF(g, "#fff6a0", pxR(k) * w + Math.sin(t + k) * 6, hz * (0.3 + pxR(k * 3) * 0.8) + Math.cos(t * 0.7 + k) * 4, 1, 1);
    }
    g.globalAlpha = 1;
    pxSpot(g, o, cx, "#fff0d8", 0.1);
  },
};
PXT.confetti = {
  st(g, o, id) {
    const { w, h, hz } = o;
    pxVR(g, ["#0c0420", "#22083e", "#3a0c50"], 0, 0, w, hz);
    pxStars(g, o, (w * hz) / 80, hz * 0.5, 8, "#ffffff", "#8a6ac8");
    // arquibancadas do sambódromo dos dois lados
    const stand = (x0, x1, dir) => {
      const top = hz * 0.35;
      pxPoly(g, "#1a0c2a", [
        [x0, hz],
        [x0, top],
        [x1, hz - 6],
        [x1, hz],
      ]);
      for (let r = 0; r < 9; r++) {
        const y = top + r * ((hz - top) / 9) + 2;
        for (let x = Math.min(x0, x1); x < Math.max(x0, x1); x += 3) {
          const f = (x - x0) / (x1 - x0),
            yy = y + f * (hz - 6 - top) * (1 - r / 9) * 0;
          if (yy < top + (hz - 6 - top) * f) continue;
          pxF(g, ["#ffd24a", "#ff2bd6", "#3ddc97", "#4a8cff", "#ffffff"][Math.floor(pxR(x * 3 + r * 17) * 5)], x, yy, 1, 1);
        }
      }
    };
    stand(0, w * 0.3, 1);
    stand(w, w * 0.7, -1);
    // leques de plumas gigantes ao fundo
    [0.36, 0.64].forEach((f, k) => {
      const x = w * f;
      for (let a = 0; a < 9; a++) {
        const r = -Math.PI * 0.9 + (a / 8) * Math.PI * 0.8,
          len = hz * 0.5;
        for (let s = 4; s < len; s++) pxF(g, a % 2 ? "#ffd24a" : "#ff2bd6", x + Math.cos(r) * s, hz - 6 + Math.sin(r) * s, 2, 1);
      }
      pxEll(g, "#d4a838", x, hz - 6, 4, 3);
    });
    // avenida
    pxFloor(g, o, "#3a3448", "#14101c", {});
    pxPix(g, 0, hz, w, h - hz, (x, y) => {
      const k = (y - hz) / (h - hz);
      if (Math.abs(Math.abs(x - w / 2) - k * w * 0.35) < 0.6 + k) return "#ffd24a";
      return pxR(x * 7.1 + y * 3.3) > 0.985 ? ["#ff2bd6", "#3ddc97", "#4a8cff", "#ffd24a"][Math.floor(pxR(x + y * 9) * 4)] : null;
    });
  },
  an(g, o, id, t, cx) {
    const { w, h, hz } = o;
    // varais de lâmpadas
    for (let r = 0; r < 2; r++)
      for (let x = 0; x < w; x += 5) {
        const y = 6 + r * 12 + Math.sin((x / w) * Math.PI) * 10;
        pxF(g, "#4a3a2a", x, y, 5, 1);
        pxF(g, (x / 5 + r + Math.floor(t * 4)) % 3 ? "#ffe9a8" : "#ff7a1a", x + 2, y + 1, 1, 2);
      }
    // fogos de artifício
    for (let f = 0; f < 2; f++) {
      const p = (t * 0.5 + f * 0.5) % 1,
        fxx = w * (0.25 + f * 0.5 + pxR(Math.floor(t * 0.5 + f * 0.5) + f) * 0.1),
        fy = hz * 0.25;
      if (p > 0.2) {
        const R = (p - 0.2) * 30;
        g.globalAlpha = 1 - p;
        for (let a = 0; a < 12; a++) pxF(g, f ? "#ffd24a" : "#ff2bd6", fxx + Math.cos(a * 0.52) * R, fy + Math.sin(a * 0.52) * R + p * p * 6, 1, 1);
        g.globalAlpha = 1;
      } else pxF(g, "#ffe9a8", fxx, hz - (p / 0.2) * (hz - fy), 1, 2);
    }
    // confete caindo
    const C = ["#ff2bd6", "#ffd24a", "#3ddc97", "#4a8cff", "#ff7a00"];
    for (let k = 0; k < 50; k++) {
      const x = pxR(k) * w + Math.sin(t * 1.5 + k) * 3,
        y = (pxR(k + 30) * h + t * (12 + (k % 4) * 5)) % h;
      pxF(g, C[k % 5], x, y, (k + Math.floor(t * 6)) % 2 ? 2 : 1, 1);
    }
    pxSpot(g, o, cx, "#ffe9a8", 0.1);
  },
};
PXT.smoke = {
  st(g, o, id) {
    const { w, h, hz } = o;
    // parede de veludo com estampa damasco
    pxPix(g, 0, 0, w, hz, (x, y) => {
      const mx = ((x % 16) + 16) % 16,
        my = y % 20,
        d = Math.abs(mx - 8) + Math.abs(my - 10) * 0.8,
        motif = d > 5 && d < 6.4;
      const base = pxRp(["#12040e", "#2a0818", "#3a0c22"], 1 - Math.abs(y / hz - 0.6), x, y);
      return motif ? "#4a1430" : base;
    });
    // janelas góticas com luar
    const win = (x) => {
      const ww = 16,
        wh = hz * 0.5,
        y0 = hz * 0.15;
      pxPix(g, x, y0 - 8, ww, wh + 8, (px, py) => {
        const rx = px - x - ww / 2,
          top = y0 + Math.abs(rx) * 1.1 - ww * 0.4;
        if (py < top) return null;
        if (rx == 0 || Math.round(py - y0) % 10 == 0) return "#0a0208";
        return pxRp(["#c8b8ff", "#6a5aa8", "#2a1a4a"], (py - y0) / wh, px, py);
      });
    };
    win(w * 0.18);
    win(w * 0.82 - 16);
    // estante com frascos de veneno
    const shelf = (x) => {
      for (let r = 0; r < 3; r++) {
        const y = hz * 0.4 + r * 12;
        pxF(g, "#3a1a0a", x, y, 26, 2);
        for (let b = 0; b < 4; b++) {
          const bx = x + 2 + b * 6;
          pxF(g, "#1a3a1a", bx, y - 6, 4, 6);
          pxF(g, b % 2 ? "#6aff8a" : "#c84aff", bx + 1, y - 4, 2, 3);
          pxF(g, "#8a8a8a", bx + 1, y - 8, 2, 2);
        }
      }
    };
    shelf(w * 0.02);
    shelf(w * 0.98 - 26);
    // piso de pedra
    pxFloor(g, o, "#1a141e", "#050307", { chk: ["#2a2230", "#1a141e"], T: 0.6, edge: "#4a1430" });
  },
  an(g, o, id, t, cx) {
    const { w, h, hz } = o;
    // candelabros com velas tremulando
    [0.34, 0.66].forEach((f) => {
      const x = w * f,
        y = hz * 0.55;
      pxF(g, "#8a6414", x, y, 1, hz - y);
      pxF(g, "#8a6414", x - 8, y, 17, 1);
      for (let k = -1; k <= 1; k++) {
        const vx = x + k * 8;
        pxF(g, "#e8dcc0", vx - 1, y - 5, 2, 5);
        const fl = 2 + Math.round(Math.abs(Math.sin(t * 12 + k * 2)) * 2);
        pxF(g, "#ffb03a", vx - 1, y - 5 - fl, 2, fl);
        pxF(g, "#fff0a0", vx, y - 5 - fl + 1, 1, 1);
        g.globalAlpha = 0.12;
        pxEll(g, "#ffb03a", vx, y - 7, 6, 6);
        g.globalAlpha = 1;
      }
    });
    // fumaça rasteira
    for (let k = 0; k < 7; k++) {
      const x = ((t * 6 + k * 60) % (w + 80)) - 40;
      g.globalAlpha = 0.18;
      pxEll(g, "#8a7a9a", x, hz + 8 + (k % 3) * 6, 30, 5);
    }
    g.globalAlpha = 1;
    pxSpot(g, o, cx, "#c84aff", 0.1);
  },
};

// ---------- fonte de pixel 3×5 (placas, selo de canal, letreiros) ----------
const PXF = {
  A: "3010101111101101", B: "3110101110101110", C: "3011100100100011", D: "3110101101101110", E: "3111100110100111",
  G: "3011100101101011", H: "3101101111101101", I: "3111010010010111", K: "3101101110101101", L: "3100100100100111",
  M: "51000111011101011000110001", N: "410011101101110011001", O: "3111101101101111", P: "3110101110100100",
  R: "3110101110101101", S: "3011100010001110", T: "3111010010010010", U: "3101101101101111", V: "3101101101101010",
  W: "51000110001101011101110001", "0": "3111101101101111", "1": "3010110010010111", "2": "3110001010100111",
  "3": "3110001010001110", "4": "3101101111001001", "5": "3111100110001110", "6": "3011100111101111",
  "7": "3111001010010010", "8": "3111101111101111", "9": "3111101111001110", "·": "1000010", "●": "3000111111111000", " ": "2",
  F: "3111100110100100", J: "3001001001101010", Q: "3010101101110011", X: "3101101010101101", Y: "3101101010010010", Z: "3111001010100111",
  "!": "111101", "?": "3111001010000010", ".": "100001", ",": "100011", ":": "101010", "'": "111000", "-": "3000000111000000",
  "+": "3000010111010000", "/": "3001001010100100", "&": "3010101010101011", "%": "3101001010100101", "#": "3101111101111101",
};
// 8.0 · acentos: a letra-base + uma marca de 1 linha acima (ou a cedilha abaixo), para "Ê", "Ã", "Ç" não virarem espaço
const PXA = { "\u0301": "001|010", "\u0300": "100|010", "\u0302": "010|101", "\u0303": "0101|1010", "\u0308": "101", "\u0327": "c" };
function pxGl(s) {
  const out = [];
  for (const ch of String(s).toUpperCase().normalize("NFD")) {
    if (PXA[ch]) { if (out.length) out[out.length - 1].m = PXA[ch]; continue; }
    out.push({ c: ch });
  }
  return out;
}
function pxTextW(s, sc) {
  let w = 0;
  for (const o of pxGl(s)) w += (+(PXF[o.c] || PXF[" "])[0] + 1) * sc;
  return Math.max(0, w - sc);
}
function pxText(g, s, x, y, col, sc, al) {
  sc = sc || 1;
  let cx = Math.round(al == "center" ? x - pxTextW(s, sc) / 2 : al == "right" ? x - pxTextW(s, sc) : x);
  g.fillStyle = col;
  for (const o of pxGl(s)) {
    const gl = PXF[o.c] || PXF[" "],
      cw = +gl[0],
      bits = gl.slice(1),
      y0 = Math.round(y);
    for (let i = 0; i < bits.length; i++) if (bits[i] == "1") g.fillRect(cx + (i % cw) * sc, y0 + Math.floor(i / cw) * sc, sc, sc);
    if (o.m == "c") g.fillRect(cx + (cw >> 1) * sc, y0 + 5 * sc, sc, sc);
    else if (o.m) {
      const L = o.m.split("|");
      L.forEach((r, k) => { const ox = cx + ((cw - r.length) >> 1) * sc; for (let j = 0; j < r.length; j++) if (r[j] == "1") g.fillRect(ox + j * sc, y0 - (L.length - k + 1) * sc, sc, sc); });
    }
    cx += (cw + 1) * sc;
  }
}

// ---------- Werk Room das entradas: o mesmo salão do jogo, visto de frente ----------
function pxPlant(g, x, base) {
  pxPoly(g, "#c9a040", [[x, base - 9], [x + 12, base - 9], [x + 10, base], [x + 2, base]]);
  pxF(g, "#ffe08a", x + 1, base - 9, 10, 1);
  pxF(g, "#8a6414", x + 8, base - 8, 2, 8);
  for (let k = 0; k < 9; k++) pxEll(g, k % 3 ? "#2a8a4a" : "#3ddc97", x + 6 + Math.cos(k * 1.9) * 5, base - 14 - (k % 4) * 4, 3, 2);
}
function pxRack(g, x, base, w) {
  pxF(g, "#9a9ab8", x, base - 40, w, 2);
  pxF(g, "#6a6a88", x + 1, base - 40, 1, 40);
  pxF(g, "#6a6a88", x + w - 2, base - 40, 1, 40);
  pxF(g, "#6a6a88", x - 2, base - 1, 6, 1);
  pxF(g, "#6a6a88", x + w - 4, base - 1, 6, 1);
  const C = ["#ff2bd6", "#ffd24a", "#3ddc97", "#4a8cff", "#e83a3a", "#ffffff", "#c84aff", "#ff8a3a", "#1a1a2a"];
  for (let k = 0, xx = x + 3; xx < x + w - 6; k++, xx += 5) {
    const c = C[Math.floor(pxR(xx * 1.7 + x) * C.length)],
      ln = 18 + Math.floor(pxR(xx * 3.1) * 12);
    pxF(g, "#c8c8d8", xx + 1, base - 39, 1, 2);
    pxF(g, c, xx, base - 37, 4, ln);
    pxF(g, pxMix(c, "#ffffff", 0.35), xx, base - 37, 1, ln);
    pxF(g, pxMix(c, "#000000", 0.45), xx + 3, base - 37, 1, ln);
  }
}
function pxWerkSt(g, o) {
  const { w, h, hz, L } = o;
  // parede escura com brilhinhos em cruz (como no salão do jogo)
  pxVR(g, ["#12041f", "#1c0732", "#260a42"], 0, 0, w, hz);
  for (let k = 0; k < (w * hz) / 90; k++) {
    const x = Math.round(pxR(k * 3.7) * w),
      y = Math.round(pxR(k * 9.1) * (hz - 8)),
      c = pxR(k) > 0.7 ? "#5a2a8a" : "#3a1a5a";
    pxF(g, c, x - 1, y, 3, 1);
    pxF(g, c, x, y - 1, 1, 3);
  }
  pxF(g, "#0a0212", 0, 0, w, 5);
  pxF(g, "#c9a040", 0, 5, w, 1);
  // porta, letreiro e mural ficam na posição usada pelas entradas
  const dw = (L.h * 0.2) / o.ps,
    dh = (L.h * 0.32) / o.ps,
    cx = o.X(L.W / 2),
    dx = Math.round(cx - dw / 2),
    dy = Math.round(hz - dh);
  pxF(g, "#4a1a2a", dx - 5, dy - 5, dw + 10, dh + 5);
  pxF(g, "#7a2a3a", dx - 5, dy - 5, dw + 10, 1);
  pxF(g, "#07020c", dx, dy, dw, dh);
  // caixa do letreiro WERK ROOM
  const sc = Math.max(1, Math.min(2, Math.floor(w / 160))),
    tw = pxTextW("WERK ROOM", sc),
    sy = Math.max(9, dy - 8 - 7 * sc);
  // PXB.placa: o plano tem título próprio nessa altura, então a parede fica livre (nada de texto sobre letreiro)
  const livre = PXB.placa;
  if (!livre) {
    pxF(g, "#08020e", cx - tw / 2 - 5, sy - 3, tw + 10, 5 * sc + 6);
    pxF(g, "#5a1a4a", cx - tw / 2 - 5, sy - 3, tw + 10, 1);
    pxF(g, "#5a1a4a", cx - tw / 2 - 5, sy + 5 * sc + 2, tw + 10, 1);
  }
  // à esquerda: mural do elenco, sofá rosa, arara e planta
  const bw = 46,
    bx = Math.round(cx - Math.max(dw / 2 + 12, tw / 2 + 10) - bw),
    by = hz - 66;
  if (!livre) {
  pxF(g, "#5a3a20", bx - 2, by - 2, bw + 4, 40);
  pxF(g, "#8a5a30", bx - 2, by - 2, bw + 4, 1);
  pxF(g, "#1a0a26", bx, by, bw, 36);
  const HAIR = ["#ffd24a", "#ff2bd6", "#1a1a1a", "#c84aff", "#ff8a3a", "#3ddcff", "#ffffff", "#8a4a2a"],
    SKIN = ["#f0c8a0", "#c88a5a", "#8a5a3a", "#5a3a2a", "#e8b088"];
  for (let r = 0; r < 3; r++)
    for (let c = 0; c < 5; c++) {
      const px = bx + 2 + c * 9,
        py = by + 2 + r * 11;
      pxF(g, "#ff9ad8", px, py, 8, 10);
      pxF(g, HAIR[(r * 5 + c) % 8], px + 1, py + 1, 6, 4);
      pxF(g, SKIN[(r * 3 + c) % 5], px + 2, py + 3, 4, 4);
      pxF(g, "#ffffff", px, py + 9, 8, 1);
    }
  const pw = pxTextW("ELENCO", 1) + 6;
  pxF(g, "#c9a040", bx + bw / 2 - pw / 2, by + 38, pw, 8);
  pxF(g, "#8a6414", bx + bw / 2 - pw / 2, by + 45, pw, 1);
  pxText(g, "ELENCO", bx + bw / 2, by + 40, "#2a1406", 1, "center");
  }
  const sx = bx - 4;
  pxF(g, "#8a1a4a", sx, hz - 17, 52, 9);
  pxF(g, "#c82a6a", sx + 2, hz - 16, 48, 2);
  pxF(g, "#a01a54", sx - 4, hz - 12, 60, 10);
  pxF(g, "#e83a8a", sx - 4, hz - 12, 60, 1);
  pxF(g, "#5a0a2a", sx - 4, hz - 3, 60, 1);
  pxF(g, "#ffd24a", sx + 8, hz - 15, 8, 5);
  pxF(g, "#c84aff", sx + 34, hz - 15, 8, 5);
  pxF(g, "#3a0a1a", sx - 2, hz - 2, 2, 2);
  pxF(g, "#3a0a1a", sx + 54, hz - 2, 2, 2);
  pxRack(g, sx - 70, hz, 60);
  pxPlant(g, sx - 88, hz);
  pxRack(g, sx - 160, hz, 60);
  // à direita: arara, fliperama, ring light e planta
  const rx = Math.round(cx + Math.max(dw / 2 + 12, tw / 2 + 10));
  pxRack(g, rx, hz, 58);
  const ax = rx + 68;
  pxF(g, "#a01a6a", ax, hz - 40, 24, 40);
  pxF(g, "#e83a9a", ax, hz - 40, 2, 40);
  pxF(g, "#5a0a3a", ax + 22, hz - 40, 2, 40);
  pxF(g, "#1a0a26", ax + 2, hz - 38, 20, 8);
  pxText(g, "ARCADE", ax + 12, hz - 36, "#ffd24a", 1, "center");
  pxF(g, "#06020c", ax + 3, hz - 28, 18, 13);
  pxF(g, "#5a0a3a", ax, hz - 14, 24, 3);
  pxF(g, "#ffd24a", ax + 5, hz - 12, 2, 2);
  pxF(g, "#3ddcff", ax + 15, hz - 12, 2, 2);
  const lx = ax + 40;
  for (let a = 0; a < 360; a += 6) pxF(g, "#e8e8ff", lx + Math.cos((a * Math.PI) / 180) * 8, hz - 34 + Math.sin((a * Math.PI) / 180) * 8, 1, 1);
  pxF(g, "#5a5a78", lx, hz - 26, 1, 26);
  pxF(g, "#5a5a78", lx - 4, hz - 1, 9, 1);
  pxPlant(g, lx + 16, hz);
  pxRack(g, lx + 36, hz, 60);
  // rodapé e piso de ladrilhos roxos, com o tapete rosa até a porta
  pxF(g, "#0e0418", 0, hz - 2, w, 2);
  pxFloor(g, o, "#2a1044", "#140624", { chk: ["#3c1a5c", "#331550"], line: "#1c0a2e", edge: "#c9a040" });
  const H = h - hz;
  pxPoly(g, "#8a1a5a", [[dx + 1, hz], [dx + dw - 1, hz], [cx + dw * 1.6, h], [cx - dw * 1.6, h]]);
  pxPoly(g, "#b02a7a", [[dx + 3, hz], [dx + dw - 3, hz], [cx + dw * 1.4, h], [cx - dw * 1.4, h]]);
  for (let y = hz + 2; y < h; y += 3) {
    const k = (y - hz) / H,
      e = dw / 2 + (dw * 1.6 - dw / 2) * k - 1;
    pxF(g, "#ffd24a", cx - e, y, 1, 1);
    pxF(g, "#ffd24a", cx + e - 1, y, 1, 1);
  }
}
function pxWerkAn(g, o, t, open) {
  const { w, h, hz, L } = o,
    dw = (L.h * 0.2) / o.ps,
    dh = (L.h * 0.32) / o.ps,
    cx = o.X(L.W / 2),
    dx = Math.round(cx - dw / 2),
    dy = Math.round(hz - dh);
  if (open > 0) {
    g.globalAlpha = 0.45 * open;
    pxHazeAn(g, "#ffd6f5", cx, hz - dh * 0.4, dh * 1.1, dh * 0.9, 0.7);
    g.globalAlpha = 1;
    const ow = Math.round(dw * open);
    pxF(g, "#fff0fc", cx - ow / 2, dy, ow, dh);
    g.globalAlpha = 0.25 * open;
    pxPoly(g, "#ffd6f5", [[dx, hz], [dx + dw, hz], [cx + dw * 1.8, h], [cx - dw * 1.8, h]]);
    g.globalAlpha = 1;
  }
  pxBulbs(g, dx - 3, dy - 3, dw + 6, dh + 3, t, "#fff0c8", "#ff9f43", 4);
  // letreiro neon (pisca de vez em quando)
  const sc = Math.max(1, Math.min(2, Math.floor(w / 160))),
    sy = Math.max(9, dy - 8 - 7 * sc),
    on = Math.sin(t * 7) > -0.9 || Math.sin(t * 23) > 0;
  if (on && !PXB.placa) {
    g.globalAlpha = 0.25;
    pxText(g, "WERK ROOM", cx + 1, sy + 1, "#ff2bd6", sc, "center");
    pxText(g, "WERK ROOM", cx - 1, sy - 1, "#ff2bd6", sc, "center");
    g.globalAlpha = 1;
  }
  if (!PXB.placa) pxText(g, "WERK ROOM", cx, sy, on ? "#ff8ae6" : "#5a1a4a", sc, "center");
  // globo espelhado no teto
  const gx = cx + dw * 0.9 + 10,
    gy = 16;
  pxF(g, "#8a8aa0", gx, 6, 1, gy - 10);
  for (let k = 0; k < 4; k++) pxF(g, (k + Math.floor(t * 6)) % 4 ? "#a0a0c0" : "#ffffff", gx - 3 + (k % 2) * 3, gy - 3 + (k >> 1) * 3, 3, 3);
  // tela do fliperama
  const tw = pxTextW("WERK ROOM", sc),
    ax = Math.round(cx + Math.max(dw / 2 + 12, tw / 2 + 10)) + 68;
  for (let k = 0; k < 5; k++) pxF(g, ["#ff2bd6", "#ffd24a", "#3ddc97", "#4a8cff"][(k + Math.floor(t * 3)) % 4], ax + 5 + ((k * 7 + Math.floor(t * 4)) % 14), hz - 26 + ((k * 5) % 10), 2, 2);
  // lâmpadas do varal no teto
  for (let x = 4; x < w; x += 9) pxF(g, (x / 9 + Math.floor(t * 4)) % 3 ? "#fff0c8" : "#ff6ac8", x, 8 + Math.round(Math.sin(x * 0.08) * 2), 1, 2);
  // reflexo do letreiro no piso encerado
  g.globalAlpha = PXB.placa ? 0 : 0.12 + 0.05 * Math.sin(t * 3);
  pxF(g, "#ff8ae6", cx - pxTextW("WERK ROOM", sc) / 2, hz + 3, pxTextW("WERK ROOM", sc), Math.max(3, (h - hz) * 0.12));
  g.globalAlpha = 1;
}
// névoa pontilhada para a animação (sem ImageData: respeita a transparência)
function pxHazeAn(g, c, cx, cy, rx, ry, k0) {
  g.fillStyle = c;
  for (let y = Math.floor(cy - ry); y < cy + ry; y++)
    for (let x = Math.floor(cx - rx); x < cx + rx; x++) {
      const d = Math.hypot((x - cx) / rx, (y - cy) / ry);
      if (d < 1 && pxD(x, y, (1 - d) * k0)) g.fillRect(x, y, 1, 1);
    }
}

// ---------- ligações com os cenários existentes ----------
if (typeof shwPromoBg == "function") {
  const pb0 = shwPromoBg;
  shwPromoBg = function (X, t, L, id, cx) {
    const sc = id && PXT[id.fx];
    if (PXB.off || !sc) return pb0.apply(this, arguments);
    try {
      pxScene(X, L, "t:" + id.n, (g, o) => sc.st(g, o, id), (g, o) => sc.an(g, o, id, t, o.X(cx)), id.b);
    } catch (e) {
      PXB.off = 1;
      return pb0.apply(this, arguments);
    }
  };
}
if (typeof cBgWerk == "function") {
  const wk0 = cBgWerk;
  cBgWerk = function (X, t, L, open) {
    if (PXB.off) return wk0.apply(this, arguments);
    try {
      pxScene(X, L, PXB.placa ? "werk0" : "werk", pxWerkSt, (g, o) => pxWerkAn(g, o, t, open || 0), "#12031f");
    } catch (e) {
      PXB.off = 1;
      return wk0.apply(this, arguments);
    }
  };
}
["shwSetBack", "shwSetFront"].forEach((nm) => {
  if (typeof window[nm] != "function") return;
  const f0 = window[nm];
  window[nm] = function (X, t, L) {
    const a = arguments;
    if (PXB.off) return f0.apply(this, a);
    try {
      pxVec(X, L, (g) => f0.apply(this, [g].concat([].slice.call(a, 1))));
    } catch (e) {
      PXB.off = 1;
      return f0.apply(this, a);
    }
  };
});
if (typeof shwSparkle == "function") {
  const sp0 = shwSparkle;
  shwSparkle = function (X) {
    const a = arguments;
    if (PXB.off) return sp0.apply(this, a);
    try {
      pxVec(X, cineLay(), (g) => sp0.apply(this, [g].concat([].slice.call(a, 1))));
    } catch (e) {
      PXB.off = 1;
      return sp0.apply(this, a);
    }
  };
}

// ================= 4.7 · cara de TV =================
Object.assign(PXF, {
  F: "3111100110100100", J: "3001001001101010", Q: "3111101101111001", X: "3101101010101101", Y: "3101101010010010",
  Z: "3111001010100111", "!": "111101", ":": "101010", "-": "3000111000", "#": "501010111110101011111010100000",
});
const pxUp = (s) => String(s || "").toUpperCase(); // 8.0: a fonte de pixel já desenha os acentos
const PX_CROWN = ["1001001", "1101011", "1111111", "1111111", "1111111"];
function pxCrown(X, x, y, sc, col, gem) {
  X.fillStyle = col;
  PX_CROWN.forEach((r, j) => {
    for (let i = 0; i < 7; i++) if (r[i] == "1") X.fillRect(Math.round(x + i * sc), Math.round(y + j * sc), sc, sc);
  });
  if (gem) {
    X.fillStyle = gem;
    X.fillRect(Math.round(x + 3 * sc), Math.round(y + 3 * sc), sc, sc);
  }
}
const pxPromoT = () => /Promo|Como funciona|Capa/.test((typeof CINE != "undefined" && CINE.title) || "");
// selo do canal na faixa preta de cima e letreiro correndo na de baixo
function pxBug(X, L) {
  const lb = Math.round(L.h * 0.055 * cOut(CINE.in / 0.4));
  if (lb < L.h * 0.04) return;
  const sc = Math.max(1, Math.min(3, Math.floor(lb / 12))),
    y = Math.round((lb - 7 * sc) / 2),
    promo = pxPromoT(),
    ep = S && S.qs ? (typeof ce == "function" && ce() && ce().f ? "FINAL" : "EP " + ((S.ep || 0) + 1)) : "",
    lab = promo ? "ESTREIA" : "AO VIVO",
    tag = (typeof snLbl == "function" && S && S.qs ? pxUp(snLbl()).replace("TEMPORADA ", "T") : "") + (ep && !promo ? " · " + ep : "");
  let x = L.W - 14;
  const w2 = pxTextW(tag, sc),
    w1 = pxTextW(lab, sc);
  if (tag) {
    pxText(X, tag, x, y + sc, "#cdb8ec", sc, "right");
    x -= w2 + 8 * sc;
  }
  X.fillStyle = promo ? "#ff2bd6" : "#e8203a";
  X.fillRect(x - w1 - (promo ? 4 : 10) * sc, y - sc, w1 + (promo ? 7 : 13) * sc, 7 * sc);
  pxText(X, lab, x, y + sc, "#ffffff", sc, "right");
  if (!promo && Math.sin(performance.now() / 260) > -0.2) {
    X.fillStyle = "#ffffff";
    X.fillRect(x - w1 - 7 * sc, y + sc * 1.5, sc * 3, sc * 3);
  }
  x -= w1 + (promo ? 4 : 10) * sc + 8 * sc;
  pxCrown(X, x - 7 * sc, y, sc, "#ffd24a", "#ff2bd6");
  pxText(X, "DSB", x - 9 * sc, y + sc, "#ffd24a", sc, "right");
  // letreiro de notícias (só no ar, fora da promo)
  if (promo || !S || !S.qs) return;
  const by = L.b + 50 - lb,
    bh = L.H - by;
  if (bh < 7 * sc + 4) return;
  const tk = PXB.tick || (PXB.tick = pxTicker());
  const tw = pxTextW(tk, sc) + 40 * sc,
    off = (performance.now() / 1000) * 40 * sc,
    maxW = L.W * 0.6;
  X.save();
  X.beginPath();
  X.rect(12, by, maxW, bh);
  X.clip();
  X.fillStyle = "#ffd24a";
  X.fillRect(12, by + Math.round((lb - 7 * sc) / 2), 3 * sc, 5 * sc);
  for (let x0 = 12 + 6 * sc - (off % tw); x0 < maxW + 12; x0 += tw) pxText(X, tk, x0, by + Math.round((lb - 5 * sc) / 2), "#e9e6ff", sc);
  X.restore();
}
function pxTicker() {
  try {
    const n = S.qs.length,
      nm = S.qs.slice(0, 6).map((i) => pxUp(Q[i].n)),
      out = [pxUp(typeof snLbl == "function" ? snLbl() : "TEMPORADA"), n + " QUEENS NA DISPUTA", "QUEM FICA E QUEM APAGA A LUZ?", "TORCIDA: " + nm.join(" · "), "FICA E BRILHA!"];
    return out.join("   ●   ");
  } catch (e) {
    return "DRAG SUPERSTAR BRASIL   ●   FICA E BRILHA!";
  }
}
if (typeof cineDraw == "function") {
  const cd0 = cineDraw;
  cineDraw = function () {
    const r = cd0.apply(this, arguments);
    try {
      if (CINE.on && CINE.sh && !CINE.sh.noBug) {
        const X = G.X,
          L = cineLay();
        X.save();
        X.setTransform(G.dpr, 0, 0, G.dpr, 0, 0);
        X.imageSmoothingEnabled = false;
        pxBug(X, L);
        X.restore();
      }
    } catch (e) {}
    return r;
  };
}
// a lista de nomes do letreiro muda a cada temporada
if (typeof cinePlay == "function") {
  const cp0 = cinePlay;
  cinePlay = function () {
    if (!CINE.on) PXB.tick = null;
    return cp0.apply(this, arguments);
  };
}

// vinheta de TV (logo girando + faixas diagonais) entre blocos do programa
function pxBump(big, sub, col) {
  col = col || "#ff2bd6";
  return {
    lab: "Vinheta",
    d: 1.8,
    jump: 0.9,
    noBug: 1,
    init: () => typeof cSfx == "function" && cSfx("swoosh"),
    bg(X, t, L) {
      pxVec(X, L, (g) => {
        const gr = g.createRadialGradient(L.W / 2, L.b * 0.45, 10, L.W / 2, L.b * 0.45, L.W * 0.7);
        gr.addColorStop(0, "#3a0c5c");
        gr.addColorStop(1, "#08020e");
        g.fillStyle = gr;
        g.fillRect(-L.W, -L.b, L.W * 3, L.b * 3);
        const C = [col, "#ffd24a", "#6b2f96", "#ffffff"];
        for (let k = 0; k < 4; k++) {
          const p = cOut(cCl((t - k * 0.06) / 0.45)),
            bw = L.W * 0.08,
            x = -L.W * 0.5 + p * (L.W * 0.5 + k * bw * 1.1);
          g.fillStyle = C[k];
          g.beginPath();
          g.moveTo(x, -10);
          g.lineTo(x + bw, -10);
          g.lineTo(x + bw - L.b * 0.35, L.b + 60);
          g.lineTo(x - L.b * 0.35, L.b + 60);
          g.fill();
          const xr = L.W * 1.5 - p * (L.W * 0.5 + k * bw * 1.1);
          g.beginPath();
          g.moveTo(xr, -10);
          g.lineTo(xr - bw, -10);
          g.lineTo(xr - bw + L.b * 0.35, L.b + 60);
          g.lineTo(xr + L.b * 0.35, L.b + 60);
          g.fill();
        }
      });
    },
    ui(X, t, L) {
      const sc = Math.max(3, Math.round(L.h / 90)),
        k = cOut(cCl((t - 0.25) / 0.35));
      if (k <= 0) return;
      X.save();
      X.globalAlpha = k;
      pxCrown(X, L.W / 2 - 3.5 * sc, L.b * 0.3 - (1 - k) * 30, sc, "#ffd24a", col);
      X.restore();
      cStamp(X, L, t, 0.35, "DRAG SUPERSTAR BRASIL", L.W / 2, L.b * 0.3 + 7 * sc + L.fs(34), "#ffd24a", L.fs(38));
      if (big) cStamp(X, L, t, 0.6, big, L.W / 2, L.b * 0.62, "#ffffff", L.fs(L.land ? 64 : 48));
      if (sub) cStamp(X, L, t, 0.8, sub, L.W / 2, L.b * 0.62 + L.fs(40), col, L.fs(26));
    },
  };
}
if (typeof shwOpenShots == "function") {
  const os0 = shwOpenShots;
  shwOpenShots = function () {
    const r = os0.apply(this, arguments);
    try {
      if (r && r.length) return [pxBump("NO AR", typeof snLbl == "function" ? snLbl() : "", shwId().a)].concat(r);
    } catch (e) {}
    return r;
  };
}
if (typeof shwMainShots == "function") {
  const ms0 = shwMainShots;
  shwMainShots = function () {
    const r = ms0.apply(this, arguments);
    try {
      if (r && r.length) return [pxBump("PASSARELA", "a Madame abre o desfile", shwId().a)].concat(r);
    } catch (e) {}
    return r;
  };
}

// faixa de nome no estilo de legenda de TV, em blocos de pixel
cBand = function (X, L, t, t0, name, sub, col, x0, y, w) {
  const k = cOut((t - t0) / 0.35);
  if (k <= 0) return;
  const fs = L.fs(L.land ? 54 : 44),
    sc = Math.max(2, Math.round(L.h / 200)),
    hN = Math.round((fs * 1.02 + 6) / sc) * sc,
    hS = sub ? Math.round((L.fs(24) + 10) / sc) * sc : 0,
    X0 = Math.round(x0 - 22),
    full = Math.round((w + 36) / sc) * sc,
    rev = Math.round((full * k) / sc) * sc;
  X.save();
  X.beginPath();
  X.rect(X0, y - sc, rev + sc, hN + hS + sc * 4);
  X.clip();
  X.fillStyle = "#000000";
  X.fillRect(X0 + sc, y + sc, full, hN + hS + sc);
  X.fillStyle = col;
  X.fillRect(X0, y, full - sc * 4, hN);
  for (let s = 0; s < 4; s++) X.fillRect(X0 + full - sc * 4 + s * sc, y + s * sc * 2, sc, Math.max(sc, hN - s * sc * 2));
  X.fillStyle = pxMix(col.slice(0, 7), "#ffffff", 0.4);
  X.fillRect(X0, y, full - sc * 4, sc);
  X.fillStyle = pxMix(col.slice(0, 7), "#000000", 0.4);
  X.fillRect(X0, y + hN - sc, full - sc * 4, sc);
  X.fillStyle = "#ffd24a";
  X.fillRect(X0, y, sc * 2, hN + hS);
  if (sub) {
    X.fillStyle = "#0b0214";
    X.fillRect(X0 + sc * 2, y + hN, Math.round((full * 0.86) / sc) * sc, hS);
    X.fillStyle = col;
    X.fillRect(X0 + sc * 2, y + hN + hS - sc, Math.round((full * 0.86) / sc) * sc, sc);
  }
  X.font = fs + "px VT323, monospace";
  let nm = name;
  while (nm.length > 4 && X.measureText(nm).width > w - 8) nm = nm.slice(0, -2) + "…";
  cTxt(X, nm, x0, y + fs * 0.88, "#fff", fs);
  if (sub) cTxt(X, sub, x0 + 2, y + hN + hS * 0.74, "#ffffff", L.fs(22));
  const sw = cCl((t - t0 - 0.35) / 0.5);
  if (sw > 0 && sw < 1) {
    X.globalAlpha = 0.4 * (1 - sw);
    X.fillStyle = "#fff";
    X.fillRect(Math.round((X0 + full * sw) / sc) * sc, y, sc * 3, hN);
  }
  X.restore();
};

// cones de luz e partículas também na grade de pixels
["cCone", "cPartDraw"].forEach((nm) => {
  if (typeof window[nm] != "function") return;
  const f0 = window[nm];
  window[nm] = function (X) {
    const a = arguments;
    if (PXB.off || PXB.inVec || typeof CINE == "undefined" || !CINE.on) return f0.apply(this, a);
    try {
      pxVec(X, cineLay(), (g) => f0.apply(this, [g].concat([].slice.call(a, 1))));
    } catch (e) {
      return f0.apply(this, a);
    }
  };
});

// ================= capa da temporada =================
// o último plano da promo vira o pôster da temporada; a mesma imagem aparece no save da tela inicial
function pxPoster(X, t, L, id) {
  const sc = Math.max(2, Math.round(L.h / 220)),
    k = cOut(cCl((t - 0.2) / 0.4)),
    top = Math.round(L.h * 0.055) + 6,
    bot = Math.round(L.b + 44 - L.h * 0.055),
    lf = 10,
    rt = L.W - 10;
  if (k <= 0) return;
  X.save();
  X.globalAlpha = k;
  // moldura dourada com cantos
  X.fillStyle = "#ffd24a";
  X.fillRect(lf, top, rt - lf, sc);
  X.fillRect(lf, bot - sc, rt - lf, sc);
  X.fillRect(lf, top, sc, bot - top);
  X.fillRect(rt - sc, top, sc, bot - top);
  X.fillStyle = "#8a6414";
  X.fillRect(lf + sc * 2, top + sc * 2, rt - lf - sc * 4, sc);
  X.fillRect(lf + sc * 2, bot - sc * 3, rt - lf - sc * 4, sc);
  [[lf, top], [rt - sc * 4, top], [lf, bot - sc * 4], [rt - sc * 4, bot - sc * 4]].forEach(([x, y]) => {
    X.fillStyle = "#ffd24a";
    X.fillRect(x, y, sc * 4, sc * 4);
    X.fillStyle = id.a;
    X.fillRect(x + sc, y + sc, sc * 2, sc * 2);
  });
  X.restore();
  // logo
  const lsc = Math.max(2, Math.round(L.h / 150)),
    ly = top + sc * 4;
  pxCrown(X, L.W / 2 - 3.5 * lsc, ly, lsc, "#ffd24a", id.a);
  cStamp(X, L, t, 0.3, "DRAG SUPERSTAR BRASIL", L.W / 2, ly + 5 * lsc + L.fs(32), "#ffd24a", L.fs(L.land ? 40 : 30));
  // fita com o tema
  if (t > 0.6) {
    const fs = L.fs(L.land ? 26 : 22),
      lab = id.n;
    X.font = fs + "px VT323, monospace";
    const tw = X.measureText(lab).width + 40,
      ry = ly + 5 * lsc + L.fs(40),
      rh = fs + 8,
      p = cOut(cCl((t - 0.6) / 0.3)),
      rw = Math.round(tw * p);
    X.fillStyle = pxMix(id.a, "#000000", 0.45);
    X.fillRect(L.W / 2 - rw / 2 - sc * 4, ry + sc * 2, sc * 4, rh);
    X.fillRect(L.W / 2 + rw / 2, ry + sc * 2, sc * 4, rh);
    X.fillStyle = id.a;
    X.fillRect(L.W / 2 - rw / 2, ry, rw, rh);
    X.fillStyle = pxMix(id.a, "#ffffff", 0.4);
    X.fillRect(L.W / 2 - rw / 2, ry, rw, sc);
    const rgb = pxRGB(id.a),
      lum = (rgb[0] * 0.3 + rgb[1] * 0.59 + rgb[2] * 0.11) / 255;
    if (p > 0.9) cTxt(X, lab, L.W / 2, ry + fs * 0.85, lum > 0.6 ? "#14031f" : "#ffffff", fs, "center");
  }
  // selo ESTREIA e temporada
  if (t > 1.0) {
    const s2 = Math.max(1, sc - 1),
      sn = pxUp(typeof snLbl == "function" ? snLbl() : "TEMPORADA");
    X.fillStyle = "#e8203a";
    X.fillRect(lf + sc * 6, top + sc * 6, pxTextW("ESTREIA", s2) + s2 * 6, 9 * s2);
    pxText(X, "ESTREIA", lf + sc * 6 + s2 * 3, top + sc * 6 + s2 * 2, "#ffffff", s2);
    pxText(X, sn, rt - sc * 6, top + sc * 6 + s2 * 2, "#ffd24a", s2, "right");
  }
  if (t > 1.4) cTxt(X, id.s, L.W / 2, bot - sc * 6, "#ffffff", L.fs(22), "center");
}
if (typeof shwShPromoCast == "function") {
  const pc0 = shwShPromoCast;
  shwShPromoCast = function (ids, id) {
    const sh = pc0.apply(this, arguments);
    sh.lab = "Capa da temporada";
    sh.d = Math.max(sh.d, 4.2);
    sh.ui = (X, t, L) => pxPoster(X, t, L, id);
    return sh;
  };
}
// ferramentas de pixel para outras telas (videoteca9.js)
Object.assign(PXB, { grade: pxVec, T: PXT, R: pxR, D: pxD, cv: pxCv, mix: pxMix, rgb: pxRGB, ramp: pxRp, F: pxF, pix: pxPix, VR: pxVR, ell: pxEll, ball: pxBall, poly: pxPoly, haze: pxHaze, bulbs: pxBulbs, text: pxText, textW: pxTextW, crown: pxCrown, up: pxUp });
window.pxBump = pxBump;

// fundos vetoriais antigos (palco, bancada, lip sync, closes) rasterizados na grade de pixels
["shwBgShow", "cBgStage", "cBgVoid"].forEach((nm) => {
  if (typeof window[nm] != "function") return;
  const f0 = window[nm];
  window[nm] = function (X, t, L) {
    const a = arguments;
    if (PXB.off || PXB.inVec || !L || !L.W) return f0.apply(this, a);
    try {
      pxVec(X, L, (g) => f0.apply(this, [g].concat([].slice.call(a, 1))));
    } catch (e) {
      return f0.apply(this, a);
    }
  };
});
})();
