// ================= VIDA DAS QUEENS E CENÁRIOS VIVOS (3.7) =================
// Camada carregada por último: embrulha funções existentes (world, menu, act, ambient,
// bgWerk/fxWerk, fxUnt, fxCam) sem reescrevê-las.
//   · atividades visíveis na Werk Room (costurar, ensaiar, retocar, fofocar, chorar…)
//     escolhidas por personalidade, humor e desafio da semana;
//   · falas contextuais com memória anti-repetição (S.qlm);
//   · "Momentos": diálogos desbloqueáveis por amizade/rivalidade, com escolhas (S.qlu);
//   · eventos espontâneos entre queens (barraco, abraço, fofoca, pedido de ajuda, festa…);
//   · cenários com luz, brilho, objetos que reagem ao toque e caixa de som.
// Estado salvo em S: qlm (falas ditas), qln (contador), qlu (momentos), qq (clima entre
// queens), qle (eventos do episódio), qlc (fofoca flagrada).
const QL = { key: null, act: {}, occ: {}, ev: null, evT: 8, evQ: [], party: 0, bubT: 0, react: {}, fx: {}, drU: 0 };

// ---------- utilidades ----------
const qlN = (i) => (i === S.me ? "Você" : Q[i] ? Q[i].n.split(" ")[0] : "");
const qlT = (i) => (bio(i) || {}).temp || "doce";
const qlLast = (i) => (S.ep > 0 && S.hist[i] ? S.hist[i][S.ep - 1] : null);
const qlEnt = (W, i) => W && W.ents.find((e) => e.id === i);
const qlNow = () => performance.now();
const qlE = () => (S.qle = S.qle && S.qle.ep === S.ep ? S.qle : { ep: S.ep });
const qlMotion = () => typeof CFG == "undefined" || !!CFG.motion;
function qlFill(s, i, x) {
  const b = bio(i) || {},
    e = typeof ce == "function" ? ce() : {},
    w = e && e.w ? Object.entries(e.w).sort((a, c) => c[1] - a[1])[0][0] : "pas";
  return String(s)
    .replace(/\{me\}/g, nm1(S.me))
    .replace(/\{x\}/g, x != null && Q[x] ? nm1(x) : "")
    .replace(/\{cidx\}/g, x != null ? (bio(x) || {}).cid || "" : "")
    .replace(/\{cid\}/g, b.cid || "")
    .replace(/\{c\}/g, (e && e.t) || "essa prova")
    .replace(/\{k\}/g, (L[w] || "").toLowerCase())
    .replace(/\{K\}/g, L[w] || "")
    .replace(/\{n\}/g, S.qs.length);
}
const qlQQ = (a, b) => {
  S.qq = S.qq || {};
  const k = Math.min(a, b) + "|" + Math.max(a, b);
  if (S.qq[k] == null) {
    const has = (L2) => (L2 || []).some((p) => p.includes(a) && p.includes(b));
    S.qq[k] = has(S.pa) ? 40 : has(S.pr) ? -40 : 0;
  }
  return k;
};
const qlQv = (a, b) => {
  const k = qlQQ(a, b);
  return S.qq[k];
};
const qlQd = (a, b, d) => {
  const k = qlQQ(a, b);
  S.qq[k] = Math.max(-100, Math.min(100, S.qq[k] + d));
};

// ---------- memória anti-repetição ----------
// grupos em ordem de prioridade; cada item é [id, texto]. Sorteia uma fala inédita do primeiro
// grupo que ainda tiver alguma; se tudo já foi dito, usa a que foi dita há mais tempo.
function qlPick(groups) {
  const m = (S.qlm = S.qlm || {});
  S.qln = S.qln || 0;
  for (const g of groups) {
    const u = g.filter((x) => m[x[0]] == null);
    if (u.length) {
      const x = P(u);
      m[x[0]] = ++S.qln;
      return x[1];
    }
  }
  const all = [].concat(...groups);
  if (!all.length) return "";
  let b = all[0];
  all.forEach((x) => {
    if (m[x[0]] < m[b[0]]) b = x;
  });
  m[b[0]] = ++S.qln;
  return b[1];
}
const qlG = (key, arr) => (arr || []).map((s, n) => [key + "|" + n, s]);

// ---------- banco de falas (por personalidade) ----------
const QLD = {
  first: {
    doce: ["Oi, {me}! Sou de {cid}. Que bom te conhecer!", "Trouxe bolo de fubá pra recepção. Pega um pedaço, {me}!"],
    debochada: ["Então você é a {me}. Imaginei mais alta.", "Primeiro dia e já tem gente suando a maquiagem. Não é você, né, {me}?"],
    dramática: ["{me}! Que entrada a nossa, hein? Cinematográfica.", "Eu senti um arrepio quando pisei aqui, {me}. É o destino."],
    vaidosa: ["Oi, {me}. Não repara, eu sou assim linda o tempo todo.", "Já escolhi meu lugar no espelho, {me}. O do meio. Sempre o do meio."],
    misteriosa: ["{me}… seu nome tem uma energia curiosa.", "Eu já sabia que você vinha, {me}. Só não sabia a cor da peruca."],
    festeira: ["{me}! Já é minha amiga de festa, não tem jeito!", "Primeira semana! Quem trouxe a caixa de som?"],
    raiz: ["Opa, {me}! Vim de {cid} com a cara e a coragem.", "Lá em {cid} tão tudo assistindo, {me}. Não posso fazer feio."],
    caótica: ["{me}! Oi! Desculpa, pisei no seu pé? Pisei. Desculpa!", "Já perdi uma unha e a dignidade, {me}. E nem começou!"],
  },
  meWin: {
    doce: ["{me}, você ganhou! Eu gritei tanto que perdi a voz.", "Tô tão feliz por você, {me}. Merecido demais."],
    debochada: ["Olha ela, a vencedora… vai cobrar ingresso pra conversar agora?", "Parabéns, {me}. Aproveita, que sorte não dura."],
    dramática: ["Quando falaram seu nome, {me}, eu senti o teatro inteiro tremer.", "Uma vitória digna de ópera. Estou comovida e um pouco invejosa."],
    vaidosa: ["Ganhou, né? Também, sem eu no top… brincadeira. Parabéns.", "Vitória fica bem em você, {me}. Quase tão bem quanto em mim."],
    misteriosa: ["Eu vi essa vitória nas cartas antes de acontecer, {me}.", "A lua tava do seu lado. Cuidado: ela muda de fase."],
    festeira: ["VENCEDORA! Hoje a festa é por sua conta, {me}!", "Ganhou e nem me chamou pra comemorar? Bora, {me}!"],
    raiz: ["Minha vó diria: essa menina tem tutano. Parabéns, {me}.", "Ganhou no braço. Isso eu respeito, {me}."],
    caótica: ["Você ganhou e eu ganhei um hematoma de tanto pular. Justo.", "{me}, me ensina a ganhar? Eu só sei cair bonito."],
  },
  meTop: {
    doce: ["Você tava linda lá em cima, {me}. A próxima é sua.", "Foi por pouco, {me}! Eu tava torcendo."],
    debochada: ["Quase, né, {me}? Quase é o sobrenome de muita gente aqui.", "Top sem coroa é bolo sem cobertura, {me}."],
    dramática: ["Tão perto da glória, {me}… isso dói, eu sei.", "O destino te mostrou a coroa e escondeu de novo. Que roteiro!"],
    vaidosa: ["Você ficou no top porque eu não caprichei. Fica a dica.", "Bonita lá em cima, {me}. Mas o meu ângulo era melhor."],
    misteriosa: ["Seu nome tava quase nas estrelas, {me}.", "O top é só a antessala. Você sabe disso."],
    festeira: ["Top é top, {me}! Isso já merece um rebolado.", "Lá de cima a vista é boa, né? Me leva um dia!"],
    raiz: ["Bom trabalho, {me}. Mais uma semana e você colhe.", "Plantou bem, {me}. A colheita vem."],
    caótica: ["Eu achei que você ia ganhar! Apostei meu brinco.", "Top! Eu nem sei onde eu fiquei, tava procurando meu cílio."],
  },
  meBot: {
    doce: ["Ei, {me}… tô aqui, tá? Bottom não define ninguém.", "Você continua sendo uma das melhores pra mim, {me}."],
    debochada: ["Bottom, hein? Pelo menos foi um show… de terror.", "Relaxa, {me}. Todo mundo tem a sua semana de vexame."],
    dramática: ["Eu chorei com você naquele palco, {me}. Juro.", "Toda heroína tem seu terceiro ato sombrio, {me}."],
    vaidosa: ["Levanta essa cabeça, {me}. Cabeça baixa amassa o contorno.", "Bottom acontece com quem não tem o meu espelho. Te empresto."],
    misteriosa: ["As cartas disseram que você vai renascer, {me}.", "Quem dança no escuro aprende o caminho, {me}."],
    festeira: ["Bora esquecer aquele bottom dançando, {me}?", "Bottom é só a pista de baixo da balada, {me}. Sobe!"],
    raiz: ["Lá em casa a gente cai e levanta antes do café. Vai, {me}.", "Ninguém nasce sabendo, {me}. Aprende e volta."],
    caótica: ["Bottom? Eu já fui bottom de festa de família. Sobrevive-se.", "Pelo menos você não colou a peruca com supercola, né, {me}?"],
  },
  meSafe: {
    doce: ["Salva! Ufa, {me}. Fiquei tensa por você."],
    debochada: ["Safe, hein? Nem fede nem cheira, {me}."],
    dramática: ["Salva, {me}. Mas o público quer tragédia ou triunfo!"],
    vaidosa: ["Safe é pra quem não arrisca, {me}. Eu nunca fui safe na vida."],
    misteriosa: ["O meio do caminho é onde os segredos ficam, {me}."],
    festeira: ["Safe é sinônimo de \"tem tempo pra festa\", {me}!"],
    raiz: ["Salva é salva, {me}. Dorme tranquila hoje."],
    caótica: ["Safe? Que chato. Eu prefiro drama. Ou sorvete."],
  },
  herWin: {
    doce: ["Ainda não acredito que ganhei, {me}. Me belisca!", "Ganhei e só pensei na minha família em {cid}."],
    debochada: ["Pode me chamar de vencedora. Ou de \"a vencedora\".", "Ganhei. Alguém ficou surpresa? Porque eu não."],
    dramática: ["A vitória! O aplauso! Ainda escuto ele, {me}!", "Ganhei e chorei por três dias. Mentira, três horas."],
    vaidosa: ["Vencer cansa a beleza, mas eu aguento.", "O espelho me deu parabéns hoje de manhã."],
    misteriosa: ["Eu sabia que ia ganhar. Sonhei com um corvo dourado.", "A vitória chegou em silêncio, como eu gosto."],
    festeira: ["Ganhei e ainda tô dançando por dentro!", "Vitória com rebolado é outra coisa, {me}!"],
    raiz: ["Ganhei e liguei pra minha vó. Ela disse: \"agora lava a louça\".", "Vitória da roça pro mundo, {me}!"],
    caótica: ["Eu ganhei?! Ninguém me avisou que dava pra ganhar fazendo aquilo!", "Ganhei e até agora não sei como."],
  },
  herBot: {
    doce: ["Ainda tô tremendo daquele lip sync, {me}…", "Fiquei com tanta vergonha do bottom… mas sigo."],
    debochada: ["Bottom? Eu tava testando o chão. Ele é firme.", "Fui pro bottom pra dar emoção à temporada. De nada."],
    dramática: ["O bottom foi o pior momento da minha carreira. Ou o melhor.", "Eu quase morri naquele palco, {me}. Artisticamente."],
    vaidosa: ["Bottom com esse rosto? Erro técnico das juradas.", "A culpa foi da iluminação, não minha."],
    misteriosa: ["Desci ao fundo e voltei. Agora conheço o caminho.", "O bottom me ensinou coisas que eu não vou contar."],
    festeira: ["Ainda bem que lip sync é dança, senão eu tava em casa!", "Dancei pela minha vida, {me}. Literalmente."],
    raiz: ["Bottom é tombo. Tombo a gente conhece desde criança.", "Voltei do bottom com o pé no chão, {me}."],
    caótica: ["Fui pro bottom e descobri que sei dublar. Quem diria?", "Bottom foi divertido? Não. Mas eu ri."],
  },
  gone: {
    doce: ["Tô com saudade da {x}. O camarim ficou silencioso.", "A {x} deixou um bilhetinho no meu espelho. Chorei."],
    debochada: ["A {x} foi embora e levou o cheiro de laquê junto. Graças.", "Menos uma, {me}. Não me olha assim, todo mundo pensa."],
    dramática: ["A {x} saiu e eu senti um vazio cênico aqui.", "Um minuto de silêncio pela {x}. Pronto, acabou."],
    vaidosa: ["A {x} saiu e esqueceu um pincel ótimo. Agora é meu.", "Com a {x} fora, sobra mais espelho pra mim."],
    misteriosa: ["A {x} sabia que ia sair. Eu vi nos olhos dela.", "Mais uma alma deixou esta sala. A energia mudou."],
    festeira: ["Sem a {x} a playlist do camarim ficou triste.", "A {x} vai fazer falta nas festas, {me}."],
    raiz: ["A {x} volta pra {cidx} de cabeça erguida. Isso importa.", "Mandei um abraço pra família da {x}."],
    caótica: ["A {x} saiu e levou meu carregador. Era dela? Não sei.", "Espera, a {x} saiu mesmo? Eu tava no banheiro."],
  },
  goneAlly: ["A {x} era minha parceira aqui dentro. Agora vou brilhar por duas.", "Prometi pra {x} que chegaria na final. Vou cumprir."],
  chalGood: {
    doce: ["{c}? Ai, tô animada! {K} é a minha praia."],
    debochada: ["{c}… gente, vai ser covardia. {K} é comigo mesmo."],
    dramática: ["{c}! Finalmente um desafio à altura do meu talento."],
    vaidosa: ["{c}? Querida, em {k} eu sou referência."],
    misteriosa: ["Sonhei com {c} semana passada. Sei exatamente o que fazer."],
    festeira: ["{c}! Faço isso com uma mão nas costas e a outra no leque!"],
    raiz: ["{c} é trabalho de braço, {me}. Isso eu tenho de sobra."],
    caótica: ["{c}? Eu sou ótima em {k}! Acho. Na maioria das vezes."],
  },
  chalBad: {
    doce: ["{c} me dá um frio na barriga… {k} não é meu forte."],
    debochada: ["{c}. Que ótimo. Mal posso esperar pra… não."],
    dramática: ["{c}?! Querem me destruir. {K} é meu calcanhar de Aquiles!"],
    vaidosa: ["{c} vai estragar meu penteado. {K} nunca foi comigo."],
    misteriosa: ["{c}… as cartas ficaram em silêncio quando perguntei."],
    festeira: ["Ninguém me avisou que ia ter {k} nessa competição!"],
    raiz: ["{K} não é comigo, mas eu dou meu jeito. Sempre dei."],
    caótica: ["Eu não faço ideia do que é {k}. Vou improvisar. Socorro."],
  },
  riv: {
    doce: ["Eu tentei gostar de você, {me}. Juro que tentei.", "Não precisa fingir simpatia comigo, {me}."],
    debochada: ["Ah, você. Veio pegar dica ou só olhar mesmo?", "{me}, seu perfume chega antes de você. Infelizmente."],
    dramática: ["Você é a vilã da minha história, {me}.", "Nossos destinos vão se cruzar num lip sync. Eu sinto."],
    vaidosa: ["Não chega muito perto, {me}. Pode manchar meu brilho.", "Esse contorno é corajoso, {me}. Muito corajoso."],
    misteriosa: ["Eu sei o que você fez, {me}. Eu sempre sei.", "Cuidado com o que você deseja, {me}."],
    festeira: ["Até a música para quando você chega, {me}.", "Essa festa não é pra você, querida."],
    raiz: ["Lá de onde eu venho a gente fala na cara: não gosto de você, {me}.", "Respeito se ganha, {me}. Você ainda não ganhou o meu."],
    caótica: ["Tenho uma lista de inimigas. Você subiu pro primeiro lugar, {me}!", "Eu ia te dar um brigadeiro. Comi de raiva."],
  },
  bff: {
    doce: ["{me}, se eu tiver que perder pra alguém, que seja pra você.", "Guardei o último brigadeiro pra você, {me}."],
    debochada: ["Você é a única que eu não critico pelas costas, {me}. Ainda.", "{me}, minha cúmplice! Bora julgar o figurino alheio?"],
    dramática: ["{me}, você é a irmã que o destino me deu num camarim!", "Se eu sair, quero que você leia meu discurso de despedida."],
    vaidosa: ["Você é a única que pode usar meu espelho, {me}.", "Contigo do lado até eu fico mais bonita. Quase impossível."],
    misteriosa: ["Nossas cartas se cruzaram, {me}. Isso não é acaso.", "Eu confio em você. Não costumo dizer isso."],
    festeira: ["{me}, depois da final a gente faz a maior festa da história!", "Minha dupla de pista favorita! Bora, {me}!"],
    raiz: ["Você é gente da gente, {me}. Vou te levar pra comer na minha vó.", "Amizade assim eu só tinha lá em {cid}."],
    caótica: ["{me}, você é a única que me entende. E nem você me entende!", "Fiz um amuleto pra você com fita crepe e glitter. Funciona!"],
  },
  rom: ["{me}… você tá me olhando ou é impressão minha?", "Para de sorrir assim, {me}, eu fico sem graça.", "Senta aqui do meu lado, {me}. Só um pouquinho."],
  final: ["Só sobrou a gente, {me}. Agora é sério.", "Top {n}! Eu tô sem unha de tanto roer.", "Daqui pra frente, qualquer erro é fatal, {me}."],
  idle: {
    doce: ["Fiz um chazinho pra quem tá nervosa. Quer?", "Mandei áudio pra minha mãe. Ela respondeu com 14 corações.", "Você reparou que a {x} tá quietinha hoje?"],
    debochada: ["Se a {x} usar aquela peruca de novo, eu chamo a vigilância sanitária.", "Eu não julgo ninguém. Eu só observo… e anoto.", "Essa Werk Room tem mais drama que novela das nove."],
    dramática: ["Ensaiei o discurso de vitória e o de eliminação. Os dois são lindos.", "Sinto que esta é a semana da minha virada.", "A {x} me olhou estranho. Ou foi a luz?"],
    vaidosa: ["Contei: são 47 cristais nesse corpete. Cada um à mão.", "Se eu fosse jurada, me daria nota 11.", "A {x} pediu meu batom. Eu disse que acabou. Não acabou."],
    misteriosa: ["Tirei uma carta pra você, {me}: a Estrela. Bom sinal.", "Tem um fantasma nessa Werk Room. Ele gosta de lantejoula.", "A {x} esconde alguma coisa. Ainda não sei o quê."],
    festeira: ["Quem botou essa playlist? Quero agradecer pessoalmente!", "Bora fazer uma coreografia em grupo depois da prova?", "A {x} dança muito, mas eu danço mais. Fato."],
    raiz: ["Trouxe paçoca de casa. Divido com quem for gente boa.", "Costurei esse forro na mão, sentada na varanda.", "A {x} tem cara de quem nunca comeu um cuscuz na vida."],
    caótica: ["Perdi o brinco esquerdo. E o direito. E a dignidade.", "Colei strass na unha e agora não consigo pegar nada.", "A {x} me emprestou uma escova e eu quebrei. Shh."],
  },
  // conversas entre duas queens: [fala de A, resposta de B]; {x} = B
  parAlly: [["{x}, ensaia aquele passo comigo?", "Só se você me ajudar com o cabelo depois."], ["Se a gente for pro bottom juntas, eu choro.", "A gente vai pro top. Juntas."], ["{x}, o que achou do look da {me}?", "Corajoso. Gostei. Não conta pra ela."], ["Me empresta o brinco de pena?", "Empresto, mas devolve com as penas todas."], ["Saudade de casa, {x}.", "Quando acabar, a gente visita todo mundo."], ["{x}, segura minha mão no resultado?", "As duas mãos, amiga."]],
  parRiv: [["Bonita sua peruca, {x}. Era da sua avó?", "Era. E tem mais estilo que você."], ["Sai da frente do espelho, {x}.", "O espelho é público. O talento é que é particular."], ["Vi seu ensaio, {x}. Corajoso.", "Vi o seu também. Engraçado."], ["Na passarela eu te engulo, {x}.", "Cuidado pra não engasgar."], ["Seu brilho tá descascando, {x}.", "Brilho de verdade não descasca, querida."]],
  parNeu: [["De onde você é mesmo, {x}?", "{cidx}! E não aceito piada de sotaque."], ["Que cílio é esse, {x}?", "Segredo de família."], ["Nervosa pra {c}, {x}?", "Nervosa? Tô em pânico elegante."], ["Viu o look que a {me} tá montando?", "Vi. Vou fingir que não."], ["{x}, quem vai pro bottom?", "Não falo antes do resultado. Dá azar."], ["Quanto tempo você leva pra se montar, {x}?", "Três horas. Quatro se eu chorar no meio."], ["{x}, me passa a cola de cílio?", "Acabou. A {me} usou tudo."]],
  fofMal: ["Viu a {me}? Anda de queixo em pé pela Werk Room.", "A {me} tá amiga demais de todo mundo. Desconfio.", "Dizem que a {me} chora escondida no banheiro.", "Acho que a {me} é a queridinha da Madame.", "A {me} copiou meu delineado. Certeza."],
  fofBem: ["A {me} me ajudou ontem. Gente boa, viu?", "Se a {me} ganhar, eu nem fico brava.", "A {me} tem um olho pra costura que dá inveja."],
  fofResp: ["Para! Ela tá ouvindo?", "Ai, você é terrível. Continua.", "Hmm… faz sentido.", "Fala baixo, criatura!"],
  fofPega: ["Ah… oi, {me}! A gente tava falando… do tempo.", "{me}! A gente tava te elogiando, juro.", "…Ops. Há quanto tempo você tá aí?"],
  briga: [["{x}, eu vi você mexendo no meu kit!", "Eu? Seu kit nem vale o roubo!"], ["Você tá copiando o meu conceito!", "Seu conceito é cópia de cópia, querida!"], ["Para de falar de mim pelas costas!", "Então vira de frente que eu falo na cara!"], ["Quem pegou minha peruca de reserva?", "Ninguém quer aquela peruca, {x}… quer dizer, ninguém!"]],
  brigaFim: ["Isso não acaba aqui!", "Vai ter volta!", "Me aguarde na passarela!"],
  plateia: ["Gente, calma!", "Alguém pega a pipoca.", "Ai, minha pressão.", "Eu não vi nada. Vi tudo."],
  abraco: ["Vem cá. Você é gigante, sabia?", "Chora tudo, depois a gente retoca.", "Ei, tô aqui. Ninguém vai te derrubar."],
  abracoR: ["Obrigada… eu precisava disso.", "Você é um anjo de lantejoula.", "Para, que eu borro o rímel de novo."],
  niver: ["Parabéns, {x}! 🎂", "Bolo! Quem trouxe bolo?", "Feliz aniversário, diva!", "Faz um pedido, {x}!"],
  tombo: ["Tô bem! Tô ótima! O chão que é desnivelado!", "Ninguém viu isso. NINGUÉM.", "Era uma coreografia nova. Gostaram?"],
  reacMal: ["Ui! Que babado!", "Gente, eu vi isso.", "Anotei tudo, viu?", "Isso vai pro confessionário…"],
  reacBem: ["Que fofura!", "Ai, amizade é tudo.", "Quero uma amiga assim."],
};

