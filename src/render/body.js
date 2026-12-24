// ================= SPRITE 4.0 · corpo, figurino e animação =================
// A cabeça (rosto, cabelo em mechas, acessórios) continua vindo de spr3() em modo
// "só cabeça" (avatar.js). Este módulo desenha o corpo inteiro sobre um esqueleto
// simples — quadril, joelho, tornozelo, ombro, cotovelo, mão — e anima por frames.
//
// Sprite: 32 × 64 px, pés no chão na linha 63.
// Frames (o número vai no cache, então cada combinação é desenhada uma vez só):
//   0        parada de referência (retratos, espelho)
//   1, 2     compatibilidade com a caminhada antiga (viram fases 11 e 15)
//   3        aceno (braço erguido)          4  mão na cintura
//   5, 6     sentada (6 = sentada acenando)
//   10–17    caminhada em 8 fases            20–23  respiração parada
//
// Visões: 0 frente, 1 perfil olhando para a esquerda (a direita é o espelho), 3 costas.
// Luz: de cima e da esquerda da tela. Região (REG) de cada pixel decide o contorno:
//   1 cabelo de trás · 8 pele do lado distante · 9 tecido distante · 3 pele · 2 tecido
//   4 rosto · 5/6 cabelo da frente · 7 acessórios

const SPW4 = 32,
  SPH4 = 64,
  GND4 = 63, // linha do chão (sola)
  HIP4 = 43, // articulação do quadril em repouso
  LT4 = 8.3, // coxa
  LS4 = 7.9; // canela (quadril 43 + 16,2 = tornozelo 59)

// ---------- jeitos de andar (personalidade) ----------
// stride: amplitude da passada · step: px percorridos por fase (cadência) · knee: flexão extra no apoio
// sway: balanço do quadril (frente) · arm: amplitude dos braços · elbow: cotovelo dobrado (graus)
// cross: pés cruzando na linha (andar de passarela) · lean: tronco (+ para a frente) · hipPose: mão na cintura parada
const GAITS4 = {
  passarela: { n: "Passarela", stride: 1.0, step: 3.3, knee: 0, sway: 1.6, arm: 0.55, elbow: 12, cross: 1, lean: 0, hipPose: 0, shift: 1 },
  imponente: { n: "Imponente", stride: 1.15, step: 4.1, knee: -2, sway: 0.7, arm: 0.35, elbow: 6, cross: 0, lean: -1, hipPose: 0, shift: 0 },
  dancante: { n: "Dançante", stride: 0.95, step: 2.9, knee: 12, sway: 1.2, arm: 1.0, elbow: 32, cross: 0, lean: 1, hipPose: 0, shift: 0 },
  dramatica: { n: "Dramática", stride: 1.1, step: 3.6, knee: 4, sway: 1.4, arm: 1.25, elbow: 18, cross: 0.5, lean: 0, hipPose: 1, shift: 1 },
  divertida: { n: "Divertida", stride: 0.8, step: 2.6, knee: 8, sway: 2.2, arm: 0.8, elbow: 40, cross: 0, lean: 0, hipPose: 1, shift: 1 },
  neutra: { n: "Neutra", stride: 0.9, step: 3.4, knee: 2, sway: 0.5, arm: 0.7, elbow: 10, cross: 0, lean: 0, hipPose: 0, shift: 0 },
};
// o atributo mais alto define o jeito de andar
const GAIT_ATTR4 = { pas: "passarela", cos: "imponente", dan: "dancante", atu: "dramatica", hum: "divertida" };
function gaitOf(q, o) {
  if ((o && o.civ) || !q || !q.s) return "neutra";
  let best = "pas",
    bv = -1;
  for (const k in GAIT_ATTR4)
    if ((q.s[k] | 0) > bv) {
      bv = q.s[k] | 0;
      best = k;
    }
  return GAIT_ATTR4[best];
}

// ---------- ciclo de caminhada (vista de perfil, uma perna) ----------
// [quadril em graus (+ = à frente), flexão do joelho, pé: 0 apoiado · 1 calcanhar erguido · 2 no ar]
// a outra perna está 4 fases adiantada
const WALK4 = [
  [24, 4, 0], // contato: calcanhar toca o chão à frente
  [14, 14, 0], // carga: joelho absorve o peso
  [2, 6, 0], // apoio médio: corpo no ponto mais alto
  [-12, 6, 0], // apoio final
  [-22, 20, 1], // impulso: só a ponta do pé no chão
  [-6, 48, 2], // balanço inicial: joelho dobra
  [12, 40, 2], // balanço médio: pé passa por baixo do corpo
  [24, 14, 2], // balanço final: perna estende para o próximo contato
];

// 3.7: quadros do pulo. l: pernas [quadril°, joelho°, pé] (próxima, distante) · gnd: pés no chão
// ar: braços de perfil [ângulo° (+ = à frente/para cima), cotovelo°] · fa: braços de frente · fl: pés erguidos (frente)
// ln: inclinação extra · hs: cabelo para trás · hv: pontas do cabelo (+ sobem, − descem)
const JUMP4 = [
  { l: [[38, 76, 0], [30, 64, 0]], gnd: 1, ar: [[-38, 22], [-48, 26]], ln: 1.5, hs: 0.5, hv: 1, fa: "rest" },
  { l: [[-6, 8, 2], [-26, 30, 2]], dy: -1, ar: [[116, 10], [96, 16]], ln: 0.5, hs: 1.6, hv: -2, fa: "up", fl: 1 },
  { l: [[62, 112, 2], [22, 92, 2]], dy: -1, ar: [[72, 34], [52, 42]], ln: 0.5, hs: 1.3, hv: 0, fa: "up", fl: 4 },
  { l: [[18, 14, 2], [-8, 26, 2]], dy: 0, ar: [[128, -12], [108, -4]], ln: 0, hs: 1.1, hv: 2, fa: "up", fl: 2 },
  { l: [[34, 70, 0], [22, 56, 0]], gnd: 1, ar: [[34, 40], [16, 42]], ln: 2, hs: 0.6, hv: -1.4, fa: "rest" },
  { l: [[30, 18, 0], [-34, 52, 1]], gnd: 1, ar: [[124, 24], [-52, 12]], ln: 3, hs: 1.8, hv: 1, fa: "up" },
];

// joelho e tornozelo a partir do quadril; x positivo = para trás (o perfil olha para a esquerda)
function legIK4(a, b) {
  const r = Math.PI / 180,
    A = a * r,
    B = (a - b) * r,
    kx = -Math.sin(A) * LT4,
    ky = Math.cos(A) * LT4;
  return { kx, ky, ax: kx - Math.sin(B) * LS4, ay: ky + Math.cos(B) * LS4 };
}

// estado de uma pose: pernas, quadril, braços, deslocamentos
function pose4(fr, g, view) {
  const G4 = GAITS4[g] || GAITS4.neutra;
  const P = { kind: "stand", ph: -1, dy: 0, sx: 0, up: 0, lean: 0, legs: null, arms: "rest", swing: 0, lag: [0, 0], hipPose: 0 };
  if (fr == 1) fr = 11;
  if (fr == 2) fr = 15;
  if (fr == 5 || fr == 6) {
    P.kind = "sit";
    P.arms = fr == 6 ? "wave" : "lap";
    return P;
  }
  if (fr == 3) P.arms = "wave";
  if (fr == 4) P.arms = "hip";
  // 3.3: poses de passarela (uma assinatura por personalidade) · [braços, quadril jogado]
  if (fr >= 30 && fr <= 34) {
    const [a, sx] = [["hips", 1], ["hair", 1], ["vogue", 0], ["tada", -1], ["victory", 0]][fr - 30];
    P.arms = a;
    P.sx = sx;
    P.lean = G4.lean;
    return P;
  }
  if (fr >= 10 && fr <= 17) {
    const k = fr - 10;
    P.kind = "walk";
    P.ph = k;
    const leg = (j) => {
      const [a, b, ft] = WALK4[j];
      const bend = b + (ft == 0 && j == 1 ? G4.knee : 0);
      return { a: a * G4.stride, b: Math.max(0, bend), ft, j };
    };
    P.legs = [leg(k), leg((k + 4) % 8)]; // [perna próxima, perna distante]
    // apoio no chão: o pé mais baixo (entre os apoiados) encosta na linha do chão
    let low = 0;
    P.legs.forEach((L) => {
      const s = legIK4(L.a, L.b);
      L.s = s;
      if (L.ft != 2) low = Math.max(low, s.ay);
    });
    P.dy = Math.round(LS4 + LT4 - low); // desce quando as pernas estão abertas
    const phi = (k / 8) * Math.PI * 2;
    P.swing = Math.sin(phi + Math.PI / 2) * G4.arm; // braço próximo vai para trás quando a perna próxima vai à frente
    P.sx = Math.round(-Math.sin(phi) * G4.sway); // quadril vai para o lado da perna de apoio
    P.lean = G4.lean;
    // cabelo e barra atrasados meio passo
    const prev = pose4dy(k - 1, G4);
    P.lag = [Math.round(Math.sin(phi - 1.1) * 1.2), P.dy - prev];
    return P;
  }
  // 3.7: pulo · 40 agacha (preparação) · 41 impulso/subida · 42 encolhida no alto · 43 queda
  //       44 aterrissagem (amortece) · 45 tropeço. Pernas pelo mesmo esqueleto da caminhada.
  if (fr >= 40 && fr <= 45) {
    const J = JUMP4[fr - 40];
    P.kind = "jump";
    P.legs = J.l.map(([a, b, ft], j) => ({ a, b, ft, j, s: legIK4(a, b) }));
    if (J.gnd) {
      let low = 0;
      P.legs.forEach((L) => L.ft != 2 && (low = Math.max(low, L.s.ay)));
      P.dy = Math.round(LS4 + LT4 - low);
    } else P.dy = J.dy || 0;
    P.armAng = J.ar;
    P.arms = "jump";
    P.farm = J.fa || "rest";
    P.fl = J.fl || 0;
    P.lean = G4.lean + (J.ln || 0);
    P.hs = J.hs;
    P.hv = J.hv;
    P.up = J.up || 0;
    return P;
  }
  // parada
  if (fr >= 20 && fr <= 23) P.up = [0, 0, 1, 1][fr - 20];
  if (P.arms == "rest" && G4.hipPose && (fr == 0 || fr >= 20)) P.hipPose = 1;
  if (G4.shift && (fr == 0 || fr >= 20)) P.sx = 1; // peso numa perna só
  P.lean = G4.lean;
  return P;
}
function pose4dy(k, G4) {
  k = ((k % 8) + 8) % 8;
  const L = (j) => {
    const [a, b, ft] = WALK4[j];
    return { s: legIK4(a * G4.stride, Math.max(0, b + (ft == 0 && j == 1 ? G4.knee : 0))), ft };
  };
  let low = 0;
  [L(k), L((k + 4) % 8)].forEach((x) => x.ft != 2 && (low = Math.max(low, x.s.ay)));
  return Math.round(LS4 + LT4 - low);
}

