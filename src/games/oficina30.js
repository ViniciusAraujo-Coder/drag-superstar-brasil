// 23.0 · OFICINA, segunda leva: o resto da Werk Room também ganha vida
// =====================================================================
// DE PERTO (mesmo palco das cenas da oficina29.js: canvas 192×108, E/mouse, "Fazer rápido", Esc sem custo):
//      foto       escolhe a pose com as setas, E quando o foco fecha; três fotos saem impressas (de graça)
//      capa       segure E para fechar a capa do look, depois acerte o segredo do cadeado
//      petisco    escolhe um petisco e come em três mordidas
//      som        segure E para subir o volume até a festa começar
//      ficha      acerta a moeda na fenda do fliperama (só na primeira vez de cada episódio)
// NA SALA: quadro, mural e porta ganham um gesto curto antes de abrir (ofGesto).
// Os efeitos no jogo são os de sempre. Sem tela (simulações) nada disto entra.
// =====================================================================
// chão + parede simples, com rodapé
const ofSala = (X, p, p2, c, y) => {
  F(X, 0, 0, OFW, OFH, p);
  for (let x = 0; x < OFW; x += 16) F(X, x, 0, 8, y, p2);
  F(X, 0, y, OFW, OFH - y, c);
  F(X, 0, y, OFW, 2, shd(c, 2));
};
const ofPasso = (k, n) => (k == "arrowleft" || k == "a" ? n - 1 : k == "arrowright" || k == "d" ? 1 : 0);

