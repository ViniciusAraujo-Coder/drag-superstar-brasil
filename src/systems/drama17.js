// =====================================================================
// 12.0 · BARRACO COM COMEÇO, MEIO E FIM
// =====================================================================
// Antes: duas queens gritavam três balões e a câmera dava um zoom. Agora é uma cena:
//   o motivo → as duas frente a frente → a sala reage → a briga cresce → você decide se entra → um final entre seis.
// Na Werk Room nada abre sozinho: as duas começam a discutir num canto e um aviso oferece "ver de perto".
// Quem não vai, perde: a briga acaba sem você e fica registrada no diário.
// c17Cena toca a cena em qualquer sala. Cada passo é um objeto:
//   { i: quem fala, t: fala, n: narração, g: { id: gesto }, em: { id: emoji }, cam: [plano, id], fx, op: [[rótulo, detalhe, fn]] }
// =====================================================================
const C17 = { on: 0, q: [], g: {}, r: null, el: null, t: 0, op: null, sel: 0 };
const D17 = { ult: null };
const c17E = (i) => WD && WD.ents.find((e) => e.id === i || (i === S.me && e.me));
const c17Emo = (i, em) => {
  const e = c17E(i);
  if (!e) return;
  if (typeof u16On == "function" && u16On()) U16.emo[i] = em;
  else e.qlEmo = em ? { em, u: qlNow() + 60000 } : null;
};
// gestos: cada um mexe no corpo dela; u = segundos desde que começou, o = com quem ela está falando
const c17Vira = (e, o) => o && (e.dir = o.x < e.x ? 1 : 2);
const C17G = {
  olha: (e, u, o) => (c17Vira(e, o), (e.sfr = 20 + (Math.floor(u * 2) % 4))),
  avanca: (e, u, o, dt) => {
    c17Vira(e, o);
    if (u < 0.45 && o && Math.abs(o.x - e.x) > 26) (e.x += (e.dir == 1 ? -26 : 26) * dt), (e.sfr = 10 + (Math.floor(u * 14) % 8));
    else e.sfr = Math.floor(u * 4) % 2 ? 4 : 33;
  },
  recua: (e, u, o, dt) => {
    c17Vira(e, o);
    if (u < 0.4) e.x += (e.dir == 1 ? 24 : -24) * dt;
    e.sfr = 0;
  },
  aponta: (e, u, o) => (c17Vira(e, o), (e.sfr = u % 0.9 < 0.55 ? 4 : 33)),
  grita: (e, u, o) => (c17Vira(e, o), (e.sfr = Math.floor(u * 7) % 2 ? 4 : 33), (e.jy = Math.floor(u * 9) % 2 ? 1 : 0)),
  bracos: (e) => ((e.dir = 0), (e.sfr = 0), (e.pose = 4)),
  costas: (e) => ((e.dir = 3), (e.sfr = 0)),
  chora: (e, u) => ((e.dir = 0), (e.sfr = 5), (e.jy = -6 + (Math.floor(u * 5) % 2 ? 1 : 0))),
  ri: (e, u) => ((e.dir = 0), (e.sfr = Math.floor(u * 6) % 2 ? 34 : 3), (e.jy = Math.floor(u * 6) % 2 ? 2 : 0)),
  susto: (e, u, o) => (c17Vira(e, o), (e.jy = u < 0.3 ? Math.round(Math.sin((u / 0.3) * 3.14) * 6) : 0), (e.sfr = u < 0.5 ? 34 : 0)),
  abraca: (e, u, o, dt) => {
    c17Vira(e, o);
    if (o && Math.abs(o.x - e.x) > 13) (e.x += (e.dir == 1 ? -22 : 22) * dt), (e.sfr = 10 + (Math.floor(u * 12) % 8));
    else e.sfr = 33;
  },
  separa: (e, u) => ((e.dir = 0), (e.sfr = Math.floor(u * 3) % 2 ? 34 : 33)),
};
function c17Tick(dt) {
  C17.t += dt;
  // ninguém fala por cima da cena
  for (const k in BUB) delete BUB[k];
  for (const id in C17.g) {
    const g = C17.g[id],
      e = c17E(+id);
    if (!e || (e.path && e.path.length)) continue;
    g.u += dt;
    C17G[g.k](e, g.u, c17E(g.o), dt);
  }
  if (C17.el && !C17.ok && C17.t > C17.min) {
    C17.ok = 1;
    const b = C17.el.querySelector(".r17-c");
    b && b.classList.add("on");
  }
}
function c17Gesto(i, k, o) {
  const e = c17E(i);
  if (!e || !C17G[k]) return;
  e.pose = 0;
  e.jy = 0;
  C17.g[i] = { k, o, u: 0 };
}
function c17Passo() {
  const p = C17.q.shift();
  if (!p) return c17Fecha();
  C17.t = 0;
  C17.ok = 0;
  C17.min = p.op ? 0 : p.ms || 0.6;
  Object.entries(p.g || {}).forEach(([i, k]) => c17Gesto(+i, k, C17.par.find((x) => x !== +i)));
  Object.entries(p.em || {}).forEach(([i, em]) => c17Emo(+i, em));
  if (p.cam) {
    const e = p.cam[1] != null && c17E(p.cam[1]),
      c = C17.c;
    camHold(p.cam[0], e ? (e.x * 2 + c[0]) / 3 : c[0], c[1] + (C17.alto ? -18 : p.cam[0] == "wide" ? 0 : 26), 0.8);
  }
  if (p.fx == "treme" && typeof fxShake == "function") fxShake(1.5, 0.35);
  if (p.sf) snd(p.sf);
  p.fn && p.fn();
  C17.op = p.op || null;
  C17.sel = 0;
  c17Luz(p.i);
  const q = p.i === "tina" ? PRODQ : p.i != null ? Q[p.i] : null,
    nm = p.i === "tina" ? "Tina, no megafone" : p.i === S.me ? "Você" : p.i != null ? nm1(p.i) : "";
  C17.el.innerHTML = `<div class="c17-c${q ? "" : " so"}" role=dialog aria-label="${C17.ttl}">${q ? `<div class=c17-p>${av(q, 84, p.md == null ? 0 : p.md)}</div>` : ""}<div class=c17-b><span class=c17-tag>${C17.ttl}</span>${nm ? `<b class=c17-n>${nm}</b>` : ""}<p class="${p.t ? "c17-t" : "c17-na"}">${p.t || p.n}</p>${p.t && p.n ? `<p class=c17-na>${p.n}</p>` : ""}${p.ch && p.ch.length ? `<div class=c17-ch>${p.ch.map(([c, t]) => `<span class="chip ${c}">${t}</span>`).join("")}</div>` : ""}</div>${
    p.op
      ? `<div class=c17-o>${p.op.map((o, k) => `<button type=button class=btn data-k=${k}><b>${o[0]}</b><small>${o[1]}</small></button>`).join("")}</div>`
      : `<div class=c17-f>${C17.q.length > 1 ? "<button type=button class='btn sm ghost c17-x'>Pular ⏩</button>" : ""}<button type=button class="btn r17-c">Continuar ▸</button></div>`
  }</div>`;
  const b = C17.el.querySelector(".r17-c"),
    x = C17.el.querySelector(".c17-x");
  if (b) b.onclick = c17Segue;
  if (x) x.onclick = c17Pula;
  C17.el.querySelectorAll(".c17-o .btn").forEach((o) => (o.onclick = () => c17Op(+o.dataset.k)));
  c17Marca();
}
// quem está na briga fica aceso; quem comenta acende na hora de falar; o resto da sala escurece
function c17Luz(fala) {
  if (!WD) return;
  WD.ents.forEach((e) => {
    const i = e.me ? S.me : e.id;
    if (typeof i != "number") return;
    e.flt = !C17.on || C17.par.includes(i) || i === fala ? null : `brightness(${C17.g[i] ? 0.72 : 0.45}) saturate(.8)`;
  });
}
const c17Marca = () => C17.el && C17.el.querySelectorAll(".c17-o .btn").forEach((b, k) => b.classList.toggle("on", k == C17.sel));
function c17Segue() {
  if (C17.op || !C17.ok) return;
  typeof sfx == "function" && sfx("tick");
  c17Passo();
}
// pular leva até a sua decisão; depois dela, até o desfecho
function c17Pula() {
  while (C17.q.length > 1 && !C17.q[0].op) {
    const p = C17.q.shift();
    p.fn && p.fn();
  }
  c17Passo();
}
function c17Op(k) {
  const o = C17.op && C17.op[k];
  if (!o) return;
  C17.op = null;
  typeof sfx == "function" && sfx("tick");
  C17.q = (o[2]() || []).concat(C17.q);
  c17Passo();
}
function c17Fecha() {
  const r = C17.r,
    el = C17.el;
  C17.on = 0;
  c17Luz();
  C17.g = {};
  C17.r = C17.el = null;
  t15OvFim(el, r);
}
function c17Cena({ ttl, par, c, beats, alto }) {
  return new Promise((res) => {
    Object.assign(C17, { on: 1, ttl, par, c, q: beats, g: {}, r: res, op: null, alto });
    C17.el = t15Ov(alto ? "c17 alto" : "c17", "");
    T15.ovTick = c17Tick;
    T15.ovKey = (k, ev) => {
      if (ev && ev.repeat) return;
      const ok = k == "e" || k == " " || k == "enter";
      if (C17.op) {
        const n = C17.op.length;
        if (/^[1-5]$/.test(k)) return c17Op(k - 1);
        if (/^arrow(left|up)$|^[aw]$/.test(k)) C17.sel = (C17.sel + n - 1) % n;
        else if (/^arrow(right|down)$|^[sd]$/.test(k)) C17.sel = (C17.sel + 1) % n;
        else if (ok) return c17Op(C17.sel);
        c17Marca();
      } else if (ok) c17Segue();
    };
    c17Passo();
  });
}