// ---------- cabeça (camadas pré-contorno, por visão) ----------
const HEAD4 = {};
function head4(o, view, ok) {
  const k = ok + "|" + view;
  // 3.3: cabeça nova (rosto por visão + peruca em volume); spr3 fica como reserva
  if (!HEAD4[k]) HEAD4[k] = typeof head5 == "function" ? head5(o, view, ok) : spr3(o, view, 0, ok, 1);
  return HEAD4[k];
}

// ---------- o desenho ----------
function spr4(o, view, fr, ok, g) {
  const W = SPW4,
    H = SPH4,
    N = W * H,
    CX = 16;
  const I = (k) => {
      const n = OP[k][1].length;
      return (((o[k] | 0) % n) + n) % n;
    },
    V = (k) => OP[k][1][I(k)];
  const civ = !!o.civ,
    fem = !civ || !!o.fem,
    man = civ && !fem,
    side = view == 1,
    back = view == 3;
  const VEC = ["#ff5fae", "#b04aff", "#ff8a3d", "#ffc83a", "#22d6a6", "#3a9aff", "#8a3cff", "#ff2b6a", "#ff9bd0", "#7a3ac0", "#ffd24a", "#3ddc97"];
  const sk = V("k"),
    hc = V("wc"),
    oc = V("oc"),
    ec = civ ? V("ec") : VEC[I("ec")];
  const op = I("op"),
    nl = I("nl"),
    pad = civ ? 0 : I("sh"),
    nk = civ ? 0 : I("nk"),
    ft = civ ? -1 : I("ft");
  const KL = "#14060e",
    gold = "#ffcf3a",
    goldL = "#fff2a8";
  const S = [mixc(sk, "#2a0818", 0.62), mixc(sk, "#5a1a30", 0.33), mixc(sk, "#8a3040", 0.16), sk, mixc(sk, "#fff4e8", 0.3)];
  const Hh = [mixc(hc, "#0a0210", 0.78)];
  const Cl = [mixc(oc, "#0a0210", 0.7), mixc(oc, "#2a0b36", 0.34), oc, mixc(oc, "#ffffff", 0.34), mixc(oc, "#ffffff", 0.78)];
  const SP2 = [mixc(ec, "#0a0210", 0.6), mixc(ec, KL, 0.3), ec, mixc(ec, "#ffffff", 0.35), mixc(ec, "#ffffff", 0.75)];
  const pants = civ ? mixc(oc, "#22305a", 0.7) : null,
    PN = civ ? [mixc(pants, "#0a0210", 0.6), mixc(pants, KL, 0.25), pants, mixc(pants, "#ffffff", 0.25), mixc(pants, "#ffffff", 0.5)] : Cl;
  const shoe = civ ? "#f2eef8" : mixc(oc, KL, 0.45);
  const boot = ft == 9 ? mixc(ec, KL, 0.35) : ft == 22 || ft == 23 ? "#241c30" : mixc(oc, KL, 0.55);
  const SH = [mixc(shoe, KL, 0.55), mixc(shoe, KL, 0.3), shoe, mixc(shoe, "#ffffff", 0.35)];
  const BT = [mixc(boot, KL, 0.5), mixc(boot, KL, 0.25), boot, mixc(boot, "#ffffff", 0.35)];

  // ---- figurino: o que cobre cada parte do corpo ----
  const FIT = [
    { top: 43, skirt: [37, 53, 0.34], belt: 37 }, // 0 vestido midi evasê
    { top: 43, skirt: [37, 61, 0.05], mermaid: 51, belt: 37, diag: 1 }, // 1 sereia
    { top: 40, pants: [40, 1], belt: 38, gbelt: 1 }, // 2 pantalona
    { bust: 1, pants: [37, 0] }, // 3 corpete + calça
    { top: 43, skirt: [37, 46, 0.5], boot: 51 }, // 4 mini + botas
    { top: 43, skirt: [37, 62, 0.6], spark: 1, belt: 37 }, // 5 gala longo
    { top: 44, leo: 1, net: 1, boot: 51 }, // 6 body + arrastão
    { top: 44, pants: [42, 0], suit: 1, sleeve: 1 }, // 7 terno
    { top: 43, skirt: [37, 53, 0.34], cape: 1, belt: 37 }, // 8 vestido + capa
    { bust: 1, shorts: 45, net: 1, boot: 52, plat: 1 }, // 9 cropped + short + plataforma
    // 4.2 · novas silhuetas (índices novos no fim: saves antigos não mudam)
    { top: 43, skirt: [37, 62, 0], ball: 1, belt: 37 }, // 10 vestido de baile (saia volumosa em cúpula)
    { top: 44, pants: [40, 0], sleeve: 1, stripe: 1, boot: 55 }, // 11 macacão colado
    { top: 44, leo: 1, swim: 1 }, // 12 maiô
    { top: 43, skirt: [37, 62, 0.06], slit: 1, belt: 37 }, // 13 vestido coluna com fenda
    { top: 43, skirt: [37, 49, 0], bub: 1, belt: 37 }, // 14 vestido balonê
    { top: 43, skirt: [37, 56, 0.36], tier: [46, 51], belt: 37 }, // 15 vestido de babados
    { top: 44, pants: [42, 0], suit: 1, sleeve: 1, tail: 1 }, // 16 fraque com cauda
    { top: 43, skirt: [37, 48, 0.3], armor: 1, belt: 37, boot: 50 }, // 17 armadura
    { top: 43, skirt: [37, 62, 0], pan: 1, belt: 37, stom: 1 }, // 18 vestido de época (anquinhas)
    { bust: 1, skirt: [37, 62, 0.2], slit: 1 }, // 19 top e saia longa
    // 19.3 · moldes próprios das roupas novas (antes eram desenhadas como outras peças)
    { top: 43, skirt: [38, 47, 0.55], tier: [44, 46], corset: 1, net: 1 }, // 20 corset burlesco
    { top: 43, skirt: [37, 58, 0], sculpt: 1 }, // 21 escultura avant-garde
    { top: 44, shorts: 46, studs: 1, net: 1, boot: 50, plat: 1, belt: 41 }, // 22 punk de tachas
    { top: 44, leo: 1, neon: 1, sleeve: 1, boot: 48 }, // 23 cyber neon
    { top: 43, skirt: [37, 62, 0.26], lace: 1, sleeve: 1, belt: 37 }, // 24 gótico de renda
    { top: 43, skirt: [38, 51, 0.1], fringe: 1, belt: 37 }, // 25 franjas de cabaré
  ];
  const fit = civ ? { top: 42, pants: [42, 0], civ: 1 } : FIT[ft] || FIT[0];

  const pz = pose4(fr, g, view),
    G4 = GAITS4[g] || GAITS4.neutra,
    sit = pz.kind == "sit",
    walk = pz.kind == "walk",
    jmp = pz.kind == "jump";
  const dy = sit ? 10 : pz.dy, // o corpo inteiro desce (sentada: até o assento)
    up = pz.up; // respiração: só o tronco de cima e a cabeça
  const hx = side ? -Math.round(pz.lean) : 0,
    hy = dy + up;

  const COL = new Array(N).fill(null),
    REG = new Uint8Array(N);
  const put = (x, y, c, r) => {
    x = Math.round(x);
    y = Math.round(y);
    if (x < 0 || y < 0 || x >= W || y >= H || c == null) return;
    COL[y * W + x] = c;
    REG[y * W + x] = r;
  };
  const reg = (x, y) => (x < 0 || y < 0 || x >= W || y >= H ? 0 : REG[y * W + x]);
  const hk = (a, b) => {
    let h = (Math.imul(a + 5, 73856093) ^ Math.imul(b + 3, 19349663)) >>> 0;
    h = Math.imul(h ^ (h >>> 13), 1274126177) >>> 0;
    return ((h ^ (h >>> 16)) >>> 0) % 1000;
  };
  // estampas (mesmas do sprite 3.0)
  const fab = (x, y, k, pal) => {
    if (pal) return pal[k];
    if (op == 1) {
      if (hk(x, y + 9) < 70) k = 4;
      else if (hk(x, y) % 5 == 0) k = 3;
    } else if (op == 2) {
      if ((x + y) % 4 == 0) k = Math.min(4, k + 1);
    } else if (op == 3) {
      if (x % 3 == 0 || y % 3 == 0) k = Math.max(1, k - 1);
    } else if (op == 6) {
      if (x % 3 == 1 && y % 3 == 1) k = 4;
    } else if (op == 7) {
      if (x % 2) k = Math.max(1, k - 1);
    }
    let c = Cl[k];
    if (op == 5 && (x + y * 2) % 5 == 0) c = "#2a1408";
    if (op == 8) c = mixc(Cl[k], ec, Math.max(0, Math.min(1, (y - 34) / 18)));
    if (op == 4 && hk(x, y) % 7 == 0) c = Cl[1];
    // 4.2 · estampas novas
    if (op == 9 && hk(x, y) < 120) c = hk(x + 3, y) % 3 == 0 ? "#ffffff" : hk(x, y + 5) % 2 ? goldL : mixc(ec, "#ffffff", 0.4); // pedrarias
    else if (op == 10) c = Cl[Math.max(0, Math.min(4, k + [-1, 0, 1, 2, 1, 0][(x + (y >> 2)) % 6]))]; // metálico
    else if (op == 11) {
      // floral
      const u = (x + ((Math.floor(y / 5) & 1) ? 2 : 0)) % 5,
        v = y % 5,
        d = Math.abs(u - 2) + Math.abs(v - 2);
      if (d == 0) c = gold;
      else if (d == 1) c = mixc(ec, "#ffffff", 0.35);
      else if (u == 0 && v == 4) c = "#2f9e5b";
    } else if (op == 12) {
      // vichy (xadrezinho de festa junina)
      const a = (x >> 1) & 1,
        b = (y >> 1) & 1;
      c = a && b ? Cl[Math.max(0, k - 1)] : a || b ? mixc(Cl[k], "#ffffff", 0.45) : mixc(Cl[k], "#ffffff", 0.85);
    } else if (op == 13) {
      // plumas
      if ((y + (x % 3) * 2) % 4 == 0) c = Cl[Math.min(4, k + 1)];
      else if (hk(x, y) % 9 == 0) c = "#ffffff";
    } else if (op == 14) {
      // brocado
      const d = Math.abs((x % 6) - 3) + Math.abs((y % 6) - 3);
      if (d == 3) c = mixc(gold, Cl[k], 0.45);
      else if (d == 0) c = goldL;
    } else if (op == 15) c = mixc(Cl[Math.min(4, k + 1)], VEC[((x + y * 2) >> 2) % VEC.length], 0.42); // holográfico
    else if (op == 16) {
      // folhagem tropical
      const s = (x * 2 + y) % 7;
      if (s < 2) c = k >= 3 ? "#3ddc97" : s ? "#1f7a43" : "#2f9e5b";
    }
    return c;
  };

  // segmento com espessura variável (membros); pinta cada pixel coberto
  const limb = (x0, y0, x1, y1, r0, r1, paint) => {
    const dx = x1 - x0,
      dyy = y1 - y0,
      l2 = dx * dx + dyy * dyy || 1e-6,
      rm = Math.max(r0, r1) + 1;
    for (let y = Math.floor(Math.min(y0, y1) - rm); y <= Math.ceil(Math.max(y0, y1) + rm); y++)
      for (let x = Math.floor(Math.min(x0, x1) - rm); x <= Math.ceil(Math.max(x0, x1) + rm); x++) {
        const px = x + 0.5,
          py = y + 0.5;
        let t = ((px - x0) * dx + (py - y0) * dyy) / l2;
        t = Math.max(0, Math.min(1, t));
        const qx = x0 + dx * t,
          qy = y0 + dyy * t,
          d = Math.hypot(px - qx, py - qy),
          r = r0 + (r1 - r0) * t;
        if (d > r) continue;
        // lado do pixel em relação ao eixo: negativo = lado iluminado (esquerda / frente)
        const sd = (dx * (py - y0) - dyy * (px - x0)) / Math.sqrt(l2);
        paint(x, y, t, -(dyy >= 0 ? sd : -sd) / Math.max(r, 0.6));
      }
  };

  // ---------- extensão das pernas por linha (para a saia cobrir as pernas) ----------
  const LMIN = new Array(H).fill(99),
    LMAX = new Array(H).fill(-99);
  const mark = (x, y) => {
    if (y < 0 || y >= H) return;
    LMIN[y] = Math.min(LMIN[y], x);
    LMAX[y] = Math.max(LMAX[y], x);
  };

  // cobertura da perna em cada altura: pele, meia, calça, bota
  const legSkin = (x, y, lit, far) => {
    let k = lit > 0.35 ? 1 : lit < -0.35 ? 4 : 3;
    if (far) k = Math.max(0, k - 2);
    let c = S[Math.min(4, k)];
    if (fit.net && (x + y) % 2 == 0) c = mixc(c, KL, 0.4);
    return [c, far ? 8 : 3];
  };
  const legCover = (x, y, lit, far, yl) => {
    // yl = altura "de desenho" (sem o deslocamento do corpo), para decidir o figurino
    const kk = lit > 0.35 ? 1 : lit < -0.35 ? 3 : 2,
      kf = far ? Math.max(0, kk - 1) : kk;
    if (fit.neon && fit.boot && yl >= fit.boot && yl < fit.boot + 1.2) return [SP2[4], far ? 9 : 2];
    if (fit.boot && yl >= fit.boot) return [far ? BT[Math.max(0, kk - 1)] : BT[kk], far ? 9 : 2];
    if (fit.pants && yl >= fit.pants[0]) return [fit.civ ? PN[kf] : fab(x, y, kf), far ? 9 : 2];
    if (fit.shorts && yl < fit.shorts) return [fab(x, y, kf), far ? 9 : 2];
    if (fit.suit && yl >= fit.pants[0]) return [fab(x, y, kf), far ? 9 : 2];
    return legSkin(x, y, lit, far);
  };
  // raio da perna ao longo do comprimento (coxa → joelho → panturrilha → tornozelo)
  const thighR = (t) => (fit.pants && fit.pants[1] ? 1.9 : 1.75) - 0.4 * t;
  const shinR = (t) => {
    let r = t < 0.3 ? 1.35 + 0.15 * (t / 0.3) : 1.5 - 0.55 * ((t - 0.3) / 0.7);
    if (fit.pants && fit.pants[1]) r += 0.4 + t * 1.3; // pantalona abre até a barra
    if (fit.boot) r += 0.12;
    return r;
  };

  // ---------- sapatos ----------
  // perfil (olhando para a esquerda): pixels relativos ao tornozelo
  const FOOT_SIDE = {
    heel: [
      [[-1, 1], [0, 1], [1, 1]],
      [[-2, 2], [-1, 2], [0, 2], [1, 2]],
      [[-3, 3], [-2, 3], [-1, 3], [1, 3]],
      [[-4, 4], [-3, 4], [1, 4]],
    ],
    toe: [
      [[-1, 1], [0, 1]],
      [[-1, 2], [0, 2], [1, 2]],
      [[-2, 3], [-1, 3], [1, 3]],
      [[-3, 4], [-2, 4]],
    ],
    flat: [
      [[-1, 1], [0, 1], [1, 1]],
      [[-2, 2], [-1, 2], [0, 2], [1, 2]],
      [[-4, 3], [-3, 3], [-2, 3], [-1, 3], [0, 3], [1, 3], [2, 3]],
      [[-4, 4], [-3, 4], [-2, 4], [-1, 4], [0, 4], [1, 4], [2, 4]],
    ],
    plat: [
      [[-1, 1], [0, 1], [1, 1]],
      [[-3, 2], [-2, 2], [-1, 2], [0, 2], [1, 2]],
      [[-4, 3], [-3, 3], [-2, 3], [-1, 3], [0, 3], [1, 3], [2, 3]],
      [[-4, 4], [-3, 4], [-2, 4], [-1, 4], [0, 4], [1, 4], [2, 4]],
    ],
  };
  const footSide = (ax, ay, type, far) => {
    const pal = fit.boot ? BT : SH,
      rows = civ ? FOOT_SIDE.flat : fit.plat ? FOOT_SIDE.plat : FOOT_SIDE[type];
    rows.forEach((row, i) =>
      row.forEach(([dx, dyy]) => {
        // sola e salto mais escuros; peito do pé com brilho
        let k = i == rows.length - 1 || dx > 0 ? 1 : i == 0 && dx < 0 ? 3 : 2;
        if (far) k = Math.max(0, k - 1);
        put(ax + dx, ay + dyy, pal[k], far ? 9 : 2);
      }),
    );
  };
  // frente / costas: scarpin visto de frente (ou o calcanhar com o salto agulha)
  const footFront = (x, ay, lifted) => {
    const pal = fit.boot ? BT : SH;
    if (civ || fit.plat) {
      for (let dx = -1; dx <= 2; dx++) {
        put(x + dx, ay + 1, pal[dx < 1 ? 3 : 2], 2);
        put(x + dx, ay + 2, pal[2], 2);
        put(x + dx, ay + 3, pal[civ ? 1 : 0], 2);
        if (fit.plat) put(x + dx, ay + 4, pal[0], 2);
      }
      return;
    }
    if (back) {
      put(x, ay + 1, pal[2], 2);
      put(x + 1, ay + 1, pal[1], 2);
      put(x, ay + 2, pal[1], 2);
      put(x + 1, ay + 2, pal[1], 2);
      if (!lifted) {
        put(x, ay + 3, pal[0], 2);
        put(x, ay + 4, pal[0], 2);
      } else put(x, ay + 3, pal[0], 2);
      return;
    }
    put(x, ay + 1, pal[3], 2);
    put(x + 1, ay + 1, pal[2], 2);
    for (let dx = -1; dx <= 2; dx++) put(x + dx, ay + 2, pal[dx <= 0 ? 3 : dx == 1 ? 2 : 1], 2);
    put(x, ay + 3, pal[2], 2);
    put(x + 1, ay + 3, pal[1], 2);
    if (!lifted) put(x, ay + 4, pal[0], 2);
  };

  // ---------- tronco: meia-largura por linha (frente) e bordas do perfil ----------
  const FEM_HW = { 28: 4.5, 29: 6.4, 30: 6.9, 31: 6.5, 32: 6.0, 33: 5.5, 34: 5.0, 35: 4.5, 36: 4.2, 37: 4.0, 38: 4.2, 39: 4.7, 40: 5.2, 41: 5.5, 42: 5.6, 43: 5.5, 44: 5.1 };
  const MAN_HW = { 28: 4.7, 29: 6.4, 30: 6.9, 31: 6.3, 32: 6.1, 33: 5.9, 34: 5.6, 35: 5.3, 36: 5.1, 37: 5.0, 38: 5.0, 39: 5.0, 40: 5.0, 41: 5.0, 42: 5.0, 43: 4.9, 44: 4.7 };
  const hwAt = (y) => {
    let h = (man ? MAN_HW : FEM_HW)[y] || 0;
    if (h && pad == 1 && y <= 30) h += 1.3; // ombreiras
    if (h && (pad == 3 || fit.sculpt) && y <= 30) h += y <= 29 ? 2.4 : 1.2; // 4.2 · ombros esculturais
    return h;
  };
  // perfil olhando para a esquerda: [frente, costas]
  // 3.5: linha 28 = trapézio (como na frente), x19 nas linhas 29–32 = escápula, quadril 1 px mais cheio
  const SIDE_F = { 28: [15, 18], 29: [13, 19], 30: [12, 19], 31: [11, 19], 32: [11, 19], 33: [11, 18], 34: [12, 18], 35: [13, 18], 36: [13, 17], 37: [13, 17], 38: [13, 18], 39: [13, 19], 40: [13, 20], 41: [13, 20], 42: [13, 20], 43: [13, 19], 44: [14, 19] };
  const SIDE_M = { 28: [15, 18], 29: [13, 18], 30: [12, 19], 31: [12, 19], 32: [12, 19], 33: [12, 19], 34: [12, 19], 35: [12, 18], 36: [12, 18], 37: [12, 18], 38: [12, 18], 39: [12, 18], 40: [12, 18], 41: [12, 18], 42: [13, 18], 43: [13, 18], 44: [13, 18] };
  // linha de desenho → linha do molde (respiração e descida do corpo)
  const ydes = (y) => {
    const t = y - dy;
    return t < 39 + up ? t - up : t;
  };
  // deslocamento horizontal do tronco: quadril balança, ombros acompanham pouco
  const tx = (yd) => (yd >= 38 ? pz.sx : yd >= 35 ? Math.round(pz.sx * 0.5) : 0) + (side ? Math.round(-pz.lean * Math.max(0, 43 - yd) / 14) : 0);

  // o que cobre o tronco em cada linha de molde
  const torsoCover = (x, yd, k, rel) => {
    // pele no decote / ombros / barriga
    const a = Math.abs(rel);
    // 19.3 · roupas novas
    if (fit.corset && !back && !side) {
      if (yd < 31 || (yd == 31 && a < 0.14)) return [S[k >= 3 ? 4 : k <= 1 ? 2 : 3], 3]; // decote coração
      if (yd >= 32 && yd <= 42 && a < 0.16) return [yd % 2 ? goldL : Cl[0], 2]; // laço cruzado
      if (yd >= 33 && Math.abs(a - 0.55) < 0.09) return [Cl[Math.max(0, k - 1)], 2]; // barbatanas
      if (yd == 31 || yd == 43) return [Cl[4], 2]; // acabamento
    }
    if (fit.corset && back && yd >= 32 && a < 0.12) return [yd % 2 ? goldL : Cl[0], 2];
    if (fit.corset && yd < 31) return [S[k >= 3 ? 4 : 3], 3];
    if (fit.sculpt) {
      const d = (side ? rel * 3 : x + 0.5 - CX) - (yd - 36) * 0.5;
      if (Math.abs(d) < 0.5) return [Cl[0], 2];
      if (d > 0) return [SP2[Math.min(4, k)], 2];
    }
    if (fit.studs) {
      if (yd < 31 && !back) return [S[k >= 3 ? 4 : 3], 3]; // tomara que caia
      if (yd >= 32 && yd <= 42 && yd % 3 == 2 && (x + yd) % 3 == 0) return [(x + yd) % 2 ? "#eef0f6" : gold, 2];
      if (yd == 31) return [Cl[0], 2];
    }
    if (fit.neon) {
      if (!side && Math.abs(a - 0.62) < 0.1 && yd >= 31) return [SP2[4], 2];
      if (!side && yd == 34 && a < 0.62) return [SP2[3], 2];
      if (side && Math.abs(rel) < 0.15) return [SP2[4], 2];
      if (!back && !side && yd >= 35 && a < 0.1) return [SP2[3], 2];
      return [Cl[Math.max(0, k - 1)], 2];
    }
    if (fit.lace && yd < 34) {
      if (!back && !side && yd < 33 && a < (33 - yd) * 0.12) return [S[k >= 3 ? 4 : 3], 3];
      return [(x + yd) % 2 ? Cl[Math.max(0, k - 1)] : mixc(S[k >= 3 ? 3 : 2], Cl[1], 0.45), 2]; // renda transparente
    }
    if (fit.fringe && yd >= 33 && yd <= 36) return [fab(x, yd, (x + (walk ? pz.ph >> 1 : 0)) % 2 ? Math.min(4, k + 1) : Math.max(0, k - 1)), 2];
    if (!fit.civ && !fit.suit) {
      if (fit.bust && yd >= 35 && yd <= 36) return [S[k >= 3 ? 4 : k <= 1 ? 2 : 3], 3];
      if (fit.bust && yd < 35) return [fab(x, yd, k, SP2), 2];
      if (!side && !back) {
        if (nl == 0 && yd < 34 && a < (34 - yd) * 0.16 + 0.05) return [S[k >= 3 ? 4 : 3], 3];
        if ((nl == 1 || nl == 4) && yd < 31 && a < 0.45) return [S[3], 3];
        if (nl == 2 && yd < 31) return [S[k >= 3 ? 4 : k <= 1 ? 2 : 3], 3];
      }
      // 4.0: costas com decote também (antes o vestido fechava até a nuca em todos os modelos)
      if (back && !fit.cape) {
        if (nl == 0 && yd < 37 && a < (37 - yd) * 0.075 + 0.08) return [S[a > 0.3 ? 2 : 3], 3]; // costas nuas em V
        if (nl == 2 && yd < 31) return [S[a > 0.6 ? 2 : 3], 3]; // ombro a ombro
        if ((nl == 1 || nl == 4) && yd < 30 && a < 0.4) return [S[2], 3];
        if (yd >= 31 && yd <= 33 && a > 0.3 && a < 0.62) return [fab(x, yd, Math.max(1, k - 1)), 2]; // escápulas
      }
      if (side && nl == 2 && yd < 31) return [S[k >= 3 ? 4 : 3], 3];
      if (side && nl == 0 && yd < 33 && rel < -0.55) return [S[4], 3];
    }
    // 4.2 · armadura em placas, corpete de época com laçada, faixa lateral do macacão
    if (fit.armor && yd >= 31) {
      if (yd % 3 == 0) return [Cl[Math.min(4, k + 2)], 2];
      if (yd % 3 == 2) return [Cl[Math.max(0, k - 1)], 2];
    }
    if (fit.stom && !side && !back && yd >= 31 && yd <= 42 && a < (43 - yd) * 0.045 + 0.1) return [yd % 2 ? goldL : SP2[2], 2];
    if (fit.stripe && (side ? Math.abs(rel) < 0.2 : a > 0.62 && a < 0.82)) return [SP2[k >= 2 ? 3 : 1], 2];
    if (fit.suit && !back && !side && yd < 37 && a < (37 - yd) * 0.09 + 0.05) return ["#f6f2fa", 2]; // camisa
    if (fit.civ && !back && yd == 29 && a < 0.5) return [S[3], 3];
    if (fit.civ && yd >= fit.top) return [PN[Math.max(1, Math.min(3, k))], 2];
    if (fit.top && yd > fit.top && !fit.leo) return [fab(x, yd, k), 2];
    return [fab(x, yd, k), 2];
  };

  // ================= camadas =================
  const head = head4(o, view, ok),
    c28h = !civ && typeof cabelo28 == "function";
  // cabelo de trás (atrás de tudo, exceto nas costas)
  // balanço do cabelo: de lado ele fica levemente para trás ao andar; de frente oscila com o quadril
  const hairSwing = jmp ? (side ? pz.hs : 0) : !walk ? 0 : side ? 0.9 + 0.6 * Math.sin(((pz.ph - 2) / 8) * Math.PI * 2) : -pz.lag[0] * 1.1;
  // 3.7: as pontas também atrasam na vertical: no passo, quando o corpo desce elas ficam 1 px acima
  // (e vice-versa); no pulo sobem na queda e descem na subida/aterrissagem
  const hairV = jmp ? pz.hv : walk ? pz.lag[1] * 0.9 : 0;
  const putHair = (front) => {
    for (let y = 0; y < 56; y++)
      for (let x = 0; x < W; x++) {
        const p = y * W + x,
          r = head.REG[p];
        if (!r) continue;
        const isBack = r == 1;
        if (front == isBack && !back) continue;
        if (back && front && isBack) {
          // nas costas o cabelo cai por cima do corpo, mas não cobre os braços
          const ty = y + hy;
          if (!c28h && ty >= 30 && reg(x + hx, ty) == 3) continue; // 21.0: nas queens o cabelo longo cai inteiro, sem listras de pele
        }
        if (back && !front) continue;
        // 3.3: o cabelo que cai abaixo do queixo balança como um pêndulo preso à cabeça.
        // O deslocamento cresce aos poucos da nuca (0) até as pontas (máx. ~1,5 px), então a
        // mecha nunca se separa da cabeça. (Antes: cópia duplicada das pontas com salto de 1 px
        // nas linhas 36/38 → cabelo "voando" na passarela.)
        const hang = y >= 27 && (r == 1 || r == 6) ? Math.min(1, (y - 27) / 16) : 0;
        // 3.7: ponta da franja (cabelo da frente logo acima do rosto) acompanha meio passo, 1 px no máximo
        const fringe = !side && !back && (walk || jmp) && (r == 5 || r == 6) && y >= 9 && y <= 16 && head.REG[p + W] == 4,
          vs = Math.round(hairV * hang),
          xx = x + hx + Math.round(hairSwing * hang) + (fringe ? Math.round(hairSwing * 0.55) : 0),
          yy = y + hy - vs;
        put(xx, yy, head.COL[p], r);
        // pontas descendo: preenche o vão de 1 px que o deslocamento abriria
        // 21.0: nas queens o vão é fechado mesmo com véu, cinto ou vestido atrás (antes eles vazavam num tracejado na cintura)
        const vao = c28h && hang ? Math.round(hairV * (y >= 28 ? Math.min(1, (y - 28) / 16) : 0)) - vs : 0;
        for (let k = 1; k <= Math.max(-vs, vao); k++) if (!reg(xx, yy - k) || (k <= vao && head.REG[p - W] == r)) put(xx, yy - k, head.COL[p], r);
      }
  };

  // ---- capa (atrás do corpo) ----
  const capeBack = () => {
    if (!fit.cape) return;
    // 4.0: capa de tecido de verdade. Presa nos ombros, abre em sino até a barra, com pregas verticais
    // que se alargam para baixo, barra ondulada que tremula no passo e forro mais escuro visto de frente.
    // (antes: trapézio liso com listras horizontais — parecia uma caixa atrás da queen)
    const ph = walk ? (pz.ph / 8) * Math.PI * 2 : 0,
      y0 = 29 + dy + up,
      HEM = 61;
    const SPL = [mixc(SP2[0], KL, 0.2), SP2[0], SP2[1], mixc(SP2[1], SP2[2], 0.5)]; // forro
    for (let y = y0; y <= HEM; y++) {
      const t = (y - y0) / Math.max(1, HEM - y0);
      if (side) {
        // perfil: desce colada às costas e se afasta para trás; no passo ela "voa" mais
        const x0 = 16 + (t < 0.15 ? 1 : 0),
          fly = walk ? 2.2 + Math.sin(ph) * 0.8 : 0,
          x1 = Math.round(19.5 + t * (6.5 + fly) + Math.sin(t * 5 + ph) * t * 0.8);
        for (let x = x0; x <= x1; x++) {
          const u = x - x0 + t * 2,
            fold = Math.sin(u * 1.7 + ph * 0.5);
          let k = fold > 0.55 ? 3 : fold < -0.5 ? 1 : 2;
          if (x == x1) k = 0;
          if (y >= HEM - 1 && Math.sin(x * 1.9 + ph) > 0.2) continue; // barra ondulada
          put(x, y, SP2[k], 9);
        }
      } else {
        const sh = t < 0.06 ? 5.8 : t < 0.12 ? 7 : 7.4,
          hw = sh + t * t * 2.5 + t * 2.2 + (walk ? Math.sin(ph) * t * 0.8 : 0);
        for (let x = 0; x < W; x++) {
          const dx = x + 0.5 - CX - (walk ? Math.sin(ph + 1) * t * 0.7 : 0),
            a = Math.abs(dx);
          if (a > hw) continue;
          // pregas: ondas verticais que se abrem para baixo (mais pregas e mais fundas perto da barra)
          const fold = Math.sin((dx / (hw + 0.5)) * (3 + t * 3) * Math.PI * 0.5 + 0.6);
          // barra ondulada acompanhando as pregas
          if (y >= HEM - 1 && fold < -0.2) continue;
          if (y == HEM - 2 && fold < -0.75) continue;
          let k;
          if (back) {
            // costas: lado de fora do tecido, luz da esquerda
            k = 2;
            if (fold > 0.55 && t > 0.08) k = 3;
            else if (fold < -0.55 && t > 0.08) k = 1;
            if (dx < -hw * 0.55 && k < 4) k++;
            if (dx > hw * 0.6) k = Math.max(1, k - 1);
            if (a > hw - 1) k = Math.max(0, k - 1);
            if (t < 0.05 && dx < 0) k = 3; // ombro iluminado
            put(x, y, SP2[k], 9);
          } else {
            // frente: o que aparece é o forro (por dentro), com a borda virada do lado de fora
            if (a > hw - 1) put(x, y, dx < 0 ? SP2[3] : SP2[1], 9);
            else put(x, y, SPL[fold > 0.5 ? 3 : fold < -0.5 ? 0 : a > hw - 2.2 ? 2 : 1], 9);
          }
        }
      }
    }
  };

  // ---- pernas ----
  const drawLegsSide = () => {
    const hipX = 16 + tx(43),
      hipY = HIP4 + dy;
    let legs;
    if (walk || jmp) legs = pz.legs;
    else if (sit) legs = null;
    else {
      // parada de perfil: uma perna levemente à frente (pose de passarela)
      const s0 = legIK4(6, 4),
        s1 = legIK4(-5, 2);
      legs = [{ s: s0, ft: 0 }, { s: s1, ft: 0 }];
    }
    if (sit) {
      // sentada: coxa na horizontal, canela para baixo
      [1, 0].forEach((far) => {
        const ox = far ? 1 : 0,
          hxp = 16 + ox,
          hyp = HIP4 + dy - 1,
          kx = 9 + ox,
          ky = hyp,
          ax = 9 + ox,
          ay = 59;
        limb(hxp, hyp, kx, ky, 2.0, 1.5, (x, y, t, lit) => {
          put(x, y, ...legCover(x, y, lit, far, 46 + t * 6));
          mark(x, y);
        });
        limb(kx, ky, ax, ay, 1.4, 0.95, (x, y, t, lit) => {
          put(x, y, ...legCover(x, y, lit, far, 52 + t * 7));
          mark(x, y);
        });
        footSide(Math.round(ax), ay, "heel", far);
      });
      return;
    }
    // perna distante primeiro
    [1, 0].forEach((i) => {
      const L = legs[i],
        far = i == 1,
        s = L.s,
        off = far ? 1 : 0,
        kx = hipX + off + s.kx,
        ky = hipY + s.ky,
        ax = hipX + off + s.ax,
        ay = hipY + s.ay;
      limb(hipX + off, hipY, kx, ky, thighR(0), thighR(1), (x, y, t, lit) => {
        put(x, y, ...legCover(x, y, lit, far, 43 + t * 8));
        mark(x, y);
      });
      limb(kx, ky, ax, ay, shinR(0), shinR(1), (x, y, t, lit) => {
        put(x, y, ...legCover(x, y, lit, far, 51 + t * 8));
        mark(x, y);
      });
      // joelho com brilho na perna próxima
      if (!far && !fit.pants) put(Math.round(kx - 1), Math.round(ky), S[4], 3);
      footSide(Math.round(ax), Math.round(ay), L.ft == 1 ? "toe" : "heel", far);
    });
  };
  const drawLegsFront = () => {
    const hipY = HIP4 - 1 + dy,
      base = [13.5, 18.5];
    if (sit) {
      // sentada de frente: coxas em escorço (vêm na nossa direção), canelas retas
      base.forEach((bx, i) => {
        const x0 = bx + (i ? 0.5 : -0.5);
        for (let y = 53; y <= 55; y++)
          for (let x = Math.round(x0 - 2); x <= Math.round(x0 + 1); x++) {
            const lit = x < x0 - 0.5 ? -1 : x > x0 + 0.5 ? 1 : 0;
            put(x, y, ...legCover(x, y, lit, 0, 46));
            mark(x, y);
          }
        limb(x0 - 0.5, 55, x0 - 0.5, 59, 1.4, 0.95, (x, y, t, lit) => {
          put(x, y, ...legCover(x, y, lit, 0, 53 + t * 6));
          mark(x, y);
        });
        footFront(Math.round(x0 - 1), 59, 0);
      });
      return;
    }
    // fase de cada perna: [levantamento do pé, deslocamento lateral]
    const legState = (i) => {
      if (jmp) return { lift: pz.fl + (i && pz.fl ? 1 : 0), dx: 0 };
      if (!walk) {
        // parada: perna sem peso levemente dobrada (quadril jogado para o lado)
        if (pz.sx && i == 1) return { lift: 1, dx: -0.5 };
        return { lift: 0, dx: 0 };
      }
      const j = (pz.ph + (i ? 4 : 0)) % 8,
        lift = [0, 0, 0, 0, 1, 2, 3, 1][j],
        cross = (j >= 6 || j == 0 ? 1 : 0) * G4.cross * (i ? -1.5 : 1.5);
      return { lift, dx: cross };
    };
    base.forEach((bx, i) => {
      const st = legState(i),
        hxp = bx + pz.sx,
        ax = bx + st.dx + (i ? -0.5 : 0.5),
        ay = 59 + dy - st.lift - (walk || (jmp && !pz.fl) ? dy : 0), // pé no chão (o corpo é que desce)
        ky = (hipY + ay) / 2 + 1 - st.lift * 0.5,
        kxp = (hxp + ax) / 2 + (jmp && !pz.fl ? (i ? 0.6 : -0.6) * dy : 0); // agachada: joelhos abrem
      // no andar, o pé de apoio fica no chão: o tornozelo fica na linha 59 e só o quadril desce
      limb(hxp, hipY, kxp, ky, 1.75, 1.3, (x, y, t, lit) => {
        put(x, y, ...legCover(x, y, back ? -lit : lit, 0, 43 + t * 8));
        mark(x, y);
      });
      limb(kxp, ky, ax, ay, shinR(0), shinR(1), (x, y, t, lit) => {
        put(x, y, ...legCover(x, y, back ? -lit : lit, 0, 51 + t * 8));
        mark(x, y);
      });
      if (!fit.pants && !back && !fit.boot) put(Math.round(kxp - 1), Math.round(ky), S[4], 3); // joelho
      footFront(Math.round(ax - 0.5), Math.round(ay), st.lift > 0);
    });
  };

  // ---- tronco ----
  const drawTorso = () => {
    const y0 = 28 + dy + up, // linha 28 = trapézio (encurta o pescoço visível)
      y1 = (fit.leo || fit.civ ? 44 : 44) + dy;
    // pescoço. 3.5: de perfil ele é inclinado (nuca atrás da mandíbula, garganta à frente) e aparece
    // entre o queixo (linha 26, igual à frente) e o ombro; antes era um bloco reto escondido pelo queixo.
    const NECK_S = { 24: [16, 18], 25: [15, 18], 26: [14, 18], 27: [14, 18], 28: [13, 18], 29: [13, 18] };
    for (let y = (side ? 24 : 26) + hy; y <= 29 + hy; y++) {
      const r0 = y - hy,
        xs = [];
      if (side) for (let x = NECK_S[r0][0]; x <= NECK_S[r0][1]; x++) xs.push(x);
      else xs.push(14, 15, 16, 17);
      xs.forEach((x, i) => {
        if (fit.suit === undefined && nl == 3 && !civ && r0 >= 27) return put(x + hx, y, Cl[i == 0 ? 3 : 2], 2);
        if (side) {
          // luz da esquerda: garganta clara, nuca na sombra, faixa escura logo abaixo da mandíbula
          const last = i == xs.length - 1;
          return put(x + hx, y, r0 <= 25 ? S[1] : r0 == 26 && x >= 15 ? S[1] : last ? S[2] : i == 0 && r0 >= 27 ? S[4] : S[3], 3);
        }
        put(x + hx, y, r0 <= 27 ? S[1] : i == xs.length - 1 ? S[2] : S[3], 3);
      });
    }
    for (let y = y0; y <= y1; y++) {
      const yd = ydes(y),
        o2 = tx(yd);
      if (side) {
        const e = (man ? SIDE_M : SIDE_F)[yd];
        if (!e) continue;
        const [a, b] = e;
        for (let x = a; x <= b; x++) {
          const rel = (x - a) / Math.max(1, b - a) * 2 - 1,
            k = x <= a ? 3 : x >= b - 1 ? 1 : x == a + 1 ? 3 : 2;
          const [c, r] = torsoCover(x, yd, k, rel);
          put(x + o2, y, c, r);
        }
      } else {
        const hw = hwAt(yd);
        if (!hw) continue;
        for (let x = 0; x < W; x++) {
          const dx = x + 0.5 - CX,
            a = Math.abs(dx);
          if (a > hw) continue;
          const rel = dx / hw;
          let k = rel < -0.45 ? 3 : rel > 0.35 ? 1 : 2;
          if (back) k = rel < -0.45 ? 2 : rel > 0.35 ? 1 : 2;
          if (!back && !man && yd >= 31 && yd <= 32 && rel > -0.7 && rel < -0.25) k = 4; // brilho do busto
          if (!back && !man && yd == 34 && Math.abs(rel) > 0.15 && Math.abs(rel) < 0.75) k = Math.max(1, k - 1); // sombra sob o busto
          if (back && yd >= 31 && yd <= 40 && Math.abs(dx) < 0.6) k = 1; // costura / coluna
          const [c, r] = torsoCover(x, yd, k, rel);
          put(x + o2, y, c, r);
        }
      }
    }
  };

  // ---- saia / short / calça (parte do quadril) ----
  const drawSkirt = () => {
    if (fit.skirt) {
      const [s0, hem0, flare] = fit.skirt,
        hem = Math.min(62, hem0 + dy - (sit ? 2 : 0)),
        yA = s0 + dy;
      for (let y = yA; y <= hem; y++) {
        const yd = y - dy,
          t = Math.max(0, (yd - 43) / Math.max(1, hem0 - 43));
        let a, b;
        if (side) {
          let fl = flare * Math.max(0, yd - 43);
          if (fit.mermaid && yd < fit.mermaid) fl = 0;
          if (fit.mermaid && yd >= fit.mermaid) fl = (yd - fit.mermaid) * 0.55;
          // 4.2 · volumes novos vistos de perfil
          if (yd > 43) {
            if (fit.ball) fl = 6.8 * Math.sqrt(Math.min(1, t));
            if (fit.bub) fl = 2.6 * Math.sin(Math.PI * Math.min(1, t));
            if (fit.pan) fl = Math.min(3.6, (yd - 42) * 1.1);
            if (fit.tier) fl += (yd >= fit.tier[0] ? 0.8 : 0) + (yd >= fit.tier[1] ? 0.8 : 0);
          }
          const e = SIDE_F[Math.min(44, Math.max(37, yd))] || [13, 19];
          a = e[0] - fl + tx(Math.min(yd, 43));
          b = e[1] + fl * 0.9 + tx(Math.min(yd, 43)) + (walk ? t * 1.5 : 0);
          if (sit) {
            a = Math.min(a, 8);
            b = Math.max(b, 19);
          }
        } else {
          let w = hwAt(Math.min(44, Math.max(37, yd)));
          if (yd > 43) w = Math.max(w, 5.4 + flare * (yd - 43) * (fit.mermaid && yd < fit.mermaid ? 0 : 1));
          if (fit.mermaid && yd < fit.mermaid) w = Math.min(w, 4.6);
          if (fit.mermaid && yd >= fit.mermaid) w = 4.6 + (yd - fit.mermaid) * 0.75;
          // 4.2 · saia em cúpula (baile), balonê (abre e fecha), anquinhas de época e babados em camadas
          if (yd > 43) {
            if (fit.ball) w = 5.4 + 7.6 * Math.sqrt(Math.min(1, t));
            if (fit.bub) w = 5.4 + 3.2 * Math.sin(Math.PI * Math.min(1, t));
            if (fit.pan) w = 5.4 + 5.6 * Math.sqrt(Math.min(1, (yd - 43) / 6)) + Math.max(0, yd - 49) * 0.12; // 4.3 · anquinhas arredondadas (antes: uma caixa reta)
            if (fit.tier) w += (yd >= fit.tier[0] ? 1 : 0) + (yd >= fit.tier[1] ? 1 : 0);
            if (fit.sculpt) w = 5.4 + (yd - 43) * 0.62; // trapézio de linhas retas
          }
          const sh = pz.sx + (walk ? -pz.lag[0] * t : 0);
          a = CX - w + sh;
          b = CX + w + sh - 1;
        }
        if (yd >= 43 && LMIN[y] < 99 && !fit.mermaid) {
          a = Math.min(a, LMIN[y] - 1);
          b = Math.max(b, LMAX[y] + 1);
        }
        if (fit.mermaid && LMIN[y] < 99) {
          a = Math.min(a, LMIN[y]);
          b = Math.max(b, LMAX[y]);
        }
        a = Math.max(0, Math.round(a));
        b = Math.min(W - 1, Math.round(b));
        for (let x = a; x <= b; x++) {
          const rel = ((x - a) / Math.max(1, b - a)) * 2 - 1;
          // 4.2 · fenda: a perna aparece por baixo da saia (só onde há perna desenhada)
          // 4.3 · a fenda é uma cunha que abre da coxa até a barra, só na perna da frente (antes era um recorte reto que parecia um buraco, inclusive de costas)
          if (fit.slit && !back && yd >= 51 && y < hem && LMIN[y] < 99 && x - LMIN[y] <= (yd - 51) * 0.5 + 0.4 && (side || rel < 0) && (x >= LMIN[y] ? reg(x, y) == 3 || reg(x, y) == 8 : 1)) continue;
          // 19.3 · barra assimétrica da escultura, franjas e renda recortadas
          if (fit.sculpt && y > hem - Math.round((x - a) * (side ? 0.35 : 0.5))) continue;
          if (fit.fringe && y >= hem - 1 && (x + (walk ? pz.ph : 0)) % (y == hem ? 2 : 3) == 0) continue;
          if (fit.lace && y == hem && x % 3 == 1) continue;
          let k = rel < -0.5 ? 3 : rel > 0.45 ? 1 : 2;
          if (back) k = rel < -0.5 ? 2 : 1 + (rel < 0.3 ? 1 : 0);
          // dobras do tecido: linhas verticais que abrem até a barra
          if (!side && yd > 41 && (x - Math.round(pz.sx)) % 4 == 1 && Math.abs(rel) < 0.8) k = Math.max(1, k - 1);
          if (side && yd > 42 && (x + (walk ? pz.ph : 0)) % 4 == 0 && x > a && x < b) k = Math.max(1, k - 1);
          let c = fab(x, yd, k);
          if (y == hem) c = Cl[1];
          else if (y == hem - 1 && x % 3 == 0) c = Cl[3];
          if (fit.diag && yd >= 45 && (x + yd) % 4 == 0 && y < hem) c = Cl[3];
          if (fit.spark && hk(x, yd) < 45 && y < hem) c = Cl[4];
          // 4.2 · acabamentos: barra de anágua no baile, babados recortados, placas da armadura
          if (fit.ball && y == hem - 1 && x % 2 == 0) c = Cl[4];
          if (fit.ball && !side && yd > 46 && y < hem - 1 && (x - Math.round(pz.sx) + 2) % 5 == 0) c = Cl[Math.max(1, k - 1)];
          if (fit.tier && (yd == fit.tier[0] - 1 || yd == fit.tier[1] - 1)) c = x % 2 ? Cl[1] : Cl[0];
          if (fit.tier && (yd == fit.tier[0] || yd == fit.tier[1])) c = Cl[3];
          if (fit.armor && x % 3 == 0) c = Cl[0];
          if (fit.sculpt) {
            const d = (x + 0.5 - CX) - (yd - 36) * 0.5;
            c = Math.abs(d) < 0.5 ? Cl[0] : d > 0 ? SP2[Math.min(4, k)] : fab(x, yd, k);
          }
          if (fit.fringe) c = fab(x, yd, (x + (walk ? pz.ph >> 1 : 0)) % 2 ? Math.min(4, k + 1) : Math.max(0, k - 1)), hk(x, yd) < 60 && (c = Cl[4]);
          if (fit.lace && yd >= 50 && y < hem && (x + yd) % 2 == 0) c = mixc(c, (LMIN[y] < 99 && x >= LMIN[y] && x <= LMAX[y]) ? S[2] : Cl[0], 0.5);
          if (fit.lace && yd == 50) c = Cl[3];
          if (fit.pan && !side && !back && y < hem - 1 && Math.abs(rel) < 0.22 - (yd - 44) * 0.004 && yd > 44) c = Cl[(x + yd) % 3 ? 3 : 4]; // 4.3 · painel central da saia (frente aberta de época)
          put(x, y, c, 2);
        }
      }
    }
    // quadril coberto por calça / short / body
    if (fit.pants || fit.shorts || fit.leo) {
      const end = fit.leo ? 45 : 46;
      for (let y = 42 + dy; y <= end + dy; y++) {
        const yd = y - dy;
        if (fit.leo && yd >= 44) {
          // body cavado: triângulo central
          const w = yd == 44 ? 2.2 : 1.2;
          for (let x = Math.round(CX - w + pz.sx); x < Math.round(CX + w + pz.sx); x++) put(x + (side ? -1 : 0), y, fab(x, yd, 2), 2);
          continue;
        }
        if (yd > 44 && LMIN[y] < 99) {
          const a = LMIN[y],
            b = LMAX[y];
          for (let x = a; x <= b; x++) if (reg(x, y) == 3 || reg(x, y) == 8) put(x, y, fab(x, yd, x < (a + b) / 2 ? 3 : 1), 2);
        }
      }
    }
  };

  // ---- detalhes do figurino ----
  const drawDetails = () => {
    // cinto na cintura
    if (fit.belt != null) {
      const y = fit.belt + dy + (fit.belt < 39 ? up : 0);
      for (let x = 0; x < W; x++)
        if (reg(x, y) == 2) put(x, y, fit.studs ? (x % 2 ? "#eef0f6" : KL) : fit.gbelt ? ((x + 1) % 3 ? gold : goldL) : (x + 1) % 3 ? Cl[1] : Cl[3], 2);
      if (!side && !back && fit.gbelt) put(CX - 1 + pz.sx, y, goldL, 2);
    }
    // botões dourados do terno
    if (fit.suit && !back && !side) [37, 39, 41].forEach((yy) => put(CX - 1 + tx(yy), yy + dy, gold, 2));
    // lapelas do terno
    if (fit.suit && !back && !side)
      [
        [13, 30],
        [13, 31],
        [14, 32],
        [18, 30],
        [18, 31],
        [17, 32],
      ].forEach(([x, y]) => put(x, y + dy + up, Cl[0], 2));
    // colar
    if (nk && !back) {
      const c1 = nk == 2 ? "#ffffff" : nk == 3 ? ec : gold,
        y = 30 + dy + up;
      if (side) {
        put(13 + hx, y, c1, 7);
        put(12 + hx, y + 1, nk == 1 ? "#ff3fa8" : c1, 7);
      } else {
        [[13, 0], [14, 1], [17, 1], [18, 0]].forEach(([x, d]) => put(x, y + d, c1, 7));
        put(15, y + 2, nk == 1 ? "#ff3fa8" : c1, 7);
        put(16, y + 2, nk == 1 ? "#ff3fa8" : c1, 7);
      }
    }
    // capa: gola alta pontuda nos ombros
    if (fit.cape && !back && !side)
      [
        [8, 26],
        [8, 27],
        [9, 28],
        [23, 26],
        [23, 27],
        [22, 28],
      ].forEach(([x, y]) => put(x, y + dy + up, SP2[2], 2));
    // 4.2 · ombros esculturais: pontas que sobem acima da linha do ombro
    if (pad == 3 || fit.sculpt) {
      const yy = 27 + dy + up;
      if (side) {
        put(13, yy, Cl[3], 2);
        put(14, yy - 1, Cl[3], 2);
        put(15, yy, Cl[2], 2);
      } else
        [-1, 1].forEach((sd) => {
          const x0 = CX + sd * 8.6 - (sd > 0 ? 1 : 0);
          put(x0, yy, Cl[sd < 0 ? 3 : 1], 2);
          put(x0 + sd, yy - 1, Cl[sd < 0 ? 4 : 2], 2);
          put(x0 - sd, yy, Cl[2], 2);
          put(x0, yy + 1, Cl[2], 2);
        });
    }
    // 19.3 · gola alta de renda (gótico), tachas nos ombros (punk), plumas na saia do corset
    if (fit.lace && !side) {
      const y0 = 27 + hy;
      for (let x = 13; x <= 18; x++) {
        put(x, y0, (x + y0) % 2 ? Cl[1] : Cl[0], 7);
        if (back || x == 13 || x == 18) put(x, y0 - 1, Cl[1], 7);
      }
    }
    if (fit.studs && !side) [[8, 29], [9, 28], [23, 29], [22, 28]].forEach(([x, y]) => put(x, y + dy + up, "#eef0f6", 2));
    if (fit.corset && !side && !back) [[9, 45], [10, 46], [22, 45], [21, 46]].forEach(([x, y]) => reg(x, y + dy) == 2 && put(x, y + dy, Cl[4], 2));
    // 4.2 · gola rufo (pregueada, de época) em volta do pescoço
    if (pad == 4) {
      const y0 = 27 + hy,
        RF = ["#fbf8ff", "#e4def0", "#c9c0dc"];
      if (side) for (let x = 12; x <= 19; x++) [0, 1].forEach((j) => put(x + hx, y0 + j, RF[(x + j) % 3 == 0 ? 2 : j], 7));
      else
        for (let x = 10; x <= 21; x++) {
          const e = x == 10 || x == 21;
          put(x, y0 + (e ? 1 : 0), RF[x % 2 ? 0 : 1], 7);
          put(x, y0 + 1, RF[x % 2 ? 1 : 2], 7);
          if (!e && !back) put(x, y0 + 2, RF[x % 3 == 0 ? 2 : 1], 7);
        }
    }
  };
  // 4.2 · cauda do fraque: atrás das pernas (frente/perfil) ou por cima delas (costas)
  const tailBack = () => {
    if (!fit.tail) return;
    const ph = walk ? (pz.ph / 8) * Math.PI * 2 : 0;
    for (let y = 42 + dy; y <= 58; y++) {
      const t = (y - 42 - dy) / 16,
        hw = 4.6 + t * 1.6;
      if (side) {
        const x1 = Math.round(19 + t * (3 + (walk ? 1.2 + Math.sin(ph) * 0.6 : 0)));
        for (let x = 17; x <= x1; x++) put(x, y, Cl[x == x1 ? 0 : x % 3 ? 1 : 2], 9);
        continue;
      }
      for (let x = 0; x < W; x++) {
        const dx = x + 0.5 - CX - pz.sx,
          a = Math.abs(dx);
        if (a > hw || a < 0.6) continue;
        if (!back && a < hw - 1.6) continue;
        put(x, y, Cl[back ? (dx < 0 ? 2 : 1) : 0], back ? 2 : 9);
      }
    }
  };
  // 4.2 · véu (acessório 16): renda que cai da cabeça até as costas
  const veil = (over) => {
    if (I("ac") != 16 || civ) return;
    const dark = hx4(oc).reduce((a, b) => a + b, 0) < 120,
      L1 = dark ? "#3a2c48" : "#f6f2fc",
      L2 = dark ? "#241a30" : "#d6cce6";
    for (let y = 8 + hy; y <= 47 + dy; y++) {
      const t = (y - 8 - hy) / 39;
      if (side) {
        const x1 = Math.round(21 + t * 6);
        for (let x = 17; x <= x1; x++) if (!reg(x + hx, y)) put(x + hx, y, x == x1 ? mixc(L2, oc, 0.3) : mixc(L1, oc, 0.2 + ((x + y) % 5 == 0 ? 0.12 : 0)), 9); // 4.3 · tule liso, sem grade
        continue;
      }
      const hw = 7.5 + t * 3.2;
      for (let x = 0; x < W; x++) {
        const a = Math.abs(x + 0.5 - CX);
        if (a > hw) continue;
        // 4.3 · tule translúcido: de costas o véu TINGE o que está por baixo (antes era uma grade branca
        // que parecia defeito); de frente aparecem só as duas abas de tule atrás dos ombros, em tom suave
        if (!over) {
          if (reg(x, y) || a < hw - 1.6 || y > 44 + dy) continue;
          put(x, y, a > hw - 0.6 ? mixc(L2, oc, 0.3) : mixc(L1, oc, 0.22), 9);
          continue;
        }
        const p = y * W + x;
        if (COL[p]) {
          COL[p] = mixc(COL[p], L1, a > hw - 1 ? 0.55 : 0.34);
          if ((x * 3 + y * 2) % 11 == 0) COL[p] = mixc(COL[p], '#ffffff', 0.35); // fio de renda
        } else put(x, y, a > hw - 1 ? mixc(L2, oc, 0.25) : mixc(L1, oc, 0.18), 7);
      }
    }
  };

  // ---- braços ----
  const sleeve = !!fit.sleeve;
  const armPaint = (far) => (x, y, t, lit, hand) => {
    if (sleeve && !hand && fit.lace) {
      const kk = lit > 0.3 ? 1 : lit < -0.3 ? 3 : 2;
      return put(x, y, (x + y) % 2 ? Cl[Math.max(0, kk - 1)] : mixc(S[kk + 1], Cl[1], 0.45), far ? 9 : 2);
    }
    if (sleeve && !hand && fit.neon && Math.abs(lit) < 0.3 && t > 0.1) return put(x, y, SP2[far ? 3 : 4], far ? 9 : 2);
    if (sleeve && !hand) {
      const kk = lit > 0.3 ? 1 : lit < -0.3 ? 3 : 2;
      return put(x, y, Cl[far ? Math.max(0, kk - 1) : kk], far ? 9 : 2);
    }
    let k = lit > 0.3 ? 2 : lit < -0.3 ? 4 : 3;
    if (far) k = Math.max(1, k - 2);
    put(x, y, S[k], far ? 8 : 3);
  };
  // braço em três pontos: ombro, cotovelo, punho (+ mão)
  const arm3 = (sx, sy, ex, ey, wx, wy, far) => {
    const p = armPaint(far);
    limb(sx, sy, ex, ey, 1.25, 1.05, (x, y, t, lit) => p(x, y, t, lit));
    limb(ex, ey, wx, wy, 1.05, 0.9, (x, y, t, lit) => p(x, y, t, lit));
    // mão: um pouco mais larga que o punho
    const hxp = wx + (wx - ex) * 0.25,
      hyp = wy + (wy - ey) * 0.25;
    limb(wx, wy, hxp, hyp, 1.0, 1.0, (x, y, t, lit) => p(x, y, t, lit, 1));
    // 4.2 · mangas bufantes: um balão de tecido no alto do braço
    if (pad == 2 && !civ)
      limb(sx, sy + 0.3, sx + (ex - sx) * 0.42, sy + (ey - sy) * 0.42, 2.25, 1.85, (x, y, t, lit) => {
        const kk = lit > 0.3 ? 1 : lit < -0.3 ? 4 : t < 0.25 ? 3 : 2;
        put(x, y, fab(x, y, far ? Math.max(0, kk - 1) : kk), far ? 9 : 2);
      });
  };
  const drawArmsFront = (behind) => {
    const sy = 30.5 + dy + up,
      sh = hwAt(30) - 0.6;
    [-1, 1].forEach((sd) => {
      // sd -1 = lado esquerdo da imagem
      const sx = CX + sd * sh + (sd < 0 ? 0 : 0);
      let ex, ey, wx, wy;
      const A = pz.arms;
      let mode = A == "wave" && sd > 0 ? "wave" : (A == "hip" || pz.hipPose) && sd < 0 ? "hip" : A == "lap" ? "lap" : "rest";
      if (A == "hips") mode = "hip";
      if (A == "hair") mode = sd > 0 ? "hairup" : "hip";
      if (A == "vogue") mode = "frame";
      if (A == "tada") mode = sd < 0 ? "tada" : "hip";
      if (A == "victory") mode = "up";
      if (A == "jump") mode = pz.farm == "up" ? "up" : "rest";
      if (mode == "hairup") {
        // mão atrás da cabeça, cotovelo para cima e para fora
        ex = sx + sd * 3.6;
        ey = sy - 3.6;
        wx = sx + sd * 0.2;
        wy = sy - 8.5;
      } else if (mode == "frame") {
        // vogue: mãos emoldurando o queixo
        ex = sx + sd * 3;
        ey = sy - 1.5;
        wx = CX + sd * 5.2;
        wy = sy - 6;
      } else if (mode == "tada") {
        // braço estendido na diagonal: "tcharam!"
        ex = sx + sd * 3.4;
        ey = sy - 1.6;
        wx = sx + sd * 6.8;
        wy = sy - 4.6;
      } else if (mode == "up") {
        ex = sx + sd * 2.6;
        ey = sy - 4;
        wx = sx + sd * 4.4;
        wy = sy - 9.6;
      } else if (mode == "wave") {
        ex = sx + 3;
        ey = sy - 4;
        wx = sx + 2;
        wy = sy - 10;
      } else if (mode == "hip") {
        ex = sx + sd * 3;
        ey = sy + 5;
        wx = sx + sd * 0.5;
        wy = sy + 9;
      } else if (mode == "lap") {
        ex = sx + sd * 1;
        ey = sy + 6;
        wx = CX + sd * 2.5;
        wy = sy + 11;
      } else {
        // pendurado ao lado do quadril; no andar balança (para a frente = sobe e entra)
        const s = walk ? pz.swing * (sd < 0 ? 1 : -1) : 0,
          fwd = Math.max(0, s),
          bend = (G4.elbow / 90) * (walk ? 1 : 0.5);
        ex = sx + sd * 0.3 - sd * fwd * 0.5;
        ey = sy + 6 - Math.abs(s) * 0.6;
        // punho encostado na linha do quadril (antes: braço aberto em V, longe do corpo)
        wx = CX + pz.sx + sd * (hwAt(41) + 1.1) - sd * fwd * 1.4 - sd * bend * 1.2;
        wy = ey + 5.6 - Math.abs(s) * 1.2 - bend * 2;
        if (behind != s < -0.2) return; // braço que vai para trás fica atrás do quadril
      }
      if (behind && mode != "rest") return;
      arm3(sx, sy, ex, ey, wx, wy, 0);
    });
  };
  const drawArmSide = (far) => {
    const sx = 16.3 + (far ? 1.2 : 0) + hx,
      sy = 30 + dy + up;
    let ex, ey, wx, wy;
    const A = pz.arms;
    if (A == "hips" || (A == "hair" && far) || (A == "tada" && far)) {
      ex = sx + 3.5;
      ey = sy + 4.5;
      wx = sx + 1;
      wy = sy + 8.5;
    } else if (A == "hair") {
      ex = sx + 2.5;
      ey = sy - 4;
      wx = sx + 0.5;
      wy = sy - 8.5;
    } else if (A == "vogue") {
      ex = sx - 2.6;
      ey = sy - 0.5;
      wx = sx - 3.6;
      wy = sy - 5.5;
    } else if (A == "tada") {
      ex = sx - 3.6;
      ey = sy - 1.8;
      wx = sx - 7;
      wy = sy - 4.4;
    } else if (A == "victory") {
      ex = sx - 1.6 + (far ? 1 : 0);
      ey = sy - 4.4;
      wx = sx - 2.6 + (far ? 1.5 : 0);
      wy = sy - 9.8;
    } else if (!far && pz.arms == "wave") {
      ex = sx - 4;
      ey = sy - 3;
      wx = sx - 5;
      wy = sy - 9;
    } else if (!far && (pz.arms == "hip" || pz.hipPose)) {
      ex = sx + 3.5;
      ey = sy + 4.5;
      wx = sx + 1;
      wy = sy + 8.5;
    } else if (pz.armAng) {
      // 3.7: pulo — braços pelo ângulo do quadro (impulso para trás, depois para cima)
      const [ad, ed] = pz.armAng[far ? 1 : 0],
        ang = (ad * Math.PI) / 180,
        el = (ed * Math.PI) / 180;
      ex = sx - Math.sin(ang) * 5.6;
      ey = sy + Math.cos(ang) * 5.6;
      wx = ex - Math.sin(ang + el) * 5.2;
      wy = ey + Math.cos(ang + el) * 5.2;
    } else if (pz.arms == "lap") {
      ex = sx + 0.5;
      ey = sy + 6;
      wx = sx - 4;
      wy = sy + 9;
    } else {
      // ângulo do braço (graus, + = para a frente) e cotovelo
      const s = walk ? pz.swing * (far ? -1 : 1) : 0,
        ang = (s * 24 * Math.PI) / 180,
        // antebraço nunca passa de ~60° à frente (antes chegava à horizontal)
        el = Math.min(((G4.elbow + Math.max(0, s) * 12) * Math.PI) / 180, (60 * Math.PI) / 180 - Math.max(0, ang));
      ex = sx - Math.sin(ang) * 5.6;
      ey = sy + Math.cos(ang) * 5.6;
      wx = ex - Math.sin(ang + el) * 5.2;
      wy = ey + Math.cos(ang + el) * 5.2;
    }
    arm3(sx, sy, ex, ey, wx, wy, far);
  };

  // ================= ordem de pintura =================
  if (!back) veil(false);
  capeBack();
  if (!back) tailBack();
  if (!back) putHair(false);
  if (side) {
    drawArmSide(true);
    drawLegsSide();
    drawTorso();
    drawSkirt();
    drawDetails();
    drawArmSide(false);
  } else {
    drawLegsFront();
    if (!back) drawArmsFront(true);
    drawTorso();
    drawSkirt();
    if (back) tailBack();
    drawDetails();
    if (back) capeBack();
    drawArmsFront(false);
    if (back) drawArmsFront(true);
  }
  putHair(true);
  if (back) veil(true);

  // ================= contornos (mesma lógica do 3.0, com as regiões novas) =================
  const DEP = { 0: 0, 1: 1, 9: 1.5, 8: 1.6, 3: 2, 2: 3, 4: 4, 5: 5, 6: 6, 7: 7 },
    OUT = { 1: Hh[0], 6: Hh[0], 5: Hh[0], 2: Cl[0], 9: Cl[0], 3: S[1], 8: S[0], 4: S[1] };
  const fin = COL.slice(),
    c28 = !civ && typeof cabelo28 == "function" ? pal28(V("wc")) : null;
  for (let p = 0; p < N; p++) {
    const r = REG[p];
    if (!r) continue;
    const x = p % W,
      y = (p / W) | 0;
    let e = 0;
    for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const q = reg(x + a, y + b);
      if (q != 0 && DEP[q] < DEP[r] && !(c28 && r == 7)) e = 1; // 21.0: joia e acessório não escurecem na borda de dentro
    }
    if (r == 6 && e && [[1, 0], [-1, 0], [0, 1], [0, -1]].every(([a, b]) => {
      const q = reg(x + a, y + b);
      return q == 1 || q >= 6;
    }))
      e = 0;
    if (r == 4 && e && [[1, 0], [-1, 0], [0, 1], [0, -1]].every(([a, b]) => reg(x + a, y + b) != 0)) e = 0;
    if (e) fin[p] = c28 && (r == 1 || r == 6) ? c28[1] : OUT[r] || mixc(COL[p], KL, 0.6);
  }
  const out = new Uint8ClampedArray(N * 4);
  for (let p = 0; p < N; p++) {
    const c = fin[p];
    if (!c) continue;
    const v = hx4(c);
    out[p * 4] = v[0];
    out[p * 4 + 1] = v[1];
    out[p * 4 + 2] = v[2];
    out[p * 4 + 3] = 255;
  }
  // contorno externo escuro e semitransparente (silhueta legível em qualquer fundo)
  const o2 = out.slice();
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const p = y * W + x;
      if (out[p * 4 + 3]) continue;
      for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const xx = x + a,
          yy = y + b;
        if (xx >= 0 && yy >= 0 && xx < W && yy < H && out[(yy * W + xx) * 4 + 3]) {
          // 3.3: contorno tingido pela cor vizinha (cabelo claro/prata não ganha borda preta)
          const q = (yy * W + xx) * 4;
          o2[p * 4] = Math.round(20 + (out[q] - 20) * 0.26);
          o2[p * 4 + 1] = Math.round(6 + (out[q + 1] - 6) * 0.26);
          o2[p * 4 + 2] = Math.round(14 + (out[q + 2] - 14) * 0.26);
          o2[p * 4 + 3] = 225;
          break;
        }
      }
    }
  return o2;
}
const hx4 = (c) => (typeof hx == "function" ? hx(c) : [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)]);

