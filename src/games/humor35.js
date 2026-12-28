// =====================================================================================
// humor35.js · 35.0 · ROAST AO VIVO e COZINHA DA DIVA, cada um com o seu jogo
// -------------------------------------------------------------------------------------
// Antes as duas provas usavam a mesma Sala de Roteiro (montar cartões e ler).
//   roast7     Roast ao Vivo: a ficha da colega aparece e SOME; lembre um fato, ache a piada que é dela e solte
//              no anel. Piada ruim volta em forma de sapato: abaixe ou pule. O calor da plateia cai enquanto
//              você pensa; se zerar, o gancho puxa a queen do palco e a prova acaba ali.
//   cozinha7   Cozinha da Diva: esteira (cortar sem levar a unha), tempero de memória, panelas fervendo,
//              a piada da jurada e a torre no prato. Cinco tarefas, cinco jeitos de jogar.
// Só Terror continua na Sala de Roteiro. Motor: p33 (palco33.js). Dificuldade e ensaio: preparo35.js.
// Piadas: sempre sobre jeito, peruca ou placar da colega; nunca sobre corpo, origem ou família.
// =====================================================================================
const RO35 = {
  t: {
    debochada: ["{n} pediu desculpa uma vez.|Foi engano, era pro motorista.", "{n} tem um coração enorme.|É onde ela guarda o deboche.", "{n} mordeu a língua.|Foi internada por veneno."],
    caótica: ["{n} chegou cedo hoje.|Para a gravação de ontem.", "{n} perdeu o celular.|Ligou dele para avisar.", "{n} fez uma lista de tarefas.|A primeira é achar a lista."],
    dramática: ["{n} quebrou uma unha.|A missa é na terça.", "Faltou pão no mercado.|{n} já vendeu os direitos do filme.", "{n} não espirra.|Ela estreia."],
    vaidosa: ["{n} passou por um espelho.|Chegou três dias depois.", "Pediram a {n} uma foto 3 por 4.|Ela mandou doze páginas.", "{n} foi fazer trilha.|Levou equipe de luz."],
    misteriosa: ["{n} tem um segredo terrível.|Já postou nos melhores amigos.", "Perguntei as horas para {n}.|“Você não está pronta.”", "{n} sumiu para fazer suspense.|Ninguém reparou."],
    festeira: ["{n} só bebe socialmente.|Ela é MUITO sociável.", "{n} foi dormir cedo.|Às nove. Da manhã. De quarta.", "O último a sair apaga a luz.|{n} nunca viu apagada."],
    raiz: ["{n} foi ao restaurante japonês.|Pediu farofa.", "{n} tem três potes de sorvete.|Todos de feijão.", "O perfume de {n} é exclusivo.|Fogão a lenha."],
    doce: ["{n} brigou com uma mosca.|Depois mandou flores.", "{n} entrou na fila do banco.|Deixou todo mundo passar. Fechou.", "{n} xingou alguém uma vez.|De “bobinha”. Chora até hoje."],
  },
  p: {
    longa: ["Que peruca comprida, {n}!|A ponta ainda está no camarim.", "{n} penteia o cabelo por etapas.|Hoje chegou na orelha."],
    curta: ["{n} veio de cabelo curtinho.|O resto pediu demissão.", "A peruca de {n} é econômica.|Veio de amostra grátis."],
    bob: ["O corte de {n} é na régua.|A régua veio junto.", "O cabelo de {n} é redondinho.|Eu quase usei de capacete."],
    pom: ["A peruca de {n} chegou às oito.|{n} chegou às nove.", "Essa peruca é tão volumosa…|que assinou contrato separado."],
    alto: ["A peruca de {n} é alta.|O avião pediu licença.", "{n} veio de ônibus.|A peruca veio no de dois andares."],
    rabos: ["{n} prendeu bem o cabelo.|Ele tentou fugir.", "Com o cabelo puxado assim…|{n} sorri até sem querer."],
  },
  h: {
    win: ["{n} venceu uma prova.|Agora só fala pela assessoria.", "Desde que ganhou, {n} mudou.|Dá autógrafo em recibo."],
    bottom: ["{n} dublou pela vida.|A vida pediu bis.", "{n} já foi tanto à berlinda…|que deixou uma escova lá."],
    safe: ["{n} nunca ganhou nem perdeu.|É o chuchu da temporada.", "O júri sempre salva {n}.|Só não lembra do quê."],
  },
  c: ["{n} não tem graça.|Nem talento.", "{n} devia ir embora.|Hoje mesmo.", "Ninguém aqui gosta de {n}.|Ninguém."],
  // provocações da mesa: a boa resposta devolve a MESMA coisa que foi dita
  v: [
    ["Essa piada é mais velha que a sua peruca!", ["E a peruca ainda arranca mais aplauso que você."], ["Você nem foi convidada.", "Meu salto é importado."]],
    ["Fala mais alto, ninguém ouviu!", ["Ouviram sim. É que riram por cima da sua voz."], ["Eu acordei às cinco hoje.", "Pelo menos eu ensaiei meu look."]],
    ["Eu já dormi aqui na mesa!", ["Então acorda, que a próxima é sobre o seu ronco."], ["O bufê acabou, amor.", "A minha mãe adorou."]],
    ["Volta pro ensaio, querida!", ["Volto, e levo você de plateia. Você já sabe ficar sentada."], ["Hoje está calor, né?", "Eu nem gosto dessa cor."]],
  ],
};
const ro35Peruca = (i) => { const w = (cQ(i).o || {}).ws | 0; return w == 3 ? null : Object.keys(FT33C).find((k) => FT33C[k].includes(w)) || "rabos"; };
const ro35Hist = (i) => { const h = (S.hist && S.hist[i]) || []; return !h.length ? null : h.includes("WIN") ? "win" : h.includes("BOTTOM") ? "bottom" : "safe"; };
const RO35N = { longa: "peruca comprida", curta: "cabelo curtinho", bob: "corte redondo", pom: "peruca volumosa", alto: "peruca altíssima", rabos: "cabelo preso", win: "já venceu uma prova", bottom: "já foi à berlinda", safe: "sempre salva, nunca vence" };

// o que voa da mesa
const RO35O = [
  (X, x, y, k) => (F(X, x - 7, y - 3, 14, 7, "#12031c"), F(X, x - 6, y - 2, 12, 4, "#ff2ba0"), F(X, x - 6 + (k % 2) * 9, y - 6, 3, 8, "#ff2ba0")),
  (X, x, y) => (p34Bola(X, x, y, 6, "#12031c"), p34Bola(X, x, y, 5, "#e0303a"), F(X, x - 2, y - 6, 5, 2, "#3a9a4a"), F(X, x - 3, y - 3, 2, 2, "#ff9a9a")),
  (X, x, y, k) => (p34Bola(X, x, y, 7, "#12031c"), p34Bola(X, x, y, 6, "#7b2cff"), F(X, x - 4, y + 3 + (k % 2), 2, 6, "#7b2cff"), F(X, x + 2, y + 4 - (k % 2), 2, 6, "#7b2cff")),
];