// ---------- atividades ----------
// spots: [x, y, direção] em pixels do cenário; sk = habilidade ligada ao desafio da semana
const QLA = {
  espelho: { v: "retocando a make", em: "💄", sp: [[57, 62, 3], [103, 62, 3]], tw: { vaidosa: 3, dramática: 1.5, doce: 1 }, sk: "pas", d: [9, 16], l: ["Contorno aqui, luz ali… perfeita.", "Mais um cílio. Só mais um.", "Esse delineado tá de parabéns.", "Espelho, hoje você me ama."] },
  manequim: { v: "ajustando o look", em: "🪡", sp: [[40, 107, 2], [72, 107, 1], [216, 91, 2], [248, 91, 1]], tw: { raiz: 2.5, doce: 1.5, vaidosa: 1 }, sk: "cos", d: [10, 18], l: ["Esse alfinete vai segurar… tem que segurar.", "Mais um paetê. Mentira, faltam mil.", "Bainha torta? Agora é tendência.", "Esse tecido tá me odiando."] },
  arara: { v: "garimpando na arara", em: "👗", sp: [[240, 59, 3], [284, 59, 3]], tw: { vaidosa: 2, caótica: 1.5, misteriosa: 1 }, sk: "pas", d: [8, 14], l: ["Cadê o meu outro sapato?", "Esse vestido não fecha… ainda.", "Vou de dourado. Não, de preto. Não, de dourado.", "Quem pendurou meu corset aqui?"] },
  ensaio: { v: "ensaiando passos", em: "💃", sp: [[258, 122, 0], [292, 126, 0], [274, 108, 0]], tw: { festeira: 3, dramática: 1, caótica: 1 }, sk: "dan", d: [9, 15], l: ["Cinco, seis, sete, oito!", "Gira, abre, pose… de novo.", "Meu joelho estalou. Ignora.", "Se eu errar esse passo na frente da Madame, eu morro."] },
  roteiro: { v: "decorando o texto", em: "📜", sp: [[88, 139, 0], [152, 139, 0], [232, 155, 0]], tw: { dramática: 2.5, debochada: 1 }, sk: "atu", d: [9, 15], l: ["\"Eu nunca te amei, Gustavo!\" Tá, mais emoção.", "Decorei a fala, mas esqueci o nome da personagem.", "Será que essa piada é engraçada? Rir sozinha não conta."] },
  quadro: { v: "espiando o quadro do elenco", em: "📋", sp: [[184, 59, 3]], tw: { debochada: 2, misteriosa: 1 }, d: [6, 10], l: ["Quem mexeu no quadro? Meu nome tava mais em cima.", "Olha só quem tá em alta…", "Quantas vitórias tem a {x} mesmo?"] },
  lanche: { v: "beliscando petiscos", em: "🍬", sp: [[90, 171, 1], [72, 187, 3]], tw: { raiz: 2, doce: 1.5, caótica: 1.5 }, d: [7, 12], l: ["Brigadeiro é comida de concentração.", "Quem comeu o último pão de queijo vai pagar.", "Só uma uvinha. Duas. Um cacho."] },
  chorar: { v: "chorando no canto", em: "😢", sp: [[8, 91, 1], [312, 75, 2], [216, 187, 0]], tw: {}, d: [12, 20], l: ["Tô bem. Só caiu um cílio no olho.", "Ninguém olha pra cá, por favor.", "Eu só preciso de cinco minutos…"] },
  selfie: { v: "tirando selfie", em: "📸", sp: [[120, 155, 0], [200, 155, 0]], tw: { vaidosa: 2, festeira: 2 }, d: [7, 12], l: ["Esse ângulo é crime!", "Uma pro feed, uma pra minha mãe.", "Flash! De novo. Mais uma."] },
  jogar: { v: "jogando fliperama", em: "🕹️", sp: [[264, 171, 2]], tw: { caótica: 2.5, festeira: 1 }, d: [8, 14], l: ["Recorde! Ninguém viu? Ninguém viu.", "Essa máquina me odeia.", "Só mais uma ficha, juro."] },
  alongar: { v: "alongando", em: "🧘", sp: [[104, 187, 0], [232, 171, 0]], tw: { festeira: 1, raiz: 1, doce: 1 }, sk: "dan", d: [8, 12], l: ["Alonga, respira, finge que não dói.", "Meu quadril pediu demissão.", "Espacate até a final, nem que eu chore."] },
  taro: { v: "lendo o tarô", em: "🔮", sp: [[24, 123, 0]], tw: { misteriosa: 4 }, d: [9, 15], l: ["A Torre… alguém cai esta semana.", "A carta da Imperatriz. Gostei.", "As cartas nunca mentem. Só exageram."] },
  danca: { v: "dançando", em: "🎶", sp: [[258, 122, 0], [292, 126, 0], [274, 108, 0], [184, 139, 0], [120, 139, 0], [216, 155, 0]], tw: {}, d: [8, 12], l: ["Solta o som!", "Ninguém me segura!", "Essa é a minha música!"] },
  conversa: { v: "conversando", em: "💬", pair: 1, d: [9, 13], l: [] },
  fofoca: { v: "fofocando", em: "🤫", pair: 1, d: [9, 13], l: [] },
};
const QLPAIR = [[[88, 139, 2], [114, 139, 1]], [[184, 139, 2], [210, 139, 1]], [[196, 75, 2], [222, 75, 1]], [[40, 139, 2], [66, 139, 1]]];

