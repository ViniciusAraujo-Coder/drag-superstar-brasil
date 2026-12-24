// 11.0 · AULAS DO EPISÓDIO: a Tina acompanha a primeira vez de cada etapa, até o fim do 1º episódio
// =====================================================================
// A visita à Werk Room (tour15.js) ensina a sala. Daqui em diante cada etapa se explica na hora em que chega:
//   equipe → passarela → julgamento → Bastidores → fim do episódio.
// Cada aula é: poucas falas da Tina, um quadro para olhar e, quando dá, uma prática. Aparece uma vez só
// (localStorage dsb_t15) e pode ser revista pelo 🗺️ da Werk Room, seção Informações (a16Rever).
// =====================================================================
const a16Pode = (k) => G9.dom && S && !S.spec && g9Hist() && !T15.d && !!document.getElementById("game") && !t15Seen(k);
function a16Aula(k, f, go) {
  if (!a16Pode(k)) return go();
  f().then(go, go);
}
// quadro em páginas: pgs = [html, ...]; quiz opcional na última: { p, op, certo, ok, nao }
function a16Quadro(rot, pgs, quiz) {
  return new Promise((res) => {
    const el = t15Ov("t15q a16", ""),
      N = pgs.length + (quiz ? 1 : 0),
      s = { p: 0, ok: 0, sel: 0 },
      noQ = () => quiz && s.p == N - 1;
    const mark = () => el.querySelectorAll(".t15q-op .btn").forEach((b, i) => b.classList.toggle("on", i == s.sel));
    const draw = () => {
      el.innerHTML = `<div class="t15q-c a16-c" role=dialog aria-label="${rot}">${noQ() ? `<h3>Vamos ver se entendeu</h3><p class=t15q-pg>${quiz.p}</p><div class=t15q-op>${quiz.op.map((o, i) => `<button type=button class="btn ghost" data-r=${i}>${o}</button>`).join("")}</div><p class=t15q-r aria-live=polite></p>` : pgs[s.p]}<footer><span class=t15-dots>${Array.from({ length: N }, (_, i) => `<i class="${i < s.p ? "ok" : i == s.p ? "on" : ""}"></i>`).join("")}</span><button type=button class="btn t15q-n"${noQ() ? " hidden" : ""}>${t15K("<kbd>E</kbd> ", "")}${s.p < N - 1 ? "Próximo ▸" : "Entendi! ▸"}</button></footer></div>`;
      el.querySelector(".t15q-n").onclick = next;
      el.querySelectorAll(".t15q-op .btn").forEach((b) => (b.onclick = () => resp(+b.dataset.r)));
      mark();
    };
    const resp = (i) => {
      if (s.ok) return;
      const r = el.querySelector(".t15q-r"),
        b = el.querySelectorAll(".t15q-op .btn")[i];
      if (i == quiz.certo) {
        s.ok = 1;
        r.textContent = "✔ " + quiz.ok;
        b.classList.add("certo");
        snd("win");
        el.querySelector(".t15q-n").hidden = false;
      } else {
        r.textContent = quiz.nao;
        snd("miss");
      }
    };
    const next = () => {
      if (noQ() && !s.ok) return;
      if (s.p >= N - 1) return t15OvFim(el, res);
      s.p++;
      sfx("tick");
      draw();
    };
    T15.ovTick = null;
    T15.ovKey = (k, ev) => {
      if (ev && ev.repeat) return;
      const ok = k == "e" || k == " " || k == "enter";
      if (noQ() && !s.ok) {
        const n = quiz.op.length;
        if (/^arrow(left|up)$|^[aw]$/.test(k)) s.sel = (s.sel + n - 1) % n;
        else if (/^arrow(right|down)$|^[sd]$/.test(k)) s.sel = (s.sel + 1) % n;
        else if (ok) return resp(s.sel);
        mark();
      } else if (ok) next();
    };
    draw();
  });
}
const a16Barra = (ic, t, w, d) => `<div><span><b aria-hidden=true>${ic}</b> ${t}</span><i><u style="--w:${w}%;--d:${d || 0}s"></u></i></div>`;

