// =====================================================================
// 📣 DINÂMICA 46 · as regras especiais da temporada viram história (começo, meio, consequência e fim)
// =====================================================================
// Antes, uma regra como "o público salva uma das três piores" só mexia na ordem e mostrava uma linha.
// Agora cada vez que a regra decide algo, isso vira um acontecimento guardado em S.t18.d46:
//   { ep, k: "publico" | "trono" | "madrinha" | "casas", a: quem a regra salvou, b: quem foi dublar no lugar, por, tres, v }
//   começo         a carta da regra (regras18) + as queens comentando na Werk Room
//   desenvolvimento a cada semana, falas e o confessionário sobre o estado da regra
//   revelação      o voto do público ganha uma cena própria (as três, a apuração, o resultado)
//   consequência   quem foi dublar no lugar lembra (memoria45 quando é com você; afinidade entre elas),
//                  a salva ganha fama e vira "queridinha", assunto no Untucked e no confessionário
//   fim            o resumo da temporada conta o que a regra fez
// =====================================================================
const d46H = () => {
  const T = typeof t18T == "function" ? t18T() : null;
  return T ? (T.d46 = T.d46 || []) : [];
};
const d46Ag = (k) => d46H().filter((e) => e.ep === S.ep && (!k || e.k === k));
const d46N = (i) => (i === S.me ? "você" : nm1(i));
const d46Up = (s) => s[0].toUpperCase() + s.slice(1);
Object.assign(typeof M45K == "object" ? M45K : {}, {
  pub: { ic: "📣", t: () => "o público salvou você e ela foi dublar no seu lugar", n: -1 },
  madr: { ic: "🫶", t: () => "você a escolheu como protegida da semana", n: 1 },
  trn: { ic: "🪑", t: () => "o seu trono mandou ela para o batom", n: -1 },
});

// ---------- 1 · o que a regra fez nesta noite (dados: vale também nas simulações) ----------
{
  const p0 = t18Pos;
  t18Pos = window.t18Pos = function (ord, res, e) {
    const T = t18T(),
      tres = ord.slice(-3),
      bt0 = ord.slice(-2);
    const r = p0.apply(this, arguments);
    try {
      if (!T || (e && e.f) || S.ep < T.de) return r;
      const bt1 = ord.slice(-2),
        salvas = bt0.filter((i) => !bt1.includes(i)),
        novas = bt1.filter((i) => !bt0.includes(i)),
        H = d46H();
      // o voto do público: uma apuração de verdade (fama pesa, com um pouco de sorte), a mais votada é a salva
      if (T.rg == "publico" && ord.length >= 6) {
        const fv = tres.slice().sort((a, b) => S.fame[b] - S.fame[a])[0],
          w = {};
        tres.forEach((i) => (w[i] = Math.pow((S.fame[i] || 30) + 12, 2) * (0.85 + Math.random() * 0.3)));
        const mx = Math.max(...tres.map((i) => w[i]));
        if (w[fv] < mx) {
          const o = tres.find((i) => w[i] === mx);
          [w[fv], w[o]] = [w[o], w[fv]];
        }
        const tot = tres.reduce((a, i) => a + w[i], 0),
          v = {};
        tres.forEach((i) => (v[i] = Math.round((w[i] / tot) * 100)));
        v[fv] += 100 - tres.reduce((a, i) => a + v[i], 0);
        const b = salvas.includes(fv) ? novas[0] : null;
        H.push({ ep: S.ep, k: "publico", a: fv, b: b == null ? null : b, tres, v, mudou: b != null ? 1 : 0 });
        d46Efeito(H[H.length - 1]);
      }
      // trono e madrinha: quem a proteção livrou, e quem foi dublar no lugar
      salvas.forEach((a, k) => {
        const b = novas[k] == null ? null : novas[k];
        if (T.rg == "trono" && T.trono === a) H.push({ ep: S.ep, k: "trono", a, b });
        else if (T.rg == "madrinha" && T.prot && T.prot.i === a) H.push({ ep: S.ep, k: "madrinha", a, b, por: T.prot.por });
        else return;
        d46Efeito(H[H.length - 1]);
      });
      if (T.rg == "times" && T.casaV != null && S.ep < 4) H.push({ ep: S.ep, k: "casas", a: T.casaV });
      // ser escolhida como protegida (mesmo que nem precisasse) fica na memória dela
      if (T.rg == "madrinha" && T.prot && T.prot.ep === S.ep && T.prot.por === S.me && typeof m45Add == "function") m45Add(T.prot.i, "madr", null, 30);
    } catch (er) {
      console.error("[d46] regra", er);
    }
    return r;
  };
}
// as consequências: fama da salva, mágoa de quem foi no lugar (com você vira memória; entre elas, afinidade)
function d46Efeito(o) {
  if (o.a == null) return;
  if (o.k == "publico") S.fame[o.a] = Math.min(100, (S.fame[o.a] || 50) + 2);
  if (o.b == null) return;
  const quem = o.k == "madrinha" ? o.por : o.a;
  if (o.b === S.me) S.mo = Math.max(0, (S.mo || 50) - 4);
  else if (quem === S.me && typeof m45Add == "function") m45Add(o.b, o.k == "publico" ? "pub" : o.k == "trono" ? "trn" : "pub", null, o.k == "madrinha" ? 25 : 35);
  else if (typeof cvAffD == "function") cvAffD(o.b, quem, o.k == "madrinha" ? -8 : -12);
}

