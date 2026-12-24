// 12.0 · O PAINEL DOS JURADOS COMO ELE MERECE
// =====================================================================
// Ordem: equipes (nota coletiva e contribuições) → salvas → cada avaliada tem o seu momento → vencedora → risco.
// O momento de cada queen: ela vem sozinha para a luz → o telão mostra o que ela fez → UM jurado comenta →
// ela reage → um segundo jurado fala só quando tem algo diferente a dizer → a leitura do júri.
// Os três jurados não falam igual: Tia Brilho é técnica, Dona Lacre é exigente, Zeca Strass é engraçado.
// Toda fala nasce de um fato da semana (j17Fatos); nenhuma se repete na temporada enquanto houver outra.
// A troca de passo é sempre da jogadora (ritmo17.js); aqui só se marca { auto: 1 } no que é suspense.
// =====================================================================
const J17J = { b: ["Tia Brilho", "a técnica", 3], l: ["Dona Lacre", "a exigente", 2], z: ["Zeca Strass", "o debochado", 1] };
// que tipo de prova foi
const J17T = [[/imita|comedy|roast|veneno/i, "hum"], [/acting|novela|terror|comercial/i, "atu"], [/musical|samba|talento/i, "dan"], [/makeover|fam[ií]lia/i, "mak"], [/./, "cos"]];
const j17Tipo = () => J17T.find(([r]) => r.test(ce().t + (ce().tag || "")))[1];
const J17L = {
  hum: {
    bom: {
      b: ["Você esperou a risada acabar antes de seguir. Quase ninguém faz isso.", "Três piadas, três ritmos diferentes. Isso é técnica, {n}."],
      l: ["Eu não rio fácil. Hoje eu ri. Não se acostume.", "Veneno na dose certa. Nem uma gota no chão."],
      z: ["Eu ri tanto que o meu bigode saiu do lugar, e eu nem uso bigode.", "{n}, eu quero essa piada escrita na minha lápide."],
    },
    ruim: {
      b: ["Você pisou na própria piada. Faltou uma pausa ali.", "A ideia era boa. A frase tinha dez palavras a mais."],
      l: ["Eu ouvi o ar-condicionado, {n}. Isso nunca é bom sinal.", "Você riu antes da gente. E riu sozinha."],
      z: ["Eu procurei a piada até embaixo da mesa. Achei um chiclete.", "Foi tão silencioso que eu ouvi o meu boleto vencendo."],
    },
  },
  atu: {
    bom: {
      b: ["Você ouviu a colega antes de responder. Atuar é isso.", "O olhar chegou antes da fala. Muito bem feito."],
      l: ["Eu acreditei em você. Eu não acredito nem na previsão do tempo.", "Chorou sem borrar. Respeito."],
      z: ["Me liga quando sair o próximo capítulo. Eu preciso saber quem é o pai.", "Esse drama todo e ninguém foi parar no hospital? Que elegância."],
    },
    ruim: {
      b: ["Todas as falas saíram no mesmo volume. A cena pedia curvas.", "Você se perdeu da marca, e a cena se perdeu de você."],
      l: ["Eu vi você decorando a fala. Durante a cena.", "Isso foi um texto lido em voz alta, {n}."],
      z: ["A porta do cenário estava mais emocionada que você.", "Eu já vi mais tensão em fila de padaria."],
    },
  },
  dan: {
    bom: {
      b: ["Braço, quadril e boca no mesmo tempo. Não é sorte, é ensaio.", "Você terminou os passos. As outras só passaram por eles."],
      l: ["Quando você entrou, eu parei de olhar para o resto do palco.", "Finalmente alguém que não conta os passos com a boca."],
      z: ["Eu cansei só de assistir. E eu estava sentado.", "Se isso era ensaio, eu tenho medo do dia em que você se soltar."],
    },
    ruim: {
      b: ["Você chegou meio tempo atrasada em todas as viradas.", "O passo estava certo. O corpo não acreditou nele."],
      l: ["Você dançou para o chão. Ele não vota, {n}.", "Você estava no palco. Só faltou estar no número."],
      z: ["A coreografia foi para a direita e você foi para a vida.", "Teve uma hora ali que eu achei que você procurava uma lente de contato."],
    },
  },
  cos: {
    bom: {
      b: ["O acabamento está limpo até onde a câmera não chega.", "O caimento é seu. Essa peça foi feita em cima do seu corpo."],
      l: ["Eu procurei um fio solto. Não achei, e isso me irritou.", "Isso é uma peça. O resto da noite foi pano."],
      z: ["Eu usaria. Não me serviria, mas eu usaria.", "Se pegar fogo no estúdio, eu salvo essa roupa primeiro."],
    },
    ruim: {
      b: ["A barra está torta e o fecho não aguenta outra passarela.", "A silhueta sumiu no meio de tanta ideia."],
      l: ["Cola quente não é acabamento, {n}. É confissão.", "A roupa está usando você."],
      z: ["Eu vi um pedaço da minha cortina passar por aqui?", "Metade desse look está desfilando. A outra metade ainda está no ateliê."],
    },
  },
  mak: {
    bom: {
      b: ["Dá para ver o mesmo traço nos dois rostos. Isso é parentesco.", "Você adaptou a sua técnica a outro rosto. É o mais difícil."],
      l: ["Você deixou alguém brilhar mais que você. É raro neste palco.", "Eu olhei para as duas e vi uma família. Pronto, falei."],
      z: ["Eu quase pedi autógrafo para a sua convidada.", "Mais um pouco e ela toma o seu lugar. Fica esperta."],
    },
    ruim: {
      b: ["A base parou no queixo. O pescoço ficou de fora da festa.", "Você maquiou o seu rosto em cima do dela."],
      l: ["Elas vieram juntas ou só pegaram o mesmo elevador?", "A sua convidada está com cara de quem quer ir embora."],
      z: ["Eu fiquei na dúvida de quem estava fazendo favor para quem.", "É tal mãe, tal vizinha do terceiro andar."],
    },
  },
};
const J17G = {
  pasBom: {
    b: ["Na passarela, você sabia onde estava cada luz.", "Pose no lugar, silhueta limpa: aula de passarela."],
    l: ["Você não desfilou. Você cobrou aluguel da passarela.", "Esse look entrou antes de você e saiu depois."],
    z: ["Eu esqueci de piscar. Estou com o olho seco.", "Que entrada! Eu quase levantei para ceder o lugar."],
  },
  pasRuim: {
    b: ["Na passarela, a pose veio antes de você chegar na luz.", "Você apressou o desfile. O look nem deu tempo de respirar."],
    l: ["Você atravessou a passarela como quem atravessa a rua.", "Passarela não é corredor, {n}."],
    z: ["Você desfilou como se tivesse deixado o feijão no fogo.", "Eu pisquei e você já tinha ido embora."],
  },
  temaFora: {
    b: ["O tema era {tema}. O look é bonito, mas é de outra festa.", "Faltou um elemento de {tema}. Bastava um."],
    l: ["Lindo. Para outra semana.", "Você leu o tema, {n}? Era curto."],
    z: ["Era {tema}. Você veio de “era o que tinha”.", "Amei o look. O tema mandou lembranças."],
  },
  temaBom: {
    b: ["Eu li {tema} da peruca ao sapato.", "Cor, tecido e forma contam a mesma história."],
    l: ["Você entendeu o tema melhor que quem inventou.", "Finalmente alguém que veio para {tema}."],
    z: ["Se {tema} tivesse carteirinha, a sua era a número um.", "Isso é tão {tema} que eu quase pedi ingresso."],
  },
  repetiu: {
    b: ["De novo {cat}. Você domina isso, então me mostra outra forma.", "Outra semana na mesma silhueta. Eu preciso ver o seu alcance."],
    l: ["Eu já vi esse look. Em você.", "Você tem um armário ou um uniforme?"],
    z: ["{cat} outra vez? Já pode batizar.", "Eu pisquei e voltei para o episódio anterior."],
  },
  ousou: {
    b: ["Era uma construção arriscada, e ela ficou em pé. Parabéns.", "Você saiu do fácil e o acabamento acompanhou."],
    l: ["Coragem com bom gosto. Eu não via isso faz tempo.", "Podia dar muito errado. Não deu."],
    z: ["Esse look é uma loucura. Quero dois.", "Eu não entendi nada desse look e amei tudo."],
  },
  errouRisco: {
    b: ["O look era ousado, mas a execução não segurou.", "Risco sem acabamento vira acidente."],
    l: ["Ousadia não é desculpa, {n}.", "Você pulou sem olhar. E não tinha água."],
    z: ["Você apostou tudo no vermelho. Deu bege.", "Foi corajoso. Meu tio também é, e está sempre engessado."],
  },
  salvou: {
    b: ["Sem você, essa equipe não terminava a prova.", "Você corrigiu a equipe em cena, sem parar o número."],
    l: ["Você carregou a equipe nas costas. De salto.", "Um palco cheio e uma trabalhando. Era você."],
    z: ["Você foi o bote salva-vidas desse naufrágio.", "Alguém dá uma medalha e uma massagem para essa mulher."],
  },
  destaque: {
    b: ["Na equipe, o olho ia sempre para você. E com razão.", "Você cresceu sem apagar as colegas."],
    l: ["Era trabalho de equipe, mas eu só decorei um nome.", "Você sabia a hora de aparecer. Anotem, meninas."],
    z: ["As outras estavam no show. Você era o show.", "Eu vim ver o grupo e saí fã de uma."],
  },
  sumiu: {
    b: ["Procurei a sua função na equipe e não encontrei.", "Dividir tarefa não é entregar a sua, {n}."],
    l: ["Você estava nessa equipe? É uma pergunta sincera.", "Trabalhar nos bastidores é uma escolha. Sumir é outra coisa."],
    z: ["Vou colar um cartaz: “Procura-se {n}, vista antes da prova”.", "Você se escondeu tão bem que merecia nota por isso."],
  },
  errou: {
    b: ["O erro foi justo na parte que dependia de você.", "A sua deixa atrasou, e a cena inteira atrasou junto."],
    l: ["Quem pede a parte grande responde por ela.", "A equipe confiou em você nessa hora. Nessa."],
    z: ["Foi um errinho. Do tamanho do palco.", "Aconteceu ao vivo, em alta definição, e eu vi três vezes."],
  },
  capBoa: {
    b: ["Cada uma na função certa. Isso é liderança.", "Você dirigiu sem gritar. Aparece no resultado."],
    l: ["Você mandou, e ninguém quis te matar. Impressionante.", "Uma capitã de verdade. Já era hora."],
    z: ["Essa capitã eu seguia até em grupo de família.", "Você organizou um monte de drag. A diplomacia precisa te conhecer."],
  },
  capRuim: {
    b: ["Faltou combinar quem fazia o quê. Isso era com você.", "A equipe entrou em cena sem plano."],
    l: ["Liderar não é escolher a melhor parte para si.", "O barco afundou, e o quepe era seu."],
    z: ["Você foi capitã daquele jeito: sobe todo mundo e boa sorte.", "Reunião demais, espetáculo de menos."],
  },
  mini: {
    b: ["Você venceu a mini e chegou à maxi sem plano.", "A vantagem da mini não apareceu aqui."],
    l: ["Você comemorou cedo.", "A mini foi sua. A noite, não."],
    z: ["De manhã, campeã. De noite, estatística.", "Você gastou toda a sorte antes do almoço."],
  },
  volta: {
    b: ["Semana passada você sofreu aqui. Olha a evolução.", "Você ouviu a crítica e trabalhou em cima dela."],
    l: ["Eu te dei bronca semana passada. Funcionou, de nada.", "Era essa {n} que eu estava esperando."],
    z: ["Voltou do fundo do poço com um balde de glitter.", "Quem te viu e quem te vê!"],
  },
};
// tópicos negativos: servem para o segundo jurado discordar de verdade
const J17NEG = { ruim: 1, pasRuim: 1, temaFora: 1, repetiu: 1, errouRisco: 1, sumiu: 1, errou: 1, capRuim: 1, mini: 1 };
// o que aconteceu com ela nesta semana, do mais marcante para o menos
function j17Fatos(i) {
  const Z = S.res,
    all = S.ord.filter((x) => Z[x]),
    md = (k) => all.reduce((a, x) => a + Z[x][k], 0) / all.length,
    dm = Z[i].m - md("m"),
    dr = Z[i].r - md("r"),
    L = [],
    add = (k, w) => L.push({ k, w: w + Math.random() * 0.7 }),
    t = S.t16 && S.t16.ep === S.ep && S.t16.i ? S.t16.i[i] : null,
    ante = (S.hist[i] || [])[S.ep - 1],
    bem = /WIN|HIGH|TOP2/.test(Z[i].p);
  add(dm >= 0 ? "bom" : "ruim", 1.6 + Math.min(3, Math.abs(dm) / 5));
  add(dr >= 0 ? "pasBom" : "pasRuim", 0.9 + Math.min(2.6, Math.abs(dr) / 5));
  if (t) {
    if (t.f && J17G[t.f]) add(t.f, 3.6);
    if (t.l) add(t.l == "boa" ? "capBoa" : "capRuim", 3.1);
  }
  const u = typeof m17De == "function" ? m17De(i) : null;
  if (u) {
    if (u.tema <= 0.42) add("temaFora", 2.9);
    else if (u.tema >= 0.86) add("temaBom", 1.5);
    if (u.rep >= 2) add("repetiu", 2.6);
    if (u.risco == 2) add(u.ok ? "ousou" : "errouRisco", 2.7);
  }
  if (S.mw === i && Z[i].p == "BOTTOM") add("mini", 3.4);
  if ((ante == "BOTTOM" || ante == "LOW") && bem) add("volta", 2.8);
  // quem está bem ouve primeiro o que fez de bom, e vice-versa
  L.forEach((x) => (x.w += !!J17NEG[x.k] == bem ? -1.8 : 0.6));
  return L.sort((a, b) => b.w - a.w);
}
function j17Fala(k, jz, i) {
  const B = (J17G[k] || J17L[j17Tipo()][k])[jz],
    u = (S.j17 = S.j17 || {}),
    L = B.filter((t) => !u[t]),
    t = P(L.length ? L : B),
    m = typeof m17De == "function" ? m17De(i) : null;
  u[t] = 1;
  return t
    .replace(/\{n\}/g, j5N(i))
    .replace(/\{tema\}/g, ce().ball && m && m.th ? m.th : ce().run)
    .replace(/\{cat\}/g, m ? m.cat.toLowerCase() : "a mesma forma")
    .replace(/^./, (c) => c.toUpperCase());
}
const J17RE = {
  bom: { vaidosa: "Eu sei. Mas pode repetir.", debochada: "Anota isso, produção.", misteriosa: "…Eu avisei.", festeira: "AAAH! Obrigada!", raiz: "Obrigada. De verdade.", doce: "Gente… eu vou chorar.", dramática: "Eu esperei a vida inteira por isso!", caótica: "QUEM? EU?" },
  ruim: { vaidosa: "Com todo respeito… discordo.", debochada: "Nossa. Boa noite para você também.", misteriosa: "Anotado.", festeira: "Ai… essa doeu.", raiz: "Entendi. Vou trabalhar.", doce: "Desculpa. Eu tentei.", dramática: "Isso foi uma facada!", caótica: "Em minha defesa, eu não ouvi nada." },
};
// ---------- telão: a queen em ação, dentro do cartão ----------
// movimentos por tipo de prova, para lembrar o que ela apresentou
const J17MV = { hum: [33, 4, 33, 3], atu: [4, 33, 0, 34], dan: [32, 33, 34, 30, 3], mak: [0, 33, 4, 0], cos: [10, 11, 12, 13, 14, 15, 16, 17] };
const J17FN = { hum: "#7a2a10", atu: "#14305a", dan: "#4a1468", mak: "#6a1a4a", cos: "#1a4a3a" };
function j17Telao(i, cv) {
  if (!cv || !cv.getContext || !R17.man) return;
  const X = cv.getContext("2d"),
    tp = j17Tipo(),
    M = J17MV[tp],
    t0 = performance.now(),
    q = () => {
      if (!cv.isConnected) return;
      const t = (performance.now() - t0) / 1000,
        cos = tp == "cos";
      X.fillStyle = J17FN[tp];
      X.fillRect(0, 0, 64, 76);
      for (let k = 0; k < 5; k++) (X.fillStyle = k % 2 ? "#ffffff10" : "#00000022"), X.fillRect(k * 14 - 4, 0, 7, 76);
      X.fillStyle = "#00000055";
      X.fillRect(0, 64, 64, 12);
      X.fillStyle = "#ffd24a";
      X.fillRect(0, 64, 64, 1);
      const s = sprC(Q[i], 0, M[Math.floor(t * (cos ? 7 : 2.4)) % M.length], i === S.me && !S.spec ? S.lk || null : null);
      X.drawImage(s, 16, Math.round(6 - (cos ? 0 : Math.abs(Math.sin(t * 5)) * 2)));
      X.fillStyle = "#0000001c"; // linhas de TV
      for (let y = Math.floor(t * 12) % 3; y < 76; y += 3) X.fillRect(0, y, 64, 1);
      requestAnimationFrame(q);
    };
  X.imageSmoothingEnabled = false;
  q();
}
// o nome do que ela veste
const j17Look = (i) => {
  try {
    return i === S.me && !S.spec ? (S.lk ? wdName(S.lk) : "") : (S.wd && S.wd.ep === S.ep && S.wd.nm[i]) || "";
  } catch (e) {
    return "";
  }
};
const j17Em = (i, em, o) => {
  const e = j5E(i);
  if (e) Object.assign(e, { em5: em }, o || {});
};
const j17Rel = (a, b) => {
  try {
    return b === S.me ? S.rel[a] - 450 : a === S.me ? 1 : qlQv(a, b);
  } catch (e) {
    return 0;
  }
};
// a ficha da posição: sem crítica nova (cada uma já ouviu a sua), só o motivo
function j17Ficha(i, tag, sub) {
  const Z = S.res[i],
    nt = Math.max(3, Math.min(10, (Z.t - 35) / 5.5)).toFixed(1),
    ns = [0, 1, 2, 3].map(() => Math.max(1, Math.min(10, +nt + R(-1.2, 1.2))).toFixed(1)),
    br = (v) => `<u><em style="width:${Math.max(5, Math.min(100, v))}%"></em></u>`;
  J5.k++;
  return `<div class="jc pop" data-q="${i}" data-t="${tag}" data-n="${ns.join(",")}">${av(Q[i], 56, tag == "WIN" || tag == "TOP2" ? 1 : tag == "BOTTOM" ? 2 : 0)}<div class=jcb><div><span class="pill ${tag}">${LB[tag] || tag}</span> <b>${Q[i].n}</b></div><div class=jbars><span>Prova</span>${br(Z.m)}<span>Passarela</span>${br(Z.r)}</div><p class=j17-pq>${sub || q16PqI(i)}</p></div></div>`;
}
const J17SL = { sim: "ENCANTOU", meio: "DIVIDIU", nao: "PREOCUPOU" };

