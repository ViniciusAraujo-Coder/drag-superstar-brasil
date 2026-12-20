// ================= DOMINE A PLATEIA (3.7.2) =================
// Substitui os dois minigames de "coisas caindo" (stand-up com falas caindo e a plateia jogando
// corações/tomates no lip sync). A plateia tem 3 setores; cada um mostra o que quer AGORA e tem
// uma paciência que vai acabando. A queen anda pelo palco até o setor e entrega o número certo.
// Acertar faz o setor gargalhar/gritar; errar dá grilo; paciência zerada = vaia e o setor esfria.
// De vez em quando um chato levanta: vá até ele e corte com a tecla pedida antes do tempo.
//   modo 'stand' (humor): ↑ deboche 😈 · ↓ fofura 🥰 · E caras e bocas 🤪   (falas do STJ)
//   modo 'lip'   (dublagem): ↑ jogar o cabelo 💁 · ↓ death drop ⬇️ · E tcharam ✨  (com música)
const PLAT37 = {
  stand: {
    acts: [
      { k: "arrowup", ic: "😈", n: "DEBOCHE", fr: 4, c: "#b04aff" },
      { k: "arrowdown", ic: "🥰", n: "FOFURA", fr: 3, c: "#ff7ab8" },
      { k: "e", ic: "🤪", n: "CARAS E BOCAS", fr: 34, c: "#ffd24a" },
    ],
    win: ["HAHAHA!", "KKKKK", "MORRI!", "🤣"],
    miss: ["…cri, cri 🦗", "Silêncio…", "Tosse ao fundo"],
    heck: ["Conta outra!", "Sem graça!", "Cadê a piada?", "Já ouvi essa!"],
  },
  lip: {
    acts: [
      { k: "arrowup", ic: "💁", n: "CABELO!", fr: 31, c: "#ff2bd6" },
      { k: "arrowdown", ic: "⬇️", n: "DEATH DROP!", fr: 44, c: "#4a8cff" },
      { k: "e", ic: "✨", n: "TCHARAM!", fr: 33, c: "#ffd24a" },
    ],
    win: ["UAAAU!", "ARRASA!", "GRITA!", "👏👏"],
    miss: ["Hmm…", "Morno…", "Cadê a energia?"],
    heck: ["Desafina não!", "Cadê o carão?", "Mais energia!"],
  },
};
function gCrowd(o, cb) {
  const M = PLAT37[o.mode] || PLAT37.stand,
    lip = o.mode == "lip",
    T = o.t || (lip ? 24 : 30),
    sk = skf(lip ? "lip" : "hum"),
    me = qE(S.me, { x: 160, y: 136, fixed: 1, tag: 1 }),
    op = o.opp != null && Q[o.opp] ? qE(o.opp, { bx: 250, x: 250, y: 112, fixed: 1, tag: 1, amp: 16, sp: R(0, 2), auto: (e, dt) => {
          // 3.7.2: a rival dança sempre do lado oposto ao da queen (não passa por cima dela)
          const tg = me.x < 160 ? 262 : 58;
          e.bx += (tg - e.bx) * Math.min(1, dt * 1.2);
          if (typeof dance == "function") dance(e, dt);
        } }) : null,
    tk = lip && typeof trackPick == "function" ? trackPick() : null,
    V = (typeof STJ != "undefined" && (STJ[o.v] || STJ.roast)) || [["…"]],
    SEC = [60, 160, 260].map((cx, i) => ({ i, cx, want: i % 3, p: 1, laugh: 0, boo: 0, cool: 0 })),
    g = { tt: -3, title: o.title || (lip ? "Domine a plateia dançando!" : "Domine a plateia!"), laughs: 0, miss: 0, boos: 0, heckOK: 0, combo: 0, best: 0, act: 0, he: null, hcd: 6, ha: [] },
    secOf = () => SEC.reduce((b, s) => (Math.abs(s.cx - me.x) < Math.abs(b.cx - me.x) ? s : b)),
    reroll = (s) => {
      let w;
      do w = Math.floor(Math.random() * 3);
      while (w == s.want && Math.random() < 0.7);
      s.want = w;
    },
    joke = () => {
      const fr = P(V).map((t) => t.replace(/{n}/g, S.qs && S.qs.length > 1 ? nm1(P(S.qs.filter((i) => i != S.me))) : "plateia"));
      return fr.join(" ");
    };
  const act = (ai) => {
    if (g.tt < 0 || g.endT != null || g.act > 0.12) return 1;
    const a = M.acts[ai],
      s = secOf(),
      near = Math.abs(s.cx - me.x) < 34;
    me.dir = 0;
    me.sfr = a.fr;
    g.act = 0.42;
    g.tg = null;
    // o chato: só cai com a tecla pedida, no setor dele
    if (g.he && g.he.s == s.i && near) {
      if (ai == g.he.a) {
        g.heckOK++;
        g.he = null;
        if (typeof GFX != "undefined") GFX.chat = GFX.chat.filter((c) => c.id != "heck"); // a fala do chato sai junto
        g.hcd = R(6, 9);
        snd("win");
        gCut(lip ? "CALOU A PLATEIA!" : "CORTOU O CHATO!", a.c, S.me, 33);
        s.p = 1;
        s.laugh = 1.2;
        confetti(WD, 30, s.cx - 40, s.cx + 40, 120);
        return 1;
      }
    }
    if (!near) {
      gFB(g, "Chegue mais perto do público!", "#ff9f43", 0.6);
      return 1;
    }
    if (ai == s.want) {
      g.laughs++;
      g.combo++;
      g.best = Math.max(g.best, g.combo);
      s.p = Math.min(1, s.p + 0.7);
      s.laugh = 0.9;
      s.cool = 0;
      reroll(s);
      snd("hit");
      if (!lip) say(S.me, joke(), 1);
      gFB(g, P(M.win) + (g.combo > 2 ? " ×" + g.combo : ""), a.c, 0.55);
      for (let i = 0; i < 10; i++) WD.parts.push({ x: s.cx + R(-40, 40), y: R(150, 172), vx: R(-20, 20), vy: R(-60, -25), g: 60, c: a.c, l: 0.7, k: 1 });
      g.ha.push({ x: s.cx + R(-30, 30), y: 150, t: 0, s: P(M.win) });
      if (g.combo > 0 && g.combo % 8 == 0) gCut((lip ? "PLATEIA EM ÊXTASE" : "A CASA CAIU") + " ×" + g.combo, a.c, S.me, 33);
    } else {
      g.miss++;
      g.combo = 0;
      s.p = Math.max(0, s.p - 0.22);
      snd("miss");
      gFB(g, P(M.miss), "#9aa0c8", 0.6);
      if (!lip) say(S.me, P(["Hã… então…", "Era pra ser engraçado.", "Ok, próxima!"]), 1);
    }
    return 1;
  };
  const step = (d) => {
    if (g.tt < 0 || g.endT != null) return 1;
    const s = secOf(),
      n = SEC[Math.max(0, Math.min(2, s.i + d))];
    g.tg = [n.cx, me.y];
    return 1;
  };
  const AK = { arrowup: 0, w: 0, arrowdown: 1, s: 1, e: 2, " ": 2, enter: 2 };
  world({
    kind: "game",
    cine: 1,
    bg: bgStage,
    fx: (X, t, W) => {
      fxStage(X, t, W);
      // setores da plateia: brilho de quem ri, escurece quem perde a paciência
      SEC.forEach((s) => {
        const a = M.acts[s.want],
          x0 = s.cx - 48;
        if (s.laugh > 0) glow(X, s.cx, 162, 46, a.c, 0.35 * Math.min(1, s.laugh * 1.6));
        X.globalAlpha = Math.max(0, 0.55 * (1 - s.p));
        F(X, x0, 144, 96, 40, "#05010a");
        X.globalAlpha = 1;
        // cabeças pulando quando riem
        if (s.laugh > 0) for (let k = 0; k < 6; k++) F(X, x0 + 8 + k * 15, 150 - Math.round(Math.abs(Math.sin(t * 14 + k)) * 3), 4, 3, "#ffe0f0");
      });
      // o chato em pé na plateia
      if (g.he) {
        const s = SEC[g.he.s],
          x = s.cx + g.he.dx,
          b = Math.round(Math.sin(t * 12) * 1.5);
        glow(X, x, 150, 22, "#ff2d55", 0.35);
        F(X, x - 5, 148 + b, 10, 18, "#3a1d4d");
        F(X, x - 4, 140 + b, 8, 8, "#e8b48a");
        F(X, x - 4, 140 + b, 8, 2, "#2a1408");
        F(X, x - 2, 143 + b, 1, 1, "#12031c");
        F(X, x + 1, 143 + b, 1, 1, "#12031c");
        F(X, x - 1, 146 + b, 3, 1, "#7a1020");
        const ar = Math.sin(t * 16) > 0 ? -3 : -1;
        F(X, x + 5, 144 + b + ar, 2, 7, "#3a1d4d");
        F(X, x + 5, 142 + b + ar, 3, 2, "#e8b48a");
      }
    },
    top: topStage,
    spots: () => [[me.x, me.y]],
    ents: [me].concat(op ? [op] : []),
    hint: "",
    onKey: (k) => {
      if (k == "arrowleft" || k == "a") return step(-1);
      if (k == "arrowright" || k == "d") return step(1);
      if (AK[k] != null) return act(AK[k]);
      return 0;
    },
    tap: (x, y) => {
      // 3.7.2: tocar no palco só anda; as 3 ações ficam nos botões (antes tocar na queen acertava sozinho)
      g.tg = [Math.max(40, Math.min(280, x)), me.y];
      return 1;
    },
    tick: (W, dt) => {
      if (gTick(g, dt)) return;
      if (g.tt < 0) {
        me.sfr = 20 + (Math.floor(W.t * 1.6) % 4);
        return;
      }
      if (tk && !g.mus) {
        g.mus = 1;
        if (!MUTE) tk.start();
      }
      // andar: passo amarrado à distância (sprFrame), virada para o lado do movimento
      g.act -= dt;
      if (g.act <= 0) {
        me.sfr = null;
        if (g.tg) {
          const dx = g.tg[0] - me.x;
          if (Math.abs(dx) < 1.5) {
            g.tg = null;
            me.dir = 0;
          } else {
            me.x += Math.sign(dx) * Math.min(Math.abs(dx), 120 * (1 + sk * 0.2) * dt);
            me.dir = dx < 0 ? 1 : 2;
          }
        } else me.dir = 0;
      }
      // paciência e pedidos
      const rate = (0.05 + (S.dif || 0) * 0.01 + g.tt * 0.0015) * (1 - sk * 0.25); // 3.7.2: mais tempo para atravessar o palco
      SEC.forEach((s) => {
        s.laugh -= dt;
        s.p -= rate * dt;
        s.cool += dt;
        if (s.cool > 5.5) {
          s.cool = 0;
          reroll(s);
        }
        if (s.p <= 0) {
          g.boos++;
          g.combo = 0;
          s.p = 0.6;
          reroll(s);
          snd("miss");
          W.flash = 0.12;
          gFB(g, lip ? "O SETOR ESFRIOU!" : "VAIA! 🍅", "#ff2d55", 0.7);
          typeof fxShake == "function" && fxShake(2, 0.2);
        }
      });
      // chato
      if (g.he) {
        g.he.t -= dt;
        if (g.he.t <= 0) {
          SEC[g.he.s].p = Math.max(0, SEC[g.he.s].p - 0.4);
          g.boos++;
          g.combo = 0;
          g.he = null;
          g.hcd = R(6, 9);
          snd("miss");
          gFB(g, "O CHATO GANHOU…", "#ff2d55", 0.7);
        }
      } else if ((g.hcd -= dt) <= 0 && g.tt < T - 3) {
        const s = Math.floor(Math.random() * 3);
        g.he = { s, a: Math.floor(Math.random() * 3), t: 3.2 * (1 + sk * 0.3), dx: R(-24, 24), msg: P(M.heck) };
        if (typeof GFX != "undefined") (GFX.chat = [{ id: "heck", t: "🗣️ Chato da plateia: “" + g.he.msg + "”", a: 0 }]), (GFX.chatT = CAM.now);
        snd("tick");
      }
      g.ha.forEach((h) => (h.t += dt));
      g.ha = g.ha.filter((h) => h.t < 0.9);
      if (g.tt >= T) {
        me.sfr = 33;
        me.dir = 0;
        const exp = T / 1.8; // 3.7.2: jogando bem chega a 90+ sem saturar cedo
        gFin(g, (Math.min(1, g.laughs / exp) * 88 + Math.min(10, g.best) + g.heckOK * 4 - g.boos * 4 - g.miss * 1.5), cb);
      }
    },
    ui: (X, W, SP) => {
      const v = gVis();
      txtC(X, `⏱ ${Math.max(0, T - Math.max(0, g.tt)).toFixed(0)}s · ${lip ? "gritos" : "risadas"} ${g.laughs} · vaias ${g.boos}` + (g.combo > 1 ? ` · sequência ${g.combo}` : ""), v.cw / 2, v.t + 34, "#ffd24a", 20);
      if (g.tt >= 0 && g.endT == null) {
        // pedido de cada setor, sobre a plateia
        const cur = secOf();
        // plaquinha de cada setor, sobre a plateia: o que ele quer, a tecla e a paciência
        SEC.forEach((s, si) => {
          const hk = g.he && g.he.s == si, // 3.7.2: o chato aparece na própria plaquinha do setor
            a = M.acts[hk ? g.he.a : s.want],
            [x, y] = SP(s.cx, 166),
            on = s == cur,
            w = 128,
            h = 64,
            warn = s.p < 0.25 && Math.floor(W.t * 6) % 2;
          X.fillStyle = "#12031ce6";
          X.fillRect(x - w / 2, y - h / 2, w, h);
          if (hk) {
            X.fillStyle = "#3a0618f0";
            X.fillRect(x - w / 2, y - h / 2, w, h);
          }
          X.fillStyle = hk ? "#ff2d55" : on ? "#ffd24a" : a.c;
          X.fillRect(x - w / 2, y - h / 2, w, on || hk ? 3 : 2);
          if (on || hk) {
            X.fillRect(x - w / 2, y + h / 2 - 3, w, 3);
            X.fillRect(x - w / 2, y - h / 2, 3, h);
            X.fillRect(x + w / 2 - 3, y - h / 2, 3, h);
          }
          X.font = Math.round(on ? 32 + Math.sin(W.t * 8) * 2 : 28) + "px VT323, serif";
          X.textAlign = "center";
          X.globalAlpha = warn ? 0.35 : 1;
          X.fillText(a.ic, x - 34, y + 10);
          X.globalAlpha = 1;
          txtC(X, a.k == "e" ? "E" : AR[a.k == "arrowup" ? 1 : 2], x + 10, y - 2, "#ffffff", 26);
          txtC(X, hk ? "CORTE!" : a.n, x + 14, y + 16, on || hk ? "#ffffff" : "#ffffffaa", 13);
          const pf = hk ? g.he.t / 3.2 : s.p;
          X.fillStyle = "#05010a";
          X.fillRect(x - w / 2 + 8, y + h / 2 - 11, w - 16, 6);
          X.fillStyle = hk ? "#ff2d55" : pf > 0.5 ? "#3ddc97" : pf > 0.25 ? "#ffd24a" : "#ff2d55";
          X.fillRect(x - w / 2 + 9, y + h / 2 - 10, Math.max(0, (w - 18) * pf), 4);
        });
        // risadas subindo
        g.ha.forEach((h) => {
          const [x, y] = SP(h.x, h.y - h.t * 30);
          X.globalAlpha = 1 - h.t / 0.9;
          txtC(X, h.s, x, y, "#ffffff", 18);
          X.globalAlpha = 1;
        });
      }
      gOver(X, g);
    },
  });
  WD.g = g;
}
// registro: o stand-up dos episódios e a variante de plateia do lip sync passam a usar este jogo
GAMES.stand = (o, cb) => gCrowd(Object.assign({ mode: "stand" }, o, o && o.title && /monte/i.test(o.title) ? { title: "Trava-língua ao vivo!" } : {}), cb);
GAMES.tips = (o, cb) => gCrowd(Object.assign({ mode: "lip", t: o.t || 22 }, o), cb);
if (typeof gTips == "function") gTips = GAMES.tips; // o lip sync chama gTips direto
if (typeof GCTL != "undefined") Object.assign(GCTL, { stand: "← → ande até o setor · ↑ ↓ E o número que ele pede", tips: "← → ande · ↑ cabelo · ↓ death drop · E tcharam" });
if (typeof SKMAP != "undefined") Object.assign(SKMAP, { stand: ["hum", "a plateia tem mais paciência e você anda mais rápido"], tips: ["lip", "a plateia tem mais paciência e você anda mais rápido"] });
{
  const GH0 = GH;
  GH = function (k, o) {
    if (k == "stand" || k == "tips") {
      const l = k == "tips";
      return `A plateia tem 3 setores e cada um mostra o que quer agora (${l ? "💁 cabelo · ⬇️ death drop · ✨ tcharam" : "😈 deboche · 🥰 fofura · 🤪 caras e bocas"}). ${TOUCH ? "Toque no palco para andar e use os botões ▲ ▼ E para entregar" : "Ande com ← → até o setor e entregue com ↑ ↓ E"} antes da paciência acabar. Se um chato levantar, vá até ele e corte com a tecla pedida!`;
    }
    return GH0(k, o);
  };
  const gp0 = gpadFor;
  gpadFor = (k, o) => (k == "stand" || k == "tips" ? gpadCrowd() : gp0(k, o));
}

// botões de toque do Domine a Plateia: andar ◀ ▶ e as 3 ações (▲, ▼, E) — passam por onKey (gKey)
function gpadCrowd() {
  if (!TOUCH) return "";
  const b = [["arrowleft", "◀"], ["arrowup", "▲"], ["arrowdown", "▼"], ["e", "E"], ["arrowright", "▶"]];
  return `<div class=gpad style="grid-template-columns:repeat(5,1fr)">${b.map(([k, t]) => `<button type=button onpointerdown="event.preventDefault();gKey('${k}')">${t}</button>`).join("")}</div>`;
}
