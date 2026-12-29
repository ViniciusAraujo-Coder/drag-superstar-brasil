// ================= CONFESSA 41 · confessionário orgânico e enredos da temporada =================
//   Vale para todas as temporadas (clássica, All Stars, Edição Diamante).
//   CONFESSIONÁRIO
//   · Mais assuntos, puxados do que aconteceu: a crítica dos jurados, a dublagem, a melhor amiga, a favorita,
//     a sua fase na temporada, de onde você veio e o capítulo do seu enredo. Até 6 por episódio.
//   · Dois tons novos: 🧠 Estratégica e 🎯 Sincera (narrative.js). Cada assunto mostra só os tons que
//     fazem sentido (ninguém faz shade da própria família).
//   · As falas usam fatos da semana ({prova}, {ep}, {cid}, {med}…) e não se repetem na temporada.
//   · Depois da fala, a PRODUÇÃO PUXA MAIS: uma pergunta de acompanhamento com 3 respostas. Responder é
//     opcional; cada resposta vira uma segunda fala e muda fama, moral, amizade ou o seu enredo.
//   ENREDOS (S.enr)
//   · Histórias com capítulos que nascem do que acontece: 🔥 A volta por cima, 👑 Favorita sob pressão,
//     🌱 A azarã, ⚔️ Rivalidade e 🤝 Amizade. Cada uma começa, tem um clímax e um desfecho, com efeito
//     real (fama, moral, amizade) e aparece no confessionário, na Werk Room, no "Anteriormente" e no
//     painel Desempenho, que diz o que pode acontecer no próximo capítulo.

// ---------- 1. falas com fatos e sem repetição ----------
const CF41_N = ["nenhuma", "uma", "duas", "três", "quatro", "cinco", "seis", "sete"];
function cf41Tok(t, x) {
  const me = S.me,
    b = typeof bio == "function" ? bio(me) || {} : {},
    h = (S.hist && S.hist[me]) || [],
    n = (k) => h.filter((p) => p == k).length,
    pv = (typeof ce == "function" && ce() && ce().t) || "essa prova";
  return String(t)
    .replace(/{n}/g, x != null && Q[x] ? nm1(x) : "ela")
    .replace(/{prova}/g, pv)
    .replace(/{ep}/g, String((S.ep || 0) + 1))
    .replace(/{cid}/g, b.cid || "minha cidade")
    .replace(/{med}/g, b.med || "de decepcionar quem acreditou em mim")
    .replace(/{son}/g, b.son || "chegar até aqui")
    .replace(/{hist}/g, b.hist1 || "comecei do nada")
    .replace(/{seg}/g, b.seg1 || "quase não vim")
    .replace(/{vb}/g, CF41_N[n("BOTTOM")] || String(n("BOTTOM")))
    .replace(/{vw}/g, CF41_N[n("WIN")] || String(n("WIN")));
}
// escolhe uma fala ainda não usada nesta temporada
function cf41Pick(L, x) {
  const U = (S.cfU = S.cfU || []),
    ok = L.filter((l) => !U.includes(l)),
    l = P(ok.length ? ok : L);
  U.push(l);
  if (U.length > 120) U.shift();
  return cf41Tok(l, x);
}

