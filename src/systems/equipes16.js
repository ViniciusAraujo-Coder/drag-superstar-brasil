// 11.0 · EQUIPES: a prova decide o formato, as queens escolhem com quem, e o resultado cobra das duas pontas
// =====================================================================
//   1. FORMATO: EQ16F diz se a prova é individual, em dupla, coletiva ou híbrida, e por quê. Nada de sorteio.
//   2. FORMAÇÃO: capitãs se alternam, poder da vencedora anterior, sorteio da produção ou escolha livre.
//      Quem escolhe pesa amizade, talento para a prova e estratégia, conforme o temperamento (eq16Score).
//   3. NOTA: eq16Nota roda dentro de run(): a equipe tem nota própria (execução, coesão, sincronia, liderança,
//      criatividade, funções) e cada queen tem a contribuição dela. A coletiva puxa, mas não decide sozinha.
//   4. QUADRO: eq16Juri (no painel) e q16Quadro (a tabela da semana) explicam em frases, não só em números.
// Estado do episódio: S.t16 = { ep, fmt, por, modo, caps, nm, cor, ordem, motivo, ult, prim, r, i }.
// Os Bastidores (lounge16.js) leem S.t16 para saber quem tem contas a acertar.
// =====================================================================
const EQ16F = {
  "Design Challenge": ["ind", "Cada uma costura e assina o próprio look."],
  "Show de Imitações": ["ind", "Cada cadeira é uma personagem. Ninguém improvisa por você."],
  "Comedy Challenge": ["ind", "No roast o microfone é um só, e é seu."],
  Makeover: ["ind", "Cada queen transforma a própria convidada."],
  "Drag Família": ["ind", "Cada queen transforma alguém da própria família."],
  "Show de Talentos": ["ind", "O talento é seu, o palco também."],
  "Veneno na Língua": ["ind", "Resposta afiada não se divide."],
  "Acting Challenge": ["dup", "Novela se faz em cena de duas: a química das duas também vale nota."],
  "Cozinha da Diva": ["dup", "Uma cozinha, duas cozinheiras: ou se entendem, ou queimam."],
  Musical: ["col", "Musical é elenco: canto, dança e cena dependem de todas."],
  "Girl Group": ["col", "Um grupo, uma música, uma coreografia só."],
  "Escola de Samba": ["col", "Escola desfila junta: quem atravessa, atravessa todo mundo."],
  "Filme de Terror": ["col", "Um filme por equipe, com elenco, direção e sustos divididos."],
  "Comercial de TV": ["col", "Cada equipe grava um comercial do começo ao fim."],
  "Baile / Ball": ["hib", "Cada casa cria uma identidade, mas cada queen desfila os próprios looks."],
  "Lance sua Marca": ["hib", "A campanha é da equipe, mas cada uma apresenta a sua parte."],
};
const EQ16L = { ind: ["👤", "INDIVIDUAL"], dup: ["👯", "EM DUPLA"], col: ["👥", "COLETIVO"], hib: ["🧬", "HÍBRIDO"] };
const EQ16C = ["#ff4fa8", "#2fd4c4", "#ffd24a", "#9b7bff", "#ff8a3a"];
const EQ16N = ["Salto 20", "Cílio Duplo", "Laquê Forte", "Glitter Nº 5", "Paetê & Cia", "Peruca em Pé", "Batom Vermelho", "Plataforma"];
const E16 = { d: null, tk: 0 };
const eq16Tem = () => !!(S && S.t16 && S.t16.ep === S.ep && S.t16.fmt != "ind" && S.tm);
const eq16De = (k) => S.qs.filter((i) => S.tm && S.tm[i] === k);
const eq16Ks = () => [...new Set(S.qs.map((i) => S.tm[i]))].filter((k) => k != null).sort();
const eq16V = (i) => (i === S.me ? "você" : nm1(i));
const eq16Lista = (L) => {
  const n = L.map(eq16V);
  return n.length < 2 ? n[0] || "" : n.slice(0, -1).join(", ") + " e " + n[n.length - 1];
};
function eq16Selo() {
  const T = S && S.t16;
  return T && T.ep === S.ep ? " · " + EQ16L[T.fmt][1] : "";
}

// ---------- 1 · o formato ----------
function eq16Plan() {
  const e = ce(),
    n = S.qs.length;
  S.tm = null;
  S.fmt = "solo";
  S.t16 = null;
  if (e.f) return 0;
  let [fmt, por] = EQ16F[e.t] || ["ind", "Cada uma por si."];
  if (fmt != "ind" && n < 4) (fmt = "ind"), (por = "Com o elenco deste tamanho, cada uma defende a própria coroa.");
  S.t16 = { ep: S.ep, fmt, por };
  if (fmt == "ind") return 0;
  const nt = fmt == "dup" ? Math.floor(n / 2) : e.t == "Girl Group" && n >= 9 ? 3 : 2,
    tam = Array.from({ length: nt }, (_, k) => Math.floor(n / nt) + (k < n % nt ? 1 : 0));
  // quem venceu a prova passada, se ainda estiver aqui
  const pv = S.ep > 0 ? S.qs.find((i) => (S.hist[i] || [])[S.ep - 1] == "WIN") : null,
    r = Math.random(),
    H = S.eqH || [];
  let modo;
  if (fmt == "dup") modo = pv != null && r < 0.4 ? "poder" : r < 0.62 ? "sorteio" : "livre";
  else if (S.mw === S.me && !S.spec) modo = "capitas";
  else modo = pv != null && r < 0.24 ? "poder" : r < 0.36 ? "sorteio" : r < 0.52 && nt == 2 ? "livre" : "capitas";
  if (modo != "capitas" && modo === H[H.length - 1]) modo = fmt == "dup" ? (modo == "livre" ? "sorteio" : "livre") : "capitas";
  S.eqH = H.concat(modo).slice(-4);
  Object.assign(S.t16, { modo, tam, caps: {}, nm: {}, cor: {}, ordem: [], motivo: {}, pv });
  const nms = EQ16N.slice().sort(() => Math.random() - 0.5);
  tam.forEach((_, k) => {
    S.t16.nm[k] = nms[k];
    S.t16.cor[k] = EQ16C[k % EQ16C.length];
  });
  S.fmt = fmt == "dup" ? "duplas" : "equipes";
  return S.t16;
}