function qlFreeSpot(W, k) {
  const L3 = QLA[k].sp.map((s, n) => [s, k + n]).filter(([s, key]) => QL.occ[key] == null && !W.sol[tOf(W, s[0], s[1])[1] * W.C + tOf(W, s[0], s[1])[0]]);
  return L3.length ? P(L3) : null;
}
function qlPath(W, e, sp) {
  const t = tOf(W, sp[0], sp[1]);
  if (W.sol[t[1] * W.C + t[0]]) return false;
  const p = bfs(W, ...tOf(W, e.x, e.y), t[0], t[1]);
  if (!p) return false;
  e.path = p.concat([[sp[0], sp[1]]]);
  return true;
}
// queen controlada por outro sistema (sentada, assistindo barraco, rival vindo provocar…)
function qlHeld(W, e) {
  if (e.watch || e.sit || e.goSeat) return true;
  if (S.riv === e.id && W.rvGo) return true;
  if (S.dr && S.dr.includes(e.id) && (S.drs !== S.ep || qlNow() < QL.drU)) return true;
  return false;
}
function qlStart(W, e, k, sp, key, x) {
  qlStop(W, e, 0);
  const A0 = QLA[k],
    a = Object.assign({ k, sp, key, st: "go", t: R(A0.d[0], A0.d[1]), ph: R(0, 2), go: 0 }, x || {});
  if (!qlPath(W, e, sp)) return null;
  QL.act[e.id] = a;
  if (key) QL.occ[key] = e.id;
  e.wander = 0;
  e.spd = 34;
  return a;
}
function qlStop(W, e, back) {
  const a = QL.act[e.id];
  if (a) {
    if (a.key && QL.occ[a.key] === e.id) delete QL.occ[a.key];
    delete QL.act[e.id];
  }
  e.sfr = 0;
  e.jy = 0;
  e.pose = 0;
  if (back) {
    e.wander = 1;
    e.wt = R(1.5, 4);
    e.path = [];
    e.spd = null;
  }
}

// escolhe uma atividade por personalidade, humor, desafio e contexto
function qlChoose(W, e) {
  const i = e.id,
    t = qlT(i),
    lr = qlLast(i),
    ew = (ce() || {}).w || {},
    top = Object.entries(ew).sort((a, b) => b[1] - a[1])[0],
    sad = lr == "BOTTOM" || lr == "LOW" || (S.rel[i] < 150 && Math.random() < 0.3),
    W8 = [];
  for (const k in QLA) {
    const A0 = QLA[k];
    if (A0.pair || k == "danca") continue;
    let w = 0.35 + (A0.tw[t] || 0);
    if (k == "chorar") w = sad ? (t == "dramática" ? 3 : t == "doce" ? 2.2 : 1.2) : 0;
    if (top && A0.sk == top[0]) w += 1.2;
    if (top && k == "roteiro" && top[0] == "hum") w += 1;
    if (lr == "WIN" && k == "selfie") w += 2.5;
    if (Object.values(QL.act).filter((x) => x.k == k).length >= (k == "chorar" ? 1 : 2)) w = 0;
    if (w > 0) W8.push([k, w]);
  }
  const busy = Object.values(QL.act).filter((x) => QLA[x.k].pair).length;
  if (busy < 4) {
    W8.push(["conversa", 1.6 + (/doce|festeira|debochada|raiz/.test(t) ? 1 : 0)]);
    if (t == "debochada" || t == "misteriosa") W8.push(["fofoca", 0.9]);
  }
  if (QL.party > 0) W8.push(["danca", 6]);
  let r = Math.random() * W8.reduce((a, x) => a + x[1], 0);
  for (const [k, w] of W8) {
    if ((r -= w) <= 0) return k;
  }
  return null;
}
function qlBegin(W, e) {
  const k = qlChoose(W, e);
  if (!k) return;
  if (QLA[k].pair) return qlPairStart(W, e, k);
  const f = qlFreeSpot(W, k);
  if (f) qlStart(W, e, k, f[0], f[1]);
}
const qlFree = (W, e) => e && !e.me && typeof e.id == "number" && !QL.act[e.id] && !qlHeld(W, e) && !(QL.ev && QL.ev.ids.includes(e.id));
function qlPairStart(W, e, k, b, about) {
  const cand = W.ents.filter((o) => o != e && qlFree(W, o) && !o.path.length);
  if (!b) {
    if (!cand.length) return;
    // conversa prefere quem ela gosta; fofoca, cúmplices
    cand.sort((x, y) => qlQv(e.id, y.id) - qlQv(e.id, x.id) + R(-30, 30));
    b = cand[0];
  }
  const ps = QLPAIR.map((p, n) => [p, "par" + n]).filter(([p, key]) => QL.occ[key] == null);
  if (!ps.length) return;
  const [p, key] = P(ps),
    a1 = qlStart(W, e, k, p[0], key, { pa: b.id, lead: 1, about }),
    a2 = a1 && qlStart(W, b, k, p[1], null, { pa: e.id, lead: 0, t: a1.t, about });
  if (a1 && !a2) qlStop(W, e, 1);
  if (a1 && a2) a2.t = a1.t;
  return a1 && a2;
}

// ---------- animação de cada atividade ----------
const qlFace = (e, o) => {
  if (o) e.dir = o.x < e.x ? 1 : 2;
};
function qlAnim(W, e, a, dt) {
  const ph = (a.ph += dt),
    k = a.k,
    sp = a.sp,
    me = W.me;
  e.pose = 0;
  e.jy = 0;
  e.sfr = 0;
  e.act = QLA[k].em;
  if (a.look > 0) {
    // olhou para a jogadora que chegou perto
    a.look -= dt;
    qlFace(e, me);
    e.sfr = S.rel[e.id] >= 650 && a.look > 0.8 ? 3 : 0;
    return;
  }
  const blink = (f) => Math.floor(ph * f) % 2;
  if (k == "espelho") {
    e.dir = 3;
    e.sfr = ph % 2.4 < 0.7 ? 3 : 0;
    if (Math.random() < dt * 1.5) W.parts.push({ x: e.x + R(-4, 4), y: e.y - 50, vx: R(-3, 3), vy: R(-6, -2), l: 0.8, c: P(["#ffe9f4", "#ffd24a", "#ff9bd0"]) });
  } else if (k == "manequim") {
    e.dir = sp[2];
    e.sfr = blink(2.2) ? 4 : 3;
    e.x = sp[0] + (ph % 5 < 2.5 ? 0 : sp[2] == 2 ? 1 : -1);
    if (Math.random() < dt * 2) W.parts.push({ x: e.x + (sp[2] == 2 ? 9 : -9), y: e.y - 30 + R(-4, 4), vx: R(-6, 6), vy: R(-10, -2), g: 30, l: 0.6, c: P(["#ffd24a", "#ffffff", "#ff2bd6"]) });
  } else if (k == "arara") {
    // anda de um lado pro outro escolhendo cabide
    if (a.tx == null || Math.abs(e.x - a.tx) < 0.6) {
      a.hold = (a.hold || 0) - dt;
      e.dir = 3;
      e.sfr = a.hold > 0.5 && a.hold < 1.3 ? 4 : 0;
      if (a.hold <= 0) {
        a.tx = sp[0] + R(-14, 14);
        a.hold = R(1.5, 2.6);
      }
    } else {
      const d = a.tx - e.x;
      e.x += Math.sign(d) * Math.min(Math.abs(d), 14 * dt);
      e.dir = d < 0 ? 1 : 2;
    }
  } else if (k == "ensaio" || k == "danca") {
    const st = Math.floor(ph / (k == "danca" ? 0.38 : 0.5)),
      seq = k == "danca" ? [32, 33, 3, 34, 30, 3] : [30, 0, 32, 0, 33, 34];
    e.sfr = seq[st % seq.length] || 0;
    e.jy = Math.round(Math.abs(Math.sin(ph * (k == "danca" ? 8 : 6))) * (k == "danca" ? 4 : 2));
    e.x = sp[0] + Math.round(Math.sin(ph * 1.6) * (k == "danca" ? 6 : 4));
    if (st % 6 == 0) e.dir = st % 12 ? 1 : 2;
    else e.dir = 0;
    if (k == "danca" && Math.random() < dt * 3) W.parts.push({ x: e.x + R(-8, 8), y: e.y - 60, vx: R(-8, 8), vy: R(-14, -6), g: 20, l: 0.9, c: P(["#ff2bd6", "#ffd24a", "#3ddc97", "#4a8cff"]), k: 1 });
  } else if (k == "roteiro") {
    e.dir = 0;
    const s = ph % 6;
    e.sfr = s < 3.6 ? 4 : s < 4.6 ? 33 : 3;
    e.jy = s >= 3.6 && s < 4.6 ? 1 : 0;
  } else if (k == "quadro") {
    e.dir = ph % 5 < 3.6 ? 3 : 0;
    e.sfr = e.dir == 0 ? 4 : 0;
  } else if (k == "lanche") {
    e.dir = sp[2];
    e.sfr = ph % 1.8 < 0.45 ? 3 : 0;
    if (e.sfr && Math.random() < dt * 4) W.parts.push({ x: e.x + R(-2, 2), y: e.y - 40, vx: R(-4, 4), vy: 2, g: 40, l: 0.5, c: "#c8a070" });
  } else if (k == "chorar") {
    e.dir = sp[2];
    e.x = sp[0] + (blink(9) && ph % 3 < 1.2 ? 0.5 : 0);
    e.sfr = ph % 4 < 1 ? 4 : 0;
    if (Math.random() < dt * 3) W.parts.push({ x: e.x + R(-3, 3), y: e.y - 44, vx: R(-2, 2), vy: 4, g: 60, l: 0.6, c: P(["#8ad8ff", "#c8ecff"]) });
  } else if (k == "selfie") {
    e.dir = 0;
    const s = ph % 2.4;
    e.sfr = s < 0.8 ? 31 : s < 1.6 ? 30 : 33;
    if (s < dt * 1.2 || (s > 1.6 && s < 1.6 + dt * 1.2)) {
      for (let n = 0; n < 6; n++) W.parts.push({ x: e.x + 7, y: e.y - 46, vx: R(-20, 20), vy: R(-20, 20), l: 0.25, c: "#ffffff" });
    }
  } else if (k == "jogar") {
    e.dir = 2;
    e.sfr = blink(7) ? 3 : 4;
    if (ph % 7 > 6.2) e.jy = Math.round(Math.abs(Math.sin(ph * 12)) * 3);
  } else if (k == "alongar") {
    e.dir = 0;
    const s = ph % 4;
    e.sfr = s < 1.6 ? 34 : s < 2.2 ? 0 : s < 3.4 ? 33 : 0;
  } else if (k == "taro") {
    e.dir = 0;
    e.sfr = ph % 5 < 4 ? 4 : 3;
    if (Math.random() < dt * 1.5) W.parts.push({ x: e.x + R(-10, 10), y: e.y - R(4, 20), vx: 0, vy: -6, l: 1, c: P(["#b07aff", "#e0c8ff"]) });
  } else if (k == "conversa" || k == "fofoca") {
    const o = qlEnt(W, a.pa);
    qlFace(e, o);
    if (k == "fofoca" && me && ph % 5 > 3.8) qlFace(e, me); // olhadinha para a jogadora
    const tl = a.tk && qlNow() < a.tk;
    e.sfr = tl ? (blink(3) ? 3 : 4) : k == "fofoca" ? 4 : 0;
    e.jy = k == "fofoca" && !tl ? 0 : 0;
  }
}

// ---------- fala contextual (E / toque na queen) ----------
function qlLine(i) {
  const t = qlT(i),
    me = S.me,
    G1 = [],
    G2 = [],
    G3 = [],
    add = (g, key, arr, x) => qlG(key, arr).forEach(([id, s]) => g.push([id, qlFill(s, i, x)])),
    mr = qlLast(me),
    hr = qlLast(i),
    r = S.rel[i],
    a = QL.act[i];
  if (S.ep == 0) add(G1, "first|" + t, QLD.first[t]);
  if (mr == "WIN" || mr == "TOP2") add(G1, "meWin|" + t, QLD.meWin[t]);
  else if (mr == "HIGH") add(G1, "meTop|" + t, QLD.meTop[t]);
  else if (mr == "BOTTOM" || mr == "LOW") add(G1, "meBot|" + t, QLD.meBot[t]);
  else if (mr == "SAFE") add(G2, "meSafe|" + t, QLD.meSafe[t]);
  if (hr == "WIN") add(G1, "herWin|" + t, QLD.herWin[t]);
  if (hr == "BOTTOM") add(G1, "herBot|" + t, QLD.herBot[t]);
  const gone = (S.elo || []).filter((x) => x != me && S.eep && S.eep[x] === S.ep - 1);
  gone.slice(-1).forEach((x) => {
    const al = (S.pa || []).some((p) => p.includes(i) && p.includes(x)) || qlQv(i, x) > 30;
    add(G1, al ? "goneAlly" : "gone|" + t, al ? QLD.goneAlly : QLD.gone[t], x);
  });
  if (S.riv === i || r < 220) add(G1, "riv|" + t, QLD.riv[t]);
  else if (r >= 750) add(G1, "bff|" + t, QLD.bff[t]);
  if ((S.rom[i] || 0) >= 40 && r >= 220) add(G1, "rom", QLD.rom);
  const ew = (ce() || {}).w || {},
    top = Object.entries(ew).sort((x, y) => y[1] - x[1])[0];
  if (top) {
    const v = Q[i].s[top[0]];
    if (v >= 80) add(G2, "chalGood|" + t, QLD.chalGood[t]);
    else if (v <= 50) add(G2, "chalBad|" + t, QLD.chalBad[t]);
  }
  if (S.qs.length <= 4 && !S.spec) add(G2, "final", QLD.final);
  if (a && a.st == "do" && QLA[a.k].l.length) add(G2, "act|" + a.k, QLA[a.k].l, P(S.qs.filter((x) => x != i && x != me)));
  const ox = P(S.qs.filter((x) => x != i && x != me));
  add(G3, "idle|" + t, QLD.idle[t], ox);
  add(G3, "voz|" + t, VOZ[t] || []);
  return qlPick([G1, G2, G3]) || "…";
}

