// ================= REENCONTRO 38 · a volta das veteranas no All Stars =================
//   Nas temporadas All Stars, cada veterana ganha, depois da chegada:
//   · uma RETROSPECTIVA (o "vídeo de volta"): temporada de origem, colocação, vitórias, um momento marcante,
//     a passagem por outro All Stars e uma frase de narração. Tudo vem do Hall da Fama, da crônica e da
//     memória da franquia: o que não está registrado não aparece.
//   · um CONFESSIONÁRIO sobre o passado (pelo perfil: campeã, vice, finalista, saiu cedo, saída polêmica,
//     expulsa, veterana de All Stars, meio da tabela) e sobre o motivo da volta, no temperamento dela.
//   · uma REAÇÃO de quem já está na sala, ou uma CONVERSA entre as duas, quando existe história entre elas
//     (uma mandou a outra para casa, final juntas, rivais, aliadas, romance, mesma temporada).
//   Temporadas regulares e queens sem histórico continuam com a entrada de sempre (chegada32.js).

// ---------- 1. o que a temporada guarda de cada queen, para o próximo All Stars ----------
// hof() copia a queen inteira para o Hall: antes dele, cada queen ganha q.re38 com as vitórias por prova,
// o episódio em que saiu e os acontecimentos da crônica em que ela aparece (com quem, pelo nome e pela chave).
const RE38K = { elim: 1, as: 1, surv: 1, rivlip: 1, win: 1, come: 1, riv: 1, ally: 1, rom: 1, r2f: 1, f2r: 1, fav: 1, ds: 1, dx: 1, ret: 1 };
function re38Marca() {
  if (!S || !S.hist || !Array.isArray(Q)) return;
  const tit = (e) => {
    try {
      const x = (S.epi && EPOOL[S.epi[e]]) || EP[e % 7];
      return x && x.t ? x.t : null;
    } catch (er) {
      return null;
    }
  };
  const U = (j) => (j != null && Q[j] ? { n: Q[j].n, u: qKey(Q[j]) } : null);
  Q.forEach((q) => {
    const i = q.id,
      ev = (S.chr || [])
        .filter((e) => (e.a === i || e.b === i) && RE38K[e.k])
        .map((e) => ({ k: e.k, ep: e.ep, eu: e.a === i ? "a" : "b", c: e.c || null, cut: e.k == "elim" && /corte/.test(e.t || "") ? 1 : 0, o: U(e.a === i ? e.b : e.a) }))
        .filter((e) => !e.o || e.o.u !== qKey(q));
    q.re38 = {
      ev: ev.slice(-24),
      wt: (S.hist[i] || []).map((p, e) => (p === "WIN" ? tit(e) : null)).filter(Boolean),
      sai: S.eep && S.eep[i] != null ? S.eep[i] : null,
      n: Q.length,
    };
  });
}
{
  const h0 = hof;
  hof = window.hof = function () {
    try {
      re38Marca();
    } catch (e) {
      console.error("[re38] marca", e);
    }
    return h0.apply(this, arguments);
  };
}

// ---------- 2. a ficha de carreira (só fatos registrados) ----------
const RE38N = ["nenhuma", "uma", "duas", "três", "quatro", "cinco", "seis", "sete", "oito"];
const re38Vit = (n) => (n == 1 ? "uma vitória" : (RE38N[n] || n) + " vitórias");
const re38Venc = (x) => /Venc/.test((x && x.pl) || "");
const re38Fin = (x) => re38Venc(x) || /Finalista/.test((x && x.pl) || "");
const re38Exp = (x) => /Expulsa/.test((x && x.pl) || "");
const re38Pos = (x) => (re38Venc(x) ? 1 : x && x.pos != null && isFinite(+x.pos) && +x.pos > 0 ? +x.pos : null);
// rótulo e preposições da temporada: "na Temporada 2" / "no All Stars 1"
function re38Sn(x) {
  const l = typeof snLbl == "function" ? snLbl(x) : x.as ? "All Stars" : "Temporada",
    m = !!x.as && /^All Stars/.test(l);
  return { l, na: (m ? "no " : "na ") + l, da: (m ? "do " : "da ") + l, a: (m ? "o " : "a ") + l, A: (m ? "O " : "A ") + l, tag: typeof snTag == "function" ? snTag(x) : "" };
}
const re38PosF = (x) => {
  const p = re38Pos(x);
  return p ? "em " + p + "º lugar" : re38Fin(x) ? "na final" : "fora da final";
};
// a entrada da franquia (memória de quando foi ao ar) que corresponde a uma participação
function re38Fr(x, k, n) {
  try {
    const t = f19Fr().t.find((t) => x.sl != null && t.sl === x.sl && !!t.as === !!x.as);
    return (t && t.q.find((r) => r.uid === k || r.n === n)) || null;
  } catch (e) {
    return null;
  }
}
const RE38F = {};
function re38Ficha(i) {
  if (!S || !S.as || !Q[i]) return null;
  if (RE38F[i] && RE38F[i].sn === S.sn) return RE38F[i];
  let G = {};
  try {
    G = hofQ();
  } catch (e) {
    return null;
  }
  const q = Q[i],
    k = qKey(q),
    g = G[k] || Object.values(G).find((g) => g.last && g.last.n === q.n);
  if (!g) return null;
  // só o que já terminou e não é esta temporada
  const E = g.e.filter((x) => !(x.ss === S.sn && !!x.as === !!S.as) && !/disputa/i.test(x.pl || "") && !x.inc);
  if (!E.length) return null;
  const P = E.map((x) => {
    const fr = re38Fr(x, g.k, q.n),
      r = x.re38 || {};
    return { x, sn: re38Sn(x), pos: re38Pos(x), venc: re38Venc(x), fin: re38Fin(x), exp: re38Exp(x), wins: x.wins || 0, wt: r.wt || [], ev: r.ev || [], sai: r.sai, n: r.n || 10, aw: x.aw || [], fr };
  });
  const orig = P.find((p) => !p.x.as) || P[0],
    coroas = P.filter((p) => p.venc),
    fins = P.filter((p) => p.fin && !p.venc),
    asP = P.filter((p) => p.x.as),
    cedo = (p) => !p.fin && !p.exp && ((p.pos && p.pos >= p.n - 1) || (p.sai != null && p.sai <= 1)),
    inj = (p) => !!(p.fr && (p.fr.inj || 0) >= 0.45);
  let perfil, chave;
  if (coroas.length) (perfil = "coroa"), (chave = coroas[0]);
  else if (fins.length) (chave = fins.slice().sort((a, b) => (a.pos || 3) - (b.pos || 3))[0]), (perfil = chave.pos == 2 ? "vice" : "final");
  else if (P.some((p) => p.exp)) (perfil = "expulsa"), (chave = P.find((p) => p.exp));
  else if (P.some(inj)) (perfil = "injusta"), (chave = P.find(inj));
  else if (asP.length) (perfil = "veterana"), (chave = asP[asP.length - 1]);
  else if (cedo(orig)) (perfil = "cedo"), (chave = orig);
  else (perfil = "meio"), (chave = orig);
  const F = {
    sn: S.sn,
    i,
    k: g.k,
    P,
    orig,
    chave,
    perfil,
    coroas: coroas.length,
    wins: P.reduce((a, p) => a + p.wins, 0),
    asP,
    asAnt: asP.length ? asP[asP.length - 1] : null,
    mom: re38Mom(P, q.n),
  };
  return (RE38F[i] = F);
}
// o momento marcante: uma prova vencida pelo nome, uma virada, sobreviver a dublagens, a memória da franquia ou um prêmio
function re38Mom(P, n) {
  for (const p of P) {
    if (p.wt.length) return { t: "Venceu “" + p.wt[0] + "”" + (p.wt.length > 1 ? " e mais " + (p.wt.length - 1) : ""), c: p.wt[0], p };
    const come = p.ev.find((e) => e.k == "come");
    if (come) return { t: "Virou o jogo: do risco à vitória", p };
    const sv = p.ev.filter((e) => e.k == "surv" && e.eu == "a").length;
    if (sv >= 2) return { t: "Sobreviveu a " + sv + " dublagens", p };
    // da memória da franquia, só o que é dela (ela é o sujeito) e não a própria saída
    const fm = ((p.fr && p.fr.mom) || []).find((t) => String(t).startsWith(n) && !/perdeu|apagou|expulsa|desistiu|saiu|corte/.test(t));
    // "Fulana venceu…" vira "Venceu…"; "Fulana e Sicrana…" fica inteiro
    if (fm) return { t: / e /.test(fm.slice(n.length, n.length + 3)) ? fm : fm.slice(n.length).trim().replace(/^./, (c) => c.toUpperCase()), p };
    if (p.aw.length) return { t: "Prêmio: " + p.aw[0], p };
  }
  return null;
}

