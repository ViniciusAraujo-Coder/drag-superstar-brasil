// ================= CENAS CINEMATOGRÁFICAS (3.10) =================
// Pequenas cutscenes desenhadas no canvas, por cima do cenário, nos momentos que importam:
//   abertura da temporada (entrada de cada queen), vitória no desafio, crítica devastadora,
//   rivais frente a frente no lip sync, eliminação, Brilho Duplo / Apagão Duplo, Retorno e coroação.
// Regras:
//   • curtas e contextuais: as essenciais sempre; as opcionais no máximo 1–2 por episódio (cineCan);
//   • E / espaço / toque avança, "Pular" encerra; um cão de guarda faz a cena andar mesmo sem quadro;
//   • enquanto a cena roda, a narração do painel (seq) espera e o mundo não recebe teclas;
//   • câmera: só aproximações planejadas e suaves dentro da cena (a escala do jogo não muda);
//     com "Transições e movimento" desligado, a câmera fica parada e não há tremor;
//   • universo original: Madame Lantejoula, "Apaga a luz", Brilho Duplo, Apagão Duplo.
const CINE = { on: 0, list: [], k: -1, t: 0, sh: null, done: null, q: [], wait: [], pt: [], shk: 0, fl: 0, ttl: "", wd: 0, fr: 0, in: 0 };
if (typeof CFG != "undefined" && CFG.cine == null) CFG.cine = 1;

// ---------- utilidades ----------
const cCl = (v, a, b) => Math.max(a == null ? 0 : a, Math.min(b == null ? 1 : b, v));
const cLerp = (a, b, k) => a + (b - a) * k;
const cEase = (k) => ((k = cCl(k)), k * k * (3 - 2 * k));
const cOut = (k) => 1 - Math.pow(1 - cCl(k), 3);
const cMot = () => typeof CFG == "undefined" || CFG.motion !== false;
const cSfx = (k) => {
  try {
    typeof sfx == "function" && sfx(k);
  } catch (e) {}
};
// i pode ser o id de uma queen do elenco, "host" (a Madame) ou a própria queen (campeãs do Mural da Fama)
const cQ = (i) => (i && typeof i == "object" ? i : i === "host" ? { o: JG[0].o, n: "Madame Lantejoula", h: 45 } : Q[i]);
const cNm = (i) => (i && typeof i == "object" ? i.n || "" : i === "host" ? "Madame Lantejoula" : Q[i] ? Q[i].n : "");
const cCol = (i, l) => `hsl(${((cQ(i) || {}).h | 0) % 360},85%,${l == null ? 62 : l}%)`;
// ritmo das cenas (segue "Velocidade dos textos"): ts = relógio da cena, hold = pausa extra no fim
// de cada plano, cps = letras digitadas por segundo, rcps = letras lidas por segundo
// 4.0: a velocidade normal ficou mais calma (era 0,85× · 0,8 s · 36 · 17 letras/s)
const CINE_PACE = [
  { ts: 0.7, hold: 1.4, cps: 24, rcps: 12 },
  { ts: 0.8, hold: 1, cps: 30, rcps: 16 },
  { ts: 0.95, hold: 0.45, cps: 46, rcps: 24 },
];
const cPace = () => CINE_PACE[typeof CFG != "undefined" && CFG.speed != null ? CFG.speed : 1] || CINE_PACE[1];
// tempo para ler uma fala depois de digitada
const cRead = (s) => cCl((s || "").length / cPace().rcps, 1.5, 4.5);
const cTemp = (i) => {
  try {
    return (bio(i) || {}).temp || "doce";
  } catch (e) {
    return "doce";
  }
};

// ---------- tocar, avançar, encerrar ----------
function cinePlay(shots, ttl, done) {
  shots = (shots || []).filter(Boolean);
  if (!shots.length) return done && done();
  if (CINE.on) return CINE.q.push([shots, ttl, done]);
  CINE.on = 1;
  CINE.list = shots;
  CINE.k = -1;
  CINE.done = done || null;
  CINE.ttl = ttl || "";
  CINE.pt = [];
  CINE.in = 0;
  for (const k in KEY) delete KEY[k];
  if (typeof BUB != "undefined") for (const k in BUB) delete BUB[k];
  cineUI(1);
  cineNext();
  cineDog();
}
// sem quadros (aba em segundo plano, simulador): o relógio anda pelo cão de guarda
function cineDog() {
  clearInterval(CINE.wd);
  let last = -1;
  CINE.wd = setInterval(() => {
    if (!CINE.on) return clearInterval(CINE.wd);
    if (CINE.fr === last && !(typeof G != "undefined" && G.paused)) cineStep(0.5);
    last = CINE.fr;
  }, 500);
}
function cineStep(dt) {
  if (!CINE.on || !CINE.sh) return;
  dt *= cPace().ts;
  CINE.t += dt;
  CINE.in += dt;
  CINE.shk = Math.max(0, CINE.shk - dt * 2.5);
  CINE.fl = Math.max(0, CINE.fl - dt * 2.2);
  for (let i = CINE.pt.length - 1; i >= 0; i--) {
    const p = CINE.pt[i];
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vy += (p.g || 0) * dt;
    p.l -= dt;
    if (p.l <= 0) CINE.pt.splice(i, 1);
  }
  if (CINE.t >= CINE.sh.d) cineNext();
}
function cineNext() {
  CINE.k++;
  if (CINE.k >= CINE.list.length) return cineEnd();
  CINE.sh = CINE.list[CINE.k];
  CINE.t = 0;
  CINE.sh._f = {};
  // respiro no fim de cada plano para dar tempo de ver a pose e ler
  if (!CINE.sh._h) CINE.sh.d += cPace().hold;
  CINE.sh._h = 1;
  try {
    CINE.sh.init && CINE.sh.init(CINE.sh);
  } catch (e) {
    console.error("[cine] init", e);
  }
  cineBar();
}
function cineAdv() {
  const sh = CINE.sh;
  if (!CINE.on || !sh) return;
  if (sh.jump != null && CINE.t < sh.jump) CINE.t = sh.jump;
  else cineNext();
}
function cineSkip() {
  if (!CINE.on) return;
  CINE.k = CINE.list.length;
  cineEnd();
}
function cineEnd() {
  if (!CINE.on) return;
  CINE.on = 0;
  CINE.sh = null;
  clearInterval(CINE.wd);
  cineUI(0);
  const d = CINE.done;
  CINE.done = null;
  try {
    d && d();
  } catch (e) {
    console.error("[cine] fim", e);
  }
  if (CINE.on) return; // o "depois" já abriu outra cena
  if (CINE.q.length) {
    const n = CINE.q.shift();
    return cinePlay(n[0], n[1], n[2]);
  }
  // a narração que estava esperando continua de onde parou
  CINE.wait.splice(0).forEach((f) => setTimeout(f, 0));
}

// ---------- interface: some tudo, fica só a barrinha de pular ----------
function cineUI(on) {
  const g = $("#game");
  if (!g) return;
  g.classList.toggle("cine", !!on);
  let b = $("#cinebar");
  if (!b) {
    b = document.createElement("div");
    b.id = "cinebar";
    b.innerHTML = `<span class=cb-t></span><button type=button class="btn sm" onclick="cineAdv()">⏭ Próxima</button><button type=button class="btn sm ghost" onclick="cineSkip()">Pular ⏩</button>`;
    g.appendChild(b);
  }
  b.hidden = !on;
}
function cineBar() {
  const b = $("#cinebar .cb-t");
  if (b) b.textContent = "🎬 " + ((CINE.sh && CINE.sh.lab) || CINE.ttl);
}
window.addEventListener(
  "keydown",
  (e) => {
    if (!CINE.on || (typeof pzOpen == "function" && pzOpen())) return;
    const k = (e.key || "").toLowerCase();
    if (k == "escape" || k == "f11") return; // pausa e tela cheia continuam valendo
    e.preventDefault();
    e.stopImmediatePropagation();
    if (!e.repeat && (k == "e" || k == " " || k == "enter" || k == "arrowright")) cineAdv();
  },
  true,
);
document.addEventListener(
  "pointerdown",
  (e) => {
    if (!CINE.on || !e.target || e.target.id != "gcv") return;
    e.preventDefault();
    e.stopImmediatePropagation();
    cineAdv();
  },
  true,
);

// a narração do painel espera a cena terminar (mesma velocidade de texto das configurações)
seq = function (st) {
  const f = (typeof CFG != "undefined" && [1.4, 1, 0.6][CFG.speed]) || 1,
    tk = ++SQ;
  SQL = st.map(([ms, fn]) => [Math.round(ms * f), fn]);
  const nx = () => {
    if (tk != SQ || !SQL.length) return;
    const run = () => {
      if (tk != SQ || !SQL.length) return;
      if (CINE.on) return CINE.wait.push(run);
      const fn = SQL.shift()[1],
        e = $("#st");
      if (e) {
        snd("tick");
        fn(e);
      }
      nx();
    };
    setTimeout(run, SQL[0][0]);
  };
  nx();
};

// ---------- quanto cinema por episódio ----------
// imp 3 = essencial (sempre) · 2 = importante (até 2 por episódio) · 1 = tempero (só se nada aconteceu, com chance)
function cineCan(imp, p) {
  if (typeof CFG == "undefined" || !CFG.cine || !S) return false;
  const c = (S.cine = S.cine || {});
  if (c.ep !== S.ep) {
    c.ep = S.ep;
    c.n = 0;
  }
  const ok = imp >= 3 || (imp == 2 && c.n < 2) || (imp == 1 && c.n < 1 && Math.random() < (p == null ? 0.5 : p));
  if (ok) c.n++;
  return ok;
}

// ================= DESENHO =================
{
  const gd = gdraw;
  gdraw = function (dt) {
    gd(dt);
    if (!CINE.on) return;
    try {
      CINE.fr++;
      if (!G.paused) cineStep(dt);
      if (CINE.on && CINE.sh) cineDraw();
    } catch (e) {
      console.error("[cine]", e);
      cineEnd();
    }
  };
}
function cineLay() {
  const W = G.cv.width / G.dpr,
    H = G.cv.height / G.dpr,
    bar = $("#bar"),
    bh = bar ? bar.offsetHeight : 0,
    b = H - bh - 50,
    h = b,
    land = W / h > 1.15,
    u = cCl(Math.min(W / 900, h / 520), 0.62, 1.35),
    sF = Math.max(2, Math.floor(Math.min(land ? (h * 0.6) / 64 : (h * 0.42) / 64, (W * (land ? 0.3 : 0.62)) / 32))),
    yF = land ? h * 0.56 : h * 0.4;
  return { W, H, t: 0, b, h, land, u, sF, yF, fs: (n) => Math.round(n * u) };
}
function cineDraw() {
  const X = G.X,
    L = cineLay(),
    sh = CINE.sh,
    t = CINE.t;
  X.setTransform(G.dpr, 0, 0, G.dpr, 0, 0);
  X.save();
  X.imageSmoothingEnabled = false;
  X.fillStyle = "#07020d";
  X.fillRect(0, 0, L.W, L.H);
  // camada da cena (com câmera)
  X.save();
  const cam = sh.cam && cMot() ? sh.cam(t, L) : null;
  if (CINE.shk > 0 && cMot()) X.translate((Math.random() - 0.5) * 10 * CINE.shk, (Math.random() - 0.5) * 8 * CINE.shk);
  if (cam) {
    X.translate(L.W / 2, L.b / 2);
    X.scale(cam.z, cam.z);
    X.translate(-cam.x, -cam.y);
  }
  sh.bg && sh.bg(X, t, L, sh);
  sh.draw && sh.draw(X, t, L, sh);
  cPartDraw(X);
  X.restore();
  // camada da interface (sem câmera)
  sh.ui && sh.ui(X, t, L, sh);
  // faixas de cinema
  const lb = Math.round(L.h * 0.055 * cOut(CINE.in / 0.4));
  X.fillStyle = "#000";
  X.fillRect(0, 0, L.W, lb);
  X.fillRect(0, L.b + 50 - lb, L.W, L.H - (L.b + 50 - lb));
  // corte: entra do preto
  if (t < 0.2) {
    X.globalAlpha = 1 - t / 0.2;
    X.fillStyle = "#000";
    X.fillRect(0, 0, L.W, L.H);
  }
  if (CINE.fl > 0 && (typeof CFG == "undefined" || CFG.fx !== 0)) {
    X.globalAlpha = Math.min(0.7, CINE.fl);
    X.fillStyle = "#fff";
    X.fillRect(0, 0, L.W, L.H);
  }
  X.restore();
}
// uma vez por cena, no instante t0
const cAt = (sh, k, t, t0) => (t >= t0 && !sh._f[k] ? (sh._f[k] = 1) : 0);

