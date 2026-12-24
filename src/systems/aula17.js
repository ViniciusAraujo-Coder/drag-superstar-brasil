// =====================================================================
// 12.0 · AULAS PRÁTICAS: aprender fazendo, na hora em que a coisa aparece
// =====================================================================
//   conf17   Confessionário: você grava o primeiro depoimento com a Tina atrás da câmera
//   time17   Trabalho em equipe: uma equipe de mentira, três tarefas, e o que acontece com a sua escolha
//   look17   Estratégia de look: três opções para um tema, depois a mesma roupa em outro tema
//   cost17   Costura: qual tecido aguenta este molde, e a ordem das etapas
//   impro17  Improviso: a mesma deixa, três respostas
// Cada uma aparece uma vez no modo História (a16Pode) e pode ser revista pelo 🗺️ (A16L).
// =====================================================================
// painel de prática: draw(el, s) monta o miolo; botões com data-r chamam pick(r)
function a17Prat(rot, tit, st) {
  return new Promise((res) => {
    const el = t15Ov("t15q a16 a17", ""),
      s = { sel: 0, fim: () => t15OvFim(el, res) };
    const marca = () => el.querySelectorAll("[data-r]").forEach((b, i) => b.classList.toggle("on", i == s.sel));
    s.draw = () => {
      el.innerHTML = `<div class="t15q-c a16-c" role=dialog aria-label="${rot}"><h3>${typeof tit == "function" ? tit(s) : tit}</h3>${st.html(s)}</div>`;
      el.querySelectorAll("[data-r]").forEach((b) => (b.onclick = () => (typeof sfx == "function" && sfx("tick"), st.pick(s, b.dataset.r))));
      s.sel = Math.min(s.sel, Math.max(0, el.querySelectorAll("[data-r]").length - 1));
      marca();
    };
    T15.ovTick = null;
    T15.ovKey = (k, ev) => {
      if (ev && ev.repeat) return;
      const B = [...el.querySelectorAll("[data-r]")],
        n = B.length;
      if (!n) return;
      if (/^arrow(left|up)$|^[aw]$/.test(k)) s.sel = (s.sel + n - 1) % n;
      else if (/^arrow(right|down)$|^[sd]$/.test(k)) s.sel = (s.sel + 1) % n;
      else if (k == "e" || k == " " || k == "enter") return B[s.sel].click();
      marca();
    };
    st.ini && st.ini(s);
    s.draw();
  });
}
const a17Ok = (t) => `<footer><span></span><button type=button class=btn data-r=ok>${t || "Continuar ▸"}</button></footer>`;

// ---------- 1 · confessionário ----------
const A17CO = () => [
  `<h3>Para que serve a cabine</h3><div class=a16-li><div><b>🚪</b><span>Uma visita por episódio, na volta do palco, antes dos Bastidores.</span></div><div><b>🗣️</b><span>Fale da sua semana, da prova, da equipe, de uma briga, ou de uma colega.</span></div><div><b>📺</b><span>Vai ao ar no episódio seguinte. Quem foi citada assiste.</span></div></div>`,
  `<h3>O tom vira a sua personagem</h3><div class=a16-4>${Object.values(TONES).map((t) => `<div><b aria-hidden=true>${t.ic}</b><strong>${t.n}</strong><small>puxa para ${ARC[t.arc].ic} ${ARC[t.arc].n}</small></div>`).join("")}</div><p>Repita um tom e o Brasil decide quem você é.</p>`,
];
const a17CfEspera = (fn) =>
  new Promise((res, rej) => {
    const id = setInterval(() => {
      if (!CF) return clearInterval(id), rej("saiu");
      if (fn()) clearInterval(id), res();
    }, 150);
  });
