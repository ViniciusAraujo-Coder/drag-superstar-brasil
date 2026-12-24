// 22.0 · OFICINA: as ações da Werk Room deixam de ser "apertou, ganhou"
// =====================================================================
// 1. NA SALA: a queen anda até o banco, senta, trabalha em ritmo de gente (acelera, para, olha a peça) e só
//    levanta depois de terminar o gesto. Um clique em outro lugar fica guardado e vale quando ela estiver de pé.
// 2. DE PERTO: cada ação abre uma cena curta (~10 s), com a própria queen fazendo:
//      costura    segure E = pedal; solte antes do alfinete para ela tirar com a mão
//      maquiagem  a mão balança; E quando o pincel está em cima do ponto
//      ensaio     setas no ritmo; a queen faz o passo e as colegas copiam atrás
//      investigar a lupa anda pela mesa escura; E em cima da pista
//      descanso   segure E para inspirar, solte na faixa verde
// Resultado: g de 0 a 1 em OFQ (core.js), que move o ganho da ação entre 80% e 130%. "Fazer rápido" dá 80%.
// Sem tela (simulações) nada disto entra: a ação vale o de sempre.
// =====================================================================
const OF29 = { on: 0, hold: 0, dom: typeof HTMLElement != "undefined" && typeof document != "undefined" && !!document.getElementById("game") };
const OFW = 192,
  OFH = 108;
const ofC = (v, a, b) => Math.max(a, Math.min(b, v)),
  ofE = (p) => (p = ofC(p, 0, 1)) * p * (3 - 2 * p),
  ofS = (k) => typeof sfx == "function" && sfx(k),
  ofN = (k) => typeof snd == "function" && snd(k);

// ---------- pincéis de pixel ----------
// linha grossa com contorno (braços, cabos)
function ofLn(X, x0, y0, x1, y1, w, c, o) {
  const n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0))),
    r = w / 2;
  for (const [q, k] of o ? [[r + 1, o], [r, c]] : [[r, c]])
    for (let i = 0; i <= n; i++) F(X, Math.round(x0 + ((x1 - x0) * i) / n - q), Math.round(y0 + ((y1 - y0) * i) / n - q), Math.round(q * 2), Math.round(q * 2), k);
}
const OFMAO = {
  // espalmada, dedos para a direita
  pal: ["....ooooo......", "..oosssssoo....", ".osssssssssooo.", "ossssssssslssno", "osssssssssllooo", "ossssssssslssno", "osssssssssllooo", ".ossssssslssno.", "..oosssssoooo..", "....ooooo......"],
  // segurando um cabo, dedos para a esquerda
  pin: ["...ooooo..", ".oosssssoo", "onsllsssso", "oossssssso", "onsllsssso", "oossssssso", ".onslssso.", "..ooooooo."],
};
function ofMao(X, k, x, y, A) {
  const M = OFMAO[k],
    c = { o: A.S[0], s: A.sk, l: A.S[1], n: A.un };
  M.forEach((r, j) => {
    for (let i = 0; i < r.length; i++) if (c[r[i]]) F(X, Math.round(x) + i, Math.round(y) + j, 1, 1, c[r[i]]);
  });
}
// a queen da jogadora: retrato sem fundo, em três expressões, e uma versão de cara limpa
function ofAtriz() {
  const o = Q[S.me].o,
    V = (k) => OP[k][1][(((o[k] | 0) % OP[k][1].length) + OP[k][1].length) % OP[k][1].length],
    sk = V("k"),
    key = Object.keys(OP).map((k) => o[k] | 0).join(".") + "|" + (o.bd | 0) + "|m7|",
    foto = (x, md) => {
      const c = document.createElement("canvas");
      c.width = c.height = 56;
      const X = c.getContext("2d"),
        id = X.createImageData(56, 56);
      id.data.set(pxDraw(Object.assign({}, o, { _sf: 1 }, x), md, key + "0"));
      X.putImageData(id, 0, 0);
      return c;
    };
  return { o, sk, S: [mixc(sk, "#2a0818", 0.62), mixc(sk, "#5a1a30", 0.3)], un: V("lc"), oc: V("oc"), f: [foto({}, 0), foto({}, 1), null, foto({}, 3)], foto, V };
}
const ofPo = (g, x, y, n, c, o) => {
  if (!s4Mo()) n = Math.ceil(n / 3);
  for (let k = 0; k < n; k++) g.pt.push(Object.assign({ x: x + R(-2, 2), y: y + R(-2, 2), vx: R(-14, 14), vy: R(-22, -4), g: 40, l: R(0.3, 0.8), c: Array.isArray(c) ? P(c) : c }, o || {}));
};

// ---------- as cenas ----------
const OFC = {};

