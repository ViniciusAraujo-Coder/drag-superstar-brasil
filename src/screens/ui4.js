// 4.0 · reformulação geral (ver DEVELOPMENT_LOG.md)
// =====================================================================
// INTERFACE 4.0 · ajustes de tela que dependem de funções de outros arquivos.
// Tudo aqui ENVOLVE funções existentes (padrão do projeto): nenhuma regra de jogo muda.
// =====================================================================

// ---------- modo de tela: o ateliê escurece menos o cenário; qualquer troca de modo desliga ----------
{
  const gm4 = gm;
  gm = function () {
    const g = $("#game");
    if (g) g.classList.remove("atl-on");
    return gm4.apply(this, arguments);
  };
}

// ---------- criação da queen: prévia grande à esquerda, abas e opções à direita ----------
// cust() (core.js) redesenha a tela inteira a cada clique; aqui só reorganizamos o resultado
// e devolvemos a rolagem da coluna de opções para onde estava.
{
  const cu4 = cust;
  cust = function () {
    const m0 = A && A.querySelector(".cu4-m"),
      sc = m0 ? m0.scrollTop : 0,
      tb0 = A && A.querySelector(".cu4-tabs"),
      tsc = tb0 ? tb0.scrollLeft : 0;
    const r = cu4.apply(this, arguments);
    try {
      cuWrap(sc, tsc);
    } catch (e) {
      console.error("[ui4] cust", e);
    }
    return r;
  };
}
function cuWrap(sc, tsc) {
  const hd = A.firstElementChild;
  if (!hd || !hd.classList.contains("pan") || A.querySelector(".cu4")) return;
  const rows = [...hd.children].filter((e) => e.classList.contains("row")),
    top = rows[0],
    tabs = rows[1];
  if (!top || !tabs) return;
  const pic = top.querySelector("img.px"),
    info = pic ? top.children[1] : null;
  if (!info) return;
  const name = info.querySelector("b"),
    pers = info.querySelector(":scope > .sm"),
    acts = info.querySelector(":scope > .row"),
    msg = [...info.querySelectorAll(":scope > .sm")].pop();
  const wrap = document.createElement("div");
  wrap.className = "cu4";
  let spr = "";
  try {
    spr = sprC(CQ, 0, 0).toDataURL();
  } catch (e) {}
  wrap.innerHTML = `<aside class=cu4-a><div class=cu4-stage><span class=cu4-pic></span>${spr ? `<img class=cu4-spr src="${spr}" alt="">` : ""}</div><div class=cu4-n></div><div class=cu4-acts></div></aside><section class=cu4-m><nav class=cu4-tabs aria-label="partes da queen"></nav><div class=cu4-body></div></section>`;
  wrap.querySelector(".cu4-pic").appendChild(pic);
  const n = wrap.querySelector(".cu4-n");
  if (name) n.appendChild(name);
  if (pers && pers !== msg) n.appendChild(pers);
  if (msg) {
    msg.classList.add("cu4-msg");
    if (/Pronta/.test(msg.textContent)) msg.classList.add("ok");
    n.appendChild(msg);
  }
  if (acts) {
    // Entrar é a ação principal (fica por último e em destaque); Voltar recua
    [...acts.children].forEach((b) => {
      if (/startC/.test(b.getAttribute("onclick") || "")) b.classList.add("cu4-go");
    });
    wrap.querySelector(".cu4-acts").appendChild(acts);
  }
  const tn = wrap.querySelector(".cu4-tabs");
  [...tabs.children].forEach((b) => tn.appendChild(b));
  // demais filhos de .pan (ex.: aba extra "Fora do drag" de season.js)
  [...hd.children].forEach((e) => {
    if (e !== top && e !== tabs) [...(e.children.length && e.tagName == "DIV" && e.classList.contains("row") ? e.children : [e])].forEach((x) => tn.appendChild(x));
  });
  const body = wrap.querySelector(".cu4-body");
  [...A.children].forEach((e) => {
    if (e !== hd) body.appendChild(e);
  });
  hd.remove();
  A.appendChild(wrap);
  const m = wrap.querySelector(".cu4-m");
  if (m) m.scrollTop = sc || 0;
  tn.scrollLeft = tsc || 0;
}

// =====================================================================
// INTERFACE 4.1 · refinamento (ver DEVELOPMENT_LOG.md)
// O visual fica em ui4.css; aqui só o que exige mexer no HTML gerado por outros arquivos.
// =====================================================================

// ---------- escolha da queen: os talismãs saem da ficha e viram uma faixa embaixo do elenco ----------
// A ficha da direita deixa de rolar e o espaço vazio embaixo da grade passa a ter função.
// progress.js põe o #chs dentro da ficha a cada det(); aqui ele é levado para a faixa.
function c4Chs() {
  const slot = A && A.querySelector(".c4-chs"),
    ch = A && A.querySelector("#det #chs");
  if (!slot || !ch) return;
  slot.innerHTML = "";
  slot.appendChild(ch);
}
{
  const sh41 = shw;
  shw = function () {
    const r = sh41.apply(this, arguments);
    try {
      const cast = A.querySelector(".c4-b > .cast");
      if (cast && !A.querySelector(".c4-l")) {
        const l = document.createElement("div");
        l.className = "c4-l";
        cast.before(l);
        l.appendChild(cast);
        l.insertAdjacentHTML("beforeend", "<div class=c4-chs></div>");
      }
      c4Chs();
    } catch (e) {
      console.error("[ui4] shw", e);
    }
    return r;
  };
  const dt41 = det;
  det = function () {
    const r = dt41.apply(this, arguments);
    try {
      c4Chs();
    } catch (e) {}
    return r;
  };
}