async function a17Conf() {
  // a tela de escolha espera a Tina terminar
  const guarda = (on) => g9Game().classList.toggle("a17-cf", !on);
  try {
    guarda(0);
    await t15Falas(["{n}, vem comigo. É aqui, a porta estreita. Cuidado com a cabeça. A sua, não: a peruca.", "Isto é o confessionário. Você fala com aquela câmera, e as outras só vão ouvir quando for ao ar."], 1);
    await t15Falas(["Uma visita por episódio. Vamos gravar o seu primeiro? Escolha um assunto."], 1);
    guarda(1);
    a16Tarefa(t15K("Escolha sobre o que falar.", "Toque em um assunto."));
    await a17CfEspera(() => CF.s != null);
    a16Tarefa();
    const s = CF.subj[CF.s];
    guarda(0);
    await t15Falas([s.x != null ? `${nm1(s.x)}? Delícia. Lembra que ela vai assistir.` : "Você mesma. Clássico. Agora escolha COMO contar.", "O mesmo fato vira fofoca, piada ou choro. Depende do tom."], 1);
    guarda(1);
    a16Tarefa(t15K("Escolha o tom do depoimento.", "Toque em um tom."));
    await a17CfEspera(() => CF.tone != null);
    a16Tarefa();
    await new Promise((r) => setTimeout(r, 4200)); // a cena roda: ela fala olhando para a câmera
    if (!CF) return;
    const t = TONES[CF.tone];
    guarda(0);
    await t15Falas([{ sha: "Uau. Eu ia cortar isso. Não vou.", emo: "…Espera. Entrou um cílio no meu olho.", pia: "A equipe riu. Ou tossiu. Eu contei como riso.", hum: "Bonito. Isso segura uma torcida." }[CF.tone] || "Gravou! Ficou ótimo.", `Embaixo está o que mudou. E esse tom puxa você para ${ARC[t.arc].ic} ${ARC[t.arc].n}.`], 1);
    await a16Quadro("como funciona o confessionário", A17CO());
    await t15Falas(["É isso. Toda semana a cabine te espera. Eu também, mas com menos paciência."], 1);
  } catch (e) {
  } finally {
    a16Tarefa();
    guarda(1);
  }
}