// ---------- por que elas brigam ----------
const D17AB = {
  inv: [["Parabéns pela vitória, {b}. Deve ser ótimo competir com vento a favor.", "Obrigada. Deve ser ruim competir com você mesma e perder."], ["Eu costurei até as três da manhã!", "E eu dormi. Olha o resultado."]],
  copia: [["{b}, engraçado. A sua última passarela estava MUITO parecida com a minha.", "Parecida? A minha tinha bainha."], ["Eu desenhei aquilo na sua frente!", "Se eu fosse copiar alguém, copiava alguém do topo."]],
  ult: [["Me chamou por último, {b}. E ainda suspirou.", "Eu suspiro com todo mundo. É asma."], ["Eu carreguei aquela equipe!", "Carregou? Só se foi a sacola."]],
  cap: [["Você era a capitã, {b}. Capitã de quê, eu ainda não descobri.", "De uma equipe que não ouvia. Você, no caso."], ["Eu quase fui embora por sua causa!", "Quase. Agradece a mim ou aos jurados?"]],
  lip: [["Está confortável aí, {b}? No espelho dela?", "Eu dublei. Ela dublou. Alguém tinha que ficar."], ["Você nem se despediu direito!", "Eu chorei no banheiro, tá? Não fiz plateia."]],
  riv: [["De todos os lugares desta sala, você escolheu ficar no meu.", "Tem seu nome? Porque eu só vi purpurina velha."], ["Você faz isso de propósito!", "Eu respiro de propósito também. Quer reclamar?"]],
  kit: [["Quem mexeu no meu kit deixou digital de glitter rosa. {b}, abre a mão.", "Eu uso glitter rosa desde 2009. Vai prender o carnaval inteiro?"], ["Sumiu o meu pincel de contorno!", "Isso explica o seu rosto hoje."]],
  peruca: [["{b}, essa peruca na sua cabeça tem etiqueta. Com o MEU nome.", "Estava no chão. No chão é achado."], ["Ela estava SECANDO!", "Ah. Então é por isso que estava fria."]],
  espelho: [["Faz quarenta minutos que você está nesse espelho, {b}.", "Tem rosto que precisa de quarenta. Tem rosto que precisa de sorte."], ["Tem fila, sabia?", "Então tem gente aprendendo."]],
};
// quem está em volta também tem opinião
const D17PL = {
  doce: ["Gente, por favor… eu trouxe bolo.", "Dá a mão para ela. Alguém dá a mão!"],
  debochada: ["Continua, que eu estou anotando.", "Eu pagaria ingresso. Eu pagaria CAMAROTE."],
  dramática: ["Eu não aguento! Estou passando mal por elas!", "Isso é uma tragédia. Que luz linda."],
  vaidosa: ["Longe da minha arara, por favor.", "Se voar peruca, que não seja em mim."],
  misteriosa: ["Eu sonhei com isso.", "Ela ainda não falou o pior."],
  festeira: ["Quer que eu ponha uma música? Uma lenta?", "Isso se resolve na pista, meninas!"],
  caótica: ["BRIGA! Quer dizer… que horror. BRIGA!", "Eu apostei na outra."],
  raiz: ["Respirem as duas, que isso não leva a nada.", "Lá em casa isso se resolve capinando."],
};
function d17Motivo(a, b, why) {
  const ep = S.ep - 1,
    h = (i) => (S.hist && S.hist[i] ? S.hist[i][ep] : null) || "",
    T = S.t16 && S.t16.ep === ep ? S.t16 : null,
    ca = m17Hist(a).slice(-1)[0],
    cb = m17Hist(b).slice(-1)[0],
    u = S.d17u || [],
    L = [],
    add = (w, k, x, y, n) => L.push({ w: w + R(0, 1) - (u.includes(k) ? 2.5 : 0), k, a: x, b: y, n });
  if (why) add(9, "riv", a, b, why);
  [[a, b], [b, a]].forEach(([x, y]) => {
    if (/WIN|TOP2/.test(h(y)) && /LOW|BOTTOM/.test(h(x))) add(3, "inv", x, y, `${nm1(x)} quase saiu na semana passada. ${nm1(y)} ganhou.`);
    if (T && T.ult && T.ult.i === x && T.ult.por === y) add(3.4, "ult", x, y, `${nm1(x)} foi a última escolhida na prova em equipe. Quem escolhia era ${nm1(y)}.`);
    if (T && T.caps && Object.values(T.caps).includes(y) && S.tm && S.tm[x] != null && S.tm[x] === S.tm[y] && /LOW|BOTTOM/.test(h(x))) add(3.2, "cap", x, y, `${nm1(y)} foi capitã, e ${nm1(x)} acha que pagou a conta.`);
    if (S.v && S.v[0] === y && (S.elo || []).some((g) => (S.eep || {})[g] == ep && /ally|rom/.test(bdTie(x, g)))) add(3.5, "lip", x, y, `${nm1(y)} venceu o lip sync que tirou a melhor amiga de ${nm1(x)}.`);
  });
  if (ca && cb && ca.c == cb.c && ca.ep === ep && cb.ep === ep) add(2.8, "copia", a, b, `As duas foram de ${M17C[ca.c][1].toLowerCase()} na mesma passarela.`);
  if (psHas(S.pr, a, b)) add(2.4, "riv", a, b, "Essas duas não se cruzam sem faísca.");
  add(1, "kit", a, b, `Sumiu um pincel do kit de ${nm1(a)}.`);
  add(1, "peruca", a, b, `${nm1(a)} reconheceu uma peruca. Na cabeça errada.`);
  add(1, "espelho", a, b, `${S.qs.length} queens, um espelho bom.`);
  return L.sort((x, y) => y.w - x.w)[0];
}

