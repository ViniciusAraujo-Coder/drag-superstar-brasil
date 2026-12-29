// =====================================================================
// 💎 DIAMANTE 47 · o que só a Edição Diamante tem
// =====================================================================
// diamante40 montou a edição (só campeãs, regras do All Stars). Aqui ela deixa de ser "um All Stars com outra cor":
//   1 · ENTRADA     cada campeã entra citando o título que já tem (e quantas coroas), com falas próprias da edição
//   2 · LEGADO      confessionários sobre legado: o que a coroa antiga vale aqui, arriscá-la no bottom, provar que não foi sorte
//   3 · GRANDE FINAL a Cerimônia dos Diamantes antes da coroação: homenagem a cada finalista, as campeãs que saíram
//                   voltam ao palco e dizem quem merece; o título final é "A Campeã das Campeãs"
//   4 · VISUAL      a identidade cristal e prisma (diamante47.css), branca e iridescente, no lugar do ouro do tema Realeza
// =====================================================================
const dia47On = () => !!(typeof S != "undefined" && S && S.dia && S.qs);
// os títulos que ela trouxe: rótulos das temporadas em que venceu (sem contar esta)
function dia47Tit(i) {
  try {
    const G = hofQ(),
      q = Q[i],
      g = G[qKey(q)] || Object.values(G).find((g) => g.last && g.last.n === q.n);
    if (!g) return [];
    return g.e.filter((x) => (x.pl || "").includes("Venc") && !(x.ss === S.sn && !!x.as === !!S.as)).map((x) => snLbl(x));
  } catch (e) {
    return [];
  }
}
const dia47Sub = (i) => {
  const t = dia47Tit(i);
  return t.length > 1 ? `👑 ${t.length} coroas · ${t.join(" · ")}` : t.length ? `👑 Campeã · ${t[0]}` : "👑 Campeã";
};

// ---------- 1 · entrada: falas de quem já tem coroa e chega numa sala cheia de coroas ----------
const DIA47E = {
  debochada: ["Campeã da {t}. Sim, eu lembro. Vocês também deviam.", "Uma sala cheia de coroas e só uma com estilo. Adivinha qual."],
  caótica: ["Eu venci a {t} sem saber como. Vim descobrir se foi sorte!", "Coroa? Trouxe. Juízo? Ficou em casa."],
  dramática: ["A {t} me coroou. Hoje eu vim defender aquela menina que chorou no palco.", "Cada coroa aqui tem uma história. A minha tem a melhor."],
  vaidosa: ["Campeã da {t}. Mas uma coroa só combina pouco com o meu rosto.", "Eu já era a melhor. Vim só confirmar em público."],
  misteriosa: ["A {t} foi o começo. As cartas disseram que a coroa de cristal é minha.", "Eu sei quem vai cair primeiro. Não vou dizer."],
  festeira: ["Campeã da {t} chegando! Hoje a festa é só de rainha!", "Coroa na cabeça e glitter na alma. Bora!"],
  raiz: ["Venci a {t} no suor. Aqui não vai ser diferente.", "Vim de longe pra mostrar que a minha coroa não foi presente."],
  doce: ["Eu venci a {t} e até hoje não acredito. Estar aqui com essas campeãs… é um sonho.", "Que honra dividir a sala com tanta rainha."],
};
const DIA47E2 = {
  debochada: "{c} coroas. As outras que contem as delas.",
  caótica: "{c} coroas e nenhuma no lugar certo da estante!",
  dramática: "{c} coroas. Cada uma custou uma parte de mim.",
  vaidosa: "{c} coroas. Vim buscar a peça que falta na coleção.",
  misteriosa: "{c} coroas. A próxima já tem o meu nome.",
  festeira: "{c} coroas! Já posso abrir uma loja!",
  raiz: "{c} coroas, todas suadas.",
  doce: "{c} coroas, e eu ainda fico nervosa.",
};
if (typeof re38Fala == "function") {
  const rf0 = re38Fala;
  re38Fala = window.re38Fala = function (i) {
    try {
      if (dia47On()) {
        const tp = typeof ch32T == "function" ? ch32T(i) : "doce",
          T = dia47Tit(i),
          t = T.length > 1 ? DIA47E2[tp].replace("{c}", T.length) : (DIA47E[tp] || DIA47E.doce)[Math.floor(Math.random() * 2)].replace("{t}", T[0] || "temporada dela");
        return { k: "re38", t, sub: dia47Sub(i) + " · 💎", mot: "dia" };
      }
    } catch (e) {
      console.error("[dia47] entrada", e);
    }
    return rf0.apply(this, arguments);
  };
}

