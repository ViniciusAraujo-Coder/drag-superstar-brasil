// ================= FX 3.0 · luz, profundidade, câmera e transições =================
// Camadas (na ordem em que são desenhadas):
//   fxVoid   -> fundo fora do cenário (antes era um preto chapado)
//   fxBack   -> luzes atrás das queens (raios da coroa, holofotes do chão)
//   fxWorld  -> luzes na frente (moldura de lâmpadas, flashes da plateia, feixes)
//   fxPost   -> tela inteira (vinheta, TV antiga, clarões, cortinas entre cenas)
const FX = { shk: 0, shD: 1, shA: 0, fl: 0, flC: "#ffffff", tr: null, kind: "", bok: null, vg: null, sl: null, ct: null, hype: 0, cam: [] };
const STAGEK = ["title", "mini", "line", "judge", "lip", "elim", "crown"];
const FXPAL = {
  def: ["#1c0630", "#06010c", "#ff2bd6"],
  title: ["#2a0832", "#07010d", "#ff2bd6"],
  werk: ["#221040", "#07020f", "#9b6fff"],
  stage: ["#2a0a2e", "#08010d", "#ff2bd6"],
  elim: ["#141a3a", "#04030c", "#6a7bd8"],
  crown: ["#3a1d08", "#0a0410", "#ffd24a"],
  conf: ["#2a0626", "#050109", "#ff4fa8"],
  game: ["#160a34", "#05020d", "#2fd4c4"],
};
const fxPal = (k) => FXPAL[k] || (STAGEK.includes(k) ? FXPAL.stage : FXPAL.def);
const SCNL = {
  werk: "WERK ROOM",
  mini: "MINI CHALLENGE",
  line: "PASSARELA",
  run: "PASSARELA",
  judge: "PAINEL DE JURADOS",
  lip: "LIP SYNC",
  elim: "O VEREDITO",
  crown: "A COROAÇÃO",
  unt: "BASTIDORES",
  conf: "CONFESSIONÁRIO",
  cam: "CAMARIM",
  set: "MAXI CHALLENGE",
  ftalk: "CONVERSA COM A MADAME",
};

// ---------- API usada pelo resto do jogo ----------
function fxShake(a, d) {
  if (!CFG.motion) return;
  FX.shA = Math.max(FX.shA * (FX.shk > 0 ? 1 : 0), a);
  FX.shk = FX.shD = d || 0.4;
}
function fxFlash(c, a) {
  if (!CFG.fx) return;
  FX.flC = c || "#ffffff";
  FX.fl = Math.max(FX.fl, a || 0.5);
}
const fxHype = (v) => (FX.hype = Math.max(FX.hype, v));

// ---------- fundo fora do cenário ----------
function fxVoid(X, cv, W) {
  const k = (W && W.cfg.kind) || "def",
    p = fxPal(k),
    w = cv.width,
    h = cv.height,
    key = k + w + "x" + h;
  if (!FX.vd || FX.vd.key != key) {
    const g = X.createRadialGradient(w / 2, h * 0.42, 0, w / 2, h * 0.42, Math.hypot(w, h) * 0.62);
    g.addColorStop(0, p[0]);
    g.addColorStop(1, p[1]);
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const y = c.getContext("2d", { alpha: false });
    y.fillStyle = g;
    y.fillRect(0, 0, w, h);
    FX.vd = { key, c };
  }
  X.drawImage(FX.vd.c, 0, 0); // 22.0: fundo guardado
  if (!FX.bok)
    FX.bok = Array.from({ length: 24 }, () => ({ x: Math.random(), y: Math.random(), r: 0.012 + Math.random() * 0.03, s: 0.2 + Math.random() * 0.8, c: Math.random() }));
  const t = performance.now() / 1000,
    u = Math.min(w, h);
  X.save();
  X.globalCompositeOperation = "lighter";
  FX.bok.forEach((b, i) => {
    X.globalAlpha = Math.max(0, 0.035 + 0.03 * Math.sin(t * b.s + i));
    X.fillStyle = b.c < 0.55 ? p[2] : "#ffd24a";
    X.beginPath();
    X.arc(((b.x + t * 0.004 * b.s) % 1) * w, b.y * h, b.r * u, 0, 6.283);
    X.fill();
  });
  X.restore();
}

