// =====================================================================
// 12.0 · AS PROVAS: apresentação própria, ajuda durante o jogo, divisão de tarefas e improviso de verdade
// =====================================================================
// 1. Briefing: cada maxi abre com a sua cor, a sua demonstração e três passos curtos (o que é · o que você faz ·
//    o que vale nota). Da segunda vez em diante, uma página só.
// 2. "📋 Prova": o mesmo resumo fica a um toque durante a prova inteira (o jogo pausa enquanto você lê).
// 3. Divisão de tarefas: em prova de equipe você escolhe o seu papel e quem fica com a parte difícil.
//    Muda a nota da equipe e a sua (p17Papel é chamado por eq16Nota, em equipes16.js).
// 4. Improviso: nenhuma resposta tem ícone, cor ou nome que entregue o acerto; a nota sai de cinco coisas (p17Resp).
// 5. Ateliê: uma faixa diz a etapa de agora, para que ela serve e o que falta.
// =====================================================================
// c cor · f a ideia, na voz da Tina · p três passos [ícone, texto] · t relógio · e equipe × você · x o erro que derruba
const P17 = {
  "Design Challenge": { c: "#3ddc97", f: "Tem um ferro-velho ali fora. Eu quero ver gala saindo dele.", p: [["📐", "Escolher o molde: ele decide a silhueta"], ["🧵", "Achar material que aguente esse molde"], ["🪡", "Cortar, costurar, provar e finalizar"]], t: "Cada etapa tem relógio próprio.", x: "Material bonito no molde errado cai." },
  "Show de Imitações": { c: "#ffd24a", f: "Vocês vão virar outra pessoa. Uma que o público reconheça e a família dela perdoe.", p: [["🎭", "Montar a personagem: jeito, voz e mania"], ["🎙️", "Responder como ELA responderia"], ["👏", "Segurar a plateia até o fim"]], t: "Resposta boa e atrasada é resposta ruim.", x: "Sair da personagem no meio da frase." },
  Musical: { c: "#ff4fa8", f: "Um enredo inteiro sobre perucas. Eu chorei no ensaio. De cansaço.", p: [["💃", "Dançar no tempo da música"], ["🎤", "Cantar os trechos que são seus"], ["✨", "Guardar fôlego para o final"]], t: "Uma música, sem intervalo.", x: "Acelerar antes da batida." },
  "Acting Challenge": { c: "#ff5f7a", f: "Novela das nove. Tem herança, tem tapa e tem uma porta que só abre no chute.", p: [["🎬", "Montar a cena: conflito, virada e final"], ["😭", "Escolher a emoção de cada fala"], ["🎚️", "Acertar a força: nem sussurro, nem berro"]], t: "A câmera não espera. Colega esquece fala.", x: "Chorar numa cena que pedia veneno." },
  "Baile / Ball": { c: "#9b7bff", f: "Três categorias, três entradas, um guarda-roupa só. Boa sorte ao guarda-roupa.", p: [["👑", "Escolher qual das três você vai criar do zero"], ["✂️", "Fazer a peça, do molde ao acabamento"], ["👠", "Desfilar os três looks"]], t: "Cada etapa tem relógio próprio.", x: "Três looks que parecem um." },
  "Comedy Challenge": { c: "#ff9f43", f: "Hoje todo mundo é alvo. Bata forte, mas bata engraçado.", p: [["🎯", "Escolher o alvo e o assunto"], ["🧩", "Montar a piada: começo e virada"], ["⏱️", "Soltar a virada na hora do riso"]], t: "O silêncio conta como tempo.", x: "Ofender sem fazer rir." },
  Makeover: { c: "#2fd4c4", f: "Trouxe uma visita que nunca passou um batom. Devolvam uma estrela.", p: [["👀", "Conhecer quem você vai transformar"], ["👗", "Vestir as duas como uma dupla"], ["💄", "Transformar a visita a tempo"]], t: "O relógio corre para as duas.", x: "Você linda e ela esquecida." },
  "Girl Group": { c: "#ff2bd6", f: "Vocês são um grupo de pagode. Vão se separar por diferenças criativas, mas só depois do clipe.", p: [["🎵", "Seguir a melodia do seu verso"], ["💨", "Respirar nas pausas"], ["🌟", "Fazer o seu verso ser lembrado"]], t: "Um hino, uma gravação.", x: "Cantar por cima da colega." },
  "Veneno na Língua": { c: "#7dd65a", f: "É leitura, não é briga. A diferença é que aqui todo mundo ri. Quase todo mundo.", p: [["📖", "Escolher quem você vai ler"], ["🐍", "Achar o detalhe que só ela tem"], ["💋", "Fechar com classe"]], t: "Poucas chances, uma por alvo.", x: "Ler quem não aguenta e não ter graça." },
  "Comercial de TV": { c: "#4a8cff", f: "O perfume cheira a glitter e arrependimento. Vendam.", p: [["💡", "Escolher a promessa do produto"], ["🎭", "Dar vida à cena"], ["🛍️", "Fechar com uma frase que gruda"]], t: "Trinta segundos no ar.", x: "Ser engraçada e esquecer o produto." },
  "Filme de Terror": { c: "#8a5aff", f: "Orçamento baixo, grito alto. A noiva é assustadora. A peruca dela, mais.", p: [["🕯️", "Montar a cena: medo, virada e final"], ["😱", "Reagir com a emoção certa"], ["🏃", "Fugir até a marca sem ser pega"]], t: "Quando a luz piscar, corra.", x: "Gastar o grito todo na primeira cena." },
  "Cozinha da Diva": { c: "#ff7a4a", f: "Cozinhar montada é esporte. Cílio na panela é tempero.", p: [["🍲", "Escolher o prato e a história dele"], ["🧩", "Montar o roteiro do programa"], ["😂", "Entregar as falas no tempo da risada"]], t: "O fogão não pausa.", x: "Explicar a receita em vez de dar show." },
  "Lance sua Marca": { c: "#ff9bd0", f: "Vocês têm um nome. Hoje ele vai para a prateleira.", p: [["🧴", "Escolher o produto e para quem ele é"], ["🏷️", "Fazer tudo combinar com você"], ["📣", "Apresentar como quem já vendeu"]], t: "Investidora boceja rápido.", x: "Produto que qualquer uma lançaria." },
  "Show de Talentos": { c: "#ffd24a", f: "Um palco, um talento, nenhuma desculpa.", p: [["🎤", "Seguir a melodia do seu número"], ["💨", "Respirar nas pausas"], ["🌟", "Crescer até a última nota"]], t: "Um número, uma chance.", x: "Começar no máximo e não ter para onde ir." },
  "Drag Família": { c: "#2fd4c4", f: "Tem parente na plateia. Hoje tem parente no palco também.", p: [["👪", "Achar o que as duas têm em comum"], ["👗", "Vestir as duas como uma dupla"], ["💄", "Transformar a sua parente a tempo"]], t: "O relógio corre para as duas.", x: "Você linda e a sua parente esquecida." },
  "Escola de Samba": { c: "#3ddc97", f: "A avenida é comprida e o costeiro pesa. Sorriam como se não pesasse.", p: [["🥁", "Entrar no tempo da bateria"], ["🦶", "Segurar o samba no pé"], ["🪶", "Terminar tão bem quanto começou"]], t: "A escola não para de andar.", x: "Perder o passo e olhar para baixo." },
  "Capa de Revista": { c: "#ff4fa8", f: "Close sem filtro. Os poros também leem revista.", p: [["💡", "Escolher o conceito do rosto"], ["🎨", "Executar cada etapa da make"], ["📸", "Entregar a capa"]], t: "Cada etapa tem relógio próprio.", x: "Um conceito nos olhos e outro na boca." },
  "Grande Final": { c: "#ffd24a", f: "É a última vez que eu grito com vocês. Façam valer.", p: [["💃", "Montar a rotina do número final"], ["🎶", "Executar cada passo no tempo"], ["👑", "Chegar inteira à passarela final"]], t: "Uma música. A mais longa da sua vida.", x: "Economizar. Hoje não se economiza." },
};
const P17V = { hum: "timing e surpresa", cos: "acabamento e ideia", dan: "ritmo e ginga", atu: "verdade em cena", pas: "presença", lip: "voz e boca no lugar" };
const P17N = (v) => (v >= 75 ? "o seu forte" : v >= 55 ? "você dá conta" : "vai exigir de você");
const p17De = () => P17[ce().t] || { c: "#ff4fa8", f: ce().d, p: [["🎯", ce().d]], t: "", x: "" };
// equipe × individual, no caso desta prova
function p17Eq() {
  const T = S.t16 && S.t16.ep === S.ep ? S.t16 : null,
    f = T ? T.fmt : "ind";
  if (f == "ind" || !S.tm) return [["👤", "Prova individual", "Só a sua nota conta. Ninguém para culpar."]];
  const k = S.tm[S.me],
    co = eq16De(k).filter((i) => i !== S.me).map((i) => nm1(i));
  if (f == "dup") return [["👯", `Você e ${co[0]}`, "A nota da dupla puxa as duas. A química aparece."], ["🌟", "Você", "Ainda assim, cada uma tem a sua nota."]];
  return [["👥", `${T.nm[k]}: ${co.length} com você`, f == "hib" ? "Uma parte é da equipe, outra é só sua." : "O resultado da equipe puxa todas."], ["🌟", "Você", "O que você entregar, e o quanto aparecer."]];
}
const p17Pag = {
  ideia: (d, e) => `<div class=p17-a><canvas class=p17-cv width=168 height=96></canvas><div><p class=p17-f>“${d.f}”</p><small class=p17-q>Tina Claquete, direção de palco</small></div></div>`,
  faz: (d) => `<h4>O que você vai fazer</h4><ol class=p17-p>${d.p.map(([i, t], k) => `<li style="--k:${k}"><b aria-hidden=true>${i}</b><span>${t}</span></li>`).join("")}</ol><p class=p17-t>⏱️ ${d.t}</p>`,
  nota: (d, e) =>
    `<h4>O que os jurados vão olhar</h4><div class=p17-w>${Object.entries(e.w).sort((a, b) => b[1] - a[1]).map(([k, w], n) => `<div style="--k:${n}"><b>${L[k]}</b><i><u style="--w:${Math.round(w * 100)}%"></u></i><span>${P17V[k]} · ${P17N(Q[S.me].s[k])}</span></div>`).join("")}</div><div class=p17-e>${p17Eq().map(([i, t, s]) => `<div><b aria-hidden=true>${i}</b><span><strong>${t}</strong>${s}</span></div>`).join("")}</div>`,
};
// ---------- 1 · o briefing ----------
// 23.0: o treino que combina com a prova (ou null)
function p17Treino(k) {
  if (typeof T23TR == "undefined" || !g9Hist()) return null;
  if (k == "costura7") return "costura";
  if (/^(comedia7|terror7|impro)$/.test(k)) return "improviso";
  return typeof eq16Tem == "function" && eq16Tem() && S.tm[S.me] != null && eq16De(S.tm[S.me]).length > 1 ? "equipe" : null;
}
function p17Briefing(cb) {
  const e = ce(),
    d = p17De(),
    [gk, go] = xkOf(e),
    sp = mg4Spec(gk, go) || {},
    visto = t15Seen("p17:" + e.t),
    res = ["resumo", () => p17Pag.ideia(d, e) + `<ol class="p17-p um">${d.p.map(([i, t], k) => `<li style="--k:${k}"><b aria-hidden=true>${i}</b><span>${t}</span></li>`).join("")}</ol>`],
    pgs = visto ? [res] : [res, ["nota", p17Pag.nota]], // 23.0: duas páginas; como se joga fica para o passo a passo do jogo
    tr = visto ? null : p17Treino(gk),
    el = t15Ov("p17", ""),
    s = { p: 0, t: 0 };
  el.style.setProperty("--c", d.c);
  const draw = () => {
    s.t = 0;
    el.innerHTML = `<div class=p17-c role=dialog aria-label="apresentação da prova"><header><span class=p17-ic aria-hidden=true>${sp.ic || "🎬"}</span><div><small>${e.f ? "Grande Final" : "Maxi Challenge · episódio " + (S.ep + 1)}</small><b>${e.tag}</b></div>${pgs.length > 1 ? `<span class=p17-n>${pgs.map((_, k) => `<i class="${k <= s.p ? "on" : ""}"></i>`).join("")}</span>` : ""}</header><div class=p17-m>${pgs[s.p][1](d, e)}</div><footer>${s.p == pgs.length - 1 && d.x ? `<p class=p17-x><b>Não caia nessa:</b> ${d.x}</p>` : "<span></span>"}${tr && s.p == pgs.length - 1 ? `<button type=button class="btn ghost p17-tr">🎓 Treinar antes</button>` : ""}<button type=button class="btn p17-go">${s.p < pgs.length - 1 ? "Continuar ▸" : "Estou pronta ▸"}</button></footer></div>`;
    el.querySelector(".p17-go").onclick = segue;
    const bt = el.querySelector(".p17-tr");
    if (bt) bt.onclick = () => t15OvFim(el, () => t23Treina(tr).then(() => p17Briefing(cb)));
  };
  const segue = () => {
    if (s.t < 0.35) return;
    typeof sfx == "function" && sfx("tick");
    if (s.p < pgs.length - 1) return s.p++, draw();
    t15OvFim(el, cb);
  };
  T15.ovKey = (k, ev) => {
    if (ev && ev.repeat) return;
    if (k == "e" || k == " " || k == "enter") segue();
    else if (k == "arrowleft" && s.p) s.p--, draw();
  };
  T15.ovTick = (dt) => {
    s.t += dt;
    const c = el.querySelector(".p17-cv");
    if (!c) return;
    const X = c.getContext("2d");
    X.imageSmoothingEnabled = false;
    try {
      mg4Demo(X, sp.demo, performance.now() / 1000, d.c);
    } catch (x) {}
  };
  draw();
}
// ---------- 2 · o resumo, durante a prova ----------
function p17Ver() {
  const p = $("#pause");
  if (!p || G.paused || (typeof T15 != "undefined" && T15.ov)) return;
  const e = ce(),
    d = p17De();
  G.paused = 1;
  for (const k in KEY) delete KEY[k];
  p.hidden = false;
  p.innerHTML = `<div class="pz-card p17-r" style="--c:${d.c}" role=dialog aria-modal=true aria-labelledby=p17h><div class=pz-h><b id=p17h>📋 ${e.tag}</b><button class="btn sm ghost" onclick=optsClose() aria-label="Voltar para a prova">✕</button></div><div class=pz-b>${p17Pag.faz(d)}${p17Pag.nota(d, e)}${d.x ? `<p class=p17-x><b>Não caia nessa:</b> ${d.x}</p>` : ""}</div><div class=pz-act><button class=btn onclick=optsClose()>Voltar para a prova</button></div></div>`;
  const f = p.querySelector(".pz-act .btn");
  f && f.focus({ preventScroll: true });
}
function p17Chip() {
  const on = S && S.qs && !S.spec && S.p17on === S.sn + "|" + S.ep && WD && WD.cfg && WD.cfg.kind == "game" && WD.g && !(WD.g.endT != null) && !T15.ov && !(MG4.el && !MG4.el.classList.contains("out"));
  let b = document.getElementById("p17b");
  if (!on) return void (b && (b.hidden = true));
  if (!b) {
    b = document.createElement("button");
    b.type = "button";
    b.id = "p17b";
    b.className = "btn sm";
    b.innerHTML = "📋 Prova";
    b.title = "Rever a prova (tecla I)";
    b.onclick = (e) => (e.stopPropagation(), b.blur(), p17Ver());
    g9Game().appendChild(b);
  }
  b.hidden = false;
}