// 🧵 COSTURA
OFC.sew = {
  t: "🧵 COSTURA",
  d: "Segure [E] para costurar. Solte antes do alfinete 📍 que ela tira com a mão.",
  n: 3,
  ini(g) {
    g.x = 0; // quanto de tecido já passou pela agulha
    g.v = 0;
    g.ph = 0;
    g.L = 400;
    const j = () => Math.round(R(-12, 12));
    g.pin = [100 + j(), 205 + j(), 308 + j()].map((x) => ({ x, s: 0, t: 0, dx: 0, dy: 0 }));
    g.tr = 0;
    g.mao = 0;
    g.mk = 0;
  },
  tick(g, dt) {
    const nx = g.pin.find((p) => !p.s),
      tira = g.pin.find((p) => p.s == 1);
    if (g.tr > 0) g.tr -= dt;
    // tirando o alfinete: a mão vai, puxa e larga na almofada
    if (tira) {
      g.v = Math.max(0, g.v - dt * 5);
      tira.t += dt;
      if (tira.t > 0.35 && !tira.som) (tira.som = 1), ofS("pop");
      if (tira.t > 0.95) {
        tira.s = 2;
        g.res.push(1);
        ofN("hit");
        g.fb = P(["Limpinho!", "Que mão firme!", "Isso, com calma."]);
      }
      return;
    }
    const ped = OF29.hold && g.tr <= 0;
    g.v = ofC(g.v + (ped ? 1.15 : -2.6) * dt, 0, 1);
    const ant = g.x;
    g.x += g.v * 46 * dt;
    g.ph += (g.v > 0.02 ? 5 + g.v * 26 : 0) * dt;
    // para com a agulha no alto, como numa máquina de verdade
    if (g.v <= 0.02) g.ph += (Math.ceil(g.ph / 6.2832) * 6.2832 - g.ph) * Math.min(1, dt * 8);
    if ((g.mk += g.v * dt * 11) > 1) (g.mk = 0), ofS("type");
    if (g.v > 0.3 && Math.random() < dt * 9) ofPo(g, 118, 86, 1, [g.A.oc, "#ffffff"], { g: 10, vy: R(-10, -2) });
    if (nx) {
      const d = nx.x - g.x; // distância do alfinete até a agulha
      if (d < 22 && d > 3 && g.v < 0.06 && !ped) {
        nx.s = 1;
        g.fb = "Tirando o alfinete…";
      } else if (d <= 2) {
        nx.s = 3;
        nx.t = 0;
        g.res.push(0);
        g.v = 0;
        g.tr = 0.75;
        g.sh = 0.35;
        g.cara = 0.9;
        ofN("miss");
        ofPo(g, 118, 84, 9, ["#ffffff", "#ffd24a"]);
        g.fb = "Ai! A agulha bateu no alfinete.";
      } else if (d < 34 && ped && !nx.av) (nx.av = 1), (g.fb = "Alfinete chegando… solte!");
      else if (g.v < 0.02 && d >= 22 && g.T > 1.5 && ant == g.x) g.fb = "Segure E: é o pedal da máquina.";
    }
    g.pin.forEach((p) => p.s == 3 && (p.t += dt));
    if (g.x >= g.L) ofFim(g, g.res.reduce((a, b) => a + b, 0) / 3, ["Ficou torto, mas é couture.", "Costura firme!", "Boa costura!", "COSTURA IMPECÁVEL!"]);
  },
  draw(X, g) {
    const A = g.A,
      t = g.t,
      NX = 118,
      mo = s4Mo() ? 1 : 0,
      tm = mo * (g.v > 0.15 ? Math.round(Math.sin(g.ph * 2.1)) * (g.v > 0.6 ? 1 : 0) : 0);
    // parede do ateliê: painel furado, carretéis, luminária
    F(X, 0, 0, OFW, OFH, "#12503f");
    for (let y = 4; y < 80; y += 7) for (let x = 4 + ((y / 7) & 1) * 4; x < OFW; x += 8) F(X, x, y, 1, 1, "#0c3a30");
    F(X, 6, 23, 32, 3, "#6a3a1a");
    F(X, 6, 23, 32, 1, "#a8683a");
    ["#ff4fa8", "#ffd24a", "#4a8cff", A.oc].forEach((c, k) => {
      F(X, 8 + k * 7, 12, 6, 11, "#0b0214");
      F(X, 9 + k * 7, 13, 4, 9, c);
      F(X, 9 + k * 7, 13, 1, 9, shd(c, 2));
      F(X, 8 + k * 7, 12, 6, 1, "#f0dcb8");
      F(X, 8 + k * 7, 22, 6, 1, "#f0dcb8");
    });
    ofLn(X, 14, 34, 24, 50, 2, "#c8c8dc", "#0b0214");
    ofLn(X, 24, 34, 14, 50, 2, "#c8c8dc", "#0b0214");
    F(X, 12, 50, 6, 6, "#e0103a"), F(X, 14, 52, 2, 2, "#12503f"), F(X, 21, 50, 6, 6, "#e0103a"), F(X, 23, 52, 2, 2, "#12503f");
    // a queen, olhando a peça; a cabeça acompanha a máquina
    const by = 27 + Math.round(Math.sin(t * 1.7) * 0.6 + (g.v > 0.3 ? 1 : 0)),
      pisca = t % 3.4 > 3.25;
    X.drawImage(g.cara > 0 ? A.f[3] : g.fim || pisca ? A.f[1] : A.f[0], 40, by);
    // mesa
    F(X, 0, 80, OFW, 28, "#0b0214");
    F(X, 0, 81, OFW, 27, "#b98a5a");
    F(X, 0, 81, OFW, 2, "#e8c08a");
    for (let x = 0; x < OFW; x += 31) F(X, x + 9, 92 + ((x * 7) % 11), 14, 1, "#9a6e42");
    // máquina: base, coluna, braço, cabeça
    const M = (x, y, w, h, c) => wkBox(X, x, y + tm, w, h, c);
    F(X, 96, 91, 84, 2, "#7a5230");
    wkBox(X, 98, 81, 80, 9, "#d84a88");
    M(154, 42, 20, 40, "#ff5fa8");
    M(110, 40, 64, 15, "#ff5fa8");
    M(110, 40, 17, 24, "#ff5fa8");
    F(X, 127, 53 + tm, 27, 2, "#d84a88");
    F(X, 132, 45 + tm, 17, 5, "#ffd24a");
    F(X, 134, 47 + tm, 13, 1, "#a8602a");
    F(X, 113, 43 + tm, 4, 7, "#ffc2e0");
    // volante girando
    const vx = 178,
      vy = 50 + tm;
    wkDisc(X, vx, vy, 9, "#0b0214"), wkDisc(X, vx, vy, 8, "#ffd24a"), wkDisc(X, vx, vy, 5, "#c8801a");
    for (let k = 0; k < 3; k++) {
      const a = g.ph * 0.5 + (k * 6.2832) / 3;
      ofLn(X, vx, vy, vx + Math.cos(a) * 6, vy + Math.sin(a) * 6, 1, "#fff2a8");
    }
    // carretel que roda e a linha até a agulha
    F(X, 143, 27 + tm, 2, 13, "#8a8aa0");
    F(X, 138, 27 + tm, 12, 2, "#f0dcb8"), F(X, 138, 37 + tm, 12, 2, "#f0dcb8");
    F(X, 139, 29 + tm, 10, 8, shd(A.oc, -1));
    for (let k = 0; k < 4; k++) F(X, 139 + ((Math.floor(g.ph * 1.2) + k * 3) % 10), 29 + tm, 1, 8, shd(A.oc, 1));
    const up = Math.cos(g.ph), // 1 = agulha no alto
      ny = Math.round(-up * 5),
      lin = "#fff6d8";
    ofLn(X, 139, 32 + tm, 121, 38 + tm, 1, lin);
    ofLn(X, 121, 38 + tm, NX, 47 + tm + Math.round(up * 3), 1, lin);
    // luz da máquina na peça
    glow(X, NX, 80, 24, "#fff2b0", 0.35);
    // tecido: ondula e corre para a direita
    const fx = Math.round(g.x),
      c = A.oc;
    for (let x = 0; x < OFW; x++) {
      const w = Math.round(Math.sin((x - fx) * 0.09) * 1.2 + (x < 60 ? (60 - x) * 0.09 : 0) + (x > 150 ? (x - 150) * 0.16 : 0)),
        top = 85 + w,
        d = (((x - fx) % 23) + 23) % 23;
      F(X, x, top - 1, 1, 21, "#0b0214");
      F(X, x, top, 1, 18, d < 2 ? shd(c, -1) : d == 5 ? shd(c, 1) : c);
      F(X, x, top, 1, 1, shd(c, 2));
      F(X, x, top + 15, 1, 1, "#ffd24a");
      const m = (((x - fx) % 5) + 5) % 5;
      if (x > NX) m < 3 && F(X, x, top + 4, 1, 1, lin);
      else if (m < 2) F(X, x, top + 4, 1, 1, shd(c, -2));
    }
    // alfinetes que ainda estão na peça
    g.pin.forEach((p) => {
      const x = Math.round(NX - (p.x - g.x));
      if (p.s == 3 && p.t < 0.7) {
        const a = p.t * 14;
        ofLn(X, x - p.t * 60, 84 - p.t * 90 + p.t * p.t * 130, x - p.t * 60 + Math.cos(a) * 6, 84 - p.t * 90 + p.t * p.t * 130 + Math.sin(a) * 6, 1, "#ffffff");
      }
      if (p.s > 0 || x < -4) return;
      F(X, x, 82, 1, 10, "#ffffff");
      wkDisc(X, x, 81, 2, "#0b0214");
      F(X, x - 1, 80, 3, 3, "#ff2d55"), F(X, x - 1, 80, 1, 1, "#ffc2d0");
      if (x > 78 && mo && Math.sin(t * 12) > 0) F(X, x, 72, 1, 4, "#ffd24a"), F(X, x, 77, 1, 1, "#ffd24a");
    });
    // calcador e agulha
    F(X, NX - 2, 64 + tm, 5, 6, "#0b0214"), F(X, NX - 1, 64 + tm, 3, 10 + ny, "#c8c8dc");
    F(X, NX + 3, 64, 2, 21, "#6a6a80");
    F(X, NX, 72 + ny + tm, 1, 12, "#ffffff");
    F(X, NX - 5, 86, 12, 2, "#0b0214"), F(X, NX - 4, 86, 10, 1, "#e8e8f4");
    // almofada de alfinetes
    wkDisc(X, 20, 97, 7, "#0b0214"), wkDisc(X, 20, 97, 6, "#e0103a"), F(X, 16, 93, 3, 1, "#ff8aa8"), F(X, 18, 90, 4, 2, "#3ddc97");
    g.pin.forEach((p, k) => p.s == 2 && (F(X, 16 + k * 4, 87 + (k & 1), 1, 6, "#ffffff"), F(X, 15 + k * 4, 86 + (k & 1), 3, 2, "#ff2d55")));
    // braços e mãos: guiam o tecido; a direita larga para tirar o alfinete
    const wob = Math.round(Math.sin(g.ph * 0.35) * 1.4 * Math.min(1, g.v * 2)),
      ti = g.pin.find((p) => p.s == 1),
      e1 = [57 + wob, 90],
      e2 = [87 + wob, 88 - (g.v > 0.3 ? 0 : 1)];
    if (ti) {
      const px = NX - (ti.x - g.x) - 13,
        q = ti.t / 0.95,
        a = q < 0.35 ? ofE(q / 0.35) : 1,
        b = q > 0.45 ? ofE((q - 0.45) / 0.4) : 0;
      e2[0] = e2[0] + (px - e2[0]) * a + (24 - px) * b;
      e2[1] = e2[1] + (77 - e2[1]) * a - Math.sin(b * 3.14) * 12 + b * 6;
      if (q < 0.9) {
        const x = Math.round(q < 0.4 ? px + 13 : e2[0] + 14),
          y = Math.round(q < 0.4 ? 81 : e2[1] + 4);
        F(X, x, y, 1, 9, "#ffffff"), F(X, x - 1, y - 1, 3, 3, "#ff2d55");
      }
    }
    if (g.fim) (e1[1] -= 2), (e2[1] -= 4 + Math.round(Math.abs(Math.sin(t * 9)) * 4));
    ofLn(X, 49, 82, e1[0] + 2, e1[1] + 5, 6, A.sk, A.S[0]);
    ofMao(X, "pal", e1[0], e1[1], A);
    ofLn(X, 84, 80, e2[0] + 2, e2[1] + 5, 6, A.sk, A.S[0]);
    ofMao(X, "pal", e2[0], e2[1], A);
    // quanto falta da peça
    F(X, 46, 3, 100, 5, "#0b0214"), F(X, 47, 4, 98, 3, "#0c3a30"), F(X, 47, 4, Math.round(98 * ofC(g.x / g.L, 0, 1)), 3, "#3ddc97");
    g.pin.forEach((p) => F(X, 47 + Math.round((98 * p.x) / g.L), 3, 1, 5, p.s == 2 ? "#ffffff" : "#ff2d55"));
  },
};