// ---------- 2. bancos dos assuntos novos (por tom) ----------
// tons: hum humilde · sha shade · pia piada · emo emoção · est estratégica · sin sincera
const CF41B = {
  jurA: {
    hum: ["Ouvir elogio dos jurados em {prova}… eu guardo isso pra vida.", "Os jurados gostaram, mas eu sei onde ainda posso crescer."],
    sha: ["Os jurados viram o óbvio: eu estava em outro nível em {prova}.", "Elogio de jurado? Eu já esperava. As outras é que se assustaram."],
    pia: ["A jurada disse que eu brilhei. Eu disse: é o glitter, querida, comprei a granel.", "Fui elogiada e quase chorei. Quase. O cílio é caro."],
    emo: ["Quando falaram bem de mim, eu pensei em quem disse que eu nunca ia chegar aqui.", "Eu segurei o choro na frente dos jurados. Aqui eu não seguro."],
    est: ["Elogio é ótimo, mas agora todo mundo vai mirar em mim. Preciso pensar dois passos à frente.", "Ficar no top em {prova} me deu algo melhor que elogio: me deu informação."],
    sin: ["Fiquei feliz, mas sendo honesta: eu podia ter ido melhor no fim.", "Os jurados acertaram. Foi o meu melhor trabalho até agora."],
  },
  jurB: {
    hum: ["A crítica doeu, mas eles estão certos. Eu não entreguei em {prova}.", "Eu ouvi tudo o que os jurados disseram. Semana que vem é outra queen."],
    sha: ["Crítica? Tudo bem. Mas tinha gente pior do que eu naquele palco, e todo mundo viu.", "Os jurados queriam um nome no bottom. Calhou de ser o meu. Calhou."],
    pia: ["A jurada disse que meu look parecia um sofá. Pelo menos um sofá confortável.", "Fui criticada e fiquei sorrindo. Sorriso de quem vai chorar no camarim."],
    emo: ["Já é a {vb} vez que eu fico lá embaixo. Tem hora que eu me pergunto se pertenço a esse lugar.", "Eu tenho medo {med}. E hoje esse medo subiu no palco comigo."],
    est: ["Ficar embaixo me tirou do radar das outras. Às vezes é bom ser subestimada.", "Eu errei em {prova}, mas agora sei exatamente o que os jurados querem."],
    sin: ["Fui mal e não vou inventar desculpa. Eu me preparei pouco.", "A crítica foi dura e foi justa. Ponto."],
  },
  dub: {
    hum: ["Dublar contra a {n} foi uma honra. Ela não facilitou nem um segundo.", "Respeito total pela {n}. Aquele palco foi das duas."],
    sha: ["Eu dublei pela minha vida. A {n} dublou pelo cachê.", "A {n} fez o que pôde. Eu fiz o que eu sei."],
    pia: ["Na dublagem eu dei tudo: perna, alma e um pedaço da peruca que ficou no chão.", "Eu e a {n} dublando… alguém aí viu meu brinco? Ele foi parar na plateia."],
    emo: ["Quando a música começou, eu só pensei em quem tá assistindo em {cid}.", "Olhar nos olhos da {n} e saber que uma de nós ia embora… isso não sai de mim."],
    est: ["Eu estudei a {n} a temporada inteira. Na dublagem, eu sabia onde ela ia errar.", "Sobreviver a um lip sync muda o jeito como as outras te olham. Agora elas sabem que eu luto."],
    sin: ["Não vou mentir: achei que era o meu fim.", "A {n} dublou bem. Eu só quis mais."],
  },
  ami: {
    hum: ["A {n} é a minha casa aqui dentro.", "Se eu tô de pé hoje, metade é mérito da {n}."],
    pia: ["Eu e a {n} somos tipo arroz e feijão. Eu sou o feijão: mais tempero.", "A {n} é minha melhor amiga aqui. Ela não sabe ainda, mas é."],
    emo: ["Ter a {n} do meu lado é o que me faz voltar pra sala todo dia.", "Se um dia uma de nós for embora, a outra vai carregar as duas."],
    est: ["Amizade aqui é ouro. E a {n} é a amizade mais valiosa que eu tenho.", "Eu e a {n} cuidamos uma da outra. Isso também é jogo."],
    sin: ["Eu amo a {n}, mas se for eu ou ela na final… eu quero ser eu.", "A {n} é incrível. E é por isso que eu tenho medo dela."],
  },
  fav: {
    hum: ["A {n} tá voando. Eu aprendo vendo ela trabalhar.", "Já são várias vitórias da {n}. Ela merece cada uma."],
    sha: ["A {n} é a favorita? Favorita de quem, gente?", "A {n} venceu bastante. A sorte também ajuda."],
    pia: ["A {n} ganha tanto que já deve ter um quarto só para as faixas.", "Eu queria ser a {n}. Só um dia. Para devolver depois, claro."],
    emo: ["Ver a {n} vencendo me dá vontade de chorar e de lutar ao mesmo tempo.", "Eu sei o quanto a {n} lutou para estar aqui. Isso me inspira."],
    est: ["Todo mundo de olho na {n} é ótimo pra mim. Ninguém tá olhando para cá.", "A {n} precisa cair uma vez só. E eu quero estar perto quando acontecer."],
    sin: ["A {n} é a melhor da temporada até agora. Dói admitir, mas é.", "Se a final fosse hoje, a {n} levava. Ainda bem que não é hoje."],
  },
  faseW: {
    hum: ["{vw} vitórias e eu ainda acordo achando que é sonho.", "Eu tô vencendo, mas cada semana começa do zero."],
    sha: ["{vw} vitórias. Alguém mais aqui quer tentar?", "Eu não vim participar. Eu vim colecionar."],
    pia: ["Com {vw} vitórias eu já penso em alugar um depósito para as faixas.", "Minha mãe ligou: “de novo, filha?” De novo, mãe."],
    emo: ["Cada vitória eu dedico pra quem me disse que drag não era profissão.", "Eu nunca ganhei nada na vida. Aqui eu já ganhei {vw} vezes."],
    est: ["Quem vence muito vira alvo. Eu sei disso e já tô me preparando.", "Agora todas querem me ver cair. Ótimo: vou dar motivo para elas se cansarem."],
    sin: ["Tô vencendo, mas tem prova que eu sei que não fui a melhor.", "Estar no topo dá medo. Mais do que eu imaginava."],
  },
  faseB: {
    hum: ["{vb} vezes no bottom. Mas eu continuo aqui, e isso diz alguma coisa.", "Cair ensina. Eu já aprendi bastante."],
    sha: ["Me mandaram pro bottom {vb} vezes e eu continuo aqui. Quem é a sobrevivente?", "Bottom não me assusta. Me assusta quem nunca dublou."],
    pia: ["Eu já conheço o palco do lip sync melhor que meu quarto.", "{vb} dublagens. Já dá para pedir música no fã-clube."],
    emo: ["Às vezes eu acho que não vou aguentar mais uma semana lá embaixo.", "Tenho medo {med}. E cada bottom me lembra disso."],
    est: ["Quem passa pelo bottom e volta fica mais perigosa. Elas vão descobrir.", "Eu sobrevivi a {vb} dublagens. Ninguém aqui quer me enfrentar no lip sync."],
    sin: ["Eu ainda não mostrei o que sei. E o tempo tá acabando.", "Tô no bottom porque errei. Agora é acertar ou ir para casa."],
  },
  faseZ: {
    hum: ["Ainda não brilhei, mas eu sei que a minha hora vai chegar.", "Fico salva toda semana. Não é ruim, mas eu quero mais."],
    sha: ["Ninguém me vê chegando. Ótimo.", "As outras gastam o brilho cedo. Eu guardo o meu."],
    pia: ["Sou a queen do meio. Nem top, nem bottom. Sou o recheio.", "Ninguém fala de mim na edição. Vou começar a falar sozinha."],
    emo: ["Às vezes eu me sinto invisível aqui dentro.", "Eu {hist}. Não cheguei até aqui para ficar no meio."],
    est: ["Ficar no meio me deu tempo de estudar todas elas.", "Ser subestimada é a minha melhor arma."],
    sin: ["Tô salva, mas sem brilho. Preciso de um momento.", "Até agora eu não fiz nada de memorável. Isso precisa mudar."],
  },
  raiz: {
    hum: ["Eu sou de {cid}. Lá ninguém imaginava que eu ia chegar tão longe.", "Eu {hist}. Cada passo aqui é por aquela menina."],
    pia: ["Em {cid}, a única peruca que eu tinha era da minha avó.", "Eu {hist}. E ainda achei tempo para aprender a andar de salto."],
    emo: ["Eu {hist}. Pensar nisso aqui, nesse palco, me desmonta.", "Tenho um segredo: eu {seg}. E olha onde eu tô."],
    sin: ["Meu sonho é {son}. Eu nunca disse isso em voz alta.", "Eu tenho medo {med}. Pronto, falei."],
  },
};
// enredos no confessionário: o capítulo atual tem fala própria
const CF41E = {
  volta1: { hum: ["Fui parar no bottom. Agora é levantar e mostrar que eu não vim de passagem."], emo: ["Quase fui embora. Eu sinto que essa temporada mudou para mim hoje."], est: ["O bottom me deu uma segunda chance. Eu não desperdiço chance."], sin: ["Eu caí. Ninguém mais aqui sabe como é dublar pela vida. Eu sei."], sha: ["Me mandaram para casa? Quase. Agora elas vão ter que me aguentar."] },
  volta2: { hum: ["Do bottom à vitória. Eu não tenho palavras."], emo: ["Semana passada eu achei que ia embora. Hoje eu venci. Isso é a minha história."], sha: ["Lembram de mim no bottom? Pois é. Agora decorem a vencedora."], pia: ["Do bottom ao topo em uma semana. Montanha-russa tem menos curva."], sin: ["Eu precisava dessa vitória. Precisava provar para mim."] },
  pressao1: { hum: ["Ser a favorita pesa. Eu só quero continuar fazendo o meu trabalho."], est: ["Todo mundo quer derrubar a favorita. Eu sei, e eu tô atenta."], sha: ["Pressão? Pressão é para quem não sabe o que tá fazendo."], emo: ["Todo mundo espera muito de mim agora. Tem dia que dá medo."], sin: ["Eu gosto de ser favorita. E odeio a pressão."] },
  pressao2: { hum: ["A favorita tropeçou. Faz parte, eu vou levantar."], emo: ["Eu caí e senti todo mundo olhando. A queda dói mais lá de cima."], sha: ["Um tropeço e já querem me enterrar? Calma, queridas."], est: ["Tropeçar agora tirou um pouco do alvo das minhas costas."], sin: ["Eu relaxei. E paguei por isso."] },
  azara1: { hum: ["Ninguém aposta em mim. Tudo bem, eu aposto."], emo: ["Eu sou a queen que ninguém lembra. Ainda."], est: ["Ser azarã é o melhor lugar: ninguém mira em quem não aparece."], sha: ["Me subestimem. Por favor. Continuem."], sin: ["Eu ainda não aconteci nessa temporada. Eu sei."] },
  azara2: { hum: ["Finalmente eu brilhei. Demorou, mas chegou."], emo: ["Quando chamaram o meu nome no top, eu chorei. Eu esperei tanto por isso."], sha: ["E aí, quem é a azarã agora?"], pia: ["Eu cheguei no top! Alguém me belisca. Devagar, o contour é novo."], sin: ["Agora a temporada começa de verdade para mim."] },
  riv1: { sha: ["Eu e a {n}? Não é rivalidade. É ela tentando me alcançar."], est: ["A {n} quer briga. Eu quero a coroa. Uma coisa atrapalha a outra."], sin: ["A {n} e eu não nos damos. Não vou fingir na TV."], hum: ["A {n} e eu batemos de frente, mas eu respeito o talento dela."], pia: ["Eu e a {n} só concordamos numa coisa: uma não suporta a outra."] },
  riv2: { sha: ["Agora é pessoal. A {n} escolheu a pessoa errada."], emo: ["Essa história com a {n} tá me consumindo."], est: ["A {n} vai cair. Eu só preciso esperar a semana certa."], sin: ["Eu e a {n} chegamos num ponto sem volta."], hum: ["Eu queria que essa briga com a {n} acabasse. De verdade."] },
  amiz1: { hum: ["A {n} virou família aqui dentro."], emo: ["Eu e a {n}… aconteceu. Virou irmandade."], pia: ["Eu e a {n} já temos até piada interna. A produção não entende nenhuma."], est: ["Juntas, a {n} e eu somos mais fortes do que separadas."], sin: ["A {n} é a única aqui que eu confio de verdade."] },
  amiz2: { emo: ["Ver a {n} em perigo foi pior do que eu estar em perigo."], hum: ["A {n} quase foi embora. Eu não ia conseguir sem ela."], est: ["Eu e a {n} precisamos chegar juntas na reta final."], sin: ["Uma hora eu e a {n} vamos ter que competir de verdade. E eu tenho medo desse dia."], pia: ["A {n} quase saiu e eu já tava ensaiando o discurso de despedida. Ruim, inclusive."] },
};
// cada assunto mostra só os tons que fazem sentido
const CF41T = { raiz: ["hum", "pia", "emo", "sin"], ami: ["hum", "pia", "emo", "est", "sin"] };

