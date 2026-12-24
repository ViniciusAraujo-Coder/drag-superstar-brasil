// 10.0 · QUEBRA-CABEÇA DO CENÁRIO (comédia, imitação, roast, novela e terror)
// =====================================================================
// Substitui a mesa de cartões da 9.1. É um quebra-cabeça de verdade: a arte do cenário é cortada em
// peças com dentes e vãos; você arrasta cada uma até o tabuleiro e ela encaixa quando está no lugar.
//
//   jgCut(img, cols, rows)   corta a arte. Cada pixel pertence a UMA peça (sem buraco nem sobra): começa na
//                            célula onde está e muda de dona se cair no dente (gargalo + bolinha) da vizinha.
//   jgOpen(root, cfg, done)  o jogo. Devolve { key(k, ev), tick(dt), st, close() }.
//     cfg: { img, cols, rows, title, brief, time (0 = sem relógio), parts:[{ic,n,v}], tut, cta, ghost (0–2) }
//     done({ frac 0–1, err, hints, t, prod 0–100, auto })
//   jgMesa(g, cfg, done)     versão das provas de humor/atuação: escolhe o roteiro (peças do humor7.js que
//                            combinam entre si), e cada coluna pronta do cenário revela uma parte dele.
//   jgArt(kind, o)           as artes 240×150, com a queen da jogadora em cena.
// Mouse: arrastar. Teclado: setas escolhem, E pega, setas levam, E encaixa. H = dica.
// =====================================================================
const jgEsc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const jgSnd = (k) => typeof snd == "function" && snd(k);
const jgSeen = (m) => {
  try {
    return !!localStorage.getItem("dsb_jg:" + m);
  } catch (e) {
    return true;
  }
};
const jgMark = (m) => {
  try {
    localStorage.setItem("dsb_jg:" + m, "1");
  } catch (e) {}
};

// ---------- 1. corte ----------
function jgCut(img, cols, rows, rnd) {
  rnd = rnd || Math.random;
  const W = img.width,
    H = img.height,
    cw = W / cols,
    ch = H / rows,
    own = new Uint8Array(W * H),
    m = Math.min(cw, ch),
    rr = m * 0.155, // bolinha
    nk = m * 0.085, // gargalo (meia largura)
    dd = m * 0.17; // quanto a bolinha avança
  // sentido de cada dente: 1 = a peça da esquerda/de cima entra na vizinha
  const V = [],
    U = [];
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols - 1; c++) V.push({ r, c, s: rnd() < 0.5 ? 1 : -1, o: (rnd() - 0.5) * ch * 0.16 });
  for (let r = 0; r < rows - 1; r++) for (let c = 0; c < cols; c++) U.push({ r, c, s: rnd() < 0.5 ? 1 : -1, o: (rnd() - 0.5) * cw * 0.16 });
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) own[y * W + x] = Math.min(rows - 1, Math.floor(y / ch)) * cols + Math.min(cols - 1, Math.floor(x / cw));
  // pinta o dente (a, b) = direção para fora da borda
  const tab = (ex, ey, ax, ay, id) => {
    for (let y = Math.floor(ey - m * 0.4); y <= ey + m * 0.4; y++)
      for (let x = Math.floor(ex - m * 0.4); x <= ex + m * 0.4; x++) {
        if (x < 0 || y < 0 || x >= W || y >= H) continue;
        const px = x + 0.5 - ex,
          py = y + 0.5 - ey,
          u = px * ax + py * ay, // para dentro da vizinha
          v = Math.abs(px * ay + py * ax);
        if (u < 0) continue;
        if (Math.hypot(u - dd, v) <= rr || (u < dd && v <= nk + Math.max(0, 1 - u / (dd * 0.6)) * nk * 0.7)) own[y * W + x] = id;
      }
  };
  V.forEach((e) => {
    const a = e.r * cols + e.c;
    tab((e.c + 1) * cw, (e.r + 0.5) * ch + e.o, e.s, 0, e.s > 0 ? a : a + 1);
  });
  U.forEach((e) => {
    const a = e.r * cols + e.c;
    tab((e.c + 0.5) * cw + e.o, (e.r + 1) * ch, 0, e.s, e.s > 0 ? a : a + cols);
  });
  const src = img.getContext("2d").getImageData(0, 0, W, H).data,
    P0 = [];
  for (let id = 0; id < cols * rows; id++) {
    let x0 = W,
      y0 = H,
      x1 = 0,
      y1 = 0;
    for (let y = 0; y < H; y++)
      for (let x = 0; x < W; x++)
        if (own[y * W + x] == id) {
          if (x < x0) x0 = x;
          if (x > x1) x1 = x;
          if (y < y0) y0 = y;
          if (y > y1) y1 = y;
        }
    const pw = x1 - x0 + 3,
      ph = y1 - y0 + 3, // 1 px de contorno em volta
      c = document.createElement("canvas");
    c.width = pw;
    c.height = ph;
    const g = c.getContext("2d"),
      im = g.createImageData(pw, ph),
      mask = new Uint8Array(pw * ph),
      is = (x, y) => x >= 0 && y >= 0 && x < W && y < H && own[y * W + x] == id;
    for (let y = 0; y < ph; y++)
      for (let x = 0; x < pw; x++) {
        const X = x0 + x - 1,
          Y = y0 + y - 1,
          t = (y * pw + x) * 4;
        if (is(X, Y)) {
          const s = (Y * W + X) * 4,
            k = !is(X, Y - 1) || !is(X - 1, Y) ? 1.35 : !is(X, Y + 1) || !is(X + 1, Y) ? 0.62 : 1; // chanfro
          for (let q = 0; q < 3; q++) im.data[t + q] = Math.min(255, src[s + q] * k + (k > 1 ? 26 : 0));
          im.data[t + 3] = 255;
          mask[y * pw + x] = 1;
        } else if (is(X - 1, Y) || is(X + 1, Y) || is(X, Y - 1) || is(X, Y + 1)) {
          im.data[t] = 12;
          im.data[t + 1] = 2;
          im.data[t + 2] = 20;
          im.data[t + 3] = 255;
        }
      }
    g.putImageData(im, 0, 0);
    // silhueta clara: destaque da peça escolhida e do vão certo
    const s = document.createElement("canvas");
    s.width = pw;
    s.height = ph;
    const sg = s.getContext("2d");
    sg.drawImage(c, 0, 0);
    sg.globalCompositeOperation = "source-in";
    sg.fillStyle = "#ffffff";
    sg.fillRect(0, 0, pw, ph);
    P0.push({ id, c, s, mask, w: pw, h: ph, hx: x0 - 1, hy: y0 - 1, col: id % cols, row: Math.floor(id / cols), cx: (x0 + x1) / 2, cy: (y0 + y1) / 2 });
  }
  // costuras do tabuleiro (o recorte aparece no fundo vazio)
  const seam = document.createElement("canvas");
  seam.width = W;
  seam.height = H;
  const q = seam.getContext("2d");
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++)
      if ((x < W - 1 && own[y * W + x] != own[y * W + x + 1]) || (y < H - 1 && own[y * W + x] != own[(y + 1) * W + x])) {
        q.fillStyle = "#ffffff";
        q.fillRect(x, y, 1, 1);
      }
  return { W, H, cols, rows, cw, ch, P: P0, seam };
}