// ---------- 1 · equipes ----------
const A16EQ = () => [
  `<h3>Quatro jeitos de competir</h3><div class=a16-4>${[["👤", "Individual", "Cada uma por si. Costura, roast, transformação."], ["👯", "Em dupla", "Cena de duas. A química também vale nota."], ["👥", "Coletivo", "Uma equipe, um número só. Musical, girl group, desfile."], ["🧬", "Híbrido", "A casa cria junta, cada uma desfila o seu."]].map(([i, t, d]) => `<div><b aria-hidden=true>${i}</b><strong>${LB[t] || t}</strong><small>${d}</small></div>`).join("")}</div><p>Quem decide o formato é a prova. Não é sorteio.</p>`,
  `<h3>Na hora de escolher</h3><div class=a16-li><div><b>★★★★</b><span>Aptidão dela para ESTA prova.</span></div><div><b>😊 😐 😠</b><span>Como ela está com você. Amiga trabalha melhor junto.</span></div><div><b>🥺</b><span>Alguém sempre fica por último. E lembra disso depois.</span></div><div><b>👑</b><span>Capitã divide as funções. Se der certo, é elogiada. Se der errado, é cobrada.</span></div></div>`,
];
const a16Eq = async () => {
  await t15Falas([`Atenção, meninas! Esta prova é ${{ dup: "em dupla", col: "em equipe", hib: "em equipe, mas com parte individual" }[S.t16.fmt] || "em equipe"}. Antes de sair escolhendo, olha aqui comigo.`], 1);
  await a16Quadro("como funcionam as equipes", A16EQ());
  await t15Falas(["Talento ganha prova. Amizade segura equipe. O difícil é ter as duas. Boa sorte!"], 1);
};

