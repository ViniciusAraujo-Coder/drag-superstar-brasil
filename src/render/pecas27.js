// 20.3: PEÇAS NOVAS — 10 perucas e 6 figurinos (criados na 19.0) no boneco pequeno do jogo.
// Só peças: corpo, altura e rosto são os de sempre. O molde das roupas fica em FITS, no body.js.

// no fim das listas, para não mudar o número das peças antigas (saves)
const HAIR27 = OP.ws[1].length,
  FT27 = OP.ft[1].length;
OP.ws[1].push("Blowout anos 80", "Wolf cut", "Bob geométrico", "Cachos gigantes", "Bicolor", "Torre escultural", "Chamas", "Cristais", "Jardim", "Rabos gigantes");
// 49.0: mais seis, desenhados no cabelo28 (frente, perfil e costas). HAIR49 marca o primeiro deles.
const HAIR49 = OP.ws[1].length;
OP.ws[1].push("Coroa de tranças", "Pompadour", "Sereia", "Locs", "Coração", "Leque");
OP.ft[1].push("Corset burlesco", "Escultura avant-garde", "Punk de tachas", "Cyber neon", "Gótico de renda", "Franjas de cabaré");

// 21.0: o elenco é penteado em conjunto. Perucas sem repetir (enquanto houver opção), metade das queens
// ou menos com algo na cabeça, sem acessório repetido e no máximo um chapéu no elenco inteiro.
const LEVE28 = [2, 3, 4, 5, 6, 10, 16, 1, 9, 8, 17, 19, 15, 18],
  PRESO28 = [4, 5, 6, 13, 14, 17, 23, 24, 25, 27, 28, 29, 32]; // penteado alto: chapéu esconderia o cabelo
(function () {
  // elenco novo e elenco inicial: cerca de 1 em 4 usa peça nova, de preferência a da própria assinatura
  const gen0 = gen;
  gen = function (n) {
    const L = gen0(n);
    L.forEach((q) => q.o && nov27(q.o));
    elenco28(L);
    return L;
  };
  if (typeof Q != "undefined") Q.forEach((q) => !q.cu && nov27(q.o || (q.o = ro()))), elenco28(Q);
})();
function elenco28(L) {
  const r = Math.random,
    pk = (A) => A[Math.floor(r() * A.length)],
    usoW = new Set(),
    usoA = new Set(),
    Qs = L.filter((q) => q.o && !q.cu),
    max = Math.max(1, Math.round(Qs.length * 0.4));
  let com = 0,
    chapeu = r() < 0.5 ? 0 : 1; // metade dos elencos não tem chapéu nenhum
  Qs.slice()
    .sort(() => r() - 0.5)
    .forEach(({ o }) => {
      const A = SIG26[o.ms | 0],
        nW = OP.ws[1].length;
      if (usoW.has(o.ws | 0)) {
        const a = (A ? A.ws : []).filter((v) => !usoW.has(v)),
          b = [...Array(nW).keys()].filter((v) => !usoW.has(v));
        if (a.length || b.length) o.ws = pk(a.length ? a : b);
      }
      usoW.add(o.ws | 0);
      o.ac = 0;
      if (com >= max || r() < 0.45) return;
      if (!chapeu && !PRESO28.includes(o.ws) && r() < 0.2) {
        o.ac = pk(WD_HAT);
        chapeu = 1;
      } else {
        const a = (A ? A.ac : []).filter((v) => LEVE28.includes(v) && !usoA.has(v)),
          b = LEVE28.slice(0, 8).filter((v) => !usoA.has(v)); // as joias e flores vêm antes das fantasias
        o.ac = a.length && r() < 0.5 ? pk(a) : pk(b.length ? b : LEVE28);
      }
      if (o.ac == 15) o.gf = 0;
      usoA.add(o.ac);
      com++;
    });
}
function nov27(o) {
  const r = Math.random,
    pk = (A) => A[Math.floor(r() * A.length)],
    A = SIG26[o.ms | 0],
    nw = A ? A.ws.filter((v) => v >= HAIR27) : [],
    nf = A ? A.ft.filter((v) => v >= FT27) : [];
  if (r() < 0.25) o.ws = nw.length && r() < 0.75 ? pk(nw) : HAIR27 + Math.floor(r() * 10);
  if (r() < 0.25) o.ft = nf.length && r() < 0.75 ? pk(nf) : FT27 + Math.floor(r() * 6);
  return o;
}
// o retrato do sprite antigo (spr3) usa a peça antiga mais parecida; o boneco do jogo (spr4) tem molde próprio
const FTB27 = [14, 17, 4, 11, 5, 0];
function ftBase27(f) {
  return f >= FT27 ? FTB27[f - FT27] | 0 : f;
}
(function () {
  const W = (k) => HAIR27 + k,
    F = (k) => FT27 + k;
  // as assinaturas estéticas também se expressam nos cabelos e figurinos novos
  if (typeof SIG26 != "undefined") {
    const add = (a, k, L) => SIG26[a] && SIG26[a][k].unshift(...L); // 19.3: no começo da lista = escolhidos mais vezes
    add(1, "ws", [W(2)]), add(1, "ft", [F(1)]);
    add(2, "ws", [W(3), W(9)]), add(2, "ft", [F(5)]);
    add(3, "ws", [W(9), W(0)]), add(3, "ft", [F(0)]);
    add(4, "ws", [W(0)]);
    add(5, "ws", [W(0)]), add(5, "ft", [F(0), F(5)]);
    add(6, "ws", [W(5), W(7), W(2)]), add(6, "ft", [F(1)]);
    add(7, "ws", [W(8), W(0)]);
    add(8, "ws", [W(6), W(8)]), add(8, "ft", [F(4)]);
    add(9, "ws", [W(4), W(2)]), add(9, "ft", [F(3)]);
    add(10, "ws", [W(1), W(6)]), add(10, "ft", [F(2)]);
    add(11, "ws", [W(4)]), add(11, "ft", [F(4)]);
    add(12, "ws", [W(5), W(7)]), add(12, "ft", [F(3), F(1)]);
    add(13, "ws", [W(9), W(4), W(6)]), add(13, "ft", [F(5)]);
    add(14, "ws", [W(0), W(3)]), add(14, "ft", [F(5)]);
  }
  if (typeof WD6 != "undefined") {
    const T = { "Alta-Costura": [F(1)], Divas: [F(0)], "Anos 2000": [F(2)], Terror: [F(4)], Camp: [F(5), F(0)], "Preto e Branco": [F(1), F(4)], "Fantasia Futurista": [F(3), F(1)], Fantasia: [F(1), F(5)], Neon: [F(3)], Realeza: [F(4)] };
    for (const k in T) if (WD6[k] && WD6[k].ft) WD6[k].ft.unshift(...T[k]);
  }
})();