// ---------- 2. o jogo ----------
function jgOpen(root, cfg, done) {
  const cut = jgCut(cfg.img, cfg.cols, cfg.rows, cfg.rnd),
    N = cut.P.length,
    box = document.createElement("div");
  box.className = "jg";
  box.innerHTML = `<header class=jg-h><b class=jg-t>🧩 ${jgEsc(cfg.title)}</b><span class=jg-b>${jgEsc(cfg.brief || "")}</span><span class=jg-n role=status aria-live=polite></span></header>
${cfg.time ? "<div class=jg-time><i></i></div>" : ""}<div class=jg-c><canvas aria-label="quebra-cabeça: arraste as peças até o tabuleiro"></canvas><p class=jg-tip role=status></p></div>
<footer class=jg-f>${(cfg.parts || []).map((p, i) => `<span class=jg-pt data-i=${i}><b aria-hidden=true>🔒</b><span>${jgEsc(p.n)}</span></span>`).join("")}<button type=button class="btn sm ghost jg-hint">💡 Dica (H)</button><button type=button class="btn jg-go" hidden>${jgEsc(cfg.cta || "🎬 Gravar!")}</button></footer>`;
  root.innerHTML = "";
  root.appendChild(box);
  const cv = box.querySelector("canvas"),
    X = cv.getContext("2d"),
    tip = box.querySelector(".jg-tip"),
    st = { t: cfg.time || 0, t0: 0, ok: 0, err: 0, hints: 0, sel: -1, held: null, kb: null, idle: 0, end: 0, tut: cfg.tut ? 1 : 0, cb: 0, glow: 0, moved: 0, fx: [], hint: null };
  // as peças soltas, embaralhadas
  const order = cut.P.map((_, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  const L = cut.P.map((p) => ({ p, x: 0, y: 0, z: 1, tx: 0, ty: 0, tz: 1, lock: 0, free: 0, sh: 0, bad: 0 })); // x, y = centro na tela
  let zi = order.slice(); // ordem de desenho
  const G2 = { w: 0, h: 0, z: 1, bx: 0, by: 0, slots: [] };
  // ---- encaixe na tela: tabuleiro no meio, bandejas dos lados (ou embaixo, em tela alta) ----
  const lay = () => {
    const r = cv.parentElement.getBoundingClientRect(),
      dp = window.devicePixelRatio || 1;
    if (!r.width || (Math.round(r.width) == G2.w && Math.round(r.height) == G2.h)) return;
    G2.w = Math.round(r.width);
    G2.h = Math.round(r.height);
    cv.width = Math.round(G2.w * dp);
    cv.height = Math.round(G2.h * dp);
    cv.style.width = G2.w + "px";
    cv.style.height = G2.h + "px";
    G2.dp = dp;
    const wide = G2.w > G2.h * 1.15,
      q = wide ? Math.min((G2.w * 0.6) / cut.W, (G2.h - 28) / cut.H) : Math.min((G2.w - 24) / cut.W, (G2.h * 0.52) / cut.H);
    G2.z = Math.max(1, Math.floor(q * dp)) / dp;
    const bw = cut.W * G2.z,
      bh = cut.H * G2.z;
    G2.bx = Math.round((G2.w - bw) / 2);
    G2.by = wide ? Math.round((G2.h - bh) / 2) : 10;
    // tela alta: a dica fica entre o tabuleiro e a bandeja, sem tapar peça
    tip.style.top = wide ? "" : G2.by + bh - 12 + "px";
    tip.style.bottom = wide ? "" : "auto";
    // vagas da bandeja
    const zones = wide
      ? [[6, 4, G2.bx - 20, G2.h - 8], [G2.bx + bw + 14, 4, G2.w - G2.bx - bw - 20, G2.h - 8]]
      : [[6, G2.by + bh + 16, G2.w - 12, G2.h - G2.by - bh - 22]];
    G2.slots = [];
    const per = Math.ceil(N / zones.length);
    let best = null;
    zones.forEach((zn) => {
      best = null;
      for (let c = 1; c <= per; c++) {
        const rw = Math.ceil(per / c),
          sz = Math.min(zn[2] / c / (cut.cw * 1.36), zn[3] / rw / (cut.ch * 1.36));
        if (!best || sz > best.sz) best = { c, rw, sz };
      }
      for (let k = 0; k < per; k++) G2.slots.push({ x: zn[0] + ((k % best.c) + 0.5) * (zn[2] / best.c), y: zn[1] + (Math.floor(k / best.c) + 0.5) * (zn[3] / best.rw), z: Math.min(G2.z, best.sz) });
    });
    order.forEach((i, k) => {
      const o = L[i],
        s = G2.slots[k];
      o.hs = s;
      if (o.lock) {
        [o.tx, o.ty] = at(o.p);
        o.tz = G2.z;
      } else {
        o.tx = s.x;
        o.ty = s.y;
        o.tz = s.z;
        o.free = 0;
      }
      if (!st.laid) (o.x = G2.w / 2), (o.y = G2.h / 2), (o.z = o.tz);
      else (o.x = o.tx), (o.y = o.ty), (o.z = o.tz);
    });
    st.laid = 1;
  };
  // centro da peça no lugar certo
  const at = (p) => [G2.bx + (p.hx + p.w / 2) * G2.z, G2.by + (p.hy + p.h / 2) * G2.z];
  const loose = () => order.filter((i) => !L[i].lock);
  const snapR = () => Math.min(cut.cw, cut.ch) * G2.z * (cfg.ghost == 0 ? 0.24 : cfg.ghost == 1 ? 0.3 : 0.38);
  const perto = (o) => {
    const [x, y] = at(o.p);
    return Math.hypot(o.x - x, o.y - y) < snapR();
  };
  const say = (t, c) => {
    tip.textContent = t;
    tip.className = "jg-tip on" + (c ? " " + c : "");
    st.tipT = 2.4;
  };
  const upd = () => {
    box.querySelector(".jg-n").innerHTML = `<i>${Array.from({ length: N }, (_, k) => `<u class="${k < st.ok ? "on" : ""}"></u>`).join("")}</i><b>${st.ok}/${N}</b>`;
    (cfg.parts || []).forEach((p, i) => {
      const n = cfg.parts.length,
        full = L.every((o) => o.lock || Math.floor((o.p.col / cut.cols) * n) != i),
        e = box.querySelector(`.jg-pt[data-i="${i}"]`);
      if (full && e && !e.classList.contains("on")) {
        e.classList.add("on");
        e.innerHTML = `<b aria-hidden=true>${p.ic}</b><span><small>${jgEsc(p.n)}</small>${jgEsc(p.v)}</span>`;
        p.ok = 1;
      }
    });
  };
  const spark = (x, y, n, c) => {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * 6.28,
        v = 40 + Math.random() * 130;
      st.fx.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 40, l: 0.5 + Math.random() * 0.4, c: c || ["#ffd24a", "#ffffff", "#ff4fa8", "#7dff9a"][i % 4] });
    }
  };
  const lock = (o) => {
    o.lock = 1;
    [o.tx, o.ty] = at(o.p);
    o.tz = G2.z;
    o.pop = 0.3;
    st.ok++;
    st.cb++;
    st.idle = 0;
    st.hint = null;
    zi = zi.filter((i) => i != o.p.id);
    zi.unshift(o.p.id);
    spark(o.tx, o.ty, 14);
    jgSnd("hit");
    if (st.tut == 1) (st.tut = 2), say("ENCAIXOU! É só isso. Agora as outras.", "ok");
    else say(st.cb >= 3 ? `ENCAIXOU! ${st.cb} seguidas!` : "ENCAIXOU!", "ok");
    upd();
    if (st.ok == N) win();
  };
  const drop = (o) => {
    st.held = null;
    if (perto(o)) return lock(o);
    const on = o.x > G2.bx - 10 && o.x < G2.bx + cut.W * G2.z + 10 && o.y > G2.by - 10 && o.y < G2.by + cut.H * G2.z + 10;
    if (on) {
      // testou no lugar errado: a peça treme e fica solta por cima do tabuleiro
      o.free = 1;
      o.tx = o.x;
      o.ty = o.y;
      o.tz = G2.z;
      o.bad = 0.5;
      st.err++;
      st.cb = 0;
      jgSnd("miss");
      say("Não encaixa aí. Tente outro lugar.", "no");
    } else {
      o.free = 0;
      o.tx = o.hs.x;
      o.ty = o.hs.y;
      o.tz = o.hs.z;
      jgSnd("tick");
    }
  };
  const grab = (o) => {
    st.held = o;
    st.sel = o.p.id;
    st.moved = 1;
    st.idle = 0;
    if (st.tipT > 0.2) st.tipT = 0.2; // com a peça na mão, nada por cima do tabuleiro
    o.tz = G2.z;
    zi = zi.filter((i) => i != o.p.id);
    zi.push(o.p.id);
    jgSnd("tick");
  };
  const win = () => {
    st.end = 1;
    st.glow = 0.001;
    say(cfg.win || "CENÁRIO MONTADO!", "ok");
    jgSnd("win");
    if (cfg.mode) jgMark(cfg.mode);
    for (let k = 0; k < 5; k++) setTimeout(() => spark(G2.bx + Math.random() * cut.W * G2.z, G2.by + Math.random() * cut.H * G2.z, 18), k * 160);
    box.querySelector(".jg-hint").hidden = true;
    const b = box.querySelector(".jg-go");
    b.hidden = false;
    setTimeout(() => b.focus({ preventScroll: true }), 30);
  };
  const finish = (auto) => {
    if (st.fim) return;
    st.fim = 1;
    window.removeEventListener("pointermove", mv, true);
    window.removeEventListener("pointerup", up, true);
    window.removeEventListener("pointercancel", up, true);
    const frac = st.ok / N,
      sp = cfg.time ? Math.max(0, st.t / cfg.time) : 1,
      prod = Math.round(Math.max(0, Math.min(100, 70 * frac + (frac == 1 ? 12 + 13 * Math.min(1, sp * 1.7) : 0) + 5 * Math.max(0, 1 - st.err / N) - st.hints * 2)));
    done({ frac, err: st.err, hints: st.hints, t: st.t0, n: N, ok: st.ok, prod, auto: !!auto });
  };
  const hint = () => {
    if (st.end) return;
    const i = st.sel >= 0 && !L[st.sel].lock ? st.sel : loose()[0];
    if (i == null) return;
    st.hint = { i, t: 2.2 };
    st.hints++;
    st.idle = 0;
    jgSnd("tick");
  };
  // ---- mouse ----
  const pos = (e) => {
    const r = cv.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  };
  const hit = (x, y) => {
    let near = null,
      nd = 1e9;
    for (let k = zi.length - 1; k >= 0; k--) {
      const o = L[zi[k]];
      if (o.lock) continue;
      const px = Math.floor((x - o.x) / o.z + o.p.w / 2),
        py = Math.floor((y - o.y) / o.z + o.p.h / 2);
      if (px >= 0 && py >= 0 && px < o.p.w && py < o.p.h && o.p.mask[py * o.p.w + px]) return o;
      const d = Math.hypot(x - o.x, y - o.y);
      if (d < nd) (nd = d), (near = o);
    }
    return nd < 26 ? near : null; // dedo gordo
  };
  let off = [0, 0];
  const mv = (e) => {
    if (!st.held || st.kb) return;
    const [x, y] = pos(e);
    st.held.x = st.held.tx = Math.max(10, Math.min(G2.w - 10, x + off[0]));
    st.held.y = st.held.ty = Math.max(10, Math.min(G2.h - 10, y + off[1]));
    e.preventDefault();
  };
  const up = () => {
    if (!st.held || st.kb) return;
    drop(st.held);
  };
  cv.addEventListener("pointerdown", (e) => {
    if (st.end || st.fim) return;
    e.preventDefault();
    const [x, y] = pos(e),
      o = hit(x, y);
    if (st.kb && st.held) (st.kb = null), drop(st.held);
    if (!o) return;
    grab(o);
    const k = G2.z / o.z;
    off = [(o.x - x) * k, (o.y - y) * k]; 
    o.z = G2.z;
    mv(e);
  });
  cv.addEventListener("pointermove", (e) => {
    if (st.held || st.end) return;
    const o = hit(...pos(e));
    cv.style.cursor = o ? "grab" : "default";
    if (o) st.sel = o.p.id;
  });
  window.addEventListener("pointermove", mv, { capture: true, passive: false });
  window.addEventListener("pointerup", up, true);
  window.addEventListener("pointercancel", up, true);
  box.querySelector(".jg-hint").onclick = hint;
  box.querySelector(".jg-go").onclick = () => finish();
  // ---- desenho ----
  const draw = (dt) => {
    lay();
    if (!G2.w) return;
    const dp = G2.dp,
      z = G2.z;
    X.setTransform(dp, 0, 0, dp, 0, 0);
    X.imageSmoothingEnabled = false;
    X.clearRect(0, 0, G2.w, G2.h);
    const bw = cut.W * z,
      bh = cut.H * z,
      R0 = (c, a, b, w, h) => ((X.fillStyle = c), X.fillRect(a, b, w, h));
    // moldura de camarim com lâmpadas
    R0("#0b0214", G2.bx - 14, G2.by - 14, bw + 28, bh + 28);
    R0("#c8801a", G2.bx - 11, G2.by - 11, bw + 22, bh + 22);
    R0("#ffd24a", G2.bx - 11, G2.by - 11, bw + 22, 4);
    R0("#0b0214", G2.bx - 4, G2.by - 4, bw + 8, bh + 8);
    const on = Math.floor(st.t0 * 3);
    for (let x = 0, k = 0; x < bw + 8; x += 22, k++) {
      R0((k + on) % 3 ? "#fff6c8" : "#a86a10", G2.bx - 4 + x, G2.by - 10, 5, 5);
      R0((k + on) % 3 ? "#fff6c8" : "#a86a10", G2.bx - 4 + x, G2.by + bh + 5, 5, 5);
    }
    R0("#241038", G2.bx, G2.by, bw, bh);
    // ajuda do fundo: 2 = foto apagada e recorte · 1 = recorte · 0 = nada
    if (cfg.ghost) {
      X.globalAlpha = cfg.ghost == 2 ? 0.2 : 0.07;
      X.drawImage(cfg.img, G2.bx, G2.by, bw, bh);
      X.globalAlpha = 0.24;
      X.drawImage(cut.seam, G2.bx, G2.by, bw, bh);
      X.globalAlpha = 1;
    }
    // a foto pronta, em miniatura, no canto do tabuleiro vazio
    const piece = (o, k) => {
      const p = o.p,
        s = o.z * (1 + (o.pop > 0 ? 0.12 * Math.sin((o.pop / 0.3) * 3.14) : 0)),
        sh = o.bad > 0 ? Math.sin(o.bad * 50) * 5 : 0,
        x = Math.round((o.x - (p.w * s) / 2 + sh) * dp) / dp,
        y = Math.round((o.y - (p.h * s) / 2) * dp) / dp;
      if (!o.lock) {
        const h2 = st.held == o ? 10 : 4;
        X.globalAlpha = 0.45;
        X.filter = "brightness(0)";
        X.drawImage(p.c, x + h2 * 0.6, y + h2, p.w * s, p.h * s);
        X.filter = "none";
        X.globalAlpha = 1;
        const lit = st.held == o || (st.sel == p.id && !st.held) || (st.hint && st.hint.i == p.id);
        if (lit || o.bad > 0) {
          X.save();
          X.globalAlpha = 0.9;
          for (const [a, b] of [[-2, 0], [2, 0], [0, -2], [0, 2]]) X.drawImage(o.bad > 0 ? tint(p, "#ff4d5e") : tint(p, "#ffd24a"), x + a, y + b, p.w * s, p.h * s);
          X.restore();
        }
      }
      X.drawImage(p.c, x, y, p.w * s, p.h * s);
    };
    const slot = (o, c, a) => {
      const [x, y] = at(o.p);
      X.globalAlpha = a;
      X.drawImage(tint(o.p, c), Math.round((x - (o.p.w * z) / 2) * dp) / dp, Math.round((y - (o.p.h * z) / 2) * dp) / dp, o.p.w * z, o.p.h * z);
      X.globalAlpha = 1;
    };
    zi.forEach((i) => L[i].lock && piece(L[i]));
    if (st.end) {
      // pronto: some a costura e a arte acende
      st.glow += dt;
      X.globalAlpha = Math.min(1, st.glow * 1.6);
      X.drawImage(cfg.img, G2.bx, G2.by, bw, bh);
      X.globalAlpha = 1;
      const u = (st.glow * 0.9) % 2.4;
      if (u < 1) {
        X.save();
        X.beginPath();
        X.rect(G2.bx, G2.by, bw, bh);
        X.clip();
        X.globalAlpha = 0.35;
        X.fillStyle = "#ffffff";
        X.beginPath();
        const sx = G2.bx - 80 + u * (bw + 160);
        X.moveTo(sx, G2.by);
        X.lineTo(sx + 40, G2.by);
        X.lineTo(sx, G2.by + bh);
        X.lineTo(sx - 40, G2.by + bh);
        X.fill();
        X.restore();
      }
    }
    // o vão certo acende quando a peça chega perto (o "ímã") ou quando você pede dica
    if (st.held && perto(st.held)) slot(st.held, "#7dff9a", 0.55 + 0.25 * Math.sin(st.t0 * 14));
    if (st.hint) slot(L[st.hint.i], "#ffd24a", 0.35 + 0.35 * Math.sin(st.t0 * 9));
    if (st.tut == 1 && !st.held) slot(L[st.tutI], "#ffd24a", 0.3 + 0.25 * Math.sin(st.t0 * 5));
    zi.forEach((i) => !L[i].lock && piece(L[i]));
    // primeira vez: a mão mostra o gesto
    if (st.tut == 1 && !st.held) {
      const o = L[st.tutI],
        [x, y] = at(o.p),
        u = (st.t0 % 2.2) / 2.2,
        k = Math.min(1, Math.max(0, (u - 0.2) / 0.55)),
        hx = o.x + (x - o.x) * k,
        hy = o.y + (y - o.y) * k;
      X.globalAlpha = u > 0.9 ? 0.2 : 0.55;
      X.drawImage(o.p.c, hx - (o.p.w * z) / 2, hy - (o.p.h * z) / 2, o.p.w * z, o.p.h * z);
      X.globalAlpha = 1;
      X.font = "40px VT323, serif";
      X.textAlign = "center";
      X.fillText(u < 0.2 || u > 0.8 ? "🖐️" : "✊", hx, hy + 16);
    }
    st.fx = st.fx.filter((p) => {
      p.l -= dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 260 * dt;
      if (p.l > 0) R0(p.c, Math.round(p.x), Math.round(p.y), 5, 5);
      return p.l > 0;
    });
  };
  const tint = (p, c) => {
    p.tn = p.tn || {};
    if (p.tn[c]) return p.tn[c];
    const k = document.createElement("canvas");
    k.width = p.w;
    k.height = p.h;
    const g = k.getContext("2d");
    g.drawImage(p.s, 0, 0);
    g.globalCompositeOperation = "source-in";
    g.fillStyle = c;
    g.fillRect(0, 0, p.w, p.h);
    return (p.tn[c] = k);
  };
  st.tutI = order.find((i) => cut.P[i].col == Math.floor(cut.cols / 2)) ?? order[0];
  upd();
  if (st.tut) say("Clique na peça, segure e arraste até o lugar dela.");
  else say("Arraste as peças até o tabuleiro com o mouse.");
  st.tipT = 99;
  return {
    st,
    L,
    at,
    close: () => ((st.fim = 1), box.remove()),
    key(k, ev) {
      if (st.fim) return 1;
      const ok = k == "e" || k == " " || k == "enter",
        d = { arrowleft: [-1, 0], a: [-1, 0], arrowright: [1, 0], d: [1, 0], arrowup: [0, -1], w: [0, -1], arrowdown: [0, 1], s: [0, 1] }[k];
      if (st.end) {
        if (ok && st.glow > 0.7 && !(ev && ev.repeat)) finish();
        return ok || d ? 1 : 0;
      }
      if (k == "h") return hint(), 1;
      if (d && !st.kb) {
        // escolhe a peça solta mais próxima naquela direção
        const c = st.sel >= 0 && !L[st.sel].lock ? L[st.sel] : null;
        let b = null,
          bs = 1e9;
        loose().forEach((i) => {
          const o = L[i];
          if (o == c) return;
          const vx = c ? o.x - c.x : o.x,
            vy = c ? o.y - c.y : o.y,
            f = c ? vx * d[0] + vy * d[1] : 1,
            q = Math.abs(vx * d[1]) + Math.abs(vy * d[0]);
          if (f > 4 || !c) {
            const s = f + q * 2.2;
            if (s < bs) (bs = s), (b = i);
          }
        });
        if (b != null) (st.sel = b), jgSnd("tick");
        st.idle = 0;
        return 1;
      }
      if (d && st.kb) {
        const o = st.held,
          kb = st.kb;
        kb[0] = Math.max(0, Math.min(cut.cols - 1, kb[0] + d[0]));
        kb[1] = Math.max(0, Math.min(cut.rows - 1, kb[1] + d[1]));
        o.tx = G2.bx + (kb[0] + 0.5) * cut.cw * G2.z + (o.p.hx + o.p.w / 2 - (o.p.col + 0.5) * cut.cw) * G2.z;
        o.ty = G2.by + (kb[1] + 0.5) * cut.ch * G2.z + (o.p.hy + o.p.h / 2 - (o.p.row + 0.5) * cut.ch) * G2.z;
        jgSnd("tick");
        return 1;
      }
      if (ok) {
        if (ev && ev.repeat) return 1;
        if (st.kb) {
          const o = st.held;
          o.x = o.tx;
          o.y = o.ty;
          st.kb = null;
          drop(o);
          if (o.lock) {
            const l = loose();
            st.sel = l.length ? l[0] : -1;
          }
        } else if (st.sel >= 0 && !L[st.sel].lock) {
          grab(L[st.sel]);
          st.kb = [Math.floor(cut.cols / 2), Math.floor(cut.rows / 2)];
          this.key("", null);
          const o = st.held;
          o.tx = G2.bx + (st.kb[0] + 0.5) * cut.cw * G2.z + (o.p.hx + o.p.w / 2 - (o.p.col + 0.5) * cut.cw) * G2.z;
          o.ty = G2.by + (st.kb[1] + 0.5) * cut.ch * G2.z + (o.p.hy + o.p.h / 2 - (o.p.row + 0.5) * cut.ch) * G2.z;
        } else st.sel = loose()[0];
        return 1;
      }
      if ((k == "backspace" || k == "x") && st.kb) {
        const o = st.held;
        st.kb = null;
        st.held = null;
        o.tx = o.hs.x;
        o.ty = o.hs.y;
        o.tz = o.hs.z;
        return 1;
      }
      return 0;
    },
    tick(dt) {
      if (st.fim) return;
      st.t0 += dt;
      st.idle += dt;
      L.forEach((o) => {
        const k = Math.min(1, dt * (o.lock ? 26 : 16));
        if (st.held != o || st.kb) {
          o.x += (o.tx - o.x) * k;
          o.y += (o.ty - o.y) * k;
        }
        o.z += (o.tz - o.z) * k;
        if (o.pop > 0) o.pop -= dt;
        if (o.bad > 0) o.bad -= dt;
      });
      if (st.hint && (st.hint.t -= dt) <= 0) st.hint = null;
      // quem travou recebe uma dica de graça
      if (!st.end && st.idle > 14 && st.moved) {
        hint();
        st.hints--;
      }
      if (st.tipT > 0 && st.tipT < 90 && (st.tipT -= dt) <= 0 && !st.end) tip.className = "jg-tip";
      if (cfg.time && st.moved && !st.end) {
        st.t -= dt;
        const b = box.querySelector(".jg-time i");
        if (b) {
          b.style.transform = `scaleX(${Math.max(0, st.t / cfg.time)})`;
          b.className = st.t < cfg.time * 0.25 ? "low" : "";
        }
        if (st.t <= 0) return finish(1);
      }
      draw(dt);
    },
  };
}