// ---------- 2 · passarela ----------
const A16PAS = () => [
  `<h3>O que os jurados olham no desfile</h3><div class=t15q-nt>${a16Barra("🎯", "Look dentro do tema", 100)}${a16Barra("✖", "Pose em cima da marca", 60, 0.15)}${a16Barra("💄", "Glam feito na Werk Room", 45, 0.3)}${a16Barra("👠", "O seu talento de passarela", 38, 0.45)}</div><p>Tema desta semana: <b>${g9Esc((ce() || {}).run || "livre")}</b>. Um look lindo fora do tema perde para um simples dentro dele.</p>`,
];
// treino: ela anda sozinha; você só escolhe o instante da pose
function a16Pose() {
  return new Promise((res) => {
    const el = t15Ov(
        "t15ft a16-ps",
        `<div class=g9ft-card role=dialog aria-label="treino de passarela"><b class=g9ft-tt>👠 ENSAIO DE PASSARELA <span class=a16-n>0/2</span></b><p>${t15Kbd(t15K("Ela anda sozinha. Aperte [E] quando o pé chegar no ✖.", "Ela anda sozinha. Toque quando o pé chegar no ✖."))}</p><canvas width=240 height=136 aria-hidden=true></canvas><p class=g9ft-fb aria-live=polite>Olhe a marca, não a queen.</p></div>`,
      ),
      c = el.querySelector("canvas"),
      X = c.getContext("2d"),
      fb = el.querySelector(".g9ft-fb"),
      M = 104,
      s = { y: 42, n: 0, w: 0, t: 0, ps: 0 };
    X.imageSmoothingEnabled = false;
    const draw = () => {
      F(X, 0, 0, 240, 136, "#1a0628");
      for (let k = 0; k < 9; k++) F(X, k * 28, 0, 14, 40, "#4a0f38"), F(X, k * 28, 0, 3, 40, "#7a1c58");
      F(X, 0, 40, 240, 1, "#ffd24a");
      for (let y = 41; y < 136; y++) {
        const w = 26 + (y - 41) * 0.62;
        F(X, Math.round(120 - w), y, Math.round(w * 2), 1, y % 9 < 1 ? "#a8306c" : "#8a2058");
        F(X, Math.round(120 - w) - 2, y, 2, 1, "#ffd24a");
        F(X, Math.round(120 + w), y, 2, 1, "#ffd24a");
      }
      const on = Math.abs(s.y - M) < 8,
        cor = on ? "#7dff9a" : "#ffd24a";
      s4PEll(X, 120, M, 20, 6, cor, 1);
      for (let k = -4; k <= 4; k++) F(X, 120 + k * 2, M + Math.round(k * 0.9), 2, 2, cor), F(X, 120 - k * 2, M + Math.round(k * 0.9), 2, 2, cor);
      const q = sprC(Q[S.me], 0, s.w > 0 && s.ps ? 33 : 10 + (Math.floor(s.y / 4) % 8), S.lk || null);
      X.drawImage(q, Math.round(120 - q.width / 2), Math.round(s.y - q.height + 2));
    };
    const hit = () => {
      if (s.w > 0) return;
      const d = s.y - M;
      s.ps = 1;
      s.w = 1;
      if (Math.abs(d) < 8) {
        s.n++;
        fb.textContent = P(["CRAVOU!", "ISSO! Bem no ✖."]);
        snd("hit");
        el.querySelector(".a16-n").textContent = s.n + "/2";
      } else {
        fb.textContent = d < 0 ? "Cedo! Deixe ela chegar na marca." : "Passou do ✖. Um pouquinho antes.";
        snd("miss");
      }
    };
    T15.ovKey = (k, ev) => (k == "e" || k == " " || k == "enter") && !(ev && ev.repeat) && hit();
    el.onpointerdown = hit;
    T15.ovTick = (dt) => {
      if (s.w > 0) {
        s.w -= dt;
        if (s.w <= 0) {
          if (s.n >= 2) return t15OvFim(el, res);
          s.y = 42;
          s.ps = 0;
        }
      } else {
        s.y += dt * 30;
        if (s.y > 128) (s.y = 42), (fb.textContent = "Ela foi embora sem pose! De novo.");
      }
      draw();
    };
    draw();
  });
}
const a16Pas = async () => {
  await t15Falas(["Sua primeira passarela! As queens entram uma por uma. Quando for a sua vez, você anda sozinha: o que é seu é a POSE.", "Bora ensaiar aqui atrás da cortina?"], 1);
  await a16Pose();
  await a16Quadro("o que vale na passarela", A16PAS());
  await t15Falas(["Pronta. Ombro para trás, queixo para cima, e finge que o salto não dói."], 1);
};

// ---------- 3 · julgamento ----------
const A16LU = [["👑", "WIN", "a melhor da semana. Ganha fama e pode ter um poder na próxima"], ["✨", "HIGH", "entre as melhores. Conta para a sua trajetória"], ["😌", "SAFE", "a salvo. Nem brilhou, nem tremeu"], ["😬", "LOW", "entre as piores, mas escapou"], ["💋", "BOTTOM", "as duas de baixo dublam. Uma vai embora"]];
const A16JU = () => [
  `<h3>Os cinco lugares da semana</h3><ol class=a16-esc>${A16LU.map(([i, t, d], k) => `<li class=${t} style="--k:${k}"><b aria-hidden=true>${i}</b><strong>${LB[t] || t}</strong><span>${d}</span></li>`).join("")}</ol>`,
  `<h3>A equipe e você</h3><div class=a16-ex>${[
    ["Equipe excelente, você discreta", 90, 40, "SAFE", "A equipe te puxa para cima, mas não te dá a coroa."],
    ["Equipe fraca, você brilhou", 30, 92, "HIGH", "Dá para se destacar, e até vencer, numa equipe ruim."],
    ["Equipe fraca, você sumiu", 30, 25, "BOTTOM", "Aqui não tem quem te segure."],
  ].map(([t, a, b, p, d], k) => `<div><strong>${LB[t] || t}</strong>${a16Barra("👥", "Equipe", a, k * 0.15)}${a16Barra("🌟", "Você", b, k * 0.15 + 0.1)}<span class="pill ${p}">${LB[p] || p}</span><small>${d}</small></div>`).join("")}</div><p>Prova individual? Então só conta o seu trabalho. A prova pesa 70% e a passarela, 30%.</p>`,
];
const a16Jui = async () => {
  await t15Falas(["Respira. Agora os jurados comentam cada uma, e no fim saem as posições."], 1);
  await a16Quadro("como funciona o julgamento", A16JU(), { p: "A sua equipe foi a pior da semana, mas você foi a melhor dela. O que acontece?", op: ["Vou para o BOTTOM com certeza", "Posso me salvar, e até ficar entre as melhores", "Ganho automaticamente"], certo: 1, ok: "Isso! A equipe pesa, mas quem é julgada é você.", nao: "Nada é automático aqui. Tente outra." });
  await t15Falas(["Depois do resultado, abre o 📊 Quadro da semana: está tudo lá, com o motivo. Agora vai, que a Madame não espera."], 1);
};