// ---------- 3 · divisão de tarefas ----------
const P17R = {
  lider: ["📣", "Liderar", "Você organiza. Se te ouvirem, a equipe sobe. Se não, sobra para você."],
  prota: ["🌟", "Assumir o protagonismo", "Todo mundo te vê. Inclusive se você cair."],
  colab: ["🤝", "Colaborar", "Reforça a equipe e ainda aparece um pouco."],
  base: ["🧰", "Trabalhar nos bastidores", "Ninguém ajuda tanto. Ninguém é tão esquecida."],
};
const P17D = { dan: "o solo de dança", lip: "o verso principal", atu: "a cena decisiva", hum: "a piada do final", cos: "a peça mais difícil", pas: "a entrada" };
const p17Top = () => Object.entries(ce().w).sort((a, b) => b[1] - a[1])[0][0];
const p17Niv = (n) => `<span class=p17-5 style="--n:${n}" role=img aria-label="${n} de 5"></span>`;
const p17Est = (v) => p17Niv(v >= 82 ? 5 : v >= 70 ? 4 : v >= 56 ? 3 : v >= 42 ? 2 : 1);
// 16.0 · uma escolha só: a sua postura. Quem fica com a parte difícil já saiu da divisão de funções (S.mx7tm).
function p17Dif() {
  const T = S.t16,
    co = eq16De(S.tm[S.me]),
    m = S.mx7tm;
  if (!m || m.ep !== S.ep || !m.roles) return null;
  const main = typeof mx7Roles == "function" ? mx7Roles()[0] : null;
  const d = co.find((i) => m.roles[i] === main);
  return d != null ? d : null;
}
function p17Divide(cb) {
  const T = S.t16,
    k = S.tm[S.me],
    el = t15Ov("p17", ""),
    s = { sel: -1, foco: 0 },
    outra = T.caps && T.caps[k] != null && T.caps[k] !== S.me;
  el.style.setProperty("--c", (T.cor && T.cor[k]) || p17De().c);
  const pap = Object.entries(P17R).filter(([r]) => !(r == "lider" && (T.fmt == "dup" || outra)));
  const draw = () => {
    const L1 = pap.map(([r, [ic, n, d]], x) => `<button type=button role=radio aria-checked=${x == s.sel} class="btn${x == s.sel ? " on" : ""}" data-k="${x}"><i aria-hidden=true>${ic}</i><span><b>${n}</b><small>${d}</small></span></button>`);
    el.innerHTML = `<div class=p17-c role=dialog aria-label="sua postura na equipe"><header><span class=p17-ic aria-hidden=true>👥</span><div><small>${T.fmt == "dup" ? "A sua dupla" : T.nm[k]}</small><b>Como você vai trabalhar?</b></div></header><div class=p17-o role=radiogroup>${L1.join("")}</div><footer class=p17-f><button type=button class=btn data-ok ${s.sel < 0 ? "disabled" : ""}>✔ Confirmar</button></footer></div>`;
    el.querySelectorAll(".p17-o .btn").forEach((b) => (b.onclick = () => escolhe(+b.dataset.k)));
    const ok = el.querySelector("[data-ok]");
    ok.onclick = () => s.sel >= 0 && fecha();
    marca();
  };
  const marca = () => el.querySelectorAll(".p17-o .btn, [data-ok]").forEach((b, n) => b.classList.toggle("foco", n == s.foco));
  const escolhe = (x) => {
    typeof sfx == "function" && sfx("tick");
    s.sel = x;
    s.foco = x;
    draw();
  };
  const fecha = () => {
    T.pap = pap[s.sel][0];
    T.dif = p17Dif();
    t15OvFim(el, cb);
  };
  T15.ovTick = null;
  T15.ovKey = (key, ev) => {
    if (ev && ev.repeat) return;
    const B = [...el.querySelectorAll(".p17-o .btn, [data-ok]")],
      n = B.length;
    if (/^arrow(left|up)$|^[aw]$/.test(key)) s.foco = (s.foco + n - 1) % n;
    else if (/^arrow(right|down)$|^[sd]$/.test(key)) s.foco = (s.foco + 1) % n;
    else if (key == "e" || key == " " || key == "enter") return B[s.foco].click();
    marca();
  };
  draw();
}
// chamado por eq16Nota com a equipe k: quanto muda a equipe (n) e cada uma (b); a frase vai para as fichas
function p17Papel(k, L0, pf) {
  const T = S.t16,
    R0 = { n: 0, b: {}, t: "" };
  if (!T || !L0.includes(S.me) || !T.pap || S.spec) return R0;
  const eu = S.me,
    v = pf[eu],
    s = Q[eu].s,
    a = p17Top(),
    F = [];
  let n = 0,
    b = 0;
  if (T.pap == "lider") {
    const af = eq16Med(L0.filter((i) => i !== eu).map((i) => eq16Af(i, eu))),
      ok = (s.atu + s.pas + s.hum) / 3 + af * 24 + R(-14, 14) >= 56;
    n += ok ? 4 : -4;
    b += ok ? 2 : -2;
    F.push(ok ? "Organizou a equipe, e te ouviram." : "Tentou organizar. Ninguém ouviu.");
  } else if (T.pap == "prota") {
    b += v >= 60 ? 3.5 : v < 45 ? -4 : 0;
    n += v < 45 ? -4 : 0;
    F.push(v >= 60 ? "Chamou o holofote e deu conta dele." : v < 45 ? "Chamou o holofote e caiu debaixo dele. A equipe caiu junto." : "Chamou o holofote e passou raspando.");
  } else if (T.pap == "colab") {
    n += 2.5;
    b += v >= 62 ? 1 : 0;
    F.push(v >= 62 ? "Ajudou todo mundo e ainda apareceu." : "Ajudou a equipe a andar.");
  } else if (T.pap == "base") {
    n += 3.5;
    b += v >= 70 ? 0 : v >= 50 ? -1.5 : -2.5;
    F.push(v >= 70 ? "Trabalhou escondida, mas trabalhou tanto que notaram." : "Segurou os bastidores. Pouca gente viu.");
  }
  const d = T.dif;
  if (d != null && L0.includes(d)) {
    const dv = Q[d].s[a] * 0.6 + pf[d] * 0.4,
      ok = dv >= 58;
    n += ok ? 3 : -3;
    if (d === eu) b += ok ? 2 : -2.5;
    else R0.b[d] = ok ? 1.5 : -2;
    F.push(d === eu ? (ok ? `Pegou ${P17D[a]} e entregou.` : `Pegou ${P17D[a]} sem ter perna para isso.`) : ok ? `Deu ${P17D[a]} para ${nm1(d)}: escolha certa.` : `Deu ${P17D[a]} para ${nm1(d)}, e não funcionou.`);
  }
  R0.n = n;
  R0.b[eu] = b;
  R0.t = T.papT = F.join(" ");
  return R0;
}