// ---------- 2 · a revelação: o voto do público com cena própria ----------
function d46Barras(o) {
  return `<div class=d46-vt>${o.tres
    .slice()
    .sort((a, b) => o.v[b] - o.v[a])
    .map((i, k) => `<div class="d46-b${i === o.a ? " sv" : ""}" style="--p:${o.v[i]}%;--k:${k}">${av(Q[i], 40, i === o.a ? 1 : 2)}<b>${d46Up(d46N(i))}</b><span><i></i></span><em>${o.v[i]}%</em></div>`)
    .join("")}</div>`;
}
{
  const av0 = t18Aviso;
  t18Aviso = window.t18Aviso = function (k, cb) {
    const T = t18T(),
      o = k == "pos" && T && T18.dom && !S.spec ? d46Ag("publico").find((x) => !x.vis) : null;
    if (!o) return av0.apply(this, arguments);
    o.vis = 1;
    T.pos = (T.pos || []).filter((l) => l[0] != "📣");
    const r = T18R.publico,
      eu = o.tres.includes(S.me);
    t18Carta(
      {
        c: r.c,
        ic: "📣",
        sup: `${r.n} · Episódio ${S.ep + 1}`,
        tt: "A votação fechou",
        av: o.tres,
        tx: [`Estas são as três piores da noite${eu ? ", e você está entre elas" : ""}. Os jurados já falaram. Agora quem fala é o público: <b>uma de vocês três escapa do lip sync</b>.`, "Tina abre o envelope devagar."],
        go: "Ver a apuração ▸",
      },
      () =>
        t18Carta(
          {
            c: r.c,
            ic: "📣",
            sup: r.n,
            tt: `${d46Up(d46N(o.a))} ${o.a === S.me ? "foi salva" : "foi salva pelo público"}`,
            html: d46Barras(o),
            tx: [
              o.mudou && o.b != null
                ? `${o.a === S.me ? "Você estava" : nm1(o.a) + " estava"} indo para o lip sync. Não vai mais. Quem dubla no lugar ${o.a === S.me ? "de você" : "dela"} é <b>${d46N(o.b)}</b>${o.b === S.me ? ", e isso dói" : ""}.`
                : `${d46Up(d46N(o.a))} já estava fora do lip sync. O público só confirmou: ${o.a === S.me ? "você é" : "ela é"} a queridinha de casa.`,
              o.mudou && o.b != null && o.b !== S.me && o.a !== S.me ? `${nm1(o.b)} não disse nada. Mas todo mundo viu a cara dela.` : o.a === S.me && o.b != null ? `${nm1(o.b)} olhou para você. Não foi um olhar bonito.` : "",
            ].filter(Boolean),
            go: "Continuar ▸",
          },
          () => av0.call(this, k, cb),
        ),
    );
  };
}
// trono e madrinha: a carta "A regra falou" ganha quem foi dublar no lugar
{
  const lsn0 = lsyn;
  lsyn = window.lsyn = function () {
    try {
      const T = t18T();
      if (T && T.pos)
        d46Ag()
          .filter((o) => (o.k == "trono" || o.k == "madrinha") && o.b != null && !o.vis)
          .forEach((o) => {
            o.vis = 1;
            T.pos.push([o.k == "trono" ? "🪑" : "🫶", `Sem essa proteção, ${d46N(o.a)} dublava. Quem dubla no lugar é <b>${d46N(o.b)}</b>.`]);
          });
    } catch (e) {}
    return lsn0.apply(this, arguments);
  };
}