// ---------- 2 · quem escolhe quem ----------
// afinidade de a por b, de -1 a 1 (relação com a jogadora, clima entre as outras, alianças e rivalidades)
function eq16Af(a, b) {
  if (a === b) return 0;
  const o = a === S.me ? b : b === S.me ? a : null;
  let v = o != null ? (S.rel[o] - 430) / 380 + (S.ally[o] ? 0.35 : 0) + ((S.rom[o] || 0) >= 70 ? 0.4 : 0) - (S.riv === o ? 0.5 : 0) : qlQv(a, b) / 70 + (psHas(S.pa, a, b) ? 0.5 : 0) - (psHas(S.pr, a, b) ? 0.7 : 0) + psComp(a, b) * 0.05;
  return Math.max(-1, Math.min(1, v));
}
// aptidão para a prova desta semana, de -1 a 1
function eq16Fit(i) {
  const w = ce().w || {},
    v = Object.keys(w).reduce((a, k) => a + (Q[i].s[k] || 50) * w[k], 0);
  return Math.max(-1, Math.min(1, (v - 58) / 22));
}
// [peso da amizade, peso do talento, peso do palpite]
const EQ16T = { doce: [0.9, 0.35, 0.15], raiz: [0.65, 0.6, 0.15], festeira: [0.8, 0.35, 0.3], dramática: [0.85, 0.35, 0.25], vaidosa: [0.35, 0.95, 0.15], misteriosa: [0.25, 1, 0.2], debochada: [0.55, 0.65, 0.25], caótica: [0.5, 0.4, 0.7] };
function eq16Score(cap, x) {
  const [a, f, l] = EQ16T[psT(cap)] || EQ16T.raiz;
  return { a: eq16Af(cap, x) * a, f: eq16Fit(x) * f, t: eq16Af(cap, x) * a + eq16Fit(x) * f + R(-l, l) };
}
// melhor escolha da capitã e o motivo dela
function eq16Quer(cap, pool) {
  const L = pool.map((x) => Object.assign({ x }, eq16Score(cap, x))).sort((p, q) => q.t - p.t),
    b = L[0],
    m = pool.length == 1 ? "sobra" : eq16Af(cap, b.x) <= -0.35 ? "estrategia" : b.a > b.f && b.a > 0.12 ? "amizade" : b.f > 0.1 ? "talento" : "palpite";
  return { x: b.x, m };
}
const EQ16FALA = {
  amizade: ["{x}, vem comigo. Eu confio em você.", "Nem pensei duas vezes: {x}.", "Quero a {x} do meu lado."],
  talento: ["{x}. Para esta prova, eu preciso de você.", "Eu quero ganhar. Então eu quero a {x}.", "{x}, essa prova tem a sua cara."],
  estrategia: ["A gente não se ama, {x}. Mas você entrega.", "{x}. Prefiro você na minha equipe do que contra ela.", "Negócios são negócios: {x}."],
  palpite: ["Hum… {x}. É um palpite.", "Vou de {x}. Me surpreenda.", "{x}, bora ver no que dá."],
  sobra: ["Então… {x}. Bem-vinda à equipe.", "Sobrou a {x}. Vem, a gente se vira.", "{x}, você fecha a nossa equipe."],
};
const EQ16RE = {
  boa: { doce: "Ai, que alívio! Vamos juntas!", raiz: "Fechou. Vamos trabalhar.", festeira: "EQUIPE DOS SONHOS!", dramática: "Eu SABIA que era você!", vaidosa: "Boa escolha. A melhor, aliás.", misteriosa: "Era o que eu esperava.", debochada: "Bom gosto você tem, amor.", caótica: "UHUL! Quebrei a unha de alegria!" },
  ok: { doce: "Vou dar o meu melhor, prometo.", raiz: "Tá bom. Me diz o que fazer.", festeira: "Bora, equipe!", dramática: "O destino falou.", vaidosa: "Vocês estão com sorte.", misteriosa: "Interessante.", debochada: "Tá, né. Vamos.", caótica: "Peraí, qual equipe? Tá!" },
  ruim: { doce: "Ah… tá bom. Oi, gente.", raiz: "Trabalho é trabalho.", festeira: "Ih… vai ser animado.", dramática: "Isso é um castigo?", vaidosa: "Com ela? Sério?", misteriosa: "…Anotado.", debochada: "Que delícia. Só que não.", caótica: "Vai dar ruim! Amei!" },
  ult: { doce: "Tudo bem… alguém tinha que ser a última.", raiz: "Já fui a última antes. Não costumo terminar assim.", festeira: "Deixaram o melhor pro fim, né? …Né?", dramática: "A ÚLTIMA. Eu nunca vou esquecer isso.", vaidosa: "Última? Vocês não entendem nada de talento.", misteriosa: "Eu vou lembrar da ordem.", debochada: "Última? Tá anotado, amor. Com caneta permanente.", caótica: "EU FIQUEI POR ÚLTIMO?! Tá. TÁ BOM." },
};
const eq16Re = (i, k) => EQ16RE[k][psT(i)] || EQ16RE[k].raiz;

