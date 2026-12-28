// 9.0 · O JOGO ENSINA A JOGAR
// =====================================================================
// Camada carregada por último. Não cria um segundo jogo: lê e embrulha o que já existe.
//  1. MODOS. Antes de escolher a queen: História (temporada guiada, recomendada para quem começa)
//     ou Livre (tudo liberado). Fica em S.modo ("hist" | "livre"); saves antigos contam como Livre.
//  2. TUTORIAL: desde a 10.0 mora em tour15.js. (Antes: PAUTA DA PRODUÇÃO, missões.)
//  3. WERK ROOM COM NORTE. Ao entrar, a Tina dá o recado do dia (o que acontece e o próximo passo);
//     uma seta mostra onde ir; o mapa "O que fazer aqui" separa Competição, Social e Informações.
//  4. MENOS COISA AO MESMO TEMPO. No modo História os imprevistos entram aos poucos:
//     ep. 1 sem pedidos, barracos ou eventos; ep. 2 com conversas e pedidos; do ep. 3 em diante, tudo.
//     Em qualquer modo, pop-up nenhum aparece por cima do recado da Tina.
//  5. CARTÃO DE CADA JOGO NO PADRÃO 1-2-3-4: o que está acontecendo, o que fazer, como fazer
//     (teclas) e o que acontece depois, com "o que conta na nota" próprio de cada prova.
//  6. PASSARELA. Cartão antes do desfile e, na sua vez, o comando grande na tela: [E] POSE NO ✖.
// =====================================================================
const G9 = { dom: typeof HTMLElement != "undefined" && typeof navigator != "undefined", modo: null, pick: 0, map: 0, sos: null, force: 0 };