// ---------- como acaba ----------
const D17F = {
  resolve: (o) => [
    { i: o.b, t: P(["…Tá. Eu fui grossa. Desculpa.", "Olha, você tem um ponto. Um. Mas tem.", "Eu estou nervosa com a prova. Descontei em você."]), g: { [o.b]: "recua", [o.a]: "olha" }, em: { [o.b]: "😔", [o.a]: "" }, cam: ["close", o.b], md: 2 },
    { i: o.a, t: P(["Eu também estou. Vem cá, sua ridícula.", "Aceito. E não conta para ninguém que eu disse isso.", "Tá bom. Mas eu ainda acho que eu tinha razão."]), g: { [o.a]: "abraca", [o.b]: "abraca" }, em: { [o.a]: "💞", [o.b]: "💞" }, cam: ["medium"], md: 1 },
  ],
  piora: (o) => [
    { i: o.a, t: P(["Você é pequena, {b}. E não é da altura que eu estou falando.", "Quando você sair, ninguém vai notar. Nem o espelho."]).replace("{b}", nm1(o.b)), g: { [o.a]: "avanca", [o.b]: "susto" }, em: { [o.b]: "😳" }, cam: ["close", o.a], fx: "treme", sf: "miss" },
    { i: o.b, t: P(["Agora acabou. Para mim, você não existe mais.", "Guarda essa frase. Você vai precisar dela na dublagem."]), g: { [o.b]: "aponta", [o.a]: "bracos" }, em: { [o.b]: "🔥", [o.a]: "😤" }, cam: ["close", o.b] },
  ],
  corta: (o) => [
    { i: "tina", t: P(["MENINAS! Microfone aberto custa caro. Cada uma na sua bancada.", "Corta! Isso está ótimo, mas a gente tem prova hoje!", "Eu tenho UMA caixa de som, e vocês duas estão mais altas que ela. Chega!"]), g: { [o.a]: "susto", [o.b]: "susto" }, em: { [o.a]: "", [o.b]: "" }, cam: ["wide"], sf: "miss" },
    { n: "As duas se afastam sem se olhar. Ninguém pediu desculpa.", g: { [o.a]: "costas", [o.b]: "bracos" }, cam: ["medium"] },
  ],
  riso: (o) => {
    const x = o.obs[0] != null ? o.obs[0] : o.b;
    return [
      { i: x, t: P(["Licença, só vim pegar o meu cílio, que está colado na testa da {b}.", "Alguém viu o meu salto? {a}, você está segurando ele. Como arma.", "Desculpa interromper. A cola quente está pegando fogo. Pouco."]).replace("{b}", nm1(o.b)).replace("{a}", nm1(o.a)), g: { [x]: "separa", [o.a]: "olha", [o.b]: "olha" }, em: { [o.a]: "🤨", [o.b]: "🤨" }, cam: ["medium", x] },
      { n: "Silêncio. Alguém solta um ronco de riso, e pronto: ninguém mais lembra do começo da briga.", g: { [o.a]: "ri", [o.b]: "ri" }, em: { [o.a]: "😂", [o.b]: "😂" }, sf: "win", cam: ["medium"] },
    ];
  },
  choro: (o) => [
    { i: o.b, t: P(["Eu não durmo há três dias. Eu só queria que uma pessoa, UMA, fosse gentil.", "Hoje era aniversário da minha mãe. E eu estou aqui, brigando por isso."]), g: { [o.b]: "chora", [o.a]: "recua" }, em: { [o.b]: "😢", [o.a]: "😶" }, cam: ["close", o.b], md: 2 },
    { i: o.a, t: P(["…Eu não sabia.", "Ai. Eu… vou buscar uma água."]), g: { [o.a]: "olha" }, cam: ["medium", o.a], md: 2, n: "Ela não pede desculpa. Mas também não vai embora." },
  ],
  frio: (o) => [
    { i: o.b, t: P(["Terminou? Que bom. Eu tenho uma bainha para fazer.", "Pode ficar com a última palavra. Eu fico com a última vaga."]), g: { [o.b]: "costas", [o.a]: "grita" }, em: { [o.b]: "", [o.a]: "💢" }, cam: ["medium", o.b] },
    { n: `${nm1(o.a)} fica falando sozinha no meio da sala.`, g: { [o.a]: "bracos" }, em: { [o.a]: "😤" }, cam: ["medium", o.a] },
  ],
};
const D17EF = {
  resolve: [26, "Fizeram as pazes. Por enquanto."],
  piora: [-45, "Isso ainda vai voltar. Talvez hoje à noite."],
  corta: [-15, "A briga parou. O assunto, não."],
  riso: [14, "Salvas pelo ridículo."],
  choro: [6, "Ninguém ganhou essa."],
  frio: [-25, "Acabou sem acabar."],
};
// o final depende da relação, do temperamento das duas e de quem está em volta; os dois últimos quase não repetem
function d17Peso(a, b, obs, so) {
  const T = [psT(a), psT(b)].join(),
    q = qlQv(a, b),
    w = {
      resolve: 0.9 + (q > 0 ? 1.4 : 0) + (/doce|raiz/.test(T) ? 0.8 : 0),
      piora: 0.9 + (q < -30 ? 1.5 : 0) + (/dramática|vaidosa/.test(T) ? 0.7 : 0),
      corta: 1,
      riso: 0.6 + (/caótica|festeira|debochada/.test(obs.map(psT).join()) ? 1 : 0),
      choro: 0.4 + (/doce|dramática/.test(psT(b)) ? 1 : 0),
      frio: 0.8 + (/misteriosa|raiz/.test(psT(b)) ? 1 : 0),
    };
  (S.d17h || []).slice(-2).forEach((k) => (w[k] *= 0.12));
  const L = Object.entries(w).filter(([k]) => !so || so.includes(k));
  let r = Math.random() * L.reduce((s, x) => s + x[1], 0);
  return (L.find((x) => (r -= x[1]) <= 0) || L[0])[0];
}
function d17Final(o, k, ef, frase) {
  const [d, tx] = D17EF[k];
  S.d17h = (S.d17h || []).concat(k).slice(-3);
  const ch = bdApply(Object.assign({ qq: [o.a, o.b, d] }, ef || {}), { i: o.a, k: "" }) || [];
  if (k == "piora") {
    if (!psHas(S.pr, o.a, o.b)) {
      (S.pr = S.pr || []).push([o.a, o.b]);
      ch.push(["dn", `⚔️ ${nm1(o.a)} × ${nm1(o.b)}`]);
    }
    d16Pend({ k: "dr", a: o.a, b: o.b, why: "a briga da Werk Room não terminou" });
  } else ch.push([d > 0 ? "up" : "dn", `${d > 0 ? "💗" : "💔"} ${nm1(o.a)} e ${nm1(o.b)}`]);
  if (k != "resolve" && k != "riso") bdChr("brig", { a: o.a, b: o.b, w: o.why });
  S.log.push([-1, `🔥 ${nm1(o.a)} × ${nm1(o.b)}: ${o.why} ${tx}`]);
  S.d17c = { ep: S.ep, ids: [o.a, o.b] };
  D17.ult = o.fim = k;
  return D17F[k](o).concat([{ n: `${frase ? frase + " " : ""}${tx}`, ch, cam: ["wide"], g: { [o.a]: /resolve|riso/.test(k) ? "olha" : "costas" } }]);
}
function d17Opcoes(o) {
  const { a, b, obs } = o,
    ap = 0.45 + ((S.rel[a] + S.rel[b]) / 2 - 430) / 700 + (S.fame[S.me] - 50) / 300,
    lado = (x, y) => () =>
      [
        { i: S.me, t: P([`Ei. ${nm1(x)} tem razão, e você sabe.`, `Deixa ${nm1(x)} em paz.`]), g: { [y]: "susto", [x]: "olha", [S.me]: "separa" }, em: { [y]: "😠", [x]: "🥹" } },
        { i: y, t: P(["Ah, agora são duas? Tá anotado.", "Que bonito. Ensaiaram?"]), g: { [y]: "aponta" } },
      ].concat(d17Final(o, d17Peso(a, b, obs, ["piora", "frio", "choro"]), { rel: { [x]: 70, [y]: -70 }, fame: 2 }, `${nm1(x)} não vai esquecer. ${nm1(y)} também não.`));
  return [
    [
      "Entrar no meio",
      ap > 0.6 ? "as duas te escutam" : ap > 0.4 ? "pode dar certo" : "elas mal te escutam",
      () =>
        [{ i: S.me, t: P(["Chega, as duas. Uma de cada vez.", "Vocês vão gastar a voz aqui e dublar com o quê?"]), g: { [S.me]: "separa", [a]: "olha", [b]: "olha" }, cam: ["medium"] }].concat(
          Math.random() < ap
            ? d17Final(o, d17Peso(a, b, obs, ["resolve", "riso", "choro"]), { rel: { [a]: 32, [b]: 32 }, fame: 2 }, "Elas te ouviram.")
            : [{ i: a, t: "Ninguém te chamou aqui!", g: { [a]: "grita" }, em: { [a]: "💢" }, fx: "treme" }].concat(d17Final(o, d17Peso(a, b, obs, ["piora", "corta", "frio"]), { rel: { [a]: -14, [b]: -14 } }, "Sobrou para você.")),
        ),
    ],
    [`Ficar com ${nm1(a)}`, "ela tem um motivo", lado(a, b)],
    [`Ficar com ${nm1(b)}`, "ela foi cobrada na frente de todas", lado(b, a)],
    ["Só olhar", "não é da sua conta", () => d17Final(o, d17Peso(a, b, obs), {}, "")],
  ];
}