// ---------- sprites ----------
// 4.7: sombra no chão em degraus de pixel (do tamanho do pixel do sprite)
function cShadowPx(X, ox, rx, s) {
  const st = Math.max(1, Math.round(s));
  X.fillStyle = "#00000066";
  for (let r = -2; r < 2; r++) {
    const f = (r + 0.5) / 2.2,
      hw = Math.round((rx * Math.sqrt(Math.max(0, 1 - f * f))) / st) * st;
    if (hw > 0) X.fillRect(Math.round(ox) - hw, r * st, hw * 2, st);
  }
}
const CSIL = document.createElement("canvas");
CSIL.width = 32;
CSIL.height = 64;
function cSpr(X, i, dir, fr, x, foot, s, a, rot, refl, sil) {
  const q = cQ(i);
  if (!q || a <= 0) return;
  let c = sprC(q, dir || 0, fr || 0, null);
  // silhueta (contraluz): pinta o sprite de quase preto
  if (sil > 0) {
    const g = CSIL.getContext("2d");
    g.globalCompositeOperation = "source-over";
    g.clearRect(0, 0, 32, 64);
    g.drawImage(c, 0, 0);
    g.globalCompositeOperation = "source-atop";
    g.fillStyle = `rgba(10,2,20,${cCl(sil)})`;
    g.fillRect(0, 0, 32, 64);
    c = CSIL;
  }
  const
    w = 32 * s,
    h = 64 * s;
  X.save();
  X.globalAlpha = a == null ? 1 : a;
  X.translate(Math.round(x), Math.round(foot));
  // sombra (fica no chão mesmo quando ela gira ou cai)
  cShadowPx(X, rot ? -Math.sin(rot) * 20 * s : 0, (11 + Math.abs(Math.sin(rot || 0)) * 18) * s, s);
  if (rot) X.rotate(rot);
  X.drawImage(c, 0, 0, 32, 64, -w / 2, -h, w, h);
  if (refl) {
    // reflexo no piso encerado
    X.globalAlpha = (a == null ? 1 : a) * 0.14;
    X.scale(1, -1);
    X.drawImage(c, 0, 0, 32, 64, -w / 2, -h, w, h);
  }
  X.restore();
}
function cCrop(X, i, part, cx, cy, s, dir, fr) {
  const q = cQ(i);
  if (!q) return;
  const [sx, sy, sw, sh] = GFX_PART[part] || GFX_PART.bust,
    c = sprC(q, dir || 0, fr || 0, null);
  X.drawImage(c, sx, sy, sw, sh, Math.round(cx - (sw * s) / 2), Math.round(cy - (sh * s) / 2), Math.round(sw * s), Math.round(sh * s));
}
// pose de destaque de cada temperamento (quadros 30–34 do corpo)
const CINE_POSE = { vaidosa: 30, festeira: 32, caótica: 34, dramática: 33, misteriosa: 33, debochada: 34, raiz: 4, doce: 3 };
const cPose = (i) => CINE_POSE[cTemp(i)] || 30;

// ---------- partículas (no espaço da cena) ----------
const CINE_CONF = ["#ff2bd6", "#ffd24a", "#3ddc97", "#4a8cff", "#ffffff", "#ff7a00"];
function cPart(kind, n, x, y, o) {
  o = o || {};
  for (let k = 0; k < n; k++) {
    const p = { k: kind, x: x + R(-(o.w || 0), o.w || 0), y: y + R(-(o.h || 0), o.h || 0), vx: R(-30, 30), vy: R(-30, 10), l: R(1.2, 2.4), c: o.c || P(CINE_CONF), s: R(2, 4) };
    if (kind == "conf") Object.assign(p, { vx: R(-60, 60), vy: R(-160, -60), g: 160, l: R(2, 3.4) });
    if (kind == "heart") Object.assign(p, { vx: R(-14, 14), vy: R(-50, -24), c: P(["#ff6fae", "#ff2bd6", "#ffb3d9"]), s: R(14, 22) });
    if (kind == "tear") Object.assign(p, { vx: R(-4, 4), vy: R(20, 40), g: 90, c: "#8fd3ff", l: R(0.8, 1.3), s: R(3, 5) });
    if (kind == "fog") Object.assign(p, { vx: R(-18, 18), vy: R(-6, 2), c: "#b49cff", l: R(2.5, 4), s: R(40, 90) });
    if (kind == "dust") Object.assign(p, { vx: R(-8, 8), vy: R(10, 30), c: "#9a8fb0", l: R(1.5, 2.6), s: R(1.5, 3) });
    if (kind == "wind") Object.assign(p, { vx: R(-260, -160), vy: R(-8, 8), c: "#ffffff", l: R(0.5, 1), s: R(14, 30) });
    if (kind == "spark") Object.assign(p, { vx: R(-20, 20), vy: R(-30, -5), c: P(["#ffffff", "#ffd24a", "#ffe9a8"]), s: R(2, 5) });
    if (kind == "flash") Object.assign(p, { vx: 0, vy: 0, c: "#ffffff", l: 0.22, s: R(10, 22) });
    p.l0 = p.l;
    CINE.pt.push(p);
  }
}
function cPartDraw(X) {
  CINE.pt.forEach((p) => {
    const a = cCl(p.l / Math.min(0.5, p.l0));
    X.globalAlpha = a;
    X.fillStyle = p.c;
    if (p.k == "heart") {
      X.font = Math.round(p.s) + "px VT323, serif";
      X.textAlign = "center";
      X.fillText("♥", p.x, p.y);
    } else if (p.k == "fog") {
      X.globalAlpha = a * 0.13;
      X.beginPath();
      X.arc(p.x, p.y, p.s, 0, Math.PI * 2);
      X.fill();
    } else if (p.k == "wind") {
      X.globalAlpha = a * 0.35;
      X.fillRect(p.x, p.y, p.s, 1.5);
    } else if (p.k == "spark" || p.k == "flash") {
      const s = p.k == "flash" ? p.s * (p.l / p.l0) : p.s * (0.6 + 0.4 * Math.sin(p.l * 12));
      X.fillRect(p.x - s / 2, p.y - 1, s, 2);
      X.fillRect(p.x - 1, p.y - s / 2, 2, s);
    } else X.fillRect(p.x, p.y, p.s, p.k == "conf" ? p.s * 1.6 : p.s);
  });
  X.globalAlpha = 1;
}

// ---------- cenários ----------
function cCone(X, x, y0, y1, w, col, a) {
  const g = X.createLinearGradient(0, y0, 0, y1);
  g.addColorStop(0, col);
  g.addColorStop(1, "#ffffff00");
  X.save();
  X.globalAlpha = a;
  X.globalCompositeOperation = "lighter";
  X.fillStyle = g;
  X.beginPath();
  X.moveTo(x - w * 0.12, y0);
  X.lineTo(x + w * 0.12, y0);
  X.lineTo(x + w / 2, y1);
  X.lineTo(x - w / 2, y1);
  X.fill();
  X.globalAlpha = a * 0.5;
  X.beginPath();
  X.ellipse(x, y1, w / 2, w * 0.09, 0, 0, Math.PI * 2);
  X.fill();
  X.restore();
}
function cBulbs(X, x, y, w, h, t, r) {
  const n = Math.max(6, Math.round((w + h) / 14));
  for (let k = 0; k < n * 2; k++) {
    const f = k / (n * 2),
      per = 2 * (w + h),
      d = f * per,
      [bx, by] = d < w ? [x + d, y] : d < w + h ? [x + w, y + d - w] : d < 2 * w + h ? [x + w - (d - w - h), y + h] : [x, y + h - (d - 2 * w - h)];
    X.fillStyle = (k + Math.floor(t * 6)) % 3 ? "#ffe9a8" : "#ff9f43";
    X.beginPath();
    X.arc(bx, by, r, 0, Math.PI * 2);
    X.fill();
  }
}
// Werk Room: parede, espelhos de camarim, porta iluminada no fundo e piso encerado
function cBgWerk(X, t, L, open) {
  const { W, b, yF, u } = L,
    g = X.createLinearGradient(0, 0, 0, yF);
  g.addColorStop(0, "#12031f");
  g.addColorStop(1, "#2a0b45");
  X.fillStyle = g;
  X.fillRect(-W, -b, W * 3, yF + b);
  // espelhos com lâmpadas nas laterais
  const mw = Math.min(W * 0.13, 110 * u),
    mh = mw * 1.25,
    my = yF - mh - L.h * 0.08;
  [0.08, 0.22, 0.78 - 0.13 * (mw / (W * 0.13)), 0.92 - 0.13 * (mw / (W * 0.13))].forEach((fx, k) => {
    const x = k < 2 ? W * fx : W * fx;
    X.fillStyle = "#3b1d5c";
    X.fillRect(x, my, mw, mh);
    X.fillStyle = "#6f4f9a44";
    X.fillRect(x + 5, my + 5, mw - 10, mh - 10);
    cBulbs(X, x, my, mw, 0.01, t + k, Math.max(2, 3 * u));
  });
  // porta no fundo
  const dw = L.h * 0.2,
    dh = L.h * 0.32,
    dx = W / 2 - dw / 2,
    dy = yF - dh;
  if (open > 0) {
    const gl = X.createRadialGradient(W / 2, yF - dh * 0.4, 4, W / 2, yF - dh * 0.4, dh * 1.4);
    gl.addColorStop(0, `rgba(255,220,250,${0.55 * open})`);
    gl.addColorStop(1, "rgba(255,43,214,0)");
    X.fillStyle = gl;
    X.fillRect(dx - dh, dy - dh * 0.5, dw + dh * 2, dh * 2);
  }
  X.fillStyle = "#07020c";
  X.fillRect(dx, dy, dw, dh);
  if (open > 0) {
    X.fillStyle = `rgba(255,236,252,${open})`;
    const ow = dw * cOut(open);
    X.fillRect(W / 2 - ow / 2, dy, ow, dh);
  }
  cBulbs(X, dx - 6, dy - 6, dw + 12, dh + 6, t, Math.max(2, 3 * u));
  // piso
  const f = X.createLinearGradient(0, yF, 0, b);
  f.addColorStop(0, "#1c0830");
  f.addColorStop(1, "#3a1150");
  X.fillStyle = f;
  X.fillRect(-W, yF, W * 3, b * 2);
  X.strokeStyle = "#ffffff12";
  X.lineWidth = 1;
  for (let k = -8; k <= 8; k++) {
    X.beginPath();
    X.moveTo(W / 2 + k * dw * 0.25, yF);
    X.lineTo(W / 2 + k * W * 0.16, b * 1.4);
    X.stroke();
  }
  // luz da porta escorrendo pelo piso
  if (open > 0) {
    X.globalAlpha = 0.25 * open;
    X.fillStyle = "#ffd6f5";
    X.beginPath();
    X.moveTo(dx, yF);
    X.lineTo(dx + dw, yF);
    X.lineTo(W / 2 + dw * 1.6, b);
    X.lineTo(W / 2 - dw * 1.6, b);
    X.fill();
    X.globalAlpha = 1;
  }
}
// palco: cortina vermelha e borda de luzes
function cBgStage(X, t, L) {
  const { W, b, yF } = L,
    n = Math.ceil(W / 26) + 2;
  for (let k = -n; k < n * 2; k++) {
    const x = k * 26,
      g = X.createLinearGradient(x, 0, x + 26, 0);
    g.addColorStop(0, "#4a0716");
    g.addColorStop(0.5, "#a3122f");
    g.addColorStop(1, "#4a0716");
    X.fillStyle = g;
    X.fillRect(x, -b, 26, yF + b);
  }
  const f = X.createLinearGradient(0, yF, 0, b);
  f.addColorStop(0, "#2b0a2e");
  f.addColorStop(1, "#140416");
  X.fillStyle = f;
  X.fillRect(-W, yF, W * 3, b * 2);
  X.fillStyle = "#ffd24a";
  X.fillRect(-W, yF - 3, W * 3, 3);
  for (let x = 8; x < W; x += 22) {
    X.fillStyle = (x / 22 + Math.floor(t * 5)) % 2 < 1 ? "#ffe9a8" : "#ff9f43";
    X.fillRect(x, yF + 3, 6, 3);
  }
}
// fundo de close: brilho radial e raios girando
function cBgVoid(X, t, L, col, cx, cy, rays) {
  const { W, b } = L,
    g = X.createRadialGradient(cx, cy, 10, cx, cy, Math.max(W, b) * 0.8);
  g.addColorStop(0, col);
  g.addColorStop(1, "#07020d");
  X.fillStyle = g;
  X.fillRect(-W, -b, W * 3, b * 3);
  if (!rays) return;
  X.save();
  X.translate(cx, cy);
  X.rotate(t * 0.22);
  X.fillStyle = "#ffffff";
  for (let k = 0; k < 12; k++) {
    X.globalAlpha = 0.05;
    X.beginPath();
    X.moveTo(0, 0);
    X.arc(0, 0, W * 1.5, (k / 12) * Math.PI * 2, (k / 12) * Math.PI * 2 + 0.2);
    X.fill();
  }
  X.restore();
  X.globalAlpha = 1;
}

