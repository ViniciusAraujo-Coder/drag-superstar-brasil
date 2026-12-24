// =====================================================================================
// atuacao22.js · 16.1 · Novela das 9 com mecânica própria: DECORAR, GRAVAR E DECIDIR
// -------------------------------------------------------------------------------------
// Antes a Novela e o Filme de Terror eram o mesmo jogo (emoção + intensidade). Agora:
//   · Terror (terror7) continua em humor7.js: fuga do zumbi + emoção na medida.
//   · Novela (cena7) é este jogo, em 3 momentos:
//       1. Personagem: Mocinha, Vilã ou Gêmea. Ela muda como cada decisão cai na cena.
//       2. Leitura de mesa: o roteiro com as palavras-chave em dourado. O tempo de ensaio
//          cresce com Atuação; "Já decorei" encerra antes e vale confiança na gravação.
//       3. Gravação: a colega dá a deixa, a sua fala aparece com lacunas e você completa
//          de memória (as opções são todas plausíveis). No meio da cena vem um imprevisto
//          com 4 saídas sem pistas: o resultado depende da personagem e dos talentos, e muda
//          a próxima fala (mais tempo se a cena cresceu, menos se você ficou nervosa).
//   · All Stars: 4 falas, 4 opções por lacuna, 2 imprevistos e a "nota da diretora", que
//     troca uma palavra do roteiro no meio da gravação (vale a palavra nova).
// Contrato igual ao das outras provas: done(p) 0–100 e detalhes em S.mx7.
// =====================================================================================