// ---------- 4 · Bastidores ----------
const A16BA = () => [
  `<h3>A noite nos Bastidores</h3><div class=a16-li><div><b>👂</b><span>Ouvir os balões é de graça. É assim que se descobre quem está brava com quem.</span></div><div><b>🥂</b><span>Cada conversa gasta uma taça. São quatro por noite.</span></div><div><b>💗 💔</b><span>As etiquetas mostram quem se aproximou e quem se afastou.</span></div><div><b>🕰️</b><span>Isso volta no próximo episódio: uma ajuda, um troco ou uma fofoca.</span></div></div>`,
  `<h3>Se o clima esquentar</h3><div class=a16-4>${[["🛡️", "Defender", "ganha uma, perde a outra"], ["🕊️", "Apaziguar", "funciona melhor se elas gostam de você"], ["🙊", "Ficar de fora", "seguro, mas suas amigas reparam"], ["🔥", "Aproveitar", "cobrar uma conta antiga. Dá fama e inimiga"]].map(([i, t, d]) => `<div><b aria-hidden=true>${i}</b><strong>${LB[t] || t}</strong><small>${d}</small></div>`).join("")}</div><p>Não tem resposta certa. Tem quem você quer ser aqui dentro.</p>`,
];
function a16Tarefa(t) {
  let el = document.getElementById("a16t");
  if (!t) return void (el && el.remove());
  if (!el) {
    el = document.createElement("div");
    el.id = "a16t";
    g9Game().appendChild(el);
  }
  el.innerHTML = `<span class=t15-vez>SUA VEZ</span><p>${t15Kbd(t)}</p>`;
}
const a16Espera = (fn) =>
  new Promise((res, rej) => {
    const id = setInterval(() => {
      if (!u16On()) return clearInterval(id), a16Tarefa(), rej("saiu");
      if (fn()) clearInterval(id), res();
    }, 200);
  });
function a16Bast() {
  if (!a16Pode("bast")) return;
  U16.tut = 1;
  WD.ctrl = false;
  const fim = () => ((U16.tut = 0), a16Tarefa());
  (async () => {
    await new Promise((r) => setTimeout(r, 900));
    await t15Falas(["Fim de expediente! Estes são os Bastidores. Sem nota, sem jurado… e com muito mais perigo.", "O que se diz aqui muda a temporada: amizade, rivalidade, aliança. Vem ver."], 1);
    await a16Quadro("como funcionam os Bastidores", A16BA().slice(0, 1));
    WD.ctrl = true;
    a16Tarefa(t15K("Chegue perto de uma queen e aperte [E] para conversar.", "Toque em uma queen para conversar."));
    await a16Espera(() => U16.n > 0 && !U16.dlg && U16.cena != 1);
    a16Tarefa();
    WD.ctrl = false;
    await t15Falas(["Viu as etiquetas? Cada queen gosta de um jeito: tem a que quer abraço e a que quer piada. Você vai pegando.", "E quando duas resolverem brigar, porque vão, é assim:"], 1);
    await a16Quadro("quando o clima esquenta", A16BA().slice(1));
    WD.ctrl = true;
    await t15Falas(["A sala é sua. Quando cansar, a saída é a porta da direita."], 1);
  })().then(fim, fim);
}