// ---------- textos ----------
function cTxt(X, s, x, y, c, sz, al) {
  X.font = sz + "px VT323, monospace";
  X.textAlign = al || "left";
  X.textBaseline = "alphabetic";
  X.lineWidth = Math.max(3, sz / 7);
  X.strokeStyle = "#12031c";
  X.lineJoin = "round";
  X.strokeText(s, x, y);
  X.fillStyle = c || "#fff";
  X.fillText(s, x, y);
}
function cWrap(X, s, w) {
  const out = [];
  String(s)
    .split(" ")
    .forEach((p) => {
      const l = out.length ? out[out.length - 1] + " " + p : p;
      if (out.length && X.measureText(l).width <= w) out[out.length - 1] = l;
      else out.push(p);
    });
  return out;
}
// faixa diagonal com o nome, entrando da esquerda
function cBand(X, L, t, t0, name, sub, col, x0, y, w) {
  const k = cOut((t - t0) / 0.35);
  if (k <= 0) return;
  const off = (1 - k) * -(w + x0 + 60),
    fs = L.fs(L.land ? 54 : 44),
    h = fs * 1.05 + (sub ? L.fs(24) : 0) + 14;
  X.save();
  X.translate(off, 0);
  X.fillStyle = col;
  X.globalAlpha = 0.93;
  X.beginPath();
  X.moveTo(x0 - 14, y);
  X.lineTo(x0 + w + 14, y);
  X.lineTo(x0 + w - 6, y + h);
  X.lineTo(x0 - 34, y + h);
  X.fill();
  X.globalAlpha = 1;
  X.fillStyle = "#000";
  X.fillRect(x0 - 34, y + h, w + 40, 4);
  X.font = fs + "px VT323, monospace";
  let nm = name;
  while (nm.length > 4 && X.measureText(nm).width > w - 8) nm = nm.slice(0, -2) + "…";
  cTxt(X, nm, x0, y + fs * 0.9, "#fff", fs);
  if (sub) cTxt(X, sub, x0 + 2, y + fs * 0.9 + L.fs(24), "#ffffff", L.fs(22));
  X.restore();
  // brilho passando pela faixa
  const sw = cCl((t - t0 - 0.35) / 0.5);
  if (sw > 0 && sw < 1) {
    X.save();
    X.globalAlpha = 0.35 * (1 - sw);
    X.fillStyle = "#fff";
    X.fillRect(x0 - 30 + (w + 40) * sw, y, 18, h);
    X.restore();
  }
}
// fala digitada numa caixa
function cQuote(X, L, t, t0, s, x, y, w, who, col) {
  if (t < t0 || !s) return;
  const fs = L.fs(28),
    n = Math.floor((t - t0) * cPace().cps),
    full = `“${s}”`;
  X.font = fs + "px VT323, monospace";
  const lines = cWrap(X, full, w - 24),
    lh = fs * 0.95,
    h = lines.length * lh + 18 + (who ? L.fs(20) : 0),
    a = cCl((t - t0) / 0.15);
  X.save();
  X.globalAlpha = a;
  X.fillStyle = "#0b0214e8";
  X.fillRect(x, y, w, h);
  X.fillStyle = col || "#ff2bd6";
  X.fillRect(x, y, 4, h);
  X.strokeStyle = "#000";
  X.lineWidth = 3;
  X.strokeRect(x, y, w, h);
  let left = n,
    yy = y + 10 + (who ? L.fs(20) : 0);
  if (who) cTxt(X, who, x + 14, y + L.fs(22), col || "#ff2bd6", L.fs(20));
  lines.forEach((l) => {
    const part = left >= l.length ? l : l.slice(0, Math.max(0, left));
    left -= l.length + 1;
    cTxt(X, part, x + 14, yy + lh * 0.8, "#fff", fs);
    yy += lh;
  });
  X.restore();
  return h;
}
// carimbo: cresce, bate e assenta
function cStamp(X, L, t, t0, s, x, y, col, sz) {
  if (t < t0) return;
  const k = cCl((t - t0) / 0.18),
    z = cLerp(1.7, 1, cOut(k));
  X.save();
  X.globalAlpha = k;
  X.translate(x, y);
  X.scale(z, z);
  X.font = sz + "px VT323, monospace";
  let f = sz;
  while (f > 18 && X.measureText(s).width > L.W * 0.92) {
    f -= 2;
    X.font = f + "px VT323, monospace";
  }
  cTxt(X, s, 0, 0, col, f, "center");
  X.restore();
}
function cChip(X, L, s, col) {
  const fs = L.fs(22);
  X.font = fs + "px VT323, monospace";
  const w = X.measureText(s).width + 20,
    y = L.h * 0.055 + 10;
  X.fillStyle = "#000000b0";
  X.fillRect(12, y, w, fs + 8);
  X.fillStyle = col || "#ff2bd6";
  X.fillRect(12, y, 3, fs + 8);
  cTxt(X, s, 22, y + fs * 0.85, "#fff", fs);
}

// ================= FALAS DE ENTRADA =================
// geradas pela personalidade, pela habilidade mais forte, pela cidade e pela história de cada queen
const CINE_HAB = { hum: "o humor", cos: "a costura", dan: "a dança", atu: "a atuação", pas: "a passarela", lip: "a dublagem" };
const CINE_ENT = {
  debochada: ["Cheguei. Podem fingir que não estão com inveja.", "Relaxem, meninas. {hab} hoje é por minha conta.", "Direto de {cid}, só pra estragar o sonho de vocês.", "Olhei o elenco… fiquei até mais tranquila.", "Trouxe veneno, cílios e um sorriso falso. Bom dia!", "Alguém chamou a favorita? Ah, fui eu mesma."],
  caótica: ["Oi! Errei a porta, mas acertei o programa!", "Perdi um cílio no caminho. Achei uma coroa? Ainda não.", "Vim de {cid} sem plano nenhum. Sempre funciona.", "Ninguém me segura! Nem eu.", "Tropecei, mas foi coreografado. Juro.", "Trouxe {hab} e confusão. A confusão é grátis."],
  dramática: ["Eu não entro. Eu aconteço.", "Esperei a vida inteira por esta porta.", "{cid} chorou quando eu saí. Vocês vão chorar quando eu ficar.", "Cada passo meu tem trilha sonora.", "Que as luzes me perdoem: hoje elas são minhas.", "Vim pela coroa. E pela cena."],
  vaidosa: ["O brilho chegou. Respirem depois.", "Não olhem direto. É muito brilho para um olho só.", "Cada lantejoula daqui foi escolhida por mim. Cada uma.", "Tirem fotos. Eu não repito look.", "A coroa já me conhece. Só falta o reencontro.", "{hab} tem dona. E ela acabou de entrar."],
  misteriosa: ["Vocês não me viram chegar. Ninguém vê.", "Eu sei um segredo de cada uma aqui.", "Boa noite. Para mim é sempre noite.", "Não sou de falar. Sou de acontecer.", "Vim de {cid}. Dizem. Eu não confirmo.", "Guardem as velas. A luz agora sou eu."],
  festeira: ["Aumenta o som, que a festa chegou!", "Trouxe glitter de {cid} pra todo mundo!", "Quem quer dançar? Todo mundo? Ótimo!", "Cheguei atrasada, mas trouxe o carnaval inteiro.", "Bora, meninas! Essa Werk Room tá muito parada!", "{hab} e alegria: o combo completo chegou!"],
  raiz: ["Saí de {cid} com uma mala e muita coragem.", "Sou do interior, mas o salto é de capital.", "Minha avó mandou um beijo. E mandou eu vencer.", "Trouxe {hab} de verdade, feita à mão.", "Pode vir prova difícil. Já carreguei coisa mais pesada.", "Cheguei simples. Vou sair coroada."],
  doce: ["Oi, gente… posso entrar? Já entrei.", "Prometo ser legal. Até a final.", "Tô tremendo, mas é de alegria!", "Vim de {cid} pra ser feliz. E ganhar, se der.", "Trouxe bolo pra todo mundo! E {hab} também.", "Que lindas vocês! Agora, com licença: a coroa."],
};
const CINE_ENTH = {
  hum: ["Se eu não ganhar, pelo menos vocês vão rir.", "Trouxe piada pronta. Inclusive sobre vocês."],
  cos: ["Esse look? Costurei ontem. No ônibus.", "Minha agulha é mais afiada que a minha língua."],
  dan: ["Meus pés já estão aquecidos. E os de vocês?", "Cinco, seis, sete, oito… cheguei!"],
  atu: ["Ensaiei esta entrada quarenta vezes. Parece natural?", "Hoje eu interpreto a vencedora."],
  pas: ["Abram caminho: a passarela é a minha casa.", "Eu não ando. Eu desfilo até no mercado."],
  lip: ["Pode botar qualquer música. Eu sei a letra.", "Lip sync? É ali que eu moro."],
};
const cTop = (i) => Object.entries(Q[i].s || {}).sort((a, b) => b[1] - a[1])[0][0];
function cineLines(ids) {
  const used = new Set(),
    out = {};
  ids.forEach((i) => {
    const b = bio(i) || {},
      top = cTop(i),
      fill = (s) =>
        s
          .replace("{cid}", b.cid || "longe")
          .replace("{hab}", CINE_HAB[top] || "o talento")
          .replace(/(^|[.!?] )([a-zà-ú])/g, (m, a, c) => a + c.toUpperCase()),
      pool = (CINE_ENT[b.temp] || CINE_ENT.doce).map(fill).concat((CINE_ENTH[top] || []).map(fill));
    // a história da queen entra quando é curta o bastante para uma frase de impacto
    if (b.hist1 && b.hist1.length < 62) pool.push(`${b.hist1[0].toUpperCase() + b.hist1.slice(1)}. Olha onde eu cheguei!`);
    const free = pool.filter((s) => !used.has(s)),
      l = (free.length ? free : pool)[hsh(Q[i].n + "|" + (S.sn || 0)) % (free.length || pool.length)];
    used.add(l);
    out[i] = l;
  });
  return out;
}