// ---------- momentos desbloqueáveis ----------
const qlAdj = (i, d) => (S.rel[i] = Math.max(0, Math.min(1000, Math.round(S.rel[i] + d))));
const qlCaught = (i) => (S.qlc || {})[i];
const QLM = [
  { k: "raiz", t: "📖 De onde eu vim", req: "amizade 400+", ok: (i) => S.rel[i] >= 400,
    txt: (i, b) => `Senta aqui. Nunca contei direito: eu ${b.hist1}. Lá em ${b.cid} ninguém botava fé em mim.`,
    op: [["💗 “Que história linda. Obrigada por confiar em mim.”", () => 60, "Ninguém nunca tinha ouvido isso até o fim. Obrigada."],
      ["😂 Fazer uma piada para aliviar", (i) => (/debochada|caótica|festeira/.test(qlT(i)) ? 55 : -15), "HAHA! Viu? Por isso eu gosto de você.", "Ah… tá. Eu tava falando sério."],
      ["🙄 “Todo mundo tem uma história, né?”", () => -50, "", "…Esquece que eu falei."]] },
  { k: "medo", t: "🌧️ O que me tira o sono", req: "amizade 550+", ok: (i) => S.rel[i] >= 550,
    txt: (i, b) => `Posso confessar uma coisa? Eu tenho medo ${b.med}. Aqui dentro isso fica gritando.`,
    op: [["🫂 “Você não está sozinha. Eu tô aqui.”", () => 70, "Isso ajuda mais do que você imagina."],
      ["🤝 Contar o seu medo também", (i) => (/doce|dramática|raiz/.test(qlT(i)) ? 95 : 65), "Então a gente segura a mão uma da outra. Fechado."],
      ["⏭️ Mudar de assunto", () => -20, "", "Tá. Desculpa, não era hora."]] },
  { k: "segredo", t: "🤫 O segredo", req: "amizade 700+", ok: (i) => S.rel[i] >= 700,
    txt: (i, b) => `Promete que fica entre nós? Eu ${b.seg1}.`,
    op: [["🤐 “Morre comigo.”", () => 80, "Eu sabia que podia confiar em você."],
      ["💡 Dar um conselho sincero", () => 50, "Vou pensar nisso. Sério."],
      ["📣 “Isso dava um confessionário e tanto…”", () => -160, "", "Você não teria coragem. …Teria?", { fame: 4 }]] },
  { k: "pacto", t: "🤝 Até a final", req: "amizade 800+", ok: (i) => S.rel[i] >= 800,
    txt: () => "Vou ser direta: quero você comigo até a final. Aliança de verdade, sem joguinho.",
    op: [["🤝 Selar a aliança", () => 60, "Até a final. E depois dela também.", "", { ally: 1 }],
      ["⏳ “Até o top 4. Depois, cada uma por si.”", () => 20, "Justo. Gosto de gente sincera."],
      ["🙅 Recusar com carinho", () => -40, "", "Entendi. Cada uma por si, então."]] },
  { k: "promessa", t: "💎 Irmãs de camarim", req: "amizade 900+", ok: (i) => S.rel[i] >= 900,
    txt: (i, b) => `Se eu sair antes de você, promete uma coisa? Me ajuda a ${b.son}. Nem que seja só torcendo.`,
    op: [["💎 “Prometo. Irmãs de camarim.”", () => 50, "Irmãs de camarim. Pra sempre.", "", { mo: 10 }],
      ["😭 Chorar junto", () => 45, "Para, que eu borro tudo! …Vem cá.", "", { mo: 6 }]] },
  { k: "papo", t: "⚔️ Papo reto", req: "rivalidade (amizade até 300) ou flagrar uma fofoca", riv: 1, ok: (i) => S.rel[i] <= 300 || S.riv === i || qlCaught(i),
    txt: (i) => {
      const h = (S.hist[S.me] || []).filter((x) => x),
        w = h.filter((x) => x == "WIN").length,
        bt = h.filter((x) => x == "BOTTOM").length,
        me = nm1(S.me);
      return qlCaught(i) && S.rel[i] > 300
        ? `Tá, você me pegou falando de você, ${me}. Quer saber a verdade? Eu tenho inveja do jeito que todo mundo te trata.`
        : w
          ? `Quer saber por que eu não te suporto, ${me}? Você ganhou ${w} ${w > 1 ? "vezes" : "vez"} e anda como se fosse dona da Werk Room.`
          : bt
            ? `Você foi pro bottom e todo mundo ainda passa a mão na sua cabeça, ${me}. Eu ralo e ninguém vê.`
            : `Você chegou aqui sorrindo pra todo mundo, ${me}. Eu não confio em quem sorri tanto.`;
    },
    op: [["💅 Devolver na mesma moeda", () => -40, "", "Ah, é assim? Ótimo. Agora é guerra declarada.", { fame: 3 }],
      ["🕊️ “Vamos zerar isso?”", (i) => (/doce|raiz|festeira/.test(qlT(i)) ? 110 : 45), "Tá… talvez eu tenha exagerado."],
      ["🏆 “Então me vence na passarela.”", () => 30, "Fechado. Que vença a melhor. De verdade.", "", { fame: 2 }]] },
  { k: "ultimato", t: "🔥 Ultimato", req: "amizade até 160", riv: 1, ok: (i) => S.rel[i] <= 160,
    txt: () => `Escuta bem, ${nm1(S.me)}: na próxima vez que a gente se cruzar num lip sync, eu não vou ter pena.`,
    op: [["🔥 “Tô contando os dias.”", () => -30, "", "Ótimo. Então não chora depois.", { fame: 5, riv: 1 }],
      ["😂 Rir na cara dela", () => -60, "", "Ri agora. No palco a gente vê quem ri.", { fame: 4 }],
      ["🫳 Abaixar a guarda", () => 100, "Não esperava isso de você. …Tá. Trégua por hoje.", "", { mo: -4 }]] },
  { k: "verdade", t: "🥀 A verdade por trás", req: "amizade até 120, a partir do 3º episódio", riv: 1, ok: (i) => S.rel[i] <= 120 && S.ep >= 2,
    txt: (i, b) => `Sabe o que é pior? Eu tenho medo ${b.med}. E você me lembra disso toda vez que brilha.`,
    op: [["🫂 Acolher", () => 220, "Eu… não sei o que dizer. Obrigada.", "", { unriv: 1 }],
      ["🗡️ Usar isso contra ela", () => -120, "", "Eu sabia. Eu SABIA que você era assim.", { fame: 6 }]] },
];
const qlMU = (i) => ((S.qlu = S.qlu || {})[i] = S.qlu[i] || {});
const qlMomOpen = (i) => {
  const u = qlMU(i);
  return u.ep !== S.ep;
};
function qlMomList(i) {
  const u = qlMU(i);
  return QLM.filter((m) => !m.riv || m.ok(i) || u[m.k]).map((m) => ({ m, done: !!u[m.k], ok: m.ok(i) }));
}
const qlMomAvail = (i) => (qlMomOpen(i) ? qlMomList(i).filter((x) => x.ok && !x.done).length : 0);
function qlMomHTML(i, open, res) {
  if (res) return `<div style="grid-column:1/-1"><p>${res}</p><button class="btn sm ghost" onclick="menu(${i},'mom')">↩ Voltar</button></div>`;
  if (open) {
    const m = QLM.find((x) => x.k == open);
    return `<div style="grid-column:1/-1"><b>${m.t}</b><p>“${m.txt(i, bio(i))}”</p></div>` + m.op.map((o, n) => `<button class="btn sm" onclick="qlMom(${i},'${m.k}',${n})">${o[0]}</button>`).join("");
  }
  const L3 = qlMomList(i),
    can = qlMomOpen(i);
  return (
    `<div style="grid-column:1/-1"><p class=sm>Conversas que só acontecem quando a relação chega num ponto. ${can ? "Uma por episódio com cada queen; não gastam ações." : "<b>Vocês já tiveram um momento neste episódio.</b> Volte no próximo."}</p></div>` +
    L3.map(({ m, done, ok }) =>
      done
        ? `<button class="btn sm ghost" disabled>✔ ${m.t}</button>`
        : ok && can
          ? `<button class="btn sm" onclick="menu(${i},'mom','${m.k}')">${m.t}</button>`
          : `<button class="btn sm ghost" disabled>🔒 ${m.t}<small> · ${ok ? "próximo episódio" : m.req}</small></button>`,
    ).join("")
  );
}
function qlMom(i, k, n) {
  const m = QLM.find((x) => x.k == k);
  if (!m || !qlMomOpen(i)) return menu(i, "mom");
  const u = qlMU(i),
    o = m.op[n],
    d = o[1](i),
    fx = o[4] || {};
  u[k] = 1;
  u.ep = S.ep;
  qlAdj(i, d);
  if (fx.fame) S.fame[S.me] = Math.min(100, S.fame[S.me] + fx.fame);
  if (fx.mo) S.mo = Math.max(0, Math.min(100, S.mo + fx.mo));
  if (fx.ally) S.ally[i] = 1;
  if (fx.riv && S.riv == null) S.riv = i;
  if (fx.unriv && S.riv === i) S.riv = null;
  if (k == "segredo") (S.know = S.know || {})[i] = 5;
  if (k == "raiz") (S.know = S.know || {})[i] = Math.max((S.know || {})[i] || 0, 2);
  const rep = d >= 0 ? o[2] : o[3] || o[2];
  S.log.push([S.me, o[0].replace(/^\S+\s/, "").replace(/[“”]/g, "")]);
  lg(i, rep);
  const e = qlEnt(WD, i);
  if (e) {
    e.qlEmo = { em: d > 0 ? "💖" : "💢", u: qlNow() + 3000 };
    qlBurst(WD, e, d > 0 ? "#ff6fb4" : "#ff3b3b", 14);
  }
  typeof snd == "function" && snd(d > 0 ? "hit" : "miss");
  save();
  hudR();
  menu(i, "mom", null, `<b>${m.t}</b> · ${d > 0 ? "💖 amizade +" + d : "💢 amizade " + d}<br>“${rep}”`);
}
function qlBurst(W, e, c, n) {
  if (!W || !e) return;
  for (let k = 0; k < n; k++) W.parts.push({ x: e.x + R(-6, 6), y: e.y - R(36, 56), vx: R(-18, 18), vy: R(-26, -8), g: 30, l: R(0.6, 1.1), c, k: 1 });
}

// ---------- menu da queen: fala contextual + aba Momentos ----------
{
  const menu0 = menu;
  menu = function (i, cat, open, res) {
    if (cat == "mom") {
      menu0(i, "ami");
      MCAT = "mom";
    } else menu0.apply(this, arguments);
    try {
      const m = $("#m");
      if (!m || !S.qs.includes(i)) return;
      if (!cat || !QL.hd || QL.hd.i !== i) {
        QL.hd = { i, t: qlLine(i) };
        say(i, QL.hd.t, 1);
        const e = qlEnt(WD, i);
        if (e && WD.me) qlFace(e, WD.me);
        const a = QL.act[i];
        if (a) a.look = 2.5;
      }
      const h = m.querySelector(".pie-h > div");
      if (h) h.insertAdjacentHTML("beforeend", `<p style="margin:6px 0 0;color:#ffe9f6">“${QL.hd.t}”</p>`);
      const tb = m.querySelector(".pie-t"),
        n = qlMomAvail(i);
      if (tb) {
        if (cat == "mom") tb.querySelectorAll(".btn").forEach((b) => b.classList.add("ghost"));
        tb.insertAdjacentHTML("beforeend", `<button class="btn sm${cat == "mom" ? "" : " ghost"}" onclick="menu(${i},'mom')">✨ Momentos${n ? " (" + n + ")" : ""}</button>`);
      }
      if (cat == "mom") {
        const b = m.querySelector(".pie-b");
        if (b) b.innerHTML = qlMomHTML(i, open, res);
        const p = m.querySelector(".pie > p.sm");
        if (p) p.textContent = "Momentos não gastam ações. As escolhas mexem na amizade.";
      }
    } catch (err) {
      console.error(err);
    }
  };
}

// ---------- reações a ações da jogadora ----------
{
  const act0 = act;
  act = function (k, i) {
    const r = act0.apply(this, arguments);
    try {
      const W = WD;
      if (W && W.me && W.cfg.kind == "werk") {
        const bad = /^(xin|brx|sb)/.test(k),
          good = /^(elo|gif|pia|aju|paq|jan)$/.test(k);
        if (bad || good) {
          const wit = W.ents.filter((e) => !e.me && e.id !== i && typeof e.id == "number" && Math.hypot(e.x - W.me.x, e.y - W.me.y) < 110);
          wit.forEach((e) => (e.qlEmo = { em: bad ? P(["😱", "👀"]) : P(["🥰", "😊"]), u: qlNow() + 2600 }));
          const w = P(wit);
          if (w && Math.random() < 0.7) say(w.id, qlPick([qlG("reac" + (bad ? "Mal" : "Bem"), bad ? QLD.reacMal : QLD.reacBem)]), 1400);
          if (bad && w && k != "sb3") qlAdj(w.id, -10);
        }
      }
    } catch (err) {
      console.error(err);
    }
    return r;
  };
}

// ---------- falas ambientes: substitui o papo genérico por falas de atividade e contexto ----------
{
  const amb0 = ambient;
  ambient = function (W) {
    if (!W || W.cfg.kind != "werk") return amb0.apply(this, arguments);
    if (wblk() || GMODE != "dock" || qlNow() < QL.bubT) return;
    const me = W.me,
      near = (e) => !me || Math.hypot(e.x - me.x, e.y - me.y) < 170;
    // 1) uma dupla conversando continua o papo
    const pr = W.ents.filter((e) => {
      const a = QL.act[e.id];
      return a && a.st == "do" && QLA[a.k].pair && a.lead && a.ready && near(e);
    });
    if (pr.length && Math.random() < 0.55) return qlPairTalk(W, P(pr));
    // 2) quem está ocupada comenta o que faz
    const ac = W.ents.filter((e) => {
      const a = QL.act[e.id];
      return a && a.st == "do" && !QLA[a.k].pair && QLA[a.k].l.length && near(e);
    });
    if (ac.length && Math.random() < 0.6) {
      const e = P(ac),
        a = QL.act[e.id];
      QL.bubT = qlNow() + 4000;
      return say(e.id, qlPick([qlG("act|" + a.k, QLA[a.k].l).map(([id, s]) => [id, qlFill(s, e.id, P(S.qs.filter((x) => x != e.id && x != S.me)))])]), 1);
    }
    // 3) às vezes alguém solta um pensamento da personalidade
    const id = W.ents.filter((e) => !e.me && typeof e.id == "number" && !QL.act[e.id] && near(e));
    if (id.length && Math.random() < 0.5) {
      const e = P(id),
        t = qlT(e.id),
        ox = P(S.qs.filter((x) => x != e.id && x != S.me));
      QL.bubT = qlNow() + 4000;
      say(e.id, qlPick([qlG("idle|" + t, QLD.idle[t]).map(([k, s]) => [k, qlFill(s, e.id, ox)]), qlG("voz|" + t, VOZ[t] || [])]), 1);
    }
  };
}
function qlPairTalk(W, e) {
  const a = QL.act[e.id],
    o = qlEnt(W, a.pa),
    b = o && QL.act[o.id];
  if (!o || !b) return;
  let pool, key;
  if (a.k == "fofoca") {
    const bem = S.rel[e.id] >= 600;
    key = bem ? "fofBem" : "fofMal";
    const l1 = qlPick([qlG(key, QLD[key]).map(([k, s]) => [k, qlFill(s, e.id)])]),
      l2 = qlPick([qlG("fofResp", QLD.fofResp)]);
    say(e.id, l1, 1);
    say(o.id, l2, 1800);
  } else {
    const v = qlQv(e.id, o.id);
    key = v > 25 ? "parAlly" : v < -25 ? "parRiv" : "parNeu";
    pool = QLD[key].map((p, n) => [key + "|" + n, p]);
    const [l1, l2] = qlPick([pool]);
    say(e.id, qlFill(l1, e.id, o.id), 1);
    say(o.id, qlFill(l2, o.id, o.id), 1800);
    qlQd(e.id, o.id, v < -25 ? -3 : 3);
  }
  a.tk = qlNow() + 1700;
  b.tk = qlNow() + 3500;
  QL.bubT = qlNow() + 4500;
}