// pôr alguém numa equipe, com as consequências sociais
function eq16Poe(k, x, por, m) {
  const D = E16.d,
    T = S.t16;
  D.t[k].push(x);
  D.pool = D.pool.filter((i) => i !== x);
  if (por == null) return;
  const n = T.ordem.length,
    ult = !D.pool.length;
  T.ordem.push(x);
  T.motivo[x] = { por, m, n: n + 1, ult: ult ? 1 : 0 };
  const d = n == 0 ? 25 : ult ? -18 : m == "amizade" ? 12 : 0;
  if (n == 0) T.prim = { i: x, por };
  if (ult && T.ordem.length > 2) {
    T.ult = { i: x, por };
    if (x === S.me) S.mo = Math.max(0, S.mo - 4);
  }
  if (d) {
    if (por === S.me) S.rel[x] = bdCl(S.rel[x] + d, 0, 1000);
    else if (x === S.me) S.rel[por] = bdCl(S.rel[por] + d, 0, 1000);
    else qlQd(por, x, Math.round(d / 2));
  }
}
function eq16Fecha() {
  const D = E16.d,
    T = S.t16;
  S.tm = {};
  D.t.forEach((L, k) => L.forEach((i) => (S.tm[i] = k)));
  // amiga ou aliada que a jogadora deixou passar para a outra equipe
  if (T.caps && Object.values(T.caps).includes(S.me)) {
    const k = S.tm[S.me];
    T.pret = T.ordem.filter((x) => S.tm[x] !== k && eq16Af(S.me, x) > 0.55 && T.motivo[x].n > 2);
    T.pret.forEach((x) => (S.rel[x] = bdCl(S.rel[x] - 35, 0, 1000)));
  }
}
// quem está de fora assiste: tudo resolvido sem telas
function eq16Auto() {
  eq16Monta();
  while (E16.d.pool.length) eq16Passo(1);
  eq16Fecha();
  E16.d = null;
}
// prepara a formação: capitãs, reserva e a ordem das vezes
function eq16Monta() {
  const T = S.t16,
    nt = T.tam.length,
    D = (E16.d = { t: T.tam.map(() => []), pool: S.qs.slice(), vez: [], st: "abre", rec: [], msg: "", fala: null });
  E16.tk++;
  if (T.modo == "capitas") {
    const oth = S.qs.filter((i) => i !== S.mw),
      nota = (i) => S.fame[i] + trkV(i) * 14 + (Q[i].s.atu + Q[i].s.pas) / 6 + (i === S.pv ? 10 : 0) + R(0, 30),
      caps = [S.mw >= 0 && syIn(S.mw) ? S.mw : P(S.qs)].concat(oth.sort((a, b) => nota(b) - nota(a))).filter((x, k, L) => L.indexOf(x) == k).slice(0, nt);
    caps.forEach((c, k) => {
      T.caps[k] = c;
      eq16Poe(k, c);
    });
    // vai e volta (0,1,1,0,0,1…): quem escolheu primeiro não escolhe duas vezes seguidas o melhor
    for (let r = 0; D.vez.length < D.pool.length && r < 12; r++) (r % 2 ? caps.map((_, k) => nt - 1 - k) : caps.map((_, k) => k)).forEach((k) => D.vez.filter((z) => z == k).length + 1 < T.tam[k] && D.vez.push(k));
  } else if (T.modo == "poder") {
    T.caps[0] = T.pv;
    eq16Poe(0, T.pv);
    if (T.fmt == "dup") {
      // a vencedora escolhe a parceira e depois casa as outras
      for (let k = 0; k < nt; k++) for (let n = k ? 0 : 1; n < T.tam[k]; n++) D.vez.push(k);
    } else for (let n = 1; n < T.tam[0]; n++) D.vez.push(0);
  } else if (T.modo == "sorteio") {
    T.sorte = 1;
  } else if (T.fmt != "dup") {
    // livre: duas lideranças naturais, as que menos se bicam, puxam cada uma o seu lado
    const o = S.qs.filter((i) => i !== S.me);
    let b = null;
    o.forEach((a, x) => o.slice(x + 1).forEach((c) => {
      const v = eq16Af(a, c) - (S.fame[a] + S.fame[c]) / 200 + R(0, 0.3);
      if (!b || v < b.v) b = { a, c, v };
    }));
    [b.a, b.c].forEach((c, k) => {
      T.caps[k] = c;
      eq16Poe(k, c);
    });
  }
}
// um passo automático; devolve { k, x, por, m } do que aconteceu. tudo=1: escolhe também pela jogadora
function eq16Passo(tudo) {
  const D = E16.d,
    T = S.t16,
    vaga = (k) => D.t[k].length < T.tam[k];
  let k, x, por, m;
  if (T.modo == "sorteio") {
    x = P(D.pool);
    k = T.fmt == "dup" ? D.t.findIndex((_, z) => vaga(z)) : P(D.t.map((_, z) => z).filter(vaga));
    por = null;
    m = "sorteio";
  } else if (T.modo == "livre") {
    if (T.fmt == "dup") {
      k = D.t.findIndex((_, z) => vaga(z));
      const L = D.t[k];
      if (!L.length) x = D.pool.filter((i) => tudo || i !== S.me).sort((a, b) => S.fame[b] - S.fame[a])[0];
      else x = D.pool.filter((i) => tudo || i !== S.me).sort((a, b) => eq16Af(L[0], b) - eq16Af(L[0], a))[0];
      if (x == null) x = D.pool[0];
      m = L.length && eq16Af(L[0], x) > 0.1 ? "amizade" : "sobra";
    } else {
      const c = D.pool.filter((i) => tudo || i !== S.me);
      x = c.sort((a, b) => Math.abs(eq16Af(b, T.caps[0]) - eq16Af(b, T.caps[1])) - Math.abs(eq16Af(a, T.caps[0]) - eq16Af(a, T.caps[1])))[0];
      if (x == null) x = D.pool[0];
      const af = (z) => eq16Af(x, T.caps[z]) + R(-0.15, 0.15);
      k = [0, 1].filter(vaga).sort((p, q) => af(q) - af(p))[0];
      m = "amizade";
    }
    por = null;
  } else {
    k = D.vez.length ? D.vez.shift() : D.t.findIndex((_, z) => vaga(z));
    const cap = T.caps[k] != null ? T.caps[k] : T.modo == "poder" ? T.caps[0] : null;
    if (T.modo == "poder" && k != 0 && T.fmt != "dup") {
      x = D.pool[0];
      m = "resto";
      por = null;
    } else {
      const q = eq16Quer(cap, D.pool);
      x = q.x;
      m = q.m;
      por = cap;
    }
  }
  eq16Poe(k, x, por, m);
  if (por == null) S.t16.motivo[x] = { por: null, m };
  return { k, x, por, m };
}
// a vez é da jogadora?
function eq16Minha() {
  const D = E16.d,
    T = S.t16;
  if (!D.pool.length || S.spec) return 0;
  if (T.modo == "capitas" || T.modo == "poder") {
    if (!D.vez.length) return 0;
    const c = T.caps[D.vez[0]] != null ? T.caps[D.vez[0]] : T.modo == "poder" ? T.caps[0] : null;
    return c === S.me ? 1 : 0;
  }
  if (T.modo == "livre") {
    if (T.fmt == "dup") return D.pool.includes(S.me) ? 1 : 0; // você convida primeiro
    return D.pool.includes(S.me) && D.pool.length <= Math.ceil((S.qs.length - 2) / 2) ? 2 : 0;
  }
  return 0;
}

