// =====================================================================
// 🏛️ HALL DA FAMA 43 · voltar sem perder o lugar, comparar campeãs, trajetória completa
// =====================================================================
// 1 · VOLTAR: abrir a trajetória de uma queen e voltar redesenhava o Hall do zero (topo da página, fitas
//     fechadas). Agora o Hall guarda onde você estava (rolagem, fitas e recordes abertos) e volta para lá.
// 2 · COMPARAR CAMPEÃS (hofCmp): até 3 vencedoras lado a lado: colocação, vitórias, destaques, riscos,
//     dublagens, provas vencidas, rivais, alianças, quem saiu pelas mãos dela, outras temporadas
//     (All Stars incluído) e a evolução semana a semana num gráfico.
// 3 · TRAJETÓRIA: cada temporada da queen mostra também os acontecimentos guardados (re38: provas,
//     rivais, alianças, quem a eliminou). O acréscimo antigo (reencontro38) procurava um layout que não existe mais.
// Os dados vêm do Hall (hofl/hofQ) e de q.re38, gravado no fim de cada temporada.

const H43 = { st: null, sel: null };
const h43E = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const h43W = (q) => /Venc/.test((q && q.pl) || "");
const h43K = (q) => (q ? q.n + "|" + (q.ss || 0) + "|" + (q.as ? 1 : 0) : "");
const h43SC = { WIN: 3, TOP2: 2.5, "3º": 2, "4º": 1.5, HIGH: 2, TOP: 2, SAFE: 1, LOW: 0, BOTTOM: -1, ELIM: -1, DES: -1, EXP: -1 };
const h43COR = ["#ffd24a", "#5fd8ff", "#ff6fb5"];

// ---------- 1 · guardar e devolver o lugar no Hall ----------
function h43Guarda() {
  const root = A && A.querySelector(".cx-hof");
  if (!root || root.classList.contains("h24") || root.classList.contains("h43")) return;
  const op = [...A.querySelectorAll("details")].map((d, n) => (d.open ? n : -1)).filter((n) => n >= 0);
  H43.st = { top: A.scrollTop, op };
}
function hofVolta() {
  const st = H43.st;
  hofV();
  if (!st) return;
  try {
    const ds = [...A.querySelectorAll("details")];
    st.op.forEach((n) => ds[n] && (ds[n].open = true));
    const vai = () => (A.scrollTop = st.top);
    vai();
    // as artes do Hall entram aos poucos e mudam a altura: reaplica a rolagem algumas vezes
    [60, 200, 500].forEach((ms) => setTimeout(() => A.querySelector(".cx-hof:not(.h24):not(.h43)") && vai(), ms));
  } catch (e) {}
}
{
  const qh0 = qHistV;
  qHistV = window.qHistV = function (k, back) {
    try {
      h43Guarda();
    } catch (e) {}
    const r = qh0.apply(this, arguments);
    try {
      const root = A.querySelector(".cx-hof.h24");
      if (root) {
        root.dataset.back = back == "allst" ? "allst()" : back == "cmp" ? "hofCmp()" : "hofVolta()";
        h43Traj(k);
        if (typeof CX == "object" && CX.sync) CX.sync();
      }
    } catch (e) {
      console.error("[hall43] trajetória", e);
    }
    return r;
  };
}