// 💄 MAQUIAGEM
const OFMK = [
  { n: "Blush", c: "#ff9bb8", p: [[17, 30], [38, 30]], q: (x, y) => y > 27 && !(Math.abs(x - 27.5) < 8 && y > 31) },
  { n: "Sombra", c: 0, p: [[21, 23]], q: (x, y) => x < 28 && y <= 27 },
  { n: "Sombra", c: 0, p: [[34, 23]], q: (x, y) => x >= 28 && y <= 27 },
  { n: "Batom", c: 1, p: [[28, 36]], q: (x, y) => Math.abs(x - 27.5) < 8 && y > 31 },
];
OFC.mk = {
  t: "💄 MAQUIAGEM",
  d: "A mão balança: aperte [E] quando o pincel estiver em cima do ponto.",
  n: 4,
  ini(g) {
    const A = g.A;
    A.nua = A.foto({ ms: 0, mi: 0, _ec: mixc(A.sk, "#6a4038", 0.25), _lc: mixc(A.sk, "#a04050", 0.38), bl: 0, et: 0, cw: 0 }, 0);
    g.rt = document.createElement("canvas");
    g.rt.width = g.rt.height = 56;
    const a = A.nua.getContext("2d").getImageData(0, 0, 56, 56).data,
      b = A.f[0].getContext("2d").getImageData(0, 0, 56, 56).data;
    // só o que a make muda, separado por etapa
    g.px = OFMK.map(() => []);
    for (let y = 0; y < 56; y++)
      for (let x = 0; x < 56; x++) {
        const i = (y * 56 + x) * 4;
        if (a[i] == b[i] && a[i + 1] == b[i + 1] && a[i + 2] == b[i + 2]) continue;
        const e = OFMK.findIndex((m) => m.q(x, y));
        if (e >= 0) g.px[e].push([x, y, `rgb(${b[i]},${b[i + 1]},${b[i + 2]})`, Math.random()]);
      }
    g.cor = [OFMK[0].c, typeof contraste28 == "function" ? A.V("lc") : A.V("lc")];
    const VC = ["#ff5fae", "#b04aff", "#ff8a3d", "#ffc83a", "#22d6a6", "#3a9aff", "#8a3cff", "#ff2b6a", "#ff9bd0", "#7a3ac0", "#ffd24a", "#3ddc97"];
    g.cor = [VC[(A.o.ec | 0) % 12], A.V("lc")];
    g.i = 0;
    g.pr = [0, 0, 0, 0];
    g.fa = 0; // >0: pincelando
    g.tt = R(0, 2);
    g.bor = 0;
    this.pinta(g);
  },
  pinta(g) {
    const X = g.rt.getContext("2d");
    X.clearRect(0, 0, 56, 56);
    X.drawImage(g.A.nua, 0, 0);
    g.px.forEach((L, e) => g.pr[e] > 0 && L.forEach(([x, y, c, h]) => h < g.pr[e] && F(X, x, y, 1, 1, c)));
  },
  alvo(g) {
    const m = OFMK[Math.min(3, g.i)],
      a = m.p[m.p.length > 1 && g.fa > 0 && g.fa < 0.55 ? 1 : 0];
    return [68 + a[0], 26 + a[1]];
  },
  ponta(g) {
    const [x, y] = this.alvo(g);
    if (g.fa > 0) return [x + Math.sin(g.t * 22) * 4, y + Math.sin(g.t * 31) * 1.5];
    const v = 1.75 + g.i * 0.22,
      k = Math.min(1, g.ch / 0.5); // chega à região antes de balançar
    return [x + (1 - k) * 40 + Math.sin(g.tt * v) * 19 * k, y + (1 - k) * 30 + Math.sin(g.tt * v * 2 + 1) * 3 * k];
  },
  tick(g, dt) {
    g.ch = (g.ch || 0) + dt;
    if (g.bor > 0) return void (g.bor -= dt);
    if (g.fa > 0) {
      const m = OFMK[g.i],
        [x, y] = this.ponta(g);
      g.fa -= dt;
      g.pr[g.i] = ofC(1.05 - g.fa / 1.1, 0, 1.01);
      this.pinta(g);
      if (Math.random() < dt * 26) ofPo(g, x, y, 1, [m.c ? g.cor[m.c == 1 ? 1 : 0] : g.i ? g.cor[0] : OFMK[0].c, "#ffffff"], { g: 14, vy: R(-9, 0), vx: R(-9, 9) });
      if ((g.mk = (g.mk || 0) + dt) > 0.16) (g.mk = 0), ofS("hover");
      if (g.fa <= 0) {
        g.pr[g.i] = 1.01;
        this.pinta(g);
        g.i++;
        g.ch = 0;
        g.tt = R(0, 3);
        if (g.i > 3) ofFim(g, g.res.reduce((a, b) => a + b, 0) / 4, ["Pintura abstrata. É arte!", "Make de respeito!", "Que rosto!", "MAKE IMPECÁVEL!"]);
      }
      return;
    }
    if (g.ch > 0.4) g.tt += dt;
  },
  key(g, k) {
    if (k != "e" || g.fa > 0 || g.bor > 0 || g.ch < 0.5 || g.i > 3) return;
    const [x, y] = this.ponta(g),
      [ax, ay] = this.alvo(g),
      d = Math.hypot(x - ax, (y - ay) * 0.5),
      q = d < 5 ? 1 : d < 10 ? 0.5 : 0;
    g.res.push(q);
    g.fa = 1.1;
    g.fb = q == 1 ? P(["Na mosca!", "Mão de cirurgiã!", "Esfumou lindo!"]) : q ? "Quase no lugar… dá para esfumar." : "Borrou! Cotonete resolve.";
    ofN(q ? "hit" : "miss");
    if (!q) (g.bor = 0.8), (g.bp = [x, y]), (g.cara = 0.8);
  },
  draw(X, g) {
    const A = g.A,
      t = g.t,
      MX = 58,
      MY = 5;
    F(X, 0, 0, OFW, OFH, "#5a1450");
    for (let x = 0; x < OFW; x += 12) F(X, x, 0, 6, 86, "#661a5a");
    // espelho com lâmpadas
    F(X, MX - 8, MY - 4, 92, 86, "#0b0214"), F(X, MX - 7, MY - 3, 90, 84, "#ffd24a"), F(X, MX - 7, MY + 79, 90, 2, "#c8801a");
    F(X, MX - 1, MY + 3, 78, 78, "#0b0214"), F(X, MX, MY + 4, 76, 76, "#c8a8e0");
    F(X, MX, MY + 4, 76, 26, "#d8bcec");
    for (let k = 0; k < 9; k++) F(X, MX + 48 - k, MY + 4 + k * 3, 9, 3, "#e8d4f6");
    const L = [];
    for (let k = 0; k < 6; k++) L.push([MX - 4, MY + 5 + k * 14], [MX + 79, MY + 5 + k * 14]);
    for (let k = 1; k < 6; k++) L.push([MX - 4 + k * 14, MY]);
    L.forEach(([x, y], k) => {
      wkDisc(X, x, y, 2, "#fff6d0"), F(X, x - 1, y - 1, 1, 1, "#ffffff");
      s4Mo() && k % 3 == Math.floor(t * 2) % 3 && glow(X, x, y, 7, "#ffe6a0", 0.4);
    });
    // reflexo: ela respira e pisca; no fim, sorri
    X.save();
    X.beginPath(), X.rect(MX, MY + 4, 76, 76), X.clip();
    const y0 = 26 + Math.round(Math.sin(t * 1.6) * 0.5);
    X.drawImage(g.cara > 0 && g.i > 0 ? A.f[3] : g.fim ? A.f[1] : g.rt, 68, y0);
    X.restore();
    // bancada
    F(X, 0, 86, OFW, 22, "#0b0214"), F(X, 0, 87, OFW, 21, "#f4d8ec"), F(X, 0, 87, OFW, 2, "#ffffff"), F(X, 0, 94, OFW, 1, "#d8a8cc");
    wkBox(X, 8, 91, 34, 13, "#2a1040");
    ["#ff5fae", "#ffc83a", "#3a9aff", "#22d6a6", g.cor[0], "#b04aff", "#ff8a3d", "#ffffff"].forEach((c, k) => {
      const x = 10 + (k % 4) * 8,
        y = 93 + (k >> 2) * 5;
      F(X, x, y, 6, 4, c), F(X, x, y, 6, 1, shd(c, 2));
      if (k == 4 && (g.i == 1 || g.i == 2)) F(X, x - 1, y - 1, 8, 1, "#ffffff"), F(X, x - 1, y + 4, 8, 1, "#ffffff");
    });
    wkBox(X, 50, 88, 11, 14, "#4a8cff");
    [["#ff4fa8", 0, 11], ["#ffd24a", 3, 14], ["#3ddc97", 6, 9]].forEach(([c, d, h]) => (F(X, 52 + d, 88 - h, 2, h, "#6a3a1a"), F(X, 51 + d, 84 - h, 4, 5, c)));
    [0, 1, 2].forEach((k) => (F(X, 160 + k * 9, 95, 6, 9, "#0b0214"), F(X, 161 + k * 9, 97, 4, 7, "#ffd24a"), F(X, 161 + k * 9, 91 + k, 4, 6 - k, ["#e0103a", g.cor[1], "#8a2a5a"][k])));
    // o ponto certo
    const vivo = !g.fim && g.i < 4;
    if (vivo) {
      const [ax, ay] = this.alvo(g),
        [x, y] = this.ponta(g),
        on = g.fa <= 0 && Math.hypot(x - ax, (y - ay) * 0.5) < 5,
        c = on ? "#7dff9a" : "#ffffff",
        r = 7 + (on ? 0 : Math.round(Math.sin(t * 6)));
      if (g.fa <= 0 && g.bor <= 0) [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => (F(X, ax + a * r - (a > 0 ? 3 : 0), ay + b * r, 4, 1, c), F(X, ax + a * r, ay + b * r - (b > 0 ? 3 : 0), 1, 4, c)));
      if (g.bor > 0) {
        const [bx, bq] = g.bp;
        for (let k = 0; k < 7 * g.bor * 1.2; k++) F(X, Math.round(bx - 4 + k), Math.round(bq + Math.sin(k * 1.4)), 2, 2, g.i ? g.cor[g.i == 3 ? 1 : 0] : OFMK[0].c);
      }
      // mão com o instrumento
      let [px, py] = g.bor > 0 ? [g.bp[0] + Math.sin(t * 24) * 4, g.bp[1]] : [x, y];
      px = Math.round(px), (py = Math.round(py));
      const hx0 = px + 13,
        hy0 = py + 13;
      ofLn(X, 186, 112, hx0 + 6, hy0 + 5, 8, A.sk, A.S[0]);
      if (g.bor > 0) ofLn(X, px, py, hx0 + 3, hy0 + 3, 1, "#ffffff", "#8a70a0"), wkDisc(X, px, py, 2, "#ffffff");
      else if (g.i == 0) ofLn(X, px + 3, py + 3, hx0 + 3, hy0 + 3, 2, "#6a3a1a", "#0b0214"), wkDisc(X, px + 1, py + 1, 4, "#0b0214"), wkDisc(X, px + 1, py + 1, 3, "#ff9bb8"), F(X, px, py, 2, 1, "#ffe0ea");
      else if (g.i < 3) ofLn(X, px + 2, py + 2, hx0 + 3, hy0 + 3, 1, "#ffd24a", "#0b0214"), F(X, px - 1, py - 1, 3, 3, "#0b0214"), F(X, px - 1, py - 1, 2, 2, g.cor[0]);
      else ofLn(X, px + 2, py + 2, hx0 + 3, hy0 + 3, 4, "#ffd24a", "#0b0214"), F(X, px - 1, py - 1, 5, 5, "#0b0214"), F(X, px, py, 3, 3, g.cor[1]);
      ofMao(X, "pin", hx0, hy0, A);
    }
  },
};