// ---------- 2 · confessionários de legado ----------
const DIA47CF = {
  dia47l: { hum: ["Minha coroa antiga está em casa, numa prateleira, pegando poeira. Eu vim buscar uma que brilhe mais."], sha: ["Aqui todas venceram. Mas algumas venceram temporadas mais fracas. Não vou citar nomes. Ainda."], emo: ["Quando eu venci, eu achei que era o fim da história. Era só o primeiro capítulo."], est: ["Numa sala de campeãs, talento empata. Quem decide é cabeça fria."], sin: ["Eu tenho medo de manchar o meu legado. Pronto, falei."] },
  dia47c: { hum: ["Enfrentar a {n} é tipo jogar contra a seleção. Só que de peruca."], sha: ["A {n} é campeã, eu respeito. Mas ganhar de mim é outra conversa."], emo: ["Eu cresci assistindo a temporada da {n}. Agora eu preciso derrotá-la."], est: ["A {n} é a maior ameaça desta sala. E todo mundo sabe disso, inclusive ela."], sin: ["Se a {n} vencer, eu vou aplaudir. Mas não vou facilitar."] },
  dia47b: { hum: ["Bottom numa edição de campeãs. Minha mãe vai fingir que não viu."], sha: ["Estar no bottom não apaga a minha coroa. Só deixa a disputa mais interessante."], emo: ["Ouvir o meu nome entre as piores doeu mais que qualquer crítica que eu já ouvi."], est: ["Uma campeã no bottom ainda é uma campeã. Agora eu preciso lembrar todo mundo disso."], sin: ["Eu arrisquei o meu legado vindo pra cá. Hoje eu senti o peso disso."] },
  dia47w: { hum: ["Venci uma prova de campeãs. Vou pedir aumento para a minha coroa."], sha: ["Pra quem dizia que a minha coroa foi sorte: duas vezes não é sorte, querida."], emo: ["Hoje eu provei para mim mesma que eu mereço estar aqui."], est: ["Vitória aqui vale o dobro. Todas vão me olhar diferente agora."], sin: ["Eu precisava dessa vitória. Mais do que admiti."] },
};
if (typeof CF17 == "object") Object.assign(CF17, DIA47CF);
if (typeof confSubj == "function") {
  const cs0 = confSubj;
  confSubj = window.confSubj = function () {
    const L = cs0.apply(this, arguments);
    try {
      if (!dia47On()) return L;
      const me = S.me,
        cur = (S.hist[me] || [])[S.ep],
        no = [];
      if (cur == "WIN" || cur == "TOP2") no.push({ k: "eu", x: null, bk: "dia47w", t: "Sobre provar que a coroa não foi sorte", ic: "💎" });
      else if (cur == "BOTTOM" || cur == "LOW") no.push({ k: "eu", x: null, bk: "dia47b", t: "Sobre arriscar o meu legado", ic: "💔" });
      const fv = S.qs.filter((i) => i !== me).map((i) => [i, dia47Tit(i).length * 3 + (S.hist[i] || []).filter((p) => p == "WIN" || p == "TOP2").length]).sort((a, b) => b[1] - a[1])[0];
      if (fv) no.push({ k: "r", x: fv[0], bk: "dia47c", t: `Sobre enfrentar a ${nm1(fv[0])}`, ic: "👑" });
      if (!S.dia47l || S.dia47l === S.ep) no.push({ k: "eu", x: null, bk: "dia47l", t: "Sobre o meu legado", ic: "🏛️", dl: 1 });
      no.forEach((s) => (s.tons = Object.keys(DIA47CF[s.bk])));
      return no.slice(0, 2).concat(L).slice(0, 6);
    } catch (e) {
      console.error("[dia47] confessionário", e);
      return L;
    }
  };
}
// o "legado" é assunto uma vez por temporada (o primeiro episódio em que ele aparece)
if (typeof confSubj == "function") {
  const cs1 = confSubj;
  confSubj = window.confSubj = function () {
    const L = cs1.apply(this, arguments);
    try {
      if (dia47On() && L.some((s) => s.dl) && !S.dia47l) S.dia47l = S.ep;
    } catch (e) {}
    return L;
  };
}