// ---------- a cena na Werk Room ----------
// até três queens por perto param o que estão fazendo e fazem roda
function d17Roda(W, a, b, c) {
  const dist = (e) => Math.hypot(e.x - c[0], e.y - c[1]),
    L = W.ents
      .filter((e) => !e.me && typeof e.id == "number" && e.id !== a && e.id !== b && !e.sit && !e.goSeat && dist(e) < 170)
      .sort((p, q) => dist(p) - dist(q))
      .slice(0, 3);
  L.forEach((e, n) => {
    qlStop(W, e, 0);
    e.path = [];
    e.wander = 0;
    e.spd = 70;
    const t = nearFree(W, ...tOf(W, c[0] + [-58, 58, -30][n], c[1] + [10, 10, 22][n]), e);
    if (t) qlPath(W, e, [t[0] * TS + 8, t[1] * TS + 11]);
  });
  // quem não é da roda dá espaço
  W.ents.forEach((e) => {
    if (e.me || typeof e.id != "number" || e.id === a || e.id === b || L.includes(e) || e.sit || Math.hypot(e.x - c[0], (e.y - c[1]) * 1.3) > 62) return;
    const t = nearFree(W, ...tOf(W, c[0] + (e.x < c[0] ? -96 : 96), c[1] + 16), e);
    qlStop(W, e, 0);
    e.spd = 80;
    if (t) qlPath(W, e, [t[0] * TS + 8, t[1] * TS + 11]);
  });
  return L.map((e) => e.id);
}
// o canto com menos gente em volta
function d17Canto(W, a, b) {
  const cheio = (p) => W.ents.filter((e) => typeof e.id == "number" && e.id !== a && e.id !== b && Math.hypot(e.x - (p[0][0] + p[1][0]) / 2, e.y - p[0][1]) < 64).length;
  // só os cantos do alto: embaixo, o painel taparia as duas
  return QLPAIR.filter((p) => p[0][1] < 150).sort((x, y) => cheio(x) - cheio(y))[0];
}
// falas da noite (copo, sono) ficam na noite
const D17QT = { doce: ["Eu engoli isso a semana inteira. Chega!", "Eu sou boazinha, não sou boba!"], festeira: ["E eu achando que hoje ia ser divertido!", "Desliga a música. Ah, não tem? Então liga, que eu quero gritar!"] };
async function d17Abre(a, b, why) {
  const W = WD;
  if (C17.on || T15.ov || !d16Sala()) return;
  d17Aviso();
  const m = (QL.ev && QL.ev.k == "briga" && QL.ev.m) || d17Motivo(a, b, why),
    ea = c17E(m.a),
    eb = c17E(m.b);
  if (!ea || !eb) return;
  S.dr = S.drw = null;
  S.d16b = S.ep;
  S.d17u = (S.d17u || []).concat(m.k).slice(-4);
  [ea, eb].forEach((e) => {
    qlStop(W, e, 0);
    e.wander = 0;
    e.sit = e.goSeat = 0;
  });
  // se não estão frente a frente, procuram o canto livre mais perto
  if (Math.abs(ea.y - eb.y) > 6 || Math.abs(ea.x - eb.x) > 44) {
    const p = d17Canto(W, m.a, m.b);
    ea.spd = eb.spd = 90;
    qlPath(W, ea, p[0]);
    qlPath(W, eb, p[1]);
  }
  const ate = (e) => (e.path && e.path.length ? e.path[e.path.length - 1] : [e.x, e.y]),
    c = [(ate(ea)[0] + ate(eb)[0]) / 2, ate(ea)[1] - 14],
    obs = d17Roda(W, m.a, m.b, [c[0], c[1] + 14]);
  QL.ev = { k: "d17", ids: [m.a, m.b].concat(obs), st: 1, t: 0, obs: [] };
  Object.keys(BUB).forEach((k) => delete BUB[k]);
  W.ctrl = false;
  W.near = null;
  if (W.me) W.me.path = [];
  const o = { a: m.a, b: m.b, obs, why: m.n[0].toUpperCase() + m.n.slice(1).replace(/([^.!?])$/, "$1.") },
    F = (D17AB[m.k] || D17AB.riv).map((x) => x.map((s) => s.replace("{b}", nm1(m.b)).replace("{a}", nm1(m.a)))),
    qt = u16Um("qd" + psT(o.a), D17QT[psT(o.a)] || U16QT[psT(o.a)] || U16QT.raiz),
    ob = P(obs),
    todas = (k, x) => Object.fromEntries(obs.map((i) => [i, i === x ? "separa" : k])),
    emo = (em) => Object.fromEntries(obs.map((i) => [i, em]));
  typeof sfx == "function" && sfx("gasp");
  const beats = [
    { n: o.why, g: { [o.a]: "olha", [o.b]: "olha", ...todas("olha") }, em: emo("👀"), cam: ["medium"], ms: 1.1 },
    { i: o.a, t: F[0][0], g: { [o.a]: "avanca" }, em: { [o.a]: "😤" }, cam: ["medium", o.a] },
    { i: o.b, t: F[0][1], g: { [o.b]: "bracos", [o.a]: "olha" }, em: { [o.b]: "🙄" }, cam: ["medium", o.b] },
  ];
  if (ob != null) beats.push({ i: ob, t: u16Um("pl17" + psT(ob), D17PL[psT(ob)] || D17PL.raiz), g: todas("susto", ob), em: Object.assign(emo("🍿"), { [ob]: "" }), cam: ["wide"] });
  beats.push(
    { i: o.a, t: F[1][0], g: { [o.a]: "grita", [o.b]: "olha" }, em: { [o.a]: "💢" }, cam: ["close", o.a], fx: "treme" },
    { i: o.b, t: F[1][1], g: { [o.b]: "aponta", [o.a]: "susto" }, em: { [o.b]: "🔥", [o.a]: "😳" }, cam: ["close", o.b] },
    { i: o.a, t: qt, g: { [o.a]: "grita", [o.b]: "grita", ...todas("susto") }, em: { ...emo("😱"), [o.a]: "💢" }, cam: ["medium"], fx: "treme" },
    { n: "A sala inteira olha para você.", g: { [o.a]: "olha", [o.b]: "olha" }, cam: ["medium"], op: d17Opcoes(o) },
  );
  await c17Cena({ ttl: "🔥 BARRACO", par: [o.a, o.b], c, beats });
  if (WD !== W) return;
  u16CamOff();
  W.ctrl = true;
  [S.me, o.a, o.b].concat(obs).forEach((i) => {
    const e = c17E(i);
    if (e) (e.pose = e.jy = e.sfr = 0), c17Emo(i, "");
  });
  qlEvEnd(W);
  // depois da cena, cada uma vive o que sobrou dela
  const tr = { choro: o.b, piora: o.a }[o.fim],
    f = tr != null && qlFreeSpot(W, "chorar");
  if (f && c17E(tr)) qlStart(W, c17E(tr), "chorar", f[0], f[1]);
}
// aviso discreto: tem briga na sala, e ir ver é escolha sua
function d17Aviso(a, b) {
  if (typeof HTMLElement == "undefined") return;
  const v = document.getElementById("d17av");
  if (v) v.remove();
  if (a == null) return;
  const el = document.createElement("button");
  el.type = "button";
  el.id = "d17av";
  el.className = "btn sm";
  el.innerHTML = `🔥 <b>${nm1(a)}</b> e <b>${nm1(b)}</b> estão discutindo <span>Ver de perto ▸</span>`;
  el.onclick = () => d17Abre(a, b);
  g9Game().appendChild(el);
  // saiu da sala ou entrou uma cena: o aviso não vai junto
  const olha = setInterval(() => {
    if (el.isConnected && d16Sala() && !CINE.on) return;
    clearInterval(olha);
    el.remove();
  }, 250);
}