// ================= TIPOS DE PLANO =================
// ---------- ENTRADAS: repertório de coreografias ----------
// Cada queen do elenco recebe UMA coreografia só dela na abertura (cEntAssign), escolhida
// primeiro pelas que combinam com o temperamento; nenhuma se repete enquanto houver opção.
// door: "walk" porta acesa e ela vem do fundo · "dark" palco no escuro · "shut" porta fechada · "sil" contraluz
// pos(o,t,c): onde ela está no instante t · pre/post: desenho atrás/na frente dela · tp: hora da pose
const cWalk = (o, t, c, a, b, lim) => {
  const p = cCl((t - a) / (b - a)),
    e = cOut(p) * (lim || 1);
  o.x = cLerp(c.W / 2, c.stopX, e);
  o.foot = cLerp(c.yF, c.floor, e);
  o.s = cLerp(c.sB, c.sF, e);
  o.a = cCl((t - a) / 0.15);
  if (p < 1) o.fr = 10 + (Math.floor(p * 14) % 8);
  return p;
};
const CINE_ST = {
  // desfila sob flashes de fotógrafos
  desfile: { door: "walk", tp: 2.1, fx: "spark", cone: "#ffd24a", pos: (o, t, c) => cWalk(o, t, c, 0.35, 2.0), flashes: 1 },
  // entra pulando, confete na pose
  pulinhos: {
    door: "walk",
    tp: 1.6,
    fx: "conf",
    pos(o, t, c) {
      const p = cWalk(o, t, c, 0.3, 1.5);
      if (p < 1) {
        o.fr = 10 + (Math.floor(p * 10) % 8);
        o.foot -= Math.abs(Math.sin(p * Math.PI * 5)) * 6 * o.s;
      }
    },
  },
  // vem correndo, tropeça no meio do caminho e transforma o tropeço em pose
  tropeco: {
    door: "walk",
    tp: 1.95,
    fx: "conf",
    shake: 0.6,
    pos(o, t, c) {
      const p = cWalk(o, t, c, 0.25, 1.55);
      if (p > 0.5 && p < 0.8) {
        const k = Math.sin(((p - 0.5) / 0.3) * Math.PI);
        o.rot = 0.5 * k;
        o.foot -= 4 * k * o.s;
      }
      if (t > 1.55 && t < 1.95) o.rot = Math.sin((t - 1.55) * 28) * 0.06 * (1 - (t - 1.55) / 0.4);
    },
    pre(X, t, L, o, sh) {
      if (cAt(sh, "trip", t, 0.25 + 1.3 * 0.55)) {
        cPart("dust", 10, o.x, o.foot, { w: 14 * o.s });
        cSfx("miss");
      }
    },
  },
  // aparece de costas no escuro e vira quando o holofote acende
  costas: {
    door: "dark",
    tp: 1.6,
    fx: "wind",
    cone: "#ff9fb3",
    pos(o, t) {
      o.a = t < 0.5 ? 0 : 1;
      if (t < 1.2) o.dir = 3;
      else if (t < 1.4) o.dir = 1;
    },
    pre(X, t, L, o, sh) {
      if (cAt(sh, "back", t, 0.5)) {
        CINE.fl = 0.35;
        cSfx("hit");
      }
    },
  },
  // surge da névoa
  nevoa: {
    door: "dark",
    tp: 1.7,
    fx: "spark",
    cone: "#b49cff",
    init: (L) => cPart("fog", 12, L.W * (L.land ? 0.32 : 0.5), L.h * 0.55, { w: 120, h: 40 }),
    pos(o, t) {
      o.a = cCl((t - 0.3) / 1.1);
    },
    pre(X, t, L, o) {
      if (Math.random() < 0.06) cPart("fog", 1, o.x, o.foot - 10, { w: 80 });
    },
  },
  // chega, olha para um lado, olha para o outro… e só então posa
  olhada: {
    door: "walk",
    tp: 2.35,
    fx: "spark",
    pos(o, t, c) {
      cWalk(o, t, c, 0.3, 1.35);
      if (t > 1.35 && t < 1.85) o.dir = 1;
      else if (t > 1.85 && t < 2.3) o.dir = 2;
    },
  },
  // acena para todo mundo
  aceno: {
    door: "walk",
    tp: 2.2,
    fx: "spark",
    cone: "#ffcf8a",
    pos(o, t, c) {
      const p = cWalk(o, t, c, 0.35, 1.6);
      if (p >= 1 && t < 2.2) o.fr = Math.floor(t * 4) % 2 ? 3 : 20;
    },
  },
  // manda beijos: rastro de corações e um coração grande na pose
  beijo: {
    door: "walk",
    tp: 2.0,
    fx: "heart",
    cone: "#ffb3d9",
    pos(o, t, c) {
      const p = cWalk(o, t, c, 0.35, 1.6);
      if (p >= 1) o.fr = 3;
    },
    pre(X, t, L, o) {
      if (t > 0.5 && t < 2 && Math.random() < 0.12) cPart("heart", 1, o.x + 10 * o.s, o.foot - 50 * o.s, { w: 4 });
    },
  },
  // desce do teto pendurada numa corda de paetês
  descida: {
    door: "shut",
    tp: 2.0,
    fx: "spark",
    cone: "#9fe8ff",
    shake: 0.5,
    pos(o, t, c) {
      const p = cCl((t - 0.4) / 1.4),
        e = p < 1 ? cOut(p) : 1;
      o.x = c.stopX;
      o.s = c.sF;
      o.foot = cLerp(-c.H * 0.15, c.floor, e) - (p >= 1 ? Math.max(0, Math.sin((t - 1.8) * 18)) * 3 * o.s * Math.max(0, 1 - (t - 1.8) / 0.3) : 0);
      o.rot = p < 1 ? Math.sin(t * 5) * 0.06 * (1 - p) : 0;
      o.a = cCl((t - 0.4) / 0.1);
    },
    pre(X, t, L, o, sh) {
      const top = o.foot - 62 * o.s,
        up = t < 2.4 ? 1 : 1 - cCl((t - 2.4) / 0.5);
      if (up > 0) {
        X.save();
        X.globalAlpha = up;
        for (let y = top; y > -L.b; y -= 8) {
          X.fillStyle = Math.floor((y + t * 40) / 8) % 2 ? "#ffd24a" : "#fff6c0";
          X.fillRect(o.x - 1.5, y - (1 - up) * L.b, 3, 6);
        }
        X.restore();
      }
      if (cAt(sh, "land", t, 1.8)) {
        cPart("dust", 14, o.x, o.foot, { w: 16 * o.s });
        cSfx("hit");
      }
    },
  },
  // entra girando como um pião, deixando um rastro de brilho
  giro: {
    door: "walk",
    tp: 1.8,
    fx: "spark",
    pos(o, t, c) {
      const p = cWalk(o, t, c, 0.3, 1.65);
      if (p < 1) {
        o.dir = [0, 2, 3, 1][Math.floor(t * 11) % 4];
        o.fr = 20;
      }
    },
    pre(X, t, L, o) {
      if (t > 0.35 && t < 1.65 && Math.random() < 0.5) cPart("spark", 1, o.x + R(-8, 8) * o.s, o.foot - R(5, 50) * o.s, { w: 2 });
    },
  },
  // fica parada na porta em contraluz, as luzes acendem e ela desce
  silhueta: {
    door: "sil",
    tp: 2.75,
    fx: "spark",
    cone: "#ffffff",
    pos(o, t, c) {
      o.fr = t < 1.6 ? c.pose : 20;
      o.sil = 1 - cCl((t - 1.55) / 0.3);
      if (t < 1.7) {
        o.x = c.W / 2;
        o.foot = c.yF;
        o.s = c.sB;
        o.a = cCl((t - 0.35) / 0.4);
      } else {
        cWalk(o, t, c, 1.7, 2.65);
        o.a = 1;
      }
    },
    pre(X, t, L, o, sh) {
      if (cAt(sh, "lux", t, 1.55)) {
        CINE.fl = 0.6;
        cSfx("hit");
      }
    },
  },
  // anda até a marca, dá um salto e cai de costas no chão — e levanta como se nada fosse
  queda: {
    door: "walk",
    tp: 2.85,
    fx: "conf",
    pos(o, t, c) {
      cWalk(o, t, c, 0.3, 1.35);
      if (t > 1.5 && t < 1.68) o.foot -= Math.sin(((t - 1.5) / 0.18) * Math.PI) * 14 * o.s;
      if (t >= 1.62 && t < 2.55) o.rot = -1.5 * cEase((t - 1.62) / 0.16);
      if (t >= 2.55 && t < 2.8) o.rot = -1.5 * (1 - cOut((t - 2.55) / 0.25));
      if (t > 1.4 && t < 2.8) o.fr = 20;
    },
    pre(X, t, L, o, sh) {
      if (cAt(sh, "boom", t, 1.78)) {
        if (cMot()) CINE.shk = 0.9;
        cPart("dust", 16, o.x - 30 * o.s, o.foot, { w: 30 * o.s });
        cSfx("hit");
      }
      if (cAt(sh, "gasp", t, 2.0)) cSfx("gasp");
    },
  },
  // entra deslizando pela lateral, como quem patina no piso encerado
  deslize: {
    door: "shut",
    tp: 1.5,
    fx: "wind",
    pos(o, t, c) {
      const p = cCl((t - 0.3) / 0.95);
      o.x = cLerp(c.W + 30 * c.sF, c.stopX, cOut(p));
      o.foot = c.floor;
      o.s = c.sF;
      o.dir = p < 1 ? 1 : t < 1.45 ? 1 : 0;
      o.fr = 20;
      o.rot = p < 1 ? 0.12 : Math.sin((t - 1.25) * 24) * 0.05 * Math.max(0, 1 - (t - 1.25) / 0.3);
    },
    pre(X, t, L, o) {
      if (t > 0.3 && t < 1.2) {
        X.save();
        X.globalAlpha = 0.35;
        X.fillStyle = "#ffffff";
        for (let k = 0; k < 4; k++) X.fillRect(o.x + 14 * o.s + k * 9, o.foot - (12 + k * 13) * o.s, 30 * o.s, 2);
        X.restore();
        if (Math.random() < 0.4) cPart("spark", 1, o.x, o.foot - 2, { w: 6 });
      }
    },
  },
  // sessão de fotos: três poses congeladas, cada uma com clique de câmera
  ensaio: {
    door: "walk",
    tp: 2.7,
    fx: "spark",
    cone: "#ffe9f4",
    pos(o, t, c) {
      const p = cWalk(o, t, c, 0.3, 1.35);
      if (p >= 1) o.fr = t < 1.65 ? 20 : t < 2.15 ? 30 : t < 2.65 ? 33 : c.pose;
    },
    post(X, t, L, o, sh) {
      [1.65, 2.15, 2.65].forEach((t0, k) => {
        if (cAt(sh, "f" + k, t, t0)) {
          CINE.fl = 0.5;
          cSfx("pop");
        }
        const d = t - t0;
        if (d >= 0 && d < 0.35) {
          const w = 40 * o.s,
            h = 72 * o.s;
          X.save();
          X.globalAlpha = 1 - d / 0.35;
          X.strokeStyle = "#ffffff";
          X.lineWidth = Math.max(3, o.s * 1.5);
          X.strokeRect(o.x - w / 2, o.foot - h + 2 * o.s, w, h);
          X.lineWidth = Math.max(8, o.s * 4);
          X.beginPath();
          X.moveTo(o.x - w / 2, o.foot + 4 * o.s);
          X.lineTo(o.x + w / 2, o.foot + 4 * o.s);
          X.stroke();
          X.restore();
        }
      });
    },
  },
  // chega se abanando e abre o leque com estalo
  leque: {
    door: "walk",
    tp: 1.75,
    fx: "wind",
    pos: (o, t, c) => cWalk(o, t, c, 0.3, 1.5),
    post(X, t, L, o, sh) {
      const open = cOut((t - 1.75) / 0.18),
        hx = o.x + 12 * o.s,
        hy = o.foot - 34 * o.s,
        r = (6 + 10 * open) * o.s,
        sw = t > 1.75 ? Math.sin(t * 7) * 0.25 : Math.sin(t * 14) * 0.3,
        a0 = -Math.PI / 2 - 0.15 - 1.1 * open + sw,
        a1 = -Math.PI / 2 + 0.15 + 0.3 * open + sw,
        n = 9;
      if (o.a <= 0) return;
      X.save();
      X.globalAlpha = o.a;
      for (let k = 0; k < n; k++) {
        X.fillStyle = k % 2 ? cCol(CINE.who, 55) : "#ffffff";
        X.beginPath();
        X.moveTo(hx, hy);
        X.arc(hx, hy, r, a0 + ((a1 - a0) * k) / n, a0 + ((a1 - a0) * (k + 1)) / n);
        X.closePath();
        X.fill();
      }
      X.strokeStyle = "#1a0626";
      X.lineWidth = 2;
      X.beginPath();
      X.arc(hx, hy, r, a0, a1);
      X.stroke();
      X.restore();
      if (cAt(sh, "clack", t, 1.75)) cSfx("fan");
    },
  },
  // um tapete vermelho se desenrola da porta até a marca, e só então ela vem
  tapete: {
    door: "walk",
    tp: 2.3,
    fx: "conf",
    flashes: 1,
    pos: (o, t, c) => {
      cWalk(o, t, c, 1.05, 2.2);
      if (t < 1.05) o.a = 0;
    },
    pre(X, t, L, o, sh, c) {
      const k = cOut((t - 0.15) / 0.85),
        y1 = cLerp(c.yF, c.floor + 6 * c.sF, k),
        x1 = cLerp(c.W / 2, c.stopX, k),
        w0 = c.sB * 12,
        w1 = cLerp(w0, c.sF * 14, k);
      if (k <= 0) return;
      X.fillStyle = "#b0103a";
      X.beginPath();
      X.moveTo(c.W / 2 - w0, c.yF);
      X.lineTo(c.W / 2 + w0, c.yF);
      X.lineTo(x1 + w1, y1);
      X.lineTo(x1 - w1, y1);
      X.fill();
      X.strokeStyle = "#ffd24a";
      X.lineWidth = 2;
      X.stroke();
      if (k < 1) {
        X.fillStyle = "#7a0a2a";
        X.fillRect(x1 - w1, y1 - 4 * c.sF * (1 - k * 0.5), w1 * 2, 6 * c.sF * (1 - k * 0.5));
      }
      if (cAt(sh, "roll", t, 0.15)) cSfx("swoosh");
    },
  },
  // dois canhões de glitter disparam, a fumaça cobre a marca e ela está lá dentro
  canhao: {
    door: "shut",
    tp: 1.45,
    fx: "conf",
    shake: 0.7,
    pos(o, t, c) {
      o.x = c.stopX;
      o.foot = c.floor;
      o.a = cCl((t - 0.95) / 0.25);
      o.s = c.sF * (t < 1.45 ? cLerp(0.7, 1, cOut((t - 0.95) / 0.5)) : 1);
    },
    pre(X, t, L, o, sh, c) {
      if (cAt(sh, "boom", t, 0.5)) {
        cSfx("hit");
        if (cMot()) CINE.shk = 0.7;
        CINE.fl = 0.3;
        [-1, 1].forEach((sd) => {
          for (let k = 0; k < 30; k++)
            CINE.pt.push({ k: "conf", x: c.stopX + sd * c.W * 0.3, y: c.floor, vx: -sd * R(80, 220), vy: R(-260, -120), g: 200, l: R(1.6, 2.6), l0: 2, c: P(CINE_CONF), s: R(3, 5) });
        });
        for (let k = 0; k < 14; k++) CINE.pt.push({ k: "fog", x: c.stopX + R(-30, 30), y: c.floor - R(10, 60) * c.sF * 0.5, vx: R(-20, 20), vy: R(-12, 2), l: R(1.6, 2.4), l0: 2, c: P(["#ffd6f5", "#ffffff", "#ffb3d9"]), s: R(30, 60) });
      }
      X.fillStyle = "#3a3a4a";
      [-1, 1].forEach((sd) => {
        const x = c.stopX + sd * c.W * 0.3;
        X.save();
        X.translate(x, c.floor);
        X.rotate(-sd * 0.6);
        X.fillRect(-6 * c.sF * 0.5, -22 * c.sF * 0.5, 12 * c.sF * 0.5, 24 * c.sF * 0.5);
        X.fillStyle = "#ffd24a";
        X.fillRect(-6 * c.sF * 0.5, -22 * c.sF * 0.5, 12 * c.sF * 0.5, 3);
        X.restore();
        X.fillStyle = "#3a3a4a";
      });
    },
  },
};
// preferências de coreografia por temperamento (as primeiras combinam mais)
const CINE_PREF = {
  vaidosa: ["desfile", "ensaio", "tapete", "silhueta", "leque"],
  festeira: ["pulinhos", "canhao", "giro", "tapete", "deslize"],
  caótica: ["tropeco", "canhao", "queda", "deslize", "giro"],
  dramática: ["costas", "silhueta", "queda", "leque", "descida"],
  misteriosa: ["nevoa", "descida", "silhueta", "costas"],
  debochada: ["olhada", "leque", "deslize", "ensaio", "queda"],
  raiz: ["aceno", "deslize", "pulinhos", "canhao", "tapete"],
  doce: ["beijo", "giro", "descida", "tapete", "pulinhos"],
};
// distribui as coreografias: a jogadora escolhe primeiro, depois as outras; ninguém repete
function cEntAssign(ids, me) {
  const used = new Set(),
    out = {},
    all = Object.keys(CINE_ST),
    order = me != null && ids.includes(me) ? [me].concat(ids.filter((i) => i !== me)) : ids.slice();
  order.forEach((i) => {
    const pref = CINE_PREF[cTemp(i)] || CINE_PREF.doce,
      k = pref.find((s) => !used.has(s)) || all.filter((s) => !used.has(s)).sort(() => Math.random() - 0.5)[0] || pref[0];
    used.add(k);
    out[i] = k;
  });
  return out;
}
// onde e como a queen está no instante t da entrada
function cEntPos(st, t, L, i) {
  const c = {
      W: L.W,
      H: L.h,
      yF: L.yF,
      stopX: L.land ? L.W * 0.32 : L.W * 0.5,
      floor: L.land ? L.b - L.h * 0.07 : L.h * 0.63,
      sF: L.sF,
      sB: L.sF * 0.42,
      pose: cPose(i),
    },
    o = { x: c.stopX, foot: c.floor, s: c.sF, dir: 0, fr: 20, a: 1, rot: 0, sil: 0, c };
  st.pos && st.pos(o, t, c);
  if (t >= st.tp) {
    o.fr = c.pose;
    o.dir = 0;
    o.rot = 0;
    o.sil = 0;
    o.s *= 1 + 0.06 * Math.max(0, 1 - (t - st.tp) / 0.2);
  }
  return o;
}
// ENTRADA: cada queen com a sua coreografia; a câmera aproxima na pose e a frase aparece
function shEnt(i, line, lab, tag, sk) {
  const tp0 = cTemp(i),
    key = sk && CINE_ST[sk] ? sk : (CINE_PREF[tp0] || CINE_PREF.doce)[0],
    st = CINE_ST[key],
    b = bio(i) || {},
    rd = cRead(line),
    dark = st.door == "dark";
  return {
    lab,
    sty: key,
    d: st.tp + 0.95 + rd + 1.05,
    jump: st.tp + 0.95 + rd,
    init() {
      CINE.who = i;
      const L = cineLay();
      st.init && st.init(L);
      cSfx(dark || st.door == "sil" ? "roll" : "swoosh");
    },
    cam(t, L) {
      const o = cEntPos(st, t, L, i),
        k = cEase((t - st.tp) / 0.6),
        z = 1 + 0.26 * k + 0.05 * cCl((t - st.tp - 0.6) / 3);
      return { z, x: cLerp(L.W / 2, L.W / 2 + (o.x - L.W / 2) * 0.55, k), y: cLerp(L.b / 2, o.foot - 40 * o.s, k * 0.75) };
    },
    bg(X, t, L) {
      const lit = t > st.tp + 0.4 ? 0.6 : 1,
        open = st.door == "walk" ? cCl((t - 0.05) / 0.3) * lit : st.door == "sil" ? (t < 1.6 ? cCl((t - 0.1) / 0.3) : 0.6) : 0;
      cBgWerk(X, t, L, open);
      // contraluz: tudo escuro menos a porta
      if (st.door == "sil" && t < 1.6) {
        X.fillStyle = "#000000a0";
        X.fillRect(-L.W, -L.b, L.W * 3, L.yF + L.b - L.h * 0.33);
        X.fillRect(-L.W, L.yF, L.W * 3, L.b * 2);
      }
    },
    draw(X, t, L, sh) {
      const o = cEntPos(st, t, L, i);
      // drama e mistério: o palco escurece e só o holofote revela
      if (dark) {
        X.fillStyle = "#000000b8";
        X.fillRect(-L.W, -L.b, L.W * 3, L.b * 3);
      }
      st.pre && st.pre(X, t, L, o, sh, o.c);
      if (t > (dark ? 0.45 : st.tp - 0.15)) cCone(X, o.x, -20, o.foot + 4, 70 * o.s, st.cone || cCol(i, 70), dark ? 0.55 : 0.4);
      cSpr(X, i, o.dir, o.fr, o.x, o.foot, o.s, o.a, o.rot, 1, o.sil);
      st.post && st.post(X, t, L, o, sh, o.c);
      if (cAt(sh, "pose", t, st.tp)) {
        CINE.fl = Math.max(CINE.fl, 0.45);
        cSfx(st.fx == "heart" ? "pop" : "cheer");
        const hx = o.x,
          hy = o.foot - 50 * o.s;
        if (st.fx == "conf") cPart("conf", 46, hx, hy, { w: 40 });
        if (st.fx == "spark") cPart("spark", 16, hx, hy + 10 * o.s, { w: 14 * o.s, h: 20 * o.s });
        if (st.fx == "heart") cPart("heart", 12, hx, hy, { w: 14 * o.s });
        if (st.fx == "wind") cPart("wind", 24, L.W, hy + 20 * o.s, { h: 30 * o.s });
        if (cMot()) CINE.shk = st.shake || 0.25;
      }
      // fotógrafos disparando durante o desfile
      if (st.flashes && t > 0.4 && t < st.tp + 0.6 && Math.random() < 0.12) cPart("flash", 1, R(L.W * 0.05, L.W * 0.95), R(L.yF * 0.6, L.yF + 30));
      // o emoji da queen estoura ao lado da cabeça
      if (t > st.tp + 0.05 && Q[i] && Q[i].e) {
        const k = cCl((t - st.tp - 0.05) / 0.2),
          z = 1 + 0.6 * (1 - cOut(k));
        X.save();
        X.globalAlpha = k;
        X.font = Math.round(16 * o.s * 0.5 * z) + "px VT323, serif";
        X.textAlign = "center";
        X.fillText(Q[i].e, o.x + 15 * o.s, o.foot - 56 * o.s);
        X.restore();
      }
    },
    ui(X, t, L) {
      const col = cCol(i),
        bx = L.land ? L.W * 0.56 : 30,
        bw = L.land ? L.W * 0.4 : L.W - 60,
        by = L.land ? L.h * 0.3 : L.h * 0.7;
      if (tag) cChip(X, L, tag, col);
      cBand(X, L, t, st.tp + 0.1, cNm(i), `${(Q[i].p || "").toLowerCase()} · ${b.cid || ""}`, col, bx, by, bw);
      // 4.0: o nome assenta primeiro; a frase vem depois (uma informação por vez)
      cQuote(X, L, t, st.tp + 0.95, line, bx - 20, by + L.fs(L.land ? 54 : 44) + L.fs(24) + 34, bw + 20, null, col);
    },
  };
}
// REAÇÕES: rostinhos das outras queens comentando o que acabou de acontecer
function shRx(list, lab, title, col) {
  return {
    lab,
    d: 1.6 + list.length * 0.75,
    bg(X, t, L) {
      cBgWerk(X, t, L, 0);
      X.fillStyle = "#00000080";
      X.fillRect(-L.W, -L.b, L.W * 3, L.b * 3);
    },
    ui(X, t, L) {
      cStamp(X, L, t, 0.05, title, L.W / 2, L.h * 0.22, col || "#ffd24a", L.fs(46));
      const s = L.land ? 3 : 2,
        rowH = s * 28 + 22,
        y0 = L.h * 0.38;
      list.forEach((r, k) => gfxReactRow(X, [r], L.land ? L.W * 0.25 : 24, y0 + k * rowH + s * 14, 0.6 + k * 0.7, t, s, 1, L.land ? L.W * 0.5 : L.W - 48));
    },
  };
}
// TÍTULO: cartela com holofote varrendo
function shTitle(a, b, lab, col) {
  return {
    lab,
    d: 2.1,
    jump: 1.2,
    init: () => cSfx("roll"),
    bg(X, t, L) {
      cBgVoid(X, t, L, "#2a0b45", L.W / 2, L.b / 2, 1);
      cCone(X, L.W / 2 + Math.sin(t * 1.6) * L.W * 0.3, -10, L.b, L.W * 0.35, "#ffffff", 0.18);
    },
    ui(X, t, L) {
      cStamp(X, L, t, 0.2, a, L.W / 2, L.b * 0.42, col || "#ffd24a", L.fs(72));
      if (b) cStamp(X, L, t, 0.75, b, L.W / 2, L.b * 0.42 + L.fs(58), "#ffffff", L.fs(40));
      if (cAt(this, "s", t, 0.2)) cSfx("hit");
    },
  };
}
// ELENCO REUNIDO: todas posam juntas, confete e a Madame abre a temporada
function shGroup(ids, lab) {
  return {
    lab,
    d: 3.4,
    jump: 2,
    init: () => cSfx("cheer"),
    cam: (t, L) => ({ z: 1 + 0.06 * cEase(t / 3.4), x: L.W / 2, y: L.b * 0.55 }),
    bg(X, t, L) {
      cBgWerk(X, t, L, 0.4);
    },
    draw(X, t, L, sh) {
      const n = ids.length,
        sp = (L.W * 0.9) / n,
        s = Math.max(1.4, Math.min(L.sF * 0.62, sp / 21)),
        foot = L.land ? L.b - L.h * 0.12 : L.h * 0.62;
      ids.forEach((i, k) => {
        const x = L.W * 0.05 + sp * (k + 0.5),
          on = t > 0.25 + k * 0.07;
        cSpr(X, i, 0, on ? cPose(i) : 20, x, foot - (k % 2) * 6 * s, s, 1, 0, 1);
      });
      if (cAt(sh, "c", t, 0.3)) cPart("conf", 90, L.W / 2, L.h * 0.2, { w: L.W / 2 });
    },
    ui(X, t, L) {
      cStamp(X, L, t, 0.5, (typeof tmT == "function" && tmT() && tmT().go) || "QUE COMECE A TEMPORADA!", L.W / 2, L.h * 0.2, "#ffd24a", L.fs(56));
    },
  };
}
// VITÓRIA: close dourado, pulo de alegria, confete e as colegas reagindo
function shWin(i, title, sub, rx) {
  return {
    lab: title,
    d: 4.8,
    jump: 2.9,
    init: () => (cSfx("win"), cineHop(this)),
    cam: (t, L) => ({ z: 1 + 0.08 * cEase(t / 4.8), x: L.W / 2, y: L.b / 2 }),
    bg(X, t, L) {
      cBgVoid(X, t, L, "#7a5200", L.land ? L.W * 0.3 : L.W / 2, L.b * 0.45, 1);
    },
    draw(X, t, L, sh) {
      const cx = L.land ? L.W * 0.3 : L.W / 2,
        s = Math.max(3, Math.floor(Math.min((L.h * (L.land ? 0.62 : 0.5)) / 44, (L.W * (L.land ? 0.34 : 0.6)) / 32))),
        hop = t < 0.7 ? -Math.abs(Math.sin(t * Math.PI * 2.8)) * 4 * s : 0;
      cCrop(X, i, "bust", cx, L.b * 0.47 + hop, s, 0, t < 0.5 ? 3 : cPose(i));
      if (cAt(sh, "c", t, 0.15)) cPart("conf", 70, cx, L.h * 0.1, { w: L.W * 0.3 });
      if (Math.random() < 0.2) cPart("spark", 1, cx + R(-16, 16) * s, L.b * 0.47 + R(-20, 20) * s);
    },
    ui(X, t, L) {
      const tx = L.land ? L.W * 0.72 : L.W / 2,
        ty = L.land ? L.h * 0.36 : L.h * 0.13;
      cStamp(X, L, t, 0.25, title, tx, ty, "#ffd24a", L.fs(L.land ? 56 : 46));
      if (sub) cStamp(X, L, t, 1.05, sub, tx, ty + L.fs(42), "#fff", L.fs(28));
      if (rx && rx.length) {
        const s = L.land ? 2 : 2,
          rowH = s * 28 + 18,
          y0 = L.land ? L.h * 0.5 : L.h * 0.74;
        rx.slice(0, L.land ? 3 : 2).forEach((r, k) => gfxReactRow(X, [r], L.land ? L.W * 0.55 : 24, y0 + k * rowH + s * 14, 2 + k * 0.6, t, s, 1, L.land ? L.W * 0.4 : L.W - 48));
      }
    },
  };
}
function cineHop() {
  CINE.fl = 0.5;
  if (cMot()) CINE.shk = 0.35;
}
// CRÍTICA DEVASTADORA: a Madame fala num close frio; corte para a queen, o vidro trinca
function shCritHost(line) {
  return {
    lab: "Crítica da Madame",
    d: 1.4 + cRead(line) + 1.0,
    jump: 1.4 + cRead(line),
    init: () => cSfx("gasp"),
    cam: (t, L) => ({ z: 1 + 0.06 * cEase(t / 4), x: L.W / 2, y: L.b / 2 }),
    bg(X, t, L) {
      cBgVoid(X, t, L, "#12305a", L.land ? L.W * 0.28 : L.W / 2, L.b * 0.42, 0);
      cCone(X, L.land ? L.W * 0.28 : L.W / 2, -10, L.b, L.W * 0.4, "#9fd0ff", 0.25);
    },
    draw(X, t, L) {
      const s = Math.max(3, Math.floor(Math.min((L.h * 0.72) / 44, (L.W * (L.land ? 0.4 : 0.6)) / 32)));
      cCrop(X, "host", "bust", L.land ? L.W * 0.28 : L.W / 2, L.land ? L.b * 0.47 : L.h * 0.34, s, L.land && t > 0.5 ? 2 : 0, 20);
    },
    ui(X, t, L) {
      const x = L.land ? L.W * 0.52 : 24,
        w = L.land ? L.W * 0.44 : L.W - 48,
        y = L.land ? L.h * 0.34 : L.h * 0.66;
      cQuote(X, L, t, 0.45, line, x, y, w, "MADAME LANTEJOULA", "#9fd0ff");
    },
  };
}
function shCritQueen(i, me) {
  let cr = null;
  return {
    lab: me ? "Você" : cNm(i),
    d: 2.4,
    init() {
      cSfx("bottom");
    },
    cam: (t, L) => ({ z: 1 + 0.22 * cEase(t / 2.4), x: L.W / 2, y: L.b * 0.45 }),
    bg(X, t, L) {
      cBgVoid(X, t, L, "#0d1d3a", L.W / 2, L.b * 0.45, 0);
    },
    draw(X, t, L, sh) {
      const s = Math.max(4, Math.floor(Math.min((L.h * 0.7) / 28, (L.W * 0.6) / 24))),
        cx = L.W / 2,
        cy = L.b * 0.45;
      cCrop(X, i, "face", cx, cy, s, 0, 20);
      // luz fria: vinheta azul escurecendo as bordas
      const vg = X.createRadialGradient(cx, cy, 8 * s, cx, cy, Math.max(L.W, L.b) * 0.7);
      vg.addColorStop(0, "rgba(20,50,120,0)");
      vg.addColorStop(1, "rgba(4,10,30,0.85)");
      X.fillStyle = vg;
      X.fillRect(-L.W, -L.b, L.W * 3, L.b * 3);
      // lágrimas caindo dos olhos
      if (t > 0.9 && Math.random() < 0.06) cPart("tear", 1, cx + P([-4, 3]) * s, cy - 1 * s);
      if (cAt(sh, "crack", t, 0.55)) {
        cSfx("hit");
        if (cMot()) CINE.shk = 0.5;
        cr = cCracks(cx + R(-30, 30), cy + R(-20, 20), Math.max(L.W, L.b));
      }
      if (cr) cDrawCracks(X, cr, cCl((t - 0.55) / 0.25));
    },
    ui(X, t, L) {
      cChip(X, L, me ? "Você" : cNm(i), "#9fd0ff");
    },
  };
}
function cCracks(x, y, r) {
  const out = [];
  for (let k = 0; k < 9; k++) {
    let a = (k / 9) * Math.PI * 2 + R(-0.2, 0.2),
      px = x,
      py = y;
    const seg = [[px, py]];
    for (let j = 0; j < 6; j++) {
      a += R(-0.4, 0.4);
      const l = R(r * 0.04, r * 0.11);
      px += Math.cos(a) * l;
      py += Math.sin(a) * l;
      seg.push([px, py]);
    }
    out.push(seg);
  }
  return out;
}
function cDrawCracks(X, cr, k) {
  X.save();
  X.strokeStyle = "#e8f4ff";
  X.lineWidth = 2;
  X.globalAlpha = 0.8;
  cr.forEach((seg) => {
    const n = Math.max(1, Math.round(seg.length * k));
    X.beginPath();
    X.moveTo(seg[0][0], seg[0][1]);
    for (let j = 1; j < n; j++) X.lineTo(seg[j][0], seg[j][1]);
    X.stroke();
  });
  X.restore();
}
// FRENTE A FRENTE: tela dividida, as duas se encaram, o "VS" bate
function shVs(a, b, title, sub) {
  return {
    lab: title,
    d: 3.9,
    jump: 1.7,
    init: () => cSfx("swoosh"),
    bg(X, t, L) {
      const k = cOut(t / 0.35),
        off = (1 - k) * L.W * 0.5;
      X.fillStyle = "#5c0d4f";
      X.beginPath();
      X.moveTo(-off, 0);
      X.lineTo(L.W * 0.58 - off, 0);
      X.lineTo(L.W * 0.42 - off, L.b + 50);
      X.lineTo(-off, L.b + 50);
      X.fill();
      X.fillStyle = "#0d2f5c";
      X.beginPath();
      X.moveTo(L.W * 0.58 + off, 0);
      X.lineTo(L.W + off, 0);
      X.lineTo(L.W + off, L.b + 50);
      X.lineTo(L.W * 0.42 + off, L.b + 50);
      X.fill();
      X.strokeStyle = "#fff";
      X.lineWidth = 4;
      X.beginPath();
      X.moveTo(L.W * 0.58, 0);
      X.lineTo(L.W * 0.42, L.b + 50);
      X.stroke();
    },
    draw(X, t, L) {
      const k = cOut(t / 0.4),
        s = Math.max(3, Math.floor(Math.min((L.h * 0.62) / 44, (L.W * 0.4) / 32))),
        y = L.land ? L.b * 0.5 : L.b * 0.42;
      cCrop(X, a, "bust", L.W * 0.24 - (1 - k) * L.W * 0.5, y, s, 2, 20);
      cCrop(X, b, "bust", L.W * 0.76 + (1 - k) * L.W * 0.5, y, s, 1, 20);
    },
    ui(X, t, L) {
      if (cAt(this, "vs", t, 0.5)) {
        CINE.fl = 0.5;
        cSfx("hit");
        if (cMot()) CINE.shk = 0.7;
      }
      cStamp(X, L, t, 0.5, "VS", L.W / 2, L.b * 0.5, "#ffd24a", L.fs(110));
      const ny = L.land ? L.b * 0.88 : L.b * 0.8;
      if (t > 0.6) {
        cTxt(X, cNm(a), L.W * 0.24, ny, "#fff", L.fs(36), "center");
        cTxt(X, cNm(b), L.W * 0.76, ny, "#fff", L.fs(36), "center");
      }
      cStamp(X, L, t, 1.4, title, L.W / 2, L.h * 0.14, "#fff", L.fs(44));
      if (sub) cStamp(X, L, t, 2.2, sub, L.W / 2, L.h * 0.14 + L.fs(34), "#ffd24a", L.fs(26));
    },
  };
}
// PALCO COM DUAS: eliminação, Brilho Duplo, Apagão Duplo e coroação
// mode: elim (a fica, b apaga a luz) · ds (as duas venceram) · dx (nenhuma venceu) · crown (a é coroada)
function shStage(a, b, mode) {
  const T = {
    elim: { d: 4.1, big: "APAGA A LUZ", sub: cNm(b), col: "#ff2d55", tOff: [9, 1.5] },
    ds: { d: 4.2, big: "✨ BRILHO DUPLO ✨", sub: "As duas venceram. As duas ficam!", col: "#ffd24a", tOff: [9, 9] },
    dx: { d: 4.2, big: "APAGÃO DUPLO", sub: "Nenhuma venceu. As duas saem.", col: "#b9b3c9", tOff: [0.9, 1.6] },
    crown: { d: 4.2, big: (typeof tmCrown == "function" ? tmCrown() : "A Superstar da Temporada").toUpperCase(), sub: cNm(a), col: "#ffd24a", tOff: [9, 9] },
  }[mode];
  const tWin = mode == "crown" ? 1.7 : 0.8;
  return {
    lab: T.big.replace(/✨ /g, "").replace(/ ✨/g, ""),
    d: T.d,
    jump: mode == "crown" ? 2.4 : 2,
    init: () => cSfx("roll"),
    cam(t, L) {
      const k = cEase((t - tWin) / 0.8),
        fx = mode == "elim" || mode == "dx" ? L.W * 0.62 : mode == "crown" ? L.W * 0.36 : L.W / 2;
      return { z: 1 + 0.18 * k, x: cLerp(L.W / 2, fx, k), y: cLerp(L.b / 2, L.b * 0.5, k) };
    },
    bg(X, t, L) {
      cBgStage(X, t, L);
    },
    draw(X, t, L, sh) {
      const s = Math.max(2, Math.floor(L.sF * 0.9)),
        foot = L.land ? L.b - L.h * 0.1 : L.h * 0.66,
        xa = L.W * 0.36,
        xb = L.W * 0.64,
        off = (q, t0) => t > t0 + 0.12 || (t > t0 && Math.random() < 0.5);
      // suspense: os holofotes pulsam
      const pul = 0.32 + 0.1 * Math.sin(t * 9);
      [
        [a, xa, T.tOff[0]],
        [b, xb, T.tOff[1]],
      ].forEach(([q, x, t0], k) => {
        const out = off(q, t0),
          gold = (mode == "ds" && t > tWin) || (mode == "crown" && k == 0 && t > tWin) || (mode == "elim" && k == 0 && t > tWin),
          dim = mode == "crown" && k == 1 && t > tWin;
        if (!out) cCone(X, x, -20, foot + 4, 70 * s, gold ? "#ffd24a" : "#ffffff", dim ? 0.12 : t < tWin ? pul : 0.45);
        const fr = gold ? cPose(q) : out ? 20 : t > 0.3 ? 20 : 21,
          gray = out ? 0.35 : 1;
        cSpr(X, q, out && mode != "dx" && t > t0 + 0.6 ? 3 : 0, out ? 20 : fr, x, foot, s, gray, 0, 1);
        if (out && cAt(sh, "o" + k, t, t0 + 0.12)) {
          cSfx("sash");
          cPart("dust", 14, x, foot - 40 * s, { w: 16 * s, h: 20 * s });
        }
      });
      // o escuro avança sobre quem saiu
      if (mode == "elim" && t > T.tOff[1]) {
        X.fillStyle = `rgba(0,0,0,${0.45 * cCl((t - T.tOff[1]) / 0.5)})`;
        X.fillRect(L.W / 2, -L.b, L.W * 2, L.b * 3);
      }
      if (mode == "dx" && t > 1.6) {
        X.fillStyle = `rgba(0,0,0,${0.55 * cCl((t - 1.6) / 0.6)})`;
        X.fillRect(-L.W, -L.b, L.W * 3, L.b * 3);
      }
      if (cAt(sh, "w", t, tWin) && (mode == "ds" || mode == "crown" || mode == "elim")) {
        CINE.fl = mode == "elim" ? 0.25 : 0.5;
        cSfx(mode == "elim" ? "pop" : "cheer");
        if (mode != "elim") cPart("conf", mode == "crown" ? 110 : 70, L.W / 2, L.h * 0.15, { w: L.W * 0.4 });
      }
      // a coroa desce
      if (mode == "crown" && t > tWin) {
        const k = cOut((t - tWin) / 0.7);
        X.font = Math.round(22 * s * 0.5) + "px VT323, serif";
        X.textAlign = "center";
        X.fillText("👑", xa, cLerp(-30, foot - 66 * s, k));
      }
    },
    ui(X, t, L) {
      const t0 = mode == "elim" ? T.tOff[1] + 0.15 : mode == "dx" ? 1.75 : tWin + 0.1;
      if (mode == "crown" && t < tWin) cStamp(X, L, t, 0.3, (typeof tmCrown == "function" ? tmCrown().replace(/^A /, "E a ") : "E a Superstar da Temporada") + " é…", L.W / 2, L.h * 0.16, "#fff", L.fs(40));
      cStamp(X, L, t, t0, T.big, L.W / 2, L.h * 0.16, T.col, L.fs(mode == "crown" ? 50 : 64));
      cStamp(X, L, t, t0 + 0.8, T.sub, L.W / 2, L.h * 0.16 + L.fs(44), "#fff", L.fs(30));
    },
  };
}
// SAÍDA: quem apagou a luz atravessa a Werk Room de volta para a porta, com a última frase
function shExit(i, line) {
  const rd = cRead(line);
  return {
    lab: "Até logo, " + (Q[i] ? Q[i].n.split(" ")[0] : ""),
    d: 1.6 + rd + 1.2,
    jump: 1.6 + rd,
    bg(X, t, L) {
      cBgWerk(X, t, L, t < 2.6 + rd ? 0.7 : 0.7 * (1 - cCl((t - 2.6 - rd) / 0.3)));
    },
    draw(X, t, L) {
      const p = cCl((t - 0.3) / (1.4 + rd)),
        e = cEase(p),
        stopX = L.W / 2,
        floor = L.land ? L.b - L.h * 0.07 : L.h * 0.63,
        s = cLerp(L.sF, L.sF * 0.42, e);
      cSpr(X, i, t < 0.3 ? 0 : 3, t < 0.3 ? 20 : 10 + (Math.floor(p * 12) % 8), cLerp(stopX, L.W / 2, e), cLerp(floor, L.yF, e), s, 1 - cCl((p - 0.85) / 0.15), 0, 1);
      if (Math.random() < 0.05) cPart("dust", 1, R(0, L.W), R(0, L.yF));
    },
    ui(X, t, L) {
      cQuote(X, L, t, 0.3, line, L.land ? L.W * 0.25 : 20, L.h * 0.76, L.land ? L.W * 0.5 : L.W - 40, cNm(i).toUpperCase(), cCol(i));
    },
  };
}

