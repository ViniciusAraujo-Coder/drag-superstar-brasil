// 10.0 · A VISITA AOS BASTIDORES: o tutorial, conduzido pela Tina Claquete
// =====================================================================
// Depois das entradas das queens e antes da primeira prova, a Tina (produção) recebe a jogadora na Werk
// Room e anda com ela de estação em estação. Cada parada segue o mesmo desenho:
//   conversa (quem avança é a jogadora) → SUA VEZ (a ação de verdade, no lugar de verdade) → reação da Tina.
// Nada avança por tempo e nada é dado por "lido": o passo só termina quando a ação acontece.
//
// O roteiro é uma lista de paradas (T15PASSOS), cada uma uma função assíncrona que usa:
//   await fala([...])            textos ou objetos { t, ver: "make" (acende a estação), op: [[resposta, reação], ...] }
//   await vai("make", texto)     espera a jogadora chegar à marca da estação
//   await usa("make", texto)     espera ela apertar E ali (a ação de verdade fica por conta da casa)
//   await espera(fn, texto)      espera qualquer condição
// Estado salvo: S.g9 = { s: parada atual, off: terminou/pulou, re: refazendo }. Modo Livre começa com off.
// Também moram aqui os treinos (foto, dublagem, quadro) e os avisos de primeira vez (t15First).
// =====================================================================
const T15 = { on: 0, tk: 0, ph: "", tx: "", n: 0, waits: [], hi: null, use: null, stars: null, mark: null, box: null, tina: null, path: null, ptT: 0, ov: null, ok: 0 };
const t15K = (k, t) => (k);
// [E] vira tecla desenhada
const t15Kbd = (t) => g9Esc(t).replace(/\[([^\]]{1,7})\]/g, "<kbd>$1</kbd>");
const t15Nm = () => Q[S.me].n.split(" ")[0];

function g9St() {
  if (!g9In()) return null;
  if (!S.g9 || S.g9.s == null) S.g9 = { s: 0, off: 0 };
  return S.g9;
}
const g9Cine = () => typeof CINE != "undefined" && CINE && CINE.on;
// a visita está valendo? (só no 1º episódio do modo História, ou quando a jogadora pede para refazer)
function g9Cur() {
  const st = g9St();
  if (!st || st.off || g9Cine() || (!st.re && (S.modo != "hist" || S.ep > 0))) return null;
  return T15PASSOS[st.s] || null;
}
function g9Ev() {}
function g9Refazer() {
  if (!g9In()) return;
  g9MapClose();
  t15Stop();
  S.g9 = { s: 0, off: 0, re: 1 };
}
const t15Livre = () => {
  const m = document.getElementById("m"),
    w = document.getElementById("wd6");
  return g9Werk() && !wblkSafe() && !G9.map && !(m && m.innerHTML.trim()) && !(w && !w.hidden && w.innerHTML) && !T15.ov && !(typeof G != "undefined" && G.paused);
};

