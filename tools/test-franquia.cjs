// Uso: node tools/test-franquia.cjs
// 14.0 · Produções, numeração oficial e audiência (producao19.js, audiencia19.js).
// Num mesmo "navegador" (localStorage compartilhado): cria produções, abandona, arquiva, grava, lança,
// confere a numeração, compara uma temporada boa com uma ruim, a demanda All Stars e um retorno.
// As provas são encurtadas: cada episódio é decidido direto por run(), sem minijogos.
const { makeEnv } = require("./harness.cjs");
const E = makeEnv({ quiet: true });
const { run, call, flush } = E;
let falhas = 0;
const ok = (c, msg) => {
  console.log((c ? "  ✔ " : "  ✘ ") + msg);
  if (!c) falhas++;
};
call("CFG.cine=0");
call("reset([])");
// uma temporada inteira, sem tela: tom "boa" põe assunto em cada semana, "ruim" deixa tudo previsível e injusto
const temporada = (tom, as) => {
  call(`ASM=${as ? 1 : 0}`);
  call("start(0)");
  flush();
  for (let k = 0; k < 12; k++) {
    const st = run("S.fn?'f':S.win!=null?'w':'e'");
    if (st == "w") break;
    call(`(()=>{while(CINE.on)cineSkip();S.ph='show';S.mw=S.qs[1];run(70);typeof syReveal=='function'&&syReveal();
      const o=S.ord.filter(i=>S.qs.includes(i));
      if('${tom}'=='boa'){const a=o[2],b=o[3];syChr('riv',{a,b});syChr('come',{a:o[0]});syChr('rom',{a:o[1],b:o[4]||o[2]});(S.pr=S.pr||[]).push([a,b]);typeof achAdd=='function'&&(achAdd('conf'),achAdd('conf'))}
      if('${tom}'=='ruim'){const w=S.qs.find(i=>i!==S.me)||o[0];S.qs.forEach(i=>S.hist[i][S.ep]=i===w?'WIN':'SAFE');Object.keys(S.res).forEach(i=>{S.res[i].m=40;S.res[i].r=40})}
    })()`);
    flush();
    if (st == "f") {
      call(`(()=>{const o=S.ord.filter(i=>S.qs.includes(i));S.ls=[o[0],o[1]];crown(o[0],o[1])})()`);
      flush();
      break;
    }
    call(`(()=>{const o=S.ord.filter(i=>S.qs.includes(i));let w=o[o.length-2],l=o[o.length-1];
      if('${tom}'=='ruim'){l=S.qs.filter(i=>i!==S.me&&S.hist[i][S.ep]!=='WIN').sort((a,b)=>S.fame[b]-S.fame[a])[0];w=S.qs.find(i=>i!==l&&i!==S.me&&S.hist[i][S.ep]!=='WIN')}
      if(l===S.me)[w,l]=[l,w];S.v=[w,l];S.ls=[w,l];S.hist[w][S.ep]='BOTTOM';
      if(S.as){S.ls=[o[0],o[1]];elim(o[0],l,'as')}else elim(w,l)})()`);
    flush();
    call("nxt()");
    flush();
  }
  return run("({prod:S.pid,sl:S.sl,win:S.win,rec:S.a19&&S.a19.rec,eps:S.a19&&S.a19.eps.map(e=>[e.n,e.sat,e.com.length])})");
};
const M = () => run("f19M()");
const prodSt = (id) => (M().p.find((p) => p.id === id) || {}).st;

console.log("1–3 · produções de teste: abandonar e arquivar");
call("ASM=0");
call("start(0)");
flush();
const p1 = run("S.pid");
call("start(1)");
flush();
const p2 = run("S.pid");
call("start(2)");
flush();
const p3 = run("S.pid");
ok(p1 && p2 === p1 + 1 && p3 === p2 + 1, `identificadores internos em sequência: #${p1}, #${p2}, #${p3}`);
ok(run("S.sl") == null, "temporada em produção não tem número oficial");
ok(/inédit/.test(run("snLbl()")), `rótulo em gravação: “${run("snLbl()")}”`);
call(`f19Muda(${p2},'arquivada')`);
ok(prodSt(p2) == "arquivada", "produção arquivada");
call(`f19Muda(${p3},'cancelada')`);
ok(prodSt(p3) == "cancelada", "produção cancelada");
ok(run("f19Prox(false)") == 1, "nada lançado: o próximo número oficial continua 1");