// ---------- 1 · a revelação das equipes ----------
const J17F = { salvou: ["🛟", "Segurou a equipe"], destaque: ["⭐", "Puxou a equipe"], sumiu: ["👻", "Quase não apareceu"], errou: ["💥", "Errou na hora decisiva"], destoou: ["📉", "Ficou um passo atrás"], "": ["✔", "Fez a parte dela"], firme: ["💪", "Trabalho firme"], leve: ["🤏", "Discreta"] };
const j17Con = (i, k) => {
  const t = S.t16.i[i],
    f = J17F[t.f || (t.pf >= 60 ? "firme" : t.pf < 44 ? "leve" : "")] || J17F[""];
  return `<li class="${t.f || "ok"}" style="--k:${k}">${av(Q[i], 34, /salvou|destaque/.test(t.f) ? 1 : t.f ? 2 : 0)}<b>${j5N(i)}${i === S.me && !S.spec ? " (você)" : ""}</b><span>${f[0]} ${t.l == "boa" ? "Liderou bem" : t.l == "ruim" ? "A liderança falhou" : f[1]}</span>${eq16Bar(t.pf, S.t16.cor[S.tm[i]])}</li>`;
};
function j17Equipes(add) {
  const T = S.t16,
    dup = T.fmt == "dup",
    ks = eq16Ks().sort(() => Math.random() - 0.5),
    luz = (ids, c) =>
      S.qs.forEach((i) => {
        const e = j5E(i);
        if (e) Object.assign(e, ids.includes(i) ? { lit: c, la: 0.8, flt: null, tag: 1 } : { lit: null, tag: 0, flt: "brightness(.5) saturate(.7)", em5: "" });
      });
  add(2300, (el) => (j5Ph("As equipes"), ap(el, j5Mad(dup ? "Primeiro, as duplas. Juntas." : "Primeiro, o trabalho em equipe."))), { auto: 1 });
  ks.forEach((k) => {
    const ids = eq16De(k),
      r = T.r[k],
      v = eq16Ver(r.n),
      cor = T.cor[k],
      up = r.n >= 56,
      top = ids.slice().sort((a, b) => T.i[b].pf - T.i[a].pf);
    let card = null;
    const em = (s) => (card && card.querySelector ? card.querySelector(s) : null);
    // a equipe vem à frente e o júri lembra o que ela fez
    add(1700, (el) => {
      j5Hold("medium", 160, J5Y.front - 38, 1.2);
      j5Clear(160 - ids.length * 17, 160 + ids.length * 17, ids);
      j5Ord(ids, ids.map((_, z) => lineX(ids.length, z, dup ? 40 : 34)), J5Y.front);
      luz(ids, cor);
      ap(el, `<div class="pan pop j17-eq" style="--c:${cor}"><header><b>${eq16Nm(k)}</b><span class=j17-nt></span></header><p>${eq16Porque(k).replace(/^./, (c) => c.toUpperCase())}.</p><ul></ul></div>`);
      card = el.lastElementChild;
    }, { anim: 900 });
    // a nota coletiva, com a reação delas
    add(300, () => {
      const nt = em(".j17-nt");
      if (!nt) return;
      nt.innerHTML = `<em class="q16-v ${v[1]}">${v[0]}</em><strong>${eq16N10(eq16Vis(r.n))}</strong>`;
      typeof sfx == "function" && sfx(up ? "cheer" : "gasp");
      ids.forEach((i) => j17Em(i, up ? P(["🤩", "😄", "🙌"]) : P(["😬", "😟", "😶"]), { pose: up ? 3 : 0 }));
    }, { anim: 700 });
    // quem fez o quê, uma por vez, na mesma ficha; quem se destacou fica com a luz
    add(300, () => {
      const ul = em("ul");
      if (!ul) return;
      ul.innerHTML = top.map(j17Con).join("");
      ids.forEach((i) => j17Em(i, { salvou: "🌟", destaque: "🌟", sumiu: "🫥", errou: "😣" }[T.i[i].f] || "", { pose: 0 }));
      const s = top.find((i) => /salvou|destaque/.test(T.i[i].f)),
        e = s != null ? j5E(s) : null;
      if (!e) return;
      Object.assign(e, { lit: "#ffd24a", la: 1, pose: 3 });
      confetti(WD, 14, e.x - 20, e.x + 20, 60);
      j5Say(s, J17RE.bom[psT(s)] || "Obrigada!", 700);
    }, { anim: 500 + ids.length * 260 });
    add(200, () => {
      ids.forEach((i) => j17Em(i, "", { pose: 0, lit: null, tag: 0 }));
      j5Ord(ids, ids.map((i) => J5.bs[J5.all.indexOf(i)]), J5Y.mid);
    }, { auto: 1 });
  });
  // frente a frente: o que isso muda para cada uma
  add(700, (el) => {
    const s = eq16Ks().sort((a, b) => T.r[a].pos - T.r[b].pos);
    S.qs.forEach((i) => j17Em(i, "", { flt: null, lit: null, tag: 0 }));
    j5Ord(S.qs, J5.bs, J5Y.mid);
    j5Hold("wide", null, null, 1.2);
    ap(el, `<div class="pan pop j17-cp">${s.map((k, z) => `<div style="--c:${T.cor[k]};--k:${z}"><b>${z ? "" : "🏅 "}${eq16Nm(k)}</b>${eq16Bar(eq16Vis(T.r[k].n), T.cor[k])}<i>${eq16N10(eq16Vis(T.r[k].n))}</i></div>`).join("")}<p class=sm>${s.length > 1 && T.r[s[0]].n - T.r[s[1]].n < 4 ? "Foi por pouco. " : ""}A equipe puxa a nota de todas. Agora, cada uma responde por si.</p></div>`);
  }, { anim: 600 });
}