// ---------- 3 · o desenvolvimento: as queens comentam a regra na Werk Room ----------
const D46F = {
  publico: {
    viu: ["O público te salvou, {a}. Os jurados, não. Lembra disso.", "Fui dublar no lugar da {a} porque ela tem mais seguidor. Que jogo é esse?", "Popularidade não é talento. Mas eu entendi o recado."],
    medo: ["Preciso aparecer mais. Se eu cair entre as três, o público nem lembra do meu nome.", "Confessionário agora é campanha. Eu vou falar até cansar.", "Ser boa e esquecida ficou perigoso aqui."],
    eu: ["Você viu? O público ama você. Aproveita enquanto dura.", "Se você cair entre as três, já sabe: o público te segura."],
  },
  madrinha: { pede: ["Se você vencer, lembra de quem te apoiou. Só isso que eu digo.", "Quem ganhar esta semana tem um poder enorme. Eu sei com quem eu quero estar."], prot: ["A {a} está blindada esta semana. Sobrou para nós.", "Protegida pela madrinha. Que conveniente pra {a}."] },
  trono: { sent: ["Quem tirar a {a} do trono ganha o meu respeito.", "A {a} está sentada. Mas trono cai."], eu: ["Confortável aí no trono? Aproveita, porque ele cai.", "Todo mundo está de olho no seu trono."] },
  times: { casa: ["A nossa casa não volta para o lip sync. Combinado?", "Se a outra casa perder de novo, a gente fica tranquila."] },
  juri: { voto: ["Lembra: quem sai vota na final. Cuidado com quem você magoa.", "Cada nome no batom é um voto que alguém vai carregar até a final."] },
  moeda: { f: ["Eu estou juntando ficha. Na hora certa eu compro o broche.", "Quem gasta cedo chora depois."] },
  relicario: { f: ["Quem nunca venceu chegou com broche. Eu chamo isso de justiça.", "Coroa não serve de nada aqui. Que ironia."] },
  segredo: { f: ["Eu tenho um palpite sobre quem é a infiltrada. Mas não vou falar ainda.", "Desconfia de quem é simpática demais."] },
  acumula: { f: ["Ninguém sai agora, mas a tabela não esquece.", "Quem relaxar nessas semanas vai descobrir no corte."] },
};
function d46Comenta() {
  const T = t18T();
  if (!T || S.ep < T.de || T.acabou || S.spec || !S.qs.includes(S.me)) return;
  if ((T.d46c || -1) === S.ep) return;
  T.d46c = S.ep;
  const F = D46F[T.rg],
    vivas = S.qs.filter((i) => i !== S.me),
    ant = d46H().filter((e) => e.ep === S.ep - 1),
    fala = (i, t, x) => i != null && t && lg(i, t.replace(/\{a\}/g, x != null ? (x === S.me ? nm1(S.me) : nm1(x)) : "")),
    P1 = (L) => L[Math.floor(Math.random() * L.length)];
  if (!F) return;
  if (T.rg == "publico") {
    const o = ant.find((e) => e.k == "publico");
    if (o && o.b != null && o.b !== S.me && S.qs.includes(o.b)) fala(o.b, P1(F.viu), o.a);
    else if (o && o.a === S.me) fala(P1(vivas), P1(F.eu));
    const fr = vivas.slice().sort((a, b) => S.fame[a] - S.fame[b])[0];
    if (fr != null && Math.random() < 0.7) fala(fr, P1(F.medo));
  } else if (T.rg == "madrinha") {
    if (T.prot && T.prot.ep === S.ep && T.prot.i !== S.me) fala(P1(vivas.filter((i) => i !== T.prot.i)), P1(F.prot), T.prot.i);
    else fala(P1(vivas), P1(F.pede));
  } else if (T.rg == "trono" && T.trono != null && S.qs.includes(T.trono)) {
    if (T.trono === S.me) fala(P1(vivas), P1(F.eu));
    else fala(P1(vivas.filter((i) => i !== T.trono)), P1(F.sent), T.trono);
  } else if (T.rg == "times" && T.casa && S.ep < 4) fala(P1(vivas.filter((i) => T.casa[i] == T.casa[S.me])), P1(F.casa));
  else if (T.rg == "juri" && S.as) fala(P1(vivas), P1(F.voto));
  else if (F.f && Math.random() < 0.6) fala(P1(vivas), P1(F.f));
}
{
  const wk0 = werk;
  werk = window.werk = function () {
    const r = wk0.apply(this, arguments);
    try {
      if (S && S.ph != "show" && S.ap > 0 && typeof t18T == "function") d46Comenta();
    } catch (e) {
      console.error("[d46] werk", e);
    }
    return r;
  };
}

