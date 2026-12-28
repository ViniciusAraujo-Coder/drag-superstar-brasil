// 11.0 · OS BASTIDORES: a noite depois da eliminação (o desenho da sala está em render/sala16.js)
// =====================================================================
// A jogadora anda pela sala, ouve conversas de graça e tem 4 "momentos" 🥂 por noite para gastar conversando.
//   FATOS      u16Fatos(i) junta o que aconteceu com cada queen hoje (resultado, equipe, última escolhida,
//              capitã, dublagem, quem ela perdeu). Toda fala e todo assunto nascem daí.
//   ASSUNTOS   u16Topicos(i) monta o que dá para falar com ELA, HOJE. Resposta muda com o temperamento.
//   A CENA     uma por noite (u16Escolhe): barraco, desabafo, aliança, fofoca, tensão, pazes, história boa
//              ou só um brinde. Barraco precisa de motivo e não se repete toda noite (S.u16h guarda as últimas).
//   DEPOIS     S.u16f: o que foi dito aqui volta no próximo episódio (ajuda, troco ou boato).
// Estado da noite: S.u16 = { ep, mom, ditos, log, cena, viu }. O painel de baixo é um só: u16Dlg.
// =====================================================================
const U16 = { dlg: null, sel: 0, tk: 0, cena: 0, cT: 0, ov: 0, par: null, emo: {}, tut: 0 };
const u16On = () => !!(typeof WD != "undefined" && WD && WD.cfg && WD.cfg.kind == "unt16" && S && S.u16);
const u16St = (i) => (S.res && S.res[i] ? S.res[i].p : "SAFE");
const u16Saiu = () => (S.ord || []).filter((i) => !S.qs.includes(i));
const u16N = (i) => (i === S.me ? "você" : nm1(i));
const u16Q = (a, b) => (a === S.me ? (S.rel[b] - 430) / 4 : b === S.me ? (S.rel[a] - 430) / 4 : qlQv(a, b));
// escolhe uma frase que ainda não saiu nesta temporada
function u16Um(id, L) {
  const M = (S.u16v = S.u16v || {}),
    u = (M[id] = (M[id] || []).filter((k) => k < L.length));
  let o = L.map((_, k) => k).filter((k) => !u.includes(k));
  if (!o.length) (o = L.map((_, k) => k).filter((k) => k !== u[u.length - 1])), (M[id] = []);
  const k = o.length ? P(o) : 0;
  M[id].push(k);
  return L[k];
}
const u16F = (s, o) => String(s).replace(/\{(\w)\}/g, (_, k) => (o && o[k] != null ? (typeof o[k] == "number" ? nm1(o[k]) : o[k]) : k == "m" ? nm1(S.me) : ""));

// ---------- 1 · o que aconteceu com ela hoje ----------
function u16Fatos(i) {
  const T = S.t16 && S.t16.ep === S.ep && S.t16.i ? S.t16 : null,
    p = u16St(i),
    f = { p, win: p == "WIN" || p == "TOP2", bot: p == "BOTTOM", low: p == "LOW", hi: p == "HIGH", luto: u16Saiu().find((x) => /ally|rom/.test(bdTie(i, x))) };
  if (T) {
    const t = T.i[i] || {},
      k = S.tm && S.tm[i];
    f.k = k;
    f.cap = T.caps && T.caps[k] === i ? (t.l == "ruim" ? "ruim" : t.l == "boa" ? "boa" : "ok") : null;
    f.lider = T.caps && T.caps[k] != null && T.caps[k] !== i ? T.caps[k] : null;
    f.ult = T.ult && T.ult.i === i ? T.ult.por : null;
    f.prim = T.prim && T.prim.i === i ? T.prim.por : null;
    f.fl = t.f || "";
    f.pf = t.pf || 50;
  }
  return f;
}

// ---------- 2 · as falas, por temperamento ----------
const U16COMO = {
  win: {
    doce: ["Eu ainda tô tremendo, {m}. Liguei pra minha mãe e nenhuma das duas conseguiu falar."],
    raiz: ["Ganhar é bom. Mas eu penso é em quem saiu. Amanhã eu comemoro."],
    festeira: ["EU GANHEI, {m}! Se alguém apagar a luz eu brilho no escuro!"],
    dramática: ["Hoje eu fui a protagonista. Guarda esta data."],
    vaidosa: ["Surpresa? Eu não. Eu só estava esperando os jurados me alcançarem."],
    misteriosa: ["Eu sabia desde a manhã. Só não contei para não estragar."],
    debochada: ["Tô ótima, amor. A coroa pesa um pouco, mas eu treinei pescoço."],
    caótica: ["Ganhei! Não sei como! Alguém gravou? Eu fechei os olhos na metade!"],
  },
  bot: {
    doce: ["Eu fiz a mala na cabeça, sabe? Já tinha dobrado tudo. E aí falaram o meu nome para ficar."],
    raiz: ["Dublei com o que eu tinha. Não quero passar por isso de novo."],
    festeira: ["Tô rindo pra não chorar. Me dá esse copo aí."],
    dramática: ["Eu olhei a morte nos olhos hoje, {m}. Ela usava paetê."],
    vaidosa: ["Prefiro não falar de hoje. Fala do meu cabelo."],
    misteriosa: ["Quem volta de lá volta diferente. Você vai ver."],
    debochada: ["Quase fui. Imagina o tédio que ia ser isto aqui sem mim."],
    caótica: ["Eu esqueci metade da letra e ganhei mesmo assim! O que isso quer dizer?!"],
  },
  low: {
    doce: ["Foi por pouco. Fico repassando o que eu podia ter feito diferente."],
    raiz: ["Escapei. Mas escapar não é ganhar."],
    festeira: ["Salva! De raspão, mas salva. Raspão também conta."],
    dramática: ["Eles quase me enterraram viva. QUASE."],
    vaidosa: ["Eu, entre as piores? Foi a luz. Só pode ter sido a luz."],
    misteriosa: ["Um aviso. Eu costumo escutar avisos."],
    debochada: ["Entre as piores, eu? Tá. Vou fingir que não doeu, finge que acreditou."],
    caótica: ["Eu achei que estar embaixo era bom, tipo golfe. Não é!"],
  },
  hi: {
    doce: ["Falaram bem de mim! Queria ter gravado para ouvir antes de dormir."],
    raiz: ["Bom sinal. Mas elogio não paga conta. Semana que vem tem mais."],
    festeira: ["Quase, {m}! Senti o cheiro da vitória. Cheira a laquê."],
    dramática: ["Tão perto. Eu já tinha ensaiado o discurso."],
    vaidosa: ["Entre as melhores é o mínimo. Eu vim pelo primeiro lugar."],
    misteriosa: ["Ainda não era a hora. Mas ela está vindo."],
    debochada: ["Fui bem e não ganhei: a história da minha vida amorosa."],
    caótica: ["Foi bom, né? Eu tropecei duas vezes e disseram que era conceito!"],
  },
  safe: {
    doce: ["Tô bem. Só cansada. E você, comeu alguma coisa?"],
    raiz: ["Nem bem, nem mal. É o que mais me preocupa."],
    festeira: ["Tô salva e tem gelo. Noite perfeita."],
    dramática: ["“A salvo.” Duas palavras. Nenhum aplauso. Que vazio."],
    vaidosa: ["Os jurados nem me citaram. Eu montada assim e nem um “uau”?"],
    misteriosa: ["Quem passa despercebida enxerga melhor as outras."],
    debochada: ["A salvo, igual comida de avião: ninguém elogia, ninguém reclama."],
    caótica: ["Eu tô ótima! Perdi um cílio dentro do copo, mas ótima!"],
  },
};
// 23.x · All Stars: as duas do Top 2 venceram a semana; uma ganhou o batom no Lip Sync pelo Legado (asw), a outra não (ast2).
// Quem esteve em risco não dublou: ficou porque o nome dela não foi escrito no batom (asb).
Object.assign(U16COMO, {
  asw: {
    doce: ["Eu ganhei o batom e perdi o sono, {m}. Escrever aquele nome doeu em mim também."],
    raiz: ["Venci o lip sync, fiz a escolha. Não volto atrás. Mas não durmo feliz."],
    festeira: ["Venci o Legado! Mas não me pede para comemorar alto, tem gente chorando ali."],
    dramática: ["Eu segurei um destino nas mãos hoje, {m}. Nas MINHAS mãos."],
    vaidosa: ["Era óbvio que o batom ia ficar comigo. A parte difícil foi escolher o nome."],
    misteriosa: ["Todo mundo quer saber por que eu escrevi aquele nome. Ninguém vai saber."],
    debochada: ["Ganhei o batom. Agora metade da sala me ama e a outra metade finge."],
    caótica: ["Eu venci o lip sync e na hora do batom tremi tanto que quase escrevi o meu nome!"],
  },
  ast2: {
    doce: ["Eu venci a semana, {m}. Só não venci a dublagem. Tá tudo bem… quase."],
    raiz: ["Top 2 é Top 2. O batom ficou com ela hoje; semana que vem eu busco."],
    festeira: ["Fui uma das melhores da semana! Perdi o lip sync, mas ganhei o salão."],
    dramática: ["Eu tinha o discurso pronto para quando segurasse o batom. Guardei para a próxima."],
    vaidosa: ["Perder o lip sync para ela? Foi a música. Eu ainda sou a melhor da semana."],
    misteriosa: ["Não ganhei o batom. E talvez tenha sido melhor assim: não tenho sangue nas mãos."],
    debochada: ["Venci a semana e fiquei sem o batom. Dei um presente para ela, né?"],
    caótica: ["Eu estava no Top 2! Dancei, rodei, perdi uma unha e o lip sync. Mas que semana!"],
  },
  asb: {
    doce: ["Eu fiquei olhando para o batom, {m}. Quando apareceu o outro nome, eu nem consegui respirar."],
    raiz: ["Não dependeu de mim. É isso que mais dói. Semana que vem eu não dou chance."],
    festeira: ["Fiquei! Alguém me deve um drink pelo susto."],
    dramática: ["O meu destino ficou nas mãos de outra queen. Nunca mais, {m}. Nunca mais."],
    vaidosa: ["Não escreveram o meu nome porque sabem o que iam perder. Simples."],
    misteriosa: ["Eu sei por que o meu nome não estava naquele batom. E ela sabe que eu sei."],
    debochada: ["Fiquei. Agora eu devo um favor, e eu odeio dever favor."],
    caótica: ["Eu fiquei? Eu fiquei! Alguém me lembra o que eu prometi lá no camarim?"],
  },
});
const u16AS = () => !!(S && S.as && !(typeof ce == "function" && ce().f));
// como ela reage a uma resposta sua: acertou o jeito de falar com ela, ou não
const U16RE = {
  doce: { boa: ["Obrigada, {m}. Eu precisava ouvir isso.", "Ai, vem cá. Abraço. Agora."], ruim: ["…Nossa. Eu não esperava isso de você.", "Tá. Eu vou ali pegar uma água."] },
  raiz: { boa: ["Gostei. Gente que fala olhando no olho.", "É isso. Obrigada por não enrolar."], ruim: ["Na minha terra isso tem nome, e não é bonito.", "Se era para me ajudar, não ajudou."] },
  festeira: { boa: ["É por isso que eu te adoro! Brinde!", "AMEI. Senta aqui, essa noite tá só começando."], ruim: ["Ih, cortou o clima, hein.", "Eita. Alguém pega leve com a bebida dela."] },
  dramática: { boa: ["Você… você me ENTENDE.", "Finalmente alguém com sensibilidade nesta casa."], ruim: ["Eu abro o meu coração e é ISSO que eu recebo?", "Vou lembrar dessa facada no meu livro."] },
  vaidosa: { boa: ["Você tem bom gosto. Pode ficar aqui do lado.", "Hum. Até que você observa bem."], ruim: ["Querida, com esse look, você não opina.", "Vou fingir que não ouvi. Pelo bem da minha pele."] },
  misteriosa: { boa: ["Você vê mais do que mostra. Gosto disso.", "Interessante. Vou guardar essa conversa."], ruim: ["Eu também sei esperar, {m}.", "Você acabou de me contar muito sobre você."] },
  debochada: { boa: ["HA! Tá, essa foi boa.", "Olha ela, afiada. Quem te ensinou, eu?"], ruim: ["Que fofa. Decorou isso no espelho?", "Amor, volta quando tiver graça."] },
  caótica: { boa: ["EXATAMENTE! Ninguém mais entende isso!", "Eu ia dizer a mesma coisa, só que gritando!"], ruim: ["Oi? Ah. Ah! Isso foi uma ofensa! Peraí, vou ficar brava.", "Doeu num lugar que eu nem sabia que tinha."] },
};
const u16Re = (i, ok) => u16F(u16Um("re" + (ok ? 1 : 0) + psT(i), (U16RE[psT(i)] || U16RE.doce)[ok ? "boa" : "ruim"]));
// quanto cada temperamento gosta de cada jeito de falar
const U16JT = {
  aco: { doce: 45, raiz: 28, festeira: 24, dramática: 50, vaidosa: 14, misteriosa: 8, debochada: -8, caótica: 28 },
  joc: { doce: 18, raiz: 12, festeira: 45, dramática: -22, vaidosa: -12, misteriosa: 6, debochada: 45, caótica: 48 },
  ver: { doce: -10, raiz: 42, festeira: -8, dramática: -30, vaidosa: -24, misteriosa: 38, debochada: 26, caótica: 10 },
  elo: { doce: 20, raiz: 8, festeira: 22, dramática: 38, vaidosa: 55, misteriosa: 6, debochada: 10, caótica: 24 },
  cut: { doce: -50, raiz: -40, festeira: -30, dramática: -60, vaidosa: -55, misteriosa: -36, debochada: -10, caótica: -20 },
};
const u16Jt = (i, j) => Math.round((U16JT[j][psT(i)] || 0) * R(0.85, 1.15) * (S.riv === i && U16JT[j][psT(i)] > 0 ? 0.6 : 1));