// ---------- 3. o que liga duas queens (do ponto de vista de a) ----------
// mandou: a mandou b para casa · mandada: b mandou a · coroaA/coroaB: final juntas e uma levou a coroa ·
// final · riv · rom · ali · mesma (mesma temporada). Só vale o que está registrado.
const RE38PESO = { mandou: 9, mandada: 9, coroaA: 8, coroaB: 8, riv: 8, rom: 7, ali: 6, final: 5, mesma: 3 };
function re38Laco(a, b) {
  const A = re38Ficha(a),
    B = re38Ficha(b);
  if (!A || !B) return null;
  const nb = Q[b].n,
    na = Q[a].n,
    out = [],
    add = (k, p) => out.push({ k, p, s: p ? p.sn : null });
  // quem mandou quem para casa (crônica guardada nas duas)
  A.P.forEach((p) =>
    p.ev.forEach((e) => {
      if (!e.o || !(e.o.u === B.k || e.o.n === nb) || e.cut) return;
      if ((e.k == "elim" || e.k == "as") && e.eu == "a") add("mandada", p);
      if ((e.k == "elim" || e.k == "as") && e.eu == "b") add("mandou", p);
      if (e.k == "riv" || e.k == "rivlip" || e.k == "f2r") add("riv", p);
      if (e.k == "ally" || e.k == "r2f") add("ali", p);
      if (e.k == "rom") add("rom", p);
    }),
  );
  // a mesma temporada: final juntas?
  A.P.forEach((p) => {
    const o = B.P.find((y) => y.x.ss === p.x.ss && !!y.x.as === !!p.x.as);
    if (!o) return;
    if (p.fin && o.fin) add(p.venc ? "coroaA" : o.venc ? "coroaB" : "final", p);
    else add("mesma", p);
    // rivais e aliadas pela memória da franquia
    if (p.fr && (p.fr.riv || []).includes(nb)) add("riv", p);
    if (o.fr && (o.fr.riv || []).includes(na)) add("riv", p);
  });
  // memória de relacionamentos entre temporadas
  try {
    const e = relM()[rpk(A.k, B.k)];
    if (e) {
      const p = A.P.find((y) => (e.s || []).includes(y.x.ss)) || A.P.find((y) => B.P.some((z) => z.x.ss === y.x.ss));
      if ((e.rom || 0) >= 70) add("rom", p);
      else if (e.qq == "enemy" || e.riv || (e.r != null && e.r < 200)) add("riv", p);
      else if (e.qq == "ally" || e.ally || (e.r != null && e.r > 800)) add("ali", p);
    }
  } catch (er) {}
  if (!out.length) return null;
  out.sort((x, y) => RE38PESO[y.k] - RE38PESO[x.k]);
  const r = out[0];
  return { k: r.k, p: r.p || A.chave, peso: RE38PESO[r.k] };
}