// ---------- textos de cada prova: [o que está acontecendo, o que conta, como ir bem] ----------
const G9T = {
  danca: ["A música começou e a coreógrafa quer ver você no ritmo.", ["precisão", "combo"], "Olhe para a linha dourada, não para as setas que descem."],
  canto: ["Você está no estúdio gravando a melodia.", ["afinação", "tempo no tom"], "Faça movimentos curtos: a linha muda devagar."],
  memo: ["A coreógrafa mostra uma sequência de passos para você copiar.", ["memória", "ordem certa"], "Repita os passos baixinho. Na rodada espelho, ◀ vira ▶."],
  papa: ["Os paparazzi cercam você na saída do programa.", ["reflexo", "fotos boas"], "Espere a câmera vermelha e fuja da verde-limão."],
  pose: ["Sessão de fotos relâmpago: uma pose de cada vez.", ["pose certa", "intensidade"], "Solte quando a barra estiver no verde, nem antes nem depois."],
  salto: ["Corrida de salto 15: sua queen corre sozinha pelo cenário.", ["distância", "estrelas"], "Pulo curto para o que é baixo; passe por baixo das faixas."],
  luz: ["Ensaio de luz: o holofote passeia pelo palco.", ["tempo na luz", "poses no flash"], "Fique no centro do círculo e espere o POSE!"],
  fio: ["A passarela virou um fio dourado sobre o palco.", ["equilíbrio", "poses nas marcas"], "Corrija pouco e cedo: correção grande derruba."],
  atelie: ["Ateliê: pouco tempo e pouco dinheiro para fazer um look.", ["tema", "combinação", "acabamento"], "Gaste no que mais aparece: tecido e corte."],
  make: ["O pincel passeia pelo rosto da sua queen.", ["toques no lugar", "nada borrado"], "Aperte só dentro do círculo verde."],
  look: ["A arara gira e o relógio corre.", ["tema", "cores que combinam"], "Escolha uma cor-base e siga com ela."],
  novela: ["Gravação de novela: a colega solta a fala e a diretora espera sua reação.", ["emoção certa", "rapidez"], "Leia a fala inteira antes de reagir."],
  cena: ["Gravação de novela: corra até a marca e contracene.", ["chegar na marca", "emoção certa"], "Primeiro a marca ✚, depois a emoção."],
  piada: ["Stand-up curto: você escolhe a piada e a hora de soltar.", ["timing", "ousadia"], "Piada pesada vale mais, mas a zona verde é menor."],
  talk: ["Entrevista no sofá, cara a cara.", ["atenção a ela", "variedade"], "Olhe a cara dela antes de olhar as respostas."],
  impro: ["Improviso: a parceira solta uma deixa e você responde na hora.", ["continuar a cena", "personalidade", "ritmo"], "Negar a ideia da parceira mata a cena."],
  stand: ["Show ao vivo: cada setor da plateia quer uma coisa.", ["setores felizes", "rapidez"], "Atenda primeiro quem está perdendo a paciência."],
  tips: ["Show ao vivo: cada setor da plateia pede um gesto.", ["setores felizes", "rapidez"], "Atenda primeiro quem está perdendo a paciência."],
  transf7: ["Makeover: você escolhe uma convidada e as duas viram uma dupla.", ["harmonia da dupla", "tema", "execução", "semelhança"], "Repita uma cor ou peça nas duas: é o fio que liga a dupla."],
  costura7: ["Desafio de criação: uma peça do zero, do molde ao acabamento.", ["tema", "material", "execução", "acabamento"], "Olho no orçamento: tecido caro pede corte limpo."],
  make7: ["Make de conceito para a capa de revista.", ["conceito", "base", "olhos", "contorno", "acabamento"], "Base no tom do pescoço; esfume só até o ponto."],
  comedia7: ["Show de imitações: você edita o número com clipes e apresenta ao vivo.", ["coerência", "criatividade", "timing", "plateia"], "Discussão seguida de revelação vira “Bomba!”. Olhe as pontas ⚡😂💧✨ antes de colar dois clipes."],
  roast7: ["Roast: edite o número com clipes e solte piadas sobre as colegas.", ["coerência", "criatividade", "timing", "impacto"], "Discussão seguida de revelação vira “Bomba!”. Olhe as pontas ⚡😂💧✨ antes de colar dois clipes."],
  veneno7: ["Comédia ácida: edite o número e solte o veneno ao vivo.", ["coerência", "criatividade", "timing", "impacto"], "Discussão seguida de revelação vira “Bomba!”. Olhe as pontas ⚡😂💧✨ antes de colar dois clipes."],
  comercial7: ["Comercial de TV: edite o anúncio com clipes e grave ao vivo.", ["coerência", "criatividade", "timing", "venda"], "Discussão seguida de revelação vira “Bomba!”. Olhe as pontas ⚡😂💧✨ antes de colar dois clipes."],
  cozinha7: ["Programa de culinária cômico: edite o programa e apresente.", ["coerência", "criatividade", "timing", "plateia"], "Discussão seguida de revelação vira “Bomba!”. Olhe as pontas ⚡😂💧✨ antes de colar dois clipes."],
  marca7: ["Lançamento de marca: edite a campanha e venda ao vivo.", ["coerência", "criatividade", "timing", "venda"], "Discussão seguida de revelação vira “Bomba!”. Olhe as pontas ⚡😂💧✨ antes de colar dois clipes."],
  cena7: ["Novela das 9: edite a cena com clipes e grave.", ["emoção certa", "intensidade", "coerência"], "Segure E para dar intensidade e solte na faixa; passou dela, vira canastrona."],
  terror7: ["Filme de terror: fuja do zumbi até a marca ✚ e atue o medo.", ["fuga", "emoção", "intensidade"], "Primeiro chegue à marca; depois capriche nas reações."],
  canto7: ["Número vocal: você canta a música do episódio no palco.", ["altura certa", "sustentação", "fôlego", "clímax"], "Respire nos 💨: sem fôlego, a nota cai."],
  coreo7: ["Coreografia: você monta a rotina e depois dança cada passo no tempo.", ["rotina", "tempo", "formação"], "Escolha passos que combinem com os seus talentos."],
  passarela: ["Desfile no tema da semana: cada queen anda até a marca e posa para os jurados.", ["look no tema", "pose na marca", "glam"], "Aperte quando os pés dela cobrirem o ✖. Glam feito na Werk Room ajuda."],
};
const G9CTX = (ctx, sp) => {
  const c = String(ctx || "").toUpperCase(),
    t = G9T[sp.key] || G9T[String(sp.vkey || "").split(":")[0]];
  if (/LIP|DUBLA|SOBREVIV/.test(c) || /:lip$/.test(sp.vkey || "")) return "Lip Sync: você e outra queen dublam a mesma música. Só uma fica.";
  if (/SALA DE JOGOS|TREINO/.test(c)) return "Treino na Sala de Jogos, sem plateia e sem jurados.";
  if (/DUELO/.test(c)) return "Duelo na Werk Room: você contra uma colega, valendo orgulho.";
  return t ? t[0] : "Uma prova nova da temporada.";
};

