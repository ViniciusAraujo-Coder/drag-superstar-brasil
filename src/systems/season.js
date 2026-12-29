// ---------- Duelo Final de Lip Sync (Top 4) ----------
function smk(){gm('dock');const o=S.ord.filter(i=>S.qs.includes(i));S.smk={st:0,p:[[o[0],o[3]],[o[1],o[2]]],w:[],l:[]};scene('line',{ids:o},1);
 A.innerHTML=`<div class=dhd>🔥 Duelo Final de Lip Sync!</div><div class=pan><p>Madame Lantejoula: “Quatro finalistas, uma coroa. Vocês vão dublar umas contra as outras. Quem vencer o duelo segue; as duas vencedoras disputam o <b>Lip Sync pela Coroa</b>!”</p><p class=sm>Duelo 1: <b>${Q[o[0]].n}</b> × <b>${Q[o[3]].n}</b><br>Duelo 2: <b>${Q[o[1]].n}</b> × <b>${Q[o[2]].n}</b></p></div><div class=c id=nb><button class=btn onclick=smkGo()>Começar o duelo 1</button></div>`}
function smkGo(){const s=S.smk,pr=s.st<2?s.p[s.st]:s.w,ttl=s.st<2?`Duelo Final · Rodada ${s.st+1}`:'Lip Sync pela Coroa';S.ls=pr.slice();S.lpPerf=null;gm('dock');
 if(pr.includes(S.me)&&!S.spec){const opp=pr.find(x=>x!=S.me);A.innerHTML=`<div class=dhd>💋 ${ttl}</div><p class=sm>Contra ${Q[opp].n}. ${GH('danca')}${skTxt('danca')}</p>`;{const o={n:s.st<2?28:36,fast:1,lip:1,opp,title:ttl+'!'};try{GFX.k='danca';GFX.o=o}catch(e){}gDanca(o,p=>{S.lpPerf=p;smkRes(pr,ttl)})}}else smkRes(pr,ttl)}
function smkRes(pr,ttl){gm('dock');const s=S.smk,[a,b]=pr;S.song=lipOn();const rows={},L44=typeof lip44=='function'?lip44(a,b,0,0):null;[a,b].forEach(i=>rows[i]=L44?L44.rows[i]:RD.map(([n,k])=>Math.round(Math.max(5,Math.min(100,(k?Q[i].s[k]*.8+10:R(35,85))+R(-14,14)+(i==S.me&&S.lpPerf!=null?(S.lpPerf-55)*.9:0))))));
 const T=i=>L44?L44.T[i]:rows[i].reduce((p,c)=>p+c,0)/5+trkV(i)*R(.6,1.4)*4+(i==S.me?(S.lsb||0):0),w=T(a)>=T(b)?a:b,l=w==a?b:a,fin=s.st>=2;
 A.innerHTML=`<h2>${fin?'🏆':'🔥'} ${ttl}</h2><p class=sm>🎵 Tocando: ${S.song}</p><div id=st></div><div class=c id=nb><button class="btn ghost sm" onclick=skip()>Pular ⏩</button></div>`;scene('lip',{ls:[a,b],dance:1},1);
 seq([[800,e=>ap(e,'<p class=c>🎶 A música começa…</p>')],...RD.map(([n],r)=>[1300,e=>{wVS(rows[a][r],rows[b][r],'Round '+(r+1)+': '+n);ap(e,`<div class="pan pop"><b>Round ${r+1}: ${n}</b>${[a,b].map(i=>`<div class=bar><span>${nm1(i)}</span><u><em style="width:${rows[i][r]}%"></em></u><b>${rows[i][r]}</b></div>`).join('')}</div>`)}]),
  [1800,e=>ap(e,'<p class=sub>Madame Lantejoula: “Eu tomei minha decisão…”</p>')],[2000,e=>{wLipEnd(w,l);ap(e,`<div class="pan pop" style=text-align:center>${av(Q[w],72,1)}<h3>${fin?'👑 A Superstar da Temporada':'🔥 '+Q[w].n+' vai para o Lip Sync pela Coroa!'}</h3>${fin?`<b>${Q[w].n}</b>`:`<p class=sm>${Q[l].n}, você foi uma finalista incrível. Sua jornada termina aqui.</p>`}</div>`);
   $('#nb').innerHTML=`<button class=btn onclick="smkNext(${w},${l})">${fin?'Ver a coroação':s.st==0?'Duelo 2':'Lip Sync pela Coroa'}</button>`}]])}
function smkNext(w,l){lipOff();const s=S.smk;if(s.st<2){s.w.push(w);s.l.push(l);S.hist[l][S.ep]='3º';s.st++;if(s.st<2)return smkGo();
  const [x,y]=s.l,third=trkV(x)+R(-.3,.3)>=trkV(y)+R(-.3,.3)?x:y,fourth=third==x?y:x;S.qs=S.qs.filter(i=>i!=fourth);S.elo.push(fourth);(S.eep=S.eep||{})[fourth]=S.ep;lg(-1,`🔥 ${Q[fourth].n} termina a temporada em 4º lugar.`);
  gm('dock');scene('line',{ids:s.w},1);A.innerHTML=`<div class=dhd>🏆 Lip Sync pela Coroa</div><div class=pan><div class=row>${s.w.map(i=>`<div class=c>${av(Q[i],80,1)}<br><b>${Q[i].n}</b></div>`).join('<h2>×</h2>')}</div><p>Madame Lantejoula: “Duas rainhas, uma coroa. Que vença a melhor… e que o Brasil nunca esqueça esta noite.”</p></div><div class=c id=nb><button class=btn onclick=smkGo()>Começar!</button></div>`;return}
 S.hist[w][S.ep]='TOP2';S.ls=[w,l];crown(w,l)}
// o painel da final passa pelas conversas antes do veredito
const judge0=judge;judge=function(){if(ce().f&&!S.fin)return finale();if(ce().f)return judge0();judge0();try{const h=delib();if(h){const st=$('#st');if(st)st.insertAdjacentHTML('afterbegin',h)}}catch(e){}};
{const nx0=nxt;nxt=function(){S.fin=null;S.smk=null;return nx0.apply(this,arguments)}}

// ================= HUMANIDADE: jurados, produção, expulsões =================
const JN=['Zeca Strass','Dona Lacre','Tia Brilho'];
function dramaFacts(){const F=[],q=S.qs,me=S.me;if(S.riv!=null&&q.includes(S.riv))F.push(['riv',me,S.riv]);(S.pr||[]).forEach(([a,b])=>{if(q.includes(a)&&q.includes(b))F.push(['pr',a,b])});(S.pa||[]).forEach(([a,b])=>{if(q.includes(a)&&q.includes(b))F.push(['pa',a,b])});Object.keys(S.rom||{}).map(Number).filter(x=>S.rom[x]>=55&&q.includes(x)).forEach(x=>F.push(['rom',me,x]));if(S.dr&&q.includes(S.dr[0])&&q.includes(S.dr[1]))F.push(['dr',S.dr[0],S.dr[1]]);q.filter(x=>x!=me&&S.rel[x]>820).slice(0,1).forEach(x=>F.push(['ami',me,x]));(S.exp||[]).slice(-1).forEach(x=>F.push(['exp',x,x]));return F}
const DLN={riv:[(a,b)=>`A rivalidade entre ${a} e ${b} está mais quente que o refletor.`,(a,b)=>`${a} e ${b} se olham como se fossem se morder. Eu adoro!`],pr:[(a,b)=>`Vocês viram como ${a} e ${b} se tratam? Aquilo ali vai explodir.`,(a,b)=>`${a} e ${b} não se suportam. A produção deve estar soltando fogos.`],pa:[(a,b)=>`A amizade de ${a} e ${b} é linda. Mas um dia uma vai ter que mandar a outra pra casa.`,(a,b)=>`${a} e ${b} grudadas o tempo todo… aliança ou estratégia?`],rom:[(a,b)=>`Romance na Werk Room? ${a} e ${b} acham que a gente não percebe.`,(a,b)=>`Tem um clima entre ${a} e ${b}… só espero que não atrapalhe no palco.`],dr:[(a,b)=>`O barraco entre ${a} e ${b} rendeu. Mas drama não ganha coroa.`],ami:[(a,b)=>`${a} e ${b} viraram unha e carne. Bonito de ver.`],exp:[a=>`Ainda estou chocada com a expulsão de ${a}. Aqui não tem espaço pra isso.`]};
const DRP=['Drama é ótimo pra audiência. Mas aqui a gente julga o palco.','Queridas, foco. Fofoca a gente faz no intervalo.','Concordo. Mas vamos ver quem entrega quando a música começa.','Eu só quero saber de quem arrasou na passarela.'];
function delib(){const F=dramaFacts();if(!F.length||Math.random()<.25)return'';const f=P(F),ln=P(DLN[f[0]]),a=nm1(f[1]),b=nm1(f[2]),j1=P(JN),j2=P(JN.filter(x=>x!=j1));return`<div class="pan pop"><p class=sm>🗣️ <b>${j1}:</b> “${ln(a,b)}”</p></div>`}
{const cm0=cm;cm=function(i,e,pp,jx){let t=cm0(i,e,pp,jx);if(Math.random()<.15){const n=nm1(i);if(i==S.me&&S.riv!=null&&S.qs.includes(S.riv))t+=` E essa guerra com ${nm1(S.riv)}… use isso no palco, não no camarim.`;else if(i==S.me&&Object.keys(S.rom||{}).some(x=>S.rom[x]>=70&&S.qs.includes(+x)))t+=' Cuidado pra o coração não tirar o seu foco, viu?';else if((S.pr||[]).some(p=>p.includes(i)&&S.qs.includes(p[0]==i?p[1]:p[0]))){const o=(S.pr||[]).find(p=>p.includes(i)),x=o[0]==i?o[1]:o[0];t+=` E pare de gastar energia brigando com ${nm1(x)}.`}else if((S.pa||[]).some(p=>p.includes(i)&&S.qs.includes(p[0]==i?p[1]:p[0]))){const o=(S.pa||[]).find(p=>p.includes(i)),x=o[0]==i?o[1]:o[0];t+=` Bonita a sua parceria com ${nm1(x)}, ${n}.`}}return t}}
// ---------- expulsão ----------
const canExp=()=>!S.fn&&S.qs.length>=5;
function expel(i,why){if(!S.qs.includes(i))return;S.qs=S.qs.filter(x=>x!=i);S.hist[i][S.ep]='EXP';S.elo.push(i);(S.eep=S.eep||{})[i]=S.ep;(S.exp=S.exp||[]).push(i);S.fame[i]=Math.max(0,S.fame[i]-30);if(S.riv===i)S.riv=null;if(S.dr&&S.dr.includes(i))S.dr=null;if(S.pp&&S.pp.includes(i))S.pp=null;if(S.ask&&S.ask.i===i)S.ask=null;if(S.tm)delete S.tm[i];lg(-1,`🚫 ${Q[i].n} foi EXPULSA da competição (${why}).`);save()}
function expelScr(i,why,txt){gm('dock');scene('elim',{gone:[i],ls:[],t:''},1);const o=S.qs.filter(x=>x!=S.me),r1=o.length?P(o):null;
 A.innerHTML=`<h2>🚫 Expulsão!</h2><div class="pan pop"><div class=row><div class=gray>${av(Q[i],90,2)}</div><div><h3>${Q[i].n} está fora da competição.</h3><p>${txt}</p><p class=sm><b>Madame Lantejoula:</b> “${P(['Aqui é uma competição de talento, não um ringue. Pegue suas coisas e vá embora.','Eu não admito isso no meu programa. A produção já tomou as providências.','Respeito é o mínimo. Você não faz mais parte desta temporada.'])}”</p></div></div></div>${r1!=null?`<div class=feed><p><span>${av(Q[r1],30)}</span><span><b>${Q[r1].n}:</b> ${P(['Eu sabia que um dia isso ia acontecer.','Gente, estou em choque.','Bem feito. Ninguém aguentava mais.','Que temporada, meu Deus…'])}</span></p></div>`:''}<div class=c><button class=btn onclick=werk()>Voltar à Werk Room</button></div>`}