// ---------- 3 · efeitos ----------
// f: { rel:{i:d}, mo, fame, ally, qq:[a,b,d], mood:[i,k,x], brig, bx } (bonds6) + { fut, gr, paz, npr, npa, chr, riv, fim }
function u16Ef(f, i, frase) {
  const C = bdApply(f, { i: i == null ? S.me : i, k: "" });
  if (f.fut) {
    (S.u16f = S.u16f || []).push(Object.assign({ ep: S.ep }, f.fut));
    C.push(["ft", "🕰️ Isso volta no próximo episódio"]);
  }
  if (f.gr) bdS().gr.push(Object.assign({ b: S.me, ep: S.ep }, f.gr));
  if (f.chr) bdChr(f.chr[0], f.chr[1]);
  if (f.riv != null && bdIn(f.riv)) {
    S.riv = f.riv;
    delete S.ally[f.riv];
    C.push(["dn", `⚔️ ${nm1(f.riv)} agora é sua rival`]);
  }
  if (f.paz) {
    const [a, b] = f.paz;
    S.pr = (S.pr || []).filter((p) => !(p.includes(a) && p.includes(b)));
    if (a !== S.me && b !== S.me) qlQd(a, b, 45);
    if (S.riv === a || S.riv === b) if (f.paz.includes(S.me)) S.riv = null;
    C.push(["up", `🕊️ ${nm1(a)} e ${nm1(b)} em paz`]);
  }
  if (f.npr && !psHas(S.pr, ...f.npr)) {
    S.pa = (S.pa || []).filter((p) => !(p.includes(f.npr[0]) && p.includes(f.npr[1])));
    (S.pr = S.pr || []).push(f.npr);
    C.push(["dn", `⚔️ ${nm1(f.npr[0])} × ${nm1(f.npr[1])}: rivais`]);
  }
  if (f.npa && !psHas(S.pa, ...f.npa)) (S.pa = S.pa || []).push(f.npa), C.push(["up", `🤝 ${nm1(f.npa[0])} e ${nm1(f.npa[1])} aliadas`]);
  if (f.fim != null) {
    delete S.ally[f.fim];
    bdChr("allyend", { a: S.me, b: f.fim });
    C.push(["dn", `💔 Fim da aliança com ${nm1(f.fim)}`]);
  }
  if (frase && S.u16) S.u16.log.push(frase);
  typeof hudR == "function" && hudR();
  return C;
}
const u16Chips = (C) => (C && C.length ? `<div class=u16-fx>${C.map(([k, t]) => `<span class="bd-ch ${k}">${t}</span>`).join("")}</div>` : "");

// ---------- 4 · o painel de conversa ----------
// o: { i, tag, t (fala dela), n (narração), c (efeitos), op: [[texto, dica, função], ...] }
function u16Dlg(o) {
  if (!S.u16) return;
  U16.dlg = o;
  U16.sel = 0;
  if (WD) {
    WD.ctrl = false;
    WD.near = null;
    if (WD.me) (WD.me.path = []), (WD.goal = null);
  }
  const hu = o.i != null ? (o.hu != null ? o.hu : u16St(o.i) == "BOTTOM" ? 2 : u16St(o.i) == "WIN" ? 1 : 0) : 0;
  A.innerHTML = `<div class="u16-d${o.tag ? " cena" : ""}${o.i == null ? " so" : ""}">${o.i != null ? `<div class=u16-p>${av(Q[o.i], 96, hu)}<b>${o.i === S.me ? "Você" : nm1(o.i)}</b>${o.i === S.me ? "" : `<small>${rl(o.i)}</small>`}</div>` : ""}<div class=u16-f>${o.tag ? `<span class=u16-tag>${o.tag}</span>` : ""}${o.t ? `<p class=u16-t>“${o.t}”</p>` : ""}${o.n ? `<p class=u16-n>${o.n}</p>` : ""}${u16Chips(o.c)}<div class="u16-o${(o.op || []).length > 1 ? "" : " um"}">${(o.op || []).map((p, k) => `<button type=button class="btn sm" onclick="u16Op(${k})"><b>${p[0]}</b>${p[1] ? `<small>${p[1]}</small>` : ""}</button>`).join("")}</div></div></div>`;
  if (o.i != null && o.t && o.i !== S.me && !o.mudo) BUB[o.i] = null;
  u16Marca();
}
function u16Marca() {
  const L = A.querySelectorAll ? [...A.querySelectorAll(".u16-o .btn")] : [];
  if (!L.length || L.length < 2) return;
  U16.sel = (U16.sel + L.length) % L.length;
  L.forEach((b, k) => b.classList.toggle("on", k == U16.sel));
  L[U16.sel].scrollIntoView({ block: "nearest" });
}
function u16Op(k) {
  const d = U16.dlg;
  if (!d || !d.op || !d.op[k]) return;
  const f = d.op[k][2];
  U16.dlg = null;
  typeof sfx == "function" && sfx("tick");
  f ? f() : u16Fecha();
}
function u16Tecla(k) {
  if (!U16.dlg) return U16.cena == 1 ? 1 : 0;
  if (/^arrow(left|up)$|^[aw]$/.test(k)) U16.sel--;
  else if (/^arrow(right|down)$|^[sd]$/.test(k)) U16.sel++;
  else if (k == "e" || k == " " || k == "enter") return u16Op(U16.sel), 1;
  else if (/^[1-9]$/.test(k)) return u16Op(+k - 1), 1;
  else return 0;
  u16Marca();
  return 1;
}
function u16Fecha() {
  U16.dlg = null;
  A.innerHTML = "";
  if (WD) WD.ctrl = true;
  U16.ov = R(4, 7);
}
const u16Seg = (o) => u16Dlg(Object.assign({ op: [["Continuar ▸"]] }, o));

