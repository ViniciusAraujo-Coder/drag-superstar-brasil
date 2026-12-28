// ================= APRESENTAÇÃO DOS MINIGAMES (3.7) =================
// Camada comum a todos os minigames:
//   camZoom(z, x, y, segundos)  zoom de câmera com foco num ponto do cenário (volta sozinho a 1)
//   gSlow(fator, segundos)      câmera lenta (o mundo anda mais devagar; a interface não)
//   gCut(texto, cor, id, frame) "cut-in": faixa diagonal com close da queen nos grandes momentos
//   gOver(X, g)                 (substituído) tela de abertura animada e tela de resultado com estrelas
// Os jogos continuam funcionando sem chamar nada daqui; quem chama ganha os efeitos.
const GFX = { slow: 1, slt: 0, cut: null, cutT: -9, cur: null, k: null, cd: 0, ins: null };

// ================= DIRETOR DE CÂMERA (3.7.1) =================
// Regras: só três planos (geral, médio, close), medidos em "degraus" da escala de pixel (o médio
// é 1 degrau mais perto, o close 2) para a arte continuar nítida; transição com aceleração e
// freada suaves (nunca salto); o foco vai de onde a câmera está até o alvo junto com o zoom;
// a imagem nunca sai do cenário; um pedido não atropela outro mais importante; e, durante a
// jogada, jogos com pistas/medidores no cenário não aproximam (o close fica para o resultado).
const CAM = { za: 1, zb: 1, fa: null, fb: null, t: 1, dur: 0.5, hold: 0, pri: 0, last: -9, trk: null, z: 1, f: null, now: 0 };
const CAM_HUD = new Set(["danca", "salto", "canto", "piada", "atelie", "stand", "luz", "tips", "papa", "make", "look", "fio", "talk", "impro", "novela", "cena"]);
const camEase = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));
function camStep(kind) {
  const s = G.sc || 3,
    n = kind == "close" ? 2 : kind == "medium" ? 1 : 0,
    lim = kind == "close" ? [1.4, 1.7] : [1.15, 1.34];
  if (!n) return 1;
  const z = (s + n) / s;
  return z >= lim[0] && z <= lim[1] ? z : Math.max(lim[0], Math.min(lim[1], z)); // telas pequenas: valor intermediário
}
function camPhase() {
  const g = WD && WD.g;
  if (!WD || WD.cfg.kind != "game" || !g) return "scene";
  if (g.endT != null) return "result";
  return g.tt < 0 ? "intro" : "play";
}
function camShot(kind, wx, wy, hold, pri, track) {
  if (typeof CFG != "undefined" && CFG.motion === false) return;
  if (CAM.lock && CAM.lock === WD) return; // 4.2: cena com diretor (julgamento, lip sync): só planos planejados (camHold)
  pri = pri || 1;
  const ph = camPhase();
  if (ph == "play" && kind != "wide") {
    if (CAM_HUD.has(GFX.k)) return; // pistas no cenário: nada de zoom no meio da jogada
    if (kind == "close") kind = "medium";
  }
  const busy = CAM.t < 1 || CAM.hold > 0;
  if (busy && pri < CAM.pri) return;
  if (CAM.now - CAM.last < 0.7 && pri <= CAM.pri && kind != "wide") return; // sem trocas nervosas
  CAM.za = CAM.z;
  CAM.fa = CAM.f;
  CAM.zb = camStep(kind);
  CAM.fb = kind == "wide" || wx == null ? null : [wx, wy];
  CAM.t = 0;
  CAM.dur = kind == "wide" ? 0.7 : 0.5;
  CAM.hold = kind == "wide" ? 0 : hold == null ? 1 : hold;
  CAM.pri = kind == "wide" ? 0 : pri;
  CAM.trk = track || null;
  CAM.last = CAM.now;
}
// 4.2 · plano mantido pelo diretor de cena: entra devagar e FICA até o próximo pedido (sem volta automática ao
// geral, que causava o vaivém). Repetir o mesmo plano não faz nada. Usado no julgamento e no lip sync.
function camHold(kind, wx, wy, dur) {
  if (typeof CFG != "undefined" && CFG.motion === false) kind = "wide";
  const zb = camStep(kind),
    fb = kind == "wide" || wx == null ? null : [Math.round(wx), Math.round(wy)];
  CAM.lock = WD;
  if (Math.abs(zb - CAM.zb) < 0.001 && ((!fb && !CAM.fb) || (fb && CAM.fb && Math.abs(fb[0] - CAM.fb[0]) < 3 && Math.abs(fb[1] - CAM.fb[1]) < 3))) return;
  CAM.za = CAM.z;
  CAM.fa = CAM.f;
  CAM.zb = zb;
  CAM.fb = fb;
  CAM.t = 0;
  CAM.dur = dur || 1.4;
  CAM.hold = 0;
  CAM.pri = 9;
  CAM.trk = null;
  CAM.last = CAM.now;
}
// compatibilidade: pedidos antigos viram planos
function camZoom(z, wx, wy, hold) {
  camShot(z >= 1.32 ? "close" : z > 1.04 ? "medium" : "wide", wx, wy, hold, 1);
}
function camReset() {
  CAM.pri = 0;
  CAM.hold = 0;
  camShot("wide");
}
function camTick(dt) {
  CAM.now += dt;
  if (CAM.trk && !CAM.trk.hid) CAM.fb = [CAM.trk.x, CAM.trk.y - 30 - (CAM.trk.jy || 0) * 0.5];
  if (CAM.t < 1) CAM.t = Math.min(1, CAM.t + dt / CAM.dur);
  else if (CAM.hold > 0) {
    CAM.hold -= dt;
    if (CAM.hold <= 0) {
      CAM.pri = 0;
      camShot("wide");
    }
  }
  const e = camEase(CAM.t);
  CAM.z = CAM.za + (CAM.zb - CAM.za) * e;
  CAM.e = e;
}
function gSlow(f, d) {
  if (typeof CFG != "undefined" && CFG.motion === false) return;
  GFX.slow = f;
  GFX.slt = d;
}
function gCut(t, c, id, fr) {
  if (GFX.cut || CAM.now - GFX.cutT < 1.4) return; // um cut-in por vez, com respiro
  GFX.cut = { t, c: c || "#ffd24a", id: id == null ? S.me : id, fr: fr == null ? 33 : fr, a: 0 };
  GFX.cutT = CAM.now;
  typeof snd == "function" && snd("win");
}

// transformação final (chamada pelo gdraw): parte da câmera normal e aproxima mantendo o foco no
// centro da área livre (entre o HUD e o painel), sem mostrar nada fora do cenário.
function gZoomT(sc, ox, oy, cv) {
  const top = G.hudPx || 0,
    bot = cv.height - (G.dockPx || 0),
    cw = cv.width,
    my = (top + bot) / 2,
    c0 = [(ox + cw / 2) / sc, (oy + my) / sc],
    fa = CAM.fa || c0,
    fb = CAM.fb || c0,
    e = CAM.e == null ? 1 : CAM.e,
    f = [fa[0] + (fb[0] - fa[0]) * e, fa[1] + (fb[1] - fa[1]) * e];
  CAM.f = CAM.fb || CAM.za > 1.001 ? f : null;
  const z = CAM.z;
  if (z <= 1.002 || !WD) return [sc, ox, oy];
  const s2 = sc * z,
    Ww = WD.w * s2,
    Wh = WD.h * s2;
  let nx = f[0] * s2 - cw / 2,
    ny = f[1] * s2 - my;
  nx = Ww <= cw ? (Ww - cw) / 2 : Math.max(0, Math.min(Ww - cw, nx));
  ny = Wh <= bot - top ? -top - (bot - top - Wh) / 2 : Math.max(-top, Math.min(Wh - bot, ny));
  return [s2, Math.round(nx), Math.round(ny)];
}

// nome do desafio para a tela de abertura
function gfxName(g) {
  return (GFX.cur && GFX.cur.name) || g.title || "";
}
const GCTL = {
  danca: "← ↑ ↓ → no tempo",
  canto: "↑ ↓ para afinar",
  salto: "ESPAÇO / ↑ pula · segure = mais alto · aperte antes de cair para emendar",
  memo: "repita com as setas",
  papa: "vire com as setas",
  pose: "seta da pose",
  piada: "escolha e solte com E",
  novela: "seta da emoção",
  atelie: "ande, pegue e costure com E",
  make: "E no círculo",
  stand: "← → para se mover",
  luz: "ande na luz · E no flash",
  talk: "leia o humor e responda",
  cena: "ande até a marca e reaja",
  tips: "← → para pegar o amor da plateia",
};