// ---------- 4 · Untucked: quem a regra salvou e quem foi no lugar ----------
if (typeof u16Topicos == "function") {
  const tp0 = u16Topicos;
  u16Topicos = window.u16Topicos = function (i) {
    let L = tp0.apply(this, arguments);
    try {
      if (i === S.me || !S.qs.includes(i) || S.u16.ditos[i + "d46"]) return L;
      const o = d46Ag().find((e) => e.a === i || e.b === i);
      if (!o || o.k == "casas") return L;
      const tp = typeof psT == "function" ? psT(i) : "doce",
        salva = o.a === i,
        X = o.k == "madrinha" ? (salva ? "a madrinha" : "a proteção") : o.k == "trono" ? "o trono" : "o voto do público",
        bom = /doce|festeira|raiz/.test(tp),
        t = salva
          ? o.b === S.me
            ? cvP([`Eu sei que você foi dublar no meu lugar. Eu não pedi isso. Mas também não vou pedir desculpas.`, `Não fui eu que fiz a regra, ${nm1(S.me)}.`])
            : cvP([`Eu ainda estou tremendo. ${d46Up(X)} me segurou.`, "Agora vão dizer que eu só fiquei por causa disso. Que digam.", "Sorte? Pode ser. Mas sorte também é talento."])
          : o.a === S.me
            ? bom
              ? `Eu não estou brava com você. Estou brava com ${X}. Tá bom, um pouco com você também.`
              : cvP([`Parabéns. ${d46Up(X)} te ama. Eu fui dublar no seu lugar.`, "Aproveita a proteção. Ela não dura para sempre."])
            : bom
              ? `Eu fui dublar no lugar da ${nm1(o.a)}. Faz parte. Mas doeu.`
              : cvP([`A ${nm1(o.a)} ficou por causa de ${X}. Não pelo talento.`, `Eu dublei no lugar da ${nm1(o.a)}. Isso não vai ficar assim.`]);
      L = [[o.k == "publico" ? "📣 “E o voto do público?”" : o.k == "trono" ? "🪑 “E o trono, hein?”" : "🫶 “E a proteção da madrinha?”", salva ? "a regra salvou ela hoje" : "ela foi dublar no lugar de outra", () => {
        u16Usa(i, "d46");
        u16Seg({ i, t, hu: salva ? 1 : 2 });
      }]].concat(L).slice(0, 6);
    } catch (e) {
      console.error("[d46] untucked", e);
    }
    return L;
  };
}

// ---------- 5 · confessionário ----------
const D46CF = {
  d46pa: { hum: ["O público me salvou. Eu mandaria flores para cada um, se tivesse dinheiro."], sha: ["Os jurados me colocaram embaixo. O público me tirou de lá. Quem manda aqui, afinal?"], emo: ["Eu achei que ia dublar. Quando ouvi o meu nome, eu desabei."], est: ["Fama é armadura. Eu construí a minha desde o primeiro dia."], sin: ["Eu sei que não fui bem. Fiquei porque gostam de mim, e eu vou usar isso."] },
  d46pb: { hum: ["Perdi para a popularidade da {n}. Vou abrir um perfil de fofoca e já volto."], sha: ["A {n} ficou porque é queridinha. Talento? Eu vi o mesmo que vocês."], emo: ["Eu fui dublar no lugar de outra pessoa. Isso não sai da cabeça."], est: ["Recado entendido: preciso aparecer mais. A {n} não fica protegida para sempre."], sin: ["Doeu. A {n} merecia o bottom tanto quanto eu."] },
  d46ma: { hum: ["Fui madrinha. Agora tenho uma afilhada e nenhum presente."], sha: ["Escolhi a {n}. As outras que lidem com isso."], emo: ["Proteger a {n} foi a coisa mais bonita que eu pude fazer aqui."], est: ["Madrinha é investimento. A {n} me deve uma, e ela sabe."], sin: ["Escolhi quem eu gosto. Não vou fingir que foi estratégia."] },
  d46mb: { hum: ["A {n} me protegeu. Vou ter que chamar de madrinha até o Natal."], sha: ["Protegida, sim. Precisando? Nunca."], emo: ["A {n} pensou em mim. Eu não esperava."], est: ["Ser protegida é bom. Ficar devendo, nem tanto."], sin: ["Sem a {n}, eu estaria no lip sync. Simples assim."] },
  d46tr: { hum: ["O trono é confortável. Pena que todo mundo quer sentar nele."], sha: ["Podem olhar feio. Daqui de cima, eu nem vejo."], emo: ["Sentar no trono é lindo e é solitário."], est: ["Uma semana de proteção. Vou usar cada minuto."], sin: ["Eu sei que o trono me livrou do batom. E daí?"] },
};
if (typeof CF17 == "object") Object.assign(CF17, D46CF);
if (typeof confSubj == "function") {
  const cs0 = confSubj;
  confSubj = window.confSubj = function () {
    const L = cs0.apply(this, arguments);
    try {
      const me = S.me,
        no = [];
      d46Ag().forEach((o) => {
        if (o.k == "publico" && o.a === me) no.push({ k: "eu", x: null, bk: "d46pa", t: "Sobre o público me salvar", ic: "📣" });
        if (o.k == "publico" && o.b === me) no.push({ k: "r", x: o.a, bk: "d46pb", t: `Sobre dublar no lugar da ${nm1(o.a)}`, ic: "📣" });
        if (o.k == "madrinha" && o.a === me && o.por !== me) no.push({ k: "r", x: o.por, bk: "d46mb", t: "Sobre a madrinha que me protegeu", ic: "🫶" });
        if (o.k == "trono" && o.a === me) no.push({ k: "eu", x: null, bk: "d46tr", t: "Sobre o trono", ic: "🪑" });
      });
      const T = t18T();
      if (T && T.prot && T.prot.ep === S.ep && T.prot.por === me) no.push({ k: "r", x: T.prot.i, bk: "d46ma", t: `Sobre proteger a ${nm1(T.prot.i)}`, ic: "🫶" });
      no.forEach((s) => (s.tons = Object.keys(D46CF[s.bk])));
      return no.slice(0, 1).concat(L).slice(0, 6);
    } catch (e) {
      console.error("[d46] confessionário", e);
      return L;
    }
  };
}