// ---------- substitui o gerador de sprites ----------
sprC = function (q, dir, fr, o2) {
  // 22.0: a chave é montada sem criar objetos (isto roda para cada queen em cada quadro)
  const o1 = q.o || (q.o = ro()),
    p = (k) => (o2 && k in o2 ? o2[k] : o1[k]);
  let ok = "";
  for (const k in OP) ok += (ok ? "." : "") + (p(k) | 0);
  ok += "|" + (p("bd") | 0) + (p("civ") ? "c" : "") + (p("fem") ? "f" : "");
  const g = p("civ") ? "neutra" : gaitOf(q, null),
    key = ok + "|" + dir + "|" + fr + "|" + g + "|s4";
  if (SPC[key]) return SPC[key];
  if (LV29.lim && performance.now() > LV29.lim) return null; // 23.0: passou do tempo deste quadro (ver lvSpr)
  // olhando para a direita é o espelho da esquerda: aproveita o que já existe
  const esq = dir == 2 && SPC[ok + "|1|" + fr + "|" + g + "|s4"];
  if (esq && typeof HTMLElement != "undefined") {
    const c = document.createElement("canvas"),
      X = ((c.width = SPW4), (c.height = SPH4), c.getContext("2d"));
    X.imageSmoothingEnabled = false;
    X.translate(SPW4, 0);
    X.scale(-1, 1);
    X.drawImage(esq, 0, 0);
    return (SPC[key] = c);
  }
  const o = Object.assign({}, o1, o2 || {});
  const cv = document.createElement("canvas");
  cv.width = SPW4;
  cv.height = SPH4;
  try {
    const view = dir == 2 ? 1 : dir,
      d = spr4(o, view, fr, ok, g),
      X = cv.getContext("2d"),
      id = X.createImageData(SPW4, SPH4);
    for (let y = 0; y < SPH4; y++)
      for (let x = 0; x < SPW4; x++) {
        const s = (y * SPW4 + x) * 4,
          t = (y * SPW4 + (dir == 2 ? SPW4 - 1 - x : x)) * 4;
        for (let k = 0; k < 4; k++) id.data[t + k] = d[s + k];
      }
    X.putImageData(id, 0, 0);
  } catch (e) {
    console.error("sprite 4.0", e);
  }
  return (SPC[key] = cv);
};