// 📸 FOTO
// [quadro, nome, lado]
const OFFT = [[33, "Tcharam"], [32, "Vogue"], [42, "Pulinho"], [4, "Perfil", 2], [31, "Jogando o cabelo"], [30, "Poderosa"]];
OFC.foto = {
  t: "📸 FOTO",
  d: "[←] [→] trocam a pose. [E] quando o foco fechar nela e ficar verde.",
  n: 3,
  ini(g) {
    g.i = 0;
    g.z = 0; // foco: 0 aberto → 1 fechado
    g.im = [];
    g.fl = 0;
    g.ja = [];
  },
  tick(g, dt) {
    if (g.fl > 0) {
      if ((g.fl -= dt) > 0) return;
      g.z = 0;
      if (g.res.length >= 3) return ofFim(g, g.res.reduce((a, b) => a + b, 0) / 3, ["Artística. Bem artística.", "Uma delas presta!", "Ensaio de revista!", "CAPA DE REVISTA!"]);
      g.fb = "Outra! Troque a pose.";
    }
    g.z += dt / (1.75 - g.res.length * 0.2);
    if (g.z > 1.3) (g.z = 0), (g.fb = "Perdeu o foco. Lá vai de novo!");
    else if (g.z > 0.88 && g.z < 1.12) g.fb = "AGORA!";
    else if (g.z > 0.12 && g.z < 0.5 && !g.res.length) g.fb = OFFT[g.i][1] + ": segura a pose…";
  },
  key(g, k) {
    if (g.fl > 0) return;
    const d = ofPasso(k, OFFT.length);
    if (d) {
      g.i = (g.i + d) % OFFT.length;
      g.mu = 0.18;
      ofS("swoosh");
      return void (g.fb = OFFT[g.i][1]);
    }
    if (k != "e") return;
    if (g.z < 0.55) return void (g.fb = "Espera o foco fechar…"); // cedo demais só avisa, não gasta a foto
    const e = Math.abs(g.z - 1),
      q = e < 0.13 ? 1 : e < 0.3 ? 0.5 : 0,
      nova = !g.ja.includes(g.i);
    g.ja.push(g.i);
    // a foto de verdade: o quadro da pose, tremido se errou
    const c = document.createElement("canvas");
    c.width = 26;
    c.height = 32;
    const Y = c.getContext("2d");
    F(Y, 0, 0, 26, 32, ["#ffb0dc", "#bfe0ff", "#ffe6a0"][g.res.length]);
    const im = sprC(Q[S.me], OFFT[g.i][2] || 0, OFFT[g.i][0]);
    if (q < 1) Y.globalAlpha = 0.45;
    if (q < 1) Y.drawImage(im, -6 - (q ? 1 : 3), 0), Y.drawImage(im, q ? 0 : 2, 1);
    Y.drawImage(im, -3, 0);
    g.im.push(c);
    g.res.push(q);
    g.fl = 0.95;
    g.fb = q == 1 ? (nova ? P(["PERFEITA!", "LINDA! Mais uma!", "Amei esse ângulo!"]) : "Perfeita! Mas varia a pose, diva.") : q ? "Quase! Um pouquinho fora de foco." : "Tremeu tudo…";
    ofN(q ? "hit" : "miss");
    if (q == 1) ofPo(g, 86, 40, 12, ["#ffffff", "#ffd24a", "#ff9bd0"]);
  },
  draw(X, g) {
    const t = g.t,
      mo = s4Mo(),
      A = g.A;
    // estúdio: fundo infinito rosa que desce para o chão
    F(X, 0, 0, OFW, OFH, "#3a1450");
    for (let y = 6; y < 100; y++) {
      const q = y < 74 ? 0 : (y - 74) * 1.2;
      F(X, Math.round(44 - q), y, Math.round(86 + q * 2), 1, mixc("#ffd6ee", "#ff8ac8", ofC((y - 6) / 80, 0, 1)));
    }
    F(X, 40, 3, 94, 4, "#0b0214"), F(X, 41, 4, 92, 1, "#d8d8e8");
    F(X, 0, 100, OFW, 8, "#241038");
    // luzes: piscam no clique
    [[20, 24, 1], [143, 20, -1]].forEach(([x, y, d]) => {
      ofLn(X, x, y + 14, x, 102, 1, "#8a8aa8", "#0b0214");
      ofLn(X, x, 92, x - 7, 103, 1, "#8a8aa8", "#0b0214"), ofLn(X, x, 92, x + 7, 103, 1, "#8a8aa8", "#0b0214");
      F(X, x - 12, y - 10, 25, 25, "#0b0214"), F(X, x - 11, y - 9, 23, 23, "#d8d0e8"), F(X, x - 9, y - 7, 19, 19, g.fl > 0.75 ? "#ffffff" : "#fff6d8");
      F(X, x - 1, y - 7, 1, 19, "#e0d4c0"), F(X, x - 9, y + 2, 19, 1, "#e0d4c0");
      glow(X, x + d * 8, y + 4, g.fl > 0.7 ? 46 : 26, "#fff2c8", 0.3);
    });
    // ela
    if (g.mu > 0) g.mu -= g.dt;
    const jy = g.mu > 0 ? Math.round(Math.sin((g.mu / 0.18) * 3.14) * 3) : 0,
      f = g.fim ? 34 : OFFT[g.i][0];
    s4PEll(X, 87, 92, 15, 3, "#e070b0");
    X.drawImage(sprC(Q[S.me], g.fim ? 0 : OFFT[g.i][2] || 0, f), 71, (f == 42 ? 24 : 29) - jy - (g.fim && mo ? Math.round(Math.abs(Math.sin(t * 8)) * 3) : 0));
    // foco: quatro cantos que fecham em volta dela
    if (!g.fim && g.fl <= 0) {
      const p = g.z < 1 ? 1 - ofE(g.z) : (g.z - 1) * 0.5,
        w = Math.round(21 + p * 42),
        h = Math.round(34 + p * 26),
        on = Math.abs(g.z - 1) < 0.13,
        c = on ? "#3dff8a" : "#ffffff";
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => {
        const x = 87 + a * w,
          y = ofC(60 + b * h, 4, 104);
        F(X, x - (a > 0 ? 9 : 1), y - 1, 11, 4, "#0b0214"), F(X, x - 1, y - (b > 0 ? 9 : 1), 4, 11, "#0b0214");
        F(X, x - (a > 0 ? 8 : 0), y, 9, 2, c), F(X, x, y - (b > 0 ? 8 : 0), 2, 9, c);
      });
      for (let k = 0; k < 3; k++) F(X, 80 + k * 6, 7, 4, 4, "#0b0214"), F(X, 81 + k * 6, 8, 2, 2, g.z > 0.3 * (k + 1) ? (on ? "#3dff8a" : "#ff2d55") : "#5a3a6a");
    }
    // a fotógrafa: a mão dela e a câmera em primeiro plano
    const kx = 4 + (g.fl > 0.75 ? 1 : 0),
      ky = 76 + (mo ? Math.round(Math.sin(t * 1.8)) : 0);
    ofLn(X, -6, 112, kx + 8, ky + 22, 8, "#7a4a30", "#0b0214");
    wkBox(X, kx, ky, 34, 22, "#3a3450");
    F(X, kx + 2, ky + 2, 30, 4, "#5a5078"), F(X, kx + 8, ky - 5, 14, 6, "#0b0214"), F(X, kx + 9, ky - 4, 12, 5, "#5a5078"), F(X, kx + 10, ky - 3, 10, 3, g.fl > 0.7 ? "#ffffff" : "#c8d8ff");
    wkDisc(X, kx + 25, ky + 13, 9, "#0b0214"), wkDisc(X, kx + 25, ky + 13, 8, "#6a7bd8"), wkDisc(X, kx + 25, ky + 13, 5, "#1a1450"), F(X, kx + 22, ky + 10, 2, 2, "#ffffff");
    F(X, kx + 4, ky + 9, 3, 3, Math.floor(t * 3) % 2 ? "#ff2d55" : "#6a1a30");
    // fotos impressas
    g.im.forEach((c, k) => {
      const nv = k == g.im.length - 1 && g.fl > 0 ? 1 - g.fl / 0.95 : 1,
        x = 160 + (k == 1 ? 3 : 0),
        y = [2, 36, 70][k] + (1 - ofE(nv)) * 40,
        r = nv < 1 ? Math.floor(nv * 32) : 32;
      F(X, x - 3, y - 2, 32, 37, "#0b0214"), F(X, x - 2, y - 1, 30, 35, "#ffffff");
      F(X, x, y, 26, 30, "#4a3a5a");
      r > 0 && X.drawImage(c, 0, 0, 26, Math.min(30, r), x, y, 26, Math.min(30, r));
      if (g.res[k] == 1) wkStar(X, x + 25, y + 30, 7, "#0b0214"), wkStar(X, x + 25, y + 30, 5, "#ffd24a");
    });
    if (g.fl > 0.78 && (typeof CFG == "undefined" || CFG.fx)) (X.globalAlpha = (g.fl - 0.78) / 0.17), F(X, 0, 0, OFW, OFH, "#ffffff"), (X.globalAlpha = 1);
  },
};