// ---------- 5 · assuntos ----------
// um assunto só pode ser puxado uma vez por noite com cada queen, e gasta um momento
function u16Usa(i, k) {
  S.u16.ditos[i + k] = 1;
  S.u16.mom--;
  U16.n = (U16.n || 0) + 1;
  U16.cT = Math.min(U16.cT, R(2, 4));
}
// três jeitos de responder, com efeito pelo temperamento
function u16Resp(i, t, L, ex) {
  u16Dlg({
    i,
    t,
    op: L.map(([tx, j, dica]) => [
      tx,
      dica || "",
      () => {
        const d = u16Jt(i, j),
          f = Object.assign({ rel: { [i]: d } }, ex && ex(j, d));
        if (d >= 40 && Math.random() < 0.4) f.fut = f.fut || { k: "grata", i };
        if (d <= -45 && Math.random() < 0.5) f.fut = f.fut || { k: "vinga", i };
        u16Seg({ i, t: u16Re(i, d > 0), hu: d > 0 ? 1 : 2, c: u16Ef(f, i, d >= 30 ? `Você e ${nm1(i)} se aproximaram.` : d <= -30 ? `${nm1(i)} saiu magoada da conversa com você.` : "") });
      },
    ]),
  });
}
// o que uma queen pensa de verdade sobre alguém (informação útil, tirada do estado do jogo)
function u16Info(i) {
  const o = S.qs.filter((x) => x !== i && x !== S.me),
    L = [];
  o.forEach((x) => {
    const r = S.rel[x],
      am = u16Q(i, x);
    if (r < 300 && S.riv !== x) L.push({ w: 4, x, t: "Se eu fosse você, abria o olho com a {x}. Ela fala de você quando você sai da sala.", s: `${nm1(x)} não gosta de você` });
    if (r > 640 && !S.ally[x]) L.push({ w: 2, x, t: "A {x} gosta de você de verdade. Se um dia precisar de uma aliada, começa por ela.", s: `${nm1(x)} aceitaria uma aliança` });
    if (am < -35) L.push({ w: 3, x, t: u16F("Eu e a {x}? A gente se cumprimenta. Só. Tem coisa que eu não engoli.", { x }), s: `${nm1(i)} e ${nm1(x)} não se dão` });
    o.forEach((y) => {
      if (y <= x) return;
      if (psHas(S.pa, x, y)) L.push({ w: 2.5, x, y, t: "A {x} e a {y} estão fechadas. Mexeu com uma, mexeu com a outra.", s: `${nm1(x)} e ${nm1(y)} são aliadas` });
      if (psHas(S.pr, x, y)) L.push({ w: 2, x, y, t: "Você viu a {x} e a {y} hoje? Cada uma num canto. Aquilo ainda explode.", s: `${nm1(x)} e ${nm1(y)} são rivais` });
    });
    const f = u16Fatos(x);
    if (f.ult != null && f.ult !== i) L.push({ w: 3, x, t: u16F("A {x} não esqueceu que foi a última escolhida. Fica olhando para {y} desde que sentou.", { x, y: f.ult === S.me ? "você" : "a " + nm1(f.ult) }), s: `${nm1(x)} guardou mágoa da escolha` });
  });
  const v = (S.u16v = S.u16v || {});
  v.inf = v.inf || [];
  const N = L.filter((z) => !v.inf.includes(z.s));
  if (!N.length) return null;
  const z = N.sort((a, b) => b.w + R(0, 2) - a.w - R(0, 2))[0];
  v.inf.push(z.s);
  if (v.inf.length > 14) v.inf.shift();
  z.t = u16F(z.t, z);
  return z;
}
function u16Topicos(i) {
  const f = u16Fatos(i),
    me = u16Fatos(S.me),
    r = S.rel[i],
    D = S.u16.ditos,
    L = [],
    add = (k, t, dica, go) => D[i + k] || L.push([t, dica, () => (u16Usa(i, k), go())]);
  // entrar na conversa que ela está tendo agora
  const pr = U16.par;
  if (pr && (pr.a === i || pr.b === i) && performance.now() - pr.t < 16000) {
    const o = pr.a === i ? pr.b : pr.a;
    add("par" + o, `Entrar na conversa com ${nm1(o)}`, "do que as duas estavam falando", () => u16Entra(i, o, pr));
  }
  // a pergunta que só faz sentido hoje
  if (f.ult === S.me)
    add("ult", "“Sobre eu ter te chamado por último…”", "explicar a sua escolha", () =>
      u16Resp(i, f.pf >= 62 || f.win ? u16F("Pois é. A última escolhida foi uma das que mais entregaram. Engraçado, né?") : "Eu ouvi todos os nomes antes do meu, {m}. Todos.".replace("{m}", nm1(S.me)), [["Eu errei. Te devo desculpas.", "aco", "pedir desculpas"], ["Era estratégia. Não era sobre você.", "ver", "ser franca"], ["Alguém tinha que ser a última.", "cut", "dar de ombros"]]),
    );
  else if (f.ult != null)
    add("ult", "“Te deixaram por último hoje.”", "perguntar sobre a escolha", () => {
      const bem = f.pf >= 62 || f.win;
      u16Dlg({
        i,
        t: bem ? `Deixaram. E eu entreguei mais do que a metade delas. Tomara que a ${nm1(f.ult)} tenha visto do camarote.` : `A ${nm1(f.ult)} olhou para mim, olhou para o chão e chamou outra. Isso eu não esqueço.`,
        op: [
          ["Você merecia ter sido a primeira.", "ficar do lado dela", () => u16Seg({ i, hu: 1, t: u16Re(i, 1), c: u16Ef({ rel: { [i]: 35 }, qq: [i, f.ult, -6] }, i, `Você ficou do lado da ${nm1(i)}, a última escolhida.`) })],
          [`Fala isso para a ${nm1(f.ult)}. Na cara dela.`, "pôr lenha na fogueira", () => ((S.u16.lenha = [i, f.ult]), u16Seg({ i, hu: 2, t: P(["Sabe que eu vou mesmo?", "Tá certa. Hoje ela me escuta."]), c: u16Ef({ rel: { [i]: 10 }, qq: [i, f.ult, -18] }, i) }))],
          [`A ${nm1(f.ult)} pensou na prova, não em você.`, "defender a capitã", () => u16Seg({ i, t: /raiz|misteriosa|doce/.test(psT(i)) ? "…Pode ser. Mas doeu do mesmo jeito." : "Ah, agora você é advogada dela?", c: u16Ef({ rel: { [i]: /raiz|misteriosa|doce/.test(psT(i)) ? 8 : -22, [f.ult === S.me ? i : f.ult]: 15 }, qq: [i, f.ult, 8] }, i) })],
        ],
      });
    });
  if (f.cap && f.cap != "ok" && S.tm)
    add("cap", f.cap == "boa" ? "“Você liderou bem hoje.”" : "“O que aconteceu com a sua equipe?”", "falar da capitania", () =>
      f.cap == "boa"
        ? u16Resp(i, "Liderar cansa mais do que dançar. Mas ver todo mundo no lugar certo… valeu.", [["Eu trabalharia com você de novo.", "elo"], ["Sem você aquilo desandava.", "aco"], ["Não exagera, a equipe era boa.", "cut"]])
        : u16Resp(i, "Eu sei o que vão dizer: que faltou capitã. Eu ouvi os jurados, não precisa repetir.", [["Todo mundo erra. Semana que vem você acerta.", "aco"], ["Faltou ouvir a equipe.", "ver"], ["Faltou capitã mesmo.", "cut"]]),
    );
  if (/sumiu|errou/.test(f.fl))
    add("fl", "“O que houve com você na prova?”", "perguntar com jeito", () =>
      u16Resp(i, f.fl == "errou" ? "Eu ensaiei cem vezes. Na hora, a cabeça ficou branca. Branca, {m}.".replace("{m}", nm1(S.me)) : "Eu não achei o meu lugar ali. Quando vi, a música já tinha acabado.", [["Respira. Um dia não define você.", "aco"], ["A equipe precisava de você.", "ver"], ["A gente notou.", "cut"]]),
    );
  if (f.fl == "salvou") add("fl", "“Você carregou aquela equipe.”", "reconhecer o trabalho dela", () => u16Resp(i, "Alguém tinha que segurar. Minhas costas é que sabem.", [["Os jurados viram. Eu vi.", "elo"], ["Da próxima, me chama.", "aco"], ["Carregou e quer medalha?", "joc"]]));
  if (f.luto != null && !D["l" + i]) add("luto", `“Você está sentindo a falta da ${nm1(f.luto)}.”`, "consolar", () => u16Resp(i, `A cadeira da ${nm1(f.luto)} está ali, vazia. Ninguém teve coragem de sentar.`, [["Ela não ia querer te ver assim. Vem cá.", "aco"], [`Um brinde à ${nm1(f.luto)}.`, "joc"], ["É uma competição. Alguém sai.", "ver"]]));
  // sempre possível
  const st = u16AS() && f.p == "WIN" ? "asw" : u16AS() && f.p == "TOP2" ? "ast2" : u16AS() && f.bot ? "asb" : f.win ? "win" : f.bot ? "bot" : f.low ? "low" : f.hi ? "hi" : "safe";
  add("como", f.win ? "Dar os parabéns" : f.bot ? "Saber como ela está" : "“Como você está depois de hoje?”", f.win ? "ela venceu a semana" : f.bot ? "ela quase foi embora" : "", () =>
    u16Resp(
      i,
      u16F(u16Um("como" + st + psT(i), U16COMO[st][psT(i)] || U16COMO[st].doce)),
      f.win
        ? [["Foi merecido. Você estava incrível.", "elo"], ["Aproveita, que semana que vem é minha.", "joc"], ["Os jurados foram generosos.", "cut"]]
        : f.bot || f.low
          ? [["Você é maior do que uma noite ruim.", "aco"], ["Pelo menos você caiu bonito.", "joc"], ["Sabe o que faltou? Eu te digo.", "ver"]]
          : [["Eu gosto de ter você aqui.", "aco"], ["Então me conta uma fofoca boa.", "joc"], ["Você anda se escondendo nas provas.", "ver"]],
    ),
  );
  // o julgamento
  add("juri", "“Você achou o resultado justo?”", "opinião sobre os jurados", () => u16Juri(i, f, me));
  // motivos para confrontar
  const ask = (S.chr || []).some((e) => e.k == "ask" && e.a === i && e.b === S.me && S.ep - e.ep <= 2);
  const mot = ask ? "Você disse o meu nome para a Madame." : f.k != null && f.k === me.k && /sumiu|errou/.test(f.fl) ? "A equipe pagou pela sua atuação hoje." : me.ult === i ? "Você me deixou por último. Na frente de todo mundo." : me.lider === i && f.cap == "ruim" ? "Você era a capitã. Cadê a direção?" : S.riv === i ? "Chega de indireta. Fala na minha cara." : r < 330 ? "Você tem algum problema comigo?" : null;
  if (mot) add("conf", "Confrontar", `“${mot}”`, () => u16Conf(i, mot));
  if (r < 400 || bdMoods(i).some((m) => m.x === S.me && /raiva|magoa/.test(m.k)))
    add("paz", "Pedir uma trégua", "tentar fazer as pazes", () => {
      const ok = Math.random() < 0.45 + (r - 250) / 700 + (/doce|raiz|festeira/.test(psT(i)) ? 0.18 : 0);
      u16Seg(ok ? { i, hu: 1, t: P(["Tá. Eu também cansei de brigar. Senta.", "Demorou, hein? Vem, vamos começar de novo."]), c: u16Ef({ rel: { [i]: 90 }, paz: [i, S.me] }, i, `Você e ${nm1(i)} fizeram as pazes.`) } : { i, hu: 2, t: P(["Desculpa não cola unha quebrada, amor.", "Hoje não. Talvez outro dia. Talvez."]), c: u16Ef({ rel: { [i]: 8 }, mo: -2 }, i) });
    });
  // aliança: propor ou desfazer
  if (S.ally[i]) add("fim", "“Acho melhor a gente se afastar.”", "desfazer a aliança", () => u16Seg({ i, hu: 2, t: P(["Uau. Assim? Tá bom. Só não me peça nada depois.", "Eu te contei coisas que não contei para ninguém. Tá certo."]), c: u16Ef({ rel: { [i]: -130 }, fim: i, mood: [i, "magoa", S.me], gr: { a: i, k: "allyend" } }, i, `Você rompeu com ${nm1(i)}.`) }));
  else if (r >= 540)
    add("ali", "Propor uma aliança", "uma protege a outra", () => {
      const ok = Math.random() < 0.4 + (r - 540) / 420;
      u16Seg(ok ? { i, hu: 1, t: P(["Até o fim. Ou até a final, o que vier primeiro.", "Eu ia te propor a mesma coisa. Fechado."]), c: u16Ef({ rel: { [i]: 40 }, ally: i }, i, `${nm1(i)} agora é sua aliada.`) } : { i, t: P(["Eu gosto de você. Mas eu jogo sozinha.", "Ainda é cedo. Me prova mais um pouco."]), c: u16Ef({ rel: { [i]: 5 } }, i) });
    });
  if (r >= 420)
    add("fof", "“O que você sabe que eu não sei?”", "puxar uma fofoca", () => {
      const z = u16Info(i);
      if (!z) return u16Seg({ i, t: "Hoje? Nada. E olha que eu estava de ouvido em pé." });
      u16Dlg({
        i,
        t: z.t,
        n: `🔎 ${z.s}.`,
        op: [
          ["Isso fica entre nós.", "guardar segredo", () => u16Seg({ i, hu: 1, t: "Sabia que podia contar com você.", c: u16Ef({ rel: { [i]: 22 } }, i, `${nm1(i)} te contou um segredo.`) })],
          [`Vou contar para a ${nm1(z.x)}.`, "espalhar", () => u16Seg({ i: z.x, t: P([`A ${nm1(i)} disse isso? Obrigada por me avisar.`, `Ah, é? Deixa a ${nm1(i)} comigo.`]), c: u16Ef({ rel: { [z.x]: 28, [i]: -45 }, qq: [i, z.x, -22], fut: { k: "boato", i, x: z.x } }, i, `Você levou a fofoca da ${nm1(i)} até a ${nm1(z.x)}.`) })],
          ["E o que você ganha me contando isso?", "desconfiar", () => u16Seg({ i, t: /debochada|misteriosa/.test(psT(i)) ? "Esperta. É por isso que eu conto para você." : "Nossa. Eu estava só conversando.", c: u16Ef({ rel: { [i]: /debochada|misteriosa/.test(psT(i)) ? 15 : -15 } }, i) })],
        ],
      });
    });
  return L.slice(0, 6);
}
function u16Juri(i, f, me) {
  const w = S.ord[0],
    env = w !== i && (f.low || f.bot || u16Q(i, w) < -25);
  const t = f.win ? "Justíssimo. Mas eu sou suspeita para falar." : env ? (w === S.me ? "Quer que eu seja educada ou sincera? Eu teria dado para outra. Não é nada contra você." : `A ${nm1(w)} foi bem. Mas a melhor da noite? Aí já é outra conversa.`) : w === S.me ? "Hoje você mereceu, {m}. Eu disse isso antes de saírem as notas.".replace("{m}", nm1(S.me)) : `A ${nm1(w)} mereceu. Tem noite que não dá nem para discutir.`;
  const alvo = w === S.me ? null : w;
  u16Dlg({
    i,
    t,
    op: [
      ["Eu concordo com você.", "", () => u16Seg({ i, hu: 1, t: P(["Ainda bem que alguém aqui tem olho.", "Viu? Não sou só eu."]), c: u16Ef({ rel: Object.assign({ [i]: 24 }, env && alvo != null ? { [alvo]: -12 } : {}) }, i) })],
      env ? ["Eu achei justo.", "discordar dela", () => u16Seg({ i, t: "Então tá. Cada uma com o seu grau.", c: u16Ef({ rel: Object.assign({ [i]: -12 }, alvo != null ? { [alvo]: 20 } : {}) }, i) })] : ["Eu não daria esse resultado.", "discordar dela", () => u16Seg({ i, t: /raiz|misteriosa|debochada/.test(psT(i)) ? "Gosto de quem fala o que pensa." : "Ai, {m}. Deixa a menina ser feliz.".replace("{m}", nm1(S.me)), c: u16Ef({ rel: Object.assign({ [i]: /raiz|misteriosa|debochada/.test(psT(i)) ? 15 : -10 }, alvo != null ? { [alvo]: -20 } : {}) }, i) })],
      me.bot || me.low ? ["O injusto foi comigo.", "", () => u16Seg({ i, t: psP(i).warm > 0.5 || /doce|raiz|festeira/.test(psT(i)) ? "Eu sei. Eu vi você ensaiando. Vai virar." : "Amor, todo mundo acha isso quando fica embaixo.", c: u16Ef({ rel: { [i]: 6 }, mo: 3 }, i) })] : ["Prefiro não comentar.", "ficar em cima do muro", () => u16Seg({ i, t: "Diplomática. Sei.", c: [] })],
    ],
  });
}
function u16Conf(i, mot) {
  const q = /debochada|vaidosa|caótica|dramática/.test(psT(i));
  u16Cam(i);
  u16Olha(i, "👀");
  u16Dlg({
    i,
    hu: 2,
    t: q ? P(["Ah, chegou a hora do espetáculo? Pode falar.", "Vai, {m}. A sala inteira está ouvindo.".replace("{m}", nm1(S.me))]) : P(["Eu estava esperando essa conversa.", "Tá bom. Fala. Mas fala baixo."]),
    n: `Você: “${mot}”`,
    op: [
      ["Falar firme, sem gritar.", "respeito, se ela aceitar", () => {
        const ok = Math.random() < (/raiz|misteriosa|doce/.test(psT(i)) ? 0.75 : 0.45);
        u16Seg(ok ? { i, t: P(["Tá. Você tem razão nessa parte.", "Justo. Não vai acontecer de novo."]), c: u16Ef({ rel: { [i]: 35 }, fame: 2 }, i, `Você pôs os pingos nos is com ${nm1(i)}.`) } : { i, hu: 2, t: "Terminou? Ótimo. Não mudou nada.", c: u16Ef({ rel: { [i]: -35 }, fame: 2 }, i, `${nm1(i)} não gostou de ser cobrada.`) });
      }],
      ["Partir para o barraco.", "+ fama, − amizade", () => (u16Fecha(), u16Barraco({ a: S.me, b: i, k: "me", why: "você resolveu tirar satisfação", mot }))],
      ["Respirar e deixar para lá.", "", () => u16Seg({ i, t: "Foi o que eu pensei.", c: u16Ef({ mo: -3 }, i) })],
    ],
  });
}
function u16Entra(i, o, pr) {
  const af = u16Q(i, o);
  if (pr.g)
    return u16Dlg({
      i,
      t: `A gente estava falando da ${nm1(pr.x)}. A casa fica diferente sem ela.`,
      op: [
        [`Contar uma lembrança da ${nm1(pr.x)}`, "", () => u16Seg({ i: o, hu: 1, t: "Eu nem lembrava disso! Ai, que saudade.", c: u16Ef({ rel: { [i]: 22, [o]: 22 }, mo: 3 }, o, `Vocês passaram um tempo lembrando da ${nm1(pr.x)}.`) })],
        ["“Uma a menos no caminho da coroa.”", "", () => u16Seg({ i: o, hu: 2, t: /debochada|vaidosa/.test(psT(o)) ? "Fria. Eu pensei, mas não disse." : "Nossa, {m}. O corpo nem esfriou.".replace("{m}", nm1(S.me)), c: u16Ef({ rel: { [i]: -18, [o]: /debochada|vaidosa/.test(psT(o)) ? 8 : -22 }, fame: 2 }, o) })],
      ],
    });
  u16Dlg({
    i,
    t: pr.x != null && pr.x !== S.me ? `A gente estava falando da ${nm1(pr.x)}. Você, que vê tudo: o que acha?` : P(["Senta! A gente está tentando decidir quem ronca mais alto nesta casa.", "Chegou na hora boa. Diz aí: salto ou plataforma?"]),
    op:
      pr.x != null && pr.x !== S.me
        ? [
            [`Defender a ${nm1(pr.x)}`, "", () => u16Seg({ i: o, t: "Olha ela, toda leal. Tá certo.", c: u16Ef({ rel: { [pr.x]: 35, [i]: -8, [o]: -4 } }, o, `Você defendeu a ${nm1(pr.x)} pelas costas dela.`) })],
            ["Falar mal junto", "as duas vão adorar", () => u16Seg({ i: o, hu: 1, t: "EU SABIA que você também achava!", c: u16Ef(Object.assign({ rel: { [i]: 25, [o]: 25 } }, Math.random() < 0.5 ? { fut: { k: "boato", i: o, x: pr.x } } : {}), o, `Você entrou na fofoca sobre a ${nm1(pr.x)}.`) })],
            ["Mudar de assunto", "", () => u16Seg({ i: o, t: "Hum. Escorregadia.", c: u16Ef({ rel: { [i]: 4, [o]: 4 } }, o) })],
          ]
        : [
            ["Entrar na brincadeira", "", () => u16Seg({ i: o, hu: 1, t: P(["Por isso que a noite só presta quando você senta aqui.", "HAHAHA! Anota essa, alguém anota!"]), c: u16Ef({ rel: { [i]: 20, [o]: 20 }, mo: 4 }, o, `Você riu a noite toda com ${nm1(i)} e ${nm1(o)}.`) })],
            [af > 20 ? "Vocês duas são grudadas, hein?" : "Eu não sabia que vocês se falavam.", "observar", () => u16Seg({ i: o, t: af > 20 ? "Aqui dentro, quem não tem uma amiga não dorme." : "Nem a gente. É uma noite estranha.", c: u16Ef({ rel: { [i]: 6, [o]: 6 } }, o) })],
          ],
  });
}

