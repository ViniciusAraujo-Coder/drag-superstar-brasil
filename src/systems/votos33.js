// ================= VOTOS 33 · a cerimônia dos votos =================
// Antes os votos eram uma lista de texto. Agora cada voto é um momento: a queen no confessionário dela,
// o nome escrito na placa, o motivo e, no fim, o placar. Três votações:
//   · "Quem deve apagar a luz?"  uma vez por temporada, antes do lip sync do episódio 4 ou 5. Não elimina
//     ninguém: mostra quem está na mira e mexe nas amizades (inclusive com o seu voto);
//   · "A queridinha do elenco"   na final: todas votam em quem mais admiram. Vale o prêmio Miss Simpatia;
//   · "As eliminadas decidem"    quando a regra All Stars está valendo, o voto que soma na nota da final.
// E o veredito do lip sync ganhou o voto dos jurados: dois à vista, empatados, e o decisivo virado para baixo.
const VT33 = {
  sai: {
    riv: ["A gente não se bica. Não vou fingir agora.", "Ela sabe por quê. E faria o mesmo comigo.", "Não é pessoal. Mentira. É pessoal."],
    fra: ["Ela não mostrou metade do que sabe.", "Esta semana, foi a mais fraca. Dói, mas é.", "Eu ainda não entendi quem ela é aqui."],
    for: ["É forte demais. Eu quero ganhar.", "Estratégia, meu bem. Com ela aqui, eu perco.", "Se ela ficar, ela chega na final."],
  },
  sim: {
    ami: ["Me segurou quando eu queria ir embora.", "É amizade de levar pra fora daqui.", "Dividiu cola, cílio e lágrima comigo."],
    adm: ["Tratou todo mundo igual. Do começo ao fim.", "Nunca ouvi uma maldade dela. E eu procurei.", "Fez este lugar parecer casa."],
  },
  fin: ["É dela. Eu soube antes de todas vocês.", "Perdi para as melhores. Ela é a melhor.", "Ela me respeitou quando eu saí. Eu não esqueço.", "A coroa vai cair bem nela."],
};
const vt33Af = (a, b) => (typeof t18Af == "function" ? t18Af(a, b) : 0);
const vt33Nm = (i) => (i === S.me && !S.spec ? "VOCÊ" : nm1(i));

// ---------- quem vota em quem ----------
function vt33Sai() {
  const L = [];
  S.qs.forEach((a) => {
    if (a === S.me && !S.spec) return;
    const ops = S.qs.filter((x) => x !== a),
      md = ops.reduce((s, x) => s + S.res[x].t, 0) / ops.length,
      peso = (x) => -vt33Af(a, x) * 1.3 + (md - S.res[x].t) / 22 + (S.stars[x] || 0) * 0.28 + Math.random() * 0.5,
      b = ops.sort((x, y) => peso(y) - peso(x))[0],
      k = vt33Af(a, b) < -0.25 ? "riv" : S.stars[b] >= 2 ? "for" : "fra";
    L.push({ a, b, k });
  });
  return L;
}
function vt33Sim() {
  const L = [];
  Q.forEach((q) => {
    const a = q.id;
    if (a === S.me && !S.spec) return;
    const ops = Q.map((x) => x.id).filter((x) => x !== a),
      peso = (x) => vt33Af(a, x) * 1.2 + (x === S.me && !S.spec ? (S.rel[a] - 450) / 500 : 0) + Math.random() * 0.6,
      b = ops.sort((x, y) => peso(y) - peso(x))[0];
    L.push({ a, b, k: vt33Af(a, b) > 0.3 ? "ami" : "adm" });
  });
  return L;
}
const vt33Conta = (L) => {
  const n = {};
  L.forEach((v) => (n[v.b] = (n[v.b] || 0) + 1));
  return Object.keys(n).map((x) => [+x, n[x]]).sort((a, b) => b[1] - a[1]);
};
// frases sem repetir na mesma votação
function vt33Frases(L, banco) {
  const u = new Set();
  L.forEach((v) => {
    const B = Array.isArray(banco) ? banco : banco[v.k],
      l = B.filter((t) => !u.has(t));
    v.t = P(l.length ? l : B);
    u.add(v.t);
  });
  return L;
}