// ---------- tela de abertura e de resultado ----------
function gfxQueen(X, id, fr, x, y, s, dir) {
  const q = Q[id];
  if (!q) return;
  X.imageSmoothingEnabled = false;
  const en = WD && WD.ents && WD.ents.find((e) => e.id === id); // 4.1: o close do resultado mostra o look que ela está vestindo no jogo
  X.drawImage(sprC(q, dir == null ? 0 : dir, fr, en ? en.o2 : null), Math.round(x - 16 * s), Math.round(y - 63 * s), 32 * s, 64 * s);
}
const gfxEase = (t) => 1 - Math.pow(1 - Math.max(0, Math.min(1, t)), 3);

gOver = function (X, g) {
  const v = gVis(),
    W = v.cw,
    H = v.b - v.t;
  // ---- abertura: faixas de cinema, faixa diagonal com o nome, a queen entra, contagem que pulsa
  if (g._tut && !g._ok && g.endT == null) return gfxTutDraw(X, g, v);
  if (g.tt < 0 && g.endT == null) {
    const p = g.tt - (g._t0 == null ? -3 : g._t0), // 0 → duração da chamada
      e = gfxEase(p / 0.45),
      bar = Math.round(H * 0.13 * e);
    X.fillStyle = "#07010d";
    X.fillRect(0, v.t, W, bar);
    X.fillRect(0, v.b - bar, W, bar);
    const by = v.mid - 46,
      bh = 92,
      sl = (1 - e) * W;
    X.save();
    X.translate(sl, 0);
    X.fillStyle = "#12031cee";
    X.beginPath();
    X.moveTo(0, by + 14);
    X.lineTo(W, by - 10);
    X.lineTo(W, by + bh - 10);
    X.lineTo(0, by + bh + 14);
    X.fill();
    X.fillStyle = "#ff2bd6";
    X.fillRect(0, by + 10, W, 3);
    X.fillStyle = "#ffd24a";
    X.fillRect(0, by + bh + 8, W, 3);
    X.restore();
    // a queen entra pela esquerda, posando
    const qs = Math.max(2, Math.min(4, Math.floor((H * 0.5) / 64))),
      qx = -60 + gfxEase((p - 0.15) / 0.5) * (W * 0.2 + 60);
    gfxQueen(X, S.me, p > 1.2 ? 33 : 31, qx, by + bh + 14, qs, 0);
    txtC(X, gfxName(g), W * 0.58 + sl, by + 44, "#ffd24a", Math.min(40, Math.max(24, W / 26)));
    // subtítulo: a categoria (as regras ficam no "Como jogar"); só repete o título se ele disser algo novo
    const cat = g._cat ? g._cat[0] : "",
      sub = g.title && g.title != gfxName(g) ? g.title : cat;
    if (sub) txtC(X, sub, W * 0.58 + sl, by + 72, g._cat ? g._cat[1] : "#ffffffcc", 18);
    // contagem: o número nasce grande e encolhe
    const n = Math.ceil(-g.tt),
      fr = -g.tt - Math.floor(-g.tt),
      sz = Math.round(64 + fr * 50);
    if (n != GFX.cd) {
      GFX.cd = n;
      typeof snd == "function" && snd("tick");
    }
    X.globalAlpha = Math.min(1, 0.35 + fr);
    txtC(X, String(n), W * 0.58, v.b - bar - 18, "#ffffff", sz);
    X.globalAlpha = 1;
  } else if (g.tt < 0.6 && g.endT == null) {
    // 4.0: cada jogo tem o seu grito de largada (g._go); o texto sempre cabe na largura da tela
    if (GFX.cd) typeof sfx == "function" && sfx("pop");
    GFX.cd = 0;
    const s = 1 + (0.6 - g.tt) * 1.2,
      go = g._go || "JÁ!";
    X.font = "72px VT323, monospace";
    const fit = Math.min(1, (W * 0.86) / Math.max(1, X.measureText(go).width * s));
    X.globalAlpha = Math.max(0, 1 - g.tt / 0.6);
    txtC(X, go, W / 2, v.mid + 20, (g._cat && g._cat[1]) || "#ff2bd6", Math.round(72 * s * fit));
    X.globalAlpha = 1;
  }
  if (g.fb && g.fbt > 0 && g.endT == null) {
    // mensagem nova (o tempo restante subiu): o texto nasce maior e assenta
    if (g.fbt > (g._fbl || 0) + 0.01) g._fba = 0;
    g._fbl = g.fbt;
    const k = 1 + Math.max(0, 0.14 - (g._fba = (g._fba || 0) + 1 / 60)) * 2.2;
    const [fx, fy] = gfxFbPos(v);
    txtC(X, g.fb, fx, fy - (k - 1) * 30, g.fbc || "#ffffff", Math.round(28 * k));
  }
  // ---- resultado (3.7.1): "FIM!" → close da queen + nota contando + estrelas carimbadas →
  // reações de amigas/rivais → "continuar". A câmera do cenário faz um plano médio suave nela.
  if (g.endT != null) gfxResult(X, g, v);
};