function aggress(i){if(!S.qs.includes(i)||!canExp())return;S.agg={i};const n=Q[i].n,how=P(['arrancou a sua peruca na frente de todo mundo','te empurrou contra a arara de roupas','jogou o spray fixador no seu rosto','partiu pra cima de você aos gritos']);if(WD&&WD.cfg.kind=='werk'){WD.flash=.3;say(i,P(['CHEGA!','Você vai ver!','EU NÃO AGUENTO MAIS VOCÊ!']),1)}snd('miss');
 setTimeout(()=>{if(typeof d16Sala=='function'&&!d16Sala()){S.agg=null;return}/* 11.0: saiu da sala antes de a cena abrir */gm('dock');A.innerHTML=`<div class=dhd>💥 Agressão na Werk Room!</div><div class="pan pop"><div class=row>${av(Q[i],70,2)}<p><b>${n}</b> perdeu a cabeça e ${how}. As outras queens correm para separar.</p></div><p class=sm>A produção entra na sala. O que você faz?</p><div class=row><button class="btn sm" onclick="aggR(0)">🎬 Não revidar e chamar a produção</button><button class="btn sm" onclick="aggR(1)">👊 Revidar</button></div></div>`},600)}
function aggR(k){const a=S.agg;S.agg=null;if(!a)return;const i=a.i;if(k==0){S.fame[S.me]=Math.min(100,S.fame[S.me]+5);S.mo=Math.max(0,S.mo-5);expel(i,'agressão física');return expelScr(i,'agressão',`Ela agrediu ${nm1(S.me)} na Werk Room. ${nm1(S.me)} não revidou e a produção agiu na hora.`)}
 S.warn=(S.warn||0)+1;S.fame[S.me]=Math.min(100,S.fame[S.me]+7);S.mo=Math.max(0,S.mo-12);S.en=Math.max(0,S.en-15);lg(-1,`⚠️ ${Q[S.me].n} recebeu uma advertência da produção por revidar.`);expel(i,'agressão física');expelScr(i,'agressão',`Ela começou a briga e foi expulsa. ${nm1(S.me)} revidou e levou uma <b>advertência</b> da produção. As juradas vão lembrar disso.`)}
{const ar0=askR;askR=function(k){const a=S.ask;ar0(k);if(a&&a.riv&&k==0&&S.qs.includes(a.i)&&S.rel[a.i]<110&&!S.spec&&Math.random()<.22)aggress(a.i)}}
// advertência pesa na prova
{const run0=run;run=function(perf){if(S.warn&&!S.wpen){S.wpen=1;S.prep=Math.max(-10,(S.prep||0)-8)}return run0(perf)}}
// ---------- investigar: às vezes você descobre algo grave ----------
const CRIME=['escondeu um celular com fotos das provas no forro da peruca','cortou a alça do vestido da {v} de propósito','trocou o fixador da {v} por cola de sapato','roubou as joias emprestadas pela produção','leu o roteiro do desafio antes de todo mundo'];
{const slf0=slf;slf=function(k){const sus=S.qs.filter(x=>x!=S.me&&(x===S.sus||S.rel[x]<260));if(k=='inv'&&sus.length&&!S.spec&&canExp()&&Math.random()<.14){S.ap--;S.en=Math.max(0,S.en-5);const x=sus.includes(S.sus)?S.sus:P(sus),v=P(S.qs.filter(y=>y!=x&&y!=S.me).concat([S.me])),c=P(CRIME).replace('{v}',v==S.me?'você':nm1(v));S.crime={x,c};gm('dock');
  A.innerHTML=`<div class=dhd>🔍 Você descobriu algo grave</div><div class="pan pop"><div class=row>${av(Q[x],70,2)}<p>Remexendo na bancada, você encontra a prova: <b>${Q[x].n}</b> ${c}.</p></div><p class=sm>Isso pode tirar ela da competição. O que você faz?</p><div class=row><button class="btn sm" onclick="crR(0)">🎬 Contar para a produção</button><button class="btn sm" onclick="crR(1)">🤐 Guardar o segredo (ela fica te devendo)</button><button class="btn sm" onclick="crR(2)">💬 Confrontar ela em particular</button></div></div>`;return}return slf0(k)}}
function crR(k){const c=S.crime;S.crime=null;if(!c)return werk();const x=c.x;if(k==0){if(canExp()&&Math.random()<.85){S.fame[S.me]=Math.min(100,S.fame[S.me]+4);S.qs.filter(y=>y!=S.me&&y!=x).forEach(y=>{if(S.rel[y]>500)S.rel[y]=Math.min(1000,S.rel[y]+20)});expel(x,'trapaça');return expelScr(x,'trapaça',`A produção confirmou: ela ${c.c}. A denúncia de ${nm1(S.me)} foi decisiva.`)}S.rel[x]=Math.max(0,S.rel[x]-150);lg(-1,`🎬 A produção investigou, mas não conseguiu provar nada contra ${Q[x].n}. Agora ela sabe que foi você.`);return werk()}
 if(k==1){S.rel[x]=Math.min(1000,S.rel[x]+220);S.ally[x]=1;if(S.riv===x)S.riv=null;lg(x,'Obrigada por ficar quieta… eu te devo essa. Pode contar comigo.');return werk()}
 S.rel[x]=Math.max(0,S.rel[x]-60);S.fame[S.me]=Math.min(100,S.fame[S.me]+3);lg(S.me,`Eu sei o que você fez, ${nm1(x)}.`);lg(x,P(['Por favor, não conta pra ninguém!','Você não tem prova de nada!','…O que você quer de mim?']));if(S.rel[x]<80&&canExp()&&Math.random()<.3)return aggress(x);werk()}
// ---------- produção forçando situações ----------
const PRODT={conf:'🎥 Confessionário',banc:'🪑 A produção mexeu nas bancadas',rom:'💘 A produção quer um momento romântico',fofo:'📺 A produção te mostrou um confessionário'};
{const wk0=werk;werk=function(){wk0();try{prodEv()}catch(e){}}}
function prodEv(){if(S.spec||S.ep<1||!A)return;if(!S.prod||S.prod.ep!==S.ep){S.prod={ep:S.ep,done:Math.random()<.55}; if(!S.prod.done){const o=S.qs.filter(x=>x!=S.me);if(!o.length){S.prod.done=1;return}const low=o.slice().sort((a,b)=>S.rel[a]-S.rel[b])[0],rm=o.filter(x=>(S.rom[x]||0)>=40);const ks=['conf','banc','fofo'].concat(rm.length?['rom','rom']:[]);const k=P(ks);S.prod.k=k;S.prod.x=k=='rom'?P(rm):k=='conf'?P(o):low}}
 if(S.prod.done||S.prod.k==null)return;const x=S.prod.x;if(!S.qs.includes(x)){S.prod.done=1;return}const n=Q[x].n,k=S.prod.k,O={conf:[`A produção quer saber, no confessionário, o que você acha de <b>${n}</b>.`,['😇 Elogiar','💅 Jogar shade','🤷 Desconversar']],banc:[`A produção colocou você para dividir a bancada com <b>${n}</b> (${rl(x)}).`,['🕊️ Tentar fazer as pazes','🔥 Provocar','🙄 Ignorar']],rom:[`A produção quer filmar um momento a sós entre você e <b>${n}</b>.`,['💘 Aceitar','🙅 Recusar']],fofo:[`A produção te mostrou <b>${n}</b> falando mal de você no confessionário.`,['😤 Confrontar','🧘 Deixar pra lá','🎥 Revidar no confessionário']]}[k];
 A.insertAdjacentHTML('afterbegin',`<div class=pan><b>${PRODT[k]}</b><div class=row>${av(Q[x],48,0)}<p class=sm>${O[0]}</p></div><div class=row>${O[1].map((t,j)=>`<button class="btn sm" onclick="prodR(${j})">${t}</button>`).join('')}</div><p class=sm>Responder não gasta ações.</p></div>`)}