// ---------- 4 · improviso: cinco coisas pesam, nenhuma aparece na carta ----------
// coerência com a cena (45) · seus atributos (20) · a sua cara (15) · tempo (12) · não se repetir (−14)
const P17I = {
  sim: { at: ["atu"], tn: "cor" },
  vir: { at: ["hum", "pas"], tn: "ousa" },
  dra: { at: ["atu", "lip"], tn: "cor" },
  neg: { at: ["pas"], tn: "shade" },
  riso: { at: ["hum"], tn: "riso" },
  cor: { at: ["atu"], tn: "cor" },
  ousa: { at: ["pas"], tn: "ousa" },
  shade: { at: ["hum", "lip"], tn: "shade" },
};
// quanto uma resposta de outro tipo ainda cabe na cena
const P17CO = { sim: { dra: 0.6, vir: 0.5, neg: 0 }, vir: { dra: 0.5, sim: 0.4, neg: 0.1 }, dra: { sim: 0.65, vir: 0.35, neg: 0.1 }, neg: { sim: 0.4, vir: 0.5, dra: 0.5 }, cor: { riso: 0.45, ousa: 0.4, shade: 0.1 }, riso: { ousa: 0.6, shade: 0.5, cor: 0.35 }, ousa: { riso: 0.6, shade: 0.5, cor: 0.3 }, shade: { riso: 0.6, ousa: 0.55, cor: 0.1 } };
function p17Resp({ tn, hot, at, last }) {
  const c = P17I[tn] || P17I.sim,
    s = Q[S.me].s,
    co = tn == hot ? 1 : (P17CO[hot] || {})[tn] || 0.2,
    ta = c.at.reduce((a, k) => a + s[k], 0) / c.at.length / 100,
    pe = ((typeof TTMP != "undefined" && TTMP[psT(S.me)]) || {})[c.tn],
    pr = pe == null ? 0.5 : pe,
    tm = at < 1.2 ? 0.5 : at < 5 ? 1 : at < 8 ? 0.55 : 0.15, // rápido é bom; sem nem ouvir a deixa, não
    v = Math.max(0, Math.min(100, 8 + 45 * co + 20 * ta + 15 * pr + 12 * tm - (tn == last ? 14 : 0)));
  const why = tn == last ? "Outra vez o mesmo recurso…" : co >= 0.99 ? (pr >= 0.7 ? "Cabia na cena, e era a sua cara." : "Pegou a deixa e levou a cena adiante.") : co <= 0.2 ? "Fugiu do que a cena pedia." : pr >= 0.8 ? "Não era bem a deixa, mas ninguém mais diria assim." : tm < 0.3 ? "Demorou. A cena esfriou." : "Serviu. Dava para ir além.";
  return { v, why, co };
}