// 🎤 ENSAIO
const OFSET = { arrowleft: 0, a: 0, arrowup: 1, w: 1, arrowdown: 2, s: 2, arrowright: 3, d: 3 },
  OFPS = [30, 42, 40, 32]; // quadro do boneco para ← ↑ ↓ →
function ofSeta(X, x, y, d, c, o) {
  const M = ["....#....", "...###...", "..#####..", ".#######.", "#########", "...###...", "...###...", "...###...", "...###..."];
  const at = (i, j) => (d == 1 ? M[j][i] : d == 2 ? M[8 - j][i] : d == 0 ? M[i][j] : M[8 - i][j]);
  for (const p of o ? [1, 0] : [0]) for (let j = 0; j < 9; j++) for (let i = 0; i < 9; i++) if (at(i, j) == "#") F(X, Math.round(x) - 4 + i - p, Math.round(y) - 4 + j - p, 1 + p * 2, 1 + p * 2, p ? o : c);
}
OFC.ens = {
  t: "🎤 ENSAIO",
  d: "Aperte a seta quando ela entrar no círculo. As três primeiras esperam por você.",
  n: 10,
  ini(g) {
    let u = -1;
    g.nt = Array.from({ length: 10 }, (_, i) => {
      let d;
      do d = Math.floor(Math.random() * 4);
      while (d == u);
      u = d;
      return { d, t: 1.5 + i * (i < 3 ? 0.95 : 0.8) + (i >= 3 ? 0.45 : 0), i, q: null };
    });
    g.c = 0;
    g.po = 0;
    g.fr = 20;
    g.eco = [];
    g.cb = 0;
    g.par = S.qs.filter((i) => i != S.me).sort(() => Math.random() - 0.5).slice(0, 2);
    g.bt = 0;
  },
  nota(g, n, q) {
    n.q = q;
    g.res.push(q);
    g.cb = q ? g.cb + 1 : 0;
    g.po = 0.55;
    g.fr = q ? OFPS[n.d] : 45;
    g.lado = q ? [-7, 0, 0, 7][n.d] : 0;
    g.eco.push([g.t + 0.13, g.fr]);
    g.fb = q == 1 ? (g.cb > 3 ? `${g.cb} seguidos! ARRASOU!` : P(["NO TEMPO!", "ISSO!", "QUE GIRO!"])) : q ? "Valeu! Um tiquinho fora do tempo." : "Tropeçou! Segue o baile.";
    ofN(q ? "hit" : "miss");
    if (q == 1) ofPo(g, 96, 78, 9, ["#ffd24a", "#ff4fa8", "#ffffff"]);
    if (!q) g.sh = 0.2;
  },
  tick(g, dt) {
    if (g.po > 0) g.po -= dt;
    const nx = g.nt.find((n) => n.q == null);
    if (!nx) {
      if ((g.ac = (g.ac || 0) + dt) > 0.6) ofFim(g, g.res.reduce((a, b) => a + b, 0) / 10, ["O chão tremeu. De medo.", "Coreografia aprendida!", "Dançou muito!", "ENSAIO DE ESTRELA!"]);
      return;
    }
    if (nx.i < 3 && g.c >= nx.t && (g.esp = (g.esp || 0) + dt) < 6) return void (g.fb = "Agora! Aperte a seta do círculo.");
    g.esp = 0;
    g.c += dt;
    if ((g.bt += dt) > 0.4) (g.bt = 0), (g.lz = 1), ofS("tick");
    if (g.lz > 0) g.lz -= dt * 4;
    if (g.c > nx.t + 0.24) this.nota(g, nx, 0);
  },
  key(g, k) {
    const n = g.nt.find((q) => q.q == null);
    if (!n || (k != "e" && OFSET[k] == null)) return;
    const e = Math.abs(n.t - g.c);
    if (n.t - g.c > 0.42) return void (g.fb = "Espera a seta entrar no círculo…");
    this.nota(g, n, k != "e" && OFSET[k] != n.d ? 0 : e < 0.15 ? 1 : 0.5);
  },
  draw(X, g) {
    const t = g.t,
      cx = 96,
      ch = 86,
      mo = s4Mo();
    // cortina, treliça e feixes de luz
    F(X, 0, 0, OFW, OFH, "#2a0f55");
    for (let x = 0; x < OFW; x += 10) F(X, x, 8, 5, 58, "#35146a"), F(X, x + 5, 8, 1, 58, "#1d0a3e");
    F(X, 0, 3, OFW, 6, "#0b0214"), F(X, 0, 4, OFW, 1, "#8a8ab0"), F(X, 0, 7, OFW, 1, "#6a6a90");
    for (let x = 0; x < OFW; x += 6) F(X, x + 1, 5, 1, 1, "#9a9ac0"), F(X, x + 3, 6, 1, 1, "#9a9ac0");
    F(X, 0, 66, OFW, 26, "#5a2aa8"), F(X, 0, 66, OFW, 1, "#b07aff");
    for (let y = 70; y < 92; y += 5) F(X, 0, y, OFW, 1, "#4a1f92");
    ["#ff4fa8", "#4ad8ff", "#ffd24a"].forEach((c, k) => {
      const x = [30, 96, 162][k],
        w = mo ? Math.sin(t * 1.4 + k * 2) * 26 : 0;
      F(X, x - 4, 8, 9, 6, "#0b0214"), F(X, x - 3, 13, 7, 2, c);
      X.globalAlpha = 0.1 + 0.07 * Math.max(0, g.lz || 0);
      for (let y = 15; y < 88; y++) {
        const q = (y - 15) / 73;
        F(X, Math.round(x + w * q - 4 - q * 14), y, Math.round(8 + q * 28), 1, c);
      }
      X.globalAlpha = 1;
    });
    // colegas ao fundo copiam com um tiquinho de atraso
    while (g.eco.length && g.eco[0][0] < t) (g.ef = g.eco.shift()[1]), (g.et = 0.5);
    if (g.et > 0) g.et -= g.dt;
    const bal = Math.abs(Math.sin(t * 7.85)) * 1.6;
    g.par.forEach((i, k) => {
      const x = k ? 142 : 50,
        f = g.et > 0 ? (g.ef == 45 ? 3 : g.ef) : 20 + (Math.floor(t * 4 + k) % 4);
      F(X, x - 7, 79, 14, 2, "#2a0f55");
      X.drawImage(lvFiltro(sprC(Q[i], 0, f), "brightness(.62) saturate(.8)"), x - 16, Math.round(18 - (f == 42 ? 5 : bal * 0.6)));
    });
    // a queen, com rastro do passo anterior
    const p = ofC(g.po / 0.55, 0, 1),
      f = g.fim ? 34 : g.po > 0 ? g.fr : 20 + (Math.floor(t * 5) % 4),
      jy = g.fim ? Math.abs(Math.sin(t * 8)) * 5 : g.po > 0 && g.fr == 42 ? Math.sin((1 - p) * 3.14) * 10 : g.po > 0 ? 0 : bal,
      dx = g.po > 0 ? Math.round((g.lado || 0) * Math.sin((1 - p) * 3.14)) : 0;
    X.globalAlpha = 0.45;
    F(X, cx - 9 + dx, ch - 1, 18, 3, "#0b0214");
    X.globalAlpha = 1;
    if (mo && g.po > 0.2) (X.globalAlpha = 0.25), X.drawImage(sprC(Q[S.me], 0, f), cx - 16 - dx, Math.round(ch - 63 - jy)), (X.globalAlpha = 1);
    X.drawImage(sprC(Q[S.me], 0, f), cx - 16 + dx, Math.round(ch - 63 - jy));
    // trilho das setas
    F(X, 0, 92, OFW, 16, "#0b0214"), F(X, 0, 93, OFW, 15, "#1d0a3e"), F(X, 0, 100, OFW, 1, "#3a1a78");
    const RX = 34,
      nx = g.nt.find((n) => n.q == null),
      on = nx && Math.abs(nx.t - g.c) < 0.15,
      cr = on ? "#7dff9a" : "#ffd24a";
    wkDisc(X, RX, 100, 8, cr), wkDisc(X, RX, 100, 7, on ? "#0d3a22" : "#2a0f45");
    g.nt.forEach((n) => {
      const x = RX + (n.t - g.c) * 52;
      if (n.q != null && (n.q || x < RX - 26)) return;
      if (x < -8 || x > OFW + 8) return;
      ofSeta(X, x, 100, n.d, n.q === 0 ? "#5a4a78" : ["#ff4fa8", "#ffd24a", "#4ad8ff", "#7dff9a"][n.d], "#0b0214");
    });
  },
};