// ---------- a cena ----------
const eq16X = (k, n, tot) => {
  const nt = S.t16.tam.length;
  if (S.t16.fmt == "dup") {
    const w = 280 / nt;
    return Math.round(20 + w * (k + 0.5) + (n - (tot - 1) / 2) * Math.min(30, w / 2));
  }
  if (nt == 3) return Math.round([52, 160, 268][k] + (n - (tot - 1) / 2) * 25);
  return Math.round(k ? 306 - n * 27 : 14 + n * 27);
};
function eq16Lugar() {
  const D = E16.d;
  if (!WD || WD.cfg.kind != "eq16") return;
  const ir = (i, x, y) => {
    const e = WD.ents.find((q) => q.id === i);
    if (!e || (e.tx == x && e.ty == y)) return;
    e.tx = x;
    e.ty = y;
    e.fd = 0;
    e.spd = 95;
    e.path = [[x, y]];
  };
  D.t.forEach((L, k) => L.forEach((i, n) => ir(i, eq16X(k, n, S.t16.tam[k]), 146)));
  D.pool.forEach((i, n) => ir(i, lineX(D.pool.length, n, 28), 100));
}
SCENES.eq16 = function () {
  const n = S.qs.length;
  world({
    kind: "eq16",
    cine: 1,
    bg: bgStage,
    fx: (X, t, W) => {
      fxStage(X, t, W);
      const D = E16.d;
      if (!D) return;
      // a marca colorida de cada equipe no chão
      D.t.forEach((L, k) =>
        L.forEach((_, z) => {
          const x = eq16X(k, z, S.t16.tam[k]);
          s4PEll(X, x, 146, 13, 4, S.t16.cor[k]);
          s4PEll(X, x, 146, 10, 3, shd(S.t16.cor[k], -2));
        }),
      );
      const c = eq16Alvo();
      if (c != null) {
        const e = W.ents.find((q) => q.id === c);
        if (e) s4Pool(X, e.x, e.y, 26, 9, "#ffd24a", 0.5);
      }
    },
    top: topStage,
    ents: S.qs.map((i, k) => qE(i, { x: lineX(n, k, 28), y: 100, fixed: 1, dir: 0, tag: 1, emo: () => eq16Emo(i) })),
    tap: (x, y, W) => {
      const D = E16.d;
      if (!D || D.st != "vez" || eq16Minha() != 1) return;
      const e = W.ents.find((q) => D.pool.includes(q.id) && Math.abs(q.x - x) < 13 && y > q.y - 64 && y < q.y + 4);
      if (e) eq16Esc(e.id);
    },
    onKey: eq16Tecla,
    onE: () => eq16Tecla("e"),
    btn: 1,
  });
};
// quem está escolhendo agora
function eq16Alvo() {
  const D = E16.d,
    T = S.t16;
  if (!D || !D.vez.length) return null;
  return T.caps[D.vez[0]] != null ? T.caps[D.vez[0]] : T.modo == "poder" ? T.caps[0] : null;
}
function eq16Emo(i) {
  const D = E16.d,
    T = S.t16;
  if (!D || !T || !T.caps) return "";
  if (D.emo && D.emo[i]) return D.emo[i];
  if (Object.values(T.caps).includes(i)) return "👑";
  if (D.pool.includes(i) && T.modo != "sorteio" && T.ordem.length > 1) return D.pool.length <= 2 ? "😰" : D.pool.length <= 4 && (i * 7 + T.ordem.length) % 3 == 0 ? "😬" : "";
  return "";
}