// ---------- utilidades ----------
const g9Esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const g9In = () => typeof INS != "undefined" && INS && typeof S != "undefined" && S && S.qs && Q[S.me];
const g9Hist = () => g9In() && S.modo == "hist";
const g9Werk = () => typeof WD != "undefined" && WD && WD.cfg && WD.cfg.kind == "werk" && GMODE == "dock" && !S.spec;
const g9Game = () => (typeof document != "undefined" ? document.getElementById("game") : null);
const g9Key = (k) => k;
const g9Pref = () => {
  try {
    return localStorage.getItem("dsb_modo");
  } catch (e) {
    return null;
  }
};

// ---------- 2. o tutorial mora em src/systems/tour15.js (a visita aos bastidores) ----------
function wblkSafe() {
  try {
    return typeof wblk == "function" && wblk();
  } catch (e) {
    return false;
  }
}
// pedidos e perguntas das queens esperam você ir falar com ela: um "!" na cabeça avisa
function g9Pend(i) {
  return (G9.sos && G9.sos.i === i && G9.sos.ep === S.ep) || (S.ask && !S.ask.riv && S.ask.i === i);
}

// ---------- mapa "O que fazer aqui": Competição · Social · Informações ----------
function g9Walk(pr) {
  const W = WD,
    me = W && W.me;
  if (!me || !pr) return;
  let tt = tOf(W, pr.x + pr.w / 2, pr.y + pr.h / 2);
  tt = nearFree(W, tt[0], tt[1], me);
  if (!tt) return;
  const p = bfs(W, ...tOf(W, me.x, me.y), tt[0], tt[1]);
  if (!p) return;
  me.path = p;
  W.goal = null;
  const l = p[p.length - 1] || [me.x, me.y];
  W.mark = { x: l[0], y: l[1], t: 1.2 };
}
function g9Prop(re) {
  return WD && WD.props ? WD.props.find((p) => re.test(typeof p.label == "function" ? p.label() : p.label || "")) : null;
}
function g9Map() {
  if (!g9Werk()) return;
  const g = g9Game();
  let el = document.getElementById("g9map");
  if (G9.map && el) return g9MapClose();
  if (!el) {
    el = document.createElement("div");
    el.id = "g9map";
    g.appendChild(el);
  }
  const e = ce() || {},
    ap = S.ap || 0,
    nm = (i) => Q[i].n.split(" ")[0],
    it = (ic, t, d, js, b) => `<li><span class=g9m-ic aria-hidden=true>${ic}</span><span class=g9m-tx><b>${t}</b><small>${d}</small></span><button type=button class="btn sm" onclick="${js}">${b}</button></li>`,
    walk = (re) => `g9MapClose();g9Walk(g9Prop(${re}))`,
    oth = S.qs.filter((i) => i != S.me);
  el.innerHTML = `<div class=g9m-card role=dialog aria-label="o que fazer na Werk Room"><div class=g9m-hd><b>🗺️ O QUE FAZER AQUI</b><span>Você tem <b>${ap}</b> ${ap == 1 ? "ação" : "ações"} ★ neste episódio. Conversar e ler painéis não gasta nada.</span><button type=button class="btn sm ghost" onclick="g9MapClose()" aria-label="fechar">✕</button></div><div class=g9m-cols>
<section class=g9m-c style="--c:#ffd24a"><h3>🏆 COMPETIÇÃO</h3><p class=g9m-next>Próxima prova: <b>${g9Esc(e.f ? "Grande Final" : e.t || "")}</b>${e.d ? ` · ${g9Esc(e.d)}` : ""}</p><ul>
${it("🚪", "Porta do palco", e.f ? "Ir para a Grande Final" : "Ir para a Mini Challenge e a prova", walk("/Porta/"), "Ir até lá")}
${it("🎤", "Tablado · ensaiar", "até +13 de ensaio na prova principal · 1 ação", walk("/Tablado/"), "Ir até lá")}
${it("💄", "Penteadeira · glam", "até +13 de glam na passarela · 1 ação", walk("/Penteadeira/"), "Ir até lá")}
${it("🛋️", "Sofá · descansar", "até +39 de energia · 1 ação", walk("/Sofá/"), "Ir até lá")}
${it("🕹️", "Fliperama", "Treinar um minijogo · 1 ação", walk("/Fliperama/"), "Ir até lá")}
</ul></section>
<section class=g9m-c style="--c:#ff4fa8"><h3>💬 SOCIAL</h3><p class=g9m-next>Converse, faça amigas, alianças… ou rivais.</p><ul class=g9m-qs>${oth
    .map((i) => `<li><span class=g9m-av>${av(Q[i], 32)}</span><span class=g9m-tx><b>${g9Esc(nm(i))}</b><small>${g9Esc(rl(i))}${S.riv === i ? " · ⚔️ rival" : ""}</small></span><button type=button class="btn sm ghost" onclick="g9MapClose();goTo(${i})">Ir falar</button></li>`)
    .join("")}</ul></section>
<section class=g9m-c style="--c:#3a9aff"><h3>📊 INFORMAÇÕES</h3><p class=g9m-next>Ler não gasta ações.</p><ul>
${it("📊", "Desempenho", "talentos, energia e semanas", "g9MapClose();tabO('des')", "Abrir")}
${it("👥", "Amizades", "como cada queen se sente com você", "g9MapClose();tabO('ami')", "Abrir")}
${it("🏆", "Ranking", "a colocação de cada queen, episódio a episódio", "g9MapClose();tabO('tra')", "Abrir")}
${it("📋", "Acordos", "alianças, uniões e pactos", "g9MapClose();tabO('aco')", "Abrir")}
${it("📖", "Guia da Tina", "rever qualquer explicação, treinar e consultar as regras", "g9MapClose();g9Guia(0)", "Abrir")}
</ul></section></div></div>`;
  el.hidden = false;
  G9.map = 1;
  const b = el.querySelector("button");
  b && b.focus && b.focus({ preventScroll: true });
}
function g9MapClose() {
  const el = document.getElementById("g9map");
  G9.map = 0;
  if (el) {
    el.hidden = true;
    el.innerHTML = "";
  }
}
function g9Guia(pg) {
  if (typeof ajuda != "function") return;
  g9MapClose();
  pg != null && typeof CX != "undefined" && CX.guia ? CX.guia(pg) : ajuda();
}