// ---------- a caixa de conversa ----------
function t15Box() {
  const g = g9Game();
  if (!g) return null;
  let el = document.getElementById("t15");
  if (!el) {
    el = document.createElement("div");
    el.id = "t15";
    el.hidden = true;
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-label", "conversa com a produção");
    g.appendChild(el);
  }
  return el;
}
// mostra uma fala letra por letra; resolve quando a jogadora avança. op: [[resposta, reação], …]
function t15Fala(o, livre) {
  if (typeof o == "string") o = { t: o };
  return new Promise((res) => {
    const el = t15Box(),
      tx = o.t.replace(/\{n\}/g, t15Nm()),
      ops = o.op || null;
    for (const k in KEY) delete KEY[k];
    T15.ph = "talk";
    T15.hi = o.ver || null;
    T15.ui = o.ui || 0;
    const W = WD && WD.cfg.kind == "werk" ? WD : null,
// o que importa (a estação mostrada ou a jogadora) está na metade de baixo? então a caixa sobe
      foco = W && !livre ? (o.ver && wkSt(o.ver) ? wkSt(o.ver).pad[1] : W.me ? W.me.y : 0) : 0,
      baixo = foco > 158;
    el.className = "talk" + (baixo ? " top" : "") + (livre ? " livre" : "");
    el.innerHTML = `<div class=t15-pic>${av(PRODQ, 128)}</div><div class=t15-b><b class=t15-n>Tina Claquete <small>produção</small></b><p class=t15-tx aria-live=polite></p>${
      ops ? `<div class=t15-op>${ops.map((x, i) => `<button type=button class="btn sm${i ? " ghost" : ""}" data-i=${i}>${g9Esc(x[0])}</button>`).join("")}</div>` : ""
    }</div><div class=t15-ft>${livre ? "<span></span>" : `<span class=t15-dots aria-label="parada ${(T15.passo || 0) + 1} de ${T15PASSOS.length}">${T15PASSOS.map((_, k) => `<i class="${k < T15.passo ? "ok" : k == T15.passo ? "on" : ""}"></i>`).join("")}</span><button type=button class=t15-x>Pular a visita</button>`}${ops ? "" : `<button type=button class="btn t15-go">${t15K("<kbd>E</kbd> ", "")}Continuar ▸</button>`}</div>`;
    el.hidden = false;
    const p = el.querySelector(".t15-tx"),
      D = (T15.d = { i: 0, n: tx.length, full: 0, sel: 0, ops, t: 0 });
    const show = (all) => {
      if (all) D.i = D.n;
      p.innerHTML = t15Kbd(tx.slice(0, D.i)) + (D.i < D.n ? `<span class=t15-gh>${t15Kbd(tx.slice(D.i))}</span>` : "");
      if (D.i >= D.n && !D.full) {
        D.full = 1;
        el.classList.add("full");
      }
    };
    const end = (v) => {
      if (T15.d !== D) return;
      T15.d = null;
      T15.ph = "";
      el.hidden = true;
      typeof sfx == "function" && sfx("tick");
      res(v);
    };
    D.tick = (dt) => {
      if (D.full) return;
      D.t += dt * 52;
      if (D.t >= 1) {
        const q = D.i;
        D.i = Math.min(D.n, D.i + Math.floor(D.t));
        D.t %= 1;
        // não corta uma tecla [E] no meio
        const a = tx.lastIndexOf("[", D.i),
          b = tx.indexOf("]", a);
        if (a >= 0 && b >= D.i) D.i = b + 1;
        if (Math.floor(q / 5) != Math.floor(D.i / 5) && typeof sfx == "function") sfx("type");
        show();
      }
    };
    const mark = () => el.querySelectorAll(".t15-op .btn").forEach((b, i) => b.classList.toggle("on", i == D.sel));
    D.key = (k) => {
      const ok = k == "e" || k == " " || k == "enter";
      if (ok && !D.full) return show(1);
      if (ops) {
        if (/^arrow(left|up)$|^[aw]$/.test(k)) D.sel = (D.sel + ops.length - 1) % ops.length;
        else if (/^arrow(right|down)$|^[sd]$/.test(k)) D.sel = (D.sel + 1) % ops.length;
        else if (ok) return end(D.sel);
        mark();
      } else if (ok) end(0);
    };
    el.querySelectorAll(".t15-op .btn").forEach((b) => (b.onclick = () => end(+b.dataset.i)));
    const go = el.querySelector(".t15-go");
    if (go) go.onclick = () => (D.full ? end(0) : show(1));
    p.onclick = () => D.key("e");
    const x = el.querySelector(".t15-x");
    if (x) x.onclick = () => t15Pular();
    mark();
    show();
  });
}
async function t15Falas(L, livre) {
  for (const o of L) {
    const tk = T15.tk,
      r = await t15Fala(o, livre);
    if (!livre && tk != T15.tk) throw "fim";
    if (o.op && o.op[r] && o.op[r][1]) {
      await t15Fala(o.op[r][1], livre);
      if (!livre && tk != T15.tk) throw "fim";
    }
  }
  T15.hi = null;
}
// a tarefa: uma linha só, no alto, com as teclas desenhadas
function t15Task(t, prog) {
  const el = t15Box();
  if (!el) return;
  const h = `<span class=t15-vez>SUA VEZ</span><p class=t15-tx>${t15Kbd(t)}${prog ? ` <b class=t15-pg>${prog}</b>` : ""}</p><button type=button class=t15-x title="pular esta parada">Pular ›</button>`;
  if (T15.ph != "do" || el._h !== h) {
    T15.ph = "do";
    el.className = "do";
    el.innerHTML = h;
    el._h = h;
    el.querySelector(".t15-x").onclick = () => t15Prox();
  }
}
// espera uma condição enquanto a tarefa fica na tela
function t15Espera(fn, txt, prog) {
  const tk = T15.tk;
  return new Promise((res, rej) => {
    T15.idle = 0;
    T15.waits.push({ tk, fn, txt, prog, res, rej });
  });
}
function t15Ok(t) {
  T15.ok = 1.1;
  T15.okT = t || "ISSO!";
  typeof sfx == "function" && sfx("pop");
  if (WD) {
    const me = WD.me;
    if (me) for (let k = 0; k < 16; k++) WD.parts.push({ x: me.x + R(-10, 10), y: me.y - 40 + R(-10, 10), vx: R(-26, 26), vy: R(-34, -8), g: 50, l: R(0.5, 1), c: P(["#ffd24a", "#ff4fa8", "#7dff9a", "#ffffff"]), k: 1 });
  }
}
const t15Longe = (x, y) => (WD && WD.me ? Math.hypot(WD.me.x - x, (WD.me.y - y) * 1.2) : 999);
async function t15Vai(k, txt) {
  const p = wkSt(k);
  if (!p) return;
  T15.hi = k;
  T15.alvo = p.pad;
  await t15Espera(() => {
    const q = wkSt(k);
    return q && (WD.near === q || t15Longe(q.pad[0], q.pad[1]) < 13);
  }, txt);
  T15.alvo = null;
}
// a jogadora usa a estação; "fn" é o que acontece no lugar da ação normal (devolve promessa ou nada)
async function t15Usa(k, txt, fn) {
  T15.hi = k;
  T15.alvo = wkSt(k) && wkSt(k).pad;
  let ok = 0;
  T15.use = { k, f: () => (ok = 1) };
  await t15Espera(() => ok, txt);
  T15.use = null;
  T15.alvo = null;
  T15.hi = null;
  if (fn) {
    const tk = T15.tk;
    await fn();
    if (tk != T15.tk) throw "fim";
  }
}
// a Tina caminha até um ponto livre perto de (x, y)
function t15Tina(x, y) {
  T15.dest = [x, y];
  const e = T15.tina,
    W = WD;
  if (!e || !W) return;
  const t = nearFree(W, ...tOf(W, x, y), e);
  const p = t && bfs(W, ...tOf(W, e.x, e.y), t[0], t[1]);
  e.path = p || [];
  if (!p && t) (e.x = t[0] * TS + 8), (e.y = t[1] * TS + 11);
}
// fala curta em balão, sem parar o jogo
const t15Diz = (t) => T15.tina && typeof say == "function" && say("tina", t, 1);