// ---------- o painel ----------
const eq16Cab = () => {
  const T = S.t16,
    l = EQ16L[T.fmt];
  return `<div class="dhd e16-h"><span>${l[0]} Desafio ${l[1].toLowerCase()}</span> · ${ce().t}</div>`;
};
const EQ16AB = {
  capitas: (T) => `${eq16Lista(Object.values(T.caps))[0].toUpperCase() + eq16Lista(Object.values(T.caps)).slice(1)} ${"são as capitãs"}. Elas escolhem uma de cada vez.`,
  poder: (T) => `${T.pv === S.me ? "Você venceu" : nm1(T.pv) + " venceu"} a prova passada e ganhou um poder: ${T.fmt == "dup" ? "decidir todas as duplas" : "montar a própria equipe. As que sobrarem formam a outra"}.`,
  sorteio: () => "Desta vez ninguém escolhe: a produção sorteia.",
  livre: (T) => (T.fmt == "dup" ? "Cada uma convida quem quiser. Quem é convidada pode dizer não." : `${nm1(T.caps[0])} e ${nm1(T.caps[1])} puxam cada uma o seu lado. As outras escolhem onde ficar.`),
};
function eq16Abre() {
  gm("dock");
  eq16Monta();
  scene("eq16", 0, 1);
  eq16Lugar();
  const T = S.t16;
  E16.d.st = "abre";
  A.innerHTML = `${eq16Cab()}<p class=e16-por>${T.por}</p><p class=e16-t>${EQ16AB[T.modo](T)}</p><div class=c><button class=btn onclick="eq16Go()">${T.modo == "sorteio" ? "🎲 Sortear" : "👥 Formar as equipes"} ▸</button></div>`.replace("Formar as equipes", T.fmt == "dup" ? "Formar as duplas" : "Formar as equipes");
  if (T.modo == "capitas" && Object.values(T.caps).includes(S.me)) say(S.me, S.mw === S.me ? "Venci a mini, então eu começo." : "Eu, capitã? Então vamos.", 600);
}
function eq16Go() {
  const D = E16.d;
  if (!D || D.st == "fim") return;
  D.st = "vez";
  if (!D.pool.length) return eq16Fim();
  const me = eq16Minha();
  if (me) return eq16Vez(me);
  // vez de outra pessoa: um instante de suspense e a escolha
  const c = eq16Alvo(),
    tk = ++E16.tk,
    T = S.t16,
    du = D.pool.length == 2 && T.modo == "capitas";
  A.innerHTML = `${eq16Cab()}<p class=e16-t>${T.modo == "sorteio" ? "O próximo nome é…" : c != null ? `${nm1(c)} está escolhendo…` : "As queens vão se juntando…"}${du ? ` <b class=e16-du>Sobraram ${eq16Lista(D.pool)}.</b>` : ""}</p>${eq16Placar()}<div class=c><button class="btn ghost sm" onclick="eq16Pula()">Pular ⏩</button></div>`;
  if (du && qlMotion()) camZoom(1.25, 160, 74, 2.2);
  setTimeout(() => {
    if (tk !== E16.tk || !E16.d) return;
    eq16Conta(eq16Passo());
    setTimeout(() => tk === E16.tk && E16.d && eq16Go(), T.modo == "sorteio" ? 900 : 2100);
  }, du ? 1900 : T.modo == "sorteio" ? 500 : 1000);
}
// mostra a escolha que acabou de acontecer
function eq16Conta(r) {
  const T = S.t16,
    D = E16.d,
    ult = !D.pool.length && T.ordem.length > 2 && r.por != null;
  eq16Lugar();
  typeof snd == "function" && snd("tick");
  const nm = eq16V(r.x),
    txt = r.por != null ? `${r.por === S.me ? "Você chama" : nm1(r.por) + " chama"} <b>${nm}</b>` : T.modo == "sorteio" ? `<b>${nm[0].toUpperCase() + nm.slice(1)}</b> → ${T.fmt == "dup" ? "dupla " + (r.k + 1) : T.nm[r.k]}` : r.m == "resto" ? `<b>${nm[0].toUpperCase() + nm.slice(1)}</b> vai para a outra equipe` : `<b>${nm[0].toUpperCase() + nm.slice(1)}</b> ${T.fmt == "dup" ? "forma uma dupla" : "vai com " + nm1(T.caps[r.k])}`;
  const p = $("#app .e16-t") || null;
  if (p) p.innerHTML = txt + ".";
  const b = $("#app .e16-pl");
  if (b) b.outerHTML = eq16Placar();
  if (r.por != null && r.por !== S.me) {
    const L = EQ16FALA[r.m];
    say(r.por, L[(r.x + T.ordem.length) % L.length].replace(/\{x\}/g, nm1(r.x)), 1);
  }
  const lid = r.por != null ? r.por : T.caps[r.k],
    af = lid != null && lid !== r.x ? eq16Af(r.x, lid) : 0;
  const k = ult ? "ult" : af > 0.35 ? "boa" : af < -0.3 ? "ruim" : "ok";
  D.emo = D.emo || {};
  D.emo[r.x] = { ult: "🥺", boa: "🤩", ruim: "😒", ok: "" }[k];
  if (r.x !== S.me && (T.modo != "sorteio" || k != "ok")) say(r.x, eq16Re(r.x, k), r.por != null && r.por !== S.me ? 1100 : 300);
  if (ult && r.x === S.me) say(S.me, "…a última.", 1100);
}
function eq16Placar() {
  const D = E16.d,
    T = S.t16;
  return `<div class="e16-pl${T.fmt == "dup" ? " dup" : ""}">${D.t.map((L, k) => `<div class=e16-eq style="--c:${T.cor[k]}"><b>${T.fmt == "dup" ? "Dupla " + (k + 1) : T.nm[k]}</b><span>${L.map((i) => (Object.values(T.caps).includes(i) && T.caps[k] === i ? "👑 " : "") + (i === S.me ? "<em>você</em>" : nm1(i))).join(", ") || "…"}</span></div>`).join("")}</div>`;
}
// estrelas de aptidão, de 1 a 5
const eq16Es = (i) => {
  const n = Math.max(1, Math.min(5, Math.round((eq16Fit(i) + 1) * 2 + 1)));
  return `<i class=e16-es aria-label="aptidão ${n} de 5">${"★".repeat(n)}<s>${"★".repeat(5 - n)}</s></i>`;
};
function eq16Vez(t) {
  const D = E16.d,
    T = S.t16;
  E16.tk++;
  D.sel = 0;
  if (t == 2) {
    // escolher o lado
    A.innerHTML = `${eq16Cab()}<p class=e16-t>De que lado <b>você</b> fica?</p><div class="e16-gr dois">${[0, 1].map((k) => `<button type=button class="e16-c lado${D.t[k].length >= T.tam[k] ? " off" : ""}" ${D.t[k].length >= T.tam[k] ? "disabled" : ""} style="--c:${T.cor[k]}" onclick="eq16Lado(${k})"><b>${T.nm[k]}</b><span class=e16-av>${D.t[k].map((i) => av(Q[i], 40)).join("")}</span><small>${D.t[k].length >= T.tam[k] ? "Equipe cheia" : `👑 ${nm1(T.caps[k])} · ${rl(T.caps[k])}`}</small></button>`).join("")}</div>`;
    return eq16Marca();
  }
  const cap = T.modo != "livre",
    k = cap ? D.vez[0] : D.t.findIndex((L, z) => L.length < T.tam[z]),
    par = T.modo == "poder" && T.fmt == "dup" && k > 0,
    L = D.pool.filter((i) => i !== S.me);
  const tt = !cap ? "Quem <b>você</b> convida para a dupla?" : par ? (D.t[k].length ? `Quem forma dupla com <b>${eq16Lista(D.t[k])}</b>?` : `Dupla ${k + 1}: quem começa?`) : T.fmt == "dup" ? "Escolha a <b>sua</b> parceira." : `<b>Sua vez, capitã.</b> Quem entra na ${T.nm[k]}?`;
  A.innerHTML = `${eq16Cab()}<p class=e16-t>${tt}${D.rec.length ? ` <small>${D.fala || ""}</small>` : ""}</p><div class=e16-gr>${L.map((i) => `<button type=button class="e16-c${D.rec.includes(i) ? " off" : ""}" ${D.rec.includes(i) ? "disabled" : ""} onclick="eq16Esc(${i})">${av(Q[i], 48)}<b>${nm1(i)}</b>${eq16Es(i)}<small>${rl(i)}</small></button>`).join("")}</div><p class=e16-lg>★ aptidão para ${ce().t} · abaixo, como ela está com você</p>`;
  eq16Marca();
}
function eq16Marca() {
  const L = A.querySelectorAll ? [...A.querySelectorAll(".e16-c:not([disabled])")] : [];
  if (!L.length) return;
  const D = E16.d;
  D.sel = ((D.sel % L.length) + L.length) % L.length;
  L.forEach((b, k) => b.classList.toggle("on", k == D.sel));
  L[D.sel].scrollIntoView({ block: "nearest" });
}
function eq16Tecla(k) {
  const D = E16.d;
  if (!D) return 0;
  const ok = k == "e" || k == " " || k == "enter",
    L = [...A.querySelectorAll(".e16-c:not([disabled])")];
  if (L.length) {
    if (/^arrow(left|up)$|^[aw]$/.test(k)) D.sel--;
    else if (/^arrow(right|down)$|^[sd]$/.test(k)) D.sel++;
    else if (ok) return L[D.sel].click(), 1;
    else return 0;
    eq16Marca();
    return 1;
  }
  if (!ok) return 0;
  const b = A.querySelector(".btn");
  if (b) b.click();
  return 1;
}
function eq16Esc(x) {
  const D = E16.d,
    T = S.t16;
  if (!D || D.st != "vez" || eq16Minha() != 1 || !D.pool.includes(x) || D.rec.includes(x) || x === S.me) return;
  if (T.modo == "livre") {
    // convite: ela pode recusar (nunca duas vezes seguidas)
    const p = 0.62 + eq16Af(S.me, x) * 0.55 + eq16Fit(S.me) * 0.15;
    if (Math.random() > p && D.rec.length < 2 && D.pool.length > 3) {
      D.rec.push(x);
      S.rel[x] = bdCl(S.rel[x] - 5, 0, 1000);
      D.fala = `${nm1(x)} disse não.`;
      say(x, P(["Obrigada, mas eu já tinha outra pessoa em mente.", "Hum… acho que a gente não combina nessa prova.", "Não me leva a mal, mas hoje não."]), 1);
      snd("miss");
      return eq16Vez(1);
    }
    const k = D.t.findIndex((L, z) => !L.length);
    eq16Poe(k, S.me);
    eq16Poe(k, x);
    T.motivo[x] = { por: S.me, m: "convite" };
    S.rel[x] = bdCl(S.rel[x] + 15, 0, 1000);
    eq16Conta({ k, x, por: S.me, m: "amizade" });
  } else {
    const k = D.vez.shift(),
      m = D.pool.length == 1 ? "sobra" : eq16Af(S.me, x) > 0.35 ? "amizade" : eq16Fit(x) > 0.25 ? "talento" : "palpite";
    eq16Poe(k, x, S.me, m);
    eq16Conta({ k, x, por: S.me, m });
  }
  D.st = "conta";
  const tk = ++E16.tk;
  A.innerHTML = `${eq16Cab()}<p class=e16-t>${T.modo == "livre" ? `<b>${nm1(x)}</b> aceitou! Vocês são uma dupla.` : `Você chama <b>${nm1(x)}</b>.`}</p>${eq16Placar()}`;
  setTimeout(() => tk === E16.tk && E16.d && eq16Go(), 2600);
}
function eq16Lado(k) {
  const D = E16.d;
  if (!D || D.st != "vez" || D.t[k].length >= S.t16.tam[k]) return;
  D.st = "conta";
  eq16Poe(k, S.me);
  const c = S.t16.caps[k],
    o = S.t16.caps[1 - k];
  S.rel[c] = bdCl(S.rel[c] + 25, 0, 1000);
  if (S.rel[o] > 600) S.rel[o] = bdCl(S.rel[o] - 25, 0, 1000);
  S.t16.motivo[S.me] = { por: null, m: "livre" };
  eq16Lugar();
  say(c, eq16Re(c, eq16Af(c, S.me) < -0.3 ? "ruim" : "boa"), 1);
  A.innerHTML = `${eq16Cab()}<p class=e16-t>Você ficou com a <b>${S.t16.nm[k]}</b>.</p>${eq16Placar()}`;
  const tk = ++E16.tk;
  setTimeout(() => tk === E16.tk && E16.d && eq16Go(), 2600);
}
// adianta até a próxima decisão da jogadora
function eq16Pula() {
  const D = E16.d;
  if (!D) return;
  E16.tk++;
  let r = null;
  while (D.pool.length && !eq16Minha()) r = eq16Passo();
  if (r) eq16Conta(r);
  eq16Go();
}
function eq16Fim() {
  const D = E16.d,
    T = S.t16;
  D.st = "fim";
  E16.tk++;
  eq16Fecha();
  eq16Lugar();
  D.emo = D.emo || {};
  const u = T.ult,
    com = u ? `${u.i === S.me ? "Você foi a última escolhida" : nm1(u.i) + " foi a última escolhida"}. ${P(["Ordem de escolha não é ordem de talento.", "Isso ainda vai dar assunto.", "Dá para responder no palco."])}` : T.modo == "sorteio" ? "A sorte falou. Agora é fazer dar certo." : "Equipes fechadas.";
  A.innerHTML = `${eq16Cab()}<p class=e16-t>${com}</p>${eq16Placar()}<div class=c><button class=btn onclick="teamsScr()">🎬 Dividir as funções ▸</button></div>`;
  E16.d.pool = [];
}