// 👗 CAPA DO LOOK (proteger)
OFC.capa = {
  t: "👗 PROTEGER O LOOK",
  d: "Segure [E] para fechar o zíper. Depois, [E] quando o ponteiro passar na estrela.",
  n: 3,
  ini(g) {
    g.z = 0;
    g.a = 0;
    g.al = [R(0.8, 2.2), R(3.4, 5.4)];
    g.fe = 0;
    // o look dela no cabide: só a roupa, do pescoço para baixo
    g.lk = sprC(Q[S.me], 0, 0);
  },
  tick(g, dt) {
    if (!g.res.length) {
      const v = OF29.hold ? 0.62 : 0;
      g.z = Math.min(1, g.z + v * dt);
      if (v && (g.mk = (g.mk || 0) + dt) > 0.07) (g.mk = 0), ofS("type");
      g.fb = g.z > 0.7 ? "Mais um pouquinho…" : v ? "Zzzzip!" : "Segure E: é o zíper.";
      if (g.z >= 1) g.res.push(1), ofN("hit"), (g.fb = "Fechado! Agora o cadeado.");
      return;
    }
    if (g.fe > 0) {
      if ((g.fe -= dt) <= 0) ofFim(g, 1, ["", "", "", "NEM CHEGA PERTO!"]);
      return;
    }
    if (g.er > 0) g.er -= dt;
    else g.a = (g.a + dt * (2.3 + (g.res.length - 1) * 0.5)) % 6.2832;
  },
  key(g, k) {
    if (k != "e" || !g.res.length || g.fe > 0 || g.er > 0) return;
    const al = g.al[g.res.length - 1],
      d = Math.abs(((g.a - al + 9.4248) % 6.2832) - 3.1416);
    if (d < 0.42) {
      g.res.push(1);
      ofN("hit");
      ofPo(g, 160, 56, 9, ["#ffd24a", "#ffffff"]);
      if (g.res.length >= 3) (g.fe = 0.6), ofS("open"), (g.fb = "Clec!");
      else g.fb = "Primeiro número! Falta um.";
    } else (g.er = 0.4), ofS("tick"), (g.sh = 0.12), (g.fb = "Quase! Espere a estrela.");
  },
  draw(X, g) {
    const t = g.t,
      A = g.A,
      mo = s4Mo(),
      by = 14; // topo da capa
    ofSala(X, "#123a6a", "#16447a", "#2a2050", 92);
    // arara com as roupas das outras ao fundo
    F(X, 0, 12, OFW, 4, "#0b0214"), F(X, 0, 13, OFW, 1, "#e8e8f8"), F(X, 0, 14, OFW, 1, "#9aa0c8");
    [["#ff4fa8", 4], ["#ffd24a", 15], ["#7b2cff", 126], ["#3ddc97", 137]].forEach(([c, x], k) => {
      const w = mo ? Math.round(Math.sin(t * 1.3 + k) * 0.7) : 0;
      F(X, x + 5, 16, 1, 4, "#e8e8f8");
      for (let y = 0; y < 44; y++) {
        const q = 4 + Math.round(y * 0.1) + (y < 4 ? y - 4 : 0);
        F(X, x + 5 - q - 1 + (y > 24 ? w : 0), 20 + y, q * 2 + 2, 1, "#0b0214"), F(X, x + 5 - q + (y > 24 ? w : 0), 20 + y, q * 2, 1, y % 9 == 5 ? shd(c, 1) : shd(c, -1));
      }
    });
    // ela
    const pisca = t % 3.1 > 2.95;
    X.drawImage(g.fim || pisca ? A.f[1] : A.f[0], 14, 37 + Math.round(Math.sin(t * 1.7) * 0.6));
    F(X, 0, 92, 78, 16, "#2a2050"), F(X, 0, 92, 78, 2, "#6a5aa8");
    // cabide e o look
    const cx = 97;
    ofLn(X, cx, by - 1, cx, by + 6, 1, "#ffffff", "#0b0214");
    ofLn(X, cx, by + 6, cx - 13, by + 12, 2, "#c8801a", "#0b0214"), ofLn(X, cx, by + 6, cx + 13, by + 12, 2, "#c8801a", "#0b0214");
    X.drawImage(g.lk, 8, 29, 16, 27, cx - 16, by + 11, 32, 54);
    // capa transparente: as duas abas fecham conforme o zíper sobe
    const top = by + 8,
      H = 72,
      zy = Math.round(top + H - g.z * H);
    for (let y = 0; y < H; y++) {
      const Y = top + y,
        w = Math.min(27, 9 + y * 1.6),
        ab = Y >= zy ? 0 : Math.min(17, (zy - Y) * 0.45 + 2);
      F(X, Math.round(cx - w - 1), Y, Math.round(w * 2 + 3), 1, "#0b021488");
      X.globalAlpha = 0.72;
      F(X, Math.round(cx - w), Y, Math.max(0, Math.round(w - ab)), 1, y % 12 < 1 ? "#d8b8ff" : "#8a5ae0");
      F(X, Math.round(cx + ab) + 1, Y, Math.max(0, Math.round(w - ab)), 1, y % 12 < 1 ? "#d8b8ff" : "#7a4ad0");
      X.globalAlpha = 1;
      F(X, Math.round(cx - ab) - (ab ? 1 : 0), Y, 1, 1, y % 2 ? "#ffd24a" : "#a8701a"), F(X, Math.round(cx + ab) + 1, Y, 1, 1, y % 2 ? "#ffd24a" : "#a8701a");
    }
    F(X, cx - 28, top + H, 57, 3, "#0b0214"), F(X, cx - 27, top + H, 55, 2, "#5a2aa8");
    F(X, cx - 17, top + 46, 13, 9, "#fdf4ff"), F(X, cx - 15, top + 48, 9, 1, "#0b0214"), F(X, cx - 15, top + 51, 6, 1, "#0b0214");
    // puxador e a mão
    if (!g.res.length) {
      const my = zy - 2 + (OF29.hold && mo ? Math.round(Math.sin(t * 40)) : 0);
      F(X, cx - 2, my, 6, 8, "#0b0214"), F(X, cx - 1, my + 1, 4, 6, "#ffd24a");
      ofLn(X, 146, 114, cx + 10, my + 7, 8, A.sk, A.S[0]);
      ofMao(X, "pin", cx + 1, my + 2, A);
    }
    // cadeado de segredo, de perto
    const lx = 160,
      ly = 58,
      ab = g.res.length >= 3 ? 0 : 5;
    X.globalAlpha = g.res.length ? 1 : 0.45;
    for (const [w, c] of [[4, "#0b0214"], [2, "#e8e8f8"]]) for (let a = 0; a <= 20; a++) F(X, Math.round(lx - Math.cos((a / 20) * 3.1416) * 10 - w / 2), Math.round(ly - 16 - ab - Math.sin((a / 20) * 3.1416) * 12 - w / 2), w, w + (a == 0 ? 10 : a == 20 ? 10 - ab : 0), c);
    wkBox(X, lx - 20, ly - 15, 41, 40, "#ffd24a");
    F(X, lx - 18, ly - 13, 37, 2, "#fff3b0"), F(X, lx - 18, ly + 21, 37, 2, "#c8801a");
    wkDisc(X, lx, ly + 4, 15, "#0b0214"), wkDisc(X, lx, ly + 4, 14, "#2a1040");
    for (let k = 0; k < 12; k++) F(X, Math.round(lx + Math.sin(k * 0.5236) * 12), Math.round(ly + 4 - Math.cos(k * 0.5236) * 12), 1, 1, "#d8c0ff");
    if (g.res.length && g.res.length < 3) {
      const al = g.al[g.res.length - 1],
        sx = Math.round(lx + Math.sin(al) * 10),
        sy = Math.round(ly + 4 - Math.cos(al) * 10),
        on = Math.abs(((g.a - al + 9.4248) % 6.2832) - 3.1416) < 0.42;
      wkStar(X, sx, sy, on ? 9 : 7, on ? "#7dff9a" : "#ffd24a");
      ofLn(X, lx, ly + 4, lx + Math.sin(g.a) * 11, ly + 4 - Math.cos(g.a) * 11, 1, g.er > 0 ? "#ff5a6b" : "#ffffff");
    }
    wkDisc(X, lx, ly + 4, 3, "#ffd24a");
    X.globalAlpha = 1;
    if (g.fim) for (let k = 0; k < 6; k++) glow(X, cx + Math.cos(t * 2 + k) * 30, 52 + Math.sin(t * 2 + k) * 34, 7, "#fff2b0", 0.4);
  },
};

