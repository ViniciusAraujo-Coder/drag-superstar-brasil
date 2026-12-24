// ================= MINIGAMES 3.7 =================
//   👗 look   Look Relâmpago    criação/figurino: pegue nas araras as peças do tema, a queen veste na hora
//   🧵 fio    Passarela no Fio  habilidade/equilíbrio: desfile no fio dourado contra vento, flash e piso molhado
//   🎭 impro  Improviso         atuação: a parceira improvisa, você reage; cada escolha muda a cena e o final
// Também: conserto geral das entidades dos minigames e distribuição dos jogos pelos episódios.

// ---------- conserto: as entidades dos minigames são as MESMAS que o jogo controla ----------
// world() copia cada entidade; os jogos antigos mexiam no original (pose, badge, caminho) e nada aparecia.
// Para minigames, o original passa a ser a entidade desenhada (mesmo efeito do adopt() de avatar.js).
{
  const w37 = world;
  world = function (cfg) {
    const W = w37(cfg);
    if (cfg.kind == "game" && cfg.ents) {
      cfg.ents.forEach((o, k) => {
        const c = W.ents[k];
        if (!o || !c || c.id !== o.id || c === o) return;
        for (const f in c) if (o[f] === undefined || o[f] === null) o[f] = c[f];
        W.ents[k] = o;
      });
      W.me = W.ents.find((e) => e.me) || null;
    }
    return W;
  };
}

// ---------- utilidades ----------
const PCN = ["Vermelho", "Pink", "Laranja", "Amarelo", "Verde", "Turquesa", "Azul", "Roxo", "Ameixa", "Preto", "Branco", "Prata", "Rosa-bebê", "Caramelo"];
const HCN = ["Loiro", "Mel", "Rosé", "Pink", "Vinho", "Ruivo", "Laranja", "Dourado", "Platinado", "Lavanda", "Roxo", "Azul", "Turquesa", "Verde", "Café", "Castanho", "Caramelo", "Preto", "Prata", "Chiclete"];
const m37cl = (v, a, b) => Math.max(a, Math.min(b, v));
function m37hsv(h) {
  const n = parseInt(h.slice(1, 7), 16),
    r = ((n >> 16) & 255) / 255,
    g = ((n >> 8) & 255) / 255,
    b = (n & 255) / 255,
    mx = Math.max(r, g, b),
    d = mx - Math.min(r, g, b);
  let H = 0;
  if (d) {
    H = mx == r ? ((g - b) / d) % 6 : mx == g ? (b - r) / d + 2 : (r - g) / d + 4;
    H *= 60;
    if (H < 0) H += 360;
  }
  return { h: H, s: mx ? d / mx : 0, v: mx };
}
// harmonia entre duas cores: [tipo, texto, bônus]
function m37harm(c1, c2) {
  const a = m37hsv(c1),
    b = m37hsv(c2);
  if (a.s < 0.22 || b.s < 0.22 || a.v < 0.22 || b.v < 0.22) return ["neutra", "Neutro combina com tudo", 6];
  let d = Math.abs(a.h - b.h);
  d = Math.min(d, 360 - d);
  if (d <= 38) return ["ana", "Cores análogas!", 14];
  if (d >= 150) return ["comp", "Complementares!", 14];
  if (d >= 100) return ["tri", "Contraste ousado", 4];
  return ["briga", "Cores brigando…", -10];
}
const m37sparks = (W, x, y, n, cols) => {
  for (let i = 0; i < n; i++) W.parts.push({ x: x + R(-10, 10), y: y - R(0, 40), vx: R(-26, 26), vy: R(-36, -6), g: 46, c: P(cols), l: R(0.5, 1.1), k: 1 });
};
// cut-in no estilo do gCut, mas com a roupa da entidade (o2). Devolve false quando termina.
function m37cut(X, c, e, dt) {
  c.a += dt;
  const T = 1.25;
  if (c.a > T) return false;
  const v = gVis(),
    inn = gfxEase(c.a / 0.22),
    out = c.a > T - 0.2 ? gfxEase((c.a - (T - 0.2)) / 0.2) : 0,
    W = v.cw,
    h = Math.min(170, (v.b - v.t) * 0.42),
    y = v.mid - h / 2;
  X.save();
  X.translate((1 - inn) * -W + out * W, 0);
  X.fillStyle = "#12031cf0";
  X.beginPath();
  X.moveTo(0, y + 22);
  X.lineTo(W, y);
  X.lineTo(W, y + h - 22);
  X.lineTo(0, y + h);
  X.fill();
  X.fillStyle = c.c;
  X.fillRect(0, y + 18, W, 3);
  X.fillRect(0, y + h - 6, W, 3);
  const s = Math.floor((h - 10) / 40),
    cv = sprC(e.q, 0, c.fr, e.o2);
  X.imageSmoothingEnabled = false;
  X.save();
  X.beginPath();
  X.rect(W * 0.08, y + 21, 34 * s, h - 27);
  X.clip();
  X.drawImage(cv, 0, 0, 32, 64, W * 0.08, y + 6, 32 * s, 64 * s);
  X.restore();
  txtC(X, c.t, W * 0.62, y + h / 2 + 12, c.c, Math.min(46, Math.max(26, W / 22)));
  X.restore();
  return true;
}
// texto flutuante (camada de interface)
function m37float(X, SP, L, dt) {
  L.forEach((f) => {
    f.l -= dt;
    f.y -= dt * 16;
    const [x, y] = SP(f.x, f.y);
    X.globalAlpha = Math.max(0, Math.min(1, f.l * 2));
    txtC(X, f.t, x, y, f.c, f.s || 20);
    X.globalAlpha = 1;
  });
  for (let i = L.length - 1; i >= 0; i--) if (L[i].l <= 0) L.splice(i, 1);
}

// =====================================================================
// 👗 LOOK RELÂMPAGO: araras passam, ande e pegue as peças que combinam com o tema
// =====================================================================
const LKCAT = [
  ["oc", "Cor da roupa", "torso"],
  ["op", "Estampa", "torso"],
  ["wc", "Peruca", "head"],
  ["ac", "Acessório", "head"],
];
const lkName = (k, v) => (k == "oc" ? PCN[v] : k == "wc" ? HCN[v] : OP[k][1][v]) || "?";
const lkCol = (k, v) => (k == "oc" ? PC[v] : k == "wc" ? HC[v] : null);