(() => {
  if (typeof HTMLElement == "undefined" || !document.getElementById("game")) return;
  const es0 = qlEvStart;
  qlEvStart = window.qlEvStart = function (W, k) {
    const r = es0.apply(this, arguments),
      ev = QL.ev;
    if (k == "briga" && ev && ev.k == "briga") {
      const p = d17Canto(W, ...ev.ids);
      ev.ids.forEach((i, n) => c17E(i) && qlPath(W, c17E(i), p[n]));
    }
    return r;
  };
  const er0 = qlEvRun;
  qlEvRun = window.qlEvRun = function (W, dt) {
    const ev = QL.ev;
    if (ev && ev.k == "d17") return;
    if (!ev || ev.k != "briga") return er0.apply(this, arguments);
    const [ea, eb] = ev.ids.map((i) => c17E(i));
    if (!ea || !eb || ea.sit || eb.sit) return d17Aviso(), qlEvEnd(W);
    ev.t += dt;
    if (!ev.st) {
      if ((ea.path.length || eb.path.length) && ev.t < 9) return;
      ev.st = 1;
      ev.t = 0;
      ev.m = d17Motivo(ea.id, eb.id);
      if (d16Sala() && !T15.on) d17Aviso(ev.m.a, ev.m.b);
      say(ev.m.a, P(["A gente precisa conversar. Agora.", "Você. Aqui. Já."]), 1);
      return;
    }
    // de longe: gesto e cara feia, sem sequestrar a câmera
    [ea, eb].forEach((e, n) => {
      const o = n ? ea : eb;
      e.dir = o.x < e.x ? 1 : 2;
      e.sfr = Math.floor(ev.t / 1.6) % 2 == n ? (ev.t % 0.8 < 0.5 ? 4 : 33) : 0;
      if (!e.qlEmo || e.qlEmo.u < qlNow() + 500) e.qlEmo = { em: n ? "😤" : "💢", u: qlNow() + 2500 };
    });
    if (ev.t > 30 || !d16Sala()) {
      d17Aviso();
      ea.qlEmo = eb.qlEmo = null;
      qlQd(ea.id, eb.id, -18);
      S.log.push([-1, `💢 ${nm1(ev.m.a)} e ${nm1(ev.m.b)} discutiram num canto da Werk Room. Você não foi ver.`]);
      qlEvEnd(W);
    }
  };
  const cv0 = d16Convite;
  d16Convite = window.d16Convite = function (i) {
    const ev = QL.ev;
    if (S && ev && ev.k == "briga" && ev.st && ev.ids.includes(i) && d16Sala()) return { ic: "🔥", lb: "está discutindo · ver de perto", go: () => d17Abre(ev.m.a, ev.m.b) };
    return cv0.apply(this, arguments);
  };
  // a briga anunciada do episódio também vira cena, não janela
  d16Briga = window.d16Briga = () => d17Abre(S.dr[0], S.dr[1], (S.drw && S.drw.why) || "");
  const wd1 = world;
  world = window.world = function () {
    d17Aviso();
    return wd1.apply(this, arguments);
  };

  // ---------- Bastidores: a mesma cena, na sala da noite, no ritmo da jogadora ----------
  u16Barraco = window.u16Barraco = function (t) {
    const { a, b } = t,
      W = WD,
      tk = ++U16.tk,
      ea = u16Ent(a),
      eb = u16Ent(b);
    S.u16.cena = "barraco";
    if (!(S.u16h || []).slice(-1).some((k) => /barraco|cobranca/.test(k))) S.u16h = (S.u16h || []).concat("barraco").slice(-5);
    U16.cena = 1;
    U16.dlg = U16.par = U16.pula = null;
    Object.keys(BUB).forEach((k) => delete BUB[k]);
    W.ctrl = false;
    W.near = null;
    A.innerHTML = "";
    [[ea, 0], [eb, 1]].forEach(([e, k]) => {
      if (!e) return;
      u16Anda(e, U16P[k][0], U16P[k][1], U16P[k][2]);
      e.cen = 1;
      e.c17 = 1;
    });
    // a jogadora que só assiste se afasta da roda
    if (a !== S.me && b !== S.me && W.me && Math.hypot(W.me.x - 240, (W.me.y - 226) * 1.4) < 56) u16Anda(W.me, W.me.x < 240 ? 150 : 330, 236, W.me.x < 240 ? 2 : 1);
    W.u16luz = { x: 240, y: 226, t: W.t, c: "#ff8a8a" };
    typeof sfx == "function" && sfx("gasp");
    const F1 = t.mot ? [t.mot, P(["Olha só quem resolveu falar.", "Aqui? Agora? Tá bom."])] : (U16AB[t.k] || U16AB.riv).map((x) => u16F(x, { a, b })),
      qt = (i) => u16Um("qt" + psT(i), U16QT[psT(i)] || U16QT.raiz),
      obs = S.qs.filter((i) => i !== S.me && i !== a && i !== b && u16Ent(i)),
      ob = P(obs),
      todas = (em) => Object.fromEntries(obs.map((i) => [i, P([em, em, "😬"])])),
      beats = [{ n: `${t.why[0].toUpperCase() + t.why.slice(1)}.`, em: todas("👀"), cam: ["medium"], ms: 1.2, g: { [a]: "olha", [b]: "olha" } }];
    if (a !== S.me || t.mot) beats.push({ i: a, t: F1[0], g: { [a]: "avanca" }, em: { [a]: "😤" }, cam: ["medium", a] });
    if (b !== S.me && F1[1]) beats.push({ i: b, t: F1[1], g: { [b]: "bracos", [a]: "olha" }, em: { [b]: "🙄" }, cam: ["medium", b] });
    if (ob != null) beats.push({ i: ob, t: u16Um("pl17" + psT(ob), D17PL[psT(ob)] || D17PL.raiz), em: todas("😱"), cam: ["wide"] });
    if (a !== S.me) beats.push({ i: a, t: qt(a), g: { [a]: "grita", [b]: "susto" }, em: { [a]: "💢" }, cam: ["close", a], fx: "treme" });
    if (b !== S.me) beats.push({ i: b, t: qt(b), g: { [b]: "aponta", [a]: "olha" }, em: { [b]: "🔥" }, cam: ["close", b], fx: "treme" });
    c17Cena({ ttl: t.b === S.me ? U16TX.cobranca : U16TX.barraco, par: [a, b], c: [240, 206], beats, alto: 1 }).then(() => {
      [ea, eb].forEach((e) => e && ((e.c17 = e.pose = e.jy = e.sfr = 0), (e.dir = e.fd)));
      if (tk !== U16.tk || !u16On()) return;
      camHold("medium", 240, 196, 0.6);
      u16Escolha(t);
    });
  };
})();