// ---------- 6 · a sala viva ----------
// quem senta com quem: amigas juntas, rivais longe, quem quase saiu num canto mais quieto
function u16Lugares() {
  const L = S.qs.filter((i) => i !== S.me),
    oc = {},
    im = (i) => (u16Fatos(i).win ? 3 : u16Fatos(i).bot ? 2 : 1) + R(0, 0.5);
  L.sort((a, b) => im(b) - im(a)).forEach((i) => {
    let b = null;
    U16SEAT.forEach((s, k) => {
      if (oc[k] != null) return;
      const viz = U16SEAT.map((z, n) => (z.g == s.g && oc[n] != null ? oc[n] : null)).filter((x) => x != null),
        f = u16Fatos(i);
      let v = viz.reduce((a, x) => a + u16Q(i, x) / 28, 0) + R(0, 1.4);
      if (!viz.length && L.length > 5) v += 0.4;
      if (f.win && s.g == "sofa" && !s.dir) v += 2;
      if (f.bot && /espelho|canto/.test(s.g)) v += 1.6;
      if (s.g == "espelho" && !f.bot) v -= psT(i) == "vaidosa" ? -1 : 1.5;
      if (s.g == "bar" && /festeira|debochada/.test(psT(i))) v += 1;
      if (!b || v > b.v) b = { k, v };
    });
    oc[b.k] = i;
  });
  return oc;
}
// conversas entre elas: [assunto, quem abre, resposta]
function u16Papo(a, b) {
  const w = S.ord[0],
    g = u16Saiu()[0],
    fa = u16Fatos(a),
    fb = u16Fatos(b),
    L = [],
    q = u16Q(a, b),
    add = (id, x, t, r) => L.push({ id: id + (x == null ? "" : x), x, t: u16F(t, { x, b }), r: u16F(r, { x, a }) });
  if (fa.ult != null && fa.ult !== b) add("ult", fa.ult === S.me ? S.me : fa.ult, "Por último. Ela me chamou por último.", fa.pf > 60 ? "E você foi lá e entregou. Melhor resposta não tem." : "Eu vi. Respira. Tem mais semana.");
  if (w !== a && w !== b && w !== S.me) add("win", w, "A {x} vai ficar insuportável com essa vitória.", q > 0 ? "Vai? Já está." : "Ela mereceu. Deixa.");
  if (w === S.me) add("winme", S.me, "Viu quem ganhou hoje?", "Vi. E ela está bem ali, fala baixo.");
  if (fa.win) add("gan", null, "Eu ganhei. Eu GANHEI.", "É a quarta vez que você me conta, {a}.");
  if (g != null) add("g", g, "Está estranho sem a {x}.", P(["Ela deixou um batom na pia. Ninguém teve coragem de mexer.", "Amanhã tem uma cadeira a menos. É isso que me pega."]));
  if (fa.bot) add("bot", null, u16AS() ? "Eu fiquei olhando para aquele batom sem piscar." : "A minha perna ainda está tremendo.", q > 0 ? "Dá a mão. Pronto. Já passou." : "Toma uma água.");
  // no All Stars quem esteve em risco não dublou: a conversa é sobre o batom
  if (fb.bot) add("bot2", null, u16AS() ? "Você sabia que o seu nome não ia estar no batom?" : "Você dublou como se a casa estivesse pegando fogo.", u16AS() ? "Eu não sabia de nada, {a}. Eu rezei." : "E estava, {a}. Na minha cabeça, estava.");
  if (u16AS() && fa.p == "TOP2") add("t2", null, "Eu estava a uma dublagem de segurar o batom.", "E venceu a semana mesmo assim. Isso ninguém tira.");
  if (fa.cap == "ruim") add("cap", null, "Eu fui uma péssima capitã?", q > 0 ? "Você foi uma capitã cansada. É diferente." : "Quer a resposta com gelo ou sem?");
  if (S.tm && S.tm[a] === S.tm[b] && S.t16 && S.t16.r) add("eq", null, S.t16.r[S.tm[a]].pos == 1 ? "A gente funcionou hoje, né?" : "O que deu errado com a gente hoje?", S.t16.r[S.tm[a]].pos == 1 ? "Funcionou. Ninguém pisou no pé de ninguém." : "Todo mundo querendo o meio do palco.");
  [
    ["Esse salgadinho é de ontem?", "Da temporada passada, eu acho."],
    ["Você dorme de cílio?", "Eu acordo de cílio. Dormir é outra coisa."],
    ["Se a sua peruca falasse, o que ela diria?", "“Me lava.”"],
    ["Escuta. Está ouvindo?", "Não.", "Pois é. Silêncio. Que delícia."],
    ["Quantas malas você trouxe?", "Sete. Uma é só de cola."],
    ["Eu mandei mensagem para a minha avó.", "E ela?", "Mandou um áudio de quatro minutos."],
    ["Quem deixou um salto dentro da geladeira?", "É para alargar. Funciona. Juro."],
    ["Quanto tempo você leva para se desmontar?", "Vinte minutos para tirar. Duas horas para aceitar."],
    ["O que você faz com o prêmio, se ganhar?", "Pago o cartão. O que sobrar, dá para um café."],
    ["Já pensou em desistir?", "Toda segunda-feira. Aí eu passo batom."],
  ].forEach(([t, r, z], k) => L.push({ id: "p" + k, t, r, z }));
  const v = (S.u16v = S.u16v || {});
  v.pp = v.pp || [];
  const N = L.filter((x) => !v.pp.includes(x.id + (x.id[0] == "p" ? "" : "@" + S.ep)));
  const o = (N.length ? N : L).map((x, k) => [x, (x.id[0] == "p" ? 0 : 1.2) + R(0, 1.6)]).sort((p, s) => s[1] - p[1])[0][0];
  v.pp.push(o.id + (o.id[0] == "p" ? "" : "@" + S.ep));
  if (v.pp.length > 40) v.pp.splice(0, 10);
  return o;
}
function u16Ouve() {
  const E = WD.ents.filter((e) => typeof e.id == "number" && !e.me && !e.path.length && e.st),
    P2 = [];
  E.forEach((a) => E.forEach((b) => a.id !== b.id && a.st.g == b.st.g && Math.abs(a.x - b.x) < 80 && P2.push([a, b])));
  if (!P2.length) return;
  const [a, b] = P(P2),
    p = u16Papo(a.id, b.id);
  U16.par = { a: a.id, b: b.id, x: p.x, g: p.id[0] == "g" && p.x != null, t: performance.now() };
  say(a.id, p.t, 1);
  say(b.id, p.r, 2300);
  if (p.z) say(a.id, p.z, 4600);
  a.fala = WD.t + 2.4;
  b.fala = WD.t + 4.8;
}
function u16Tick(W, dt) {
  W.ents.forEach((e) => {
    if (e.me || typeof e.id != "number") return;
    if (e.path.length) return void (e.sfr = 0);
    if (e.c17) return;
    if (e.cen) {
      e.sfr = e.grita > W.t ? (Math.sin(W.t * 9) > 0 ? 4 : 33) : 0;
      return;
    }
    if (!e.st) return;
    e.qp = (e.qp == null ? R(0, 8) : e.qp) + dt;
    const c = e.qp % 9;
    if (e.st.s) e.sfr = e.fala > W.t || c < 0.8 ? 6 : 5;
    else {
      e.sfr = e.fala > W.t ? 4 : c < 0.5 ? 3 : 0;
      const me = W.me;
      e.dir = me && Math.hypot(e.x - me.x, e.y - me.y) < 26 ? (me.x < e.x ? 1 : 2) : e.st.dir;
    }
  });
  if (U16.dlg || U16.cena == 1 || !W.ctrl) return;
  if ((typeof T15 != "undefined" && T15.d) || U16.tut) return;
  U16.ov -= dt;
  if (U16.ov <= 0) {
    U16.ov = R(10, 16); // silêncio também faz parte
    u16Ouve();
  }
  if (!S.u16.cena) {
    U16.cT -= dt;
    if (U16.cT <= 0) u16Cena();
  }
}
const u16Ent = (i) => (WD && WD.ents ? WD.ents.find((e) => e.id === i) : null);
function u16Olha(foco, em) {
  if (!u16On()) return;
  WD.ents.forEach((e) => {
    if (e.id === foco || typeof e.id != "number" || e.cen) return;
    U16.emo[e.id] = e.id === S.me ? "" : P([em, em, "", "😬"]);
  });
  setTimeout(() => (U16.emo = {}), 5200);
}
function u16Cam(i) {
  // 16.0: conversa comum não aproxima a câmera (a sala inteira continua à vista); só a cena da noite aproxima
  if (U16.cena != 1) return;
  const e = u16Ent(i);
  if (e && typeof camHold == "function") camHold("medium", e.x, e.y - 24, 0.9);
}
function u16CamOff() {
  if (typeof CAM == "undefined") return;
  CAM.lock = null;
  CAM.pri = 0;
  CAM.hold = 0;
  camShot("wide", null, null, 0, 9);
}
// levar uma queen até um ponto livre (e de volta ao lugar), contornando os móveis
function u16Anda(e, x, y, dir, seat) {
  if (!e || typeof bfs != "function") return;
  const W = WD,
    de = e.st && !e.cen ? nearFree(W, ...tOf(W, e.x, e.y + (e.st.s ? 14 : 0)), e) : tOf(W, e.x, e.y),
    ate = nearFree(W, ...tOf(W, x, y + (seat && seat.s ? 14 : 0)), { x, y: y + 14 }),
    p = de && ate && bfs(W, de[0], de[1], ate[0], ate[1]);
  e.path = (de ? [[de[0] * TS + 8, de[1] * TS + 11]] : []).concat(p || [], [[x, y]]);
  e.fd = dir;
  e.spd = 78;
}