// ---------- 2 · trabalho em equipe ----------
const A17T = [["dan", "💃", "Coreografia"], ["cos", "🪡", "Figurino"], ["hum", "😂", "Piada do final"]];
const A17E = [
  { id: "nena", n: "Nena Brasa", o: { k: 3, wc: 8, ws: 2, oc: 2, ft: 9 }, s: { dan: 5, cos: 1, hum: 3 } },
  { id: "dodo", n: "Dodô Agulha", o: { k: 9, wc: 3, ws: 5, oc: 5, ft: 16 }, s: { dan: 1, cos: 5, hum: 2 } },
  { id: "bia", n: "Bia Risada", o: { k: 6, wc: 1, ws: 7, oc: 3, ft: 15 }, s: { dan: 2, cos: 2, hum: 5 } },
];
const a17Eu = () => ({ id: "eu", n: "Você", q: Q[S.me], s: Object.fromEntries(A17T.map(([k]) => [k, Math.max(1, Math.min(5, Math.round(Q[S.me].s[k] / 20)))])) });
const a17Est = (n) => p17Niv(n);
function a17Conta(T, eu) {
  const n = A17T.filter(([k]) => T[k] === "eu").length,
    g = Object.fromEntries([eu, ...A17E].map((q) => [q.id, q]));
  let eq = 0;
  A17T.forEach(([k]) => (eq += g[T[k]].s[k] * 20 - (n > 1 && T[k] === "eu" ? (n - 1) * 22 : 0)));
  const rep = A17E.some((q) => A17T.filter(([k]) => T[k] === q.id).length > 1) ? 12 : 0;
  eq = Math.max(8, Math.min(98, eq / 3 - rep));
  const meu = A17T.filter(([k]) => T[k] === "eu").map(([k]) => eu.s[k]),
    vis = n ? Math.max(15, Math.min(96, 45 + n * 12 + (Math.max(...meu) - 3) * 14 - (n == 3 ? 20 : 0))) : 14;
  const t = n == 3 ? "Você fez tudo sozinha, chegou suando e as três olharam para o teto. Nada ficou pronto direito." : n == 2 ? "Duas tarefas ao mesmo tempo. Uma ficou boa. Adivinha qual os jurados comentaram." : n == 0 ? (eq >= 75 ? "A equipe voou. E o jurado perguntou o seu nome. No fim." : "Você só distribuiu, e nem distribuiu bem.") : Math.max(...meu) >= 3 ? (eq >= 72 ? "Cada uma no que sabe, e você com uma parte só sua. É isso." : "A sua parte foi bem. A das outras pedia outra pessoa.") : "Você pegou logo a tarefa que não é a sua praia. Coragem não costura.";
  return { eq, vis, t, n };
}
const a17Mini = () =>
  a17Prat("treino de divisão de tarefas", (s) => (s.r ? "O que aconteceu" : "Quem faz o quê?"), {
    ini: (s) => ((s.eu = a17Eu()), (s.T = {}), (s.v = 0)),
    html: (s) => {
      const T = [s.eu, ...A17E],
        i = A17T.findIndex(([k]) => s.T[k] == null);
      if (s.r)
        return `<div class=a17-r><ul>${A17T.map(([k, ic, n]) => `<li><b aria-hidden=true>${ic}</b><span>${n}</span><strong>${T.find((q) => q.id == s.T[k]).n}</strong><em>${a17Est(T.find((q) => q.id == s.T[k]).s[k])}</em></li>`).join("")}</ul><div class=t15q-nt>${a16Barra("👥", "Equipe", Math.round(s.r.eq))}${a16Barra("👁️", "Quanto te viram", Math.round(s.r.vis), 0.35)}</div><p>${s.r.t}</p></div><footer>${s.v < 3 ? "<button type=button class='btn ghost' data-r=de>↺ Tentar de outro jeito</button>" : "<span></span>"}<button type=button class=btn data-r=ok>Entendi ▸</button></footer>`;
      const [k, ic, n] = A17T[i];
      return `<ol class=a17-tf>${A17T.map(([q, c, m], x) => `<li class="${x < i ? "ok" : x == i ? "on" : ""}"><b aria-hidden=true>${c}</b><span>${m}</span><small>${s.T[q] ? T.find((z) => z.id == s.T[q]).n : x == i ? "quem?" : ""}</small></li>`).join("")}</ol><div class=a17-qs>${T.map((q) => `<button type=button data-r=${q.id}>${av(q.q || { o: q.o, s: {} }, 56)}<b>${q.n}</b>${A17T.map(([z, c, m]) => `<small class="${z == k ? "f" : ""}"><i aria-hidden=true>${c}</i>${a17Est(q.s[z])}</small>`).join("")}</button>`).join("")}</div>`;
    },
    pick: (s, r) => {
      if (r == "ok") return s.fim();
      if (r == "de") return (s.T = {}), (s.r = null), s.draw();
      const k = A17T.find(([z]) => s.T[z] == null);
      if (!k) return;
      s.T[k[0]] = r;
      if (A17T.every(([z]) => s.T[z] != null)) (s.r = a17Conta(s.T, s.eu)), s.v++, (s.sel = 1), snd(s.r.eq >= 70 ? "win" : "miss");
      s.draw();
    },
  });
const A17TI = () => [
  `<h3>Cinco jeitos de estar numa equipe</h3><div class="a16-li a17-5">${[["📣", "Liderar", "organizar e responder pelo resultado"], ["🎯", "Delegar", "dar a tarefa a quem sabe. Não é sumir"], ["🤝", "Colaborar", "reforçar onde falta"], ["🌟", "Protagonizar", "mais visto, para o bem e para o mal"], ["🧰", "Bastidores", "a equipe agradece; o jurado nem sempre vê"]].map(([i, t, d]) => `<div><b aria-hidden=true>${i}</b><span><strong>${t}</strong> ${d}.</span></div>`).join("")}</div>`,
];
function a17Equipe(go) {
  a16Aula(
    "time17",
    async () => {
      await t15Falas(["Equipe formada não é equipe pronta. Alguém precisa dizer quem faz o quê.", "Treina aqui com três amigas minhas. Olha a força de cada uma antes de decidir."], 1);
      await a17Mini();
      await a16Quadro("jeitos de trabalhar em equipe", A17TI(), { p: "Você deu a parte difícil para quem sabe fazer. E você?", op: ["Descanso: já fiz a minha parte", "Pego algo em que eu apareça bem", "Refaço a dela, por garantia"], certo: 1, ok: "Delegar e ainda ser vista. É assim.", nao: "Hum… e quando o jurado perguntar o que VOCÊ fez?" });
      await t15Falas(["Agora é para valer, e com as suas colegas de verdade."], 1);
    },
    go,
  );
}