// ---------- luzes atrás das personagens ----------
function fxBack(X, t, W) {
  const k = W.cfg.kind;
  if (k == "crown") {
    // raios dourados girando atrás da vencedora
    X.save();
    X.globalCompositeOperation = "lighter";
    X.translate(160, 100);
    X.rotate(t * 0.25);
    X.fillStyle = "#ffd24a";
    for (let i = 0; i < 12; i++) {
      X.globalAlpha = 0.05 + 0.03 * Math.sin(t * 2 + i);
      X.beginPath();
      X.moveTo(0, 0);
      X.lineTo(Math.cos(i * 0.5236 - 0.08) * 260, Math.sin(i * 0.5236 - 0.08) * 260);
      X.lineTo(Math.cos(i * 0.5236 + 0.08) * 260, Math.sin(i * 0.5236 + 0.08) * 260);
      X.fill();
    }
    X.restore();
  }
  if (k == "elim") {
    X.save();
    X.globalAlpha = 0.18;
    X.fillStyle = "#101848";
    X.fillRect(0, 44, 320, 100);
    X.restore();
  }
}

// ---------- luzes na frente: moldura de lâmpadas, feixes e flashes ----------
function fxWorld(X, W) {
  const k = W.cfg.kind,
    t = W.t,
    stage = STAGEK.includes(k),
    now = performance.now(),
    dt = G.paused ? 0 : Math.min(0.05, (now - (FX.wt || now)) / 1000);
  FX.wt = now;
  if (stage) {
    // feixes de luz cruzando o palco (mais fortes quando a plateia está empolgada)
    const hy = Math.min(1, FX.hype / 3),
      a = 0.035 + hy * 0.05;
    cone(X, 20, 110 + Math.sin(t * 0.45) * 70, 128, 3, 26, k == "elim" ? "#6a7bd8" : "#ff2bd6", a);
    cone(X, 300, 210 - Math.sin(t * 0.5 + 1) * 70, 128, 3, 26, k == "crown" ? "#ffd24a" : "#2fd4c4", a);
    // flashes de câmera na plateia
    if (CFG.fx && Math.random() < (0.5 + FX.hype * 2.5) * dt) FX.cam.push({ x: 8 + Math.random() * 304, y: 150 + Math.random() * 40, l: 0.18 });
    for (let i = FX.cam.length - 1; i >= 0; i--) {
      const c = FX.cam[i];
      c.l -= dt;
      if (c.l <= 0) {
        FX.cam.splice(i, 1);
        continue;
      }
      glow(X, c.x, c.y, 10, "#ffffff", c.l * 3);
      F(X, c.x - 1, c.y, 3, 1, "#ffffff");
      F(X, c.x, c.y - 1, 1, 3, "#ffffff");
    }
  }
  // moldura: lâmpadas de camarim em volta do cenário (palco) ou neon (Werk Room)
  const on = Math.floor(t * 3) % 2;
  if (stage || k == "crown") {
    for (let x = -3; x < W.w + 3; x += 8) {
      const a = (((x + 3) / 8) | 0) % 2 == on;
      F(X, x, -4, 2, 2, a ? "#fff2b0" : "#a8801a");
      F(X, x, W.h + 2, 2, 2, a ? "#fff2b0" : "#a8801a");
    }
    for (let y = 4; y < W.h; y += 8) {
      const a = (((y - 4) / 8) | 0) % 2 != on;
      F(X, -4, y, 2, 2, a ? "#fff2b0" : "#a8801a");
      F(X, W.w + 2, y, 2, 2, a ? "#fff2b0" : "#a8801a");
    }
  } else if (k == "werk" || k == "unt" || k == "cam" || k == "conf") {
    X.save();
    X.globalAlpha = 0.55 + 0.15 * Math.sin(t * 2);
    X.strokeStyle = k == "conf" ? "#ff4fa8" : "#b98cff";
    X.lineWidth = 1;
    X.strokeRect(-3.5, -3.5, W.w + 7, W.h + 7);
    X.restore();
  }
}