// ---------- 3. ligação com humor e atuação ----------
// sorteia montagens completas e fica com uma das que mais combinam; se o cenário ficar pela metade,
// as partes não reveladas caem para a opção que menos combina (a queen entra no palco improvisando)
function jgMesa(g, cfg, done) {
  const SL = cfg.slots,
    by = (k) => cfg.pieces.filter((p) => p.k == k),
    sem = (o, k) => {
      const c = Object.assign({}, o);
      delete c[k];
      return c;
    },
    fitOf = (o, k) => {
      try {
        const f = cfg.fit(k, o[k], sem(o, k));
        return f == null ? 2 : f;
      } catch (e) {
        return 2;
      }
    },
    nota = (o) => SL.reduce((a, s) => a + fitOf(o, s.k), 0) / SL.length / 3;
  const C = [];
  for (let i = 0; i < 90; i++) {
    const o = {};
    SL.forEach((s) => (o[s.k] = P(by(s.k))));
    // montar tudo rende o melhor roteiro: opções fracas (custo 0, "sem graça") perdem no desempate
    C.push([nota(o) + SL.reduce((x, q) => x + (o[q.k].cost ? 0.02 * o[q.k].cost : -0.5), 0), o]);
  }
  C.sort((a, b) => b[0] - a[0]);
  const best = C[Math.floor(Math.random() * 6)][1],
    d = S.dif || 0,
    [cols, rows] = cfg.mini ? [[4, 2], [4, 3], [5, 3]][d] : [[4, 3], [5, 3], [6, 4]][d],
    first = !jgSeen("prova");
  const parts = SL.map((s) => ({ ic: best[s.k].ic, n: s.n, v: best[s.k].n }));
  const J = jgOpen(
    h7Root(g, "qz"),
    {
      img: jgArt(cfg.art, { par: cfg.par != null ? cfg.par : best.tema && best.tema.x.qi }),
      cols,
      rows,
      ghost: 2 - d,
      title: cfg.n,
      brief: cfg.brief,
      time: Math.round(cols * rows * (cfg.mini ? 9 : 10) * (first ? 1.5 : 1)),
      parts,
      tut: first,
      mode: "prova",
      cta: "🎬 Gravar!",
    },
    (r) => {
      const pl = Object.assign({}, best);
      SL.forEach((s, i) => {
        if (parts[i].ok || r.frac == 1) return;
        const L = by(s.k)
          .map((p) => [fitOf(Object.assign({}, pl, { [s.k]: p }), s.k), p])
          .sort((a, b) => a[0] - b[0]);
        pl[s.k] = L[0][1];
      });
      const fits = {};
      SL.forEach((s) => (fits[s.k] = fitOf(pl, s.k)));
      done({ pl, fits, fitAvg: nota(pl), q: r.frac, orc: r.prod, prod: r.prod, auto: r.auto, slots: SL, jg: r });
    },
  );
  return J;
}
// o cenário montado, no resultado da prova
function jgStrip(res) {
  if (!res || !res.jg) return "";
  const j = res.jg;
  return `<div class=jg-strip aria-label="cenário montado"><span class=jg-sum>🧩 Cenário <b>${j.ok}/${j.n}</b> ${j.frac == 1 ? "completo!" : "peças · o resto foi improviso"}</span>${res.slots.map((s) => `<span class=jg-sp><small>${jgEsc(s.n)}</small>${res.pl[s.k].ic} ${jgEsc(res.pl[s.k].n)}</span>`).join("")}</div>`;
}