// ================= ROTEIROS =================
// abertura: cartela → cada queen entra (a jogadora por último) → reações a cada 4 → elenco reunido
// 4.2: noTitle = a promo da temporada (show6.js) já abriu a temporada; a cartela "TEMPORADA N" não se repete
function cineOpen(noTitle) {
  if (!S || !S.qs || !cineCan(3)) return;
  const me = Q[S.me] && !S.spec ? S.me : null,
    npc = S.qs.filter((i) => i !== me).sort(() => Math.random() - 0.5),
    ord = me != null ? npc.concat([me]) : npc,
    lines = cineLines(ord),
    sty = cEntAssign(ord, me),
    shots = [shTitle(snLbl().toUpperCase(), typeof tmT == "function" && tmT() ? `${tmT().e} ${tmT().n.toUpperCase()}` : "O ELENCO", "Abertura", typeof tmT == "function" && tmT() ? tmT().c : null)],
    rxL = ["Ela chegou chegando.", "Hm. Vamos ver.", "Já gostei dela!", "Esse look… ousado.", "Concorrência forte.", "Quem é essa?!", "Tô passada.", "Nem me abalou."],
    rxE = ["😮", "🤨", "😍", "👀", "😬", "🤭", "💅", "🙄"];
  if (noTitle) shots.shift();
  (S.cine = S.cine || {}).ent = lines;
  ord.forEach((i, k) => {
    shots.push(shEnt(i, lines[i], null, i === me ? "VOCÊ" : `ENTRADA ${k + 1}/${ord.length}`, sty[i]));
    // a cada quatro entradas, corte para quem já está na Werk Room
    if ((k + 1) % 4 == 0 && k < ord.length - 1) {
      const seen = ord.slice(0, k + 1).filter((x) => x !== i),
        who = seen.sort(() => Math.random() - 0.5).slice(0, 3);
      shots.push(shRx(who.map((x, j) => [x, rxE[(k + j) % rxE.length], rxL[(k * 3 + j) % rxL.length]]), null, `E ${cNm(i).split(" ")[0]}?`, cCol(i)));
    }
  });
  shots.push(shGroup(ord, "O elenco"));
  cinePlay(shots, "Abertura da temporada");
}
const CINE_CRIT = {
  r: ["Querida, eu vi um look. Pena que ele não te viu.", "Você entrou na passarela e a passarela pediu demissão.", "Isso não foi uma silhueta. Foi um pedido de socorro.", "Tem coragem nesse look. Só faltou todo o resto."],
  m: ["Eu esperava pouco. Você conseguiu entregar menos.", "Tem uma ideia aí dentro. Ela só não saiu.", "Fiquei confusa. E eu nunca fico confusa.", "Essa prova pedia garra. Você trouxe uma desculpa."],
};
// quem reage a uma saída: as amigas choram, a rival sorri
function cineGoneRx(l, l2) {
  const ids = S.qs.filter((i) => i !== l && i !== l2),
    rel = (i) => (typeof syRel == "function" ? syRel(i, l) : "neu"),
    ally = ids.filter((i) => rel(i) == "ally" || rel(i) == "rom"),
    riv = ids.filter((i) => rel(i) == "riv"),
    pick = [...new Set(ally.slice(0, 2).concat(riv.slice(0, 1)).concat(ids.sort(() => Math.random() - 0.5)))].slice(0, 3);
  return pick.map((i) => (riv.includes(i) ? [i, P(["💅", "😏"]), P(["Uma a menos.", "Tchau, querida!", "Era questão de tempo."])] : ally.includes(i) ? [i, P(["😭", "🥺"]), P(["Não! Ela não!", "Vou sentir tanta falta…", "Isso dói em mim."])] : [i, P(["😢", "😶", "😮"]), P(["Que pesado…", "Eu não esperava.", "Pode ser qualquer uma."])]));
}