// 🥂 PETISCOS
const OFPT = [
  { n: "Brigadeiro", c: "#6a3418", d: (X, x, y) => (wkDisc(X, x, y, 7, "#0b0214"), wkDisc(X, x, y, 6, "#6a3418"), [[-3, -2], [1, -4], [3, 0], [-1, 1], [-4, 2], [2, 3]].forEach(([a, b], k) => F(X, x + a, y + b, 2, 1, ["#ffd24a", "#ff9bd0", "#ffffff"][k % 3])), F(X, x - 6, y + 4, 13, 4, "#0b0214"), F(X, x - 5, y + 4, 11, 3, "#ff4fa8")) },
  { n: "Pão de queijo", c: "#f0c060", d: (X, x, y) => (wkDisc(X, x, y, 7, "#0b0214"), wkDisc(X, x, y, 6, "#f0c060"), wkDisc(X, x - 1, y - 2, 3, "#ffe6a0"), F(X, x + 2, y + 2, 2, 1, "#c8882a"), F(X, x - 3, y + 3, 2, 1, "#c8882a"), F(X, x + 3, y - 2, 1, 2, "#c8882a")) },
  { n: "Uva", c: "#8a3cff", d: (X, x, y) => ([[-3, -3], [3, -3], [0, 0], [-4, 2], [4, 2], [0, 5]].forEach(([a, b]) => (wkDisc(X, x + a, y + b, 3, "#0b0214"), wkDisc(X, x + a, y + b, 2, "#8a3cff"), F(X, x + a - 1, y + b - 1, 1, 1, "#e0c8ff"))), F(X, x, y - 8, 1, 4, "#6a3a1a"), F(X, x + 1, y - 7, 4, 2, "#3ddc97")) },
  { n: "Coxinha", c: "#d8822a", d: (X, x, y) => { for (let j = -8; j < 8; j++) { const w = j < 0 ? 1 + (j + 8) * 0.62 : Math.sqrt(Math.max(0, 49 - j * j)) * 0.92; F(X, Math.round(x - w - 1), y + j, Math.round(w * 2 + 3), 1, "#0b0214"); F(X, Math.round(x - w), y + j, Math.round(w * 2 + 1), 1, "#d8822a"); F(X, Math.round(x - w), y + j, 2, 1, "#ffc060"); } } },
];
OFC.petisco = {
  t: "🥂 PETISCOS",
  d: "[←] [→] escolhem, [E] pega. Depois, [E] a cada mordida!",
  n: 3,
  ini(g) {
    g.i = 1;
    g.mx = 104;
    g.bo = 0; // >0: levando à boca
    g.ma = 0; // mastigando
  },
  tick(g, dt) {
    const al = 104 + g.i * 23;
    if (!g.pg) return void (g.mx += (al - g.mx) * Math.min(1, dt * 12));
    if (g.bo < 1) {
      g.bo = Math.min(1, g.bo + dt * 2.6);
      if (g.bo >= 1) g.fb = "Aperte E: nhac!";
      return;
    }
    if (g.ma > 0) {
      g.ma -= dt;
      if ((g.mk = (g.mk || 0) + dt) > 0.15) (g.mk = 0), ofS("type");
      if (g.ma <= 0 && g.res.length >= 3) ofFim(g, 1, ["", "", "", P(["HMMM! Que delícia.", "Só mais um? Não. Tá, só mais um.", "Quem fez isso merece a coroa."])]);
      else if (g.ma <= 0) g.fb = "Mais uma!";
    }
  },
  key(g, k) {
    const d = ofPasso(k, 4);
    if (!g.pg) {
      if (d) (g.i = (g.i + d) % 4), ofS("tick"), (g.fb = OFPT[g.i].n);
      else if (k == "e") (g.pg = 1), ofS("pop"), (g.fb = `${OFPT[g.i].n}! Boa escolha.`);
      return;
    }
    if (k != "e" || g.bo < 1 || g.ma > 0 || g.res.length >= 3) return;
    g.res.push(1);
    g.ma = 0.62;
    g.fb = ["Nhac!", "Hmmm…", "Acabou!"][g.res.length - 1];
    ofS("pop");
    ofPo(g, 52, 62, 9, [OFPT[g.i].c, shd(OFPT[g.i].c, 2), "#ffffff"]);
  },
  draw(X, g) {
    const t = g.t,
      A = g.A,
      mo = s4Mo();
    ofSala(X, "#5a2436", "#64293c", "#8a4a2a", 80);
    // varal de luzinhas
    for (let x = 0; x < OFW; x += 12) {
      const y = 6 + Math.round(Math.sin(x * 0.05) * 4);
      F(X, x, y, 12, 1, "#2a1020"), F(X, x + 5, y + 1, 3, 4, ["#ffd24a", "#ff4fa8", "#4ad8ff"][(x / 12) % 3]);
      mo && Math.floor(t * 2 + x / 12) % 3 == 0 && glow(X, x + 6, y + 3, 7, "#ffe6a0", 0.4);
    }
    // toalha e bandeja de andares
    F(X, 0, 80, OFW, 28, "#0b0214"), F(X, 0, 81, OFW, 27, "#fff0f6");
    for (let x = 0; x < OFW; x += 12) for (let y = 81; y < 108; y += 6) ((x / 12 + (y - 81) / 6) & 1) && F(X, x, y, 12, 6, "#ff9bc8");
    s4PEll(X, 139, 91, 50, 9, "#0b0214"), s4PEll(X, 139, 90, 49, 8, "#e8e8f8"), s4PEll(X, 139, 89, 44, 6, "#c0c0dc");
    // taças
    [[82, 0], [184, 1]].forEach(([x, k]) => (F(X, x, 62, 9, 11, "#0b0214"), F(X, x + 1, 63, 7, 9, "#ffe9a0"), F(X, x + 1, 63, 7, 2, "#ffffff"), F(X, x + 4, 73, 1, 8, "#ffffff"), F(X, x + 1, 81, 7, 1, "#ffffff"), F(X, x + 2 + (Math.floor(t * 4 + k) % 4), 70 - (Math.floor(t * 6) % 5), 1, 1, "#ffffff")));
    // ela: olha a bandeja, fecha o olho e mastiga
    const masc = g.ma > 0 && mo ? Math.round(Math.abs(Math.sin(t * 16)) * 1.4) : 0;
    X.drawImage(g.ma > 0 || g.fim ? A.f[1] : A.f[0], 24, 25 + masc + (mo ? Math.round(Math.sin(t * 1.7) * 0.6) : 0));
    // petiscos na bandeja
    OFPT.forEach((p, k) => {
      const x = 104 + k * 23,
        on = !g.pg && k == g.i;
      if (g.pg && k == g.i) return;
      if (on) glow(X, x, 82, 13, "#ffd24a", 0.5);
      p.d(X, x, 82 - (on ? 2 + Math.round(Math.sin(t * 6)) : 0));
    });
    // a mão: aponta, pega e leva à boca
    const p = OFPT[g.i];
    if (!g.pg) {
      const y = 60 + Math.round(Math.sin(t * 5) * 1.5);
      ofLn(X, 78, 84, g.mx - 10, y + 5, 6, A.sk, A.S[0]);
      ofMao(X, "pal", g.mx - 11, y, A);
    } else {
      const q = ofE(g.bo),
        x = 104 + g.i * 23 + (56 - 104 - g.i * 23) * q,
        y = 80 + (63 - 80) * q - Math.sin(q * 3.14) * 10 + (g.ma > 0 ? 5 : 0);
      ofLn(X, 86, 104, x + 9, y + 10, 7, A.sk, A.S[0]);
      if (g.res.length < 3 && !g.fim) {
        // cada mordida come um pedaço, do lado da boca
        X.save();
        X.beginPath(), X.rect(Math.round(x) - 9 + g.res.length * 6, 0, 40, OFH), X.clip();
        p.d(X, Math.round(x), Math.round(y));
        X.restore();
        if (g.res.length) for (let k = -1; k < 2; k++) F(X, Math.round(x) - 9 + g.res.length * 6, Math.round(y) + k * 4, 2, 2, shd(p.c, 2));
      }
      ofMao(X, "pin", x + 4, y + 3, A);
    }
  },
};