// ---------- 3 · a grande final: a Cerimônia dos Diamantes ----------
const DIA47H = {
  debochada: "Eu não vou fingir surpresa. Merecia, e sabe disso.",
  caótica: "Eu chorei, eu ri, eu derrubei a peruca. Ela merece!",
  dramática: "Eu vi uma campeã virar lenda nesta temporada.",
  vaidosa: "Se não fosse eu, que fosse ela. Aceito.",
  misteriosa: "Eu sabia desde o primeiro dia. As cartas não mentem.",
  festeira: "Coroa de cristal pra ela, festa pra todas nós!",
  raiz: "Trabalhou mais que todo mundo. Simples assim.",
  doce: "Ela foi gentil até quando não precisava. Isso é ser campeã.",
};
function dia47Cerimonia(w, l, fim) {
  if (typeof t18Carta != "function" || typeof T18 == "undefined" || !T18.dom) return fim();
  const fin = [w, l].concat(S.qs.filter((x) => x !== w && x !== l)),
    fora = [...new Set(S.elo || [])].filter((x) => Q[x] && !S.qs.includes(x)),
    c = "#bfe8ff",
    hom = (i) => {
      const T = dia47Tit(i),
        h = S.hist[i] || [],
        v = h.filter((p) => p == "WIN").length;
      return [i === S.me ? "🫵" : "👑", `<b>${i === S.me ? "Você" : Q[i].n}</b>: ${T.length ? T.join(", ") : "campeã"} · nesta edição, ${v} ${v == 1 ? "vitória" : "vitórias"}`];
    },
    vot = fora.slice(0, 6).map((x) => {
      const tp = typeof psT == "function" ? psT(x) : "doce",
        alvo = fin.slice(0, 2).sort((a, b) => (typeof cvAff == "function" ? cvAff(x, b) - cvAff(x, a) : 0))[0];
      return [x, alvo, (DIA47H[tp] || DIA47H.doce)];
    });
  t18Carta(
    {
      c,
      ic: "💎",
      sup: "Edição Diamante · Grande Final",
      tt: "A Cerimônia dos Diamantes",
      av: fin.slice(0, 3),
      tx: ["As luzes ficam brancas. Madame Lantejoula sobe ao palco com a Coroa de Cristal nas mãos.", "“Todas aqui já foram coroadas uma vez. Esta noite, uma de vocês vira a <b>Campeã das Campeãs</b>.”"],
      li: fin.slice(0, 3).map(hom),
      go: "Continuar ▸",
    },
    () =>
      t18Carta(
        {
          c,
          ic: "🏛️",
          sup: "As campeãs que saíram voltam ao palco",
          tt: "O legado fala",
          av: vot.slice(0, 4).map((v) => v[0]),
          tx: [vot.length ? "Cada campeã eliminada sobe, olha para as finalistas e diz quem merece a coroa de cristal." : "O palco fica em silêncio. Só as finalistas e a coroa."],
          li: vot.map(([x, a, t]) => ["💬", `<b>${Q[x].n}</b> aponta para ${a === S.me ? "você" : Q[a].n}: “${t}”`]),
          go: "A coroação ▸",
        },
        fim,
      ),
  );
}
{
  const cr0 = crown;
  crown = window.crown = function (w, l) {
    const a = arguments,
      self = this;
    if (dia47On() && !S.dia47f) {
      S.dia47f = 1;
      return dia47Cerimonia(w, l, () => {
        const r = cr0.apply(self, a);
        try {
          dia47Pos(w);
        } catch (e) {}
        return r;
      });
    }
    return cr0.apply(this, arguments);
  };
}
// depois da coroação: o título e a coroa de cristal
function dia47Pos(w) {
  if (!A || !A.querySelector) return;
  const h = A.querySelector(".c h2");
  if (h && /Superstar/.test(h.textContent)) h.innerHTML = "💎 A Campeã das Campeãs";
  const p = A.querySelector(".c .sub");
  if (p) p.insertAdjacentHTML("beforebegin", `<p class=dia47-cr>Coroa de Cristal da Edição Diamante · ${dia47Tit(w).length + 1} coroas na carreira</p>`);
  document.body.classList.add("dia47-fim");
}
{
  const t0 = window.title;
  window.title = function () {
    document.body.classList.remove("dia47-fim");
    return t0.apply(this, arguments);
  };
}