// ---------- ganchos no motor ----------
{
  const up0 = wupd;
  wupd = function (W, dt) {
    if (GFX.slt > 0) {
      GFX.slt -= dt;
      if (GFX.slt <= 0) GFX.slow = 1;
    }
    up0(W, dt * GFX.slow);
  };
  const gd1 = gdraw;
  gdraw = function (dt) {
    camTick(dt);
    gd1(dt);
    try {
      gfxCutDraw(dt);
      gfxInsDraw(dt);
    } catch (e) {
      console.error(e);
    }
  };
  // nome do desafio atual (para a abertura)
  const mg0 = miniGo,
    mr0 = mround;
  miniGo = function () {
    try {
      const [k] = mkOf(ce());
      GFX.cur = { k, name: ce().mi.n };
    } catch (e) {
      GFX.cur = null;
    }
    return mg0.apply(this, arguments);
  };
  mround = function () {
    try {
      const [k] = xkOf(ce());
      GFX.cur = { k, name: ce().t };
    } catch (e) {
      GFX.cur = null;
    }
    return mr0.apply(this, arguments);
  };
  const w0 = world;
  world = function (cfg) {
    const W = w0(cfg);
    Object.assign(CAM, { za: 1, zb: 1, z: 1, fa: null, fb: null, f: null, t: 1, e: 1, hold: 0, pri: 0, trk: null, lock: null });
    GFX.slow = 1;
    GFX.slt = 0;
    GFX.cut = null;
    if (cfg.kind != "game") GFX.cur = null;
    return W;
  };
  // o resultado dura o suficiente para ser lido (antes 2 s) e pode ser pulado com E/espaço/toque
  gTick = function (g, dt) {
    if (wblk()) return 1;
    if (g.endT != null) {
      g.endT += dt;
      if (g.endT > (g.endD || 4.4) && !g.cbd) {
        g.cbd = 1;
        GFX.ins = null;
        g.cb(g.perf);
      }
      return 1;
    }
    if (g._ok == null) gfxTutStart(g);
    if (!g._ok) {
      g._tw = (g._tw || 0) + dt;
      // a partida espera a jogadora (antes começava sozinha após 25 s e ela perdia rodadas sem saber)
      return 1;
    }
    g.tt += dt;
    if (g.fbt > 0) g.fbt -= dt;
    return 0;
  };
  const skip = (e) => {
    const g = WD && WD.g;
    if (document.querySelector(".tut17")) return; // 17.5: tutorial em partes aberto: as teclas são dele
    // explicação na tela: E/espaço/Enter/toque começam a partida (as outras teclas não fazem nada)
    if (g && g._tut && !g._ok) {
      if (e.type == "keydown" && (e.key || "").toLowerCase() == "escape") return; // 4.0: a pausa continua funcionando no cartão
      if (e.type == "pointerdown") return; // 4.0: o cartão é DOM; o toque no palco não começa sozinho
      if (e.type == "keydown" && !["e", " ", "enter"].includes((e.key || "").toLowerCase())) return e.preventDefault(), e.stopImmediatePropagation();
      // 8.0: só um toque NOVO, depois de 1 s, fecha o cartão (quem vinha apertando Enter nos diálogos pulava o tutorial)
      if (g._tw > 1 && !e.repeat) gfxTutGo(g);
      e.preventDefault();
      e.stopImmediatePropagation();
      return;
    }
    if (!g || g.endT == null || g.cbd || g.endT < 1.3) return;
    if (e.type == "keydown" && !["e", " ", "enter"].includes((e.key || "").toLowerCase())) return;
    g.endT = Math.max(g.endT, (g.endD || 4.4) - 0.05);
    e.preventDefault();
    e.stopImmediatePropagation();
  };
  window.addEventListener("keydown", skip, true);
  window.addEventListener("pointerdown", (e) => e.target && e.target.id == "gcv" && skip(e), true);
  // qual jogo está rodando (para as regras da câmera): embrulha cada GAMES[k] depois que todos os arquivos carregaram
  const wrapG = () => {
    for (const k in GAMES)
      if (!GAMES[k]._gfx) {
        const f0 = GAMES[k],
          f1 = function () {
            GFX.k = k;
            GFX.o = arguments[0] || {};
            return f0.apply(this, arguments);
          };
        f1._gfx = 1;
        GAMES[k] = f1;
      }
  };
  window.addEventListener("load", wrapG);
  setTimeout(wrapG, 0);
}
// ---------- cut-in: faixa diagonal com close da queen ----------
const GFX_FAST = new Set(["danca", "salto", "fio", "canto", "stand", "tips", "luz", "papa"]);
function gfxCutDraw(dt) {
  const c = GFX.cut;
  if (!c) return;
  c.a += dt;
  const T = 1.25;
  if (c.a > T) return (GFX.cut = null);
  const X = G.X,
    v = gVis();
  X.setTransform(G.dpr, 0, 0, G.dpr, 0, 0);
  const inn = gfxEase(c.a / 0.22),
    out = c.a > T - 0.2 ? gfxEase((c.a - (T - 0.2)) / 0.2) : 0,
    W = v.cw,
    // 3.7.2: em jogos de ação contínua a faixa é baixa e fica no alto (não cobre setas/obstáculos)
    fast = camPhase() == "play", // 3.7.2: na jogada, sempre faixa baixa (nunca a faixa do meio sobre as queens)
    h = fast ? 78 : Math.min(170, (v.b - v.t) * 0.42),
    y = fast ? (GFX_FAST.has(GFX.k) && GFX.k != "danca" && GFX.k != "canto" ? v.t + 4 : v.b - h - 4) : v.mid - h / 2, // dança e canto: setas/melodia no alto → faixa embaixo, sobre a plateia
    sx = (1 - inn) * -W + out * W;
  X.save();
  X.translate(sx, 0);
  X.fillStyle = "#12031cf0";
  X.beginPath();
  X.moveTo(0, y + 22);
  X.lineTo(W, y);
  X.lineTo(W, y + h - 22);
  X.lineTo(0, y + h);
  X.fill();
  // linhas de velocidade
  X.fillStyle = c.c;
  for (let i = 0; i < 7; i++) {
    const ly = y + 18 + ((i * 37 + c.a * 600) % (h - 30));
    X.globalAlpha = 0.25;
    X.fillRect(((i * 97 + c.a * 1400) % (W + 200)) - 200, ly, 160, 2);
  }
  X.globalAlpha = 1;
  X.fillRect(0, y + 18, W, 3);
  X.fillRect(0, y + h - 6, W, 3);
  // close do rosto: recorte da cabeça do sprite, bem grande
  const q = Q[c.id];
  if (q) {
    const s = Math.floor((h - 10) / 34),
      cv = sprC(q, 0, c.fr);
    X.imageSmoothingEnabled = false;
    X.save();
    X.beginPath();
    X.rect(W * 0.08, y + 21, 34 * s, h - 27);
    X.clip();
    X.drawImage(cv, 0, 0, 32, 40, W * 0.08, y + 6, 32 * s, 40 * s);
    X.restore();
  }
  txtC(X, c.t, W * 0.62, y + h / 2 + 12, c.c, Math.min(46, Math.max(26, W / 22)));
  X.restore();
}