function gRoast35(o, cb) {
  o = o || {};
  const ids = p33Outras(4),
    me = qE(S.me, { x: 62, y: 131, dir: 0, fixed: 1, tag: 0 }),
    host = Object.assign(p33Tina(296, 131), { tag: 0 }),
    os = ids.map((i, k) => qE(i, { x: 134 + k * 40, y: 131, dir: 0, fixed: 1, tag: 0 })),
    N = { p: [], t: [], d: [] };
  let al = null, ob = [];
  const med = (a) => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0) * 100;
  const D = {
    k: "roast7", v: "roast", ti: o.title || "Roast ao vivo!", sub: "Roast ao Vivo", cor: "#ff7a3a", sk: "hum",
    ents: [me, ...os, host],
    monta: (g) => ((g.ca = 0.5), (g.cv = 0.5), (g.gx = -40), (g.no = 0)),
    bg(X) {
      p33Cort(X, 0, 320, 0, 122, "#5a1420");
      for (let y = 14; y < 120; y += 4) { const w = 12 + Math.floor((y - 14) / 4); F(X, 62 - w, y, w * 2, 4, "#ffe08a1c"); }
      p33Tabua(X, 120, 72, "#34120f", "#3e1813");
      p33Placa(X, 122, 12, 116, 16, "#7a1a0c");
      F(X, 0, 0, 320, 6, "#12031c"), F(X, 0, 6, 320, 1, "#c9902a");
    },
    fx(X, t, W, g) {
      ntext(X, "ROAST AO VIVO", 180, 23, 7, "#ffe08a", "#ff5a1a");
      p33Luzes(X, 124, 9, 112, t);
      // o letreiro pega fogo conforme o calor da plateia
      const c = g.cv || 0;
      for (let k = 0; k < 14; k++) { const h = Math.round(c * (7 + ((k * 7 + Math.floor(t * 10) * 3) % 9))); if (h > 2) F(X, 124 + k * 8, 11 - Math.min(9, h), 5, Math.min(9, h), k % 2 ? "#ff5a1a" : "#ffb03a"); }
    },
    deco: (g) => [
      { y: 131.6, draw(X, t) {
        // púlpito
        F(X, 44, 108, 36, 40, "#12031c"), F(X, 45, 109, 34, 38, "#7a4020"), F(X, 45, 109, 34, 4, "#c9902a"), F(X, 49, 117, 26, 26, "#5a2c14"), ntext(X, "FOGO", 62, 133, 6, "#ffd24a");
        F(X, 74, 92, 2, 18, "#12031c"), F(X, 72, 88, 6, 6, "#12031c"), F(X, 73, 89, 4, 4, "#c8c8d8");
        // mesa das colegas
        F(X, 112, 116, 204, 32, "#12031c"), F(X, 113, 117, 202, 30, "#f4e8f4"), F(X, 113, 117, 202, 3, "#ffffff");
        for (let k = 0; k < 20; k++) F(X, 113 + k * 10, 123, 5, 24, "#dcc8e4");
        for (let k = 0; k < 5; k++) F(X, 126 + k * 40, 108, 6, 8, "#d8ecf8"), F(X, 127 + k * 40, 111, 4, 5, ["#ff8a3a", "#c01f5a", "#ffe08a", "#7ae0d8", "#ff8a3a"][k]);
      } },
    ],
    passo(g, dt) {
      g.cv += (g.ca - g.cv) * Math.min(1, dt * 4);
      if (g.ph == "pede") g.ca = Math.max(0.02, g.ca - dt * (0.016 - 0.006 * g.sk)); // plateia não espera
      if (g.fogo) {
        const f = g.fogo; f.t += dt;
        f.e.flt = f.t > 0.7 && f.t < 2.2 ? "brightness(0.18)" : "";
        f.e.jy = f.t < 0.7 ? Math.abs(Math.sin(f.t * 22)) * 6 : 0;
        if (f.t > 2.2) (f.e.flt = ""), (g.fogo = null);
      }
      if (g.ph == "gancho") {
        g.gt += dt;
        if (g.gt < 0.7) g.gx = -40 + (g.gt / 0.7) * (me.x + 34);
        else (me.x -= dt * 95), (g.gx = me.x - 6), (me.pose = 3);
        if (g.gt > 2) (g.ph = "x"), fim(g, 1);
      }
      if (g.ph != "des") return;
      // desviar: ↓ esconde atrás do púlpito, ↑ pula
      g.zt += dt;
      if (g.pu > 0) { g.pu -= dt; me.jy = Math.max(0, Math.sin((1 - g.pu / 0.55) * 3.14)) * 26; } else me.jy = 0;
      if (g.ag > 0) g.ag -= dt;
      me.jy -= g.ag > 0 ? 22 : 0;
      me.pose = g.ag > 0 ? 5 : g.pu > 0 ? 3 : 0;
      g.tempo(1 - g.zt / g.zT);
      ob.forEach((b) => {
        if (b.f) return;
        const u = (g.zt - b.t) / b.d;
        if (u > -0.45 && !b.av) (b.av = 1), (b.e.pose = 3), snd("tick");
        if (u < 1) return;
        b.f = 1;
        b.e.pose = 0;
        b.ok = b.alto ? g.ag > 0 : g.pu > 0.06 && g.pu < 0.52;
        if (b.ok) return g.des++, snd("hit");
        g.lev = 0.5;
        snd("miss"), typeof fxShake == "function" && fxShake(3, 0.2);
        g.ca = Math.max(0, g.ca - 0.07);
      });
      if (g.lev > 0) g.lev -= dt;
      if (g.zt >= g.zT) {
        g.ph = "x"; me.jy = 0; me.pose = 0; os.forEach((e) => (e.pose = 0));
        const q = g.des / ob.length;
        N.d.push(q), p33Q(g, q, "desviou de tudo sem perder a pose", "levou sapatada no meio do número");
        g.reage(q == 1 ? "NEM ENCOSTOU!" : q >= 0.5 ? "Raspou na peruca" : "Acertaram em cheio", q >= 0.6);
        if (q == 1) g.ca = Math.min(1, g.ca + 0.12);
        ob = [];
        g.diz(q == 1 ? "A plateia aplaude o desvio." : "Tina: “Segurança! Recolhe os sapatos!”", 1.7, () => g.zF());
      }
    },
    tecla(g, k, ev) {
      if (g.ph != "des") return 0;
      const n = p33Tecla(k);
      if (ev && ev.repeat) return 1;
      if (n == "arrowdown" && !(g.pu > 0) && !(g.ag > 0)) return (g.ag = 0.42), 1;
      if (n == "arrowup" && !(g.pu > 0) && !(g.ag > 0)) return (g.pu = 0.55), 1;
      return /^arrow/.test(n) ? 1 : 0;
    },
    top(X, t, W, g) {
      // termômetro
      F(X, 6, 40, 12, 74, "#12031c"), F(X, 8, 42, 8, 70, "#3a1420");
      const h = Math.round(g.cv * 68);
      F(X, 8, 111 - h, 8, h, g.cv < 0.25 ? (Math.floor(t * 6) % 2 ? "#4ab8ff" : "#2a6ad8") : g.cv < 0.6 ? "#ffb03a" : "#ff5a1a"), F(X, 8, 111 - h, 8, 2, "#ffffff");
      if (g.fogo && g.fogo.t < 0.9) { const x = Math.round(g.fogo.e.x), y = 118; for (let k = 0; k < 9; k++) { const z = 12 + ((k * 7 + Math.floor(t * 14) * 5) % 26); F(X, x - 18 + k * 4, y - z, 4, z, "#ff5a1a"), F(X, x - 17 + k * 4, y - z * 0.6, 2, z * 0.6, "#ffd24a"); } }
      if (al && g.ph == "pede") { const y = 58 + (Math.floor(t * 3) % 2); F(X, al.x - 4, y, 9, 2, "#ff7a3a"), F(X, al.x - 2, y + 2, 5, 2, "#ff7a3a"), F(X, al.x, y + 4, 1, 2, "#ff7a3a"); }
      if (g.ph == "des") ob.forEach((b) => {
        const u = (g.zt - b.t) / b.d;
        if (b.f && b.ok && u < 1.5) { RO35O[b.k](X, Math.round(b.e.x + (me.x - b.e.x) * u), b.alto ? 84 : 126, Math.floor(t * 12)); return; }
        if (b.f || u < -0.45) return;
        if (u < 0) return RO35O[b.k](X, Math.round(b.e.x + 12), 82, 0);
        const y0 = 82, y1 = b.alto ? 84 : 126;
        RO35O[b.k](X, Math.round(b.e.x + (me.x - b.e.x) * u), Math.round(y0 + (y1 - y0) * Math.min(1, u * 1.5) - Math.sin(u * 3.14) * 8), Math.floor(t * 12));
        // quem ensaiou enxerga a dica
        if (g.nv < 0.5) ntext(X, b.alto ? "↓" : "↑", me.x + 24, b.alto ? 82 : 128, 9, "#ffe04a");
      });
      if (g.lev > 0) ntext(X, "PLOFT!", me.x + 4, 66, 8, "#ffe04a", "#e0103a");
      if (g.ph == "gancho") { F(X, -10, 90, g.gx + 12, 4, "#12031c"), F(X, -10, 91, g.gx + 11, 2, "#c98a4a"); for (let a = 0; a < 12; a++) F(X, g.gx + Math.sin(a / 3.6) * 9, 91 - 9 + Math.cos(a / 3.6) * 9, 4, 4, "#c98a4a"); }
    },
    abre(g) {
      if (os.length < 1) return g.acaba(["", "", ""], {});
      g.passos = Math.min(3, os.length) + 2;
      g.n = 0;
      say("host", "Acendam o fogo! O microfone é seu.", 1);
      g.diz("Leia a <b>ficha</b> da colega e guarde na cabeça. Se a plateia esfriar, <b>o gancho te puxa</b>.", 3.4, () => segue(g));
    },
  };
  const segue = (g) => {
    if (g.ca <= 0.08) return gancho(g);
    const v = Math.min(3, os.length);
    if (g.n == 2 && !g.prov) return provoca(g);
    if (g.n >= g.passos) return fim(g);
    if (g.n == g.passos - 1) return tina(g);
    if (N.p.length >= v) return (g.n = g.passos - 1), tina(g);
    escolhe(g);
  };
  const muda = (g, q) => (g.ca = h7Cl(g.ca + (q >= 0.8 ? 0.2 : q >= 0.55 ? 0.05 : q >= 0.3 ? -0.15 : -0.28), 0, 1));
  const escolhe = (g) => {
    const L = h7Sh(os.filter((e) => !e.lida)).slice(0, 3);
    g.mira = (i) => (al = L[i]);
    g.pede("Quem vai para a fogueira?", L.map((e) => `${p33Rosto(e.id)}<span>${h7Esc(e.name.split(" ")[0])}</span>`), 9, (i) => {
      g.mira = null;
      al = L[i == null ? 0 : i];
      al.lida = 1;
      g.alvo = al;
      ficha(g, al);
    }, "rostos");
  };
  const ficha = (g, e) => {
    const tp = psT(e.id), pe = ro35Peruca(e.id), hi = ro35Hist(e.id);
    say(e.id, P(["Ih, sou eu?", "Pode vir, eu aguento!", "Cuidado com o que vai falar…"]), 1);
    g.diz(`<b>Ficha de ${h7Esc(e.name.split(" ")[0])}:</b> ${[tp, pe && RO35N[pe], hi && RO35N[hi]].filter(Boolean).map((x) => `<b>${x}</b>`).join(" · ")}`, Math.max(2, 3.2 + 1.4 * g.sk), () => piada(g, e, tp, pe, hi));
  };
  const piada = (g, e, tp, pe, hi) => {
    const n = e.name.split(" ")[0], T = (s) => s.split("{n}").join(n),
      certo = P([RO35.t[tp] || RO35.t.doce, pe && RO35.p[pe], hi && RO35.h[hi]].filter(Boolean)),
      falsas = h7Sh([
        RO35.t[P(Object.keys(RO35.t).filter((k) => k != tp))],
        RO35.p[P(Object.keys(RO35.p).filter((k) => k != pe && (pe || k != "pom")))],
        hi && RO35.h[P(Object.keys(RO35.h).filter((k) => k != hi))],
      ].filter(Boolean)),
      ops = h7Sh([[T(P(certo)), 1], [T(P(falsas[0])), 0.3], Math.random() < 0.35 ? [T(P(RO35.c)), 0.05] : [T(P(falsas[1])), 0.3]]);
    g.pede(`Qual piada é verdade sobre <b>${h7Esc(n)}</b>?`, ops.map((x) => h7Esc(x[0].replace("|", " "))), 9, (i) => {
      if (i == null) return N.p.push(0), N.t.push(0), muda(g, 0), p33Q(g, 0, "", "travou na frente do microfone"), g.reage("Silêncio na sala", 0), depois(g, "Alguém tosse no fundo.");
      const [a, b] = ops[i][0].split("|"), v = ops[i][1];
      say(S.me, a, 1);
      g.anel(`“${h7Esc(a.replace(/…$/, ""))} <b>…</b>” Solte o final no <b>dourado</b>!`, me, (t) => {
        delete BUB[S.me];
        say(S.me, b, 1);
        N.p.push(v), N.t.push(t);
        const q = v * 0.6 + t * 0.4 * (v == 1 ? 1 : 0.4), cruel = v < 0.1;
        muda(g, q);
        p33Q(g, q, "leu a ficha e acertou a colega em cheio", cruel ? "confundiu piada com maldade" : v == 1 ? "engoliu o final da piada" : "contou piada de outra pessoa");
        if (S.rel && S.rel[e.id] != null) S.rel[e.id] = h7Cl(S.rel[e.id] + (cruel ? -45 : q >= 0.8 ? 12 : 0), 0, 1000);
        if (q >= 0.8) (g.fogo = { e, t: 0 }), fxShake(3, 0.3), os.forEach((x) => x !== e && (x.sfr = 33));
        g.reage(q >= 0.8 ? "TORRADA!" : q >= 0.55 ? "Riu metade da mesa" : cruel ? "Uuuuuh…" : "Cri, cri, cri…", q >= 0.55);
        setTimeout(() => WD && WD.g === g && say(e.id, q >= 0.8 ? P(["Chama o bombeiro!", "Bandida! Foi ótima.", "Eu ri. Que ódio."]) : cruel ? "Isso não foi piada." : v == 1 ? "Fala direito, que eu quero rir!" : "Essa era sobre quem?", 1), 700);
        const L = q >= 0.8 ? `${h7Esc(n)} virou carvão com classe.` : cruel ? "A mesa fecha a cara. A amizade esfria." : v == 1 ? "A piada era boa. A hora, não." : `Isso nem é verdade sobre ${h7Esc(n)}.`;
        depois(g, L, q < 0.4 ? [e] : null);
      });
    }, "lg");
  };
  // piada ruim: a colega joga o que tiver na mão
  const depois = (g, linha, quem) => {
    g.n++;
    g.diz(linha, 2.3, () => {
      os.forEach((x) => (x.sfr = 0));
      al = null;
      quem && g.ca > 0.08 ? desvia(g, 2, quem, () => segue(g)) : segue(g);
    });
  };
  const desvia = (g, n, quem, zF) => {
    for (const k in BUB) delete BUB[k];
    ob = Array.from({ length: n }, (_, i) => ({ t: 1.3 + i * (0.95 - 0.12 * g.nv) + R(0, 0.25), d: 0.95 + 0.25 * g.sk, alto: Math.random() < 0.5 ? 1 : 0, k: i % 3, e: quem[i % quem.length] }));
    g.ob = ob;
    g.zt = 0; g.des = 0; g.pu = g.ag = 0;
    g.zT = ob[n - 1].t + ob[n - 1].d + 0.5;
    g.zF = zF;
    g.teclas(["arrowdown", "arrowup"], "Veio por cima? <b>Abaixe.</b> Veio por baixo? <b>Pule!</b>");
    g.ph = "des";
  };
  const provoca = (g) => {
    g.prov = 1;
    const e = P(os), [t, bom, ruim] = P(RO35.v), ops = h7Sh([[bom[0], 1], ...ruim.map((x) => [x, 0.15])]);
    al = e;
    say(e.id, t, 1);
    g.pede(`<b>${h7Esc(e.name.split(" ")[0])}</b> te interrompe: “${t}” Devolva!`, ops.map((x) => x[0]), 6, (i) => {
      const q = i == null ? 0 : ops[i][1];
      p33Q(g, q, "devolveu a provocação na hora", "deixou a provocação sem resposta");
      muda(g, q);
      i != null && say(S.me, ops[i][0], 1);
      g.reage(q == 1 ? "DEVOLVEU!" : "Ficou sem graça", q == 1);
      g.diz(q == 1 ? "A mesa inteira bate palma… e pega os sapatos." : "A mesa sente cheiro de medo.", 1.9, () => desvia(g, q == 1 ? 4 : 6, h7Sh(os), () => segue(g)));
    }, "lg");
  };
  const tina = (g) => {
    al = null;
    for (const k in BUB) delete BUB[k];
    say("host", "Agora eu. Quero ver ter coragem.", 1);
    g.diz("A última é a <b>Tina</b>. Uma rajada de piadas curtas, sem respirar!", 2.4, () => {
      g.batida("“A Tina ensaia o suspense… no elevador… no dentista… e no próprio aniversário!”", 6 + Math.round(g.nv * 3), (r) => {
        N.t.push(r), p33Q(g, r, "encerrou a rajada sem gaguejar", "se enrolou na rajada final");
        muda(g, r);
        host.sfr = r >= 0.7 ? 33 : 0;
        g.anel("Solte o microfone no <b>dourado</b> e saia por cima!", me, (q) => {
          N.t.push(q), p33Q(g, q, "saiu por cima", "deixou o microfone cair no pé");
          muda(g, q);
          me.pose = 3;
          g.n++;
          g.reage(q == 1 ? "MICROFONE NO CHÃO!" : q > 0.5 ? "Saiu bem" : "Caiu no pé", q > 0.5);
          g.diz(g.ca > 0.7 ? "Tina, enxugando o olho: “Você está demitida. Volte sempre.”" : g.ca > 0.35 ? "Tina sorri com metade da boca." : "Tina lê a próxima ficha sem levantar o olhar.", 2.6, () => fim(g));
        });
      });
    });
  };
  const gancho = (g) => {
    for (const k in BUB) delete BUB[k];
    say("host", "Obrigada, querida! Próxima!", 1);
    g.err.unshift("a plateia esfriou e o gancho tirou você do palco");
    g.marca("<div class=h7-say><p><b>O GANCHO!</b> A plateia esfriou.</p></div>");
    g.gt = 0;
    g.ph = "gancho";
    snd("sash");
  };
  const fim = (g, puxada) => {
    if (puxada) while (g.Q.length < 7) g.Q.push(0); // o que ficou por fazer conta zero
    g.acaba(["Noite histórica", "Queimou, mas não torrou", "O gancho agradece"], { Piadas: med(N.p), "Tempo do final": med(N.t), Desvio: N.d.length ? med(N.d) : 0, "Calor da plateia": g.ca * 100 });
  };
  p33(o, cb, D);
}