// ---------- 3. enredos ----------
const ENR = {
  volta: { ic: "🔥", n: "A volta por cima", c: ["Do bottom ao recomeço", "A redenção"], nx: "Se você vencer uma prova, a redenção vira o grande momento da temporada (+8 fama, +10 moral)." },
  pressao: { ic: "👑", n: "Favorita sob pressão", c: ["Todo mundo de olho", "A favorita tropeçou"], nx: "Um tropeço pesa (−5 moral). Uma terceira vitória vira coroa anunciada (+6 fama)." },
  azara: { ic: "🌱", n: "A azarã", c: ["Ninguém aposta nela", "A virada"], nx: "A primeira vez no top vira a virada da temporada (+8 fama, +6 moral)." },
  riv: { ic: "⚔️", n: "Rivalidade com {n}", c: ["Faíscas", "Agora é pessoal"], nx: "Se ela sair, você vence a rivalidade (+5 fama). Falar dela com humildade, emoção ou sinceridade abre uma trégua." },
  amiz: { ic: "🤝", n: "Amizade com {n}", c: ["Irmãs de camarim", "Juntas no sufoco"], nx: "Se ela sair, a despedida rende moral perdida e fama ganha. Se chegarem juntas à final, a amizade vira história da temporada." },
};
const enrS = () => (S.enr = S.enr || { L: [], b: [], ep: -1 });
const enrTit = (e) => (ENR[e.k].n || "").replace("{n}", e.x != null && Q[e.x] ? nm1(e.x) : "ela");
const enrAt = (k) => enrS().L.find((e) => e.k == k && !e.fim);
const enrFoi = (k, x) => enrS().L.some((e) => e.k == k && (x == null || e.x === x));
function enrBeat(e, txt, ic) {
  const E = enrS(),
    b = { ep: S.ep, ic: ic || ENR[e.k].ic, t: txt, k: e.k, x: e.x };
  E.b.push(b);
  try {
    if (typeof SYK != "undefined" && !SYK["enr_" + e.k]) SYK["enr_" + e.k] = [ENR[e.k].ic, 3];
    // na crônica ("Anteriormente") a frase vai na terceira pessoa
    const eu = nm1(S.me),
      t3 = txt.replace(/^começou o enredo (.*)$/, `começou o enredo $1 de ${eu}`).replace(/(^|[^\p{L}])[vV]ocê(?!\p{L})/gu, "$1" + eu);
    typeof syChr == "function" && syChr("enr_" + e.k, { a: S.me, b: e.x, t: t3.charAt(0).toUpperCase() + t3.slice(1) });
  } catch (er) {}
  return b;
}
function enrNovo(k, x) {
  const e = { k, x: x == null ? null : x, c: 0, ep: S.ep };
  enrS().L.push(e);
  enrBeat(e, `começou o enredo “${enrTit(e)}”`);
  return e;
}
function enrFim(e, txt, fx) {
  e.fim = txt;
  e.epf = S.ep;
  const cl = (v) => Math.max(0, Math.min(100, v));
  if (fx) {
    if (fx.fame) S.fame[S.me] = cl(S.fame[S.me] + fx.fame);
    if (fx.mo) S.mo = cl(S.mo + fx.mo);
    if (fx.rel && e.x != null) S.rel[e.x] = Math.max(0, Math.min(1000, S.rel[e.x] + fx.rel));
  }
  enrBeat(e, txt, "📺");
  typeof toast == "function" && toast(`${ENR[e.k].ic} <b>${enrTit(e)}</b>: ${txt}`, "📺");
}
// roda uma vez por episódio, antes do confessionário (o resultado da semana já existe)
function enrTick() {
  const E = enrS();
  if (E.ep === S.ep || S.spec || !S.qs.includes(S.me)) return;
  E.ep = S.ep;
  const me = S.me,
    h = S.hist[me] || [],
    cur = h[S.ep],
    vit = (p) => p == "WIN" || p == "TOP2",
    nw = h.filter(vit).length,
    cl = (v) => Math.max(0, Math.min(100, v)),
    vivas = (i) => i != null && S.qs.includes(i);
  // 🔥 volta por cima
  let e = enrAt("volta");
  if (e && vit(cur) && e.ep < S.ep) enrFim(e, "do bottom à vitória: a redenção da temporada", { fame: 8, mo: 10 });
  else if (!e && !enrFoi("volta") && cur == "BOTTOM") enrNovo("volta");
  // 👑 favorita sob pressão
  e = enrAt("pressao");
  if (e) {
    if (["LOW", "BOTTOM"].includes(cur) && e.c < 1) {
      e.c = 1;
      S.mo = cl(S.mo - 5);
      enrBeat(e, "a favorita tropeçou e a sala inteira viu");
    } else if (vit(cur) && nw >= 3 && e.ep < S.ep) enrFim(e, "três vitórias: a coroa anunciada", { fame: 6 });
  } else if (!enrFoi("pressao") && nw >= 2) enrNovo("pressao");
  // 🌱 azarã
  e = enrAt("azara");
  if (e && (vit(cur) || cur == "HIGH")) enrFim(e, "a azarã chegou ao top: a virada", { fame: 8, mo: 6 });
  else if (!e && !enrFoi("azara") && S.ep >= 2 && !h.some((p) => vit(p) || p == "HIGH")) enrNovo("azara");
  // ⚔️ rivalidade
  e = enrAt("riv");
  if (e) {
    if (!vivas(e.x)) enrFim(e, `a ${nm1(e.x)} saiu: você venceu a rivalidade`, { fame: 5 });
    else if (e.c < 1 && ((S.ls || []).includes(e.x) && (S.ls || []).includes(me) || ((S.cfS || {})[e.x] || 0) >= 2)) {
      e.c = 1;
      enrBeat(e, `a rivalidade com a ${nm1(e.x)} virou pessoal`);
    }
  } else {
    const r = vivas(S.riv) ? S.riv : S.qs.find((i) => i !== me && ((S.cfS || {})[i] || 0) >= 1 && S.rel[i] <= 300);
    if (r != null && !enrFoi("riv", r)) enrNovo("riv", r);
  }
  // 🤝 amizade
  e = enrAt("amiz");
  if (e) {
    if (!vivas(e.x)) enrFim(e, `a ${nm1(e.x)} foi embora: a despedida`, { fame: 3, mo: -4 });
    else if (e.c < 1 && (["LOW", "BOTTOM"].includes(S.hist[e.x] && S.hist[e.x][S.ep]) || ["LOW", "BOTTOM"].includes(cur))) {
      e.c = 1;
      enrBeat(e, `você e a ${nm1(e.x)} passaram juntas pelo sufoco`);
    }
  } else {
    const a = S.qs.filter((i) => i !== me && (S.rel[i] >= 750 || (((S.cfA || {})[i] || 0) >= 2 && S.rel[i] >= 550))).sort((x, y) => S.rel[y] - S.rel[x])[0];
    if (a != null && !enrFoi("amiz", a) && !(enrAt("riv") && enrAt("riv").x === a)) enrNovo("amiz", a);
  }
}
// na final, a amizade que chegou inteira vira história
function enrFinal() {
  const e = enrAt("amiz");
  if (e && S.qs.includes(e.x)) enrFim(e, `você e a ${nm1(e.x)} chegaram juntas à final`, { fame: 4, mo: 6 });
}