// ================= PLANOS DE DESTAQUE E RESULTADO (3.7.1) =================
// recortes do sprite (32×64, de frente) para os closes
const GFX_PART = { face: [4, 1, 24, 28], lips: [9, 18, 14, 11], bust: [0, 0, 32, 44], full: [0, 0, 32, 64] };
function gfxCrop(X, id, o2, fr, part, cx, cy, s, dir) {
  const q = Q[id];
  if (!q) return null;
  const [sx, sy, sw, sh] = GFX_PART[part] || GFX_PART.bust,
    w = sw * s,
    h = sh * s,
    x = Math.round(cx - w / 2),
    y = Math.round(cy - h / 2);
  X.imageSmoothingEnabled = false;
  X.drawImage(sprC(q, dir || 0, fr, o2 || null), sx, sy, sw, sh, x, y, w, h);
  return [x, y, w, h];
}
const gfxMe2 = () => {
  const e = WD && WD.ents.find((x) => x.id === S.me);
  return e ? e.o2 : (S && S.lk) || null;
};
// reações das outras queens: amiga, rival e mais uma, cada uma com a sua cara (sem frases repetidas na mesma tela)
const GFX_RX = {
  amiga: { hi: [["😍", "Essa é minha amiga!"], ["👏", "Arrasou, mana!"], ["🥹", "Chorei aqui."]], mid: [["🙂", "Foi bem, viu?"], ["👍", "Tá no jogo!"]], lo: [["🥺", "Amanhã você volta."], ["🫂", "Vem cá, um abraço."]] },
  rival: { hi: [["🙄", "Sorte de principiante."], ["😒", "Hmpf. Ok."], ["😤", "Isso não vai se repetir."]], mid: [["😏", "Esperava mais."], ["🥱", "Morno."]], lo: [["😂", "Tô passada!"], ["💅", "Que pena… só que não."]] },
  neutra: { hi: [["😮", "Uau, olha ela!"], ["✨", "Brilhou!"]], mid: [["🤔", "Hum, até que foi."], ["😶", "Ok, ok."]], lo: [["😬", "Eita…"], ["🫣", "Não consigo olhar."]] },
};
function gfxReacts(perf, star) {
  star = star == null ? S.me : star;
  const ids = ((S && S.qs) || []).filter((i) => i !== star && Q[i]);
  if (!ids.length) return [];
  const rel = (i) => (i === S.me ? (S.rel && S.rel[star]) || 500 : (S.rel && S.rel[i]) || 500),
    by = ids.slice().sort((a, b) => rel(b) - rel(a)),
    riv = S.riv != null && ids.includes(S.riv) ? S.riv : by[by.length - 1],
    pick = [by[0], riv].concat(ids.filter((i) => i !== by[0] && i !== riv).slice(0, 1)),
    tier = perf >= 75 ? "hi" : perf >= 55 ? "mid" : "lo",
    used = new Set();
  return [...new Set(pick)].slice(0, 3).map((i) => {
    const r = i === riv && rel(i) < 600 ? "rival" : rel(i) > 600 ? "amiga" : "neutra",
      opts = GFX_RX[r][tier].filter((x) => !used.has(x[1])),
      [em, tx] = opts[Math.floor(Math.random() * opts.length)] || GFX_RX.neutra.mid[0];
    used.add(tx);
    return [i, em, tx];
  });
}
function gfxReactRow(X, list, x0, y, t0, t, s, al, mw) {
  al = al == null ? 1 : al;
  // 3.7.2: a fileira cabe na largura dada (mw): o texto de cada reação quebra em linhas
  if (mw && list.length) while (s > 1 && mw / list.length - (s * 24 + 34) < 80) s--;
  list.forEach(([id, em, tx], i) => {
    const ti = t - t0 - i * 0.22;
    if (ti < 0) return;
    const TW = mw ? Math.max(60, Math.min(150, mw / list.length - (s * 24 + 34))) : 124, // 3.7.2: largura fixa para o texto, que quebra em linhas (antes passava por baixo do próximo rosto)
      pop = 1 + Math.max(0, 0.15 - ti) * 3,
      x = x0 + i * (s * 24 + 18 + TW + 16);
    if (ti < 0.02 && typeof snd == "function") snd("tick");
    X.globalAlpha = Math.min(1, ti / 0.15) * al;
    X.fillStyle = "#1b0b2a";
    X.fillRect(x - 4, y - s * 14 - 4, s * 24 + 8, s * 28 + 8);
    gfxCrop(X, id, null, 0, "face", x + s * 12, y, s);
    X.font = Math.round(22 * pop) + "px VT323, serif";
    X.textAlign = "center";
    X.fillText(em, x + s * 24, y - s * 10);
    X.textAlign = "left";
    X.font = "16px VT323, monospace";
    X.fillStyle = "#ffffff";
    const ls = [];
    String(tx).split(" ").forEach((w) => {
      const l = ls.length ? ls[ls.length - 1] + " " + w : w;
      if (ls.length && X.measureText(l).width <= TW) ls[ls.length - 1] = l;
      else ls.push(w);
    });
    ls.forEach((l, j) => X.fillText(l, x + s * 24 + 14, y + 4 + (j - (ls.length - 1) / 2) * 16));
    X.globalAlpha = al;
  });
}
function gfxResult(X, g, v) {
  if (g.cbd && g.endT > (g.endD || 4.4)) return;
  const t = g.endT,
    W = v.cw,
    H = v.b - v.t,
    D = g.endD || 4.4,
    out = t > D - 0.3 ? Math.max(0, (D - t) / 0.3) : 1;
  if (!g._r) {
    g._r = 1;
    gSlow(0.35, 0.7);
    const me = WD && WD.ents.find((x) => x.id === S.me);
    if (me) camShot("medium", me.x, me.y - 30, D, 5, me);
    g._rx = gfxReacts(g.perf);
    if (typeof BUB != "undefined") for (const k in BUB) delete BUB[k]; // balões não ficam por cima do cartão
  }
  X.save();
  // escurece o jogo aos poucos (o plano médio continua vivo por trás)
  X.globalAlpha = Math.min(0.62, 0.48 + t * 1.4) * out; // 4.0: o "FIM!" já nasce sobre o jogo escurecido, nunca sobre um letreiro aceso
  X.fillStyle = "#07010d";
  X.fillRect(0, v.t, W, H);
  X.globalAlpha = out;
  // "FIM!" carimbado
  if (t < 0.6) {
    const k = Math.min(1, t / 0.12);
    X.globalAlpha = (t < 0.45 ? 1 : (0.6 - t) / 0.15) * out;
    txtC(X, g.perf >= 55 ? "FIM!" : "ACABOU…", W / 2, v.t + Math.min(110, H * 0.26), /* 3.7.2: no alto, não sobre a queen */ g.perf >= 55 ? "#ffd24a" : "#ff9f43", Math.round(96 - 30 * k));
    X.globalAlpha = out;
  }
  if (t >= 0.4) {
    const e = gfxEase((t - 0.4) / 0.35),
      pw = Math.min(W * 0.9, 780),
      ph = Math.min(H * 0.8, 320),
      px = (W - pw) / 2,
      py = v.mid - ph / 2 + (1 - e) * 60;
    X.globalAlpha = e * out;
    X.fillStyle = "#12031cf2";
    X.fillRect(px, py, pw, ph);
    X.fillStyle = "#ffd24a";
    X.fillRect(px, py, pw, 3);
    X.fillRect(px, py + ph - 3, pw, 3);
    // retrato: close no busto, numa janela com holofote
    const s = Math.max(2, Math.floor((ph - 110) / 44)),
      rw = 32 * s + 16,
      rx = px + 18,
      ry = py + 16,
      rh = 44 * s + 12,
      good = g.perf >= 75,
      ok = g.perf >= 55;
    const gr = X.createRadialGradient(rx + rw / 2, ry + rh * 0.35, 4, rx + rw / 2, ry + rh * 0.35, rw);
    gr.addColorStop(0, good ? "#5a2a7a" : ok ? "#3a2a5a" : "#2a2238");
    gr.addColorStop(1, "#140820");
    X.fillStyle = gr;
    X.fillRect(rx, ry, rw, rh);
    X.save();
    X.beginPath();
    X.rect(rx, ry, rw, rh);
    X.clip();
    gfxCrop(X, S.me, gfxMe2(), good ? 33 : ok ? 31 : 0, "bust", rx + rw / 2, ry + rh / 2 + 6 - Math.min(4, (t - 0.4) * 4), s);
    X.restore();
    X.font = "34px VT323, serif";
    X.textAlign = "center";
    X.fillText(good ? "🤩" : ok ? "😏" : g.perf >= 35 ? "😬" : "😭", rx + rw - 12, ry + 30);
    // nota contando, título e estrelas carimbadas
    const cx = rx + rw + (pw - rw - 36) / 2 + 18,
      tc = Math.min(1, Math.max(0, (t - 0.7) / 0.7)),
      shown = Math.round(g.perf * (1 - Math.pow(1 - tc, 2)));
    if (tc > 0 && tc < 1 && Math.floor(t * 14) != g._tk) {
      g._tk = Math.floor(t * 14);
      typeof snd == "function" && snd("tick");
    }
    // 4.0: título com a cara do jogo (g._sp.rk) e, embaixo, a avaliação geral
    const rk = g._sp && g._sp.rk ? g._sp.rk[good ? 0 : ok ? 1 : 2] : null;
    if (rk) {
      X.font = "30px VT323, monospace";
      const f = Math.min(1, (pw - rw - 60) / Math.max(1, X.measureText(rk.toUpperCase()).width));
      txtC(X, rk.toUpperCase(), cx, py + 40, good ? "#ffd24a" : ok ? "#ffffff" : "#ff9f43", Math.round(30 * f));
      txtC(X, RATE(g.perf), cx, py + 64, "#ffffffaa", 17);
    } else txtC(X, RATE(g.perf), cx, py + 48, good ? "#ffd24a" : ok ? "#ffffff" : "#ff9f43", 30);
    txtC(X, "NOTA " + shown, cx, py + 100, "#ffd24a", tc >= 1 ? Math.round(52 + Math.max(0, 0.15 - (t - 1.4)) * 60) : 52);
    const st = Math.max(1, Math.min(5, Math.round(g.perf / 20)));
    for (let i = 0; i < 5; i++) {
      const ti = t - 1.45 - i * 0.14,
        on = i < st && ti > 0,
        sz = on ? 1 + Math.max(0, 0.16 - ti) * 5 : 1;
      if (on && !g["_s" + i]) {
        g["_s" + i] = 1;
        typeof snd == "function" && snd("hit");
        // 4.0: cada estrela carimbada solta faíscas; a última dá o som do resultado
        if (typeof MG4 != "undefined" && !(typeof CFG != "undefined" && CFG.fx === false))
          for (let j = 0; j < 7; j++) {
            const an = (j / 7) * 6.283;
            MG4.fx.push({ k: "sp", x: cx + (i - 2) * 44, y: py + 138, vx: Math.cos(an) * 110, vy: Math.sin(an) * 110 - 30, a: 0, d: 0.45, c: j % 2 ? "#ffd24a" : "#ffffff" });
          }
        if (i == st - 1 && typeof sfx == "function") sfx(g.perf >= 90 ? "fan" : g.perf >= 75 ? "cheer" : g.perf < 35 ? "gasp" : "pop");
      }
      X.globalAlpha = (on ? 1 : 0.22) * e * out;
      txtC(X, "★", cx + (i - 2) * 44, py + 150, on ? "#ffd24a" : "#ffffff", Math.round(38 * sz));
    }
    X.globalAlpha = e * out;
    // 4.0: recorde pessoal deste jogo
    const rc = g._m4rec;
    if (rc && t > 2.1) {
      if (rc.rec) {
        const pop = 1 + Math.max(0, 0.18 - (t - 2.1)) * 3;
        txtC(X, "🏆 NOVO RECORDE!", cx, py + 184, "#3ddc97", Math.round(22 * pop));
      } else if (rc.prev != null) txtC(X, "recorde: " + rc.prev, cx, py + 182, "#ffffff77", 16);
    }
    // reações
    if (g._rx && g._rx.length) gfxReactRow(X, g._rx, rx + rw + 20, py + ph - (ph >= 300 ? 62 : 52), 2.2, t, ph >= 300 ? 3 : 2, e * out, px + pw - 12 - (rx + rw + 20));
    if (t > 2.4 && Math.floor(t * 2) % 2 == 0) txtC(X, "E / espaço ▸ continuar", px + pw - 120, py + ph - 10, "#ffffff99", 16);
  }
  X.restore();
}