// 📻 SOM
OFC.som = {
  t: "📻 SOM NA CAIXA",
  d: "Segure [E] para subir o volume até a festa pegar.",
  n: 3,
  ini(g) {
    g.v = 0;
    g.bt = 0;
  },
  tick(g, dt) {
    g.v = ofC(g.v + (OF29.hold ? 0.36 : -0.1) * dt, g.res.length / 3, 1);
    if ((g.bt += dt) > 0.42) {
      g.bt = 0;
      g.pu = 1;
      if (g.v > 0.08) ofS("tick"), ofPo(g, 62, 34, 1 + Math.floor(g.v * 3), ["#ffd24a", "#ff4fa8", "#4ad8ff"], { vy: R(-26, -10), vx: R(-20, 20), g: 0, l: 0.9 });
    }
    if (g.pu > 0) g.pu -= dt * 4;
    if (g.v >= (g.res.length + 1) / 3 - 0.001 && g.res.length < 3) g.res.push(1), ofN("hit");
    g.fb = g.v < 0.05 ? "Segure E: o botão gira." : g.v < 0.34 ? "Alguém bateu o pezinho…" : g.v < 0.67 ? "Já tem gente rebolando!" : "AUMENTA! AUMENTA!";
    if (g.res.length >= 3) ofFim(g, 1, ["", "", "", "A FESTA PEGOU!"]);
  },
  draw(X, g) {
    const t = g.t,
      mo = s4Mo(),
      b = Math.max(0, g.pu || 0) * (0.3 + g.v),
      C = ["#ff4fa8", "#4ad8ff", "#ffd24a", "#7dff9a"];
    ofSala(X, "#241046", "#2a1452", "#1a0a34", 88);
    // luzes que acordam com o volume
    for (let k = 0; k < 4; k++) {
      const x = 24 + k * 48,
        w = mo ? Math.sin(t * 1.6 + k * 1.7) * 24 : 0;
      X.globalAlpha = 0.04 + g.v * 0.18;
      for (let y = 0; y < 88; y += 2) F(X, Math.round(x + (w * y) / 88 - 3 - y * 0.13), y, Math.round(6 + y * 0.26), 2, C[k]);
      X.globalAlpha = 1;
    }
    // caixa de som gigante
    const j = mo ? Math.round(b * 2) : 0;
    s4PEll(X, 62, 101, 56, 5, "#0b0214");
    wkBox(X, 10, 38 - j, 104, 62 + j, "#ff5fa8");
    F(X, 13, 41 - j, 98, 2, "#ffc2e0"), F(X, 13, 95, 98, 3, "#a81a68");
    F(X, 32, 30 - j, 60, 8, "#0b0214"), F(X, 34, 32 - j, 56, 4, "#c8c8dc"), F(X, 38, 35 - j, 48, 4, "#241046");
    [34, 90].forEach((x) => {
      const r = 17 + Math.round(b * 2);
      wkDisc(X, x, 74, 20, "#0b0214"), wkDisc(X, x, 74, 19, "#c8c8dc"), wkDisc(X, x, 74, r, "#2a1a48"), wkDisc(X, x, 74, Math.round(r * 0.62), "#4a3478"), wkDisc(X, x, 74, 5 + Math.round(b * 2), "#ffd24a"), F(X, x - 3, 71, 2, 2, "#ffffff");
      if (g.v > 0.3) for (let q = 0; q < 10; q++) F(X, Math.round(x + Math.cos(q * 0.628 + t) * (r + 6 + b * 8)), Math.round(74 + Math.sin(q * 0.628 + t) * (r + 6 + b * 8)), 1, 1, C[q % 4]);
    });
    // visor e medidores
    F(X, 40, 44 - j, 44, 11, "#0b0214");
    for (let k = 0; k < 13; k++) {
      const h = Math.max(1, Math.round((0.15 + g.v * 0.85) * (5 + 4 * Math.sin(t * 9 + k * 1.9)) * (g.v > 0.02 ? 1 : 0.2)));
      F(X, 42 + k * 3, 54 - j - Math.min(9, h), 2, Math.min(9, h), h > 7 ? "#ff5a6b" : h > 4 ? "#ffd24a" : "#7dff9a");
    }
    // o botão do volume e a mão
    const kx = 62,
      ky = 73,
      a = -2.4 + g.v * 4.8;
    wkDisc(X, kx, ky, 8, "#0b0214"), wkDisc(X, kx, ky, 7, "#ffffff"), wkDisc(X, kx, ky, 5, "#d8b8ff");
    ofLn(X, kx, ky, kx + Math.sin(a) * 6, ky - Math.cos(a) * 6, 1, "#7b2cff");
    if (!g.fim) ofLn(X, 72, 116, kx + 9, ky + 12, 8, g.A.sk, g.A.S[0]), ofMao(X, "pin", kx - 1 + Math.round(Math.sin(a) * 2), ky + 2 - Math.round(Math.cos(a) * 1), g.A);
    // ela dança cada vez mais
    const v = g.v,
      passo = Math.floor(t * (1.2 + v * 1.4)) % 4,
      f = g.fim ? 34 : v < 0.12 ? 20 + (Math.floor(t * 3) % 4) : v < 0.45 ? [0, 4, 0, 30][passo] : [32, 31, 33, 42][passo],
      jy = mo ? Math.abs(Math.sin(t * 7.5)) * v * 5 : 0;
    s4PEll(X, 150, 99, 14, 3, "#0b0214");
    X.drawImage(sprC(Q[S.me], 0, f), 134, Math.round(36 - jy));
    // plateia: as colegas chegam na ponta da tela
    const o = S.qs.filter((i) => i != S.me).slice(0, 2);
    o.forEach((i, k) => {
      const e = ofE((v - 0.3 - k * 0.3) / 0.25);
      if (e > 0) X.drawImage(sprC(Q[i], 0, [32, 33][(passo + k) & 1]), Math.round(k ? 192 - e * 34 : -34 + 20 * e - 4), Math.round(44 + k * 2 - Math.abs(Math.sin(t * 7.5 + k)) * 3));
    });
  },
};