// ---------- o roteiro ----------
const T15PASSOS = [
  {
    id: "oi",
    f: async () => {
      t15Tina(264, 214);
      await t15Espera(() => T15.tina && !T15.tina.path.length, "Alguém da produção está vindo falar com você…");
      await t15Falas([
        "Psiu! {n}! Aqui, ó. Oi!",
        "Tina Claquete, da produção. Se hoje der tudo certo, fui eu. Se der errado, foi a iluminação.",
        { t: "Primeira vez nos bastidores de um reality?", op: [["Primeira! Tô tremendo.", "Treme bonito, que a câmera gosta. Fica comigo que eu te levo pela mão."], ["Eu já nasci pronta.", "Adoro! Mas olha o cabo no chão, que queen pronta também tropeça."]] },
        "Vou te mostrar a Werk Room antes da primeira prova. Sem correria: aqui a conversa só anda quando você quiser.",
      ]);
    },
  },
  {
    id: "andar",
    f: async () => {
      await t15Falas(["Vamos começar pelo básico, querida! Você é quem tem a setinha rosa em cima da cabeça.", t15K("Para andar, use [W] [A] [S] [D] ou as setas [←] [↑] [↓] [→]. Quero ver você explorando esse lugar!", "Para andar, toque no chão ou use as setas da tela. Quero ver você explorando esse lugar!")]);
      T15.stars = [[200, 203, 0], [280, 187, 0], [200, 107, 0]];
      await t15Espera(
        () => {
          T15.stars.forEach((s) => {
            if (!s[2] && t15Longe(s[0], s[1]) < 13) {
              s[2] = 1;
              t15Ok("★");
            }
          });
          const nx = T15.stars.find((s) => !s[2]);
          T15.alvo = nx || null;
          return !nx;
        },
        t15K("Ande com [W][A][S][D] ou as setas e pise nas 3 estrelas do chão.", "Toque no chão para andar e pise nas 3 estrelas."),
        () => `${T15.stars.filter((s) => s[2]).length}/3 ★`,
      );
      T15.stars = null;
      t15Tina(170, 107);
      await t15Falas(["Olha ela andando! De salto, com cabo no chão e tudo. Contratada."]);
    },
  },
  {
    id: "achar",
    f: async () => {
      await t15Falas([
        "Agora, o mapa da casa. Cada letreiro aceso é um lugar com uma função.",
        { t: "De um lado ficam o camarim e a costura…", ver: "sew" },
        { t: "…do outro, o figurino, o ensaio, a foto e o fliperama.", ver: "ens" },
        { t: "E no meio, o PALCO. Toda semana termina atravessando aquela porta. Mas calma, ainda não.", ver: "palco" },
        "Está vendo as luzes redondas no chão? Cada uma é a marca de uma estação. Parou em cima, dá para usar.",
      ]);
      t15Tina(140, 123);
      await t15Vai("make", "Encontre o CAMARIM e pare na luz rosa do chão.");
      t15Ok("ACHOU!");
    },
  },
  {
    id: "usar",
    f: async () => {
      await t15Falas([{ t: "Repara: quando você para na marca, o nome da estação aparece embaixo da tela.", ver: "make" }, { t: t15K("Aí é só apertar [E]. Vai, senta e capricha nessa make.", "Aí é só tocar no botão [E]. Vai, senta e capricha nessa make."), ver: "make" }]);
      await t15Usa("make", t15K("Na luz rosa, aperte [E] para usar a penteadeira.", "Na luz rosa, toque em [E] para usar a penteadeira."), async () => {
        S.glam = Math.min(25, S.glam + 10);
        meSit("mk");
        t15Ok("GLAM +10");
        hudR();
        await t15Espera(() => (T15.mk = (T15.mk || 0) + 1) > 110, "Um cílio, mais um cílio…");
        T15.mk = 0;
      });
      await t15Falas([
        "Linda! Você ganhou +10 de GLAM, que vira ponto na passarela.",
        { t: "Normalmente isso custa uma ação. São 4 estrelas por episódio, ali embaixo, do lado do seu nome.", ui: 1 },
        "Quando elas acabam, acabou a preparação. Hoje quem paga é a produção. Não acostuma.",
      ]);
    },
  },
  {
    id: "look",
    f: async () => {
      t15Tina(330, 91);
      const run = (ce() || {}).run || "livre";
      await t15Falas([`Todo episódio a passarela tem um tema. O desta semana é: ${run}.`, { t: "O FIGURINO é o seu guarda-roupa. Cruza a sala que eu te mostro.", ver: "fig" }]);
      await t15Vai("fig", "Atravesse a sala até a luz azul do FIGURINO.");
      await t15Falas([{ t: "Aqui você troca roupa, cabelo, adereço e make com as setinhas ◀ ▶. O alvo 🎯 marca o que combina com o tema.", ver: "fig" }]);
      await t15Usa("fig", t15K("Aperte [E], troque uma peça e depois feche o guarda-roupa.", "Toque em [E], troque uma peça e depois feche o guarda-roupa."), async () => {
        wdOpen({ mode: "werk" });
        await t15Espera(() => 1, "");
      });
      await t15Falas([{ t: "E aí, gostou?", op: [["Ficou um escândalo!", "No bom sentido, espero. Look no tema dá mais ponto que look caro, guarda essa."], ["Não troquei nada.", "Segura de si. Mas lembra: look no tema dá mais ponto que look caro."]] }]);
    },
  },
  {
    id: "costura",
    f: async () => {
      t15Tina(100, 171);
      await t15Falas([{ t: "Gente, que barulho foi esse na COSTURA? Vem comigo!", ver: "sew" }]);
      await t15Vai("sew", "Corra até a luz verde da máquina, na COSTURA.");
      await t15Falas(["Não acredito. O ventilador rasgou o seu pôster da temporada em pedacinhos!", t15K("Me ajuda a montar? Clica na peça, segura e arrasta até o lugar dela. Quando chega perto, ela encaixa.", "Me ajuda a montar? Arrasta cada peça com o dedo até o lugar dela. Quando chega perto, ela encaixa.")]);
      await t15Usa("sew", t15K("Aperte [E] para abrir a mesa e montar o pôster.", "Toque em [E] para abrir a mesa e montar o pôster."), t15Poster);
      await t15Falas([
        "Ó você aí! Estrela do próprio pôster. Vou emoldurar.",
        "Nas provas de humor e de atuação, antes do palco tem a Ilha de Edição: você escolhe os clipes e a ordem. Clipe que combina com o próximo segura a plateia.",
        "Já nas provas de costura, esta máquina vira sua melhor amiga: escolher o tecido, cortar e costurar no tempo. Quando chegar a hora, eu explico lá.",
      ]);
    },
  },
  {
    id: "foto",
    f: async () => {
      t15Tina(296, 235);
      await t15Falas([{ t: "Agora, foto! Ali no fundo rosa.", ver: "foto" }]);
      await t15Vai("foto", "Vá até a luz do fundo rosa, na FOTO.");
      await t15Falas(["O truque é sempre o mesmo: um anel vai fechando. Quando ele encosta no círculo e fica verde, é o clique."]);
      await t15Usa("foto", t15K("Aperte [E] para ligar a câmera.", "Toque em [E] para ligar a câmera."), () => new Promise((r) => t15Foto(r)));
      await t15Falas(["Capa de revista! Esperar o tempo certo vale para foto, pose e passarela. E treinar aqui é de graça, volta quando quiser."]);
    },
  },
  {
    id: "ensaio",
    f: async () => {
      t15Tina(420, 155);
      await t15Falas([{ t: "Sobe no tablado do ENSAIO. Hora do lip sync, meu amor.", ver: "ens" }]);
      await t15Vai("ens", "Suba no tablado e pare na luz roxa do ENSAIO.");
      await t15Falas(["Toda semana as duas piores dublam pela vaga. Quem dublar melhor fica. A outra apaga a luz do próprio espelho e vai embora.", "Para dublar: a palavra chega na boca, você aperta. As primeiras esperam por você. Depois, é no ritmo."]);
      await t15Usa("ens", t15K("Aperte [E] para soltar a música.", "Toque em [E] para soltar a música."), () => new Promise((r) => t15Dubla(r)));
      S.prep = Math.min(30, S.prep + 10);
      hudR();
      await t15Falas([
        "Arrepiei. Ganhou +10 de ENSAIO, que ajuda na prova principal.",
        { t: "Agora atuação, rapidinho. Eu digo a fala, você escolhe a emoção: “Gustavo… você estava VIVO esse tempo todo?!”", op: [["😱 Choque", "ISSO! Emoção certa para a fala. O Gustavo que lute."], ["😂 Riso", "Hmm… riu do Gustavo? Funciona na comédia. Na novela, o certo era choque: escute a fala antes de escolher."], ["😴 Tédio", "O Gustavo voltou dos mortos, mulher! O certo era choque: escute a fala antes de escolher."]] },
        t15K("Na prova, depois da emoção, você segura [E] para dar intensidade e solta na faixa dourada. Passou da faixa, virou canastrona.", "Na prova, depois da emoção, você segura o dedo para dar intensidade e solta na faixa dourada. Passou da faixa, virou canastrona."),
      ]);
    },
  },
  {
    id: "passarela",
    f: async () => {
      t15Tina(200, 155);
      T15.mark = [240, 139];
      await t15Falas(["Está vendo o tapete no meio da sala? Finge que é a passarela. Eu finjo que sou os jurados."]);
      T15.alvo = [240, 139];
      let pose = 0;
      T15.onE = () => {
        if (t15Longe(240, 139) < 11) pose = 1;
        else t15Diz("No ✖, diva! Mais pertinho.");
      };
      await t15Espera(() => pose, t15K("Desfile até o ✖ do tapete e aperte [E] em cima dele.", "Desfile até o ✖ do tapete e toque em [E] em cima dele."));
      T15.onE = null;
      T15.alvo = null;
      T15.mark = null;
      const me = WD.me;
      me.dir = 0;
      me.pose = 3;
      WD.flash = 0.25;
      typeof snd == "function" && snd("win");
      confetti(WD, 50);
      t15Ok("POSE!");
      setTimeout(() => (me.pose = 0), 1800);
      await t15Espera(() => (T15.mk = (T15.mk || 0) + 1) > 80, "SEGURA A POSE!");
      T15.mk = 0;
      await t15Falas(["No desfile de verdade é assim: a sua queen anda sozinha, e você aperta quando os pés dela passam no ✖. Em cima, vale mais."]);
    },
  },
  {
    id: "colegas",
    f: async () => {
      await t15Falas(["Falta o mais perigoso daqui: as colegas.", "Amiga torce por você e te ajuda. Rival mexe nas suas coisas. Vai lá dar um oi para uma delas, qualquer uma."]);
      T15.fala = 0;
      T15.queen = 1;
      try {
        await t15Espera(() => T15.fala && t15Livre(), t15K("Chegue perto de uma queen e aperte [E] para conversar.", "Toque em uma queen para conversar."));
      } finally {
        T15.queen = 0;
      }
      await t15Falas(["Boa! Conversar não gasta estrela. Aliança, presente e sabotagem gastam.", { t: "Se sumir alguma coisa sua, a lupa da mesa de corte ajuda a descobrir quem foi.", ver: "inv" }, { t: "Cansou? O sofá devolve energia. Cansada, você vai pior em tudo.", ver: "lounge" }, { t: "E no fliperama dá para treinar os jogos das provas.", ver: "arc" }]);
    },
  },
  {
    id: "regras",
    f: async () => {
      t15Tina(206, 107);
      await t15Falas([{ t: "Última parada: o quadro do ELENCO. É aqui que a semana se decide.", ver: "elenco" }]);
      await t15Usa("elenco", t15K("Vá até o quadro do ELENCO, ao lado do palco, e aperte [E].", "Vá até o quadro do ELENCO, ao lado do palco, e toque em [E]."), () => new Promise((r) => t15Quadro(r)));
      await t15Falas(["Entendeu tudo? Se esquecer, eu fico no 🗺️ mapa, no alto da tela. E toda prova nova eu explico antes de valer."]);
    },
  },
  {
    id: "porta",
    f: async () => {
      t15Tina(276, 107);
      confetti(WD, 90);
      typeof snd == "function" && snd("win");
      await t15Falas(["{n}, está oficial: você sabe mais desse lugar do que o eletricista.", "Agora é com você. Respira, levanta o queixo e atravessa aquela porta. A primeira competição vai começar!"]);
      await t15Usa("palco", t15K("Vá até a porta do PALCO e aperte [E] para começar a competição.", "Vá até a porta do PALCO e toque em [E] para começar a competição."));
    },
  },
];