// ---------- 3 · estratégia de look ----------
const A17LK = [
  { k: "seg", n: "Coluna preto", o: { ft: 13, oc: 9, op: 0, sh: 0, nl: 0, ws: 4, wc: 1, ac: 0 }, tag: "seguro, no tema", b: [88, 60, 35], t: "“Correto. Limpo. Eu já esqueci metade.”", d: "Bem feito e no tema: dificilmente cai, dificilmente ganha." },
  { k: "ous", n: "Capa de morcego", o: { ft: 8, oc: 8, op: 10, sh: 3, nl: 0, ws: 4, wc: 1, ac: 16 }, tag: "ousado, no tema", b: [90, 92, 80], t: "“ISSO me assustou. E eu trabalho com drag.”", d: "Ousar no tema é o teto mais alto. Se a execução falhar, é o tombo mais alto também." },
  { k: "fora", n: "Balonê de poá", o: { ft: 14, oc: 1, op: 6, sh: 2, nl: 4, ws: 3, wc: 5, ac: 9 }, tag: "lindo, fora do tema", b: [18, 82, 60], t: "“É uma graça. É a festa errada.”", d: "Interessante, só que não responde ao tema. Beleza não paga essa conta." },
];
const a17Lk3 = () =>
  a17Prat("treino de look", (s) => (s.f ? "As três, lado a lado" : s.r ? A17LK[s.r - 1].n : "O tema é TERROR. Qual você veste?"), {
    html: (s) => {
      if (!s.r && !s.f) return `<div class=a17-lk>${A17LK.map((x, i) => `<button type=button data-r=${i + 1}><img src="${atlSpr(x.o, 0)}" alt=""><b>${x.n}</b></button>`).join("")}</div><p>Vai pelo olho. Ninguém está anotando. Quer dizer, eu estou.</p>`;
      if (!s.f) {
        const x = A17LK[s.r - 1];
        return `<div class=a17-um><img src="${atlSpr(x.o, 33)}" alt=""><div class=t15q-nt>${a16Barra("🎯", "Tema", x.b[0])}${a16Barra("💡", "Originalidade", x.b[1], 0.2)}${a16Barra("🔥", "Risco", x.b[2], 0.4)}<p>${x.t}</p></div></div>${a17Ok("Comparar as três ▸")}`;
      }
      return `<div class="a16-ex a17-c3">${A17LK.map((x) => `<div><img src="${atlSpr(x.o, 0)}" alt=""><strong>${x.tag}</strong><small>${x.d}</small></div>`).join("")}</div>${a17Ok()}`;
    },
    pick: (s, r) => {
      if (r == "ok") return s.r && !s.f ? ((s.f = 1), s.draw()) : s.fim();
      s.r = +r;
      s.sel = 0;
      s.draw();
    },
  });
const A17LI = () => [
  `<h3>A mesma roupa, duas noites</h3><div class="a16-ex dois a17-c3"><div><img src="${atlSpr(A17LK[2].o, 0)}" alt=""><strong>Tema: Terror</strong>${a16Barra("🎯", "Tema", 18)}<small>“É a festa errada.”</small></div><div><img src="${atlSpr(A17LK[2].o, 33)}" alt=""><strong>Tema: Camp</strong>${a16Barra("🎯", "Tema", 94, 0.2)}<small>“Exagerado, bobo, perfeito.”</small></div></div>`,
  `<h3>Categoria também conta</h3><div class="a16-4 a17-ct">${Object.values(M17C).map(([i, n]) => `<div><b aria-hidden=true>${i}</b><small>${n}</small></div>`).join("")}</div><p>Repetir a categoria da semana passada custa caro. Estrear uma nova soma.</p>`,
];
const a17Look = async () => {
  await t15Falas(["Antes de abrir a arara: roupa bonita todo mundo aqui tem. O que ganha é a escolha."], 1);
  await a17Lk3();
  await a16Quadro("como escolher um look", A17LI(), { p: "Semana passada você foi de vestido de gala, e deu certo. E agora?", op: ["Gala de novo: em time que ganha não se mexe", "Depende do tema, mas de preferência outra silhueta", "O mais ousado da arara, sempre"], certo: 1, ok: "Tema primeiro, novidade depois, risco na medida.", nao: "Os jurados têm memória, e ousadia não é cupom de desconto." });
  await t15Falas(["Não existe look certo. Existe look certo para hoje, em você. Pode abrir a arara."], 1);
};