// ---------- tela inteira ----------
function fxPost(dt) {
  const X = G.X,
    cv = G.cv;
  if (!X || !cv) return;
  X.setTransform(1, 0, 0, 1, 0, 0);
  const w = cv.width,
    h = cv.height;
  // vinheta (cacheada por tamanho)
  if (!FX.vg || FX.vg.width != w || FX.vg.height != h) {
    const c = (FX.vg = document.createElement("canvas"));
    c.width = w;
    c.height = h;
    const x = c.getContext("2d"),
      g = x.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.35, w / 2, h / 2, Math.hypot(w, h) * 0.62);
    g.addColorStop(0, "rgba(6,0,14,0)");
    g.addColorStop(1, "rgba(6,0,14,0.62)");
    x.fillStyle = g;
    x.fillRect(0, 0, w, h);
  }
  X.drawImage(FX.vg, 0, 0);
  if (CFG.crt) {
    if (!FX.sl) {
      const c = document.createElement("canvas");
      c.width = 4;
      c.height = 3;
      const x = c.getContext("2d");
      x.fillStyle = "rgba(0,0,0,0.22)";
      x.fillRect(0, 2, 4, 1);
      FX.sl = X.createPattern(c, "repeat");
    }
    X.fillStyle = FX.sl;
    X.fillRect(0, 0, w, h);
  }
  if (FX.fl > 0) {
    X.globalAlpha = Math.min(0.7, FX.fl);
    X.fillStyle = FX.flC;
    X.fillRect(0, 0, w, h);
    X.globalAlpha = 1;
    FX.fl -= dt * 2.2;
  }
  FX.hype = Math.max(0, FX.hype - dt * 0.6);
  // tremor de câmera
  if (FX.shk > 0 && !G.paused) {
    FX.shk -= dt;
    const a = FX.shA * Math.max(0, FX.shk / FX.shD) * G.sc;
    G.shx = (Math.random() * 2 - 1) * a;
    G.shy = (Math.random() * 2 - 1) * a * 0.6;
  } else G.shx = G.shy = 0;
  fxCurtain(X, w, h, dt);
}

// ---------- cortina de teatro entre as cenas ----------
function fxCurtTex() {
  const c = document.createElement("canvas");
  c.width = 40;
  c.height = 120;
  const x = c.getContext("2d");
  for (let i = 0; i < 40; i++) {
    const f = (Math.cos((i / 40) * Math.PI * 4) + 1) / 2;
    for (let y = 0; y < 120; y += 2) {
      x.fillStyle = mixc(mixc("#3a0414", "#d0305a", 0.15 + f * 0.75), "#12010a", Math.max(0, (y - 70) / 160) + (1 - y / 120) * 0.12);
      x.fillRect(i, y, 1, 2);
    }
  }
  x.fillStyle = "#ffd24a";
  x.fillRect(0, 112, 40, 3);
  x.fillStyle = "#a8801a";
  x.fillRect(0, 115, 40, 5);
  for (let i = 1; i < 40; i += 4) {
    x.fillStyle = "#ffd24a";
    x.fillRect(i, 115, 2, 4);
  }
  return c;
}
function fxCurtain(X, w, h, dt) {
  const T = FX.tr;
  if (!T) return;
  T.t += dt;
  if (!CFG.motion) {
    // versão sem movimento: um esmaecer curto
    const a = 1 - T.t / 0.25;
    if (a <= 0) return (FX.tr = null);
    X.fillStyle = "rgba(8,1,14," + a + ")";
    X.fillRect(0, 0, w, h);
    return;
  }
  const hold = 0.28,
    d = 0.62,
    p = Math.max(0, Math.min(1, (T.t - hold) / d)),
    e = 1 - Math.pow(1 - p, 3);
  if (p >= 1) return (FX.tr = null);
  if (!FX.ct) FX.ct = fxCurtTex();
  X.imageSmoothingEnabled = false;
  const half = w / 2,
    off = e * (half + 20),
    tw = Math.max(40, Math.round((40 * h) / 120 / 1.6));
  X.fillStyle = "#12010a";
  for (const s of [-1, 1]) {
    const x0 = s < 0 ? -off : half + off;
    for (let x = 0; x < half + tw; x += tw) X.drawImage(FX.ct, Math.round(x0 + x - (s < 0 ? tw / 2 : 0)), 0, tw, h);
    // sombra na borda que abre
    X.fillStyle = "rgba(0,0,0,0.45)";
    X.fillRect(s < 0 ? half - off - 6 : half + off, 0, 6, h);
  }
  // bandô dourado no topo
  const vb = Math.max(18, h * 0.07) * (1 - e * 0.6);
  X.fillStyle = "#6a0a24";
  X.fillRect(0, 0, w, vb);
  X.fillStyle = "#ffd24a";
  X.fillRect(0, vb - 4, w, 4);
  // nome da cena enquanto a cortina está fechada
  if (T.l && T.t < hold + 0.25) {
    const a = Math.max(0, Math.min(1, T.t / 0.12, (hold + 0.25 - T.t) / 0.2)),
      fs = Math.round(Math.max(12, Math.min(28, w / 34)));
    X.save();
    X.globalAlpha = a;
    X.font = fs + "px 'Press Start 2P', 'VT323', monospace";
    X.textAlign = "center";
    X.textBaseline = "middle";
    X.fillStyle = "#12010a";
    X.fillRect(w / 2 - X.measureText(T.l).width / 2 - fs, h / 2 - fs * 1.2, X.measureText(T.l).width + fs * 2, fs * 2.4);
    X.strokeStyle = "#ffd24a";
    X.lineWidth = 3;
    X.strokeRect(w / 2 - X.measureText(T.l).width / 2 - fs, h / 2 - fs * 1.2, X.measureText(T.l).width + fs * 2, fs * 2.4);
    X.shadowColor = "#ff2bd6";
    X.shadowBlur = 16;
    X.fillStyle = "#ffd24a";
    X.fillText(T.l, w / 2, h / 2 + 2);
    X.restore();
  }
}