// ---------- desenho ----------
// placa de papelão com o nome escrito a batom; k: 0 de costas → 1 virada
function vt33Placa(X, L, x, y, w, nome, k, cor) {
  const z = Math.max(3, Math.floor(L.u * 4)),
    W = Math.round(w / z) * z,
    h = Math.round((w * 0.4) / z) * z,
    e = Math.abs(Math.cos(Math.PI * cCl(k))),
    ww = Math.max(z * 2, Math.round((W * e) / z / 2) * z * 2),
    x0 = Math.round(x - ww / 2),
    fr = k > 0.5;
  X.fillStyle = "#12031c";
  X.fillRect(x0 - z, y - z, ww + z * 2, h + z * 2);
  X.fillStyle = "#00000066";
  X.fillRect(x0 + z, y + h + z, ww, z);
  X.fillStyle = fr ? "#fff4e2" : cor;
  X.fillRect(x0, y, ww, h);
  X.fillStyle = fr ? "#e8d3b8" : "#00000033";
  X.fillRect(x0, y + h - z * 2, ww, z * 2);
  X.fillStyle = "#ffffff99";
  X.fillRect(x0, y, ww, z);
  if (e < 0.5) return;
  X.save();
  X.beginPath();
  X.rect(x0, y, ww, h);
  X.clip();
  X.textAlign = "center";
  if (fr) {
    let fs = h * 0.62;
    X.font = fs + "px VT323, monospace";
    const m = X.measureText(nome).width;
    if (m > W * 0.86) fs *= (W * 0.86) / m;
    X.font = Math.floor(fs) + "px VT323, monospace";
    X.fillStyle = "#c0143c";
    X.fillText(nome, x, y + h * 0.5 + fs * 0.28);
    X.fillRect(Math.round(x - W * 0.32), Math.round(y + h * 0.78), Math.round(W * 0.64), z);
  } else {
    X.font = Math.floor(h * 0.6) + "px VT323, monospace";
    X.fillStyle = "#ffffff";
    X.fillText("?", x, y + h * 0.7);
  }
  X.restore();
}
// placar: só quem já recebeu voto, com uma fichinha por voto
function vt33Placar(X, L, C, x, y) {
  const z = Math.max(1, Math.round(L.u * 1.2)),
    lh = 30 * z;
  C.slice(0, 5).forEach(([i, n], k) => {
    const yy = y + k * (lh + 6 * z);
    X.fillStyle = "#0b0214e0";
    X.fillRect(x, yy, 190 * z, lh);
    X.fillStyle = cCol(i);
    X.fillRect(x, yy, 4 * z, lh);
    X.imageSmoothingEnabled = false;
    X.drawImage(ret33(i, 0), 8, 6, 40, 40, x + 6 * z, yy + z, 28 * z, 28 * z);
    cTxt(X, vt33Nm(i).slice(0, 11), x + 40 * z, yy + 21 * z, "#fff", 20 * z);
    for (let j = 0; j < n; j++) {
      X.fillStyle = "#ffd24a";
      X.fillRect(x + (126 + (j % 6) * 10) * z, yy + (n > 6 ? 5 + Math.floor(j / 6) * 11 : 10) * z, 7 * z, 9 * z);
    }
  });
}
// um voto: ela no confessionário dela, a placa vira, o motivo
function shVoto33(v, ttl, lado) {
  const set = CF33[cf33De(v.a)],
    tV = 0.55,
    ler = cRead(v.t || "") * 0.8;
  return {
    lab: ttl,
    auto: 1,
    _h: 1,
    d: tV + 0.5 + ler + 0.5,
    jump: tV + 0.5,
    init: () => cSfx("tick"),
    draw(X, t, L, s0) {
      ent33Conf(X, t + 0.2, L, v.a, set, lado, t > 0.9 && t < 0.9 + ler * 0.6);
      if (cAt(s0, "vira", t, tV)) cSfx("swoosh");
      if (cAt(s0, "leu", t, tV + 0.4)) cSfx("hit");
    },
    ui(X, t, L) {
      const w = L.land ? L.W * 0.36 : L.W * 0.7,
        cx = L.land ? L.W * (lado ? 0.74 : 0.28) : L.W / 2,
        y = L.b * 0.4;
      vt33Placa(X, L, cx, y, w, vt33Nm(v.b).toUpperCase(), (t - tV) / 0.4, cCol(v.a, 40));
      cTxt(X, nm1(v.a), cx, y - 14, "#fff", L.fs(34), "center");
      if (t > 0.9) cQuote(X, L, t, 0.95, v.t, cx - w / 2, y + w * 0.4 + 22, w, null, cCol(v.a));
    },
  };
}
// os votos que faltam, todos de uma vez: cada uma levanta a placa
function shVotos33(R, ttl) {
  const n = R.length,
    d = 0.7 + n * 0.28 + 1.5;
  return {
    lab: ttl,
    auto: 1,
    _h: 1,
    d,
    bg: (X, t, L) => cBgStage(X, t, L),
    draw(X, t, L, s0) {
      const sp = (L.W * 0.92) / n,
        s = Math.max(2, Math.floor(Math.min(L.sF * 0.8, sp / 24))),
        ft = L.b - L.h * 0.12;
      R.forEach((v, k) => {
        const x = L.W * 0.04 + sp * (k + 0.5),
          on = t > 0.5 + k * 0.28;
        cSpr(X, v.a, 0, on ? 3 : 20 + (Math.floor(t * 1.5 + k) % 2), x, ft, s, 1, 0, 1);
        if (cAt(s0, "p" + k, t, 0.5 + k * 0.28)) cSfx("pop");
      });
    },
    ui(X, t, L) {
      const sp = (L.W * 0.92) / n,
        s = Math.max(2, Math.floor(Math.min(L.sF * 0.8, sp / 24))),
        y = L.b - L.h * 0.12 - 66 * s - sp * 0.3;
      R.forEach((v, k) => t > 0.4 + k * 0.28 && vt33Placa(X, L, L.W * 0.04 + sp * (k + 0.5), Math.max(12, y - (k % 2) * 10), sp * 0.84, vt33Nm(v.b).toUpperCase(), (t - 0.4 - k * 0.28) / 0.35, cCol(v.a, 40)));
    },
  };
}
// o resultado: quem recebeu mais votos, na luz
function shRes33(C, ttl, sub, bom) {
  const i = C[0][0],
    emp = C.filter((x) => x[1] === C[0][1]).length > 1;
  return {
    lab: ttl,
    auto: 1,
    _h: 1,
    d: 3.6,
    jump: 1.4,
    init: () => cSfx(bom ? "cheer" : "roll"),
    draw(X, t, L) {
      ent33Conf(X, t, L, i, CF33[cf33De(i)], 0, false);
    },
    ui(X, t, L) {
      const w = L.land ? L.W * 0.46 : L.W - 60,
        x = L.land ? 40 : 30,
        y = L.b * 0.34;
      cTxt(X, ttl, x, y - 16, "#ffd24a", L.fs(30));
      cBand(X, L, t, 0.25, cNm(i), `${C[0][1]} ${C[0][1] == 1 ? "voto" : "votos"}${emp ? ", no desempate" : ""}`, cCol(i, 55), x, y, w);
      if (t > 1) cQuote(X, L, t, 1, sub, x - 20, y + L.fs(54) + L.fs(24) + 30, w + 20, null, cCol(i));
      if (L.land && t > 1.3) vt33Placar(X, L, C.slice(1, 4), x - 20, y + L.fs(54) + L.fs(24) + 30 + L.fs(28) * 2 + 34);
    },
  };
}
// abre a votação: três votos com motivo e o resto junto, em ordem que segura o resultado
function vt33Cena(L, ttl, sub, bom, cb) {
  const C = vt33Conta(L),
    top = C[0][0],
    dela = L.filter((v) => v.b === top),
    out = L.filter((v) => v.b !== top),
    ord = out.slice(0, 2).concat(dela.slice(0, 1), out.slice(2), dela.slice(1)),
    n = Math.min(3, ord.length),
    sh = [];
  for (let k = 0; k < n; k++) sh.push(shVoto33(ord[k], ttl, k % 2));
  if (ord.length > n) sh.push(shVotos33(ord.slice(n), ttl));
  sh.push(shRes33(C, ttl, sub(C), bom));
  cinePlay(sh, ttl, cb);
}
const vt33Pode = () => typeof CFG != "undefined" && CFG.cine && !(typeof MM != "undefined" && MM && MM.on);