// 🔍 INVESTIGAR
OFC.inv = {
  t: "🔍 INVESTIGAR",
  d: "Mova a lupa com as setas ou o mouse. Achou algo estranho? [E] em cima.",
  n: 3,
  ini(g) {
    const B = document.createElement("canvas");
    B.width = OFW;
    B.height = OFH;
    const X = B.getContext("2d"),
      A = g.A;
    // mesa de corte vista de cima
    F(X, 0, 0, OFW, OFH, "#14604e");
    for (let x = 6; x < OFW; x += 10) F(X, x, 0, 1, OFH, "#1e7a62");
    for (let y = 4; y < OFH; y += 10) F(X, 0, y, OFW, 1, "#1e7a62");
    const pano = (x, y, w, h, c) => {
      for (let j = 0; j < h; j++) {
        const a = Math.round(Math.sin(j * 0.5) * 1.5);
        F(X, x + a - 1, y + j, w + 2, 1, "#0b0214"), F(X, x + a, y + j, w, 1, j % 7 == 3 ? shd(c, -1) : c), F(X, x + a, y + j, 1, 1, shd(c, 2));
      }
    };
    pano(8, 10, 44, 30, A.oc), pano(126, 58, 54, 38, "#ff4fa8"), pano(64, 66, 34, 28, "#4a8cff");
    ofLn(X, 78, 14, 108, 34, 2, "#c8c8dc", "#0b0214"), ofLn(X, 78, 30, 108, 18, 2, "#c8c8dc", "#0b0214");
    wkDisc(X, 74, 12, 5, "#e0103a"), wkDisc(X, 74, 12, 2, "#14604e"), wkDisc(X, 74, 33, 5, "#e0103a"), wkDisc(X, 74, 33, 2, "#14604e");
    for (let x = 0; x < 70; x++) F(X, 112 + x, 44 + Math.round(Math.sin(x * 0.11) * 4), 1, 6, x % 4 ? "#ffe680" : "#3a2a10");
    wkDisc(X, 150, 20, 11, "#0b0214"), wkDisc(X, 150, 20, 10, "#fdf4ff"), wkDisc(X, 150, 20, 7, "#6a3a1a"), F(X, 146, 16, 4, 1, "#c8906a");
    wkBox(X, 14, 60, 30, 36, "#fff0c8");
    for (let k = 0; k < 6; k++) F(X, 18, 66 + k * 5, 14 + ((k * 7) % 9), 1, "#a8906a");
    [["#ffd24a", 58, 52], ["#ff2bd6", 104, 82], ["#ffffff", 110, 98], ["#3ddc97", 52, 100], ["#ffd24a", 180, 12], ["#ff8a3d", 118, 8]].forEach(([c, x, y]) => (wkDisc(X, x, y, 3, "#0b0214"), wkDisc(X, x, y, 2, c), F(X, x - 1, y, 1, 1, "#0b0214"), F(X, x + 1, y, 1, 1, "#0b0214")));
    g.B = B;
    // pistas: só a lupa mostra. O fio de peruca tem a cor de quem mexeu.
    const cor = S.sus != null && Q[S.sus] ? OP.wc[1][(Q[S.sus].o.wc | 0) % OP.wc[1].length] : P(OP.wc[1]),
      pos = [[30, 26], [92, 24], [152, 74], [82, 80], [148, 46], [30, 80], [172, 28], [112, 64], [56, 50]].sort(() => Math.random() - 0.5).slice(0, 3);
    g.ps = ["fio", "unha", "pe"].map((k, i) => ({ k, x: pos[i][0], y: pos[i][1], a: 0 }));
    g.D = document.createElement("canvas");
    g.D.width = OFW;
    g.D.height = OFH;
    const Y = g.D.getContext("2d");
    Y.drawImage(B, 0, 0);
    g.ps.forEach((p) => {
      const { x, y } = p;
      if (p.k == "fio") for (let i = 0; i < 26; i++) F(Y, Math.round(x - 7 + i * 0.55), Math.round(y + Math.sin(i * 0.36) * 4), 1, 1, i % 3 ? cor : "#ffffff");
      else if (p.k == "unha") F(Y, x - 3, y - 2, 7, 5, "#0b0214"), F(Y, x - 2, y - 1, 5, 3, "#ff2d55"), F(Y, x - 1, y - 1, 2, 1, "#ffc2d0");
      else for (let i = 0; i < 16; i++) F(Y, x + Math.round(Math.cos(i * 2.4) * (1 + i * 0.4)), y + Math.round(Math.sin(i * 2.4) * (1 + i * 0.3)), 1, 1, i % 2 ? "#ffd24a" : "#ffffff");
    });
    g.lx = 96;
    g.ly = 54;
    g.tm = 18;
    g.vx = g.vy = 0;
  },
  tick(g, dt) {
    if (g.pega > 0) {
      if ((g.pega -= dt) <= 0 && g.ps.every((p) => p.a)) ofFim(g, 1, ["", "", "", "NADA ESCAPA DE VOCÊ!"]);
      return;
    }
    g.tm -= dt;
    const h = (a, b) => (g.k[a] || g.k[b] ? 1 : 0),
      dx = h("arrowright", "d") - h("arrowleft", "a"),
      dy = h("arrowdown", "s") - h("arrowup", "w");
    if (dx || dy) g.ms = null;
    // a lupa tem peso: acelera e escorrega um pouco
    if (g.ms) (g.vx = (g.ms[0] - g.lx) * 9), (g.vy = (g.ms[1] - g.ly) * 9);
    else (g.vx += (dx * 78 - g.vx) * Math.min(1, dt * 8)), (g.vy += (dy * 78 - g.vy) * Math.min(1, dt * 8));
    g.lx = ofC(g.lx + g.vx * dt, 10, OFW - 10);
    g.ly = ofC(g.ly + g.vy * dt, 10, OFH - 10);
    const d = Math.min(...g.ps.filter((p) => !p.a).map((p) => Math.hypot(p.x - g.lx, p.y - g.ly)));
    const z = d < 11 ? "Achou! Aperte E." : d < 32 ? "Tá quente…" : d < 58 ? "Morno." : "Frio, frio.";
    if (!(g.er > 0)) g.fb = z;
    else g.er -= dt;
    if (g.tm <= 0) {
      const n = g.ps.filter((p) => p.a).length;
      ofFim(g, n / 3, ["Mesa limpa demais… suspeito.", "Uma pista já é alguma coisa.", "Duas pistas! Está perto.", ""], 1);
    }
  },
  key(g, k) {
    if (k != "e" || g.pega > 0) return;
    const p = g.ps.find((q) => !q.a && Math.hypot(q.x - g.lx, q.y - g.ly) < 12);
    if (p) {
      p.a = 1;
      g.res.push(1);
      g.pega = 0.9;
      g.pp = p;
      g.fb = { fio: "Um fio de peruca! De quem é essa cor?", unha: "Uma unha postiça perdida!", pe: "Um rastro de glitter!" }[p.k];
      ofN("hit");
      ofPo(g, g.lx, g.ly, 12, ["#ffd24a", "#ffffff"]);
    } else {
      g.tm -= 1.5;
      g.er = 0.9;
      g.sh = 0.15;
      g.fb = "Só um botão qualquer. (−1,5 s)";
      ofN("miss");
    }
  },
  draw(X, g) {
    const t = g.t,
      A = g.A,
      r = 19,
      cx = Math.round(g.lx + (g.pega > 0 || !s4Mo() ? 0 : Math.sin(t * 2.3) * 0.8)),
      cy = Math.round(g.ly + (g.pega > 0 || !s4Mo() ? 0 : Math.cos(t * 1.9) * 0.8));
    X.drawImage(g.B, 0, 0);
    X.globalAlpha = g.fim ? 0.25 : 0.66;
    F(X, 0, 0, OFW, OFH, "#0b0220");
    X.globalAlpha = 1;
    // brilho discreto perto da lupa
    g.ps.forEach((p) => {
      if (p.a) return F(X, p.x - 2, p.y, 5, 1, "#7dff9a"), F(X, p.x, p.y - 2, 1, 5, "#7dff9a");
      if (Math.hypot(p.x - cx, p.y - cy) < 46 && Math.sin(t * 5 + p.x) > 0.7) F(X, p.x, p.y, 1, 1, "#ffffff");
    });
    // lente: aumenta duas vezes o que está embaixo
    ofLn(X, cx + 15, cy + 15, cx + 27, cy + 27, 5, "#8a4a1a", "#0b0214");
    ofLn(X, OFW + 8, OFH + 26, cx + 34, cy + 34, 9, A.sk, A.S[0]);
    ofMao(X, "pin", cx + 23, cy + 25, A);
    wkDisc(X, cx, cy, r + 3, "#0b0214"), wkDisc(X, cx, cy, r + 2, "#ffd24a"), wkDisc(X, cx, cy, r, "#0b0214");
    for (let y = -r + 1; y < r; y++) {
      const w = Math.floor(Math.sqrt((r - 1) * (r - 1) - y * y));
      const sx = cx - w / 2,
        sw = w || 0.5;
      X.drawImage(g.D, ofC(sx, 0, OFW - sw), ofC(cy + y / 2, 0, OFH - 0.5), sw, 0.5, cx - w, cy + y, w * 2, 1);
    }
    X.globalAlpha = 0.5;
    for (let k = 0; k < 8; k++) F(X, cx - 13 + k, cy - 5 - k, 2, 1, "#ffffff");
    X.globalAlpha = 1;
    if (g.pega > 0) {
      const q = 1 - g.pega / 0.9,
        s = Math.round(r + 4 + q * 12);
      for (let a = 0; a < 8; a++) F(X, Math.round(cx + Math.cos(a * 0.785) * s), Math.round(cy + Math.sin(a * 0.785) * s), 2, 2, "#7dff9a");
    }
    F(X, 46, 3, 100, 5, "#0b0214"), F(X, 47, 4, Math.round(98 * ofC(g.tm / 18, 0, 1)), 3, g.tm < 5 ? "#ff5a6b" : "#ffd24a");
  },
};