// ---------- eventos espontâneos ----------
function qlEvPick(W) {
  const fr = W.ents.filter((e) => qlFree(W, e) || (QL.act[e.id] && !qlHeld(W, e) && !(QL.ev && QL.ev.ids.includes(e.id))));
  if (fr.length < 1) return;
  const E = qlE(),
    me = W.me,
    opts = [];
  const crier = W.ents.find((e) => QL.act[e.id] && QL.act[e.id].k == "chorar" && QL.act[e.id].st == "do");
  if (crier) opts.push(["abraco", 3, crier]);
  if (!E.briga && fr.length >= 2) {
    const pr = [];
    fr.forEach((a) => fr.forEach((b) => a.id < b.id && qlQv(a.id, b.id) < -20 && pr.push([a, b])));
    if (pr.length) opts.push(["briga", 1.4, P(pr)]);
  }
  if (fr.length >= 2 && me) opts.push(["fofoca", 1.3]);
  if (!E.ajuda && me && !me.sit) opts.push(["ajuda", 1.1]);
  if ((!E.festa || E.festa < 2) && fr.some((e) => qlT(e.id) == "festeira")) opts.push(["festa", 0.8]);
  if (S.hev && S.hev.e === 1 && S.qs.includes(S.hev.i) && !E.niver && qlEnt(W, S.hev.i)) opts.push(["niver", 5]);
  opts.push(["tombo", 0.5]);
  let r = Math.random() * opts.reduce((a, x) => a + x[1], 0);
  for (const o of opts) {
    if ((r -= o[1]) <= 0) return qlEvStart(W, o[0], o[2]);
  }
}
function qlEvStart(W, k, arg) {
  const E = qlE(),
    me = W.me,
    pool = W.ents.filter((e) => qlFree(W, e) || (QL.act[e.id] && !qlHeld(W, e)));
  const take = (e) => {
    qlStop(W, e, 0);
    e.wander = 0;
    e.spd = 40;
    e.path = [];
    return e;
  };
  if (k == "briga") {
    const [a, b] = arg;
    take(a);
    take(b);
    const ps = QLPAIR.filter((p, n) => QL.occ["par" + n] == null),
      p = P(ps.length ? ps : QLPAIR);
    qlPath(W, a, p[0]);
    qlPath(W, b, p[1]);
    QL.ev = { k, ids: [a.id, b.id], st: 0, t: 0, obs: [] };
    E.briga = 1;
  } else if (k == "abraco") {
    const c = arg,
      cand = pool.filter((e) => e != c).sort((x, y) => qlQv(c.id, y.id) + (qlT(y.id) == "doce" ? 30 : 0) - qlQv(c.id, x.id) - (qlT(x.id) == "doce" ? 30 : 0));
    const f = cand[0];
    if (!f) return;
    take(f);
    const sx = c.x < 160 ? c.x + 18 : c.x - 18,
      t = nearFree(W, ...tOf(W, sx, c.y), f);
    if (t) qlPath(W, f, [t[0] * TS + 8, t[1] * TS + 11]);
    QL.ev = { k, ids: [c.id, f.id], st: 0, t: 0, keep: c.id };
    if (QL.act[c.id]) QL.act[c.id].t = 99;
  } else if (k == "fofoca") {
    const a = P(pool.filter((e) => /debochada|misteriosa|caótica/.test(qlT(e.id)))) || P(pool);
    if (!a) return;
    qlStop(W, a, 0);
    if (qlPairStart(W, a, "fofoca")) QL.evT = R(14, 22);
    return;
  } else if (k == "ajuda") {
    const ok = pool.filter((e) => !(E.hlp || {})[e.id]);
    const a = P(ok.filter((e) => S.rel[e.id] >= 250)) || P(ok);
    if (!a) return;
    take(a);
    qlGoNear(W, a, me);
    QL.ev = { k, ids: [a.id], st: 0, t: 0 };
    E.ajuda = 1;
  } else if (k == "festa") {
    const f = P(pool.filter((e) => qlT(e.id) == "festeira")) || P(pool);
    if (!f) return;
    qlParty(W, f);
    E.festa = (E.festa || 0) + 1;
    return;
  } else if (k == "niver") {
    const c = qlEnt(W, S.hev.i),
      gs = pool.filter((e) => e != c).slice(0, 3);
    gs.forEach((g, n) => {
      take(g);
      const t = nearFree(W, ...tOf(W, c.x + [-22, 22, 0][n], c.y + [0, 0, 16][n]), g);
      if (t) qlPath(W, g, [t[0] * TS + 8, t[1] * TS + 11]);
    });
    if (QL.act[c.id]) qlStop(W, c, 0);
    c.wander = 0;
    c.path = [];
    QL.ev = { k, ids: [c.id].concat(gs.map((g) => g.id)), st: 0, t: 0 };
    E.niver = 1;
  } else if (k == "tombo") {
    const walkers = W.ents.filter((e) => !e.me && typeof e.id == "number" && e.wander && e.path && e.path.length && !qlHeld(W, e));
    const a = P(walkers.filter((e) => qlT(e.id) == "caótica")) || P(walkers);
    if (!a) return;
    a.path = [];
    a.wander = 0;
    QL.ev = { k, ids: [a.id], st: 1, t: 0 };
  }
}
function qlGoNear(W, e, o) {
  const t = nearFree(W, ...tOf(W, o.x + (o.x > e.x ? -20 : 20), o.y), e);
  if (t) qlPath(W, e, [t[0] * TS + 8, t[1] * TS + 11]);
}
function qlEvEnd(W, back) {
  const ev = QL.ev;
  if (!ev) return;
  QL.ev = null;
  (back || ev.ids).forEach((id) => {
    const e = qlEnt(W, id);
    if (e && !QL.act[id]) {
      e.sfr = 0;
      e.jy = 0;
      e.wander = 1;
      e.wt = R(1, 3);
      e.spd = null;
    }
  });
  (ev.obs || []).forEach((id) => {
    const e = qlEnt(W, id);
    if (e) {
      e.watch = 0;
      e.wander = 1;
    }
  });
  QL.evT = R(18, 30);
}
function qlEvRun(W, dt) {
  const ev = QL.ev,
    es = ev.ids.map((id) => qlEnt(W, id)),
    me = W.me;
  if (es.some((e) => !e) || es.some((e) => e.sit || (S.riv === e.id && W.rvGo))) return qlEvEnd(W);
  ev.t += dt;
  const arrived = es.every((e) => !e.path.length);
  if (ev.k == "briga") {
    const [a, b] = es;
    if (ev.st == 0) {
      if (!arrived && ev.t < 9) return;
      ev.st = 1;
      ev.t = 0;
      qlFace(a, b);
      qlFace(b, a);
      const [l1, l2] = qlPick([QLD.briga.map((p, n) => ["briga|" + n, p])]);
      say(a.id, qlFill(l1, a.id, b.id), 1);
      say(b.id, qlFill(l2, b.id, a.id), 1900);
      say(a.id, qlPick([qlG("brigaFim", QLD.brigaFim)]), 3900);
      const mx = (a.x + b.x) / 2,
        my = (a.y + b.y) / 2;
      if (qlMotion()) camZoom(1.3, mx, my - 30, 5);
      if (qlMotion() && qlE().cut !== S.ep) {
        qlE().cut = S.ep;
        gCut("BARRACO!", "#ff4f6a", a.id, 33);
      }
      W.ents.forEach((o) => {
        if (o == a || o == b || o.me || typeof o.id != "number" || o.sit || o.goSeat || qlHeld(W, o) || Math.hypot(o.x - mx, o.y - my) > 140) return;
        if (QL.act[o.id]) qlStop(W, o, 0);
        o.path = [];
        o.wt = 8;
        o.watch = 1;
        o.dir = o.x < mx ? 2 : 1;
        o.qlEmo = { em: P(["😱", "👀", "🍿"]), u: qlNow() + 5500 };
        ev.obs.push(o.id);
      });
      const ob = qlEnt(W, P(ev.obs));
      if (ob) say(ob.id, qlPick([qlG("plateia", QLD.plateia)]), 2900);
      a.qlEmo = b.qlEmo = { em: "💢", u: qlNow() + 6000 };
      S.log.push([-1, `💢 ${Q[a.id].n} e ${Q[b.id].n} bateram boca na Werk Room.`]);
      qlQd(a.id, b.id, -25);
    } else {
      [a, b].forEach((e, n) => {
        e.sfr = Math.floor(ev.t * 3 + n) % 2 ? 4 : 33;
        e.jy = Math.floor(ev.t * 6 + n) % 3 == 0 ? 1 : 0;
      });
      if (ev.t > 5.6) {
        qlEvEnd(W);
        if (/dramática|doce/.test(qlT(a.id))) {
          const f = qlFreeSpot(W, "chorar");
          if (f) qlStart(W, a, "chorar", f[0], f[1]);
        }
      }
    }
  } else if (ev.k == "abraco") {
    const [c, f] = es;
    if (ev.st == 0) {
      if (!arrived && ev.t < 10) return;
      ev.st = 1;
      ev.t = 0;
      const ca = QL.act[c.id];
      if (ca) ca.t = 99;
      qlFace(f, c);
      qlFace(c, f);
      say(f.id, qlPick([qlG("abraco", QLD.abraco)]), 1);
      say(c.id, qlPick([qlG("abracoR", QLD.abracoR)]), 1900);
      if (qlMotion()) camZoom(1.2, (c.x + f.x) / 2, c.y - 30, 3);
      c.qlEmo = f.qlEmo = { em: "💞", u: qlNow() + 4000 };
      S.log.push([-1, `💞 ${Q[f.id].n} consolou ${Q[c.id].n} num canto da Werk Room.`]);
      qlQd(c.id, f.id, 20);
    } else {
      f.sfr = 3;
      if (Math.random() < dt * 6) W.parts.push({ x: (c.x + f.x) / 2 + R(-6, 6), y: c.y - 50, vx: R(-6, 6), vy: R(-14, -6), l: 1, c: P(["#ff6fb4", "#ff9bd0"]), k: 1 });
      if (ev.t > 4) {
        const ca = QL.act[c.id];
        if (ca) qlStop(W, c, 1);
        qlEvEnd(W);
      }
    }
  } else if (ev.k == "ajuda") {
    const [a] = es;
    if (ev.st == 0) {
      if (me && Math.hypot(a.x - me.x, a.y - me.y) > 34 && !a.path.length && ev.t < 14 && ev.t % 2 < dt) qlGoNear(W, a, me);
      if (ev.t > 15) return qlEvEnd(W);
      if (!me || Math.hypot(a.x - me.x, a.y - me.y) > 34 || wblk()) return;
      ev.st = 1;
      a.path = [];
      qlFace(a, me);
      qlFace(me, a);
      a.qlEmo = { em: "🆘", u: qlNow() + 99000 };
      qlHelpShow(a.id);
    } else if (QL.help && !($("#m") || {}).innerHTML) {
      QL.help = null;
    } else if (!QL.help) {
      a.qlEmo = null;
      qlEvEnd(W);
    }
  } else if (ev.k == "niver") {
    const [c, ...gs] = es;
    c.qlEmo = { em: "🎂", u: qlNow() + 1000 };
    if (ev.st == 0) {
      if (!arrived && ev.t < 10) return;
      ev.st = 1;
      ev.t = 0;
      gs.forEach((g, n) => {
        qlFace(g, c);
        say(g.id, qlFill(qlPick([qlG("niver", QLD.niver)]), g.id, c.id), 1 + n * 1300);
      });
      say(c.id, "Gente… vocês lembraram! 🥹", 1 + gs.length * 1300 + 400);
      if (qlMotion()) camZoom(1.2, c.x, c.y - 30, 4);
      confetti(W, 40, c.x - 40, c.x + 40, c.y - 80);
      gs.forEach((g) => qlQd(c.id, g.id, 15));
    } else {
      gs.forEach((g, n) => (g.sfr = Math.floor(ev.t * 2 + n) % 2 ? 3 : 34));
      c.sfr = 33;
      if (ev.t > 5.5) qlEvEnd(W);
    }
  } else if (ev.k == "tombo") {
    const [a] = es;
    if (!ev.b) {
      ev.b = 1;
      for (let n = 0; n < 26; n++) W.parts.push({ x: a.x + R(-4, 4), y: a.y - R(10, 30), vx: R(-40, 40), vy: R(-50, -10), g: 90, l: R(0.7, 1.3), c: P(["#ffd24a", "#ff2bd6", "#ffffff", "#3ddc97", "#4a8cff"]), k: 1 });
      say(a.id, qlPick([qlG("tombo", QLD.tombo)]), 600);
      W.ents.forEach((o) => {
        if (o != a && !o.me && typeof o.id == "number" && Math.hypot(o.x - a.x, o.y - a.y) < 100) o.qlEmo = { em: "😂", u: qlNow() + 2500 };
      });
    }
    a.jy = ev.t < 0.5 ? Math.round(Math.sin((ev.t / 0.5) * Math.PI) * 5) : 0;
    a.sfr = ev.t < 0.6 ? 33 : ev.t < 1.6 ? 4 : 0;
    a.dir = ev.t < 0.6 ? 0 : a.dir;
    a.qlEmo = { em: "💫", u: qlNow() + 300 };
    if (ev.t > 2) qlEvEnd(W);
  }
}