// =====================================================================================
// COZINHA DA DIVA
// =====================================================================================
const CK35 = [
  // [desenho, é para cortar?]
  [(X, x, y) => (F(X, x - 10, y - 4, 20, 8, "#12031c"), F(X, x - 9, y - 3, 16, 6, "#ff8a2a"), F(X, x + 7, y - 4, 5, 3, "#3a9a4a"), F(X, x + 7, y + 1, 5, 2, "#3a9a4a")), 1],
  [(X, x, y) => (p34Bola(X, x, y - 1, 7, "#12031c"), p34Bola(X, x, y - 1, 6, "#c86ab0"), F(X, x - 3, y - 5, 1, 9, "#f0c0e0"), F(X, x + 2, y - 5, 1, 9, "#f0c0e0")), 1],
  [(X, x, y) => (p34Bola(X, x, y - 1, 7, "#12031c"), p34Bola(X, x, y - 1, 6, "#e0303a"), F(X, x - 3, y - 7, 6, 2, "#3a9a4a")), 1],
  [(X, x, y) => (F(X, x - 9, y - 7, 18, 12, "#12031c"), F(X, x - 8, y - 6, 16, 10, "#f1c9a5"), [0, 1, 2, 3].forEach((k) => (F(X, x - 8 + k * 4, y - 10, 3, 6, "#ff2ba0"), F(X, x - 8 + k * 4, y - 10, 1, 2, "#ffffff")))), 0],
  [(X, x, y) => (p34Bola(X, x, y - 3, 8, "#12031c"), p34Bola(X, x, y - 3, 7, "#ffd24a"), F(X, x - 6, y + 2, 3, 5, "#ffd24a"), F(X, x + 3, y + 2, 3, 5, "#ffd24a"), F(X, x - 3, y - 7, 6, 2, "#fff6d0")), 0],
];
const CK35P = [["arrowleft", "SAL", "#f4f4ff"], ["arrowup", "ALHO", "#e8d8a0"], ["arrowdown", "PIMENTA", "#e0303a"], ["arrowright", "GLITTER", "#ff5fd8"]];
const CK35F = [
  ["Tina prova e pergunta: “Cadê o sal?”", ["Coloquei.|No meu olhar.", 1], ["Esqueci,|desculpa.", 0.2], ["Fica|na prateleira.", 0.25]],
  ["Tina pergunta: “Isso aqui é um cílio?”", ["É salsinha…|que passou rímel.", 1], ["É,|caiu do meu olho.", 0.3], ["Não sei,|está escuro.", 0.15]],
  ["Tina pergunta: “Quem te ensinou a cozinhar?”", ["Minha avó.|Ela nega.", 1], ["Um curso|de três meses.", 0.15], ["Aprendi|sozinha em casa.", 0.25]],
  ["Tina pergunta: “Serve quantas pessoas?”", ["Serve dez.|Processa só duas.", 1], ["Quatro porções|bem servidas.", 0.15], ["Depende|da fome.", 0.35]],
];
function gCozinha35(o, cb) {
  o = o || {};
  const me = qE(S.me, { x: 48, y: 131, dir: 0, fixed: 1, tag: 0 }),
    host = Object.assign(p33Tina(294, 131), { tag: 0 }),
    N = {};
  let r = null;
  const D = {
    k: "cozinha7", v: "cozinha", ti: o.title || "Cozinha da Diva!", sub: "Cozinha da Diva", cor: "#ffb03a", sk: "hum",
    ents: [me, host],
    bg(X) {
      for (let y = 0; y < 122; y += 10) for (let x = 0; x < 320; x += 10) F(X, x, y, 10, 10, ((x + y) / 10) % 2 ? "#ffd6e6" : "#ffc4da"), F(X, x, y, 10, 1, "#f0a8c4");
      p33Tabua(X, 120, 72, "#6a2a5a", "#743064");
      // prateleira, janela do forno e exaustor
      F(X, 10, 30, 70, 4, "#8a4a26"), [["#e0304a", 14], ["#ffd24a", 28], ["#4ab8e8", 42], ["#7ad06a", 56]].forEach(([c, x]) => (F(X, x, 16, 11, 14, "#12031c"), F(X, x + 1, 18, 9, 11, c), F(X, x + 2, 15, 7, 3, "#f4f4ff")));
      F(X, 236, 24, 72, 30, "#12031c"), F(X, 237, 25, 70, 28, "#8ad0e8"), F(X, 271, 25, 2, 28, "#ffffff"), F(X, 237, 38, 70, 2, "#ffffff"), F(X, 232, 54, 80, 4, "#ffffff");
      p33Placa(X, 104, 10, 112, 14, "#a01a5a");
    },
    fx: (X, t) => (ntext(X, "COZINHA DA DIVA", 160, 20, 6, "#ffe08a", "#ff5fa8"), p33Luzes(X, 104, 7, 112, t)),
    deco: () => [
      { y: 131.5, draw(X) {
        F(X, 22, 110, 294, 38, "#12031c"), F(X, 23, 111, 292, 36, "#f4e0ec"), F(X, 23, 111, 292, 5, "#ffffff"), F(X, 23, 116, 292, 1, "#c890b0");
        for (let k = 0; k < 7; k++) F(X, 28 + k * 41, 121, 36, 24, "#e8b8d0"), F(X, 44 + k * 41, 124, 5, 2, "#c9902a");
      } },
    ],
    passo(g, dt) {
      if (r && CZ[g.ph]) CZ[g.ph].tick(g, r, dt);
      if (host.sj > 0) (host.sj -= dt), (host.jy = Math.abs(Math.sin(host.sj * 16)) * 4); else host.jy = 0;
    },
    tecla(g, k, ev) {
      if (!r || !CZ[g.ph]) return 0;
      const n = p33Tecla(k);
      if (!P33TC[n]) return 0;
      if (!(ev && ev.repeat)) CZ[g.ph].key(g, r, n);
      return 1;
    },
    top(X, t, W, g) {
      const j = g.qual && CZ[g.qual];
      if (j && r) j.des(X, r, t, g);
    },
    abre(g) {
      g.passos = 5;
      g.n = 0;
      say("host", "Fogão aceso! Cinco tarefas, um prato.", 1);
      g.diz("Cinco tarefas ao vivo. <b>Cuidado com a unha.</b>", 2.4, () => etapa(g));
    },
  };
  const abre = (g, k, html, tk) => {
    g.teclas(tk, html);
    g.qual = k;
    r = g.r = { t: 0 };
    CZ[k].ini(g, r);
    g.ph = k;
  };
  const fecha = (g, k, q, bom, ruim, tb, tr, linha) => {
    g.ph = "x";
    N[k] = q * 100;
    p33Q(g, q, bom, ruim);
    me.pose = q >= 0.7 ? 3 : 4;
    if (q >= 0.8) host.sj = 0.8;
    g.reage(q >= 0.7 ? tb : q >= 0.45 ? "Passou raspando" : tr, q >= 0.6);
    g.n++;
    g.diz(linha, 2, () => ((me.pose = 0), (g.qual = null), (r = null), etapa(g)));
  };
  const etapa = (g) => [
    () => abre(g, "corte", "Corte quando passar na <b>faca</b>. Unha e peruca, <b>não</b>!", ["e"]),
    () => abre(g, "temp", "Decore a ordem da receita…", CK35P.map((x) => x[0])),
    () => abre(g, "panela", "Tampe a panela que <b>ferver</b>, antes de derramar!", ["arrowleft", "arrowup", "arrowright"]),
    () => fala(g),
    () => abre(g, "torre", "Empilhe! <b>E</b> quando a camada estiver em cima da outra.", ["e"]),
    () => g.acaba(["Estrela na porta", "Dá para comer", "Chamem o delivery"], { Corte: N.corte, Tempero: N.temp, Panelas: N.panela, "Graça ao vivo": N.fala, Prato: N.torre }),
  ][g.n]();
  const fala = (g) => {
    const [t, ...L] = P(CK35F), ops = h7Sh(L);
    say("host", t.replace(/^[^“]*“|”$/g, ""), 1);
    g.pede(h7Esc(t), ops.map((x) => h7Esc(x[0].replace("|", " "))), 7, (i) => {
      if (i == null) return fecha(g, "fala", 0, "", "não respondeu à jurada", "", "Silêncio na cozinha", "Só se ouve a geladeira.");
      const [a, b] = ops[i][0].split("|"), v = ops[i][1];
      say(S.me, a, 1);
      g.anel(`“${h7Esc(a.replace(/…$/, ""))} <b>…</b>” Solte o final no <b>dourado</b>!`, me, (q) => {
        delete BUB[S.me], say(S.me, b, 1);
        fecha(g, "fala", v * 0.6 + q * 0.4 * (v == 1 ? 1 : 0.4), "fez a jurada rir de boca cheia", v == 1 ? "errou a hora da piada" : "respondeu como quem lê bula", "ELA ENGASGOU DE RIR!", "Nem um sorriso", v == 1 ? "Tina limpa o canto da boca com a ficha." : "Tina mastiga em silêncio.");
      });
    }, "lg");
  };
  const FX = 176; // onde fica a faca
  const CZ = {
    corte: {
      ini(g, r) {
        const n = 11, L = h7Sh([3, 4, 3, 4].slice(0, g.nv > 0.4 ? 4 : 3).concat(Array.from({ length: n - (g.nv > 0.4 ? 4 : 3) }, (_, i) => i % 3)));
        r.vx = 88 - 22 * g.sk;
        r.L = L.map((k, i) => ({ k, x: 290 + i * 46 + R(0, 16) }));
        r.f = 0; r.ok = 0; r.er = 0;
      },
      tick(g, r, dt) {
        if (r.f > 0) r.f -= dt;
        r.L.forEach((b) => {
          b.x -= r.vx * dt;
          if (!b.d && b.x < FX - 13) (b.d = CK35[b.k][1] ? "p" : "v"), b.d == "p" && (r.er += 0.6);
        });
        g.tempo(Math.max(0, r.L[r.L.length - 1].x - 100) / 700);
        if (r.L[r.L.length - 1].x > 104) return;
        const bons = r.L.filter((b) => CK35[b.k][1]).length, q = h7Cl((r.ok - r.er * 0.8) / bons, 0, 1);
        fecha(g, "corte", q, "cortou tudo e saiu com as dez unhas", r.unha ? "cortou a própria unha ao vivo" : "deixou metade passar inteira", "DEZ UNHAS INTEIRAS!", r.unha ? "LÁ SE FOI A UNHA!" : "Passou inteiro", r.unha ? "Tina procura a unha na salada." : q >= 0.7 ? "Tudo picadinho, no capricho." : "Tem cenoura inteira na panela.");
      },
      key(g, r, k) {
        if (k != "e" || r.f > 0) return;
        r.f = 0.2;
        const b = r.L.find((b) => !b.d && Math.abs(b.x - FX) < 11 * (1 + 0.3 * g.sk));
        if (!b) return (r.er += 0.35), void snd("miss");
        b.d = "c";
        if (CK35[b.k][1]) return r.ok++, void snd("hit");
        r.er += 1.6; r.unha = 1;
        snd("miss"), fxShake(3, 0.25), say(S.me, b.k == 3 ? "MINHA UNHA!" : "MINHA PERUCA!", 1);
      },
      des(X, r, t) {
        F(X, 96, 104, 170, 9, "#12031c"), F(X, 97, 105, 168, 7, "#5a5a70");
        for (let k = 0; k < 17; k++) F(X, 97 + ((k * 10 - Math.floor(r.vx * t) % 10 + 170) % 168), 106, 2, 5, "#8a8aa4");
        X.save(), X.beginPath(), X.rect(97, 60, 168, 60), X.clip();
        r.L.forEach((b) => { if (b.x < 80 || b.x > 290) return; const x = Math.round(b.x);
          if (b.d == "c") X.save(), X.beginPath(), X.rect(x - 14, 80, 13, 40), X.clip(), CK35[b.k][0](X, x - 3, 98), X.restore(), X.save(), X.beginPath(), X.rect(x + 1, 80, 13, 40), X.clip(), CK35[b.k][0](X, x + 3, 98), X.restore();
          else CK35[b.k][0](X, x, 98); });
        X.restore();
        const y = r.f > 0.08 ? 88 : 66;
        F(X, FX - 12, 102, 24, 2, "#ffd24a");
        F(X, FX - 3, y - 14, 7, 12, "#12031c"), F(X, FX - 2, y - 13, 5, 10, "#a01a5a"), F(X, FX - 4, y - 3, 9, 18, "#12031c"), F(X, FX - 3, y - 2, 7, 16, "#e8f0f8"), F(X, FX - 3, y - 2, 2, 16, "#a8b8c8");
      },
    },
    temp: {
      ini(g, r) {
        const n = g.nv > 0.6 ? 6 : g.nv > 0.3 ? 5 : 4;
        r.S = []; while (r.S.length < n) { const k = ri(0, 4); if (r.S.length < 2 || r.S[r.S.length - 1] != k || r.S[r.S.length - 2] != k) r.S.push(k); }
        r.i = 0; r.v = 1; r.p = Math.max(0.42, 0.62 + 0.16 * g.sk); r.ok = 0; r.er = 0; r.T = 1.7 * n; r.on = -1;
      },
      tick(g, r, dt) {
        r.t += dt;
        if (r.lt > 0 && (r.lt -= dt) <= 0) r.on = -1;
        if (r.v) {
          const k = Math.floor((r.t - 0.7) / r.p);
          g.tempo(null);
          if (k >= 0 && k < r.S.length && k != r.uk) (r.uk = k), (r.on = r.S[k]), (r.lt = r.p * 0.7), snd("tick");
          if (k >= r.S.length) (r.v = 0), (r.t = 0), (r.on = -1), g.teclas(CK35P.map((x) => x[0]), "Agora você! Na <b>mesma ordem</b>.");
          if (!r.v) g.ph = "temp";
          return;
        }
        g.tempo(1 - r.t / r.T);
        if (r.i < r.S.length && r.t < r.T && r.er < 3) return;
        const q = h7Cl((r.ok - r.er * 0.5) / r.S.length, 0, 1);
        fecha(g, "temp", q, "temperou de cabeça, sem errar a ordem", "trocou os potes do tempero", "TEMPERO DE VÓ!", "Isso era glitter?", q >= 0.7 ? "O cheiro chegou até a plateia." : "O prato está brilhando no escuro.");
      },
      key(g, r, k) {
        const j = CK35P.findIndex((x) => x[0] == k);
        if (r.v || j < 0 || r.i >= r.S.length) return;
        r.on = j; r.lt = 0.18;
        if (j == r.S[r.i]) return r.ok++, r.i++, void snd("hit");
        r.er++; snd("miss"), fxShake(2, 0.12);
      },
      des(X, r) {
        CK35P.forEach(([k, n, c], j) => {
          const x = 108 + j * 46, on = r.on == j, y = on ? 74 : 80;
          F(X, x - 20, y - 6, 40, 36, on ? "#ffffff" : "#12031c"), F(X, x - 19, y, 38, 29, on ? c : shd(c, -2)), F(X, x - 14, y - 5, 28, 5, "#c9902a");
          F(X, x - 18, y + 8, 36, 11, "#12031c"), ntext(X, n, x, y + 16, n.length > 6 ? 4 : 5, "#ffffff"), ntext(X, P33TC[k], x, 68, 7, on ? "#d0106a" : "#7a2a5a");
        });
        for (let k = 0; k < r.S.length; k++) F(X, 176 - r.S.length * 5 + k * 10, 48, 8, 8, "#12031c"), F(X, 177 - r.S.length * 5 + k * 10, 49, 6, 6, k < r.i ? "#3ddc97" : "#a86a90");
      },
    },
    panela: {
      ini(g, r) { r.P = [0, 0, 0].map(() => ({ v: 0, w: 0 })); r.T = 13; r.ok = 0; r.er = 0; r.px = 0.8; r.vl = 0.78 - 0.24 * g.sk; },
      tick(g, r, dt) {
        r.t += dt;
        g.tempo(1 - r.t / r.T);
        if ((r.px -= dt) <= 0 && r.t < r.T - 1.2) {
          const L = r.P.filter((p) => !p.v && !(p.ta > 0));
          if (L.length) P(L).v = 0.01;
          r.px = Math.max(0.42, 1.05 - r.t * 0.045) * (1 + 0.2 * g.sk);
        }
        r.P.forEach((p) => {
          if (p.ta > 0) p.ta -= dt;
          if (p.su > 0) p.su -= dt;
          if (!p.v) return;
          p.v += dt * r.vl;
          if (p.v >= 1) (p.v = 0), (p.su = 0.8), r.er++, snd("miss"), fxShake(2, 0.15);
        });
        if (r.t < r.T) return;
        const q = h7Cl((r.ok - r.er * 0.7 - (r.fa || 0) * 0.4) / Math.max(1, r.ok + r.er), 0, 1);
        fecha(g, "panela", q, "domou três panelas ao mesmo tempo", "deixou o fogão virar vulcão", "FOGÃO DOMADO!", "DERRAMOU TUDO!", q >= 0.7 ? "Nem uma gota fora da panela." : "Tina levanta os pés da cadeira.");
      },
      key(g, r, k) {
        const j = ["arrowleft", "arrowup", "arrowright"].indexOf(k), p = r.P[j];
        if (!p) return;
        p.ta = 0.3;
        if (p.v > 0.12) return (p.v = 0), r.ok++, void snd("hit");
        r.fa = (r.fa || 0) + 1, snd("miss");
      },
      des(X, r, t) {
        F(X, 98, 106, 164, 6, "#12031c"), F(X, 99, 107, 162, 4, "#4a4a5e");
        r.P.forEach((p, j) => {
          const x = 126 + j * 54, tr = p.v > 0.5 ? Math.floor(t * 20) % 2 : 0, c = ["#e0304a", "#7b2cff", "#1f9a8a"][j];
          for (let k = 0; k < 6; k++) F(X, x - 14 + k * 5, 103 + ((k + Math.floor(t * 9)) % 2) * 2, 3, 4, k % 2 ? "#4ab8ff" : "#ffb03a");
          F(X, x - 19 + tr, 78, 38, 26, "#12031c"), F(X, x - 18 + tr, 79, 36, 24, c), F(X, x - 18 + tr, 79, 36, 3, shd(c, 1)), F(X, x - 25 + tr, 84, 7, 4, "#12031c"), F(X, x + 18 + tr, 84, 7, 4, "#12031c");
          ntext(X, P33TC[["arrowleft", "arrowup", "arrowright"][j]], x, 96, 9, "#ffffff");
          const h = Math.round(p.v * 16);
          if (h && !(p.ta > 0)) F(X, x - 15 + tr, 79 - h, 30, h + 1, "#ffffff"), [-12, -3, 6].forEach((a, k) => F(X, x + a, 75 - h - ((k + Math.floor(t * 8)) % 3), 6, 5, p.v > 0.6 ? "#ffd0d8" : "#ffffff"));
          const ty = p.ta > 0 ? 74 : 72 - h - (h ? 5 : 0);
          F(X, x - 18, ty, 36, 5, "#12031c"), F(X, x - 17, ty + 1, 34, 3, "#d8d8e8"), F(X, x - 3, ty - 4, 6, 4, "#12031c");
          if (p.su > 0) for (let k = 0; k < 6; k++) F(X, x - 20 + k * 7, 80 + ((k * 5) % 9), 5, 24 - ((k * 5) % 9), "#ffffff");
        });
      },
    },
    torre: {
      ini(g, r) { r.C = [{ x: 176, w: 46 }]; r.k = 0; r.n = 5; r.dx = P([-1, 1]); r.x = 176; r.f = R(0, 6); r.T = 20; r.vl = 2.3 - 0.6 * g.sk; r.s = 0; r.pr = 0; },
      tick(g, r, dt) {
        r.t += dt;
        r.pr += dt;
        r.f += dt * (r.vl + r.k * 0.28);
        r.x = 176 + Math.sin(r.f) * 50;
        g.tempo(1 - r.t / r.T);
        if (r.k < r.n && r.t < r.T && !r.caiu) return;
        if ((r.fw = (r.fw || 0) + dt) < 0.8) return;
        const q = h7Cl(r.s / r.n, 0, 1);
        fecha(g, "torre", q, "serviu uma torre de respeito", r.caiu ? "a torre desabou no balcão" : "o prato saiu torto", "PRATO DE CAPA!", r.caiu ? "DESABOU!" : "Torto, mas é arte", q >= 0.7 ? "Tina tira foto antes de comer." : "Tina procura o prato embaixo do prato.");
      },
      key(g, r, k) {
        if (k != "e" || r.k >= r.n || r.caiu || r.pr < 0.25) return;
        r.pr = 0;
        const b = r.C[r.C.length - 1], d = r.x - b.x, a = Math.abs(d);
        if (a > b.w * 0.62) return (r.caiu = { x: r.x, w: b.w }), snd("miss"), void fxShake(4, 0.3);
        const bom = a < 4 * (1 + 0.3 * g.sk);
        r.s += bom ? 1 : Math.max(0.15, 1 - a / (b.w * 0.55));
        r.C.push(bom ? { x: b.x, w: b.w } : { x: b.x + d / 2, w: Math.max(12, b.w - a) });
        r.k++;
        snd(bom ? "win" : "hit");
      },
      des(X, r, t) {
        const COR = ["#ffffff", "#d8923a", "#7ad06a", "#ffd24a", "#e0304a", "#ff9bd0"], cam = (x, w, y, c) => (F(X, x - w / 2 - 1, y - 1, w + 2, 11, "#12031c"), F(X, x - w / 2, y, w, 9, c), F(X, x - w / 2, y, w, 2, shd(c, 1)));
        F(X, 142, 107, 68, 4, "#12031c"), F(X, 143, 107, 66, 3, "#ffffff");
        r.C.slice(1).forEach((c, k) => cam(Math.round(c.x), Math.round(c.w), 97 - k * 10, COR[k + 1]));
        if (r.caiu) return [-20, -4, 12].forEach((a, k) => F(X, r.caiu.x + a, 100 + (k % 2) * 4, 12, 6, COR[(r.k % 5) + 1]));
        const b = r.C[r.C.length - 1];
        if (r.k < r.n) cam(Math.round(r.x), Math.round(b.w), 97 - r.k * 10 - 6, COR[r.k + 1]);
        else F(X, r.C[5].x - 2, 52, 5, 5, "#e0103a"), F(X, r.C[5].x, 48, 1, 4, "#3a9a4a");
      },
    },
  };
  p33(o, cb, D);
}