function prodR(j){const p=S.prod;if(!p||p.done)return;p.done=1;const x=p.x,n=nm1(x),k=p.k,cl=v=>Math.max(0,Math.min(1000,v));let ag=0;
 if(k=='conf'){if(j==0){S.rel[x]=cl(S.rel[x]+50);S.fame[S.me]=Math.max(0,S.fame[S.me]-1);lg(S.me,`(confessionário) A ${n} é uma artista incrível. Respeito demais.`)}else if(j==1){S.rel[x]=cl(S.rel[x]-60);S.fame[S.me]=Math.min(100,S.fame[S.me]+5);lg(S.me,`(confessionário) A ${n}? Ela tá aqui por engano, né?`);if(Math.random()<.4){lg(x,'Eu vi o que você disse no confessionário. Vamos conversar.');if(S.rel[x]<90&&Math.random()<.35)ag=1}}else lg(S.me,'(confessionário) Eu não falo dos outros. Falo de mim.')}
 if(k=='banc'){if(j==0){if(Math.random()<.4+S.rel[x]/2000){S.rel[x]=cl(S.rel[x]+150);if(S.riv===x)S.riv=null;lg(x,'Tá bom… vamos recomeçar.');lg(-1,`🕊️ Você e ${Q[x].n} fizeram as pazes na bancada.`)}else{S.rel[x]=cl(S.rel[x]-20);lg(x,'Paz? Com você? Nem morta.')}}else if(j==1){S.rel[x]=cl(S.rel[x]-60);S.fame[S.me]=Math.min(100,S.fame[S.me]+4);lg(S.me,`Divide a luz comigo, ${n}? Ah, esqueci que você não brilha.`);if(S.rel[x]<100&&Math.random()<.3)ag=1}else{S.mo=Math.min(100,S.mo+3);lg(S.me,'(silêncio total na bancada)')}}
 if(k=='rom'){if(j==0){S.rom[x]=Math.min(100,(S.rom[x]||0)+15);S.fame[S.me]=Math.min(100,S.fame[S.me]+4);S.en=Math.max(0,S.en-5);lg(x,'Que bom que você aceitou… eu tava nervosa.');lg(-1,`💘 A produção filmou um jantar a dois entre ${Q[S.me].n} e ${Q[x].n}.`)}else{S.rom[x]=Math.max(0,(S.rom[x]||0)-5);lg(x,'Tudo bem… entendo.')}}
 if(k=='fofo'){if(j==0){S.rel[x]=cl(S.rel[x]-80);S.fame[S.me]=Math.min(100,S.fame[S.me]+5);lg(S.me,`${n}, eu vi o seu confessionário. Fala na minha cara!`);lg(x,P(['E falo mesmo!','Era brincadeira, gente…','Você não aguenta a verdade.']));if(S.rel[x]<90&&Math.random()<.35)ag=1}else if(j==1){S.mo=Math.min(100,S.mo+6);lg(S.me,'Eu não vou gastar energia com isso.')}else{S.rel[x]=cl(S.rel[x]-40);S.fame[S.me]=Math.min(100,S.fame[S.me]+6);lg(S.me,`(confessionário) Querida ${n}, a inveja é uma merda, né?`)}}
 werk();if(ag)setTimeout(()=>aggress(x),900)}
try{document.head.insertAdjacentHTML('beforeend','<style>.h.E{background:#5a0a1a;color:#fff}.pill.EXP{background:#ff2d55;color:#fff}</style>')}catch(e){}

// ================= LIP SYNC VARIADO (menos repetição das setas) =================
function gTips(o,cb){const T=o.t||22,sk=skf('lip'),tk=trackPick(),me=qE(S.me,{x:200,y:132,fixed:1,tag:1}),op=o.opp!=null?qE(o.opp,{bx:100,x:100,y:126,fixed:1,tag:1,amp:6,sp:R(0,2),auto:dance}):null,g={tt:-3,title:o.title||'Pegue o amor da plateia!',it:[],sp:.5,good:0,tot:0,bad:0},GOOD=['💖','💵','🌹','✨'],BAD=['🍅','👟'];
 world({kind:'game',cine:1,bg:bgStage,fx:fxStage,top:topStage,spots:()=>[[me.x,me.y]],ents:[me].concat(op?[op]:[]),hint:'',onKey:k=>0,tap:x=>{g.tg=[x,me.y]},
  tick:(W,dt)=>{if(gTick(g,dt))return;if(g.tt<0)return;if(!g.mus){g.mus=1;if(!MUTE)tk.start()}gMove(g,me,dt,115*(1+sk*.2),{x0:24,x1:296,y0:132,y1:132});me.jy=Math.abs(Math.sin(g.tt*(me.mov?10:6)))*(me.mov?2:3);me.pose=!me.mov&&Math.sin(g.tt*3)>.6?3:0;
   g.sp-=dt;if(g.sp<=0){g.sp=R(.38,.62)*(1-g.tt/T*.3);const bad=Math.random()<.27+(S.dif||0)*.03;g.it.push({x:R(30,290),y:24,v:R(45,70)+g.tt*1.5,e:P(bad?BAD:GOOD),bad});if(!bad)g.tot++}
   g.it.forEach(it=>{it.y+=it.v*dt;if(!it.done&&it.y>=me.y-44&&it.y<=me.y-8&&Math.abs(it.x-me.x)<14*(1+sk*.15)){it.done=1;if(it.bad){g.bad++;snd('miss');W.flash=.12;gFB(g,P(['Eca! 🍅','Ai, o sapato!']),'#ff2d55',.5)}else{g.good++;snd('hit');W.parts.push({x:it.x,y:it.y,vx:0,vy:-30,l:.5,c:'#ffd24a',k:1})}}});g.it=g.it.filter(it=>!it.done&&it.y<me.y+4);
   if(g.tt>=T)gFin(g,g.good/Math.max(1,g.tot)*95-g.bad*5+8,cb)},
  ui:(X,W,SP)=>{const v=gVis();txtC(X,`⏱ ${Math.max(0,T-Math.max(0,g.tt)).toFixed(0)}s · 💖 ${g.good} · 🍅 ${g.bad}`,v.cw/2,v.t+34,'#ffd24a',18);X.font='26px VT323, serif';X.textAlign='center';X.textBaseline='middle';g.it.forEach(it=>{const [x,y]=SP(it.x,it.y);X.fillText(it.e,x,y)});X.textBaseline='alphabetic';txtC(X,'Ande com ← → para pegar 💖💵🌹✨ e fugir de 🍅👟',v.cw/2,v.b-20,'#ffffffcc',17);gOver(X,g)}});adopt([me,op]);WD.g=g}
// escolhe o estilo do lip sync sem repetir o último e evitando o mesmo jogo da semana
function lipPick(){const used=[...(xkOf(ce())||[]),...(mkOf(ce())||[])],last=(S.lsH||[]).slice(-1)[0];let pool=['danca','canto','tips'].filter(m=>m!=last&&!used.includes(m));if(!pool.length)pool=['danca','canto','tips'].filter(m=>m!=last);const m=P(pool);(S.lsH=S.lsH||[]).push(m);return m}
function lipGame(opp,title,hdr,n,cb){const m=lipPick(),help={danca:GH('danca')+skTxt('danca'),canto:`<b>Dublagem:</b> ${'segure ▲/▼ (ou W/S)'} para manter o microfone na linha dourada da letra.`,tips:`<b>Domine a Plateia:</b> ande até o setor que está pedindo e faça o gesto que ele quer (▲, ▼ ou E).`}[m];
 A.innerHTML=`<div class=dhd>💋 ${hdr}</div><p class=sm>Contra ${Q[opp].n}. ${help}<br>⭐ Aqui conta a sua habilidade de <b>Lip Sync</b> (${Q[S.me].s.lip}).</p>`;
 if(m=='danca')gDanca({n,fast:1,lip:1,opp,title},cb);else if(m=='canto')gCanto({t:n>30?26:22,lip:1,opp,title:'Dublagem: siga a letra!'},cb);else gTips({t:n>30?26:22,opp,title:'Plateia em êxtase!'},cb)}
lsyn=function(){gm('dock');const opp=S.ls.find(x=>x!=S.me);S.lpPerf=null;if(S.ls.includes(S.me)&&!S.spec){const riv=opp===S.riv,ttl=ce().f?'Lip Sync pela Coroa':S.as?'Lip Sync pelo Legado':'Lip Sync de Sobrevivência';lipGame(opp,riv?'REVANCHE!':'Dublagem de Sobrevivência!',ttl+(riv?' · ⚔️ REVANCHE!':''),ce().f?36:28,p=>{S.lpPerf=p;dols(-1)});if(riv)say(opp,P(['Hoje você volta pra casa.','Senta e observa, querida.','Finalmente, só eu e você.']),1)}else{scene('lip',{ls:S.ls.slice(),dance:0},1);dols(-1)}};
smkGo=function(){const s=S.smk,pr=s.st<2?s.p[s.st]:s.w,ttl=s.st<2?`Duelo Final · Rodada ${s.st+1}`:'Lip Sync pela Coroa';S.ls=pr.slice();S.lpPerf=null;gm('dock');
 if(pr.includes(S.me)&&!S.spec){const opp=pr.find(x=>x!=S.me);lipGame(opp,ttl+'!',ttl,s.st<2?28:36,p=>{S.lpPerf=p;smkRes(pr,ttl)})}else smkRes(pr,ttl)};
// mini da coreografia vira o jogo do espelho (a dança já aparece em outras provas)
MINIK[2]=['memo',{n:3,title:'Coreografia express!'}];
GAMES.tips=gTips;if(typeof gCanto=='function')GAMES.canto=GAMES.canto||gCanto;