// ---------- 2 · o momento de cada uma ----------
function j17Momento(add, i, k, tot, casa) {
  const Fs = j17Fatos(i),
    f1 = Fs[0],
    neg = (f) => !!J17NEG[f.k],
    // o segundo jurado só entra se tiver o outro lado da história, ou de vez em quando
    f2 = Fs.slice(1).find((x) => neg(x) != neg(f1) && x.w > 1.3) || (Math.random() < 0.25 ? Fs[1] : null),
    // de preferência um jurado que ainda não gastou as falas sobre esse assunto
    novo = (z, k) => (J17G[k] || J17L[j17Tipo()][k])[z].some((t) => !(S.j17 || {})[t]),
    jz = ((L) => P(L.filter((z) => novo(z, f1.k)).length ? L.filter((z) => novo(z, f1.k)) : L))(Object.keys(J17J).filter((x) => x != J5.jz)),
    jz2 = P(Object.keys(J17J).filter((x) => x != jz)),
    sl = f2 && neg(f2) != neg(f1) ? "meio" : /WIN|HIGH|TOP2/.test(S.res[i].p) ? "sim" : "nao",
    lk = j17Look(i);
  J5.jz = jz;
  // as falas são escolhidas já aqui, para nenhuma se repetir na mesma noite
  const tx = { [f1.k]: j17Fala(f1.k, jz, i) };
  if (f2) tx[f2.k] = j17Fala(f2.k, jz2, i);
  let card = null;
  const reage = (n) => {
    j17Em(i, n ? P(["😟", "😶", "🥺"]) : P(["🥹", "😄", "🤩"]), { pose: n ? 0 : 3 });
    j5Say(i, J17RE[n ? "ruim" : "bom"][psT(i)] || "…", 1);
    if (!n) typeof sfx == "function" && sfx("clap");
    // as colegas também ouvem
    const o = P(S.qs.filter((x) => x !== i && j5E(x)));
    if (o == null) return;
    j17Em(o, j17Rel(o, i) > 0 ? (n ? "🥺" : "👏") : n ? "😏" : "🙄");
    setTimeout(() => j17Em(o, ""), 2600);
  };
  add(k ? 450 : 1000, (el) => {
    j5Ph(`${k + 1} de ${tot}`);
    casa.filter((x) => x !== i).forEach((x) => j17Em(x, "", { lit: null, tag: 0, pose: 0, flt: "brightness(.55) saturate(.75)" }));
    j5Clear(116, 204, [i]);
    j5To(i, 160, J5Y.front + 4, { lit: "#ffffff", la: 1, flt: null, tag: 1, em5: "", pose: 0 });
    j5Hold("medium", 160, J5Y.front - 34, 1.1);
    setTimeout(() => {
      const e = j5E(i);
      if (e && J5 && e.lit && e.y > J5Y.mid + 8) e.pose = 4;
    }, 1300);
    ap(el, `<div class="pan pop j17-m" data-j17="${i}"><canvas class=j17-tv width=64 height=76 aria-hidden=true></canvas><div class=j17-b><b class=j17-n>${Q[i].n}${i === S.me && !S.spec ? " <small>você</small>" : ""}</b>${lk ? `<p class=j17-lk>${lk[0].toUpperCase() + lk.slice(1).toLowerCase()}</p>` : ""}<div class=j17-f></div></div></div>`);
    card = el.lastElementChild;
    card && card.querySelector && j17Telao(i, card.querySelector("canvas"));
  }, { auto: 1 });
  const fala = (f, z, ult) =>
    add(f === f1 ? 1900 : 250, () => {
      const t = tx[f.k],
        b = card && card.querySelector && card.querySelector(".j17-f");
      if (!b) return;
      b.innerHTML = `<div class="j17-q pop">${av(JG[J17J[z][2]], 48, neg(f) ? 2 : 1)}<p><b>${J17J[z][0]}</b>“${t}”</p></div>`;
      setTimeout(() => J5 && b.isConnected && reage(neg(f)), 900);
      if (ult)
        setTimeout(() => {
          if (!b.isConnected || card.querySelector(".j17-s")) return;
          card.insertAdjacentHTML("beforeend", `<span class="j17-s ${sl}">${J17SL[sl]}</span>`);
          typeof sfx == "function" && sfx(sl == "sim" ? "win" : "hit");
        }, 1500);
    }, { anim: ult ? 1700 : 1000 });
  fala(f1, jz, !f2);
  if (f2) fala(f2, jz2, 1);
  // volta para o lugar
  add(150, () => {
    j17Em(i, "", { lit: null, tag: 0, pose: 0, flt: null });
    j5Ord(casa, casa.map((_, z) => lineX(casa.length, z, 40)), J5Y.mid);
  }, { auto: 1 });
}