// ---------- o motor da visita ----------
async function t15Run() {
  const st = g9St(),
    tk = ++T15.tk;
  T15.on = 1;
  t15Limpa();
  try {
    while (st.s < T15PASSOS.length) {
      T15.passo = st.s;
      await T15PASSOS[st.s].f();
      if (tk != T15.tk) return;
      st.s++;
      T15.hi = T15.alvo = T15.use = T15.onE = T15.stars = T15.mark = null;
    }
    const re = st.re;
    t15Fim();
    if (!re || S.ep == 0) mini();
    else wmsg("Visita concluída! A Werk Room é toda sua.");
  } catch (e) {
    if (e !== "fim") console.error("[visita]", e);
  }
}
function t15Limpa() {
  T15.hi = T15.alvo = T15.use = T15.onE = T15.stars = T15.mark = T15.d = null;
  T15.waits = [];
  T15.queen = 0;
  T15.mk = 0;
  T15.ph = "";
  if (T15.ov) {
    T15.ov.remove();
    T15.ov = null;
  }
  const el = document.getElementById("t15");
  if (el) el.hidden = true;
}
function t15Stop() {
  T15.tk++;
  T15.on = 0;
  t15Limpa();
}
function t15Fim() {
  const st = g9St();
  if (st) (st.off = 1), (st.re = 0);
  t15Stop();
  T15.tina = null;
  if (WD) {
    WD.ents = WD.ents.filter((e) => e.id !== "tina");
    WD.ctrl = !WD.cfg.cine;
    WD.wkHi = null;
  }
}
// pula só a parada atual
function t15Prox() {
  const st = g9St();
  if (!st) return;
  st.s++;
  if (st.s >= T15PASSOS.length) return t15Fim();
  t15Stop();
}
function t15Pular() {
  t15Fim();
  wmsg("Sem visita, então! Se mudar de ideia: 🗺️ mapa › Refazer a visita.");
}
function t15Tick(dt) {
  const gEl = g9Game(),
    el = gEl && t15Box();
  // falas avulsas (avisos de primeira vez) funcionam em qualquer tela
  if (T15.d) T15.d.tick(dt);
  const cur = g9Cur(),
    werk = g9Werk();
  if (gEl) {
    gEl.classList.toggle("t15talk", T15.ph == "talk");
    gEl.classList.toggle("t15ui", T15.ph == "talk" && !!T15.ui);
  }
  if (!cur || !werk) {
    if (T15.on) {
      if (!cur) t15Stop();
      else if (T15.ph != "talk" && el) el.hidden = true;
    }
    return;
  }
  const W = WD,
    livre = t15Livre();
  if (!T15.on) {
    if (!livre) return void (T15.w0 = 0);
    if ((T15.w0 = (T15.w0 || 0) + dt) < 0.9) return;
    t15Run();
  }
  // a Tina existe na sala enquanto durar a visita (a sala é refeita a cada ação)
  let e = W.ents.find((x) => x.id === "tina");
  if (!e) {
    const o = T15.tina || { x: 240, y: 96, dir: 0 };
    e = { id: "tina", q: { n: "Tina", o: PRODQ.o }, x: o.x, y: o.y, dir: o.dir, path: [], ft: 0, mov: 0, spd: 88, name: "Tina", tag: 1, label: "💬 Tina Claquete · produção", use: () => t15Diz(P(["Vai lá, que eu te espero!", "É só seguir as luzinhas no chão.", "Respira, diva. Uma coisa de cada vez."])) };
    W.ents.push(e);
    T15.tina = e;
    if (T15.dest) t15Tina(...T15.dest);
  }
  T15.tina = e;
  e.use0 = e.use0 || e.use;
  e.use = T15.alvo || T15.queen ? null : e.use0; // não rouba o E da estação da vez
  if (!e.path.length && W.me) e.dir = Math.abs(W.me.x - e.x) > Math.abs(W.me.y - e.y) ? (W.me.x < e.x ? 1 : 2) : W.me.y < e.y - 8 ? 3 : 0;
  // as estações, durante a visita: só a da vez funciona; as outras respondem com calma
  if (!W._t15) {
    W._t15 = 1;
    W.props.forEach((p) => {
      const u0 = p.use;
      p.use = function () {
        if (!T15.on || !g9Cur()) return u0.apply(this, arguments);
        if (T15.use && T15.use.k == p.k) return T15.use.f();
        t15Diz(P(["Calma! A gente já chega aí.", "Essa é a próxima, segura a ansiedade.", "Primeiro a luz que está piscando, diva."]));
      };
    });
  }
  // ninguém fica plantada em cima da marca da vez: quem está à toa ali dá licença
  if (T15.alvo && (T15.lic = (T15.lic || 0) - dt) <= 0) {
    T15.lic = 0.6;
    const [ax, ay] = T15.alvo;
    W.ents.forEach((q) => {
      if (!q.wander || (typeof QL != "undefined" && QL.act[q.id])) return;
      const f = q.path.length ? q.path[q.path.length - 1] : [q.x, q.y];
      if (Math.hypot(f[0] - ax, f[1] - ay) > 34) return;
      for (let n = 0; n < 8; n++) {
        const d = rndFree(W, q.zone);
        if (!d || Math.hypot(d[0] * TS + 8 - ax, d[1] * TS + 11 - ay) < 80) continue;
        const r = bfs(W, ...tOf(W, q.x, q.y), d[0], d[1]);
        if (r) {
          q.path = r;
          break;
        }
      }
    });
  }
  // a estação da vez ganha a preferência do E sobre as queens que estiverem por perto
  W.props.forEach((p) => (p.mk = T15.use && T15.use.k == p.k ? 1 : 0));
  W.ctrl = T15.ph != "talk";
  if (T15.ph == "talk" && W.me) (W.me.path = []), (W.goal = null);
  W.wkHi = T15.hi;
  const hp = T15.ph == "talk" && T15.hi && wkSt(T15.hi);
  W.camAt = hp ? [hp.pad[0], hp.pad[1] - 22] : null;
  const w = T15.waits[0];
  if (w) {
    if (w.tk != T15.tk) {
      T15.waits.shift();
      w.rej("fim");
      return;
    }
    if (!livre) {
      if (el) el.hidden = true;
      return;
    }
    if (w.txt) {
      t15Task(w.txt, w.prog && w.prog());
      el.hidden = false;
    }
    // parada há muito tempo: a Tina chama
    const me = W.me,
      mk = me.x + me.y;
    T15.idle = mk == T15.lm ? T15.idle + dt : 0;
    T15.lm = mk;
    if (T15.idle > 9 && T15.alvo) {
      T15.idle = 0;
      t15Diz(P(["Psiu! É só seguir os pontinhos no chão.", "Por ali, ó. A luz que está piscando.", "Sem pressa, mas é por ali."]));
    }
    let ok = 0;
    try {
      ok = w.fn();
    } catch (er) {
      console.error(er);
      ok = 1;
    }
    if (ok) {
      T15.waits.shift();
      T15.ph = "";
      if (el) el.hidden = true;
      w.res();
    }
  } else if (T15.ph == "talk" && el) el.hidden = !!G9.map || !!(typeof G != "undefined" && G.paused);
}
// ---------- no chão: pontinhos até o alvo, estrelas e o ✖ ----------
function t15Floor(X, t, W) {
  if (!T15.on) return;
  const me = W.me;
  if (T15.alvo && T15.ph == "do" && me) {
    if (!T15.path || (T15.ptT -= 1) <= 0) {
      T15.ptT = 12;
      const a = nearFree(W, ...tOf(W, T15.alvo[0], T15.alvo[1]), me),
        b = nearFree(W, ...tOf(W, me.x, me.y), me);
      T15.path = a && b ? bfs(W, b[0], b[1], a[0], a[1]) : null;
    }
    if (T15.path && T15.path.length > 1) {
      const L = [[me.x, me.y]].concat(T15.path);
      let d = -((t * 26) % 11);
      for (let i = 1; i < L.length; i++) {
        const [x0, y0] = L[i - 1],
          [x1, y1] = L[i],
          n = Math.hypot(x1 - x0, y1 - y0) || 1;
        for (; d < n; d += 11) {
          if (d < 0 || (i == 1 && d < 8)) continue;
          const x = Math.round(x0 + ((x1 - x0) * d) / n),
            y = Math.round(y0 + ((y1 - y0) * d) / n);
          F(X, x - 2, y - 1, 5, 3, "#14031c");
          F(X, x - 1, y - 1, 3, 2, "#fff2b0");
        }
        d -= n;
      }
    }
  } else T15.path = null;
  (T15.stars || []).forEach((s, i) => {
    if (s[2]) return;
    const y = s[1] - 4 + Math.round(Math.sin(t * 4 + i) * 2);
    s4PEll(X, s[0], s[1], 11, 5, "#14031c");
    s4PEll(X, s[0], s[1], 9, 4, "#ffd24a");
    wkStar(X, s[0], y - 6, 12, "#14031c");
    wkStar(X, s[0], y - 6, 9, "#ffe680");
    glow(X, s[0], y - 4, 24, "#ffd24a", 0.4);
  });
  if (T15.mark) {
    const [x, y] = T15.mark;
    glow(X, x, y, 26, "#ffd24a", 0.4 + 0.2 * Math.sin(t * 5));
    for (let k = -7; k <= 7; k++) {
      const v = Math.round(k * 0.6);
      F(X, x + k - 1, y + v - 1, 4, 3, "#14031c");
      F(X, x + k - 1, y - v - 1, 4, 3, "#14031c");
    }
    for (let k = -7; k <= 7; k++) {
      const v = Math.round(k * 0.6);
      F(X, x + k, y + v, 2, 1, "#ffffff");
      F(X, x + k, y - v, 2, 1, "#ffffff");
    }
  }
}
// seta grande sobre o alvo (primeiro plano)
function t15Arrow(X, W) {
  if (!T15.on || G9.map) return;
  let a = T15.ph == "do" ? T15.alvo : T15.hi && wkSt(T15.hi) ? wkSt(T15.hi).pad : null;
  if (T15.queen && T15.ph == "do" && W.me) {
    let b = null,
      bd = 1e9;
    W.ents.forEach((e) => {
      if (e == W.me || typeof e.id != "number" || e.hid) return;
      const d = Math.hypot(e.x - W.me.x, e.y - W.me.y);
      if (d < bd) (bd = d), (b = e);
    });
    if (b && bd > 24) a = [b.x, b.y - 58];
  }
  if (!a || (T15.ph == "do" && !T15.queen && W.me && Math.hypot(W.me.x - a[0], W.me.y - a[1]) < 16)) return;
  const x = Math.round(a[0]),
    y = Math.round(a[1]) - 12 + Math.round(Math.sin(W.t * 6) * 3);
  F(X, x - 5, y - 18, 11, 12, "#0b0214");
  for (let k = 0; k < 10; k++) F(X, x - 10 + k, y - 7 + k, 21 - k * 2, 1, "#0b0214");
  F(X, x - 4, y - 17, 9, 11, "#ffd24a");
  F(X, x - 4, y - 17, 9, 2, "#fff3b0");
  for (let k = 0; k < 8; k++) F(X, x - 8 + k, y - 6 + k, 17 - k * 2, 1, k < 2 ? "#ffe680" : "#ffd24a");
}
// "✔ ISSO!" que sobe da jogadora
function t15Ui(X, W) {
  if (!(T15.ok > 0) || !W.me) return;
  const y = Math.round(W.me.y - 78 - (1.1 - T15.ok) * 18);
  X.save();
  X.globalAlpha = Math.min(1, T15.ok * 2);
  X.font = '8px "Press Start 2P", VT323, monospace';
  X.textAlign = "center";
  X.textBaseline = "alphabetic";
  X.lineWidth = 3;
  X.strokeStyle = "#0b0214";
  X.strokeText("✔ " + T15.okT, W.me.x, y);
  X.fillStyle = "#7dff9a";
  X.fillText("✔ " + T15.okT, W.me.x, y);
  X.restore();
}

