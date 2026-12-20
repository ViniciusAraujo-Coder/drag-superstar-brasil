// 5.0 · A VIDEOTECA (ver DEVELOPMENT_LOG.md)
// =====================================================================
// O menu principal é uma TV de tubo dos anos 2000. Ligar a TV abre a videoteca: cada temporada é uma
// fita com lombada, capa e elenco próprios. Focar uma fita sintoniza o cenário dela na TV inteira;
// escolher uma fita põe a programação no ar.
// Partes: 1 edições · 2 letreiros · 3 capas e lombadas · 4 sons · 5 o tubo (efeitos) · 6 prateleiras
//         7 menu e navegação · 8 encaixe no jogo (elenco, tema, Hall da Fama)
// Regras de jogo não mudam: cont, pick, start, del, hofV, allst, mmHome e cust são os de sempre.
// =====================================================================
(() => {
  const X8 = window.PXB8 || {},
    UP = (s) => X8.up(s),
    mod = (n, m) => ((n % m) + m) % m,
    cl = (v, a, b) => Math.max(a, Math.min(b, v)),
    ease = (p) => 1 - Math.pow(1 - cl(p, 0, 1), 3),
    esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

  // ================= 1. EDIÇÕES =================
  // mesma ordem de SHW_ID (show6.js), que guarda nome, cores, lema e figurino de cada tema.
  // f: letreiro · ln: linhas do título (número = tamanho relativo) · r: cores da letra · o: contorno
  // x: relevo · lay: composição da capa · t: título no alto · d: sinopse
  const ED = [
    { f: "Audiowide", ln: [["Galáxia", 1], ["de", 0.45], ["Lantejoula", 1]], r: ["#ffffff", "#c9b8ff", "#8a4dff", "#ff8af0"], o: "#12052e", x: "#4a1a9a", lay: "v5", d: "O elenco desembarca de uma nave de espelhos. Na gravidade zero, só a peruca fica no lugar." },
    { f: "Cinzel Decorative", w: 900, ln: [["Realeza", 1], ["de Ouro", 0.85]], r: ["#fff6c8", "#ffd24a", "#c47a12", "#ffe680"], o: "#2a0b05", x: "#7a3a08", lay: "close", d: "Um trono, dez pretendentes e nenhuma linha de sucessão. A corte está nervosa." },
    { f: "Bangers", ln: [["Heroínas", 1], ["do Brilho", 0.9]], r: ["#fff27a", "#ffd24a", "#ff9f1a"], o: "#14031f", x: "#e8203a", lay: "diag", t: 1, d: "Capa, bota e cílio de aço. A cidade dorme tranquila; a concorrência, não." },
    { f: "Limelight", ln: [["Hollywood", 1], ["em Preto e Branco", 0.5]], r: ["#ffffff", "#e0dcea", "#9c98a8"], o: "#000000", x: "#4a4855", lay: "close", bw: 1, d: "Preto, branco e veneno em todos os tons de cinza. Cada close pode ser o último." },
    { f: "Shrikhand", ln: [["Discoteca", 1], ["de", 0.45], ["Purpurina", 1]], r: ["#fff0a0", "#ffb02a", "#ff5a1a", "#ff2b8a"], o: "#2a0620", x: "#8a1250", lay: "trio", d: "O globo gira, a noite não acaba e alguém sempre pisa na cauda da outra." },
    { f: "Pirata One", ln: [["Anjos", 1], ["e", 0.5], ["Demônias", 1.05]], r: ["#ffffff", "#ffc4c4", "#ff3b3b", "#a00820"], o: "#0a0206", x: "#5a0414", lay: "duo", d: "Metade do elenco jura que é santa. A outra metade nem tenta." },
    { f: "Rye", ln: [["Circo", 1], ["de Luxo", 0.85]], r: ["#fff6c8", "#ffd24a", "#f08a1a"], o: "#3a0408", x: "#b01020", lay: "trio", t: 1, d: "Equilíbrio, feras e gargalhada. Aqui ninguém trabalha com rede de proteção." },
    { f: "Lobster", ln: [["Sereias", 1.05], ["do Abismo", 0.85]], r: ["#eafffb", "#7af5e8", "#1fb0b8", "#1a6ac8"], o: "#03121f", x: "#0a4a6a", lay: "close", d: "Dez vozes no fundo do mar e uma pérola só. Prenda o fôlego." },
    { f: "Bungee", ln: [["Neon", 1], ["80", 1.15]], r: ["#eaffff", "#4af0ff", "#4a6aff", "#ff2bd6"], o: "#0a0420", x: "#ff2bd6", lay: "diag", d: "Ombreira até o teto, laquê até o céu. O controle remoto chegou a esquentar." },
    { f: "Berkshire Swash", ln: [["Jardim", 1], ["Encantado", 1]], r: ["#fffbe0", "#d8ff9a", "#5ad07a"], o: "#06200f", x: "#1a6a3a", lay: "trio", d: "Toda rosa aqui tem nome, sobrenome e espinho." },
    { f: "Chango", ln: [["Carnaval", 1], ["de Ouro", 0.8]], r: ["#fff27a", "#ffb02a", "#ff4a8a", "#b02bff"], o: "#22042e", x: "#1a9a8a", lay: "v5", d: "Pluma, suor e paetê na avenida. Cinzas é problema de quarta-feira." },
    { f: "Abril Fatface", ln: [["Veludo", 1], ["e", 0.5], ["Veneno", 1]], r: ["#ffe3e8", "#ff7a94", "#c0143c"], o: "#0a0208", x: "#4a0418", lay: "close", d: "Um jantar elegante, dez taças e um batom que não sai. Nem com perdão." },
  ];
  // fitas que não são temas
  const SP = {
    rnd: { f: "Bungee", ln: [["Temporada", 0.95], ["Inédita", 1]], r: ["#ffffff", "#ffe680", "#ff4fd8"], o: "#0a0420", x: "#4a1a9a", a: "#ffffff", b: "#101018" },
    all: { f: "Bungee", ln: [["All", 1], ["Stars", 1]], r: ["#fff6c8", "#ffd24a", "#c47a12"], o: "#1a0a2e", x: "#7a3a08", bg: 1, a: "#ffd24a", b: "#1a0a2e" },
    mm: { f: "Limelight", ln: [["Modo", 0.6], ["Madame", 1]], r: ["#ffe3f6", "#ff7ad8", "#b01080"], o: "#12020c", x: "#5a0840", bg: 11, a: "#ff4fb8", b: "#14020e" },
    eu: { f: "Shrikhand", ln: [["Crie sua", 0.75], ["Queen", 1.1]], r: ["#ffffff", "#ffb3f1", "#ff2bd6"], o: "#1a0430", x: "#7a0f90", bg: 8, a: "#ff6fe0", b: "#14042a" },
    new: { f: "Bungee", ln: [["Fita", 1], ["virgem", 0.9]], r: ["#3a3340", "#14101a"], o: "#f4efe4", x: "#c9c0ae", a: "#f4efe4", b: "#d8d0c0" },
    bad: { f: "Bungee", ln: [["Sem", 1], ["sinal", 1]], r: ["#ffffff", "#8a8a98"], o: "#08080c", x: "#3a3a48", a: "#9a9aa8", b: "#101014" },
    logo: { f: "Shrikhand", ln: [["Drag", 1], ["Superstar", 1], ["Brasil", 0.6]], r: ["#fff6c8", "#ffd24a", "#ff5ad8", "#d010a8"], o: "#14031f", x: "#5a0a6a" },
  };
  // nome curto na lombada: precisa ser lido de longe
  ["Galáxia", "Realeza", "Heroínas", "Hollywood", "Discoteca", "Demônias", "Circo", "Sereias", "Neon 80", "Jardim", "Carnaval", "Veludo"].forEach((n, i) => (ED[i].sp = n));
  SP.rnd.sp = "Inédita";
  const thOf = (i) => ({ ...ED[i], a: SHW_ID[i].a, b: SHW_ID[i].b, bg: i }),
    themeOf = (s) => mod(s.thm != null ? s.thm : s.promo && s.promo.id != null ? s.promo.id : s.th != null ? s.th : s.sn || s.ss || 0, SHW_ID.length);

  // ================= 2. LETREIROS =================
  // a fonte é desenhada pequena e filtrada até sobrar só pixel cheio; cor, contorno e relevo são nossos
  const INK = {};
  let inkC = null;
  function ink(s, T, px, o) {
    o = o || {};
    const key = [s, T.f, px, o.flat || "", T.r.join(), VT.fonts].join("|");
    if (INK[key]) return INK[key];
    const c = inkC || (inkC = X8.cv(8, 8)),
      g = c.getContext("2d", { willReadFrequently: true }),
      font = `${T.w || 400} ${px}px "${T.f}", "Press Start 2P", monospace`;
    g.font = font;
    const W = Math.ceil(g.measureText(s).width) + px + 4,
      H = Math.ceil(px * 2);
    c.width = W;
    c.height = H;
    g.font = font;
    g.fillStyle = "#fff";
    g.fillText(s, px / 2, px * 1.4);
    const d = g.getImageData(0, 0, W, H).data,
      on = (x, y) => x >= 0 && y >= 0 && x < W && y < H && d[(y * W + x) * 4 + 3] > 105;
    let x0 = W,
      x1 = 0,
      y0 = H,
      y1 = 0;
    for (let y = 0; y < H; y++)
      for (let x = 0; x < W; x++)
        if (on(x, y)) {
          x0 = Math.min(x0, x);
          x1 = Math.max(x1, x);
          y0 = Math.min(y0, y);
          y1 = Math.max(y1, y);
        }
    if (x1 < x0) return X8.cv(1, 1);
    const ex = o.flat ? 0 : Math.max(1, Math.round(px / 14)),
      p = o.flat ? 0 : 1,
      r = X8.cv(x1 - x0 + 1 + p * 2 + ex, y1 - y0 + 1 + p * 2 + ex),
      q = r.getContext("2d"),
      each = (fn) => {
        for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (on(x, y)) fn(x - x0 + p, y - y0 + p);
      };
    if (!o.flat) {
      q.fillStyle = T.o;
      each((x, y) => q.fillRect(x - 1, y - 1, 3 + ex, 3 + ex));
      q.fillStyle = T.x;
      each((x, y) => {
        for (let k = ex; k > 0; k--) q.fillRect(x + k, y + k, 1, 1);
      });
    }
    const h = y1 - y0 + 1;
    each((x, y) => {
      q.fillStyle = o.flat || (!on(x + x0 - p, y + y0 - p - 1) ? "#ffffff" : X8.ramp(T.r, (y - p) / h, x, y));
      q.fillRect(x, y, 1, 1);
    });
    return (INK[key] = r);
  }
  function fit(s, T, w, h, o) {
    let px = Math.max(7, Math.round(h * 1.35)),
      c = ink(s, T, px, o);
    // cada tentativa custa uma leitura de pixels: vai direto ao tamanho estimado e só depois ajusta de 1 em 1
    const k = Math.min(w / c.width, h / c.height);
    if (k < 1) c = ink(s, T, (px = Math.max(7, Math.min(px - 1, Math.ceil(px * k)))), o);
    while (px > 7 && (c.width > w || c.height > h)) c = ink(s, T, (px -= 1), o);
    return c;
  }
  // conectivos ("de", "e") saem na fonte de pixel da casa: o letreiro vira borrão em tamanho pequeno
  function small(s, T, w) {
    const t = UP(s),
      z = X8.textW(t, 2) + 4 <= w ? 2 : 1,
      c = X8.cv(X8.textW(t, z) + 4, 5 * z + 4),
      g = c.getContext("2d");
    for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) X8.text(g, t, x, y, T.o, z);
    X8.text(g, t, 1, 1, T.r[0], z);
    return c;
  }
  // título inteiro: linhas empilhadas; w e h são o espaço em pixels do desenho
  function logo(T, w, h) {
    const tot = T.ln.reduce((a, l) => a + l[1], 0),
      L = T.ln.map(([s, k]) => (k < 0.6 ? small(s, T, w) : fit(s, T, w * Math.min(1, k + 0.1), Math.max(8, (h / tot) * k * 1.04)))),
      H = L.reduce((a, c) => a + c.height - 1, 1),
      W = Math.max(...L.map((c) => c.width)),
      r = X8.cv(W, H),
      g = r.getContext("2d");
    let y = 0;
    L.forEach((c) => {
      g.drawImage(c, Math.round((W - c.width) / 2), y);
      y += c.height - 1;
    });
    return r;
  }

  // ================= 3. CAPAS E LOMBADAS =================
  // a capa tem 156×220 pixels; os sprites usam a mesma grade
  const CW = 156,
    CH = 220,
    SW = 22;
  const geo = (w, h, hz) => ({ ps: 1, x0: 0, y0: 0, w, h, hz, X: (v) => Math.round(v), Y: (v) => Math.round(v), land: w > h, L: { W: w, H: h, h, b: h, land: w > h, yF: hz } });
  // cenário parado de um tema, guardado por tamanho
  const BG = {};
  function scene(i, w, h, hz) {
    const k = i + "|" + w + "|" + h;
    if (BG[k]) return BG[k];
    const ks = Object.keys(BG);
    if (ks.length > 16) delete BG[ks[0]];
    const c = X8.cv(w, h),
      id = SHW_ID[i],
      o = geo(w, h, hz);
    X8.T[id.fx].st(c.getContext("2d", { willReadFrequently: true }), o, id);
    return (BG[k] = { c, o, id, an: X8.T[id.fx].an });
  }
  const TINT = new WeakMap();
  function tint(c, col) {
    let m = TINT.get(c);
    if (!m) TINT.set(c, (m = {}));
    if (m[col]) return m[col];
    const r = X8.cv(c.width, c.height),
      g = r.getContext("2d");
    g.drawImage(c, 0, 0);
    g.globalCompositeOperation = "source-in";
    g.fillStyle = col;
    g.fillRect(0, 0, c.width, c.height);
    return (m[col] = r);
  }
  // queen recortada com uma linha de luz em volta, como nas fotos promocionais da época
  // perucas volumosas encostam na borda do quadro de 32×64; em tamanho de capa isso vira um corte reto,
  // então a silhueta é arredondada ali (em gomos) e ganha contorno novo
  const RND = new WeakMap();
  function round(c) {
    if (RND.has(c)) return RND.get(c);
    const r = X8.cv(32, 64),
      g = r.getContext("2d", { willReadFrequently: true });
    g.drawImage(c, 0, 0);
    const im = g.getImageData(0, 0, 32, 64),
      d = im.data,
      on = (x, y) => x >= 0 && y >= 0 && x < 32 && y < 64 && d[(y * 32 + x) * 4 + 3] > 0,
      cutp = [];
    // cada borda: p(k, i) devolve o ponto a k passos da borda, na posição i
    [[46, (k, i) => [k, i]], [46, (k, i) => [31 - k, i]], [32, (k, i) => [i, k]]].forEach(([n, p], e) => {
      for (let i = 0; i < n; i++) {
        if (!on(...p(0, i))) continue;
        let j = i;
        while (j < n && on(...p(0, j))) j++;
        const L = j - i;
        if (L > 3)
          for (let k = i; k < j; k++) {
            const u = Math.sin(((k - i + 0.5) / L) * Math.PI),
              m = Math.round(Math.min(5, L / 3) * Math.pow(1 - u, 1.4)) + (Math.floor((k - i) / 2) % 2 ? 1 : 0);
            for (let q = 0; q < m; q++) cutp.push(p(q, k));
          }
        i = j;
      }
    });
    cutp.forEach(([x, y]) => (d[(y * 32 + x) * 4 + 3] = 0));
    cutp.forEach(([x, y]) =>
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([a, b]) => {
        if (!on(x + a, y + b)) return;
        const o = ((y + b) * 32 + x + a) * 4;
        if (d[o + 3] == 254) return;
        for (let k = 0; k < 3; k++) d[o + k] = Math.round(d[o + k] * 0.45);
        d[o + 3] = 254;
      }),
    );
    g.putImageData(im, 0, 0);
    RND.set(c, r);
    return r;
  }
  const GRY = new WeakMap();
  function gray(c) {
    if (GRY.has(c)) return GRY.get(c);
    const r = X8.cv(c.width, c.height),
      g = r.getContext("2d");
    g.drawImage(c, 0, 0);
    const im = g.getImageData(0, 0, c.width, c.height),
      d = im.data;
    for (let i = 0; i < d.length; i += 4) d[i] = d[i + 1] = d[i + 2] = Math.round(d[i] * 0.34 + d[i + 1] * 0.54 + d[i + 2] * 0.12);
    g.putImageData(im, 0, 0);
    GRY.set(c, r);
    return r;
  }
  // silhueta sem furos: na cabeça e nos vãos estreitos, preenche de um lado ao outro
  const SLD = new WeakMap();
  function solid(c) {
    if (SLD.has(c)) return SLD.get(c);
    const r = X8.cv(32, 64),
      g = r.getContext("2d", { willReadFrequently: true });
    g.drawImage(c, 0, 0);
    const d = g.getImageData(0, 0, 32, 64).data;
    for (let y = 0; y < 64; y++) {
      let l = -1;
      for (let x = 0; x < 32; x++) {
        if (!d[(y * 32 + x) * 4 + 3]) continue;
        if (l >= 0 && x - l > 1 && (y < 30 || x - l < 4)) g.fillRect(l + 1, y, x - l - 1, 1);
        l = x;
        g.fillRect(x, y, 1, 1);
      }
    }
    SLD.set(c, r);
    return r;
  }
  function cut(g, q, fr, x, foot, s, o2, rim, sil, bw) {
    let c = round(sprC(q, 0, fr, o2 || null));
    if (bw) c = gray(c);
    if (sil) c = solid(c);
    const w = 32 * s,
      h = 64 * s,
      dx = Math.round(x - w / 2),
      dy = Math.round(foot - h);
    g.imageSmoothingEnabled = false;
    if (rim) {
      const t = tint(c, rim);
      [[-1, 0], [1, 0], [0, -1]].forEach(([a, b]) => g.drawImage(t, 0, 0, 32, 64, dx + a, dy + b, w, h));
    }
    g.drawImage(sil ? tint(c, sil) : c, 0, 0, 32, 64, dx, dy, w, h);
  }
  const POSE = [30, 32, 33, 34, 31];
  function people(g, T, it) {
    const C = it.cast || [];
    if (!C.length) return;
    const h = it.hero || 0,
      ord = [h].concat(C.map((_, i) => i).filter((i) => i != h)),
      look = (k) => (it.own ? null : shwPromoO(SHW_ID[T.bg], ord[k], T.lay == "duo" ? k : ord[k])),
      put = (k, x, foot, s) => C[ord[k]] && cut(g, C[ord[k]], POSE[(ord[k] + k) % 5], x, foot, s, look(k), k ? T.a : "#ffffff", it.sil, T.bw),
      y = T.t ? 12 : 0;
    if (T.lay == "close") {
      put(1, 32, 172, 2);
      put(2, 124, 172, 2);
      put(0, 78, 216, 3);
    } else if (T.lay == "duo") {
      put(1, 114, 222, 3);
      put(0, 44, 216, 3);
    } else if (T.lay == "diag") {
      put(3, 74, 100 + y * 4, 1);
      put(2, 20, 112 + y * 4, 1);
      put(1, 36, 160 + y * 3, 2);
      put(0, 106, y ? 204 : 218, y ? 2 : 3);
    } else if (T.lay == "v5") {
      put(3, 16, 108, 1);
      put(4, 140, 108, 1);
      put(1, 36, 164, 2);
      put(2, 120, 164, 2);
      put(0, 78, 180, 2);
    } else {
      put(1, 34, y ? 190 : 162, 2);
      put(2, 122, y ? 190 : 162, 2);
      put(0, 78, y ? 206 : 178, 2);
    }
  }
  function seal(g, x, y, r, col, txt, tc) {
    const p = [];
    for (let k = 0; k < 28; k++) {
      const a = (k / 28) * Math.PI * 2,
        q = k % 2 ? r : r - 3;
      p.push([x + Math.cos(a) * q, y + Math.sin(a) * q]);
    }
    X8.poly(g, "#0a0414", p.map(([a, b]) => [a + 1, b + 2]));
    X8.poly(g, col, p);
    const L = txt.split("|");
    L.forEach((t, k) => X8.text(g, UP(t), x + 1, y - L.length * 3.5 + k * 7 + 1, tc || "#ffffff", 1, "center"));
  }
  function grain(g, w, h, a, lo, hi) {
    for (let y = 0; y < h; y += 2)
      for (let x = 0; x < w; x += 2)
        if (Math.random() < a) {
          const v = Math.round(lo + Math.random() * (hi - lo));
          g.fillStyle = `rgb(${v},${v},${v + 6})`;
          g.fillRect(x, y, 2, 2);
        }
  }
  const BARS = ["#c8c8c8", "#c8c800", "#00c8c8", "#00c800", "#c800c8", "#c80000", "#0000c8"];
  function cover(it) {
    const T = it.T,
      c = X8.cv(CW, CH),
      g = c.getContext("2d", { willReadFrequently: true });
    if (it.k == "new") {
      // fita virgem: etiqueta de papel com listras e linhas para escrever
      X8.F(g, "#f4efe4", 0, 0, CW, CH);
      ["#e8203a", "#ff9f1a", "#ffd24a", "#2fb47a", "#2a7ad8"].forEach((x, k) => X8.F(g, x, 0, 14 + k * 5, CW, 5));
      for (let y = 150; y < 200; y += 12) X8.F(g, "#b9ae98", 12, y, CW - 24, 1);
      X8.text(g, "GRAVAR AQUI", 12, 138, "#6a6052", 1);
      X8.text(g, "E 240", CW - 12, 205, "#6a6052", 2, "right");
      const t = logo(T, 128, 64);
      g.drawImage(t, Math.round((CW - t.width) / 2), 58);
      return c;
    }
    if (it.k == "bad") {
      X8.F(g, "#101014", 0, 0, CW, CH);
      grain(g, CW, CH, 0.9, 10, 150);
    } else if (it.k == "rnd") {
      BARS.forEach((b, k) => X8.F(g, b, Math.floor((k * CW) / 7), 0, 23, CH));
      X8.poly(g, "#0a0420", [[0, 58], [CW, 30], [CW, 158], [0, 186]]);
      const q = ink("?", T, 92);
      g.drawImage(q, Math.round((CW - q.width) / 2), 46);
    } else {
      const s = scene(T.bg, CW, CH, 150);
      g.drawImage(s.c, 0, 0);
      try {
        s.an && s.an(g, s.o, s.id, 2.3, CW / 2);
      } catch (e) {}
      g.globalAlpha = 1;
      if (T.lay == "duo") X8.poly(g, "#8a0a1c", [[86, 0], [CW, 0], [CW, CH], [70, CH]]);
      // clarão atrás da estrela da capa
      X8.haze(g, X8.mix(T.a, "#ffffff", 0.35), T.lay == "diag" ? 104 : CW / 2, 84, 70, 74, 0.5);
      if (it.k == "mm") {
        // trono vazio: aqui quem julga é você
        X8.F(g, "#3a0424", 42, 58, 72, 108);
        X8.F(g, "#ffd24a", 38, 52, 6, 122);
        X8.F(g, "#ffd24a", 112, 52, 6, 122);
        X8.F(g, "#c0146a", 48, 64, 60, 62);
        for (let y = 70; y < 124; y += 12) for (let x = 54 + (((y - 70) / 12) % 2) * 6; x < 106; x += 12) X8.F(g, "#ffd24a", x, y, 2, 2);
        X8.F(g, "#e0308a", 40, 128, 76, 14);
        X8.F(g, "#7a0c44", 40, 142, 76, 24);
        X8.F(g, "#ffd24a", 30, 112, 12, 5);
        X8.F(g, "#ffd24a", 114, 112, 12, 5);
        X8.crown(g, 57, 22, 6, "#ffd24a", "#ff4fb8");
      } else people(g, T, it);
    }
    // sombra para o título
    const y0 = T.t ? 0 : 132;
    X8.pix(g, 0, y0, CW, 88, (x, y) => (X8.D(x, y, T.t ? (1 - y / 88) * 0.95 : Math.min(1, ((y - y0) / 50) * 0.85)) ? T.o : null));
    // faixa do programa
    X8.F(g, "#0b0214", 0, 0, CW, 13);
    X8.F(g, T.a, 0, 13, CW, 1);
    X8.crown(g, 6, 4, 1, "#ffd24a", T.a);
    X8.text(g, "DRAG SUPERSTAR BRASIL", 17, 4, "#ffffff", 1);
    X8.text(g, "VHS", CW - 6, 4, T.a, 1, "right");
    const t = logo(T, 146, T.ln.length > 2 ? 66 : 56);
    g.drawImage(t, Math.round((CW - t.width) / 2), T.t ? 18 : 205 - t.height);
    // pé da capa
    X8.F(g, T.a, 0, CH - 12, CW, 12);
    const rgb = X8.rgb(T.a),
      dk = rgb[0] * 0.3 + rgb[1] * 0.59 + rgb[2] * 0.11 > 120 ? "#14031f" : "#ffffff";
    X8.text(g, UP(it.no), 6, CH - 8, dk, 1);
    X8.text(g, UP(it.foot || "COLECIONADORA"), CW - 6, CH - 8, dk, 1, "right");
    if (it.seal) seal(g, T.lay == "diag" && !T.t ? 18 : 138, T.t ? 186 : 34, 18, it.sealC || "#e8203a", it.seal, it.sealT);
    if (it.old) {
      // reprise: papel desbotado de sol
      g.globalAlpha = 0.16;
      X8.F(g, "#ffb070", 0, 0, CW, CH);
    }
    // plástico do estojo
    g.globalAlpha = 0.1;
    X8.poly(g, "#ffffff", [[96, 0], [126, 0], [40, CH], [10, CH]]);
    X8.poly(g, "#ffffff", [[134, 0], [140, 0], [54, CH], [48, CH]]);
    g.globalAlpha = 0.35;
    X8.F(g, "#ffffff", 0, 0, 1, CH);
    X8.F(g, "#000000", CW - 2, 0, 2, CH);
    g.globalAlpha = 1;
    return c;
  }
  function spine(it) {
    const T = it.T,
      c = X8.cv(SW, CH),
      g = c.getContext("2d"),
      paper = it.k == "new",
      base = paper ? "#f4efe4" : T.b,
      lit = X8.mix(base, T.a, paper ? 0 : 0.3);
    X8.pix(g, 0, 0, SW, CH, (x, y) => (X8.D(x, y, Math.max(0, 1 - Math.abs(x - 8) / 9) * 0.8) ? lit : base));
    X8.F(g, T.a, 0, 24, SW, 2);
    X8.F(g, T.a, 0, CH - 30, SW, 2);
    if (paper) ["#e8203a", "#ff9f1a", "#ffd24a", "#2fb47a"].forEach((x, k) => X8.F(g, x, 0, 4 + k * 4, SW, 4));
    else {
      X8.F(g, "#0b0214", 0, 0, SW, 24);
      X8.crown(g, 7, 9, 1, "#ffd24a", T.a);
    }
    const t = fit(T.sp || T.ln.map((l) => l[0]).join(" "), T, 154, 18);
    g.save();
    g.translate(SW, 0);
    g.rotate(Math.PI / 2);
    g.imageSmoothingEnabled = false;
    g.drawImage(t, Math.round(108 - t.width / 2), Math.round((SW - t.height) / 2));
    g.restore();
    X8.F(g, paper ? "#f4efe4" : "#0b0214", 0, CH - 28, SW, 28);
    X8.text(g, it.sn || "DSB", SW / 2, CH - 22, paper ? "#14031f" : "#ffffff", (it.sn || "").length > 2 || !it.sn ? 1 : 2, "center");
    X8.text(g, it.st || "VHS", SW / 2, CH - 8, paper ? "#6a6052" : T.a, 1, "center");
    g.globalAlpha = 0.28;
    X8.F(g, "#ffffff", 1, 0, 1, CH);
    X8.F(g, "#000000", SW - 2, 0, 2, CH);
    g.globalAlpha = 1;
    return c;
  }

  // ================= 4. SONS =================
  Object.assign(SFX, {
    // interruptor, transformador e o apito agudo do tubo
    tvon: (t) => {
      sNoise(t, 0.03, "lowpass", 900, 0.22);
      sOsc(t, 70, 0.18, "square", 0.07, 45, 400);
      sOsc(t + 0.05, 58, 0.9, "sawtooth", 0.05, 52, 260, 0.1);
      sOsc(t + 0.12, 5200, 0.5, "sine", 0.008, 7800);
      sNoise(t + 0.3, 0.75, "bandpass", 2600, 0.06, 0.4, 3800, 0.05);
    },
    tvoff: (t) => {
      sNoise(t, 0.03, "lowpass", 900, 0.2);
      sOsc(t + 0.02, 2400, 0.28, "sine", 0.04, 70);
      sNoise(t + 0.02, 0.2, "bandpass", 3000, 0.05, 0.5, 400);
    },
    zap: (t) => sNoise(t, 0.16, "bandpass", 3200, 0.055, 0.4, 1800, 0.006),
    // fita entrando no aparelho e rebobinando
    tape: (t) => {
      sNoise(t, 0.05, "lowpass", 700, 0.2);
      sOsc(t + 0.14, 120, 0.06, "square", 0.06, 70, 500);
      sNoise(t + 0.16, 0.05, "bandpass", 1500, 0.12, 2);
      sOsc(t + 0.26, 240, 0.42, "sawtooth", 0.018, 980, 1800, 0.05);
    },
    shelf: (t) => {
      sOsc(t, 440, 0.05, "square", 0.025, 660, 3000);
      sOsc(t + 0.06, 660, 0.07, "square", 0.025, 880, 3000);
    },
  });
  const MOT = [[0, 7, 12, 19], [0, 4, 7, 12], [0, 5, 7, 12], [0, 3, 7, 10], [0, 4, 9, 12], [0, 6, 7, 13], [0, 4, 2, 7], [0, 2, 7, 14], [0, 3, 5, 12], [0, 4, 7, 11], [0, 4, 7, 16], [0, 3, 8, 11]];
  const synth = (fn) => {
    if (MUTE) return;
    const c = mCtx();
    if (!c || !AU.sfx) return;
    try {
      fn(c.currentTime + 0.01);
    } catch (e) {}
  };
  // bipe de menu de DVD: cada fita tem a sua nota
  const blip = (n) =>
    synth((t) => {
      const f = 392 * Math.pow(2, [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24, 26, 28][mod(n, 13)] / 12);
      sOsc(t, f, 0.09, "triangle", 0.05, 0, 3200);
      sOsc(t + 0.03, f * 2, 0.12, "sine", 0.016);
      sNoise(t, 0.02, "lowpass", 1200, 0.05);
    });
  // prefixo musical da temporada: quatro notas próprias e o ataque final de abertura de programa
  const jingle = (i) =>
    synth((t) => {
      const b = 261.6 * Math.pow(2, mod(i * 5, 7) / 12),
        M = MOT[mod(i, 12)];
      M.forEach((n, k) => {
        sOsc(t + k * 0.13, b * Math.pow(2, n / 12), 0.2, "square", 0.04, 0, 2800);
        sOsc(t + k * 0.13, (b / 2) * Math.pow(2, n / 12), 0.2, "triangle", 0.05);
      });
      [0, M[1] == 3 ? 3 : 4, 7, 12].forEach((n) => sOsc(t + 0.6, b * Math.pow(2, n / 12), 0.95, "sawtooth", 0.026, 0, 2400, 0.02));
      sNoise(t + 0.58, 0.8, "highpass", 6500, 0.035);
    });

  // ================= 5. O TUBO =================
  // uma tela por cima de tudo: liga, desliga, chuvisco, vinheta. Uma cena por vez.
  const FX = { on: 0, c: null, t0: 0, sh: null, q: [] };
  function fxCv() {
    if (!FX.c) {
      FX.c = document.createElement("canvas");
      FX.c.id = "vtfx";
      FX.c.hidden = true;
      FX.c.addEventListener("click", () => fxSkip());
      $("#game").appendChild(FX.c);
    }
    const h = innerWidth < innerHeight ? 320 : 200,
      w = Math.round((h * innerWidth) / Math.max(1, innerHeight));
    if (FX.c.width != w || FX.c.height != h) {
      FX.c.width = w;
      FX.c.height = h;
    }
    return FX.c;
  }
  // sh: { d: duração, skip, draw(g, t, w, h), at: [[t, fn]…] }
  function fx(sh) {
    if (FX.on) fxEnd();
    const c = fxCv();
    FX.on = 1;
    FX.sh = sh;
    FX.t0 = performance.now();
    FX.q = (sh.at || []).slice();
    c.hidden = false;
    const tick = () => {
      if (FX.sh != sh) return;
      const t = (performance.now() - FX.t0) / 1000;
      while (FX.q.length && FX.q[0][0] <= t) FX.q.shift()[1]();
      if (FX.sh != sh) return;
      if (t >= sh.d) return fxEnd();
      const g = c.getContext("2d");
      g.setTransform(1, 0, 0, 1, 0, 0);
      g.globalAlpha = 1;
      g.imageSmoothingEnabled = false;
      try {
        sh.draw(g, t, c.width, c.height);
      } catch (e) {
        console.error("[videoteca]", e);
        return fxEnd();
      }
      requestAnimationFrame(tick);
    };
    tick();
  }
  // terminar ou pular executa o que ainda faltava (ex.: abrir a tela seguinte)
  function fxEnd() {
    const q = FX.q;
    FX.on = 0;
    FX.sh = null;
    FX.q = [];
    if (FX.c) FX.c.hidden = true;
    q.forEach((x) => x[1]());
  }
  function fxSkip() {
    if (FX.on && FX.sh && FX.sh.skip) fxEnd();
  }
  let NB = [];
  // chuvisco com uma faixa de interferência; k = quanto da imagem ele cobre
  function snow(g, w, h, t, k) {
    if (!NB.length || NB[0].width != w || NB[0].height != h) {
      NB = [0, 1, 2, 3].map(() => {
        const c = X8.cv(w, h),
          q = c.getContext("2d"),
          im = q.createImageData(w, h);
        for (let i = 0; i < w * h; i++) {
          const v = Math.random() * 235;
          im.data[i * 4] = v * 0.96;
          im.data[i * 4 + 1] = v * 0.94;
          im.data[i * 4 + 2] = v;
          im.data[i * 4 + 3] = 255;
        }
        q.putImageData(im, 0, 0);
        return c;
      });
    }
    k = k == null ? 1 : cl(k, 0, 1);
    g.globalAlpha = k;
    g.drawImage(NB[CFG.fx ? Math.floor(t * 24) % 4 : 0], 0, 0);
    g.globalAlpha = k * 0.6;
    g.fillStyle = "#000";
    g.fillRect(0, mod(t * 130, h + 40) - 40, w, 26);
    g.globalAlpha = 1;
  }
  // a imagem treme na horizontal, linha a linha, e assenta quando o sinal firma
  function wob(g, src, t, amp, w, h) {
    for (let y = 0; y < h; y += 2) {
      const dx = Math.round(Math.sin(y * 0.09 + t * 21) * amp + (Math.random() < amp / 60 ? (Math.random() - 0.5) * amp * 5 : 0));
      g.drawImage(src, 0, y, w, 2, dx, y, w, 2);
    }
  }
  const lines = (g, w, h) => {
    g.globalAlpha = 0.16;
    g.fillStyle = "#000";
    for (let y = 0; y < h; y += 2) g.fillRect(0, y, w, 1);
    g.globalAlpha = 1;
  };
  const white = (g, w, h, a) => {
    if (a <= 0) return;
    g.globalAlpha = Math.min(1, a);
    X8.F(g, "#ffffff", 0, 0, w, h);
    g.globalAlpha = 1;
  };
  function rays(g, w, h, t, a, b) {
    X8.F(g, b, 0, 0, w, h);
    const R0 = Math.hypot(w, h),
      cy = h * 0.46;
    for (let k = 0; k < 12; k++) {
      const p = (k / 12) * Math.PI * 2 + t * 0.12;
      X8.poly(g, a, [[w / 2, cy], [w / 2 + Math.cos(p) * R0, cy + Math.sin(p) * R0], [w / 2 + Math.cos(p + 0.26) * R0, cy + Math.sin(p + 0.26) * R0]]);
    }
  }
  // camada feita uma vez só (degradês pontilhados leem pixel a pixel)
  function once(w, h, fn) {
    const c = X8.cv(w, h);
    fn(c.getContext("2d", { willReadFrequently: true }));
    return c;
  }
  function glints(g, w, h, t, n, col) {
    for (let k = 0; k < n; k++) {
      const p = mod(t * 0.8 + X8.R(k) * 3, 1.4);
      if (p > 0.5) continue;
      const x = X8.R(k + 20) * w,
        y = X8.R(k + 50) * h,
        s = p < 0.12 || p > 0.38 ? 1 : p < 0.2 || p > 0.3 ? 2 : 4;
      X8.F(g, col, x - s, y, s * 2 + 1, 1);
      X8.F(g, col, x, y - s, 1, s * 2 + 1);
    }
  }
  // troca de canal: cobre a troca de tela com um sopro de chuvisco
  function zap(fn, quiet) {
    if (!quiet) sfx("zap");
    if (!CFG.motion || !CFG.fx) return fn && fn();
    fx({
      d: 0.3,
      skip: 1,
      at: [[0.07, () => fn && fn()]],
      draw(g, t, w, h) {
        g.clearRect(0, 0, w, h);
        snow(g, w, h, t, t < 0.1 ? 1 : 1 - (t - 0.1) / 0.2);
      },
    });
  }
  // ligar: ponto de luz, linha, chuvisco, barras de cor, marca do programa
  function power() {
    if (FX.on || VT.pow) return;
    VT.pow = 1;
    mStop();
    sfx("tvon");
    const go = () => {
      if (MUS && !MUTE && GMODE == "title") mPlay("menu");
    };
    if (!CFG.motion) {
      VT.menu();
      return go();
    }
    let lg = null,
      glow = null,
      buf = null;
    fx({
      d: 4.3,
      skip: 1,
      full: 3900,
      at: [
        [0.5, () => VT.menu(1)],
        [1.75, () => FX.on && jingle(1)],
        [4.0, () => FX.on && sfx("zap")],
        [4.1, go],
      ],
      draw(g, t, w, h) {
        const cy = h / 2;
        X8.F(g, "#000000", 0, 0, w, h);
        if (!buf || buf.width != w || buf.height != h) ((buf = X8.cv(w, h)), (lg = glow = null));
        const q = buf.getContext("2d");
        q.imageSmoothingEnabled = false;
        if (t < 0.5) {
          const a = ease(t / 0.22),
            b = ease((t - 0.24) / 0.26);
          X8.F(g, "#8ac8ff", w / 2 - (a * w) / 2, cy - 1 - (b * h) / 2, a * w, 3 + b * h);
          X8.F(g, "#ffffff", w / 2 - (a * w) / 2 + 2, cy - (b * h) / 2, a * w - 4, 1 + b * h);
        } else if (t < 1.15) {
          snow(g, w, h, t);
          white(g, w, h, 1 - (t - 0.5) / 0.12);
          X8.F(g, "#000000", w / 2 - 42, cy - 9, 84, 18);
          X8.text(g, "SEM SINAL", w / 2, cy - 5, "#ffffff", 2, "center");
        } else if (t < 1.7) {
          BARS.forEach((b, k) => X8.F(q, b, Math.floor((k * w) / 7), 0, Math.ceil(w / 7) + 1, h * 0.72));
          ["#0000c8", "#131313", "#c800c8", "#131313", "#00c8c8", "#131313", "#c8c8c8"].forEach((b, k) => X8.F(q, b, Math.floor((k * w) / 7), h * 0.72, Math.ceil(w / 7) + 1, h * 0.09));
          X8.F(q, "#101018", 0, h * 0.8, w, h * 0.2 + 1);
          X8.text(q, "SINTONIZANDO", w / 2, Math.round(h * 0.87), "#ffffff", 2, "center");
          wob(g, buf, t, 14 * (1 - (t - 1.15) / 0.55) + 1, w, h);
        } else if (t < 4.0) {
          const u = t - 1.7;
          if (!lg) lg = logo(SP.logo, w * 0.8, h * 0.6);
          rays(q, w, h, u, "#7a1290", "#3a0658");
          q.drawImage(glow || (glow = once(w, h, (z) => X8.haze(z, "#ff6fe0", w / 2, h * 0.46, w * 0.42, h * 0.5, 0.55))), 0, 0);
          glints(q, w, h, u, 22, "#fff6c8");
          // a marca chega grande e assenta no lugar
          const z = u < 0.3 ? 3 - Math.floor((u / 0.3) * 2.99) : 1;
          q.drawImage(lg, Math.round(w / 2 - (lg.width * z) / 2), Math.round(h * 0.47 - (lg.height * z) / 2), lg.width * z, lg.height * z);
          if (z == 1) X8.crown(q, w / 2 - 10, Math.max(4, h * 0.47 - lg.height / 2 - 19), 3, "#ffd24a", "#ff2bd6");
          if (u > 0.75) {
            const s = UP("A TV mais montada do Brasil"),
              tw = X8.textW(s, 1) + 16,
              k = ease((u - 0.75) / 0.25);
            X8.F(q, "#14031f", w / 2 - (tw * k) / 2, h * 0.88 - 5, tw * k, 15);
            X8.F(q, "#ffd24a", w / 2 - (tw * k) / 2, h * 0.88 + 10, tw * k, 1);
            if (k > 0.9) X8.text(q, s, w / 2, Math.round(h * 0.88), "#ffffff", 1, "center");
          }
          wob(g, buf, t, u < 0.5 ? 10 * (1 - u / 0.5) : 0, w, h);
          if (CFG.fx) white(g, w, h, 0.8 - u * 6);
        } else {
          g.clearRect(0, 0, w, h);
          snow(g, w, h, t, 1 - (t - 4.0) / 0.3);
        }
        lines(g, w, h);
      },
    });
  }
  function powerOff() {
    if (FX.on) return;
    sfx("tvoff");
    mStop();
    VT.pow = 0;
    if (!CFG.motion) return VT.menu();
    fx({
      d: 0.75,
      at: [[0.1, () => VT.menu()]],
      draw(g, t, w, h) {
        X8.F(g, "#000000", 0, 0, w, h);
        const a = 1 - ease(t / 0.2),
          b = 1 - ease((t - 0.2) / 0.3);
        if (t < 0.55) X8.F(g, "#ffffff", w / 2 - (b * w) / 2, h / 2 - (a * h) / 2, b * w, 2 + a * h);
        else X8.F(g, "#8ac8ff", w / 2 - 1, h / 2, 2, 2);
      },
    });
  }
  // pôr no ar: a capa enche a tela, o sinal falha e entra a vinheta da temporada
  function play(it) {
    const go = () => {
      try {
        it.act();
      } catch (e) {
        console.error("[videoteca]", e);
        title();
      }
    };
    if (!CFG.motion) return go();
    if (!it.show) return zap(go);
    const art = part(it, "c"),
      el = A.querySelector(".vt-it.on"),
      r = el ? el.getBoundingClientRect() : { left: innerWidth / 2 - 80, top: innerHeight / 2 - 110, width: 160, height: 220 },
      T = it.T,
      C = it.cast || [],
      ord = [it.hero || 0].concat(C.map((_, i) => i).filter((i) => i != (it.hero || 0)));
    let tt = null,
      sh = null;
    sfx("tape");
    fx({
      d: 3.5,
      skip: 1,
      at: [
        [0.62, () => FX.on && sfx("zap")],
        [0.85, () => FX.on && jingle(T.bg || 0)],
        [3.25, () => (sfx("zap"), go())],
      ],
      draw(g, t, w, h) {
        if (t < 0.62) {
          const s = h / innerHeight,
            k = ease(t / 0.55),
            cw = r.width * s,
            x = r.left * s + cw / 2,
            y = (r.top + r.height / 2) * s,
            sc = cw + (w * 1.25 - cw) * k,
            hh = (sc * CH) / CW;
          g.clearRect(0, 0, w, h);
          g.globalAlpha = k;
          X8.F(g, "#000000", 0, 0, w, h);
          g.globalAlpha = 1;
          g.drawImage(art, Math.round(x + (w / 2 - x) * k - sc / 2), Math.round(y + (h * 0.62 - y) * k - hh / 2), Math.round(sc), Math.round(hh));
          if (t > 0.42) snow(g, w, h, t, (t - 0.42) / 0.2);
        } else if (t < 0.85) snow(g, w, h, t);
        else if (t < 3.25) {
          const u = t - 0.85,
            s = scene(T.bg, w, h, Math.round(h * 0.68)),
            land = w > h,
            n = Math.min(land ? 5 : 3, C.length),
            foot = h * (land ? 0.96 : 0.86);
          g.drawImage(s.c, 0, 0);
          s.an && s.an(g, s.o, s.id, u + 2, w / 2);
          g.globalAlpha = 1;
          // elenco em V, entrando dos lados para o centro
          for (let j = n - 1; j >= 0; j--) {
            const side = j ? (j % 2 ? -1 : 1) : 0,
              dist = Math.ceil(j / 2),
              sz = j ? (dist == 1 ? 1.5 : 1) : 2,
              off = (1 - ease((u - 0.06 * (n - j)) / 0.35)) * w * 0.6;
            cut(g, C[ord[j]], u > 0.5 + j * 0.12 ? POSE[(ord[j] + j) % 5] : 20, w / 2 + side * (dist * Math.min(52, w * 0.17) + off), foot - dist * 8 + (j ? 0 : off * 0.4), sz, it.own ? null : shwPromoO(SHW_ID[T.bg], ord[j], ord[j]), j ? T.a : "#ffffff", null, T.bw);
          }
          if (u > 0.55) {
            if (!tt) tt = logo(T, w * 0.8, h * (land ? 0.3 : 0.22));
            const z = u < 0.67 ? 2 : 1,
              ty = Math.round(h * (land ? 0.07 : 0.14) + 8),
              by = ty + tt.height + 14;
            g.drawImage(sh || (sh = once(w, by, (q) => X8.pix(q, 0, 0, w, by, (x, y) => (X8.D(x, y, 0.75 * (1 - y / by)) ? T.o : null)))), 0, 0);
            g.drawImage(tt, Math.round(w / 2 - (tt.width * z) / 2), ty, tt.width * z, tt.height * z);
            if (CFG.fx) white(g, w, h, 0.7 - (u - 0.55) * 8);
          }
          if (u > 1) {
            const s2 = UP(it.air || it.no),
              z = w > 220 ? 2 : 1,
              tw = X8.textW(s2, z) + 20,
              k = ease((u - 1) / 0.2),
              y = Math.round(h * 0.8);
            X8.F(g, "#e8203a", 0, y, (tw + 10) * k, 9 * z);
            X8.F(g, "#8a0a1c", 0, y + 9 * z, (tw + 10) * k, 2);
            if (k > 0.9) X8.text(g, s2, 12, y + 2 * z, "#ffffff", z);
          }
          glints(g, w, h * 0.7, u, 12, "#ffffff");
          if (u < 0.25) snow(g, w, h, t, 0.8 - u * 3.2);
        } else {
          g.clearRect(0, 0, w, h);
          snow(g, w, h, t, 1 - (t - 3.25) / 0.25);
        }
        if (t > 0.62) lines(g, w, h);
      },
    });
  }

  // ================= 6. PRATELEIRAS =================
  const ART = {};
  function part(it, w) {
    const k = w + it.key + "|" + VT.fonts;
    if (ART[k]) return ART[k];
    try {
      return (ART[k] = w == "c" ? cover(it) : spine(it));
    } catch (e) {
      console.error("[videoteca] arte " + it.key, e);
      return (ART[k] = w == "c" ? X8.cv(CW, CH) : X8.cv(SW, CH));
    }
  }
  // cada edição já tem o seu elenco: quem está na capa é quem entra no jogo
  const castOf = (i) => VT.casts[i] || (VT.casts[i] = gen(10).map((q) => ({ ...q, uid: newUid() })));
  const vol = (i) => String(i + 1).padStart(2, "0");
  const won = (q) => /Venc/.test(q.pl || "");
  const byPlace = (a, b) => won(b) - won(a) || (a.pos || 99) - (b.pos || 99);
  // 8.0: o mesmo cálculo que a temporada vai usar ao começar (sem reservar o número)
  const nextN = () => {
    try {
      return snPeek(false, [1, 2, 3].find((n) => !load(n)) || 1);
    } catch (e) {
      return 1;
    }
  };
  function keepShelf(sv) {
    const L = sv.map(([n, d]) => {
      if (!saveOk(d)) return { k: "bad", key: "bad" + n, T: SP.bad, no: "FITA " + n, foot: "NAO REPRODUZ", sn: String(n), st: "ERRO", name: "Fita danificada", kick: `Fita ${n}`, sub: "Não dá para continuar", txt: "O conteúdo desta fita não pode ser lido. Apague para liberar o espaço.", del: n };
      const s = d.S,
        i = themeOf(s),
        me = d.Q[s.me];
      return {
        k: "save", key: ["sv", n, s.sn, s.ep, me.n, i].join("|"), T: thOf(i), cast: d.Q, hero: s.me, rec: 1, show: 1, del: n,
        no: UP(snLbl(s)), foot: s.spec ? "ASSISTINDO" : "GRAVANDO", seal: s.fn ? "GRANDE|FINAL" : "EP|" + (s.ep + 1), sn: String(snN(s)), st: s.as ? "AS" : "TEMP",
        name: SHW_ID[i].n, kick: `${snLbl(s)} · fita ${n}`,
        sub: `${s.fn ? "Grande Final" : "Episódio " + (s.ep + 1)} · ${s.qs.length} queens na disputa`,
        txt: s.spec ? `${me.n} apagou a luz, mas a temporada continua no ar.` : `${me.n} continua de onde parou.`,
        faces: s.qs.map((x) => d.Q[x]).filter(Boolean), me, btn: "▶ Continuar", air: "De volta ao ar", act: () => cont(n),
      };
    });
    if (L.length) L.push({ k: "new", key: "new", T: SP.new, no: "", sn: "", st: "E240", name: "Fita virgem", kick: "Fita virgem", sub: "Pronta para gravar", txt: "Comece outra temporada: o tema é sorteado na hora.", btn: "Nova temporada", to: "new" });
    return L;
  }
  // 6.0: o tema é sempre sorteado, sem repetir os três últimos (mesma regra da promo, em show6.js)
  function drawTheme() {
    let last = [];
    try {
      last = JSON.parse(localStorage.getItem("dsb_promo") || "[]");
    } catch (e) {}
    const all = SHW_ID.map((x, n) => n),
      free = all.filter((n) => !last.includes(n));
    return P(free.length ? free : all);
  }
  // a fita lacrada é a única que se escolhe; as doze edições ficam na estante para o sorteio
  function newShelf(nn) {
    const SE = [["ESTREIA", "#e8203a", "#ffffff"], ["EDIÇÃO|DE OURO", "#ffd24a", "#14031f"], ["SEM|CORTES", "#14031f", "#ffffff"]];
    return [
      { k: "rnd", key: "rnd", T: SP.rnd, no: "INEDITA", sn: "?", st: "VOL", foot: "LACRADA", name: "Temporada Inédita", kick: `Vai ao ar como Temporada ${nn}`, sub: "Nem a emissora sabe o que tem nesta fita.", txt: "O tema e o elenco são sorteados na hora, entre as doze edições da estante. As três últimas que foram ao ar ficam de fora.", btn: "▶ Sortear e começar", fresh: 1, act: () => ((drawTheme.v = drawTheme()), spin()) },
    ].concat(
      ED.map((e, i) => {
        const C = castOf(i),
          z = SE[i % 5 == 1 ? 1 : i % 5 == 3 ? 2 : 0];
        return {
          k: "ed", lock: 1, key: "ed" + i + "|" + C[0].uid, i, T: thOf(i), cast: C, hero: i % 10, no: "VOL " + vol(i), sn: vol(i), st: "VOL", seal: z[0], sealC: z[1], sealT: z[2],
          name: SHW_ID[i].n, kick: `Tema sorteado · Temporada ${nn}`, sub: SHW_ID[i].s, txt: e.d, faces: C, show: 1, air: "Estreia · Temporada " + nn,
          act: () => {
            VT.theme = i;
            pick(C);
          },
        };
      }),
    );
  }
  // o sorteio: as lombadas saltam em sequência, perdem velocidade e a sorteada abre a capa
  function spin() {
    const L = now().L,
      hit = L.findIndex((x) => x.i === drawTheme.v),
      it = L[hit];
    if (!it) return;
    if (!CFG.motion) return it.act();
    const els = [...A.querySelectorAll(".vt-it")],
      hold = (ms, fn) => {
        const k = { skip: 1 };
        FX.on = 1;
        FX.sh = k;
        FX.q = [[0, fn]];
        if (ms) setTimeout(() => FX.sh == k && fxEnd(), ms);
        return k;
      },
      hop = (n) => els.forEach((e, k) => e.classList.toggle("hop", k == n));
    const box = A.querySelector(".vt-info");
    box.classList.add("spin");
    const tok = hold(0, () => {
        hop(-1);
        box.classList.remove("spin");
        focus(hit, 1);
        sfx("win");
        hold(950, () => play(it));
      }),
      N = 12 + hit;
    let n = 0;
    const step = () => {
      if (FX.sh != tok) return;
      if (n >= N) return fxEnd();
      const k = (n % 12) + 1;
      hop(k);
      blip(k);
      n++;
      setTimeout(step, 45 + 240 * Math.pow(n / N, 4));
    };
    step();
  }
  // reprises: temporadas guardadas no Hall da Fama que não estão sendo jogadas agora
  function repShelf(H, on) {
    const G = {};
    H.forEach((q) => (G[q.ss || 0] = G[q.ss || 0] || []).push(q));
    return Object.keys(G)
      .map(Number)
      .filter((ss) => !on.includes(ss) && G[ss].length > 1)
      .sort((a, b) => b - a)
      .map((ss) => {
        const C = G[ss].slice().sort(byPlace),
          w = won(C[0]),
          i = themeOf(C[0]);
        return {
          k: "rep", key: "rep" + ss, T: thOf(i), cast: C, hero: 0, old: 1, no: UP(snLbl(C[0])), foot: "REPRISE", sn: String(snN(C[0])), st: C[0].as ? "AS" : "TEMP",
          seal: w ? "CAMPEÃ" : "REPRISE", sealC: w ? "#ffd24a" : "#5a5a70", sealT: w ? "#14031f" : "#ffffff",
          name: SHW_ID[i].n, kick: snLbl(C[0]) + " · reprise", sub: w ? `👑 ${C[0].n} levou a coroa` : "Você saiu antes da coroação", txt: "Já foi ao ar. Abra o encarte e reveja quem chegou até onde.", faces: C, btn: "📖 Abrir o encarte", act: () => booklet(ss),
        };
      });
  }
  function spShelf(H, nn) {
    const ok = H.length >= 3,
      top = ok ? Object.values(hofQ()).sort((a, b) => b.crowns - a.crowns || b.wins - a.wins).slice(0, 5).map((x) => x.last) : castOf(1);
    return [
      { k: "all", key: "all" + ok + top.map((q) => q.n).join(), T: { ...SP.all, lay: "v5" }, cast: top, hero: 0, sil: ok ? null : "#0a0416", no: "ESPECIAL", foot: "O RETORNO", st: "AS", seal: ok ? "ELAS|VOLTAM" : "EM|BREVE", name: "All Stars", kick: "Especial", sub: "As duas melhores dublam. A vencedora segura o batom.", txt: ok ? "Monte um elenco com até 10 queens das suas temporadas." : "Termine uma temporada: o All Stars abre quando houver queens no Hall da Fama.", btn: "⭐ Montar o elenco", act: ok ? () => allst() : null },
      { k: "mm", key: "mm", T: SP.mm, no: "ESPECIAL", foot: "VOCE JULGA", st: "MM", name: "Modo Madame", kick: "Especial · modo de teste", sub: "O trono está vago. Sente-se.", txt: "Você é a jurada: monta o elenco, escolhe as provas e decide quem fica. Não mexe nos saves nem no Hall da Fama.", btn: "👑 Entrar no Modo Madame", act: () => mmHome() },
      { k: "eu", key: "eu" + castOf(8)[2].uid, T: { ...SP.eu, lay: "close" }, cast: castOf(8).slice(2, 5), hero: 0, sil: "#3a0a5a", no: "ESPECIAL", foot: "FEITA POR VOCE", st: "EU", seal: "A|ESTRELA", name: "Crie sua queen", kick: `Vai ao ar como Temporada ${nn}`, sub: "Do cílio ao salto, a capa é sua.", txt: "Monte rosto, peruca, roupa e atributos. O resto do elenco e o tema são sorteados.", btn: "✨ Criar minha queen", fresh: 1, act: () => ((VT.theme = null), pick(), cust(1)) },
    ];
  }
  function shelves() {
    const H = hofl(),
      sv = [1, 2, 3].map((n) => [n, load(n)]).filter((x) => x[1]),
      nn = nextN();
    return [
      { k: "keep", n: "Continuar", L: keepShelf(sv) },
      { k: "new", n: "Novas temporadas", L: newShelf(nn) },
      { k: "rep", n: "Reprises", L: repShelf(H, sv.map(([, d]) => d.S && d.S.sn)) },
      { k: "sp", n: "Especiais", L: spShelf(H, nn) },
    ].filter((s) => s.L.length);
  }
  function clone(c) {
    const r = X8.cv(c.width, c.height);
    r.getContext("2d").drawImage(c, 0, 0);
    return r;
  }
  // encarte da fita: o elenco da temporada e onde cada uma terminou
  function booklet(ss, from) {
    const it = repShelf(hofl(), []).find((x) => x.key == "rep" + ss);
    if (!it) return title();
    gm("full");
    A.innerHTML = `<div class="cx vt-bk" data-k=enc data-t="${esc(it.name)}" data-o="${esc(snLbl(it.cast[0]))}" data-th=${it.T.bg} data-back="${from == "hof" ? "hofV()" : "window.title()"}" style="--a:${it.T.a}"><div class=vt-bk-c></div><div><p class=vt-kick>${snLbl(it.cast[0])} · encarte</p><p class=vt-sub>${esc(it.sub)}</p><ol>${it.cast
      .map((q) => `<li class="${won(q) ? "win" : ""}">${av({ ...q, id: 999 }, 56)}<span><b>${esc(q.n)}${q.me ? " <em>você</em>" : ""}</b><small>${posTxt(q)} · ${q.wins || 0} ${q.wins == 1 ? "vitória" : "vitórias"}</small></span></li>`)
      .join("")}</ol></div></div>`;
    A.querySelector(".vt-bk-c").appendChild(clone(part(it, "c")));
  }

  // ================= 7. MENU E NAVEGAÇÃO =================
  const KEYS = [
    ["r", "🏆 Hall da Fama", "CX.go('hof')"],
    ["g", "🏅 Conquistas", "CX.go('conq')"],
    ["y", "🎵 Minhas músicas", "CX.go('mus')"],
    ["b", "❓ Como jogar", "CX.go('ajuda')"],
  ];
  const now = () => VT.S[VT.sh],
    at = () => VT.ix[now().k] || 0;
  // TV desligada: o vidro reflete a sala (janela, abajur e uma peruca no suporte)
  function standby() {
    A.innerHTML = `<div class="vt vt-off"><canvas class=vt-room></canvas><button type=button class="btn vt-pw"><i aria-hidden=true></i><span>Ligar a TV</span></button><p>clique, toque ou aperte qualquer tecla</p></div>`;
    const c = A.querySelector(".vt-room");
    if (!c || !c.getContext) return;
    const h = 200,
      w = Math.max(90, Math.round((h * innerWidth) / Math.max(1, innerHeight)));
    c.width = w;
    c.height = h;
    const g = c.getContext("2d"),
      wx = w * 0.14,
      lx = w * 0.85,
      px = w * 0.73;
    X8.F(g, "#08060e", 0, 0, w, h);
    X8.haze(g, "#15102a", w * 0.5, h * 0.5, w * 0.7, h * 0.8, 0.8);
    X8.poly(g, "#141c38", [[wx, 34], [wx + 46, 28], [wx + 46, 96], [wx, 92]]);
    X8.ell(g, "#2a3560", wx + 35, 44, 5, 5);
    X8.F(g, "#0a0812", wx + 21, 28, 3, 68);
    X8.F(g, "#0a0812", wx, 60, 47, 3);
    if (w < h) g.translate(0, 26);
    X8.haze(g, "#3a2418", lx, 92, 46, 54, 0.6);
    X8.poly(g, "#4a3020", [[lx - 9, 74], [lx + 9, 74], [lx + 15, 96], [lx - 15, 96]]);
    X8.F(g, "#1c1218", lx - 1, 96, 3, 56);
    X8.F(g, "#12101c", w < h ? w * 0.42 : w * 0.66, 150, w, 50);
    // peruca no manequim
    X8.F(g, "#1d1626", px - 10, 146, 21, 4);
    X8.F(g, "#241b30", px - 3, 134, 7, 13);
    [[0, 106, 17, 13], [-13, 114, 8, 12], [13, 114, 8, 12], [-15, 126, 7, 11], [15, 126, 7, 11], [-13, 137, 6, 7], [13, 137, 6, 7]].forEach(([x, y, a, b]) => X8.ell(g, "#4a1f5c", px + x, y, a, b));
    X8.ell(g, "#3a2c48", px, 123, 9, 14);
    X8.ell(g, "#4a1f5c", px - 4, 109, 9, 6);
    X8.ell(g, "#6d3384", px + 8, 101, 7, 4);
    X8.ell(g, "#6d3384", px + 16, 118, 3, 8);
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.globalAlpha = 0.05;
    X8.poly(g, "#ffffff", [[w * 0.3, 0], [w * 0.5, 0], [w * 0.24, h], [w * 0.04, h]]);
    g.globalAlpha = 1;
  }
  function menu(quiet) {
    if (!A || !X8.T) return;
    VT.theme = null;
    if (!VT.pow) return standby();
    // sempre que o menu volta, as fitas são relidas (saves e Hall da Fama podem ter mudado)
    const was = VT.S && now() && now().k;
    VT.S = shelves();
    VT.sh = VT.home ? 0 : Math.max(0, VT.S.findIndex((s) => s.k == was));
    VT.home = 0;
    VT.bg = undefined;
    A.innerHTML = `<div class=vt><canvas class=vt-bg aria-hidden=true></canvas><div class=vt-sc><header class=vt-top><div class=vt-logo role=img aria-label="Drag Superstar Brasil"></div><nav class=vt-tabs aria-label="prateleiras">${VT.S.map((s, n) => `<button type=button onclick="VT.shelf(${n})">${s.n}</button>`).join("")}</nav></header><div class=vt-main><section class=vt-shelf aria-label="fitas"><div class=vt-row></div><i class=vt-plank aria-hidden=true></i></section><aside class=vt-info aria-live=polite></aside></div><footer class=vt-keys>${KEYS.map(([c, t, f]) => `<button type=button class="vt-k ${c}" onclick="${f}">${c ? "<i aria-hidden=true></i>" : ""}${t}${/Conq/.test(t) && typeof achN == "function" ? ` <small>${achN()}</small>` : ""}</button>`).join("")}<button type=button class="vt-k off" onclick="VT.off()">⏻ Desligar</button></footer></div><div class=vt-osd aria-hidden=true></div><div class=vt-crt aria-hidden=true></div></div>`;
    const lg = A.querySelector(".vt-logo");
    if (!lg || !lg.appendChild) return;
    lg.appendChild(clone(logo({ ...SP.logo, ln: [["Drag Superstar", 1], ["Brasil", 0.62]] }, 170, 42)));
    row(1);
    loop();
    if (!quiet && !FX.on) zap(null);
  }
  function row(first) {
    const s = now(),
      R0 = A.querySelector(".vt-row");
    if (VT.ix[s.k] == null || s.k == "new") VT.ix[s.k] = 0;
    const c = (VT.ix[s.k] = cl(VT.ix[s.k], 0, s.L.length - 1));
    R0.innerHTML = s.L.map((it, n) => `<button type=button class="vt-it${it.lock ? " lock" : ""}" data-n=${n} style="--a:${it.T.a}" ${it.lock ? "tabindex=-1 aria-hidden=true" : ""} aria-label="${esc(it.name)}, ${esc(it.kick)}" onclick="VT.tap(${n})"><span class=vt-bx><span class=vt-sp></span><span class=vt-fr></span></span></button>`).join("");
    A.querySelectorAll(".vt-tabs button").forEach((b, n) => {
      b.classList.toggle("on", n == VT.sh);
      b.setAttribute("aria-pressed", n == VT.sh);
    });
    // lombadas já; a capa só aparece em foco, então as outras são feitas aos poucos, das vizinhas para as pontas
    s.L.forEach((it, n) => A.querySelector(`.vt-it[data-n="${n}"] .vt-sp`).replaceChildren(clone(part(it, "s"))));
    VT.todo = s.L.map((_, n) => n).sort((a, b) => Math.abs(a - c) - Math.abs(b - c));
    focus(c, first);
  }
  function paint(n) {
    const it = now().L[n],
      el = A.querySelector(`.vt-it[data-n="${n}"] .vt-fr`);
    if (it && el && !el.firstChild) el.appendChild(clone(part(it, "c")));
  }
  function focus(n, quiet) {
    const it = now().L[n],
      box = A.querySelector(".vt");
    if (!it || !box) return;
    paint(n);
    VT.ix[now().k] = n;
    VT.ask = null;
    const ae = document.activeElement,
      kb = ae && ae.classList && ae.classList.contains("vt-it");
    box.style.setProperty("--a", it.T.a);
    A.querySelectorAll(".vt-it").forEach((e, k) => {
      e.classList.toggle("on", k == n);
      e.tabIndex = k == n && !now().L[k].lock ? 0 : -1;
      e.setAttribute("aria-current", k == n);
      if (k == n && kb) e.focus({ preventScroll: true });
    });
    info(it); // antes da estante: no celular a altura dela depende da ficha
    slide();
    if (it.T.bg !== VT.bg) {
      VT.bg = it.T.bg;
      VT.tune = performance.now();
    }
    const o = A.querySelector(".vt-osd");
    o.textContent = it.k == "ed" ? "CANAL " + vol(it.i) : it.k == "rnd" ? "CANAL ??" : it.k == "save" ? "REC" : "VÍDEO " + (VT.sh + 1);
    o.classList.remove("go");
    void o.offsetWidth;
    o.classList.add("go");
    if (!quiet) blip(n);
  }
  // a estante corre para a fita em foco nunca sair da tela
  function slide() {
    const sh = A.querySelector(".vt-shelf"),
      R0 = A.querySelector(".vt-row");
    if (!sh || !R0) return;
    const H = Math.round(cl(sh.clientHeight - 58, 170, 560)),
      cw = Math.round((H * CW) / CH),
      sw = Math.max(26, Math.round((H * SW) / CH)),
      n = at(),
      W = sh.clientWidth,
      gap = 4,
      tot = (now().L.length - 1) * (sw + gap) + cw + 36;
    sh.style.setProperty("--bh", H + "px");
    sh.style.setProperty("--cw", cw + "px");
    sh.style.setProperty("--sw", sw + "px");
    const x = tot <= W ? (W - tot) / 2 : cl(W / 2 - (n * (sw + gap) + 18 + cw / 2), W - tot - 8, 8);
    R0.style.transform = `translateX(${Math.round(x)}px)`;
  }
  function info(it) {
    const el = A.querySelector(".vt-info");
    if (!el) return;
    const one = it.fresh && [1, 2, 3].every((n) => load(n)) ? load(1) : null;
    el.innerHTML = `<p class=vt-kick>${it.rec ? "<i class=dot></i>" : ""}${esc(it.kick)}</p><h1 class=vt-name aria-label="${esc(it.name)}"></h1><p class=vt-sub>${esc(it.sub)}</p><p class=vt-txt>${esc(it.txt)}</p>${
      it.faces ? `<div class=vt-faces role=img aria-label="elenco">${it.faces.slice(0, 10).map((q) => `<span class="${it.me === q ? "me" : ""}" title="${esc(q.n)}">${av({ ...q, id: 999 }, 40)}</span>`).join("")}</div>` : ""
    }<div class=vt-act>${it.btn ? `<button type=button class="btn big" ${it.act || it.to ? "" : "disabled"} onclick="VT.go()">${it.btn}</button>` : ""}${
      it.del ? `<button type=button class="btn sm ghost vt-del" onclick="VT.del(${it.del})">🗑️ Apagar fita</button>` : ""
    }</div>${one ? `<p class=vt-warn>As 3 fitas estão ocupadas. Começar outra temporada grava por cima da fita 1${saveOk(one) ? ` (${esc(one.Q[one.S.me].n)})` : ""}.</p>` : ""}`;
    const T = it.k == "new" ? { ...it.T, r: ["#ffffff", "#e8dcc4"], o: "#14031f", x: "#7a6a50" } : it.T,
      low = innerHeight < 660 || innerWidth <= 760;
    el.querySelector(".vt-name").appendChild(clone(logo(T, innerWidth <= 1180 ? 106 : 128, low ? 34 : T.ln.length > 2 ? 58 : 46)));
  }
  const move = (d) => {
    const L = now().L;
    let n = at();
    do n = mod(n + d, L.length);
    while (L[n].lock);
    n == at() ? sfx("tick") : focus(n);
  };
  function shelf(n) {
    n = mod(n, VT.S.length);
    if (n == VT.sh) return;
    VT.sh = n;
    sfx("shelf");
    // a imagem perde o vertical e rola, como em TV fora de sintonia
    const sc = A.querySelector(".vt-sc");
    if (sc && CFG.motion) {
      sc.classList.remove("roll");
      void sc.offsetWidth;
      sc.classList.add("roll");
    }
    row(1);
  }
  // fundo vivo: o cenário da fita em foco, com um sopro de chuvisco a cada troca de canal
  function loop() {
    cancelAnimationFrame(VT.raf);
    let last = 0;
    const tick = (ts) => {
      const c = A.querySelector(".vt-bg");
      if (GMODE != "title" || !c) return;
      VT.raf = requestAnimationFrame(tick);
      // coberto pela vinheta de ligar: nada a desenhar aqui embaixo
      if (FX.sh && FX.sh.full && performance.now() - FX.t0 < FX.sh.full) return;
      if (ts - last < 45) return;
      last = ts;
      if (!FX.on && VT.todo.length && ts - (VT.tp || 0) > 160) {
        VT.tp = ts;
        paint(VT.todo.shift());
      }
      const h = innerWidth < innerHeight ? 260 : 180,
        w = Math.max(60, Math.round((h * innerWidth) / Math.max(1, innerHeight)));
      if (c.width != w || c.height != h) {
        c.width = w;
        c.height = h;
      }
      const g = c.getContext("2d"),
        t = CFG.motion ? ts / 1000 : 3,
        k = (performance.now() - (VT.tune || 0)) / 1000;
      g.globalAlpha = 1;
      if (VT.bg == null) {
        X8.F(g, "#14101c", 0, 0, w, h);
        snow(g, w, h, CFG.motion ? t * 0.5 : 0, 0.3);
      } else {
        try {
          const s = scene(VT.bg, w, h, Math.round(h * 0.6));
          g.drawImage(s.c, 0, 0);
          s.an && s.an(g, s.o, s.id, t, w * 0.5);
        } catch (e) {
          console.error("[videoteca] fundo", e);
          VT.bg = null;
        }
        g.globalAlpha = 1;
      }
      if (k < 0.28 && CFG.motion && CFG.fx) snow(g, w, h, t, 1 - k / 0.28);
    };
    VT.raf = requestAnimationFrame(tick);
  }

  const VT = (window.VT = {
    pow: 0, theme: null, casts: {}, ix: {}, sh: 0, S: null, fonts: 0, home: 1,
    menu, zap, shelf, move, power, off: powerOff,
    busy: () => FX.on,
    // ferramentas para as telas internas (canal10.js)
    X: { ED, SP, ink, logo, fit, scene, cut, cover, part, clone, fx, snow, wob, lines, glints, rays, once, themeOf, won, byPlace, esc, blip, POSE }, booklet,
    tap(n) {
      if (FX.on) return;
      if (now().L[n].lock) return sfx("tick");
      at() == n ? VT.go() : focus(n);
    },
    go() {
      const it = now().L[at()];
      if (FX.on || !it) return;
      if (it.to) return shelf(VT.S.findIndex((s) => s.k == it.to));
      if (!it.act) return sfx("miss");
      it.k == "rnd" ? it.act() : play(it);
    },
    // apagar pede confirmação no próprio botão
    del(n) {
      if (FX.on) return;
      const b = A.querySelector(".vt-del");
      if (VT.ask != n) {
        VT.ask = n;
        b.textContent = "Apagar mesmo?";
        b.classList.add("sure");
        return sfx("tick");
      }
      VT.ask = null;
      del(n);
    },
  });

  const near = (e, s) => e.target && e.target.closest && e.target.closest(s);
  document.addEventListener("keydown", (e) => {
    const k = (e.key || "").toLowerCase();
    if (FX.on) {
      if (["tab", "shift", "control", "alt", "meta"].includes(k)) return;
      e.preventDefault();
      return e.repeat ? null : fxSkip();
    }
    if (GMODE != "title" || pzOpen() || e.ctrlKey || e.metaKey || e.altKey) return;
    if (!VT.pow) {
      if (["tab", "shift", "escape"].includes(k) || e.repeat) return;
      e.preventDefault();
      return power();
    }
    if (k == "arrowleft" || k == "a") move(-1);
    else if (k == "arrowright" || k == "d") move(1);
    else if (k == "arrowup" || k == "w") shelf(VT.sh - 1);
    else if (k == "arrowdown" || k == "s") shelf(VT.sh + 1);
    else if (k == "enter" && !e.repeat && !near(e, ".vt-info,.vt-keys,.vt-tabs,#hud")) VT.go();
    else return;
    e.preventDefault();
  });
  let whT = 0,
    tx = null;
  document.addEventListener(
    "wheel",
    (e) => {
      if (GMODE != "title" || !VT.pow || FX.on || pzOpen() || !near(e, ".vt-shelf")) return;
      const n = performance.now(),
        d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (n - whT < 130 || Math.abs(d) < 8) return;
      whT = n;
      move(d > 0 ? 1 : -1);
    },
    { passive: true },
  );
  document.addEventListener("pointerdown", (e) => {
    tx = GMODE == "title" && e.pointerType != "mouse" && near(e, ".vt-shelf") ? e.clientX : null;
  });
  document.addEventListener("pointerup", (e) => {
    if (tx == null || !VT.S || GMODE != "title") return;
    const d = e.clientX - tx;
    tx = null;
    if (Math.abs(d) > 36) move(d < 0 ? 1 : -1);
  });
  // TV desligada: a tela inteira é o botão de ligar
  document.addEventListener("click", (e) => {
    if (GMODE == "title" && !VT.pow && near(e, ".vt-off")) power();
  });
  // a capa em foco inclina de leve conforme o mouse
  document.addEventListener("pointermove", (e) => {
    if (GMODE != "title" || !VT.pow || !CFG.motion) return;
    const el = near(e, ".vt-it.on");
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--ry", (((e.clientX - r.left) / r.width - 0.5) * -14).toFixed(1) + "deg");
    el.style.setProperty("--rx", (((e.clientY - r.top) / r.height - 0.5) * 8).toFixed(1) + "deg");
  });
  window.addEventListener("resize", () => {
    if (GMODE != "title") return;
    if (!VT.pow) return FX.on ? null : standby();
    if (!VT.S) return;
    info(now().L[at()]);
    slide();
  });

  // ================= 8. ENCAIXE NO JOGO =================
  {
    const st9 = start;
    start = function () {
      const r = st9.apply(this, arguments);
      try {
        if (S) {
          if (S.thm == null) S.thm = VT.theme != null ? VT.theme : S.promo ? S.promo.id : drawTheme();
          delete VT.casts[S.thm];
          VT.theme = null;
          VT.home = 1; // ao voltar, o menu abre em "Continuar"
          save();
        }
      } catch (e) {
        console.error("[videoteca] tema", e);
      }
      return r;
    };
    // o tema acompanha a temporada no Hall da Fama: a reprise usa a mesma capa
    const hf9 = hof;
    hof = function () {
      const r = hf9.apply(this, arguments);
      try {
        const t = S && (S.thm != null ? S.thm : S.promo ? S.promo.id : null);
        if (t != null) {
          const h = hofl();
          h.forEach((q) => q.ss == S.sn && (q.th = t));
          localStorage.setItem("dsb_hof", JSON.stringify(h));
        }
      } catch (e) {}
      return r;
    };
    // escolha da queen: mostra qual fita está no aparelho
    const sh9 = shw;
    shw = function () {
      const r = sh9.apply(this, arguments);
      try {
        const h = A.querySelector(".c4-h h2");
        if (h && VT.theme != null && !ASM) h.insertAdjacentHTML("afterend", `<span class=vt-tag style="--a:${SHW_ID[VT.theme].a}">📼 ${esc(SHW_ID[VT.theme].n)}</span>`);
      } catch (e) {}
      return r;
    };
  }
  // as capas são refeitas quando os letreiros chegam (a vinheta de ligar cobre a espera)
  try {
    const L = [...new Set(ED.concat(Object.values(SP)).map((e) => `${e.w || 400} 24px "${e.f}"`))];
    Promise.allSettled(L.map((f) => document.fonts.load(f, "AÁãçé80"))).then(() => {
      VT.fonts = 1;
      if (GMODE == "title" && VT.pow && VT.S) menu(1);
    });
  } catch (e) {}
  // abertura do jogo: este é o último módulo a carregar
  title();
})();