// ---------- pedido de ajuda (janela com escolhas) ----------
const QLH = {
  cos: ["Socorro, {me}! Meu zíper estourou e a prova é já!", "costura"],
  dan: ["{me}, me ajuda a contar esse passo? Eu sempre erro no oito.", "dança"],
  atu: ["{me}, lê essa cena comigo? Preciso de alguém pra contracenar.", "atuação"],
  hum: ["{me}, me diz se essa piada é engraçada. Seja sincera.", "humor"],
  pas: ["{me}, esse look tá bom ou tô parecendo um abajur?", "passarela"],
  lip: ["{me}, ensaia a letra comigo? Eu sempre esqueço o refrão.", "lip sync"],
};
function qlHelpShow(i) {
  const s = Q[i].s,
    k = Object.keys(QLH).sort((a, b) => s[a] - s[b])[0],
    m = $("#m");
  if (!m) return;
  QL.help = { i, k };
  const t = qlFill(QLH[k][0], i);
  say(i, t, 1);
  m.innerHTML = `<div class=pie><div class=pie-h>${av(Q[i], 64, 0)}<div style=flex:1;min-width:0><b>🆘 ${Q[i].n} pede ajuda</b><p>“${t}”</p></div></div><div class=pie-b><button class="btn sm" onclick="qlHelp(0)">🤝 Ajudar <small>· -6 energia</small></button><button class="btn sm" onclick="qlHelp(1)">💬 Dar uma dica rápida</button><button class="btn sm ghost" onclick="qlHelp(2)">🙅 Agora não dá</button></div><p class=sm>Responder não gasta ações. Sua habilidade de ${QLH[k][1]} conta.</p></div>`;
}
function qlHelp(n) {
  const h = QL.help;
  QL.help = null;
  const m = $("#m");
  if (m) m.innerHTML = "";
  if (!h || !S.qs.includes(h.i)) return;
  const i = h.i,
    sk = Q[S.me].s[h.k] || 50,
    E = qlE();
  (E.hlp = E.hlp || {})[i] = 1;
  let d, t;
  if (n == 0) {
    S.en = Math.max(0, S.en - 6);
    const good = sk >= 65 || Math.random() < sk / 120;
    d = good ? 60 : 35;
    S.prep = Math.min(30, (S.prep || 0) + 2);
    t = good ? P(["Você salvou a minha vida! Te devo uma.", "Perfeito! Como você sabe fazer isso?", "Eu vou lembrar disso na hora do voto, viu?"]) : P(["Não ficou perfeito… mas obrigada por tentar de verdade.", "Bom, piorar não piorou! Obrigada, amiga."]);
    S.log.push([-1, `🤝 Você ajudou ${Q[i].n} com ${QLH[h.k][1]}.`]);
  } else if (n == 1) {
    d = 18;
    t = P(["Hm, boa dica. Vou tentar.", "Valeu! Já é alguma coisa.", "Tá, anotei. Obrigada!"]);
  } else {
    d = /doce|raiz/.test(qlT(i)) ? -12 : -25;
    t = P(["Ah… tudo bem. Eu me viro.", "Beleza. Vou lembrar disso.", "Nossa. Tá bom então."]);
  }
  qlAdj(i, d);
  lg(i, t);
  const e = qlEnt(WD, i);
  if (e) {
    e.qlEmo = { em: d > 0 ? "💖" : "😒", u: qlNow() + 3000 };
    if (d > 0) qlBurst(WD, e, "#ff6fb4", 12);
  }
  save();
  hudR();
}

// ---------- festa (caixa de som ou queen festeira) ----------
function qlParty(W, starter) {
  if (!W || W.cfg.kind != "werk") return;
  QL.party = 14;
  typeof snd == "function" && snd("fan");
  const dancers = W.ents.filter((e) => qlFree(W, e) || (QL.act[e.id] && !QLA[QL.act[e.id].k].pair && !qlHeld(W, e)));
  const pick = (starter ? [starter] : []).concat(dancers.filter((e) => e != starter && (/festeira|caótica|doce/.test(qlT(e.id)) || Math.random() < 0.35))).slice(0, 4);
  pick.forEach((e, n) => {
    const f = qlFreeSpot(W, "danca");
    if (f) {
      const a = qlStart(W, e, "danca", f[0], f[1]);
      if (a) a.t = R(9, 13);
    }
    if (n == 0) say(e.id, qlPick([qlG("act|danca", QLA.danca.l)]), 1);
  });
  for (let n = 0; n < 24; n++) confetti(W, 1);
}

// ---------- laço principal da Werk Room ----------
function qlWerkTick(W, dt) {
  const blk = wblk(),
    me = W.me,
    now = qlNow();
  if (QL.party > 0) QL.party -= dt;
  // barraco do sistema antigo (S.dr): quem está ocupada também para pra assistir
  if (S.dr && S.drs === S.ep && W.drGo && !QL.drU) {
    QL.drU = now + 11500;
    const [a, b] = S.dr;
    W.ents.forEach((e) => {
      if (e.me || e.id === a || e.id === b || !QL.act[e.id]) return;
      qlStop(W, e, 1);
      e.watch = 1;
      e.dir = e.x < 160 ? 2 : 1;
    });
  }
  W.ents.forEach((e) => {
    if (e.me || typeof e.id != "number") return;
    const a = QL.act[e.id];
    if (a) {
      if (qlHeld(W, e) || (QL.ev && QL.ev.ids.includes(e.id) && QL.ev.keep !== e.id)) {
        qlStop(W, e, 0);
        return;
      }
      if (a.st == "go") {
        e.act = null;
        if (e.path.length) return;
        if (Math.hypot(e.x - a.sp[0], e.y - a.sp[1]) > 3) {
          if (++a.go > 2 || !qlPath(W, e, a.sp)) qlStop(W, e, 1);
          return;
        }
        a.st = "do";
        e.dir = a.sp[2];
      }
      if (QLA[a.k].pair) {
        const o = qlEnt(W, a.pa),
          b = o && QL.act[o.id];
        if (!b || b.pa !== e.id) {
          qlStop(W, e, 1);
          return;
        }
        a.ready = b.st == "do";
        if (!a.ready) a.t += dt; // espera a parceira chegar
        // fofoca flagrada: a jogadora chegou perto
        if (a.k == "fofoca" && a.lead && a.ready && me && !a.caught && Math.hypot(e.x - me.x, e.y - me.y) < 34) {
          a.caught = b.caught = 1;
          say(e.id, qlPick([qlG("fofPega", QLD.fofPega).map(([k, s]) => [k, qlFill(s, e.id)])]), 1);
          e.qlEmo = o.qlEmo = { em: "😳", u: now + 3000 };
          qlFace(e, me);
          qlFace(o, me);
          (S.qlc = S.qlc || {})[e.id] = 1;
          if (S.rel[e.id] < 600) wmsg(`👀 Você pegou ${nm1(e.id)} e ${nm1(o.id)} fofocando sobre você! (✨ Momentos)`);
          a.t = Math.min(a.t, 2.2);
          b.t = Math.min(b.t, 2.2);
        }
        if (a.lead && a.ready && !a.said && !blk) {
          a.said = 1;
          if (now > QL.bubT) qlPairTalk(W, e);
        }
      }
      // reação quando a jogadora chega perto
      if (me && !QLA[a.k].pair && Math.hypot(e.x - me.x, e.y - me.y) < 26 && (QL.react[e.id] || 0) < now) {
        QL.react[e.id] = now + 25000;
        a.look = 1.8;
        const r = S.rel[e.id];
        e.qlEmo = { em: r >= 650 ? "👋" : r < 220 || S.riv === e.id ? "😒" : "🙂", u: now + 1800 };
      }
      qlAnim(W, e, a, dt);
      if (!blk) a.t -= dt;
      if (a.t <= 0) qlStop(W, e, 1);
      return;
    }
    // reação de quem está passeando
    if (me && !e.sit && !e.watch && e.wander && Math.hypot(e.x - me.x, e.y - me.y) < 24 && (QL.react[e.id] || 0) < now) {
      QL.react[e.id] = now + 25000;
      const r = S.rel[e.id];
      e.qlEmo = { em: r >= 650 ? "👋" : r < 220 || S.riv === e.id ? "😒" : "🙂", u: now + 1800 };
      if (!e.path.length) qlFace(e, me);
    }
    // começa uma atividade
    if (!blk && qlFree(W, e) && e.wander && !e.path.length && !e.mov && Math.random() < dt * 0.5) qlBegin(W, e);
  });
  // eventos
  if (QL.ev) qlEvRun(W, dt);
  else if (!blk && GMODE == "dock") {
    if (QL.evQ.length && (QL.evQd -= dt) <= 0) {
      const [k, id] = QL.evQ.shift();
      QL.evQd = 6;
      qlVisit(W, k, id);
    } else if ((QL.evT -= dt) <= 0) {
      QL.evT = R(20, 34);
      qlEvPick(W);
    }
  }
}
// visita da queen à jogadora (parabéns / consolo) no começo do episódio
function qlVisit(W, k, id) {
  const e = qlEnt(W, id),
    me = W.me;
  if (!e || !me || !qlFree(W, e) && !QL.act[id]) return;
  qlStop(W, e, 0);
  e.wander = 0;
  e.spd = 40;
  qlGoNear(W, e, me);
  QL.ev = { k: "visita", ids: [id], st: 0, t: 0, v: k };
}
{
  const run0 = qlEvRun;
  qlEvRun = function (W, dt) {
    const ev = QL.ev;
    if (!ev || ev.k != "visita") return run0(W, dt);
    const e = qlEnt(W, ev.ids[0]),
      me = W.me;
    if (!e || !me) return qlEvEnd(W);
    ev.t += dt;
    if (ev.st == 0) {
      if (Math.hypot(e.x - me.x, e.y - me.y) > 34 && !e.path.length && ev.t < 12 && ev.t % 2 < dt) qlGoNear(W, e, me);
      if (ev.t > 13) return qlEvEnd(W);
      if (Math.hypot(e.x - me.x, e.y - me.y) > 36) return;
      ev.st = 1;
      ev.t = 0;
      e.path = [];
      qlFace(e, me);
      const t = qlT(e.id),
        key = ev.v == "win" ? "meWin" : "meBot";
      say(e.id, qlPick([qlG(key + "|" + t, QLD[key][t]).map(([k, s]) => [k, qlFill(s, e.id)])]), 1);
      e.qlEmo = { em: ev.v == "win" ? "💐" : "🤗", u: qlNow() + 3500 };
      qlAdj(e.id, 12);
      if (ev.v == "bot") S.mo = Math.min(100, S.mo + 3);
    } else {
      e.sfr = ev.t < 1.2 ? 3 : 0;
      if (ev.t > 3.5) qlEvEnd(W);
    }
  };
}