function gLook(o, cb) {
  const th = o.th || (TEMA[ce().run] ? ce().run : P(Object.keys(TEMA))),
    T = TEMA[th],
    sk = skf("cos"),
    RT = (o.maxi ? 8.5 : 7.5) * (1 + sk * 0.25) - (S.dif || 0) * 0.3,
    base = Object.assign({}, Q[S.me].o, S.lk || {}),
    me = qE(S.me, { x: 160, y: 156, fixed: 1, tag: 1, o2: Object.assign({}, base) }),
    oth = S.qs.filter((i) => i != S.me),
    rid = oth.length ? P(oth) : null,
    rv = rid != null ? qE(rid, { id: "rv", x: 296, y: 146, fixed: 1, tag: 1, dir: 1 }) : null,
    g = { tt: -3, title: o.title || "Monte o look do tema!", c: -1, items: [], sc: [], pick: {}, good: {}, ph: "", pt: 0, fly: null, fl: [], harm: null, rvT: 0, rvTg: null, stolen: 0 };
  const goodOf = (k) => [...new Set(T[k] || [])].filter((v) => !(k == "ac" && v == 0));
  // monta a arara da peça atual: 2 ou 3 peças do tema + peças aleatórias fora do tema
  const nextCat = () => {
    g.c++;
    if (g.c >= LKCAT.length) return pin();
    const [k] = LKCAT[g.c],
      n = OP[k][1].length,
      gd = goodOf(k).sort(() => Math.random() - 0.5).slice(0, g.c < 2 ? 2 : 1),
      bad = [];
    for (let t = 0; bad.length < 4 - gd.length && t < 80; t++) {
      const v = Math.floor(Math.random() * n);
      if (k == "ac" && v == 0) continue;
      if (!gd.includes(v) && !bad.includes(v) && !(T[k] || []).includes(v)) bad.push(v);
    }
    const all = gd.map((v) => ({ v, good: 1 })).concat(bad.map((v) => ({ v, good: 0 }))).sort(() => Math.random() - 0.5);
    g.items = all.map((it, j) => Object.assign(it, { x: 160 + (j - 1.5) * 64, gone: 0 }));
    g.base = Object.assign({}, me.o2);
    g.sel = Math.floor(Math.random() * all.length);
    g.tries = 0;
    tryOn();
    g.rt = g.rt0 = RT - g.c * 0.5;
    g.ph = "pick";
    g.rvT = R(2, 3.5);
    g.rvTg = null;
    g.rvDone = 0;
    g.want = null;
    me.pose = 0;
  };
  // 4.4: a peça selecionada (não há mais corrida pela arara)
  const nearIt = () => {
    const it = g.items[g.sel];
    return it && !it.gone ? it : null;
  };
  // prova a peça na queen na hora: dá para comparar antes de decidir
  const tryOn = () => {
    const it = nearIt();
    if (!it || g.c < 0 || g.c >= LKCAT.length) return;
    me.o2 = Object.assign({}, g.base, { [LKCAT[g.c][0]]: it.v });
    me.pose = 0;
  };
  const selMove = (d) => {
    if (g.ph != "pick" || !g.items.length) return;
    g.sel = (g.sel + d + g.items.length) % g.items.length;
    g.tries++;
    snd("tick");
    tryOn();
  };
  // alfinete final: um marcador corre pela barra; prenda no centro
  const pin = () => {
    g.ph = "pin";
    g.pinX = -1;
    g.pinD = 1;
    g.pinV = (1.5 + (S.dif || 0) * 0.25) / (1 + sk * 0.3);
    g.pinW = 0.22 + sk * 0.06;
    g.pinT = 4;
    g.pinQ = null;
    me.pose = 0;
    me.o2 = Object.assign({}, g.base, g.pick);
    g.items.forEach((it) => (it.gone = 1));
  };
  const pinStop = () => {
    if (g.ph != "pin" || g.pinQ != null) return;
    const d = Math.abs(g.pinX);
    g.pinQ = d <= g.pinW ? 1 : Math.max(0, 1 - (d - g.pinW) / 0.6);
    gFB(g, g.pinQ >= 1 ? "CAIMENTO PERFEITO!" : g.pinQ >= 0.5 ? "AJUSTADO" : "FICOU TORTO…", g.pinQ >= 1 ? "#ffd24a" : g.pinQ >= 0.5 ? "#3ddc97" : "#ff9f43", 0.9);
    snd(g.pinQ >= 0.5 ? "hit" : "miss");
    me.pose = g.pinQ >= 0.5 ? 4 : 0;
    g.pt = 0.8;
  };
  const grab = (it, late) => {
    if (g.ph != "pick" || !it || it.gone) return 1;
    it.gone = 1;
    g.ph = "fly";
    g.fly = { it, t: 0, x0: it.x, y0: 72 };
    g.late = late;
    g.want = null;
    me.pose = 3;
    snd("tick");
    return 1;
  };
  const apply = () => {
    const it = g.fly.it,
      [k, nm] = LKCAT[g.c],
      el = g.rt0 - g.rt;
    g.fly = null;
    me.o2 = Object.assign({}, me.o2, { [k]: it.v });
    g.pick[k] = it.v;
    g.good[k] = it.good;
    let v = it.good ? Math.round(100 - Math.min(20, (el / g.rt0) * 20)) : 38;
    if (g.late) v -= 15;
    if (k == "wc" && g.pick.oc != null) {
      g.harm = m37harm(PC[g.pick.oc], HC[it.v]);
      v += g.harm[2];
      g.fl.push({ x: me.x, y: me.y - 4, t: "🎨 " + g.harm[1], c: g.harm[2] > 0 ? "#3ddc97" : "#ff9f43", l: 1.8, s: 22 });
    }
    g.sc.push(m37cl(v, 0, 100));
    const W = WD,
      col = lkCol(k, it.v) || "#ffd24a";
    m37sparks(W, me.x, me.y - 20, it.good ? 22 : 8, it.good ? ["#ffd24a", "#ffffff", col] : ["#9aa0b8", col]);
    W.flash = it.good ? 0.12 : 0;
    camZoom(1.22, me.x, me.y - 34, 0.75);
    snd(it.good ? "hit" : "miss");
    gFB(g, it.good ? P(["NO TEMA! ✨", "COMBINOU!", "É " + th.toUpperCase() + "!"]) : g.late ? "PEGOU NO DESESPERO!" : "FORA DO TEMA…", it.good ? "#ffd24a" : "#ff9f43", 0.9);
    me.pose = it.good ? 4 : 0;
    me.emo = it.good ? () => "😍" : () => "😬";
    g.ph = "ok";
    g.pt = 1.05;
  };
  const reveal = () => {
    g.ph = "rev";
    g.pt = 3.8;
    me.emo = null;
    me.pose = 0;
    me.path = [[160, 150]];
    me.spd = 60;
    g.items.forEach((it) => (it.gone = 1));
    const avg = g.sc.reduce((a, b) => a + b, 0) / Math.max(1, g.sc.length);
    g.perf = m37cl(avg * 0.85 + (g.pinQ || 0) * 15, 0, 100);
    // cut-in próprio: o gCut desenharia a roupa antiga, aqui aparece o look recém-montado
    g.cut = { t: g.perf >= 70 ? "LOOK PRONTO!" : "LOOK… PRONTO?", c: g.perf >= 70 ? "#ffd24a" : "#ff9f43", fr: g.perf >= 70 ? 33 : 0, a: 0 };
    snd("win");
    if (rv) {
      rv.path = [[me.x < 200 ? 272 : 48, 146]];
      rv.spd = 110;
    }
  };
  const W = world({
    kind: "game",
    cine: 1,
    ttl: "LOOK RELÂMPAGO",
    tagl: "TEMA: " + th.toUpperCase(),
    bg: bgSet,
    fx: (X, t, W) => {
      fxSet(X, t, W);
      // trilho da arara
      F(X, 0, 49, 320, 3, "#8a8aa0");
      F(X, 0, 49, 320, 1, "#e0e0ec");
      F(X, 0, 52, 320, 1, "#3a2a5a");
      const ni = g.ph == "pick" ? nearIt() : null;
      g.items.forEach((it) => {
        if (it.gone || it.x < -20 || it.x > 340) return;
        const x = Math.round(it.x),
          [k, , cr] = LKCAT[g.c],
          sw = Math.sin(t * 3 + it.x * 0.05);
        F(X, x, 50, 1, 6, "#c0c0d0");
        F(X, x - 3, 55, 7, 1, "#c0c0d0");
        if (it == ni) glow(X, x, 72, 22, "#ffd24a", 0.55 + 0.2 * Math.sin(t * 10));
        const c = lkCol(k, it.v);
        F(X, x - 15, 56, 30, 32, it == ni ? "#ffd24a" : "#12031c");
        F(X, x - 14, 57, 28, 30, c ? shd(c, -2) : "#2a1a48");
        F(X, x - 13, 58, 26, 28, "#1d0630");
        if (c) F(X, x - 13, 84, 26, 2, c);
        const o2 = Object.assign({}, me.o2, { [k]: it.v }),
          cv = sprC(me.q, 0, 0, o2);
        X.imageSmoothingEnabled = false;
        if (cr == "torso") X.drawImage(cv, 6, 30, 20, 22, x - 10, 60 + Math.round(sw * 0.6), 20, 22);
        else X.drawImage(cv, 3, 0, 26, 27, x - 13, 58 + Math.round(sw * 0.6), 26, 27);
      });
      // peça voando até a queen
      if (g.fly) {
        const f = g.fly,
          k2 = Math.min(1, f.t / 0.35),
          x = f.x0 + (me.x - f.x0) * k2,
          y = f.y0 + (me.y - 40 - f.y0) * k2 - Math.sin(k2 * 3.14) * 18,
          c = lkCol(LKCAT[g.c][0], f.it.v) || "#ffd24a";
        glow(X, x, y, 14, c, 0.6);
        F(X, x - 4, y - 4, 8, 8, "#12031c");
        F(X, x - 3, y - 3, 6, 6, c);
        F(X, x - 2, y - 2, 2, 2, "#ffffff");
      }
      if (g.ph == "rev") glow(X, me.x, me.y - 30, 46, "#ffd24a", 0.25 + 0.1 * Math.sin(t * 6));
    },
    spots: () => [[me.x, me.y]],
    ents: [me].concat(rv ? [rv] : []),
    hint: "",
    onKey: (k) => {
      if (g.tt < 0) return 0;
      if (k == "arrowleft" || k == "a") return selMove(-1), 1;
      if (k == "arrowright" || k == "d") return selMove(1), 1;
      if (k == "e" || k == " " || k == "enter" || k == "arrowup" || k == "w") {
        if (g.ph == "pick") grab(nearIt());
        else if (g.ph == "pin") pinStop();
        return 1;
      }
      return 0;
    },
    tap: (x, y) => {
      if (g.ph == "pin") return pinStop();
      if (g.ph != "pick") return;
      const j = g.items.findIndex((i) => !i.gone && Math.abs(x - i.x) < 26 && y > 46 && y < 104);
      if (j < 0) return;
      if (j == g.sel) return grab(g.items[j]);
      g.sel = j;
      g.tries++;
      snd("tick");
      tryOn();
    },
    tick: (W, dt) => {
      if (gTick(g, dt)) return;
      if (g.tt < 0) return;
      if (g.c < 0) nextCat();
      if (g.ph == "pick") {
        me.mov = 0;
        g.rt -= dt;
        if (g.rt <= 0) grab(nearIt(), 1);
        // 4.4: a rival só assiste (não rouba peças: a prova é de decisão, não de corrida)
        if (rv) rv.mov = 0;
      } else me.mov = 0;
      if (rv && rv.pt > 0) {
        rv.pt -= dt;
        if (rv.pt <= 0) rv.pose = 0;
      }
      if (g.ph == "fly") {
        g.fly.t += dt;
        if (g.fly.t >= 0.35) apply();
      } else if (g.ph == "ok") {
        g.pt -= dt;
        if (g.pt <= 0) {
          me.emo = null;
          nextCat();
        }
      } else if (g.ph == "pin") {
        if (g.pinQ == null) {
          g.pinX += g.pinD * g.pinV * dt * 2;
          if (g.pinX > 1) (g.pinX = 1), (g.pinD = -1);
          if (g.pinX < -1) (g.pinX = -1), (g.pinD = 1);
          g.pinT -= dt;
          if (g.pinT <= 0) pinStop();
        } else {
          g.pt -= dt;
          if (g.pt <= 0) reveal();
        }
      } else if (g.ph == "rev") {
        g.pt -= dt;
        if (g.pt < 2.5 && !g.zz) {
          g.zz = 1;
          me.dir = 0;
          me.pose = 4;
          W.flash = 0.3;
          camZoom(1.45, 160, 116, 2.4);
          gSlow(0.6, 1.1);
          if (g.perf >= 70) confetti(W, 50, 100, 220, 40);
          snd(g.perf >= 55 ? "win" : "miss");
          say(S.me, g.perf >= 85 ? "Isso é " + th + " de verdade!" : g.perf >= 55 ? "Serve, né?" : "Ninguém viu nada…", 1);
          if (g.perf >= 70 && (o.maxi || !S.atLook || S.atLook.ep != S.ep)) S.atLook = { ep: S.ep, nm: "✂️ Seu Look Relâmpago (" + th + ")", o: Object.assign({}, g.pick) };
        }
        if (g.pt <= 0) gFin(g, g.perf, cb);
      }
    },
    ui: (X, W, SP, u) => {
      const v = gVis(),
        dt = 1 / 60;
      if (g.ph == "pick" || g.ph == "fly" || g.ph == "ok") {
        const [k, nm] = LKCAT[Math.max(0, g.c)];
        txtC(X, `Peça ${g.c + 1}/${LKCAT.length}: ${nm} · ⏱ ${Math.max(0, g.rt).toFixed(1)}s`, v.cw / 2, v.t + 34, g.rt < 2.5 ? "#ff2d55" : "#ffd24a", 20);
        // nomes das peças
        g.items.forEach((it) => {
          if (it.gone || it.x < 4 || it.x > 316) return;
          const [x, y] = SP(it.x, 98);
          txtC(X, lkName(k, it.v), x, y, it == nearIt() ? "#ffd24a" : "#ffffffcc", Math.max(13, Math.min(17, Math.round(u * 4.6))));
        });
        // o que o tema pede
        const gd = goodOf(k),
          y = v.b - 22;
        X.fillStyle = "#0b0214cc";
        X.fillRect(v.cw / 2 - 260, y - 22, 520, 32);
        if (k == "oc" || k == "wc") {
          const cols = gd.map((i) => lkCol(k, i)),
            sx = v.cw / 2 + 20 - cols.length * 13;
          txtC(X, "Cores do tema:", sx - 70, y, "#ffffff", 18);
          cols.forEach((c, i) => {
            X.fillStyle = "#12031c";
            X.fillRect(sx + i * 26 - 2, y - 17, 24, 22);
            X.fillStyle = c;
            X.fillRect(sx + i * 26, y - 15, 20, 18);
          });
          if (k == "wc" && g.pick.oc != null) txtC(X, "+ combine com a roupa " + PCN[g.pick.oc], sx + cols.length * 26 + 96, y, "#3ddc97", 16);
        } else wrapC(X, "O tema pede: " + gd.map((i) => lkName(k, i)).join(" · "), v.cw / 2, y, 500, 17, "#ffffff");
      }
      if (g.ph == "pin") {
        // barra do alfinete, no espaço vazio da arara (longe da placa)
        const [bx, by] = SP(160, 76),
          bw = Math.min(360, v.cw * 0.5),
          x0 = bx - bw / 2;
        txtC(X, "✂️ AJUSTE FINAL", bx, by - 22, "#ffd24a", 20);
        X.fillStyle = "#0b0214e0";
        X.fillRect(x0 - 4, by - 4, bw + 8, 22);
        X.fillStyle = "#3a2a5a";
        X.fillRect(x0, by, bw, 14);
        X.fillStyle = "#3ddc97";
        X.fillRect(bx - (g.pinW * bw) / 2, by, g.pinW * bw, 14);
        const mx = bx + (g.pinX * bw) / 2;
        X.fillStyle = g.pinQ == null ? "#ffffff" : g.pinQ >= 1 ? "#ffd24a" : "#ff9f43";
        X.fillRect(mx - 2, by - 6, 4, 26);
      }
      if (g.cut) m37cut(X, g.cut, me, dt) || (g.cut = null);
      if (g.ph == "rev" && g.pt < 2.6 && g.endT == null) {
        const [rx] = SP(312, 0),
          pw = Math.min(300, v.cw * 0.36),
          px = Math.min(v.cw, rx) - pw - 8,
          py = v.t + 60;
        X.fillStyle = "#0b0214e0";
        X.fillRect(px, py, pw, 46 + LKCAT.length * 24 + (g.harm ? 24 : 0));
        X.fillStyle = "#ffd24a";
        X.fillRect(px, py, pw, 3);
        txtC(X, "👗 " + th, px + pw / 2, py + 26, "#ffd24a", 22);
        LKCAT.forEach(([k, nm], i) => {
          const ok = g.good[k],
            sh = g.pt < 2.4 - i * 0.18;
          if (!sh) return;
          txtC(X, `${ok ? "✔" : "✖"} ${nm}: ${g.pick[k] == null ? "—" : lkName(k, g.pick[k])}`, px + pw / 2, py + 52 + i * 24, ok ? "#3ddc97" : "#ff9f43", 18);
        });
        if (g.harm && g.pt < 1.6) txtC(X, "🎨 " + g.harm[1], px + pw / 2, py + 52 + LKCAT.length * 24, g.harm[2] > 0 ? "#3ddc97" : "#ff9f43", 18);
      }
      m37float(X, SP, g.fl, dt);
      gOver(X, g);
    },
  });
  WD.g = g;
}