// ================= GANCHOS NO JOGO =================
// abertura da temporada
{
  const st0 = start;
  start = function () {
    const r = st0.apply(this, arguments);
    try {
      // 4.2: promo da temporada → abertura do 1º episódio → entradas na Werk Room (cada bloco pula sozinho)
      const pr = typeof shwSeason == "function" && shwSeason();
      cineOpen(pr);
    } catch (e) {
      console.error("[cine] abertura", e);
    }
    return r;
  };
}
// painel: a vencedora e a crítica devastadora (a narração espera a cena)
function cineFoc(h) {
  const m = h.match(/data-q="(\d+)" data-t="(WIN|BOTTOM)"/);
  if (!m || !S || ce().f || S.as) return;
  const i = +m[1],
    c = (S.cine = S.cine || {});
  if (m[2] == "WIN") {
    const wins = (S.hist[i] || []).filter((x) => x == "WIN").length,
      me = i === S.me,
      streak = S.ep > 0 && S.hist[i][S.ep - 1] == "WIN",
      tie = typeof syRel == "function" && S.me != null ? syRel(i, S.me) : "neu",
      imp = me ? 3 : streak ? 2 : wins <= 1 && (tie == "riv" || tie == "ally") ? 2 : 1;
    if (!cineCan(imp, 0.35)) return;
    const perf = Math.round(((S.res || {})[i] || {}).t || 80);
    cinePlay([shWin(i, me ? "VOCÊ VENCEU!" : streak ? "DE NOVO!" : "VENCEU O DESAFIO!", ce().t, gfxReacts(Math.max(76, perf), i))], me ? "Você venceu" : cNm(i));
  } else {
    const Z = S.res || {},
      bt = Object.keys(Z)
        .map(Number)
        .filter((x) => Z[x].p == "BOTTOM");
    if (!bt.length || c.critEp === S.ep || (c.critN || 0) >= 2) return;
    const low = bt.sort((x, y) => Z[x].t - Z[y].t)[0];
    if (low !== i || Z[i].t > 50 || !cineCan(1, i === S.me ? 0.85 : 0.5)) return;
    c.critEp = S.ep;
    c.critN = (c.critN || 0) + 1;
    const line = P((Z[i].r || 50) < (Z[i].m || 50) ? CINE_CRIT.r : CINE_CRIT.m);
    cinePlay([shCritHost(line), shCritQueen(i, i === S.me)], "Crítica");
  }
}
{
  const wf0 = wFoc;
  wFoc = function (h) {
    const r = wf0.apply(this, arguments);
    try {
      cineFoc(h);
    } catch (e) {
      console.error("[cine] painel", e);
    }
    return r;
  };
}
// lip sync: rivais, revanche e a final ganham o "frente a frente"
{
  const ls0 = lsyn;
  lsyn = function () {
    const self = this,
      args = arguments;
    try {
      const [a, b] = S.ls || [],
        c = (S.cine = S.cine || {});
      if (a != null && b != null && c.vsEp !== S.ep) {
        const fin = ce().f,
          rel = typeof syRel == "function" ? syRel(a, b) : "neu",
          prev = (S.lph || []).some((p) => (p[0] == a && p[1] == b) || (p[0] == b && p[1] == a)),
          meRiv = S.ls.includes(S.me) && S.ls.includes(S.riv),
          imp = fin ? 3 : rel == "riv" || prev || meRiv ? 2 : 0;
        if (imp && cineCan(imp)) {
          c.vsEp = S.ep;
          const t = fin ? "LIP SYNC PELA COROA" : prev ? "REVANCHE" : rel == "riv" || meRiv ? "RIVAIS FRENTE A FRENTE" : "LIP SYNC",
            sb = fin ? "Só uma sai daqui coroada." : rel == "riv" || meRiv ? "Só uma continua." : "";
          return cinePlay([shVs(a, b, t, sb)], "Lip Sync", () => ls0.apply(self, args));
        }
      }
    } catch (e) {
      console.error("[cine] lip sync", e);
    }
    return ls0.apply(this, args);
  };
}
// eliminação, Brilho Duplo e Apagão Duplo (a decisão já foi tomada: a cena só mostra)
{
  const el0 = elim;
  elim = function (w, l, t) {
    let played = 0;
    const self = this,
      args = arguments,
      // 4.0: depois da cena, o palco não repete a saída: FLOW.cut avisa o resto do fluxo
      go = () => {
        CINE.pend = 0;
        // 4.2: a cena já mostrou tudo; o tremor e os sons da tela antiga não tocam de novo
        if (typeof SHW != "undefined" && played) SHW.mute = Date.now() + 900;
        // 4.2: a narração que esperava a cena (seq em CINE.wait) é descartada; nada da tela antiga volta
        if (played && typeof shwCut == "function") shwCut();
        const r = el0.apply(self, args);
        if (typeof flowAfterElim == "function") flowAfterElim(w, l, t);
        return r;
      };
    if (CINE.pend) return; // a eliminação já está agendada para o fim da cena: um segundo clique não elimina de novo
    if (typeof FLOW != "undefined") FLOW.cut = null;
    try {
      if (S && !S.fn && S.ls && S.ls.length == 2) {
        const [a, b] = S.ls;
        const play = (sh, ttl) => ((played = 1), (CINE.pend = 1), typeof FLOW != "undefined" && (FLOW.cut = t == "ds" ? "ds" : t == "dx" ? "dx" : "elim"), cinePlay(sh, ttl, go));
        // 4.1: a frente DRAMA monta a sequência (Madame → fala → "Apaga a luz" → revelação); sem ela, os planos de antes
        const d5 = (tt) => {
          try {
            const r = typeof d5ElimShots == "function" ? d5ElimShots(w, l, tt) : null;
            return r && r.length ? r : null;
          } catch (e) {
            console.error("[cine] d5ElimShots", e);
            return null;
          }
        };
        if (t == "ds" && cineCan(3)) return play(d5("ds") || [shStage(a, b, "ds")], "Brilho Duplo");
        if (t == "dx" && cineCan(3)) return play(d5("dx") || [shStage(a, b, "dx"), shRx(cineGoneRx(a, b), "Na Werk Room…", "AS DUAS?!", "#b9b3c9")], "Apagão Duplo");
        if (t != "ds" && t != "dx" && l != null && Q[l]) {
          // 4.0: toda eliminação ganha a despedida (antes era sorteio, e às vezes não aparecia)
          if (cineCan(3)) {
            const shots = d5(t || "") || [shStage(w, l, "elim"), shRx(cineGoneRx(l), "Na Werk Room…", "Apagou a luz…", "#ff2d55"), shExit(l, Q[l].b)];
            return play(shots, "Eliminação");
          }
        }
      }
    } catch (e) {
      console.error("[cine] eliminação", e);
    }
    return go();
  };
}
// coroação: o suspense antes da cena da coroa
{
  const cr0 = crown;
  crown = function (w, l) {
    const self = this,
      args = arguments;
    try {
      if (Q[w] && Q[l] && cineCan(3)) return cinePlay([shStage(w, l, "crown")], "Coroação", () => (typeof FLOW != "undefined" && (FLOW.cut = "crown"), cr0.apply(self, args)));
    } catch (e) {
      console.error("[cine] coroa", e);
    }
    return cr0.apply(this, args);
  };
}
// o Retorno: a queen volta pela porta da Werk Room
{
  const wt0 = wTag;
  wTag = function (i, em) {
    const r = wt0.apply(this, arguments);
    try {
      if (em == "🔙" && Q[i] && cineCan(3)) {
        const line = P(["Voltei, queridas! Sentiram saudade?", "Achou que tinha se livrado de mim?", "Eu disse que voltava. Eu sempre volto.", "A porta abriu de novo. E eu entrei."]);
        cinePlay([shTitle("O RETORNO", cNm(i), "O Retorno", "#3ddc97"), shEnt(i, line, "O Retorno", "🔙 DE VOLTA!", P(CINE_PREF[cTemp(i)] || CINE_PREF.doce))], "O Retorno");
      }
    } catch (e) {
      console.error("[cine] retorno", e);
    }
    return r;
  };
}