// ---------- 1. "Quem deve apagar a luz?" ----------
function vt33Casa(cb) {
  S.v33 = S.v33 || {};
  S.v33.casa = S.ep;
  const L = vt33Frases(vt33Sai(), VT33.sai),
    eu = !S.spec && S.qs.includes(S.me),
    fim = () => {
      const C = vt33Conta(L);
      // o voto fica: quem foi citada por você lembra, e você sabe quem te citou
      L.forEach((v) => {
        if (v.a === S.me && S.rel[v.b] != null) S.rel[v.b] = Math.max(0, S.rel[v.b] - 80);
        if (v.b === S.me && S.rel[v.a] != null) S.rel[v.a] = Math.max(0, S.rel[v.a] - 25);
      });
      S.fame[C[0][0]] = Math.min(100, (S.fame[C[0][0]] || 50) + 4);
      S.v33.L = L.map((v) => [v.a, v.b]);
      if (typeof lg == "function") lg(-1, `🗳️ ${Q[C[0][0]].n} foi a mais citada na votação do elenco.`);
      typeof save == "function" && save();
      if (!vt33Pode()) return cb();
      vt33Cena(L, "Quem deve apagar a luz?", (K) => (K[0][0] === S.me ? "Elas têm medo de mim. Anotei os nomes." : P(["Obrigada pela sinceridade. Agora eu fico por raiva.", "Me citaram porque me enxergam. Ótimo.", "Tudo bem. A dublagem é minha resposta."])), 0, cb);
    };
  if (!eu) return fim();
  const ops = S.qs.filter((x) => x !== S.me);
  t18Carta({ c: "#ff2d55", ic: "🗳️", sup: "Madame Lantejoula pergunta", tt: "Quem deve apagar a luz hoje?", tx: ["Ninguém sai por este voto. Mas todas vão ouvir."], op: ops.map((i) => [nm1(i), typeof rl == "function" ? rl(i) : "", () => L.push({ a: S.me, b: i, k: "fra", t: "Eu disse. Está dito." }), i]) }, fim);
}
// ---------- 2. "A queridinha do elenco" ----------
function vt33Queridinha(cb) {
  S.v33 = S.v33 || {};
  S.v33.sim = 1;
  const L = vt33Frases(vt33Sim(), VT33.sim),
    fim = () => {
      const C = vt33Conta(L);
      S.vsim = {};
      C.forEach(([i, n]) => (S.vsim[i] = n));
      S.fame[C[0][0]] = Math.min(100, (S.fame[C[0][0]] || 50) + 8);
      if (typeof lg == "function") lg(-1, `💖 ${Q[C[0][0]].n} foi eleita a queridinha do elenco.`);
      typeof save == "function" && save();
      if (!vt33Pode()) return cb();
      vt33Cena(L, "A queridinha do elenco", () => P(["Eu vim buscar uma coroa e ganhei uma família.", "Ser lembrada por elas vale mais que qualquer nota.", "Vou chorar. O rímel que lute."]), 1, cb);
    };
  if (S.spec) return fim();
  const ops = Q.map((q) => q.id)
    .filter((x) => x !== S.me)
    .sort((a, b) => S.rel[b] - S.rel[a])
    .slice(0, 6);
  t18Carta({ c: "#ff4fa8", ic: "💖", sup: "Todas votam, até quem já saiu", tt: "Quem é a queridinha do elenco?", op: ops.map((i) => [nm1(i), typeof rl == "function" ? rl(i) : "", () => L.push({ a: S.me, b: i, k: "ami", t: "Sem ela, eu não chegava até aqui." }), i]) }, fim);
}
// ---------- 3. os votos da regra "As eliminadas decidem" ----------
function vt33Juri(cb) {
  const L = vt33Frases(S.t18.vt.L.map(([a, b]) => ({ a, b })), VT33.fin);
  if (!L.length || !vt33Pode()) return cb();
  vt33Cena(L, "As eliminadas decidem", () => "Quem saiu me escolheu. Eu carrego isso com respeito.", 1, cb);
}