// =====================================================================
// 🧵 PASSARELA NO FIO: equilibre-se no fio dourado e pose nas marcas
// =====================================================================
function gFio(o, cb) {
  const sk = skf("pas"),
    T = o.t || (o.maxi ? 30 : 25),
    Y0 = 42,
    Y1 = 164,
    MK = [
      { y: 82, d: 0 },
      { y: 124, d: 0 },
      { y: Y1, d: 0, fin: 1 },
      { y: 104, d: 1 },
      { y: 56, d: 1, last: 1 },
    ],
    sp = (2 * (Y1 - Y0)) / Math.max(10, T - 8),
    me = qE(S.me, { x: 160, y: Y0, fixed: 1, tag: 1, dir: 0 }),
    g = { tt: -3, title: o.title || "Não caia do fio!", b: 0, v: 0, ph: "walk", d: 0, y: Y0, mk: 0, gs: "none", gt: 1.6, wind: 0, wn: 0, ws: [], ft: 3, fw: 0, fs: 1, pud: [], falls: 0, ok: 0, tot: 0, poses: [], fl: [] };
  // poças no caminho (longe das marcas)
  for (let t = 0; g.pud.length < 3 && t < 60; t++) {
    const y = Math.round(R(60, 152));
    if (MK.some((m) => Math.abs(m.y - y) < 12) || g.pud.some((p) => Math.abs(p.y - y) < 18)) continue;
    g.pud.push({ y, x: 160 + Math.round(R(-6, 6)) });
  }
  const PZ = [30, 34, 32, 31],
    PZN = ["Mão na cintura", "Vitória", "Vogue", "Cabelo"];
  const startPose = () => {
    const m = MK[g.mk];
    // 9.2: chegou na marca → PREPARA (a seta aparece, 0,8 s) → o anel fecha até o alvo → aperte quando encostar.
    // A nota vem da precisão no alvo, não de reagir na hora; a janela encolhe um pouco a cada marca.
    g.ph = "ready";
    g.l = Math.floor(Math.random() * 4);
    g.pw = Math.max(0.95, (1.7 - g.mk * 0.1 - (S.dif || 0) * 0.06) * (1 + sk * 0.3));
    g.pc = g.pw * 0.62;
    g.pe = 0;
    g.pt = 0.8;
    g.early = 0;
    me.mov = 0;
    me.pose = 0;
    me.dir = 0;
    if (m.fin) camZoom(1.15, me.x, me.y - 30, g.pw);
  };
  const doPose = (l) => {
    if (g.ph == "ready") {
      if (!g.early) gFB(g, "ESPERA O ANEL!", "#ff9f43", 0.6);
      g.early = 1;
      return;
    }
    if (g.ph != "pose") return;
    const m = MK[g.mk],
      ok = l == g.l,
      er = Math.abs(g.pe - g.pc) / g.pc,
      v = ok ? Math.round(Math.max(35, 100 - er * 110)) : 15;
    g.pq = !ok ? "" : er < 0.15 ? "NO ALVO! " : g.pe < g.pc ? "CEDO · " : "TARDE · ";
    g.poses.push(v);
    me.sfr = PZ[l];
    me.dir = l == 0 ? 1 : l == 3 ? 2 : 0;
    me.badge = v;
    me.bcol = v > 80 ? "#3ddc97" : v > 40 ? "#ffd24a" : "#ff9f43";
    WD.flash = 0.22;
    snd(ok ? "hit" : "miss");
    if (ok) confetti(WD, 14, me.x - 30, me.x + 30, me.y - 70);
    gFB(g, !ok ? "SETA ERRADA: POSE TORTA!" : g.pq + (v > 85 ? P(["📸 ICÔNICA!", "📸 CAPA!", "📸 QUE POSE!"]) : "📸 Boa pose!"), ok ? "#ffd24a" : "#ff9f43", 0.8);
    if (m.fin && ok) {
      gCut("POSE FINAL!", "#ff2bd6", S.me, PZ[l]);
      camZoom(1.3, me.x, me.y - 30, 1.4);
      gSlow(0.5, 0.9);
    } else if (ok && v > 85) camZoom(1.15, me.x, me.y - 30, 0.6);
    g.ph = "posed";
    g.pt = m.fin ? 1.3 : 0.9;
  };
  const fall = () => {
    g.falls++;
    g.ph = "fall";
    g.pt = 1.5;
    g.b = 0;
    g.v = 0;
    me.pose = 0;
    me.mov = 0;
    me.emo = () => "😵";
    snd("miss");
    WD.flash = 0.12;
    typeof fxShake == "function" && fxShake(3, 0.45);
    gFB(g, "TROPEÇOU! 😵", "#ff2d55", 1);
    say(S.me, P(["AI, MEU SALTO!", "Opa, opa, OPA!", "Ninguém viu, ninguém viu!"]), 1);
    for (let i = 0; i < 10; i++) WD.parts.push({ x: me.x + R(-6, 6), y: me.y - 52, vx: R(-30, 30), vy: R(-30, -5), g: 50, c: P(["#ffd24a", "#ffffff"]), l: R(0.6, 1), k: 1 });
  };
  const finish = () => {
    const el = g.ok / Math.max(1, g.tot),
      ps = g.poses.reduce((a, b) => a + b, 0) / MK.length;
    gFin(g, el * 45 + ps * 0.45 + 10 - g.falls * 12, cb);
  };
  world({
    kind: "game",
    cine: 1,
    my: MK[0].y,
    bg: bgRun,
    fx: (X, t, W) => {
      W.cfg.my = MK[Math.min(MK.length - 1, g.mk)].y;
      fxRun(X, t, W);
      // o fio dourado
      for (let y = 36; y < 182; y += 4) F(X, 159, y, 2, 2, (y / 4 + Math.floor(t * 8)) % 2 ? "#ffd24a" : "#a8801a");
      // poças
      g.pud.forEach((p) => {
        F(X, p.x - 11, p.y - 2, 22, 5, "#4a8cff");
        F(X, p.x - 8, p.y - 3, 16, 7, "#4a8cff");
        F(X, p.x - 6, p.y - 2, 9, 1, "#cfeaff");
        if (Math.sin(t * 5 + p.y) > 0.7) F(X, p.x + 4, p.y, 2, 1, "#ffffff");
      });
      // próximas marcas
      MK.forEach((m, i) => {
        if (i <= g.mk || m.y == W.cfg.my) return;
        X.globalAlpha = 0.45;
        for (let k = -3; k <= 3; k++) {
          F(X, 159 + k, m.y + k, 2, 1, "#ffd24a");
          F(X, 159 + k, m.y - k, 2, 1, "#ffd24a");
        }
        X.globalAlpha = 1;
      });
      // fotógrafos nas laterais (piscam antes do flash)
      [112, 208].forEach((x, i) => {
        const y = Math.round(me.y - 14),
          s = i ? 1 : -1,
          warn = g.fw > 0 && g.fs == s && Math.sin(t * 40) > 0;
        F(X, x - 6, y - 5, 12, 8, "#1b1226");
        F(X, x - 2, y - 8, 4, 3, "#333344");
        F(X, x + (i ? -7 : 5), y - 3, 3, 4, "#7fb8d8");
        F(X, x + (i ? 3 : -5), y - 4, 2, 2, warn ? "#ff2d55" : "#550011");
        if (warn) glow(X, x, y, 12, "#ff2d55", 0.4);
      });
      // rajadas de vento
      g.ws.forEach((w) => {
        X.globalAlpha = Math.min(0.7, w.l);
        F(X, Math.round(w.x), Math.round(w.y), w.n, 1, "#ffffff");
        X.globalAlpha = 1;
      });
    },
    top: (X, t, W) => {
      // leque de equilíbrio nas mãos: inclina com o balanço
      if (g.ph == "walk" || g.ph == "pose" || g.ph == "ready") {
        const cy = me.y - 33,
          cx = me.x;
        for (let k = -15; k <= 15; k++) {
          const y = Math.round(cy - (k / 15) * g.b * 7);
          F(X, cx + k, y, 1, 1, Math.abs(k) > 12 ? "#ffd24a" : "#ff2bd6");
        }
        F(X, cx - 17, Math.round(cy + g.b * 7) - 1, 3, 3, "#ffd24a");
        F(X, cx + 15, Math.round(cy - g.b * 7) - 1, 3, 3, "#ffd24a");
      }
    },
    cam: () => [160, me.y - 24],
    spots: () => [[me.x, me.y, "#ffffff"]],
    ents: [me],
    hint: "",
    onKey: (k, e) => {
      const l = GK[k];
      if (l != null && (g.ph == "pose" || g.ph == "ready") && g.tt >= 0 && !(e && e.repeat)) doPose(l);
      return 0;
    },
    tap: (x, y) => {
      if (g.ph == "pose" || g.ph == "ready") {
        const dx = x - me.x,
          dy = y - (me.y - 26);
        return doPose(Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 0 : 3) : dy < 0 ? 1 : 2);
      }
    },
    tick: (W, dt) => {
      if (gTick(g, dt)) return;
      g.ws.forEach((w) => {
        w.x += w.vx * dt;
        w.l -= dt;
      });
      g.ws = g.ws.filter((w) => w.l > 0);
      if (g.tt < 0) return;
      if (g.ph == "walk") {
        const prog = g.d ? 0.5 + (Y1 - g.y) / (Y1 - Y0) / 2 : (g.y - Y0) / (Y1 - Y0) / 2;
        // vento: aviso → rajada → calmaria
        g.gt -= dt;
        if (g.gt <= 0) {
          if (g.gs == "none") {
            g.gs = "warn";
            g.gt = 0.75;
            g.wn = P([-1, 1]) * R(0.55, 1) * (0.7 + prog * 0.6 + (S.dif || 0) * 0.08);
          } else if (g.gs == "warn") {
            g.gs = "blow";
            g.gt = R(1.2, 2.2);
            g.wind = g.wn;
          } else {
            g.gs = "none";
            g.gt = R(1.2, 2.6);
            g.wind = 0;
          }
        }
        if (g.gs == "blow" && Math.random() < dt * 30) {
          const s = Math.sign(g.wind);
          g.ws.push({ x: s > 0 ? R(-30, 140) : R(180, 340), y: R(me.y - 70, me.y + 4), vx: s * R(200, 260), n: Math.round(R(6, 16)), l: R(0.4, 0.8) });
        }
        // flash dos fotógrafos: empurra para longe
        if (g.fw > 0) {
          g.fw -= dt;
          if (g.fw <= 0) {
            W.flash = 0.2;
            snd("tick");
            g.v += -g.fs * 1.15;
            g.fl.push({ x: g.fs > 0 ? 196 : 124, y: me.y - 40, t: "📸 FLASH!", c: "#ffffff", l: 1 });
          }
        } else {
          g.ft -= dt;
          if (g.ft <= 0) {
            g.ft = R(2.6, 4.2);
            g.fw = 0.5;
            g.fs = P([-1, 1]);
          }
        }
        const pud = g.pud.some((p) => Math.abs(p.y - g.y) < 7),
          inp = (KEY.arrowright || KEY.d ? 1 : 0) - (KEY.arrowleft || KEY.a ? 1 : 0),
          INST = 1.5 * (1 - sk * 0.3) + (S.dif || 0) * 0.1,
          acc = g.b * INST + g.wind * 1.6 + inp * 3.3 * (pud ? 0.5 : 1) + (pud ? R(-1, 1) * 7 : 0);
        g.pud.forEach((p) => {
          if (Math.abs(p.y - g.y) < 7 && !p.hit) {
            p.hit = 1;
            g.fl.push({ x: me.x, y: me.y - 70, t: "💦 ESCORREGADIO!", c: "#8ad4ff", l: 1.2 });
          }
        });
        g.v += acc * dt;
        g.v -= g.v * 2.0 * dt;
        g.b += g.v * dt;
        g.tot += dt;
        if (Math.abs(g.b) < 0.35) g.ok += dt;
        me.x = 160 + g.b * 24;
        g.y += sp * dt * (g.d ? -1 : 1);
        me.y = g.y;
        me.mov = 1;
        me.dir = g.d ? 3 : 0;
        me.pose = Math.abs(g.b) > 0.6 ? 3 : 0;
        me.emo = Math.abs(g.b) > 0.6 ? () => "😰" : null;
        if (Math.abs(g.b) > 0.6 && Math.random() < dt * 5) W.parts.push({ x: me.x + R(-5, 5), y: me.y - 48, vx: R(-12, 12), vy: -10, g: 60, c: "#8ad4ff", l: 0.6 });
        if (Math.abs(g.b) >= 1) return fall();
        const m = MK[g.mk];
        if ((m.d == 0 && g.y >= m.y) || (m.d == 1 && g.y <= m.y)) {
          g.y = m.y;
          startPose();
        }
      } else if (g.ph == "ready") {
        g.pt -= dt;
        g.b *= 1 - dt * 3;
        me.x = 160 + g.b * 24;
        if (g.pt <= 0) {
          g.ph = "pose";
          snd("tick");
        }
      } else if (g.ph == "pose") {
        g.pe += dt;
        g.b *= 1 - dt * 3;
        me.x = 160 + g.b * 24;
        if (g.pe >= g.pw) {
          g.poses.push(0);
          gFB(g, "PERDEU A POSE!", "#ff9f43", 0.8);
          snd("miss");
          g.ph = "posed";
          g.pt = 0.6;
        }
      } else if (g.ph == "posed") {
        g.pt -= dt;
        if (g.pt <= 0) {
          const m = MK[g.mk];
          me.sfr = 0;
          me.badge = null;
          g.mk++;
          if (m.last || g.mk >= MK.length) return finish();
          if (m.fin) g.d = 1;
          g.ph = "walk";
        }
      } else if (g.ph == "fall") {
        g.pt -= dt;
        const k = 1.5 - g.pt;
        me.sfr = k < 0.45 ? 0 : k < 1.05 ? 5 : 0;
        me.dir = k < 0.45 ? [0, 2, 3, 1][Math.floor(k / 0.08) % 4] : 0;
        me.jy = k < 0.45 ? Math.sin((k / 0.45) * 3.14) * 8 : 0;
        if (g.pt <= 0) {
          me.sfr = 0;
          me.jy = 0;
          me.emo = null;
          me.pose = 3;
          me.pt = 0.5;
          g.ph = "walk";
        }
      }
    },
    ui: (X, W, SP) => {
      const v = gVis(),
        dt = 1 / 60;
      // barra de equilíbrio
      const w = Math.min(420, v.cw - 80),
        x0 = v.cw / 2 - w / 2,
        y = v.b - 46;
      X.fillStyle = "#12031c";
      X.fillRect(x0 - 4, y - 4, w + 8, 26);
      X.fillStyle = "#ff2d55";
      X.fillRect(x0, y, w, 18);
      X.fillStyle = "#ffd24a";
      X.fillRect(x0 + w * 0.15, y, w * 0.7, 18);
      X.fillStyle = "#3ddc97";
      X.fillRect(x0 + w * (0.5 - 0.175), y, w * 0.35, 18);
      const mx = x0 + (0.5 + m37cl(g.b, -1, 1) / 2) * w;
      X.fillStyle = "#ffffff";
      X.fillRect(mx - 3, y - 8, 6, 34);
      // placar embaixo da barra (no alto ficava sobre o letreiro PASSARELA); os controles ficam só no "Como jogar"
      txtC(X, `elegância ${Math.round((g.ok / Math.max(0.01, g.tot)) * 100)}% · tropeços ${g.falls} · poses ${g.poses.length}/${MK.length}`, v.cw / 2, y + 40, "#ffd24a", 19);
      if (g.gs != "none") {
        const s = Math.sign(g.gs == "warn" ? g.wn : g.wind),
          bl = g.gs == "blow" || Math.sin(performance.now() / 70) > 0;
        if (bl) txtC(X, s > 0 ? "💨 VENTO ➜" : "⬅ VENTO 💨", v.cw / 2 + s * Math.min(260, v.cw * 0.3), v.mid - 40, g.gs == "warn" ? "#ffd24a" : "#ffffff", 26);
      }
      // durante o desfile: que lado apertar para voltar ao centro
      if (g.ph == "walk" && g.tt >= 0 && Math.abs(g.b) > 0.3) {
        const [x, y2] = SP(me.x, me.y - 30),
          s = g.b > 0 ? -1 : 1,
          bl = Math.sin(performance.now() / 90) > 0 || Math.abs(g.b) < 0.6;
        if (bl) txtC(X, s < 0 ? "◀" : "▶", x + s * 64, y2, Math.abs(g.b) > 0.6 ? "#ff2d55" : "#ffd24a", 34);
      }
      if (g.ph == "ready" || g.ph == "pose") {
        const [x, y2] = SP(me.x, me.y - 30),
          R0 = 30,
          r = g.ph == "ready" ? R0 + 74 : Math.max(8, R0 + 74 * (1 - g.pe / g.pc)),
          near = g.ph == "pose" && Math.abs(g.pe - g.pc) / g.pc < 0.15;
        // o alvo fixo
        X.lineWidth = 4;
        X.strokeStyle = "#12031c";
        X.beginPath();
        X.arc(x, y2, R0, 0, 6.283);
        X.stroke();
        X.lineWidth = 2;
        X.strokeStyle = near ? "#3ddc97" : "#ffffff";
        X.setLineDash([6, 5]);
        X.beginPath();
        X.arc(x, y2, R0, 0, 6.283);
        X.stroke();
        X.setLineDash([]);
        // o anel que fecha
        if (g.ph == "pose") {
          X.lineWidth = 6;
          X.strokeStyle = "#12031c";
          X.beginPath();
          X.arc(x, y2, r, 0, 6.283);
          X.stroke();
          X.lineWidth = 3;
          X.strokeStyle = near ? "#3ddc97" : "#ffd24a";
          X.beginPath();
          X.arc(x, y2, r, 0, 6.283);
          X.stroke();
        }
        const pulse = g.ph == "ready" ? 1 + Math.abs(Math.sin(performance.now() / 120)) * 0.15 : 1;
        txtC(X, AR[g.l], x + 84, y2 - 6, "#ffd24a", Math.round(44 * pulse));
        txtC(X, PZN[g.l], x + 84, y2 + 26, "#c9b0ff", 16);
      }
      m37float(X, SP, g.fl, dt);
      gOver(X, g);
    },
  });
  WD.g = g;
}