// ---------- treinos ----------
function t15Ov(cls, html) {
  const el = document.createElement("div");
  el.className = "t15ov " + cls;
  el.innerHTML = html;
  g9Game().appendChild(el);
  if (T15.ov) T15.ov.remove();
  T15.ov = el;
  for (const k in KEY) delete KEY[k];
  return el;
}
function t15OvFim(el, cb) {
  if (T15.ov !== el) return;
  T15.ovKey = null;
  T15.ovTick = null;
  el.remove();
  T15.ov = null;
  cb && cb();
}
// quebra-cabeça do pôster (6 peças, sem relógio)
function t15Poster() {
  return new Promise((res) => {
    const el = t15Ov("t15qz", "");
    let J = jgOpen(el, { img: jgArt("poster"), cols: 3, rows: 2, ghost: 2, title: "O pôster rasgado", brief: "Arraste cada peça até o lugar dela.", time: 0, tut: 1, cta: "🖼️ Pendurar!", win: "PÔSTER MONTADO!" }, () => t15OvFim(el, () => (jgMark("visita"), t15Ok("ARRASOU!"), res())));
    T15.ovKey = (k, ev) => J.key(k, ev);
    T15.ovTick = (dt) => J.tick(dt);
  });
}
// foto: escolher a pose e clicar com o anel no lugar
const T15FP = [
  ["😎", "Pose de capa"],
  ["💃", "Pose de diva"],
  ["😜", "Pose divertida"],
];
function t15Foto(cb) {
  if (T15.ov) return;
  const el = t15Ov("t15ft", ""),
    D = 1.7,
    C = 0.62,
    S0 = { ph: "pick", i: 1, n: 0, ok: 0, t: 0, fb: "", w: 0 };
  const draw = () => {
    el.innerHTML =
      S0.ph == "pick"
        ? `<div class=g9ft-card role=dialog aria-label="treino de foto"><b class=g9ft-tt>📸 ESCOLHA A POSE</b><p>${t15Kbd(t15K("[←] [→] escolhem e [E] confirma.", "Toque em uma pose."))}</p><div class=g9ft-ops>${T15FP.map(([ic, n], k) => `<button type=button class="g9ft-o${k == S0.i ? " on" : ""}" data-i=${k}><span aria-hidden=true>${ic}</span>${n}</button>`).join("")}</div></div>`
        : `<div class=g9ft-card role=dialog aria-label="treino de foto"><b class=g9ft-tt>📸 FOTO ${Math.min(2, S0.n + 1)} DE 2</b><p>${t15Kbd(t15K("Aperte [E] quando o anel encostar no círculo e ficar VERDE.", "Toque quando o anel encostar no círculo e ficar VERDE."))}</p><div class=g9ft-ring><i class=g9ft-alvo></i><i class=g9ft-anel></i><span aria-hidden=true>${T15FP[S0.i][0]}</span></div><p class=g9ft-fb aria-live=polite>${S0.fb || "espere…"}</p></div>`;
    el.querySelectorAll(".g9ft-o").forEach((b) => (b.onclick = () => ((S0.i = +b.dataset.i), pick())));
    const r = el.querySelector(".g9ft-ring");
    if (r) r.onpointerdown = () => shot();
  };
  const pick = () => {
    S0.ph = "shot";
    S0.t = 0;
    typeof sfx == "function" && sfx("pop");
    draw();
  };
  const shot = () => {
    if (S0.ph != "shot" || S0.w > 0) return;
    const p = S0.t / D,
      er = Math.abs(p - C);
    S0.fb = er < 0.12 ? "PERFEITA!" : p < C ? "Cedo! Espere o verde." : "Tarde! Aperte assim que ficar verde.";
    if (er < 0.12) S0.ok++;
    S0.n += er < 0.12 ? 1 : 0;
    typeof snd == "function" && snd(er < 0.12 ? "hit" : "miss");
    S0.w = 0.9;
    draw();
    el.classList.toggle("flash", er < 0.12);
  };
  T15.ovTick = (dt) => {
    if (S0.ph != "shot") return;
    if (S0.w > 0) {
      if ((S0.w -= dt) > 0) return;
      el.classList.remove("flash");
      if (S0.n >= 2) return t15OvFim(el, () => (t15Ok("FOTÃO!"), cb ? cb() : wmsg("📸 Pose treinada! É a mesma mão para foto e passarela.")));
      S0.t = 0;
      draw();
      return;
    }
    S0.t += dt;
    const p = S0.t / D,
      a = el.querySelector(".g9ft-anel");
    if (p > 1.15) {
      S0.t = 0;
      S0.fb = "Passou! Aperte assim que ficar verde.";
      return draw();
    }
    if (a) {
      a.style.transform = `scale(${Math.max(0.2, 2.4 - 1.4 * (p / C))})`;
      a.classList.toggle("ok", Math.abs(p - C) < 0.12);
    }
  };
  T15.ovKey = (k, ev) => {
    const ok = k == "e" || k == " " || k == "enter";
    if (k == "escape" && !cb) return t15OvFim(el);
    if (ev && ev.repeat) return;
    if (S0.ph == "pick") {
      if (k == "arrowleft" || k == "a") S0.i = (S0.i + 2) % 3;
      else if (k == "arrowright" || k == "d") S0.i = (S0.i + 1) % 3;
      else if (ok) return pick();
      else return;
      typeof sfx == "function" && sfx("tick");
      draw();
    } else if (ok) shot();
  };
  draw();
}
// dublagem: as palavras chegam na boca; as três primeiras param e esperam
function t15Dubla(cb) {
  const el = t15Ov(
      "t15db",
      `<div class=g9ft-card role=dialog aria-label="treino de dublagem"><b class=g9ft-tt>🎤 DUBLE A MÚSICA</b><p class=t15db-t>${t15Kbd(t15K("A palavra encostou na boca? Aperte [E]!", "A palavra encostou na boca? Toque!"))}</p><div class=t15db-l><i class=t15db-b aria-hidden=true>👄</i></div><p class=g9ft-fb aria-live=polite>as três primeiras esperam por você</p></div>`,
    ),
    ln = el.querySelector(".t15db-l"),
    fb = el.querySelector(".g9ft-fb"),
    WS = ["HOJE", "A", "LUZ", "É", "MINHA", "E", "NINGUÉM", "APAGA!"],
    N = WS.map((w, i) => {
      const s = document.createElement("span");
      s.textContent = w;
      ln.appendChild(s);
      return { s, x: 0.75 + i * 0.44 + (i > 2 ? 0.1 : 0), d: 0, i };
    });
  let hits = 0,
    fim = 0;
  const boca = 0.16;
  const hit = () => {
    const n = N.find((q) => !q.d);
    if (!n) return;
    const e = n.x - boca;
    if (e > 0.3) return void (fb.textContent = "Ainda não… espere encostar na boca.");
    n.d = 1;
    const bom = Math.abs(e) < 0.085;
    hits += bom ? 1 : 0.5;
    n.s.className = bom ? "ok" : "meh";
    fb.textContent = bom ? P(["NO TEMPO!", "ISSO!", "ARRASOU!"]) : e > 0 ? "Um tiquinho cedo." : "Um tiquinho tarde.";
    typeof snd == "function" && snd(bom ? "hit" : "tick");
    el.querySelector(".t15db-b").animate && el.querySelector(".t15db-b").animate([{ transform: "scale(1.5)" }, { transform: "scale(1)" }], 180);
  };
  T15.ovTick = (dt) => {
    const w = ln.clientWidth,
      nx = N.find((q) => !q.d),
      para = nx && nx.i < 3 && nx.x <= boca + 0.005;
    if (!para) N.forEach((n) => (n.x -= dt * 0.36));
    if (para) fb.textContent = t15K("AGORA! Aperte E", "AGORA! Toque");
    N.forEach((n) => {
      n.s.style.transform = `translateX(${Math.round(n.x * w)}px) translateX(-50%)`;
      n.s.style.opacity = n.d ? Math.max(0, 1 - (boca - n.x) * 4) : 1;
      if (!n.d && n.x < boca - 0.17) {
        n.d = 1;
        n.s.className = "no";
        fb.textContent = "Escapou! Pega a próxima.";
        typeof snd == "function" && snd("miss");
      }
    });
    el.classList.toggle("agora", !!nx && Math.abs(nx.x - boca) < 0.085);
    if (!nx && (fim += dt) > 1) t15OvFim(el, () => (t15Ok(hits >= 6 ? "DIVA!" : "BOA!"), cb && cb()));
  };
  T15.ovKey = (k, ev) => {
    if ((k == "e" || k == " " || k == "enter") && !(ev && ev.repeat)) hit();
  };
  el.onpointerdown = hit;
}
// quadro do elenco: como a semana funciona, de onde vem a nota, os atributos e uma pergunta
const T15SK = { hum: ["😂", "piadas, roast e imitações"], cos: ["🧵", "costura e ateliê"], dan: ["💃", "dança e coreografia"], atu: ["🎭", "novela e terror"], pas: ["👠", "foto, pose e desfile"], lip: ["🎤", "a dublagem que salva"] };
function t15Quadro(cb) {
  const q = Q[S.me],
    sk = Object.entries(q.s).sort((a, b) => b[1] - a[1]),
    EPS = [["⚡", "Mini", "prova rápida: vale vantagem"], ["🎬", "Prova principal", "a que mais pesa na nota"], ["👗", "Look", "vista o tema da semana"], ["👠", "Passarela", "desfile e pose no ✖"], ["⚖️", "Jurados", "a melhor ganha, as piores tremem"], ["💋", "Lip sync", "as duas piores dublam: uma sai"]],
    NT = [["🎬", "O que você faz na prova", 100], ["✨", "Seu talento naquele tipo de prova", 62], ["👗", "Look no tema e passarela", 50], ["💄", "Preparo: ensaio e glam", 34], ["⚡", "Energia e moral", 24]],
    PG = [
      () => `<h3>Uma semana de competição</h3><ol class=t15q-ep>${EPS.map((x, i) => `<li style="--d:${i * 0.12}s"><b aria-hidden=true>${x[0]}</b><strong>${x[1]}</strong><small>${x[2]}</small></li>`).join("")}</ol><p>A cada semana, uma queen sai. Quem chegar ao fim leva a coroa. 👑</p>`,
      () => `<h3>De onde vem a sua nota</h3><div class=t15q-nt>${NT.map((x, i) => `<div><span><b aria-hidden=true>${x[0]}</b> ${x[1]}</span><i><u style="--w:${x[2]}%;--d:${i * 0.15}s"></u></i></div>`).join("")}</div><p>Jogar bem sempre conta mais do que o talento de fábrica.</p>`,
      () => `<h3>Os talentos de ${g9Esc(t15Nm())}</h3><div class=t15q-sk>${sk.map(([k, v], i) => `<div class="${i < 2 ? "hi" : i == 5 ? "lo" : ""}"><b aria-hidden=true>${T15SK[k][0]}</b><span>${L[k]}<small>${T15SK[k][1]}</small></span><i><u style="--w:${v}%;--d:${i * 0.1}s"></u></i><em>${v}</em></div>`).join("")}</div><p>${L[sk[0][0]]} é o seu forte. Em ${L[sk[5][0]]}, capriche no ensaio. Está sempre em 📊 Desempenho.</p>`,
      () => `<h3>Vamos ver se entendeu</h3><p class=t15q-pg>Você ficou entre as duas piores da semana. E agora?</p><div class=t15q-op><button type=button class="btn ghost" data-r=0>Vou embora na hora</button><button type=button class="btn ghost" data-r=1>Dublo pela minha vaga</button><button type=button class="btn ghost" data-r=2>Nada, tento na próxima</button></div><p class=t15q-r aria-live=polite></p>`,
    ],
    el = t15Ov("t15q", ""),
    s = { p: 0, ok: 0, sel: 1 };
  const draw = () => {
    el.innerHTML = `<div class=t15q-c role=dialog aria-label="como funciona a competição">${PG[s.p]()}<footer><span class=t15-dots>${PG.map((_, i) => `<i class="${i < s.p ? "ok" : i == s.p ? "on" : ""}"></i>`).join("")}</span><button type=button class="btn t15q-n"${s.p == 3 ? " hidden" : ""}>${t15K("<kbd>E</kbd> ", "")}${s.p < 3 ? "Próximo ▸" : "Entendi! ▸"}</button></footer></div>`;
    el.querySelector(".t15q-n").onclick = next;
    el.querySelectorAll(".t15q-op .btn").forEach((b) => (b.onclick = () => resp(+b.dataset.r)));
    mark();
  };
  const mark = () => el.querySelectorAll(".t15q-op .btn").forEach((b, i) => b.classList.toggle("on", i == s.sel));
  const resp = (i) => {
    if (s.ok) return;
    const r = el.querySelector(".t15q-r");
    if (i == 1) {
      s.ok = 1;
      r.textContent = "✔ Isso! Quem dublar melhor fica. Por isso vale treinar o lip sync.";
      el.querySelectorAll(".t15q-op .btn")[1].classList.add("certo");
      typeof snd == "function" && snd("win");
      el.querySelector(".t15q-n").hidden = false;
    } else {
      r.textContent = i ? "Quase! Se fosse assim ninguém saía. Tente outra." : "Calma, ainda tem uma chance! Tente outra.";
      typeof snd == "function" && snd("miss");
    }
  };
  const next = () => {
    if (s.p == 3) return s.ok && t15OvFim(el, () => (t15Ok("ENTENDEU!"), cb && cb()));
    s.p++;
    typeof sfx == "function" && sfx("tick");
    draw();
  };
  T15.ovTick = null;
  T15.ovKey = (k, ev) => {
    if (ev && ev.repeat) return;
    const ok = k == "e" || k == " " || k == "enter";
    if (s.p == 3 && !s.ok) {
      if (/^arrow(left|up)$|^[aw]$/.test(k)) s.sel = (s.sel + 2) % 3;
      else if (/^arrow(right|down)$|^[sd]$/.test(k)) s.sel = (s.sel + 1) % 3;
      else if (ok) return resp(s.sel);
      mark();
    } else if (ok) next();
  };
  draw();
}

