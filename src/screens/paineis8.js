// 4.8 · painéis orgânicos (ver DEVELOPMENT_LOG.md)
// =====================================================================
// AMIZADES, DESEMPENHO, ACORDOS E O MENU DA QUEEN, redesenhados.
// Só muda o desenho: os números e as ações (menu, goTo, dl…) são os mesmos de ui.js/core.js.
// Motivo visual: cordões de luzinhas e corações em pixel, sobre formas redondas.
// =====================================================================
(() => {
  const nm = (i) => Q[i].n.split(" ")[0],
    pct = (v) => Math.max(0, Math.min(100, v || 0)),
    HEART = [".XX.XX.", "XXXXXXX", "XXXXXXX", ".XXXXX.", "..XXX..", "...X..."];

  // fileira de corações em pixel; o último acende só até onde a relação chegou
  function hearts(v, n, col, label) {
    let lit = "",
      dark = "",
      hi = "";
    for (let k = 0; k < n; k++)
      HEART.forEach((row, y) => {
        for (let x = 0; x < 7; x++) {
          if (row[x] != "X") continue;
          const on = (k + (x + 0.5) / 7) / n <= v / 100,
            d = `M${k * 8 + x} ${y}h1v1h-1z`;
          if (on) lit += d;
          else dark += d;
          if (on && y == 1 && x == 1) hi += d;
        }
      });
    return `<svg class=p8-h viewBox="0 0 ${n * 8 - 1} 6" shape-rendering=crispEdges role=img aria-label="${label}: ${Math.round(v)}%"><path d="${dark}" fill="#ffffff1f"/><path d="${lit}" fill="${col}"/><path d="${hi}" fill="#ffffffb0"/></svg>`;
  }
  const meters = (i) => {
    const r = Math.round(S.rel[i]),
      ro = Math.round(S.rom[i] || 0);
    return `<div class=p8-m><span>Amizade</span>${hearts(r / 10, 10, rcol(r), "Amizade")}<b>${r}</b></div>${ro ? `<div class=p8-m><span>Paquera</span>${hearts(ro, 10, "#ff4fa8", "Paquera")}<b>${ro}</b></div>` : ""}`;
  };
  // anel de 20 luzinhas
  function ring(ic, l, v, hint) {
    const c = v > 60 ? "#3ddc97" : v > 30 ? "#ffd24a" : "#ff2d55";
    let o = "";
    for (let k = 0; k < 20; k++) {
      const a = (k / 20) * Math.PI * 2 - Math.PI / 2,
        on = k < Math.round(pct(v) / 5);
      o += `<rect x="${Math.round(42 + Math.cos(a) * 36) - 3}" y="${Math.round(42 + Math.sin(a) * 36) - 3}" width=6 height=6 fill="${on ? c : "#ffffff1c"}"/>`;
    }
    return `<div class=p8-r title="${hint}"><div><svg viewBox="0 0 84 84" shape-rendering=crispEdges aria-hidden=true>${o}</svg><span>${ic}</span><b>${Math.round(v)}</b></div><small>${l}</small></div>`;
  }

  // ---------- 👥 Amizades: você no centro, cada queen presa a um cordão de luz ----------
  // quanto melhor a relação, mais perto ela fica e mais luzes o cordão acende
  function wheel(ids) {
    const sm = typeof innerWidth == "number" && innerWidth <= 700,
      W = sm ? 360 : 600,
      H = sm ? 430 : 470,
      rx = W / 2 - (sm ? 38 : 58),
      ry = H / 2 - (sm ? 42 : 46),
      cy = H / 2 - 8,
      pos = {};
    ids.forEach((x, k) => {
      const a = (k / ids.length) * Math.PI * 2 - Math.PI / 2,
        f = 1 - 0.3 * (pct(S.rel[x] / 10) / 100);
      pos[x] = [W / 2 + Math.cos(a) * rx * f, cy + Math.sin(a) * ry * f];
    });
    const cord = (a, b, bend, lit, col, st) => {
      const dx = b[0] - a[0],
        dy = b[1] - a[1],
        d = Math.hypot(dx, dy) || 1,
        mx = (a[0] + b[0]) / 2 - (dy / d) * bend,
        my = (a[1] + b[1]) / 2 + (dx / d) * bend,
        n = Math.max(3, Math.round(d / st));
      let o = "";
      for (let k = 1; k < n; k++) {
        const t = k / n,
          x = (1 - t) * (1 - t) * a[0] + 2 * t * (1 - t) * mx + t * t * b[0],
          y = (1 - t) * (1 - t) * a[1] + 2 * t * (1 - t) * my + t * t * b[1],
          on = t <= lit;
        o += `<rect x=${Math.round(x / 2) * 2 - 2} y=${Math.round(y / 2) * 2 - 2} width=4 height=4 fill="${on ? col : "#ffffff22"}"/>`;
      }
      return o;
    };
    let g = "";
    ids.forEach((x, k) => {
      const ro = (S.rom[x] || 0) >= 70;
      g += `<g class="${x == RSEL ? "on" : ""}">${cord([W / 2, cy], pos[x], k % 2 ? 16 : -16, 0.25 + 0.75 * (S.rel[x] / 1000), ro ? "#ff4fa8" : rcol(S.rel[x]), 10)}</g>`;
    });
    // laços da queen escolhida com as outras
    const tie = (L, c) =>
      (L || []).forEach((p) => {
        if (p.includes(RSEL) && pos[p[0]] && pos[p[1]]) g += `<g class=tie>${cord(pos[p[0]], pos[p[1]], 22, 1, c, 14)}</g>`;
      });
    tie(S.pa, "#8fd8ff");
    tie(S.pr, "#ff5a3c");
    const at = ([x, y]) => `left:${((x / W) * 100).toFixed(2)}%;top:${((y / H) * 100).toFixed(2)}%`;
    return `<div class=p8-w style="aspect-ratio:${W}/${H}"><svg viewBox="0 0 ${W} ${H}" shape-rendering=crispEdges aria-hidden=true>${g}</svg><div class=p8-me style="${at([W / 2, cy])}">${av(Q[S.me], 64)}<b>Você</b></div>${ids
      .map((x) => `<button type=button class="p8-q${x == RSEL ? " on" : ""}" aria-pressed=${x == RSEL} aria-label="${Q[x].n}, ${rl(x)}, amizade ${Math.round(S.rel[x])} de 1000" style="${at(pos[x])};--c:${(S.rom[x] || 0) >= 70 ? "#ff4fa8" : rcol(S.rel[x])}" onclick="RSEL=${x};sideR()">${av(Q[x], 56)}<i>${rl(x).split(" ")[0]}</i><b>${nm(x)}</b></button>`)
      .join("")}</div><p class=p8-lg><span style=--c:#ff2d55>de mal</span><span style=--c:#ff9f43>distante</span><span style=--c:#ffd24a>neutra</span><span style=--c:#3ddc97>amiga</span><span style=--c:#2fd4c4>parceira</span><span style=--c:#ff4fa8>casal</span></p>`;
  }
  function ties(i) {
    const t = [],
      ro = S.rom[i] || 0;
    if (S.riv === i) t.push("⚔️ sua rival declarada");
    if (S.ally[i]) t.push("🤝 sua aliada");
    if (ro >= 70) t.push("💘 vocês são um casal");
    if (S.dr && S.dr.includes(i)) t.push("💢 no barraco");
    if (S.hd && S.hd.includes(i)) t.push("💞 dupla coração");
    if (S.pp && S.pp[0] == i) t.push("❗ tem um pedido");
    const ot = (L, s) =>
      (L || []).forEach((p) => {
        if (!p.includes(i)) return;
        const o = p[0] == i ? p[1] : p[0];
        if (S.qs.includes(o) && o != S.me) t.push(s + nm(o));
      });
    ot(S.pr, "🔥 rival de ");
    ot(S.pa, "🫶 amiga de ");
    return t;
  }
  PSUB.ami = "quanto mais perto de você, mais forte é o laço";
  PANE.ami = function () {
    const ids = S.qs.filter((i) => i != S.me),
      out = [...new Set(S.elo)].filter((i) => !S.qs.includes(i) && i != S.me);
    if (!ids.length) return "<p class=sm>Ninguém na disputa.</p>";
    if (RSEL == null || !ids.includes(RSEL)) RSEL = ids.slice().sort((a, b) => S.rel[b] - S.rel[a])[0];
    const i = RSEL,
      r = Math.round(S.rel[i]),
      id = idOf(i),
      b = bio(i),
      kl = (S.know || {})[i] || 0,
      inW = WD && WD.cfg.kind == "werk" && !S.spec && GMODE == "dock",
      T = ties(i),
      F = [
        ["📍", "Origem", `${b.cid}, ${b.id} anos. ${b.man[0].toUpperCase() + b.man.slice(1)}.`],
        ["🎭", "Como começou", b.hist],
        ["✨", "Sonho", b.son],
        ["😨", "Medo", b.med],
        ["🔒", "Segredo", b.seg],
      ],
      open = F.filter((_, n) => n < kl),
      lock = F.filter((_, n) => n >= kl);
    return `<div class=p8-a><div>${wheel(ids)}</div><aside class=p8-d>
<div class=p8-hd>${av(Q[i], 64)}<div><b>${Q[i].n}</b><small>${Q[i].p}</small><span class=p8-st style="--c:${(S.rom[i] || 0) >= 70 ? "#ff4fa8" : rcol(r)}">${rl(i)}</span></div></div>
${meters(i)}
<p class=p8-tip>${r > 600 ? "💖 Torce por você no lip sync." : r < 200 ? "🧨 Pode sabotar você." : "Ainda não escolheu um lado."}</p>
${inW ? `<div class=p8-go><button class="btn sm" onclick="goTo(${i})">📍 Ir até ela</button><button class="btn sm ghost" onclick="sideClose();menu(${i})">💬 Interagir</button></div>` : "<p class=p8-tip>Interações só na Werk Room.</p>"}
${T.length ? `<div class=p8-t>${T.map((x) => `<span>${x}</span>`).join("")}</div>` : ""}
<h4>Quem ela é</h4>
<div class=p8-id>${av({ o: civO(Q[i]) }, 56)}<p>Fora do drag: <b>${id.nome}</b>, ${id.ident} (${id.pron}). Jeito ${b.temp}.</p></div>
${open.map(([ic, t, v]) => `<p class=p8-k><i>${ic}</i><span><b>${t}</b>${v}</span></p>`).join("")}
${lock.length ? `<p class=p8-lk>🔒 Falta descobrir: ${lock.map((x) => x[1].toLowerCase()).join(", ")}. Converse mais com ela.</p>` : ""}
<h4>Na temporada</h4><div class=trk>${pills(i)}</div><p class=p8-tip>${S.pts[i]} pontos · ${S.stars[i]} ⭐</p>
</aside></div>${out.length ? `<h3>Apagaram a luz</h3><div class=p8-out>${out.map((x) => `<span>${av(Q[x], 40)}${nm(x)}</span>`).join("")}</div>` : ""}`;
  };

  // ---------- 📊 Desempenho ----------
  const SKI = { hum: "😂", cos: "🧵", dan: "💃", atu: "🎭", pas: "👠", lip: "🎤" };
  PSUB.des = "como você está e no que você brilha";
  PANE.des = function () {
    const q = Q[S.me],
      id = idOf(S.me),
      h = S.hist[S.me],
      sk = Object.entries(q.s),
      mx = Math.max(...sk.map((x) => x[1])),
      k = arcOf(),
      a = S.arc || {};
    return `<div class=p8-p><section class=p8-c><div class=p8-hd>${av(q, 64)}<div><b>${q.n}</b><small>${q.p}</small><small>${S.pts[S.me]} pontos · ${S.stars[S.me]} ⭐ · ${S.qs.length} na disputa</small></div></div>
<div class=p8-rs>${ring("⚡", "Energia", S.en, "Energia baixa derruba a prova")}${ring("💗", "Moral", S.mo, "Moral vem das alianças")}${ring("⭐", "Fama", S.fame[S.me], "Fama pesa com os jurados")}</div>
<p class=p8-tip>Energia baixa derruba a prova, moral vem das alianças e fama pesa com os jurados.</p>
<div class=p8-id>${av({ o: civO(q) }, 56)}<p>Fora do drag: <b>${id.nome}</b>, ${id.ident} (${id.pron}).</p></div></section>
<section class=p8-c><h4>Habilidades</h4>${sk.map(([s, v]) => `<div class="p8-s${v == mx ? " top" : ""}"><i>${SKI[s] || "✨"}</i><span>${L[s]}</span><u><em style="width:${pct(v)}%"></em></u><b>${v}</b></div>`).join("")}
<h4>Pronta para este episódio</h4><div class=p8-t>${[`🎭 Ensaio +${S.prep}`, `💄 Glam +${S.glam}`, `🛡️ Look ${S.guard ? "protegido" : "sem proteção"}`, `🎤 Lip sync +${S.lsb || 0}`].map((x) => `<span>${x}</span>`).join("")}</div></section>
<section class="p8-c wide"><h4>Como a edição mostra você</h4><p class=p8-tip>${k ? `<b>${ARC[k].ic} ${ARC[k].n}.</b> ${ARC[k].d}` : "Ainda em aberto. O tom que você mais repetir no confessionário vira a sua narrativa."}</p><div class=p8-to>${Object.values(TONES)
      .map((o) => `<span class="${k && k == o.arc ? "on" : ""}"><i>${o.ic}</i><b>${o.n}</b><small>${a[o.arc] || 0}×</small></span>`)
      .join("")}</div></section>
<section class="p8-c wide"><h4>Sua carreira</h4><div class=trk>${h.map((x, n) => (x ? `<span class="pill ${x}">ep ${n + 1}: ${LB[x].replace("t3", "3")}</span>` : "")).join("") || "<span class=p8-tip>Sua história começa no primeiro desfile.</span>"}</div><details><summary>Ranking da temporada</summary>${tbl()}</details></section></div>`;
  };

  // ---------- 📋 Acordos: um cartão por acordo ----------
  PANE.aco = function () {
    const C = [],
      n = (i) => `<b>${Q[i].n}</b>`,
      card = (c, who, ic, t, d, time, bt) => C.push(`<article class=p8-ac style="--c:${c}"><div class=p8-fc>${who.map((i) => av(Q[i], 56)).join("")}<i>${ic}</i></div><div><h4>${t}</h4><p>${d}</p><span class=p8-st style="--c:${c}">${time}</span></div>${bt || ""}</article>`),
      B = (t, f) => `<button class="btn sm ghost" onclick="${f}">${t}</button>`;
    Object.keys(S.ally || {})
      .filter((i) => S.ally[i] && S.qs.includes(+i))
      .forEach((i) => card("#3ddc97", [+i], "🤝", "Aliança", `Você e ${n(i)} se protegem.`, "até o fim da temporada", B("Romper (-150)", `dl('al',${i})`)));
    (S.un || []).forEach((u, k) => card("#ff9f43", [u.i, u.x], "🕸️", "União", `Você e ${n(u.i)} contra ${n(u.x)}.`, "só neste episódio", B("Cancelar", `dl('un',${k})`)));
    if (S.opact) card("#ff4fa8", [S.opact.who, S.opact.target], "💄", "Pacto do batom", `${n(S.opact.who)} elimina ${n(S.opact.target)} se vencer o Lip Sync pelo Legado.`, `${S.opact.ttl} ep. ou até ser usado`, B("Cancelar", "dl('op')"));
    if (S.pact) card("#ffd24a", [S.pact[0], S.pact[1]], "⚠️", "Sua promessa", `Você prometeu a ${n(S.pact[0])} eliminar ${n(S.pact[1])} se vencer o Lip Sync pelo Legado.`, `${S.pactT} ep. ou até ser usada`, B("Desfazer (-100)", "dl('pl')"));
    Object.keys(S.rom)
      .filter((i) => S.rom[i] >= 70 && S.qs.includes(+i))
      .forEach((i) => card("#ff4fa8", [+i], "💘", "Casal", `Você e ${n(i)}. A paquera cai 5 por episódio sem cuidado.`, "enquanto a paquera ficar em 70+"));
    if (S.dr) card("#ff2d55", [S.dr[0], S.dr[1]], "🔥", "Barraco em andamento", `${n(S.dr[0])} × ${n(S.dr[1])}`, "escolha um lado na Werk Room");
    if (S.pp) card("#c9a0e8", [S.pp[0]], "💌", "Pedido pendente", `${n(S.pp[0])} espera a sua resposta.`, "responda na Werk Room");
    return C.length ? `<div class=p8-as>${C.join("")}</div>` : `<div class=p8-no>${hearts(0, 3, "#ff4fa8", "Acordos")}<h4>Ninguém te deve nada. Ainda.</h4><p>Na Werk Room, converse com uma queen e abra 🤝 Estratégia para formar alianças, unir forças ou fechar pactos.</p></div>`;
  };

  // ---------- 📰 Diário: o termômetro do público ganha rosto ----------
  syFavBoard = function () {
    const T = S.qs.slice().sort((a, b) => (S.fame[b] || 0) - (S.fame[a] || 0)).slice(0, 5);
    return `<div class=pan><b>📣 Termômetro do público</b>${T.map((i, k) => {
      const p = syFamePrev(i),
        v = Math.round(S.fame[i] || 0),
        ar = p == null ? "" : v > p + 1 ? "<em class=up>▲</em>" : v < p - 1 ? "<em class=dn>▼</em>" : "";
      return `<div class="p8-s fan${k ? "" : " top"}">${av(Q[i], 40)}<span>${i == S.me ? "Você" : nm1(i)}${S.favQ === i ? " 📣" : ""}</span><u><em style="width:${pct(v)}%"></em></u><b>${v}${ar}</b></div>`;
    }).join("")}<p class=p8-tip>A favorita só muda quando outra queen passa com folga.</p></div>`;
  };

  // ---------- menu da queen: corações no lugar das barras ----------
  const menu8 = menu;
  menu = function (i) {
    const r = menu8.apply(this, arguments);
    try {
      const L3 = $("#m").querySelectorAll(".pie-h .rb");
      if (L3.length) {
        L3[0].insertAdjacentHTML("beforebegin", meters(i));
        L3.forEach((x) => x.remove());
      }
      $("#m").querySelectorAll(".pie-b .btn small").forEach((x) => (x.textContent = x.textContent.replace(/^ · /, "")));
      const c = $("#m").querySelector(".pie-h .chip");
      if (c) {
        c.className = "p8-st";
        c.style.setProperty("--c", c.style.background || "#ffd24a");
        c.style.background = "";
      }
    } catch (e) {}
    return r;
  };
})();