// ---------- 5 · fim do episódio ----------
const A16FI = () => [
  `<h3>A sua temporada</h3><ol class=a16-tr>${Array.from({ length: 8 }, (_, k) => `<li class="${k < S.ep + 1 ? "ok" : k == S.ep + 1 ? "on" : ""}"><b>${k == 7 ? "👑" : k < S.ep + 1 ? "✔" : k + 1}</b><small>${k == 7 ? "Final" : k == S.ep + 1 ? "próximo" : "ep. " + (k + 1)}</small></li>`).join("")}</ol><div class=a16-li><div><b>📈</b><span>As suas posições viram trajetória. Os jurados lembram dela.</span></div><div><b>⭐</b><span>Fama ajuda no resultado e no carinho do público.</span></div><div><b>💬</b><span>Amigas, rivais e aliadas mudam equipes, brigas e votos.</span></div></div><p>Toda semana: prova nova, tema novo, uma queen a menos.</p>`,
];
function a16Fim(cb) {
  a16Aula(
    "fimep",
    async () => {
      await t15Falas(["E assim acabou o seu primeiro episódio inteiro, {n}! Eu só derrubei café duas vezes."], 1);
      await a16Quadro("como a temporada continua", A16FI());
      await t15Falas(["Daqui para a frente é com você. Se esquecer alguma coisa, está tudo no 🗺️ da Werk Room. Dorme um pouco!"], 1);
    },
    cb,
  );
}

// ---------- rever quando quiser ----------
const A16L = { passarela: ["👠", "Passarela", A16PAS], julgamento: ["⚖️", "Julgamento", A16JU], equipes: ["👥", "Equipes", A16EQ], bastidores: ["🥂", "Bastidores", A16BA], temporada: ["🏁", "Temporada", A16FI] };
function a16Rever(k) {
  g9MapClose();
  if (T15.ov || !A16L[k]) return;
  a16Quadro(A16L[k][1], A16L[k][2]());
}

// ---------- ganchos ----------
(() => {
  if (typeof HTMLElement == "undefined" || !document.getElementById("game")) return;
  const ab0 = eq16Abre;
  eq16Abre = window.eq16Abre = function () {
    ab0.apply(this, arguments);
    const T = S.t16;
    if (T) a16Aula("equipe", a16Eq, () => {});
  };
  // o palco entra vazio antes do cartão da passarela: nada da tela de acessórios fica por baixo
  const rw0 = runway;
  runway = window.runway = function () {
    if (S && !S.spec && S.qs) {
      gm("dock");
      A.innerHTML = "";
      world({ kind: "line", cine: 1, bg: bgStage, fx: fxStage, top: topStage, ents: [] });
      SCN = "rwpre";
    }
    return rw0.apply(this, arguments);
  };
  const sr0 = s4Runway;
  s4Runway = window.s4Runway = function () {
    const a = arguments;
    a16Aula("runway", a16Pas, () => sr0.apply(this, a));
  };
  const mo0 = g9Map;
  g9Map = window.g9Map = function () {
    const r = mo0.apply(this, arguments),
      u = [...document.querySelectorAll("#g9map .g9m-c ul")].pop();
    if (u && !u.querySelector(".a16-rv")) {
      const li = document.createElement("li");
      li.className = "a16-rv";
      li.innerHTML = `<span class=g9m-ic aria-hidden=true>📘</span><span class=g9m-tx><b>Rever as explicações</b><span class=a16-rb>${Object.entries(A16L).map(([k, x]) => `<button type=button class="btn sm ghost" onclick="a16Rever('${k}')">${x[0]} ${x[1]}</button>`).join("")}</span></span>`;
      u.appendChild(li);
    }
    return r;
  };
})();