// ---------- 4. as falas ----------
// {a} {A} {na} {da}: a temporada ("a Temporada 2", "na Temporada 2", "do All Stars 1"…) · {posf}: "em 3º lugar"
// {nas} {posas}: o All Stars anterior · {o}: a outra queen · {c}: a prova vencida
const RE38P = {
  coroa: {
    debochada: ["Eu venci {a}. Quem ficou em segundo? Pois é, ninguém lembra.", "A coroa {da} mora na minha estante. Não sai de lá nem pra tomar sol."],
    caótica: ["Eu ganhei {a} e até hoje não sei direito como. Funcionou, né?", "Venci {a} com um cílio só. O outro ficou no palco, de lembrança."],
    dramática: ["Quando disseram meu nome {na}, eu esqueci de respirar. Até hoje eu sinto aquilo.", "A coroa {da} é linda. E pesa. Ninguém conta que pesa."],
    vaidosa: ["Venci {a}. Era o óbvio, mas foi gostoso ouvir em voz alta.", "A coroa {da} combinou com tudo que eu vesti depois. Que surpresa."],
    misteriosa: ["{A} terminou do jeito que eu já sabia. Comigo de coroa.", "Eu venci {a} quieta. A coroa fez o barulho por mim."],
    festeira: ["Venci {a} e a festa durou um mês. A vizinha reclama até hoje.", "Coroa {na}! Eu dancei com ela até na fila do pão."],
    raiz: ["Ganhei {a} e a minha rua parou pra me ver chegar.", "A coroa {da} tá lá em casa, no armário da louça boa. Minha mãe não deixa ninguém pegar."],
    doce: ["Vencer {a} foi o dia mais feliz da minha vida. E olha que eu choro em casamento.", "Ainda não acredito que {a} foi minha. Eu agradeço todo dia."],
  },
  vice: {
    debochada: ["Fiquei {posf} {na}. A melhor das que não ganharam. Título lindo, só que não.", "Eu senti o cheiro da coroa {da}. Ficou com outra. Comigo isso não acontece duas vezes."],
    caótica: ["Segundo lugar {na}! Ou seja: quase. Eu sou especialista em quase.", "Cheguei na final {da} e tropecei no último degrau. Não literalmente. Quase."],
    dramática: ["Eu fiquei a um passo da coroa {na}. Um passo. Eu ainda conto esse passo à noite.", "Ver outra levar a coroa {da} do meu lado foi a cena mais longa da minha vida."],
    vaidosa: ["Segundo lugar {na}. O júri errou, e foi o único erro que cometeu comigo.", "Saí {da} sem a coroa, mas com a melhor foto da final."],
    misteriosa: ["{A} me deixou na porta da coroa. Portas foram feitas pra abrir.", "Segundo lugar {na}. Alguma coisa ficou me esperando lá."],
    festeira: ["Vice {da}! A festa foi boa, só faltou o bolo. O bolo era a coroa.", "Cheguei na final {da} dançando e saí dançando. Só que sem coroa."],
    raiz: ["Fiquei {posf} {na}. Minha avó disse: na próxima. A próxima é agora.", "Bati na trave {na}. Lá na minha terra, a gente chuta de novo."],
    doce: ["Fiquei {posf} {na} e fiquei feliz pela vencedora. De verdade. Mas eu também queria.", "Chegar na final {da} já foi um sonho. Agora eu quero sonhar um pouquinho mais."],
  },
  final: {
    debochada: ["Cheguei na final {da} e terminei {posf}. Pódio é bonito, mas eu gosto do degrau do meio.", "Final {da}. Elas tiveram sorte de eu ter acordado de bom humor."],
    caótica: ["Eu cheguei na final {da}! Não perguntem como. Eu também não sei.", "Final {da}, {posf}. Foi o melhor caos da minha vida."],
    dramática: ["Terminei {a} {posf}. Tão perto que dava pra ver o brilho da coroa nos olhos da outra.", "Cheguei na final {da} carregando o mundo nas costas. Eu ainda carrego."],
    vaidosa: ["Fui finalista {da}. Isso eu ponho no currículo em letra dourada.", "Terminar {posf} {na} com aqueles looks? Alguém precisa rever as notas."],
    misteriosa: ["Final {da}. Eu sabia que não era a minha hora. Agora o relógio é outro.", "Cheguei longe {na}. Mais longe do que deixei vocês verem."],
    festeira: ["Final {da}! Eu ri, chorei e dancei. Só esqueci de ganhar.", "Terminei {a} {posf} e fiz a melhor festa de despedida da história."],
    raiz: ["Cheguei na final {da} com os pés no chão. Pra quem saiu da minha cidade, já é muita estrada.", "Final {da}, {posf}. Trabalho honesto, do primeiro ao último dia."],
    doce: ["Ser finalista {da} mudou a minha vida. Eu só queria ter levado a coroa pra minha mãe.", "Terminei {a} {posf}. Aprendi que chegar longe também é vitória. Mas eu quero a outra."],
  },
  cedo: {
    debochada: ["Saí cedo {da}. Cedo demais. Eu nem tinha desfeito a mala, e a mala era enorme.", "Me mandaram embora no começo {da}. Pelo jeito, as outras precisavam de uma chance."],
    caótica: ["Eu saí tão cedo {da} que ainda tava procurando o banheiro.", "Fui embora no começo {da}. Pelo menos ninguém teve tempo de errar meu nome."],
    dramática: ["Sair cedo {da} foi como apagar a luz no meio da música. Eu fiquei dançando no escuro.", "Eu chorei por semanas depois {da}. Hoje eu transformo isso em look."],
    vaidosa: ["Saí cedo {da}. O mundo perdeu muita beleza naquela noite.", "Eliminada no começo {da}? Eu prefiro chamar de participação especial."],
    misteriosa: ["Saí cedo {da}. Algumas histórias começam pelo fim.", "{A} foi curta pra mim. Foi um ensaio. Ninguém percebeu."],
    festeira: ["Saí cedo {da}, mas a minha festa de despedida foi a melhor da temporada.", "Fui embora cedo {da}. Pelo menos peguei a janela no ônibus."],
    raiz: ["Eu saí cedo {da}, mas não saí de cabeça baixa. Voltei pra casa e trabalhei dobrado.", "Lá em casa ninguém acreditou que eu saí tão cedo {da}. Nem eu."],
    doce: ["Sair cedo {da} doeu muito. Mas eu aprendi a costurar o coração de novo.", "Eu mal tive tempo de mostrar quem eu era {na}."],
  },
  meio: {
    debochada: ["Terminei {a} {posf}. Nem cedo, nem na final: o lugar perfeito pra ninguém reparar. Repararam.", "Fiquei {posf} {na}. E ninguém me esqueceu. Eu me certifiquei."],
    caótica: ["Terminei {a} {posf}. Nem eu entendi a minha temporada, e eu tava lá.", "Fiquei {posf} {na}. Foi uma montanha-russa sem cinto."],
    dramática: ["Fiquei {posf} {na}. Sempre senti que faltou um capítulo.", "Saí {da} {posf} com a sensação de ter deixado uma música pela metade."],
    vaidosa: ["Fiquei {posf} {na}. Um lugar que não combina comigo.", "Terminei {a} {posf}. A câmera me amou mais que o júri."],
    misteriosa: ["Fiquei {posf} {na}. Eu mostrei o que quis mostrar. Não tudo.", "{A} me guardou {posf}. Eu guardei o resto pra hoje."],
    festeira: ["Terminei {a} {posf} e curti cada semana. Até as ruins. Principalmente as ruins.", "Fiquei {posf} {na}. Deu tempo de fazer amiga, inimiga e uma coreografia."],
    raiz: ["Fiquei {posf} {na}. Trabalho honesto, semana a semana.", "Terminei {a} {posf}. Lá em casa disseram que eu merecia mais. Lá em casa sempre têm razão."],
    doce: ["Fiquei {posf} {na} e saí com o coração cheio. Só faltou mostrar tudo que eu sei.", "Terminei {a} {posf}. Eu era muito tímida. Hoje sou só um pouquinho."],
  },
  injusta: {
    debochada: ["Minha saída {da} ainda dá discussão. Eu não discuto. Deixo o público falar por mim.", "Até hoje me perguntam da minha eliminação {na}. Eu respondo: perguntem pro júri."],
    caótica: ["Me eliminaram {na} e a internet quase caiu. Eu não fiz nada. Juro. Quase nada.", "Tem gente revoltada até hoje com a minha saída {da}. Eu amo essas pessoas."],
    dramática: ["Eu não devia ter saído {da}. Eu sei, o público sabe. Só faltava alguém dizer em voz alta.", "Minha eliminação {na} foi injusta. Pronto, falei. Demorou, mas falei."],
    vaidosa: ["Minha saída {da} foi um erro. Um erro lindo de assistir, mas um erro.", "O público nunca aceitou a minha eliminação {na}. Eles têm bom gosto."],
    misteriosa: ["Minha saída {da} ficou sem resposta. Eu vim buscar a resposta.", "Dizem que eu fui embora cedo demais {na}. Eu nunca fui embora de verdade."],
    festeira: ["Até hoje me mandam mensagem revoltada com a minha saída {da}. Eu respondo com figurinha.", "Minha eliminação {na} virou assunto. Pelo menos virei assunto!"],
    raiz: ["Eu sei que não merecia sair {da} daquele jeito. Mas reclamar não costura vestido.", "Tem gente na minha cidade que até hoje não aceita a minha saída {da}."],
    doce: ["Muita gente achou injusta a minha saída {da}. Eu tentei não ficar com raiva. Tentei.", "Ver tanta gente me defendendo depois {da} me deu força pra voltar."],
  },
  expulsa: {
    debochada: ["Eu saí {da} pela porta dos fundos. Hoje eu entro pela da frente. E de salto.", "Sim, eu fui expulsa {da}. Próxima pergunta."],
    caótica: ["Fui expulsa {da}. Eu sei, eu sei. A produção ainda tem minha foto na parede.", "Expulsa {da} e de volta! Ninguém tá mais surpresa que eu."],
    dramática: ["Ser expulsa {da} foi o pior dia da minha vida. Eu vim fechar essa ferida.", "Eu errei {na}. Errei feio. Só peço uma chance de mostrar que mudei."],
    vaidosa: ["Fui expulsa {da}. Mas convenhamos: saí linda.", "Minha saída {da} não foi elegante. Esta volta vai ser."],
    misteriosa: ["O que aconteceu {na} fica {na}. O que acontece aqui é outra história.", "Fui expulsa {da}. Toda lenda tem um capítulo proibido."],
    festeira: ["Fui expulsa {da}. A festa passou do ponto. Dessa vez eu trouxe juízo. Pouco, mas trouxe."],
    raiz: ["Fui expulsa {da} e voltei pra casa pra pensar. Pensei muito. Voltei melhor."],
    doce: ["Eu tenho vergonha de como saí {da}. Quero que lembrem de mim por outra coisa."],
  },
  veterana: {
    debochada: ["Já fiz All Stars: fiquei {posas} {nas}. Agora eu sei onde a produção esconde as tesouras.", "Segunda vez em All Stars. Da primeira, fiquei {posas}. Dessa vez eu vim sem educação."],
    caótica: ["Já passei por um All Stars e fiquei {posas}. Dessa vez eu trouxe um plano. Perdi o plano no ônibus."],
    dramática: ["Terminei {posas} {nas}. Eu voltei porque essa história ainda não acabou."],
    vaidosa: ["Fiquei {posas} {nas}. Agora eu volto com mais experiência e menos paciência."],
    misteriosa: ["Eu já andei por aqui, {nas}. As paredes lembram de mim."],
    festeira: ["Fiquei {posas} {nas} e saí com saudade. Voltei pra matar a saudade."],
    raiz: ["Já fiz All Stars e terminei {posas}. Agora eu acho a passarela de olho fechado."],
    doce: ["Fiquei {posas} {nas}. Aprendi tanto lá que precisava voltar pra usar."],
  },
};
// o motivo da volta: nem todas voltam pela coroa
const RE38M = {
  legado: {
    debochada: ["Eu não preciso provar nada. Mas duas coroas fazem um par lindo.", "Vim lembrar a todo mundo quem é a dona da casa."],
    caótica: ["Uma coroa é ótimo. Duas é bagunça. E eu amo bagunça."],
    dramática: ["Uma coroa muda a sua vida. A segunda escreve o seu nome na história."],
    vaidosa: ["A coroa tá sozinha na estante. Ela merece companhia.", "Eu já sou campeã. Só vim confirmar."],
    misteriosa: ["Coroa não se repete por acaso. E eu não faço nada por acaso."],
    festeira: ["Já tenho coroa, então eu vim pela festa. Se sobrar outra, eu levo de lembrança."],
    raiz: ["Campeã não descansa. Eu vim trabalhar como se fosse a primeira vez."],
    doce: ["Eu não preciso de outra coroa. Mas seria tão bonito, né?"],
  },
  nada: {
    debochada: ["Não vim provar nada. As outras é que vão ter que provar alguma coisa pra mim."],
    caótica: ["Pressão zero! Ou seja: perigo máximo."],
    dramática: ["Eu já ganhei. Agora eu quero ser lembrada pelo que vem depois."],
    vaidosa: ["Eu não compito com elas. Elas competem comigo."],
    misteriosa: ["Eu não tenho mais nada a perder. Isso me deixa perigosa."],
    festeira: ["Vim sem medo nenhum. Quem já ganhou dança mais solta."],
    raiz: ["Não preciso provar nada, mas eu não sei fazer as coisas pela metade."],
    doce: ["Vim pra aproveitar. E pra ajudar quem tá chegando agora."],
  },
  coroa: {
    debochada: ["Dessa vez a coroa vem comigo. Já separei o espaço na estante.", "Eu vim buscar o que é meu. Simples assim."],
    caótica: ["Dessa vez eu ganho. Eu acho. Tenho quase certeza. Eu ganho!"],
    dramática: ["Eu vim terminar o que comecei. Dessa vez, a última cena é minha."],
    vaidosa: ["Faltou uma coisa no meu look da final: a coroa. Vim buscar o acessório."],
    misteriosa: ["Eu vi a coroa de perto. Agora ela vai me ver de perto."],
    festeira: ["Dessa vez eu ganho e faço a festa no palco mesmo."],
    raiz: ["Bati na porta da coroa. Dessa vez eu entro."],
    doce: ["Eu quero muito essa coroa. Pela primeira vez, eu digo isso sem pedir desculpa."],
  },
  redencao: {
    debochada: ["Vim mostrar o que vocês perderam quando me mandaram embora."],
    caótica: ["Segunda chance! Prometo errar só coisa nova."],
    dramática: ["Eu vim reescrever a minha história. Dessa vez, com final."],
    vaidosa: ["Vim corrigir um erro histórico: tirarem a minha beleza do ar."],
    misteriosa: ["Eu voltei pra terminar uma frase que deixaram pela metade."],
    festeira: ["Vim provar que eu sei ficar até o fim da festa."],
    raiz: ["Eu vim mostrar que mereço ficar. Na raça."],
    doce: ["Eu só quero uma chance de mostrar quem eu sou de verdade."],
  },
  evolucao: {
    debochada: ["Aquela queen não existe mais. A nova é pior. Pra vocês."],
    caótica: ["Eu evoluí! Agora eu erro com estilo."],
    dramática: ["Eu mudei. Sofri, aprendi, costurei. Vocês vão ver."],
    vaidosa: ["Eu estava bonita. Agora estou impecável. Tem diferença."],
    misteriosa: ["Vocês conheceram a lagarta. Agora vão conhecer o resto."],
    festeira: ["Eu treinei tanto que agora eu danço até dormindo."],
    raiz: ["Trabalhei todo dia desde aquela temporada. Hoje eu chego pronta."],
    doce: ["Eu cresci muito. Quero que vejam a queen que eu virei."],
  },
  diversao: {
    debochada: ["Vim me divertir. E a diversão é ver a cara delas."],
    caótica: ["Eu vim pela bagunça. Se a coroa vier junto, eu aceito."],
    dramática: ["Dessa vez eu prometi pra mim mesma: vou aproveitar cada segundo."],
    vaidosa: ["Vim aproveitar. Ser vista também é diversão."],
    misteriosa: ["Vim brincar. Vocês só não sabem de quê."],
    festeira: ["Eu vim pela festa! O resto é detalhe."],
    raiz: ["Vim aproveitar. Da primeira vez eu tava nervosa demais."],
    doce: ["Vim pra me divertir e fazer amigas. A coroa é a cereja."],
  },
  diferente: {
    debochada: ["Da outra vez eu fui boazinha. Erro meu."],
    caótica: ["Da última vez eu confiei em todo mundo. Agora eu confio em quase todo mundo."],
    dramática: ["Eu sei onde errei no último All Stars. Não vou errar no mesmo lugar."],
    vaidosa: ["Da outra vez eu economizei no look. Nunca mais."],
    misteriosa: ["Dessa vez eu não mostro tudo na primeira semana."],
    festeira: ["Da última vez eu comemorei antes da hora. Agora eu espero a final."],
    raiz: ["Dessa vez eu vim com estratégia. Minha avó ajudou a montar."],
    doce: ["Dessa vez eu vou acreditar mais em mim."],
  },
  acerto: {
    debochada: ["E tem gente nesta sala que me deve uma conversa. Né, {o}?"],
    caótica: ["E a {o} tá aqui! Isso vai ser divertido. Pra mim."],
    dramática: ["E a {o}… nós temos assuntos pendentes. Eu não esqueço."],
    vaidosa: ["E a {o} tá aqui. Ótimo. Eu adoro uma comparação."],
    misteriosa: ["A {o} e eu temos uma história. E toda história pede um final."],
    festeira: ["Com a {o} aqui, vai ter barraco. Eu trouxe a pipoca."],
    raiz: ["Com a {o} eu tenho uma conversa guardada. Olho no olho."],
    doce: ["Eu espero que a {o} e eu possamos recomeçar. Espero."],
  },
};
// tom das conversas e reações: afiada, emotiva, engraçada, pé no chão / enigmática
const RE38TOM = { debochada: "af", vaidosa: "af", dramática: "em", doce: "em", caótica: "ri", festeira: "ri", raiz: "ch", misteriosa: "ch" };
// conversa na sala: a (já estava) fala com b (acabou de chegar) e b responde
const RE38PAR = {
  mandou: {
    a: { af: ["Olha só quem resolveu aparecer de novo."], em: ["{o}! Sem mágoa {da}, né?"], ri: ["{o}! Eu juro que aquilo {da} foi sem querer."], ch: ["{o}. Eu sabia que você ia voltar."] },
    b: { af: ["Dessa vez, espero que você não me mande pra casa."], em: ["Mágoa nenhuma. Só memória boa. E uma lista."], ri: ["Sem querer? Você nem piscou!"], ch: ["Voltei. E dessa vez quem sai não sou eu."] },
  },
  mandada: {
    a: { af: ["Ora, ora. Quem me mandou pra casa {na}."], em: ["{o}… eu ainda lembro daquela noite {da}."], ri: ["Gente, escondam a porta de saída! Chegou a {o}."], ch: ["{o}. A gente tem uma conta {da} pra fechar."] },
    b: { af: ["Era competição, amor. Ainda é."], em: ["Eu também lembro. Não foi fácil pra mim."], ri: ["Calma! Hoje eu só vim dar oi."], ch: ["Então vamos fechar. No palco."] },
  },
  coroaA: {
    a: { af: ["{o}! Minha finalista favorita {da}."], em: ["{o}! Que saudade da nossa final {da}."], ri: ["{o}! Trouxe o lenço da final {da}? Eu trouxe."], ch: ["{o}. Da última vez que a gente se viu, eu estava de coroa."] },
    b: { af: ["Aproveita a lembrança. Ela vai mudar."], em: ["Saudade da final. Da parte da coroa, nem tanto."], ri: ["Trouxe. Dessa vez é pra você chorar."], ch: ["Dessa vez quem sai de coroa sou eu."] },
  },
  coroaB: {
    a: { af: ["Lá vem a dona da coroa {da}. Que honra."], em: ["{o}… você levou a coroa {da} e eu aplaudi do seu lado."], ri: ["Gente, a {o} chegou! Alguém esconde a coroa!"], ch: ["{o}. A coroa {da} ainda me deve uma."] },
    b: { af: ["A honra é sua mesmo."], em: ["E você estava do meu lado. Eu nunca esqueci."], ri: ["Tarde demais: tá na minha mala."], ch: ["Então vem cobrar."] },
  },
  final: {
    a: { af: ["{o}. A final {da} de novo, só que agora sem sorte pra ninguém."], em: ["{o}! Minha companheira de final {da}!"], ri: ["Olha a outra finalista {da}! Revanche da revanche!"], ch: ["{o}. A gente já se viu numa final. Vamos ver de novo."] },
    b: { af: ["Sorte? Eu chamo de talento."], em: ["Dessa vez a coroa fica com uma de nós."], ri: ["Revanche aceita! Não sei de quê, mas aceita!"], ch: ["Dessa vez a coroa não escapa."] },
  },
  riv: {
    a: { af: ["Ah, não. {o} também? Alguém abre a janela."], em: ["{o}. Eu tentei esquecer {a}. Juro que tentei."], ri: ["{o}! Minha inimiga preferida!"], ch: ["{o}. Eu sabia que o destino ia aprontar."] },
    b: { af: ["Também. E dessa vez com plateia."], em: ["Pois eu não esqueci nada."], ri: ["Preferida? Achei que eu era a única!"], ch: ["O destino, não. A produção."] },
  },
  ali: {
    a: { af: ["{o}! Finalmente alguém que presta."], em: ["{o}! Minha dupla {da}!"], ri: ["{o}! A aliança voltou, minha gente!"], ch: ["{o}. A aliança {da} ainda vale?"] },
    b: { af: ["Presta e trouxe fofoca."], em: ["Sempre! Eu senti tanta falta."], ri: ["Voltou e trouxe lanche!"], ch: ["Vale. Até a final."] },
  },
  rom: {
    a: { af: ["{o}… continua linda. Irritante."], em: ["{o}. Você tá igualzinha {na}."], ri: ["{o}! Meu coração caiu no chão. Alguém pega?"], ch: ["{o}. Eu pensei em você."] },
    b: { af: ["Você também. Ainda irritante."], em: ["Você lembra, né? Eu também."], ri: ["Peguei. Devolvo depois."], ch: ["Eu sei. Eu senti."] },
  },
  mesma: {
    a: { af: ["{o}! A turma {da} reunida. As melhores, claro."], em: ["{o}! Que bom ver um rosto {da}!"], ri: ["{o}! Turma {da} na área!"], ch: ["{o}. A gente dividiu espelho {na}."] },
    b: { af: ["As melhores e você."], em: ["Parece que foi ontem!"], ri: ["Faltou o resto, que já foi pra casa."], ch: ["E você ainda não me devolveu o pó."] },
  },
};
// reação no confessionário de quem já estava, sobre quem chegou ({o})
const RE38R = {
  mandada: { af: ["Foi ela. Foi a {o} que me mandou pra casa {na}. Eu sorri. Mas eu lembro."], em: ["Ver a {o} entrar mexeu comigo. Foi ela que me tirou {da}."], ri: ["A {o} me mandou pra casa {na}. Hoje eu só mando um beijo. Por enquanto."], ch: ["A {o} me tirou {da}. O jogo dá voltas."] },
  mandou: { af: ["Eu mandei a {o} pra casa {na}. Espero que ela tenha superado. Eu superei rapidinho."], em: ["Eu tirei a {o} {da}. Não foi pessoal. Espero que ela saiba."], ri: ["Fui eu que mandei a {o} embora {na}. Vou dormir de olho aberto."], ch: ["A {o} saiu {da} por minha causa. Ela não esqueceu. Eu vi no olhar."] },
  coroaB: { af: ["A {o} levou a coroa {da} na minha frente. Eu aplaudi. Com os dentes."], em: ["A {o} me venceu na final {da}. Eu ainda sonho com aquela noite."], ri: ["Chegou a mulher que levou a minha coroa {da}! Brincadeira. Não é brincadeira."], ch: ["A {o} levou a coroa que eu queria {da}. Hoje é outro dia."] },
  coroaA: { af: ["Eu venci a {o} na final {da}. Ela vai querer revanche. Coitada."], em: ["A {o} e eu fizemos a final {da}. Ela merecia muito também."], ri: ["A {o}! Minha finalista preferida!"], ch: ["Eu já venci a {o} uma vez. Ela sabe disso. Eu também."] },
  riv: { af: ["Eu sabia que a {o} ia aparecer. O universo tem um senso de humor horrível."], em: ["A {o}… nós nunca fizemos as pazes de verdade."], ri: ["A {o}! Minha rival chegou! Agora sim é um All Stars!"], ch: ["A {o} e eu temos assunto. Muito assunto."] },
  ali: { af: ["A {o} chegou. Pelo menos uma pessoa aqui tem bom gosto."], em: ["Ver a {o} entrar foi um alívio. Ela é a minha pessoa aqui."], ri: ["A {o}! Minha parceira de crime voltou!"], ch: ["A {o} e eu já jogamos juntas. Sei que posso contar com ela."] },
  rom: { af: ["A {o}… Não. Foco. Eu vim competir."], em: ["Meu coração deu um pulo quando a {o} entrou."], ri: ["A {o} chegou e eu esqueci o meu nome."], ch: ["A {o}. Algumas coisas não acabam."] },
  final: { af: ["A {o} chegou na final {da}. Isso me preocupa. Um pouquinho. Muito."], em: ["A {o} foi finalista {da}. Ela sabe ir até o fim."], ri: ["Finalista {da}? Ah, ótimo. Era tudo que eu precisava."], ch: ["A {o} já sentiu o gosto da final. Agora ela quer o prato principal."] },
  mesma: { af: ["A {o} esteve comigo {na}. Ela conhece os meus segredos. E eu, os dela."], em: ["A {o} e eu dividimos a sala {na}. É bom ter um rosto conhecido."], ri: ["A {o}! Colega {da}! Agora eu tenho com quem fofocar."], ch: ["A {o} me viu {na}. Ela sabe do que eu sou capaz."] },
  // sem história entre as duas: o que a recém-chegada representa
  campea: { af: ["Uma campeã. Ótimo. Agora eu sei quem derrubar primeiro."], em: ["Quando a {o} entrou, eu gelei. Ela venceu {a}."], ri: ["Uma campeã! Alguém me dá um calmante. Ou um salgado."], ch: ["A {o} já tem coroa. Coroa pesa. Vamos ver se ela ainda anda rápido."] },
  campeas: { af: ["Mais uma campeã. Pelo menos agora a conversa é de igual pra igual."], em: ["Duas campeãs na mesma sala. Vai ser lindo. E perigoso."], ri: ["Campeã com campeã! Vai ter briga até pela tomada do espelho."], ch: ["Uma coroa olha pra outra. Ninguém pisca."] },
  finalista: { af: ["A {o} chegou na final {da}. Isso me preocupa. Um pouquinho. Muito."], em: ["A {o} foi finalista {da}. Ela sabe ir até o fim."], ri: ["Finalista {da}? Ah, ótimo. Era tudo que eu precisava."], ch: ["A {o} já sentiu o gosto da final. Agora quer o prato principal."] },
  cedo: { af: ["A {o} saiu cedo {da}. Ou seja: tem muita coisa guardada. Que medo."], em: ["A {o} mal teve chance {na}. Eu torço por ela. Até certo ponto."], ri: ["A {o} voltou! Da outra vez ela foi embora tão rápido que eu achei que era miragem."], ch: ["Quem sai cedo volta com fome. Vou ficar de olho na {o}."] },
  veterana: { af: ["A {o} já fez All Stars. Conhece todos os truques. Inclusive os sujos."], em: ["A {o} já passou por isso. Ela sabe o que vem."], ri: ["A {o} de novo num All Stars? Ela já tem cadeira cativa!"], ch: ["A {o} conhece esta sala. Isso é uma vantagem."] },
  expulsa: { af: ["Lembro como a {o} saiu {da}. Vou guardar as minhas joias."], em: ["A {o} saiu {da} de um jeito difícil. Espero que ela esteja melhor."], ri: ["A {o} voltou! A produção deve ter perdido uma aposta."], ch: ["Todo mundo aqui tem passado. O da {o} é o mais barulhento."] },
};
// a narração da retrospectiva (fato, sem inventar)
const RE38NAR = {
  coroa: (F) => (F.coroas > 1 ? `Dona de ${RE38N[F.coroas] || F.coroas} coroas. Volta para aumentar a coleção.` : `Campeã ${F.chave.sn.da}. Volta para defender o legado.`),
  vice: (F) => `Ficou a um passo da coroa ${F.chave.sn.na}.`,
  final: (F) => `Chegou à final ${F.chave.sn.da}. Ainda falta a coroa.`,
  expulsa: (F) => `Saiu expulsa ${F.chave.sn.da}. Volta com uma segunda chance.`,
  injusta: (F) => `A saída dela ${F.chave.sn.na} ainda dá discussão.`,
  veterana: (F) => `Já esteve ${F.chave.sn.na}. Conhece o caminho.`,
  cedo: (F) => `Saiu cedo ${F.chave.sn.da}. Volta para mostrar o que ninguém viu.`,
  meio: (F) => `Terminou ${F.chave.sn.a} ${re38PosF(F.chave.x)}. Volta para ir além.`,
};

