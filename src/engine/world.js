// ---------- MOTOR ----------
function gsize(){const c=G.cv,r=c.getBoundingClientRect(),dp=window.devicePixelRatio||1,W=Math.max(1,Math.round(r.width*dp)),H=Math.max(1,Math.round(r.height*dp));if(c.width!=W||c.height!=H){c.width=W;c.height=H}G.dpr=dp;/* 3.7.1: escala base depende SÓ do tamanho da tela (antes dependia da altura do painel de texto, que muda a cada tela: o palco pulava de tamanho) */G.sc=Math.max(2,Math.floor(Math.min(W/326,H/212)));G.vw=W/G.sc;G.vh=H/G.sc}
function gInit(){if(G.init)return;G.init=1;G.cv=$('#gcv');G.X=G.cv.getContext('2d');
G.cv.addEventListener('pointerdown',e=>{if(!WD||wblk())return;const r=G.cv.getBoundingClientRect(),lx=((e.clientX-r.left)*G.dpr+G.ox)/(G.scz||G.sc),ly=((e.clientY-r.top)*G.dpr+G.oy)/(G.scz||G.sc);e.preventDefault();if(WD.cfg.tap){WD.cfg.tap(lx,ly,WD);return}if(WD.ctrl&&WD.me)wtap(WD,lx,ly)});
document.querySelectorAll('#tctl .tpad button').forEach(b=>{const k=b.dataset.k,on=e=>{e.preventDefault();KEY[k]=1},off=()=>{delete KEY[k]};b.addEventListener('pointerdown',on);b.addEventListener('pointerup',off);b.addEventListener('pointerleave',off);b.addEventListener('pointercancel',off)});
const tb=$('#tctl .tbtn');if(tb)tb.addEventListener('pointerdown',e=>{e.preventDefault();wuse()});
let lt=performance.now();const tk=ts=>{requestAnimationFrame(tk);const dt=Math.max(0,Math.min(.05,(ts-lt)/1000));lt=ts;try{gsize();if(WD)wupd(WD,dt);gdraw(dt)}catch(err){console.error(err)}if((G.ht=(G.ht||0)+dt)>.5){G.ht=0;hudR()}};requestAnimationFrame(tk)}
function world(cfg){gInit();const C=cfg.cols||20,Rw=cfg.rows||12,w=C*TS,h=Rw*TS,bg=document.createElement('canvas');bg.width=w;bg.height=h;
const W={bg,C,R:Rw,w,h,sol:new Uint8Array(C*Rw),props:cfg.props||[],ents:[],parts:[],t:0,cfg,near:null,goal:null,msg:null,flash:0,ctrl:!cfg.cine};
W.block=(x,y,ww,hh)=>{for(let j=y;j<y+hh;j++)for(let i=x;i<x+ww;i++)if(i>=0&&j>=0&&i<C&&j<Rw)W.sol[j*C+i]=1};
const B=bg.getContext('2d');B.imageSmoothingEnabled=false;if(cfg.bg)cfg.bg(B,W);
const old=(cfg.key&&WC[cfg.key])||{};
// 3.7: nos minigames a entidade é a MESMA que o jogo guardou (antes era copiada e o jogo animava a cópia: queen parada no salto, sem virar no paparazzi)
(cfg.ents||[]).forEach(e=>{const E=cfg.kind=='game'?Object.assign(e,Object.assign({dir:0,path:[],ft:R(0,1),mov:0},e)):Object.assign({dir:0,path:[],ft:R(0,1),mov:0},e),p=old[e.id];if(p&&!e.fixed){E.x=p.x;E.y=p.y;E.dir=p.dir}if(E.x==null){const t=rndFree(W,E.zone)||[10,8];E.x=t[0]*TS+8;E.y=t[1]*TS+11}W.ents.push(E)});
W.me=W.ents.find(e=>e.me)||null;WD=W;G.snap=1;for(const k in KEY)delete KEY[k];return W}
function scene(k,o,force){const key=k+JSON.stringify(o||{});if(!force&&key==SCN&&WD)return;SCN=key;(SCENES[k]||SCENES.title)(o||{})}
const tOf=(W,x,y)=>[Math.max(0,Math.min(W.C-1,Math.floor(x/TS))),Math.max(0,Math.min(W.R-1,Math.floor((y-2)/TS)))];
const free=(W,x,y)=>{for(const [ax,ay] of [[x-4,y-3],[x+4,y-3],[x-4,y],[x+4,y]]){if(ax<1||ay<1||ax>W.w-1||ay>W.h-1)return false;if(W.sol[Math.floor(ay/TS)*W.C+Math.floor(ax/TS)])return false}return true};
function bfs(W,sx,sy,tx,ty){const C=W.C,Nn=C*W.R,prev=new Int32Array(Nn).fill(-1),s=sy*C+sx,t=ty*C+tx;if(W.sol[t])return null;const q=[s];prev[s]=s;for(let i=0;i<q.length;i++){const c=q[i];if(c==t)break;const x=c%C,y=(c/C)|0;for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=C||ny>=W.R)continue;const n=ny*C+nx;if(W.sol[n]||prev[n]>=0)continue;prev[n]=c;q.push(n)}}if(prev[t]<0)return null;const p=[];for(let c=t;c!=s;c=prev[c])p.unshift([(c%C)*TS+8,((c/C)|0)*TS+11]);return p}
function nearFree(W,tx,ty,me){const ok=(x,y)=>x>=0&&y>=0&&x<W.C&&y<W.R&&!W.sol[y*W.C+x];if(ok(tx,ty))return[tx,ty];let best=null,bd=1e9;for(let r=1;r<=3&&!best;r++)for(let y=ty-r;y<=ty+r;y++)for(let x=tx-r;x<=tx+r;x++){if(!ok(x,y))continue;const dd=Math.hypot(x*TS+8-me.x,y*TS+11-me.y);if(dd<bd){bd=dd;best=[x,y]}}return best}
function rndFree(W,z){z=z||[0,0,W.C-1,W.R-1];for(let k=0;k<40;k++){const x=Math.floor(R(z[0],z[2]+1)),y=Math.floor(R(z[1],z[3]+1));if(x>=0&&y>=0&&x<W.C&&y<W.R&&!W.sol[y*W.C+x])return[x,y]}return null}
const dRect=(x,y,p)=>Math.hypot(Math.max(p.x-x,0,x-(p.x+p.w)),Math.max(p.y-y,0,y-(p.y+p.h)));
const inR=(W,me,t)=>t.q?Math.hypot(t.x-me.x,(t.y-me.y)*1.3)<22:dRect(me.x,me.y-3,t)<(t.rr||10);
function fol(e,dt,sp){if(!e.path.length){e.mov=0;return}const [tx,ty]=e.path[0],dx=tx-e.x,dy=ty-e.y,dd=Math.hypot(dx,dy);if(dd<1){e.x=tx;e.y=ty;e.path.shift();if(!e.path.length&&e.fd!=null)e.dir=e.fd;return}const s=Math.min(dd,sp*dt);e.x+=dx/dd*s;e.y+=dy/dd*s;e.mov=1;e.dir=Math.abs(dx)>Math.abs(dy)?(dx<0?1:2):(dy<0?3:0)}
function mv(W,e,dx,dy){if(free(W,e.x+dx,e.y))e.x+=dx;if(free(W,e.x,e.y+dy))e.y+=dy;e.mov=1;e.dir=Math.abs(dx)>Math.abs(dy)?(dx<0?1:2):(dy<0?3:0)}
function wtap(W,x,y,re){const me=W.me;if(!me)return;let tg=null;if(!re){for(const e of W.ents)if(e!=me&&e.use&&!e.hid&&Math.abs(x-e.x)<10&&y>e.y-46&&y<e.y+3)tg=e;if(!tg)for(const p of W.props)if(p.use&&x>=p.x&&x<p.x+p.w&&y>=p.y&&y<p.y+p.h)tg=p;if(tg&&inR(W,me,tg)){wdo(W,tg);return}W.gtry=0}else tg=W.goal;
let tt=tg?(tg.q?tOf(W,tg.x,tg.y):tOf(W,tg.x+tg.w/2,tg.y+tg.h/2)):tOf(W,x,y);tt=nearFree(W,tt[0],tt[1],me);if(!tt)return;const p=bfs(W,...tOf(W,me.x,me.y),tt[0],tt[1]);if(!p)return;me.path=p;W.goal=tg;const l=p[p.length-1]||[me.x,me.y];W.mark={x:l[0],y:l[1],t:.7}}
function wdo(W,t,tap){for(const k in KEY)delete KEY[k];W.goal=null;if(W.me)W.me.path=[];if(tap&&t&&t.confirm)return;if(t&&t.use)t.use(t)}
function wuse(){if(!WD||wblk())return;const W=WD;if(W.cfg.onE){W.cfg.onE(W);return}if(W.near)wdo(W,W.near)}
function wmsg(t){if(WD){WD.msg={t,u:WD.t+2.8}}}
function goTo(i){sideClose();const W=WD;if(!W||!W.me)return;const e=W.ents.find(x=>x.id===i);if(e)wtap(W,e.x,e.y-10)}
function wupd(W,dt){W.t+=dt;const me=W.me,cfg=W.cfg,blk=wblk();if(W.msg&&W.t>W.msg.u)W.msg=null;if(W.mark)W.mark.t-=dt;if(W.flash>0)W.flash-=dt;
if(me&&W.ctrl&&!blk){const dx=(KEY.arrowright||KEY.d?1:0)-(KEY.arrowleft||KEY.a?1:0),dy=(KEY.arrowdown||KEY.s?1:0)-(KEY.arrowup||KEY.w?1:0);if(dx||dy){me.path=[];W.goal=null;const l=Math.hypot(dx,dy),sp=cfg.spd||70;mv(W,me,dx/l*sp*dt,dy/l*sp*dt)}else{fol(me,dt,cfg.spd||70);if(!me.path.length&&W.goal){if(inR(W,me,W.goal))wdo(W,W.goal,1);else if(W.goal.q&&(W.gtry=(W.gtry||0)+1)<4)wtap(W,0,0,1);else W.goal=null}}}else if(me)me.mov=0;
W.ents.forEach(e=>{e.ft+=dt;if(e.fade){e.alpha=Math.max(0,(e.alpha==null?1:e.alpha)-dt*e.fade)}if(e.auto){e.auto(e,dt,W);return}if(e==me)return;if(e.wander){if(blk){e.mov=0;return}if(!e.path.length){e.mov=0;e.wt=(e.wt==null?R(.5,3):e.wt)-dt;if(e.wt<=0){e.wt=R(2,6);const tg=(cfg.wtarget&&Math.random()<.6?cfg.wtarget(e):null)||rndFree(W,e.zone),p=tg&&bfs(W,...tOf(W,e.x,e.y),tg[0],tg[1]);if(p)e.path=p.slice(0,8)}}else fol(e,dt,30)}else fol(e,dt,e.spd||40)});
if(cfg.tick)cfg.tick(W,dt);
for(let i=W.parts.length-1;i>=0;i--){const p=W.parts[i];p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=(p.g||0)*dt;p.l-=dt;if(p.l<=0)W.parts.splice(i,1)}
if(me&&W.ctrl){let best=null,bd=99;W.ents.forEach(e=>{if(e==me||!e.use||e.hid)return;const dd=Math.hypot(e.x-me.x,(e.y-me.y)*1.3);if(dd<22&&dd<bd){bd=dd;best=e}});W.props.forEach(p=>{if(!p.use)return;let dd=dRect(me.x,me.y-3,p);if(dd<(p.rr||10)&&p.mk)dd=-1;if(dd<(p.rr||10)&&dd<bd){bd=dd;best=p}});if(best!=W.near){W.near=best;cfg.onNear&&cfg.onNear(best)}}
if(cfg.key){const o={};W.ents.forEach(e=>o[e.id]={x:e.x,y:e.y,dir:e.dir});WC[cfg.key]=o}}
const confetti=(W,n,x0,x1,y0)=>{for(let i=0;i<n;i++)W.parts.push({x:R(x0==null?0:x0,x1==null?W.w:x1),y:y0==null?R(-10,0):y0,vx:R(-12,12),vy:R(18,40),c:P(['#ff2bd6','#ffd24a','#3ddc97','#4a8cff','#ffffff','#ff7a00']),l:R(3,6),k:1})};
function hintTxt(W){const now=performance.now();if(W.msg)return W.msg.t;if(TOAST&&now<TOAST.u)return TOAST.t;if(W.near){const l=typeof W.near.label=='function'?W.near.label():W.near.label;return(TOUCH?'Toque em E · ':'E · ')+l}return(typeof W.cfg.hint=='function'?W.cfg.hint():W.cfg.hint)||''}