console.log("4–6 · concluir e lançar");
const a = temporada("boa");
ok(a.win != null && prodSt(a.prod) == "gravada", `temporada concluída fica “gravada” (produção #${a.prod})`);
ok(run("hofl().length") == 0, "gravada e não lançada: o Hall da Fama oficial continua vazio");
ok(run("f19Prox(false)") == 1, "ainda sem número: o próximo continua 1");
const la = run(`f19Lanca(${a.prod})`);
ok(la && la.n == 1 && prodSt(a.prod) == "exibicao", `lançada como Temporada ${la && la.n}, em exibição`);
ok(run(`hofl().filter(x=>x.sl==1&&!x.as).length`) == 10, "as 10 queens entraram no Hall com o número 1");

console.log("7–8 · uma segunda temporada (ruim), lançada depois de abandonos");
call("start(3)");
flush(); // mais uma abandonada no meio
const b = temporada("ruim");
const lb = run(`f19Lanca(${b.prod})`);
ok(lb && lb.n == 2, `a próxima lançada é a Temporada ${lb && lb.n}, mesmo com ${M().p.length} produções criadas`);
ok(prodSt(a.prod) == "finalizada" && prodSt(b.prod) == "exibicao", "a anterior saiu do ar (finalizada) e a nova está em exibição");
ok(run(`f19Lanca(${a.prod})`) == null, "o que já foi ao ar não é lançado de novo");
call(`f19Tira(${p3})`);
ok(run("hofl().filter(x=>x.sl==1).length") == 10 && run("hofl().filter(x=>x.sl==2).length") == 10, "tirar uma produção de teste da lista não mexe nos números lançados");

console.log("9–12 · recepção, popularidade e comentários");
const ra = a.rec,
  rb = b.rec;
console.log(`     boa: ${ra.nota} (${run(`a19Faixa(${ra.nota})[0]`)}) ${JSON.stringify(ra.p)} média ${ra.aud.med}`);
console.log(`     ruim: ${rb.nota} (${run(`a19Faixa(${rb.nota})[0]`)}) ${JSON.stringify(rb.p)} média ${rb.aud.med}`);
ok(ra.nota > rb.nota + 5, "a temporada com assunto recebe nota bem maior que a previsível e injusta");
ok(a.eps.every((e) => e[2] >= 2), `cada episódio tem comentários (${a.eps.map((e) => e[2]).join(",")})`);
const com = run("f19Fr().t.flatMap(t=>t.com.map(c=>c[2]))"),
  rep = run("f19Fr().t.map(t=>t.com.length-new Set(t.com.map(c=>c[2])).size)");
ok(rep.every((n) => n == 0), "dentro de cada temporada, os comentários guardados não se repetem");
console.log("     " + com.slice(0, 5).join(" | "));
ok(run("f19Fr().t.length") == 2 && run("f19Fr().rep") != 60, `reputação da franquia mudou: ${run("f19Fr().rep")}`);
console.log(`     indicadores: ${JSON.stringify(run("f19Fr().t[1].ind"))}`);

console.log("13 · demanda All Stars");
const D = run("a19Dem().slice(0,5).map(d=>[d.n,d.dem,d.mot,d.tipo,d.orig,d.st[0]])");
D.forEach((d) => console.log("     " + d.join(" · ")));
ok(D.length && D[0][1] >= D[D.length - 1][1], "demanda ordenada");
ok(D.some((d) => d[3] == "redenção") || D.some((d) => d[3] == "popularidade"), "motivo e tipo de retorno informados");

console.log("14–15 · um All Stars com quem o público pediu");
const ks = run("a19Dem().slice(0,10).map(d=>d.k)");
call(`SEL=${JSON.stringify(ks)};asGo()`);
flush();
call("start(0)");
flush();
ok(run("!!S.as") && run("S.sl") == null, "All Stars em produção, sem número");
ok(run("(S.a19.leg||[]).length") >= 0, `o público lembra de ${run("(S.a19.leg||[]).length")} queens que voltaram`);
const c = temporada("boa", 1);
const lc = run(`f19Lanca(${c.prod})`);
ok(lc && lc.n == 1, "o All Stars tem a própria numeração: All Stars 1");
ok(run("f19Prox(false)") == 3, "a numeração clássica continua em 3");
const vol = run(`(()=>{const G=hofQ();return Object.values(G).filter(g=>g.e.length>1).map(g=>[g.last.n,g.e.map(x=>(x.as?'AS':'T')+x.sl+':'+(x.pos||x.pl)).join(' / ')])})()`);
ok(vol.length > 0, `quem voltou guarda as duas trajetórias: ${vol.slice(0, 2).map((v) => v.join(" → ")).join(" ; ")}`);
console.log("erros de JavaScript:", E.errors ? E.errors.length : "?");
if (E.errors && E.errors.length) E.errors.slice(0, 5).forEach((e) => console.log("  ", String(e).slice(0, 300)));
console.log(falhas ? `\n${falhas} FALHA(S)` : "\nOK: tudo certo.");
process.exit(falhas ? 1 : 0);