// ---------- 4 · costura ----------
const A17MT = [
  { k: "fl", n: "Cetim", d: "fluido: escorrega e balança", op: 0, oc: 0, r: "Escorregou. A saia murchou antes da entrada.", ok: 0 },
  { k: "vo", n: "Tule", d: "volume: leve e cheio de ar", op: 6, oc: 0, r: "Encheu a saia inteira e ainda dança sozinho.", ok: 1 },
  { k: "li", n: "Jersey", d: "elástico: cola no corpo", op: 0, oc: 9, r: "Virou uma camisola. De luxo, mas camisola.", ok: 0 },
];
const a17Teci = () =>
  a17Prat("treino de tecido", (s) => (s.r ? (s.r.ok ? "Olha isso!" : "Não segurou") : "Este molde é um vestido de baile. Qual tecido?"), {
    html: (s) =>
      s.r
        ? `<div class=a17-um><img class="${s.r.ok ? "cheia" : "murcha"}" src="${atlSpr({ ft: 10, op: s.r.op, oc: s.r.oc, sh: 0, nl: 2 }, 0)}" alt=""><div><p>${s.r.r}</p><p>${s.r.ok ? "O molde pede volume, e o tecido deu volume. O resto é acabamento." : "Tecido bom, molde errado para ele. Tente outro."}</p></div></div>${a17Ok(s.r.ok ? "Continuar ▸" : "↺ Trocar o tecido")}`
        : `<div class=a17-lk>${A17MT.map((m, i) => `<button type=button data-r=${i}><img class=sw src="${a7Sw(m.op, PC[m.oc], 16)}" alt=""><b>${m.n}</b><small>${m.d}</small></button>`).join("")}</div>`,
    pick: (s, r) => {
      if (r == "ok") return s.r.ok ? s.fim() : ((s.r = null), s.draw());
      s.r = A17MT[+r];
      s.sel = 0;
      snd(s.r.ok ? "win" : "miss");
      s.draw();
    },
  });
const A17OR = ["✂️ Cortar", "🪡 Costurar", "📏 Provar no corpo", "✨ Dar o acabamento"];
const a17Ordem = () =>
  a17Prat("treino da ordem da costura", (s) => (s.n >= 4 ? "Peça pronta" : `Em que ordem? ${s.n + 1} de 4`), {
    ini: (s) => ((s.n = 0), (s.L = [2, 0, 3, 1]), (s.e = "")),
    html: (s) => `<ol class=a17-tf>${A17OR.map((t, i) => `<li class="${i < s.n ? "ok" : ""}"><b>${i < s.n ? t.split(" ")[0] : i + 1}</b><span>${i < s.n ? t.replace(/^\S+ /, "") : "…"}</span></li>`).join("")}</ol>${s.n >= 4 ? `<p>Molde e tecido antes, isso aqui depois. Se o relógio apertar, sacrifique enfeite, nunca costura.</p>${a17Ok()}` : `<div class=t15q-op>${s.L.filter((i) => i >= s.n).map((i) => `<button type=button class="btn ghost" data-r=${i}>${A17OR[i]}</button>`).join("")}</div><p class=t15q-r role=status>${s.e}</p>`}`,
    pick: (s, r) => {
      if (r == "ok") return s.fim();
      if (+r == s.n) (s.n++, (s.e = ""), snd("hit"));
      else (s.e = +r == 3 ? "Paetê em peça torta é só peça torta que brilha." : +r == 2 ? "Provar o quê? Ainda são quatro pedaços de pano." : "Costurar o que não foi cortado? Ousado."), snd("miss");
      s.draw();
    },
  });