// ---------- 3 · a nota ----------
const EQ16P = { exec: "execução", coes: "coesão", sinc: "sincronia", org: "liderança", cria: "criatividade", func: "divisão das funções" };
const EQ16W = {
  col: { exec: 0.34, coes: 0.16, sinc: 0.16, org: 0.14, cria: 0.1, func: 0.1 },
  dup: { exec: 0.38, coes: 0.3, sinc: 0.14, cria: 0.12, func: 0.06 },
  hib: { exec: 0.28, coes: 0.14, sinc: 0.06, org: 0.18, cria: 0.24, func: 0.1 },
};
const EQ16K = { col: 0.42, dup: 0.42, hib: 0.26 };
const eq16C = (v) => Math.max(0, Math.min(100, v));
// desempenho de cada uma na prova, 0 a 100 (minijogo da jogadora; dia de cada concorrente)
const eq16Pf = (i) => (i === S.me && S.card && S.card.ep === S.ep && !S.spec ? eq16C(S.card.perf / 0.4 + 50) : S.npx && S.npx[i] ? S.npx[i].p : 50);
const eq16Med = (L) => L.reduce((a, b) => a + b, 0) / Math.max(1, L.length);
function eq16Nota(res) {
  const T = S.t16,
    W = EQ16W[T.fmt],
    w = ce().w || {},
    X7 = S.mx7tm && S.mx7tm.ep === S.ep ? S.mx7tm : null,
    ks = eq16Ks();
  T.r = {};
  T.i = {};
  ks.forEach((k) => {
    const L = eq16De(k),
      pf = {},
      cap = T.caps && L.includes(T.caps[k]) ? T.caps[k] : null;
    L.forEach((i) => (pf[i] = eq16Pf(i)));
    const V = Object.values(pf),
      md = eq16Med(V),
      dp = Math.sqrt(eq16Med(V.map((v) => (v - md) ** 2))),
      pr = L.flatMap((a, x) => L.slice(x + 1).map((b) => (eq16Af(a, b) + eq16Af(b, a)) / 2));
    // liderar é orientar: presença, escuta e a relação com quem está sendo liderada
    const lid = cap == null ? null : eq16C((Q[cap].s.atu + Q[cap].s.pas + Q[cap].s.hum) / 3 * 0.72 + 8 + eq16Med(L.filter((i) => i !== cap).map((i) => eq16Af(i, cap))) * 22 + (pf[cap] - 50) * 0.12 + R(-14, 14));
    const g = X7 && X7.groups ? X7.groups[k] : null,
      p = {
        exec: md,
        coes: eq16C(54 + eq16Med(pr.length ? pr : [0]) * 48 + R(-8, 8)),
        sinc: eq16C(84 - dp * 1.35 + (w.dan ? (eq16Med(L.map((i) => Q[i].s.dan)) - 55) * 0.35 : 0) + R(-6, 6)),
        cria: eq16C(eq16Med(L.map((i) => pf[i] * 0.45 + Math.max(Q[i].s.hum, Q[i].s.cos, Q[i].s.atu) * 0.55).sort((a, b) => b - a).slice(0, 2)) + R(-7, 7)),
        func: eq16C(52 + (g ? (+g.mod || 0) * 3.2 : 0)),
      };
    p.org = lid != null ? lid : eq16C(38 + p.coes * 0.25 + R(-10, 10)); // sem capitã, alguém precisa segurar as pontas
    let n = Object.keys(W).reduce((a, q) => a + p[q] * W[q], 0);
    const o = L.slice().sort((a, b) => pf[b] - pf[a]),
      best = o[0],
      worst = o[o.length - 1],
      rst = eq16Med(L.filter((i) => i !== best).map((i) => pf[i]));
    L.forEach((i) => (T.i[i] = { pf: Math.round(pf[i]), f: "", b: 0 }));
    const M = (i, f, b) => ((T.i[i].f = f), (T.i[i].b = b));
    // salvou: ela muito bem, o resto afundando · destaque: a melhor, com folga · puxou: destoou para baixo
    if (L.length > 1) {
      if (pf[best] >= 68 && rst < 47) M(best, "salvou", 5), (n += 4);
      else if (pf[best] >= 62 && pf[best] - rst > 12) M(best, "destaque", 3);
      if (pf[worst] < 32) M(worst, S.npx && S.npx[worst] && S.npx[worst].sp < 0 ? "errou" : "sumiu", -3);
      else if (pf[worst] < 44 && md - pf[worst] > 13) M(worst, "destoou", -1.5);
    }
    // 12.0: o papel que a jogadora escolheu e quem ficou com a parte difícil
    const p17 = typeof p17Papel == "function" ? p17Papel(k, L, pf) : null;
    if (p17) {
      n += p17.n;
      Object.keys(p17.b).forEach((i) => (T.i[i].b += p17.b[i]));
    }
    T.r[k] = { p, n, lid, cap, best, worst, dp };
  });
  const mean = eq16Med(ks.map((k) => T.r[k].n)),
    or = ks.slice().sort((a, b) => T.r[b].n - T.r[a].n);
  or.forEach((k, x) => (T.r[k].pos = x + 1));
  S.tw = or[0];
  ks.forEach((k) => {
    const r = T.r[k],
      d = Math.max(-8, Math.min(8, (r.n - mean) * EQ16K[T.fmt] + (r.n - 52) * 0.08));
    // a liderança só pesa quando fez diferença, para o bem ou para o mal
    if (r.cap != null) {
      const t = T.i[r.cap];
      if (r.lid >= 63 && r.n >= mean) (t.l = "boa"), (t.b += 2.5);
      else if (r.lid < 44 && r.n <= mean) (t.l = "ruim"), (t.b -= 3);
    }
    eq16De(k).forEach((i) => {
      const t = T.i[i];
      t.d = d;
      res[i].m += d + t.b;
      if (i === S.me && S.card) Object.assign(S.card, { eq: d, ct: t.b, eqT: `${eq16Nm(k)}: ${eq16Porque(k)}`, ctT: eq16PqQ(i) || "contribuição na média da equipe" });
    });
  });
}
const eq16Nm = (k) => (S.t16.fmt == "dup" ? eq16Lista(eq16De(k)).replace(/^./, (c) => c.toUpperCase()) : S.t16.nm[k]);
// a nota mostrada abre a distância entre as equipes (médias de grupo ficam muito juntas); a conta usa a original
const eq16Vis = (n) => eq16C(58 + (n - 55) * 1.9);
const eq16Ver = (n) => (n >= 63 ? ["Excelente", "ex"] : n >= 56 ? ["Boa", "bo"] : n >= 49 ? ["Irregular", "ir"] : ["Fraca", "fr"]);
// por que a equipe teve essa nota, numa frase
function eq16Porque(k) {
  const T = S.t16,
    r = T.r[k],
    W = EQ16W[T.fmt],
    L = Object.keys(W).filter((q) => q != "org" || r.cap != null).map((q) => [q, r.p[q]]).sort((a, b) => b[1] - a[1]),
    hi = L[0],
    lo = L[L.length - 1],
    B = { exec: "a prova foi bem executada", coes: T.fmt == "dup" ? "a química entre elas apareceu" : "elas trabalharam como um time", sinc: "ninguém ficou para trás", org: r.cap == null ? "a equipe se organizou bem" : `${eq16V(r.cap)} soube liderar`, cria: "tinha ideia nova em cena", func: "cada uma na função certa" },
    F = { exec: "a execução foi fraca", coes: T.fmt == "dup" ? "faltou química" : "dava para ver a equipe se estranhando", sinc: "o nível entre elas era muito desigual", org: "faltou liderança", cria: "faltou uma ideia forte", func: "as funções não combinaram com quem recebeu" };
  if (r.n >= 60) return B[hi[0]] + (lo[1] < 45 ? `, mesmo que ${F[lo[0]]}` : "");
  if (r.n < 47) return F[lo[0]] + (hi[1] >= 62 ? `, apesar de que ${B[hi[0]]}` : "");
  return `${B[hi[0]]}, mas ${F[lo[0]]}`;
}
// o que a queen fez dentro da equipe
function eq16PqQ(i) {
  if (!eq16Tem() || !S.t16.i || !S.t16.i[i]) return "";
  const T = S.t16,
    t = T.i[i],
    k = S.tm[i],
    r = T.r[k],
    mal = r.n < 50 && r.pos > 1,
    V = i === S.me,
    s = [];
  if (V && T.papT) return T.papT;
  if (t.f == "salvou") s.push(V ? "Você segurou uma equipe que estava afundando." : "Segurou uma equipe que estava afundando.");
  else if (t.f == "destaque") s.push(mal ? "Brilhou mesmo numa equipe que não funcionou." : "Foi quem mais se destacou na equipe.");
  else if (t.f == "sumiu") s.push("Quase não apareceu no trabalho da equipe.");
  else if (t.f == "errou") s.push("Um erro na hora decisiva custou caro à equipe.");
  else if (t.f == "destoou") s.push("Ficou um passo atrás das colegas.");
  if (t.l == "boa") s.push("Como capitã, organizou bem a equipe.");
  if (t.l == "ruim") s.push("Como capitã, deixou a equipe sem direção.");
  if (!s.length) s.push(r.pos == 1 && r.n >= 52 ? "Fez a parte dela numa equipe que funcionou." : mal ? "A equipe foi mal, e isso pesou." : "Cumpriu a parte dela.");
  if (T.ult && T.ult.i === i && t.pf >= 62) s.push(V ? "E pensar que você foi a última escolhida." : "E pensar que foi a última escolhida.");
  return s.slice(0, 2).join(" ");
}
// barra de nota com a cor da equipe
const eq16Bar = (n, c) => `<u class=q16-b style="--v:${Math.round(eq16C(n))}%;--c:${c || "#ffd24a"}"><em></em></u>`;
const eq16N10 = (n) => Math.max(1, Math.min(10, n / 10 + 0.6)).toFixed(1).replace(".", ",");
// cartões das equipes para o painel dos jurados (sem dizer quem venceu)
function eq16Juri() {
  const T = S.t16,
    ks = eq16Ks().sort((a, b) => T.r[a].pos - T.r[b].pos),
    um = (k) => {
      const r = T.r[k],
        v = eq16Ver(r.n);
      return `<div class="q16-eq ${v[1]}" style="--c:${T.cor[k]}"><header><b>${eq16Nm(k)}</b><span class="q16-v ${v[1]}">${v[0]}</span><strong>${eq16N10(eq16Vis(r.n))}</strong></header>${T.fmt == "dup" ? "" : `<div class=q16-m>${eq16De(k).map((i) => `<span>${av(Q[i], 34)}<small>${T.caps[k] === i ? "👑 " : ""}${eq16V(i)}</small></span>`).join("")}</div>`}<p>${eq16Porque(k).replace(/^./, (c) => c.toUpperCase())}.</p></div>`;
    };
  if (T.fmt == "dup") return [`<div class="pan pop q16-eqs dup">${ks.map(um).join("")}</div>`];
  return [`<div class="pan pop q16-eqs">${ks.map(um).join("")}</div>`];
}