// ---------- registro ----------
{
  GAMES.roast7 = gRoast35;
  GAMES.cozinha7 = gCozinha35;
  Object.assign(MG4S.roast7, { n: "Roast ao Vivo", demo: "im34", vk: "ro35", go: "ACENDE A FOGUEIRA!", obj: "Queime as colegas sem deixar a plateia esfriar.", r: ["Decore a ficha: ela some antes da piada.", "Só uma piada é verdade sobre a colega. Solte no dourado.", "Errou? Desvie. Se a plateia esfriar, o gancho te puxa."], k: [["1–3 ou mouse", "escolher"], ["E", "soltar o final"], ["↑ ↓", "pular e abaixar"]], rk: ["Noite histórica", "Queimou, mas não torrou", "O gancho agradece"] });
  Object.assign(MG4S.cozinha7, { n: "Cozinha da Diva", demo: "ck35", vk: "ck35", go: "FOGO NO FOGÃO!", obj: "Cinco tarefas de cozinha, ao vivo e de unha feita.", r: ["Corte a comida, nunca a unha.", "Decore a ordem do tempero e tampe as panelas.", "Responda à jurada e empilhe o prato reto."], k: [["E", "cortar e empilhar"], ["← ↑ ↓ →", "potes e panelas"]], rk: ["Estrela na porta", "Dá para comer", "Chamem o delivery"] });
  SKMAP.roast7 = ["hum", "a ficha fica mais tempo, o anel é maior e os sapatos voam mais devagar"];
  SKMAP.cozinha7 = ["hum", "a esteira anda mais devagar e as panelas demoram a ferver"];
  const f = t25F;
  TUT25.roast7 = [
    { ic: "📋", t: "Decore a ficha", v: f(["📋", "a ficha aparece"], "→", ["🧠", "e some"], "→", ["🎯", "ache a piada verdadeira", 1]), d: ["A ficha diz o jeito, a peruca e o placar da colega.", "Só <b>uma</b> das três piadas é verdade sobre ela."] },
    { ic: "👠", t: "Se der errado, desvie", v: t25KS(["↓", "veio por cima"], ["↑", "veio por baixo"]), d: ["Piada ruim volta em forma de sapato."] },
    { ic: "🔥", t: "Não deixe esfriar", v: f(["🥶", "termômetro no fim"], "→", ["🪝", "o gancho te puxa", 1]), d: ["O calor da plateia cai enquanto você pensa.", "Se zerar, <b>a prova acaba ali</b>."] },
  ];
  TUT25.cozinha7 = [
    { ic: "🔪", t: "Corte e tempero", v: f(["🥕", "E na faca"], "→", ["💅", "unha não!"], "→", ["🧂", "repita a receita", 1]), d: ["Deixe unha e peruca passarem.", "Decore a ordem dos potes e repita nas setas."] },
    { ic: "🍲", t: "Panelas e prato", v: f(["🍲", "tampe a que ferver"], "→", ["🥞", "empilhe reto", 1]), d: ["Cada panela tem a sua seta.", "Camada torta deixa a próxima <b>menor</b>."] },
  ];
  ["roast7", "cozinha7"].forEach((k) => T25SKIP.delete(k));
  Object.assign(T25NM.Principais, { roast7: ["🔥", "Roast ao Vivo"], cozinha7: ["🍳", "Cozinha da Diva"] });
  const TX = {
    roast7: ["Roast ao Vivo: decore a ficha, ache a piada verdadeira, desvie dos sapatos.", ["piadas", "tempo do final", "desvio", "calor da plateia"], "Decida rápido: a plateia esfria enquanto você pensa."],
    cozinha7: ["Cozinha da Diva: cortar, temperar, tampar, responder e empilhar.", ["corte", "tempero", "panelas", "graça", "prato"], "Na esteira, deixar passar custa menos do que cortar a unha."],
  };
  Object.assign(G9T, TX);
  const gh0 = GH;
  GH = function (k) { return TX[k] ? TX[k][0] : gh0.apply(this, arguments); };
  if (P17["Comedy Challenge"]) Object.assign(P17["Comedy Challenge"], { p: [["📋", "Decorar a ficha da colega"], ["🎤", "Soltar a piada no tempo"], ["👠", "Desviar do que vier"]], t: "Três colegas, uma provocação e a Tina.", x: "A plateia esfriar: o gancho não avisa." });
  if (P17["Cozinha da Diva"]) Object.assign(P17["Cozinha da Diva"], { p: [["🔪", "Cortar e temperar"], ["🍲", "Vigiar as panelas"], ["🍽️", "Responder à jurada e montar o prato"]], t: "Cinco tarefas seguidas.", x: "Unha na comida." });
  MG4NOPROVA.add("cozinha7");
  M4DEMO.ck35 = (X, t, c) => {
    m4Stage(X, c);
    const x = 150 - ((t * 40) % 60), corta = x < 92 && x > 80;
    m4Q(X, corta ? 3 : 0, 34, 92, 0);
    M4F(X, 56, 80, 104, 8, "#5a5a70");
    [0, 60].forEach((a) => x + a < 156 && x + a > 60 && (M4F(X, x + a - 8, 73, 14, 6, "#ff8a2a"), M4F(X, x + a + 6, 72, 4, 3, "#3a9a4a")));
    const y = corta ? 62 : 46;
    M4F(X, 84, y - 8, 5, 9, "#a01a5a"), M4F(X, 83, y, 7, 16, "#e8f0f8");
    return corta ? 1 : 0;
  };
}