// ---------- perucas novas (mesma linguagem de mechas do retrato) ----------
// coordenadas do retrato (56×56); y negativo ou maior que 55 só aparece na boneca de corpo inteiro
function hair27(ws, c) {
  const { lock, curl, both, wav, longSide, ellF, CX } = c,
    R = { U: null, T: 5 };
  switch (ws - HAIR27) {
    case 0: // blowout anos 80: volume armado, pontas viradas para fora
      R.U = (u, v) => ellF(CX, 18, 26, 24)(u, v) && v < 46;
      R.T = 0;
      for (let a = 0; a < 15; a++) {
        const t = Math.PI * (0.96 + a / 14 * 1.08);
        curl(CX + Math.cos(t) * 22, 18 + Math.sin(t) * 21, 5.6, 1, { shine: a % 3 == 0 });
      }
      for (let a = 0; a < 7; a++) curl(CX - 15 + a * 5, -4 + Math.abs(a - 3) * 2.2, 4.4, 1, { shine: a < 3 });
      both([[24, 3], [14, 7], [7, 16], [4, 28], [6, 38], [3, 44]], 7, 4, 1);
      both([[26, 3], [18, 6], [12, 13], [9, 22], [8, 31], [5, 37]], 5.5, 3, 6, { shine: 1 });
      both([[22, 6], [15, 11], [11, 20], [11, 30], [9, 40], [5, 45]], 5, 3, 6);
      both([[27.5, 4], [22, 6], [18, 10], [15, 16]], 5, 3.5, 6, { shine: 1 });
      R.nb = 1;
      break;
    case 1: // wolf cut: camadas picotadas e franja cortina
      R.U = (u, v) => ellF(CX, 20, 17, 16)(u, v) || (v > 20 && v < 45 && Math.abs(u - CX) < 17.5);
      R.T = 4;
      both([[23, 5], [14, 10], [11, 22], [11, 34], [12, 45]], 5.5, 3, 1);
      [[13, 12, 9, 21], [12, 20, 8, 30], [12, 28, 9, 38], [13, 35, 10, 46]].forEach(([x0, y0, x1, y1], i) => both([[x0 + 3, y0 - 4], [x0, y0], [x1, y1]], 4.5, 1.2, 6, { shine: i == 0 }));
      both([[26, 4], [20, 6], [16, 10], [14, 15]], 5, 2, 6, { shine: 1 });
      both([[27.5, 6], [24, 9], [20, 14], [18, 20]], 4, 1.5, 6);
      both([[26, 6], [21, 8], [17, 12], [17, 17]], 3.5, 1.5, 6);
      R.nb = 1;
      break;
    case 2: {
      // bob geométrico assimétrico: corte reto em diagonal e franja em régua
      const ln = (u) => 42 - (u - 10) * (12 / 36);
      R.U = (u, v) => (ellF(CX, 20, 16.5, 15.5)(u, v) || v > 20) && Math.abs(u - CX) < 17 && v < ln(u) && v > 3;
      R.T = 5;
      lock([[24, 4], [15, 9], [11, 18], [11, 30], [11, 41]], 6, 6, 1, { blunt: 1 });
      lock([[26, 4], [17, 8], [14, 16], [14, 28], [15, 40]], 5, 5, 6, { blunt: 1, shine: 1 });
      lock([[31, 4], [40, 8], [43, 16], [43, 24], [43, 30]], 6, 6, 1, { blunt: 1 });
      lock([[30, 4], [38, 8], [41, 15], [41, 22], [41, 29]], 5, 5, 6, { blunt: 1, shine: 1 });
      for (let x = 17.5; x <= 38; x += 3) lock([[x, 5], [x, 15]], 3.6, 3.6, 6, { blunt: 1, shine: x < 24 });
      R.nb = 1;
      break;
    }
    case 3: // cachos gigantes: espirais enormes que descem até a cintura
      R.U = (u, v) => (ellF(CX, 24, 24, 23)(u, v) && v < 50) || (v >= 24 && v < 60 && Math.abs(u - CX) < 23 && Math.abs(u - CX) > 10);
      R.T = 0;
      for (let a = 0; a < 15; a++) {
        const t = Math.PI * (0.98 + (a / 14) * 1.04);
        curl(CX + Math.cos(t) * 20, 23 + Math.sin(t) * 19, 5.2, 1, { shine: a % 2 == 0 });
      }
      [5, 8.5].forEach((bx, j) => {
        for (let y = 26 + j * 2.5; y < 96; y += 6.2) {
          curl(bx + Math.sin(y * 0.3) * 1.2, y, 4.6, j ? 6 : 1, { shine: j && y % 2 < 1 });
          curl(55 - bx - Math.sin(y * 0.3) * 1.2, y, 4.6, j ? 6 : 1);
        }
      });
      both([[26, 4], [19, 7], [15, 12], [14, 18]], 5, 3.5, 6, { shine: 1 });
      R.nb = 1;
      break;
    case 4: // bicolor: risca no meio, cada lado de uma cor (a segunda é a da sombra)
      R.U = (u, v) => ellF(CX, 21, 15.5, 15.5)(u, v) || (v > 21 && v < 56 && Math.abs(u - CX) < 16);
      R.T = 5;
      R.split = 1;
      longSide(56);
      both([[11, 46], [11, 64], [13, 80]], 5.5, 2, 6, { shine: 1 });
      both([[27.5, 5], [23, 7], [18, 11], [15, 18]], 4.5, 3, 6, { shine: 1 });
      R.nb = 1;
      break;
    case 5: {
      // torre escultural: laterais lisas e uma torre com anéis dourados
      R.U = (u, v) => (ellF(CX, 20, 14.5, 14)(u, v) && v < 25) || (Math.abs(u - CX) < 7.5 + v * 0.08 && v < 10 && v > -22);
      R.T = -1;
      both([[18, 22], [16, 14], [20, 8], [26, 5]], 4.5, 4, 6, { shine: 1 });
      both([[21, 16], [23, 10], [27.5, 7]], 4, 3, 6);
      lock([[CX - 3, 9], [CX - 3, -20]], 5, 4, 1, { blunt: 1, shine: 1 });
      lock([[CX + 3, 9], [CX + 3, -20]], 5, 4, 1, { blunt: 1 });
      R.deco = [];
      for (const y of [4, -4, -12, -20]) for (let x = 19; x <= 36; x++) if (Math.abs(x + 0.5 - CX) < 7.2 + y * 0.08) R.deco.push([x, y, x < CX ? "#fff2a8" : "#ffcf3a"]);
      R.nb = 1;
      break;
    }
    case 6: // chamas: penteado alto em forma de fogueira (19.3: antes as pontas abriam para os lados e pareciam chifres)
      R.U = (u, v) => ellF(CX, 21, 16, 15)(u, v) && v < 32;
      R.T = -1;
      both([[18, 26], [15, 16], [19, 9], [25, 6]], 5, 4, 6, { shine: 1 });
      [-9, -5, -1.6, 1.6, 5, 9].forEach((dx, i) => {
        const tip = -2 - (10 - Math.abs(dx)) * 1.35,
          x0 = CX + dx * 0.95;
        // chama de fora (cor do cabelo), curvando para o centro, e miolo menor na cor da sombra
        lock(wav([[x0, 9], [x0 + dx * 0.12, 2], [CX + dx * 0.72, tip * 0.55], [CX + dx * 0.42, tip]], 1, 0.7, i), 6.2, 1, 1, { shine: i < 3 });
        lock([[x0, 7], [CX + dx * 0.78, tip * 0.4], [CX + dx * 0.55, tip * 0.78]], 3, 0.8, 1, { alt: 1 });
      });
      R.nb = 1;
      break;
    case 7: // cristais: lascas facetadas apontando para cima
      R.U = (u, v) => ellF(CX, 20, 15, 14.5)(u, v) && v < 30;
      R.T = 0;
      [[-13, 4, -17, -8], [-8, 2, -10, -15], [-3, 1, -4, -18], [3, 1, 5, -17], [8, 2, 11, -14], [13, 4, 17, -7]].forEach(([a, b, c2, d], i) => lock([[CX + a, b + 6], [CX + c2, d]], 7, 1, 1, { shine: i % 2 == 0, alt: i == 2 || i == 3 }));
      both([[18, 24], [16, 15], [20, 9], [26, 6]], 4.5, 3.5, 6, { shine: 1 });
      R.deco = [[23, -14, "#ffffff"], [33, -12, "#ffffff"], [15, -8, "#ffffff"], [41, -6, "#ffffff"], [22, 2, "#ffffff"]];
      R.nb = 1;
      break;
    case 8: {
      // jardim: ondas longas com flores e folhas presas no cabelo
      R.U = (u, v) => ellF(CX, 21, 16.5, 16)(u, v) || (v > 21 && v < 52 && Math.abs(u - CX) < 17.5);
      R.T = 4;
      const wv = (pts, ph) => wav(pts, 2, 0.45, ph);
      both(wv([[24, 5], [16, 10], [12, 20], [11, 32], [12, 50]], 0), 6, 4, 1);
      both(wv([[25, 4], [18, 8], [14, 15], [13, 25], [14, 36], [15, 52], [16, 64]], 0.5), 5, 3, 6, { shine: 1 });
      R.deco = [];
      // 19.3: flores maiores (3×3) presas nas laterais, na altura das têmporas, onde aparecem no retrato e no boneco
      const fl = (x, y, cc) => {
        const cl = mixc(cc, "#ffffff", 0.45),
          cd = mixc(cc, "#5a1a40", 0.3);
        [[0, -1, cl], [-1, 0, cl], [1, 0, cd], [0, 1, cd], [-1, -1, cc], [1, -1, cc], [-1, 1, cc], [1, 1, cd]].forEach(([a2, b2, c3]) => R.deco.push([x + a2, y + b2, c3]));
        R.deco.push([x, y, "#ffcf3a"]);
      };
      [[11, 26], [16, 10], [39, 10], [44, 27], [12, 17], [43, 18]].forEach(([x, y]) => R.deco.push([x, y, "#3a9a4a"], [x + 1, y, "#2a7a3a"]));
      fl(13, 13, "#ff7ab8"), fl(19, 8, "#ffffff"), fl(36, 8, "#ffb0d8"), fl(42, 14, "#ff7ab8"), fl(12, 22, "#ffb0d8"), fl(43, 23, "#ffffff");
      break;
    }
    case 9: // rabos gigantes: dois rabos altos que descem até os joelhos
      R.U = (u, v) => ellF(CX, 20, 14.5, 14)(u, v) && v < 25;
      R.T = 4;
      both([[27.5, 5], [21, 7], [16, 12], [15, 19]], 5, 4, 6, { shine: 1 });
      both(wav([[11, 13], [6, 18], [3, 30], [4, 46], [6, 64], [5, 84], [7, 104]], 1.5, 0.18, 0), 10, 3, 6, { shine: 1 });
      both(wav([[12, 14], [8, 24], [7, 40], [9, 60], [8, 80]], 1.5, 0.18, 1), 5, 2, 6);
      R.deco = [[12, 12, "#ff2bd6"], [13, 12, "#ff2bd6"], [12, 13, "#ff6fb0"], [42, 12, "#ff2bd6"], [43, 12, "#ff2bd6"], [43, 13, "#ff6fb0"]];
      break;
  }
  return R;
}