// ================= IDENTIDADE DAS QUEENS ENTRE TEMPORADAS + HISTÓRICO =================
const qKey=q=>q.uid||('n:'+q.n);
const newUid=()=>'u'+Date.now().toString(36)+Math.floor(Math.random()*1e6).toString(36);
{const rs0=reset;reset=function(h){rs0(h);Q.forEach(q=>{if(!q.uid)q.uid=(h||[]).some(x=>x.n==q.n&&!x.uid)?'n:'+q.n:newUid()})}}
{const st1=start;start=function(me){Q.forEach(q=>{if(!q.uid)q.uid=newUid()});st1(me)}}
hof=function(w){const h=hofl(),AW={};if(w>=0)try{awards().forEach(a=>a.win.forEach(i=>(AW[i]=AW[i]||[]).push(a.t)))}catch(e){}let RK={};try{rk().forEach(([i,p])=>RK[i]=p)}catch(e){}
 Q.forEach(q=>{if(!q.uid)q.uid=newUid();const o={...q,ss:S.sn,as:S.as,aw:AW[q.id]||[],wins:S.hist[q.id].filter(x=>x=='WIN').length,pl:q.id==w?'👑 Vencedora':(S.hist[q.id]||[]).includes('EXP')?'🚫 Expulsa':S.qs.includes(q.id)?(w<0?'Em disputa':'Finalista'):'Eliminada',hr:(S.hist[q.id]||[]).slice(),ul:(S.ul&&S.ul[q.id])||(q.id==S.me&&S.lk?{...S.lk}:null),pos:RK[q.id]==null?null:RK[q.id],me:q.id==S.me?1:0};delete o.cu;delete o.bio;
  const i=h.findIndex(x=>qKey(x)==q.uid&&x.ss==S.sn||(!x.uid&&x.n==q.n&&x.ss==S.sn));if(i>=0)h.splice(i,1);h.unshift(o)});try{localStorage.setItem('dsb_hof',JSON.stringify(h.slice(0,120)))}catch(e){}};
// agrupa o Hall da Fama por queen (a mesma queen em várias temporadas vira uma só)
function hofQ(){const h=hofl(),G={};h.forEach((q,i)=>{const k=qKey(q);(G[k]=G[k]||{k,e:[]}).e.push(q)});Object.values(G).forEach(g=>{g.e.sort((a,b)=>(a.ss||0)-(b.ss||0));g.last=g.e[g.e.length-1];g.crowns=g.e.filter(x=>(x.pl||'').includes('Venc')).length;g.wins=g.e.reduce((a,x)=>a+(x.wins||0),0)});return G}
const posTxt=x=>(x.pl||'').includes('Venc')?'👑 Vencedora':x.pos!=null&&x.pos!=='—'?x.pos+'º lugar'+((x.pl||'').includes('Expulsa')?' · 🚫 expulsa':''):x.pl||'—';
const partTxt=x=>`${snLbl(x)}: ${posTxt(x)}`;
// 14.6: a queen como apareceu na última participação (a roupa do último desfile); sem registro, a de sempre
const hofLook=q=>q&&q.ul?{...q,o:{...(q.o||{}),...q.ul}}:q;
const posShort=x=>(x.pl||'').includes('Venc')?'👑 Vencedora':(x.pl||'').includes('Expulsa')?'🚫 Expulsa':x.pos!=null&&x.pos!=='—'?x.pos+'º lugar':x.pl||'—';
const tgTag=x=>`<span class="tg ${x.as?'as':'cl'}">${snTag(x)}${x.as?' ⭐':''}</span>`;
// 23.x · Hall da Fama do All Stars organizado: filtro por temporada e por perfil, ordem por temporada,
// pedido do público, coroas ou vitórias. Cada cartão diz em uma linha por onde ela passou, o que venceu
// e por que voltaria. Tudo sai do Hall (hofQ), das vitórias por prova gravadas (re38) e do pedido do público (a19Dem).
const AS39 = { s: "all", p: "all", m: null };
const as39Esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const as39Fim = (x) => !/Em disputa/.test(x.pl || "");
const as39Venc = (x) => (x.pl || "").includes("Venc");
const as39Exp = (x) => /Expulsa/.test(x.pl || "");
const as39Fin = (x) => as39Venc(x) || /Finalista/.test(x.pl || "") || (x.pos != null && +x.pos <= 4);
const as39Pl = (n, um, v) => `${n} ${n == 1 ? um : v}`;
// tamanho de cada elenco guardado no Hall, para saber quem saiu cedo
function as39Elenco() {
  const n = {};
  hofl().forEach((x) => (n[x.ss] = (n[x.ss] || 0) + 1));
  return n;
}
// números de uma participação (ou da carreira): vitórias, tops e bottoms (vezes no lip sync de eliminação)
function as39Num(es) {
  const hr = es.flatMap((x) => x.hr || []),
    tem = es.some((x) => (x.hr || []).some(Boolean));
  return {
    v: es.reduce((a, x) => a + (x.wins || 0), 0),
    t: tem ? hr.filter((p) => p == "HIGH" || p == "TOP" || p == "TOP2").length : null,
    b: tem ? hr.filter((p) => p == "BOTTOM" || p == "ELIM").length : null,
  };
}
const as39NumH = (n) =>
  `<div class=as39-nm><span><b>${n.v}</b>${n.v == 1 ? "vitória" : "vitórias"}</span><span><b>${n.t == null ? "–" : n.t}</b>${n.t == 1 ? "top" : "tops"}</span><span><b>${n.b == null ? "–" : n.b}</b>${n.b == 1 ? "bottom" : "bottoms"}</span></div>`;