const A22ROT = [
  {
    t: "O Testamento", ic: "📜", sit: "Velório da matriarca. A irmã chega de óculos escuros.",
    L: [
      ["Você tem coragem de aparecer aqui depois de tudo?", "Coragem eu tenho de {sobra|monte|família|berço}. O que me falta é {paciência|dinheiro|maquiagem|tempo}."],
      ["A mansão ficou pra mim. Está no testamento.", "Leia de novo, querida: a {mansão|fazenda|cobertura|lancha} é sua. O {cofre|jardim|cachorro|piano} é meu."],
      ["Mamãe sempre gostou mais de mim.", "Mamãe gostava de quem {visitava|ligava|cozinhava|obedecia}. Você só aparecia no {Natal|aniversário|domingo|carnaval}."],
      ["Eu vou contestar na justiça!", "Pode ir. O {advogado|juiz|tabelião|delegado} já almoçou comigo {ontem|hoje|sábado|terça}."],
      ["Você não presta!", "Eu não presto, mas eu {brilho|venço|herdo|chego}. E você só {chora|grita|perde|fala}."],
    ],
  },
  {
    t: "O Casamento Interrompido", ic: "💍", sit: "Igreja lotada. Você entra antes do “sim”.",
    L: [
      ["O que você está fazendo aqui? Ninguém te convidou!", "Eu não preciso de {convite|carona|vestido|licença}. Eu trouxe a {verdade|prova|carta|foto}."],
      ["Saia agora ou eu chamo a segurança!", "Chama. Mas antes conta onde você estava na {sexta|quinta|véspera|segunda} à {meia-noite|tarde|noite|hora do jantar}."],
      ["Isso é mentira! Não acreditem nela!", "Quem mente usa {véu|luva|salto|perfume} pra esconder o {rosto|anel|olhar|choro}."],
      ["Ele me ama! Ele escolheu a mim!", "Ele escolheu o {bolo|bufê|padre|cardápio}, querida. A noiva veio no {pacote|combo|brinde|sorteio}."],
      ["Você vai se arrepender disso!", "Arrependimento é pra quem {erra|perde|hesita|foge}. Eu só {corrijo|ganho|ajo|volto}."],
    ],
  },
  {
    t: "A Gêmea Perdida", ic: "👯", sit: "Quarto de hospital. Você acorda jurando que é outra pessoa.",
    L: [
      ["Graças a Deus você acordou! Lembra de mim?", "Lembro da sua {voz|bolsa|risada|unha}. Do seu {nome|rosto|cheiro|carro}, não."],
      ["Sou eu, sua irmã! Crescemos juntas!", "Minha irmã tinha uma {pinta|cicatriz|tatuagem|covinha} no {queixo|ombro|pulso|joelho}. Cadê?"],
      ["Você bateu a cabeça. Está confusa.", "Confusa está quem trocou os {berços|nomes|bebês|documentos} na {maternidade|igreja|creche|escola}."],
      ["Você não tem como provar nada!", "Eu guardei a {pulseira|chupeta|certidão|fita} do {hospital|batizado|cartório|berçário}."],
      ["Então… você sabe de tudo?", "Eu sei {tudo|demais|bastante|o suficiente}. E hoje à {noite|tarde|ceia|festa} todo mundo vai saber."],
    ],
  },
  {
    t: "A Fazenda dos Segredos", ic: "🐎", sit: "Varanda da fazenda. Tempestade lá fora.",
    L: [
      ["Você voltou… depois de dez anos.", "Voltei pelo que é {meu|nosso|justo|certo}. E pelo que você {roubou|escondeu|vendeu|queimou}."],
      ["Eu cuidei dessa terra sozinha!", "Cuidou da {terra|casa|safra|horta}, mas deixou o {celeiro|poço|pomar|curral} pegar fogo."],
      ["Foi um acidente, eu juro!", "Acidente não deixa {galão|fósforo|isqueiro|bilhete} de {gasolina|querosene|álcool|óleo} na porta."],
      ["O que você quer de mim?", "Quero a {escritura|chave|herança|verdade} na minha mão até o {amanhecer|almoço|domingo|leilão}."],
      ["E se eu disser não?", "Aí o {delegado|prefeito|padre|vizinho} vai adorar ouvir essa {história|fofoca|confissão|gravação}."],
    ],
  },
];
// personagens: o "jeito" de cada uma decide como os imprevistos caem
const A22PAP = [
  { id: "moc", ic: "😢", n: "Mocinha Sofredora", d: "sofre com classe" },
  { id: "vil", ic: "💄", n: "Vilã de Batom", d: "nunca perde a pose" },
  { id: "gem", ic: "👯", n: "Gêmea Trambiqueira", d: "mente até dormindo" },
];
// imprevistos: 4 saídas, nenhuma marcada como certa. st = talento que pesa; pr = quanto combina com a personagem;
// rel = efeito na relação com a colega de cena. A saída discreta nunca é punida (base mais alta, sem bônus).
const A22EV = [
  {
    id: "esq", ic: "😳", t: (n) => `${n} esqueceu a fala dela! A câmera continua rodando.`,
    o: [
      { n: "Puxar a fala dela", st: "atu", b: 48, pr: { vil: 14, moc: 6 } },
      { n: "Transformar em piada", st: "hum", b: 45, pr: { gem: 18 } },
      { n: "Silêncio e olhar fixo", st: "atu", b: 50, pr: { moc: 14, vil: 6 } },
      { n: "Seguir com a sua fala", st: null, b: 58, pr: {}, rel: 3 },
    ],
  },
  {
    id: "dir", ic: "📣", t: () => "A diretora grita do escuro: “Mais verdade!”",
    o: [
      { n: "Deixar a lágrima cair", st: "atu", b: 46, pr: { moc: 18 } },
      { n: "Baixar a voz até um sussurro", st: "atu", b: 50, pr: { vil: 12, moc: 6 } },
      { n: "Bater a mão na mesa", st: "pas", b: 46, pr: { vil: 10, gem: 10 } },
      { n: "Manter como estava", st: null, b: 57, pr: {} },
    ],
  },
  {
    id: "cen", ic: "🚪", t: () => "A porta do cenário despencou no meio da cena.",
    o: [
      { n: "Usar a porta na cena", st: "hum", b: 46, pr: { gem: 16, vil: 6 } },
      { n: "Fingir que nada aconteceu", st: "atu", b: 52, pr: { moc: 8, vil: 10 } },
      { n: "Sair de cena por ela, com classe", st: "pas", b: 44, pr: { vil: 18 } },
      { n: "Esperar a diretora cortar", st: null, b: 56, pr: {} },
    ],
  },
  {
    id: "tapa", ic: "👋", t: (n) => `${n} te deu um tapa que não estava no roteiro!`,
    o: [
      { n: "Devolver o tapa", st: "atu", b: 44, pr: { vil: 16, gem: 8 }, rel: -12 },
      { n: "Levar a mão ao rosto e chorar", st: "atu", b: 48, pr: { moc: 18 }, rel: 4 },
      { n: "Rir na cara dela", st: "hum", b: 46, pr: { gem: 16, vil: 8 }, rel: -4 },
      { n: "Seguir a fala, firme", st: null, b: 56, pr: {}, rel: 4 },
    ],
  },
];
// "{certa|d1|d2|d3}" → partes do texto e lacunas
function a22Parse(s) {
  const parts = [],
    gaps = [];
  let last = 0;
  s.replace(/\{([^}]+)\}/g, (m, body, at) => {
    parts.push(s.slice(last, at));
    const w = body.split("|");
    gaps.push({ ok: w[0], ds: w.slice(1) });
    parts.push(null);
    last = at + m.length;
    return m;
  });
  parts.push(s.slice(last));
  return { parts, gaps };
}