// ---------- sorteio sem repetir: dentro da abertura e entre temporadas (por queen) ----------
const re38Mem = () => {
  try {
    return JSON.parse(localStorage.getItem("dsb_re38")) || {};
  } catch (e) {
    return {};
  }
};
let RE38U = new Set();
function re38Pega(L, i) {
  if (!L || !L.length) return null;
  const M = re38Mem(),
    k = Q[i] ? qKey(Q[i]) : "?",
    ja = M[k] || [],
    livres = L.filter((s) => !RE38U.has(s) && !ja.includes(hsh(s))),
    s = P(livres.length ? livres : L.filter((s) => !RE38U.has(s)).length ? L.filter((s) => !RE38U.has(s)) : L);
  RE38U.add(s);
  try {
    M[k] = ja.filter((h) => h !== hsh(s)).concat(hsh(s)).slice(-40);
    localStorage.setItem("dsb_re38", JSON.stringify(M));
  } catch (e) {}
  return s;
}
const re38Fill = (s, v) => String(s || "").replace(/\{(\w+)\}/g, (_, k) => (v[k] != null ? v[k] : ""));
const re38Vars = (p, o) => {
  const sn = p ? p.sn : { l: "", na: "", da: "", a: "", A: "" };
  return { a: sn.a, A: sn.A, na: sn.na, da: sn.da, posf: p ? re38PosF(p.x) : "", o: o != null ? ch32N(o) : "", c: p && p.wt[0] ? p.wt[0] : "" };
};
const re38Tom = (i) => RE38TOM[ch32T(i)] || "em";