// ---------- avisos de primeira vez: a Tina explica antes de a fase começar ----------
const t15Seen = (k) => {
  try {
    const m = JSON.parse(localStorage.getItem("dsb_t15") || "{}");
    if (m[k]) return true;
    m[k] = 1;
    localStorage.setItem("dsb_t15", JSON.stringify(m));
  } catch (e) {
    return true;
  }
  return false;
};
const T15CTX = {
  look: () => ["Hora do look! O tema desta passarela é " + ((ce() || {}).run || "livre") + ".", "Olhe a mira 🎯 de cada opção: quanto mais no tema, mais pontos. Depois é a sua vez de desfilar."],
  judge: () => ["Agora respira: os jurados vão falar. A nota junta prova, talento, look, passarela e preparo.", "Quem fica no alto está salva. As duas de baixo dublam pela vaga. Depois você pode abrir a sua ficha e ver de onde veio cada ponto."],
  lsyn: () => (S.ls && S.ls.includes(S.me) ? ["Ei. Olha para mim. Você está entre as duas piores, mas isso aqui ainda não acabou.", "É igual ao ensaio: a palavra chega, você aperta. Quem dublar melhor fica. Vai lá e acaba com elas!"] : ["Ufa, você está salva! Agora as duas piores dublam pela vaga.", "Quem perder apaga a luz do próprio espelho e deixa a competição. Assiste, que um dia pode ser você ali."]),
};
function t15First(k, go) {
  if (!G9.dom || !g9Hist() || S.spec || T15.d || !document.getElementById("game") || t15Seen(k)) return go();
  if (k == "judge" && typeof a16Jui == "function") return void a16Jui().then(go, go); // 11.0: aula completa em aula16.js
  t15Falas(T15CTX[k](), 1).then(go, go);
}