// 🕹️ FICHA
OFC.ficha = {
  t: "🕹️ FLIPERAMA",
  d: "Aperte [E] quando a ficha estiver na frente da fenda.",
  n: 1,
  ini(g) {
    g.s = 0;
    g.c = 0;
  },
  cy: (g) => 66 + Math.sin(g.t * 2.6) * 20,
  tick(g, dt) {
    if (g.s == 0) return;
    g.c += dt;
    if (g.s == 2 && g.c > 0.75) (g.s = 0), (g.c = 0), (g.fb = "Quicou! Tenta de novo.");
    if (g.s == 1 && g.c > 0.35 && !g.res.length) g.res.push(1), ofN("win");
    if (g.s == 1 && g.c > 0.8) ofFim(g, 1, ["", "", "", "PRONTA PARA JOGAR!"]);
  },
  key(g, k) {
    if (k != "e" || g.s) return;
    g.y0 = this.cy(g);
    g.c = 0;
    if (Math.abs(g.y0 - 70) < 7) (g.s = 1), ofS("pop"), (g.fb = "Plim!");
    else (g.s = 2), ofS("tick"), (g.fb = "Ops!");
  },
  draw(X, g) {
    const t = g.t,
      on = g.res.length > 0,
      A = g.A;
    ofSala(X, "#06303a", "#083844", "#0a1a2a", 98);
    for (let k = 0; k < 9; k++) F(X, (k * 47 + 13) % OFW, (k * 29 + 7) % 90, 2, 2, ["#2fd4c4", "#ff4fa8", "#ffd24a"][k % 3]);
    // a máquina
    wkBox(X, 52, 2, 94, 104, "#7b2cff");
    F(X, 55, 5, 88, 13, "#0b0214"), F(X, 56, 6, 86, 11, on ? "#ff4fa8" : "#5a1a50");
    for (let k = 0; k < 14; k++) F(X, 58 + k * 6, 7, 3, 2, on && (k + Math.floor(t * 8)) % 3 == 0 ? "#ffffff" : "#ffd24a"), F(X, 58 + k * 6, 14, 3, 2, on && (k + Math.floor(t * 8)) % 3 == 1 ? "#ffffff" : "#ffd24a");
    wkStar(X, 99, 11, 7, on ? "#ffffff" : "#ffd24a");
    F(X, 66, 89, 34, 13, "#0b0214"), F(X, 68, 91, 30, 9, "#4a1aa8"), F(X, 80, 95, 6, 2, "#c8c8dc");
    F(X, 60, 21, 58, 40, "#0b0214"), F(X, 62, 23, 54, 36, on ? "#1a1a6a" : "#101020");
    if (on) {
      // tela acesa: uma corridinha de salto
      const m = Math.floor(t * 20);
      for (let k = 0; k < 14; k++) F(X, 62 + ((k * 13 + 54 - (m % 54)) % 54), 25 + ((k * 7) % 18), 1, 1, "#ffffff");
      F(X, 62, 52, 54, 7, "#ff4fa8");
      for (let k = 0; k < 6; k++) F(X, 62 + ((k * 10 + 60 - (m % 10)) % 54), 53, 4, 1, "#ffd24a");
      const jy = Math.abs(Math.sin(t * 6)) * 9;
      X.drawImage(sprC(Q[S.me], 2, 10 + (Math.floor(t * 14) % 8)), 0, 0, 32, 64, 81, Math.round(23 - jy * 0.6), 16, 32);
      glow(X, 89, 41, 44, "#8a8aff", 0.4);
    } else {
      if (Math.floor(t * 2) % 2) for (let k = 0; k < 3; k++) F(X, 77 + k * 10, 39, 5, 5, "#ffd24a");
      for (let y = 24; y < 59; y += 3) F(X, 62, y, 54, 1, "#1a1a30");
    }
    // painel
    F(X, 56, 66, 66, 16, "#0b0214"), F(X, 57, 67, 64, 14, "#2a1040"), F(X, 57, 67, 64, 2, "#5a2a8a");
    F(X, 68, 64, 2, 10, "#c8c8dc"), wkDisc(X, 69, 63, 4, "#0b0214"), wkDisc(X, 69, 63, 3, "#ff2d55");
    ["#ffd24a", "#3ddc97", "#4a8cff"].forEach((c, k) => (wkDisc(X, 90 + k * 11, 74, 4, "#0b0214"), wkDisc(X, 90 + k * 11, 74 + (on && Math.floor(t * 6) % 3 == k ? 1 : 0), 3, c)));
    // moedeiro com a fenda
    wkBox(X, 125, 54, 18, 32, "#c8c8dc");
    F(X, 132, 60, 4, 20, "#0b0214"), F(X, 133, 61, 2, 18, on ? "#7dff9a" : "#ffd24a88");
    F(X, 127, 82, 14, 2, on ? "#7dff9a" : "#ff2d55");
    // ficha e mão
    const y = g.s ? g.y0 : this.cy(g),
      certo = !g.s && Math.abs(y - 70) < 7,
      ficha = (x, y, r) => (wkDisc(X, x, y, r + 1, "#0b0214"), wkDisc(X, x, y, r, "#ffd24a"), wkDisc(X, x, y, r - 2, "#fff3b0"), wkStar(X, x, y, 5, "#c8801a"));
    if (certo) glow(X, 134, 70, 16, "#7dff9a", 0.6);
    if (g.s == 1 && g.c < 0.35) {
      const q = g.c / 0.35;
      X.save(), X.beginPath(), X.rect(134, 0, 60, OFH), X.clip(), ficha(Math.round(150 - q * 24), Math.round(y + (70 - y) * q), 6), X.restore();
    } else if (g.s == 2) ficha(Math.round(146 + g.c * 34), Math.round(y - Math.sin(ofC(g.c / 0.7, 0, 1) * 3.14) * 22 + g.c * 30), 6);
    if (!on) {
      const hx = 154 + (g.s ? 6 : 0),
        hy = Math.round(g.s ? g.y0 : y);
      if (!g.s) ficha(152, hy, 6);
      ofLn(X, 198, hy + 26, hx + 12, hy + 6, 8, A.sk, A.S[0]);
      ofMao(X, "pin", hx, hy - 3, A);
    }
    X.drawImage(g.fim ? A.f[1] : A.f[0], -4, 46 + (s4Mo() ? Math.round(Math.sin(t * 1.7) * 0.6) : 0));
    F(X, 0, 102, 52, 6, "#0a1a2a");
  },
};

