// 22.0 · LEVEZA: o que não muda é desenhado uma vez e reaproveitado
// =====================================================================
// Nada aqui altera a imagem. Os custos medidos eram refazer a mesma conta a cada quadro:
//   lvPinta   brilhos, poças de luz e letreiros de néon: guardados já no tamanho da tela
//   lvFiltro  boneco com filtro (queens ao fundo, no escuro): guardado já filtrado
//   aquecer   os quadros de caminhada das queens da cena são gerados nas folgas do navegador,
//             e não na hora em que elas começam a andar (era o que dava os engasgos)
// O limite de ~60 quadros por segundo e a medida da tela em cache moram em engine/world.js.
// Carrega logo depois do motor: a tela de título já desenha enquanto o resto dos arquivos chega.
// Sem canvas de verdade (simulações) tudo cai no desenho direto.
// =====================================================================
const LV29 = { m: new Map(), visto: new Set(), f: new WeakMap(), fila: [], tk: 0, lim: 0, tudo: typeof HTMLElement == "undefined" };
// pinta(g) desenha em coordenadas da cena, dentro do retângulo x, y, w, h. Devolve 0 se não der para guardar.
function lvPinta(X, k, x, y, w, h, pinta) {
  const T = X.getTransform && X.getTransform();
  if (!T || typeof T.a != "number" || !(T.a > 0) || !(T.d > 0) || T.b || T.c) return 0;
  const pw = Math.ceil(w * T.a),
    ph = Math.ceil(h * T.d);
  if (!(pw > 0 && ph > 0) || pw > 1000 || ph > 1000) return 0;
  k += "|" + T.a + "|" + T.d;
  let c = LV29.m.get(k);
  if (!c) {
    // só guarda o que se repete: brilho que muda de tamanho o tempo todo segue desenhado direto
    if (!LV29.visto.has(k)) {
      if (LV29.visto.size > 3000) LV29.visto.clear();
      LV29.visto.add(k);
      return 0;
    }
    c = document.createElement("canvas");
    c.width = pw;
    c.height = ph;
    const g = c.getContext("2d");
    g.setTransform(T.a, 0, 0, T.d, -x * T.a, -y * T.d);
    pinta(g);
    LV29.m.set(k, c);
    if (LV29.m.size > 500) LV29.m.delete(LV29.m.keys().next().value);
  }
  // cai exatamente em cima dos pixels da tela, sem trocar a transformação
  X.drawImage(c, (Math.round(x * T.a + T.e) - T.e) / T.a, (Math.round(y * T.d + T.f) - T.f) / T.d, pw / T.a, ph / T.d);
  return 1;
}
// 23.0 · boneco para a cena, com tempo contado: cada quadro da tela gasta no máximo ~9 ms criando bonecos novos.
// Quem não couber mantém a pose anterior por mais um quadro (ou entra um instante depois): a tela nunca congela.
function lvSpr(e, fr) {
  const t = WD ? WD.t : 0;
  if (LV29.qt !== t) (LV29.qt = t), (LV29.fim = performance.now() + 9);
  LV29.lim = LV29.tudo ? 0 : LV29.fim;
  let c;
  try {
    c = sprC(e.q, e.dir, fr, e.o2);
  } finally {
    LV29.lim = 0;
  }
  if (c) return (e._sp = c);
  return e._sp || null;
}
function lvFiltro(cv, f) {
  if (!f || f == "none") return cv;
  let m = LV29.f.get(cv);
  if (!m) LV29.f.set(cv, (m = {}));
  if (m[f]) return m[f];
  const c = document.createElement("canvas");
  c.width = cv.width;
  c.height = cv.height;
  const g = c.getContext("2d");
  g.filter = f;
  g.drawImage(cv, 0, 0);
  return (m[f] = c);
}
if (typeof HTMLElement != "undefined" && typeof requestIdleCallback == "function") {
  const passo = (tk) => (d) => {
    if (tk != LV29.tk) return;
    // computador sem folga nenhuma: um por vez, de tempos em tempos
    for (let n = d.didTimeout ? 1 : 0; LV29.fila.length && (n-- > 0 || d.timeRemaining() > 7); ) {
      const [e, dir, fr] = LV29.fila.shift();
      try {
        fr == "cara" ? px(e.q, 0) : sprC(e.q, dir, fr, e.o2);
      } catch (er) {}
    }
    if (LV29.fila.length) requestIdleCallback(passo(tk), { timeout: 300 });
  };
  const w0 = world;
  world = window.world = function (cfg) {
    const W = w0.apply(this, arguments);
    const tk = ++LV29.tk;
    LV29.fila = [];
    // a lista é montada na folga, já com todo mundo em cena e com a página inteira carregada
    const monta = () => {
      if (tk != LV29.tk) return;
      try {
        const L = W.ents.filter((e) => e.q && e.q.o);
        if (Object.keys(SPC).length > 4000) for (const k in SPC) delete SPC[k];
        [20, 21, 22, 23, 3].forEach((f) => L.forEach((e) => LV29.fila.push([e, 0, f])));
        if (W.ctrl) L.forEach((e) => LV29.fila.push([e, 0, "cara"]));
        if (W.ctrl) [1, 2, 3, 0].forEach((dir) => L.forEach((e) => [10, 11, 12, 13, 14, 15, 16, 17].forEach((f) => LV29.fila.push([e, dir, f]))));
        requestIdleCallback(passo(tk), { timeout: 300 });
      } catch (e) {}
    };
    if (document.readyState == "complete") requestIdleCallback(monta);
    else window.addEventListener("load", () => requestIdleCallback(monta), { once: true });
    return W;
  };
  // 23.0: elenco sorteado? já vai preparando as bonecas e os rostos enquanto a jogadora escolhe a sua.
  // Sem isso, começar a temporada desenhava todo mundo de uma vez e a tela parava.
  const pk = pick;
  pick = window.pick = function () {
    const r = pk.apply(this, arguments);
    const tk = ++LV29.tk,
      L = Q.map((q) => ({ q }));
    LV29.fila = [];
    [[0, 0], [0, "cara"], [3, 0], [1, 0], [0, 20], [0, 22]].forEach(([d, f]) => L.forEach((e) => LV29.fila.push([e, d, f])));
    requestIdleCallback(passo(tk), { timeout: 300 });
    return r;
  };
}