// ---------- 5. o confessionário de chegada ----------
function re38Fala(i, dentro) {
  const F = re38Ficha(i),
    tp = ch32T(i);
  if (!F) return null;
  const v = re38Vars(F.chave);
  if (F.asAnt) (v.nas = F.asAnt.sn.na), (v.posas = re38PosF(F.asAnt.x));
  if (F.perfil == "veterana" && !v.posas) return null;
  const passado = re38Fill(re38Pega((RE38P[F.perfil] || {})[tp], i), v);
  // o motivo: depende do perfil, do temperamento e de quem já está na sala
  const rival = (dentro || []).map((o) => [o, re38Laco(i, o)]).filter(([, l]) => l && /^(riv|mandada|coroaB)$/.test(l.k)).sort((x, y) => y[1].peso - x[1].peso)[0];
  let ops = { coroa: ["legado", "nada"], vice: ["coroa"], final: ["coroa", "evolucao"], expulsa: ["redencao"], injusta: ["redencao"], veterana: ["diferente"], cedo: ["evolucao", "redencao"], meio: ["evolucao", "coroa"] }[F.perfil].slice();
  if (F.asAnt && F.perfil != "veterana" && F.perfil != "coroa") ops.push("diferente");
  if (/festeira|caótica/.test(tp) || (F.perfil == "meio" && Math.random() < 0.4)) ops.push("diversao");
  if (rival && /debochada|vaidosa|dramática|raiz|misteriosa|caótica/.test(tp) && Math.random() < 0.65) ops = ["acerto"];
  // variedade: o mesmo motivo no máximo duas vezes por abertura
  const usados = RE38U.mot || (RE38U.mot = {}),
    livres = ops.filter((m) => (usados[m] || 0) < 2),
    mot = P(livres.length ? livres : ops);
  usados[mot] = (usados[mot] || 0) + 1;
  const motivo = re38Fill(re38Pega((RE38M[mot] || {})[tp] || RE38M[mot].doce, i), { o: rival ? ch32N(rival[0]) : "" });
  const sub = F.perfil == "coroa" ? (F.coroas > 1 ? F.coroas + " coroas" : "Campeã " + F.chave.sn.da) : F.chave.sn.l + " · " + (F.chave.exp ? "expulsa" : re38Pos(F.chave.x) ? re38Pos(F.chave.x) + "º lugar" : re38Fin(F.chave.x) ? "finalista" : "eliminada");
  // o confessionário não vira discurso: passado longo fica só com a primeira frase
  const curto = passado.length + motivo.length > 110 && /^[^.!?]+[.!?]\s/.test(passado) ? passado.match(/^[^.!?]+[.!?]/)[0] : passado;
  return { k: "re38", t: curto + " " + motivo, sub, mot };
}