const A17CI = () => [
  `<h3>O que cada escolha decide</h3><div class=a16-li><div><b>📐 Molde</b><span>A silhueta. Difícil impressiona, e pune erro.</span></div><div><b>🧵 Tecido</b><span>Se o molde fica em pé. Caro não é sinônimo de certo.</span></div><div><b>🎨 Cor</b><span>A paleta do tema fica no alto da bancada.</span></div><div><b>⏱️ Tempo</b><span>Cada etapa tem o seu. Cortar bem poupa tempo na costura.</span></div></div>`,
];
const a17Cost = async () => {
  await t15Falas(["Primeira vez na bancada? Duas coisas, e eu te solto. A primeira: tecido não obedece, tecido negocia."], 1);
  await a17Teci();
  await t15Falas(["A segunda é a ordem. Parece óbvia. Você não imagina o que eu já vi aqui."], 1);
  await a17Ordem();
  await a16Quadro("como funciona a costura", A17CI());
  await t15Falas(["A faixa no alto da bancada sempre diz em que etapa você está e o que falta. Mãos à obra!"], 1);
};

// ---------- 5 · improviso ----------
const A17IM = [
  { t: "“Se afundar, eu quero ser enterrada com esta peruca.”", p: 90, r: "Você aceitou o naufrágio e deu um motivo para ela continuar. A cena cresceu.", ok: 1 },
  { t: "“Que barco? Isto aqui é uma padaria.”", p: 28, r: "Engraçado sozinho. Mas você apagou o barco dela, e agora ela não tem cena." },
  { t: "“Minha piada do papagaio: era uma vez…”", p: 15, r: "Piada decorada cai de paraquedas. A plateia percebe, e o papagaio também." },
];
const a17Imp = () =>
  a17Prat("treino de improviso", (s) => (s.r ? (s.r.ok ? "A cena anda" : "A cena para") : "Vocês são náufragas. Ela diz:"), {
    ini: (s) => (s.L = [1, 0, 2]),
    html: (s) =>
      s.r
        ? `<p>Você: ${s.r.t}</p><div class=t15q-nt>${a16Barra("👏", "Plateia", s.r.p)}</div><p>${s.r.r}</p>${a17Ok(s.r.ok ? "Continuar ▸" : "↺ Voltar à deixa")}`
        : `<p class=a17-dx>“O barco está afundando e eu acabei de fazer o cabelo!”</p><div class=t15q-op>${s.L.map((i) => `<button type=button class="btn ghost" data-r=${i}>${A17IM[i].t}</button>`).join("")}</div>`,
    pick: (s, r) => {
      if (r == "ok") return s.r.ok ? s.fim() : ((s.r = null), s.draw());
      s.r = A17IM[+r];
      s.sel = 0;
      snd(s.r.ok ? "win" : "miss");
      s.draw();
    },
  });
const A17II = () => [
  `<h3>O que faz um bom improviso</h3><div class=a16-li><div><b>👂</b><span>Escute a deixa. A resposta nasce do que ela disse.</span></div><div><b>🪞</b><span>O que é a sua cara soa verdadeiro. Os seus talentos também pesam.</span></div><div><b>⏱️</b><span>Rápido é bom. Antes de entender a cena, não.</span></div><div><b>🔁</b><span>O mesmo truque duas vezes perde a graça.</span></div></div>`,
];
const a17Impro = async () => {
  await t15Falas(["Improviso! Ninguém escreveu nada. Você ganha uma situação, uma parceira e uma deixa."], 1);
  await a17Imp();
  await a16Quadro("como funciona o improviso", A17II());
  await t15Falas(["Não tem etiqueta dizendo qual resposta é a boa. Leia, sinta a cena e vai!"], 1);
};
// a aula certa antes da prova certa
function a17Prova(go) {
  const k = xkOf(ce())[0];
  if (k == "costura7") return a16Aula("cost17", a17Cost, go);
  if (/cena7|terror7|comedia7/.test(k)) return a16Aula("impro17", a17Impro, go);
  go();
}