// ---------- seta da missão (desenhada por cima da Werk Room) ----------
function g9Arrow(X, W) {
  if (G9.map) return;
  const F0 = (a, c, w, h, col) => {
    X.fillStyle = col;
    X.fillRect(Math.round(a), Math.round(c), w, h);
  };
  // "!" em balão sobre quem tem um pedido ou uma pergunta guardada para você
  W.ents.forEach((e) => {
    if (e.me || e.hid || typeof e.id != "number" || !g9Pend(e.id)) return;
    const x = Math.round(e.x),
      y = Math.round(e.y) - 70 + Math.round(Math.sin(W.t * 4) * 1.5);
    // balão 15×17 com rabinho, "!" alto: legível mesmo no meio dos emojis de humor
    F0(x - 7, y - 17, 15, 17, "#0b0214");
    F0(x - 3, y, 7, 2, "#0b0214");
    F0(x - 1, y + 2, 3, 2, "#0b0214");
    F0(x - 6, y - 16, 13, 15, "#ffd24a");
    F0(x - 6, y - 16, 13, 2, "#fff3b0");
    F0(x - 2, y - 1, 5, 1, "#ffd24a");
    F0(x - 1, y - 13, 3, 7, "#0b0214");
    F0(x - 1, y - 5, 3, 3, "#0b0214");
  });
}