// ---------- 6. a retrospectiva ("o vídeo de volta") ----------
function re38Cartoes(F) {
  const C = [],
    o = F.orig,
    lin = (p) => (p.venc ? "Vencedora" : p.exp ? "Expulsa" : p.pos ? p.pos + "º lugar" : p.fin ? "Finalista" : "Eliminada") + " · " + (p.wins ? re38Vit(p.wins) + " em provas" : "nenhuma prova vencida");
  C.push([o.sn.l.toUpperCase(), lin(o)]);
  // a participação que define o perfil, se não for a de origem (a coroa ou a final de outra temporada)
  const cs = F.P.filter((p) => p.venc && p !== o);
  if (cs.length > 1) C.push(["COROAS", cs.map((p) => p.sn.l).join(" · ")]);
  else if (F.chave !== o && F.chave) C.push([F.chave.sn.l.toUpperCase(), lin(F.chave)]);
  else if (F.asAnt && F.asAnt !== o) C.push([F.asAnt.sn.l.toUpperCase(), lin(F.asAnt)]);
  if (F.mom && C.length < 3) C.push(["MOMENTO", F.mom.t]);
  // uma antiga rival que também está no elenco
  if (C.length < 3) {
    const r = S.qs.filter((x) => x !== F.i).map((x) => [x, re38Laco(F.i, x)]).filter(([, l]) => l && /^(riv|mandada|mandou|coroaA|coroaB)$/.test(l.k))[0];
    if (r) {
      const tx = { riv: "Rival de ", mandada: "Saiu por causa de ", mandou: "Mandou para casa ", coroaA: "Venceu na final ", coroaB: "Perdeu a coroa para " }[r[1].k];
      C.push(["HISTÓRIA", tx + Q[r[0]].n + (r[1].p ? " (" + r[1].p.sn.tag + ")" : "")]);
    }
  }
  if (C.length < 3 && F.P.length > 1 && F.coroas == 0) C.push(["TRAJETÓRIA", F.P.length + " temporadas · " + re38Vit(F.wins)]);
  return C.slice(0, 3);
}
function re38Retro(i) {
  const F = re38Ficha(i);
  if (!F) return null;
  const C = re38Cartoes(F),
    nar = RE38NAR[F.perfil](F),
    t1 = 0.45, // os cartões começam
    dc = 0.5, // um depois do outro
    tn = t1 + C.length * dc + 0.1, // a narração
    d = tn + cCl(nar.length / cPace().rcps, 1.2, 2),
    h = (Q[i].h | 0) % 360;
  return {
    d,
    draw(X, t, L, s0) {
      const ps = Math.max(3, Math.floor(L.b / 78)),
        W = Math.ceil(L.W / ps),
        H = Math.ceil(L.b / ps),
        T = tela33("re38", W, H),
        p = T.p;
      if (cAt(s0, "re38", t, 0)) (CINE.fl = Math.max(CINE.fl, 0.55)), cSfx("swoosh");
      // fundo listrado na cor dela, andando devagar (o "vídeo de arquivo")
      p(`hsl(${h},45%,9%)`, 0, 0, W, H);
      const off = Math.floor(t * (cMot() ? 14 : 0));
      X.imageSmoothingEnabled = false;
      for (let y = 0; y < H; y++) for (let x0 = -24 - ((y + off) % 24); x0 < W; x0 += 24) p(`hsl(${h},45%,13%)`, x0, y, 11, 1);
      // filme: faixas pretas com furos, em cima e embaixo
      const fx = Math.floor(t * (cMot() ? 30 : 0)) % 10;
      p("#07020c", 0, 0, W, 7);
      p("#07020c", 0, H - 7, W, 7);
      for (let x = -fx; x < W; x += 10) p("#3a2a40", x + 2, 2, 4, 3), p("#3a2a40", x + 2, H - 5, 4, 3);
      // o retrato numa moldura dourada, com coroa se for campeã
      const cx = L.land ? Math.round(W * 0.28) : Math.round(W / 2),
        cy = L.land ? Math.round(H / 2) + 2 : Math.round(H * 0.3),
        e = cOut(t / 0.3),
        my = cy - 31 + (F.coroas ? 3 : 0) + Math.round((1 - e) * 8);
      [40, 34, 28].forEach((r, k) => ((T.X.globalAlpha = 0.07 + k * 0.03), T.b(`hsl(${h},90%,70%)`, cx, cy, r)));
      T.X.globalAlpha = e;
      moldura33(p, cx - 31, my, 62, 62, `hsl(${h},50%,22%)`);
      T.X.drawImage(ret33(i, 0), cx - 28, my + 4);
      if (F.coroas) coroa33(p, cx - 7, my - 4, 1, Math.floor(t * 3) % 2);
      // brilhos
      T.X.globalAlpha = 1;
      for (let k = 0; k < 6; k++) {
        const a = (t * 1.7 + k * 0.37) % 1,
          sx = (hsh(Q[i].n + k) % (W - 10)) + 5,
          sy = 9 + ((hsh(k + Q[i].n) >> 3) % (H - 18));
        if (a < 0.3) p("#fff6d0", sx, sy - 1, 1, 3), p("#fff6d0", sx - 1, sy, 3, 1);
      }
      // linhas de vídeo
      T.X.globalAlpha = 0.08;
      for (let y = 8; y < H - 8; y += 2) p("#000", 0, y, W, 1);
      T.X.globalAlpha = 1;
      X.drawImage(T.c, 0, 0, W * ps, H * ps);
      C.forEach((_, k) => cAt(s0, "rc" + k, t, t1 + k * dc) && cSfx("tick"));
    },
    ui(X, t, L) {
      const x0 = L.land ? L.W * 0.52 : 34,
        w = L.land ? L.W * 0.42 : L.W - 68,
        y0 = L.land ? L.b * 0.17 : L.b * 0.58,
        k0 = cOut(t / 0.35);
      X.save();
      X.globalAlpha = k0;
      cTxt(X, "◀◀  ALL STARS · O RETORNO", x0, y0, "#ffd24a", L.fs(24));
      // o nome, grande
      let fs = L.fs(L.land ? 62 : 50);
      X.font = fs + "px VT323, monospace";
      while (fs > 24 && X.measureText(cNm(i)).width > w) X.font = (fs -= 2) + "px VT323, monospace";
      cTxt(X, cNm(i), x0 + (1 - k0) * 40, y0 + fs * 1.02, "#ffffff", fs);
      X.fillStyle = cCol(i, 62);
      X.fillRect(x0, y0 + fs * 1.2, w * k0, 4);
      X.restore();
      // cartões, um de cada vez, entrando pela direita
      let y = y0 + fs * 1.2 + L.fs(26);
      const ft = L.fs(21),
        fv = L.fs(28);
      C.forEach(([tt, vv], k) => {
        const e = cOut((t - t1 - k * dc) / 0.3);
        X.font = fv + "px VT323, monospace";
        const ls = cWrap(X, vv, w - 30),
          hh = ft + ls.length * fv * 0.95 + 16;
        if (e > 0) {
          X.save();
          X.globalAlpha = e;
          X.translate((1 - e) * 60, 0);
          X.fillStyle = "#0b0214d8";
          X.fillRect(x0, y, w, hh);
          X.fillStyle = cCol(i, 60);
          X.fillRect(x0, y, 4, hh);
          cTxt(X, tt, x0 + 16, y + ft + 2, cCol(i, 72), ft);
          ls.forEach((l, n) => cTxt(X, l, x0 + 16, y + ft + 6 + fv * 0.82 + n * fv * 0.95, "#ffffff", fv));
          X.restore();
        }
        y += hh + 10;
      });
      // a narração
      if (t >= tn) {
        const fn = L.fs(27),
          a = cCl((t - tn) / 0.3);
        X.save();
        X.globalAlpha = a;
        X.font = fn + "px VT323, monospace";
        cWrap(X, nar, w).forEach((l, n) => cTxt(X, l, x0, y + fn * 0.9 + n * fn, "#ffe08a", fn));
        X.restore();
      }
    },
  };
}