// ---------- 4. assuntos do confessionário ----------
{
  const cs0 = confSubj;
  confSubj = window.confSubj = function () {
    const L = cs0.apply(this, arguments);
    try {
      const me = S.me,
        cur = (S.hist[me] || [])[S.ep],
        no = [],
        tem = (x) => L.concat(no).some((s) => s.x === x && s.bk),
        h = S.hist[me] || [];
      // o capítulo do enredo vem primeiro: é a história que a edição está contando
      const ativos = enrS().L.filter((e) => !e.fim || e.epf === S.ep);
      ativos.slice(-2).forEach((e) => {
        const cap = e.fim ? 2 : e.c + 1,
          bk = e.k + Math.min(2, cap);
        if (!CF41E[bk]) return;
        no.push({ k: e.x != null ? "r" : "eu", x: e.x, bk, t: `${enrTit(e)} · ${e.fim ? "o desfecho" : ENR[e.k].c[e.c]}`, ic: ENR[e.k].ic, tons: Object.keys(CF41E[bk]) });
      });
      // a crítica dos jurados (pelo resultado real da semana)
      if (["WIN", "HIGH", "TOP2"].includes(cur)) no.push({ k: "eu", x: null, bk: "jurA", t: "Sobre os elogios dos jurados", ic: "⭐" });
      else if (["LOW", "BOTTOM"].includes(cur)) no.push({ k: "eu", x: null, bk: "jurB", t: "Sobre a crítica dos jurados", ic: "📝" });
      // a dublagem (você dublou e ficou)
      if (cur == "BOTTOM" && !S.as) {
        const op = (S.ls || []).find((i) => i !== me && Q[i]);
        if (op != null && !tem(op)) no.push({ k: S.qs.includes(op) ? "r" : "g", x: op, bk: "dub", t: S.qs.includes(op) ? "Sobre a dublagem de hoje" : `Sobre mandar a ${nm1(op)} para casa`, ic: "💋" });
      }
      // a melhor amiga
      const am = S.qs.filter((i) => i !== me && S.rel[i] >= 650 && !tem(i)).sort((a, b) => S.rel[b] - S.rel[a])[0];
      if (am != null) no.push({ k: "r", x: am, bk: "ami", t: "Sobre a minha melhor amiga aqui", ic: "💞", tons: CF41T.ami });
      // a favorita (quem mais venceu, se não for você)
      const fv = S.qs.filter((i) => i !== me && !tem(i) && i !== am).map((i) => [i, (S.hist[i] || []).filter((p) => p == "WIN" || p == "TOP2").length]).sort((a, b) => b[1] - a[1])[0];
      if (fv && fv[1] >= 2) no.push({ k: "r", x: fv[0], bk: "fav", t: "Sobre a favorita da temporada", ic: "🏆" });
      // a sua fase
      const nw = h.filter((p) => p == "WIN" || p == "TOP2").length,
        nb = h.filter((p) => p == "BOTTOM").length;
      if (nw >= 2) no.push({ k: "eu", x: null, bk: "faseW", t: "Sobre a minha fase vencedora", ic: "🔥" });
      else if (nb >= 2) no.push({ k: "eu", x: null, bk: "faseB", t: "Sobre sobreviver ao bottom", ic: "🩹" });
      else if (S.ep >= 2 && !h.some((p) => ["WIN", "TOP2", "HIGH"].includes(p))) no.push({ k: "eu", x: null, bk: "faseZ", t: "Sobre ainda não ter brilhado", ic: "🌫️" });
      // de onde você veio (uma vez por temporada, a partir do episódio 2)
      if (S.ep >= 1 && !S.cfRaiz) no.push({ k: "eu", x: null, bk: "raiz", t: "Sobre de onde eu vim", ic: "🏠", tons: CF41T.raiz, raiz: 1 });
      // junta: o enredo e o que aconteceu de mais forte primeiro, até 6 assuntos sem repetir queen nem tema
      const out = [],
        vis = new Set();
      no.concat(L).forEach((s) => {
        const key = s.bk ? s.bk.replace(/\d$/, "") : s.k + (s.x != null ? ":" + s.x : "");
        if (out.length >= 6 || vis.has(key) || (s.x != null && out.some((o) => o.x === s.x && o.bk === s.bk))) return;
        vis.add(key);
        out.push(s);
      });
      if (!out.some((s) => s.k == "eu" && !s.bk)) out[out.length >= 6 ? 5 : out.length] = L.find((s) => s.k == "eu" && !s.bk) || out[5];
      return out.filter(Boolean);
    } catch (e) {
      console.error("[cf41] assuntos", e);
      return L;
    }
  };
}
// os bancos novos entram no mecanismo dos bancos por assunto (CF17); as falas resolvem os fatos e não repetem
Object.assign(CF17, CF41B, CF41E);
{
  const ct0 = confTone;
  confTone = window.confTone = function (tn) {
    const s = CF && CF.subj && CF.subj[CF.s];
    if (!s) return ct0.apply(this, arguments);
    const x = s.x,
      bank = s.bk && CF17[s.bk] && CF17[s.bk][tn] ? CF17[s.bk][tn] : null,
      gk = x == null ? "eu" : "o",
      gen = CFL[tn] && CFL[tn][gk];
    // troca o banco por uma fala só, já escolhida (sem repetir na temporada e com os fatos da semana)
    const sv = bank ? CF17[s.bk][tn] : gen;
    try {
      const l = cf41Pick(sv, x);
      if (bank) CF17[s.bk][tn] = [l];
      else if (gen) CFL[tn][gk] = [l];
      ct0.apply(this, arguments);
    } finally {
      if (bank) CF17[s.bk][tn] = sv;
      else if (gen) CFL[tn][gk] = sv;
    }
    // memória do que você disse de cada queen (alimenta rivalidade e amizade)
    if (x != null) {
      if (["sha", "est"].includes(tn)) (S.cfS = S.cfS || {})[x] = (S.cfS[x] || 0) + 1;
      if (["hum", "emo", "sin"].includes(tn)) {
        (S.cfA = S.cfA || {})[x] = (S.cfA[x] || 0) + 1;
        const r = enrAt("riv");
        if (r && r.x === x && r.ep < S.ep) enrFim(r, `você estendeu a mão para a ${nm1(x)}: trégua`, { mo: 4, rel: 80 });
      }
    }
    if (s.raiz) S.cfRaiz = 1;
    CF.fq = cf41Q(s, tn);
  };
}