// ---------- plano de destaque: corte para um close da queen, com legenda e reações ----------
function camInsert(o) {
  if (typeof CFG != "undefined" && CFG.motion === false && !o.force) return;
  GFX.ins = Object.assign({ fr: 33, part: "bust", col: "#ffd24a", dur: 2.2, a: 0, react: [] }, o);
  gSlow(0.3, GFX.ins.dur);
  typeof snd == "function" && snd(o.sfx || "win");
}
function gfxInsDraw(dt) {
  const n = GFX.ins;
  if (!n) return;
  n.a += dt;
  if (n.a > n.dur) return (GFX.ins = null);
  const X = G.X,
    v = gVis(),
    W = v.cw,
    H = v.b - v.t,
    a = n.a,
    k = Math.min(1, a / 0.2) * (a > n.dur - 0.3 ? Math.max(0, (n.dur - a) / 0.3) : 1);
  X.setTransform(G.dpr, 0, 0, G.dpr, 0, 0);
  X.save();
  X.globalAlpha = k;
  X.fillStyle = "#08020f";
  X.fillRect(0, v.t, W, H);
  // [recorte] tamanho inteiro, centro à esquerda, leve aproximação contínua
  const [, , sw, sh] = GFX_PART[n.part] || GFX_PART.bust,
    s = Math.max(2, Math.min(Math.round(((G.sc || 3) / (G.dpr || 1)) * 2), 7, Math.floor(Math.min((H * 0.78) / sh, (W * 0.44) / sw)))), // no máx. o dobro do cenário
    cx = W * 0.32,
    cy = v.mid + 6;
  // raios de luz girando devagar e holofote
  X.save();
  X.translate(cx, cy);
  X.rotate(a * 0.25);
  X.fillStyle = n.col;
  for (let i = 0; i < 10; i++) {
    X.globalAlpha = 0.06 * k;
    X.beginPath();
    X.moveTo(0, 0);
    X.arc(0, 0, W, (i / 10) * Math.PI * 2, (i / 10) * Math.PI * 2 + 0.22);
    X.fill();
  }
  X.restore();
  const gr = X.createRadialGradient(cx, cy, 10, cx, cy, sh * s * 0.7);
  gr.addColorStop(0, "#ffffff30");
  gr.addColorStop(1, "#ffffff00");
  X.globalAlpha = k;
  X.fillStyle = gr;
  X.fillRect(0, v.t, W, H);
  X.save();
  X.beginPath();
  X.rect(0, v.t, W, H);
  X.clip();
  gfxCrop(X, n.id, n.o2, n.fr, n.part, cx, cy - Math.min(6, a * 3), s, 0);
  X.restore();
  // faixas de cinema
  const bh = Math.round(H * 0.11 * Math.min(1, a / 0.25));
  X.fillStyle = "#000000";
  X.fillRect(0, v.t, W, bh);
  X.fillRect(0, v.b - bh, W, bh);
  // legenda entra deslizando
  const sl = (1 - gfxEase((a - 0.15) / 0.35)) * 80;
  txtC(X, n.title || "", W * 0.7 + sl, v.mid - 8, n.col, Math.min(52, Math.max(28, W / 20)));
  if (n.sub) txtC(X, n.sub, W * 0.7 + sl, v.mid + 28, "#ffffff", 22);
  if (n.react && n.react.length) gfxReactRow(X, n.react, W * 0.52, v.b - bh - 42, 0.6, a, 2, k);
  // corte: um clarão curto na entrada
  if (a < 0.09) {
    X.globalAlpha = (1 - a / 0.09) * 0.55;
    X.fillStyle = "#ffffff";
    X.fillRect(0, v.t, W, H);
  }
  X.restore();
}

// ---------- momentos de vitória fora dos minigames ----------
{
  const fo0 = wFoc;
  wFoc = function (h) {
    const r = fo0.apply(this, arguments);
    try {
      const m = String(h).match(/data-q="(\d+)" data-t="(WIN|TOP2)"/);
      if (m && GFX.lastFoc !== h) {
        GFX.lastFoc = h;
        const id = +m[1],
          e = WD && WD.ents.find((x) => x.id === id);
        if (m[2] == "WIN")
          camInsert({ id, title: id === S.me ? "VOCÊ VENCEU O DESAFIO!" : "VENCEU O DESAFIO!", sub: Q[id].n, fr: 33, part: "bust", dur: 2.6, react: gfxReacts(90, id) });
        else if (e) camShot("medium", e.x, e.y - 30, 1.8, 3);
      }
    } catch (err) {
      console.error(err);
    }
    return r;
  };
  const le0 = wLipEnd;
  wLipEnd = function (w, l) {
    const r = le0.apply(this, arguments);
    try {
      if (Q[w] && !(typeof ce == "function" && ce().f))
        camInsert(
          S.as // 23.x: no All Stars ninguém é "salva" pelo lip sync; a vencedora ganha o batom e a outra continua Top 2
            ? { id: w, title: "O BATOM É DELA!", sub: Q[w].n, fr: 33, part: "bust", dur: 2.4, col: "#ffd24a", react: Q[l] ? [[l, "👏", "Parabéns. A semana foi das duas."]] : [] }
            : { id: w, title: "SALVA PELO LIP SYNC!", sub: Q[w].n, fr: 33, part: "bust", dur: 2.4, col: "#ff2bd6", react: Q[l] ? [[l, "😭", "Não… não acredito."]] : [] },
        );
    } catch (err) {
      console.error(err);
    }
    return r;
  };
  if (typeof SCENES != "undefined" && SCENES.crown) {
    const cr0 = SCENES.crown;
    SCENES.crown = function (o) {
      const r = cr0.apply(this, arguments);
      setTimeout(() => {
        if (WD && WD.cfg.kind == "crown" && Q[o.w]) camInsert({ id: o.w, title: "A NOVA DRAG SUPERSTAR!", sub: Q[o.w].n, fr: 33, part: "bust", dur: 3.2, react: gfxReacts(95, o.w) });
      }, 1100);
      return r;
    };
  }
}

