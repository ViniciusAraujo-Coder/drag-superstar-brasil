// 4.0 · reformulação geral (ver DEVELOPMENT_LOG.md)
// ================= ARTE 4.0 · cabelo das queens =================
// A cabeça do sprite de corpo inteiro continua vindo de spr3() em modo "só cabeça"
// (silhueta da peruca, rosto e acessórios não mudam: a identidade de cada queen fica igual).
// Este módulo REPINTA o cabelo por cima dessa silhueta, nas três vistas, com:
//  · fios que nascem no alto da cabeça e acompanham a forma da peruca (leque no alto, quedas paralelas embaixo);
//  · luz de volume (de cima e da esquerda), sombra de oclusão junto ao rosto, à nuca e nas pontas;
//  · faixa de brilho em arco ("anel de luz") quebrada fio a fio;
//  · pontas afiladas e desencontradas no fim do cabelo longo (nada de bloco cortado reto);
//  · cachos em gomos com luz própria (afro, volumosa, cachos, mega volume, textura cacheada);
//  · nas costas: redemoinho no alto da cabeça, fios descendo da coroa e nuca à mostra nos penteados curtos.
// body.js chama head5() (via head4) e guarda o resultado em HEAD4 — uma pintura por queen e vista.

function head5(o, view, ok) {
  const base = spr3(o, view, 0, ok, 1);
  const W = 32,
    H = 56,
    N = W * H;
  const COL = base.COL.slice(),
    REG = Uint8Array.from(base.REG);
  try {
    if (o.civ || typeof cabelo28 != "function") hairPaint4(o, view, COL, REG, W, H); // 21.0: queens já vêm pintadas de cabelo28.js
  } catch (e) {
    console.error("cabelo 4.0", e);
    return base;
  }
  return { COL, REG, top: base.top };
}