// =====================================================================
// 🎭 IMPROVISO: a parceira joga a deixa, você reage; a cena muda com cada escolha
// =====================================================================
const IMTN = ["sim", "vir", "dra", "neg"],
  IMTX = { sim: ["🤝", "Sim, e…", "#3ddc97"], vir: ["🤯", "Virada!", "#ffd24a"], dra: ["😭", "Drama", "#4a8cff"], neg: ["🙅", "Bloqueia", "#ff2d55"] },
  IMHOT = { sim: "a parceira precisa de apoio", vir: "a cena pede loucura", dra: "momento de emoção", neg: "corte seco" },
  IMRE = {
    sim: ["Isso! E tem mais:", "Amei! E olha só:", "Exatamente! E…"],
    vir: ["Peraí, o quê?! Tá… e", "Uau, não esperava! E agora:", "Isso mudou tudo… e"],
    dra: ["Calma, respira… e", "Não chora, a maquiagem! E", "Que emoção! Mas"],
    neg: ["…tá bom, então…", "Hm. Ok. Seguindo…", "Nossa, me cortou. Enfim…"],
  },
  IMEV = { luz: ["💡 A LUZ APAGOU!", "Tá escuro! E agora?!"], cel: ["📱 UM CELULAR TOCOU!", "Alguém atende esse telefone?!"], cen: ["🪵 O CENÁRIO CAIU!", "O cenário caiu em cima da gente!"] },
  IMPS = [
    {
      t: "Voo para Marte",
      set: "Vocês são aeromoças num voo para Marte.",
      b: [
        { l: "Senhoras e senhores, o piloto desmaiou!", hot: "sim", o: { sim: "Calma! Eu piloto. Tirei carta de ônibus!", vir: "O piloto sou eu. Sempre fui. Surpresa!", dra: "E eu nem me despedi da minha peruca!", neg: "Desmaiou nada, tá só dormindo." } },
        { l: "Tem um alienígena na classe executiva!", hot: "vir", o: { sim: "Ótimo! Serve champanhe pra ele também.", vir: "Ele é a minha mãe! Oi, mãe!", dra: "Ele sentou na MINHA poltrona!", neg: "Não é alienígena, é passageira sem cílios." } },
        { l: "Estamos pousando… em Marte ou em Madureira?", hot: "sim", o: { sim: "Tanto faz: as duas têm baile!", vir: "Nem um nem outro: é Paris, querida!", dra: "Eu só queria voltar pra casa…", neg: "Ninguém vai pousar. Fica todo mundo aqui." } },
      ],
    },
    {
      t: "Salão de Beleza",
      set: "Vocês são cabeleireiras e a cliente é uma celebridade misteriosa.",
      b: [
        { l: "Amiga, cortei a franja da cliente torta!", hot: "sim", o: { sim: "Corta o outro lado também e vira moda!", vir: "Torta? Isso se chama alta-costura.", dra: "Acabou a nossa carreira! Adeus, salão!", neg: "Não cortou nada, eu não tô vendo." } },
        { l: "Ela tirou os óculos… é a Madame Lantejoula!", hot: "dra", o: { sim: "Então capricha: franja dupla pra Madame!", vir: "E eu sou a filha perdida dela!", dra: "Vou desmaiar… segura meu secador!", neg: "Não é ela. A Madame é mais alta." } },
        { l: "Ela quer o mesmo corte… em todas nós!", hot: "sim", o: { sim: "Bora! Fila da franja torta, por favor!", vir: "Só se for com glitter. Muito glitter.", dra: "Minha peruca não, por favor!", neg: "Eu não corto nada. Me demito." } },
      ],
    },
    {
      t: "Casamento no Brejo",
      set: "Vocês são madrinhas num casamento… no meio do brejo.",
      b: [
        { l: "O noivo fugiu com o bolo!", hot: "sim", o: { sim: "Então a gente casa com o docinho!", vir: "O noivo ERA o bolo. Sempre foi.", dra: "Eu ajudei a escolher aquele bolo!", neg: "Ninguém fugiu, ele foi ao banheiro." } },
        { l: "Um sapo pulou no buquê!", hot: "vir", o: { sim: "Beija ele! Vai que vira príncipe.", vir: "Senhoras e senhores: o novo noivo!", dra: "Era o meu buquê da sorte…", neg: "Não é sapo, é broche." } },
        { l: "A noiva quer que você faça o discurso!", hot: "dra", o: { sim: "Ao amor, ao brejo e ao bolo!", vir: "Discurso não. Vou cantar uma ópera.", dra: "Eu só queria dizer… que eu te amo, brejo!", neg: "Eu não falo em público. Tchau." } },
      ],
    },
    {
      t: "Delegacia do Glitter",
      set: "Vocês são detetives investigando o roubo de uma coroa.",
      b: [
        { l: "Detetive, achei glitter na cena do crime!", hot: "sim", o: { sim: "Glitter rosa? Então foi alguém daqui!", vir: "Esse glitter é meu. Eu confesso! Mentira.", dra: "Glitter… igual ao da minha infância…", neg: "Isso não é pista, é purpurina." } },
        { l: "A suspeita fugiu de salto 15!", hot: "vir", o: { sim: "Atrás dela! Ninguém corre de salto como eu!", vir: "Relaxa: troquei os saltos dela por patins.", dra: "De salto 15?! Que coragem… que inveja…", neg: "Deixa ir. Não ganho pra correr." } },
        { l: "A coroa estava na sua bolsa o tempo todo!", hot: "dra", o: { sim: "Claro! Eu tava guardando pra você.", vir: "Que coroa? Isso é tiara de sobrinha.", dra: "Eu só queria ser rainha por um dia!", neg: "Isso foi plantado. Quero meu advogado." } },
      ],
    },
    {
      t: "Vendas ao Vivo",
      set: "Vocês apresentam um programa de vendas na TV, ao vivo.",
      b: [
        { l: "Nosso produto de hoje: um batom que canta!", hot: "sim", o: { sim: "E ainda faz backing vocal no chuveiro!", vir: "Canta e dá conselho amoroso. Ouve só!", dra: "Esse batom me tirou da depressão…", neg: "Batom não canta. Próximo produto." } },
        { l: "Ih… o batom começou a cantar desafinado!", hot: "vir", o: { sim: "É o modelo afinado só no domingo!", vir: "Desafina de propósito: é arte moderna!", dra: "Ele tá triste… ninguém comprou ele…", neg: "Desliga isso. Ninguém ouviu nada." } },
        { l: "Temos dez segundos! Fecha a venda!", hot: "sim", o: { sim: "Ligue já e ganhe uma peruca de brinde!", vir: "Quem comprar ganha EU de brinde!", dra: "Compra, por favor, eu tenho boletos!", neg: "Não comprem. É sério. Fujam." } },
      ],
    },
  ];