const AS39P = [
  ["all", "Todas", () => 1],
  ["coroa", "👑 Campeãs", (g) => g.crowns > 0],
  ["final", "✨ Finalistas", (g) => !g.crowns && g.e.some(as39Fin)],
  ["vet", "⭐ Veteranas de All Stars", (g) => g.e.some((x) => x.as)],
  ["cedo", "🥀 Saíram cedo", (g, N) => !g.crowns && g.e.every((x) => !as39Fin(x)) && g.e.some((x) => !as39Exp(x) && x.pos != null && +x.pos >= (N[x.ss] || 10) - 2)],
];
// o motivo de voltar é o que o público mais destaca nela (a19Dem.mot), dito com os dados dela
function as39Mot(d) {
  const ac = (re) => d.st.find((x) => re.test(x));
  return (
    {
      "Rivalidade": ac(/^Revanche/),
      "Eliminação controversa": "Saiu cedo demais e quer justiça",
      "Redenção": `Merecia mais que o ${d.pos}º lugar`,
      "História inacabada": ac(/^Terminar/),
      "Campeã querida": "A campeã que o público ama",
      "Popularidade": "Uma das favoritas do público",
      "Talento": "Talento de sobra para a coroa",
      "Momentos marcantes": "Deixou momentos inesquecíveis",
    }[d.mot] || d.st[0]
  );
}
// 23.x · por que o público pede a volta dela: as razões do cálculo de pedido (a19Dem.parte), em ordem de peso,
// cada uma dita com os dados do jogo (popularidade, colocação, rivais, história, momentos, como ela saiu)
function as39PopRk(L) {
  const r = {};
  L.slice()
    .sort((a, b) => b.pop - a.pop)
    .forEach((d, i) => (r[d.k] = i + 1));
  return r;
}
function as39Razoes(d, g, prk, max) {
  if (!d) return [];
  const pn = d.n.split(" ")[0],
    E = (s) => as39Esc(s),
    mom = d.mom.filter((m) => m.includes(d.n) || m.includes(pn)).slice(-1)[0] || d.mom.slice(-1)[0],
    ult = g && g.e.slice().reverse().find((x) => x.re38),
    out = ult && (ult.re38.ev || []).find((e) => (e.k == "elim" || e.k == "as") && e.eu == "a" && e.o && !e.cut),
    saiu = out ? (out.k == "as" ? ` (foi escrita no batom por ${E(out.o.n.split(" ")[0])})` : ` (perdeu o lip sync para ${E(out.o.n.split(" ")[0])})`) : "",
    wins = g ? g.wins : 0,
    camp = g && g.e.filter(as39Venc),
    R = {
      "Popularidade": d.pop >= 55 && ["💗", "Popularidade", `${d.pop} de 100${prk && prk[d.k] ? ` (${prk[d.k] == 1 ? "a mais querida" : `a ${prk[d.k]}ª mais querida`} do Hall)` : ""}`],
      "Eliminação controversa": d.inj >= 0.45 && ["⚖️", "Saída polêmica", `o público achou injusta a eliminação dela${saiu}`],
      "Redenção": d.parte["Redenção"] > 0 && ["🔁", "Merecia mais", `nunca passou do ${d.pos}º lugar${wins ? `, mesmo com ${as39Pl(wins, "vitória", "vitórias")}` : ""}`],
      "Momentos marcantes": d.mom.length > 0 && ["📺", "Momento marcante", mom ? `“${E(mom)}”` : "deixou cenas que o público lembra"],
      "Rivalidade": d.riv.length > 0 && ["⚔️", "Rivalidade", `contas a acertar com ${E(d.riv[0])}${d.riv.length > 1 ? ` e mais ${d.riv.length - 1}` : ""}`],
      "História inacabada": !!d.arc && ["📖", "História inacabada", `“${E(d.arc)}” ficou sem final`],
      "Campeã querida": d.parte["Campeã querida"] > 0 && ["👑", "Campeã querida", `venceu ${camp && camp[0] ? snLbl(camp[0]) : "a temporada"} e o público quer ver de novo`],
      "Talento": d.tal >= 58 && ["🎤", "Talento", `habilidades de quem briga pela coroa (média ${d.tal})`],
    };
  const peso = { ...d.parte, "Popularidade": Math.max(0, (d.pop - 50) * 0.6), "Talento": Math.max(0, (d.tal - 55) * 0.8) };
  const L = Object.keys(R)
    .filter((k) => R[k])
    .sort((a, b) => (peso[b] || 0) - (peso[a] || 0))
    .slice(0, max || 3)
    .map((k) => R[k]);
  // o que segura o pedido: quem já voltou ao All Stars perde um pouco do apelo de novidade (a19Dem: -5 por volta)
  if (d.vezes > 0) L.push(["⏳", "Já voltou antes", `esteve em ${as39Pl(d.vezes, "All Stars", "All Stars")}, e parte do público quer ver caras novas`, "neg"]);
  return L;
}
const as39Nivel = (v) => (v >= 85 ? "altíssimo" : v >= 70 ? "alto" : v >= 50 ? "médio" : "baixo");
const as39Medidor = (d) => `<div class=as39-me><span>Pedido do público: <b>${as39Nivel(d.dem)}</b></span><span class=as39-br2><span style="width:${Math.max(4, Math.min(100, d.dem))}%"></span></span></div>`;
const as39RazH = (L) => (L.length ? `<ul class=as39-rz>${L.map(([ic, t, x, neg]) => `<li${neg ? " class=neg" : ""}><i>${ic}</i><span><b>${t}:</b> ${x}</span></li>`).join("")}</ul>` : "");
// a faixa do cartão: o melhor resultado da carreira dela
function as39Faixa(g) {
  const c = g.e.filter(as39Venc);
  if (c.length) return ["ouro", c.length > 1 ? `👑 ${c.length}x campeã` : `👑 Campeã · ${snLbl(c[0])}`];
  const f = g.e.filter((x) => !as39Exp(x) && x.pos != null).sort((a, b) => a.pos - b.pos)[0];
  if (f) return [+f.pos <= 4 ? "rosa" : "lilas", `${f.pos}º lugar · ${snLbl(f)}`];
  if (g.e.some(as39Exp)) return ["cinza", "🚫 Expulsa"];
  return ["lilas", snLbl(g.e[0])];
}
const as39Res = (x) => (as39Venc(x) ? "👑 Campeã" : as39Exp(x) ? "🚫 Expulsa" : x.pos != null ? `${x.pos}º lugar` : /Finalista/.test(x.pl || "") ? "Finalista" : "Eliminada");
function as39Cartao(g, D) {
  const q = g.last,
    on = SEL.includes(g.k),
    d = D[g.k],
    [fc, ft] = as39Faixa(g),
    cheio = !on && SEL.length >= 10;
  return `<article class="as39-c ${fc}${on ? " on" : ""}">
  <div class=as39-fx>${ft}</div>${d && d.dem >= 75 ? `<span class=as39-q title="O público pede muito a volta dela">🔥 pedida</span>` : ""}
  <div class=as39-av onclick="as39Ver('${g.k}')" title="Ver a história">${av({ ...hofLook(q), id: 900 }, 96, g.crowns ? 1 : 0)}</div>
  <b class=as39-n>${as39Esc(q.n)}</b>
  ${as39NumH(as39Num(g.e))}
  <div class=as39-bt><button type=button class="as39-pk${on ? " on" : ""}" ${cheio ? "disabled" : ""} onclick="tgK('${g.k}')">${on ? "✔ No elenco" : cheio ? "Elenco cheio" : "+ Escolher"}</button><button type=button class=as39-hb onclick="as39Ver('${g.k}')">📖 História</button></div></article>`;
}
// ---------- a história dela, numa janela por cima da tela ----------
function as39Ver(k) {
  AS39.m = k;
  const G = hofQ(),
    g = G[k];
  let m = document.getElementById("as39m");
  if (!g) return m && m.remove();
  if (!m) {
    m = document.createElement("div");
    m.id = "as39m";
    m.onclick = (e) => e.target == m && as39Fecha();
    document.body.appendChild(m);
  }
  let d = null;
  try {
    d = typeof a19Dem == "function" ? a19Dem().find((x) => x.k == k) : null;
  } catch (e) {}
  const q = g.last,
    on = SEL.includes(k),
    [fc, ft] = as39Faixa(g);
  // relações guardadas entre temporadas (rivais, amigas, romance)
  let rel = [];
  try {
    rel = Object.entries(relM())
      .filter(([kk]) => kk.split("|").includes(k))
      .map(([kk, e]) => [e.n[kk.split("|").find((x) => x != k)] || "?", e])
      .filter(([, e]) => e.riv || e.qq || (e.rom || 0) >= 70 || e.r > 600 || e.r < 200)
      .slice(0, 4)
      .map(([n, e]) => {
        const [ic, t] = relLab(e);
        return `<span>${ic} ${t} de <b>${as39Esc(n)}</b></span>`;
      });
  } catch (e) {}
  const temps = g.e
    .slice()
    .reverse()
    .map((x) => {
      const r = x.re38 || {},
        out = (r.ev || []).find((e) => (e.k == "elim" || e.k == "as") && e.eu == "a" && e.o && !e.cut),
        n = as39Num([x]),
        linhas = [];
      if ((r.wt || []).length) linhas.push(`🏆 Venceu ${r.wt.map((t) => `“${as39Esc(t)}”`).join(", ")}`);
      if (out) linhas.push(out.k == "as" ? `💄 Saiu pelo batom de ${as39Esc(out.o.n)}` : `💡 Saiu no lip sync contra ${as39Esc(out.o.n)}`);
      if ((x.aw || []).length) linhas.push(`🎖️ ${x.aw.map(as39Esc).join(" · ")}`);
      const trilha = (x.hr || []).some(Boolean) ? `<div class=as39-tk>${x.hr.map((p, e) => (p ? `<i class="p-${p}" title="Episódio ${e + 1}: ${LB[p] || p}">${LB[p] || p}</i>` : "")).join("")}</div>` : "";
      return `<li class="${as39Venc(x) ? "w" : ""}${x.as ? " as" : ""}"><header><b>${snLbl(x)}</b><span>${as39Res(x)}</span></header><p class=as39-mn>${as39Pl(n.v, "vitória", "vitórias")}${n.t != null ? ` · ${as39Pl(n.t, "top", "tops")} · ${as39Pl(n.b, "bottom", "bottoms")}` : ""}</p>${linhas.map((l) => `<p>${l}</p>`).join("")}${trilha}</li>`;
    })
    .join("");
  m.innerHTML = `<div class="as39-md ${fc}" role=dialog aria-modal=true aria-label="História de ${as39Esc(q.n)}"><button class=as39-x onclick=as39Fecha() aria-label=Fechar>✕</button>
  <div class=as39-mh>${av({ ...hofLook(q), id: 903 }, 110, g.crowns ? 1 : 0)}<div><span class=as39-fx>${ft}</span><h3>${as39Esc(q.n)}</h3>${q.c ? `<i>“${as39Esc(q.c)}”</i>` : ""}${as39NumH(as39Num(g.e))}</div></div>
  ${d ? `<div class=as39-pq><b>Por que o público quer ela de volta</b>${as39Medidor(d)}${as39RazH(as39Razoes(d, g, as39PopRk(a19Dem()), 5)) || `<p>“${as39Esc(as39Mot(d))}”</p>`}</div>` : ""}
  ${rel.length ? `<div class=as39-rl>${rel.join("")}</div>` : ""}
  <ol class=as39-ts>${temps}</ol>
  <div class=as39-ma><button class=btn ${!on && SEL.length >= 10 ? "disabled" : ""} onclick="tgK('${k}')">${on ? "✔ No elenco (tirar)" : "+ Escolher para o elenco"}</button></div></div>`;
}
function as39Fecha() {
  AS39.m = null;
  const m = document.getElementById("as39m");
  m && m.remove();
}
window.addEventListener("keydown", (e) => e.key == "Escape" && AS39.m && (e.stopPropagation(), as39Fecha()), true);
// elenco sugerido: as mais pedidas pelo público até completar 10
function as39Sugere() {
  try {
    const G = hofQ();
    a19Dem()
      .filter((d) => G[d.k])
      .forEach((d) => SEL.length < 10 && !SEL.includes(d.k) && SEL.push(d.k));
  } catch (e) {}
  allst();
}
allst = function () {
  INS = 0;
  scene("title");
  gm("full");
  const G = hofQ(),
    N = as39Elenco(),
    D = {};
  let DL = [];
  SEL = SEL.filter((k) => typeof k == "string" && G[k]);
  try {
    if (typeof a19Dem == "function") (DL = a19Dem().filter((d) => G[d.k])).forEach((d) => (D[d.k] = d));
  } catch (e) {}
  // temporadas terminadas, da mais nova para a mais antiga
  const TS = {};
  Object.values(G).forEach((g) => g.e.filter(as39Fim).forEach((x) => (TS[x.ss] = x)));
  const temps = Object.values(TS).sort((a, b) => (b.ss || 0) - (a.ss || 0)),
    campDe = (ss) => Object.values(G).find((g) => g.e.some((x) => x.ss == ss && as39Venc(x)));
  if (AS39.s != "all" && !TS[AS39.s]) AS39.s = "all";
  const pf = (AS39P.find((p) => p[0] == AS39.p) || AS39P[0])[2],
    foco = AS39.s == "all" ? null : +AS39.s,
    L = Object.values(G).filter((g) => pf(g, N) && (foco == null || g.e.some((x) => x.ss == foco))),
    pos = (g, ss) => {
      const x = g.e.find((y) => y.ss == ss);
      return !x ? 99 : as39Venc(x) ? 0 : as39Exp(x) ? 98 : x.pos != null ? +x.pos : 50;
    };
  // sem filtro, cada queen aparece na temporada mais recente dela; com filtro, o elenco inteiro da temporada
  const sec = foco != null ? temps.filter((t) => t.ss == foco) : temps;
  let corpo = sec
    .map((t) => {
      const l = L.filter((g) => foco != null || g.e.filter(as39Fim).slice(-1)[0]?.ss == t.ss).sort((a, b) => pos(a, t.ss) - pos(b, t.ss));
      if (!l.length) return "";
      return `<section class=as39-s><h3 class="${t.as ? "as" : ""}"><i></i><span>${snLbl(t)}</span><i></i></h3><div class=as39-g>${l.map((g) => as39Cartao(g, D)).join("")}</div></section>`;
    })
    .join("");
  if (!L.length) corpo = `<p class=as39-vz>Nenhuma queen por aqui. Tente outro filtro.</p>`;
  const PRK = as39PopRk(DL),
    sug = DL.slice(0, 6),
    sugH =
      sug.length && AS39.s == "all" && AS39.p == "all"
        ? `<section class=as39-sg><header><div><h3>✨ O público quer ver de volta</h3><p>As queens mais pedidas e o motivo de cada pedido, pelo que aconteceu nas temporadas delas.</p></div><button type=button class=btn onclick=as39Sugere() ${SEL.length >= 10 ? "disabled" : ""}>Completar o elenco com as sugestões</button></header><div class=as39-sl>${sug
            .map((d, n) => {
              const on = SEL.includes(d.k),
                g = G[d.k],
                [fc, ft] = as39Faixa(g);
              return `<article class="as39-si ${fc}${on ? " on" : ""}"><header><span class=as39-rk>${n + 1}º</span><span class=as39-sv onclick="as39Ver('${d.k}')" title="Ver a história">${av({ ...hofLook(g.last), id: 904 }, 56, d.crowns ? 1 : 0)}</span><div><b>${as39Esc(d.n)}</b><small>${ft}</small></div></header>${as39Medidor(d)}${as39RazH(as39Razoes(d, g, PRK, 3)) || `<p class=as39-rz0>“${as39Esc(as39Mot(d))}”</p>`}<div class=as39-bt><button type=button class="as39-pk${on ? " on" : ""}" onclick="tgK('${d.k}')" ${!on && SEL.length >= 10 ? "disabled" : ""}>${on ? "✔ No elenco" : "+ Escolher"}</button><button type=button class=as39-hb onclick="as39Ver('${d.k}')">📖 História</button></div></article>`;
            })
            .join("")}</div></section>`
        : "";
  const aba = (v, t, s) => `<button type=button class="as39-tab${AS39.s == v ? " on" : ""}" onclick="AS39.s='${v}';allst()"><b>${t}</b>${s ? `<small>${s}</small>` : ""}</button>`;
  A.innerHTML = `<div class=as39><h2>⭐ All Stars</h2><p class=sub>Escolha até 10 queens. As 2 melhores da semana disputam o lip sync e quem vence escolhe, com o batom, quem vai embora.</p>
  <div class=asbar><b>Elenco: ${SEL.length}/10</b><span class=asbar-av>${SEL.map((k) => (G[k] ? `<span onclick="tgK('${k}')" title="Tirar ${as39Esc(G[k].last.n)}">${av({ ...hofLook(G[k].last), id: 902 }, 34)}</span>` : "")).join("")}</span>${SEL.length ? `<button type=button class=as39-lp onclick="SEL=[];allst()">limpar</button>` : ""}<span style=flex:1></span><button class="btn sm ghost" onclick=window.title()>Voltar</button><button class=btn ${SEL.length ? "" : "disabled"} onclick="asGo()">Começar ▶</button></div>
  ${sugH}
  <nav class=as39-tabs>${aba("all", "Todas as temporadas", `${Object.keys(G).length} queens`)}${temps.map((t) => aba(t.ss, snLbl(t), campDe(t.ss) ? "👑 " + as39Esc(campDe(t.ss).last.n.split(" ")[0]) : "")).join("")}</nav>
  <div class=as39-fl>${AS39P.map(([k, l]) => `<button type=button class="as39-f${AS39.p == k ? " on" : ""}" onclick="AS39.p='${k}';allst()">${l}</button>`).join("")}</div>
  ${corpo}</div>`;
  if (AS39.m) as39Ver(AS39.m);
};
// marcar/desmarcar sem a lista pular de volta para o topo
const tgK = (k) => {
  const i = SEL.indexOf(k);
  i < 0 ? SEL.length < 10 && SEL.push(k) : SEL.splice(i, 1);
  let el = A;
  while (el && el.scrollHeight <= el.clientHeight + 1) el = el.parentElement;
  const se = document.scrollingElement,
    y = el ? el.scrollTop : 0,
    y2 = se ? se.scrollTop : 0;
  allst();
  if (el) el.scrollTop = y;
  if (se) se.scrollTop = y2;
};
function asGo(){const G=hofQ(),L=SEL.filter(k=>G[k]).map(k=>{const q={...G[k].last};delete q.hr;delete q.pos;delete q.aw;delete q.me;delete q.ul;q.uid=G[k].k.startsWith('n:')?G[k].k:q.uid;return q});SEL=[];pick(L,1)}
function qHistV(k,back){gm('full');const g=hofQ()[k];if(!g)return back=='allst'?allst():hofV();const q=g.last;
 A.innerHTML=`<h2>📜 Histórico</h2><div class=hsthd>${av({...q,id:901},110,g.crowns?1:0)}<div class=hsthd-t><b class=asc-n style=font-size:26px>${q.n}</b><span class=sm>${q.p||''}</span>${q.c?`<i class=sm>“${q.c}”</i>`:''}<div class=chips style=justify-content:flex-start>${g.crowns?`<span class=chip>👑 ${g.crowns} ${g.crowns==1?'coroa':'coroas'}</span>`:''}<span class=chip>⭐ ${g.wins} ${g.wins==1?'vitória':'vitórias'}</span><span class=chip>🎬 ${g.e.length} ${g.e.length>1?'temporadas':'temporada'}</span></div></div></div>
 ${g.e.slice().reverse().map(x=>{const w=(x.pl||'').includes('Venc');return`<div class="hst${x.as?' as':''}${w?' win':''}"><div class=hst-h><b>${snLbl(x)} ${tgTag(x)}</b><span class=chip>${posShort(x)}</span></div><div class=sm>${x.as?'⭐ All Stars':'Temporada clássica'} · ${x.wins||0} ${x.wins==1?'vitória':'vitórias'}${x.me?' · você jogou com ela':''}</div>${x.hr&&x.hr.some(Boolean)?`<div class=trk>${x.hr.map((p,e)=>p?`<span><span class="pill ${p}">${(LB[p]||p)}</span><small>ep${e+1}</small></span>`:'').join('')}</div>`:'<p class=sm>O desempenho semana a semana não foi salvo nesta temporada.</p>'}${(x.aw||[]).length?`<div class=chips style="justify-content:flex-start;margin-top:6px">${x.aw.map(a=>`<span class=chip>${a}</span>`).join('')}</div>`:''}</div>`}).join('')}
 <div class=c><button class=btn onclick="${back=='allst'?'allst()':'hofV()'}">Voltar</button></div>`}
{const hv0=hofV;hofV=function(){hv0();try{const G=hofQ(),byN={};Object.values(G).forEach(g=>g.e.forEach(x=>byN[x.n+'|'+x.ss]=g.k));A.querySelectorAll('.hofc').forEach(c=>{const n=(c.querySelector('b')||{}).textContent,h3=c.closest('.hofr')&&c.closest('.hofr').previousElementSibling,ss=h3&&/Temporada (\d+)/.exec(h3.textContent),k=byN[n+'|'+(ss?ss[1]:0)]||Object.values(G).find(g=>g.e.some(x=>x.n==n))?.k;if(!k)return;const g=G[k];c.style.cursor='pointer';c.onclick=()=>qHistV(k,'hof');if(g.e.length>1)c.insertAdjacentHTML('beforeend',`<span class=sm>🔁 ${g.e.length} temporadas</span>`)});A.querySelector('h2').insertAdjacentHTML('afterend','<p class=sm>Toque numa queen para ver o histórico completo dela.</p>')}catch(e){}}}