function gNovela22(o, cb) {
  o = o || {};
  const mini = !o.maxi,
    AS = !!((S && S.as) || (typeof ASM != "undefined" && ASM)),
    NL = mini ? 2 : AS ? 4 : 3, // falas gravadas
    NG = mini ? 1 : 2, // lacunas por fala
    NO = AS ? 4 : 3, // opções por lacuna
    NEV = mini ? 1 : AS ? 2 : 1, // imprevistos
    sk = h7Sk("atu"),
    oth = S.qs.filter((i) => i != S.me),
    pid = oth.length ? P(oth) : S.me,
    pname = Q[pid] ? h7First(pid) : "a colega",
    me = qE(S.me, { x: 196, y: 140, dir: 1, fixed: 1, tag: 1 }),
    pa = qE(pid, { id: "pa", x: 124, y: 132, dir: 2, fixed: 1, tag: 1 }),
    g = { tt: -3, title: o.title || "", ph: "pre", sel: 0, fb: "", fbt: 0 };
  // o roteiro: as primeiras NL trocas de um capítulo; cada fala só guarda NG lacunas (as outras viram texto)
  const rot = P(A22ROT),
    falas = rot.L.slice(0, NL).map(([cue, mine]) => {
      const x = a22Parse(mine),
        keep = x.gaps.map((_, i) => i).slice(0, NG);
      // lacunas não usadas viram texto normal
      let gi = 0;
      const parts = [],
        gaps = [];
      x.parts.forEach((p) => {
        if (p != null) return parts.push(p);
        const gp = x.gaps[gi++];
        if (keep.includes(gi - 1)) {
          parts.push(null);
          gaps.push(gp);
        } else parts.push(gp.ok);
      });
      return { cue, parts, gaps, ans: [] };
    });
  // imprevistos entre as falas (nunca antes da primeira nem depois da última)
  const evs = h7Sh(A22EV).slice(0, NEV),
    evAt = NEV >= 2 ? [1, NL - 1] : [Math.max(1, Math.floor(NL / 2))],
    plan = [];
  falas.forEach((f, i) => {
    const k = evAt.indexOf(i);
    if (k >= 0 && evs[k]) plan.push({ ev: evs[k] });
    plan.push({ fala: i });
  });
  // All Stars: a diretora troca uma palavra de uma fala ainda não gravada
  let troca = null;
  if (AS && NL >= 3) {
    const fi = NL - 1,
      f = falas[fi],
      gp = f.gaps[0],
      novo = gp.ds[0];
    troca = { fi, old: gp.ok, novo };
    plan.splice(plan.findIndex((x) => x.fala == fi), 0, { nota: 1 });
  }
  const res = { conf: 0, dec: [], rel: 0, mood: 1 };
  let el = null,
    step = -1;
  const fbk = (t, c) => {
    g.fb = t;
    g.fbt = 1.2;
    const f = el && el.querySelector(".h7-fb");
    if (f) {
      f.textContent = t;
      f.style.color = c;
      f.classList.remove("pop");
      void f.offsetWidth;
      f.classList.add("pop");
    }
  };
  const marca = (f, hl) =>
    f.parts.map((p, i) => {
      if (p != null) return h7Esc(p);
      const gi = f.parts.slice(0, i).filter((x) => x == null).length,
        gp = f.gaps[gi],
        a = f.ans[gi];
      if (hl == "ler") return `<b class=a22-k>${h7Esc(gp.ok)}</b>`;
      if (a) return `<b class="a22-w ${a.ok ? "y" : a.w ? "n" : "z"}">${h7Esc(a.w || "…")}</b>`;
      return `<b class="a22-w${gi == g.gi ? " cur" : ""}">____</b>`;
    }).join("");
  const cab = (sub, tt) => `<header class=h7-h><div class=h7-t><small>${rot.ic} ${h7Esc(rot.t)} · ${sub}</small><b>${tt}</b></div></header>`;

  // ---- 1. personagem ----
  const papRender = () => {
    g.ph = "pap";
    el = h7Root(g, "build a22");
    el.innerHTML = `<div class=h7-box>${cab("personagem", "Quem é você nesta cena?")}
<p class=a22-sit>${h7Esc(rot.sit)}</p>
<div class="h7-rack n3">${A22PAP.map((x, i) => `<button type=button class="h7-c${i == g.sel ? " on" : ""}" data-i=${i}><b class=h7-ic>${x.ic}</b><span class=h7-cn>${h7Esc(x.n)}</span><small>${h7Esc(x.d)}</small></button>`).join("")}</div></div>`;
    el.querySelectorAll(".h7-c").forEach((b) => (b.onclick = (ev) => (ev.stopPropagation(), (g.sel = +b.dataset.i), papPick())));
  };
  const papPick = () => {
    g.pap = A22PAP[g.sel];
    me.emo = () => g.pap.ic;
    typeof snd == "function" && snd("hit");
    lerRender();
  };

  // ---- 2. leitura de mesa ----
  const lerRender = () => {
    g.ph = "ler";
    g.td0 = g.td = Math.round(NL * (mini ? 5 : AS ? 5 : 6) * (1 + 0.3 * sk));
    el = h7Root(g, "build a22");
    el.innerHTML = `<div class=h7-box>${cab("leitura de mesa", "Decore as palavras em dourado")}
<div class=h7-time><i></i></div>
<ol class=a22-rot>${falas.map((f) => `<li><small>${h7Esc(pname)}: “${h7Esc(f.cue)}”</small><p>${g.pap.ic} ${marca(f, "ler")}</p></li>`).join("")}</ol>
<div class=a22-ft><span>${AS ? "Veterana: a diretora pode mudar o texto na gravação." : "Na gravação, as palavras somem."}</span><button type=button class="btn a22-go">✔ Já decorei</button></div></div>`;
    el.querySelector(".a22-go").onclick = (ev) => (ev.stopPropagation(), lerFim());
  };
  const lerFim = () => {
    if (g.ph != "ler") return;
    // terminar cedo vale confiança (até +10 no ritmo); esperar o tempo todo não é punido
    res.conf = Math.round(10 * h7Cl(g.td / g.td0, 0, 1));
    typeof snd == "function" && snd("hit");
    g.ph = "claq";
    g.pt = 1.4;
    el = h7Root(g, "live a22");
    el.innerHTML = `<div class=h7-live><div class=h7-say><p class=hk><b>🎬</b>Gravando! Cena 1, tomada 1…</p><div class=h7-fb></div></div></div>`;
  };

  // ---- 3. gravação ----
  const next = () => {
    step++;
    const x = plan[step];
    if (!x) return finish();
    if (x.ev) return evOpen(x.ev);
    if (x.nota) {
      g.ph = "nota";
      g.pt = 2.6;
      el = h7Root(g, "live a22");
      el.innerHTML = `<div class=h7-live><div class=h7-say><p class=hk><b>📝</b>Nota da diretora: na próxima fala, troque “${h7Esc(troca.old)}” por “${h7Esc(troca.novo)}”.</p><div class=h7-fb></div></div></div>`;
      return;
    }
    g.fi = x.fala;
    g.gi = 0;
    g.ph = "cue";
    g.pt = 1.7;
    pa.pose = 4;
    say(pid, "💬", 1);
    falaRender();
  };
  const certa = (fi, gi) => (troca && troca.fi == fi && gi == 0 ? troca.novo : falas[fi].gaps[gi].ok);
  const optsDe = (fi, gi) => {
    const gp = falas[fi].gaps[gi],
      ok = certa(fi, gi),
      ds = [gp.ok].concat(gp.ds).filter((w) => w != ok);
    return h7Sh([ok].concat(ds.slice(0, NO - 1)));
  };
  const falaRender = () => {
    const f = falas[g.fi];
    el = h7Root(g, "live a22");
    const gap = g.ph == "gap";
    el.innerHTML = `<div class=h7-live><div class=h7-say><p><b>🎬</b><span class=who>${h7Esc(pname)}:</span> “${h7Esc(f.cue)}”</p>
${g.ph != "cue" ? `<p class=a22-eu><b>${g.pap.ic}</b>${marca(f)}</p>` : ""}</div>
${gap ? `<div class="h7-hk a22-op">${g.opts.map((w, i) => `<button type=button class="h7-c sm${i == g.sel ? " on" : ""}" data-i=${i}><span class=h7-cn>${h7Esc(w)}</span></button>`).join("")}</div><div class=h7-time><i></i></div>` : ""}
<div class=h7-fb></div><div class=h7-sc>${falas.map((_, i) => `<i class="${i < g.fi ? "d" : i == g.fi ? "n" : ""}"></i>`).join("")}</div></div>`;
    el.querySelectorAll(".a22-op .h7-c").forEach((b) => (b.onclick = (ev) => (ev.stopPropagation(), (g.sel = +b.dataset.i), gapPick())));
    upd();
  };
  const gapOpen = () => {
    g.ph = "gap";
    g.opts = optsDe(g.fi, g.gi);
    g.sel = 0;
    g.td0 = g.td = (mini ? 6 : 5.5) * (1 + 0.3 * sk) * res.mood;
    falaRender();
  };
  const gapPick = (auto) => {
    if (g.ph != "gap") return;
    const f = falas[g.fi],
      w = auto ? null : g.opts[g.sel],
      ok = !!w && w == certa(g.fi, g.gi),
      vel = h7Cl(g.td / g.td0, 0, 1);
    f.ans[g.gi] = { w, ok, vel };
    if (!w) fbk("🫥 Deu branco! " + pname + " segurou a cena", "#ff9f43");
    else if (ok) fbk(vel > 0.55 ? "✨ Na ponta da língua!" : "✓ Lembrou", "#3ddc97");
    else fbk(troca && troca.fi == g.fi && g.gi == 0 && w == troca.old ? "📝 Era a palavra nova!" : "😬 Trocou a fala", "#ff5a6b");
    typeof snd == "function" && snd(ok ? "hit" : "miss");
    g.gi++;
    if (g.gi < f.gaps.length) {
      g.opts = optsDe(g.fi, g.gi);
      g.sel = 0;
      g.td0 = g.td = (mini ? 6 : 5.5) * (1 + 0.3 * sk) * res.mood;
      return falaRender();
    }
    // fala completa: ela sai inteira no palco
    const boa = f.ans.every((a) => a.ok);
    me.pose = boa ? 3 : 4;
    say(S.me, boa ? "💋" : "😅", 1);
    res.mood = 1;
    g.ph = "dita";
    g.pt = 1.6;
    falaRender();
  };
  // imprevisto
  const evOpen = (ev) => {
    g.ph = "ev";
    g.ev = ev;
    g.opts = h7Sh(ev.o);
    g.sel = 0;
    g.td0 = g.td = (mini ? 9 : 10) * (1 + 0.2 * sk);
    el = h7Root(g, "live a22");
    el.innerHTML = `<div class=h7-live><div class=h7-say><p class=hk><b>${ev.ic}</b>${h7Esc(ev.t(pname))}</p></div>
<div class="h7-hk a22-ev">${g.opts.map((x, i) => `<button type=button class="h7-c${i == g.sel ? " on" : ""}" data-i=${i}><span class=h7-cn>${h7Esc(x.n)}</span></button>`).join("")}</div><div class=h7-time><i></i></div><div class=h7-fb></div></div>`;
    el.querySelectorAll(".a22-ev .h7-c").forEach((b) => (b.onclick = (ev2) => (ev2.stopPropagation(), (g.sel = +b.dataset.i), evPick())));
    typeof fxShake == "function" && fxShake(2, 0.25);
    upd();
  };
  const evPick = (auto) => {
    if (g.ph != "ev") return;
    // sem escolha, a câmera segue com a saída discreta (não é punido)
    const x = auto ? g.ev.o.find((y) => !y.st) : g.opts[g.sel],
      bon = x.pr[g.pap.id] || 0,
      s = Math.round(h7Cl(x.b + (x.st ? (h7St(x.st) - 50) * 0.6 : 0) + bon + R(-6, 6), 0, 100));
    res.dec.push({ ev: g.ev.id, n: x.n, s, pap: bon > 0 });
    if (x.rel && S.rel && S.rel[pid] != null && pid != S.me) {
      S.rel[pid] = h7Cl(S.rel[pid] + x.rel, 0, 1000);
      res.rel += x.rel;
    }
    // consequência real: a próxima fala tem mais (ou menos) tempo
    res.mood = s >= 70 ? 1.3 : s < 45 ? 0.75 : 1;
    const t = s >= 70 ? "A cena cresceu! Você ganhou confiança" : s < 45 ? "Não funcionou… você ficou nervosa" : "Passou. A cena seguiu";
    fbk(t, s >= 70 ? "#3ddc97" : s < 45 ? "#ff5a6b" : "#ffd24a");
    me.pose = s >= 70 ? 3 : s < 45 ? 0 : 4;
    say(S.me, x.n.length > 26 ? g.ev.ic : x.n, 1);
    if (s >= 70 && typeof confetti == "function" && WD) confetti(WD, 14, me.x - 30, me.x + 30, 60);
    typeof snd == "function" && snd(s >= 70 ? "win" : s < 45 ? "miss" : "hit");
    g.ph = "evr";
    g.pt = 2;
    el.querySelectorAll(".a22-ev .h7-c").forEach((b) => {
      b.disabled = true;
      b.classList.toggle("on", +b.dataset.i == g.sel);
    });
    const tm = el.querySelector(".h7-time");
    if (tm) tm.remove();
  };
  const upd = () => {
    const tm = el && el.querySelector(".h7-time i");
    if (tm && g.td0) tm.style.transform = `scaleX(${h7Cl(g.td / g.td0, 0, 1)})`;
  };

  // ---- resultado ----
  const finish = () => {
    const A = [].concat(...falas.map((f) => f.ans)),
      ok = A.filter((a) => a.ok),
      memo = (100 * ok.length) / Math.max(1, A.length),
      ritmo = h7Cl(35 + (55 * ok.reduce((s, a) => s + a.vel, 0)) / Math.max(1, A.length) + res.conf, 0, 100),
      decis = res.dec.length ? res.dec.reduce((s, d) => s + d.s, 0) / res.dec.length : 55,
      pers = res.dec.length ? 40 + (60 * res.dec.filter((d) => d.pap).length) / res.dec.length : 55,
      N = { memo, ritmo, decis, pers },
      p = Math.round(h7Cl(0.45 * memo + 0.2 * ritmo + 0.25 * decis + 0.1 * pers, 0, 100));
    const W = [];
    if (memo >= 80) W.push([1, "sabia o texto de cor"]);
    else if (memo < 50) W.push([-1, "esqueceu boa parte do texto"]);
    if (decis >= 68) W.push([1, "resolveu o imprevisto na hora"]);
    else if (decis < 48) W.push([-1, "o imprevisto derrubou a cena"]);
    if (ritmo >= 75 && W.length < 3) W.push([1, "deixas rápidas, cena com ritmo"]);
    if (pers >= 80 && W.length < 3) W.push([1, "decisões com a cara da personagem"]);
    if (troca && W.length < 3) {
      const a = falas[troca.fi].ans[0];
      W.push(a && a.ok ? [1, "pegou a nota da diretora"] : [-1, "não pegou a nota da diretora"]);
    }
    if (!W.length) W.push([p >= 55 ? 1 : -1, p >= 55 ? "cena honesta, sem tropeços graves" : "cena sem firmeza"]);
    try {
      S.mx7 = { ep: S.ep, k: GFX && GFX.k, v: "novela", p, notas: N, razoes: W, papel: g.pap.n, obj: rot.t };
    } catch (e) {}
    g.res = { p };
    g.ph = "res";
    g.rt = 0;
    el = h7Root(g, "res a22");
    const LB = { memo: "Texto decorado", ritmo: "Ritmo das deixas", decis: "Imprevistos", pers: "Personagem" };
    el.innerHTML = `<div class=h7-ficha><small>🎬 Novela das 9 · ${h7Esc(pname)} contracenou</small>
<h3>${rot.ic} ${h7Esc(rot.t)} · ${g.pap.ic} ${h7Esc(g.pap.n)}</h3>
<blockquote>${falas.map((f) => `<p>${marca(f)}</p>`).join("")}</blockquote>
<div class=h7-bars>${Object.keys(N).map((k, i) => `<div class=h7-bar><span>${LB[k]}</span><i><u style="--w:${Math.round(N[k])}%;--d:${i * 0.08}s"></u></i></div>`).join("")}</div>
<ul class=h7-why>${W.map((x) => `<li class=${x[0] > 0 ? "y" : "n"}><b>${x[0] > 0 ? "✓" : "✗"}</b>${h7Esc(x[1])}</li>`).join("")}</ul>
<div class=h7-ft><button type=button class="btn h7-ok">▶ Continuar</button></div></div>`;
    el.querySelector(".h7-ok").onclick = (ev) => (ev.stopPropagation(), end());
  };
  const end = () => {
    if (g.ph == "end") return;
    g.ph = "end";
    h7Close();
    gFin(g, g.res.p, cb);
  };

  world({
    kind: "game",
    cine: 1,
    ttl: "NOVELA DAS 9",
    bg: bgSet,
    fx: fxSet,
    ents: [pa, me],
    hint: "",
    onKey: (k, ev) => {
      if (g.tt < 0) return 0;
      const ok = k == "e" || k == " " || k == "enter";
      const menu = g.ph == "pap" || g.ph == "gap" || g.ph == "ev";
      if (menu) {
        const n = g.ph == "pap" ? A22PAP.length : g.opts.length;
        if (k == "arrowleft" || k == "a" || k == "arrowup" || k == "w") g.sel = (g.sel + n - 1) % n;
        else if (k == "arrowright" || k == "d" || k == "arrowdown" || k == "s") g.sel = (g.sel + 1) % n;
        else if (ok) {
          if (ev && ev.repeat) return 1;
          g.ph == "pap" ? papPick() : g.ph == "gap" ? gapPick() : evPick();
          return 1;
        } else if (/^[1-4]$/.test(k) && +k <= n) {
          g.sel = +k - 1;
          g.ph == "pap" ? papPick() : g.ph == "gap" ? gapPick() : evPick();
          return 1;
        } else return 0;
        typeof snd == "function" && snd("tick");
        h7Sel(el, g.sel);
        return 1;
      }
      if (g.ph == "ler" && ok) {
        if (!(ev && ev.repeat)) lerFim();
        return 1;
      }
      if (g.ph == "res" && ok) {
        if (g.rt > 0.6) end();
        return 1;
      }
      return 0;
    },
    tick: (W, dt) => {
      if (gTick(g, dt)) {
        if (H7.el) H7.el.classList.toggle("blk", !!(typeof wblk == "function" && wblk()) && g.endT == null);
        return;
      }
      if (H7.el) H7.el.classList.remove("blk");
      if (g.tt < 0) return;
      if (g.ph == "pre") return papRender();
      if (H7.g !== g && g.ph != "end") return;
      if (g.ph == "ler" || g.ph == "gap" || g.ph == "ev") {
        g.td -= dt;
        upd();
        if (g.td <= 0) g.ph == "ler" ? lerFim() : g.ph == "gap" ? gapPick(1) : evPick(1);
      } else if (g.ph == "claq" || g.ph == "nota" || g.ph == "evr" || g.ph == "dita") {
        g.pt -= dt;
        if (g.pt <= 0) {
          me.pose = 0;
          pa.pose = 0;
          next();
        }
      } else if (g.ph == "cue") {
        g.pt -= dt;
        pa.pose = Math.sin(g.pt * 9) > 0.3 ? 4 : 0;
        if (g.pt <= 0) {
          pa.pose = 0;
          gapOpen();
        }
      } else if (g.ph == "res") g.rt += dt;
      if (g.fbt > 0) g.fbt -= dt;
    },
    ui: (X) => gOver(X, g),
  });
  WD.g = g;
}