// 3.8: leitura da cena pelos atributos (Atuação 60% + Humor 40%). Nunca diz o nome da reação certa.
const IMREAD = {
    sim: ["Ela te olha esperando que você entre no jogo…", "Ela deixou a frase no ar, pedindo continuação…", "Ela está insegura: precisa de alguém do lado dela."],
    vir: ["A plateia já adivinhou o óbvio… está esperando um susto.", "Isso está previsível demais…", "A cena está pedindo algo que ninguém espera."],
    dra: ["A voz dela tremeu de verdade…", "Tem uma lágrima escondida nessa fala.", "O clima ficou pesado de repente."],
    neg: ["Ela está forçando demais… alguém precisa frear.", "Essa ideia vai afundar a cena se ninguém cortar."],
  },
  IMDUO = { sim: "pedir apoio", vir: "esperar uma loucura", dra: "estar emocionada", neg: "precisar de um freio" };
function imHint(hot) {
  if (!hot || !S || !Q[S.me]) return "";
  const s = Q[S.me].s,
    v = s.atu * 0.6 + s.hum * 0.4;
  if (v >= 75) return P(IMREAD[hot] || IMREAD.sim);
  if (v >= 55) {
    const o = P(IMTN.filter((t) => t != hot && t != "neg")),
      two = Math.random() < 0.5 ? [hot, o] : [o, hot];
    return `Ela parece ${IMDUO[two[0]]}… ou ${IMDUO[two[1]]}?`;
  }
  return Math.random() < 0.5 ? "" : "Difícil ler essa cena… confie no seu instinto.";
}
// 12.0: apresentação e reação esperam a jogadora. Nada de resultado que some sozinho
function g17Tempo(g, dt) {
  if (g.ph !== g.ph17) (g.ph17 = g.ph), (g.rd = 0);
  g.rd += dt;
}
function g17Segue(g) {
  if (/^(setup|react|end|tell)$/.test(g.ph) && g.pt > 1 && g.rd > (g.ph == "react" ? 1.4 : 0.8)) g.pt = 0;
}
function gImpro(o, cb) {
  const sk = skf("atu"),
    scn = IMPS[o.sc != null ? o.sc : Math.floor(Math.random() * (IMPS.length - 1))] || IMPS[0],
    N = scn.b.length,
    oth = S.qs.filter((i) => i != S.me),
    pid = oth.length ? (S.riv != null && oth.includes(S.riv) && Math.random() < 0.3 ? S.riv : P(oth)) : null,
    me = qE(S.me, { x: 134, y: 127, dir: 2, fixed: 1, tag: 1 }),
    pa = pid != null ? qE(pid, { id: "pa", x: 192, y: 127, dir: 1, fixed: 1, tag: 1 }) : { id: "pa", q: { o: JG[2].o }, x: 192, y: 127, dir: 1, fixed: 1, tag: 1, name: "Parceira" },
    host = { id: "host", q: { o: typeof PRODQ != "undefined" ? PRODQ.o : JG[0].o }, x: 40, y: 125, dir: 2, fixed: 1, tag: 1, name: "Tina Claquete" },
    g = { tt: -3, title: o.title || "Improvise com a parceira!", k: -1, aud: 40, ad: 40, pm: 0, ph: "", pt: 0, last: null, cards: null, fl: [], cuts: 0, ev: null, evk: Math.random() < 0.55 ? 1 : -1, quick: 0, hist: [], fall: -60 };
  const beatOf = () => scn.b[g.k];
  const setup = () => {
    g.ph = "setup";
    g.pt = 90;
    say("host", "Improviso! Valendo!", 1);
  };
  const beat = () => {
    g.k++;
    if (g.k >= N) return ending();
    if (g.k == g.evk && !g.ev) {
      g.ev = P(Object.keys(IMEV));
      g.ph = "ev";
      g.pt = 1.8;
      gFB(g, IMEV[g.ev][0], "#ff9f43", 1.4);
      snd("miss");
      if (g.ev == "cen") g.fall = -60;
      if (g.ev == "cel") say("host", "Quem deixou o celular ligado?!", 1);
      return;
    }
    line();
  };
  const line = () => {
    const b = beatOf(),
      pre = g.k > 0 && g.last ? P(IMRE[g.last]) + " " : "",
      evl = g.ev && g.k == g.evk ? IMEV[g.ev][1] + " " : "";
    const pt = pre.trim(),
      low = pt && !/[:!?…]$/.test(pt);
    g.lt = evl + pre + (low ? b.l[0].toLowerCase() + b.l.slice(1) : b.l);
    g.lt0 = 0;
    pa.pose = 3;
    pa.pt = 0.6;
    g.ph = "line";
    g.pt = Math.min(3.4, 1.3 + g.lt.length * 0.028);
  };
  const ask = () => {
    const b = beatOf();
    g.ph = "pick";
    g.hot = g.ev && g.k == g.evk ? "vir" : b.hot;
    g.at = 0;
    // 10.0: tempo para LER as quatro respostas; a primeira rodada é ainda mais calma
    g.lim = (9 - (S.dif || 0)) * (1 + sk * 0.3) * (g.k == 0 ? 2 : 1.4);
    // 12.0: ordem sorteada e cartas iguais. O que decide é o que a frase diz, não a cor dela
    g.cards = IMTN.slice().sort(() => Math.random() - 0.5).map((tn, k) => ({ x: 40 + k * 80, y: 138, w: 76, h: 50, tn, t: b.o[tn], col: "#b98cff" }));
    // 3.8: a resposta não é revelada. Quem tem Atuação/Humor alto "lê" a cena (dica sutil, que pode cobrir duas
    // leituras); com atributos baixos, a leitura é vaga ou nem aparece. A dica só surge depois de um instante:
    // responder antes dela vale o bônus de rapidez.
    g.hint = imHint(g.hot);
    g.hintAt = 1.6;
  };
  const choose = (i) => {
    if (g.ph != "pick" || i < 0 || i > 3) return 1;
    const b = beatOf(),
      tn = g.cards[i].tn,
      ev = g.ev && g.k == g.evk,
      hot = ev ? "vir" : b.hot;
    // 12.0: coerência com a cena, atributos, personalidade, tempo e repetição (provas17.js)
    const R7 = p17Resp({ tn, hot, at: g.at, last: g.last }),
      tags = [R7.why];
    let da = Math.round((R7.v - 36) * 0.4),
      dp = { sim: 1, vir: 0, dra: 0, neg: -1 }[tn];
    if (g.at >= 1.2 && g.at < 4) g.quick++;
    if (tn == "vir" && g.pm >= 1) dp += 1;
    if (tn == "neg" && g.last == "neg") dp -= 1;
    g.pm = m37cl(g.pm + dp, -3, 3);
    if (g.pm >= 2) da += 3;
    if (g.pm <= -2) da -= 4;
    g.aud = m37cl(g.aud + da, 0, 100);
    g.hist.push(tn);
    g.last = tn;
    g.cards = null;
    g.my = b.o[tn];
    // reação da sua queen
    me.sfr = 0;
    me.pose = 0;
    me.dir = 2;
    if (tn == "sim") {
      me.pose = 3;
      me.emo = () => "🤝";
    } else if (tn == "vir") {
      me.sfr = 34;
      me.jy = 9;
      me.emo = () => "🤯";
    } else if (tn == "dra") {
      me.sfr = 33;
      me.emo = () => "😭";
      for (let k = 0; k < 14; k++) WD.parts.push({ x: me.x + R(-4, 4), y: me.y - 40, vx: R(-16, 16), vy: R(-12, 6), g: 60, c: "#8ad4ff", l: R(0.6, 1.2) });
    } else {
      me.pose = 4;
      me.dir = 1;
      me.emo = () => "🙅";
    }
    // reação da parceira (um instante depois)
    g.pr = { t: 0.8, dp };
    // plateia
    g.da = da;
    if (da >= 15) {
      for (let k = 0; k < 24; k++) WD.parts.push({ x: R(20, 300), y: R(150, 180), vx: R(-8, 8), vy: R(-60, -30), g: 20, c: P(["#ff2bd6", "#ffd24a", "#ff9bd0", "#ffffff"]), l: R(0.8, 1.5), k: 1 });
      g.fl.push({ x: R(60, 120), y: 150, t: P(["HAHAHA!", "AAAH!", "👏👏👏"]), c: "#ffd24a", l: 1.4, s: 24 });
      g.fl.push({ x: R(200, 260), y: 156, t: P(["ARRASOU!", "KKKKK", "BRAVO!"]), c: "#ff9bd0", l: 1.4, s: 22 });
    } else if (da <= 2) g.fl.push({ x: 160, y: 152, t: "🦗 cri… cri…", c: "#9aa0b8", l: 1.6, s: 22 });
    if (da >= 20 && g.cuts < 2) {
      g.cuts++;
      gCut(P(["NA LATA!", "QUE TIMING!", "A PLATEIA VEIO ABAIXO!"]), "#ffd24a", S.me, 34);
    } else snd(da >= 12 ? "hit" : da >= 4 ? "tick" : "miss");
    gFB(g, (da >= 15 ? "👏 " : da >= 4 ? "" : "😬 ") + (tags.length ? tags.join(" · ") : da >= 4 ? "Segue a cena…" : "Climão…"), da >= 15 ? "#ffd24a" : da >= 4 ? "#ffffff" : "#ff9f43", 1.3);
    camZoom(1.1 + g.k * 0.07, 163, 100, 2.6);
    g.ph = "react";
    g.pt = 90;
    return 1;
  };
  const ending = () => {
    const a = g.aud,
      p = g.pm;
    let E;
    if (a >= 72 && p >= 1) E = ["FINAL APOTEÓTICO!", "Que dupla! A plateia está de pé!", "#ffd24a", "top"];
    else if (a >= 62 && p <= -1) E = ["ROUBOU A CENA!", "Você roubou a cena… e a colega não gostou nada.", "#ff9f43", "rob"];
    else if (a < 40) E = ["FINAL CONSTRANGEDOR", "…a plateia tossiu. Fim da cena.", "#9aa0b8", "low"];
    else if (p >= 2) E = ["QUE QUÍMICA!", "Faltou risada, mas que química entre vocês!", "#ff9bd0", "qui"];
    else E = ["FIM DA CENA", "Uma cena… correta. Dava pra ousar mais.", "#ffffff", "mid"];
    g.end = E;
    g.ph = "end";
    g.pt = 90;
    me.emo = null;
    pa.emo = null;
    me.sfr = 0;
    pa.sfr = 0;
    me.pose = 0;
    say("host", E[1], 1);
    if (E[3] == "top" || E[3] == "rob") gCut(E[0], E[2], S.me, E[3] == "top" ? 33 : 31);
    else gFB(g, E[0], E[2], 2);
    if (E[3] == "top" || E[3] == "qui") {
      me.sfr = 33;
      pa.sfr = 34;
      me.dir = pa.dir = 0;
      confetti(WD, E[3] == "top" ? 80 : 30);
    } else if (E[3] == "rob") {
      me.sfr = 31;
      me.dir = 0;
      pa.dir = 2;
      pa.emo = () => "💢";
    } else if (E[3] == "low") {
      me.emo = () => "😬";
      pa.emo = () => "😬";
    } else {
      me.pose = 4;
      pa.pose = 4;
      me.dir = pa.dir = 0;
    }
    camZoom(1.3, 163, 96, 2.8);
    if (pid != null && S.rel && S.rel[pid] != null) S.rel[pid] = m37cl(S.rel[pid] + p * 20, 0, 1000);
    g.perf = m37cl(a * 0.92 + (p >= 1 ? 6 : p <= -2 ? -4 : 0) + g.quick * 2, 0, 100);
  };
  world({
    kind: "game",
    cine: 1,
    bg: bgStage,
    fx: (X, t, W) => {
      fxStage(X, t, W);
      // banquinhos e placa do improviso
      F(X, 226, 62, 70, 22, "#a8801a");
      F(X, 228, 64, 66, 18, "#1a0626");
      ntext(X, "IMPROVISO", 261, 77, 5, "#ff9bf0", "#ff2bd6");
      const ev = g.ev && g.k == g.evk && g.ph != "end";
      if (ev && g.ev == "cen") {
        g.fall = Math.min(70, g.fall + 1.6);
        F(X, 92, g.fall, 136, 40, "#6b2a1a");
        F(X, 94, g.fall + 2, 132, 36, "#8a5a3a");
        for (let x = 100; x < 224; x += 14) F(X, x, g.fall + 6, 8, 26, "#3a8acf");
        if (g.fall >= 70 && Math.random() < 0.3) W.parts.push({ x: R(92, 228), y: 112, vx: R(-20, 20), vy: R(-20, -4), g: 60, c: "#c8a070", l: 0.5 });
      }
      if (ev && g.ev == "cel") {
        const sh = Math.sin(t * 50) * 1.5;
        F(X, 248 + sh, 158, 8, 13, "#12031c");
        F(X, 249 + sh, 159, 6, 10, "#7fb8d8");
        glow(X, 252, 164, 14, "#7fb8d8", 0.5);
      }
    },
    top: (X, t, W) => {
      if (g.ev == "luz" && g.k == g.evk && g.ph != "end") {
        X.globalAlpha = 0.72;
        F(X, 0, 0, 320, 192, "#05010a");
        X.globalAlpha = 1;
        glow(X, me.x, me.y - 30, 26, "#fff2c0", 0.35);
        glow(X, pa.x, pa.y - 30, 26, "#fff2c0", 0.35);
      }
    },
    spots: () => [
      [me.x, me.y],
      [pa.x, pa.y, "#2fd4c4"],
    ],
    ents: [host, me, pa],
    hint: "",
    onKey: (k) => {
      if (g.ph != "pick") return (k == "e" || k == " " || k == "enter") && g17Segue(g), GK[k] != null || /^[1-4]$/.test(k) ? 1 : 0;
      const m = { arrowleft: 0, a: 0, 1: 0, arrowup: 1, w: 1, 2: 1, arrowdown: 2, s: 2, 3: 2, arrowright: 3, d: 3, 4: 3 }[k];
      return m == null ? 0 : choose(m);
    },
    tap: (x, y) => {
      if (g.cards) choose(hitCard(g.cards, x, y));
      else g17Segue(g);
    },
    tick: (W, dt) => {
      if (gTick(g, dt)) return;
      g.ad += (g.aud - g.ad) * Math.min(1, dt * 3);
      if (g.tt < 0) return;
      g17Tempo(g, dt);
      if (g.ph == "") setup();
      if (me.jy > 0) me.jy = Math.max(0, me.jy - dt * 22);
      if (pa.jy > 0) pa.jy = Math.max(0, pa.jy - dt * 22);
      if (pa.pt > 0) {
        pa.pt -= dt;
        if (pa.pt <= 0 && !pa.emo) pa.pose = 0;
      }
      if (g.ph == "setup" || g.ph == "ev" || g.ph == "line") {
        g.pt -= dt;
        g.lt0 = (g.lt0 || 0) + dt;
        if (g.pt <= 0) g.ph == "setup" ? beat() : g.ph == "ev" ? line() : ask();
      } else if (g.ph == "pick") {
        g.at += dt;
        if (g.at >= g.lim) {
          g.aud = m37cl(g.aud - 10, 0, 100);
          g.pm = m37cl(g.pm - 1, -3, 3);
          g.cards = null;
          g.last = "neg";
          g.hist.push("—");
          me.emo = () => "😶";
          gFB(g, "🦗 TRAVOU NA CENA!", "#ff9f43", 1.2);
          snd("miss");
          say("pa", "…oi? Alguém?", 1);
          g.ph = "react";
          g.pt = 90;
        }
      } else if (g.ph == "react") {
        g.pt -= dt;
        if (g.pr) {
          g.pr.t -= dt;
          if (g.pr.t <= 0) {
            const d = g.pr.dp;
            g.pr = null;
            if (d > 0) {
              pa.emo = () => "😍";
              pa.jy = 7;
              pa.pose = 3;
              pa.dir = 1;
              for (let k = 0; k < 8; k++) W.parts.push({ x: (me.x + pa.x) / 2 + R(-10, 10), y: me.y - 56, vx: R(-10, 10), vy: R(-26, -10), c: "#ff2bd6", l: R(0.6, 1), k: 1 });
            } else if (d < 0) {
              pa.emo = () => "💢";
              pa.dir = 2;
              pa.pose = 4;
              typeof fxShake == "function" && fxShake(2, 0.3);
            } else {
              pa.emo = () => (g.last == "dra" ? "🥺" : "😮");
              pa.jy = 4;
            }
          }
        }
        if (g.pt <= 0) {
          me.emo = null;
          pa.emo = null;
          me.sfr = 0;
          me.pose = 0;
          pa.pose = 0;
          me.dir = 2;
          pa.dir = 1;
          beat();
        }
      } else if (g.ph == "end") {
        g.pt -= dt;
        if (Math.random() < dt * (g.end[3] == "top" ? 20 : 0)) confetti(W, 1);
        if (g.pt <= 0) gFin(g, g.perf, cb);
      }
    },
    ui: (X, W, SP, u) => {
      const v = gVis(),
        dt = 1 / 60;
      const pmT = g.pm >= 2 ? "💞 química" : g.pm >= 1 ? "🤝 parceria" : g.pm <= -2 ? "💢 guerra" : g.pm <= -1 ? "😒 tensão" : "😐 neutra";
      txtC(X, `🎭 ${scn.t} · cena ${Math.max(1, Math.min(N, g.k + 1))}/${N} · parceira ${pmT}`, v.cw / 2, v.t + 34, "#ffd24a", 19);
      // aplausômetro (direita) e parceria
      const mh = Math.min(200, (v.b - v.t) * 0.42),
        [wl] = SP(4, 0),
        [wr] = SP(316, 0),
        mx = Math.min(v.cw - 34, wr - 16),
        my = v.t + 70;
      X.fillStyle = "#12031c";
      X.fillRect(mx - 12, my - 4, 24, mh + 8);
      X.fillStyle = "#2a0845";
      X.fillRect(mx - 8, my, 16, mh);
      const f = g.ad / 100;
      X.fillStyle = f > 0.7 ? "#3ddc97" : f > 0.4 ? "#ffd24a" : "#ff2d55";
      X.fillRect(mx - 8, my + mh * (1 - f), 16, mh * f);
      txtC(X, "👏", mx, my + mh + 26, "#ffffff", 20);
      txtC(X, Math.round(g.ad) + "%", mx, my - 10, "#ffffff", 17);
      // painel de texto
      const L0 = Math.max(6, wl),
        R0 = SP(228, 0)[0] - 8, // termina antes da placa IMPROVISO
        pw = Math.min(600, R0 - L0),
        px = L0 + (R0 - L0 - pw) / 2,
        py = Math.max(v.t + 46, SP(0, 47)[1]); // 3.7.2: abaixo do letreiro
      if (g.ph) for (const b in BUB) delete BUB[b]; // a fala já está na caixa
      if (g.ph == "setup") {
        X.fillStyle = "#0b0214e8";
        X.fillRect(px, py, pw, 58);
        X.fillStyle = "#ff2bd6";
        X.fillRect(px, py, pw, 3);
        txtC(X, "🎬 a cena é…", px + pw / 2, py + 18, "#ffd24a", 15);
        wrapC(X, scn.set, px + pw / 2, py + 38, pw - 24, 19, "#ffffff");
      } else if (g.lt && (g.ph == "line" || g.ph == "pick" || g.ph == "react")) {
        const n = g.ph == "line" ? Math.floor((g.lt0 || 0) * 45) : 999;
        X.fillStyle = "#0b0214e8";
        X.fillRect(px, py, pw, g.ph == "line" || !((g.ph == "react" && g.my) || (g.ph == "pick" && g.hint && g.at >= g.hintAt)) ? 58 : 76);
        X.fillStyle = "#2fd4c4";
        X.fillRect(px, py, pw, 3);
        txtC(X, "🎭 " + pa.name, px + pw / 2, py + 18, "#ffd24a", 15);
        wrapC(X, "“" + g.lt.slice(0, n) + (n < g.lt.length ? "…" : "”"), px + pw / 2, py + 38, pw - 24, 19, "#ffffff");
        if (g.ph == "react" && g.my) wrapC(X, "Você: " + g.my, px + pw / 2, py + 62, pw - 24, 16, "#ff9bd0");
        if (g.ph == "pick" && g.hint && g.at >= g.hintAt) txtC(X, "👁 " + g.hint, px + pw / 2, py + 64, "#9be8ff", 16);
      }
      if (g.cards) {
        const [x0, y0] = SP(2, 134),
          [x1] = SP(318, 134),
          fr = Math.max(0, 1 - g.at / g.lim);
        X.fillStyle = "#12031c";
        X.fillRect(x0, y0, x1 - x0, 8);
        X.fillStyle = fr > 0.35 ? "#3ddc97" : "#ff2d55";
        X.fillRect(x0, y0, (x1 - x0) * fr, 8);
        g.cards.forEach((c, k) => {
          const [sx, sy] = SP(c.x - c.w / 2, c.y),
            w = c.w * u,
            h = c.h * u,
            fs = Math.max(16, Math.min(26, Math.round(u * 7.4)));
          X.fillStyle = "#12031c";
          X.fillRect(sx - 3, sy - 3, w + 6, h + 6);
          X.fillStyle = c.col;
          X.fillRect(sx, sy, w, h);
          X.fillStyle = "#1d0630";
          X.fillRect(sx + 3, sy + 3, w - 6, h - 6);
          txtC(X, AR[k], sx + w / 2, sy + fs + 4, c.col, fs + 2);
          wrapC(X, c.t, sx + w / 2, sy + fs * (2) + 12, w - 12, fs, "#ffffff");
        });
      }
      m37float(X, SP, g.fl, dt);
      gOver(X, g);
    },
  });
  WD.g = g;
}