// ================= CRIADOR: estilizar a versão fora do drag =================
const CVK=[['ws','Cabelo'],['wc','Cor do cabelo'],['bg','Franja'],['bd','Barba'],['gf','Óculos'],['oc','Cor da roupa'],['op','Estampa da roupa'],['er','Brinco']],BDN=['Sem barba','Barba por fazer','Cavanhaque','Barba cheia'];
{const cv0=civO;civO=function(q){const o=cv0(q),qq=typeof q=='object'?q:Q[q];if(qq&&qq.cv)CVK.forEach(([k])=>{if(qq.cv[k]!=null)o[k]=qq.cv[k]});return o}}
TABS.push(['👤 Fora do drag',[]]);const CVT=TABS.length-1;
const cvc=(k,d)=>{CQ.cv=CQ.cv||{};const n=k=='bd'?4:OP[k][1].length,cur=civO(CQ)[k]|0;CQ.cv[k]=(((cur+d)%n)+n)%n;delete CQ.bio;cust()},cvs=(k,v)=>{CQ.cv=CQ.cv||{};CQ.cv[k]=v;cust()},cvr=()=>{delete CQ.cv;cust()};
{const cu0=cust;cust=function(first){cu0(first);if(CT!=CVT)return;const o=civO(CQ),b=idOf(CQ),opt=k=>{const n=k=='bd'?4:OP[k][1].length,v=((o[k]|0)%n+n)%n,lab=k=='bd'?BDN[v]:OP[k][1][v],col=k!='bd'&&String(OP[k][1][0])[0]=='#';
  return`<div class=cvc><span class=lb>${CVK.find(x=>x[0]==k)[1]}</span><div class=ctl><button class="btn sm" onclick="cvc('${k}',-1)">◀</button><span>${col?`<span class=sw style="background:${lab}"></span>`:lab} <small class=sm>${v+1}/${n}</small></span><button class="btn sm" onclick="cvc('${k}',1)">▶</button></div>${col?`<div class=sws>${OP[k][1].map((c,i)=>`<span class=sw onclick="cvs('${k}',${i})" style="background:${c};${v==i?'outline:3px solid #ffd24a;':''}"></span>`).join('')}</div>`:''}</div>`};
 A.insertAdjacentHTML('beforeend',`<div class=cvw><div class=cvp>${av({o:o},130)}<b class=asc-n>${b.nome||CQ.r}</b><span class=chip>${b.ident||''} · ${b.pron||''}</span><p class=sm>Assim ${CQ.n} aparece fora do drag: nas conversas, nos Bastidores e nas fichas. A pele é a mesma da queen; a identidade fica na aba Dados.</p><button class="btn sm ghost" onclick=cvr()>🎲 Voltar ao automático</button></div><div class=cvo>${CVK.map(([k])=>opt(k)).join('')}</div></div>`)}}