// ---------- ganchos ----------
Object.assign(A16L, { confessionario: ["🎥", "Confessionário", A17CO], tarefas: ["🧩", "Divisão de tarefas", A17TI], looks: ["👗", "Estratégia de look", A17LI], costura: ["🪡", "Costura", A17CI], improviso: ["🎭", "Improviso", A17II] });
(() => {
  if (typeof HTMLElement == "undefined" || !document.getElementById("game")) return;
  const cf0 = confScr;
  confScr = window.confScr = function () {
    const r = cf0.apply(this, arguments);
    if (a16Pode("conf17")) a17Conf();
    return r;
  };
  const lk0 = look;
  look = window.look = function (perf, ct) {
    const a = arguments;
    if (ct || !S || S.spec) return lk0.apply(this, a);
    a16Aula("look17", a17Look, () => lk0.apply(this, a));
  };
  // o improviso também aparece em minis
  const mg0 = miniGo;
  miniGo = window.miniGo = function () {
    const a = arguments,
      k = mkOf(ce())[0];
    if (k == "impro" || k == "talk") return a16Aula("impro17", a17Impro, () => mg0.apply(this, a));
    return mg0.apply(this, a);
  };
})();

// ---------- confessionário: mais assuntos da semana ----------
const CF17 = {
  eq: {
    hum: ["Equipe é isso: a {n} puxa, eu empurro, e ninguém cai. Quase ninguém.", "Eu trabalhei com a {n} e aprendi uma coisa: respirar antes de responder."],
    sha: ["A {n} disse que somou na equipe. Somou, sim. Ao estresse.", "Trabalho em equipe com a {n}: eu trabalho, ela é a equipe."],
    pia: ["Eu e a {n} dividimos tudo: a tarefa, a cola quente e a culpa.", "Perguntei para a {n} quem fazia o quê. Ela fez “hm”. Fiquei com o resto."],
    emo: ["Eu vi a {n} virar a noite por nós. Eu não ia deixar isso passar.", "Teve uma hora em que eu travei, e foi a {n} que segurou a minha mão."],
  },
  br: {
    hum: ["Eu estava ali na briga, no meio. Ninguém ganha gritando.", "Hoje teve grito. Amanhã tem prova. A gente precisa se cuidar."],
    sha: ["A {n} gritou tanto que o glitter mudou de lugar.", "A {n} quis ter a última palavra. Pena que não teve a primeira ideia."],
    pia: ["Teve barraco, e eu só pensava: alguém está vendendo pipoca?", "A {n} apontou o dedo. A unha estava linda. Perdi o argumento."],
    emo: ["Aquela briga me fez mal. A gente está longe de casa, e uma machuca a outra.", "Eu vi a {n} depois da briga, sozinha. Não vou esquecer aquela cara."],
  },
};
{
  const cs0 = confSubj;
  confSubj = function () {
    const L2 = cs0.apply(this, arguments),
      tem = (x) => L2.some((s) => s.x === x),
      no = [],
      D = S.d17c && S.d17c.ep === S.ep ? S.d17c.ids.filter((i) => i !== S.me && S.qs.includes(i) && !tem(i)) : [];
    if (D.length) no.push({ k: "r", bk: "br", x: D[0], t: "Sobre a briga de hoje", ic: "🔥" });
    if (typeof eq16Tem == "function" && eq16Tem() && S.tm[S.me] != null) {
      const c = eq16De(S.tm[S.me]).filter((i) => i !== S.me && S.qs.includes(i) && !tem(i) && !D.includes(i))[0];
      if (c != null) no.push({ k: "r", bk: "eq", x: c, t: "Sobre a minha equipe", ic: "👥" });
    }
    // os assuntos frescos entram no lugar do genérico
    while (L2.length + no.length > 5) L2.pop();
    return L2.concat(no);
  };
}