// ================= MURAL DA FAMA (3.12) =================
// As campeãs das temporadas anteriores (Hall da Fama salvo no aparelho) em molduras douradas.
// Abre pela placa dourada da Werk Room, ao lado do quadro do elenco.
function muralList() {
  let h = [];
  try {
    h = hofl();
  } catch (e) {}
  const seen = new Set(),
    G = typeof hofQ == "function" ? hofQ() : {};
  return h
    .filter((x) => x && x.o && (x.pl || "").includes("Venc"))
    .filter((x) => {
      const k = (x.as ? "a" : "s") + (x.ss || 0);
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    })
    .sort((a, b) => (b.ss || 0) - (a.ss || 0) || (b.as ? 1 : 0) - (a.as ? 1 : 0))
    .map((x) => Object.assign({}, x, { crowns: (G[typeof qKey == "function" ? qKey(x) : x.n] || {}).crowns || 1 }));
}
// uma parede da galeria: até 4 molduras (2 no celular) acendendo uma a uma
function shMural(list, lab) {
  const n = list.length,
    t1 = (k) => 0.35 + k * 0.5;
  return {
    lab,
    d: t1(n) + 2.4,
    jump: t1(n),
    cam: (t, L) => ({ z: 1.04 - 0.04 * cEase(t / 4), x: L.W / 2, y: L.b / 2 }),
    bg(X, t, L) {
      cBgVoid(X, t, L, "#4a0a33", L.W / 2, L.b * 0.35, 0);
      // papel de parede de veludo e o friso dourado
      X.save();
      X.globalAlpha = 0.07;
      X.fillStyle = "#ffb3d9";
      for (let x = -L.W; x < L.W * 2; x += 28) X.fillRect(x, -L.b, 10, L.b * 3);
      X.restore();
      X.fillStyle = "#c8a030";
      X.fillRect(-L.W, L.b * 0.86, L.W * 3, 4);
      X.fillStyle = "#1a0618";
      X.fillRect(-L.W, L.b * 0.86 + 4, L.W * 3, L.b);
    },
    draw(X, t, L, sh) {
      const sp = L.W / n,
        fw = Math.min(sp * 0.74, L.h * (L.land ? 0.34 : 0.3)),
        fh = fw * 1.4,
        top = L.b * (L.land ? 0.2 : 0.24);
      list.forEach((q, k) => {
        const cx = sp * (k + 0.5),
          on = cCl((t - t1(k)) / 0.3),
          x0 = cx - fw / 2;
        if (cAt(sh, "l" + k, t, t1(k))) {
          cSfx("pop");
          cPart("spark", 10, cx, top + fh * 0.4, { w: fw * 0.4, h: fh * 0.3 });
        }
        if (on > 0) cCone(X, cx, -L.b * 0.2, top + fh, fw * 1.3, "#ffe9a8", 0.3 * on);
        // moldura dourada com fundo na cor dela
        X.fillStyle = "#7a5200";
        X.fillRect(x0 - 10, top - 10, fw + 20, fh + 20);
        X.fillStyle = "#ffd24a";
        X.fillRect(x0 - 7, top - 7, fw + 14, fh + 14);
        X.fillStyle = "#a8801a";
        X.fillRect(x0 - 3, top - 3, fw + 6, fh + 6);
        const g = X.createLinearGradient(0, top, 0, top + fh);
        g.addColorStop(0, `hsl(${(q.h | 0) % 360},55%,30%)`);
        g.addColorStop(1, "#12031c");
        X.fillStyle = g;
        X.fillRect(x0, top, fw, fh);
        const s = (fh * 0.86) / 64;
        X.save();
        X.beginPath();
        X.rect(x0, top, fw, fh);
        X.clip();
        cSpr(X, q, 0, on > 0.5 ? 30 : 20, cx, top + fh - 4, s, 1, 0, 0);
        X.restore();
        // quadro apagado até a luz chegar
        if (on < 1) {
          X.fillStyle = `rgba(7,2,13,${0.75 * (1 - on)})`;
          X.fillRect(x0 - 10, top - 10, fw + 20, fh + 20);
        }
        // coroa(s) no alto da moldura
        X.font = Math.round(fw * 0.22) + "px VT323, serif";
        X.textAlign = "center";
        X.globalAlpha = 0.4 + 0.6 * on;
        X.fillText("👑", cx, top - 12);
        X.globalAlpha = 1;
      });
    },
    ui(X, t, L) {
      const sp = L.W / n,
        fw = Math.min(sp * 0.74, L.h * (L.land ? 0.34 : 0.3)),
        fh = fw * 1.4,
        top = L.b * (L.land ? 0.2 : 0.24),
        y = top + fh + 18;
      cStamp(X, L, t, 0.05, "MURAL DA FAMA", L.W / 2, L.b * 0.12, "#ffd24a", L.fs(48));
      list.forEach((q, k) => {
        const cx = sp * (k + 0.5),
          a = cCl((t - t1(k) - 0.15) / 0.3);
        if (a <= 0) return;
        X.save();
        X.globalAlpha = a;
        const pw = Math.min(sp * 0.92, fw + 60),
          fs = L.fs(24);
        X.fillStyle = "#0b0214e8";
        X.fillRect(cx - pw / 2, y, pw, fs * 2.5 + 12);
        X.fillStyle = "#ffd24a";
        X.fillRect(cx - pw / 2, y, pw, 3);
        X.font = fs + "px VT323, monospace";
        let f = fs;
        while (f > 14 && X.measureText(q.n).width > pw - 12) {
          f -= 2;
          X.font = f + "px VT323, monospace";
        }
        cTxt(X, q.n, cx, y + fs, "#fff", f, "center");
        const sub = snLbl(q).toUpperCase() + (q.tm && typeof TEMAS != "undefined" && TEMAS[q.tm] ? " " + TEMAS[q.tm].e : "") + (q.crowns > 1 ? ` · 👑×${q.crowns}` : "") + (q.me ? " · VOCÊ" : "");
        cTxt(X, sub, cx, y + fs * 2.05, q.me ? "#ff9bf0" : "#ffd24a", L.fs(19), "center");
        X.restore();
      });
    },
  };
}
// abre o mural (placa dourada da Werk Room)
function muralPlay() {
  if (CINE.on) return;
  const all = muralList();
  if (!all.length) {
    typeof wmsg == "function" && wmsg("🏆 O Mural da Fama ainda está vazio. A primeira coroa pode ser a sua!");
    return;
  }
  const per = cineLay().land ? 4 : 2,
    pages = [];
  for (let k = 0; k < all.length && pages.length < 4; k += per) pages.push(all.slice(k, k + per));
  const shots = pages.map((p, k) => shMural(p, pages.length > 1 ? `Mural da Fama · ${k + 1}/${pages.length}` : "Mural da Fama"));
  cinePlay(shots, "Mural da Fama");
}