// ---------- ganchos no motor ----------
{
  const gd0 = gdraw;
  gdraw = function (dt) {
    gd0(dt);
    try {
      fxPost(dt);
    } catch (e) {
      console.error(e);
    }
  };
  const w0 = world;
  world = function (cfg) {
    const k = cfg.kind || "",
      prev = FX.kind;
    // efeitos de fundo entram antes das personagens
    const f0 = cfg.fx;
    cfg.fx = (X, t, W) => {
      f0 && f0(X, t, W);
      fxBack(X, t, W);
    };
    const W = w0(cfg);
    if (k != prev) {
      FX.kind = k;
      FX.cam = [];
      if (prev && k != "game" && prev != "game") {
        FX.tr = { t: 0, l: SCNL[k] || "" };
        typeof sfx == "function" && sfx("curtain");
      } else if (prev) FX.tr = { t: CFG.motion ? 0.22 : 0, l: "" };
    }
    return W;
  };
  const sc0 = scene;
  scene = function (k, o, force) {
    const r = sc0(k, o, force);
    if (FX.tr && o && o.k == "ret") FX.tr.l = "O RETORNO";
    typeof auScene == "function" && auScene(k, o);
    return r;
  };
}
// momentos de impacto do julgamento, do lip sync e da eliminação
{
  const wf0 = wFoc;
  wFoc = function (h) {
    wf0(h);
    const m = h.match(/data-t="([^"]+)"/);
    if (/vencedora do desafio/.test(h)) sfx("roll");
    if (!m) return;
    if (m[1] == "WIN") {
      fxHype(3);
      fxFlash("#fff2b0", 0.35);
      sfx("cheer");
    } else if (m[1] == "BOTTOM") {
      sfx("bottom");
      fxShake(1.5, 0.35);
    } else if (m[1] == "TOP2") {
      fxHype(2);
      sfx("cheer");
    }
  };
  const le0 = wLipEnd;
  wLipEnd = function (w, l) {
    le0(w, l);
    fxHype(3);
    fxFlash("#ffffff", 0.45);
    sfx("cheer");
  };
  const el0 = elim;
  elim = function (w, l, t) {
    el0(w, l, t);
    if (t == "ds") {
      fxHype(3);
      sfx("cheer");
    } else {
      fxShake(2.2, 0.5);
      setTimeout(() => sfx("gasp"), 350);
    }
  };
  const cr0 = crown;
  crown = function (w, l) {
    cr0(w, l);
    fxHype(6);
    fxFlash("#ffd24a", 0.6);
    fxShake(1.5, 0.4);
    setTimeout(() => sfx("cheer"), 900);
  };
}