// ---------- 5. a produção puxa mais ----------
// cada resposta: [texto da segunda fala, efeitos {fame, mo, rel (com a citada), riv/amiz (empurra o enredo)}]
const CF41Q = [
  { w: (s) => s.x != null && s.k != "g", q: "Você acha que a {n} te vê como ameaça?", o: [["Ela devia. E sabe disso.", { fame: 2, rel: -20, riv: 1 }], ["A gente se respeita. Isso é raro aqui.", { mo: 2, rel: 15 }], ["Pergunta pra ela. Eu tô ocupada vencendo.", { fame: 1 }]] },
  { w: (s) => s.x != null && s.k != "g", q: "Você confia na {n}?", o: [["De olhos fechados.", { rel: 25, mo: 2, amiz: 1 }], ["Confio… desconfiando.", { fame: 1 }], ["Nem um pouco.", { fame: 2, rel: -25, riv: 1 }]] },
  { w: (s) => s.x != null && s.k != "g", q: "Se fossem só vocês duas no lip sync, quem ficava?", o: [["Eu. Sem pensar duas vezes.", { fame: 2, rel: -10 }], ["Seria o lip sync da temporada.", { fame: 1, rel: 10 }], ["Eu não quero nem imaginar isso.", { mo: 1, rel: 15, amiz: 1 }]] },
  { w: (s) => s.k == "g" && s.x != null, q: "O que você diria para a {n} agora?", o: [["Obrigada por tudo. A gente se vê lá fora.", { mo: 3 }], ["Desculpa. Era você ou eu.", { fame: 1 }], ["Nada. A competição continua.", { fame: 2, mo: -1 }]] },
  { w: (s) => s.x == null, q: "O que você precisa mostrar na próxima semana?", o: [["Que eu sou a favorita.", { fame: 2, mo: -1 }], ["Que eu mereço estar aqui.", { mo: 4 }], ["Nada. Vou me divertir e deixar acontecer.", { mo: 2, fame: 1 }]] },
  { w: (s) => s.x == null, q: "Do que você tem medo aqui dentro?", o: [["Eu tenho medo {med}.", { mo: 3, fame: 1 }], ["De voltar pra casa sem a coroa.", { fame: 1 }], ["Medo? Eu dou medo.", { fame: 2, mo: -1 }]] },
  { w: (s) => s.x == null && S.ep >= 2, q: "Quem é a sua maior concorrente hoje?", o: [["{top}. É ela que eu preciso vencer.", { fame: 2, top: -15 }], ["Eu mesma. Sempre fui.", { mo: 3 }], ["Todas e nenhuma.", { fame: 1 }]] },
  { w: (s) => s.bk == "jurB" || s.bk == "jurA", q: "A avaliação foi justa?", o: [["Foi, e eu vou usar isso.", { mo: 3 }], ["Não. E eu vou provar.", { fame: 2 }], ["Os jurados viram o que quiseram ver.", { fame: 3, mo: -2 }]] },
];
function cf41Q(s, tn) {
  try {
    const U = (S.cfQ = S.cfQ || []),
      ok = CF41Q.filter((q, i) => q.w(s) && !U.includes(i + ":" + (s.x == null ? "eu" : s.x))),
      q = ok.length ? P(ok) : null;
    if (!q || Math.random() < 0.15) return null; // às vezes a produção corta logo
    U.push(CF41Q.indexOf(q) + ":" + (s.x == null ? "eu" : s.x));
    const top = S.qs.filter((i) => i !== S.me).sort((a, b) => (S.pts[b] || 0) - (S.pts[a] || 0))[0];
    return { q: cf41Tok(q.q, s.x), o: q.o.map(([t, f]) => [cf41Tok(t, s.x).replace("{top}", top != null ? "A " + nm1(top) : "Ninguém"), f]), x: s.x, top, r: null };
  } catch (e) {
    return null;
  }
}
function cf41Resp(k) {
  const F = CF && CF.fq;
  if (!F || F.r != null) return;
  const [t, f] = F.o[k],
    cl = (v) => Math.max(0, Math.min(100, v)),
    fx = [];
  F.r = k;
  if (f.fame) {
    S.fame[S.me] = cl(S.fame[S.me] + f.fame);
    fx.push([`${f.fame > 0 ? "+" : ""}${f.fame} fama`, f.fame > 0 ? "up" : "dn"]);
  }
  if (f.mo) {
    S.mo = cl(S.mo + f.mo);
    fx.push([`${f.mo > 0 ? "+" : ""}${f.mo} moral`, f.mo > 0 ? "up" : "dn"]);
  }
  if (f.rel && F.x != null && S.qs.includes(F.x)) {
    (S.air = S.air || []).push({ x: F.x, d: f.rel, t: "fq" });
    fx.push([`${nm1(F.x)} vai assistir (${f.rel > 0 ? "+" : ""}${f.rel})`, f.rel > 0 ? "up" : "dn"]);
  }
  if (f.top && F.top != null) (S.air = S.air || []).push({ x: F.top, d: f.top, t: "fq" });
  if (f.riv && F.x != null) (S.cfS = S.cfS || {})[F.x] = (S.cfS[F.x] || 0) + 1;
  if (f.amiz && F.x != null) (S.cfA = S.cfA || {})[F.x] = (S.cfA[F.x] || 0) + 1;
  F.t = t;
  F.fx = fx;
  lg(S.me, "(confessionário) " + t);
  typeof sfx == "function" && sfx("rec");
  confUI();
}
{
  const cu0 = confUI;
  confUI = window.confUI = function () {
    const r = cu0.apply(this, arguments);
    try {
      if (!CF) return r;
      const s = CF.subj && CF.subj[CF.s];
      // tons: só os que fazem sentido para o assunto
      if (s && CF.tone == null && s.tons) A.querySelectorAll(".cft").forEach((b) => {
        const m = /confTone\('(\w+)'\)/.exec(b.getAttribute("onclick") || "");
        if (m && !s.tons.includes(m[1])) b.remove();
      });
      // a pergunta da produção, depois da fala
      const F = CF.fq;
      if (CF.tone != null && F) {
        const c = A.querySelector(".c");
        const html =
          F.r == null
            ? `<div class=cf41-fu><b>🎬 Produção: “${F.q}”</b><div class=cf41-op>${F.o.map(([t], k) => `<button type=button class="btn cf41-b" onclick="cf41Resp(${k})">${t}</button>`).join("")}</div><small>Responder é opcional.</small></div>`
            : `<div class="cf41-fu ok"><b>🎬 “${F.q}”</b><p class=cfl>“${F.t}”</p><div class=cfr>${F.fx.map((f) => `<span class="chip ${f[1]}">${f[0]}</span>`).join("")}</div></div>`;
        c ? c.insertAdjacentHTML("beforebegin", html) : A.insertAdjacentHTML("beforeend", html);
      }
      // o enredo que mudou nesta semana aparece no alto da tela de assuntos
      if (CF.s == null) {
        const b = enrS().b.filter((x) => x.ep === S.ep).slice(-2);
        if (b.length) A.querySelector(".dhd")?.insertAdjacentHTML("afterend", `<div class=cf41-en>${b.map((x) => `<span>${x.ic} ${x.t}</span>`).join("")}</div>`);
      }
    } catch (e) {
      console.error("[cf41] ui", e);
    }
    return r;
  };
}
{
  const sc0 = confScr;
  confScr = window.confScr = function () {
    try {
      enrTick();
    } catch (e) {
      console.error("[cf41] enredos", e);
    }
    return sc0.apply(this, arguments);
  };
}
// a final fecha a amizade que chegou inteira
if (typeof crown == "function") {
  const cr0 = crown;
  crown = window.crown = function () {
    try {
      enrFinal();
    } catch (e) {}
    return cr0.apply(this, arguments);
  };
}