function hairPaint4(o, view, COL, REG, W, H) {
  const N = W * H,
    I = (k) => {
      const n = OP[k][1].length;
      return (((o[k] | 0) % n) + n) % n;
    };
  const civ = !!o.civ,
    side = view == 1,
    back = view == 3;
  const ws = I("ws"),
    H27 = typeof HAIR27 == "number" ? HAIR27 : 99, // 19.3: as perucas novas têm desenho próprio; a textura crespa só vale nos cachos gigantes
    wt = ws == 10 || ws == 3 || ws == H27 + 3 ? 1 : ws >= H27 ? (I("wt") == 2 ? 2 : 0) : I("wt"),
    hc = OP.wc[1][I("wc")],
    sk = OP.k[1][I("k")];
  const curly = [2, 3, 10, 15].includes(ws) || wt == 1,
    braid = ws == 8,
    wavy = ws == 12,
    streak = wt == 2, // luzes
    blunt = ws == 9 || ws == 16; // Chanel e Cleópatra: corte reto de propósito
  // paleta: escuros puxam para o roxo (luz de boate), claros para o creme
  const lum = (() => {
    const v = hx4(hc);
    return (v[0] * 0.3 + v[1] * 0.59 + v[2] * 0.11) / 255;
  })();
  const HP = [
    mixc(hc, "#0a0210", 0.8),
    mixc(hc, "#1a0626", 0.55),
    mixc(hc, "#2a0b36", 0.3),
    hc,
    mixc(hc, lum < 0.25 ? "#b8a8e0" : "#fff6dc", lum < 0.25 ? 0.3 : 0.36),
    mixc(hc, "#ffffff", lum < 0.25 ? 0.55 : 0.7),
  ];
  const S = [mixc(sk, "#2a0818", 0.62), mixc(sk, "#5a1a30", 0.33), mixc(sk, "#8a3040", 0.16), sk, mixc(sk, "#fff4e8", 0.3)];
  const isH = (r) => r == 1 || r == 5 || r == 6;
  const at = (x, y) => (x < 0 || y < 0 || x >= W || y >= H ? 0 : REG[y * W + x]);
  const hairAt = (x, y) => isH(at(x, y));
  const hs = (a, b) => {
    let h = (Math.imul(a + 101, 2654435761) ^ Math.imul(b + 57, 40503) ^ Math.imul(ws + 9, 9176)) >>> 0;
    h = Math.imul(h ^ (h >>> 13), 1274126177) >>> 0;
    return ((h ^ (h >>> 16)) >>> 0) % 100;
  };

  // ---------- perfil: o cabelo que cai fica junto às costas ----------
  // (antes o volume de trás era espremido até a borda do quadro e virava uma placa de 12 px atrás da cabeça)
  if (side) {
    const XB = 19,
      big = curly || [2, 3, 10, 15, 5, H27].includes(ws),
      EH = big ? 8 : 5;
    const ext = (y) => {
      let m = -1;
      for (let x = W - 1; x > XB; x--)
        if (hairAt(x, y)) {
          m = x;
          break;
        }
      return m < 0 ? 0 : m - XB;
    };
    const y0 = 15,
      y1 = 23,
      E0 = ext(y0);
    for (let y = y0; y < H; y++) {
      const e = ext(y);
      if (!e) continue;
      let lim = y >= y1 ? EH : Math.round(E0 + ((EH - E0) * (y - y0)) / (y1 - y0));
      lim = Math.max(EH, Math.min(e, lim));
      if (e <= lim) continue;
      const rowC = [],
        rowR = [];
      for (let x = XB + 1; x < W; x++) {
        rowC.push(COL[y * W + x]);
        rowR.push(REG[y * W + x]);
      }
      for (let x = XB + 1; x < W; x++) {
        const p = y * W + x;
        if (isH(REG[p]) || REG[p] == 7) {
          COL[p] = null;
          REG[p] = 0;
        }
      }
      // (o elástico das maria-chiquinhas e enfeites presos à mecha vão junto com ela)
      for (let i = 0; i < lim; i++) {
        const si = Math.min(e - 1, Math.floor(((i + 0.5) * e) / lim)),
          p = y * W + XB + 1 + i;
        if ((isH(rowR[si]) || rowR[si] == 7) && (!REG[p] || isH(REG[p]))) {
          COL[p] = rowC[si];
          REG[p] = rowR[si];
        }
      }
    }
  }

  // ---------- costas: o cabelo assenta nos ombros e afunila para dentro ----------
  // (antes a massa descia reta e larga até cobrir os ombros: a queen virava um "ovo" de cabelo)
  if (back) {
    let a24 = 99,
      b24 = -1;
    for (let x = 0; x < W; x++)
      if (hairAt(x, 23)) {
        a24 = Math.min(a24, x);
        b24 = Math.max(b24, x);
      }
    if (b24 >= 0) {
      const hw0 = (b24 + 1 - a24) / 2,
        cx0 = (a24 + b24 + 1) / 2;
      for (let y = 24; y < H; y++) {
        const lim = Math.max(5.6, hw0 - (y - 23) * 0.42 - ((y - 23) * (y - 23)) / 60);
        for (let x = 0; x < W; x++) {
          const p = y * W + x;
          if (!isH(REG[p])) continue;
          if (Math.abs(x + 0.5 - cx0) > lim) {
            COL[p] = null;
            REG[p] = 0;
          }
        }
      }
      // barra arredondada: as pontas de fora terminam mais cedo que as do meio
      for (let x = 0; x < W; x++) {
        let b = -1;
        for (let y = H - 1; y >= 24; y--)
          if (hairAt(x, y)) {
            b = y;
            break;
          }
        if (b < 0) continue;
        const cut = Math.floor(Math.max(0, Math.abs(x + 0.5 - cx0) - 3.5) * 0.45);
        for (let y = b; y > b - cut && y > 23; y--) {
          COL[y * W + x] = null;
          REG[y * W + x] = 0;
        }
      }
    }
  }

  // ---------- geometria da peruca ----------
  let top = 99,
    bot = -1;
  for (let p = 0; p < N; p++)
    if (isH(REG[p])) {
      const y = (p / W) | 0;
      top = Math.min(top, y);
      bot = Math.max(bot, y);
    }
  if (top > 90) return;
  // extensão por linha, suavizada (os fios seguem a silhueta sem tremer)
  const rx0 = [],
    rx1 = [];
  for (let y = 0; y < H; y++) {
    rx0[y] = 99;
    rx1[y] = -1;
    for (let x = 0; x < W; x++)
      if (hairAt(x, y)) {
        rx0[y] = Math.min(rx0[y], x);
        rx1[y] = Math.max(rx1[y], x);
      }
  }
  const RC = [],
    RW = [];
  for (let y = 0; y < H; y++) {
    let a = 0,
      b = 0,
      n = 0;
    for (let k = -2; k <= 2; k++) {
      const yy = y + k;
      if (yy < 0 || yy >= H || rx1[yy] < 0) continue;
      a += rx0[yy];
      b += rx1[yy] + 1;
      n++;
    }
    if (!n) {
      RC[y] = 16;
      RW[y] = 8;
      continue;
    }
    a /= n;
    b /= n;
    RC[y] = (a + b) / 2;
    RW[y] = Math.max(2, (b - a) / 2);
  }
  // centro da cabeça (o rosto/crânio do sprite fica em torno de 16,17)
  const OX = side ? 17 : 16,
    OY = 17,
    RY = Math.max(5, OY - top);
  // distância à borda (transparente) e ao rosto/pele
  const DO = new Uint8Array(N).fill(9),
    DF = new Uint8Array(N).fill(9);
  {
    const qO = [],
      qF = [];
    for (let p = 0; p < N; p++) {
      if (!isH(REG[p])) continue;
      const x = p % W,
        y = (p / W) | 0;
      for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const r = at(x + a, y + b);
        if (r == 0 && DO[p] > 1) {
          DO[p] = 1;
          qO.push(p);
        }
        if ((r == 4 || r == 3) && DF[p] > 1) {
          DF[p] = 1;
          qF.push(p);
        }
      }
    }
    const grow = (D, q) => {
      for (let i = 0; i < q.length; i++) {
        const p = q[i],
          x = p % W,
          y = (p / W) | 0;
        if (D[p] >= 5) continue;
        for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const xx = x + a,
            yy = y + b;
          if (xx < 0 || yy < 0 || xx >= W || yy >= H) continue;
          const pp = yy * W + xx;
          if (!isH(REG[pp]) || D[pp] <= D[p] + 1) continue;
          D[pp] = D[p] + 1;
          q.push(pp);
        }
      }
    };
    grow(DO, qO);
    grow(DF, qF);
  }

  // ---------- luz ----------
  const LX = -0.5,
    LY = -0.62,
    LZ = 0.6; // de cima, da esquerda e um pouco de frente
  const shade = (x, y) => {
    const px = x + 0.5,
      py = y + 0.5;
    let nx = (px - RC[y]) / RW[y],
      ny;
    if (py < OY) {
      // cúpula: normal de esfera
      const dx = (px - OX) / Math.max(6, RW[y] + 1),
        dy = (py - OY) / RY;
      nx = Math.max(-1, Math.min(1, dx * 0.7 + nx * 0.3));
      ny = Math.max(-1, Math.min(1, dy));
    } else {
      // queda: cilindro vertical, levemente para fora embaixo
      nx = Math.max(-1, Math.min(1, nx));
      ny = 0.12 + Math.min(0.3, (py - OY) / 60);
    }
    if (side) nx *= py < OY ? 0.85 : 0.7;
    const nz = Math.sqrt(Math.max(0, 1 - nx * nx - ny * ny));
    return { b: nx * LX + ny * LY + nz * LZ, nx, ny };
  };

  // ---------- coordenada de fio ----------
  // frente/costas: posição relativa dentro da linha (leque no alto, quedas paralelas embaixo)
  // perfil: mechas penteadas para trás contornando o crânio, depois caindo
  const strand = (x, y) => {
    const px = x + 0.5,
      py = y + 0.5;
    if (side) {
      const r = Math.hypot(px - OX, py - OY);
      return py < OY ? { u: r / 2.6, v: Math.atan2(py - OY, px - OX) * r } : { u: Math.abs(px - OX) / 2.6, v: py - OY + RY };
    }
    const n = (px - RC[y]) / RW[y]; // -1..1
    const nS = Math.max(3, RW[y] / 1.35);
    let u = n * nS;
    if (wavy) u += Math.sin(py * 0.45 + n * 2) * 0.55;
    return { u, v: py };
  };

  // coque e space buns: a parte que sai do crânio no alto vira um nó enrolado (antes: só mais uma massa lisa)
  const KN = new Int8Array(N).fill(-1),
    KC = [];
  if (ws == 4 || ws == 17) {
    for (let p = 0; p < N; p++) {
      if (!isH(REG[p])) continue;
      const x = p % W,
        y = (p / W) | 0;
      if (y > 13 || ((x + 0.5 - OX) / 10) ** 2 + ((y + 0.5 - 18) / 11.2) ** 2 <= 1) continue;
      const c = ws == 17 && !side ? (x < 16 ? 0 : 1) : 0;
      KN[p] = c;
      KC[c] = KC[c] || [0, 0, 0];
      KC[c][0] += x + 0.5;
      KC[c][1] += y + 0.5;
      KC[c][2]++;
    }
    KC.forEach((c, i) => {
      if (!c || c[2] < 5) {
        for (let p = 0; p < N; p++) if (KN[p] == i) KN[p] = -1;
        KC[i] = null;
        return;
      }
      c[0] /= c[2];
      c[1] /= c[2];
      c.push(Math.max(2, Math.sqrt(c[2] / Math.PI)));
    });
  }
  const T = new Int8Array(N).fill(-1);
  const cutTip = [];
  const crownX = 16,
    crownY = top + (back ? 5 : 3);
  for (let p = 0; p < N; p++) {
    const r = REG[p];
    if (!isH(r)) continue;
    const x = p % W,
      y = (p / W) | 0,
      px = x + 0.5,
      py = y + 0.5;
    const { b } = shade(x, y);
    let k = b > (back ? 0.9 : 0.78) ? 4 : b > (back ? 0.5 : 0.42) ? 3 : b > 0.05 ? 2 : 1;
    // oclusão: junto ao rosto, à borda inferior e por trás do rosto (camada de trás de frente)
    if (DF[p] == 1) k = Math.min(k, 2);
    else if (DF[p] == 2 && k > 2) k--;
    if (r == 1 && !back && !side && py > OY - 2) k = Math.max(1, k - 1);
    const tipZone = !hairAt(x, y + 1) && py > OY + 4;
    if (tipZone) k = Math.max(1, k - 1);

    if (KN[p] >= 0 && KC[KN[p]]) {
      const [kx, ky, , kR] = KC[KN[p]],
        dx = px - kx,
        dy = py - ky,
        d = Math.hypot(dx, dy),
        an = Math.atan2(dy, dx),
        sd = (dx + dy) / kR;
      k = sd < -1 ? 5 : sd < -0.45 ? 4 : sd > 0.7 ? 2 : 3;
      if (((((an / 6.283) * kR * 1.6 + d * 0.8) % 2.2) + 2.2) % 2.2 < 0.6) k = Math.max(1, k - 1); // voltas do nó
      if ([[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => hairAt(x + a, y + b) && KN[(y + b) * W + x + a] < 0)) k = 1; // costura na base
    } else if (curly) {
      // gomos de cacho (~4 px) em grade hexagonal, cada um com meia-lua clara e sombra
      const SX = 3.6,
        SY = 3.2;
      let d1 = 99,
        d2 = 99,
        ddx = 0,
        ddy = 0,
        cid = 0;
      const j0 = Math.floor(py / SY);
      for (let jj = j0 - 1; jj <= j0 + 1; jj++) {
        const of2 = (jj & 1) * SX * 0.5,
          i0 = Math.floor((px - of2) / SX);
        for (let ii = i0 - 1; ii <= i0 + 1; ii++) {
          const cx = ii * SX + of2 + SX / 2 + ((hs(ii, jj) % 3) - 1) * 0.25,
            cy = jj * SY + SY / 2,
            d = Math.hypot(px - cx, py - cy);
          if (d < d1) {
            d2 = d1;
            d1 = d;
            ddx = px - cx;
            ddy = py - cy;
            cid = hs(ii + 7, jj + 3);
          } else if (d < d2) d2 = d;
        }
      }
      const sd = (ddx * 0.75 + ddy) / 1.6;
      if (d2 - d1 < 0.45) k = Math.max(1, k - 1); // vão entre cachos
      else if (sd < -0.75 && k >= 2) k = Math.min(5, k + 1 + (k >= 4 && cid % 3 == 0 ? 1 : 0));
      else if (sd > 0.9) k = Math.max(1, k - 1);
      // borda recortada em cacho: o pixel de canto entre dois gomos some
      if (DO[p] == 1 && d2 - d1 < 0.6 && py > top + 2 && hs(x, y) < 70) cutTip.push(p);
    } else if (braid && py > OY + 6 && r == 1) {
      // tranças: gomos alternados em diagonal
      const t = ((py + (px > 16 ? 1 : 0)) % 2.2 + 2.2) % 2.2;
      k = t < 0.6 ? Math.max(1, k - 1) : t > 1.2 && t < 1.8 ? Math.min(5, k + 1) : k;
    } else {
      const { u, v } = strand(x, y),
        li = Math.floor(u),
        f = u - li;
      // separação entre fios: linhas que começam e terminam (nunca faixas contínuas)
      const seg = Math.floor((v + ((li * 7) % 5)) / (side ? 5 : 6));
      if (f < 0.24 && hs(li, seg) < (wavy ? 40 : 60) && py > top + 1) k = Math.max(1, k - 1);
      // fio mais claro ocasional (sensação de fio solto / textura)
      else if (f > 0.45 && f < 0.75 && hs(li + 3, seg + 1) < (wavy ? 0 : 8) && k >= 2 && k < 4) k++;
      if (streak && ((li % 3) + 3) % 3 == 0 && f >= 0.24 && k >= 2 && k < 5) k++;
      if (wavy) {
        // cristas que serpenteiam de um lado a outro (ondas em S), finas: luz na crista, sombra curta no vale
        const w = Math.sin(py * 0.55 + Math.sin(u * 0.55) * 1.3);
        if (w > 0.82 && f >= 0.24 && k < 5) k++;
      }
      // anel de luz no alto da cabeça (quebrado fio a fio)
      if (!back || true) {
        const dr = Math.hypot((px - OX) / 1.05, py - OY) / RY;
        if (py < OY - 1 && dr > 0.6 && dr < 0.78 && px < OX + (side ? 3 : 4) && f >= 0.24 && hs(li, 99) < 85) k = Math.max(k, back ? 4 : 5);
      }
      // pontas: afiladas e desencontradas
      if (!blunt && tipZone && py > OY + 8 && (f < 0.3 || f > 0.8) && hs(li, 7) < 75) cutTip.push(p);
    }
    // costas: redemoinho na coroa (risquinho em espiral)
    if (back && !curly) {
      const dx = px - crownX,
        dy = py - crownY,
        d = Math.hypot(dx, dy);
      if (d < 2.2) {
        const a = Math.atan2(dy, dx);
        if ((((a / (Math.PI * 2)) * 2 + d * 0.45) % 1 + 1) % 1 < 0.3) k = Math.max(1, k - 1);
        else if (d < 1.2) k = Math.max(k, 3);
      }
    }
    T[p] = Math.max(1, Math.min(5, k));
  }
  // aplica tons
  for (let p = 0; p < N; p++) if (T[p] > 0) COL[p] = HP[T[p]];
  // pontas: só remove se continua havendo cabelo acima (nunca abre buraco)
  cutTip.forEach((p) => {
    const x = p % W,
      y = (p / W) | 0;
    if (!hairAt(x, y - 1)) return;
    const n = hairAt(x - 1, y) + hairAt(x + 1, y);
    if (n >= 2 && !curly) return; // só nas bordas de uma mecha
    COL[p] = null;
    REG[p] = 0;
  });

  // ---------- costas: nuca e orelhas nos penteados curtos ----------
  if (back) {
    let cb = -1;
    for (let y = H - 1; y >= 0 && cb < 0; y--) for (let x = 13; x <= 18; x++) if (hairAt(x, y)) cb = y;
    if (cb >= 0 && cb <= 28) {
      // linha do cabelo na nuca: recua 2 px no centro, em "V" suave
      for (let x = 12; x <= 19; x++) {
        const a = Math.abs(x + 0.5 - 16),
          lift = a < 2 ? 2 : a < 3.5 ? 1 : 0;
        for (let y = cb - lift + 1; y <= cb; y++) {
          if (!hairAt(x, y)) continue;
          COL[y * W + x] = a > 2.5 ? S[2] : S[3];
          REG[y * W + x] = 3;
        }
        const y0 = cb - lift;
        if (hairAt(x, y0)) COL[y0 * W + x] = HP[1];
      }
    }
  }
}

// limpa o que possa ter sido desenhado antes deste módulo carregar
{
  for (const k in SPC) delete SPC[k];
  for (const k in HEAD4) delete HEAD4[k];
}