// ---------- 5. cartão das provas no padrão 1-2-3-4 ----------
function g9Card(sp, op) {
  const el = MG4.el;
  if (!el || !sp || el.querySelector(".g9s")) return;
  const card = el.querySelector(".mg4i-card"),
    obj = el.querySelector(".mg4i-obj"),
    keys = el.querySelector(".mg4i-keys"),
    t = G9T[sp.key] || G9T[String(sp.vkey || "").split(":")[0]],
    ctx = op.ctx || "";
  if (!card || !obj || !keys) return;
  const s1 = document.createElement("p");
  s1.className = "g9s g9s1";
  s1.textContent = G9CTX(ctx, sp);
  obj.before(s1);
  if (t && !/SALA DE JOGOS|TREINO/.test(ctx.toUpperCase())) {
    const s4 = document.createElement("p");
    s4.className = "g9s g9s-bem";
    s4.textContent = "💡 " + t[2];
    keys.after(s4);
  }
  // cartão completo: demonstração e teclas ao lado das regras
  const body = el.querySelector(".mg4i-body");
  if (body) {
    const cols = document.createElement("div"),
      ca = document.createElement("div"),
      cb = document.createElement("div");
    cols.className = "g9cols";
    ca.className = "g9c-a";
    cb.className = "g9c-b";
    s1.before(cols);
    const rules = body.querySelector(".mg4i-rules"),
      art = body.querySelector(".mg4i-demo, .mg4i-big");
    ca.append(s1, obj);
    if (rules) ca.append(rules);
    if (art) cb.append(art);
    cb.append(keys);
    cols.append(ca, cb);
    body.remove();
    card.classList.add("g9w");
  }
  try {
    mg4Place();
  } catch (e) {}
}

// ---------- 6. passarela: cartão antes e comando na tela durante ----------
const G9RUN = {
  key: "passarela",
  vkey: "passarela",
  ic: "👠",
  n: "Passarela",
  cat: "habilidade",
  obj: "Na sua vez, aperte E (ou Espaço) quando os pés da sua queen passarem em cima do ✖.",
  r: ["As outras desfilam antes: espere a sua vez.", "Sua queen anda sozinha até a marca ✖.", "No ✖ vale +8; perto, +5 ou +2; longe ou tarde demais, −3."],
  k: [["E · Espaço", "posar na marca ✖"]],
  demo: "g9run",
  go: "DESFILA!",
};
function g9Cue() {
  const g = g9Game();
  if (!g) return;
  let el = document.getElementById("g9cue");
  const R4 = typeof S4 != "undefined" && S4.rw,
    on = R4 && WD && WD.cfg && WD.cfg.kind == "run" && R4.cur && R4.cur.id === S.me && (R4.ph == "in" || R4.ph == "down");
  if (!on) {
    if (el) el.hidden = true;
    return;
  }
  if (!el) {
    el = document.createElement("div");
    el.id = "g9cue";
    el.setAttribute("aria-live", "polite");
    g.appendChild(el);
  }
  const d = Math.abs((R4.cur.y || 0) - 116),
    now = R4.ph == "down" && d <= 6,
    k = "E";
  const h = `<kbd>${k}</kbd><b>${now ? "AGORA! POSE NO ✖" : "POSE QUANDO OS PÉS COBRIREM O ✖"}</b><small>${R4.ph == "in" ? "é a sua vez: ela está entrando" : now ? "" : "ela anda sozinha até a marca"}</small>`;
  if (el._h !== h) {
    el._h = h;
    el.innerHTML = h;
  }
  el.classList.toggle("now", now);
  el.hidden = false;
}