// ---------- 5 · ateliê: a etapa de agora e o que falta ----------
const P17A = {
  Categoria: "Qual das três você cria do zero",
  Molde: "O molde é a silhueta. Tudo o que vem depois obedece a ele",
  Tecido: "Fluido balança, estruturado fica em pé, volume enche",
  Cor: "A paleta do tema está no alto. Fugir dela é uma decisão",
  Encaixe: "Moldes no sentido do fio: menos sobra, menos repuxo",
  Corte: "Siga a linha. Corte torto não fecha na costura",
  Costura: "Pedal devagar na curva, solto na reta",
  Prova: "No corpo dela: nem apertado, nem sobrando",
  Acabamento: "Dois detalhes no máximo. É o que o jurado vê de perto",
};
const P17MK = { fl: "fluido", es: "estruturado", vo: "volume" };
function p17Bancada(b, c) {
  if (!b || !c || !c.steps || !c.steps.some((x) => x[1] == "Molde")) return b;
  const st = b.el.querySelector(".at-time"),
    p = document.createElement("div");
  p.className = "p17-ag";
  st.after(p);
  const s0 = b.step;
  let extra = "";
  const pinta = (i) => {
    const N = c.steps.map((x) => x[1]);
    p.hidden = i >= N.length;
    if (i < N.length) p.innerHTML = `<b>${i + 1} de ${N.length} · ${N[i]}</b><span>${P17A[N[i]] || ""}.${N[i] == "Tecido" && extra ? ` <em>${extra}</em>` : ""}</span>${i < N.length - 1 ? `<small>Falta: ${N.slice(i + 1).join(", ").toLowerCase()}</small>` : "<small>Última etapa!</small>"}`;
  };
  b.step = (i) => (s0(i), pinta(i));
  // o molde escolhido diz que tipo de tecido aguenta
  b.p17Molde = (m) => (extra = `Este molde pede tecido ${m.ok.map((x) => P17MK[x]).join(" ou ")}.`);
  return b;
}