// ---------- integração com o motor: embrulha world() ----------
{
  const w0 = world;
  world = function (cfg) {
    try {
      if (cfg && cfg.kind == "werk") qlWerkCfg(cfg);
      if (cfg && cfg.kind == "unt") qlUntCfg(cfg);
    } catch (err) {
      console.error(err);
    }
    const W = w0.apply(this, arguments);
    try {
      if (cfg && cfg.kind == "werk") qlWerkInit(W);
    } catch (err) {
      console.error(err);
    }
    return W;
  };
}
function qlWerkCfg(cfg) {
  const t0 = cfg.tick,
    tap0 = cfg.tap;
  if (cfg.props && !cfg.props.some((p) => p.mural)) cfg.props.push({ mural: 1, x: 208, y: 12, w: 16, h: 26, rr: 20, label: "🏆 Mural da Fama · campeãs anteriores", use: () => typeof muralPlay == "function" && muralPlay() });
  cfg.tick = (W, dt) => {
    if (t0) t0(W, dt);
    try {
      qlWerkTick(W, dt);
    } catch (err) {
      console.error(err);
    }
  };
  cfg.top = (X, t, W) => {
    try {
      qlTopWerk(X, t, W);
    } catch (err) {
      console.error(err);
    }
  };
  cfg.tap = (x, y, W) => {
    if (qlTapDeco(W, x, y)) return;
    if (tap0) return tap0(x, y, W);
    if (W.ctrl && W.me) wtap(W, x, y);
  };
  // objetos novos: caixa de som e mesinha de petiscos (não gastam ações)
  cfg.props = (cfg.props || []).concat([
    { x: 304, y: 140, w: 16, h: 20, rr: 12, label: "📻 Caixa de som · animar a Werk Room", use: () => (QL.party > 0 ? wmsg("A festa já está rolando! 🎶") : qlParty(WD)) },
    { x: 64, y: 156, w: 18, h: 22, rr: 10, label: "🥂 Mesinha de petiscos · beliscar e ouvir fofoca", use: () => qlSnack() },
  ]);
  // props existentes reagem ao uso (brilho, poeira, cabides balançando)
  cfg.props.forEach((p) => {
    if (p.qlw) return;
    p.qlw = 1;
    const u0 = p.use;
    p.use = function () {
      try {
        qlPropFx(WD, p);
      } catch (err) {}
      return u0.apply(this, arguments);
    };
  });
}
function qlWerkInit(W) {
  const key = W.cfg.key;
  if (QL.key !== key) {
    QL.key = key;
    QL.act = {};
    QL.occ = {};
    QL.ev = null;
    QL.evT = 9;
    QL.evQ = [];
    QL.evQd = 3;
    QL.party = 0;
    QL.react = {};
    QL.drU = 0;
    QL.hd = null;
    QL.help = null;
    qlEpStart(W);
  }
  // restaura quem estava ocupada antes de a cena ser recriada (cada ação recria a Werk Room)
  W.ents.forEach((e) => {
    if (e.me || typeof e.id != "number") return;
    const em0 = e.emo,
      lb0 = e.label;
    e.emo = function () {
      const r = this.qlEmo;
      if (r && qlNow() < r.u) return r.em;
      return em0 ? em0.call(this) : "";
    };
    e.label = () => {
      const a = QL.act[e.id];
      return a && a.st == "do" ? `💬 ${Q[e.id].n} · ${QLA[a.k].v} · ${rl(e.id)}` : typeof lb0 == "function" ? lb0() : lb0;
    };
    const a = QL.act[e.id];
    if (a) {
      e.wander = 0;
      e.spd = 34;
      if (a.st == "go" && !qlPath(W, e, a.sp)) qlStop(W, e, 1);
    }
  });
  if (QL.ev) {
    QL.ev.ids.forEach((id) => {
      const e = qlEnt(W, id);
      if (e) {
        e.wander = 0;
        e.spd = 40;
      }
    });
    (QL.ev.obs || []).forEach((id) => {
      const e = qlEnt(W, id);
      if (e) e.watch = 1;
    });
    if (QL.ev.k == "ajuda" && QL.ev.st == 1 && !QL.help) qlEvEnd(W);
  }
}
// começo do episódio: reações ao último resultado
function qlEpStart(W) {
  if (S.ep == 0 || S.spec) return;
  const mr = qlLast(S.me),
    o = S.qs.filter((x) => x != S.me);
  if (mr == "WIN" || mr == "TOP2") {
    o.filter((x) => S.rel[x] >= 520 && S.riv !== x)
      .sort((a, b) => S.rel[b] - S.rel[a])
      .slice(0, 2)
      .forEach((x) => QL.evQ.push(["win", x]));
    o.filter((x) => S.rel[x] < 260 || S.riv === x).forEach((x) => {
      const e = qlEnt(W, x);
      if (e) e.qlEmo = { em: "😒", u: qlNow() + 15000 };
    });
  } else if (mr == "BOTTOM" || mr == "LOW") {
    const f = o.filter((x) => S.rel[x] >= 450).sort((a, b) => S.rel[b] - S.rel[a] + (qlT(b) == "doce" ? 200 : 0) - (qlT(a) == "doce" ? 200 : 0))[0];
    if (f != null) QL.evQ.push(["bot", f]);
  }
  // a vencedora comemora, quem foi bottom se recolhe
  o.forEach((x) => {
    const e = qlEnt(W, x),
      lr = qlLast(x);
    if (!e) return;
    if (lr == "WIN") {
      const f = qlFreeSpot(W, "selfie");
      if (f) qlStart(W, e, "selfie", f[0], f[1]);
    } else if (lr == "BOTTOM" && Math.random() < 0.7 && !Object.values(QL.act).some((a) => a.k == "chorar")) {
      const f = qlFreeSpot(W, "chorar");
      if (f) qlStart(W, e, "chorar", f[0], f[1]);
    }
  });
}
// mesinha: a primeira visita no episódio rende uma fofoca útil
function qlSnack() {
  const E = qlE();
  E.sn = (E.sn || 0) + 1;
  const o = S.qs.filter((x) => x != S.me);
  if (E.sn == 1 && o.length) {
    const ew = (ce() || {}).w || {},
      fav = o.slice().sort((a, b) => Object.keys(ew).reduce((s, k) => s + (Q[b].s[k] - Q[a].s[k]) * ew[k], 0))[0],
      low = o.slice().sort((a, b) => S.rel[a] - S.rel[b])[0],
      hi = o.slice().sort((a, b) => S.rel[b] + (S.rom[b] || 0) * 3 - S.rel[a] - (S.rom[a] || 0) * 3)[0],
      pr = (S.pr || []).find((p) => p.every((x) => S.qs.includes(x)));
    const L3 = [`Ouvi dizer que a ${nm1(fav)} é a favorita em ${(ce() || {}).t || "esta prova"}.`];
    if (S.rel[low] < 400) L3.push(`Dizem que a ${nm1(low)} anda falando de você pelos cantos.`);
    if (S.rel[hi] >= 500) L3.push(`A ${nm1(hi)} vive perguntando de você quando você sai da sala…`);
    if (pr) L3.push(`A ${nm1(pr[0])} e a ${nm1(pr[1])} quase se pegaram no corredor ontem.`);
    const t = "☕ Entre um brigadeiro e outro: " + P(L3);
    S.log.push([-1, t]);
    wmsg(t);
    S.en = Math.min(100, S.en + 2);
  } else if (E.sn <= 3) {
    S.en = Math.min(100, S.en + 2);
    wmsg(P(["🍬 Um brigadeiro pela concentração. +2 energia", "🧀 Pão de queijo quentinho. +2 energia", "🍇 Uma uvinha. Duas. Um cacho. +2 energia"]));
  } else wmsg("🍽️ A mesinha ficou vazia… alguém comeu tudo.");
  hudR();
  const e = WD && WD.me;
  if (e) for (let n = 0; n < 8; n++) WD.parts.push({ x: 73 + R(-4, 4), y: 160, vx: R(-10, 10), vy: R(-20, -8), g: 40, l: 0.7, c: P(["#c8a070", "#ffd24a", "#ff9bd0"]) });
}
function qlPropFx(W, p) {
  if (!W) return;
  const cx = p.x + p.w / 2,
    cy = p.y + p.h / 2;
  QL.fx["p" + p.x] = W.t;
  for (let n = 0; n < 12; n++) W.parts.push({ x: cx + R(-p.w / 2, p.w / 2), y: cy + R(-4, 4), vx: R(-14, 14), vy: R(-24, -6), g: 20, l: R(0.5, 1), c: P(["#ffffff", "#ffd24a", "#ff9bd0", "#b98cff"]), k: 1 });
}
// toque em objetos decorativos (vasos, letreiro, globo, espelho)
const QLDECO = [
  { k: "vaso1", x: 0, y: 26, w: 16, h: 24 },
  { k: "vaso2", x: 304, y: 26, w: 16, h: 24 },
  { k: "neon", x: 226, y: 4, w: 80, h: 20 },
  { k: "globo", x: 148, y: 2, w: 12, h: 18 },
  { k: "espelho", x: 13, y: 3, w: 134, h: 30 },
];
function qlTapDeco(W, x, y) {
  const d = QLDECO.find((o) => x >= o.x && x < o.x + o.w && y >= o.y && y < o.y + o.h);
  if (!d) return false;
  QL.fx[d.k] = W.t;
  typeof snd == "function" && snd("tick");
  if (d.k.startsWith("vaso")) for (let n = 0; n < 8; n++) W.parts.push({ x: d.x + 8 + R(-5, 5), y: d.y + R(0, 8), vx: R(-16, 16), vy: R(-18, -4), g: 40, l: R(0.6, 1.1), c: P(["#3a9a4a", "#5ac46a", "#2f8a40"]) });
  if (d.k == "globo") for (let n = 0; n < 16; n++) W.parts.push({ x: 154, y: 12, vx: R(-50, 50), vy: R(-20, 40), l: R(0.4, 0.9), c: P(["#ffffff", "#bfe8ff", "#ffd24a"]) });
  // ainda deixa a jogadora andar até lá
  if (W.ctrl && W.me) wtap(W, x, Math.max(y, 56));
  return true;
}

// ---------- desenho: cenário estático extra (uma vez por cena) ----------
{
  const bw0 = bgWerk;
  bgWerk = function (X, W) {
    bw0.apply(this, arguments);
    try {
      if (W && W.cfg && W.cfg.kind == "werk") qlBgWerk(X, W);
    } catch (err) {
      console.error(err);
    }
  };
}
function qlBgWerk(X, W) {
  // 4.0: sombras de contato e poças de luz agora vêm do cenário (s4BgWerk em stage4.js)
  // paetês e retalhos espalhados no chão
  const C3 = ["#ffd24a", "#ff2bd6", "#ffffff", "#3ddc97", "#4a8cff"];
  for (let n = 0; n < 40; n++) {
    const x = 70 + ((n * 37) % 160),
      y = 116 + ((n * 23) % 14);
    F(X, x, y, 1, 1, C3[n % 5]);
  }
  for (let n = 0; n < 14; n++) F(X, 230 + ((n * 29) % 70), 50 + ((n * 7) % 8), 1, 1, C3[(n + 2) % 5]);
  F(X, 96, 118, 5, 2, "#ff2bd6");
  F(X, 97, 117, 3, 1, "#ff6fd0");
  F(X, 186, 117, 4, 3, "#3ddc97");
  // sapato perdido perto da arara
  F(X, 300, 54, 5, 2, "#e0103a");
  F(X, 304, 52, 1, 3, "#e0103a");
  F(X, 300, 55, 1, 2, "#8a0a20");
  // caixa de som (canto direito), com sombra e tela de tecido
  X.save();
  X.globalAlpha = 0.4;
  F(X, 302, 160, 18, 2, "#05000c");
  X.restore();
  F(X, 304, 139, 15, 21, "#0a0412");
  F(X, 305, 140, 13, 19, "#2a1a3a");
  F(X, 305, 140, 13, 1, "#5a4a6a");
  F(X, 305, 140, 1, 19, "#3a2a4a");
  [[311, 146, 3], [311, 154, 4]].forEach(([x, y, r]) => {
    for (let a = 0; a < 24; a++) F(X, Math.round(x + Math.cos(a / 3.82) * r), Math.round(y + Math.sin(a / 3.82) * r), 1, 1, "#6a5a7a");
    F(X, x - 1, y - 1, 2, 2, "#1a0a26");
  });
  W.block(19, 9, 1, 1);
  qlBoard(X);
  qlMural(X);
}
// placa dourada do Mural da Fama (entre o quadro do elenco e o letreiro): rosto da última campeã
function qlMural(X) {
  F(X, 208, 13, 16, 22, "#7a5200");
  F(X, 209, 14, 14, 20, "#ffd24a");
  F(X, 210, 15, 12, 18, "#4a0a33");
  // coroa
  F(X, 212, 17, 8, 2, "#ffd24a");
  F(X, 212, 16, 1, 1, "#ffd24a");
  F(X, 215, 15, 2, 2, "#ffd24a");
  F(X, 219, 16, 1, 1, "#ffd24a");
  F(X, 215, 17, 2, 1, "#e0103a");
  let q = null,
    n = 0;
  try {
    const l = typeof muralList == "function" ? muralList() : [];
    q = l[0];
    n = l.length;
  } catch (e) {}
  if (q && typeof sprC == "function") {
    try {
      X.drawImage(sprC(q, 0, 0, null), 6, 2, 20, 22, 211, 20, 10, 11);
    } catch (e) {}
  } else {
    F(X, 213, 21, 6, 6, "#2a0620");
    F(X, 212, 27, 8, 4, "#2a0620");
  }
  // uma estrelinha por coroa já entregue (até 5)
  for (let k = 0; k < Math.min(5, n); k++) F(X, 211 + k * 2, 32, 1, 1, "#fff6c0");
}
// ---------- WERK ROOM 3.11: quadro do elenco vivo, luz de estúdio e varal de lâmpadas ----------
// O quadro de cortiça mostra a temporada de verdade: uma foto por queen; quem apagou a luz fica
// em preto e branco com um X, quem já venceu desafio ganha estrela, a sua foto tem alfinete rosa.
function qlBoard(X) {
  if (typeof S == "undefined" || !S || !S.qs || typeof sprC != "function") return;
  const cast = S.qs.concat(S.elo || []).filter((i, k, a) => Q[i] && a.indexOf(i) == k).sort((a, b) => a - b);
  if (!cast.length) return;
  // limpa a cortiça (tira as fotos fixas antigas)
  F(X, 163, 14, 42, 18, "#b5651d");
  for (let n = 0; n < 30; n++) F(X, 164 + ((n * 13) % 40), 15 + ((n * 7) % 16), 1, 1, "#9a5418");
  const cols = Math.ceil(cast.length / 2),
    cw = Math.floor(42 / cols),
    pw = Math.max(5, cw - 1),
    x0 = 163 + Math.floor((42 - cols * cw) / 2) + Math.floor((cw - pw) / 2);
  cast.forEach((i, k) => {
    const x = x0 + (k % cols) * cw,
      y = 15 + Math.floor(k / cols) * 9,
      out = (S.elo || []).includes(i),
      won = S.hist && S.hist[i] && S.hist[i].includes("WIN");
    F(X, x, y, pw, 8, out ? "#bdb6c4" : "#f4eef4");
    try {
      const c = sprC(Q[i], 0, 0, null);
      X.save();
      if (out) X.filter = "grayscale(1) brightness(.75)";
      X.drawImage(c, 6, 2, 20, 22, x + 1, y + 1, pw - 2, 6);
      X.restore();
    } catch (e) {}
    if (out) {
      for (let d = 0; d < 6; d++) {
        F(X, x + 1 + Math.round((d * (pw - 3)) / 5), y + 1 + d, 1, 1, "#e0103a");
        F(X, x + pw - 2 - Math.round((d * (pw - 3)) / 5), y + 1 + d, 1, 1, "#e0103a");
      }
    }
    F(X, x + Math.floor(pw / 2), y - 1, 1, 2, i === S.me ? "#ff2bd6" : "#e0103a");
    if (won && !out) {
      F(X, x + pw - 2, y + 6, 3, 1, "#ffd24a");
      F(X, x + pw - 1, y + 5, 1, 3, "#ffd24a");
    }
  });
}
// vinheta (cantos mais escuros, centro mais vivo) — desenhada uma vez e reaproveitada
let QL_VIG = null;
function qlVig() {
  if (QL_VIG) return QL_VIG;
  QL_VIG = document.createElement("canvas");
  QL_VIG.width = 320;
  QL_VIG.height = 192;
  const g = QL_VIG.getContext("2d"),
    r = g.createRadialGradient(160, 110, 60, 160, 110, 210);
  r.addColorStop(0, "rgba(5,0,12,0)");
  r.addColorStop(1, "rgba(5,0,12,0.42)");
  g.fillStyle = r;
  g.fillRect(0, 0, 320, 192);
  return QL_VIG;
}
// feixes de luz do teto, poças de luz andando pelo piso e o varal de lâmpadas
function qlLights(X, t, W) {
  const mo = typeof CFG == "undefined" || CFG.motion !== false,
    tt = mo ? t : 0;
  // três refletores de estúdio (balançam devagar)
  [
    [150, 144 + Math.sin(tt * 0.35) * 14, 104, "#ffe9f4", 0.085],
    [276, 280 + Math.sin(tt * 0.5 + 1) * 6, 120, "#ff9bf0", 0.08],
    [52, 40 + Math.sin(tt * 0.3 + 2) * 10, 150, "#9fd8ff", 0.07],
  ].forEach(([x0, x1, y1, c, a]) => cone(X, x0, x1, y1, 3, 26, c, a * (0.85 + 0.15 * Math.sin(tt * 1.3 + x0))));
  // poças coloridas passeando pelo piso
  glow(X, 160 + Math.cos(tt * 0.21) * 90, 120 + Math.sin(tt * 0.33) * 40, 34, "#ff2bd6", 0.07);
  glow(X, 160 + Math.cos(tt * 0.17 + 3) * 100, 110 + Math.sin(tt * 0.27 + 1) * 45, 30, "#2fd4c4", 0.06);
  // varal de lâmpadas pendurado no alto da parede (acende em onda)
  [
    [158, 226],
    [226, 318],
  ].forEach(([a, b], sp) => {
    const n = Math.round((b - a) / 7);
    for (let k = 0; k <= n * 3; k++) {
      const u = k / (n * 3),
        x = a + (b - a) * u,
        y = 1 + Math.sin(u * Math.PI) * 5;
      F(X, Math.round(x), Math.round(y), 1, 1, "#3a1a4a");
    }
    for (let k = 1; k < n; k++) {
      const u = k / n,
        x = Math.round(a + (b - a) * u),
        y = Math.round(2 + Math.sin(u * Math.PI) * 5),
        c = ["#ff2bd6", "#ffd24a", "#2fd4c4", "#ff7a4d", "#b07aff"][(k + sp * 2) % 5],
        on = Math.sin(tt * 3 - (k + sp * n) * 0.7) > -0.2;
      F(X, x, y, 2, 2, on ? c : shd(c, -2));
      if (on) glow(X, x + 1, y + 1, 5, c, 0.3);
    }
  });
}


