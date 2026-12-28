// =====================================================================================
// equilibrio35.js · 35.0 · TEMPORADA EQUILIBRADA
// -------------------------------------------------------------------------------------
// Medição antiga (300 temporadas): atuação pesava 2,24 e lip sync 0,57; 1 em cada 3 temporadas não tinha
// nenhuma prova de humor, e o mesmo jogo podia aparecer duas vezes.
// Agora toda temporada tem moda, comédia, atuação e palco: 1 a 2 de cada. Em 4 de cada 10 temporadas uma
// área ganha uma terceira prova (o "sotaque" do ano, que favorece um tipo de queen).
// O mesmo jogo nunca cai duas vezes. O sorteio continua em provas21.js; aqui muda só o que ele procura.
// eq35Ver() no console mostra a temporada atual.
// =====================================================================================
const EQ35 = {
  cat: {
    moda: ["Design Challenge", "Baile / Ball", "Makeover", "Lance sua Marca", "Capa de Revista"],
    comédia: ["Show de Imitações", "Comedy Challenge", "Comercial de TV", "Cozinha da Diva"],
    atuação: ["Acting Challenge", "Filme de Terror", "Herdeiras do Inferninho", "Delegacia 24 Cílios", "Planeta Purpurina"],
    palco: ["Musical", "Girl Group", "Show de Talentos", "Escola de Samba"],
  },
  // o que cada prova principal mede (soma 1)
  w: {
    "Design Challenge": { cos: 0.7, pas: 0.3 },
    "Baile / Ball": { cos: 0.45, pas: 0.45, dan: 0.1 },
    Makeover: { cos: 0.45, pas: 0.3, hum: 0.25 },
    "Lance sua Marca": { cos: 0.45, hum: 0.3, pas: 0.25 },
    "Capa de Revista": { pas: 0.5, cos: 0.35, atu: 0.15 },
    "Show de Imitações": { hum: 0.6, atu: 0.3, lip: 0.1 },
    "Comedy Challenge": { hum: 0.75, atu: 0.15, lip: 0.1 },
    "Comercial de TV": { hum: 0.5, atu: 0.3, pas: 0.2 },
    "Cozinha da Diva": { hum: 0.5, cos: 0.3, dan: 0.2 },
    "Acting Challenge": { atu: 0.6, hum: 0.2, lip: 0.2 },
    "Filme de Terror": { atu: 0.5, dan: 0.3, lip: 0.2 },
    "Herdeiras do Inferninho": { atu: 0.45, hum: 0.35, pas: 0.2 },
    "Delegacia 24 Cílios": { atu: 0.5, hum: 0.3, dan: 0.2 },
    "Planeta Purpurina": { atu: 0.5, dan: 0.25, pas: 0.25 },
    Musical: { dan: 0.45, lip: 0.4, atu: 0.15 },
    "Girl Group": { lip: 0.55, dan: 0.35, atu: 0.1 },
    "Show de Talentos": { lip: 0.5, dan: 0.3, pas: 0.2 },
    "Escola de Samba": { dan: 0.5, pas: 0.3, cos: 0.2 },
  },
  sot: null,
};
const eq35Cat = (i) => { const e = EPOOL[i]; return (e && Object.keys(EQ35.cat).find((k) => EQ35.cat[k].includes(e.t))) || null; };
for (const t in EQ35.w) { const e = EPOOL.find((x) => x.t == t); if (e) e.w = EQ35.w[t]; }
{
  const c0 = pv21Custo, m0 = pv21Melhora;
  pv21Custo = function (L, rec) {
    let c = c0(L, rec);
    const n = {}, x = {};
    L.forEach((i) => { const k = eq35Cat(i), j = xkOf(EPOOL[i])[0]; k && (n[k] = (n[k] || 0) + 1); x[j] = (x[j] || 0) + 1; });
    for (const k in EQ35.cat) {
      const v = n[k] || 0, teto = EQ35.sot == k ? 3 : 2;
      if (!v) c += 400;
      if (v > teto) c += (v - teto) * 300;
      if (EQ35.sot == k && v < 3) c += 80;
    }
    for (const j in x) if (x[j] > 1) c += (x[j] - 1) * 900;
    return c;
  };
  pv21Melhora = function (base) {
    EQ35.sot = Math.random() < 0.4 ? P(Object.keys(EQ35.cat)) : null;
    return m0.apply(this, arguments);
  };
}
function eq35Ver() {
  return !S || !S.epi ? "sem temporada" : S.epi.map((i, k) => `${k + 1}. ${EPOOL[i].t} · ${eq35Cat(i)} · ${Object.entries(EPOOL[i].w).map(([a, v]) => L[a] + " " + v * 100 + "%").join(", ")}`).join("\n");
}