// ---------- ganchos ----------
(() => {
  if (typeof HTMLElement == "undefined" || !document.getElementById("game")) return;
  const ab0 = a7Bench;
  a7Bench = window.a7Bench = function (c) {
    return p17Bancada(ab0.apply(this, arguments), c);
  };
  const mr0 = mround;
  mround = window.mround = function () {
    const a = arguments;
    if (S.spec || !S.qs || S.mm) return mr0.apply(this, a);
    S.p17on = S.sn + "|" + S.ep;
    const joga = () => {
        // as regras já foram explicadas: o cartão do jogo entra curto, só com objetivo e teclas
        try {
          const sp = mg4Spec(...xkOf(ce()));
          if (sp && !mg4Seen()[sp.vkey]) mg4Seen()[sp.vkey] = 0.5;
        } catch (e) {}
        mr0.apply(this, a);
      },
      eq = typeof eq16Tem == "function" && eq16Tem() && S.tm[S.me] != null && eq16De(S.tm[S.me]).length > 1;
    gm("dock");
    A.innerHTML = "";
    p17Briefing(() => (eq ? p17Divide(joga) : joga()));
  };
  setInterval(() => {
    try {
      p17Chip();
    } catch (e) {}
  }, 300);
  window.addEventListener(
    "keydown",
    (e) => {
      if ((e.key || "").toLowerCase() != "i" || e.repeat || (e.target && /INPUT|TEXTAREA/.test(e.target.tagName))) return;
      const b = document.getElementById("p17b");
      if (b && !b.hidden) e.preventDefault(), p17Ver();
    },
    true,
  );
})();