// ================= "COMO JOGAR" (3.7.2) =================
// Explicação em etapa própria, antes da contagem, só na 1ª vez de cada minigame (ou variante).
// Nas repetições: chamada rápida (nome + contagem curta). Durante o jogo, nada de instrução na tela.
const GCAT = {
  ritmo: ["RITMO", "#ff2bd6"],
  reflexo: ["REFLEXO", "#ff9f43"],
  habilidade: ["HABILIDADE", "#4a8cff"],
  criacao: ["CRIAÇÃO", "#ffd24a"],
  atuacao: ["ATUAÇÃO", "#b04aff"],
  memoria: ["MEMÓRIA", "#3ddc97"],
  decisao: ["DECISÃO", "#2fd4c4"],
};
// [categoria, ícone, como funciona, [[tecla, ação]], objetivo, quadros da demonstração]
const GTUT = {
  danca: ["ritmo", "🎵", "As setas descem até a linha dourada.", [["← ↑ ↓ →", "aperte quando a seta encostar na linha"]], "Acerte no tempo e emende combos.", [31, 33, 34, 32]],
  canto: ["ritmo", "🎤", "A melodia dourada sobe e desce.", [["↑ ↓", "segure para subir ou descer o microfone"]], "Fique dentro da faixa verde o maior tempo possível.", [20, 21, 33, 21]],
  pose: ["reflexo", "📸", "Um círculo fecha em volta da queen e pede uma pose.", [["← ↑ ↓ →", "a pose pedida"]], "Faça a pose certa quando o círculo fechar.", [30, 31, 32, 33]],
  papa: ["reflexo", "📷", "Uma câmera pisca vermelho antes de disparar.", [["← ↑ ↓ →", "vire para a câmera"]], "Esteja de frente para ela no clique.", [4, 3, 4, 33]],
  salto: ["habilidade", "👠", "Sua queen corre sozinha pelo tapete vermelho.", [["↑ / E", "pular (segure para ir mais alto)"]], "Pule os obstáculos e pegue as estrelas no ar.", [12, 40, 41, 42, 43, 44]],
  luz: ["habilidade", "💡", "O holofote passeia pelo palco.", [["← ↑ ↓ →", "fique dentro da luz"], ["E", "pose quando aparecer POSE!"]], "Brilhe na luz e acerte o flash.", [11, 13, 15, 33]],
  fio: ["habilidade", "⚖️", "Ela desfila sozinha sobre um fio dourado.", [["← →", "segure para se equilibrar"], ["setas", "pose nas marcas ✖"]], "Não caia com o vento, os flashes e as poças.", [11, 13, 31, 15]],
  atelie: ["criacao", "✂️", "Junte materiais; depois corte o molde e costure cada peça.", [["← ↑ ↓ →", "andar e pegar"], ["↑ ↓", "guiar a tesoura na linha"], ["E", "costurar nos pontos"]], "Corte perfeito + pontos certos = roupa impecável.", [11, 13, 4, 33]],
  make: ["criacao", "💄", "O pincel passeia pelo rosto da convidada.", [["E", "pincelar"]], "Aperte quando o pincel estiver no círculo verde.", [20, 21, 4, 21]],
  look: ["criacao", "👗", "As araras passam com peças de roupa.", [["← →", "andar"], ["E", "vestir a peça de cima"]], "Monte um look que combine com o tema antes do tempo.", [11, 13, 31, 33]],
  memo: ["memoria", "🪞", "A coreógrafa mostra uma sequência de passos.", [["← ↑ ↓ →", "repita na mesma ordem"]], "Acerte a sequência; cada rodada fica maior.", [3, 4, 3, 33]],
  novela: ["atuacao", "🎬", "A colega diz a fala e o diretor pede uma emoção.", [["← ↑ ↓ →", "a emoção pedida"]], "Reaja certo antes do tempo acabar.", [3, 33, 4, 31]],
  cena: ["atuacao", "🎬", "Ande até a marca ✚ e espere a deixa da colega.", [["← ↑ ↓ →", "andar / escolher a emoção"]], "Reaja com a emoção que combina com a fala.", [11, 13, 20, 33]],
  piada: ["atuacao", "🎤", "Escolha o tipo de piada e solte na hora certa.", [["← ↑ →", "tipo de piada"], ["E", "soltar"]], "Solte com o marcador na zona verde. Pesada vale mais.", [4, 34, 4, 33]],
  talk: ["decisao", "🛋️", "A Tina muda de humor a cada pergunta.", [["← ↑ ↓ →", "escolher a resposta"]], "Repare nela antes de responder.", [20, 21, 4, 21]],
  impro: ["decisao", "🎭", "Improviso relâmpago: a energia da cena cai enquanto você pensa.", [["mouse ou 1–3", "responder"]], "Aceite a ideia dela e some algo; no fim, volte a algo do começo.", [4, 3, 33, 31]],
  stand: ["decisao", "😂", "Cada setor da plateia pede um tipo de piada.", [["← →", "andar até o setor"], ["↑ ↓ E", "deboche · fofura · caras e bocas"]], "Mantenha todos rindo. Chato em pé? Corte com a tecla pedida.", [11, 4, 3, 34]],
  tips: ["decisao", "💃", "Cada setor da plateia pede um movimento.", [["← →", "andar até o setor"], ["↑ ↓ E", "cabelo · death drop · tcharam"]], "Mantenha a plateia gritando o tempo todo.", [11, 31, 44, 33]],
};
const GTUT_V = {
  "novela:mash": ["atuacao", "😭", "A câmera chega perto: hora de chorar de verdade!", [["E", "aperte sem parar"]], "Encha o medidor de lágrimas antes do tempo.", [20, 21, 20, 21]],
};
function gfxTutKey(k, o) {
  return k + ":" + ((o && (o.v || (o.mash ? "mash" : o.blind ? "blind" : ""))) || "");
}
function gfxSeen() {
  try {
    return JSON.parse(localStorage.getItem("dsb_tut") || "{}");
  } catch (e) {
    return {};
  }
}
function gfxTutStart(g) {
  const k = GFX.k,
    o = GFX.o || {},
    T = GTUT_V[gfxTutKey(k, o)] || GTUT[k];
  g._t0 = g.tt;
  GFX.cat = null;
  if (!T) return (g._ok = 1);
  const seen = gfxSeen();
  g._cat = GFX.cat = GCAT[T[0]];
  if (seen[gfxTutKey(k, o)] || (seen[k + ":"] && !GTUT_V[gfxTutKey(k, o)])) {
    // já conhece: chamada rápida
    g._ok = 1;
    g.tt = g._t0 = Math.max(g.tt, -1.7);
    return;
  }
  g._tut = T;
  g._ok = 0;
  g._tw = 0;
}
function gfxTutGo(g) {
  if (g._ok) return;
  g._ok = 1;
  g.tt = g._t0 = -2;
  const s = gfxSeen();
  s[gfxTutKey(GFX.k, GFX.o)] = 1;
  s[GFX.k + ":"] = 1;
  try {
    localStorage.setItem("dsb_tut", JSON.stringify(s));
  } catch (e) {}
  typeof snd == "function" && snd("tick");
}
function gfxWrapL(X, s, x, y, mw, sz, c, lh) {
  X.font = sz + "px VT323, monospace";
  X.textAlign = "left";
  const ls = [];
  let ln = "";
  String(s)
    .split(" ")
    .forEach((w) => {
      const t = ln ? ln + " " + w : w;
      if (X.measureText(t).width > mw && ln) {
        ls.push(ln);
        ln = w;
      } else ln = t;
    });
  ls.push(ln);
  X.fillStyle = c;
  ls.forEach((l, i) => X.fillText(l, x, y + i * (lh || sz * 1.05)));
  return ls.length * (lh || sz * 1.05);
}
function gfxKeycap(X, t, x, y, on) {
  X.font = "20px VT323, monospace";
  const w = Math.max(34, X.measureText(t).width + 18);
  X.fillStyle = on ? "#ffd24a" : "#3a2a52";
  X.fillRect(x, y + (on ? 2 : 0), w, 26);
  X.fillStyle = on ? "#fff1a8" : "#5a4680";
  X.fillRect(x, y + (on ? 2 : 0), w, 3);
  X.fillStyle = "#12031c";
  X.fillRect(x, y + 26, w, on ? 2 : 4);
  X.textAlign = "center";
  X.fillStyle = on ? "#12031c" : "#ffffff";
  X.fillText(t, x + w / 2, y + 19 + (on ? 2 : 0));
  return w;
}
function gfxTutDraw(X, g, v) {
  const T = g._tut,
    [cn, cc] = GCAT[T[0]],
    W = v.cw,
    H = v.b - v.t,
    a = g._tw || 0,
    e = gfxEase(a / 0.35),
    pw = Math.min(W - 24, 760),
    ph = Math.min(H - 16, 360),
    px = (W - pw) / 2,
    py = v.mid - ph / 2 + (1 - e) * 40;
  X.save();
  X.globalAlpha = Math.min(0.8, a * 3);
  X.fillStyle = "#07010d";
  X.fillRect(0, v.t, W, H);
  X.globalAlpha = e;
  // cartão
  X.fillStyle = "#14062a";
  X.fillRect(px, py, pw, ph);
  X.fillStyle = cc;
  X.fillRect(px, py, pw, 56);
  X.fillStyle = "#00000033";
  for (let i = 0; i < pw; i += 22) X.fillRect(px + i, py, 10, 56);
  X.font = "34px VT323, serif";
  X.textAlign = "left";
  X.fillText(T[1], px + 16, py + 40);
  // se o título não cabe ao lado da categoria (celular em pé), a categoria desce para a linha "COMO JOGAR"
  X.font = "16px VT323, monospace";
  const cw0 = X.measureText(cn).width,
    nm = gfxName(g).toUpperCase();
  const fsz = Math.min(34, Math.max(24, pw / 24));
  X.font = fsz + "px VT323, monospace";
  const nw = X.measureText(nm).width,
    catDown = nw > pw - 62 - 16 - cw0 - 14;
  X.fillStyle = "#12031c";
  if (nw <= pw - 78) X.fillText(nm, px + 62, py + 38);
  else gfxWrapL(X, nm, px + 62, py + 25, pw - 78, fsz, "#12031c", 22); // título longo: 2 linhas no cabeçalho
  if (!catDown) {
    X.font = "16px VT323, monospace";
    X.textAlign = "right";
    X.fillText(cn, px + pw - 16, py + 34);
  }
  // demonstração: a queen faz os quadros da mecânica num holofote
  const dw = Math.min(200, pw * 0.3),
    dx = px + 16,
    dy = py + 72,
    dh = ph - 140,
    s = Math.max(2, Math.min(4, Math.floor(dh / 66))),
    fr = T[5][Math.floor(a * 2.2) % T[5].length],
    gr = X.createRadialGradient(dx + dw / 2, dy + dh * 0.45, 6, dx + dw / 2, dy + dh * 0.45, dw * 0.7);
  gr.addColorStop(0, cc + "55");
  gr.addColorStop(1, "#14062a");
  X.fillStyle = gr;
  X.fillRect(dx, dy, dw, dh);
  const me = WD && WD.ents.find((x) => x.id === S.me),
    side = fr >= 10 && fr <= 17 ? 2 : fr >= 40 ? 2 : 0;
  if (Q[S.me]) {
    X.imageSmoothingEnabled = false;
    X.drawImage(sprC(Q[S.me], side, fr, me ? me.o2 : null), Math.round(dx + dw / 2 - 16 * s), Math.round(dy + dh - 64 * s), 32 * s, 64 * s);
  }
  // como jogar · comandos · objetivo
  const tx = dx + dw + 22,
    tw = px + pw - 18 - tx;
  let y = py + 86;
  X.fillStyle = cc;
  X.font = "15px VT323, monospace";
  X.textAlign = "left";
  X.fillText(catDown ? "COMO JOGAR · " + cn : "COMO JOGAR", tx, y - 14);
  y += gfxWrapL(X, T[2], tx, y + 4, tw, 22, "#ffffff", 22) + 10;
  const step = Math.floor(a * 1.6) % T[3].length;
  T[3].forEach(([k, d], i) => {
    const kk = k,
      w = gfxKeycap(X, kk, tx, y, i == step && Math.floor(a * 3.2) % 2 == 0);
    const hl = gfxWrapL(X, d, tx + w + 12, y + 19, tw - w - 12, 19, "#e9e6ff", 18);
    y += hl > 20 ? hl + 20 : 36; // descrição em 2+ linhas empurra o resto para baixo

  });
  y += 4;
  X.fillStyle = cc;
  X.font = "15px VT323, monospace";
  X.fillText("OBJETIVO", tx, y + 6);
  gfxWrapL(X, T[4], tx, y + 26, tw, 20, "#ffd24a", 20);
  // começar
  const bl = 0.75 + Math.sin(a * 5) * 0.25;
  X.globalAlpha = e * bl;
  txtC(X, "E / espaço ▸ começar", px + pw / 2, py + ph - 16, "#ffffff", 22);
  X.restore();
}