// =====================================================================
// registro: jogos, habilidades, ajuda, controles e episódios
// =====================================================================
Object.assign(GAMES, { look: gLook, fio: gFio, impro: gImpro });
Object.assign(SKMAP, {
  look: ["cos", "você anda mais rápido e tem mais tempo em cada peça"],
  fio: ["pas", "a queen balança menos e você tem mais tempo para posar"],
  impro: ["atu", "você tem mais tempo para reagir"],
});
Object.assign(GCTL, { look: "← → prova a peça · E confirma", fio: "← → equilíbrio · setas nas marcas", impro: "escolha a reação a tempo" });
{
  const GH37 = GH;
  GH = function (k, o) {
    return (
      {
        look: `A cada rodada a arara mostra 4 peças: ${"← → provam a peça na sua queen e E confirma"}. Escolha as que combinam com o <b>tema</b> (cor da roupa, estampa, peruca e acessório) antes do tempo. No fim, prenda o alfinete no centro da barra para o caimento. Peruca em cor análoga ou complementar à roupa dá bônus.`,
        fio: `Sua queen desfila sozinha sobre o fio dourado: ${"segure ← →"} para não cair com o vento 💨, os flashes 📸 e as poças 💦. Nas marcas ✖, faça a pose pedida ${"com a seta"} antes do círculo fechar!`,
        impro: `A parceira improvisa e você reage: ${"use as setas (ou 1–4)"} para responder. Aceite o que ela trouxe, some alguma coisa e não repita o recurso. Cada escolha muda a parceira, a plateia e o final da cena!`,
      }[k] || GH37(k, o)
    );
  };
}
// episódios: menos papa/piada/choro repetidos, mais variedade de mecânica
{
  const setMi = (e, mk, mi) => {
    if (!e) return;
    e.mk = mk;
    e.mi = Object.assign({}, e.mi, mi);
  };
  const byT = (t) => EPN.find((e) => e.t == t);
  // clássicos (EP): Acting ganha Improviso no lugar do Choro; o Baile ganha Look Relâmpago (antes era ateliê duas vezes)
  setMi(EP[3], ["impro", { sc: 1 }], { n: "Improviso a Dois", d: "Improvisem uma cena com uma colega: reajam rápido e sem travar.", o: ["atu", "hum", "lip"] });
  setMi(EP[4], ["look", {}], { n: "Look Relâmpago", d: "Montem um look no tema direto das araras, contra o relógio.", o: ["cos", "pas", "hum"] });
  // episódios novos (EPN)
  setMi(byT("Show de Talentos"), ["fio", {}], { n: "Passarela no Fio", d: "Desfilem equilibradas no fio dourado, contra vento e flashes.", o: ["pas", "dan", "atu"] });
  setMi(byT("Escola de Samba"), ["look", { title: "Fantasia relâmpago!" }], { n: "Fantasia Relâmpago", d: "Montem a fantasia de destaque nas araras antes do apito.", o: ["cos", "dan", "pas"] });
  setMi(byT("Lance sua Marca"), ["impro", { sc: 4, title: "Venda ao vivo!" }], { n: "Improviso de Vendas", d: "Vendam um produto impossível ao vivo, improvisando com uma colega.", o: ["hum", "atu", "lip"] });
  setMi(byT("Drag Família"), ["fio", { title: "Desfile em família!" }], { n: "Passarela no Fio", d: "Desfilem equilibradas no fio dourado, contra vento e flashes.", o: ["pas", "cos", "dan"] });
}