// ---------- qual frame desenhar para uma entidade do cenário ----------
// A caminhada avança pela DISTÂNCIA percorrida (o pé não "patina" em nenhuma velocidade);
// parada, respira num ritmo que varia de queen para queen.
const POSE4 = { passarela: 31, imponente: 30, dancante: 32, dramatica: 33, divertida: 34, neutra: 4 };
function sprFrame(e) {
  if (e.sfr) return e.sfr;
  // pose 4 ("exibir") vira a pose de passarela da personalidade; pose 3 continua sendo o aceno
  if (e.pose) return e.pose == 4 ? POSE4[gaitOf(e.q, e.o2)] || 4 : 3;
  const lx = e._lx == null ? e.x : e._lx,
    ly = e._ly == null ? e.y : e._ly,
    d = Math.min(6, Math.hypot(e.x - lx, e.y - ly));
  e._lx = e.x;
  e._ly = e.y;
  if (d > 0.05 || e.mov) {
    const g = GAITS4[gaitOf(e.q, e.o2)] || GAITS4.neutra;
    e._wp = (e._wp || 0) + d / g.step;
    e._still = 0;
    return 10 + (Math.floor(e._wp) % 8);
  }
  // termina o passo antes de parar de vez (evita congelar com as pernas abertas)
  if ((e._still = (e._still || 0) + 1) < 4 && e._wp != null) return 10 + (Math.floor(e._wp) % 8);
  return 20 + (Math.floor(e.ft * 1.6 + (typeof e.id == "number" ? e.id * 0.37 : 0)) % 4);
}