// ---------- 4. o voto dos jurados no lip sync ----------
// dois votos à vista, um para cada, e o terceiro virado: o suspense é de quem assiste, o resultado é o da dublagem
function shJurados33(a, b) {
  const J = [1, 2, 3].sort(() => Math.random() - 0.5),
    V = Math.random() < 0.5 ? [a, b] : [b, a];
  return {
    lab: "O voto dos jurados",
    auto: 1,
    _h: 1,
    d: 4.6,
    init: () => cSfx("roll"),
    draw(X, t, L, s0) {
      const ps = Math.max(3, Math.floor(L.b / 90)),
        W = Math.ceil(L.W / ps),
        H = Math.ceil(L.b / ps),
        T = tela33("juri", W, H);
      papel33(T.p, W, H, "#1c0b33", "#25103f");
      for (let x = 4; x < W; x += 9) T.b((Math.floor(t * 3) + x) % 2 ? "#ffd24a" : "#8a5a14", x, 4, 1);
      J.forEach((j, k) => {
        const cx = Math.round(W * (0.2 + k * 0.3)),
          on = t > 0.4 + k * 0.9;
        T.X.globalAlpha = on ? 0.16 : 0;
        for (let y = 8; y < H; y++) T.p("#fff0d0", cx - 6 - y * 0.32, y, Math.round(12 + y * 0.64), 1);
        T.X.globalAlpha = on ? 1 : 0.35;
        T.X.drawImage(ret33({ o: JG[j].o, n: JG[j].n }, 0), cx - 28, H - 68);
        T.X.globalAlpha = 1;
      });
      T.p("#0b0214", 0, H - 20, W, 20), T.p("#5a2490", 0, H - 20, W, 1), T.p("#c9902a", 0, H - 18, W, 2);
      X.imageSmoothingEnabled = false;
      X.drawImage(T.c, 0, 0, W * ps, H * ps);
      [0, 1, 2].forEach((k) => cAt(s0, "j" + k, t, 0.5 + k * 0.9) && cSfx(k < 2 ? "hit" : "roll"));
    },
    ui(X, t, L) {
      J.forEach((j, k) => {
        const x = L.W * (0.2 + k * 0.3),
          w = L.W * 0.23,
          y = L.b * 0.72;
        if (t < 0.4 + k * 0.9) return;
        vt33Placa(X, L, x, y, w, k < 2 ? nm1(V[k]).toUpperCase() : "", k < 2 ? (t - 0.45 - k * 0.9) / 0.35 : 0, "#6a1c8a");
        cTxt(X, JG[j].n, x, y - 12, "#fff", L.fs(28), "center");
      });
      if (t > 2.9) cTxt(X, "Falta um voto.", L.W / 2, L.b * 0.13, "#ffd24a", L.fs(50), "center");
    },
  };
}