// ---------- 3 · a trajetória com os acontecimentos ----------
function h43Fatos(x) {
  const d = x.re38 || {},
    ev = d.ev || [],
    nm = (e) => (e.o ? h43E(e.o.n) : ""),
    uniq = (L) => [...new Set(L.filter(Boolean))],
    hr = x.hr || [];
  return {
    provas: (d.wt || []).map(h43E),
    dub: hr.filter((p) => p == "BOTTOM").length,
    riv: uniq(ev.filter((e) => e.k == "riv" || e.k == "rivlip").map(nm)),
    ali: uniq(ev.filter((e) => e.k == "ally").map(nm)),
    rom: uniq(ev.filter((e) => e.k == "rom").map(nm)),
    tirou: uniq(ev.filter((e) => (e.k == "as" || e.k == "elim") && e.eu == "b" && !e.cut).map(nm)),
    saiu: (() => {
      const e = ev.find((z) => (z.k == "elim" || z.k == "as") && z.eu == "a" && z.o && !z.cut);
      return e ? (e.k == "as" ? `💄 saiu pelo batom de ${nm(e)}` : `💋 saiu no lip sync contra ${nm(e)}`) : "";
    })(),
  };
}
function h43Traj(k) {
  const g = hofQ()[k];
  if (!g) return;
  const cs = [...A.querySelectorAll(".h24-c")],
    E = g.e.slice().reverse();
  E.forEach((x, n) => {
    const c = cs[n] && cs[n].querySelector(".h24-ci");
    if (!c || c.querySelector(".h43-tf")) return;
    const f = h43Fatos(x),
      L = [];
    if (f.provas.length) L.push(`🏆 Venceu ${f.provas.map((t) => "“" + t + "”").join(", ")}`);
    if (f.dub) L.push(`💋 ${x.as ? "Ficou nas mãos das vencedoras" : "Dublou pela vida"} ${f.dub}×`);
    if (f.tirou.length) L.push(`${x.as ? "💄 Tirou pelo batom" : "🥊 Mandou para casa"}: ${f.tirou.join(", ")}`);
    if (f.riv.length) L.push(`⚔️ Rival: ${f.riv.join(", ")}`);
    if (f.ali.length) L.push(`🤝 Aliada: ${f.ali.join(", ")}`);
    if (f.saiu) L.push(f.saiu);
    if (L.length) c.insertAdjacentHTML("beforeend", `<ul class=h43-tf>${L.map((t) => `<li>${t}</li>`).join("")}</ul>`);
  });
  const as = A.querySelector(".h24-a");
  if (as && !as.querySelector(".h43-cb") && g.e.some(h43W)) as.insertAdjacentHTML("beforeend", `<button type=button class="btn sm h43-cb" onclick="hofCmp('${h43E(h43K(g.e.find(h43W))).replace(/&#39;/g, "\\'")}')">⚖️ Comparar com outras campeãs</button>`);
}