// ---------- 7 · a cena da noite ----------
const U16TX = { barraco: "🔥 BARRACO", desabafo: "💧 DESABAFO", alianca: "🤝 CONVERSA AO PÉ DO OUVIDO", fofoca: "🫖 FOFOCA", tensao: "🧊 CLIMA PESADO", paz: "🕊️ PAZES", riso: "😂 HISTÓRIA BOA", brinde: "🥂 UM BRINDE", cobranca: "⚡ ELA TEM ALGO A DIZER" };
// motivos de briga desta noite, do mais forte para o mais fraco
function u16Motivos() {
  const L = [],
    me = S.me,
    on = S.qs,
    add = (w, a, b, k, why, x) => on.includes(a) && on.includes(b) && a !== b && !bdRecentBrig(a, b) && L.push({ w: w + (psP(a).shade || 0) * 0.8 - (psHas(S.pa, a, b) ? 1.5 : 0) + R(0, 0.8), a, b, k, why, x });
  on.forEach((i) => {
    const f = u16Fatos(i);
    if (f.ult != null) add(/dramática|vaidosa|debochada|caótica/.test(psT(i)) ? 3.6 : 2.4, i, f.ult, "ult", `${u16N(i)} foi a última escolhida, e ${u16N(f.ult)} era a capitã`);
    if (/sumiu|errou/.test(f.fl) && S.t16.r && S.t16.r[f.k].pos > 1) {
      const c = on.filter((x) => x !== i && S.tm[x] === f.k).sort((p, q) => S.t16.i[q].pf - S.t16.i[p].pf)[0];
      if (c != null) add(3.1, c, i, "sumiu", `a equipe foi mal, e ${u16N(c)} acha que a culpa é de ${u16N(i)}`);
    }
    if (f.lider != null && u16Fatos(f.lider).cap == "ruim" && (f.low || f.bot)) add(3.3, i, f.lider, "cap", `${u16N(i)} quase saiu, e culpa a capitã`);
    if ((f.low || f.bot) && S.ord[0] !== i && u16Q(i, S.ord[0]) < -20) add(2.4, i, S.ord[0], "inv", `${u16N(i)} não engoliu a vitória de ${u16N(S.ord[0])}`);
  });
  const g = u16Saiu()[0],
    v = S.v && S.v[0];
  if (g != null && v != null) on.forEach((i) => i !== v && /ally|rom/.test(bdTie(i, g)) && add(3.4, i, v, "lip", `${u16N(v)} venceu a dublagem que tirou ${nm1(g)}, amiga de ${u16N(i)}`, g));
  (S.u16p || []).forEach((p) => {
    if (S.ep - p.ep > 1) return;
    if (p.k == "dr") add(3, p.a, p.b, "dr", p.why || "as duas já tinham se estranhado na Werk Room");
    if (p.k == "ignorou") add(2.8, p.a, me, "ign", `${nm1(p.a)} quis falar com você na Werk Room, e você passou direto`);
  });
  (S.pr || []).forEach(([a, b]) => add(1.6, a, b, "riv", "a rivalidade das duas não é de hoje"));
  if (S.riv != null) add(1.9, S.riv, me, "riv", "a rivalidade de vocês não é de hoje");
  if (S.u16.lenha) add(4.5, S.u16.lenha[0], S.u16.lenha[1], "ult", "você disse para ela falar na cara");
  return L.filter((t) => t.a !== me).sort((p, q) => q.w - p.w);
}
function u16Escolhe() {
  const H = S.u16h || [],
    o = S.qs.filter((i) => i !== S.me),
    M = u16Motivos(),
    C = [],
    dist = (k) => (H.length - H.lastIndexOf(k) > 3 || !H.includes(k) ? 0 : H[H.length - 1] == k ? -4 : -1.4),
    add = (k, w, d) => C.push(Object.assign({ k, w: w + dist(k) + R(0, 1.9) }, d));
  if (M[0] && M[0].w >= 2.2) add(M[0].b === S.me ? "cobranca" : "barraco", M[0].w - (/barraco|cobranca/.test(H[H.length - 1] || "") ? 2.2 : 0), { t: M[0] });
  const tri = o.find((i) => u16Fatos(i).bot || u16Fatos(i).luto != null || u16Fatos(i).ult != null);
  if (tri != null) add("desabafo", /doce|dramática|raiz/.test(psT(tri)) ? 2.6 : 1.9, { a: tri });
  const am = o.filter((i) => S.rel[i] > 560 && !S.ally[i]).sort((a, b) => S.rel[b] - S.rel[a])[0];
  if (am != null && S.qs.length > 4) add("alianca", 2.1, { a: am, b: o.filter((x) => x !== am).sort((p, q) => u16Q(am, p) - u16Q(am, q))[0] });
  const par = (S.pr || []).find(([a, b]) => o.includes(a) && o.includes(b));
  if (par) add("tensao", 1.7, { a: par[0], b: par[1] }), add("paz", 1.2 + (par.some((i) => u16Fatos(i).bot) ? 1 : 0), { a: par[0], b: par[1] });
  const ul = o.find((i) => u16Fatos(i).ult != null && u16Fatos(i).ult !== S.me && (u16Fatos(i).pf >= 62 || u16Fatos(i).win));
  if (ul != null) add("paz", 2.5, { a: u16Fatos(ul).ult, b: ul, ult: 1 });
  if (o.length > 3) {
    const f = o.slice().sort((a, b) => (psP(b).shade || 0) - (psP(a).shade || 0) + R(-1, 1))[0],
      x = o.filter((i) => i !== f).sort((a, b) => u16Q(f, a) - u16Q(f, b))[0];
    add("fofoca", 1.8, { a: f, b: x });
  }
  add("riso", 1.8, { a: P(o.filter((i) => /caótica|festeira|debochada/.test(psT(i))).concat(P(o))) });
  add("brinde", 1.3, { a: P(o) });
  return C.sort((p, q) => q.w - p.w)[0];
}
function u16Cena(quieta) {
  if (S.u16.cena) return;
  const c = u16Escolhe();
  S.u16.cena = c.k;
  S.u16h = (S.u16h || []).concat(c.k).slice(-5);
  if (quieta) return u16Longe(c);
  U16.par = null;
  if (c.k == "barraco" || c.k == "cobranca") return u16Barraco(c.t);
  u16Mini(c);
}
// a jogadora foi embora antes: aconteceu sem ela
function u16Longe(c) {
  const t = c.t;
  if (c.k == "barraco") {
    qlQd(t.a, t.b, -25);
    bdChr("brig", { a: t.a, b: t.b, w: t.why });
    S.u16.log.push(`Depois que você saiu, ${nm1(t.a)} e ${nm1(t.b)} discutiram.`);
  } else if (c.k == "cobranca") {
    bdMood(t.a, "raiva", { x: S.me, to: S.ep + 1, why: t.why });
    S.u16.log.push(`${nm1(t.a)} queria falar com você. Você já tinha ido.`);
  } else if (c.k == "paz") {
    qlQd(c.a, c.b, 20);
    S.u16.log.push(`${nm1(c.a)} e ${nm1(c.b)} ficaram conversando até tarde.`);
  }
}
// ----- barraco -----
const U16AB = {
  ult: ["Última, {b}? Você olhou para mim e chamou TODO mundo antes.", "Era uma prova, {a}, não um concurso de amizade."],
  sumiu: ["Eu quero entender uma coisa, {b}: onde você estava durante a prova?", "Eu estava lá, {a}. Quem não olhou foi você."],
  cap: ["Você era a capitã, {b}. Eu quase fui embora por causa disso.", "Eu liderei. Você é que não me ouviu, {a}."],
  inv: ["Eu vou falar: essa vitória não era sua, {b}.", "Reclama com os jurados, {a}. Eu só trabalhei."],
  lip: ["Você mandou a minha amiga embora e está aí, rindo, {b}.", "Eu dublei pela minha vida, {a}. Você queria que eu perdesse?"],
  dr: ["A nossa conversa da Werk Room não terminou, {b}.", "Para mim terminou, {a}. Mas pode continuar sozinha."],
  riv: ["Você não cansa de ficar no meu caminho, {b}?", "O caminho é largo, {a}. O seu ego é que ocupa tudo."],
  ign: ["Eu te chamei hoje, {b}. Você me olhou e foi embora.", ""],
};
const U16QT = {
  doce: ["Eu engoli isso o dia inteiro. Não vou engolir de noite também.", "Eu sou boazinha, não sou boba!"],
  raiz: ["Eu falo uma vez só, e falo olhando para você.", "Respeito a gente traz de casa."],
  festeira: ["E eu achando que hoje ia ter só música!", "Não me faz largar este copo!"],
  dramática: ["TODO MUNDO VIU. TODO MUNDO!", "Você está falando com uma ARTISTA!"],
  vaidosa: ["Baixa esse dedo, que a unha está lascada.", "Eu não brigo. Eu esclareço. De salto."],
  misteriosa: ["Eu avisei que lembrava de tudo.", "Continua. Você está se entregando sozinha."],
  debochada: ["Ai, que medo. Segura a minha peruca. Não, segura mesmo.", "Amor, você ensaiou isso? Porque não parece."],
  caótica: ["EU NÃO TERMINEI! O que eu estava dizendo? EU NÃO TERMINEI!", "Quem está gritando? EU? TALVEZ!"],
};
function u16Barraco(t) {
  const { a, b } = t,
    W = WD,
    tk = ++U16.tk,
    ea = u16Ent(a),
    eb = u16Ent(b),
    vivo = () => tk === U16.tk && u16On();
  S.u16.cena = "barraco";
  if (!(S.u16h || []).slice(-1).some((k) => /barraco|cobranca/.test(k))) S.u16h = (S.u16h || []).concat("barraco").slice(-5);
  U16.cena = 1;
  U16.dlg = null;
  U16.par = null;
  Object.keys(BUB).forEach((k) => delete BUB[k]);
  W.ctrl = false;
  W.near = null;
  const tag = t.b === S.me ? U16TX.cobranca : U16TX.barraco;
  A.innerHTML = `<div class="u16-d cena so"><div class=u16-f><span class=u16-tag>${tag}</span><p class=u16-n>${t.why[0].toUpperCase() + t.why.slice(1)}.</p><div class="u16-o um"><button type=button class="btn sm ghost" onclick="u16Corre()">Pular ⏩</button></div></div></div>`;
  [[ea, 0], [eb, 1]].forEach(([e, k]) => {
    if (!e) return;
    u16Anda(e, U16P[k][0], U16P[k][1], U16P[k][2]);
    e.cen = 1;
  });
  // a jogadora que só assiste se afasta da roda
  if (a !== S.me && b !== S.me && W.me && Math.hypot(W.me.x - 240, (W.me.y - 226) * 1.4) < 56) u16Anda(W.me, W.me.x < 240 ? 150 : 330, 236, W.me.x < 240 ? 2 : 1);
  W.u16luz = { x: 240, y: 226, t: W.t, c: "#ff8a8a" };
  typeof camHold == "function" && camHold("medium", 240, 196, 1.1);
  typeof sfx == "function" && sfx("gasp");
  u16Olha(a, "👀");
  const F1 = t.mot ? [t.mot, P(["Olha só quem resolveu falar.", "Aqui? Agora? Tá bom."])] : (U16AB[t.k] || U16AB.riv).map((x) => u16F(x, { a, b })),
    qt = (i) => u16Um("qt" + psT(i), U16QT[psT(i)] || U16QT.raiz),
    fala = [[a, F1[0]], [b, F1[1]], [a, qt(a)], [b, b === S.me ? "" : qt(b)]].filter((x) => x[1] && !(x[0] === S.me && !t.mot));
  U16.fila = fala;
  let n = 0;
  const passo = () => {
    if (!vivo() || U16.cena != 1) return;
    if (n >= fala.length) return u16Escolha(t);
    const [i, s] = fala[n++],
      e = u16Ent(i);
    say(i, s, 1);
    if (e) e.grita = W.t + 1.7;
    U16.emo[i] = P(["💢", "😤", "🔥"]);
    if (n >= 3 && typeof fxShake == "function") fxShake(1.6, 0.4);
    if (n == 3) u16Olha(a, "😱");
    setTimeout(passo, 2300);
  };
  U16.pula = () => u16Escolha(t);
  setTimeout(passo, 1500);
}
function u16Corre() {
  if (U16.cena == 1 && U16.pula) {
    const f = U16.pula;
    U16.pula = null;
    WD && WD.ents.forEach((e) => e.cen && e.path.length && ([e.x, e.y] = e.path[e.path.length - 1], (e.path = []), (e.dir = e.fd)));
    f();
  }
}
// volta para o lugar; depois de um barraco, uma das duas pode ir esfriar a cabeça longe
function u16Volta(longe) {
  U16.tk++;
  U16.cena = 2;
  U16.emo = {};
  if (!WD) return;
  WD.u16luz = null;
  u16CamOff();
  WD.ents.forEach((e) => {
    if (!e.cen) return;
    if (e.me) return void (e.cen = 0);
    let s = e.st;
    if (longe === e.id) {
      const v = U16SEAT.filter((z) => z.g != s.g && !WD.ents.some((q) => q.st === z));
      if (v.length) s = P(v);
    }
    u16Anda(e, s.x, s.y, s.dir, s);
    e.cen = 0;
    e.st = s;
  });
}
function u16Escolha(t) {
  const { a, b } = t;
  if (U16.cena != 1) return;
  U16.pula = null;
  Object.keys(BUB).forEach((k) => delete BUB[k]);
  if (b === S.me) return u16Cobra(t);
  if (a === S.me) return u16Meu(t);
  const T = (i) => psT(i),
    fim = (o, longe) => () => {
      const r = o();
      u16Volta(longe);
      u16Seg(r);
    },
    amA = S.ally[a] || S.rel[a] > 600,
    amB = S.ally[b] || S.rel[b] > 600,
    conta = S.riv === a || S.rel[a] < 330 ? a : S.riv === b || S.rel[b] < 330 ? b : null,
    ap = 0.5 + ((S.rel[a] + S.rel[b]) / 2 - 430) / 700 - (/dramática|caótica|vaidosa/.test(T(a)) ? 0.12 : 0) + (S.fame[S.me] - 50) / 300,
    lado = (x, y) =>
      fim(() => {
        const c = u16Ef({ rel: { [x]: 70, [y]: S.ally[y] ? -110 : -70 }, qq: [x, y, -20], gr: { a: y, k: "side", w: x }, chr: ["brig", { a, b, w: t.why }], fut: Math.random() < 0.6 ? { k: "grata", i: x } : { k: "vinga", i: y } }, x, `Você ficou do lado da ${nm1(x)} na briga com a ${nm1(y)}.`);
        say(y, P(["Tá anotado, {m}.", "Escolheu? Então aguenta, {m}."]).replace("{m}", nm1(S.me)), 500);
        return { i: x, hu: 1, t: u16Re(x, 1), c };
      }, y);
  u16Dlg({
    tag: U16TX.barraco,
    n: `${t.why[0].toUpperCase() + t.why.slice(1)}. A sala inteira olha para você.`,
    op: [
      [`Defender ${nm1(b)}`, amB ? "ela é sua amiga" : "ela está sendo atacada", lado(b, a)],
      [`Concordar com ${nm1(a)}`, amA ? "ela é sua amiga" : "ela tem um motivo", lado(a, b)],
      ["Apaziguar", ap > 0.6 ? "elas te escutam" : ap > 0.4 ? "pode dar certo" : "elas mal te escutam", fim(() => {
        if (Math.random() < ap) {
          const c = u16Ef({ rel: { [a]: 32, [b]: 32 }, qq: [a, b, 30], fame: 2 }, a, `Você separou a briga entre ${nm1(a)} e ${nm1(b)}.`);
          return { i: a, t: P(["…Tá. Eu passei do ponto.", "Ela tem razão. A gente está cansada, só isso."]), n: `${nm1(b)} respira fundo e concorda.`, c };
        }
        const c = u16Ef({ rel: { [a]: -14, [b]: -14 }, qq: [a, b, -18], chr: ["brig", { a, b, w: t.why }] }, a, `Você tentou separar ${nm1(a)} e ${nm1(b)}. Não deu.`);
        return { i: b, hu: 2, t: P(["Ninguém te chamou, {m}!", "Agora são duas falando ao mesmo tempo. Ótimo."]).replace("{m}", nm1(S.me)), c };
      }, a)],
      ["Ficar de fora", "ver no que dá", fim(() => {
        const paz = u16Q(a, b) > 0 || Math.random() < 0.25,
          c = u16Ef(paz ? { qq: [a, b, 5] } : Object.assign({ qq: [a, b, -28], chr: ["brig", { a, b, w: t.why }] }, u16Q(a, b) < -45 ? { npr: [a, b] } : {}, amA ? { rel: { [a]: -18 } } : amB ? { rel: { [b]: -18 } } : {}), a, `${nm1(a)} e ${nm1(b)} brigaram. Você só assistiu.`);
        return { n: paz ? "As duas se encaram, alguém ri, e a briga morre ali." : `${nm1(b)} levanta e vai para o outro lado da sala. Ninguém fala por um minuto.${amA || amB ? ` ${nm1(amA ? a : b)} esperava que você dissesse alguma coisa.` : ""}`, c };
      }, b)],
    ].concat(conta != null ? [[`Aproveitar e cobrar ${nm1(conta)}`, "resolver a sua conta com ela", fim(() => {
      const ot = conta === a ? b : a;
      return { i: conta, hu: 2, t: P(["Agora são duas contra uma? Que elegância.", "Olha quem saiu do armário com a língua afiada."]), c: u16Ef({ rel: { [conta]: -60, [ot]: 45 }, fame: 4, qq: [a, b, -12], riv: S.riv == null ? conta : null, fut: { k: "vinga", i: conta } }, conta, `Você aproveitou a briga para cobrar a ${nm1(conta)}.`) };
    }, conta)]] : []),
  });
}
// alguém veio cobrar a jogadora
function u16Cobra(t) {
  const a = t.a,
    fim = (o, l) => () => {
      const r = o();
      u16Volta(l);
      u16Seg(r);
    },
    j = (x) => u16Jt(a, x),
    mole = /doce|raiz|festeira/.test(psT(a));
  u16Dlg({
    i: a,
    hu: 2,
    tag: U16TX.cobranca,
    t: u16F((U16AB[t.k] || U16AB.riv)[0], { a, b: nm1(S.me) }),
    n: t.k == "ult" || t.k == "sumiu" || t.k == "cap" || t.k == "inv" ? "" : t.why[0].toUpperCase() + t.why.slice(1) + ".",
    op: [
      ["“Você tem razão. Desculpa.”", "engolir o orgulho", fim(() => {
        const d = mole ? 60 : 28;
        return { i: a, hu: 0, t: mole ? "…Obrigada. Era só isso que eu queria ouvir." : "Hum. Aceito. Mas estou de olho.", c: u16Ef({ rel: { [a]: d }, mo: -2, fut: d > 50 ? { k: "grata", i: a } : null }, a, `Você pediu desculpas para ${nm1(a)}.`) };
      })],
      ["Explicar o seu lado", "com calma", fim(() => {
        const ok = Math.random() < 0.5 + j("ver") / 120;
        return { i: a, hu: ok ? 0 : 2, t: ok ? "Eu não tinha pensado por esse lado." : "Explicação não é desculpa, {m}.".replace("{m}", nm1(S.me)), c: u16Ef({ rel: { [a]: ok ? 35 : -25 } }, a, ok ? `Você e ${nm1(a)} se entenderam.` : `${nm1(a)} não aceitou a sua explicação.`) };
      })],
      ["Responder à altura", "+ fama, − amizade", fim(() => ({ i: a, hu: 2, t: u16Um("qt" + psT(a), U16QT[psT(a)] || U16QT.raiz), c: u16Ef({ rel: { [a]: -75 }, fame: 5, brig: t.why, bx: a, riv: S.riv == null && S.rel[a] < 380 ? a : null, fut: { k: "vinga", i: a } }, a, `Você e ${nm1(a)} brigaram na frente de todas.`) }), a)],
      ["Virar as costas", "", fim(() => ({ i: a, hu: 2, t: "Isso. Vai embora. É o que você faz.", c: u16Ef({ rel: { [a]: -45 }, mood: [a, "raiva", S.me] }, a, `Você deixou ${nm1(a)} falando sozinha.`) }), a)],
    ],
  });
}
// a jogadora começou a briga
function u16Meu(t) {
  const b = t.b,
    fim = (o) => () => {
      const r = o();
      u16Volta(b);
      u16Seg(r);
    };
  u16Dlg({
    i: b,
    hu: 2,
    tag: U16TX.barraco,
    t: u16Um("qt" + psT(b), U16QT[psT(b)] || U16QT.raiz),
    op: [
      ["Dar a última palavra", "+ fama, − amizade", fim(() => ({ i: b, hu: 2, t: P(["Isso não acabou.", "Você vai se arrepender dessa plateia."]), c: u16Ef({ rel: { [b]: -90 }, fame: 6, brig: t.mot || t.why, bx: b, riv: S.riv == null ? b : null, fut: { k: "vinga", i: b } }, b, `Você armou um barraco com ${nm1(b)}.`) }))],
      ["Abaixar o tom", "", fim(() => ({ i: b, t: "…Era para isso ter sido uma conversa.", c: u16Ef({ rel: { [b]: -20 }, fame: 2 }, b, `Você e ${nm1(b)} discutiram, mas pararam a tempo.`) }))],
      ["Rir de si mesma", "", fim(() => {
        const ok = /festeira|debochada|caótica|doce/.test(psT(b));
        return { i: b, hu: ok ? 1 : 2, t: ok ? "Você é impossível. Senta, vai." : "Não vejo graça nenhuma.", c: u16Ef({ rel: { [b]: ok ? 30 : -35 }, mo: ok ? 4 : 0 }, b, ok ? `A briga com ${nm1(b)} acabou em risada.` : "") };
      })],
    ],
  });
}
// ----- cenas menores: acontecem no lugar, sem parar a sala -----
const U16RISO = [
  "Aí eu entrei no palco errado. Era um batizado. EU FIZ O SHOW INTEIRO.",
  "O zíper abriu na primeira música. Na segunda, eu já tinha chamado de conceito.",
  "Eu dublei a música inteira de costas para o público. Ninguém me avisou. Fui aplaudida.",
  "Emprestei a peruca para a minha tia ir ao casamento. A peruca voltou casada.",
  "Meu salto quebrou, eu quebrei o outro para combinar. Virou tendência no bairro.",
];
function u16Mini(c) {
  const { a, b } = c,
    fz = (o) => () => {
      const r = o();
      U16.cena = 2;
      u16CamOff();
      u16Seg(r);
    },
    fa = u16Fatos(a),
    dp = (o) => {
      U16.cena = 1;
      u16Cam(a);
      if (WD) WD.ctrl = false;
      u16Dlg(Object.assign({ i: a, tag: U16TX[c.k] }, o));
    };
  if (c.k == "desabafo") {
    const t = fa.luto != null ? `Eu e a ${nm1(fa.luto)} combinamos de chegar juntas na final. Agora sou só eu e a mala dela na minha cabeça.` : fa.bot ? (u16AS() ? "Desculpa, gente. Eu passei o lip sync inteiro sabendo que o meu nome podia estar naquele batom." : "Desculpa, gente. Eu estou segurando desde o palco. Eu achei que ia embora sem me despedir de ninguém.") : fa.ult != null ? "Vocês sabem o que é ficar ali parada, ouvindo todos os nomes, menos o seu? Eu sei. Desde a escola." : "Tem dia que eu não sei o que estou fazendo aqui.";
    return dp({
      hu: 2,
      t,
      n: "A sala fica em silêncio.",
      op: [
        ["Sentar do lado e abraçar", "", fz(() => ({ i: a, t: u16Re(a, u16Jt(a, "aco") > 0), c: u16Ef({ rel: { [a]: Math.max(12, u16Jt(a, "aco")) }, mo: 3, fut: { k: "grata", i: a } }, a, `Você acolheu a ${nm1(a)} num momento difícil.`) }))],
        ["“Usa isso no palco.”", "um conselho", fz(() => {
          const d = u16Jt(a, "ver");
          return { i: a, t: d > 0 ? "É. É isso. Semana que vem eles vão ver." : "Eu não queria um conselho. Queria alguém.", c: u16Ef({ rel: { [a]: d } }, a, d > 0 ? `O seu conselho mexeu com a ${nm1(a)}.` : "") };
        })],
        ["Dar espaço para ela", "", fz(() => ({ n: b != null ? "" : `${nm1(a)} enxuga o rosto sozinha. Alguém passa um copo de água.`, c: u16Ef({ rel: { [a]: /misteriosa|vaidosa|raiz/.test(psT(a)) ? 10 : -10 } }, a) }))],
      ],
    });
  }
  if (c.k == "alianca")
    return dp({
      t: `Vem cá. Baixinho. ${b != null ? `Se depender da ${nm1(b)}, a gente sai antes dela. ` : ""}Eu e você, juntas. O que me diz?`,
      op: [
        ["Fechado.", "aliança", fz(() => ({ i: a, hu: 1, t: "Então ninguém viu a gente conversando.", c: u16Ef(Object.assign({ rel: { [a]: 45 }, ally: a }, b != null ? { qq: [a, b, -8] } : {}), a, `${nm1(a)} te chamou para uma aliança, e você aceitou.`) }))],
        ["Prefiro jogar sozinha.", "", fz(() => ({ i: a, t: "Respeito. Só não diga que eu não ofereci.", c: u16Ef({ rel: { [a]: -25 } }, a, `Você recusou a aliança da ${nm1(a)}.`) }))],
      ].concat(b != null ? [[`Contar tudo para a ${nm1(b)}`, "arriscado", fz(() => ({ i: b, t: `A ${nm1(a)} disse isso? Obrigada, {m}. Eu não esqueço.`.replace("{m}", nm1(S.me)), c: u16Ef({ rel: { [b]: 65, [a]: -95 }, qq: [a, b, -35], fut: { k: "boato", i: b, x: a } }, b, `Você contou o plano da ${nm1(a)} para a ${nm1(b)}.`) }))]] : []),
    });
  if (c.k == "fofoca") {
    const fb = u16Fatos(b);
    return dp({
      t: fb.win ? `Vocês repararam que a ${nm1(b)} chorou ANTES de falarem o nome dela? Ensaiado. Eu vi.` : fb.bot ? `Ouvi a ${nm1(b)} ensaiando a despedida no banheiro. Com pausa para aplauso.` : `A ${nm1(b)} me elogiou hoje. Na frente das câmeras. Quando desligaram, nem “boa noite”.`,
      n: `${nm1(b)} está a poucos passos dali.`,
      op: [
        ["Entrar na fofoca", "", fz(() => ({ i: a, hu: 1, t: "Finalmente alguém com quem conversar nesta casa!", c: u16Ef({ rel: { [a]: 32 }, fut: Math.random() < 0.55 ? { k: "boato", i: a, x: b } : null }, a, `Você fofocou sobre a ${nm1(b)} com a ${nm1(a)}.`) }))],
        [`Defender a ${nm1(b)}`, "", fz(() => ({ i: b, t: "Eu ouvi, viu? Obrigada. De verdade.", c: u16Ef({ rel: { [b]: 48, [a]: -25 } }, b, `Você defendeu a ${nm1(b)} na frente de todas.`) }))],
        [`“${nm1(b)}, vem ouvir isso!”`, "pôr as duas frente a frente", fz(() => ({ i: b, hu: 2, t: `Repete, ${nm1(a)}. Devagar.`, c: u16Ef({ rel: { [a]: -48, [b]: 12 }, qq: [a, b, -30], fame: 3 }, b, `Você pôs ${nm1(a)} e ${nm1(b)} frente a frente.`) }))],
      ],
    });
  }
  if (c.k == "tensao")
    return dp({
      i: null,
      n: `${nm1(a)} e ${nm1(b)} estão na mesma sala há uma hora e não trocaram uma palavra. Todo mundo percebeu.`,
      op: [
        ["Puxar um assunto entre as duas", "", fz(() => {
          const ok = Math.random() < 0.5 + (S.rel[a] + S.rel[b] - 860) / 1200;
          return { i: a, t: ok ? `Tá bom, tá bom. ${nm1(b)}, passa o amendoim.` : "Não estou com fome, nem com assunto.", c: u16Ef(ok ? { rel: { [a]: 14, [b]: 14 }, qq: [a, b, 26] } : { rel: { [a]: -8 } }, a, ok ? `Você quebrou o gelo entre ${nm1(a)} e ${nm1(b)}.` : "") };
        })],
        [`Perguntar baixinho para a ${nm1(a)}`, "", fz(() => ({ i: a, t: "Ela sabe o que fez. E sabe que eu sei.", c: u16Ef({ rel: { [a]: 18 } }, a) }))],
        ["Jogar um veneninho", "", fz(() => ({ i: b, hu: 2, t: `Ah, é, ${nm1(a)}? Então fala alto.`, c: u16Ef({ qq: [a, b, -32], fame: 3, rel: { [a]: -14, [b]: -14 } }, b, `Você jogou lenha entre ${nm1(a)} e ${nm1(b)}.`) }))],
        ["Deixar o silêncio falar", "", fz(() => ({ n: "O gelo no balde estala. Ninguém ri.", c: [] }))],
      ],
    });
  if (c.k == "paz")
    return dp({
      t: c.ult ? `${nm1(b)}, eu te chamei por último e você foi uma das melhores da noite. Eu estava errada.` : `${nm1(b)}, a gente vai ficar assim até a final? Eu cansei.`,
      n: `${nm1(b)} olha para ${nm1(a)}. Depois olha para você.`,
      op: [
        ["“Aceita, vai.”", "ajudar as duas", fz(() => ({ i: b, hu: 1, t: c.ult ? "Era só isso que eu queria ouvir hoje." : "…Tá. Mas o sofá da janela é meu.", c: u16Ef({ paz: [a, b], rel: { [a]: 24, [b]: 24 }, chr: ["r2f", { a, b }] }, b, `${nm1(a)} e ${nm1(b)} fizeram as pazes, com a sua ajuda.`) }))],
        ["“Bonito. Mas eu não caía nessa.”", "semear dúvida", fz(() => ({ i: b, t: "É… palavra é fácil.", c: u16Ef({ rel: { [a]: -45, [b]: 12 }, qq: [a, b, -15] }, b, `Você desconfiou das pazes de ${nm1(a)}.`) }))],
        ["Deixar as duas se resolverem", "", fz(() => {
          const ok = Math.random() < 0.6;
          return { i: b, t: ok ? "Vamos com calma. Mas vamos." : "Hoje não, amor. Hoje não.", c: u16Ef(ok ? { paz: [a, b] } : { qq: [a, b, 4] }, b) };
        })],
      ],
    });
  if (c.k == "riso")
    return dp({
      hu: 1,
      t: u16Um("riso", U16RISO),
      n: "A sala inteira cai na gargalhada.",
      op: [
        ["Rir até perder o cílio", "", fz(() => ({ i: a, hu: 1, t: "O pior é que é verdade! Tem vídeo!", c: u16Ef({ rel: { [a]: 24 }, mo: 6 }, a, "A noite terminou em gargalhada.") }))],
        ["Contar uma sua", "", fz(() => {
          const ok = Math.random() < 0.3 + Q[S.me].s.hum / 130;
          return { i: a, hu: ok ? 1 : 0, t: ok ? "PARA! Eu não consigo respirar!" : "…Ah. E aí? Ah, era só isso.", c: u16Ef(ok ? { rel: { [a]: 28 }, fame: 3, mo: 4 } : { mo: -2 }, a, ok ? "A sua história fez a sala inteira rir." : "") };
        })],
      ],
    });
  const g = u16Saiu()[0],
    w = S.ord[0];
  dp({
    t: "Gente, levanta o copo. A quem a gente brinda?",
    op: [g != null ? [`À ${nm1(g)}, que saiu hoje`, "", fz(() => ({ i: a, t: `À ${nm1(g)}. Que o palco dela seja sempre maior que este.`, c: u16Ef({ mo: 4, rel: Object.fromEntries(S.qs.filter((i) => i !== S.me && /ally|rom/.test(bdTie(i, g))).slice(0, 2).concat(a).map((i) => [i, 22])) }, a, `Vocês brindaram à ${nm1(g)}.`) }))] : null, w !== S.me && S.qs.includes(w) ? [`À ${nm1(w)}, que venceu`, "", fz(() => ({ i: w, hu: 1, t: "Para, que eu choro. Não para, não.", c: u16Ef({ rel: { [w]: 35 } }, w, `Você puxou um brinde para ${nm1(w)}.`) }))] : null, ["A mim mesma", "", fz(() => ({ i: a, hu: 1, t: /debochada|vaidosa|caótica|festeira/.test(psT(a)) ? "HA! Eu respeito a coragem." : "…Tá bom, então.", c: u16Ef({ fame: 3, mo: 3, rel: { [a]: /debochada|vaidosa|caótica|festeira/.test(psT(a)) ? 15 : -10 } }, a, "Você brindou a si mesma.") }))]].filter(Boolean),
  });
}