// ---------- ligações ----------
{
  const ls0 = lsyn;
  lsyn = window.lsyn = function () {
    const a = arguments,
      eq = typeof MM != "undefined" && MM && MM.on;
    // só na temporada clássica, uma vez, com gente bastante para a conversa render
    const due = !S.as && !S.fn && !eq && !ce().f && S.res && S.ep >= 3 && S.ep <= 4 && S.qs.length >= 5 && !(S.v33 && S.v33.casa != null) && S.qs.every((i) => S.res[i]);
    if (!due) return ls0.apply(this, a);
    vt33Casa(() => ls0.apply(this, a));
  };
  const ev0 = evt;
  evt = window.evt = function (w, l) {
    const a = arguments,
      seg = () => ev0.apply(this, a);
    // nas semanas sem eliminação não há o que votar
    if (!vt33Pode() || S.as || (typeof t18On == "function" && t18On("acumula") && S.ep < 2) || !Q[w] || !Q[l]) return seg();
    const [x, y] = S.ls || [w, l];
    cinePlay([shJurados33(x, y)], "O voto dos jurados", seg);
  };
  const fn0 = finale;
  finale = window.finale = function () {
    const a = arguments,
      seg = () => fn0.apply(this, a);
    if ((S.v33 && S.v33.sim) || (typeof MM != "undefined" && MM && MM.on)) return seg();
    vt33Queridinha(seg);
  };
}