// ---------- 7. cenas extras: reação no confessionário e conversa na sala ----------
function shReage38(r, i, txt, lado) {
  const set = CF33[cf33De(r)],
    tQ = 0.3,
    tf = txt.length / cPace().cps,
    d = tQ + tf + ch32Ler(txt) * 0.75;
  return {
    lab: cNm(r) + " sobre " + ch32N(i),
    auto: 1,
    _h: 1,
    d,
    jump: tQ + tf,
    cam: (t, L) => ({ z: 1, x: L.W / 2, y: L.b / 2 }),
    draw(X, t, L, s0) {
      if (cAt(s0, "conf", t, 0)) cSfx("open");
      ent33Conf(X, t, L, r, set, lado, t > tQ && t < tQ + tf);
      // de quem ela fala: o retrato da outra no canto, como inserção da edição
      const ps = Math.max(3, Math.floor(L.b / 78)),
        z = Math.max(2, Math.round(ps * 0.42)),
        x = L.land ? (lado ? L.W - 56 * z - 7 * ps : 7 * ps) : L.W - 56 * z - 7 * ps,
        y = 8 * ps,
        e = cOut((t - 0.15) / 0.3);
      if (e <= 0) return;
      X.save();
      X.globalAlpha = e;
      X.fillStyle = "#14031f";
      X.fillRect(x - 2 * z, y - 2 * z, 60 * z, 60 * z);
      X.fillStyle = cCol(i, 55);
      X.fillRect(x - z, y - z, 58 * z, 58 * z);
      X.fillStyle = `hsl(${(Q[i].h | 0) % 360},45%,12%)`;
      X.fillRect(x, y, 56 * z, 56 * z);
      X.imageSmoothingEnabled = false;
      X.drawImage(ret33(i, 0), x, y, 56 * z, 56 * z);
      X.restore();
    },
    ui(X, t, L) {
      const w = L.land ? L.W * 0.44 : L.W - 60,
        x = L.land ? (lado ? L.W * 0.52 : 40) : 30,
        y = L.b * (L.land ? 0.62 : 0.66);
      cBand(X, L, t, 0.05, cNm(r), "sobre " + cNm(i), cCol(r, 55), x, y, w);
      cQuote(X, L, t, tQ, txt, x - 20, y + L.fs(L.land ? 54 : 44) + L.fs(24) + 30, w + 20, null, cCol(r));
    },
  };
}
// a (já estava) vai até b (acabou de chegar): fala, b responde. As outras assistem no fundo.
function shPar38(a, b, l1, l2, antes) {
  const st = CINE_ST.desfile,
    tL = 0.45,
    t2 = tL + ch32Ler(l1) + 0.15,
    t3 = t2 + ch32Ler(l2) + 0.2,
    pos = (t, L) => {
      const c = cEntPos(st, 99, L, b).c,
        s = c.sF,
        e = cOut(t / 0.45),
        bF = t >= t2 && t < t3,
        aF = t >= tL && t < t2,
        B = { x: c.stopX, foot: c.floor, s, dir: bF ? 0 : 2, fr: bF ? cPose(b) : 20 + (Math.floor(t * 1.6) % 2) },
        A = { x: cLerp(L.W + 20 * s, L.W * (L.land ? 0.59 : 0.8), e), foot: c.floor, s, dir: aF && e >= 1 ? 0 : 1, fr: e < 1 ? 10 + (Math.floor(t * 12) % 8) : aF ? cPose(a) : 20 + (Math.floor(t * 1.4) % 2) };
      return { A, B, c };
    };
  return {
    lab: ch32N(a) + " e " + ch32N(b),
    auto: 1,
    _h: 1,
    d: t3 + 0.3,
    bg: (X, t, L) => cBgWerk(X, t, L, 0.6),
    draw(X, t, L, s0) {
      const { A, B } = pos(t, L);
      ch32Fundo(X, L, t, antes.filter((x) => x !== a && x !== b), 1, t2 + 0.1);
      cSpr(X, b, B.dir, B.fr, B.x, B.foot, B.s, 1, 0, 1);
      cSpr(X, a, A.dir, A.fr, A.x, A.foot, A.s, 1, 0, 1);
      if (cAt(s0, "chega", t, 0)) cSfx("swoosh");
      if (cAt(s0, "r", t, t2)) cSfx("open");
    },
    ui(X, t, L) {
      const { A, B, c } = pos(t, L),
        alto = c.floor - 62 * c.sF;
      ch32Balao(X, L, t, tL, t2, l1, A.x, alto, cCol(a));
      ch32Balao(X, L, t, t2, t3 + 0.3, l2, B.x, alto, cCol(b));
      if (Math.abs(A.x - B.x) > 34 * c.sF) {
        ch32Nome(X, L, t, 0.3, a, A.x, c.floor + 4);
        ch32Nome(X, L, t, 0, b, B.x, c.floor + 4);
      }
    },
  };
}
// o que acontece depois que i chega: uma conversa (história forte) ou uma reação (história ou fama)
function re38Depois(i, dentro, cont) {
  if (!dentro.length) return null;
  const F = re38Ficha(i);
  if (!F) return null;
  const cands = dentro
    .filter((r) => r !== S.me || S.spec)
    .map((r) => {
      const l = re38Laco(r, i),
        Fr = re38Ficha(r);
      let k = l ? l.k : null,
        peso = l ? l.peso : 0,
        p = l ? l.p : null;
      if (!k) {
        // sem história entre as duas: o que ela representa
        if (F.coroas) (k = Fr && Fr.coroas ? "campeas" : "campea"), (peso = 5), (p = F.chave);
        else if (F.perfil == "expulsa") (k = "expulsa"), (peso = 4), (p = F.chave);
        else if (F.perfil == "vice" || F.perfil == "final") (k = "finalista"), (peso = 3), (p = F.chave);
        else if (F.perfil == "veterana") (k = "veterana"), (peso = 3), (p = F.chave);
        else if (F.perfil == "cedo") (k = "cedo"), (peso = 3), (p = F.chave);
      }
      return { r, k, peso: peso + (cont.ult === r ? -3 : 0) + Math.random() * 0.9, p, laco: !!l };
    })
    .filter((x) => x.k)
    .sort((x, y) => y.peso - x.peso);
  const c = cands[0];
  if (!c) return null;
  // conversa: história forte entre as duas, no máximo duas por abertura
  if (c.laco && c.peso >= 5.5 && cont.par < 2 && RE38PAR[c.k]) {
    const v = re38Vars(c.p, i),
      l1 = re38Fill(re38Pega(RE38PAR[c.k].a[re38Tom(c.r)], c.r), v),
      l2 = re38Fill(re38Pega(RE38PAR[c.k].b[re38Tom(i)], i), re38Vars(c.p, c.r));
    cont.par++;
    cont.ult = c.r;
    return shPar38(c.r, i, l1, l2, dentro);
  }
  // reação: no máximo três por abertura; histórias contam mais que fama
  if (cont.re >= 3 || (c.peso < 4.5 && Math.random() < 0.5)) return null;
  const L = (RE38R[c.k] || {})[re38Tom(c.r)];
  if (!L) return null;
  cont.re++;
  cont.ult = c.r;
  return shReage38(c.r, i, re38Fill(re38Pega(L, c.r), re38Vars(c.p, i)), cont.re % 2);
}