try{document.head.insertAdjacentHTML('beforeend',`<style>
.as39 .asbar-av>span{cursor:pointer}
.as39-lp{font:inherit;font-size:16px;color:#c9b8e8;background:none;border:0;text-decoration:underline;cursor:pointer}
.as39-sg{background:linear-gradient(135deg,#4a1076,#2a0845 60%);border:3px solid #000;box-shadow:0 0 0 2px var(--gd) inset,4px 4px 0 #000;padding:12px 14px;margin:6px 0 14px;text-align:left}
.as39-sg>header{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:10px}
.as39-sg>header>div{flex:1;min-width:220px}
.as39-sg h3{margin:0;color:var(--gd);font-size:14px;text-shadow:2px 2px 0 #000}
.as39-sg header p{margin:4px 0 0;font-size:18px;color:#d9c8f5}
.as39-sl{display:grid;grid-template-columns:repeat(auto-fill,minmax(350px,1fr));gap:10px}
.as39-si{--fx:#7b4cc2;display:flex;flex-direction:column;gap:7px;background:#14031fc0;border:2px solid #000;box-shadow:0 0 0 2px var(--fx) inset;padding:10px 12px}
.as39-si.ouro{--fx:#ffd24a}.as39-si.rosa{--fx:#ff2bd6}.as39-si.cinza{--fx:#888}
.as39-si.on{background:#3d1066d0;box-shadow:0 0 0 3px var(--gd) inset}
.as39-si>header{display:flex;align-items:center;gap:10px}
.as39-si>header>div{flex:1;min-width:0;display:flex;flex-direction:column;line-height:1.05}
.as39-si b{font-size:21px;color:#fff;font-weight:normal}.as39-si header small{font-size:16px;color:#d9c8f5}
.as39-rk{flex:none;font-family:'Press Start 2P',monospace;font-size:11px;color:var(--gd)}
.as39-sv{cursor:pointer;line-height:0}.as39-sv>*{width:56px!important;height:56px!important}
.as39-me{display:flex;flex-direction:column;gap:3px}
.as39-me span{font-size:16px;color:#c9b8e8}.as39-me span b{color:#ffb36b;font-size:16px}
.as39-br2{display:block;height:10px;background:#0009;border:2px solid #000}.as39-br2>span{display:block;height:100%;background:linear-gradient(90deg,#ff2bd6,#ffb36b)}
.as39-rz{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:4px}
.as39-rz li{display:flex;gap:7px;align-items:flex-start;font-size:17px;line-height:1.15;color:#e9dcff}
.as39-rz li i{flex:none;font-style:normal;width:20px;text-align:center}
.as39-rz b{color:#ffd9f4;font-size:17px;font-weight:normal}
.as39-rz li.neg{color:#a99bc4}.as39-rz li.neg b{color:#c9b8e8}
.as39-rz0{margin:0;font-size:17px;font-style:italic;color:#ffd9f4}
.as39-si .as39-bt{margin-top:auto}
.as39-tabs{display:flex;gap:8px;overflow-x:auto;padding:4px 2px 8px;margin:4px 0 2px}
.as39-tab{flex:none;display:flex;flex-direction:column;align-items:center;gap:2px;min-width:120px;font:inherit;color:#e9dcff;background:linear-gradient(#3a0f63,#22073a);border:3px solid #000;box-shadow:0 0 0 2px #6b3aa3 inset,3px 3px 0 #000;padding:7px 14px 6px;cursor:pointer}
.as39-tab b{font-family:'Press Start 2P',monospace;font-size:10px;font-weight:normal;letter-spacing:1px}
.as39-tab small{font-size:16px;color:#c9b8e8}
.as39-tab:hover{background:linear-gradient(#4a1680,#2b0a4a)}
.as39-tab.on{background:linear-gradient(#ffe27a,#e8a923);color:#2a0845;box-shadow:0 0 0 2px #fff6 inset,3px 3px 0 #000,0 0 18px #ffd24a66}
.as39-tab.on small{color:#4a1d00}
.as39-fl{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:4px 0 6px}
.as39-f{font:inherit;font-size:17px;color:#e9dcff;background:#14031fcc;border:2px solid #ffffff30;border-radius:20px;padding:1px 12px;cursor:pointer}
.as39-f:hover{border-color:#ffffff80}.as39-f.on{background:var(--pk);border-color:#fff;color:#fff}
.as39-s h3{display:flex;align-items:center;gap:14px;margin:26px 0 12px;color:var(--gd);font-size:18px;text-shadow:3px 3px 0 #000}
.as39-s h3 i{flex:1;height:4px;background:linear-gradient(90deg,transparent,var(--gd));box-shadow:0 2px 0 #000}
.as39-s h3 i:last-child{background:linear-gradient(90deg,var(--gd),transparent)}
.as39-s h3.as{color:#fff}.as39-s h3.as i{background:linear-gradient(90deg,transparent,var(--pk))}.as39-s h3.as i:last-child{background:linear-gradient(90deg,var(--pk),transparent)}
.as39-sub{margin:0 0 10px;text-align:center;color:#c9b8e8;font-size:18px;min-height:4px}.as39-sub b{color:var(--gd);font-weight:normal}
.as39-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:14px}
.as39-c{--fx:#7b4cc2;position:relative;display:flex;flex-direction:column;align-items:center;gap:7px;padding:0 10px 10px;text-align:center;background:radial-gradient(ellipse 70% 40% at 50% 30%,#ffffff26,transparent 70%),linear-gradient(#3b0f68,#1b0530);border:3px solid #000;box-shadow:0 0 0 2px var(--fx) inset,4px 4px 0 #000}
.as39-c.ouro,.as39-md.ouro{--fx:#ffd24a}.as39-c.rosa,.as39-md.rosa{--fx:#ff2bd6}.as39-c.cinza,.as39-md.cinza{--fx:#888}
.as39-c.on{background:radial-gradient(ellipse 70% 40% at 50% 30%,#ffd24a40,transparent 70%),linear-gradient(#4d1585,#260843);box-shadow:0 0 0 4px var(--gd) inset,4px 4px 0 #000,0 0 22px #ffd24a55}
.as39-fx{display:block;align-self:stretch;margin:0 -10px 2px;padding:5px 6px;background:var(--fx,#7b4cc2);color:#1a0430;font-size:17px;line-height:1;border-bottom:3px solid #000}
.as39-c.lilas .as39-fx,.as39-c.cinza .as39-fx,.as39-md.lilas .as39-fx,.as39-md.cinza .as39-fx{color:#fff}
.as39-q{position:absolute;top:32px;right:6px;font-size:14px;background:#ff6a00;color:#fff;border:2px solid #000;padding:0 5px}
.as39-av{line-height:0;cursor:pointer;filter:drop-shadow(3px 4px 0 #0008)}.as39-av>*{width:96px!important;height:96px!important}
.as39-n{font-size:23px;line-height:1;color:#fff;text-shadow:2px 2px 0 #000}
.as39-nm{display:flex;justify-content:center;gap:4px;align-self:stretch}
.as39-nm span{flex:1;display:flex;flex-direction:column;align-items:center;background:#0007;border:2px solid #000;padding:3px 2px 2px;font-size:14px;color:#c9b8e8;line-height:1}
.as39-nm b{font-family:'Press Start 2P',monospace;font-size:13px;font-weight:normal;color:#fff;margin-bottom:3px}
.as39-nm span:first-child b{color:var(--gd)}.as39-nm span:last-child b{color:#ff7a9a}
.as39-bt{display:flex;gap:6px;align-self:stretch;margin-top:auto}
.as39-pk,.as39-hb{flex:1;font:inherit;font-size:17px;border:2px solid #000;padding:4px 4px;cursor:pointer;box-shadow:2px 2px 0 #000}
.as39-pk{background:var(--pk);color:#fff}.as39-pk:hover{filter:brightness(1.15)}
.as39-pk.on{background:var(--gd);color:#2a0845}.as39-pk:disabled{background:#444;color:#aaa;cursor:default}
.as39-hb{background:#14031f;color:#e9dcff}.as39-hb:hover{background:#2a0845}
.as39-vz{margin:30px 0;text-align:center;font-size:20px;color:#c9b8e8}
#as39m{position:fixed;inset:0;z-index:300;background:#0a0112cc;display:flex;align-items:center;justify-content:center;padding:20px}
.as39-md{--fx:#7b4cc2;position:relative;width:min(620px,100%);max-height:100%;overflow:auto;background:linear-gradient(#34105a,#1b0530);border:3px solid #000;box-shadow:0 0 0 3px var(--fx) inset,6px 6px 0 #000;padding:16px 18px;text-align:left;color:#e9dcff;font-family:VT323,monospace}
.as39-x{position:absolute;top:8px;right:8px;font:inherit;font-size:20px;background:#14031f;color:#fff;border:2px solid #000;width:32px;height:32px;cursor:pointer}
.as39-mh{display:flex;gap:14px;align-items:center}
.as39-mh>div{flex:1;display:flex;flex-direction:column;gap:5px}
.as39-mh .as39-fx{margin:0;align-self:flex-start;padding:4px 8px;border:2px solid #000}
.as39-mh h3{margin:0;font-size:16px;color:#fff;text-shadow:2px 2px 0 #000}
.as39-mh i{font-size:18px;color:#c9b8e8}
.as39-pq{margin:12px 0 0;background:#ff2bd61a;border-left:5px solid var(--pk);padding:8px 10px;display:flex;flex-direction:column;gap:6px}
.as39-pq>b{font-size:17px;color:var(--pk);font-weight:normal}.as39-pq p{margin:0;font-size:20px;font-style:italic;color:#fff}
.as39-rl{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0 0}
.as39-rl span{font-size:17px;background:#14031f;border:2px solid #000;padding:1px 8px}.as39-rl b{font-weight:normal;color:#fff}
.as39-ts{list-style:none;margin:12px 0 0;padding:0 0 0 14px;border-left:3px solid #ffffff30;display:flex;flex-direction:column;gap:10px}
.as39-ts li{position:relative;background:#14031f99;border:2px solid #000;padding:8px 10px}
.as39-ts li::before{content:"";position:absolute;left:-23px;top:12px;width:12px;height:12px;background:var(--pk);border:2px solid #000}
.as39-ts li.w::before{background:var(--gd)}.as39-ts li.w{box-shadow:0 0 0 2px var(--gd) inset}
.as39-ts header{display:flex;justify-content:space-between;gap:8px;font-size:20px}.as39-ts header b{color:#fff;font-weight:normal}.as39-ts header span{color:var(--gd)}
.as39-ts p{margin:3px 0 0;font-size:17px;line-height:1.15}.as39-ts p.as39-mn{color:#c9b8e8}
.as39-tk{display:flex;flex-wrap:wrap;gap:3px;margin-top:6px}
.as39-tk i{font-style:normal;font-size:13px;padding:1px 5px;border:1px solid #000;background:#555;color:#fff}
.as39-tk .p-WIN{background:#e8a923;color:#000}.as39-tk .p-HIGH,.as39-tk .p-TOP,.as39-tk .p-TOP2{background:#3a8dde}.as39-tk .p-LOW{background:#a35d9a}.as39-tk .p-BOTTOM{background:#d43a5a}.as39-tk .p-ELIM,.as39-tk .p-EXP,.as39-tk .p-DES{background:#111}
.as39-ma{display:flex;justify-content:flex-end;gap:8px;flex-wrap:wrap;margin-top:14px}
.asgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:12px;margin:6px 0 10px}
.asc{position:relative;background:#2a0845;border:3px solid #000;box-shadow:4px 4px 0 #000;padding:12px 8px 10px;display:flex;flex-direction:column;align-items:center;gap:7px;cursor:pointer;text-align:center}
.asc:hover{background:#34105a}.asc.on{background:#3d1066;box-shadow:inset 0 0 0 4px var(--gd),4px 4px 0 #000}
.asc-ck{position:absolute;top:6px;right:6px;display:none;width:26px;height:26px;align-items:center;justify-content:center;background:var(--gd);color:#000;border:2px solid #000;font-size:18px}
.asc.on .asc-ck{display:flex}
.asc-n{display:block;font-size:21px;line-height:1.05}
.chips{display:flex;flex-wrap:wrap;gap:4px;justify-content:center}
.chip{background:#14031f;border:2px solid #000;padding:1px 7px;font-size:17px;white-space:nowrap;color:#fff!important;opacity:1!important;filter:none!important}
.asl{list-style:none;margin:0;padding:7px 0 0;width:100%;border-top:2px dashed #ffffff30;display:flex;flex-direction:column;gap:4px}
.asl li{display:flex;align-items:center;gap:6px;font-size:17px;text-align:left}
.tg{flex:none;font-family:'Press Start 2P','VT323',monospace;font-size:8px;padding:3px 5px;border:2px solid #000;line-height:1.3}
.tg.cl{background:var(--pk);color:#fff}.tg.as{background:var(--gd);color:#000}
.asbar{position:sticky;top:0;z-index:5;display:flex;align-items:center;gap:8px;flex-wrap:wrap;background:#14031fee;border:3px solid #000;box-shadow:4px 4px 0 #000;padding:6px 10px;margin:10px 0}
.asbar-av{display:flex;flex-wrap:wrap;gap:2px}
.ash{margin:16px 0 4px;color:var(--gd);text-align:left;font-size:22px}
.hsthd{display:flex;gap:14px;align-items:center;flex-wrap:wrap;background:#2a0845;border:3px solid #000;box-shadow:inset 0 0 0 3px var(--pk),5px 5px 0 #000;padding:12px;margin:10px 0}
.hsthd-t{display:flex;flex-direction:column;gap:5px;flex:1;min-width:180px;text-align:left}
.hst{background:#2a0845;border:3px solid #000;border-left:10px solid var(--pk);box-shadow:4px 4px 0 #000;padding:10px 12px;margin:12px 0;text-align:left}
.hst.as{border-left-color:var(--gd)}.hst.win{box-shadow:inset 0 0 0 3px var(--gd),4px 4px 0 #000}
.hst-h{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px}
.trk{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.trk>span{display:flex;flex-direction:column;align-items:center;gap:2px}.trk small{font-size:13px;opacity:.6}
.cvw{display:grid;grid-template-columns:minmax(190px,250px) 1fr;gap:12px;align-items:start;margin-top:10px}

.cvp{background:#2a0845;border:3px solid #000;box-shadow:inset 0 0 0 3px var(--pk),4px 4px 0 #000;padding:12px;display:flex;flex-direction:column;align-items:center;gap:7px;text-align:center}
.cvo{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:10px}
.cvc{background:#2a0845;border:3px solid #000;box-shadow:3px 3px 0 #000;padding:8px 10px;display:flex;flex-direction:column;gap:6px;text-align:left}
.cvc .lb{color:var(--gd);font-size:18px}
.cvc .ctl{display:flex;align-items:center;justify-content:space-between;gap:6px}.cvc .ctl>span{flex:1;text-align:center}
.cvc .sws{display:flex;flex-wrap:wrap;gap:3px}
</style>`)}catch(e){}