// ---------- 8 · conversar, entrar e sair ----------
const U16OI = {
  doce: ["Oi, {m}. Senta aqui.", "Você está com fome? Guardei um salgadinho."],
  raiz: ["Fala, {m}.", "Puxa uma almofada."],
  festeira: ["{m}! Chegou a animação!", "Pega um copo e conta tudo!"],
  dramática: ["{m}. Que noite. Que NOITE.", "Você sentiu o peso deste sofá?"],
  vaidosa: ["Pode falar. Desse lado, que é o meu melhor ângulo.", "Hum? Ah, oi, {m}."],
  misteriosa: ["Eu sabia que você vinha.", "…{m}."],
  debochada: ["Olha quem desceu do salto.", "Veio pela conversa ou pelo gelo?"],
  caótica: ["Shh! Não pisa aí, perdi um brinco!", "{m}! Segura isto. Não pergunta."],
};
function u16Fala(i) {
  if (U16.cena == 1 || !u16On()) return;
  if (S.u16.mom <= 0) return void say(i, P(["Já é tarde, {m}. Amanhã a gente conversa.", "Minha bateria social acabou. Boa noite!"]).replace("{m}", nm1(S.me)), 1);
  const L = u16Topicos(i);
  if (!L.length) return void say(i, P(["A gente já falou de tudo hoje.", "Vai circular, {m}! Tem mais gente na sala."]).replace("{m}", nm1(S.me)), 1);
  U16.tutF && U16.tutF("fala");
  u16Cam(i);
  u16Dlg({ i, t: S.riv === i ? P(["Você. Que surpresa.", "Diga logo."]) : u16F(u16Um("oi" + psT(i), U16OI[psT(i)] || U16OI.doce)), op: L.map((z) => z).concat([["Deixar para lá", "", () => (u16CamOff(), u16Fecha())]]) });
}
{
  // fechar sempre solta a câmera
  const f0 = u16Fecha;
  u16Fecha = window.u16Fecha = function () {
    f0();
    if (U16.cena != 1) u16CamOff();
  };
}
function u16Abre() {
  gm("dock");
  A.innerHTML = "";
  if (!S.u16 || S.u16.ep !== S.ep || S.u16.sn !== S.sn) S.u16 = { ep: S.ep, sn: S.sn, mom: 4, ditos: {}, log: [], cena: null };
  Object.assign(U16, { dlg: null, cena: S.u16.cena ? 2 : 0, cT: R(16, 24), ov: 3, par: null, emo: {}, n: 0 });
  U16.tk++;
  for (const k in BUB) delete BUB[k]; // 16.0: nada de balão sobrando do palco ou da Werk Room
  const oc = u16Lugares(),
    ents = [{ id: S.me, me: 1, q: Q[S.me], x: 440, y: 122, dir: 1, name: "Você" }];
  Object.keys(oc).forEach((k) => {
    const s = U16SEAT[k],
      i = oc[k];
    ents.push(
      qE(i, {
        x: s.x,
        y: s.y,
        dir: s.dir,
        st: s,
        fixed: 1,
        sfr: s.s ? 5 : 0,
        emo: () => (U16.emo[i] != null ? U16.emo[i] : u16St(i) == "WIN" ? "👑" : u16St(i) == "BOTTOM" ? "😢" : ""),
        label: () => (S.u16.mom > 0 ? `💬 ${nm1(i)} · ${rl(i)}` : `🌙 ${nm1(i)} já vai dormir`),
        use: () => u16Fala(i),
      }),
    );
  });
  world({
    kind: "unt16",
    cols: 30,
    rows: 17,
    fit: 1,
    spd: 88,
    bg: u16Bg,
    fx: u16Fx,
    top: u16Top,
    ui: u16Ui,
    ents,
    props: [
      { k: "saida", x: 434, y: 18, w: 34, h: 62, rr: 13, label: "🚪 Encerrar a noite", use: () => u16Sai() },
      { k: "ret", x: 330, y: 10, w: 48, h: 60, rr: 12, label: "🖼️ Retratos de quem já saiu", use: () => u16Ret() },
    ],
    pad: 1,
    btn: 1,
    onKey: u16Tecla,
    tick: u16Tick,
    hint: "Ande e converse",
  });
  SCN = "unt16";
  SAYT = 0;
  typeof hudR == "function" && hudR();
}
function u16Ret() {
  const g = S.elo && S.elo.length ? S.elo[S.elo.length - 1] : null;
  if (g == null) return wmsg("As molduras ainda estão vazias.");
  wmsg(`${Q[g].n} foi a última a ganhar uma moldura.`);
}
// momentos que restam: discretos, no alto da sala
function u16Ui(X, W) {
  if (!W.ctrl || !S.u16) return;
  const x = G.cv.width / G.dpr / 2,
    y = (typeof gVis == "function" ? gVis().t : 44) + 18; // sempre no meio da tela, mesmo com a sala cortada no celular
  txtC(X, S.u16.mom > 0 ? "🥂".repeat(S.u16.mom) : "🌙 A saída fica à direita", x, y, "#ffe6c0", 18);
}
function u16Sai(ja) {
  if (U16.cena == 1) return;
  if (!ja && S.u16.mom >= 3 && !S.u16.cena)
    return u16Dlg({ n: "A noite mal começou. Quer mesmo ir dormir?", op: [["Ficar mais um pouco", "", () => u16Fecha()], ["Encerrar a noite", "", () => u16Sai(1)]] });
  if (!S.u16.cena) u16Cena(1);
  U16.dlg = null;
  U16.tk++;
  if (WD) WD.ctrl = false;
  const L = [...new Set(S.u16.log)].slice(-4),
    fim = () => {
      const nx = S.qs.length <= 3 || S.ep + 1 >= 7;
      A.innerHTML = `<div class="u16-d so fim"><div class=u16-f><span class=u16-tag>🌙 FIM DO EPISÓDIO ${S.ep + 1}</span>${L.length ? `<ul class=u16-l>${L.map((t) => `<li>${t}</li>`).join("")}</ul>` : "<p class=u16-n>Uma noite quieta. Às vezes é o que a casa precisa.</p>"}<p class=u16-n>${nx ? "Amanhã é a Grande Final." : `Restam ${S.qs.length} queens. Amanhã tem prova nova.`}</p><div class="u16-o um"><button type=button class=btn onclick="nxt()">${nx ? "👑 Ir para a Grande Final" : "Próximo episódio"} ▸</button></div></div></div>`;
      U16.dlg = { op: [["", "", () => nxt()]] };
    };
  if (typeof a16Fim == "function") return a16Fim(fim);
  fim();
}