// ---------- 1. tela de escolha do modo ----------
function g9Modo() {
  gm("full");
  const novo = !(typeof hofl == "function" && hofl().length) && ![1, 2, 3].some((n) => load(n)),
    pref = g9Pref() || (novo ? "hist" : "livre");
  A.innerHTML = `<div class=g9modo><header><p class=g9m-kick>📼 ANTES DE GRAVAR</p><h2>Como você quer jogar?</h2><p class=sm>Os dois modos usam a mesma competição, as mesmas queens e as mesmas provas. Muda o jeito de apresentar.</p></header><div class=g9modo-c>
<button type=button class="g9modo-o${pref == "hist" ? " on" : ""}" onclick="g9ModoOk('hist')"><span class=g9modo-b>RECOMENDADO PARA COMEÇAR</span><b>📺 Modo História</b><span>Sua primeira temporada com a produção ao lado: uma dica curta por vez, no lugar certo, e menos imprevistos nos primeiros episódios.</span><ul><li>Aprende fazendo, sem telas de regras</li><li>Intrigas entram aos poucos</li><li>Dá para pular quando quiser</li></ul></button>
<button type=button class="g9modo-o${pref == "livre" ? " on" : ""}" onclick="g9ModoOk('livre')"><span class=g9modo-b>PARA QUEM JÁ CONHECE</span><b>🎛️ Modo Livre</b><span>A competição completa desde o primeiro minuto, sem dicas na tela. Quando quiser ajuda, ela está no 📖 Guia e no 🗺️ mapa (tecla M).</span><ul><li>Tudo liberado desde o episódio 1</li><li>Nenhuma interrupção didática</li><li>Ajuda só quando você procura</li></ul></button>
</div><div class=c><button type=button class="btn ghost" onclick="window.title()">← Menu</button></div></div>`;
  const b = A.querySelector(".g9modo-o.on");
  b && b.focus && b.focus({ preventScroll: true });
}
function g9ModoOk(m) {
  G9.modo = m;
  G9.pick = 1;
  try {
    localStorage.setItem("dsb_modo", m);
  } catch (e) {}
  typeof sfx == "function" && sfx("open");
  shw();
}