// ================= COMENTÁRIOS NO LUGAR CERTO (3.7.2) =================
// Durante a jogada, falas que não são o conteúdo do jogo saem do balão sobre a cabeça (que tampava
// setas, pistas e personagens) e viram um comentário discreto no canto superior direito: rostinho +
// texto curto, um de cada vez, com intervalo mínimo. Nos jogos em que a fala É a mecânica, o balão fica.
const GFX_TALKGAMES = new Set(["novela", "impro", "talk", "cena", "piada"]);
GFX.chat = [];
GFX.chatT = -9;
function gfxChatPump() {
  // avisos da temporada (rumores, notícias) esperam o minigame acabar em vez de cobrir o placar
  const ph = camPhase(),
    tb = document.getElementById("toast");
  if (tb) tb.style.visibility = ph == "play" || ph == "intro" ? "hidden" : "";
  if (ph != "scene" && typeof A != "undefined" && A && A.querySelector(".dhd, p.sm")) A.querySelectorAll("p.sm, .dhd").forEach((p) => p.remove());
  if (typeof TOAST != "undefined" && TOAST && (ph == "play" || ph == "intro")) {
    GFX.toastHold = TOAST;
    TOAST = null;
  } else if (GFX.toastHold && ph == "scene") {
    TOAST = Object.assign(GFX.toastHold, { u: performance.now() + 3500 });
    GFX.toastHold = null;
  }
  if (typeof BUB == "undefined" || ph != "play" || GFX_TALKGAMES.has(GFX.k)) return;
  const now = performance.now();
  for (const id in BUB) {
    const b = BUB[id];
    delete BUB[id];
    if (!b || b.u < now) continue;
    const t = String(b.t);
    if (t.length < 2 || /^[^\w\u00C0-\u017F]{1,3}$/.test(t)) continue; // só emoji: a personagem expressa sem texto
    if (CAM.now - GFX.chatT < 2.2 || GFX.chat.some((c) => c.t == t)) continue; // nada de enxurrada
    GFX.chat = [{ id, t, a: 0 }];
    GFX.chatT = CAM.now;
  }
}
function gfxChatDraw(dt) {
  const c = GFX.chat[0];
  GFX.chatRect = null;
  if (!c || !WD || WD.cfg.kind != "game") return (GFX.chat = []);
  if (GFX.cut) return; // 3.7.2: o cut-in tem a vez; o comentário espera
  c.a += dt;
  const D = Math.min(3.4, 1.4 + c.t.length * 0.045);
  if (c.a > D) return GFX.chat.shift();
  const X = G.X,
    v = gVis(),
    k = Math.min(1, c.a / 0.18) * (c.a > D - 0.3 ? (D - c.a) / 0.3 : 1),
    w = Math.min(300, v.cw * 0.42);
  X.setTransform(G.dpr, 0, 0, G.dpr, 0, 0);
  X.save();
  X.font = "16px VT323, monospace";
  const lines = [];
  let ln = "";
  c.t.split(" ").forEach((wd) => {
    const t = ln ? ln + " " + wd : wd;
    if (X.measureText(t).width > w - 62 && ln) {
      lines.push(ln);
      ln = wd;
    } else ln = t;
  });
  lines.push(ln);
  const L = lines.slice(0, 4),
    h = Math.max(44, 14 + L.length * 17);
  // 3.7.2: procura um canto livre (direita, depois esquerda, descendo) — não cobre placar, placas nem cartas
  const busy = (r) => GFX.occ.some((o) => r[0] < o[0] + o[2] && r[0] + r[2] > o[0] && r[1] < o[1] + o[3] && r[1] + r[3] > o[1]) || gfxEntHit(r);
  if (c.x != null && c.a > 0.3 && busy([c.x, c.y, w, h]) && !c.moved) (c.x = null), (c.moved = 1); // algo apareceu embaixo: muda uma vez
  if (c.x == null) {
    c.x = v.cw - w - 14;
    c.y = v.t + 58;
    search: for (let yy = v.t + 40; yy + h < v.mid + 40; yy += 16)
      for (const xx of [v.cw - w - 14, 14]) {
        const r = [xx, yy, w, h];
        if (!busy(r)) {
          c.x = xx;
          c.y = yy;
          break search;
        }
      }
  }
  const x = c.x + (1 - Math.min(1, c.a / 0.18)) * (c.x > v.cw / 2 ? 30 : -30),
    y = c.y;
  GFX.chatRect = [c.x, y, w, h];
  X.globalAlpha = k * 0.94;
  X.fillStyle = "#12031ce8";
  X.fillRect(x, y, w, h);
  X.fillStyle = "#ffd24a";
  X.fillRect(x, y, 3, h);
  const q = c.id === "host" || c.id === "dir" || !Q[c.id] ? null : c.id;
  if (q != null) {
    X.save();
    X.beginPath();
    X.rect(x + 8, y + 6, 36, h - 12);
    X.clip();
    gfxCrop(X, q, null, 0, "face", x + 26, y + h / 2 + 2, 1.5);
    X.restore();
  } else {
    X.font = "24px VT323, serif";
    X.textAlign = "center";
    X.fillText(c.id === "host" ? "🎙️" : "🎬", x + 26, y + h / 2 + 8);
  }
  X.font = "16px VT323, monospace";
  X.textAlign = "left";
  X.fillStyle = "#ffffff";
  L.forEach((l, i) => X.fillText(l, x + 52, y + 19 + i * 17));
  X.restore();
}
{
  const gd2 = gdraw;
  gdraw = function (dt) {
    try {
      gfxChatPump();
    } catch (e) {}
    gd2(dt);
    try {
      gfxChatDraw(dt);
    } catch (e) {
      console.error(e);
    }
  };
  // painel de baixo durante o jogo: só o título e os botões (a explicação foi para o "Como jogar")
  const w1 = world;
  world = function (cfg) {
    const W = w1(cfg);
    if (cfg.kind == "game" && typeof A != "undefined" && A)
      try {
        A.querySelectorAll("p.sm, .dhd").forEach((p) => p.remove()); // 3.7.2: nome da prova já aparece na abertura
      } catch (e) {}
    if (cfg.kind == "game") GFX.chat = [];
    return W;
  };
}