// ---------- 9 · encaixe: entra no lugar da sala antiga e volta no episódio seguinte ----------
{
  const un0 = untuck;
  untuck = window.untuck = function () {
    // confessionário primeiro (narrative.js); espectadora e final seguem o caminho antigo
    if (!S || S.spec || ce().f || !S.qs.includes(S.me) || S.qs.length < 3 || !S.res || !S.ord) return un0.apply(this, arguments);
    if (S.cfe !== S.ep) return un0.apply(this, arguments);
    d16Vai(4);
    u16Abre();
    if (typeof a16Bast == "function") a16Bast();
  };
  const nx0 = nxt;
  nxt = window.nxt = function () {
    const ep = S.ep,
      r = nx0.apply(this, arguments);
    if (!S || S.ep === ep || S.spec || S.fn) return r;
    const L = (S.u16f || []).filter((f) => f.ep === ep);
    S.u16f = [];
    S.u16p = (S.u16p || []).filter((p) => p.ep >= S.ep);
    let dito = 0;
    L.slice(-3).forEach((f) => {
      if (!syIn(f.i)) return;
      let t, i = f.i;
      if (f.k == "grata") {
        S.prep = Math.min(30, (S.prep || 0) + 5);
        t = `${nm1(S.me)}, não esqueci de ontem à noite. Já separei um canto do ensaio para você.`;
        S.log.push([-1, `💗 ${nm1(i)} retribuiu a noite de ontem: +5 de ensaio para você.`]);
      } else if (f.k == "vinga") {
        S.mo = Math.max(0, S.mo - 4);
        t = P([`Dormiu bem, ${nm1(S.me)}? Eu fiquei acordada. Pensando em você.`, "Bom dia para quase todas."]);
        S.log.push([-1, `🗯️ ${nm1(i)} ainda está com a noite de ontem na garganta.`]);
      } else if (f.k == "boato" && syIn(f.x)) {
        i = f.x;
        S.rel[i] = bdCl(S.rel[i] - 45, 0, 1000);
        t = `Engraçado, ${nm1(S.me)}. Chegou no meu ouvido uma coisa que você andou dizendo.`;
        S.log.push([-1, `👂 ${nm1(i)} ficou sabendo da fofoca de ontem.`]);
      }
      if (t && !dito) {
        dito = 1;
        setTimeout(() => d16Sala() && !wblk() && say(i, t, 1), 16000);
      }
    });
    return r;
  };
}
if (typeof SCNL != "undefined") SCNL.unt16 = "BASTIDORES";
if (typeof MUSK != "undefined") MUSK.unt16 = MUSK.unt || "werk";