// ================= MEMÓRIA DE RELACIONAMENTOS ENTRE TEMPORADAS =================
const relM=()=>{try{return JSON.parse(localStorage.getItem('dsb_rel'))||{}}catch(e){return{}}},relSave=m=>{try{localStorage.setItem('dsb_rel',JSON.stringify(m))}catch(e){}};
const rpk=(a,b)=>a<b?a+'|'+b:b+'|'+a,uidOf=q=>q.uid||('n:'+q.n);
const relLab=e=>e.qq=='ally'?['🤝','aliadas']:e.qq=='enemy'?['🔥','inimigas']:(e.rom||0)>=70?['💘','romance']:e.riv?['⚔️','rivais']:e.r>800?['💖','parceiras']:e.r>600?['🙂','amigas']:e.r<200?['🔥','de mal']:['😐','colegas'];
function relStore(){try{if(!S||!S.rel||S.me==null)return;const m=relM(),me=Q[S.me],um=uidOf(me);
 Q.forEach(q=>{if(q.id==S.me||S.rel[q.id]==null)return;const uq=uidOf(q),k=rpk(um,uq),e=Object.assign({n:{},s:[]},m[k]||{});e.n[um]=me.n;e.n[uq]=q.n;e.pl=1;e.r=S.rel[q.id];e.rom=S.rom[q.id]||0;e.ally=!!S.ally[q.id];e.riv=S.riv===q.id;delete e.qq;e.s=[...new Set(e.s.concat(S.sn))];m[k]=e});
 [['pa','ally'],['pr','enemy']].forEach(([f,t])=>(S[f]||[]).forEach(([a,b])=>{if(Q[a]==null||Q[b]==null||a==S.me||b==S.me)return;const ua=uidOf(Q[a]),ub=uidOf(Q[b]),k=rpk(ua,ub),e=Object.assign({n:{},s:[]},m[k]||{});e.n[ua]=Q[a].n;e.n[ub]=Q[b].n;e.qq=t;e.s=[...new Set(e.s.concat(S.sn))];m[k]=e}));relSave(m)}catch(e){}}
function relLoad(){try{const m=relM(),me=Q[S.me],um=uidOf(me),msgs=[];let riv=null;
 Q.forEach(q=>{if(q.id==S.me)return;const e=m[rpk(um,uidOf(q))];if(!e||e.r==null)return;S.rel[q.id]=Math.round(500+(e.r-500)*.8);if((e.rom||0)>=40)S.rom[q.id]=Math.round(e.rom*.7);if(e.ally&&e.r>600)S.ally[q.id]=1;if((e.riv||e.r<200)&&riv==null){riv=q.id;S.rel[q.id]=Math.min(S.rel[q.id],170)}const [ic,t]=relLab(e);if(t!='colegas')msgs.push(`🔁 Reencontro: você e ${q.n} eram ${ic} ${t} na T${e.s.join(', T')}.`)});
 if(riv!=null){S.riv=riv;S.provN={}}
 const ids=Q.map(q=>q.id).filter(i=>i!=S.me);for(let x=0;x<ids.length;x++)for(let y=x+1;y<ids.length;y++){const a=ids[x],b=ids[y],e=m[rpk(uidOf(Q[a]),uidOf(Q[b]))];if(!e)continue;if(!e.qq&&e.r!=null)e.qq=(e.ally||e.r>780)?'ally':(e.riv||e.r<200)?'enemy':null;if(!e.qq)continue;const L=e.qq=='ally'?(S.pa=S.pa||[]):(S.pr=S.pr||[]);if(!L.some(p=>p.includes(a)&&p.includes(b)))L.push([a,b]);msgs.push(`${e.qq=='ally'?'🤝':'🔥'} ${Q[a].n} e ${Q[b].n} já se conhecem: eram ${e.qq=='ally'?'aliadas':'inimigas'} na T${e.s.join(', T')}.`)}
 msgs.slice(0,8).forEach(t=>lg(-1,t))}catch(e){}}
{const h0=hof;hof=function(w){h0(w);relStore()}}
{const st2=start;start=function(me){st2(me);relLoad()}}
// as queens lembram do passado nas conversas
{const f0=fala;fala=function(i){try{const e=relM()[rpk(uidOf(Q[S.me]),uidOf(Q[i]))];if(e&&e.r!=null&&Math.random()<.3){const me=nm1(S.me),T='T'+e.s[0];return e.riv||e.r<200?P([`Achou que eu tinha esquecido da ${T}, ${me}? Eu não esqueço.`,`De novo você? Dessa vez eu não perco.`,`A ${T} foi só o aquecimento, querida.`]):(e.rom||0)>=70?P([`Ainda penso naquele jantar da ${T}, ${me}…`,`Que bom te ver de novo. De verdade.`]):e.r>600?P([`${me}! Que saudade de você desde a ${T}!`,`Juntas de novo, amiga! Igual na ${T}.`]):P([`Lembro de você na ${T}, ${me}.`])}}catch(x){}return f0(i)}}
// ficha da queen mostra as relações guardadas
{const qh0=qHistV;qHistV=function(k,back){qh0(k,back);try{const m=relM(),L=Object.entries(m).filter(([kk])=>kk.split('|').includes(k)).map(([kk,e])=>{const o=kk.split('|').find(x=>x!=k)||k;return[e.n[o]||'?',e]});if(!L.length)return;const cs=A.querySelectorAll('.c'),c=cs[cs.length-1];(c||A).insertAdjacentHTML('beforebegin',`<div class=hst style="border-left-color:var(--pu)"><div class=hst-h><b>💞 Relações</b><span class=sm>guardadas entre temporadas</span></div><div class=chips style="justify-content:flex-start;margin-top:6px">${L.sort((a,b)=>(b[1].r||0)-(a[1].r||0)).map(([n,e])=>{const [ic,t]=relLab(e);return`<span class=chip>${ic} ${t} · ${n} <small>(T${e.s.join(', T')})</small></span>`}).join('')}</div></div>`)}catch(e){}}}
// se a disputa chega a 3 queens no meio da temporada (expulsão, desistência…), o próximo episódio já é a Grande Final
const finChk=()=>{try{if(S&&!S.fn&&S.t4ep!==S.ep&&typeof syTop4=="function")syTop4()}catch(e){}if(S&&!S.fn&&S.ep>0&&S.qs.length<=(S.top4&&!S.as?4:3))S.fn=1};
['werk','mini','maxi'].forEach(f=>{const o=window[f];window[f]=function(){finChk();return o.apply(this,arguments)}});
{const e0=expel;expel=function(i,w){e0(i,w);finChk()}}