// ---------- Ateliê: a queen grande nunca invade o título ----------
// A escala do sprite é inteira (pixel art); começa na maior que o CSS permite e desce
// até a prévia caber entre o cabeçalho e o rodapé.
function atlFit() {
  const at = A && A.querySelector(".atl");
  if (!at) return;
  at.style.removeProperty("--k");
  const big = at.querySelector(".atl-big"),
    hd = at.querySelector(".atl-h"),
    ft = at.querySelector(".atl-ft");
  if (!big || !hd) return;
  let k = parseInt(getComputedStyle(at).getPropertyValue("--k")) || 6;
  const bad = () => {
    const b = big.getBoundingClientRect(),
      h = hd.getBoundingClientRect(),
      f = ft ? ft.getBoundingClientRect() : null,
      cap = at.querySelector(".atl-cap"),
      c = cap ? cap.getBoundingClientRect() : null;
    // 12.0: a legenda (tema, categoria, frase) também precisa caber inteira
    const pai = cap && cap.parentElement;
    if (pai && k > 3 && (cap.scrollHeight > cap.clientHeight + 2 || pai.scrollHeight > pai.clientHeight + 2 || c.bottom > pai.getBoundingClientRect().bottom + 1)) return true;
    return b.top < h.bottom + 4 || (f && c && c.bottom > f.top + 2) || at.scrollHeight > at.clientHeight + 2 || A.scrollHeight > A.clientHeight + 2;
  };
  while (k > 2 && bad()) at.style.setProperty("--k", --k);
}
{
  const ao41 = atlOpen;
  atlOpen = function () {
    const r = ao41.apply(this, arguments);
    try {
      atlFit();
    } catch (e) {}
    return r;
  };
  addEventListener("resize", () => {
    try {
      if (typeof ATL != "undefined" && ATL) atlFit();
    } catch (e) {}
  });
}

// ---------- A Pergunta da Madame (persona.js): escolhas grandes, com o rosto de cada uma ----------
// O botão continua chamando pgMe(); só o conteúdo e a classe mudam.
function pgDeco() {
  const nb = $("#nb");
  if (!nb) return;
  const bs = nb.querySelectorAll('button[onclick^="pgMe("]');
  if (!bs.length) return;
  const p = nb.querySelector("p");
  if (p) {
    p.className = "pg-me";
    p.textContent = "Sua vez. Quem deveria ir para casa?";
  }
  bs.forEach((b) => {
    const x = +(b.getAttribute("onclick").match(/-?\d+/) || [-1])[0];
    b.classList.remove("sm");
    b.classList.add("pg-ch");
    b.innerHTML = x >= 0 ? `${av(Q[x], 44)}<span><b>${nm1(x)}</b><small>deveria ir para casa</small></span>` : `<i class=pg-ci aria-hidden=true>🤐</i><span><b>Não vou escolher</b><small>a Madame vai notar</small></span>`;
  });
}
{
  const pa41 = pgAsk;
  pgAsk = function () {
    const r = pa41.apply(this, arguments);
    try {
      // o último passo da sequência é o que mostra os botões: enfeita logo depois dele
      SQL.forEach((st) => {
        const f = st[1];
        st[1] = function () {
          const o = f.apply(this, arguments);
          try {
            pgDeco();
          } catch (e) {}
          return o;
        };
      });
    } catch (e) {}
    return r;
  };
}

// ---------- Bastidores: a legenda vira quatro selos curtos ----------
{
  const un41 = untuck;
  untuck = function () {
    const r = un41.apply(this, arguments);
    try {
      const p = [...A.querySelectorAll(":scope > p.sm")].find((e) => /Uma conversa só/.test(e.textContent));
      if (p)
        p.outerHTML = `<p class="sm unt-lead">Uma conversa só. Escolha com quem falar.</p><ul class=unt-k aria-label="conversas"><li><i>😢</i>consolar</li><li><i>👑</i>parabenizar</li><li><i>🍷</i>provocar</li><li><i>🍸</i>ficar quieta no bar</li></ul>`;
    } catch (e) {}
    return r;
  };
}

// ---------- Formação dos grupos (core.js · teamsScr): grupos lado a lado, o seu em destaque ----------
{
  const ts41 = teamsScr;
  teamsScr = function () {
    const r = ts41.apply(this, arguments);
    try {
      const pans = [...A.querySelectorAll(":scope > .pan")];
      if (pans.length) {
        const g = document.createElement("div");
        g.className = "tm4";
        pans[0].before(g);
        pans.forEach((p) => {
          p.classList.add("tm4-g");
          // o " · o seu" solto vira parte do título do grupo
          [...p.childNodes].forEach((n) => {
            if (n.nodeType == 3 && /o seu/.test(n.textContent)) {
              n.remove();
              p.classList.add("me");
              const b = p.querySelector(":scope > b");
              if (b) b.textContent += " · o seu";
            }
          });
          g.appendChild(p);
        });
      }
    } catch (e) {}
    return r;
  };
}