// ---------- 2 · comparar campeãs ----------
function h43Campeas() {
  return hofl()
    .filter(h43W)
    .sort((a, b) => (b.ss || 0) - (a.ss || 0));
}
function hofCmp(add) {
  h43Guarda();
  const W = h43Campeas();
  if (!W.length) return hofV();
  let sel = (H43.sel || []).filter((k) => W.some((q) => h43K(q) == k));
  if (add && W.some((q) => h43K(q) == add) && !sel.includes(add)) sel = [add].concat(sel).slice(0, 3);
  if (sel.length < 2) W.forEach((q) => sel.length < 2 && !sel.includes(h43K(q)) && sel.push(h43K(q)));
  H43.sel = sel;
  const G = hofQ(),
    gk = (q) => Object.keys(G).find((k) => G[k].e.some((x) => x.n == q.n && x.ss == q.ss && !!x.as == !!q.as)),
    Q3 = sel.map((k) => W.find((q) => h43K(q) == k)).filter(Boolean),
    tema = (q) => {
      try {
        return SHW_ID[VT.themeOf ? VT.themeOf(q) : q.th || 0];
      } catch (e) {
        return null;
      }
    },
    th = (q) => {
      const t = tema(q);
      return t ? t.n : "";
    };
  const F = Q3.map((q) => {
    const hr = q.hr || [],
      g = G[gk(q)],
      f = h43Fatos(q),
      sc = hr.map((p) => (h43SC[p] != null ? h43SC[p] : null)).filter((v) => v != null);
    return {
      q,
      g,
      f,
      vit: q.wins || hr.filter((p) => p == "WIN").length,
      top: hr.filter((p) => p == "HIGH" || p == "TOP2" || p == "TOP").length,
      risco: hr.filter((p) => p == "LOW" || p == "BOTTOM").length,
      dub: f.dub,
      eps: hr.filter(Boolean).length,
      med: sc.length ? sc.reduce((a, b) => a + b, 0) / sc.length : 0,
      outras: g ? g.e.filter((x) => !(x.ss == q.ss && !!x.as == !!q.as)) : [],
      sc,
    };
  });
  const n = F.length,
    best = (k, menor) => {
      const v = F.map((x) => x[k]),
        m = menor ? Math.min(...v) : Math.max(...v);
      return (x) => n > 1 && x[k] === m && v.filter((z) => z === m).length < n;
    },
    barra = (k, max, menor, fmt) => {
      const b = best(k, menor);
      return F.map((x) => `<div class="h43-v${b(x) ? " top" : ""}"><span class=h43-bar><i style="width:${Math.max(4, Math.min(100, (x[k] / (max || 1)) * 100))}%;background:${h43COR[F.indexOf(x)]}"></i></span><b>${fmt ? fmt(x[k]) : x[k]}</b>${b(x) ? "<em>👑</em>" : ""}</div>`).join("");
    },
    lista = (f) => F.map((x) => `<div class=h43-v><small>${f(x) || "—"}</small></div>`).join(""),
    mx = (k) => Math.max(1, ...F.map((x) => x[k])),
    linha = (ic, t, cel, dica) => `<div class=h43-l><span class=h43-h>${ic} ${t}${dica ? `<small>${dica}</small>` : ""}</span>${cel}</div>`;
  const pick = W.map((q) => {
    const k = h43K(q),
      on = sel.includes(k);
    return `<button type=button class="h43-pk${on ? " on" : ""}" ${!on && sel.length >= 3 ? "disabled" : ""} onclick="h43Sel('${h43E(k).replace(/&#39;/g, "\\'")}')" style="${on ? `--pc:${h43COR[sel.indexOf(k)]}` : ""}">${av({ ...hofLook(q), id: 980 + W.indexOf(q) }, 30)}<span><b>${h43E(q.n.split(" ")[0])}</b><small>${h43E(snLbl(q))}${q.as ? " · ⭐" : ""}</small></span></button>`;
  }).join("");
  const cab = F.map((x, i) => `<div class="h43-c" style="--pc:${h43COR[i]}"><button type=button class=h43-po onclick="qHistV('${h43E(gk(x.q) || "").replace(/&#39;/g, "\\'")}','cmp')" aria-label="ver a trajetória de ${h43E(x.q.n)}">${av({ ...hofLook(x.q), id: 970 + i }, 72, 1)}</button><b>${h43E(x.q.n)}</b><small>${h43E(snLbl(x.q))}${x.q.as ? " · ⭐ All Stars" : ""}</small><small class=h43-th>${h43E(th(x.q))}</small></div>`).join("");
  A.innerHTML = `<div class="cx cx-hof h43" data-k=hof data-l=ouro data-t="Comparar campeãs" data-o="COMPARAÇÃO" data-th=1 data-back="hofVolta()">
<p class=h43-in>Escolha até 3 campeãs. Toque no retrato para ver a trajetória completa.</p>
<div class=h43-pks>${pick}</div>
<div class=h43-g style="--n:${n}">
<div class=h43-l><span></span>${cab}</div>
${linha("⭐", "Vitórias em desafios", barra("vit", mx("vit")))}
${linha("✨", "Destaques", barra("top", mx("top")), "alta, top 2")}
${linha("⚠️", "Riscos", barra("risco", mx("risco"), true), "baixa, bottom (menos é melhor)")}
${linha("💋", "Dublagens", barra("dub", mx("dub"), true), "lip syncs pela vida · no All Stars, ficar nas mãos das vencedoras")}
${linha("📊", "Média por episódio", barra("med", 3, false, (v) => v.toFixed(1)), "vitória 3 · alta 2 · salva 1 · risco 0 ou menos")}
${linha("🏆", "Provas vencidas", lista((x) => x.f.provas.join(", ")))}
${linha("⚔️", "Rivais", lista((x) => x.f.riv.join(", ")))}
${linha("🤝", "Alianças", lista((x) => x.f.ali.join(", ")))}
${linha("🚪", "Quem saiu pelas mãos dela", lista((x) => x.f.tirou.join(", ")), "batom ou lip sync")}
${linha("🎬", "Outras temporadas", lista((x) => x.outras.map((e) => `${h43E(snLbl(e))}${e.as ? " ⭐" : ""}: ${h43W(e) ? "👑 campeã" : h43E(posShort(e))}`).join("<br>")))}
</div>
<section class=h43-ev><h3>Evolução semana a semana</h3>${h43Graf(F)}<p class=h43-lg>${F.map((x, i) => `<span style="--pc:${h43COR[i]}">${h43E(x.q.n.split(" ")[0])}</span>`).join("")} · pontos somados a cada episódio (vitória +3, top 2 +2,5, alta +2, salva +1, baixa 0, bottom −1)</p></section>
</div>`;
  if (typeof CX == "object" && CX.sync) CX.sync();
  try {
    A.scrollTop = 0;
  } catch (e) {}
}
function h43Sel(k) {
  const s = H43.sel || [];
  H43.sel = s.includes(k) ? s.filter((x) => x !== k) : s.concat([k]).slice(0, 3);
  if (H43.sel.length < 1) H43.sel = [k];
  const y = A.scrollTop;
  hofCmp();
  A.scrollTop = y;
}
function h43Graf(F) {
  const W = 640,
    H = 170,
    p = 26,
    L = F.map((x) => {
      let s = 0;
      return x.sc.map((v) => (s += v));
    }),
    ne = Math.max(2, ...L.map((l) => l.length)),
    all = L.flat().concat([0]),
    mn = Math.min(...all),
    mxv = Math.max(...all, 1),
    X = (i) => p + (i * (W - p * 2)) / (ne - 1),
    Y = (v) => H - p - ((v - mn) / (mxv - mn || 1)) * (H - p * 2);
  const grid = Array.from({ length: ne }, (_, i) => `<line x1=${X(i)} y1=${p} x2=${X(i)} y2=${H - p} class=h43-gl /><text x=${X(i)} y=${H - 8} class=h43-gt>${i + 1}</text>`).join("");
  const zero = `<line x1=${p} x2=${W - p} y1=${Y(0)} y2=${Y(0)} class=h43-g0 />`;
  const lines = L.map((l, k) => (l.length ? `<polyline fill=none stroke="${h43COR[k]}" stroke-width=3 points="${l.map((v, i) => `${X(i)},${Y(v)}`).join(" ")}" />${l.map((v, i) => `<circle cx=${X(i)} cy=${Y(v)} r=3.5 fill="${h43COR[k]}"><title>episódio ${i + 1}: ${v.toFixed(1)}</title></circle>`).join("")}` : "")).join("");
  return `<svg class=h43-svg viewBox="0 0 ${W} ${H}" role=img aria-label="evolução das campeãs por episódio">${grid}${zero}${lines}</svg>`;
}

// ---------- o botão no Hall ----------
{
  const hv0 = hofV;
  hofV = window.hofV = function () {
    const r = hv0.apply(this, arguments);
    try {
      const n = h43Campeas().length,
        alvo = A.querySelector(".cx-wall") || A.querySelector(".cx-star");
      if (n >= 2 && alvo && !A.querySelector(".h43-hb")) alvo.insertAdjacentHTML("afterend", `<div class=h43-hb><button type=button class="btn" onclick="hofCmp()">⚖️ Comparar campeãs</button><small>${n} campeãs no Hall: vitórias, riscos, dublagens, rivais e a evolução de cada uma, lado a lado.</small></div>`);
    } catch (e) {
      console.error("[hall43] botão", e);
    }
    return r;
  };
}