// 🛋️ DESCANSO
const OFGATO = [
  ".o...o...............",
  "ogo.ogo....oooooo....",
  "oggoggo..oollllggoo..",
  "ogggggooollgdggdgggo.",
  "ozzgzzogggggdggdggggo",
  "oggnggogggggggggggggo",
  "olgggloggggggggggggdo",
  ".ooooolloogggggoogddo",
  "....ollloolllloolloo.",
  ".....ooo..oooo..oo...",
];
OFC.sofa = {
  t: "🛋️ DESCANSO",
  d: "Segure [E] para inspirar e solte na faixa verde. Três vezes.",
  n: 3,
  ini(g) {
    g.cb = 0; // coberta
    g.r = 0; // ar no peito
    g.ex = 0;
  },
  tick(g, dt) {
    if (g.ex > 0) {
      g.r = Math.max(0, g.r - dt / 1.5);
      if (Math.random() < dt * 14) ofPo(g, 104, 48, 1, ["#ffffff", "#bfe8ff"], { g: -6, vx: R(8, 22), vy: R(-5, 1), l: R(0.6, 1.1) });
      if ((g.ex -= dt) <= 0) {
        g.r = 0;
        if (g.res.length >= 3) ofFim(g, g.res.reduce((a, b) => a + b, 0) / 3, ["Descansar também cansa.", "Já deu uma aliviada.", "Que paz!", "RENASCEU!"]);
        else g.fb = "De novo: segure E e inspire.";
      }
      return;
    }
    const solta = () => {
      const q = g.r > 0.78 && g.r <= 1.02 ? 1 : g.r > 0.5 ? 0.5 : 0.2;
      g.res.push(q);
      g.ex = 1.5 * Math.max(0.5, g.r);
      g.fb = q == 1 ? P(["Aaaah… que alívio.", "Solta o ar. E os problemas."]) : g.r > 1.02 ? "Calma! Não é para prender tanto." : "Pode encher mais o peito.";
      ofS("swoosh");
      q == 1 && ofN("hit");
    };
    if (OF29.hold) {
      g.r += dt / 2.1;
      if (g.r > 1.18) solta(), (OF29.hold = 0);
    } else if (g.r > 0.12) solta();
    else g.r = 0;
  },
  draw(X, g) {
    const t = g.t,
      mo = s4Mo(),
      q = ofC(g.r, 0, 1);
    F(X, 0, 0, OFW, OFH, "#4a1e3a");
    for (let y = 0; y < 82; y += 12) for (let x = (y / 12) & 1 ? 6 : 0; x < OFW; x += 12) F(X, x + 2, y + 4, 2, 2, "#5a2a48");
    // janela com a noite
    wkBox(X, 12, 10, 44, 36, "#6a3a1a");
    F(X, 15, 13, 38, 30, "#1a1450"), F(X, 15, 31, 38, 12, "#2a1c6a");
    [[17, 28, 7], [26, 32, 6], [34, 25, 8], [44, 30, 7]].forEach(([x, y, w], k) => {
      F(X, x, y, w, 43 - y, "#0e0a30");
      for (let j = y + 2; j < 42; j += 3) for (let i = x + 1; i < x + w - 1; i += 2) if ((i * 7 + j * 3 + k + Math.floor(t * 0.4)) % 5 < 2) F(X, i, j, 1, 1, "#ffd24a");
    });
    wkDisc(X, 45, 19, 3, "#fff6d0"), wkDisc(X, 46, 18, 2, "#1a1450");
    F(X, 33, 13, 2, 30, "#6a3a1a");
    // abajur
    glow(X, 164, 38, 40, "#ffb060", 0.35 + (mo ? Math.sin(t * 2) * 0.03 : 0));
    F(X, 163, 44, 3, 40, "#0b0214"), F(X, 164, 44, 1, 40, "#c8a030");
    for (let k = 0; k < 16; k++) F(X, 157 - (k >> 1), 28 + k, 15 + (k >> 1) * 2, 1, k % 5 == 4 ? "#ff9a4a" : "#ffd89a");
    // chão, tapete e sofá
    F(X, 0, 82, OFW, 26, "#2a1030"), F(X, 0, 82, OFW, 1, "#6a3a5a"), F(X, 34, 93, 122, 11, "#0b0214"), F(X, 35, 94, 120, 9, "#ff4fa8");
    for (let x = 38; x < 152; x += 6) F(X, x, 98, 3, 1, "#ffd24a");
    wkBox(X, 52, 42, 88, 34, "#e0762a"), F(X, 95, 44, 1, 30, "#a84a14");
    [62, 76, 114, 128].forEach((x) => (F(X, x, 54, 2, 2, "#a84a14"), F(X, x, 53, 1, 1, "#ffc28a")));
    // a queen: o corpo sobe e desce com o ar
    const f = g.fim ? 6 : 5,
      up = Math.round(q * 3);
    X.drawImage(sprC(Q[S.me], 0, f), 0, 0, 32, 52, 80, 28 - up, 32, 52 + up);
    X.drawImage(sprC(Q[S.me], 0, f), 0, 52, 32, 12, 80, 80, 32, 12);
    // a cada respiro bom a coberta sobe um pouco mais
    g.cb += (g.res.length + (g.fim ? 0.6 : 0) - g.cb) * Math.min(1, g.dt * 3);
    if (g.cb > 0.05) {
      const top = Math.round(92 - g.cb * 7.5 - up * 0.5);
      for (let x = 78; x < 115; x++) {
        const y = top + Math.round(Math.sin(x * 0.45) * 1.1),
          c = x % 9 < 4 ? "#4ab8ff" : "#7ad0ff";
        F(X, x, y - 1, 1, 1, "#0b0214"), F(X, x, y, 1, 91 - y, x == 78 || x == 114 ? "#0b0214" : c), F(X, x, y, 1, 2, "#ffffff");
      }
      F(X, 78, 91, 37, 1, "#0b0214");
    }
    wkBox(X, 46, 58, 12, 30, "#ff8a3d"), wkBox(X, 134, 58, 12, 30, "#ff8a3d");
    F(X, 58, 82, 23, 7, "#0b0214"), F(X, 58, 82, 23, 5, "#c85a1a"), F(X, 111, 82, 23, 7, "#0b0214"), F(X, 111, 82, 23, 5, "#c85a1a");
    // gato que dorme no encosto e respira junto
    // no fim ele pula para o colo dela
    const pu = g.fim ? ofE((1.5 - g.fim) / 0.55) : 0,
      gx = 113 - Math.round(pu * 26),
      dy = Math.round(pu * 29 - Math.sin(pu * 3.14) * 14),
      gy = 32 + dy - Math.round(q * 1.2);
    OFGATO.forEach((r, j) => {
      const y = j < 5 ? gy + j : 32 + dy + j;
      for (let i = 0; i < r.length; i++) {
        const c = { o: "#0b0214", g: "#8a8098", l: "#c8c0d4", d: "#5a5070", n: "#ff9bb8", z: "#2a1a38" }[r[i]];
        c && F(X, gx + i, y, 1, 1, c);
      }
    });
    const cau = mo ? Math.round(Math.sin(t * 1.3) * 2) : 0;
    ofLn(X, gx + 20, 41 + dy, gx + 22, 47 + dy, 2, "#8a8098", "#0b0214"), ofLn(X, gx + 22, 47 + dy, gx + 21 + cau, 52 + dy, 2, "#5a5070", "#0b0214");
    // ronrom: um coraçãozinho sobe do gato quando ela solta o ar
    if (g.ex > 0 && g.res[g.res.length - 1] == 1) {
      const hy = 28 - Math.round((1.5 - g.ex) * 9);
      [".#.#.", "#####", "#####", ".###.", "..#.."].forEach((r, j) => [...r].forEach((c, i) => c == "#" && F(X, 118 + i, hy + j, 1, 1, "#ff6fb4")));
    }
    // chá com vapor
    F(X, 20, 72, 24, 3, "#0b0214"), F(X, 21, 72, 22, 2, "#a8683a"), F(X, 31, 75, 3, 24, "#6a3a1a");
    F(X, 26, 64, 11, 8, "#0b0214"), F(X, 27, 65, 9, 6, "#ffffff"), F(X, 27, 65, 9, 1, "#8a4a1a"), F(X, 37, 66, 2, 3, "#ffffff");
    for (let k = 0; k < 3; k++) for (let y = 0; y < 9; y++) (X.globalAlpha = (1 - y / 9) * 0.5), F(X, Math.round(28 + k * 3 + Math.sin(t * 2 + y * 0.6 + k) * 1.4), 62 - y, 1, 1, "#ffffff");
    X.globalAlpha = 1;
    // a luz do abajur vai baixando, e o soninho sobe
    X.globalAlpha = Math.min(0.3, g.cb * 0.09);
    F(X, 0, 0, OFW, OFH, "#0a0630");
    X.globalAlpha = 1;
    if (g.res.length > 1 || g.fim)
      for (let k = 0; k < 3; k++) {
        const z = (t * 0.4 + k / 3) % 1,
          s = 3 + Math.round(z * 3),
          x = Math.round(108 + z * 14 + Math.sin(z * 7) * 2),
          y = Math.round(30 - z * 24);
        X.globalAlpha = Math.min(1, (1 - z) * 2);
        F(X, x, y, s, 1, "#ffffff"), F(X, x, y + s - 1, s, 1, "#ffffff");
        for (let i = 1; i < s - 1; i++) F(X, x + s - 1 - i, y + i, 1, 1, "#ffffff");
        X.globalAlpha = 1;
      }
    // medidor de ar
    F(X, 176, 14, 9, 74, "#0b0214"), F(X, 177, 15, 7, 72, "#2a1030"), F(X, 177, 27, 7, 13, g.r > 0.78 ? "#7dff9a" : "#2f8a5a");
    const h = Math.round(60 * ofC(g.r, 0, 1.18));
    F(X, 178, 87 - h, 5, h, g.ex > 0 ? "#bfe8ff" : g.r > 1.02 ? "#ff9f43" : "#ffffff");
  },
};