// ---------- 4. as artes (240×150) ----------
function jgArt(kind, o) {
  o = o || {};
  const c = document.createElement("canvas");
  c.width = 240;
  c.height = 150;
  const X = c.getContext("2d");
  X.imageSmoothingEnabled = false;
  const me = Q[S.me],
    lk = S.lk || null,
    par = Q[o.par] || Q[S.qs.find((i) => i != S.me)] || me,
    // queen em escala k, com contorno escuro para destacar do fundo
    queen = (q, x, y, k, dir, fr, o2, gray) => {
      try {
        const s = sprC(q, dir || 0, fr || 0, o2);
        X.save();
        X.filter = "brightness(0)";
        [[-1, 0], [1, 0], [0, -1]].forEach(([a, b]) => X.drawImage(s, x + a, y + b, 32 * k, 64 * k));
        X.filter = gray ? "grayscale(1) sepia(.4) hue-rotate(60deg)" : "none";
        X.drawImage(s, x, y, 32 * k, 64 * k);
        X.restore();
      } catch (e) {}
    },
    grad = (y0, y1, a, b) => {
      for (let y = y0; y < y1; y++) F(X, 0, y, 240, 1, mixc(a, b, (y - y0) / (y1 - y0)));
    },
    rays = (cx, cy, cs) => {
      for (let y = 0; y < 150; y++)
        for (let x = 0; x < 240; x++) {
          const k = Math.floor(((Math.atan2(y - cy, x - cx) + 3.1416) / 6.2832) * 24) % cs.length;
          F(X, x, y, 1, 1, cs[k]);
        }
    },
    head = (x, y, s) => {
      wkDisc(X, x, y, 7, "#0c0214");
      F(X, x - 9, y + 5, 19, 12, "#0c0214");
      wkDisc(X, x, y, 6, HRH[s % HRH.length]);
      F(X, x - 8, y + 6, 17, 12, ["#ff2bd6", "#4a8cff", "#3ddc97", "#ffd24a", "#7b2cff"][s % 5]);
    };
  if (kind == "novela") {
    // salão da mansão ao pôr do sol
    grad(0, 104, "#5a1440", "#a82a5a");
    for (let x = 0; x < 240; x += 14) {
      F(X, x, 0, 6, 104, "#8a1c4e");
      for (let y = 6; y < 100; y += 16) {
        F(X, x + 9, y, 2, 2, "#ffd24a");
        F(X, x + 8, y + 2, 4, 1, "#ffd24a");
      }
    }
    F(X, 0, 96, 240, 8, "#5a2a14");
    F(X, 0, 96, 240, 1, "#e0a050");
    // janela
    F(X, 78, 6, 84, 84, "#3a1408");
    F(X, 80, 8, 80, 80, "#ffd24a");
    for (let y = 11; y < 85; y++) F(X, 83, y, 74, 1, mixc("#ff7a4d", "#ffe08a", (y - 11) / 74));
    wkDisc(X, 120, 56, 16, "#fff6c8");
    for (let x = 83; x < 157; x++) F(X, x, 74 - Math.round(Math.sin(x * 0.12) * 4), 1, 12 + Math.round(Math.sin(x * 0.12) * 4), "#7a2a5a");
    F(X, 119, 11, 2, 74, "#3a1408");
    F(X, 83, 44, 74, 2, "#3a1408");
    s4Curtain(X, 66, 4, 22, 94, "#4a0620", "#e0245e", 6);
    s4Curtain(X, 152, 4, 22, 94, "#4a0620", "#e0245e", 6);
    F(X, 60, 0, 120, 6, "#ffd24a");
    // lustre
    F(X, 119, 6, 2, 8, "#ffd24a");
    for (let k = -3; k <= 3; k++) {
      F(X, 119 + k * 6, 16 - Math.abs(k), 2, 6, "#fff6dc");
      F(X, 118 + k * 6, 22 - Math.abs(k), 4, 2, "#ffd24a");
      F(X, 119 + k * 6, 25, 1, 4, "#bfe8ff");
    }
    // retrato da família
    F(X, 14, 14, 40, 48, "#3a1408");
    F(X, 16, 16, 36, 44, "#ffd24a");
    F(X, 19, 19, 30, 38, "#2a4a5a");
    try {
      X.drawImage(sprC(par, 0, 0, null), 4, 2, 24, 30, 20, 20, 28, 37);
    } catch (e) {}
    // escadaria
    for (let k = 0; k < 7; k++) {
      F(X, 182 + k * 8, 96 - k * 11, 60, 12, k % 2 ? "#7a3a1c" : "#6a3016");
      F(X, 182 + k * 8, 96 - k * 11, 60, 2, "#e0a050");
      F(X, 184 + k * 8, 74 - k * 11, 2, 24, "#ffd24a");
    }
    grad(104, 150, "#7a3a1c", "#3a1408");
    for (let y = 104; y < 150; y += 9) F(X, 0, y, 240, 1, "#4a1c0c");
    s4PEll(X, 120, 136, 96, 18, "#ffd24a");
    s4PEll(X, 120, 136, 92, 16, "#c01f5a");
    s4PEll(X, 120, 136, 78, 12, "#e0407a", 1);
    queen(me, 48, 22, 2, 2, 0, lk);
    queen(par, 126, 24, 2, 1, 0, null);
  } else if (kind == "terror") {
    grad(0, 150, "#0c0a2a", "#2a4a4a");
    for (let n = 0; n < 60; n++) F(X, (n * 53) % 240, (n * 29) % 70, 1, 1, n % 4 ? "#8aa0d8" : "#ffffff");
    wkDisc(X, 184, 34, 25, "#8a7a4a");
    wkDisc(X, 184, 34, 23, "#fff2c0");
    [[176, 26, 5], [192, 40, 6], [188, 22, 3]].forEach(([x, y, r]) => wkDisc(X, x, y, r, "#e8d490"));
    // casarão
    F(X, 24, 46, 92, 70, "#140a24");
    for (let k = 0; k < 24; k++) F(X, 16 + k * 2, 46 - k, 108 - k * 4, 1, "#241238");
    F(X, 34, 16, 18, 40, "#1c0e30");
    for (let k = 0; k < 12; k++) F(X, 32 + k, 16 - k, 22 - k * 2, 1, "#30184a");
    [[38, 26], [34, 58], [58, 58], [92, 58], [34, 84], [92, 84]].forEach(([x, y], n) => {
      F(X, x - 1, y - 1, 12, 16, "#0c0614");
      F(X, x, y, 10, 14, n % 3 == 1 ? "#4a3a20" : "#ffc84a");
      F(X, x + 4, y, 2, 14, "#140a24");
      F(X, x, y + 6, 10, 2, "#140a24");
    });
    F(X, 60, 84, 20, 32, "#0c0614");
    F(X, 62, 86, 16, 30, "#4a1430");
    // árvore seca
    for (let y = 40; y < 128; y++) F(X, 214 + Math.round(Math.sin(y * 0.09) * 3), y, 9, 1, "#120a1c");
    [[214, 60, -1], [220, 50, 1], [214, 78, -1], [220, 70, 1]].forEach(([x, y, d]) => {
      for (let k = 0; k < 26; k++) F(X, x + d * k, y - Math.round(k * 0.7 + Math.sin(k * 0.5) * 2), 3, 3, "#120a1c");
    });
    // morcegos
    [[136, 24], [156, 48], [128, 50], [98, 12]].forEach(([x, y]) => {
      F(X, x, y, 3, 4, "#0c0614");
      for (let k = 1; k < 9; k++) {
        F(X, x + 1 + k, y - Math.round(Math.sin(k * 0.5) * 3), 1, 4, "#0c0614");
        F(X, x + 1 - k, y - Math.round(Math.sin(k * 0.5) * 3), 1, 4, "#0c0614");
      }
    });
    grad(114, 150, "#1c3a2a", "#0c1a14");
    [[14, 116], [92, 122], [206, 120]].forEach(([x, y]) => {
      F(X, x, y - 14, 20, 24, "#0c0614");
      F(X, x + 1, y - 13, 18, 22, "#7a8a9a");
      wkDisc(X, x + 9, y - 13, 9, "#7a8a9a");
      F(X, x + 8, y - 14, 3, 10, "#4a5a6a");
      F(X, x + 5, y - 11, 9, 3, "#4a5a6a");
    });
    const zq = { n: "z", o: Object.assign(typeof ro == "function" ? ro() : {}, { k: 13, wc: 9, ws: 3, oc: 9, ft: 8, ec: 0, et: 0 }) };
    queen(zq, 128, 26, 2, 1, 1, null, 1);
    queen(me, 60, 24, 2, 2, 0, lk);
    for (let n = 0; n < 7; n++) {
      X.globalAlpha = 0.28;
      s4PEll(X, (n * 41) % 240, 134 + (n % 3) * 6, 46, 6, "#c8f0e0");
    }
    X.globalAlpha = 1;
  } else if (kind == "imita") {
    // auditório de TV
    rays(120, 74, ["#ff5fa8", "#ff8ac8", "#7b2cff", "#a86aff"]);
    F(X, 0, 0, 240, 20, "#1a0626");
    for (let x = 6; x < 240; x += 12) wkDisc(X, x, 10, 4, (x / 12) % 2 | 0 ? "#ffd24a" : "#fff6c8");
    F(X, 26, 26, 188, 26, "#14031c");
    F(X, 28, 28, 184, 22, "#ffd24a");
    F(X, 31, 31, 178, 16, "#c01f5a");
    ntext(X, "QUEM É ELA?", 120, 44, 11, "#ffffff");
    [22, 182].forEach((x) => {
      F(X, x, 60, 36, 46, "#14031c");
      F(X, x + 2, 62, 32, 42, "#2fd4c4");
      ntext(X, "?", x + 19, 92, 22, "#ffffff");
    });
    grad(110, 150, "#4a1a8a", "#1c0a3a");
    s4PEll(X, 120, 134, 90, 16, "#ffd24a");
    s4PEll(X, 120, 134, 86, 14, "#7b2cff");
    queen(me, 88, 30, 2, 0, 3, lk);
    [18, 46, 190, 220].forEach((x, n) => head(x, 134, n + 2));
  } else if (kind == "roast" || kind == "veneno") {
    const v = kind == "veneno";
    grad(0, 110, v ? "#0a2a1a" : "#2a0808", v ? "#1c5a3a" : "#7a1c10");
    for (let y = 0; y < 108; y += 9) for (let x = (y / 9) % 2 ? -9 : 0; x < 240; x += 18) {
      F(X, x, y, 17, 8, v ? "#144a30" : "#5a1810");
      F(X, x, y, 17, 1, v ? "#2a7a50" : "#8a2c1c");
    }
    // trono
    F(X, 128, 20, 76, 104, "#14031c");
    F(X, 130, 22, 72, 100, "#ffd24a");
    F(X, 137, 30, 58, 74, v ? "#2a9a5a" : "#c01f3a");
    for (let y = 36; y < 100; y += 12) for (let x = 143; x < 194; x += 12) F(X, x, y, 2, 2, "#ffe9a0");
    [[130, 14], [165, 6], [200, 14]].forEach(([x, y]) => wkDisc(X, x, y + 6, 6, "#ffd24a"));
    if (v) {
      // serpente enrolada no trono
      for (let k = 0; k < 90; k++) {
        const x = 118 + k,
          y = 104 + Math.round(Math.sin(k * 0.16) * 9);
        F(X, x, y - 1, 3, 11, "#0a2a14");
        F(X, x, y, 3, 9, k % 8 < 4 ? "#7dff5a" : "#3ab03a");
      }
      wkDisc(X, 212, 98, 9, "#0a2a14");
      wkDisc(X, 212, 98, 8, "#7dff5a");
      F(X, 214, 95, 3, 3, "#e0103a");
      F(X, 220, 100, 9, 2, "#e0103a");
    } else
      for (let n = 0; n < 24; n++) {
        const x = n * 10,
          h = 16 + ((n * 7) % 14);
        for (let k = 0; k < h; k++) F(X, x + Math.round((k / h) * 5), 124 - k, Math.max(1, Math.round(11 * (1 - k / h))), 1, k < h * 0.4 ? "#ffd24a" : k < h * 0.75 ? "#ff8a2a" : "#e0303a");
      }
    grad(118, 150, v ? "#0c2a1a" : "#3a0c08", "#14031c");
    ntext(X, v ? "VENENO" : "ROAST", 62, 24, 13, "#ffffff", v ? "#7dff5a" : "#ff5a2a");
    queen(par, 134, 28, 2, 0, 0, null);
    queen(me, 30, 26, 2, 2, 3, lk);
  } else if (kind == "poster") {
    // o pôster da temporada: a jogadora é a estrela
    rays(120, 80, ["#ff2b8a", "#ff5fa8", "#ffd24a", "#ff8a3d"]);
    wkDisc(X, 120, 78, 58, "#14031c");
    wkDisc(X, 120, 78, 56, "#ffd24a");
    wkDisc(X, 120, 78, 51, "#5a18a0");
    wkDisc(X, 120, 78, 44, "#7b2cff");
    for (let n = 0; n < 34; n++) F(X, 78 + ((n * 37) % 84), 36 + ((n * 23) % 84), 2, 2, ["#ffffff", "#ffd24a", "#ff9bf0"][n % 3]);
    [[24, 30], [214, 34], [30, 104], [208, 100]].forEach(([x, y], n) => {
      wkStar(X, x, y, 17, "#14031c");
      wkStar(X, x, y, 14, n % 2 ? "#2fd4c4" : "#ffffff");
    });
    queen(me, 88, 14, 2, 0, 0, lk);
    F(X, 0, 124, 240, 26, "#14031c");
    F(X, 0, 126, 240, 22, "#ff2b8a");
    F(X, 0, 126, 240, 2, "#ffd24a");
    F(X, 0, 146, 240, 2, "#ffd24a");
    const nm = String(me.n).split(" ")[0].toUpperCase();
    ntext(X, nm, 120, 143, Math.min(14, Math.floor(210 / nm.length)), "#ffffff");
  } else if (kind == "comercial" || kind == "marca") {
    // estúdio de anúncio: o produto gigante brilhando
    const mk = kind == "marca",
      [a, b, d] = mk ? ["#5a18a0", "#ff4fa8", "#ffd24a"] : ["#0a6a9a", "#2fd4c4", "#ff2b8a"];
    rays(166, 74, [a, shd(a, -2), a, b]);
    F(X, 0, 118, 240, 32, "#14031c");
    F(X, 0, 120, 240, 30, d);
    for (let x = 0; x < 240; x += 16) F(X, x, 120, 8, 30, shd(d, -1));
    wkDisc(X, 166, 72, 48, "#14031c");
    wkDisc(X, 166, 72, 46, "#fff6e8");
    wkDisc(X, 166, 72, 40, mk ? "#ffb0dc" : "#c8f4ff");
    if (mk) {
      // batom
      F(X, 148, 70, 36, 50, "#14031c");
      F(X, 150, 72, 32, 46, "#ffd24a");
      F(X, 150, 72, 6, 46, "#fff2b0");
      F(X, 176, 72, 6, 46, "#c8801a");
      F(X, 153, 30, 26, 42, "#14031c");
      for (let y = 0; y < 38; y++) F(X, 155, 34 + y, Math.min(22, 8 + y * 2), 1, y < 14 ? "#ff5f8a" : "#e0143c");
      F(X, 157, 44, 4, 26, "#ff9ab8");
    } else {
      // spray de laquê
      F(X, 146, 50, 40, 72, "#14031c");
      F(X, 148, 52, 36, 68, "#ff2b8a");
      F(X, 148, 52, 7, 68, "#ff9ac8");
      F(X, 177, 52, 7, 68, "#a80a50");
      F(X, 154, 34, 24, 16, "#14031c");
      F(X, 156, 36, 20, 14, "#ffd24a");
      F(X, 148, 78, 36, 20, "#ffffff");
      wkStar(X, 166, 88, 9, "#ffd24a");
      for (let n = 0; n < 26; n++) wkDisc(X, 152 - n * 1.6, 40 + Math.sin(n * 2.1) * (2 + n * 0.5), 1 + (n % 3), "#ffffff");
    }
    [[122, 22], [214, 26], [218, 108], [118, 104]].forEach(([x, y]) => wkStar(X, x, y, 9, "#ffffff"));
    ntext(X, mk ? "BRILHO" : "FIXA!", 62, 22, 13, "#ffffff", d);
    queen(me, 28, 26, 2, 2, 3, lk);
  } else if (kind == "cozinha") {
    // cozinha de TV: azulejo, armários, fogão com panela fumegando
    grad(0, 100, "#ffb84a", "#ff8a3d");
    for (let y = 30; y < 98; y += 11) for (let x = 0; x < 240; x += 11) F(X, x, y, 10, 10, (x + y) % 2 ? "#fff2d8" : "#ffd9a0");
    F(X, 0, 0, 240, 28, "#0a7a6a");
    for (let x = 2; x < 240; x += 40) {
      F(X, x, 2, 36, 23, "#2fd4c4");
      F(X, x, 2, 36, 2, "#a8fff0");
      F(X, x + 28, 12, 3, 5, "#ffd24a");
    }
    [[20, "#e0245e"], [42, "#7b2cff"], [196, "#3ddc97"], [218, "#ffd24a"]].forEach(([x, k]) => {
      F(X, x, 34, 2, 10, "#5a2a14");
      F(X, x - 6, 44, 14, 12, "#14031c");
      F(X, x - 5, 45, 12, 10, k);
    });
    F(X, 0, 96, 240, 54, "#14031c");
    F(X, 0, 98, 240, 7, "#fff6e8");
    F(X, 0, 105, 240, 45, "#e0245e");
    for (let x = 6; x < 240; x += 46) {
      F(X, x, 110, 40, 36, "#ff5f8a");
      F(X, x + 17, 116, 7, 3, "#ffd24a");
    }
    queen(me, 60, 10, 2, 0, 3, lk);
    F(X, 0, 98, 240, 7, "#fff6e8");
    F(X, 0, 105, 240, 33, "#e0245e");
    for (let x = 6; x < 240; x += 46) F(X, x, 110, 40, 26, "#ff5f8a");
    // panela, fogo e fumaça
    F(X, 150, 70, 58, 30, "#14031c");
    F(X, 152, 72, 54, 26, "#8a8aa8");
    F(X, 152, 72, 54, 4, "#e8e8ff");
    F(X, 142, 78, 9, 5, "#14031c");
    F(X, 207, 78, 9, 5, "#14031c");
    for (let n = 0; n < 9; n++) F(X, 154 + n * 6, 96 - (n % 2) * 2, 4, 5, n % 2 ? "#ffd24a" : "#ff5a2a");
    [[166, 60, 7], [180, 50, 9], [194, 58, 6], [176, 36, 6]].forEach(([x, y, r]) => wkDisc(X, x, y, r, "#ffffffb0"));
    F(X, 18, 84, 34, 14, "#14031c");
    F(X, 20, 86, 30, 11, "#ffd24a");
    [[25, "#e0103a"], [35, "#3ddc97"], [44, "#e0103a"]].forEach(([x, k]) => wkDisc(X, x, 84, 5, k));
    F(X, 0, 138, 240, 12, "#14031c");
    ntext(X, "COZINHA DA DIVA", 120, 148, 8, "#ffe9a0");
  } else {
    // stand-up: tijolos, néon, holofote e plateia
    grad(0, 116, "#3a1430", "#5a1c44");
    for (let y = 0; y < 112; y += 9)
      for (let x = (y / 9) % 2 ? -10 : 0; x < 240; x += 20) {
        F(X, x, y, 19, 8, (x * 7 + y * 3) % 5 ? "#7a2c50" : "#8f3a5e");
        F(X, x, y, 19, 1, "#a8507a");
      }
    s4Curtain(X, 0, 0, 34, 120, "#2a0a5a", "#7b2cff", 7);
    s4Curtain(X, 206, 0, 34, 120, "#2a0a5a", "#7b2cff", 7);
    F(X, 72, 10, 96, 28, "#14031c");
    ntext(X, "RISADA", 120, 31, 13, "#ffe9a0", "#ff2bd6");
    X.globalAlpha = 0.3;
    for (let y = 0; y < 128; y++) F(X, 120 - 14 - y * 0.36, y, 28 + y * 0.72, 1, "#fff6c8");
    X.globalAlpha = 1;
    grad(114, 150, "#5a2a8a", "#1c0a3a");
    s4PEll(X, 120, 128, 60, 11, "#fff2b0");
    // banquinho com copo d'água e microfone
    F(X, 172, 86, 22, 5, "#14031c");
    F(X, 173, 87, 20, 3, "#ffd24a");
    [175, 188].forEach((x) => F(X, x, 91, 3, 32, "#c8801a"));
    F(X, 179, 76, 7, 10, "#bfe8ff");
    queen(me, 86, 20, 2, 0, 3, lk);
    F(X, 70, 60, 3, 66, "#c8c8dc");
    F(X, 60, 125, 23, 3, "#8a8aa0");
    wkDisc(X, 71, 55, 6, "#14031c");
    wkDisc(X, 71, 55, 5, "#c8c8dc");
    for (let x = 14, n = 0; x < 240; x += 26, n++) head(x, 138 + (n % 2) * 3, n);
  }
  return c;
}