// ---------- 6. o enredo fora do confessionário ----------
// painel Desempenho: os enredos da temporada e o que pode vir no próximo capítulo
function enrHtml() {
  const L = (S && S.enr && S.enr.L) || [];
  if (!L.length) return `<div class=narr><b>🎬 Enredos da sua temporada</b><p class=sm>Nenhum ainda. Eles nascem do que acontece: cair no bottom, vencer duas vezes, uma rival, uma amiga de verdade…</p></div>`;
  return `<div class=narr><b>🎬 Enredos da sua temporada</b><div class=enr41>${L.slice()
    .reverse()
    .map((e) => `<div class="enr41-i${e.fim ? " fim" : ""}"><span class=enr41-ic>${ENR[e.k].ic}</span><div><b>${enrTit(e)}</b><small>${e.fim ? "Desfecho: " + e.fim : "Capítulo " + (e.c + 1) + ": " + ENR[e.k].c[e.c]}</small>${e.fim ? "" : `<p>${ENR[e.k].nx}</p>`}</div></div>`)
    .join("")}</div></div>`;
}
if (typeof PANE == "object" && PANE.des) {
  const pd0 = PANE.des;
  PANE.des = function () {
    let h = "";
    try {
      h = enrHtml();
    } catch (e) {}
    return h + pd0.apply(this, arguments);
  };
}
// Werk Room: a rival e a amiga do seu enredo falam dele; as outras comentam a favorita e a azarã
{
  const f0 = fala;
  fala = window.fala = function (i) {
    try {
      if (S && S.enr && i !== S.me && Math.random() < 0.3) {
        const L = S.enr.L.filter((e) => !e.fim),
          eu = nm1(S.me),
          r = L.find((e) => e.k == "riv" && e.x === i),
          a = L.find((e) => e.k == "amiz" && e.x === i);
        if (r) return P(r.c ? [`Agora é pessoal, ${eu}. Vi tudo o que você falou de mim.`, "Uma de nós duas não chega na final. Eu já sei qual."] : ["Você me olha atravessado desde o primeiro dia.", `Eu vi seu confessionário, ${eu}. Interessante.`]);
        if (a) return P(a.c ? ["Depois daquele sufoco, eu não largo mais a sua mão.", "A gente precisa chegar juntas na reta final, ouviu?"] : ["Você é a única aqui com quem eu consigo respirar.", `${eu}, guarda um lugar do meu lado no camarim?`]);
        if (L.some((e) => e.k == "pressao")) return P(["Todo mundo tá de olho em você, sabia? Até eu.", "Ser a favorita deve cansar, hein?"]);
        if (L.some((e) => e.k == "azara") && Math.random() < 0.5) return P(["Você anda quietinha. Isso me preocupa.", "Ninguém fala de você… ainda."]);
        if (L.some((e) => e.k == "volta")) return P(["Você voltou diferente do bottom.", "Quem dubla e fica volta mais perigosa."]);
      }
    } catch (e) {}
    return f0.apply(this, arguments);
  };
}