// ---------- palco comum das cenas ----------
function ofFim(g, q, tx, tempo) {
  if (g.fim) return;
  g.q = ofC(q, 0, 1);
  g.fim = 1.5;
  const k = g.q >= 0.95 ? 3 : g.q >= 0.6 ? 2 : g.q >= 0.3 ? 1 : 0;
  g.fb = (tempo ? "Tempo! " : "") + tx[k];
  g.el.classList.add("fim", "n" + k);
  ofN(k ? "win" : "tick");
  if (k > 1) for (let i = 0; i < 40; i++) ofPo(g, R(20, 170), R(0, 30), 1, ["#ffd24a", "#ff4fa8", "#7dff9a", "#4ad8ff", "#ffffff"], { l: R(0.8, 1.5), vy: R(0, 20) });
}
function ofAbre(k, cb) {
  if (T15.ov) return 0;
  const C = OFC[k],
    el = t15Ov(
      "of29",
      `<div class=of29-c role=dialog aria-label="${C.t.slice(3).toLowerCase()}"><header><b class=of29-tt>${C.t}</b><p>${t15Kbd(C.d)}</p></header><canvas class=of29-cv width=${OFW} height=${OFH}></canvas><footer><span class=of29-pg aria-hidden=true>${"<i></i>".repeat(C.n)}</span><span class=of29-fb role=status></span><button type=button class="btn ghost sm of29-r">⏩ Fazer rápido</button></footer></div>`,
    ),
    cv = el.querySelector("canvas"),
    X = cv.getContext("2d"),
    fb = el.querySelector(".of29-fb"),
    pg = [...el.querySelectorAll(".of29-pg i")],
    g = { el, t: 0, T: 0, dt: 0, res: [], pt: [], k: {}, fb: "", A: ofAtriz(), sh: 0, cara: 0, fim: 0 };
  X.imageSmoothingEnabled = false;
  OF29.on = k;
  OF29.hold = 0;
  C.ini(g);
  const fecha = (q) => {
    if (g.x9) return;
    g.x9 = 1;
    removeEventListener("keyup", ku, true);
    removeEventListener("pointerup", pu);
    removeEventListener("blur", pu);
    OF29.hold = 0;
    OF29.on = 0;
    t15OvFim(el, () => cb(q));
  };
  const ku = (e) => {
      const q = (e.key || "").toLowerCase();
      delete g.k[q];
      if (q == "e" || q == " " || q == "enter") OF29.hold = 0;
    },
    pu = () => {
      OF29.hold = 0;
    };
  addEventListener("keyup", ku, true);
  addEventListener("pointerup", pu);
  addEventListener("blur", pu);
  const pos = (e) => {
    const r = cv.getBoundingClientRect();
    return [((e.clientX - r.left) / r.width) * OFW, ((e.clientY - r.top) / r.height) * OFH];
  };
  cv.onpointerdown = (e) => {
    e.preventDefault();
    if (g.fim) return;
    g.ms = pos(e);
    OF29.hold = 1;
    C.key && C.key(g, "e");
  };
  cv.onpointermove = (e) => (g.ms = pos(e));
  el.querySelector(".of29-r").onclick = (e) => {
    e.currentTarget.blur();
    g.fim ? fecha(g.q) : fecha(0);
  };
  T15.ovKey = (q, ev) => {
    const ok = q == "e" || q == " " || q == "enter";
    if (q == "escape") return g.fim ? fecha(g.q) : g.res.length ? fecha(0) : fecha(null); // Esc antes de começar não gasta a ação
    g.k[q] = 1;
    if (ev && ev.repeat) return;
    if (g.fim) return void (ok && g.fim < 1 && fecha(g.q));
    if (ok) OF29.hold = 1;
    C.key && C.key(g, ok ? "e" : q);
  };
  let sc = 0,
    fbA = null,
    nA = -1;
  T15.ovTick = (dt) => {
    if (g9Cine()) return void (OF29.hold = 0); // uma vinheta entrou por cima: a cena espera
    // a sala espera: nada de rival ou barraco por trás da cena
    if (WD) (WD.rv = Math.max(WD.rv || 0, 5)), WD.drGo || (WD.dt0 = 0);
    const s = Math.max(1, Math.floor(Math.min((el.clientWidth - 40) / OFW, (el.clientHeight - 132) / OFH)));
    if (s != sc) (sc = s), (cv.style.width = OFW * s + "px"), (cv.style.height = OFH * s + "px");
    g.t += dt;
    g.dt = dt;
    if (g.cara > 0) g.cara -= dt;
    if (g.sh > 0) g.sh -= dt;
    if (g.fim) {
      if ((g.fim -= dt) <= 0) return fecha(g.q);
    } else if ((g.T += dt) > 0.35) C.tick(g, dt);
    for (let i = g.pt.length - 1; i >= 0; i--) {
      const p = g.pt[i];
      (p.x += p.vx * dt), (p.y += p.vy * dt), (p.vy += p.g * dt);
      if ((p.l -= dt) <= 0) g.pt.splice(i, 1);
    }
    X.setTransform(1, 0, 0, 1, g.sh > 0 && s4Mo() ? Math.round(Math.sin(g.t * 70) * 2) : 0, 0);
    C.draw(X, g);
    g.pt.forEach((p) => F(X, Math.round(p.x), Math.round(p.y), 1, 1, p.c));
    if (g.fb !== fbA) fb.textContent = fbA = g.fb;
    if (g.res.length != nA) {
      nA = g.res.length;
      pg.forEach((e, i) => (e.className = i >= nA ? "" : g.res[i] >= 0.95 ? "ok" : g.res[i] > 0 ? "meh" : "no"));
    }
  };
  ofS("open");
  return 1;
}

// ---------- a ação completa: sentar → cena → resultado → continuar trabalhando ----------
const OFAC = { mk: ["gl", "mk"], sew: ["gl", "sew"], sofa: ["rest", "sofa"], ens: ["ens", null], inv: ["inv", null] };
function ofUsa(k) {
  const [ac, seat, cena = k] = OFAC[k];
  if (!S.ap || !OF29.dom || typeof T15 == "undefined") {
    const a = S.ap;
    wst(ac);
    if (a && seat) meSit(seat);
    return;
  }
  if (OF29.on || OF29.ind || T15.ov || g9Cine()) return;
  const W = WD,
    vai = () => {
      OF29.ind = 0;
      if (WD !== W || g9Cine() || GMODE != "dock" || T15.ov) return;
      ofAbre(cena, (q) => {
        if (q == null) return;
        const v0 = [S.glam, S.prep, S.en];
        OFQ = q;
        try {
          slf(ac);
        } finally {
          OFQ = null;
        }
        if (GMODE != "dock" || !WD || !WD.me || WD.cfg.kind != "werk") return;
        if (seat) meSit(seat, 1);
        const d = ac == "gl" ? S.glam - v0[0] : ac == "ens" ? S.prep - v0[1] : ac == "rest" ? S.en - v0[2] : 0,
          nm = { gl: "GLAM", ens: "ENSAIO", rest: "ENERGIA" }[ac];
        if (ac == "prot") t15Ok("LOOK PROTEGIDO"), ofPosa(4, 1.3);
        if (nm) t15Ok(d > 0 ? `${nm} +${d}` : `${nm} NO MÁXIMO`);
      });
    };
  if (seat && meSit(seat)) {
    OF29.ind = 1;
    WD.me.of.cb = vai;
  } else vai();
}