// ---------- 8. a abertura do All Stars ----------
{
  const op0 = cineOpen;
  cineOpen = function () {
    try {
      if (S && S.as && S.qs && cineCan(3) && S.qs.some((i) => re38Ficha(i))) return re38Abre();
    } catch (e) {
      console.error("[re38] abertura", e);
    }
    return op0.apply(this, arguments);
  };
}
function re38Abre() {
  RE38U = new Set();
  ch32Cores();
  const me = Q[S.me] && !S.spec && S.qs.includes(S.me) ? S.me : null,
    npc = S.qs.filter((i) => i !== me).sort(() => Math.random() - 0.5),
    ord = me != null ? npc.concat(me) : npc,
    sty = cEntAssign(ord, me),
    base = ch33Falas(ord), // quem não tem histórico fala do talento, como numa temporada regular
    cls = [0, null, 2, null, 1, null],
    cont = { par: 0, re: 0, ult: null },
    shots = [];
  ord.forEach((i, k) => {
    const dentro = ord.slice(0, k),
      rt = re38Retro(i),
      fala = (rt && re38Fala(i, dentro)) || base[i];
    shots.push(shEntra33(i, sty[i], fala, rt ? null : i === me ? 2 : cls[k % 6], k % 2, rt || undefined));
    if (i !== me && rt) {
      const x = re38Depois(i, dentro, cont);
      x && shots.push(x);
    }
  });
  // a jogadora chega por último: quem tem história com ela puxa a conversa
  if (me != null && npc.length) {
    const lac = npc.map((x) => [x, re38Laco(x, me)]).filter(([, l]) => l && RE38PAR[l.k]).sort((x, y) => y[1].peso - x[1].peso)[0],
      quim = (a, b) => Math.abs(typeof psComp == "function" ? psComp(a, b) : 0) + Math.random(),
      a = lac ? lac[0] : npc.map((x) => [x, quim(me, x)]).sort((x, y) => y[1] - x[1])[0][0],
      cv = ch32Conversa(a, me, {});
    if (lac) cv.l1 = re38Fill(re38Pega(RE38PAR[lac[1].k].a[re38Tom(a)], a), re38Vars(lac[1].p, me));
    shots.push(shEncontro33(me, a, cv, npc));
  }
  const g = shGroup(ord, "O elenco");
  g.d = 2.8;
  g._h = g.auto = 1;
  shots.push(g);
  cinePlay(shots, "Abertura do All Stars");
}

// ---------- 9. o histórico da queen mostra as provas vencidas e quem a mandou para casa ----------
{
  const qh0 = qHistV;
  qHistV = function (k, back) {
    const r = qh0.apply(this, arguments);
    try {
      const g = hofQ()[k];
      if (!g) return r;
      const cs = [...A.querySelectorAll(".hst")],
        es = g.e.slice().reverse();
      es.forEach((x, n) => {
        const d = x.re38,
          c = cs[n];
        if (!d || !c) return;
        const out = (d.ev || []).find((e) => (e.k == "elim" || e.k == "as") && e.eu == "a" && e.o && !e.cut),
          bits = [];
        if ((d.wt || []).length) bits.push("🏆 Venceu " + d.wt.map((t) => "“" + h38Esc(t) + "”").join(", "));
        if (out) bits.push((out.k == "as" ? "💄 Saiu pelo batom de " : "💡 Saiu no lip sync contra ") + h38Esc(out.o.n));
        if (bits.length) c.insertAdjacentHTML("beforeend", `<p class=sm style="margin-top:6px">${bits.join(" · ")}</p>`);
      });
    } catch (e) {}
    return r;
  };
}
const h38Esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