// ---------- desenho animado (atrás das queens) ----------
{
  const fw0 = fxWerk;
  fxWerk = function (X, t, W) {
    fw0.apply(this, arguments);
    try {
      if (W && W.cfg && W.cfg.kind == "werk") qlFxWerk(X, t, W);
    } catch (err) {
      console.error(err);
    }
  };
}
function qlFxWerk(X, t, W) {
  const party = QL.party > 0,
    fx = QL.fx;
  qlLights(X, t, W);
  // brilho que atravessa o espelho
  const sw = (t % 6) / 1.4;
  if (sw < 1 || (fx.espelho != null && t - fx.espelho < 1)) {
    const p = fx.espelho != null && t - fx.espelho < 1 ? t - fx.espelho : sw;
    X.save();
    X.beginPath();
    [34, 80, 126].forEach((c) => X.rect(c - 15, 7, 30, 18));
    X.clip();
    X.globalAlpha = 0.35;
    const x0 = 10 + p * 150;
    for (let y = 7; y < 25; y++) F(X, x0 + (25 - y) * 0.7, y, 4, 1, "#ffffff");
    X.restore();
  }
  // globo espelhado
  const gx = 154,
    gy = 11,
    spin = t * (party ? 6 : 1.5) + (fx.globo != null && t - fx.globo < 2 ? (2 - (t - fx.globo)) * 8 : 0);
  F(X, gx - 4, gy - 4, 9, 9, "#5a5a70");
  for (let yy = -4; yy <= 4; yy += 2)
    for (let xx = -4; xx <= 4; xx += 2) {
      if (xx * xx + yy * yy > 20) continue;
      const v = Math.sin(spin + xx * 0.9 + yy * 1.3);
      F(X, gx + xx, gy + yy, 2, 2, v > 0.6 ? "#ffffff" : v > 0 ? "#c8ccdc" : "#8a8aa0");
    }
  if (Math.sin(spin * 1.7) > 0.9) glow(X, gx + 2, gy - 2, 6, "#ffffff", 0.6);
  // luzes da festa varrendo o chão
  if (party || (fx.globo != null && t - fx.globo < 2)) {
    const C4 = ["#ff2bd6", "#2fd4c4", "#ffd24a", "#7b2cff", "#3ddc97"];
    for (let n = 0; n < 10; n++) {
      const a = spin * 0.5 + n * 0.63,
        x = 160 + Math.cos(a) * (60 + (n % 3) * 40),
        y = 120 + Math.sin(a * 1.3) * 50;
      glow(X, x, y, 12, C4[n % 5], 0.22);
      F(X, Math.round(x), Math.round(y), 2, 1, C4[n % 5]);
    }
    if (party) {
      X.save();
      X.globalAlpha = typeof CFG != "undefined" && !CFG.fx ? 0.04 : 0.05 + 0.03 * Math.sin(t * 4);
      F(X, 0, 32, 320, 160, C4[Math.floor(t * 2) % 5]);
      X.restore();
      // caixa de som pulsando
      const k = Math.abs(Math.sin(t * 9));
      glow(X, 311, 150, 10 + k * 8, "#ff2bd6", 0.3);
      for (let r = 0; r < 2; r++) {
        const rr = 6 + ((t * 20 + r * 8) % 16);
        X.save();
        X.globalAlpha = Math.max(0, 0.5 - rr / 30);
        X.strokeStyle = "#ffd24a";
        X.beginPath();
        X.arc(311, 150, rr, Math.PI * 0.6, Math.PI * 1.4);
        X.stroke();
        X.restore();
      }
    }
  }
  F(X, 316, 157, 1, 1, party ? (Math.floor(t * 6) % 2 ? "#3ddc97" : "#ff2bd6") : "#3ddc97");
  // holofote no tablado sobre quem ensaia
  W.ents.forEach((e) => {
    const a = QL.act[e.id];
    if (a && a.st == "do" && (a.k == "ensaio" || (a.k == "danca" && e.x > 236))) cone(X, e.x + Math.sin(t) * 6, e.x, e.y, 3, 13, a.k == "danca" ? P(["#ff2bd6", "#2fd4c4", "#ffd24a"]) : "#ffe9f4", 0.12);
    if (a && a.st == "do" && a.k == "jogar") glow(X, e.x + 10, e.y - 30, 14, "#2fd4c4", 0.18 + 0.1 * Math.sin(t * 9));
    if (a && a.st == "do" && a.k == "taro") {
      [[-7, 0, "#e8dcff"], [-2, 2, "#ffd24a"], [3, 0, "#e8dcff"]].forEach(([dx, dy, c]) => {
        F(X, e.x + dx, e.y + 4 + dy, 4, 5, "#2a0a40");
        F(X, e.x + dx, e.y + 4 + dy, 3, 4, c);
      });
      glow(X, e.x, e.y + 6, 10, "#b07aff", 0.2);
    }
  });
  // poeira de glitter flutuando na luz
  for (let n = 0; n < 14; n++) {
    const x = (n * 53 + Math.sin(t * 0.4 + n) * 18 + t * 3) % 320,
      y = 40 + ((n * 37 + t * (4 + (n % 3))) % 140),
      a = Math.sin(t * 2.3 + n * 1.7);
    if (a < 0.2) continue;
    X.globalAlpha = a * 0.7;
    F(X, Math.round(x), Math.round(y), 1, 1, ["#ffffff", "#ffd24a", "#ff9bf0"][n % 3]);
    X.globalAlpha = 1;
  }
  // brilhos piscando no tapete e no chão
  for (let n = 0; n < 9; n++) {
    const x = 70 + ((n * 61) % 150),
      y = 66 + ((n * 43) % 60),
      v = Math.sin(t * 3 + n * 2.1);
    if (v > 0.85) {
      F(X, x, y - 1, 1, 3, "#ffffff");
      F(X, x - 1, y, 3, 1, "#ffffff");
    }
  }
  // cabides balançando quando a arara foi usada
  const ar = fx.p224;
  if (ar != null && t - ar < 1.6) {
    const k = (1.6 - (t - ar)) / 1.6;
    for (let n = 0; n < 9; n++) {
      const x = 229 + n * 8 + Math.round(Math.sin(t * 14 + n) * 2 * k);
      X.globalAlpha = 0.5 * k;
      F(X, x, 38, 6, 1, "#ffffff");
      X.globalAlpha = 1;
    }
  }
  // letreiro neon pisca forte ao toque
  if (fx.neon != null && t - fx.neon < 1) glow(X, 266, 15, 50, "#ff2bd6", 0.4 * (1 - (t - fx.neon)));
}
// ---------- desenho na frente das queens ----------
function qlTopWerk(X, t, W) {
  W.ents.forEach((e) => {
    const a = QL.act[e.id];
    if (!a || a.st != "do" || e.hid) return;
    const x = Math.round(e.x),
      y = Math.round(e.y - (e.jy || 0));
    if (a.k == "selfie") {
      F(X, x + 6, y - 42, 3, 5, "#12031c");
      F(X, x + 7, y - 41, 1, 3, "#7fd8ff");
    } else if (a.k == "roteiro") {
      F(X, x - 3, y - 33, 6, 7, "#f4eef4");
      F(X, x - 2, y - 31, 4, 1, "#8a7a9a");
      F(X, x - 2, y - 29, 3, 1, "#8a7a9a");
    } else if (a.k == "lanche" && e.sfr == 3) F(X, x + (e.dir == 1 ? -4 : 2), y - 44, 2, 2, "#6a3a20");
    else if (a.k == "chorar") {
      F(X, x + (e.dir == 1 ? -7 : 4), y - 34, 3, 3, "#ffffff");
    }
  });
  // poeira na frente (profundidade)
  for (let n = 0; n < 5; n++) {
    const x = (n * 71 + t * (6 + n)) % 330 - 5,
      y = 60 + ((n * 41 + Math.sin(t * 0.7 + n) * 10) % 120),
      a = 0.25 + 0.2 * Math.sin(t * 1.7 + n);
    X.globalAlpha = a;
    F(X, Math.round(x), Math.round(y), 2, 2, ["#ffe9f4", "#ffd24a", "#c9b0ff"][n % 3]);
  }
  X.globalAlpha = 1;
  // 4.0: treliça de luz no teto (primeiro plano)
  if (typeof s4TopWerk == "function") s4TopWerk(X, t, W);
  // sombra suave na borda de baixo (primeiro plano)
  X.save();
  const g = X.createLinearGradient(0, 178, 0, 192);
  g.addColorStop(0, "rgba(5,0,12,0)");
  g.addColorStop(1, "rgba(5,0,12,0.35)");
  X.fillStyle = g;
  X.fillRect(0, 178, 320, 14);
  X.restore();
  X.drawImage(qlVig(), 0, 0);
}

// ---------- BASTIDORES (lounge): queens vivas mesmo sentadas no lugar ----------
function qlUntCfg(cfg) {
  const t0 = cfg.tick;
  cfg.tick = (W, dt) => {
    if (t0) t0(W, dt);
    try {
      const me = W.me;
      W.ents.forEach((e) => {
        if (e.me || typeof e.id != "number") return;
        if (e.d0 == null) {
          e.d0 = e.dir;
          e.qph = R(0, 6);
        }
        e.qph += dt;
        const near = me && Math.hypot(e.x - me.x, e.y - me.y) < 34;
        if (near) {
          e.dir = me.x < e.x - 4 ? 1 : me.x > e.x + 4 ? 2 : me.y > e.y ? 0 : 3;
          e.sfr = S.rel[e.id] >= 600 ? 3 : 0;
          return;
        }
        const s = e.qph % 7;
        // brinda, conta história com as mãos, olha em volta
        e.sfr = s < 0.6 ? 3 : s > 4 && s < 5.2 ? 4 : 0;
        e.dir = s > 5.6 && s < 6.4 ? (e.x < 160 ? 2 : 1) : e.d0;
        if (s < dt) W.parts.push({ x: e.x + 6, y: e.y - 38, vx: 0, vy: -8, l: 0.8, c: "#ffd6f6" });
      });
    } catch (err) {
      console.error(err);
    }
  };
}
{
  const fu0 = fxUnt;
  fxUnt = function (X, t, W) {
    fu0.apply(this, arguments);
    try {
      if (W && W.cfg && W.cfg.kind == "unt") qlFxUnt(X, t);
    } catch (err) {
      console.error(err);
    }
  };
}
function qlFxUnt(X, t) {
  // velas na mesinha
  [[151, 104], [167, 104]].forEach(([x, y], n) => {
    const f = Math.sin(t * 13 + n * 3) > 0;
    F(X, x, y - 1, 1, 1, f ? "#ffd24a" : "#ff9a3a");
    glow(X, x, y, 9 + Math.sin(t * 7 + n) * 2, "#ffb860", 0.3);
  });
  // brilho correndo pelas garrafas da prateleira
  const gx = 20 + ((t * 60) % 300);
  glow(X, gx, 8, 6, "#ffffff", 0.35);
  glow(X, (gx + 150) % 320, 19, 6, "#ffffff", 0.3);
  // bokeh flutuando
  for (let n = 0; n < 7; n++) {
    const x = (n * 47 + t * (4 + n)) % 320,
      y = 40 + ((n * 29 + Math.sin(t * 0.5 + n) * 12) % 50);
    glow(X, x, y, 7, ["#ff2bd6", "#ffd24a", "#4a8cff", "#3ddc97"][n % 4], 0.12);
  }
  // luz de boate varrendo o chão
  cone(X, 160, 160 + Math.sin(t * 0.35) * 110, 150, 2, 24, "#ff4fd8", 0.05);
  cone(X, 160, 160 - Math.sin(t * 0.3 + 1) * 110, 150, 2, 24, "#4a8cff", 0.04);
}

// ---------- CAMARIM: espelhos com brilho e glitter no ar ----------
{
  const fc0 = fxCam;
  fxCam = function (X, t, W) {
    fc0.apply(this, arguments);
    try {
      if (W && W.cfg && W.cfg.kind == "cam") qlFxCam(X, t);
    } catch (err) {
      console.error(err);
    }
  };
}
function qlFxCam(X, t) {
  [[18, 3], [130, 3], [242, 3]].forEach(([x, y], n) => {
    const p = ((t + n * 1.3) % 5) / 1.2;
    if (p < 1) {
      X.save();
      X.beginPath();
      X.rect(x + 3, y + 3, 54, 14);
      X.clip();
      X.globalAlpha = 0.4;
      const x0 = x - 6 + p * 70;
      for (let yy = y + 3; yy < y + 17; yy++) F(X, x0 + (y + 17 - yy) * 0.6, yy, 3, 1, "#ffffff");
      X.restore();
    }
    glow(X, x + 30, y + 30, 40, "#ffe0f0", 0.07);
  });
  for (let n = 0; n < 12; n++) {
    const x = (n * 61 + Math.sin(t * 0.5 + n) * 14 + t * 2) % 320,
      y = 40 + ((n * 31 + t * (3 + (n % 4))) % 140),
      a = Math.sin(t * 2 + n * 1.9);
    if (a < 0.25) continue;
    X.globalAlpha = a * 0.75;
    F(X, Math.round(x), Math.round(y), 1, 1, ["#ffffff", "#ffd24a", "#ff9bf0"][n % 3]);
    X.globalAlpha = 1;
  }
}