// ---------- 3 · a noite inteira ----------
j5Judge = function () {
  gm("dock");
  const Z = S.res,
    AS = !!S.as,
    ord = S.ord.filter((i) => S.qs.includes(i) && Z[i]),
    by = (p) => ord.filter((i) => Z[i].p == p),
    shuf = (a) => a.slice().sort(() => Math.random() - 0.5),
    w = by("WIN")[0],
    highs = by("HIGH"),
    tops = AS ? by("TOP2") : (w != null ? [w] : []).concat(highs),
    safe = shuf(by("SAFE").concat(AS ? highs : [])),
    bts = by("BOTTOM").sort((a, b) => Z[a].t - Z[b].t),
    risk = by("LOW").concat(bts),
    aval = shuf(tops.concat(risk)),
    all = shuf(S.qs.slice()),
    AUTO = { auto: 1 };
  (S.cine = S.cine || {}).critEp = S.ep; // a cena de crítica avulsa repetiria o que o painel já disse
  J5 = { k: 0, all, back: [], mid: S.qs.slice(), bot: [], bs: all.map((_, k) => lineX(all.length, k, 30)), bo: [], bx: j5BX(), bsl: Math.random() < 0.5 ? [0, 1] : [1, 0] };
  A.innerHTML = `<div class=j5-hd><h2>⭐ Jurados</h2><p class="sub j5-ph" id=j5ph></p><div id=j5sc class=j5-sc hidden></div></div><div id=st></div><div class=c id=nb><button class="btn ghost sm" onclick=skip()>Pular ⏩</button></div>`;
  scene("j5", {}, 1);
  j5Hold("wide");
  const st = [],
    add = (ms, fn, o) => st.push([ms, fn, o]),
    mad = (ms, t, o, fx, sub) => add(ms, (el) => (ap(el, j5Mad(t, sub)), fx && fx(el)), o);
  mad(700, P(["Boa noite, queens. Eu vi tudo. Agora vocês vão ouvir.", "Queens, que semana. Vamos ao que interessa.", "Respirem, meninas. Os jurados não respiraram."]), AUTO);

  if (typeof eq16Tem == "function" && eq16Tem() && S.t16.r && S.t16.i) j17Equipes(add);

  // salvas: a lista cresce na mesma ficha, nada some
  if (safe.length) {
    mad(700, safe.length == 1 ? "Uma de vocês já pode respirar." : "Quando ouvir o seu nome, dê um passo atrás. Você está a salvo.", AUTO, () => j5Ph("As salvas"));
    safe.forEach((i, k) =>
      add(k ? 950 : 2600, (el) => {
        if (!k) ap(el, `<div class="pan pop j17-sv"><span class="pill SAFE">A SALVO</span><div></div></div>`);
        const c = el.lastElementChild,
          d = c && c.querySelector ? c.querySelector("div") : null;
        if (d) d.insertAdjacentHTML("beforeend", `<span class=pop>${av(Q[i], 40)}<b>${j5N(i)}</b></span>`);
        j17Em(i, "😌", { tag: 1, pose: 3, lit: "#ffffff", la: 0.5 });
        j5Say(i, P(J5R.safe));
        setTimeout(() => {
          if (!J5 || !j5E(i)) return;
          j17Em(i, "", { pose: 0 });
          j5Rm(J5.mid, i);
          J5.back.push(i);
          j5BackJoin([i]);
        }, 750);
      }, k < safe.length - 1 ? AUTO : { anim: 900 }),
    );
  }

  // cada avaliada tem o seu momento
  if (aval.length) {
    mad(700, aval.length > 2 ? "Quem ficou é uma das melhores ou uma das piores da noite." : "Vamos falar com vocês.", { anim: 700 }, () => j5Ord(aval, aval.map((_, z) => lineX(aval.length, z, 40)), J5Y.mid, { tag: 0 }));
    aval.forEach((i, k) => j17Momento(add, i, k, aval.length, aval));
  }

  // a vencedora
  if (tops.length) {
    const fxs = tops.map((_, k) => lineX(tops.length, k, 50));
    mad(700, AS ? `${j5Ns(shuf(tops))}: vocês são as duas melhores da semana.` : tops.length > 1 ? `${j5Ns(shuf(tops))}: vocês foram as melhores da noite.` : `${j5N(tops[0])}, venha até aqui.`, { anim: 700 }, () => {
      j5Ph("As melhores");
      risk.forEach((i) => j17Em(i, "", { flt: "brightness(.55) saturate(.75)" }));
      j5Clear(fxs[0] - 24, fxs[fxs.length - 1] + 24, tops);
      j5Ord(tops, fxs, J5Y.front, { em5: "🙏", lit: "#ffffff", la: 0.7, flt: null, tag: 1 });
      j5Hold("medium", 160, J5Y.front - 46, 1.5);
    });
    if (!AS && w != null) {
      if (tops.length > 1)
        add(300, (el) => {
          const h = "<h2>E a vencedora do desafio é…</h2>";
          ap(el, `<div class="pan pop j5-mad j5-roll">${h}</div>`);
          wFoc(h); // rufar de tambores (fx.js)
        }, AUTO);
      add(tops.length > 1 ? 2300 : 500, (el) => {
        j5Ph("A vencedora");
        j5Around(w, tops.filter((i) => i != w), 160, J5Y.front - 8, 62, { lit: null, em5: "👏" });
        j5To(w, 160, J5Y.front + 6, { lit: "#ffd24a", la: 1, em5: "👑", pose: 3 });
        const c = j17Ficha(w, "WIN");
        ap(el, c);
        wFoc(c); // cena de vitória
        try {
          confetti(WD, 30, 130, 190, 40);
        } catch (e) {}
      }, { anim: 900 });
      add(400, (el) => {
        const hs = tops.filter((i) => i != w);
        ap(el, j5Mad(hs.length ? `Parabéns, ${j5N(w)}! ${j5Ns(hs)}, ótimo trabalho. Podem voltar.` : `Parabéns, ${j5N(w)}! A semana é sua.`, hs.map((i) => `<span class="pill HIGH">ALTA</span> ${Q[i].n}`).join(" · ")));
        j5Say(w, (psP(w).win && P(psP(w).win)) || "Obrigada!", 1);
        hs.forEach((i, z) => j5Say(i, P(J5R.high), 900 + z * 700));
        setTimeout(() => {
          if (!J5) return;
          tops.forEach((i) => {
            J5.back.push(i);
            j5Rm(J5.mid, i);
            j17Em(i, i === w ? "👑" : "", { pose: 0 });
          });
          j5BackJoin(tops);
          j5Hold("wide", null, null, 1.8);
        }, 1700);
      }, { anim: 900 });
    } else if (AS) {
      shuf(tops).forEach((i) =>
        add(500, (el) => {
          const c = j17Ficha(i, "TOP2");
          ap(el, c);
          wFoc(c);
          J5.tx = J5.tx || {};
          const o = tops.filter((x) => x != i && J5.tx[x] != null)[0];
          J5.tx[i] = o != null ? J5TX.find((x) => x != J5.tx[o]) : J5TX[j5X(i) < 160 ? 0 : 1];
          j5Rm(J5.mid, i);
          j5To(i, J5.tx[i], J5Y.bot, { lit: "#ffd24a", la: 0.9, em5: "💄", tag: 1 });
        }, { anim: 700 }),
      );
      add(500, () => j5Hold("wide", null, null, 1.8), AUTO);
    }
  }

  // em risco
  if (risk.length) {
    mad(900, `${j5Ns(shuf(risk))}. ${risk.length > 2 ? "Vocês são as piores da noite." : "A noite não foi de vocês."}`, { anim: 800 }, () => {
      j5Ph("Em risco");
      risk.forEach((i) => j5Rm(J5.mid, i));
      j5Ord(risk, risk.map((_, k) => lineX(risk.length, k, 52)), J5Y.front, { em5: "😟", lit: "#ffffff", la: 0.45, flt: null, tag: 1, pose: 0 });
    });
    const toBot = (i, line) => {
      add(500, (el) => {
        ap(el, j5Mad(line));
        j17Em(i, "😨", { lit: "#9aa0ff", la: 1, tag: 1 });
      }, AUTO);
      add(1700, (el) => {
        const c = j17Ficha(i, "BOTTOM");
        ap(el, c);
        wFoc(c);
        const k = J5.bot.length,
          bx = J5.bx[J5.bsl[k % 2]],
          o = J5.bot[0] != null ? j5E(J5.bot[0]) : null;
        J5.bot.push(i);
        j5Rm(J5.mid, i);
        j5To(i, bx, J5Y.bot, { em5: "😰", lit: "#6a7bd8", la: 0.9, pose: 0 });
        const e = j5E(i);
        if (e && o && (o.x - e.x) * (o.x - bx) < 0) e.path.unshift([Math.round(o.x), J5Y.bot + 11]);
        j5Say(i, (psP(i) && psP(i).bottom && P(psP(i).bottom)) || P(J5R.bot), 500);
      }, { anim: 800 });
    };
    const toSafe = (i) => {
      add(500, (el) => {
        ap(el, j5Mad(`${j5N(i)}…`));
        j17Em(i, "🙏", { lit: "#ffffff", la: 1, tag: 1 });
      }, AUTO);
      add(1700, (el) => {
        const c = j17Ficha(i, "LOW", "A salvo. Por pouco.");
        ap(el, c);
        wFoc(c);
        j17Em(i, "😮‍💨");
        j5Say(i, P(J5R.low));
        setTimeout(() => {
          if (!J5) return;
          J5.back.push(i);
          j5Rm(J5.mid, i);
          j5BackJoin([i]);
        }, 1100);
      }, { anim: 800 });
    };
    if (bts.length && risk.length > 2) {
      toBot(bts[0], `${j5N(bts[0])}, você vai dublar.`);
      const rest = risk.filter((i) => i != bts[0]);
      mad(400, "Sobrou uma vaga no lip sync.", AUTO, () => {
        j5Ord(rest, rest.map((_, k) => lineX(rest.length, k, 60)), J5Y.front, { em5: "🙏", lit: "#ffffff", la: 0.8 });
        j5Hold("medium", 160, J5Y.front - 46, 1.8);
      });
      shuf(rest).forEach((i) => (Z[i].p == "BOTTOM" ? toBot(i, `${j5N(i)}… sinto muito. Você também vai dublar.`) : toSafe(i)));
    } else bts.forEach((i, k) => toBot(i, k ? `E você também, ${j5N(i)}.` : `${j5N(i)}, você vai dublar.`));
  }

  const bt = S.bt || bts;
  add(700, (el) => {
    j5Ph(AS ? "Lip Sync pelo Legado" : "Lip Sync de Sobrevivência");
    ap(el, j5Mad(AS ? `${j5Ns(S.ls)}, quem vencer esta dublagem escolhe quem sai: ${bt.map(j5N).join(" ou ")}.` : `${j5Ns(bt)}: uma de vocês fica. A outra apaga a luz.`));
    const pr = AS ? S.ls : bt,
      xs = pr.map(j5X);
    j5LsOrd(pr);
    j5Hold("medium", xs.length ? (Math.min(...xs) + Math.max(...xs)) / 2 : 160, J5Y.bot - 46, 1.8);
  }, AUTO);
  add(700, () => {
    $("#nb").innerHTML = `<button class=btn onclick=lsyn()>${AS ? "💄" : "💋"} Lip Sync</button>` + (typeof q16Btn == "function" ? q16Btn() : "") + (typeof scBtn == "function" ? scBtn() : "");
  });
  seq(st);
};
// o placar de notas só ocupa espaço quando existe nota para mostrar
{
  const f0 = j5ScSet;
  j5ScSet = function (q, ns) {
    const r = f0.apply(this, arguments),
      e = $("#j5sc");
    if (e) e.hidden = !ns;
    return r;
  };
}