// ---------- 6 · o fim: o resumo da temporada conta o que a regra fez ----------
function d46Fim() {
  const T = t18T(),
    H = T ? d46H() : [];
  if (!H.length) return [];
  const li = [],
    cont = (L, f) => L.reduce((m, e) => ((m[f(e)] = (m[f(e)] || 0) + 1), m), {}),
    top = (m) => Object.entries(m).sort((a, b) => b[1] - a[1])[0],
    nmQ = (i) => (+i === S.me ? "você" : Q[i] ? Q[i].n : "?");
  const pub = H.filter((e) => e.k == "publico");
  if (pub.length) {
    const t = top(cont(pub, (e) => e.a)),
      mud = pub.filter((e) => e.mudou).length;
    li.push(["📣", `O público votou ${pub.length} ${pub.length > 1 ? "vezes" : "vez"} e mudou o lip sync em ${mud}. A queridinha: <b>${d46Up(nmQ(t[0]))}</b> (${t[1]}×).`]);
    const eu = pub.filter((e) => e.a === S.me).length,
      no = pub.filter((e) => e.b === S.me).length;
    if (eu || no) li.push(["🫵", `${eu ? `O público salvou você ${eu}×.` : ""}${no ? ` Você dublou no lugar de outra ${no}×.` : ""}`.trim()]);
  }
  const tr = H.filter((e) => e.k == "trono");
  if (tr.length) li.push(["🪑", `O trono livrou alguém do batom ${tr.length}×${tr.some((e) => e.a === S.me) ? ", você inclusive" : ""}.`]);
  const md = H.filter((e) => e.k == "madrinha");
  if (md.length) li.push(["🫶", `A madrinha tirou ${md.length} ${md.length > 1 ? "queens" : "queen"} do lip sync: ${md.map((e) => `${nmQ(e.por)} → ${nmQ(e.a)}`).join(", ")}.`]);
  const cs = H.filter((e) => e.k == "casas");
  if (cs.length && T.casaN) {
    const t = top(cont(cs, (e) => e.a));
    li.push(["🏠", `A ${T.casaN[t[0]]} venceu ${t[1]} de ${cs.length} semanas de casas.`]);
  }
  return li;
}
{
  const rs0 = t18Resumo;
  t18Resumo = window.t18Resumo = function () {
    let h = rs0.apply(this, arguments);
    try {
      const li = d46Fim();
      if (h && li.length) h = h.replace("</ul>", li.map(([a, b]) => `<li><b aria-hidden=true>${a}</b><span>${b}</span></li>`).join("") + "</ul>");
    } catch (e) {}
    return h;
  };
}