// ---------- 4 · o quadro da semana ----------
const q16Btn = () => (S.res && S.ord && !ce().f ? '<button class="btn ghost sm" onclick="q16Quadro()">📊 Quadro da semana</button>' : "");
const Q16PL = { WIN: ["VIT", "venceu a semana"], TOP2: ["TOP2", "entre as duas melhores"], HIGH: ["ALTA", "entre as melhores"], SAFE: ["OK", "a salvo"], LOW: ["BAIXA", "por pouco"], BOTTOM: ["RISCO", "em risco"] };
function q16PqI(i) {
  const Z = S.res;
  if (eq16Tem() && S.t16.i && S.t16.i[i]) {
    const t = S.t16.i[i],
      d = Z[i].r - eq16Med(S.ord.filter((x) => Z[x]).map((x) => Z[x].r)),
      ps = d > 7 ? "A passarela pesou a favor." : d < -7 ? "A passarela pesou contra." : "";
    if (t.f || t.l) return eq16PqQ(i) + (ps && !(t.f && t.l) ? " " + ps : "");
    if (ps) return (t.pf >= 62 ? "Bom trabalho individual. " : t.pf < 42 ? "Atuação apagada. " : "") + ps;
    return t.pf >= 66 ? "Bom trabalho individual, sem erros." : eq16PqQ(i);
  }
  const
    all = S.ord.filter((x) => Z[x]),
    md = (k) => eq16Med(all.map((x) => Z[x][k])),
    m = Z[i].m - md("m"),
    r = Z[i].r - md("r");
  if (m > 5 && r > 4) return "Foi bem na prova e na passarela.";
  if (m > 5) return r < -4 ? "A prova compensou uma passarela fraca." : "A prova foi o ponto alto.";
  if (r > 5) return m < -4 ? "A passarela compensou uma prova fraca." : "A passarela fez a diferença.";
  if (m < -5 && r < -4) return "Ficou abaixo na prova e na passarela.";
  if (m < -5) return "A prova derrubou a nota.";
  if (r < -5) return "A passarela derrubou a nota.";
  return "Ficou na média do elenco.";
}
function q16Quadro(cb) {
  const p = $("#pause"),
    Z = S.res;
  if (!p || !Z) return cb && cb();
  const eq = eq16Tem() && S.t16.r,
    T = S.t16 || {},
    O = S.ord.filter((i) => Z[i]),
    l = EQ16L[T.fmt] || EQ16L.ind;
  const tim = eq
    ? `<section class="q16-eqs${T.fmt == "dup" ? " dup" : ""}">${eq16Juri()[0].replace(/^<div class="[^"]*">/, "").replace(/<\/div>$/, "")}</section>`
    : "";
  // prova e passarela não têm teto fixo: a nota mostrada é em relação ao elenco da semana
  const rel = (k) => {
      const V = O.map((x) => Z[x][k]),
        md = eq16Med(V),
        sd = Math.max(5, Math.sqrt(eq16Med(V.map((v) => (v - md) ** 2))));
      return (i) => eq16C(66 + ((Z[i][k] - md) / sd) * 14);
    },
    vm = rel("m"),
    vr = rel("r");
  SC_BACK = document.activeElement;
  G.paused = 1;
  for (const k in KEY) delete KEY[k];
  p.hidden = false;
  p.innerHTML = `<div class="pz-card q16" role=dialog aria-modal=true aria-labelledby=q16h><div class=pz-h><b id=q16h>📊 Quadro da semana</b><button class="btn sm ghost" onclick=optsClose() aria-label="Fechar quadro">✕</button></div><div class=pz-b><p class=q16-f><span>${l[0]} ${l[1]}</span> ${ce().t}. ${T.por || ""}</p>${tim}
<ol class="q16-l${eq ? " eq" : ""}"><li class=q16-hd aria-hidden=true><span>Posição</span><span></span><span>Queen</span>${eq ? "<span>Equipe</span>" : ""}<span>${eq ? "Individual" : "Prova"}</span><span>Passarela</span></li>${O.map((i) => {
    const k = eq ? S.tm[i] : null,
      pl = Z[i].p;
    return `<li class="${pl}${i === S.me ? " me" : ""}" style="--c:${k != null ? T.cor[k] : "#6a3aa6"}"><span class="pill ${pl}">${(Q16PL[pl] || [pl])[0]}</span>${av(Q[i], 44, pl == "WIN" || pl == "TOP2" ? 1 : pl == "BOTTOM" ? 2 : 0)}<span class=q16-n><b>${pl == "WIN" ? "👑 " : ""}${Q[i].n}${i === S.me ? " (você)" : ""}</b><small>${q16PqI(i)}</small></span>${eq ? `<span class=q16-c><small>${T.fmt == "dup" ? "dupla" : T.nm[k]}</small>${eq16Bar(eq16Vis(T.r[k].n), T.cor[k])}<i>${eq16N10(eq16Vis(T.r[k].n))}</i></span>` : ""}<span class=q16-c><small>${eq ? "individual" : "prova"}</small>${eq16Bar(eq ? T.i[i].pf : vm(i))}<i>${eq16N10(eq ? T.i[i].pf : vm(i))}</i></span><span class=q16-c><small>passarela</small>${eq16Bar(vr(i), "#ff8ac8")}<i>${eq16N10(vr(i))}</i></span></li>`;
  }).join("")}</ol><p class=sc-note>${eq ? "A nota da equipe puxa todas para cima ou para baixo. A individual, a passarela, a fama e a trajetória decidem o resto." : "Prova vale 70% e passarela 30%. Fama, trajetória e o dia de cada uma completam a conta."}</p><div class=pz-act><button class=btn onclick=optsClose()>Voltar ao painel</button></div></div></div>`;
  typeof sfx == "function" && sfx("open");
  const f = p.querySelector(".pz-act .btn");
  f && f.focus && f.focus({ preventScroll: true });
  const b = p.querySelector(".pz-b");
  b && (b.scrollTop = 0);
}
if (typeof SCNL != "undefined") SCNL.eq16 = "FORMAÇÃO";
if (typeof MUSK != "undefined") MUSK.eq16 = MUSK.mini || "tense";