// ---------- ganchos ----------
// werk15.js chama no fim do desenho da sala
function wkTopHook(X, t, W) {
  try {
    g9Arrow(X, W);
    t15Arrow(X, W);
    t15Ui(X, W);
  } catch (e) {}
}
(() => {
  if (typeof window == "undefined") return;
  const wrap = (name, after, before) => {
    const f = window[name];
    if (typeof f != "function") return;
    window[name] = function () {
      if (before) {
        const r = before.apply(this, arguments);
        if (r === false) return;
      }
      const out = f.apply(this, arguments);
      try {
        after && after.apply(this, arguments);
      } catch (e) {
        console.error("[guia] " + name, e);
      }
      return out;
    };
  };
  // modo: escolhido antes do elenco; vale para a temporada nova
  wrap("title", () => {
    G9.pick = 0;
    G9.modo = null;
    g9MapClose();
  });
  {
    const sh0 = shw;
    shw = window.shw = function () {
      if (G9.dom && !G9.pick && !(typeof ASM != "undefined" && ASM) && typeof A != "undefined" && A && typeof document != "undefined" && document.getElementById("game")) return g9Modo();
      return sh0.apply(this, arguments);
    };
  }
  {
    const st0 = start;
    start = window.start = function () {
      const r = st0.apply(this, arguments);
      try {
        if (S && !S.modo) S.modo = typeof ASM != "undefined" && ASM ? "livre" : G9.modo || "livre";
        if (S && (!S.g9 || S.g9.s == null)) S.g9 = { s: 0, off: S.modo != "hist" ? 1 : 0, v: 2 };
      } catch (e) {}
      return r;
    };
  }
  // Werk Room: integração e eventos; um pedido ou pergunta guardado abre quando você vai falar com a queen
  {
    const mn0 = menu;
    menu = window.menu = function (i) {
      try {
        if (g9In() && G9.sos && G9.sos.i === i && G9.sos.ep === S.ep && typeof qlHelpShow == "function") {
          G9.sos = null;
          G9.force = 1;
          qlHelpShow(i);
          G9.force = 0;
          return;
        }
        if (g9In() && S.ask && !S.ask.riv && S.ask.i === i && typeof askShow == "function") {
          G9.force = 1;
          askShow();
          G9.force = 0;
          return;
        }
      } catch (e) {
        G9.force = 0;
      }
      return mn0.apply(this, arguments);
    };
  }
  {
    const aj0 = ajuda;
    ajuda = window.ajuda = function () {
      const r = aj0.apply(this, arguments);
      try {
        // dentro da temporada, "voltar" leva de volta à Werk Room e não ao menu
        if (g9In()) A.querySelectorAll('[data-back="window.title()"]').forEach((x) => x.setAttribute("data-back", "werk()"));
      } catch (e) {}
      return r;
    };
  }
  // passarela: cartão antes de começar
  if (typeof s4Runway == "function" && typeof mg4Show == "function") {
    const rw0 = s4Runway;
    s4Runway = window.s4Runway = function (perf) {
      if (S.spec || !G9.dom || !document.getElementById("game")) return rw0.apply(this, arguments);
      const e = ce() || {},
        a = arguments,
        self = this;
      // 23.0: se a Tina acabou de ensaiar com ela, o cartão entra curto
      if (typeof t15Visto == "function" && t15Visto("runway") && !mg4Seen().passarela) mg4Seen().passarela = 0.5;
      gm("dock");
      const seen = typeof mg4Seen == "function" ? mg4Seen() : {};
      mg4Show(G9RUN, { full: !seen.passarela, ctx: "PASSARELA · TEMA " + String(e.run || "").toUpperCase(), title: "Passarela: " + (e.run || ""), _g9: 1, onGo: () => (typeof mg4Mark == "function" && mg4Mark("passarela"), rw0.apply(self, a)) });
    };
  }
  // teclas do cartão da passarela (os jogos do palco têm as suas no gamefx.js)
  document.addEventListener(
    "keydown",
    (e) => {
      if (typeof MG4 == "undefined" || !MG4.on || !MG4.on.op || !MG4.on.op._g9) return;
      const k = (e.key || "").toLowerCase();
      if (["e", " ", "enter"].includes(k) && !e.repeat) mg4Go();
      if (k != "escape") {
        e.preventDefault();
        e.stopImmediatePropagation();
      }
    },
    true
  );
  // cartão 1-2-3-4 em toda prova
  if (typeof mg4Show == "function") {
    const ms0 = mg4Show;
    mg4Show = window.mg4Show = function (sp, op) {
      const r = ms0.apply(this, arguments);
      try {
        g9Card(sp, op || {});
      } catch (e) {
        console.error("[guia] cartão", e);
      }
      return r;
    };
  }
  if (typeof M4DEMO != "undefined")
    M4DEMO.g9run = function (X, t, c) {
      m4Stage(X, c);
      const T = 2.6,
        u = (t % T) / T,
        y = 30 + Math.min(1, u / 0.7) * 50,
        hit = u > 0.66 && u < 0.8;
      X.fillStyle = "#ffd24a";
      for (let k = -4; k <= 4; k++) {
        X.fillRect(84 + k, 80 + k, 2, 2);
        X.fillRect(84 + k, 80 - k, 2, 2);
      }
      m4Q(X, hit ? 34 : u < 0.7 ? (Math.floor(t * 6) % 2 ? 1 : 2) : 0, 84, Math.round(y), 0);
      if (hit && u < 0.7) M4F(X, 0, 0, 168, 96, "#ffffff66");
      return hit ? 0 : -1;
    };
  // modo História: imprevistos entram aos poucos
  wrap("humanEv", null, () => {
    if (g9Hist() && S.ep < 1) {
      S.hev = { ep: S.ep };
      return false;
    }
  });
  wrap("prodEv", null, () => (g9Hist() && S.ep < 2 ? false : undefined));
  wrap("event", () => {
    if (g9Hist() && S.ep < 2) {
      S.dr = null;
      S.pp = null;
    }
  });
  if (typeof qlEvPick == "function") {
    const qp0 = qlEvPick;
    qlEvPick = window.qlEvPick = function (W) {
      if (G9.map || g9Cur()) return;
      if (g9Hist() && S.ep < 1) return;
      return qp0.apply(this, arguments);
    };
  }
  if (typeof askShow == "function") {
    const as0 = askShow;
    askShow = window.askShow = function () {
      // provocação da rival é acontecimento: abre na hora. Pergunta comum espera você ir falar com ela.
      if (!G9.force && S.ask && !S.ask.riv) return;
      if (G9.map) return setTimeout(() => window.askShow(), 1200);
      return as0.apply(this, arguments);
    };
  }
  if (typeof qlHelpShow == "function") {
    const qh0 = qlHelpShow;
    qlHelpShow = window.qlHelpShow = function (i) {
      if (G9.force || !G9.dom) return qh0.apply(this, arguments);
      G9.sos = { i, ep: S.ep };
      if (typeof QL != "undefined") QL.help = null;
      typeof wmsg == "function" && wmsg(`❗ ${Q[i].n.split(" ")[0]} quer falar com você`);
    };
  }
  // botão do Guia no alto da tela, durante a temporada
  {
    const hu0 = hudR;
    hudR = window.hudR = function () {
      const r = hu0.apply(this, arguments);
      try {
        const hb = document.querySelector("#hud .hbtn");
        if (hb && g9In() && !document.getElementById("g9mapa")) {
          const b = document.createElement("button");
          b.id = "g9mapa";
          b.className = "btn sm ghost";
          b.title = "O que fazer aqui (M)";
          b.setAttribute("aria-label", "o que fazer aqui");
          b.innerHTML = "🗺️";
          b.onclick = () => g9Map();
          hb.prepend(b);
        }
        const mb = document.getElementById("g9mapa");
        if (mb) mb.hidden = !g9In() || !g9Werk();
        if (hb && g9In() && !document.getElementById("g9guia")) {
          const b = document.createElement("button");
          b.id = "g9guia";
          b.className = "btn sm ghost";
          b.title = "Guia da Tina";
          b.setAttribute("aria-label", "guia da Tina");
          b.innerHTML = "📖";
          b.onclick = () => (g9Werk() ? g9Guia() : typeof wmsg == "function" && WD ? wmsg("O 📖 Guia abre na Werk Room") : null);
          hb.prepend(b);
        }
        const gb = document.getElementById("g9guia");
        if (gb) gb.hidden = !g9In() || !g9Werk();
      } catch (e) {}
      return r;
    };
  }
  // M abre o mapa na Werk Room; Esc fecha
  document.addEventListener(
    "keydown",
    (e) => {
      const k = (e.key || "").toLowerCase(),
        tg = e.target;
      if (tg && (tg.tagName == "INPUT" || tg.tagName == "TEXTAREA")) return;
      if (G9.map && k == "escape") {
        g9MapClose();
        e.preventDefault();
        e.stopImmediatePropagation();
        return;
      }
      if (k == "m" && !e.repeat && g9In() && g9Werk() && !wblkSafe() && !(document.getElementById("m") || {}).innerHTML) {
        g9Map();
        e.preventDefault();
      }
    },
    true
  );
  // laço leve: fecha o mapa fora da sala e mantém o comando da passarela
  const tick = () => {
    try {
      if (G9.map && !g9Werk()) g9MapClose();
      g9Cue();
    } catch (e) {}
    requestAnimationFrame(tick);
  };
  if (typeof requestAnimationFrame == "function" && typeof document != "undefined" && document.getElementById) requestAnimationFrame(tick);
})();