// ---------- registro: a Novela passa a ser este jogo; o Terror segue no motor antigo ----------
{
  const c0 = GAMES.cena7;
  GAMES.cena7 = (o, cb) => (o && o.terror ? c0(o, cb) : gNovela22(o, cb));
  if (typeof MG4S != "undefined" && MG4S.cena7)
    Object.assign(MG4S.cena7, {
      k: [["mouse", "escolher"], ["← → E", "escolher pelo teclado"], ["1–4", "atalho"]],
      obj: "Decore o roteiro, grave as falas de memória e salve a cena nos imprevistos.",
      r: ["Escolha a personagem: ela muda como cada imprevisto cai.", "Na leitura de mesa, decore as palavras em dourado.", "Na gravação, complete as falas de memória. No imprevisto, escolha a saída."],
      rk: ["Digna de prêmio", "Segurou a cena", "Esqueceu o texto"],
    });
  if (typeof SKMAP != "undefined") SKMAP.cena7 = ["atu", "mais tempo para decorar e para lembrar; imprevistos caem melhor"];
  if (typeof GH == "function") {
    const gh0 = GH;
    GH = function (k) {
      if (k == "cena7") return "Decore o roteiro, grave de memória e salve a cena nos imprevistos.";
      return gh0.apply(this, arguments);
    };
  }
  if (typeof MX7NM != "undefined") Object.assign(MX7NM, { memo: "texto decorado", ritmo: "ritmo das deixas", decis: "imprevistos", pers: "personagem" });
  if (typeof G9T != "undefined") G9T.cena7 = ["Novela das 9: decore o roteiro e grave as falas de memória.", ["texto decorado", "ritmo", "imprevistos"], "Na leitura de mesa, as palavras douradas são as que vão sumir. No imprevisto, pense no jeito da sua personagem."];
  // demonstração do cartão: roteiro com palavras douradas → lacuna → a opção certa entra
  if (typeof M4DEMO != "undefined" && typeof M4F == "function")
    M4DEMO.cena7 = (X, t, c) => {
      typeof m4Stage == "function" && m4Stage(X, c);
      const tt = t % 6;
      M4F(X, 10, 8, 110, 50, "#fff8e8");
      for (let i = 0; i < 3; i++) {
        M4F(X, 16, 14 + i * 14, 30, 3, "#12031c");
        M4F(X, 50, 14 + i * 14, 22, 3, tt < 2.4 ? "#ffb400" : "#12031c55");
        M4F(X, 76, 14 + i * 14, 34, 3, "#12031c");
      }
      if (tt >= 2.4) {
        for (let i = 0; i < 3; i++) M4F(X, 128, 12 + i * 15, 30, 11, i == 1 && tt > 4 ? "#3ddc97" : "#2a0f45");
        if (tt > 4) M4F(X, 50, 28, 22, 3, "#3ddc97");
      }
      typeof m4Q == "function" && m4Q(X, tt > 4.2 ? 3 : 0, 140, 90, 1);
      return tt > 4 ? 1 : -1;
    };
}
// aula da Tina antes da primeira Novela (no lugar da aula de improviso)
{
  const A22AU = () => [
    `<h3>Como se grava uma novela</h3><div class=a16-li><div><b>🎭</b><span>A personagem decide como os imprevistos caem: o que é a cara dela funciona melhor.</span></div><div><b>📖</b><span>Na leitura de mesa, as palavras douradas são as que vão sumir.</span></div><div><b>⏱️</b><span>Terminou de decorar? “Já decorei” começa antes e dá confiança.</span></div><div><b>🎬</b><span>Esqueceu? A colega segura a cena, mas a fala perde força.</span></div></div>`,
  ];
  const a22Aula = async () => {
    await t15Falas(["Novela! Aqui não tem improviso solto: tem texto. Primeiro você lê, depois grava sem colinha."], 1);
    await a16Quadro("como funciona a novela", A22AU());
    await t15Falas(["E se algo der errado no meio da cena, não para! Escolha uma saída e siga."], 1);
  };
  if (typeof A16L != "undefined") A16L.novela = ["📖", "Novela", A22AU];
  if (typeof a17Prova == "function") {
    const ap0 = a17Prova;
    a17Prova = window.a17Prova = function (go) {
      if (xkOf(ce())[0] == "cena7" && typeof a16Aula == "function") return a16Aula("novela22", a22Aula, go);
      return ap0.apply(this, arguments);
    };
  }
}