// ---------- na sala: sentar e levantar com tempo ----------
if (OF29.dom) {
  // rajadas de trabalho: acelera, para, confere (cada queen no seu ritmo)
  const rit = (t, s) => {
    const c = (t + s * 1.7) % 4.6;
    return c < 1.7 ? 1 : c < 2.1 ? 0 : c < 3.5 ? 1 : 0;
  };
  const trab = (e, s, t) => {
    const n = typeof e.id == "number" ? e.id : 0;
    if (s.k == "sew") {
      const on = rit(t, n);
      e.jy = on && s4Mo() ? (Math.sin(t * 22) > 0.3 ? 1 : 0) : 0; // debruçada, tremendo com a máquina
      e.sfr = !on && (t + n * 1.7) % 4.6 > 3.6 ? 6 : 5; // na pausa, puxa a linha
      return on;
    }
    if (s.k == "mk") e.sfr = rit(t, n) ? 6 : 5;
    else (e.sfr = 5), (e.jy = s4Mo() && Math.sin(t * 1.5 + n) > 0.5 ? 1 : 0);
    return 0;
  };
  const solta = (me) => {
    if (me.of && me.of.s) me.of.s.occ = null;
    me.of = null;
    me.sit = null;
    me.sfr = 0;
    me.jy = 0;
  };
  // agora = 1: já aparece sentada (a sala é remontada depois da ação)
  meSit = window.meSit = function (k, agora) {
    const W = WD;
    if (!W || !W.me) return 0;
    if (!W.seats) W.seats = WSEATS();
    const me = W.me;
    let b = null,
      bd = 90;
    W.seats.forEach((s) => {
      if (s.k != k || (s.occ != null && s.occ !== me.id)) return;
      const d = Math.hypot(s.x - me.x, s.y - me.y);
      if (d < bd) (bd = d), (b = s);
    });
    if (!b) return 0;
    const ja = me.of && me.of.s === b && me.of.st == "on";
    if (me.of && me.of.s !== b) solta(me);
    b.occ = me.id;
    me.path = [];
    W.goal = null;
    me.of = { st: agora || ja ? "on" : "vai", s: b, t: 0, x0: me.x, y0: me.y, d: Math.max(0.12, bd / 85), min: agora ? 1.1 : 0.5 };
    if (agora || ja) (me.x = b.x), (me.y = b.y), (me.dir = b.dir), (me.sit = b), (me.sfr = 5);
    return 1;
  };
  const anda = () => KEY.arrowright || KEY.d || KEY.arrowleft || KEY.a || KEY.arrowup || KEY.w || KEY.arrowdown || KEY.s;
  const corpo = (W, me, dt) => {
    const o = me.of,
      s = o.s;
    o.t += dt;
    me.mov = 0;
    if (o.st == "vai") {
      // caminha até o banco e só então senta
      const p = Math.min(1, o.t / o.d),
        dx = s.x - o.x0,
        dy = s.y - o.y0;
      me.x = o.x0 + dx * p;
      me.y = o.y0 + dy * p;
      me.mov = p < 1 ? 1 : 0;
      if (p < 1) me.dir = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 1 : 2) : dy < 0 ? 3 : 0;
      else (o.st = "senta"), (o.t = 0), (me.dir = s.dir), ofS("hover");
      return;
    }
    if (o.st == "senta") {
      const p = o.t / 0.32;
      me.dir = s.dir;
      me.sfr = p < 0.4 ? 40 : 5; // dobra o joelho, encaixa no banco
      me.jy = p < 0.4 ? 0 : p < 0.7 ? 3 : 1;
      if (p >= 1) {
        me.jy = 0;
        o.st = "on";
        o.t = 0;
        me.sit = s;
        const f = o.cb;
        o.cb = null;
        f && f();
      }
      return;
    }
    if (o.st == "on") {
      const on = trab(me, s, o.t);
      if (s.k == "mk" && Math.random() < dt * 3) W.parts.push({ x: s.x + R(-6, 6), y: R(24, 48), vx: R(-3, 3), vy: R(-6, -2), l: R(0.5, 1), c: P(["#ffffff", "#ffd24a", "#ff9bd0"]), k: 1 });
      if (on && Math.random() < dt * 4) W.parts.push({ x: s.x + R(-8, 8), y: s.y - 40, vx: R(-10, 10), vy: R(-14, -4), g: 30, l: R(0.4, 0.8), c: P(["#ffd24a", "#ff2bd6", "#ffffff", "#3ddc97"]) });
      if (s.k == "sofa" && Math.random() < dt * 0.6) W.parts.push({ x: s.x + 8, y: s.y - 40, vx: 2, vy: -6, l: 1.2, c: "#e8e0f0" });
      // quer sair: espera o gesto em curso terminar
      if ((anda() || me.path.length) && o.t >= o.min && !OF29.on) {
        o.st = "fecha";
        o.t = 0;
      }
      return;
    }
    if (o.st == "fecha") {
      // último gesto: corta a linha, guarda o pincel, espreguiça
      me.sfr = 6;
      me.jy = 0;
      if (!o.fx) {
        o.fx = 1;
        ofS(s.k == "sew" ? "type" : "hover");
        for (let k = 0; k < 6; k++) W.parts.push({ x: s.x + R(4, 12), y: s.y - 34, vx: R(-6, 12), vy: R(-14, -4), g: 40, l: R(0.3, 0.6), c: s.k == "sew" ? "#ffffff" : "#ffd24a" });
      }
      if (o.t > 0.38) {
        const t = nearFree(W, ...tOf(W, s.x, s.y + (s.dir == 3 ? 2 : -4)), me);
        o.st = "sobe";
        o.t = 0;
        o.x0 = s.x;
        o.y0 = s.y;
        o.to = t ? [t[0] * 16 + 8, t[1] * 16 + 11] : [s.x, s.y];
        me.sit = null;
        ofS("hover");
      }
      return;
    }
    // sobe: levanta e dá o passo para fora do banco
    const p = o.t / 0.42,
      q = ofE((p - 0.3) / 0.7);
    me.sfr = p < 0.3 ? 40 : 0;
    me.jy = p < 0.3 ? 4 * (1 - p / 0.3) : 0;
    me.x = o.x0 + (o.to[0] - o.x0) * q;
    me.y = o.y0 + (o.to[1] - o.y0) * q;
    if (p >= 0.3 && p < 1) me.mov = 1;
    if (p >= 1) {
      const f = me.path[me.path.length - 1];
      solta(me);
      if (f) {
        // o clique guardado vale agora, a partir de onde ela está
        const c = bfs(W, ...tOf(W, me.x, me.y), ...tOf(W, f[0], f[1]));
        me.path = c || [];
      }
    }
  };
  const wu = wupd;
  wupd = window.wupd = function (W, dt) {
    const me = W && W.me;
    if (!me || !me.of || !W.ctrl || G.paused) return wu.apply(this, arguments);
    W.ctrl = false; // ocupada: teclas e cliques ficam guardados até ela levantar
    try {
      return wu.apply(this, arguments);
    } finally {
      W.ctrl = true;
    }
  };
  // E durante a transição não faz nada; sentada, repete a ação da estação
  const us = wuse;
  wuse = window.wuse = function () {
    const me = WD && WD.me;
    if (me && me.of && me.of.st != "on") return;
    return us.apply(this, arguments);
  };
  const wl = werkLife;
  werkLife = window.werkLife = function (W, dt) {
    const me = W.me;
    W.me = null;
    try {
      wl(W, dt);
    } finally {
      W.me = me;
    }
    if (me && me.of) corpo(W, me, dt);
    W.ents.forEach((e) => {
      if (e === me) return;
      if (e.sit) {
        trab(e, e.sit, e.ph || 0);
        e.jyS = 1;
      } else if (e.jyS) (e.jyS = 0), (e.jy = 0);
    });
  };
  // a máquina da sala também trabalha: volante, carretel e a peça que vai saindo
  const wc = wkCfg;
  wkCfg = window.wkCfg = function () {
    const c = wc.apply(this, arguments),
      tp = c.top;
    c.top = (X, t, W) => {
      tp && tp(X, t, W);
      const s = W.seats && W.seats.find((q) => q.k == "sew" && q.x == 136),
        e = s && s.occ != null && W.ents.find((q) => q.id === s.occ && q.sit === s);
      if (!e) return void (W.pano = 0);
      const on = rit(e === W.me ? e.of.t : e.ph || 0, typeof e.id == "number" ? e.id : 0),
        c2 = OP.oc[1][(e.q.o.oc | 0) % OP.oc[1].length];
      W.giro = (W.giro || 0) + (on && s4Mo() ? 0.45 : 0);
      W.pano = Math.min(14, (W.pano || 0) + (on ? 0.02 : 0));
      const h = Math.round(W.pano);
      if (h > 0) for (let x = 0; x < 9; x++) F(X, 151 + x, 139, 1, h + (Math.sin(x * 1.3 + t * 2) > 0.3 ? 1 : 0), x == 0 || x == 8 ? "#14031c" : x % 3 ? c2 : shd(c2, 1));
      wkDisc(X, 158, 120, 3, "#14031c"), wkDisc(X, 158, 120, 2, "#ffd24a");
      F(X, 158 + Math.round(Math.cos(W.giro) * 2), 120 + Math.round(Math.sin(W.giro) * 2), 1, 1, "#8a4a1a");
      if (on) F(X, 140 + (Math.floor(W.giro * 2) % 3), 109, 1, 4, "#d8ffe8");
    };
    return c;
  };
}
