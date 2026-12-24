// 7.0 · pixel art em tudo. Ícones: assets/fonts/dsb-icones.ttf; molduras e barras: assets/css/pixel11.css.
(() => {
  const D = typeof document != "undefined" && typeof MutationObserver != "undefined" ? document : null;
  if (!D) return; // simulações rodam sem tela
  D.fonts && D.fonts.load && D.fonts.load("20px VT323", "✨👑💄");

  // ---------- barra de baixo: mostra o que mudou (só leitura; os valores continuam em S) ----------
  let ant = null,
    quem = null;
  const hud0 = hudR;
  hudR = function () {
    hud0();
    const bar = D.getElementById("bar");
    if (!bar || bar.hidden) return void (ant = null);
    const L = [...bar.querySelectorAll(".mot")],
      v = L.map((e) => +e.dataset.v),
      id = S && S.me;
    if (ant && quem === id)
      L.forEach((e, k) => {
        const d = v[k] - ant[k];
        if (!d || e.querySelector("small")) return;
        const s = D.createElement("s"),
          t = D.createElement("small");
        s.style.left = `calc(${Math.min(v[k], ant[k])}% + 4px)`;
        s.style.width = Math.abs(d) + "%";
        t.textContent = (d > 0 ? "+" : "−") + Math.abs(d);
        e.classList.add(d > 0 ? "up" : "dn");
        e.querySelector("u").append(s);
        e.append(t);
      });
    ant = v;
    quem = id;
  };

  // ---------- jogos rápidos: gabinete de fliperama em volta do jogo (o jogo em si não muda) ----------
  const COR = { tm: ["#ff6a8a", "#8a1440"], cl: ["#4ad8e8", "#0e5a7a"], mem: ["#c070ff", "#4a1a9a"], rit: ["#4a9aff", "#1c3a9a"], tp: ["#7ae88a", "#1a6a3a"], rc: ["#ff9f43", "#8a3a10"], qz: ["#ffd24a", "#8a5a12"], cc: ["#ff5a6a", "#7a1030"], hd: ["#3ddcc4", "#0e5a5a"], ct: ["#ff8ad0", "#8a1a6a"], od: ["#8ab4ff", "#2a3a9a"], sp: ["#b4e04a", "#4a6a10"], cs: ["#ffb02a", "#9a2a6a"], mt: ["#5ac8ff", "#1a4a8a"], aim: ["#ff4f9a", "#7a0f4a"] },
    app = D.getElementById("app");
  let me = null,
    ate = 0,
    jogo = "";
  const mg0 = mg;
  mg = function (g) {
    jogo = g;
    return mg0.apply(this, arguments);
  };
  const pose = (fr) => {
    const c = me && me.firstChild;
    if (!c || !S || !Q[S.me]) return;
    const g = c.getContext("2d");
    g.clearRect(0, 0, 32, 64);
    g.drawImage(sprC(Q[S.me], 0, fr, null), 0, 0);
  };
  const monta = () => {
    const mgb = app.querySelector(":scope > #mg");
    if (!mgb) {
      if (app.dataset.arc) delete app.dataset.arc;
      me = null;
      return;
    }
    if (app.querySelector(".arc-mq")) return;
    const k = GN[jogo] ? jogo : "tm",
      [a, b] = COR[k] || COR.tm,
      el = (cls, html) => Object.assign(D.createElement("div"), { className: cls, innerHTML: html });
    app.dataset.arc = k;
    app.style.setProperty("--ac", a);
    app.style.setProperty("--ad", b);
    const [ic, ...nm] = GN[k].split(" ");
    app.prepend(el("arc-mq", `<i>${ic}</i><span>${nm.join(" ")}</span><i>${ic}</i>`));
    me = el("arc-me", "<canvas width=32 height=64></canvas>");
    mgb.before(me);
    // 10.0: a ordem do jogo fica na mesa do gabinete durante a partida inteira
    const sp = typeof MG4A != "undefined" && MG4A[k];
    app.append(el("arc-dk", `🕹️<span>${sp ? sp.obj : "FLIPERAMA DA WERK ROOM"}</span><b></b><b></b><b></b>`));
    me.hidden = !(S && S.qs && Q[S.me]);
    pose(20);
  };
  // respiração em dois quadros; também redesenha se o sprite ainda não estava pronto
  let q11 = 0;
  setInterval(() => {
    if (!me || !me.isConnected || G.paused) return;
    if (Date.now() > ate) pose((q11 ^= 1) ? 20 : 0);
  }, 450);
  app && new MutationObserver(monta).observe(app, { childList: true });
  // a boneca reage aos acertos e erros do jogo
  const sfx0 = sfx;
  sfx = function (k) {
    if (me && me.isConnected && (k == "hit" || k == "miss")) {
      pose(k == "hit" ? 33 : 31);
      ate = Date.now() + 800;
      me.classList.remove("ok", "no");
      void me.offsetWidth;
      me.classList.add(k == "hit" ? "ok" : "no");
    }
    return sfx0.apply(this, arguments);
  };

  // ---------- degradês em faixas: todo brilho desenhado em canvas vira degraus de cor, como num console ----------
  const CP = CanvasRenderingContext2D.prototype,
    tela = D.createElement("canvas").getContext("2d", { willReadFrequently: true }),
    corC = new Map(),
    cor = (c) => {
      let v = corC.get(c);
      if (v) return v;
      tela.fillStyle = "#000";
      tela.fillStyle = c;
      const s = tela.fillStyle;
      v = s[0] == "#" ? [1, 3, 5].map((i) => parseInt(s.substr(i, 2), 16)).concat(1) : s.match(/[\d.]+/g).map(Number);
      if (corC.size > 900) corC.clear();
      corC.set(c, v);
      return v;
    };
  [["createRadialGradient", 7], ["createLinearGradient", 8]].forEach(([fn, n]) => {
    const f0 = CP[fn];
    CP[fn] = function () {
      const gr = f0.apply(this, arguments),
        add = gr.addColorStop.bind(gr);
      let ant = null;
      gr.addColorStop = (o, c) => {
        // só com paradas em ordem e cores que mudam de verdade; corte seco continua seco
        if (ant && o - ant[0] > 0.02) {
          const a = cor(ant[1]),
            b = cor(c),
            m = Math.max(2, Math.ceil(n * (o - ant[0])));
          for (let k = 0; k < m; k++) {
            const u = k / (m - 1),
              al = a[3] + (b[3] - a[3]) * u,
              // parada transparente não deve puxar a cor para o preto
              q = [0, 1, 2].map((i) => Math.round(a[3] < 0.01 ? b[i] : b[3] < 0.01 ? a[i] : a[i] + (b[i] - a[i]) * u)),
              s = `rgba(${q},${al.toFixed(3)})`,
              w = o - ant[0];
            add(ant[0] + (w * k) / m, s);
            add(ant[0] + (w * (k + 1)) / m, s);
          }
        } else add(o, c);
        ant = [o, c];
      };
      return gr;
    };
  });

  // ---------- cenas: todo fundo é pintado na grade de pixels, inclusive luz, raios e poças de brilho ----------
  const cine0 = cinePlay;
  cinePlay = function (l) {
    (l || []).forEach((s) => {
      if (!s || !s.bg || s._px) return;
      const b0 = s.bg,
        tit = /cStamp\(/.test(String(s.ui || ""));
      s._px = 1;
      s.bg = function (X, t, L, sh) {
        PXB8.grade(X, L, (g) => {
          g.imageSmoothingEnabled = false;
          // plano com título grande no alto: a Werk Room recolhe o letreiro e o mural
          PXB8.placa = tit;
          try {
            b0.call(this, g, t, L, sh);
          } finally {
            PXB8.placa = false;
          }
        });
      };
    });
    return cine0.apply(this, arguments);
  };
})();
