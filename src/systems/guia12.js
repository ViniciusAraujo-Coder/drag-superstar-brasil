// 9.0 · O JOGO ENSINA A JOGAR
// =====================================================================
// Camada carregada por último. Não cria um segundo jogo: lê e embrulha o que já existe.
//  1. MODOS. Antes de escolher a queen: História (temporada guiada, recomendada para quem começa)
//     ou Livre (tudo liberado). Fica em S.modo ("hist" | "livre"); saves antigos contam como Livre.
//  2. PAUTA DA PRODUÇÃO (missões). Uma tarefa por vez, em 5 etapas, que avançam com o que a pessoa
//     faz de verdade (andar, conversar, abrir painéis, jogar a prova, posar). Estado em S.g9.
//     Extras opcionais ensinam alianças, fliperama, sabotagem… no ritmo de cada uma.
//  3. WERK ROOM COM NORTE. Ao entrar, a Tina dá o recado do dia (o que acontece e o próximo passo);
//     uma seta mostra onde ir; o mapa "O que fazer aqui" separa Competição, Social e Informações.
//  4. MENOS COISA AO MESMO TEMPO. No modo História os imprevistos entram aos poucos:
//     ep. 1 sem pedidos, barracos ou eventos; ep. 2 com conversas e pedidos; do ep. 3 em diante, tudo.
//     Em qualquer modo, pop-up nenhum aparece por cima do recado da Tina.
//  5. CARTÃO DE CADA JOGO NO PADRÃO 1-2-3-4: o que está acontecendo, o que fazer, como fazer
//     (teclas) e o que acontece depois, com "o que conta na nota" próprio de cada prova.
//  6. PASSARELA. Cartão antes do desfile e, na sua vez, o comando grande na tela: [E] POSE NO ✖.
// =====================================================================
const G9 = { dom: typeof HTMLElement != "undefined" && typeof navigator != "undefined", modo: null, pick: 0, lt: null, ltT: 0, walk: 0, lastXY: null, toastQ: [], toastOn: 0, open: 0, map: 0, seenEp: {} };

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
  talk: ["Entrevista no sofá, cara a cara.", ["tom certo", "variedade"], "Cada pergunta pede um tom. Não repita o mesmo tom."],
  impro: ["Improviso: a parceira solta uma deixa e você responde na hora.", ["reação certa", "sem repetir"], "“Sim, e…” quase sempre funciona. Varie."],
  stand: ["Show ao vivo: cada setor da plateia quer uma coisa.", ["setores felizes", "rapidez"], "Atenda primeiro quem está perdendo a paciência."],
  tips: ["Show ao vivo: cada setor da plateia pede um gesto.", ["setores felizes", "rapidez"], "Atenda primeiro quem está perdendo a paciência."],
  transf7: ["Makeover: você escolhe uma convidada e as duas viram uma dupla.", ["harmonia da dupla", "tema", "execução", "semelhança"], "Repita uma cor ou peça nas duas: é o fio que liga a dupla."],
  costura7: ["Desafio de criação: uma peça do zero, do molde ao acabamento.", ["tema", "material", "execução", "acabamento"], "Olho no orçamento: tecido caro pede corte limpo."],
  make7: ["Make de conceito para a capa de revista.", ["conceito", "base", "olhos", "contorno", "acabamento"], "Base no tom do pescoço; esfume só até o ponto."],
  comedia7: ["Show de imitações: você monta um número de humor por partes e apresenta ao vivo.", ["coerência", "criatividade", "timing", "plateia"], "Monte como quebra-cabeça: peças que combinam acendem no roteiro."],
  roast7: ["Roast: você monta piadas sobre as colegas e apresenta para a plateia e os jurados.", ["coerência", "criatividade", "timing", "impacto"], "Monte como quebra-cabeça: peças que combinam acendem no roteiro."],
  veneno7: ["Comédia ácida: um número de veneno montado por partes e dito ao vivo.", ["coerência", "criatividade", "timing", "impacto"], "Monte como quebra-cabeça: peças que combinam acendem no roteiro."],
  comercial7: ["Comercial de TV: você monta o roteiro do anúncio por partes e grava ao vivo.", ["coerência", "criatividade", "timing", "venda"], "Monte como quebra-cabeça: peças que combinam acendem no roteiro."],
  cozinha7: ["Programa de culinária cômico: monte o quadro por partes e apresente.", ["coerência", "criatividade", "timing", "plateia"], "Monte como quebra-cabeça: peças que combinam acendem no roteiro."],
  marca7: ["Lançamento de marca: monte a apresentação do produto e venda ao vivo.", ["coerência", "criatividade", "timing", "venda"], "Monte como quebra-cabeça: peças que combinam acendem no roteiro."],
  cena7: ["Novela das 9: você cria a personagem (papel e objetivo) e grava a cena.", ["emoção certa", "intensidade", "coerência"], "Segure E para dar intensidade e solte na faixa; passou dela, vira canastrona."],
  terror7: ["Filme de terror: fuja do zumbi até a marca ✚ e atue o medo.", ["fuga", "emoção", "intensidade"], "Primeiro chegue à marca; depois capriche nas reações."],
  canto7: ["Número vocal: você canta a música do episódio no palco.", ["altura certa", "sustentação", "fôlego", "clímax"], "Respire nos 💨: sem fôlego, a nota cai."],
  coreo7: ["Coreografia: você monta a rotina e depois dança cada passo no tempo.", ["rotina", "tempo", "formação"], "Escolha passos que combinem com os seus talentos."],
  passarela: ["Desfile no tema da semana: cada queen anda até a marca e posa para os jurados.", ["look no tema", "pose na marca", "glam"], "Aperte quando os pés dela cobrirem o ✖. Glam feito na Werk Room ajuda."],
};
// o que acontece depois, pelo lugar de onde o jogo foi chamado
const G9DEP = (ctx, sp) => {
  const c = String(ctx || "").toUpperCase();
  if (sp && sp.key == "passarela") return "A passarela vale 30% da semana. Depois, os jurados anunciam as colocações.";
  if (/LIP|DUBLA|SOBREVIV/.test(c) || (sp && /:lip$/.test(sp.vkey || ""))) return "Quem convencer mais fica. A outra vai para casa (salvo raro Brilho Duplo).";
  if (/GRANDE FINAL/.test(c)) return "A nota soma com toda a sua trajetória para decidir a coroa.";
  if (/MINI/.test(c)) return "A melhor nota vence a Mini e leva +8 para a prova principal. Depois, a prova principal.";
  if (/MUSICAL · PARTE 2/.test(c)) return "Esta nota se junta à da parte 1 e vira a nota da prova.";
  if (/MAXI/.test(c)) return "Sua nota vale 70% da semana; os outros 30% vêm da passarela. Depois: desfile e jurados.";
  if (/SALA DE JOGOS|TREINO/.test(c)) return "É treino: a nota vira ensaio extra (até +8) para a próxima prova.";
  if (/DUELO/.test(c)) return "O resultado mexe na sua fama e na relação com ela.";
  return "Sua nota entra na avaliação da semana.";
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
const g9Key = (k, t) => (typeof TOUCH != "undefined" && TOUCH ? t : k);
const g9Pref = () => {
  try {
    return localStorage.getItem("dsb_modo");
  } catch (e) {
    return null;
  }
};

// ---------- 2. a pauta: etapas e missões ----------
const G9ET = ["Conhecer o programa", "Primeiros desafios", "Conhecer as concorrentes", "Estratégia", "Competição avançada"];
// id · et etapa · t título · d por que importa · nx próxima ação · tg alvo da seta · ok(ev, S) cumpriu? · on disponível?
const G9M = [
  { id: "andar", et: 0, t: "Dê uma volta na Werk Room", d: "A Werk Room é o camarim onde as queens vivem entre as provas. É aqui que você se prepara.", nx: () => g9Key("Ande com as setas ou WASD", "Toque no chão para andar"), ok: (e) => e == "walk" },
  { id: "queen", et: 0, t: "Conheça uma concorrente", d: "Cada queen tem história, humor e opinião sobre você.", nx: () => g9Key("Chegue perto de uma queen e aperte E", "Toque em uma queen"), tg: "queen", ok: (e) => e == "menu" },
  { id: "papo", et: 0, t: "Puxe papo", d: "Conversas criam amizade. Cada uma gasta 1 ação ★: você tem 4 por episódio.", nx: () => "No menu dela, escolha uma conversa", tg: "queen", ok: (e) => e == "act" },
  { id: "ficha", et: 0, t: "Confira seus talentos", d: "Humor, dança, costura, atuação… cada prova usa um. Quanto maior, mais folga no jogo.", nx: () => "Abra 📊 Desempenho, na barra de baixo", tg: "tab:des", ok: (e) => e == "tab:des" },
  { id: "porta", et: 0, t: "Hora da primeira prova", d: "A porta do palco leva à Mini Challenge: um jogo rápido que dá vantagem na prova principal.", nx: () => g9Key("Vá até a 🚪 porta (embaixo, no meio) e aperte E", "Toque na 🚪 porta, embaixo"), tg: "door", ok: (e) => e == "mini" },
  { id: "mini", et: 1, t: "Jogue a Mini Challenge", d: "O cartão antes do jogo mostra o objetivo e as teclas. Leia e aperte Começar.", nx: () => "Siga o cartão da prova", ok: (e) => e == "minidone" },
  { id: "maxi", et: 1, t: "Encare a prova principal", d: "A Maxi Challenge decide a semana: vale 70% da sua nota.", nx: () => "Siga o cartão da prova", ok: (e) => e == "run" },
  { id: "pose", et: 1, t: "Desfile na passarela", d: "A passarela vale os outros 30%. Na sua vez, você posa na marca.", nx: () => g9Key("Aperte E quando os pés cobrirem o ✖", "Toque quando os pés cobrirem o ✖"), ok: (e) => e == "pose" },
  { id: "jura", et: 1, t: "Ouça os jurados", d: "Eles dão a colocação: WIN, HIGH, SAFE, LOW ou BOTTOM. As duas piores dublam para ficar.", nx: () => "Acompanhe o resultado", ok: (e, s) => e == "werk" && s.ep >= 1 },
  { id: "amigas", et: 2, t: "Veja quem gosta de você", d: "O quadro de amizades mostra como cada queen se sente com você. Amigas torcem por você no lip sync.", nx: () => "Abra 👥 Amizades, na barra de baixo", tg: "tab:ami", ok: (e) => e == "tab:ami" },
  { id: "laco", et: 2, t: "Fortaleça uma amizade", d: "Duas conversas com a mesma queen aproximam muito. Com amizade alta, libera aliança.", nx: () => "Converse duas vezes neste episódio", tg: "queen", ok: (e, s, m) => e == "act" && (m.n = (m.n || 0) + 1) >= 2 },
  { id: "rival", et: 2, t: "Conheça a sua rival", d: "Do 2º episódio em diante, uma queen vira sua rival (⚔️ na cabeça). Rivais provocam, mas também rendem fama.", nx: () => "Abra 🧭 Trajetórias e veja como ela está indo", tg: "tab:tra", on: (s) => s.riv != null, ok: (e) => e == "tab:tra" },
  { id: "preparo", et: 3, t: "Prepare-se para a prova", d: "Ensaio (🎤 tablado) melhora a prova principal. Glam (💄 penteadeira) melhora a passarela.", nx: () => "Use o 🎤 tablado ou a 💄 penteadeira", tg: "stage", ok: (e) => e == "slf:ens" || e == "slf:gl" },
  { id: "energia", et: 3, t: "Cuide da energia", d: "Cada ação cansa. Com a ⚡ energia baixa, a nota cai. O sofá devolve +30.", nx: () => "Descanse no 🛋️ sofá quando a energia ficar abaixo da metade", tg: "sofa", ok: (e, s, m) => e == "slf:rest" || (e == "werk" && m.ep != null && s.ep > m.ep && s.en >= 50) },
  { id: "track", et: 4, t: "Leia o seu track record", d: "O track record é o histórico das suas colocações. Ele pesa no lip sync e na final.", nx: () => "Abra 📊 Desempenho e veja as colocações", tg: "tab:des", on: (s) => s.ep >= 2, ok: (e) => e == "tab:des" },
  { id: "nota", et: 4, t: "Entenda a sua nota", d: "A ficha de avaliação mostra de onde veio cada ponto da semana.", nx: () => "No resultado dos jurados, toque em 📋 Ver minha ficha", ok: (e) => e == "ficha" },
  { id: "acordos", et: 4, t: "Alianças e acordos", d: "Aliadas protegem você; pactos e uniões mudam o jogo por alguns episódios.", nx: () => "Abra 📋 Acordos, na barra de baixo", tg: "tab:aco", ok: (e) => e == "tab:aco" },
  { id: "guia", et: 4, t: "Consulte o Guia", d: "O Guia oficial explica cada prova, atributo e regra, sempre que você quiser.", nx: () => "Toque em 📖 Guia, no alto da tela", tg: "guia", ok: (e) => e == "guia" },
];
// extras: valem nos dois modos e nunca interrompem
const G9X = [
  { id: "alianca", t: "Feche uma aliança", d: "Com amizade alta, o menu da queen libera Aliança.", ok: (e, s) => e == "werk" && s.ally && Object.keys(s.ally).length > 0 },
  { id: "fliper", t: "Treine no fliperama", d: "A Sala de Jogos treina qualquer minijogo e rende ensaio.", ok: (e) => e == "arcade" },
  { id: "invest", t: "Investigue uma sabotagem", d: "A mesa de costura revela quem anda mexendo no seu material.", ok: (e) => e == "slf:inv" },
  { id: "arara", t: "Proteja o seu look", d: "Na arara, você guarda o look de sabotagens.", ok: (e) => e == "slf:prot" },
  { id: "rivtraj", t: "Estude uma rival", d: "Em 🧭 Trajetórias, veja como cada concorrente vem indo.", ok: (e) => e == "tab:tra" },
  { id: "diario", t: "Leia o Diário", d: "O 📰 Diário guarda a crônica da temporada: brigas, vitórias, segredos.", ok: (e) => e == "tab:dia" },
];

function g9St() {
  if (!g9In()) return null;
  if (!S.g9) S.g9 = { i: 0, d: {}, x: {}, m: {}, et: {} };
  return S.g9;
}
// a missão atual (pula as que ainda não fazem sentido, como a rival antes de existir)
function g9Cur() {
  const st = g9St();
  if (!st || S.modo != "hist") return null;
  while (st.i < G9M.length && st.d[G9M[st.i].id]) st.i++;
  for (let k = st.i; k < G9M.length; k++) {
    const m = G9M[k];
    if (st.d[m.id]) continue;
    if (m.on && !m.on(S)) continue;
    return m;
  }
  return null;
}
function g9Ev(e) {
  const st = g9St();
  if (!st) return;
  try {
    if (S.modo == "hist") {
      const m = g9Cur();
      if (m) {
        const mm = (st.m[m.id] = st.m[m.id] || {});
        if (mm.ep == null) mm.ep = S.ep;
        if (m.ok(e, S, mm)) g9Done(m);
      }
    }
    G9X.forEach((x) => {
      if (!st.x[x.id] && x.ok(e, S)) {
        st.x[x.id] = 1;
        g9Toast("EXTRA CUMPRIDO", x.t, "Você descobriu mais um jeito de jogar.");
      }
    });
  } catch (err) {
    console.error("[guia] missão", err);
  }
  g9Pill();
}
function g9Done(m) {
  const st = g9St();
  st.d[m.id] = 1;
  const fim = G9M.filter((x) => x.et == m.et).every((x) => st.d[x.id] || (x.on && !x.on(S) && false));
  let rw = "";
  if (fim && !st.et[m.et]) {
    st.et[m.et] = 1;
    S.mo = Math.min(100, (S.mo || 0) + 5);
    rw = `Etapa ${m.et + 1} completa: ${G9ET[m.et]} · +5 de moral`;
  }
  g9Toast("PAUTA CUMPRIDA", m.t, rw);
  const nx = g9Cur();
  if (!nx && G9M.every((x) => st.d[x.id])) g9Toast("TEMPORADA DE ESTREIA", "Você já sabe jogar!", "Daqui em diante, é estratégia. O Guia fica no 📖 sempre que precisar.");
  try {
    typeof hudR == "function" && hudR();
  } catch (e) {}
}

// ---------- aviso de transmissão (missão cumprida) ----------
function g9Toast(k, t, s) {
  G9.toastQ.push({ k, t, s });
  if (!G9.toastOn) g9ToastNext();
}
function g9ToastNext() {
  const g = g9Game(),
    o = G9.toastQ.shift();
  if (!g || !o) {
    G9.toastOn = 0;
    return;
  }
  G9.toastOn = 1;
  let el = document.getElementById("g9toast");
  if (!el) {
    el = document.createElement("div");
    el.id = "g9toast";
    el.setAttribute("role", "status");
    el.setAttribute("aria-live", "polite");
    g.appendChild(el);
  }
  el.className = "g9toast";
  el.innerHTML = `<span class=g9t-rec>● AO VIVO</span><b class=g9t-k>✔ ${g9Esc(o.k)}</b><span class=g9t-t>${g9Esc(o.t)}</span>${o.s ? `<small>${g9Esc(o.s)}</small>` : ""}`;
  void el.offsetWidth;
  el.classList.add("on");
  try {
    typeof sfx == "function" && sfx("ach");
  } catch (e) {}
  setTimeout(() => {
    el.classList.remove("on");
    setTimeout(g9ToastNext, 350);
  }, o.s ? 3600 : 2600);
}

// ---------- painel da pauta (discreto, no canto) ----------
function g9Pill() {
  const g = g9Game();
  if (!g) return;
  let el = document.getElementById("g9pill");
  const card = typeof MG4 != "undefined" && MG4.on && !MG4.on.ok;
  const show = g9In() && g9Werk() && !wblkSafe() && !G9.lt && !card;
  if (!show) {
    if (el) el.hidden = true;
    return;
  }
  if (!el) {
    el = document.createElement("div");
    el.id = "g9pill";
    g.appendChild(el);
  }
  const st = g9St(),
    m = g9Cur(),
    hist = S.modo == "hist",
    tot = G9M.length,
    feitas = G9M.filter((x) => st.d[x.id]).length,
    xs = G9X.filter((x) => !st.x[x.id]);
  let h;
  const btns = `<div class=g9p-row><button type=button class="btn sm ghost" onclick="g9Map()">🗺️ O que fazer aqui <kbd>M</kbd></button><button type=button class="btn sm ghost" onclick="g9Guia()">📖 Guia</button></div>`;
  if (!G9.open) {
    h = `<button type=button class=g9p-min onclick="G9.open=1;g9Pill()" aria-expanded=false>${hist && m ? `<span class=g9p-tag>PAUTA ${feitas + 1}/${tot}</span><b>${g9Esc(m.t)}</b><small>▸ ${g9Esc(m.nx())}</small>` : `<span class=g9p-tag>${hist ? "PAUTA CUMPRIDA" : "PAUTA"}</span><b>🗺️ O que fazer aqui</b><small>▸ toque para ver as atividades</small>`}</button>`;
  } else {
    h = `<div class=g9p-card role=region aria-label="pauta da produção"><div class=g9p-hd><span class=g9p-tag>🎬 PAUTA DA PRODUÇÃO</span><button type=button class="btn sm ghost" onclick="G9.open=0;g9Pill()" aria-label="recolher">▾</button></div>${
      hist && m
        ? `<p class=g9p-et>Etapa ${m.et + 1} de 5 · ${G9ET[m.et]}</p><b class=g9p-t>${g9Esc(m.t)}</b><p class=g9p-d>${g9Esc(m.d)}</p><p class=g9p-nx><span>PRÓXIMA AÇÃO</span>${g9Esc(m.nx())}</p><div class=g9p-bar aria-label="progresso ${feitas} de ${tot}"><i style="width:${Math.round((feitas / tot) * 100)}%"></i></div><small class=g9p-n>${feitas} de ${tot} · cada etapa completa rende +5 de moral</small>`
        : `<p class=g9p-d>${hist ? "Pauta principal cumprida. Agora é com você!" : "Modo Livre: nenhuma tarefa obrigatória. Os extras abaixo ensinam truques, se quiser."}</p>`
    }${xs.length ? `<details class=g9p-x><summary>Extras opcionais (${G9X.length - xs.length}/${G9X.length})</summary><ul>${xs.map((x) => `<li><b>${g9Esc(x.t)}</b> ${g9Esc(x.d)}</li>`).join("")}</ul></details>` : ""}${btns}</div>`;
  }
  if (el._h !== h) {
    el._h = h;
    el.innerHTML = h;
  }
  el.hidden = false;
  el.classList.toggle("open", !!G9.open);
  // realce do botão da barra de baixo que a missão pede
  const tg = m && m.tg && m.tg.startsWith("tab:") ? m.tg.slice(4) : null;
  document.querySelectorAll("#bar .btab").forEach((b) => b.classList.toggle("g9-glow", !!tg && (b.getAttribute("onclick") || "").includes("'" + tg + "'")));
  const gb = document.getElementById("g9guia");
  if (gb) gb.classList.toggle("g9-glow", !!m && m.tg == "guia");
}
function wblkSafe() {
  try {
    return typeof wblk == "function" && wblk();
  } catch (e) {
    return false;
  }
}

// ---------- recado da Tina ao entrar na Werk Room ----------
function g9Recado() {
  const e = ce() || {},
    nm = Q[S.me].n.split(" ")[0],
    hist = S.modo == "hist",
    ap = S.ap || 0,
    mi = e.mi && e.mi.n;
  let t, nx;
  if (e.f) {
    t = `É a GRANDE FINAL, ${nm}! Aproveite a Werk Room para se despedir, se preparar e respirar.`;
    nx = "Quando estiver pronta, vá até a 🚪 porta do palco.";
  } else if (hist && S.ep == 0) {
    t = `Bom dia, ${nm}! Bem-vinda à Werk Room: aqui você se prepara entre as provas. Hoje tem Mini Challenge${mi ? ` (${mi})` : ""} e depois a prova principal: ${e.t}.`;
    nx = "Siga a pauta da produção, no canto da tela. Eu mostro o caminho.";
  } else {
    const dica =
      S.en < 45 ? "Sua energia ⚡ está baixa: o 🛋️ sofá ajuda." : S.riv != null && S.qs.includes(S.riv) ? `${Q[S.riv].n.split(" ")[0]} está de olho em você ⚔️.` : (S.prep || 0) < 5 ? "Um ensaio no 🎤 tablado melhora a prova principal." : "Que tal fortalecer uma amizade?";
    const novo = hist && S.ep == 1 ? " A partir de hoje, as queens começam a pedir ajuda e a puxar assunto." : hist && S.ep == 2 ? " Agora vale tudo: barracos, pedidos e pactos podem aparecer." : "";
    t = `Episódio ${S.ep + 1}: ${e.t}. ${e.d || ""}${novo}`;
    nx = `Você tem ${ap} ${ap == 1 ? "ação" : "ações"} ★ antes da 🚪 porta do palco. ${dica}`;
  }
  return { t, nx };
}
function g9RecadoShow() {
  const g = g9Game();
  if (!g || !g9Werk()) return;
  const key = (S.sn || 0) + ":" + (S.slot || 0) + ":" + S.ep;
  if (G9.seenEp[key]) return;
  // um pop-up já aberto (pedido, barraco…) tem a vez: o recado espera
  const m = document.getElementById("m"),
    tc = document.getElementById("tcard");
  if ((m && m.innerHTML.trim()) || (tc && tc.classList.contains("show")) || wblkSafe()) return setTimeout(g9RecadoShow, 700);
  G9.seenEp[key] = 1;
  const r = g9Recado();
  let el = document.getElementById("g9lt");
  if (!el) {
    el = document.createElement("div");
    el.id = "g9lt";
    g.appendChild(el);
  }
  let pic = "";
  try {
    pic = av(Object.assign({}, PRODQ, { id: 998 }), 48);
  } catch (e) {}
  el.innerHTML = `<div class=g9lt-card role=status aria-live=polite><div class=g9lt-pic>${pic}</div><div class=g9lt-tx><span class=g9lt-who>TINA CLAQUETE · PRODUÇÃO</span><p>${g9Esc(r.t)}</p><p class=g9lt-nx>▸ ${g9Esc(r.nx)}</p></div><button type=button class="btn sm" onclick="g9RecadoFim()">Entendi</button></div>`;
  el.hidden = false;
  void el.offsetWidth;
  el.classList.add("on");
  G9.lt = performance.now();
  G9.walk = 0;
  try {
    typeof sfx == "function" && sfx("pop");
  } catch (e) {}
}
function g9RecadoFim() {
  const el = document.getElementById("g9lt");
  G9.lt = null;
  if (!el) return;
  el.classList.remove("on");
  setTimeout(() => {
    if (!G9.lt) el.hidden = true;
  }, 300);
  // a pauta, que esperava atrás do recado, aparece piscando uma vez
  const pl = document.getElementById("g9pill");
  if (pl) {
    pl.classList.remove("hi");
    void pl.offsetWidth;
    pl.classList.add("hi");
  }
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
${it("🎤", "Tablado · ensaiar", "+10 de ensaio na prova principal · 1 ação", walk("/Tablado/"), "Ir até lá")}
${it("💄", "Penteadeira · glam", "+10 de glam na passarela · 1 ação", walk("/Penteadeira/"), "Ir até lá")}
${it("🛋️", "Sofá · descansar", "+30 de energia · 1 ação", walk("/Sofá/"), "Ir até lá")}
${it("🕹️", "Fliperama", "Treinar um minijogo · 1 ação", walk("/Fliperama/"), "Ir até lá")}
</ul></section>
<section class=g9m-c style="--c:#ff4fa8"><h3>💬 SOCIAL</h3><p class=g9m-next>Converse, faça amigas, alianças… ou rivais.</p><ul class=g9m-qs>${oth
    .map((i) => `<li><span class=g9m-av>${av(Q[i], 32)}</span><span class=g9m-tx><b>${g9Esc(nm(i))}</b><small>${g9Esc(rl(i))}${S.riv === i ? " · ⚔️ rival" : ""}</small></span><button type=button class="btn sm ghost" onclick="g9MapClose();goTo(${i})">Ir falar</button></li>`)
    .join("")}</ul></section>
<section class=g9m-c style="--c:#3a9aff"><h3>📊 INFORMAÇÕES</h3><p class=g9m-next>Ler não gasta ações.</p><ul>
${it("📊", "Desempenho", "talentos, energia e track record", "g9MapClose();tabO('des')", "Abrir")}
${it("👥", "Amizades", "como cada queen se sente com você", "g9MapClose();tabO('ami')", "Abrir")}
${it("🧭", "Trajetórias", "como cada concorrente vem indo", "g9MapClose();tabO('tra')", "Abrir")}
${it("📋", "Acordos", "alianças, uniões e pactos", "g9MapClose();tabO('aco')", "Abrir")}
${it("📖", "Guia oficial", "todas as regras, quando quiser", "g9MapClose();g9Guia()", "Abrir")}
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
function g9Guia() {
  if (typeof ajuda != "function") return;
  g9Ev("guia");
  g9MapClose();
  ajuda();
}

// ---------- seta da missão (desenhada por cima da Werk Room) ----------
function g9Arrow(X, W) {
  if (!g9Hist() || G9.map) return;
  const m = g9Cur();
  if (!m || !m.tg || m.tg.startsWith("tab:") || m.tg == "guia") return;
  const me = W.me;
  let x, y;
  if (m.tg == "queen") {
    let best = null,
      bd = 1e9;
    W.ents.forEach((e) => {
      if (e == me || e.hid || !e.use) return;
      const d = Math.hypot(e.x - me.x, e.y - me.y);
      if (d < bd) {
        bd = d;
        best = e;
      }
    });
    if (!best || bd < 26) return; // já está perto: o "E · Falar" embaixo assume
    x = best.x;
    y = best.y - 58;
  } else {
    const p = g9Prop(m.tg == "door" ? /Porta/ : m.tg == "stage" ? /Tablado/ : m.tg == "sofa" ? /Sofá/ : /$^/);
    if (!p) return;
    if (W.near === p) return;
    x = p.x + p.w / 2;
    y = p.y - (m.tg == "door" ? 30 : 8);
  }
  const b = Math.round(Math.sin(W.t * 6) * 2),
    F0 = (a, c, w, h, col) => {
      X.fillStyle = col;
      X.fillRect(Math.round(a), Math.round(c), w, h);
    };
  y += b;
  // contorno escuro, haste e ponta: 15 px de largura, lê bem sobre qualquer móvel
  F0(x - 4, y - 14, 9, 11, "#0b0214");
  F0(x - 8, y - 4, 17, 2, "#0b0214");
  for (let k = 0; k < 8; k++) F0(x - 8 + k, y - 3 + k, 17 - k * 2, 1, "#0b0214");
  F0(x - 3, y - 13, 7, 10, "#ffd24a");
  F0(x - 3, y - 13, 7, 2, "#fff3b0");
  for (let k = 0; k < 7; k++) F0(x - 7 + k, y - 3 + k, 15 - k * 2, 1, k < 2 ? "#ffe680" : "#ffd24a");
  F0(x + 2, y - 11, 1, 7, "#c8801a");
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
  const s1 = document.createElement("div");
  s1.className = "g9s g9s1";
  s1.innerHTML = `<b>1 · O QUE ESTÁ ACONTECENDO</b><p>${g9Esc(G9CTX(ctx, sp))}</p>`;
  obj.before(s1);
  const l2 = document.createElement("b");
  l2.className = "g9s-l";
  l2.textContent = "2 · O QUE VOCÊ PRECISA FAZER";
  obj.before(l2);
  const l3 = document.createElement("b");
  l3.className = "g9s-l";
  l3.textContent = "3 · COMO FAZER";
  keys.before(l3);
  const s4 = document.createElement("div");
  s4.className = "g9s g9s4";
  s4.innerHTML = `<b>4 · O QUE ACONTECE DEPOIS</b><p>${g9Esc(G9DEP(ctx, sp))}</p>${
    t && !/SALA DE JOGOS|TREINO/.test(ctx.toUpperCase()) ? `<p class=g9s-av><span>CONTA NA NOTA</span>${t[1].map((a) => `<i>${g9Esc(a)}</i>`).join("")}</p><p class=g9s-bem>💡 ${g9Esc(t[2])}</p>` : ""
  }`;
  keys.after(s4);
  // cartão completo: duas colunas (1 e 2 à esquerda; 3 com demonstração e teclas à direita) e o 4 embaixo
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
    ca.append(s1, l2, obj);
    if (rules) ca.append(rules);
    cb.append(l3);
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
  t: [["toque na tela", "posar na marca ✖"]],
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
    k = typeof TOUCH != "undefined" && TOUCH ? "TOQUE" : "E";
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
<button type=button class="g9modo-o${pref == "hist" ? " on" : ""}" onclick="g9ModoOk('hist')"><span class=g9modo-b>RECOMENDADO PARA COMEÇAR</span><b>📺 Modo História</b><span>Sua primeira temporada com a produção ao lado: uma pauta de missões curtas, regras apresentadas quando aparecem e menos imprevistos nos primeiros episódios.</span><ul><li>Missões que ensinam fazendo</li><li>Eventos e intrigas entram aos poucos</li><li>Seta e recado mostram o próximo passo</li></ul></button>
<button type=button class="g9modo-o${pref == "livre" ? " on" : ""}" onclick="g9ModoOk('livre')"><span class=g9modo-b>PARA QUEM JÁ CONHECE</span><b>🎛️ Modo Livre</b><span>A competição completa desde o primeiro minuto: todas as mecânicas, eventos e intrigas liberados. Guia e extras ficam à mão, sem obrigação.</span><ul><li>Tudo liberado desde o episódio 1</li><li>Nenhuma tarefa obrigatória</li><li>Guia sempre no 📖</li></ul></button>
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
        if (S && !S.g9) S.g9 = { i: 0, d: {}, x: {}, m: {}, et: {} };
      } catch (e) {}
      return r;
    };
  }
  // Werk Room: recado, pauta e eventos
  wrap("werk", () => {
    g9Ev("werk");
    setTimeout(g9RecadoShow, 500);
  });
  wrap("menu", () => g9Ev("menu"));
  wrap("act", (k) => (k == "un" || k == "pc" ? 0 : g9Ev("act")));
  wrap("slf", (k) => g9Ev("slf:" + k));
  wrap("tabO", (k) => TAB == k && g9Ev("tab:" + k));
  wrap("arcade", () => g9Ev("arcade"));
  wrap("mini", () => g9Ev("mini"));
  wrap("mres", () => g9Ev("minidone"));
  wrap("scOpen", () => g9Ev("ficha"));
  {
    const aj0 = ajuda;
    ajuda = window.ajuda = function () {
      const r = aj0.apply(this, arguments);
      try {
        g9Ev("guia");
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
      g9Ev("run");
      gm("dock");
      mg4Show(G9RUN, { full: true, ctx: "PASSARELA · TEMA " + String(e.run || "").toUpperCase(), title: "Passarela: " + (e.run || ""), _g9: 1, onGo: () => rw0.apply(self, a) });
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
      if (G9.lt || G9.map) return;
      if (g9Hist() && S.ep < 1) return;
      return qp0.apply(this, arguments);
    };
  }
  if (typeof askShow == "function") {
    const as0 = askShow;
    askShow = window.askShow = function () {
      if (G9.lt || G9.map) return setTimeout(() => window.askShow(), 1200);
      if (g9Hist() && S.ep < 1) return;
      return as0.apply(this, arguments);
    };
  }
  // seta por cima da Werk Room
  if (typeof s4TopWerk == "function") {
    const tw0 = s4TopWerk;
    s4TopWerk = window.s4TopWerk = function (X, t, W) {
      const r = tw0.apply(this, arguments);
      try {
        g9Arrow(X, W);
      } catch (e) {}
      return r;
    };
  }
  // botão do Guia no alto da tela, durante a temporada
  {
    const hu0 = hudR;
    hudR = window.hudR = function () {
      const r = hu0.apply(this, arguments);
      try {
        const hb = document.querySelector("#hud .hbtn");
        if (hb && g9In() && !document.getElementById("g9guia")) {
          const b = document.createElement("button");
          b.id = "g9guia";
          b.className = "btn sm ghost";
          b.title = "Guia oficial";
          b.setAttribute("aria-label", "guia oficial");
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
  // laço leve: andar conta para a missão; recado some ao começar a andar; comando da passarela
  const tick = () => {
    try {
      if (g9In() && g9Werk() && WD.me) {
        const me = WD.me,
          p = G9.lastXY;
        if (p && p.w === WD) {
          const d = Math.hypot(me.x - p.x, me.y - p.y);
          if (d > 0 && d < 20) {
            G9.walk += d;
            if (G9.walk > 50 && !(S.g9 && S.g9.d.andar) && S.modo == "hist") g9Ev("walk");
            if (G9.lt && G9.walk > 70 && performance.now() - G9.lt > 2500) g9RecadoFim();
          }
        }
        G9.lastXY = { x: me.x, y: me.y, w: WD };
        if (G9.lt && performance.now() - G9.lt > 16000) g9RecadoFim();
      } else {
        G9.lastXY = null;
        if (G9.lt && !g9Werk()) g9RecadoFim();
        if (G9.map && !g9Werk()) g9MapClose();
      }
      g9Pill();
      g9Cue();
      // pose da passarela: a missão "Desfile" se cumpre quando a sua pose acontece
      const R4 = typeof S4 != "undefined" && S4.rw;
      if (R4 && R4.cur && R4.cur.id === S.me && R4.ph == "pose" && !G9.posed) {
        G9.posed = 1;
        g9Ev("pose");
      }
      if (R4 && R4.cur && R4.cur.id !== S.me) G9.posed = 0;
    } catch (e) {}
    requestAnimationFrame(tick);
  };
  if (typeof requestAnimationFrame == "function" && typeof document != "undefined" && document.getElementById) requestAnimationFrame(tick);
})();