// ---------- ligação com a sala ----------
OFAC.prot = ["prot", null, "capa"];
// cenas que não são ação: f só roda se a cena não foi abandonada no começo
function ofCena(k, f) {
  if (!OF29.dom || typeof T15 == "undefined") return f(0);
  if (OF29.on || OF29.ind || T15.ov || g9Cine()) return;
  const W = WD;
  ofAbre(k, (q) => q != null && (WD === W || !W) && f(q));
}
// depois da cena a queen comemora na sala
const ofPosa = (fr, s) => {
  const m = WD && WD.me;
  if (!m) return;
  m.dir = 0;
  m.pose = fr;
  setTimeout(() => m.pose === fr && (m.pose = 0), s * 1000);
};
const ofFoto = (cb) =>
  ofCena("foto", (q) => {
    if (cb) return cb(q);
    ofPosa(33, 1.4);
    if (WD) WD.flash = 0.2;
    t15Ok(q > 0.6 ? "FOTÃO!" : "CLIQUE!");
  });
const ofPetisco = () => ofCena("petisco", () => (qlSnack(), ofPosa(3, 1.1)));
const ofSom = () => (QL.party > 0 ? wmsg("A festa já está rolando! 🎶") : ofCena("som", () => (qlParty(WD), ofPosa(32, 1.8))));
const ofFicha = () => {
  if (!S.ap) return wmsg("Sem ações restantes");
  const e = S.sn + "|" + S.ep;
  if (OF29.fic === e) return arcade();
  ofCena("ficha", () => ((OF29.fic = e), arcade()));
};
// gesto curto na sala: ela vira para o lugar, estende a mão e só então a tela abre
function ofGesto(k, f) {
  const W = WD,
    me = W && W.me;
  if (!OF29.dom || !me || !S || S.spec) return f();
  if (W.ges) return;
  me.path = [];
  me.dir = 3;
  me.pose = 3;
  W.ges = { k, t: W.t };
  ofS(k == "palco" ? "swoosh" : "hover");
  setTimeout(() => {
    W.ges = null;
    me.pose = 0;
    if (WD === W && GMODE == "dock" && !T15.ov && !g9Cine()) f();
  }, k == "palco" ? 620 : 300);
}
if (OF29.dom) {
  const wu = wupd;
  wupd = window.wupd = function (W, dt) {
    if (!W || !W.ges || !W.ctrl) return wu.apply(this, arguments);
    W.ctrl = false;
    try {
      return wu.apply(this, arguments);
    } finally {
      W.ctrl = true;
    }
  };
  const wc = wkCfg;
  wkCfg = window.wkCfg = function () {
    const c = wc.apply(this, arguments),
      fx = c.fx,
      tp = c.top;
    c.fx = (X, t, W) => {
      fx && fx(X, t, W);
      const G2 = W.ges;
      if (!G2) return;
      const p = ofE((W.t - G2.t) / 0.5);
      if (G2.k == "palco") {
        // a cortina abre e a luz do palco invade a sala
        const w = Math.round(6 + p * 17);
        for (let y = 24; y < 80; y++) F(X, 240 - w, y, w * 2, 1, mixc("#ffb0e0", "#fffbe8", (y - 24) / 56));
        F(X, 240 - w - 2, 24, 2, 56, "#6a0626"), F(X, 240 + w, 24, 2, 56, "#6a0626");
        glow(X, 240, 70, 30 + p * 50, "#fff2c8", 0.5 * p);
      } else {
        const s = W.props.find((q) => q.k == G2.k);
        if (s) glow(X, s.x + s.w / 2, s.y - 4, 30, "#fff2c8", 0.45 * p);
      }
    };
    // no sofá, o soninho sobe em letras
    c.top = (X, t, W) => {
      tp && tp(X, t, W);
      const o = W.me && W.me.of;
      if (!o || o.st != "on" || o.s.k != "sofa" || !s4Mo()) return;
      for (let k = 0; k < 3; k++) {
        const q = ((o.t * 0.45 + k / 3) % 1),
          s = q < 0.4 ? 3 : 5,
          x = Math.round(W.me.x + 9 + q * 12 + Math.sin(q * 7) * 2),
          y = Math.round(W.me.y - 50 - q * 24);
        X.globalAlpha = Math.min(1, (1 - q) * 2);
        for (const [d, c2] of [[1, "#14031c"], [0, "#ffffff"]]) {
          F(X, x + d, y + d, s, 1, c2), F(X, x + d, y + s - 1 + d, s, 1, c2);
          for (let i = 1; i < s - 1; i++) F(X, x + s - 1 - i + d, y + i + d, 1, 1, c2);
        }
        X.globalAlpha = 1;
      }
    };
    return c;
  };
}