// ---------- ganchos ----------
(() => {
  if (typeof window == "undefined" || typeof document == "undefined" || typeof HTMLElement == "undefined") return;
  ["look", "judge", "lsyn"].forEach((k) => {
    const f = window[k];
    if (typeof f != "function") return;
    window[k] = function () {
      const a = arguments,
        self = this;
      return t15First(k, () => f.apply(self, a));
    };
  });
  // conversar com uma queen durante a visita
  {
    const mn0 = menu;
    menu = window.menu = function (i) {
      if (T15.on && g9Cur() && g9Werk()) {
        if (!T15.queen && !T15.fala) return typeof say == "function" && say(i, P(["Depois a gente conversa, vai lá com a Tina!", "A Tina tá te esperando, novata.", "Primeiro o passeio, depois a fofoca."]), 1);
        T15.fala = 1;
      }
      return mn0.apply(this, arguments);
    };
  }
  // com uma fala ou um treino aberto, as teclas são só dele
  window.addEventListener(
    "keydown",
    (e) => {
      try {
        const k = (e.key || "").toLowerCase(),
          stop = () => {
            e.preventDefault();
            e.stopImmediatePropagation();
          };
        if (typeof G != "undefined" && G.paused) return;
        const tg = e.target;
        if (tg && (tg.tagName == "INPUT" || tg.tagName == "TEXTAREA")) return;
        if (T15.ov) {
          if (k == "escape" && T15.on) return;
          T15.ovKey && T15.ovKey(k, e);
          return stop();
        }
        if (T15.d && T15.ph == "talk") {
          if (k == "escape" || k == "tab") return;
          if (!e.repeat) T15.d.key(k);
          return stop();
        }
        if (T15.onE && t15Livre() && (k == "e" || k == " " || k == "enter") && !e.repeat) {
          T15.onE();
          stop();
        }
      } catch (er) {
        console.error(er);
      }
    },
    true,
  );
  const wu0 = wuse;
  wuse = window.wuse = function () {
    if (T15.onE && t15Livre()) return T15.onE();
    // na marca da vez, o E é da estação, mesmo com uma queen por perto
    if (T15.on && T15.use && t15Livre() && WD.me && WD.ctrl) {
      const p = wkSt(T15.use.k);
      if (p && (inR(WD, WD.me, p) || t15Longe(p.pad[0], p.pad[1]) < 13)) return wdo(WD, p);
    }
    return wu0.apply(this, arguments);
  };
  let lt = performance.now();
  const loop = (ts) => {
    const dt = Math.max(0, Math.min(0.05, (ts - lt) / 1000));
    lt = ts;
    try {
      if (T15.ok > 0) T15.ok -= dt;
      if (T15.ov && T15.ovTick && !G.paused) T15.ovTick(dt);
      t15Tick(dt);
    } catch (e) {
      console.error("[visita]", e);
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
})();