// ================= INTERFACE LIMPA DURANTE A JOGADA (3.7.2) =================
// 1) placar (a linha de status que todo jogo escreve no topo) vira uma pílula escura legível
// 2) instruções fixas ("segure…", "ande até…", "aperte E…") somem na jogada — estão no "Como jogar"
// 3) o feedback (PERFEITO!, ERROU!) salta em cima da queen, perto da ação, e não no meio das placas
const GFX_HINT = /^(segure|ande |aperte|use |toque|pressione|mova|fique dentro|escolha com)/i;
{
  const t0 = txtC;
  txtC = function (X, s, x, y, c, sz) {
    if (GFX.inUi && (camPhase() == "play" || camPhase() == "result")) {
      if (GFX_HINT.test(String(s))) return;
      const v = gVis();
      if (Math.abs(y - (v.t + 34)) < 4 && Math.abs(x - v.cw / 2) < 3) {
        sz = Math.min(sz || 18, 18);
        X.font = sz + "px VT323, monospace";
        // canto superior esquerdo do palco: os letreiros dos cenários ficam no centro
        const w = X.measureText(String(s)).width + 28,
          yy = v.t + 24,
          x0 = Math.max(8, Math.min(v.cw - w - 8, SP0(4)));
        X.fillStyle = "#12031ce0";
        X.fillRect(x0, yy - sz * 0.85, w, sz * 1.25);
        X.fillStyle = (GFX.cat && GFX.cat[1]) || "#ffd24a";
        X.fillRect(x0, yy + sz * 0.4 - 2, w, 2);
        gfxOcc(x0, yy - sz * 0.85, w, sz * 1.25);
        return t0.call(this, X, s, x0 + w / 2, yy, c, sz);
      }
    }
    if (GFX.inUi) {
      X.font = (sz || 15) + "px VT323, monospace";
      const w = X.measureText(String(s)).width + 6;
      gfxOcc(x - w / 2, y - (sz || 15) * 0.9, w, (sz || 15) * 1.15);
    }
    return t0.apply(this, arguments);
  };
  const w2 = world;
  world = function (cfg) {
    if (cfg.kind == "game" && cfg.ui && !cfg.ui._gfx) {
      const u0 = cfg.ui;
      cfg.ui = function (X, W, SP) {
        GFX.inUi = 1;
        GFX.occ = [];
        // letreiros pintados no cenário também são texto: entram como área ocupada (coordenadas do mundo)
        const bk = cfg.bg === bgStage ? "stage" : cfg.bg === bgSet || ["atelie", "luz", "pose", "papa", "cena", "look"].includes(GFX.k) ? "set" : typeof bgUnt != "undefined" && cfg.bg === bgUnt ? "unt" : null;
        (GFX_SIGNS[bk] || []).concat(GFX.k == "impro" ? GFX_SIGNS.impro : []).forEach(([x, y, w, h]) => {
          const [a0, b0] = SP(x, y),
            [a1, b1] = SP(x + w, y + h);
          gfxOcc(a0, b0, a1 - a0, b1 - b0);
        });
        const fr = X.fillRect,
          v = gVis();
        X.fillRect = function (x, y, w, h) {
          // painéis, cartas e medidores entram como área ocupada (fundos de tela inteira não)
          if (w >= 40 && h >= 16 && w * h < v.cw * (v.b - v.t) * 0.5) gfxOcc(x, y, w, h);
          return fr.apply(this, arguments);
        };
        try {
          return u0.apply(this, arguments);
        } finally {
          GFX.inUi = 0;
          X.fillRect = fr;
        }
      };
      cfg.ui._gfx = 1;
    }
    return w2(cfg);
  };
}
// x de tela de um x do mundo
function SP0(lx) {
  return ((lx * (G.scz || G.sc)) - (G.ox || 0)) / G.dpr;
}
// posição do feedback: acima da cabeça da queen (limitado à área visível)
function gfxFbPos(v) {
  const me = WD && WD.ents.find((x) => x.id === S.me);
  if (!me || !G.scz) return [v.cw / 2, v.t + 74];
  const sx = (me.x * G.scz - G.ox) / G.dpr,
    sy = ((me.y - (me.jy || 0) - 76) * G.scz - G.oy) / G.dpr;
  return [Math.max(120, Math.min(v.cw - 120, sx)), Math.max(v.t + 70, Math.min(v.b - 40, sy))];
}

// ================= BALÕES EM ÁREA LIVRE (3.7.2) =================
// Os balões eram desenhados depois de toda a interface: sempre por cima de placar, caixas, cartas e
// feedback. Agora a interface registra o que ocupa a tela (GFX.occ) e o balão procura um lugar livre
// perto de quem fala (acima, mais acima, à esquerda, à direita). Sem lugar livre, a fala vai para o
// letreiro de comentários no canto.
GFX.occ = [];
const GFX_SIGNS = { stage: [[96, 10, 130, 36]], set: [[70, 4, 180, 30]], unt: [[90, 0, 140, 18]], impro: [[226, 64, 72, 26]] };
function gfxOcc(x, y, w, h) {
  if (GFX.occ.length < 400) GFX.occ.push([x, y, w, h]);
}
function gfxHit(r) {
  const L = GFX.occ.concat(GFX.chatRect ? [GFX.chatRect] : []);
  return L.some((o) => r[0] < o[0] + o[2] && r[0] + r[2] > o[0] && r[1] < o[1] + o[3] && r[1] + r[3] > o[1]);
}
{
  const b0 = bubC;
  bubC = function (X, s, x, y, vw) {
    if (!WD || WD.cfg.kind != "game") return b0.apply(this, arguments);
    const ph = camPhase();
    const id = Object.keys(BUB).find((k) => BUB[k] && BUB[k].t === s);
    if (ph != "play") {
      // abertura e resultado: nada de balão por cima das chamadas e do cartão
      if (id != null) delete BUB[id];
      return;
    }
    X.font = "17px VT323, monospace";
    const ls = [];
    let ln = "";
    String(s).split(" ").forEach((w) => {
      const t = ln ? ln + " " + w : w;
      if (X.measureText(t).width > 230 && ln) {
        ls.push(ln);
        ln = w;
      } else ln = t;
    });
    ls.push(ln);
    const bw = Math.ceil(Math.max(...ls.slice(0, 4).map((l) => X.measureText(l).width))) + 16,
      bh = Math.min(4, ls.length) * 17 + 10,
      v = gVis(),
      C = [[x, y], [x, y - 30], [x - bw / 2 - 30, y + 20], [x + bw / 2 + 30, y + 20], [x, y - 60]];
    for (const [cx, cy] of C) {
      const bx = Math.max(4, Math.min(vw - bw - 4, cx - bw / 2)),
        r = [bx - 2, cy - bh - 8, bw + 4, bh + 10];
      if (r[1] < v.t + 2 || r[1] + r[3] > v.b) continue;
      if (!gfxHit(r)) return b0.call(this, X, s, cx, cy, vw);
    }
    // sem espaço: vai para o letreiro de comentários
    if (id != null) delete BUB[id];
    const t = String(s);
    if (t.length > 1 && !GFX.chat.some((c) => c.t == t)) {
      GFX.chat = [{ id, t, a: 0 }];
      GFX.chatT = CAM.now;
    }
  };
}

// retângulos (tela) das personagens do jogo: comentários e balões não ficam em cima delas
function gfxEntHit(r) {
  if (!WD || !G.scz) return false;
  return WD.ents.some((e) => {
    if (e.hid || (e.alpha != null && e.alpha < 0.3)) return false;
    const x0 = SP0(e.x - 11),
      x1 = SP0(e.x + 11),
      y0 = ((e.y - (e.jy || 0) - 68) * G.scz - (G.oy || 0)) / G.dpr,
      y1 = ((e.y + 6) * G.scz - (G.oy || 0)) / G.dpr;
    return r[0] < x1 && r[0] + r[2] > x0 && r[1] < y1 && r[1] + r[3] > y0;
  });
}
