// 16.0 · VARIEDADE DAS PROVAS: o sorteio da temporada olha o MOTOR de cada prova, não só o nome
// =====================================================================
// Antes: o sorteio (avatar.js · pickEps, com o plano do mg4.js por cima) aceitava até 2 de cada JOGO.
// Só que seis provas usam o mesmo motor de fala/humor (Imitações, Comedy, Veneno, Comercial, Cozinha,
// Marca): uma temporada podia ter quatro delas e parecer a mesma prova com outro nome.
// Agora, depois do sorteio de sempre, uma busca local troca episódios até:
//   • no máximo 2 provas da mesma família de motor (mg4Fam: moda, fala, ator, mov, voz) por temporada;
//   • nenhuma prova repetida das últimas temporadas, se der (memória em localStorage, 3 temporadas);
//   • nunca duas provas da mesma família em episódios seguidos (a ordem é refeita no fim);
//   • os episódios do tema da temporada (S.tema) não saem, e cada "run" de passarela aparece uma vez.
// pv21Ver() mostra no console a temporada atual com as famílias.
// =====================================================================
const PV21 = { K: "dsb_prov21", MAXF: 2, ult: null };
const pv21Fam = (i) => (typeof eq35Cat == "function" && eq35Cat(i)) || (EPOOL[i] ? (typeof mg4Fam == "function" ? mg4Fam(xkOf(EPOOL[i])[0]) : xkOf(EPOOL[i])[0]) : "?");
function pv21Hist() {
  try {
    const h = JSON.parse(localStorage.getItem(PV21.K) || "[]");
    return Array.isArray(h) ? h : [];
  } catch (e) {
    return [];
  }
}
function pv21Grava(L) {
  try {
    const h = pv21Hist();
    h.push(L.map((i) => EPOOL[i] && EPOOL[i].t).filter(Boolean));
    localStorage.setItem(PV21.K, JSON.stringify(h.slice(-3)));
  } catch (e) {}
}
// quanto cada prova é "recente": temporada passada 3, retrasada 2, antes disso 1
function pv21Rec() {
  const h = pv21Hist(),
    r = {};
  h.forEach((s, k) => (s || []).forEach((t) => (r[t] = Math.max(r[t] || 0, 3 - (h.length - 1 - k)))));
  return r;
}
// 17.1: "Drag Família" era a mesma prova do Makeover (transformação): fica fora do sorteio
const PV21OFF = new Set(["Drag Família"]);
function pv21Custo(L, rec) {
  const f = {},
    x = {},
    runs = {};
  let c = 0;
  L.forEach((i) => {
    const e = EPOOL[i],
      fa = pv21Fam(i),
      xk = xkOf(e)[0];
    f[fa] = (f[fa] || 0) + 1;
    x[xk] = (x[xk] || 0) + 1;
    if (e.run) runs[e.run] = (runs[e.run] || 0) + 1;
    c += (rec[e.t] || 0) * 6;
  });
  if (typeof EQ35 == "undefined") for (const k in f) if (f[k] > PV21.MAXF) c += (f[k] - PV21.MAXF) * 60;
  for (const k in x) if (x[k] > 1) c += (x[k] - 1) * 70; // 16.1: o mesmo jogo duas vezes só se não houver saída
  for (const k in runs) if (runs[k] > 1) c += (runs[k] - 1) * 40;
  if (typeof EQ35 == "undefined") c -= Object.keys(f).length * 5; // mais famílias diferentes, melhor
  return c;
}
// reordena para não ter família repetida em episódios seguidos (a primeira prova fica onde está)
function pv21Ordem(L) {
  const melhor = { o: L.slice(), r: 1e9 };
  const rep = (o) => o.reduce((a, i, k) => a + (k && pv21Fam(i) == pv21Fam(o[k - 1]) ? 1 : 0), 0);
  for (let t = 0; t < 60 && melhor.r; t++) {
    const resto = L.slice(1).sort(() => Math.random() - 0.5),
      o = [L[0]];
    while (resto.length) {
      const k = resto.findIndex((i) => pv21Fam(i) != pv21Fam(o[o.length - 1]));
      o.push(resto.splice(k >= 0 ? k : 0, 1)[0]);
    }
    const r = rep(o);
    if (r < melhor.r) (melhor.o = o), (melhor.r = r);
  }
  return melhor.o;
}
function pv21Melhora(base) {
  if (!Array.isArray(base) || base.length < 3 || typeof EPOOL == "undefined") return base;
  const rec = pv21Rec(),
    tm = typeof S != "undefined" && S ? S.tema : null,
    T = tm && typeof TEMAS != "undefined" ? TEMAS[tm] : null,
    fixo = (i) => !!(T && EPOOL[i] && T.eps.includes(EPOOL[i].t)),
    todos = EPOOL.map((_, i) => i).filter((i) => !EPOOL[i].f && !PV21OFF.has(EPOOL[i].t));
  let L = base.slice();
  // 17.1: provas retiradas do sorteio saem já (as temporadas salvas que as têm continuam funcionando)
  L = L.map((i) => {
    if (!EPOOL[i] || !PV21OFF.has(EPOOL[i].t) || fixo(i)) return i;
    const fora = todos.filter((j) => !L.includes(j) && EPOOL[j].run != EPOOL[i].run);
    return fora.length ? fora[Math.floor(Math.random() * fora.length)] : i;
  });
  let c = pv21Custo(L, rec);
  for (let it = 0; it < 400; it++) {
    const k = Math.floor(Math.random() * L.length);
    if (fixo(L[k])) continue;
    const fora = todos.filter((i) => !L.includes(i));
    if (!fora.length) break;
    const n = fora[Math.floor(Math.random() * fora.length)],
      M = L.slice();
    M[k] = n;
    const c2 = pv21Custo(M, rec);
    if (c2 <= c) (L = M), (c = c2);
  }
  L = pv21Ordem(L);
  PV21.ult = { L, c, rec };
  return L;
}
{
  const pe0 = pickEps;
  pickEps = function () {
    const base = pe0.apply(this, arguments);
    try {
      const L = pv21Melhora(base);
      pv21Grava(L);
      return L;
    } catch (e) {
      console.error("[provas21] pickEps", e);
      return base;
    }
  };
}
function pv21Ver() {
  if (!S || !S.epi) return "sem temporada";
  return S.epi.map((i, k) => `${k + 1}. ${EPOOL[i].t} · ${xkOf(EPOOL[i])[0]} · ${pv21Fam(i)}`).join("\n");
}
