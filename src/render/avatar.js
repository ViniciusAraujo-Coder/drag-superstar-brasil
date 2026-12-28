function px(q,md){md=md||0;const o=q.o||(q.o=ro()),key=Object.keys(OP).map(k=>o[k]|0).join('.')+'|'+(o.bd|0)+(o.civ?'c':'')+(o.fem?'f':'')+'|m7|'+md;if(PXC[key])return PXC[key];
const cv=document.createElement('canvas');cv.width=cv.height=56;try{const d=pxDraw(o,md,key),X=cv.getContext('2d'),id=X.createImageData(56,56);for(let i=0;i<d.length;i++)id.data[i]=d[i];X.putImageData(id,0,0)}catch(e){console.error('retrato',e)}return PXC[key]=cv.toDataURL()}
function pxDraw(o,md,key){
const I=k=>{const n=OP[k][1].length;return(((o[k]|0)%n)+n)%n},V=k=>OP[k][1][I(k)];
const civ=!!o.civ,fem=!civ||!!o.fem,drag=!civ,man=civ&&!fem;
const VEC=['#ff5fae','#b04aff','#ff8a3d','#ffc83a','#22d6a6','#3a9aff','#8a3cff','#ff2b6a','#ff9bd0','#7a3ac0','#ffd24a','#3ddc97'];
const sk=o._k||V('k'),hc=V('wc'),oc=V('oc'),ic=V('ic'),bk=V('bk'),ec=drag?o._ec||VEC[I('ec')]:V('ec');// 8.0: _k/_ec/_lc = cores livres (a make do ateliê pinta no próprio retrato)

const ws=I('ws'),wt=ws==10||ws==3?1:I('wt'),bgs=ws==9||ws==16?1:I('bg'),fs=I('fs'),et=I('et'),ez=I('ez'),bw=I('bw'),ns=I('ns'),ls=I('ls'),bl=I('bl'),frk=I('fr'),er=I('er'),nk=civ?0:I('nk'),ac=civ||typeof cabelo28=='function'?0:I('ac'),op=I('op'),nl=I('nl'),bp=I('bp'),pad=civ?0:I('sh'),gf=I('gf'),mk=civ?0:I('mk'),cw=civ?0:I('cw'),bd=(o.bd|0)%4;
const N=56,CX=27.5,KL='#14060e',gold='#ffcf3a',goldD='#c0841a',goldL='#fff2a8';
let seed=7;for(const c of key)seed=(seed*31+c.charCodeAt(0))>>>0;const hh=(a,b)=>{let h=(Math.imul(a+11,73856093)^Math.imul(b+7,19349663)^seed)>>>0;h=Math.imul(h^(h>>>13),1274126177)>>>0;return((h^(h>>>16))>>>0)%1000};
const S=[mixc(sk,'#2a0818',.62),mixc(sk,'#5a1a30',.33),mixc(sk,'#8a3040',.16),sk,mixc(sk,'#fff4e8',.3)];
const H=[mixc(hc,'#0a0210',.78),mixc(hc,'#1a0626',.5),mixc(hc,'#2a0b36',.26),hc,mixc(hc,'#fff6dc',.34),mixc(hc,'#ffffff',.66)];
const H2=[mixc(ec,'#0a0210',.78),mixc(ec,'#1a0626',.5),mixc(ec,'#2a0b36',.26),ec,mixc(ec,'#fff6dc',.34),mixc(ec,'#ffffff',.66)];
const Cl=[mixc(oc,'#0a0210',.7),mixc(oc,'#2a0b36',.34),oc,mixc(oc,'#ffffff',.34),mixc(oc,'#ffffff',.78)];
const lc=man?S[1]:civ?mixc(V('lc'),sk,.3):o._lc||V('lc'),LD=mixc(lc,KL,.42),LD2=mixc(lc,KL,.65),LL=mixc(lc,'#ffffff',.48);
const COL=new Array(N*N).fill(null),REG=new Uint8Array(N*N),SUB=new Int16Array(N*N).fill(-1);
const put=(x,y,c,r,s)=>{x=Math.round(x);y=Math.round(y);if(x<0||y<0||x>=N||y>=N)return;const p=y*N+x;COL[p]=c;REG[p]=c==null?0:r;SUB[p]=s==null?-1:s};
const at=(x,y)=>x<0||y<0||x>=N||y>=N?0:REG[y*N+x];
const ellF=(cx,cy,rx,ry)=>(u,v)=>((u-cx)/rx)**2+((v-cy)/ry)**2<=1;
const MX=p=>p.map(([x,y])=>[55-x,y]);
// ---- rosto ----
const FB={13:22,14:20,15:18,16:17};for(let y=17;y<=32;y++)FB[y]=16;
Object.assign(FB,[{33:17,34:17,35:18,36:19,37:20,38:21,39:23,40:25},{33:16,34:16,35:17,36:18,37:19,38:20,39:22,40:24},{33:16,34:16,35:16,36:17,37:18,38:19,39:21,40:23},{32:17,33:17,34:18,35:19,36:20,37:21,38:22,39:24,40:26},{33:16,34:17,35:17,36:18,37:19,38:20,39:21,40:23,41:25},{15:19,16:18,17:17,18:17,30:16,31:17,32:17,33:18,34:18,35:19,36:20,37:21,38:22,39:24,40:26}][fs]);
const CHIN=Math.max(...Object.keys(FB).map(Number)),inFace=(x,y)=>FB[y]!=null&&x>=FB[y]&&x<=55-FB[y];
// ---- mechas ----
const LOCKS=[];let LID=0;
const lock=(pts,w0,w1,layer,opt)=>{LOCKS.push(Object.assign({pts,w0,w1,layer,id:LID++},opt||{}))};
const curl=(cx,cy,r,layer,opt)=>{LOCKS.push(Object.assign({curl:[cx,cy,r],layer,id:LID++},opt||{}))};
const both=(pts,w0,w1,layer,opt)=>{lock(pts,w0,w1,layer,opt);lock(MX(pts),w0,w1,layer,opt)};
const wav=(pts,a,f,ph)=>pts.map(([x,y],i)=>[x+(i>1?Math.sin(y*f+ph)*a:0),y]);
const W1=wt==1?1.3:0;
let UNDER=null,TOP=6,NOBG=0,SPLIT=0,DECO=null;
const longSide=(end,inC)=>{const e=end,c=inC?2:0;
 both(wav([[23,6],[15,11],[11,22],[10,34],[10,e-6],[11+c,e]],W1,.5,0),6,4.5,1);
 both(wav([[19,9],[12,17],[9,28],[8,40],[9,e-2]],W1,.5,1),5,3.5,1);
 both(wav([[25,4],[17,8],[12,15],[11,26],[12,36],[13,e-4],[14+c,e]],W1,.45,.5),5,3.5,6,{shine:1});
 both(wav([[26,4],[19,7],[15,13],[14,22],[14,32],[15,e-8],[16+c,e-2]],W1,.45,2),4.5,3.5,6,{shine:1})};
switch(ws){
case 0:UNDER=(u,v)=>ellF(CX,21,15.5,15.5)(u,v)||(v>21&&v<52&&Math.abs(u-CX)<16);TOP=5;longSide(53);break;
case 1:UNDER=(u,v)=>ellF(CX,20,15.5,15)(u,v)||(v>20&&v<38&&Math.abs(u-CX)<15.5);TOP=5;longSide(39,1);break;
case 2:{UNDER=(u,v)=>ellF(CX,23,20,20)(u,v)&&v<46;TOP=3;for(let a=0;a<26;a++){const t=Math.PI*(0.95+a/25*1.1),r=17.5,cx=CX+Math.cos(t)*r*1.08,cy=23+Math.sin(t)*r;if(cy<46)curl(cx,cy,4.6,1)}for(let k=0;k<7;k++){const yy=26+k*3;curl(10.5-k%2,yy,4,1);curl(45+k%2,yy,4,1)}both([[25,4],[17,7],[13,13],[12,21]],5,3.5,6,{shine:1});break}
case 3:{UNDER=(u,v)=>ellF(CX,20,21.5,20)(u,v)&&v<40;TOP=0;let k=0;for(let y=1;y<41;y+=3.4)for(let x=4+((k++)%2)*1.9;x<52;x+=3.8){if(ellF(CX,20,20,19)(x,y)&&!(y>14&&Math.abs(x-CX)<11.5))curl(x+((hh(x|0,y|0)%3)-1)*.4,y,2.6,1)}for(let x=17;x<=38;x+=3.6)curl(x,13+Math.abs(x-CX)*.08,2.6,6);break}
case 4:UNDER=(u,v)=>ellF(CX,20,13.5,13.5)(u,v)&&v<26;TOP=0;curl(CX,5,5.5,1,{shine:1});curl(CX-4,6,3.2,1);curl(CX+4,6,3.2,1);both([[17,22],[16,15],[20,10],[26,8]],4.5,4,6,{shine:1});both([[20,16],[22,11],[27,9]],4,3,6);break;
case 5:UNDER=(u,v)=>(ellF(CX,13,14.5,13)(u,v)||(v>13&&v<27&&Math.abs(u-CX)<14))&&v>0;TOP=0;both([[16,26],[14,16],[17,6],[25,1],[30,2]],6,5,1,{shine:1});both([[19,22],[18,13],[22,6],[28,4]],5,4,6,{shine:1});break;
case 6:UNDER=(u,v)=>ellF(CX,21,13,13)(u,v)&&v<16;TOP=-1;[[CX,16,CX,0],[CX-2.5,17,CX-4,3],[CX+2.5,17,CX+4,3]].forEach(([a,b,c,d],k)=>lock([[a,b],[(a+c)/2,(b+d)/2+1],[c,d]],5,1.2,6,{shine:k==0}));break;
case 7:UNDER=(u,v)=>ellF(CX,20,14.5,14)(u,v)&&v<25;TOP=5;lock([[38,8],[30,6],[22,7],[17,12],[16,20]],6,4,6,{shine:1});lock([[36,12],[30,10],[24,11],[20,16]],4.5,3,6);lock([[40,10],[39,18],[39,23]],4.5,3.5,6);lock([[15,14],[15,20],[16,25]],4,3,6);break;
case 8:UNDER=(u,v)=>ellF(CX,21,15,15)(u,v)&&v<30;TOP=5;both([[26,5],[19,7],[15,13],[14,22]],5,4.5,6,{shine:1});both([[22,6],[16,10],[13,17],[12,24]],4.5,4,6);[11.5,14.5].forEach(bx=>{for(let y=24;y<55;y+=2.2){const off=(Math.floor(y/2.2)%2?.7:-.7);curl(bx+off,y,1.7,1,{braid:1});curl(55-bx-off,y,1.7,1,{braid:1})}});break;
case 9:UNDER=(u,v)=>ellF(CX,20,16,15.5)(u,v)||(v>20&&v<37&&Math.abs(u-CX)<16);TOP=5;both([[24,4],[16,8],[12,16],[11,27],[11,36]],5.5,5,1,{blunt:1});both([[26,4],[19,7],[15,14],[15,25],[15,35]],4.5,4.5,6,{shine:1,blunt:1});break;
case 10:{UNDER=(u,v)=>ellF(CX,24,20,22)(u,v)||(v>24&&v<54&&Math.abs(u-CX)<19.5);TOP=2;let k=0;for(let y=3;y<55;y+=3.6)for(let x=7+((k++)%2)*1.9;x<49;x+=3.8){if(UNDER(x,y)&&!(y>11&&Math.abs(x-CX)<12.5))curl(x,y,2.9,1)}for(let y=12;y<52;y+=3.6){curl(14.5,y,2.8,6);curl(41,y+1.8,2.8,6)}both([[25,4],[18,7],[15,12]],5,4,6);break}
case 12:{UNDER=(u,v)=>ellF(CX,21,16.5,16)(u,v)||(v>21&&v<48&&Math.abs(u-CX)<17.5);TOP=4;const wv=(pts,ph)=>wav(pts,2.2,.42,ph);
 lock(wv([[24,5],[16,10],[12,20],[11,32],[12,44]],0),6,4.5,1);lock(wv([[30,5],[39,10],[44,20],[45,32],[44,46]],1),7,5,1);
 lock(wv([[25,4],[18,8],[14,15],[13,25],[14,36],[15,46]],.5),5,4,6,{shine:1});lock(wv([[22,4],[30,6],[38,11],[42,20],[42,32],[41,46]],2),6,4.5,6,{shine:1});
 lock([[21,5],[28,9],[34,15],[38,22]],6,4,6,{shine:1});lock([[24,7],[30,12],[35,19]],3.5,2.5,6);break}
case 13:UNDER=(u,v)=>ellF(CX,20,14,13.5)(u,v)&&v<24;TOP=0;both([[18,22],[16,14],[20,8],[27,5]],4.5,4,6,{shine:1});both([[21,16],[23,10],[27.5,7]],4,3,6);lock([[CX,4],[33,0],[42,2],[47,10],[48,22],[46,34],[47,42]],7,3,1,{shine:1});lock([[CX,4],[30,1],[38,3],[43,12],[44,26]],4,2,1);curl(CX,4,2.6,6);break;
case 14:UNDER=(u,v)=>ellF(CX,20,14.5,14)(u,v)&&v<24;TOP=5;both([[27.5,5],[21,7],[16,12],[15,19]],5,4,6,{shine:1});both([[12,16],[8,22],[7,30],[8,38],[10,44]],6,3,6,{shine:1});both([[13,17],[10,26],[11,36]],3.5,2.5,6);[[13,16],[42,16]].forEach(([x,y])=>{curl(x,y,1.8,6)});break;
case 15:{UNDER=(u,v)=>ellF(CX,21,24,22)(u,v)&&v<44;TOP=-1;for(let k=0;k<11;k++){const a=Math.PI*(1.05+k*.09),x1=CX+Math.cos(a)*23,y1=21+Math.sin(a)*22;lock([[CX+Math.cos(a)*6,14+Math.sin(a)*4],[CX+Math.cos(a)*15,18+Math.sin(a)*14],[x1,y1]],6,4,1,{shine:k%2==0})}for(let k=0;k<5;k++){lock([[14-k*.5,24+k*4],[7-k*.3,28+k*4]],5,3,1);lock([[41+k*.5,24+k*4],[48+k*.3,28+k*4]],5,3,1)}both([[27,3],[19,5],[14,11],[13,19]],5.5,4,6,{shine:1});break}
case 16:UNDER=(u,v)=>ellF(CX,20,16,15.5)(u,v)||(v>20&&v<47&&Math.abs(u-CX)<16.5);TOP=5;both([[24,4],[16,8],[12,16],[11,28],[11,46]],5.5,5,1,{blunt:1});both([[26,4],[19,7],[15,14],[15,28],[15,45]],4.5,4.5,6,{shine:1,blunt:1});break;
case 17:UNDER=(u,v)=>ellF(CX,20,14.5,14)(u,v)||(v>20&&v<44&&Math.abs(u-CX)<15);TOP=0;[[17,6],[38,6]].forEach(([x,y])=>{curl(x,y,6,1,{shine:1});curl(x-2,y-1,3,1);curl(x+2,y+2,3,1)});both([[26,5],[19,8],[15,14],[14,24],[14,34],[15,43]],4.5,3.5,6,{shine:1});both([[23,6],[17,12],[12,22],[11,34]],4,3,6);break;
default:if(typeof hair27=='function'&&ws>=HAIR27){const R=hair27(ws,{lock,curl,both,wav,longSide,ellF,CX,hh,MX});UNDER=R.U;TOP=R.T;NOBG=R.nb|0;SPLIT=R.split|0;DECO=R.deco||null;break}UNDER=(u,v)=>ellF(CX,20,14.5,14)(u,v)&&v<25;TOP=5;both([[26,5],[19,7],[15,13],[15,20]],5,4,6,{shine:1});lock([[33,7],[40,8],[44,16],[45,26],[43,36],[44,46],[42,53]],7,4,6,{shine:1});lock([[36,10],[41,18],[41,30],[39,42]],4,3,6)}
if(ws!=3&&ws!=6&&ws!=10&&ws!=12&&ws!=15&&!NOBG){
 if(bgs==0){both([[27.5,5],[22,8],[18,12],[16,18]],4.5,3.5,6,{shine:1})}
 else if(bgs==1){for(let x=17.5;x<=38;x+=3.4)lock([[x,7],[x+.3,18.6]],4,3.6,6,{blunt:1,shine:1})}
 else if(bgs==2){lock([[36,5],[29,8],[22,12],[16,19]],5.5,4,6,{shine:1});lock([[38,8],[31,11],[25,15],[19,19]],4.5,3,6);lock([[33,5],[38,12],[39,18]],4,3,6)}
 else if(bgs==3){both([[27,6],[24,10],[21,15],[18,21]],4.5,3,6,{shine:1});both([[25,6],[19,9],[16,14],[16,20]],4,3,6)}
 else{lock([[15,17],[16,8],[23,2],[32,2],[38,7],[40,15]],6.5,5,6,{shine:1});lock([[19,15],[21,8],[27,5],[33,7],[36,13]],4.5,4,6)}}
{const nA=OP.ac[1].length,acH=o.civ?0:(((o.ac|0)%nA)+nA)%nA;if([7,11,12,13].includes(acH)&&[4,5,6,13,17].includes(ws)){TOP=5;if(ws==6)LOCKS.length=0;for(let i=LOCKS.length-1;i>=0;i--){const L=LOCKS[i];if(L.curl?L.curl[1]<11:L.pts.every(p=>p[1]<9))LOCKS.splice(i,1);else if(!L.curl&&L.pts.some(p=>p[1]<7))L.clip=7}const U0=UNDER;if(U0)UNDER=(u,v)=>v>=7&&U0(u,v)}}
// ---- rasterização das mechas ----
const segInfo=(L,u,v)=>{if(L.clip&&v<L.clip)return null;if(L.curl){const[cx,cy,r]=L.curl,d=Math.hypot(u-cx,v-cy);if(d>r)return null;return{t:0,s:((u-cx)*.7+(v-cy)*.7)/r,d:d/r}}
 const P=L.pts;let best=null,acc=0,tot=0;for(let i=0;i<P.length-1;i++)tot+=Math.hypot(P[i+1][0]-P[i][0],P[i+1][1]-P[i][1]);
 for(let i=0;i<P.length-1;i++){const[ax,ay]=P[i],[bx,by]=P[i+1],dx=bx-ax,dy=by-ay,l2=dx*dx+dy*dy,len=Math.sqrt(l2);let k=((u-ax)*dx+(v-ay)*dy)/l2;k=Math.max(0,Math.min(1,k));const qx=ax+dx*k,qy=ay+dy*k,dd=Math.hypot(u-qx,v-qy),sg=Math.sign(dx*(v-ay)-dy*(u-ax))||1;if(!best||dd<best.dd)best={dd,t:(acc+len*k)/tot,sg};acc+=len}
 let w=(L.w0+(L.w1-L.w0)*best.t)/2;if(!L.blunt&&best.t>.82)w*=1-(best.t-.82)/.18*.75;if(best.dd>w)return null;return{t:best.t,s:best.sg*best.dd/w*(P[P.length-1][0]<CX?-1:1),d:best.dd/w}};
const hairTone=(L,g)=>{let k=3;if(g.s<-.4)k=4;if(g.s>.45)k=2;if(L.curl){k=g.s<-.35?4:g.s>.4?2:3;if(g.s<-.65&&g.d>.3)k=5;if(L.braid&&g.s>.1)k=2}else{if(L.shine&&g.t>.1&&g.t<.26&&g.s<.2)k=5;else if(g.t>.12&&g.t<.3&&g.s<-.1)k=4;if(g.t>.86)k=Math.min(k,2)}if(wt==2&&!L.curl&&L.id%3==0&&k>=3)k=Math.min(5,k+1);return k};
// 21.0: o cabelo e os acessórios das queens vêm de cabelo28.js (mesmo desenho do boneco); o antigo fica para os figurantes
const C28=drag&&typeof cabelo28=='function'?cabelo28(o,0,N,N,RET28.map,RET28.inv,17/24):null,PH28=C28?pal28(hc):null;
const drawHair=layer=>{if(C28){(layer==1?C28.tr:C28.fr).forEach(([x,y,c])=>put(x,y,c,layer));return}if(layer==1&&UNDER)for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(UNDER(x+.5,y+.5))put(x,y,(SPLIT&&x<CX?H2:H)[2],1);for(const L of LOCKS){if(L.layer!=layer)continue;for(let y=0;y<N;y++)for(let x=0;x<N;x++){const g=segInfo(L,x+.5,y+.5);if(!g)continue;put(x,y,(L.alt||(SPLIT&&x<CX)?H2:H)[hairTone(L,g)],layer,L.id)}}};
// ================= desenho =================
const BG=mixc(bk,'#ffffff',drag?.28:.38),BGd=mixc(BG,'#2a0b36',.12),BGl=mixc(BG,'#ffffff',.25);
const bgc=(x,y)=>{const a=Math.atan2(y-24,x-CX),r=Math.hypot(x-CX,y-24);if(bp==2)return Math.floor((a+Math.PI)/(Math.PI/8))%2?BG:BGl;if(bp==3)return(Math.floor(x/7)+Math.floor(y/7))%2?BG:BGl;if(bp==0&&x%7==3&&y%7==3)return BGl;if(bp==1&&hh(x,y)<6)return'#ffffff';return r>34?BGd:BG};
drawHair(1);
const sw=pad?4:0;
for(let y=44;y<N;y++){const w=Math.min(28,9+(y-44)*2.5+(y<49?sw:0));for(let x=0;x<N;x++){if(Math.abs(x+.5-CX)>w)continue;put(x,y,x>CX+w*.55?S[2]:S[3],3)}}
for(let y=CHIN-2;y<=47;y++)for(let x=23;x<=32;x++)put(x,y,y<=CHIN+1?S[1]:x>=31?S[2]:S[3],3);
if(!civ&&nl!=3)[[22,47],[21,48],[20,48],[33,47],[34,48],[35,48]].forEach(([x,y])=>put(x,y,S[2],3));
const neckSkin=(x,y)=>{const a=Math.abs(x+.5-CX);if(civ)return y<47&&a<5-(y-44)*.5;if(nl==0)return y<54&&a<(54-y)*.55;if(nl==1)return y<50&&a<6;if(nl==2)return y<50;if(nl==4)return y<51&&a<5.5;return false};
for(let y=44;y<N;y++){const w=Math.min(28,9+(y-44)*2.5+(y<49?sw:0));for(let x=0;x<N;x++){const a=Math.abs(x+.5-CX);if(a>w||neckSkin(x,y))continue;let k=2;if(x>CX+w*.5)k=1;if(x<CX-w*.6&&y<50)k=3;
 if(op==1){k=[1,2,2,3][hh(x,y)%4];if(hh(x,y+7)<80)k=4}else if(op==2){if((x+y)%5==0)k=3}else if(op==3){if(x%5==0||y%5==0)k=1}else if(op==6){if(x%4==1&&y%4==1)k=4}else if(op==7){if((x>>1)%2)k=Math.max(1,k-1)}
 let c=Cl[k];if(op==5){const lx=(x+((y>>2)%2)*2)%4,ly=y%4;if(lx==1&&ly==1)c='#2a1408';else if((lx==0||lx==2)&&ly==1)c=mixc(Cl[k],'#7a4a10',.45)}if(op==8)c=mixc(Cl[k],ec,Math.min(1,(y-44)/11));if(op==4&&(x*3+y*7)%11==0)c=Cl[1];put(x,y,c,2)}}
if(pad)for(let x=0;x<N;x++){const a=Math.abs(x+.5-CX);if(a>12&&a<31&&REG[45*N+x]==2)put(x,45,Cl[4],2);if(a>12&&a<31&&REG[46*N+x]==2)put(x,46,Cl[3],2)}
if(nl==3&&!civ)for(let y=40;y<=46;y++)for(let x=22;x<=33;x++)put(x,y,(x+y)%4==0?Cl[1]:Cl[2],2);
if(civ)for(let x=23;x<=32;x++)put(x,47+(Math.abs(x+.5-CX)<3?1:0),Cl[1],2);
if(nk==3){for(let x=23;x<=32;x++)put(x,43,ec,7);put(27,44,mixc(ec,'#ffffff',.3),7);put(28,44,mixc(ec,'#ffffff',.3),7)}
if(nk==1){[[22,46],[23,47],[24,48],[25,49],[26,49],[29,49],[30,49],[31,48],[32,47],[33,46]].forEach(([x,y])=>put(x,y,gold,7));put(27,50,'#ff3fa8',7);put(28,50,'#ff3fa8',7)}
if(nk==2)[[22,46],[24,48],[26,49],[28,49],[30,48],[32,46]].forEach(([x,y])=>put(x,y,'#fbf6ff',7));
const shortH=C28?C28.orelha:[4,5,6,7,11,13,14].includes(ws)||man;
if(shortH)for(let y=24;y<=30;y++){put(15,y,y==24||y==30?S[1]:S[3],3);put(40,y,y==24||y==30?S[1]:S[3],3);if(y>24&&y<30){put(14,y,S[2],3);put(41,y,S[2],3)}}
for(let y=13;y<=CHIN;y++)for(let x=0;x<N;x++){if(!inFace(x,y))continue;let k=3;const l=FB[y];if(x>=55-l-2&&y>=18)k=2;if(y>=CHIN-1)k=2;if(x<=l+1&&y>=31)k=2;if(y>=17&&y<=21&&x>=19&&x<=23)k=4;put(x,y,S[k],4)}
if(drag){[[18,29],[19,29]].forEach(([x,y])=>put(x,y,S[4],4));for(let y=31;y<=34;y++){put(Math.round(17+(y-31)*.5),y,S[2],4);put(Math.round(38-(y-31)*.5),y,S[2],4)}}
if(bd){for(let y=29;y<=CHIN+1;y++)for(let x=0;x<N;x++){if(!(inFace(x,y)||(y>=CHIN-1&&x>=23&&x<=32)))continue;const a=Math.abs(x+.5-CX);if(a<4.5&&y>=33&&y<=37)continue;if(!(y>=36||a>8.5))continue;if(bd==1){if((x+y)%2==0)put(x,y,mixc(COL[y*N+x]||sk,H[1],.4),5)}else if(bd==3)put(x,y,hh(x,y)%5?H[1]:H[2],5)}
 if(bd==2)for(let y=38;y<=CHIN;y++)for(let x=25;x<=30;x++)put(x,y,H[1],5);if(bd>=2)for(let x=24;x<=31;x++){put(x,32,H[1],5);if(x>24&&x<31)put(x,31,H[2],5)}}
drawHair(6);
if(ws==6&&!C28)for(let y=8;y<=17;y++)for(let x=0;x<N;x++){if(REG[y*N+x]==1)put(x,y,mixc(sk,hc,(x+y)%2?.35:.45),1)}
if(ws==11&&!C28){put(36,9,gold,7);put(37,9,gold,7);put(36,10,goldD,7);put(37,10,goldD,7)}
// ---- rosto em pixel ----
const FV=(x,y)=>REG[y*N+x]==4||REG[y*N+x]==5;const F=(x,y,c)=>{if(c&&x>=0&&y>=0&&x<N&&y<N&&FV(x,y))put(x,y,c,4)},FS=(x,y,c)=>{F(x,y,c);F(55-x,y,c)},FL=(x,y,c)=>F(x,y,c),FR=(x,y,c)=>F(55-x,y,c),ATT=md==0?divaAtt(key.split('|m7|')[0],civ):3;
const Kc=man?mixc(KL,sk,.2):KL,W='#f1ecf8',ID=mixc(ic,'#12031c',.55),IM=mixc(ic,'#12031c',.2),IL=mixc(ic,'#ffffff',.25);
if(drag){const nat=et==0&&cw==0,E1=nat?mixc(sk,'#8a3a40',.32):et==1?mixc(ec,KL,.5):ec,E2=nat?mixc(sk,'#e09a8a',.25):et==3?mixc(ec,'#ffd24a',.6):et==2?'#fff2f6':mixc(ec,sk,.42);
 for(let x=17;x<=25;x++){FS(x,23,E1);if(x<=24)FS(x,22,x>=19&&x<=23?E2:E1);if(x>=18&&x<=23)FS(x,21,mixc(E2,sk,.45))}
 if(et==2)for(let x=18;x<=24;x++)FS(x,21,KL);if(et==4)[[19,22],[22,21],[24,22],[21,23]].forEach(([x,y])=>FS(x,y,'#ffffff'));if(cw==4){for(let x=18;x<=24;x++)FS(x,20,ec);FS(15,25,ec);FS(14,26,ec);FS(16,26,'#ffffff')}if(cw==2){for(let x=18;x<=24;x++)FS(x,20,KL);for(let x=19;x<=23;x++)FS(x,19,mixc(sk,'#ffffff',.55))}}
{const bc=cw==4?mixc(ec,KL,.3):mixc(hc,KL,drag?.7:.55);let BY=drag?[20,19,18,18,18,18,19,19,20]:[21,20,20,19,19,19,20,20,21];if(drag&&(bw==2||cw>=2))BY=[21,19,18,17,17,18,18,19,20];if(bw==3)BY=BY.map(y=>y-1);if(md==3)BY=BY.map(y=>y-1);
 if(ATT==2&&drag)BY=[19,18,18,18,19,19,20,21,21];if(ATT==0&&drag)BY=BY.map(y=>y-1);
 BY.forEach((y,k)=>{let yy=y;if(md==2&&k>=6)yy-=k-5;if(ATT==1||ATT==4){const up=ATT==1?FR:FL,dn=ATT==1?FL:FR;dn(17+k,yy,bc);up(17+k,yy-1,bc);if((man||bw==1)&&k>0&&k<8){dn(17+k,yy+1,bc);up(17+k,yy,bc)}return}FS(17+k,yy,bc);if((man||bw==1)&&k>0&&k<8)FS(17+k,yy+1,bc);if(drag&&k>=7)FS(17+k,yy+1,mixc(bc,sk,.3))})}
if(md==1){for(let x=18;x<=24;x++)FS(x,25,Kc);FS(17,26,Kc);FS(25,26,Kc);if(drag){FS(16,24,Kc);FS(15,23,Kc)}}
else{const big=ez==1||md==3,nar=ez==2,y0=24;
 for(let x=17;x<=25;x++)FS(x,y0,Kc);if(!man){FS(17,y0+1,Kc);FS(18,y0+1,Kc)}if(drag||fem){FS(16,y0-1,Kc);if(drag){FS(15,y0-2,Kc);FS(16,y0,Kc)}}
 if(ez==4&&drag)FS(14,y0-3,Kc);if(cw==2&&drag){FS(14,y0-3,Kc);FS(13,y0-3,Kc)}if(ez==5)for(let x=17;x<=25;x++)FS(x,y0-1,S[2]);
 const rowsN=nar||ez==5?1:big||cw==3?3:2;
 for(let j=0;j<rowsN+1;j++){const y=y0+1+j;for(let x=18;x<=24;x++){if(j==rowsN&&(x<19||x>23))continue;if(j==0&&x<19&&!man)continue;FS(x,y,W)}}
 for(let j=0;j<=rowsN;j++){const y=y0+1+j;for(let x=21;x<=24;x++){if(j==rowsN&&(x==21||x==24))continue;FS(x,y,j==0?ID:j==rowsN?IL:IM)}}
 FS(22,y0+1,'#ffffff');if(rowsN>=2)FS(24,y0+rowsN,'#ffffff');
 if(ATT==4&&rowsN>=1){for(let j=0;j<=rowsN;j++){const y=y0+1+j;for(let x=19;x<=24;x++)if(!(j==rowsN&&(x<19||x>23))&&!(j==0&&x<19))FL(x,y,W);for(let x=19;x<=22;x++){if(j==rowsN&&(x==19||x==22))continue;FL(x,y,j==0?ID:j==rowsN?IL:IM)}}FL(20,y0+1,'#ffffff')}
 if((ATT==0||ATT==2)&&!nar&&!man){const lid=ATT==2?Kc:drag?mixc(ec,KL,.3):S[2];for(let x=18;x<=24;x++)FS(x,y0+1,lid);FS(22,y0+2,'#ffffff');if(ATT==4)FL(20,y0+2,'#ffffff')}
 if(!nar){for(let x=19;x<=23;x++)FS(x,y0+rowsN+2,drag?mixc(ec,KL,.35):S[2]);if(drag){FS(19,y0+rowsN+2,Kc);FS(18,y0+rowsN+1,Kc)}}
 if(ez==3&&drag){FS(15,y0-2,null);FS(15,y0+1,Kc)}
 if(cw==3&&!nar)[18,20,22,24].forEach(x=>FS(x,y0+rowsN+3,Kc));}
if(md==2)for(let y=29;y<=35;y++)FS(21+(y%3==0?1:0),y,y%2?'#8ad4ff':'#d4f2ff');
if(!man){const b1=mixc(sk,'#ff4f86',drag?[.4,.5,.62][bl]:.3),b2=mixc(sk,'#ff4f86',drag?[.22,.3,.4][bl]:.16);[[18,29],[19,29],[20,29],[17,30],[18,30],[19,30],[20,30],[21,30]].forEach(([x,y],k)=>FS(x,y,k==1||k==5||k==6?b1:b2))}
if(cw==3)[[18,31],[19,31],[20,31],[17,29]].forEach(([x,y])=>FS(x,y,mixc(sk,'#ff4f86',.5)));if(cw==2&&frk!=2)F(36,33,KL);
if(frk==1)[[19,28],[21,28],[20,31],[22,30],[18,31]].forEach(([x,y])=>FS(x,y,mixc(sk,'#6a3010',.45)));if(frk==2)F(35,33,KL);
if(mk==1)[[17,28],[16,27]].forEach(([x,y],k)=>FS(x,y,k?gold:'#ffffff'));if(mk==2){FS(18,28,'#9af4ff');FS(20,28,'#ffffff')}if(mk==3){FS(17,31,ec);FS(18,32,ec);FS(19,33,ec)}
F(28,29,S[4]);if(ns==0){F(27,30,S[2]);F(27,31,S[1]);F(28,31,S[2])}else if(ns==1){F(27,30,S[2]);F(27,31,S[1]);F(28,31,S[1]);F(26,31,S[2]);F(29,31,S[2])}else{F(27,30,S[2]);F(26,30,S[2]);F(25,31,S[2]);F(26,31,S[1]);F(27,31,S[1]);F(28,31,S[1]);F(29,31,S[1]);F(30,31,S[2])}
{const full=ls>=1||cw==2,y=34;
 if(md==3){for(let x=26;x<=29;x++){F(x,y,lc);F(x,y+4,lc)}for(let yy=y+1;yy<=y+3;yy++){F(25,yy,lc);F(30,yy,lc);for(let x=26;x<=29;x++)F(x,yy,'#4a0c22')}F(27,y+3,'#ff7a9a');F(28,y+3,'#ff7a9a')}
 else if(man){for(let x=25;x<=30;x++)F(x,y+1,S[1]);for(let x=26;x<=29;x++)F(x,y+2,S[2]);if(md==1){F(24,y,S[1]);F(31,y,S[1])}}
 else{[[25,y],[26,y],[29,y],[30,y]].forEach(([x,yy])=>F(x,yy,LD));if(full){F(27,y,LD);F(28,y,LD)}
  for(let x=(full?24:25);x<=(full?31:30);x++)F(x,y+1,x==24||x==31?LD2:lc);
  if(md==1){for(let x=25;x<=30;x++)F(x,y+2,'#ffffff');F(24,y+2,LD2);F(31,y+2,LD2);for(let x=25;x<=30;x++)F(x,y+3,lc);F(26,y+3,LL);F(27,y+3,LL);for(let x=26;x<=29;x++)F(x,y+4,LD)}
  else{for(let x=25;x<=30;x++)F(x,y+2,x==25||x==30?LD2:LD);if(md!=2){if(ATT==3||civ){F(24,y+1,LD2);F(31,y+1,LD2);F(23,y,full?LD2:null);F(32,y,full?LD2:null)}else if(ATT==1||ATT==4){F(31,y+1,LD2);F(32,y,LD2);F(24,y+2,LD2)}else{F(24,y+2,LD2);F(31,y+2,LD2)}}for(let x=25;x<=30;x++)F(x,y+3,lc);F(26,y+3,LL);F(27,y+3,LL);for(let x=26;x<=29;x++)F(x,y+4,full?LD:S[2]);if(md==2){F(24,y+3,LD2);F(31,y+3,LD2)}}
  F(27,y+5,S[2]);F(28,y+5,S[2]);if(ls==2&&!man&&md!=3){for(let x=25;x<=30;x++)F(x,y-1,mixc(LD2,sk,.25));F(24,y,LD2);F(31,y,LD2)}}}
if(er&&!(man&&er>2)){const E=(x,y,c)=>{put(x,y,c,7);put(55-x,y,c,7)};const lx=15,ly=31;
 if(er==1){E(lx,ly,gold);E(lx,ly+1,goldD)}
 if(er==2){[[15,31],[14,32],[13,33],[13,34],[13,35],[14,36],[15,36],[16,35],[16,34],[16,33]].forEach(([x,y],k)=>E(x,y,k<3?goldL:k<7?gold:goldD))}
 if(er==3){E(lx,ly,gold);E(lx,ly+1,gold);E(lx,ly+2,ec);E(lx-1,ly+3,ec);E(lx,ly+3,mixc(ec,'#ffffff',.45));E(lx+1,ly+3,ec);E(lx,ly+4,mixc(ec,KL,.3))}
 if(er==4){E(lx,ly,gold);E(lx,ly+1,gold);[14,15,16].forEach(x=>E(x,ly+2,gold));[13,14,15,16,17].forEach(x=>E(x,ly+3,x%2?gold:goldD));[13,15,17].forEach(x=>E(x,ly+4,ec))}}
const ty=Math.max(0,TOP),A=(x,y,c)=>put(x,y,c,7);
if(C28)C28.acess((x,y,c,l)=>put(x,y,c,l==null?REG[y*N+x]:l),(x,y)=>COL[y*N+x]);
if(ac==1){for(let x=18;x<=37;x++){A(x,ty+3,x<CX?goldL:gold);A(x,ty+4,goldD)}[[18,2],[22,3],[27,4],[28,4],[33,3],[37,2]].forEach(([x,h])=>{for(let k=1;k<=h;k++)A(x,ty+3-k,k==h?goldL:gold)});[22,33].forEach(x=>A(x,ty+3,'#3a8cff'));A(27,ty+3,'#ff2bd6');A(28,ty+3,'#ff2bd6')}
if(ac==2){for(let x=19;x<=36;x++)A(x,ty+4-(Math.abs(x+.5-CX)<5?1:0),x<CX?goldL:gold);A(27,ty+1,'#8ad4ff');A(28,ty+1,'#8ad4ff');A(27,ty+2,gold);A(28,ty+2,gold)}
if(ac==3){const fx=15,fy=ty+9;[[0,-2],[-2,0],[2,0],[0,2],[-1,-1],[1,1],[1,-1],[-1,1],[0,-1],[-1,0],[1,0],[0,1]].forEach(([a,b],k)=>A(fx+a,fy+b,k<4?'#ff7ab8':k<8?'#ffb0d8':'#ff5aa0'));A(fx,fy,gold);A(fx+2,fy+2,'#3a9a4a');A(fx+3,fy+3,'#3a9a4a')}
if(ac==4){const bx=38,by=ty+6,c1=ec,c2=mixc(ec,KL,.3),c3=mixc(ec,'#ffffff',.35);[[-3,-1],[-3,0],[-3,1],[-2,-1],[-2,0],[-2,1],[-1,0],[1,0],[2,-1],[2,0],[2,1],[3,-1],[3,0],[3,1]].forEach(([a,b])=>A(bx+a,by+b,b<0?c3:c1));A(bx,by,c2);A(bx-1,by+2,c2);A(bx+1,by+3,c2)}
if(ac==5)for(let x=12;x<=43;x++)A(x,ty+7+Math.round(((x+.5-CX)/16)**2*3),x<CX?mixc(ec,'#ffffff',.25):ec);
if(ac==6)[[5,8],[49,11],[4,30],[50,27]].forEach(([x,y])=>{A(x,y,'#ffffff');[[1,0],[-1,0],[0,1],[0,-1]].forEach(([a,b])=>A(x+a,y+b,gold))});
if(ac==7){for(let x=14;x<=41;x++)A(x,ty+1,'#1e1530');for(let y=Math.max(0,ty-7);y<=ty;y++)for(let x=19;x<=36;x++)A(x,y,x<22?'#3a2c56':x>33?'#1e1530':'#2e2244');for(let x=19;x<=36;x++)A(x,ty-1,ec)}
if(ac==8)[16,39].forEach(x0=>{for(let k=0;k<6;k++)for(let j=-Math.floor(k/2);j<=Math.floor(k/2);j++)A(x0+j,ty-3+k,Math.abs(j)<Math.floor(k/2)&&k>1?'#ff9bd0':H[3])});
if(ac==9)['#ff2bd6','#ffd24a','#3ddc97','#4a8cff','#ff7a00','#ffd24a','#ff2bd6'].forEach((c,k)=>{const an=(k-3)*.36;for(let r=3;r<=11;r++){const x=CX+Math.sin(an)*r,y=ty+6-Math.cos(an)*r;A(Math.round(x-.5),Math.round(y),r>10?'#ffffff':c);if(r>4&&r<10)A(Math.round(x-.5)+(an<0?1:-1),Math.round(y),mixc(c,KL,.25))}});
if(ac==10)for(let x=14;x<=41;x+=3){const y=ty+6+Math.round(((x+.5-CX)/14)**2*2),c=['#ff2bd6','#ffd24a','#ffffff','#ff9bd0'][(x/3|0)%4];A(x,y,c);A(x+1,y,'#3a9a4a');A(x,y-1,mixc(c,'#ffffff',.4))}
if(ac==11){const hc2=mixc(oc,'#ffffff',.25);for(let x=3;x<=52;x++){A(x,ty+5,x<CX?mixc(hc2,'#ffffff',.2):hc2);A(x,ty+6,mixc(hc2,KL,.25))}for(let y=ty-2;y<=ty+4;y++)for(let x=16;x<=39;x++)if(((x+.5-CX)/11.5)**2+((y-ty-4.5)/6.5)**2<=1)A(x,y,x>34?mixc(hc2,KL,.2):hc2);for(let x=16;x<=39;x++)A(x,ty+3,ec);A(36,ty+2,'#ff6fb0');A(37,ty+2,'#ff2bd6')}
if(ac==12){const b2=mixc(oc,KL,.15);for(let y=ty-2;y<=ty+4;y++)for(let x=12;x<=42;x++)if(((x+.5-30)/14.5)**2+((y-ty-1)/3.6)**2<=1)A(x,y,x>37?mixc(b2,KL,.25):x<18?mixc(b2,'#ffffff',.2):b2);A(30,ty-3,b2)}
if(ac==13){for(let y=ty-2;y<=ty+11;y++)for(let x=10;x<=45;x++)if(((x+.5-CX)/17)**2+((y-ty-5)/8)**2<=1&&y<=ty+10)A(x,y,(x+y*2)%7<2?mixc(ec,KL,.3):x>40?mixc(ec,KL,.2):x<15?mixc(ec,'#ffffff',.2):ec);A(27,ty+6,gold);A(28,ty+6,gold);A(27,ty+7,'#ff2bd6');A(28,ty+7,'#ff2bd6')}
if(gf){const fc=gf==2?gold:gf==4?'#1b1226':mixc(ec,KL,.45),fl=gf==2?goldL:mixc(fc,'#ffffff',.35),G=(x,y,c)=>{put(x,y,c,7);put(55-x,y,c,7)};
 if(gf==4)for(let y=22;y<=28;y++)for(let x=16;x<=25;x++){if((y==22||y==28)&&(x==16||x==25))continue;G(x,y,y<24?'#3a2c56':'#1b1226')}
 const x0=16,y0=21,x1=26,y1=29;
 for(let x=x0+1;x<=x1-1;x++){G(x,y0,x<x0+4?fl:fc);G(x,y1,fc)}for(let y=y0+1;y<=y1-1;y++){G(x0,y,y<y0+3?fl:fc);G(x1,y,fc)}
 if(gf!=3){G(x0+1,y0+1,fc);G(x1-1,y0+1,fc);G(x0+1,y1-1,fc);G(x1-1,y1-1,fc)}else{G(x0,y0,fc);G(x1,y0,fc);G(x0,y1,fc);G(x1,y1,fc)}
 if(gf==2){G(15,20,fc);G(14,19,fc);G(15,19,fl)}
 put(27,24,fc,7);put(28,24,fc,7);G(15,23,fc);G(14,23,fc);if(gf==4){G(18,23,'#7a6a9a');G(19,23,'#7a6a9a')}}
if(drag&&o.ms&&!o._ec&&!o._lc&&typeof sig26Face=='function')sig26Face({F,FS,FL,FR,sk,S,ec,lc,LD,LL,hc,KL,gold,md,man,o,ez,cw});// 18.1: assinatura estética
// ---- contornos ----
const DEP=[0,1,3,2,4,5,6,7],OUT={1:H[0],6:H[0],2:Cl[0],3:S[0],4:S[0],5:H[0]};
const fin=COL.slice();
for(let p=0;p<N*N;p++){const r=REG[p];if(!r)continue;const x=p%N,y=(p/N)|0;let e=0,gap=0;
 for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const q=at(x+a,y+b),qp=(y+b)*N+(x+a);if(C28&&r==7?q==0:DEP[q]<DEP[r])e=C28&&r==6&&q!=0?Math.max(e,1):2;else if((r==1||r==6)&&q==r&&SUB[qp]>SUB[p]&&SUB[p]>=0)gap=1}
 if(r==6&&e){const allHair=[[1,0],[-1,0],[0,1],[0,-1]].every(([a,b])=>{const q=at(x+a,y+b);return q==1||q>=6});if(allHair){e=0;gap=1}}
 if(e)fin[p]=C28&&(r==1||r==6)?PH28[e==1?1:0]:OUT[r]||mixc(COL[p],KL,.6);else if(gap)fin[p]=H[1]}
// 20.3: enfeites da peruca (flores, anéis, elásticos) depois do contorno, para não escurecerem; só sobre cabelo
if(DECO&&!C28)DECO.forEach(([x,y,c])=>{if(x<0||y<0||x>=N||y>=N)return;const p=y*N+x;if(REG[p]==1||REG[p]==6)fin[p]=c});
const out=new Uint8ClampedArray(N*N*4);
for(let p=0;p<N*N;p++){const x=p%N,y=(p/N)|0,c=fin[p]||(o._sf?null:bgc(x,y));if(!c)continue;/* 22.0: _sf = sem fundo */const v=hx(c);out[p*4]=v[0];out[p*4+1]=v[1];out[p*4+2]=v[2];out[p*4+3]=255}
return out}

// ---- elenco variado: cada queen com peruca, cor e pele diferentes ----
function divO(q,i,a){if(!a.__d){const sh=n=>{const r=[...Array(n).keys()];for(let k=n-1;k>0;k--){const j=Math.floor(Math.random()*(k+1));[r[k],r[j]]=[r[j],r[k]]}return r};const L=k=>OP[k][1].length;a.__d={ws:sh(L('ws')),wc:sh(L('wc')),k:sh(L('k')),ec:sh(L('ec')),bk:sh(L('bk')),cw:sh(L('cw')),et:sh(L('et')),bg:sh(L('bg')),ez:sh(L('ez')),lc:sh(L('lc')),oc:sh(L('oc')),ft:sh(L('ft')),op:sh(L('op')),ac:sh(L('ac')),fs:sh(L('fs'))}}
 const d=a.__d,o=q.o;for(const k in d){o[k]=d[k][i%d[k].length]}if(Math.random()<.45)o.ac=0;if(Math.random()<.6)o.gf=0;if(Math.random()<.5)o.mk=0;return q}

// ================= IDENTIDADE FORA DO DRAG =================
const NF=['Joana','Marina','Ana','Bia','Camila','Duda','Lívia','Sara','Larissa','Jéssica','Bruna','Paula','Renata','Vitória','Gabriela','Letícia','Thaís','Natália'],NN=['Alex','Kim','Sam','Dani','Juli','Ariel','Noah','Rafa','Cris','Lu','Gabi','Andy'],NM=['Rafael','Caio','Thiago','Lucas','Beto','Pedro','Davi','Léo','Igor','Rui','Nando','Téo','Gustavo','Matheus','Felipe','Renato','Otávio','Henrique','Vinícius','Bruno','Leandro','Murilo'];
const IDS=[['homem gay','ele'],['mulher trans','ela'],['pessoa não binária','elu'],['homem bi','ele'],['travesti','ela']];
function idOf(q){q=typeof q=='object'?q:Q[q];const b=bio(q);if(b.ident&&b.idk===q.idt)return b;const h=hsh(q.n+'#'+q.r),k=q.idt!=null?q.idt:[0,0,0,0,1,1,2,3,3,4][h%10],[id,pr]=IDS[k];let nome=q.r;
if(!q.cu){const fem=NF.includes(q.r),neu=NN.includes(q.r);if((k==1||k==4)&&!fem)nome=hp(NF,h,3);else if(k==2&&!neu)nome=hp(NN,h,4);else if((k==0||k==3)&&fem)nome=hp(NM,h,5)}b.ident=id;b.pron=pr;b.nome=nome;b.idk=q.idt;return b}
function civO(q){q=typeof q=='object'?q:Q[q];const b=idOf(q),h=hsh(q.n+'civ'),o=Object.assign({},q.o||(q.o=ro())),fem=b.ident=='mulher trans'||b.ident=='travesti';
if((o.k|0)>=9)o.k=[0,2,5,7,8][Math.min(4,(o.k|0)-9)];Object.assign(o,{civ:1,fem:fem?1:0,et:0,cw:0,mk:0,ac:0,nk:0,bl:fem?1:0,lc:fem?[0,1,5][h%3]:0,ls:0,bw:1,er:fem?[1,2,1][h%3]:(h%4==0?1:0),gf:h%5==0?[1,3][h%2]:0,op:[0,2,7,0][h%4],oc:[9,6,13,11,10,4,8][h%7],nl:1,sh:0,bk:[2,9,7,6][h%4],bp:0,bd:0});
if(fem){o.ws=[0,1,9,10,11,0][h%6];o.wc=[14,15,16,17,0,4][h%6];o.bg=[0,3,2,0][h%4]}else if(b.ident=='pessoa não binária'){o.ws=[7,1,9,7][h%4];o.wc=[2,12,10,19,17][h%5];o.bg=[1,2,0][h%3];o.bd=h%3==0?1:0}else{o.ws=[7,7,7,1,3,7][h%6];o.wc=[14,15,16,17][h%4];o.bg=[0,4,2][h%3];o.bd=[0,1,1,2,3][h%5]}return o}
const duo=(i,s)=>{const q=Q[i],b=idOf(q);return`<div class=duo><div>${av(q,s)}<span class=sm>💃 ${q.n.split(' ')[0]}</span></div><div>${av({o:civO(q)},s)}<span class=sm>👤 ${b.nome} (${b.pron})</span></div></div>`};

// ================= BANCO DE DESAFIOS =================
Object.assign(TEMA,{
'Neon':{oc:[1,5,3,6,4],op:[8,1,6],ac:[6,5,2,0],nk:[3,0],er:[2,1],gf:[4,2,0],nl:[4,2,3],ws:[6,7,11,5],wc:[3,12,10,7,11],lc:[6,11,5],ec:[11,10,7],nm:['Rave Fluorescente','Diva do Fliperama','Neon da Madrugada','Laser Couture','Pop Elétrica','Semáforo Glam','Cyber Balada','Rainha do Glow Stick']},
'Realeza':{oc:[7,8,3,0,10],op:[1,0,8],ac:[1,2,13],nk:[2,1],er:[4,3],gf:[0],nl:[2,3],ws:[5,2,4,0],wc:[8,7,17,5],lc:[4,3],ec:[10,7],nm:['Imperatriz do Brasil','Princesa Isabel Pop','Duquesa de Petrópolis','Coroação Real','Czarina de Gelo','Faraó Dourada','Baronesa do Café','Rainha Tropical']},
'Tropical':{oc:[4,2,3,1,5],op:[6,8,5],ac:[3,10,11,9],nk:[1,2],er:[2,4],gf:[2,4],nl:[2,4,0],ws:[10,2,11,0],wc:[6,7,3,12],lc:[5,8,6],ec:[11,10],nm:['Arara Azul de Gala','Bananeira Couture','Maracujá Glam','Pôr do Sol em Copacabana','Floresta Amazônica','Tucano Chique','Caju Fashion','Folha de Costela-de-Adão']},
'Brega Chique':{oc:[1,3,2,8,12],op:[5,1,6,3],ac:[11,4,10],nk:[1,2],er:[4,2],gf:[2,4],nl:[0,2],ws:[2,5,10],wc:[7,3,4,0],lc:[3,6],ec:[10,7],nm:['Rainha do Arrocha','Cantora de Churrascaria','Musa do Tecnobrega','Diva da Seresta','Brega de Luxo','Paquita Revisitada','Forró das Antigas','Bailarina de Programa de Auditório']},
'Noite de Gala':{oc:[9,3,10,8,0],op:[1,0,8],ac:[2,1,0],nk:[2,1],er:[4,3],gf:[0],nl:[2,0,3],ws:[5,4,0,9],wc:[17,8,7,0],lc:[3,4],ec:[10,9],nm:['Gala do Theatro','Tapete Vermelho','Baile do Copa','Noite do Oscar','Estreia em Cannes','Noite no Cassino','Valsa de Debutante','Ópera em Manaus']},
'Festa Junina':{oc:[0,3,6,1,4],op:[3,6,2],ac:[12,3,10,11],nk:[0,1],er:[2],gf:[0,1],nl:[1,4],ws:[8,1,10],wc:[17,15,14,7],lc:[3,5],ec:[10,4],nm:['Noiva da Quadrilha','Fogueira Couture','Chita Chique','Sanfoneira Glam','Bandeirinha Fashion','Rainha do Arraiá','Caipira Couture','Quentão de Gala']},
'Praia e Glamour':{oc:[5,12,10,3,2],op:[2,8,6],ac:[11,3,4],nk:[2,1],er:[2,3],gf:[4,2],nl:[2,4],ws:[0,10,11],wc:[7,8,6,12],lc:[5,8],ec:[11,5],nm:['Sereia de Ipanema','Saída de Praia Couture','Pôr do Sol no Leblon','Biquíni de Paetê','Concha Dourada','Guarda-Sol Glam','Musa do Verão','Iemanjá Pop']},
'Carnaval':{oc:[3,1,4,7,2],op:[1,8,6],ac:[9,1,6],nk:[1,2],er:[4],gf:[0],nl:[2,0],ws:[2,3,10],wc:[7,3,12,10],lc:[6,3],ec:[10,11],nm:['Destaque da Escola','Rainha de Bateria','Porta-Bandeira Couture','Comissão de Frente','Abre-Alas Dourado','Passista de Luxo','Fantasia de Pavão','Ala das Baianas Glam']}});
const EPN=[
{t:'Girl Group',tag:'As Divas do Pagode',d:'Formem um grupo, gravem um hino e cantem afinadas no clipe.',w:{lip:.4,dan:.3,atu:.3},rw:{pas:.4,dan:.3,cos:.3},run:'Neon',mi:{n:'Coreografia Espelho',d:'Repita a sequência de poses da coreógrafa.',o:['dan','pas','lip']},mk:['memo',{n:3}],xk:['canto',{t:26,title:'Cante afinada!'}]},
{t:'Veneno na Língua',tag:'A Biblioteca Está Aberta',d:'Leiam as colegas com classe e veneno. Quem é lida não esquece.',w:{hum:.6,atu:.3,lip:.1},rw:{pas:.4,cos:.3,atu:.3},run:'Realeza',mi:{n:'Paparazzi',d:'Vire para a câmera certa antes do flash.',o:['pas','atu','hum']},mk:['papa',{n:10}],xk:['piada',{v:'reading',n:3,title:'Leia as colegas!'}]},
{t:'Comercial de TV',tag:'Publi ao Vivo',d:'Vendam um produto numa live, do celular, com o chat opinando em tudo.',w:{atu:.45,hum:.35,pas:.2},rw:{pas:.4,cos:.35,atu:.25},run:'Tropical',mi:{n:'Corrida do Salto 15',d:'Desvie dos obstáculos sem cair do salto.',o:['dan','pas','hum']},mk:['salto',{t:18}],xk:['piada',{v:'comercial',n:3,title:'Venda o perfume!'}]},
{t:'Filme de Terror',tag:'A Noiva do Brejo',d:'Gravem um terror trash: grite, corra e sobreviva até os créditos.',w:{atu:.6,hum:.2,dan:.2},rw:{cos:.35,pas:.35,atu:.3},run:'Terror',mi:{n:'Karaokê Desafinado',d:'Cante junto sem sair do tom.',o:['lip','hum','atu']},mk:['canto',{t:14,title:'Karaokê!'}],xk:['novela',{n:7,terror:1}]},
{t:'Cozinha da Diva',tag:'MasterDrag',d:'Apresentem um programa de culinária montadas: o prato importa, mas o show importa mais.',w:{cos:.4,hum:.3,atu:.3},rw:{pas:.4,cos:.3,atu:.3},run:'Brega Chique',mi:{n:'Foto Relâmpago',d:'Façam a pose mais icônica diante do flash.',o:['pas','hum','atu']},mk:['pose',{n:5}],xk:['atelie',{v:'cozinha',t:30}]},
{t:'Lance sua Marca',tag:'Linha de Produto',d:'Um cliente, um pedido difícil: montem a embalagem e apresentem na vitrine.',w:{cos:.4,atu:.3,hum:.3},rw:{pas:.45,cos:.35,atu:.2},run:'Noite de Gala',mi:{n:'Trava-línguas Drag',d:'Repitam o trava-línguas sem errar.',o:['hum','lip','atu']},mk:['piada',{v:'trava',n:2,title:'Trava-língua!'}],xk:['atelie',{v:'marca',t:30}]},
{t:'Show de Talentos',tag:'Brasil Tem Drag',d:'Mostrem seu talento escondido no palco principal.',w:{dan:.35,lip:.35,atu:.3},rw:{pas:.4,cos:.3,dan:.3},run:'Festa Junina',mi:{n:'Choro em 10 Segundos',d:'Chorem diante da câmera.',o:['atu','lip','hum']},mk:['novela',{mash:1}],xk:['memo',{n:5,title:'Seu número de talento!'}]},
{t:'Drag Família',tag:'Tal Mãe, Tal Filha',d:'Transformem alguém da família em drag e desfilem juntas.',w:{cos:.4,pas:.3,hum:.15,atu:.15},rw:{cos:.35,pas:.35,atu:.3},run:'Praia e Glamour',mi:{n:'Maquiagem às Cegas',d:'Maquiem de olhos vendados.',o:['cos','pas','hum']},mk:['make',{blind:1}],xk:['make',{fam:1}]},
{t:'Escola de Samba',tag:'Carnaval na Avenida',d:'Entrem na avenida com a fantasia de destaque: samba no pé, ginga e presença.',w:{dan:.45,pas:.35,cos:.2},rw:{cos:.4,pas:.4,dan:.2},run:'Carnaval',mi:{n:'Paparazzi',d:'Vire para a câmera certa antes do flash.',o:['pas','atu','dan']},mk:['papa',{n:10}],xk:['danca',{n:30,fast:1,title:'Samba no pé!'}]}];
const EPOOL=EP.slice(0,7).concat(EPN);
const mkOf=e=>e.mk||MINIK[EP.indexOf(e)]||MINIK[0],xkOf=e=>e.xk||MAXIK[EP.indexOf(e)]||MAXIK[0];
function pickEps(){const out=[],runs=new Set(),kinds={},minis={};for(const i of EPOOL.map((e,i)=>i).sort(()=>Math.random()-.5)){if(out.length>=7)break;const e=EPOOL[i],xk=xkOf(e)[0],mk=mkOf(e)[0];if(runs.has(e.run)||(kinds[xk]||0)>=2||(minis[mk]||0)>=2)continue;out.push(i);runs.add(e.run);kinds[xk]=(kinds[xk]||0)+1;minis[mk]=(minis[mk]||0)+1}while(out.length<7)out.push(out.length);return out}

// ================= JOGOS NOVOS =================
function gHold(k,on){if(on)KEY[k]=1;else delete KEY[k]}
// 🎤 canto: siga a melodia
function gCanto(o,cb){const T=o.t||22,sk=skf('lip'),tol=.085+sk*.045,LV=[.14,.32,.5,.68,.86],g={tt:-3,title:o.title||'Cante afinada!',y:.5,sum:0,notes:[],st:0},me=qE(S.me,{x:200,y:126,fixed:1,tag:1}),mates=S.tm&&!o.lip?S.qs.filter(i=>i!=S.me&&S.tm[i]==S.tm[S.me]).slice(0,2):[];
let t=0,v=.5;while(t<T+4){const d=P([.5,.7,.9,1.1])*(1-Math.min(.3,(S.ep||0)*.035));v=P(LV.filter(x=>Math.abs(x-v)<.4&&x!=v))||.5;g.notes.push({t,d,v});t+=d}
const tgt=tt=>{let k=0;while(k<g.notes.length-1&&g.notes[k+1].t<=tt)k++;const n=g.notes[k],nx=g.notes[k+1];if(nx&&tt>nx.t-.15)return n.v+(nx.v-n.v)*Math.min(1,(tt-(nx.t-.15))/.15);return n.v};
const tk=trackPick();
world({kind:'game',cine:1,bg:bgStage,fx:fxStage,top:topStage,spots:()=>[[me.x,me.y]],ents:[me].concat(o.opp!=null?[qE(o.opp,{bx:110,x:110,y:126,fixed:1,tag:1,amp:6,sp:R(0,2),auto:dance})]:[]).concat(mates.map((i,k)=>qE(i,{bx:k?250:150,x:k?250:150,y:112,fixed:1,tag:1,amp:4,sp:R(0,2),auto:dance}))),hint:'',
 tick:(W,dt)=>{if(gTick(g,dt))return;if(g.tt<0)return;if(!g.mus){g.mus=1;if(!MUTE)tk.start()}const up=KEY.arrowup||KEY.w,dn=KEY.arrowdown||KEY.s;g.y=Math.max(0,Math.min(1,g.y+((up?1:0)-(dn?1:0))*1.15*dt));const e=Math.abs(g.y-tgt(g.tt)),ok=e<tol;g.sum+=dt*(ok?1:Math.max(0,1-(e-tol)/tol)*.35);g.st=ok?g.st+dt:0;me.pose=ok?3:0;me.jy=ok?Math.abs(Math.sin(g.tt*8))*2:0;if(ok&&Math.random()<dt*6)confetti(W,1,me.x-10,me.x+10,me.y-50);if(g.tt>=T)gFin(g,g.sum/T*105,cb)},
 ui:(X,W,SP)=>{const v2=gVis(),w=Math.min(560,v2.cw-40),y0=v2.t+44,h=Math.max(90,Math.min(180,SP(0,me.y-70)[1]-12-y0))/* 3.7.2: termina acima da cabeça da queen */,x0=v2.cw/2-w/2,span=3.2,nowX=x0+w*.22,tx=tt=>nowX+(tt-g.tt)/span*w;X.fillStyle='#0b0214d8';X.fillRect(x0-6,y0-6,w+12,h+12);X.strokeStyle='#ff2bd6';X.lineWidth=2;X.strokeRect(x0-6,y0-6,w+12,h+12);
  for(let k=0;k<5;k++){X.fillStyle='#ffffff14';X.fillRect(x0,y0+(1-LV[k])*h-1,w,2)}const ty=tt=>y0+(1-tgt(tt))*h;X.fillStyle='#3ddc9740';for(let px2=0;px2<w;px2+=3){const tt=g.tt+(px2-(nowX-x0))/w*span;if(tt<0)continue;X.fillRect(x0+px2,ty(tt)-tol*h,3,tol*2*h)}X.fillStyle='#ffd24a';for(let px2=0;px2<w;px2+=2){const tt=g.tt+(px2-(nowX-x0))/w*span;if(tt<0)continue;X.fillRect(x0+px2,ty(tt)-2,2,4)}
  X.fillStyle='#ffffff55';X.fillRect(nowX-1,y0,2,h);const my=y0+(1-g.y)*h,ok=Math.abs(g.y-tgt(Math.max(0,g.tt)))<tol;X.fillStyle='#12031c';X.beginPath();X.arc(nowX,my,11,0,6.283);X.fill();X.fillStyle=ok?'#3ddc97':'#ff2bd6';X.beginPath();X.arc(nowX,my,8,0,6.283);X.fill();X.font='14px VT323, serif';X.textAlign='center';X.fillText('🎤',nowX,my+5);
  txtC(X,ok?(g.st>1.5?'AFINADÍSSIMA! ✨':'No tom!'):'Fora do tom…',x0+w-70,y0+20,ok?'#3ddc97':'#ff9f43',18);txtC(X,`⏱ ${Math.max(0,T-Math.max(0,g.tt)).toFixed(0)}s`,v2.cw/2,v2.t+34,'#ffd24a',18);gOver(X,g)}});WD.g=g}
// 👠 corrida do salto
// 👠 Corrida do Salto 15 (3.7: refeito). A queen CORRE de verdade (ciclo de passos amarrado à velocidade do chão),
// pula com preparação → impulso → subida → topo encolhida → queda → aterrissagem; segurar o botão pula mais alto;
// apertar um pouco antes de tocar o chão já engata o próximo pulo. Bater num obstáculo = tropeço animado.
function gSalto(o,cb){const T=o.t||18,sk=skf('dan'),me=qE(S.me,{x:84,y:134,fixed:1,tag:1,dir:2}),gt=GAITS4[gaitOf(me.q,me.o2)]||GAITS4.neutra,
 g={tt:-3,title:'Não caia do salto!',ob:[],sp:1.2,hits:0,stars:0,close:0,combo:0,best:0,vy:0,scr:0,wp:0,st:'run',stT:0,buf:0,inv:0,slow:1,th:0,fin:0},
 HH={bolsa:13,poca:4,cone:11,salto:12,duplo:12},KD2=['bolsa','poca','cone','salto'],
 held=()=>g.th>0||KEY[' ']||KEY['arrowup']||KEY['w']||KEY['e']||KEY['enter'],
 dust=(n,vx)=>{for(let i=0;i<n;i++)WD.parts.push({x:me.x+R(-5,5),y:134-R(0,2),vx:R(-25,5)+(vx||0),vy:R(-22,-6),g:40,c:P(['#d9c9ff','#b8a6e8','#ffffff']),l:R(.25,.45)})},
 jump=()=>{if(g.tt<0||g.endT!=null||g.fin)return 1;if(g.st=='run'||g.st=='land'){g.st='crouch';g.stT=.06}else g.buf=.14;return 1};
world({kind:'game',cine:1,bg:bgStage,fx:(X,t,W)=>{fxStage(X,t,W);
  // fundo em camadas (paralaxe): fotógrafos ao longe, postes de corda no meio, faixas no chão na frente
  const o1=Math.floor(g.scr*.3)%40;for(let x=-o1;x<340;x+=40){const fl=Math.sin(t*3+x*.7)>.97;F(X,x,98,6,8,'#2a1d3d');F(X,x+1,94,4,4,'#3a2a52');F(X,x+5,99,3,2,'#1b1226');if(fl)glow(X,x+6,99,12,'#ffffff',.55)}
  const o2=Math.floor(g.scr*.7)%64;for(let x=-o2;x<340;x+=64){F(X,x,112,2,14,'#ffd24a');F(X,x-1,111,4,2,'#fff1a8');for(let k=0;k<62;k+=2)F(X,x+2+k,114+Math.round(Math.sin(k/62*Math.PI)*4),2,1,'#c01f5a')}
  const off=Math.floor(g.scr)%24;for(let x=-off;x<320;x+=24)F(X,x,140,12,1,'#ffd24a66');
  // linha de chegada
  if(g.tt>T-2.2&&g.tt>0){const fx=Math.round(me.x+(T-g.tt)*(g.spd||100));for(let y=96;y<141;y+=4)for(let k=0;k<2;k++)F(X,fx+k*3,y+(k?2:0),3,2,(y/4+k)%2?'#ffffff':'#12031c');F(X,fx-1,92,8,4,'#ff2bd6')}
  g.ob.forEach(b=>{const x=Math.round(b.x),y=b.air?Math.round(134-b.h):Math.round(134-(b.fy||0));if(b.done&&b.air)return;if(b.air){const bob=Math.round(Math.sin(t*6+b.x*.1));glow(X,x,y-6+bob,10,'#ffd24a',.4);F(X,x-1,y-10+bob,3,9,'#ffd24a');F(X,x-4,y-7+bob,9,3,'#ffd24a');F(X,x,y-7+bob,1,1,'#ffffff');return}
   X.save();if(b.rot){X.translate(x,y-5);X.rotate(b.rot);X.translate(-x,-(y-5))}
   if(b.k=='bolsa'){F(X,x-6,y-9,12,9,'#ff2bd6');F(X,x-4,y-13,8,2,'#c01f5a');F(X,x-4,y-12,1,3,'#c01f5a');F(X,x+3,y-12,1,3,'#c01f5a');F(X,x-1,y-6,2,2,'#ffd24a');F(X,x-6,y-9,12,1,'#ff7ae6')}
   else if(b.k=='poca'){F(X,x-9,y-2,18,3,'#4a8cff');F(X,x-6,y-3,12,1,'#8ad4ff');if(Math.sin(t*8+x)>.6)F(X,x-3+Math.round(Math.sin(t*3)*4),y-2,2,1,'#ffffff')}
   else if(b.k=='cone'){for(let k=0;k<10;k++)F(X,x-1-Math.floor(k/2),y-10+k,3+Math.floor(k/2)*2,1,k%4<2?'#ff7a00':'#ffffff')}
   else{F(X,x-6,y-4,12,4,'#111111');F(X,x+3,y-12,3,8,'#111111');F(X,x-6,y-6,6,2,'#e0103a');F(X,x-5,y-4,3,1,'#555566')}
   X.restore()})},
 top:topStage,judges:0,spots:()=>[[me.x,me.y]],ents:[me],hint:'',
 onKey:k=>{if(k=='arrowup'||k=='w'||k=='e'||k==' '||k=='enter'){KEY[k]=1;return jump()}return 0},tap:()=>{g.th=.16;return jump()},
 tick:(W,dt)=>{me.pose=0;if(gTick(g,dt)){me.sfr=g.fin?33:me.sfr||20;return}if(g.tt<0){me.sfr=20+Math.floor(W.t*1.6)%4;return}
  g.slow=Math.min(1,g.slow+dt*.8);const spd=(95+g.tt*4.5+(S.ep||0)*5)*g.slow;g.spd=spd;g.scr+=spd*dt;g.th-=dt;g.buf-=dt;g.inv-=dt;g.stT-=dt;
  // estados da queen
  if(g.st=='crouch'){if(g.stT<=0){g.st='air';g.vy=150*(1+sk*.08);snd('tick');dust(4,-10)}}
  else if(g.st=='air'){const up=g.vy>0;g.vy-=(up&&held()?285:560)*dt;me.jy=(me.jy||0)+g.vy*dt;if(me.jy<=0){me.jy=0;g.vy=0;g.st='land';g.stT=.11;dust(6);if(g.buf>0){g.st='crouch';g.stT=.04}}}
  else if(g.st=='trip'){if(g.stT<=0)g.st='run'}
  else if(g.st=='land'){if(g.stT<=0)g.st='run'}
  if(g.st!='air'&&g.st!='trip')me.jy=0;
  // quadro: corrida amarrada ao chão (o pé não patina) · pulo pela velocidade vertical
  if(g.st=='run'){g.wp+=spd*dt/(gt.step*1.25);me.sfr=10+Math.floor(g.wp)%8;if(Math.floor(g.wp)%4==0&&Math.random()<dt*6)WD.parts.push({x:me.x+4,y:133,vx:-spd*.3,vy:-8,c:'#b8a6e8',l:.25})}
  else if(g.st=='crouch')me.sfr=40;
  else if(g.st=='land')me.sfr=44;
  else if(g.st=='trip'){me.sfr=45;me.jy=Math.max(0,(me.jy||0)-dt*60)}
  else me.sfr=g.vy>45?41:g.vy>-45?42:43;
  me.alpha=g.inv>0?(Math.floor(g.inv*14)%2?.45:1):1;
  // obstáculos: mais frequentes e às vezes em dupla com o tempo
  g.sp-=dt;if(g.sp<=0&&g.tt<T-2.4){g.sp=R(.8,1.4)/(1+g.tt/40);const r=Math.random();if(r<.28)g.ob.push({x:335,air:1,h:R(22,38)});else{g.ob.push({x:335,k:P(KD2)});if(g.tt>T*.45&&r>.8)g.ob.push({x:349,k:P(['poca','cone'])})}}
  g.ob.forEach(b=>{b.x-=(b.fly?spd*.4:spd)*dt;if(b.fly){b.fy+=b.fvy*dt;b.fvy-=300*dt;b.rot+=dt*10;if(b.fy<-10)b.gone=1;return}
   if(b.done)return;const dx=Math.abs(b.x-me.x);
   if(b.air){if(dx<7&&me.jy>b.h-14){b.done=1;g.stars++;snd('hit');for(let i=0;i<8;i++)W.parts.push({x:b.x,y:134-b.h-6,vx:R(-40,40),vy:R(-50,10),c:'#ffd24a',l:.5,k:1})}return}
   const hh=HH[b.k]||10;
   if(dx<6){b.min=Math.min(b.min==null?99:b.min,me.jy-hh);if(me.jy<hh-1&&g.inv<=0){b.done=1;b.fly=1;b.fy=0;b.fvy=110;b.rot=0;g.hits++;g.combo=0;g.st='trip';g.stT=.45;g.inv=.9;g.slow=.55;snd('miss');W.flash=.15;typeof fxShake=='function'&&fxShake(3,.25);say(S.me,P(['Ai, meu salto!','Opa, opa!','Quem colocou isso aqui?!','😵']),1);gFB(g,'TROPEÇOU!','#ff2d55',.6)}else if(me.jy<hh-1)b.gh=1/* 3.7.2: atravessou invencível: não conta */}
   else if(b.x<me.x-6){b.done=1;if(b.gh)return;g.combo++;g.best=Math.max(g.best,g.combo);
    if(b.min!=null&&b.min<4){g.close++;gFB(g,'POR UM FIO!','#ff9f43',.6);gSlow(.35,.28);camZoom(1.18,me.x,me.y-30,.45)}else gFB(g,g.combo>2?'LIMPO ×'+g.combo:'LIMPO!','#3ddc97',.45);
    if(g.combo>0&&g.combo%6==0){gCut('SALTO DE OURO ×'+g.combo,'#ffd24a',S.me,33);confetti(W,25,me.x-30,me.x+30,70)}}});
  g.ob=g.ob.filter(b=>b.x>-20&&!b.gone);
  if(g.tt>=T&&!g.fin){g.fin=1;me.jy=0;me.sfr=33;me.alpha=1;confetti(W,40,me.x-40,me.x+40,60);gFin(g,100-g.hits*14+g.stars*4+g.close*2+Math.min(6,g.best),cb)}},
 ui:X=>{const v=gVis(),p=Math.max(0,Math.min(1,g.tt/T));txtC(X,`⏱ ${Math.max(0,T-Math.max(0,g.tt)).toFixed(0)}s · tropeços ${g.hits} · ⭐ ${g.stars}`+(g.combo>1?` · sequência ${g.combo}`:''),v.cw/2,v.t+34,'#ffd24a',20);
  if(g.tt>0&&g.endT==null){const w=Math.min(420,v.cw*.5),x0=v.cw/2-w/2,y=v.t+44;X.fillStyle='#12031ccc';X.fillRect(x0-2,y-2,w+4,10);X.fillStyle='#ff2bd6';X.fillRect(x0,y,w*p,6);txtC(X,'👠',x0+w*p,y+14,'#fff',16);txtC(X,'🏁',x0+w+12,y+10,'#fff',16)}
  gOver(X,g)}});WD.g=g}
// 🪞 coreografia espelho
function gMemo(o,cb){const RN2=o.n||3,host={id:'host',q:{o:JG[3].o},x:112,y:124,dir:0,fixed:1,tag:1,name:'Coreógrafa'},me=qE(S.me,{x:208,y:124,fixed:1,tag:1}),g={tt:-3,title:o.title||'Repita a coreografia!',r:-1,seq:[],ph:'',pt:0,i:0,sum:0},PZ2=(e,l)=>{e.pose=l==1?3:4;e.dir=l==0?1:l==3?2:0;e.jy=4};
const round=()=>{g.r++;if(g.r>=RN2)return gFin(g,g.sum/RN2*100,cb);const len=3+g.r+Math.floor((S.dif||0)/2);g.seq=Array.from({length:len},()=>Math.floor(Math.random()*4));g.ph='show';g.i=-1;g.pt=.6;g.spd=Math.max(.32,.62-g.r*.06-(S.ep||0)*.015)*(1+skf('dan')*.2);say('host',P(['Presta atenção!','Olha o meu pé!','Cinco, seis, sete, oito!']),1);me.pose=0};
const press=l=>{if(g.ph!='you')return 1;PZ2(me,l);g.lt=0;if(l==g.seq[g.i]){g.i++;snd('hit');if(g.i>=g.seq.length){g.sum+=1;g.ph='ok';g.pt=1;gFB(g,'PERFEITO!','#3ddc97',.8);confetti(WD,20,me.x-20,me.x+20,60)}}else{g.sum+=g.i/g.seq.length;g.ph='ok';g.pt=1.1;snd('miss');gFB(g,'ERROU O PASSO!','#ff2d55',.8)}return 1};
world({kind:'game',cine:1,bg:bgStage,fx:fxStage,top:topStage,spots:()=>[[host.x,host.y],[me.x,me.y]],ents:[host,me],hint:'',onKey:k=>{const l=GK[k];if(l==null)return 0;press(l);return 1},tap:(x,y)=>{const dx=x-me.x,dy=y-(me.y-24);press(Math.abs(dx)>Math.abs(dy)?(dx<0?0:3):(dy<0?1:2))},
 tick:(W,dt)=>{if(gTick(g,dt))return;if(g.tt<0)return;if(g.r<0)round();g.pt-=dt;if(g.ph=='show'&&g.pt<=0){g.i++;const he=W.ents.find(e=>e.id=='host');if(g.i<g.seq.length){PZ2(he,g.seq[g.i]);snd('tick');g.pt=g.spd}else{he.pose=0;he.dir=0;he.jy=0;g.ph='you';g.i=0;g.lt=0;say('host','Sua vez!',1)}}if(g.ph=='show'&&g.pt<g.spd*.4){const he=W.ents.find(e=>e.id=='host');he.jy=0}if(g.ph=='you'){g.lt+=dt;if(g.lt>2.2){g.sum+=g.i/g.seq.length;g.ph='ok';g.pt=1;gFB(g,'TRAVOU!','#ff9f43',.8)}}if(g.ph=='ok'&&g.pt<=0)round();if(me.jy>0)me.jy=Math.max(0,me.jy-dt*20)},
 ui:(X,W,SP)=>{const v=gVis();txtC(X,`rodada ${Math.max(1,Math.min(RN2,g.r+1))}/${RN2}`,v.cw/2,v.t+34,'#ffd24a',18);if(g.ph=='show'&&g.i>=0&&g.i<g.seq.length){const he=W.ents.find(e=>e.id=='host'),[x,y]=SP(he.x,he.y-70);txtC(X,AR[g.seq[g.i]],x,y,'#ffd24a',40)}if(g.ph=='you'){const [x,y]=SP(me.x,me.y-70);txtC(X,'?'.repeat(Math.max(0,g.seq.length-g.i)),x,y,'#ffffff',28);txtC(X,g.seq.slice(0,g.i).map(l=>AR[l]).join(' '),x,y+26,'#3ddc97',22)}gOver(X,g)}});WD.g=g}
// 📸 paparazzi
function gPapa(o,cb){const N=o.n||10,me=qE(S.me,{x:160,y:124,fixed:1,tag:1}),CAM=[[56,124],[160,58],[160,176],[264,124]],g={tt:-3,title:'Vire para a câmera que vai disparar!',k:-1,sum:0,ph:'',pt:0,f:-1};
const next=()=>{g.k++;if(g.k>=N)return gFin(g,g.sum/N,cb);g.c=Math.floor(Math.random()*4);g.ph='warn';g.W=Math.max(.45,(1.05-g.k*.05-(S.ep||0)*.02)*(1+skf('pas')*.3));g.pt=g.W};
const turn=l=>{if(g.tt<0)return 1;g.f=l;me.pose=l==1?3:4;me.dir=l==0?1:l==3?2:l==1?3:0;if(g.ph=='warn')g.react=g.W-g.pt;return 1};
world({kind:'game',cine:1,ttl:'PAPARAZZI',bg:bgSet,fx:(X,t,W)=>{fxSet(X,t,W);CAM.forEach(([x,y],i)=>{const warn=g.ph=='warn'&&g.c==i,bl=warn&&Math.sin(t*30)>0;F(X,x-7,y-14,14,9,'#1b1226');F(X,x-3,y-17,6,3,'#333344');F(X,x-2,y-11,4,4,'#7fb8d8');F(X,x+4,y-13,2,2,bl?'#ff2d55':'#550011');if(warn)glow(X,x,y-10,14,'#ff2d55',.35)})},ents:[me],hint:'',onKey:k=>{const l=GK[k];return l==null?0:turn(l)},tap:(x,y)=>{const dx=x-me.x,dy=y-(me.y-24);turn(Math.abs(dx)>Math.abs(dy)?(dx<0?0:3):(dy<0?1:2))},
 tick:(W,dt)=>{if(gTick(g,dt))return;if(g.tt<0)return;if(g.k<0)next();g.pt-=dt;if(g.ph=='warn'&&g.pt<=0){const ok=g.f==g.c,v=ok?Math.round(100-Math.min(60,(g.react||g.W)/g.W*40)):0;g.sum+=v;W.flash=.2;snd(ok?'hit':'miss');me.badge=v;me.bcol=ok?'#3ddc97':'#ff2d55';gFB(g,ok?P(['CLICK! ✨','CAPA!','LINDA!']):'DE COSTAS PRA FOTO!',ok?'#ffd24a':'#ff2d55',.45);g.ph='gap';g.pt=.35;g.react=null}else if(g.ph=='gap'&&g.pt<=0)next()},
 ui:X=>{const v=gVis();txtC(X,`foto ${Math.max(1,Math.min(N,g.k+1))}/${N}`,v.cw/2,v.t+34,'#ffd24a',18);gOver(X,g)}});WD.g=g}
Object.assign(GAMES,{canto:gCanto,salto:gSalto,memo:gMemo,papa:gPapa});
Object.assign(SKMAP,{canto:['lip','a faixa afinada fica mais larga'],salto:['dan','você pula mais alto'],memo:['dan','a coreógrafa vai mais devagar'],papa:['pas','você tem mais tempo para virar']});
const GH0=GH;GH=function(k,o){return{canto:`Segure ${'↑/↓'} para manter o microfone dentro da faixa verde, seguindo a melodia dourada.`,salto:`Sua queen corre sozinha: ${'aperte ↑/E'} para pular bolsas, poças e cones. Pegue as estrelas no ar!`,memo:`A coreógrafa faz a sequência de passos; depois repita com ${'as setas'}. Cada rodada fica maior e mais rápida.`,papa:`Uma câmera pisca vermelho antes de disparar: vire para ela ${'com a seta'} antes do flash!`}[k]||GH0(k,o)};

PIA.reading={q:['O veneno está servido! Leia {n}.','Agora é a vez de ler {n}, querida.','{n}, prepare-se para ser lida!'],j:[['{n}, você é linda… de longe.','{n} tem um brilho único. Só falta acender.','{n}, sua maquiagem é tão discreta que nem aparece.'],['{n}, sua peruca tem mais história que a sua carreira.','{n} veio montada ou foi montada pela vida?','{n}, seu contorno tá mais perdido que você na coreografia.'],['{n}, até o seu reflexo pediu pra sair do espelho.','{n}, se talento fosse glitter, você seria fosca.','{n}, você não é a drag dos meus sonhos, é a dos meus pesadelos!']]};
PIA.comercial={q:['Comercial do perfume Glitter Nº 5. Ação!','Agora vendam o perfume para as mães do Brasil!','Última tomada: fechem com o slogan!'],j:[['Glitter Nº 5: cheiro de sucesso.','Use e brilhe. Simples assim.','Para quem nasceu estrela.'],['Glitter Nº 5: porque suor de diva também merece perfume.','Uma borrifada e até o ex volta.','O cheiro da vitória, com notas de laquê.'],['Glitter Nº 5: proibido em 12 países por excesso de beleza!','Cheire agora, pague o boleto depois!','Tão forte que a vizinha vai sentir… e invejar!']]};
const NOVT=[['😱','GRITE'],['🏃','CORRA'],['🙏','REZE'],['🔪','ATAQUE']],NOVLT=['Eu sei o que você fez no verão passado…','Tem alguém atrás de você!','A luz apagou…','Você ouviu isso?','A boneca se mexeu!','Não abre essa porta!','Ela voltou do brejo!','O telefone tocou… e não tem ninguém!'];
ITM.cozinha={good:[['tomate',8],['queijo',9],['ovo',7],['pimenta',10],['cebola',7]],bad:[['mofo',-12]]};ITM.marca={good:[['frasco',9],['etiqueta',7],['laco',8],['glitter',10],['caixa',7]],bad:[['borrao',-12]]};
Object.assign(MAT,{tomate:[0,6,3,'#e0103a'],queijo:[3,6,6,'#ffd24a'],ovo:[10,0,3,'#ffffff'],pimenta:[0,7,6,'#ff2d55'],cebola:[7,2,3,'#9b6fd1'],frasco:[5,1,2,'#8ad4ff'],etiqueta:[10,2,5,'#e8e4d8'],laco:[1,6,4,'#ff2bd6'],glitter:[3,1,6,'#ffd24a'],caixa:[8,3,12,'#8a1c7c']});
Object.assign(MATN,{tomate:'Tomate',queijo:'Queijo',ovo:'Ovos',pimenta:'Pimenta',cebola:'Cebola roxa',frasco:'Frasco de cristal',etiqueta:'Etiqueta',laco:'Laço',glitter:'Glitter',caixa:'Caixa de veludo'});
const iconPx0=iconPx;iconPx=function(X,k,x,y,t){x=Math.round(x);y=Math.round(y);const R2=(a,b,w,h,c)=>F(X,x+a,y+b,w,h,c);
 if(k=='tomate'){R2(-4,-3,8,7,'#e0103a');R2(-3,-4,6,9,'#e0103a');R2(-2,-3,2,2,'#ff8a8a');R2(-1,-5,3,2,'#3a9a4a')}else if(k=='queijo'){for(let i=0;i<7;i++)R2(-4+i,-3+Math.floor(i/2),8-i,1,'#ffd24a');R2(-4,1,8,3,'#ffd24a');R2(-1,2,2,1,'#c8a030')}else if(k=='ovo'){R2(-3,-4,6,8,'#ffffff');R2(-4,-2,8,5,'#ffffff');R2(-2,-3,2,2,'#f4eef4')}else if(k=='pimenta'){for(let i=0;i<7;i++)R2(-4+i,-1+Math.round(Math.sin(i*.6)),2,3,'#e0103a');R2(3,-3,2,2,'#3a9a4a')}else if(k=='cebola'){R2(-3,-3,7,7,'#9b6fd1');R2(-1,-5,2,2,'#3a9a4a');R2(-2,-2,1,4,'#c9a0e8')}else if(k=='mofo'){R2(-4,-3,8,6,'#5a8a3a');R2(-2,-2,2,2,'#9ad08a');if(Math.sin(t*8)>0)R2(-1,-8,1,3,'#9ad08a')}
 else if(k=='frasco'){R2(-3,-3,6,7,'#8ad4ff');R2(-1,-6,2,3,'#ffd24a');R2(-2,-2,1,4,'#ffffff')}else if(k=='etiqueta'){R2(-4,-3,8,6,'#e8e4d8');R2(-3,-1,6,1,'#ff2bd6');R2(3,-3,1,1,'#12031c')}else if(k=='laco'){R2(-5,-2,4,4,'#ff2bd6');R2(1,-2,4,4,'#ff2bd6');R2(-1,-1,2,2,'#c01f5a')}else if(k=='glitter'){R2(-3,-3,6,7,'#ffffff55');[[-2,-1],[1,0],[-1,2],[2,-2]].forEach(([a,b])=>R2(a,b,1,1,'#ffd24a'))}else if(k=='caixa'){R2(-4,-3,8,7,'#8a1c7c');R2(-4,-3,8,1,'#c03aa0');R2(-1,-3,2,7,'#ffd24a')}else if(k=='borrao'){R2(-4,-2,8,4,'#2a1a14');R2(-2,-4,4,8,'#2a1a14')}else iconPx0(X,k,x,y,t)};

// ================= LIP SYNC JOGÁVEL =================
function lsyn(){gm('dock');const opp=S.ls.find(x=>x!=S.me);S.lpPerf=null;if(S.ls.includes(S.me)&&!S.spec){const riv=opp===S.riv,ttl=ce().f?'Lip Sync pela Coroa':S.as?'Lip Sync pelo Legado':'Lip Sync de Sobrevivência';A.innerHTML=`<div class=dhd>💋 ${ttl}${riv?' · ⚔️ REVANCHE!':''}</div><p class=sm>Contra ${Q[opp].n}. ${GH('danca')}${skTxt('danca')}<br>⭐ Aqui conta a sua habilidade de <b>Lip Sync</b> (${Q[S.me].s.lip}).</p>`;if(riv)say(opp,P(['Hoje você volta pra casa.','Senta e observa, querida.','Finalmente, só eu e você.']),1);gDanca({n:ce().f?36:28,fast:1,lip:1,opp,title:riv?'REVANCHE!':'Dublagem de Sobrevivência!'},p=>{S.lpPerf=p;dols(-1)})}else{scene('lip',{ls:S.ls.slice(),dance:0},1);dols(-1)}}

// ================= RIVALIDADE, PERGUNTAS E ACONTECIMENTOS =================
const PROV=(me,b,h)=>[`${me}, ${b.cid} mandou te buscar?`,`Nossa, ${me}, esse look veio de ${b.cid} mesmo?`,`Aproveita a Werk Room, ${me}. Não vai durar muito.`,`${me}, sua peruca tá me pedindo socorro.`,`Você não me assusta, ${me}.`].concat(h=='BOTTOM'?[`Bottom combina com você, ${me}.`,`Gostei do seu lip sync, ${me}. Treinando pra próxima?`]:h=='WIN'?[`Ganhou uma, ${me}? Sorte de principiante.`]:[]);
function declRiv(){if(S.riv!=null&&S.qs.includes(S.riv))return;S.riv=null;if(S.spec||S.ep<1)return;const c=S.qs.filter(i=>i!=S.me&&!S.ally[i]&&(S.rom[i]||0)<50).sort((a,b)=>S.rel[a]-S.rel[b]);if(!c.length)return;const r=c[0];S.riv=r;S.rel[r]=Math.min(S.rel[r],170);S.provN={};lg(-1,`⚔️ ${Q[r].n} declarou rivalidade com você!`);setTimeout(()=>say(r,P(['Que vença a melhor. Que no caso sou eu.','Fica esperta, querida. Eu tô de olho.','Essa competição só tem espaço pra uma de nós.']),1),1500)}
const QA=[{q:'Você sente saudade de casa também?',a:[['Muita. Mas a gente vai deixar nossa cidade orgulhosa.',40,'doce raiz dramática'],['Aqui é a minha casa agora.',20,'festeira vaidosa'],['Saudade é pra quem perde. Eu vim ganhar.',-15,'debochada']]},
{q:'Seja sincera: meu último look tava bom?',a:[['Tava um luxo, amiga!',30,'vaidosa doce'],['Tava ok… dava pra ousar mais.',25,'raiz misteriosa debochada'],['Sinceramente? Não.',-30,'']]},
{q:'Se você ganhar, o que vai fazer com o prêmio?',a:[['Ajudar a minha família.',35,'doce raiz'],['Comprar perucas até falir!',30,'festeira caótica debochada'],['Não é da sua conta.',-35,'']]},
{q:'Posso desabafar? Hoje não tá fácil.',a:[['Claro, tô aqui pra você.',50,'doce dramática raiz misteriosa'],['Agora não, preciso focar.',-25,''],['Conta, mas depois me empresta o rímel.',25,'debochada caótica festeira']]},
{q:'Você acredita em destino?',a:[['Acredito. A gente se encontrou aqui por algum motivo.',40,'misteriosa dramática doce'],['Acredito em ensaio.',25,'raiz debochada'],['Acredito em glitter.',30,'festeira caótica vaidosa']]},
{q:'Quem você acha que vai pra casa essa semana?',a:[['Ninguém merece, todas são incríveis.',20,'doce'],['Torço pra não ser nenhuma de nós duas.',40,'dramática festeira raiz'],['Você.',-50,'']]},
{q:'Como foi a primeira vez que você se montou?',a:[['Chorei de emoção no espelho.',40,'dramática doce'],['Um desastre lindo. Cílio colado na testa.',35,'caótica debochada festeira'],['Não lembro, faz tempo.',0,'misteriosa']]}];
function pergQ(i){const k=Math.floor(Math.random()*QA.length);S.ask={i,k};return`${nm1(S.me)}, posso te perguntar uma coisa?`}
function askShow(){const a=S.ask;if(!a||!S.qs.includes(a.i)){S.ask=null;return}const q=Q[a.i],m=$('#m');if(!m)return;if(a.riv){const L3=a.L;m.innerHTML=`<div class=pie><div class=pie-h>${av(q,64,0)}<div style=flex:1;min-width:0><b>⚔️ ${q.n} veio te provocar</b><p>“${L3}”</p></div></div><div class=pie-b>${[['💅 Devolver o shade',0],['😇 Ignorar com classe',1],['🕊️ Propor trégua',2]].map(([t,k])=>`<button class="btn sm" onclick="askR(${k})">${t}</button>`).join('')}</div><p class=sm>Responder não gasta ações.</p></div>`;return}
const QQ=QA[a.k];m.innerHTML=`<div class=pie><div class=pie-h>${av(q,64,0)}<div style=flex:1;min-width:0><b>${q.n}</b><p>“${QQ.q}”</p></div></div><div class=pie-b>${QQ.a.map(([t],k)=>`<button class="btn sm" onclick="askR(${k})">${t}</button>`).join('')}</div><p class=sm>Responder não gasta ações.</p></div>`}
function askR(k){const a=S.ask;S.ask=null;$('#m').innerHTML='';if(!a)return;const i=a.i,nm=Q[i].n.split(' ')[0];
if(a.riv){if(k==0){S.rel[i]=Math.max(0,S.rel[i]-40);S.fame[S.me]=Math.min(100,S.fame[S.me]+3);lg(S.me,P([`Querida, eu não discuto com quem eu ainda vou eliminar.`,`Guarda esse veneno pro lip sync, ${nm}.`,`Fofa. Volta quando tiver uma vitória.`]));lg(i,P(['Ah, é assim? Vamos ver.','Isso não fica assim!']))}else if(k==1){S.mo=Math.min(100,S.mo+6);lg(S.me,'(sorriso e silêncio)');lg(i,'…Nem uma resposta? Que audácia.')}else{if(S.rel[i]>120&&Math.random()<.35){S.rel[i]+=160;S.riv=null;lg(i,'Tá… trégua. Mas não se acostuma.');lg(-1,`🕊️ Você e ${Q[i].n} fizeram as pazes.`)}else{S.rel[i]=Math.max(0,S.rel[i]-15);lg(i,'Trégua? Você tá com medo, é isso?')}}werk();return}
const [t,v,lk]=QA[a.k].a[k],tp=bio(i).temp,d=v+(lk.includes(tp)?15:0);S.rel[i]=Math.max(0,Math.min(1000,S.rel[i]+d));lg(S.me,t);lg(i,d>=20?P(['Ai, que bom ouvir isso.','Você é das minhas!','Por isso eu gosto de você.','Obrigada, de coração.']):d>0?P(['Hm, faz sentido.','Justo.']):P(['Nossa… ok.','Vou lembrar disso.','Grossa, hein?']));werk()}
const HEV=[['casa','📱',i=>`${Q[i].n} recebeu um vídeo da família e está emocionada.`,(i,b)=>`Minha ${P(['mãe','vó','irmã'])} mandou um vídeo de ${b.cid}… disse que tá orgulhosa. Eu nunca tinha ouvido isso.`],['niver','🎂',i=>`Hoje é aniversário de ${Q[i].n}!`,()=>`Você lembrou do meu aniversário? Ninguém mais lembrou… obrigada.`],['febre','🤒',i=>`${Q[i].n} acordou com febre, mas se recusa a desistir.`,()=>'Tô morrendo de febre, mas eu não vim até aqui pra desistir.'],['carta','💌',i=>`Uma fã escreveu uma carta para ${Q[i].n}.`,(i,b)=>`Uma menina de ${b.cid} me escreveu dizendo que eu dei coragem pra ela. Tô sem chão.`]];
function humanEv(){if(S.hev&&S.hev.ep===S.ep)return;const o=S.qs.filter(i=>i!=S.me);S.hev={ep:S.ep};if(!o.length||Math.random()<.25)return;const e=Math.floor(Math.random()*HEV.length),i=P(o);S.hev={ep:S.ep,e,i};lg(-1,'🎬 '+HEV[e][2](i))}
const conv0=conversa;conversa=function(i,deep){if(S.hev&&S.hev.i===i&&!S.hev.done){S.hev.done=1;S.rel[i]=Math.min(1000,S.rel[i]+35);return HEV[S.hev.e][3](i,bio(i))}if(!deep&&(S.know||{})[i]>=1&&!S.ask&&Math.random()<.38&&!(S.askd=S.askd||{})[S.ep+'_'+i]){S.askd[S.ep+'_'+i]=1;return pergQ(i)}return conv0(i,deep)};
const fala0=fala;fala=function(i){const me=nm1(S.me),mb=bio(S.me),pool=[];const out=[...new Set(S.elo)].filter(x=>!S.qs.includes(x)),last=out[out.length-1];if(last!=null){const ally=(S.pa||[]).some(p=>p.includes(i)&&p.includes(last));pool.push(ally?`Sinto falta da ${nm1(last)}… ela era minha parceira.`:`A ${nm1(last)} foi embora e o camarim ficou maior.`)}const w=(S.ord||[])[0];if(w!=null&&w!==i&&S.qs.includes(w))pool.push(`Parabéns pra ${nm1(w)}, mas a próxima é minha.`);if(S.rel[i]>450)pool.push(`${me}, como é ${mb.cid}? Sempre quis conhecer.`,`${me}, depois me ensina aquele truque de maquiagem?`);if(S.riv===i)pool.push(...PROV(me,mb,S.hist[S.me].filter(x=>x).slice(-1)[0]));if(S.hev&&S.hev.i===i&&!S.hev.done)pool.push(HEV[S.hev.e][3](i,bio(i)));return pool.length&&Math.random()<.55?P(pool):fala0(i)};
function rivApproach(W,dt){if(S.riv==null||S.spec||!W.me||wblk())return;const e=W.ents.find(x=>x.id===S.riv);if(!e)return;S.provN=S.provN||{};const n=S.provN[S.ep]||0;if(n>=2)return;W.rv=(W.rv==null?R(14,22):W.rv)-dt;if(W.rv>0)return;if(!W.rvGo){W.rvGo=1;e.wander=0;e.path=bfs(W,...tOf(W,e.x,e.y),...nearFree(W,...tOf(W,W.me.x+18,W.me.y),e))||[]}if(Math.hypot(e.x-W.me.x,e.y-W.me.y)<30||!e.path.length){S.provN[S.ep]=n+1;W.rv=R(25,40);W.rvGo=0;e.wander=1;e.dir=W.me.x<e.x?1:2;const L3=P(PROV(nm1(S.me),bio(S.me),S.hist[S.me].filter(x=>x).slice(-1)[0]));say(e.id,L3,1);S.ask={i:e.id,riv:1,L:L3};setTimeout(()=>{if(S.ask&&S.ask.riv)askShow()},1200)}}
const DRB=(a,b)=>{const na=nm1(a),nb=nm1(b),ca=bio(a).cid,cb=bio(b).cid;return[[a,`${nb}, eu sei que foi você que mexeu nas minhas coisas!`],[b,`Prova, ${na}! Prova!`],[a,`Você é falsa desde o primeiro dia!`],[b,`Falsa é essa sua peruca!`],[a,`Volta pra ${cb}, querida!`],[b,`Pelo menos ${cb} tem classe. Diferente de ${ca}!`]]};
function drStage(W,dt){if(!S.dr||S.drs===S.ep)return;const [a,b]=S.dr,A1=W.ents.find(e=>e.id===a),B1=W.ents.find(e=>e.id===b);if(!A1||!B1)return;W.dt0=(W.dt0||0)+dt;if(W.dt0<2.5)return;if(!W.drGo){W.drGo=1;A1.wander=0;B1.wander=0;A1.path=bfs(W,...tOf(W,A1.x,A1.y),13,9)||[];B1.path=bfs(W,...tOf(W,B1.x,B1.y),16,9)||[];return}if(A1.path.length||B1.path.length)return;S.drs=S.ep;A1.dir=2;B1.dir=1;SAYT=0;DRB(a,b).forEach(([i,t],k)=>say(i,t,k*1700));W.ents.forEach(e=>{if(e.id!==a&&e.id!==b&&!e.me&&e.wander){e.path=[];e.wt=10;e.watch=1;e.dir=e.x<240?2:1}});setTimeout(()=>{if(!WD)return;WD.ents.forEach(e=>{e.watch=0;if(e.id===a||e.id===b)e.wander=1})},11000)}

// ================= MÚSICA =================
const MU={ctx:null,tm:0,nt:0,st:0,trk:null,out:null,audio:null,user:[],menuUser:0},TR2={menu:{b:96,prog:[[60,64,67,71],[57,60,64,67],[53,57,60,64],[55,59,62,65]],sty:'lounge'},l1:{b:124,prog:[[57,60,64],[53,57,60],[48,52,55],[55,59,62]],sty:'house',n:'Lantejoula Fever'},l2:{b:128,prog:[[62,65,69],[58,62,65],[55,58,62],[57,61,64]],sty:'disco',n:'Glitter Bomba'},l3:{b:112,prog:[[60,63,67],[56,60,63],[58,62,65],[55,59,62]],sty:'funk',n:'Passarela Pop'},l4:{b:132,prog:[[64,67,71],[60,64,67],[62,65,69],[59,62,67]],sty:'pop',n:'Coração de Neon'}};
function mCtx(){if(!MU.ctx){const C2=window.AudioContext||window.webkitAudioContext;if(!C2)return null;MU.ctx=new C2();const c=MU.ctx.createDynamicsCompressor();c.threshold.value=-16;c.ratio.value=4;const g=MU.ctx.createGain();g.gain.value=.55;g.connect(c);c.connect(MU.ctx.destination);MU.out=g;const nb=MU.ctx.createBuffer(1,MU.ctx.sampleRate*.5,MU.ctx.sampleRate),d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;MU.noise=nb}if(MU.ctx.state=='suspended')MU.ctx.resume();return MU.ctx}
const mf2=n=>440*Math.pow(2,(n-69)/12);
function vEnv(t,a,d,v,node){const g=MU.ctx.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d);node.connect(g);g.connect(MU.out);return g}
function vOsc(t,f,d,type,v,cut){const o=MU.ctx.createOscillator();o.type=type;o.frequency.setValueAtTime(f,t);let n=o;if(cut){const fl=MU.ctx.createBiquadFilter();fl.type='lowpass';fl.frequency.value=cut;o.connect(fl);n=fl}vEnv(t,.005,d,v,n);o.start(t);o.stop(t+d+.05)}
function vKick(t,v){const o=MU.ctx.createOscillator();o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(42,t+.12);vEnv(t,.002,.22,v||.9,o);o.start(t);o.stop(t+.3)}
function vNoise(t,d,hp,v){const s=MU.ctx.createBufferSource();s.buffer=MU.noise;const f=MU.ctx.createBiquadFilter();f.type='highpass';f.frequency.value=hp;s.connect(f);vEnv(t,.001,d,v,f);s.start(t);s.stop(t+d+.05)}
function mStep(s,t){const T3=MU.trk,q=s%16,bar=Math.floor(s/16)%4,ch=T3.prog[bar],r=ch[0],sty=T3.sty,ph=Math.floor(s/64)%2,six=60/T3.b/4;
 if(sty=='lounge'){if(q==0||q==10)vKick(t,.45);if(q==4||q==12)vNoise(t,.05,2500,.08);if(q%4==2)vNoise(t,.03,8000,.05);if(q%4==0)vOsc(t,mf2(r-24),six*3,'triangle',.22,600);if(q==0)ch.forEach(n=>vOsc(t,mf2(n),six*15,'sine',.05));if([0,6,10].includes(q)&&ph)vOsc(t,mf2(ch[(s>>2)%ch.length]+12),six*3,'triangle',.06)}
 else if(sty=='house'){if(q%4==0)vKick(t);if(q==4||q==12)vNoise(t,.12,1200,.28);if(q%4==2)vNoise(t,.09,7000,.14);else if(q%2)vNoise(t,.025,9000,.06);if(q%4==2)vOsc(t,mf2(r-24),six*1.6,'sawtooth',.2,500);if(q==3||q==11)ch.forEach(n=>vOsc(t,mf2(n),six*1.4,'square',.04,2200));if(ph&&q%2==0)vOsc(t,mf2(ch[(s/2|0)%ch.length]+12+(q>=8?12:0)),six*1.2,'square',.045,3000)}
 else if(sty=='disco'){if(q%4==0)vKick(t);if(q==4||q==12)vNoise(t,.14,1000,.26);if(q%2==0)vNoise(t,q%4==2?.12:.03,7500,.12);if(q%2==0)vOsc(t,mf2(r-24+(q%4==2?12:0)),six*1.6,'sawtooth',.2,700);if([2,6,10,14].includes(q))ch.forEach(n=>vOsc(t,mf2(n),six*.9,'sawtooth',.03,2600));if([0,3,6,10,12].includes(q))vOsc(t,mf2(ch[(s*7+bar)%ch.length]+12),six*2,'square',.05,3200)}
 else if(sty=='funk'){if([0,7,10].includes(q))vKick(t);if(q==4||q==12)vNoise(t,.12,1400,.3);if(q%2==0)vNoise(t,.03,8000,.08);if([0,3,7,10,14].includes(q))vOsc(t,mf2(r-24+([7,14].includes(q)?12:0)),six*1.2,'square',.2,600);if(q==4||q==12)ch.forEach(n=>vOsc(t,mf2(n+12),six*.8,'square',.035,2400));if(ph&&q%4==0)vOsc(t,mf2(ch[(s>>2)%ch.length]+24),six*2,'triangle',.06)}
 else{if(q==0||q==8||q==10)vKick(t);if(q==4||q==12)vNoise(t,.13,1100,.28);if(q%2==1)vNoise(t,.03,8500,.07);if(q%4==0)vOsc(t,mf2(r-24),six*3.5,'sawtooth',.18,600);if(q==0)ch.forEach(n=>vOsc(t,mf2(n),six*14,'sawtooth',.025,1800));if(q%2==0)vOsc(t,mf2(ch[((s>>1)+bar)%ch.length]+12+(ph?12:0)),six*1.6,'square',.045,3400)}}
function mStop(){clearInterval(MU.tm);MU.tm=0;if(MU.audio){try{MU.audio.pause()}catch(e){}MU.audio=null}}
function mPlay(k){mStop();if(MUTE)return;if(k=='menu'&&MU.menuUser&&MU.user[0])return playUser(MU.user[0]);const c=mCtx();if(!c)return;MU.trk=TR2[k]||TR2.l1;MU.st=0;MU.nt=c.currentTime+.05;MU.tm=setInterval(()=>{if(!MU.ctx)return;while(MU.nt<MU.ctx.currentTime+.12){mStep(MU.st,MU.nt);MU.nt+=60/MU.trk.b/4;MU.st++}},25)}
function playUser(u){mStop();try{if(!u.url)u.url=URL.createObjectURL(u.blob);const a=new Audio(u.url);a.loop=true;a.volume=.85;a.play().catch(()=>{});MU.audio=a}catch(e){}}
function trackPick(){if(MU.user.length){const u=P(MU.user);return{b:u.bpm||120,name:u.name,start:()=>{if(!MUTE)playUser(u)}}}const k=P(['l1','l2','l3','l4']);return{b:TR2[k].b,name:TR2[k].n+' (original)',start:()=>mPlay(k)}}
function loop(k){mPlay(k)}
function music(){if(MUS){MUS=0;mStop()}else{MUS=1;mPlay('menu')}}
const tone0=tone;
// músicas do jogador (ficam salvas neste navegador)
function mDB(){return new Promise((ok,no)=>{try{const r=indexedDB.open('dsb_musicas',1);r.onupgradeneeded=()=>r.result.createObjectStore('m',{keyPath:'id'});r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)}catch(e){no(e)}})}
async function musLoad(){try{const db=await mDB(),tx=db.transaction('m','readonly'),rq=tx.objectStore('m').getAll();rq.onsuccess=()=>{MU.user=(rq.result||[]).filter(x=>x.id!='cfg');const c=(rq.result||[]).find(x=>x.id=='cfg');MU.menuUser=c?c.menu:0}}catch(e){}}
async function musSave(u){try{const db=await mDB();db.transaction('m','readwrite').objectStore('m').put(u)}catch(e){}}
async function musDel(id){MU.user=MU.user.filter(u=>u.id!=id);try{const db=await mDB();db.transaction('m','readwrite').objectStore('m').delete(id)}catch(e){}musV()}
function musAdd(fs){[...fs].slice(0,12).forEach(f=>{const u={id:'u'+Date.now()+Math.random().toString(36).slice(2,6),name:f.name.replace(/\.[^.]+$/,'').slice(0,40),bpm:120,blob:f};MU.user.push(u);musSave(u)});setTimeout(musV,50)}
function musBpm(id,v){const u=MU.user.find(x=>x.id==id);if(u){u.bpm=Math.max(60,Math.min(200,+v||120));musSave(u)}}
let TAPS=[];function musTap(id){const n=performance.now();TAPS=TAPS.filter(t=>n-t<3000);TAPS.push(n);if(TAPS.length>=4){const d=(TAPS[TAPS.length-1]-TAPS[0])/(TAPS.length-1);musBpm(id,Math.round(60000/d));musV()}else{const b=$('#tap_'+id);if(b)b.textContent=`🥁 ${TAPS.length}/4`}}
function musV(){gm('full');A.innerHTML=`<h2>🎵 Minhas músicas</h2><div class=pan><p>Escolha músicas que você tem no aparelho (MP3, M4A, OGG…). Elas passam a tocar nos lip syncs, nas provas de dança e de canto. Ficam guardadas só neste navegador.</p><p class=sm>Para as flechas caírem no ritmo, informe o BPM da música ou toque no botão 🥁 junto com a batida (4 toques).</p><input type=file id=mfile accept="audio/*" multiple onchange="musAdd(this.files)"></div>
${MU.user.length?MU.user.map(u=>`<div class="pan row"><b style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis">🎶 ${u.name}</b><label class=sm>BPM <input id="bpm_${u.id}" type=number min=60 max=200 value=${u.bpm} style="width:70px" onchange="musBpm('${u.id}',this.value)"></label><button class="btn sm ghost" id="tap_${u.id}" onclick="musTap('${u.id}')">🥁 Tap</button><button class="btn sm" onclick="playUser(MU.user.find(x=>x.id=='${u.id}'))">▶</button><button class="btn sm ghost" onclick="musDel('${u.id}')">✕</button></div>`).join('')+`<label class=pan style=display:block><input type=checkbox id=mmenu ${MU.menuUser?'checked':''} onchange="MU.menuUser=this.checked?1:0;musSave({id:'cfg',menu:MU.menuUser})"> Usar a primeira música também no menu</label>`:'<p class=sm>Nenhuma música adicionada ainda. Sem músicas suas, o jogo usa as trilhas originais.</p>'}
<div class=c><button class="btn ghost" onclick="mStop()">⏹ Parar</button><button class=btn onclick=window.title()>Voltar</button></div>`}
musLoad();

// ================= SPRITE 28x48 — mesmo estilo dos retratos (peruca em miniatura, olhos de boneca, contorno) =================
function hairModel(o,key){
const I=k=>{const n=OP[k][1].length;return(((o[k]|0)%n)+n)%n};
const ws=I('ws'),wt=ws==10||ws==3?1:I('wt'),bgs=ws==9||ws==16?1:I('bg'),fs=I('fs'),N=56,CX=27.5;
let seed=7;for(const c of key)seed=(seed*31+c.charCodeAt(0))>>>0;const hh=(a,b)=>{let h=(Math.imul(a+11,73856093)^Math.imul(b+7,19349663)^seed)>>>0;h=Math.imul(h^(h>>>13),1274126177)>>>0;return((h^(h>>>16))>>>0)%1000};
const ellF=(cx,cy,rx,ry)=>(u,v)=>((u-cx)/rx)**2+((v-cy)/ry)**2<=1;
const MX=p=>p.map(([x,y])=>[55-x,y]);
const FB={13:22,14:20,15:18,16:17};for(let y=17;y<=32;y++)FB[y]=16;
Object.assign(FB,[{33:17,34:17,35:18,36:19,37:20,38:21,39:23,40:25},{33:16,34:16,35:17,36:18,37:19,38:20,39:22,40:24},{33:16,34:16,35:16,36:17,37:18,38:19,39:21,40:23},{32:17,33:17,34:18,35:19,36:20,37:21,38:22,39:24,40:26},{33:16,34:17,35:17,36:18,37:19,38:20,39:21,40:23,41:25},{15:19,16:18,17:17,18:17,30:16,31:17,32:17,33:18,34:18,35:19,36:20,37:21,38:22,39:24,40:26}][fs]);
const CHIN=Math.max(...Object.keys(FB).map(Number)),inFace=(x,y)=>FB[y]!=null&&x>=FB[y]&&x<=55-FB[y];
// ---- mechas ----
const LOCKS=[];let LID=0;
const lock=(pts,w0,w1,layer,opt)=>{LOCKS.push(Object.assign({pts,w0,w1,layer,id:LID++},opt||{}))};
const curl=(cx,cy,r,layer,opt)=>{LOCKS.push(Object.assign({curl:[cx,cy,r],layer,id:LID++},opt||{}))};
const both=(pts,w0,w1,layer,opt)=>{lock(pts,w0,w1,layer,opt);lock(MX(pts),w0,w1,layer,opt)};
const wav=(pts,a,f,ph)=>pts.map(([x,y],i)=>[x+(i>1?Math.sin(y*f+ph)*a:0),y]);
const W1=wt==1?1.3:0;
let UNDER=null,TOP=6,NOBG=0,SPLIT=0,DECO=null;
const longSide=(end,inC)=>{const e=end,c=inC?2:0;
 both(wav([[23,6],[15,11],[11,22],[10,34],[10,e-6],[11+c,e]],W1,.5,0),6,4.5,1);
 both(wav([[19,9],[12,17],[9,28],[8,40],[9,e-2]],W1,.5,1),5,3.5,1);
 both(wav([[25,4],[17,8],[12,15],[11,26],[12,36],[13,e-4],[14+c,e]],W1,.45,.5),5,3.5,6,{shine:1});
 both(wav([[26,4],[19,7],[15,13],[14,22],[14,32],[15,e-8],[16+c,e-2]],W1,.45,2),4.5,3.5,6,{shine:1})};
switch(ws){
case 0:UNDER=(u,v)=>ellF(CX,21,15.5,15.5)(u,v)||(v>21&&v<52&&Math.abs(u-CX)<16);TOP=5;longSide(53);break;
case 1:UNDER=(u,v)=>ellF(CX,20,15.5,15)(u,v)||(v>20&&v<38&&Math.abs(u-CX)<15.5);TOP=5;longSide(39,1);break;
case 2:{UNDER=(u,v)=>ellF(CX,23,20,20)(u,v)&&v<46;TOP=3;for(let a=0;a<26;a++){const t=Math.PI*(0.95+a/25*1.1),r=17.5,cx=CX+Math.cos(t)*r*1.08,cy=23+Math.sin(t)*r;if(cy<46)curl(cx,cy,4.6,1)}for(let k=0;k<7;k++){const yy=26+k*3;curl(10.5-k%2,yy,4,1);curl(45+k%2,yy,4,1)}both([[25,4],[17,7],[13,13],[12,21]],5,3.5,6,{shine:1});break}
case 3:{UNDER=(u,v)=>ellF(CX,20,21.5,20)(u,v)&&v<40;TOP=0;let k=0;for(let y=1;y<41;y+=3.4)for(let x=4+((k++)%2)*1.9;x<52;x+=3.8){if(ellF(CX,20,20,19)(x,y)&&!(y>14&&Math.abs(x-CX)<11.5))curl(x+((hh(x|0,y|0)%3)-1)*.4,y,2.6,1)}for(let x=17;x<=38;x+=3.6)curl(x,13+Math.abs(x-CX)*.08,2.6,6);break}
case 4:UNDER=(u,v)=>ellF(CX,20,13.5,13.5)(u,v)&&v<26;TOP=0;curl(CX,5,5.5,1,{shine:1});curl(CX-4,6,3.2,1);curl(CX+4,6,3.2,1);both([[17,22],[16,15],[20,10],[26,8]],4.5,4,6,{shine:1});both([[20,16],[22,11],[27,9]],4,3,6);break;
case 5:UNDER=(u,v)=>(ellF(CX,13,14.5,13)(u,v)||(v>13&&v<27&&Math.abs(u-CX)<14))&&v>0;TOP=0;both([[16,26],[14,16],[17,6],[25,1],[30,2]],6,5,1,{shine:1});both([[19,22],[18,13],[22,6],[28,4]],5,4,6,{shine:1});break;
case 6:UNDER=(u,v)=>ellF(CX,21,13,13)(u,v)&&v<16;TOP=-1;[[CX,16,CX,0],[CX-2.5,17,CX-4,3],[CX+2.5,17,CX+4,3]].forEach(([a,b,c,d],k)=>lock([[a,b],[(a+c)/2,(b+d)/2+1],[c,d]],5,1.2,6,{shine:k==0}));break;
case 7:UNDER=(u,v)=>ellF(CX,20,14.5,14)(u,v)&&v<25;TOP=5;lock([[38,8],[30,6],[22,7],[17,12],[16,20]],6,4,6,{shine:1});lock([[36,12],[30,10],[24,11],[20,16]],4.5,3,6);lock([[40,10],[39,18],[39,23]],4.5,3.5,6);lock([[15,14],[15,20],[16,25]],4,3,6);break;
case 8:UNDER=(u,v)=>ellF(CX,21,15,15)(u,v)&&v<30;TOP=5;both([[26,5],[19,7],[15,13],[14,22]],5,4.5,6,{shine:1});both([[22,6],[16,10],[13,17],[12,24]],4.5,4,6);[11.5,14.5].forEach(bx=>{for(let y=24;y<55;y+=2.2){const off=(Math.floor(y/2.2)%2?.7:-.7);curl(bx+off,y,1.7,1,{braid:1});curl(55-bx-off,y,1.7,1,{braid:1})}});break;
case 9:UNDER=(u,v)=>ellF(CX,20,16,15.5)(u,v)||(v>20&&v<37&&Math.abs(u-CX)<16);TOP=5;both([[24,4],[16,8],[12,16],[11,27],[11,36]],5.5,5,1,{blunt:1});both([[26,4],[19,7],[15,14],[15,25],[15,35]],4.5,4.5,6,{shine:1,blunt:1});break;
case 10:{UNDER=(u,v)=>ellF(CX,24,20,22)(u,v)||(v>24&&v<54&&Math.abs(u-CX)<19.5);TOP=2;let k=0;for(let y=3;y<55;y+=3.6)for(let x=7+((k++)%2)*1.9;x<49;x+=3.8){if(UNDER(x,y)&&!(y>11&&Math.abs(x-CX)<12.5))curl(x,y,2.9,1)}for(let y=12;y<52;y+=3.6){curl(14.5,y,2.8,6);curl(41,y+1.8,2.8,6)}both([[25,4],[18,7],[15,12]],5,4,6);break}
case 12:{UNDER=(u,v)=>ellF(CX,21,16.5,16)(u,v)||(v>21&&v<48&&Math.abs(u-CX)<17.5);TOP=4;const wv=(pts,ph)=>wav(pts,2.2,.42,ph);
 lock(wv([[24,5],[16,10],[12,20],[11,32],[12,44]],0),6,4.5,1);lock(wv([[30,5],[39,10],[44,20],[45,32],[44,46]],1),7,5,1);
 lock(wv([[25,4],[18,8],[14,15],[13,25],[14,36],[15,46]],.5),5,4,6,{shine:1});lock(wv([[22,4],[30,6],[38,11],[42,20],[42,32],[41,46]],2),6,4.5,6,{shine:1});
 lock([[21,5],[28,9],[34,15],[38,22]],6,4,6,{shine:1});lock([[24,7],[30,12],[35,19]],3.5,2.5,6);break}
case 13:UNDER=(u,v)=>ellF(CX,20,14,13.5)(u,v)&&v<24;TOP=0;both([[18,22],[16,14],[20,8],[27,5]],4.5,4,6,{shine:1});both([[21,16],[23,10],[27.5,7]],4,3,6);lock([[CX,4],[33,0],[42,2],[47,10],[48,22],[46,34],[47,42]],7,3,1,{shine:1});lock([[CX,4],[30,1],[38,3],[43,12],[44,26]],4,2,1);curl(CX,4,2.6,6);break;
case 14:UNDER=(u,v)=>ellF(CX,20,14.5,14)(u,v)&&v<24;TOP=5;both([[27.5,5],[21,7],[16,12],[15,19]],5,4,6,{shine:1});both([[12,16],[8,22],[7,30],[8,38],[10,44]],6,3,6,{shine:1});both([[13,17],[10,26],[11,36]],3.5,2.5,6);[[13,16],[42,16]].forEach(([x,y])=>{curl(x,y,1.8,6)});break;
case 15:{UNDER=(u,v)=>ellF(CX,21,24,22)(u,v)&&v<44;TOP=-1;for(let k=0;k<11;k++){const a=Math.PI*(1.05+k*.09),x1=CX+Math.cos(a)*23,y1=21+Math.sin(a)*22;lock([[CX+Math.cos(a)*6,14+Math.sin(a)*4],[CX+Math.cos(a)*15,18+Math.sin(a)*14],[x1,y1]],6,4,1,{shine:k%2==0})}for(let k=0;k<5;k++){lock([[14-k*.5,24+k*4],[7-k*.3,28+k*4]],5,3,1);lock([[41+k*.5,24+k*4],[48+k*.3,28+k*4]],5,3,1)}both([[27,3],[19,5],[14,11],[13,19]],5.5,4,6,{shine:1});break}
case 16:UNDER=(u,v)=>ellF(CX,20,16,15.5)(u,v)||(v>20&&v<47&&Math.abs(u-CX)<16.5);TOP=5;both([[24,4],[16,8],[12,16],[11,28],[11,46]],5.5,5,1,{blunt:1});both([[26,4],[19,7],[15,14],[15,28],[15,45]],4.5,4.5,6,{shine:1,blunt:1});break;
case 17:UNDER=(u,v)=>ellF(CX,20,14.5,14)(u,v)||(v>20&&v<44&&Math.abs(u-CX)<15);TOP=0;[[17,6],[38,6]].forEach(([x,y])=>{curl(x,y,6,1,{shine:1});curl(x-2,y-1,3,1);curl(x+2,y+2,3,1)});both([[26,5],[19,8],[15,14],[14,24],[14,34],[15,43]],4.5,3.5,6,{shine:1});both([[23,6],[17,12],[12,22],[11,34]],4,3,6);break;
default:if(typeof hair27=='function'&&ws>=HAIR27){const R=hair27(ws,{lock,curl,both,wav,longSide,ellF,CX,hh,MX});UNDER=R.U;TOP=R.T;NOBG=R.nb|0;SPLIT=R.split|0;DECO=R.deco||null;break}UNDER=(u,v)=>ellF(CX,20,14.5,14)(u,v)&&v<25;TOP=5;both([[26,5],[19,7],[15,13],[15,20]],5,4,6,{shine:1});lock([[33,7],[40,8],[44,16],[45,26],[43,36],[44,46],[42,53]],7,4,6,{shine:1});lock([[36,10],[41,18],[41,30],[39,42]],4,3,6)}
if(ws!=3&&ws!=6&&ws!=10&&ws!=12&&ws!=15&&!NOBG){
 if(bgs==0){both([[27.5,5],[22,8],[18,12],[16,18]],4.5,3.5,6,{shine:1})}
 else if(bgs==1){for(let x=17.5;x<=38;x+=3.4)lock([[x,7],[x+.3,18.6]],4,3.6,6,{blunt:1,shine:1})}
 else if(bgs==2){lock([[36,5],[29,8],[22,12],[16,19]],5.5,4,6,{shine:1});lock([[38,8],[31,11],[25,15],[19,19]],4.5,3,6);lock([[33,5],[38,12],[39,18]],4,3,6)}
 else if(bgs==3){both([[27,6],[24,10],[21,15],[18,21]],4.5,3,6,{shine:1});both([[25,6],[19,9],[16,14],[16,20]],4,3,6)}
 else{lock([[15,17],[16,8],[23,2],[32,2],[38,7],[40,15]],6.5,5,6,{shine:1});lock([[19,15],[21,8],[27,5],[33,7],[36,13]],4.5,4,6)}}
{const nA=OP.ac[1].length,acH=o.civ?0:(((o.ac|0)%nA)+nA)%nA;if([7,11,12,13].includes(acH)&&[4,5,6,13,17].includes(ws)){TOP=5;if(ws==6)LOCKS.length=0;for(let i=LOCKS.length-1;i>=0;i--){const L=LOCKS[i];if(L.curl?L.curl[1]<11:L.pts.every(p=>p[1]<9))LOCKS.splice(i,1);else if(!L.curl&&L.pts.some(p=>p[1]<7))L.clip=7}const U0=UNDER;if(U0)UNDER=(u,v)=>v>=7&&U0(u,v)}}
// ---- rasterização das mechas ----
const segInfo=(L,u,v)=>{if(L.clip&&v<L.clip)return null;if(L.curl){const[cx,cy,r]=L.curl,d=Math.hypot(u-cx,v-cy);if(d>r)return null;return{t:0,s:((u-cx)*.7+(v-cy)*.7)/r,d:d/r}}
 const P=L.pts;let best=null,acc=0,tot=0;for(let i=0;i<P.length-1;i++)tot+=Math.hypot(P[i+1][0]-P[i][0],P[i+1][1]-P[i][1]);
 for(let i=0;i<P.length-1;i++){const[ax,ay]=P[i],[bx,by]=P[i+1],dx=bx-ax,dy=by-ay,l2=dx*dx+dy*dy,len=Math.sqrt(l2);let k=((u-ax)*dx+(v-ay)*dy)/l2;k=Math.max(0,Math.min(1,k));const qx=ax+dx*k,qy=ay+dy*k,dd=Math.hypot(u-qx,v-qy),sg=Math.sign(dx*(v-ay)-dy*(u-ax))||1;if(!best||dd<best.dd)best={dd,t:(acc+len*k)/tot,sg};acc+=len}
 let w=(L.w0+(L.w1-L.w0)*best.t)/2;if(!L.blunt&&best.t>.82)w*=1-(best.t-.82)/.18*.75;if(best.dd>w)return null;return{t:best.t,s:best.sg*best.dd/w*(P[P.length-1][0]<CX?-1:1),d:best.dd/w}};
const hairTone=(L,g)=>{let k=3;if(g.s<-.4)k=4;if(g.s>.45)k=2;if(L.curl){k=g.s<-.35?4:g.s>.4?2:3;if(g.s<-.65&&g.d>.3)k=5;if(L.braid&&g.s>.1)k=2}else{if(L.shine&&g.t>.1&&g.t<.26&&g.s<.2)k=5;else if(g.t>.12&&g.t<.3&&g.s<-.1)k=4;if(g.t>.86)k=Math.min(k,2)}if(wt==2&&!L.curl&&L.id%3==0&&k>=3)k=Math.min(5,k+1);return k};
return{LOCKS,UNDER,TOP,segInfo,hairTone,FB,CHIN,inFace,ws,NOBG,SPLIT,DECO}}
const SPHC={};
function divaAtt(vk,civ){let h=17;for(const c of vk)h=(Math.imul(h,131)+c.charCodeAt(0))>>>0;h=(h^(h>>>15))>>>0;return civ?[3,1,3][h%3]:[0,1,2,4,0,1,3,2,4,1][h%10]}
// (o sprite antigo 28x48 foi removido na versão 3.0: o 32x56 abaixo é o único em uso)
// ================= SPRITE 32x56 — mais resolução: rosto detalhado, corpo com anatomia, roupas sombreadas =================
const SPW3=32,SPH3=56,SPHC3={};
function sprC(q,dir,fr,o2){const o=Object.assign({},q.o||(q.o=ro()),o2||{}),ok=Object.keys(OP).map(k=>o[k]|0).join('.')+'|'+(o.bd|0)+(o.civ?'c':'')+(o.fem?'f':''),key=ok+'|'+dir+'|'+fr+'|s3';if(SPC[key])return SPC[key];
const cv=document.createElement('canvas');cv.width=SPW3;cv.height=SPH3;
try{const view=dir==2?1:dir,d=fr>=5?sitComp(spr3(o,view,fr==6?3:0,ok),view):spr3(o,view,fr,ok),X=cv.getContext('2d'),id=X.createImageData(SPW3,SPH3);for(let y=0;y<SPH3;y++)for(let x=0;x<SPW3;x++){const s=(y*SPW3+x)*4,t=(y*SPW3+(dir==2?SPW3-1-x:x))*4;for(let k=0;k<4;k++)id.data[t+k]=d[s+k]}X.putImageData(id,0,0)}catch(e){console.error('sprite',e)}
return SPC[key]=cv}
function spr3(o,view,fr,ok,HO){
const W=SPW3,Hh=SPH3,CX=16,I=k=>{const n=OP[k][1].length;return(((o[k]|0)%n)+n)%n},V=k=>OP[k][1][I(k)];
const civ=!!o.civ,fem=!civ||!!o.fem,drag=!civ,man=civ&&!fem,side=view==1,back=view==3;
const VEC=['#ff5fae','#b04aff','#ff8a3d','#ffc83a','#22d6a6','#3a9aff','#8a3cff','#ff2b6a','#ff9bd0','#7a3ac0','#ffd24a','#3ddc97'];
const sk=V('k'),hc=V('wc'),oc=V('oc'),ic=V('ic'),ec=drag?VEC[I('ec')]:V('ec');
const op=I('op'),nl=I('nl'),pad=civ?0:I('sh'),er=I('er'),gf=I('gf'),ac=civ?0:I('ac'),nk=civ?0:I('nk'),bd=(o.bd|0)%4,ls=I('ls'),ft=civ?-1:(typeof ftBase27=='function'?ftBase27(I('ft')):I('ft'));
const KL='#14060e',gold='#ffcf3a',goldD='#c0841a',goldL='#fff2a8';
const S=[mixc(sk,'#2a0818',.62),mixc(sk,'#5a1a30',.33),mixc(sk,'#8a3040',.16),sk,mixc(sk,'#fff4e8',.3)];
const H=[mixc(hc,'#0a0210',.78),mixc(hc,'#1a0626',.5),mixc(hc,'#2a0b36',.26),hc,mixc(hc,'#fff6dc',.34),mixc(hc,'#ffffff',.66)];
const Cl=[mixc(oc,'#0a0210',.7),mixc(oc,'#2a0b36',.34),oc,mixc(oc,'#ffffff',.34),mixc(oc,'#ffffff',.78)];
const SP2=[mixc(ec,'#0a0210',.6),mixc(ec,KL,.3),ec,mixc(ec,'#ffffff',.35),mixc(ec,'#ffffff',.75)];
const lc=man?S[1]:civ?mixc(V('lc'),sk,.3):V('lc'),LD=mixc(lc,KL,.45),LL=mixc(lc,'#ffffff',.5);
const N=W*Hh,COL=new Array(N).fill(null),REG=new Uint8Array(N),SUB=new Int16Array(N).fill(-1);
const put=(x,y,c,r,s)=>{x=Math.round(x);y=Math.round(y);if(x<0||y<0||x>=W||y>=Hh)return;const p=y*W+x;COL[p]=c;REG[p]=c==null?0:r;SUB[p]=s==null?-1:s};
const at=(x,y)=>x<0||y<0||x>=W||y>=Hh?0:REG[y*W+x];
const hk=(a,b)=>{let h=(Math.imul(a+5,73856093)^Math.imul(b+3,19349663))>>>0;h=Math.imul(h^(h>>>13),1274126177)>>>0;return((h^(h>>>16))>>>0)%1000};
const AT=divaAtt(ok,civ);
// ================= cabeça (cache por vista) =================
const hkey=ok+'|'+view;let HD=SPHC3[hkey];
if(!HD){const N28=drag&&typeof cabelo28=='function'/* 23.0: com o cabelo novo, o antigo não é nem calculado (era metade do tempo de criar uma boneca) */,HM=N28?{LOCKS:[],ws:0}:hairModel(o,ok+'|m7|0'),K=17/24,map=(x,y)=>[28+(x+.5-CX)/K,13+(y+.5-8.5)/K];
 const PL={10:11,11:10,12:9,13:9,14:9,15:8,16:8,17:8,18:8,19:8,20:7,21:7,22:8,23:8,24:8,25:9,26:10,27:11},PF=(x,y)=>PL[y]!=null&&x>=PL[y]&&x<=(y>=26?15:16);
 const RF=(x,y)=>((x+.5-16)/8.4)**2+((y+.5-18.6)/(y<18?9.4:8.6))**2<=1;
 const back1=[],front=[],B1=(x,y,c,s)=>{if(side&&x<12&&y>18)return;back1.push([x,y,c,s])},F1=(x,y,c,r,s)=>front.push([x,y,c,r,s]);
 const STR=new Map(),SIDEC=new Map(),F28=[];
 if(side){// perfil dedicado: rosto delicado + cabelo com o volume/comprimento do modelo frontal
  // 3.6: o mapa do cabelo frontal é lido numa grade 10 px mais larga, para saber o volume que passava da borda do sprite
  const SPL={9:13,10:11,11:10,12:10,13:9,14:9,15:9,16:9,17:9,18:9,19:9,20:9,21:8,22:8,23:9,24:9,25:10,26:11},SBK=y=>y<=22?19:{23:19,24:18,25:17,26:15}[y];
  const faceV=(x,y)=>SPL[y]!=null&&x>=SPL[y]&&x<=SBK(y)&&(y>=19||RF(x,y));
  if(N28){for(let y=0;y<48;y++)for(let x=0;x<W;x++)if(faceV(x,y))F28.push([x,y,(!faceV(x,y+1)&&x>=11)||x>=18||(x==17&&y>=20&&y<=22)?S[2]:x==SPL[y]&&y>=13&&y<=16?S[4]:S[3],4])}else{
  const WW=W+10,hm=new Uint8Array(WW*48),l6=new Uint8Array(W*48);for(let y=0;y<48;y++)for(let x=0;x<WW;x++){const[u,v]=map(x,y);let h=HM.UNDER&&y<30&&HM.UNDER(u,v)?1:0;for(const L of HM.LOCKS)if(HM.segInfo(L,u,v)){h=1;if(L.layer==6&&x<W)l6[y*W+x]=1}hm[y*WW+x]=h}
  const H0=(x,y)=>x>=0&&x<WW&&y>=0&&y<48&&hm[y*WW+x];
  let bg=0;for(let y=14;y<=16;y++)for(let x=11;x<=16;x++)if(l6[y*W+x]&&RF(x,y))bg++;const bang=bg>=4||HM.ws==9||HM.ws==16;
  // mesma cabeça redonda da frente; metade da frente é rosto, a de trás é cabelo (silhueta frontal deslocada para trás)
  // 3.4: perfil desenhado (antes era o círculo da frente cortado, com o nariz como 1 pixel solto): testa reta, nariz de botão, lábios e queixo
  let tyH=99;for(let p=0;p<WW*48;p++)if(hm[p]){tyH=(p/WW)|0;break}let mxR=0;for(let p=0;p<WW*48;p++)if(hm[p])mxR=Math.max(mxR,p%WW);const shR=Math.max(0,Math.min(2,31-mxR));
  // 3.6: em vez de cortar reto na coluna 31, o volume de trás (x>XC) é comprimido para caber até x30, com a curva preservada
  const XC=21,mxE=mxR+shR,kC=mxE>30?(30-XC)/(mxE-XC):1,Hc=(x,y)=>{if(x<=XC)return H0(x,y);const a=XC+(x-XC)/kC,b=XC+(x+1-XC)/kC;for(let q=Math.floor(a);q<Math.max(Math.floor(a)+1,Math.ceil(b));q++)if(H0(q,y))return 1;return 0};let hlC=12;for(let y=6;y<22;y++)if(RF(15,y)&&!H0(15,y)){hlC=Math.max(10,y);break}const dome=(x,y)=>((x+.5-17)/10.2)**2+((y+.5-18.5)/(18.5-tyH))**2<=1;
  const HB=new Uint8Array(W*48);
  for(let y=0;y<48;y++)for(let x=0;x<W;x++){let h=Hc(x,y)||Hc(x-shR,y)||(y<=20&&Hc(x-1,y))||(RF(x,y)&&x>18);
   if(h&&x<16&&y>15&&!faceV(x,y))h=false;if(h&&x<16&&y<16&&!dome(x,y))h=false;if(h&&y>=10&&x<16&&!RF(x,y)&&!RF(x+1,y)&&!(bang&&RF(x+2,y)&&y<=16))h=false;
   if(faceV(x,y)&&x<19){const fx=Math.round(16-Math.max(0,x-8)*8/11);const VH=q=>q>=0&&q<W&&(l6[y*W+q]||(!RF(q,y)&&H0(q,y)));h=(VH(fx)||VH(31-fx))&&!(y>=20&&x<17)}
   HB[y*W+x]=h?1:0}
  {const hb=(x,y)=>x>=0&&x<W&&y>=0&&y<48&&HB[y*W+x],free=(x,y)=>!(faceV(x,y)&&x<19);
   for(let it=0;it<2;it++)for(let y=1;y<47;y++)for(let x=1;x<W-1;x++){const p=y*W+x;if(!free(x,y))continue;const n=hb(x-1,y)+hb(x+1,y)+hb(x,y-1)+hb(x,y+1);if(!HB[p]&&((hb(x-1,y)&&hb(x+1,y))||(hb(x,y-1)&&hb(x,y+1))||n>=3))HB[p]=1;else if(HB[p]&&n<=1)HB[p]=0}
   const be=[];for(let y=0;y<48;y++){be[y]=-1;for(let x=W-1;x>=16;x--)if(HB[y*W+x]){be[y]=x;break}}
   for(let y=8;y<47;y++){if(be[y]<0||be[y-1]<0||be[y+1]<0)continue;const m=Math.round((be[y-1]+be[y]*2+be[y+1])/4);if(m>be[y])for(let x=be[y]+1;x<=m;x++)HB[y*W+x]=1;else for(let x=m+1;x<=be[y];x++)HB[y*W+x]=0}
   const bo=[];for(let x=0;x<W;x++){bo[x]=-1;for(let y=47;y>=20;y--)if(HB[y*W+x]){bo[x]=y;break}}
   for(let x=17;x<W-1;x++){if(bo[x]<0||bo[x-1]<0||bo[x+1]<0)continue;const m=Math.round((bo[x-1]+bo[x]*2+bo[x+1])/4);if(m<bo[x])for(let y=m+1;y<=bo[x];y++)HB[y*W+x]=0;else for(let y=bo[x]+1;y<=m;y++)HB[y*W+x]=1}}
  // 3.6: barra em pontas de mecha (antes: linha reta). Mechas de 3 px com comprimentos levemente diferentes e
  // as bordas 1 px mais curtas = ponta afilada. Nos cachos, a barra e as costas viram ondinhas (cacho a cacho).
  const curlyS=[2,3,10,15].includes(HM.ws)||I('wt')==1,braidS=HM.ws==8,wavyS=HM.ws==12,streakS=I('wt')==2;
  {const lh=i=>((Math.imul(i+31,2654435761)^Math.imul(HM.ws+3,40503))>>>0)%5;
   for(let x=16;x<W;x++){let b=-1;for(let y=47;y>=22;y--)if(HB[y*W+x]){b=y;break}if(b<26)continue;
    const li=Math.floor((x+1)/3),c=(x+1)%3,cut=(curlyS?0:[0,1,1,2,0][lh(li)])+(c!=1?1:0);for(let y=b;y>b-cut&&y>22;y--)HB[y*W+x]=0}
   if(curlyS)for(let y=12;y<47;y++){let e=-1;for(let x=W-1;x>=18;x--)if(HB[y*W+x]){e=x;break}if(e<0)continue;if(((y+1)%3)==0)HB[y*W+e]=0}}
  // 3.6: costeleta. Perto da orelha (linhas 18–22) a borda do cabelo colada no rosto recua 1 px; a massa deixa de
  // parecer uma placa vertical atrás da bochecha
  for(let y=18;y<=22;y++){let x0=-1;for(let x=12;x<=19;x++)if(HB[y*W+x]&&faceV(x,y)){x0=x;break}if(x0>=15)HB[y*W+x0]=0}
  // 3.5: mecha do lado próximo. De frente, perucas longas caem ao lado do rosto até o peito; de perfil essa
  // mecha cai atrás da orelha e por cima do ombro (antes ia toda para as costas e a silhueta frontal se perdia)
  {let sb=0;for(let y=27;y<48;y++)for(let x=3;x<=10;x++)if(H0(x,y))sb=y;
   if(sb>=31)for(let y=21;y<=Math.min(sb,46);y++){const x0=16+Math.floor((y-21)/8),w=y>=sb-1?3:4;for(let x=x0;x<x0+w;x++)if(!faceV(x,y)||x>=SBK(y)){HB[y*W+x]=2;STR.set(y*W+x,x-x0)}
    /* fecha a fenda (até 4 px) entre a mecha e o volume de trás */let e=x0+w;while(e<W&&!HB[y*W+e])e++;if(e<W&&e-(x0+w)<=4)for(let x=x0+w;x<e;x++)HB[y*W+x]=1}}
  // 3.6: pintura do cabelo de perfil. Cada pixel recebe uma coordenada de mecha u: acima do centro da cabeça é a
  // distância ao centro (mechas penteadas contornando o crânio); abaixo, a distância horizontal (mechas caindo).
  // As duas fórmulas coincidem na linha do centro, então as mechas fazem a curva sem emenda.
  {const Ox=17,Oy=17,R0=Math.max(6,Oy-tyH);
   // 3.6: coque e space buns: a parte que sai do crânio no alto vira um nó enrolado, separado da cabeça por uma costura
   const KN=new Set();let kx=0,ky=0;if(HM.ws==4||HM.ws==17){for(let y=0;y<14;y++)for(let x=8;x<W;x++)if(HB[y*W+x]&&((x+.5-17)/10.4)**2+((y+.5-18.5)/11.3)**2>1){KN.add(y*W+x);kx+=x+.5;ky+=y+.5}if(KN.size<6)KN.clear();else{kx/=KN.size;ky/=KN.size}}
   const kR=Math.max(2,Math.sqrt(KN.size/Math.PI));
   for(let y=0;y<48;y++)for(let x=0;x<W;x++){const p=y*W+x;if(!HB[p])continue;const px=x+.5,py=y+.5,r=Math.hypot(px-Ox,py-Oy),up=py<Oy;
    let u=up?r:Math.abs(px-Ox),v=up?Math.atan2(py-Oy,px-Ox)*r:py-Oy+R0;
    const hs=(a,b)=>((Math.imul(a+101,2654435761)^Math.imul(b+57,40503)^Math.imul(HM.ws+9,9176))>>>0)%100;
    // luz por volume: alto e frente do crânio claros, nuca e costas na sombra
    const L=up?-((px-Ox)/R0*.45+(py-Oy)/R0*.9):0;let k=3;if(L>.62)k=4;if(px>Ox+8&&py>Oy-3)k=2;if(py>=31)k=Math.min(k,2);if(py>=42&&curlyS)k=1;
    if(KN.has(p)){const dx=px-kx,dy=py-ky,d=Math.hypot(dx,dy),an=Math.atan2(dy,dx);k=3;const sd=(dx+dy)/kR;if(sd<-.55)k=4;if(sd<-1)k=5;if(sd>.6)k=2;
     if(((an/6.283*kR*1.6+d*.8)%2.2+2.2)%2.2<.6)k=Math.max(1,k-1);/* voltas do nó */
     if([[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>{const q=(y+b)*W+x+a;return HB[q]&&!KN.has(q)}))k=1;/* costura na base */
     else if(y>0&&!HB[p-W]&&dx<kR*.6)k=Math.max(k,4);/* luz de contorno no alto do nó (lê até em cabelo preto) */}
    else if(curlyS){// cachos de ~4 px (como a textura da frente): meia-lua clara em cima/esquerda, sombra embaixo/direita
     const SX=4,SY=3.5;let d1=99,d2=99,ddx=0,ddy=0;const j0=Math.floor(py/SY);for(let jj=j0-1;jj<=j0+1;jj++){const of2=(jj&1)*SX/2,i0=Math.floor((px-of2)/SX);for(let ii=i0-1;ii<=i0+1;ii++){const cx=ii*SX+of2+SX/2,cy=jj*SY+SY/2,d=Math.hypot(px-cx,py-cy);if(d<d1){d2=d1;d1=d;ddx=px-cx;ddy=py-cy}else if(d<d2)d2=d}}
     const cid=hs(Math.round((px-ddx)*3),Math.round((py-ddy)*3)),sz=.8+(cid%5)*.12,sd=(ddx+ddy)/sz;/* cachos de tamanhos variados; ~30% sem brilho, para os grupos se fundirem */
     if(d2-d1<.5)k=Math.max(1,k-1);else if(sd<-1.2&&cid%10>=3)k=Math.min(k>=4?5:4,k+1);else if(sd>1.1)k=Math.max(1,k-1)}
    else{const LW=braidS&&!up?4:up?4.4:3,uu=u+(wavyS?Math.sin(v*.36)*1.7:0),li=Math.floor(uu/LW),f=uu/LW-li;
     // separação entre mechas interrompida: as linhas começam e terminam, sem virar anéis contínuos
     if(f<.2&&!braidS&&hs(li,Math.floor((v+((li*7)%5))/5))<(up?45:62))k=Math.max(1,k-1);/* quebras defasadas por mecha: não se alinham em faixas */
     if(wavyS){const w=Math.sin(v*.36+u*.22);if(w>.62&&f>=.2&&k<5)k++;else if(w<-.7)k=Math.max(1,k-1)}/* cristas e vales em S, atravessando as mechas */
     if(streakS&&((li%3)+3)%3==0&&f>=.2&&k>=2&&k<5)k++;/* luzes: uma mecha a cada três mais clara, como na frente */
     if(braidS&&!up&&f<.24)k=1;else if(braidS&&!up){const t=((v+Math.abs(f-.5)*4)%3+3)%3;if(t<.9)k=Math.max(1,k-1);else if(t>1.6&&t<2.3&&f>.3&&f<.7)k=Math.min(5,k+1)}
     else if(up&&r>=R0*.6&&r<R0*.6+1.2&&py<Oy-2&&px<Ox+5&&f>=.2)k=5;/* um arco de brilho, dividido por mecha */}
    if(STR.get(p)===0)k=Math.max(k,4);/* borda iluminada da mecha lateral */
    SIDEC.set(p,H[Math.max(1,Math.min(5,k))])}}
  for(let y=0;y<48;y++)for(let x=0;x<W;x++){const h=HB[y*W+x];
   if(h==2)F1(x,y,H[3],6,-1);else if(y<=29&&h&&!(y>=24&&x<=18))F1(x,y,H[3],6,-1);else if(h)back1.push([x,y,H[3],-1]);
   else if(faceV(x,y)){const lw=!faceV(x,y+1);F1(x,y,lw&&x>=11?S[2]:x>=18?S[2]:(x==SBK(y)&&y>=24)?S[2]:(x==17&&y>=20&&y<=22)?S[2]:(x==SPL[y]&&y>=13&&y<=16)?S[4]:S[3],4)}}}}
 else{
 for(let y=0;y<30;y++)for(let x=0;x<W;x++){const[u,v]=map(x,y);if(HM.UNDER&&HM.UNDER(u,v))B1(x,y,H[2],-1)}
 for(const L of HM.LOCKS){if(L.layer!=1)continue;for(let y=0;y<40;y++)for(let x=0;x<W;x++){const[u,v]=map(x,y),g=HM.segInfo(L,u,v);if(g)B1(x,y,H[3],L.id)}}
 const faceAt=(x,y)=>RF(x,y);
 if(side){for(let y=4;y<30;y++)for(let x=0;x<W;x++){if(PF(x,y)){F1(x,y,S[x>=15||y>=26?2:3],4);continue}if(faceAt(x,y))F1(x,y,H[3],6,-3)}}
 else for(let y=6;y<30;y++)for(let x=0;x<W;x++){if(!faceAt(x,y))continue;if(back){F1(x,y,H[3],1,-2);continue}let k=3;if(x>=21)k=2;F1(x,y,S[k],4)}
 for(const L of HM.LOCKS){if(L.layer!=6)continue;for(let y=0;y<40;y++)for(let x=0;x<W;x++){if(side&&((PF(x,y)&&y>15)||(x<12&&y>18)))continue;const[u,v]=map(x,y),g=HM.segInfo(L,u,v);if(g)F1(x,y,H[3],6,L.id)}}}
 // pintura do cabelo: massa com luz, brilho, sombra e mechas
 if(!N28){const HG=new Int16Array(N).fill(-9),FG=new Uint8Array(N),curly=[2,3,10,15].includes(HM.ws)||I('wt')==1;
  back1.forEach(e=>{HG[e[1]*W+e[0]]=-1});front.forEach(e=>{const p=e[1]*W+e[0];if(e[3]==4){FG[p]=1;HG[p]=-9}else{HG[p]=e[4]>=0?e[4]:-1;FG[p]=0}});
  const topY=[];for(let x=0;x<W;x++){topY[x]=99;for(let y=0;y<Hh;y++)if(HG[y*W+x]>-9){topY[x]=y;break}}
  const tone=(x,y,frontL)=>{const p=y*W+x;let t=3;const ty=topY[x];if((side?(x>=9&&x<=17):x<15)&&y<ty+(side?6:8))t=4;if(y==ty+2&&x>=6&&x<=20&&x%2==0)t=5;else if(y==ty+3&&x>=7&&x<=19&&x%2)t=4;if(x>=22)t=Math.min(t,2);if(y>=29)t=Math.min(t,2);if(y>=37)t=1;
   if(curly){const lx=(x+((y>>1)%2)*2)%4,ly=y%2;if(lx==0)t=Math.max(1,t-1);else if(lx==1&&ly==0&&t<5)t=Math.min(5,t+1)}else if(y>ty+4&&(side?((x-(y>>1))%3+3)%3==0:(x+(y>>3))%3==0)&&t>1)t=Math.max(2,t-1);
   if(frontL){const g=HG[p];if(g>=0&&[[1,0],[0,1]].some(([a,b])=>{const q=(y+b)*W+x+a;return HG[q]>=0&&HG[q]!=g}))t=Math.min(t,2);if([[1,0],[-1,0],[0,1]].some(([a,b])=>FG[(y+b)*W+x+a]))t=1}
   return H[t]};
  back1.forEach(e=>{e[2]=tone(e[0],e[1],0);e[3]=-1});front.forEach(e=>{if(e[3]!=4){e[2]=tone(e[0],e[1],1);e[4]=-1}})
  // 3.5: mecha de perfil com luz própria (borda iluminada à esquerda, sombra atrás, fios ou cachos)
  if(side){const rc=e=>{const c=SIDEC.get(e[1]*W+e[0]);if(c)e[2]=c};back1.forEach(rc);front.forEach(e=>{if(e[3]!=4)rc(e)})}}
 // sombra do queixo e lateral do rosto
 if(!back&&!side){const fm=new Set(front.filter(e=>e[3]==4).map(e=>e[1]*W+e[0]));front.forEach(e=>{if(e[3]!=4)return;const p=e[1]*W+e[0];if(!fm.has(p+W))e[2]=S[2];else if(!fm.has(p+2*W)&&e[0]>=11&&e[0]<=20)e[2]=S[2]})}
 if(N28){// 21.0: rosto de sempre + cabelo e acessórios de cabelo28.js
  const c=cabelo28(o,view,W,Hh,SPR28.map,SPR28.inv,1);HD=SPHC3[hkey]={back1:c.tr,front:(side?F28:front.filter(e=>e[3]==4)).concat(c.fr),top:c.topo,acess:c.acess}}
 else HD=SPHC3[hkey]={back1,front,top:Math.max(0,Math.round(9+(HM.TOP-13)*K))}}
// ================= corpo =================
// (4.0: com HO = 'só cabeça', o corpo antigo é pulado; o corpo novo vem de src/render/body.js)
if(!HO){
if(side&&ft==8){const sw2=fr==1?1:fr==2?-1:0;for(let y=27;y<=53;y++){const t=(y-27)/26,x0=15,x1=Math.round(19+t*7+(y>38?sw2*(y-38)/8:0));for(let x=x0;x<=x1;x++)put(x,y,y==53?SP2[1]:x==x1?SP2[1]:x==x1-1&&y>30?mixc(SP2[2],SP2[1],.5):((x-x0)%4==2&&y>31)?SP2[3]:SP2[2],2)}}
if(!back)HD.back1.forEach(([x,y,c,s])=>put(x,y,c,1,s));
const walk=fr==1||fr==2,lift=k=>walk&&((fr==1&&k==0)||(fr==2&&k==1))?2:0;
const shoe=civ?'#f2eef8':mixc(oc,KL,.45),shoeL=mixc(shoe,'#ffffff',.3),pants=mixc(oc,'#22305a',.7),boot=ft==9?mixc(ec,KL,.35):mixc(oc,KL,.55),bootL=mixc(boot,'#ffffff',.35);
const fab=(x,y,k,pal)=>{if(pal)return pal[k];if(op==1){if(hk(x,y+9)<70)k=4;else if(hk(x,y)%5==0)k=3}else if(op==2){if((x+y)%4==0)k=Math.min(4,k+1)}else if(op==3){if(x%3==0||y%3==0)k=Math.max(1,k-1)}else if(op==6){if(x%3==1&&y%3==1)k=4}else if(op==7){if(x%2)k=Math.max(1,k-1)}
 let c=Cl[k];if(op==5&&(x+y*2)%5==0)c='#2a1408';if(op==8)c=mixc(Cl[k],ec,Math.max(0,Math.min(1,(y-32)/14)));if(op==4&&hk(x,y)%7==0)c=Cl[1];return c};
const FT=[{lt:48},{lt:52},{pt:37,wide:1},{pt:37},{lt:42,bt:46},{lt:54},{lt:37,bt:46,net:1},{pt:39},{lt:48},{lt:39,bt:47,net:1,plat:1}];
const G=civ?{pt:39}:FT[ft]||FT[0];
const legC=(y,f,x)=>{if(G.pt!=null&&y>=G.pt)return[civ?(f?mixc(pants,KL,.22):pants):fab(x,y,f?1:2),2];if(G.bt!=null&&y>=G.bt)return[f?boot:(y==G.bt||x%3==0?bootL:boot),2];let c=f?S[2]:(y==48?S[4]:S[3]);if(G.net&&(x+y)%2==0)c=mixc(c,KL,.38);return[c,3]};
const cape=()=>{for(let y=28;y<=52;y++){const hw=7+(y-28)*.2;for(let x=0;x<W;x++){const a=Math.abs(x+.5-CX);if(a>hw||(!back&&a<5.5&&y>29))continue;put(x,y,a>hw-1?SP2[1]:a>hw-2.5?SP2[2]:(y%6==0?SP2[3]:SP2[2]),2)}}};
if(ft==8&&!back&&!side)cape();
// pernas
if(side){const st=walk?4:1,near=fr==2?1:-1;// perna próxima (clara) e distante (escura), passada a partir do quadril
 const hip=40,legs=[[16-near*st,1],[16+near*st,0]];
 legs.forEach(([fx,f])=>{for(let y=hip;y<=52;y++){const t=Math.pow((y-hip)/(52-hip),.85),cx=16+(fx-16)*t,x=Math.round(cx),wd=y<44?3:2;
   for(let xx=Math.round(cx-wd/2);xx<Math.round(cx-wd/2)+Math.ceil(wd);xx++){const back=xx>=Math.round(cx-wd/2)+Math.ceil(wd)-1;const[c,r]=legC(y,f||back?1:0,xx);put(xx,y,f?mixc(c,KL,.12):c,r)}
   if(G.wide&&y>=47){const[c,r]=legC(y,f,x);put(x-1-(y>=50?1:0),y,c,r);put(x+2,y,c,r)}}
  const x=fx,sc=f?mixc(shoe,KL,.3):shoe,sd=mixc(sc,KL,.35);
  if(G.plat){[x-1,x,x+1].forEach(xx=>put(xx,53,sc,2));[x-3,x-2,x-1,x,x+1].forEach(xx=>{put(xx,54,sc,2);put(xx,55,boot,2)})}
  else if(civ){[x-1,x,x+1].forEach(xx=>put(xx,53,sc,2));[x-2,x-1,x,x+1].forEach(xx=>{put(xx,54,sc,2);put(xx,55,sd,2)})}
  else{put(x,53,sc,2);put(x+1,53,sc,2);[x-2,x-1,x,x+1].forEach(xx=>put(xx,54,xx==x-1?mixc(sc,'#ffffff',.3):sc,2));put(x-3,55,sd,2);put(x-2,55,sd,2);put(x+1,55,sd,2)}})}
else[[13],[17]].forEach(([lx],k)=>{const lf=lift(k),top=Math.min(G.pt!=null?G.pt:G.lt,52);for(let y=top;y<=52-lf;y++){for(const[dx,f]of[[0,0],[1,1]]){const[c,r]=legC(y,f,lx+dx);put(lx+dx,y,c,r)}
  if(G.wide&&y>=44){const[c,r]=legC(y,k,lx);put(k?lx+2:lx-1,y,c,r);if(y>=49)put(k?lx+3:lx-2,y,c,r)}else if(G.pt!=null&&y>=G.pt&&y>=46&&!civ){const[c,r]=legC(y,k,lx);put(k?lx+2:lx-1,y,c,r)}}
 if(civ){[lx-1+k*2,lx,lx+1].forEach(x=>put(x,53-lf,shoe,2));put(lx,54-lf,mixc(shoe,KL,.3),2);put(lx+1,54-lf,mixc(shoe,KL,.3),2)}
 else if(G.plat){for(const dx of[-1,0,1,2]){put(lx+dx,53-lf,boot,2);put(lx+dx,54-lf,mixc(boot,KL,.25),2);put(lx+dx,55-lf,mixc(boot,KL,.45),2)}}
 else{put(lx,53-lf,shoeL,2);put(lx+1,53-lf,shoe,2);put(lx+(k?2:-1),54-lf,shoe,2);put(lx+(k?1:0),54-lf,shoe,2);put(lx+(k?0:1),55-lf,mixc(shoe,KL,.4),2)}});
// tronco
const top2=ft==3||ft==9;
const hwAt=y=>{let h;if(civ)return y<28?0:y<29?6:y<40?5.6-(y-29)*.05:0;if(y<28)return 0;if(y<29)h=pad?7.2:6;else if(y<31)h=5.7;else if(y<32)h=5.5;else if(y<33)h=5;else if(y<36)h=4.6-(y-33)*.25;
 else switch(ft){case 1:h=y<38?4+(y-35)*.35:y<45?5-(y-37)*.22:y<53?3.5+(y-44)*.5:0;break;case 2:h=y<38?4.6:0;break;case 3:h=y<35?4.2:y<37?4.5:0;break;case 4:h=y<42?4+(y-35)*.38:0;break;case 5:h=y<55?4+(y-35)*.58:0;break;case 6:h=y==36?4:y==37?3.2:y==38?2.2:0;break;case 7:h=y<40?4.4+(y-36)*.2:0;break;case 9:h=y<39?(y<35?4.2:4.7):0;break;default:h=y<49?4+(y-35)*.42:0}
 return side?h*.72:h};
const neckSkin=(x,y)=>{if(back||side)return false;const a=Math.abs(x+.5-CX);if(civ)return y==28&&a<2.5;if(ft==7)return y<33&&a<(33-y)*.5+.5;if(nl==0)return y<33&&a<(33-y)*.75+.6;if(nl==1)return y<30&&a<3;if(nl==2)return y<30;if(nl==4)return y<31&&a<3;return false};
if(side)for(let y=25;y<=28;y++)for(let x=13;x<=16;x++)put(x,y,y<=26&&x>=13?S[1]:x==16?S[2]:S[3],3);
else for(let y=25;y<=28;y++)for(let x=14;x<=17;x++)put(x,y,y<=26?S[1]:x==17?S[2]:S[3],3);
const skew=y=>side&&(fr==1||fr==2)&&y>=40?Math.round((y-40)/12*2*(fr==2?1:-1)):0;
if(side){// silhueta de perfil com curvas: busto, cintura fina, quadril e bumbum
 const SE=man?null:{28:[13,18],29:[12,18],30:[12,18],31:[11,18],32:[11,18],33:[12,18],34:[13,18],35:[13,18],36:[13,18],37:[13,19],38:[13,19],39:[13,20],40:[13,20],41:[13,19],42:[13,19]};
 for(let y=28;y<56;y++){const hw0=hwAt(y)/.72,cl=hw0>0;let a=99,b=-99;
  if(y<=42){const e=SE?SE[y]:[12,y<29?18:19];if(e&&(y<=40||cl||(G.pt!=null&&y>=G.pt))){a=e[0];b=e[1]}}
  if(cl&&y>=37){const hs=hw0*.8,sk2=skew(y);a=Math.min(a,Math.round(16.5-hs+sk2));b=Math.max(b,Math.round(15.5+hs+sk2))}
  for(let x=a;x<=b;x++){let k=x<=a+1?3:x>=b-1?1:2;if(!man&&y==33&&x<=12)k=1;if(!man&&y==31&&x<=11)k=4;if(!man&&y==39&&x==b-1)k=3;
   if(cl&&!(top2&&(y==33||y==34)))put(x,y,fab(x,y,k,top2&&y<33?SP2:null),2);
   else if(G.pt!=null&&y>=G.pt&&!civ){const[c]=legC(y,k<=1?1:0,x);put(x,y,k>=3?mixc(c,'#ffffff',.15):c,2)}
   else{const[c,r]=legC(y,k<=1?1:0,x);put(x,y,(top2||y<G.lt)&&y<41?S[k>=3?4:k<=1?2:3]:c,r)}}}}
else for(let y=28;y<56;y++){const hw=hwAt(y);if(!hw)continue;for(let x=0;x<W;x++){const dx=x+.5-CX-skew(y),a=Math.abs(dx);if(a>hw)continue;
 if(neckSkin(x,y)){put(x,y,ft==7?'#f6f2fa':(dx>1.5?S[2]:y==29&&a>1.5?S[4]:S[3]),ft==7?2:3);continue}
 if(top2&&(y==33||y==34)){put(x,y,dx>1.5?S[2]:S[3],3);continue}
 let k=2;if(dx>hw*.3)k=1;if(dx<-hw*.5&&y<36)k=3;if(dx<-hw*.75)k=3;if(side&&dx>0)k=1;
 if(y>=38&&!side&&(Math.abs(dx+2)<.6||Math.abs(dx-2.5)<.6)&&[0,1,4,5,8].includes(ft))k=Math.max(1,k-1);
 if(y>=30&&y<=31&&Math.abs(dx+2)<1.2&&!side)k=Math.min(4,k+1);
 put(x,y,fab(x,y,k,top2&&y<33?SP2:null),2)}}
if(!civ){if([0,1,2,5,8].includes(ft))for(let x=0;x<W;x++){if(REG[35*W+x]==2)put(x,35,ft==2?((x+1)%3?gold:goldL):((x+1)%3?Cl[1]:Cl[3]),2)}
 const hem=[48,52,0,0,41,54,0,0,48,38][ft];if(hem)for(let x=0;x<W;x++){if(REG[hem*W+x]==2)put(x,hem,Cl[1],2);if(REG[(hem-1)*W+x]==2&&x%3==0)put(x,hem-1,Cl[3],2)}
 if(ft==7&&!back&&!side){[[14,29],[14,30],[15,31],[17,29],[17,30],[16,31]].forEach(([x,y])=>put(x,y,Cl[0],2));put(16,35,gold,2);put(16,37,gold,2)}
 if(ft==1)for(let y=45;y<=52;y++)for(let x=0;x<W;x++)if(REG[y*W+x]==2&&(x+y)%4==0)put(x,y,Cl[3],2);
 if(ft==5)for(let y=38;y<=54;y++)for(let x=0;x<W;x++)if(REG[y*W+x]==2&&hk(x,y)<45)put(x,y,Cl[4],2)}
if(ft==8&&!back&&!side)[[8,25],[8,26],[9,27],[23,25],[23,26],[22,27]].forEach(([x,y])=>put(x,y,SP2[2],2));
if(nl==3&&!civ&&!back)for(let y=25;y<=28;y++)for(let x=14;x<=17;x++)put(x,y,y==25?Cl[3]:Cl[2],2);
if(civ&&!back&&!side)for(let x=13;x<=18;x++)put(x,28,Cl[1],2);
if(nk&&!back&&!side){const c1=nk==2?'#ffffff':nk==3?ec:gold;[[13,29],[14,30],[17,30],[18,29]].forEach(([x,y])=>put(x,y,c1,7));put(15,31,nk==1?'#ff3fa8':c1,7);put(16,31,nk==1?'#ff3fa8':c1,7)}
// braços (ombro, cotovelo, mão)
const arm=(pts)=>pts.forEach(([x,y],i)=>{const last=i>=pts.length-2,sl=ft==7&&!last,rg=side&&i>0&&REG[y*W+x]==2?2:sl?2:3;put(x,y,sl?Cl[2]:last?S[3]:i==3?S[4]:S[3],rg);put(x+1,y,sl?Cl[1]:S[2],rg)});
const sw=walk?(fr==1?1:-1):0;
if(side){const sx=fr==1?3:fr==2?-3:0;if(fr==3)arm([[16,29],[15,28],[15,27],[14,26],[14,25],[14,24]]);else if(fr==4)arm([[16,30],[17,31],[18,32],[18,33],[17,34],[16,35]]);else{const s1=Math.sign(sx),s2=Math.round(sx*.6);arm([[15,29],[15,30],[15,31],[15+s1,32],[15+s1,33],[15+s2,34],[15+s2,35],[15+sx,36],[15+sx,37]])}}
else{const L0=Math.round(CX-hwAt(28))-2,R0=Math.round(CX+hwAt(28))+1;
 if(fr==4)arm([[L0,29],[L0-1,30],[L0-1,31],[L0-1,32],[L0,33],[L0+1,34],[L0+2,35],[L0+3,35]]);else arm([[L0,29],[L0,30],[L0,31],[L0,32],[L0+(sw>0?0:0),33],[L0,34],[L0+(sw>0?1:0),35],[L0+(sw>0?1:0),36],[L0+(sw>0?1:0),37]].slice(0,sw>0?8:9));
 if(fr==3)arm([[R0,28],[R0+1,27],[R0+1,26],[R0+1,25],[R0+1,24],[R0+1,23],[R0+1,22]]);else arm([[R0,29],[R0,30],[R0,31],[R0,32],[R0,33],[R0,34],[R0,35],[R0,36],[R0,37]].slice(0,sw<0?8:9))}
if(back&&ft==8)cape();
}
if(back)HD.back1.forEach(([x,y,c,s])=>{if(y<28||REG[y*W+x]!=3)put(x,y,c,1,s)});
// 3.4: no modo "só cabeça" (corpo novo) o cabelo de trás também precisa ir junto (antes sumia: afro e cabelo longo cortados)
if(HO&&!back)HD.back1.forEach(([x,y,c,s])=>put(x,y,c,1,s));
HD.front.forEach(([x,y,c,r,s])=>put(x,y,c,r,s));
// ================= rosto =================
const FV=(x,y)=>REG[y*W+x]==4,F=(x,y,c)=>{if(c&&x>=0&&y>=0&&x<W&&y<Hh&&FV(x,y))put(x,y,c,4)},FS=(x,y,c)=>{F(x,y,c);F(31-x,y,c)},FL=(x,y,c)=>F(x,y,c),FR=(x,y,c)=>F(31-x,y,c);
const Kc=man?mixc(KL,sk,.25):KL,ID=mixc(ic,'#12031c',.5),IM=ic,IL=mixc(ic,'#ffffff',.3),Wt='#f4eef8',lowC=drag?mixc(ec,KL,.35):S[2],bc=mixc(hc,KL,drag?.72:.55);
if(!back&&side){// perfil (3.4): olho de 3 px recuado do contorno, cílios saindo do perfil, nariz de botão, lábios de lado
 const PX=(x,y,c)=>put(x,y,c,4);
 if(drag){for(let x=10;x<=12;x++)F(x,16,ec);for(let x=11;x<=12;x++)F(x,15,mixc(ec,sk,.45))}
 const BR=AT==2&&drag?[[10,13],[11,13],[12,14],[13,14]]:drag?[[10,14],[11,13],[12,13],[13,14]]:[[10,15],[11,14],[12,14],[13,15]];
 BR.forEach(([x,y])=>{const yy=y-(AT==0&&drag?1:0)-(AT==1||AT==4?1:0);F(x,yy,bc);if(man)F(x,yy+1,bc)});
 for(let x=10;x<=12;x++)F(x,17,Kc);F(13,17,mixc(Kc,sk,.45));if(drag||fem){F(9,17,Kc);F(9,16,Kc);if(drag)F(10,16,Kc)}/* cílios sobem para trás, sem sair da testa */
 F(10,18,'#ffffff');F(11,18,ID);F(12,18,Wt);F(10,19,IM);F(11,19,IM);F(12,19,Wt);F(10,20,IL);F(11,20,IM);F(12,20,mixc(Wt,S[2],.35));
 F(10,21,lowC);F(11,21,lowC);
 if((AT==0||AT==2)&&!man){const lid=AT==2?Kc:drag?mixc(ec,KL,.3):S[2];for(let x=10;x<=12;x++)F(x,18,lid)}
 if(!man){F(13,22,mixc(sk,'#ff4f86',.34));F(14,22,mixc(sk,'#ff4f86',.22))}
 // nariz: ponta com luz, narina logo atrás, sombra sob o nariz
 F(8,21,S[4]);F(8,22,S[3]);F(9,22,S[2]);F(9,23,mixc(S[2],S[3],.5));
 if(man){F(10,25,S[1]);F(11,25,S[1])}else{F(9,24,lc);F(10,24,lc);F(11,24,LD);F(10,25,LL);F(11,25,lc);F(12,25,mixc(LD,sk,.5));/* cor do batom por dentro do contorno, sem bico */if(AT==3||civ)F(11,24,LD)}
 if(gf){const fc=gf==2?gold:gf==4?'#1b1226':mixc(ec,KL,.45);// de lado os óculos aparecem de quina: aro na frente do olho + haste até a orelha
  if(gf==4){for(let y=17;y<=20;y++)for(let x=9;x<=11;x++){if(y==20&&x==11)continue;put(x,y,y==17?'#3a2c56':(x==10&&y==18)?'#6a5c86':'#1b1226',7)}}else{for(let y=16;y<=21;y++)put(9,y,fc,7);put(10,16,fc,7);put(10,21,fc,7)}for(let x=11;x<=18;x++)put(x,16,fc,7)}
 F(17,20,S[2]);F(17,21,S[2]);F(18,20,S[4]);F(17,22,S[2]);/* orelha (só aparece se o cabelo não cobre) */
 if(er){put(17,23,gold,7);if(er>=2){put(17,24,er==3?ec:gold,7);put(17,25,er==2?goldD:ec,7)}}}
else if(!back){
 if(drag){for(let x=10;x<=13;x++)FS(x,16,ec);for(let x=11;x<=12;x++)FS(x,15,mixc(ec,sk,.45))}
 const BR=AT==2&&drag?[[10,13],[11,13],[12,14],[13,14]]:drag?[[10,14],[11,13],[12,13],[13,14]]:[[10,15],[11,14],[12,14],[13,15]];
 BR.forEach(([x,y])=>{const yy=y-(AT==0&&drag?1:0);if(AT==1){FL(x,yy,bc);FR(x,yy-1,bc)}else if(AT==4){FR(x,yy,bc);FL(x,yy-1,bc)}else FS(x,yy,bc);if(man)FS(x,yy+1,bc)});
 // olho grande: cílio grosso, branco, íris 3x3, dois brilhos
 for(let x=10;x<=13;x++)FS(x,17,Kc);FS(9,18,Kc);if(drag||fem){FS(9,17,Kc);FS(8,16,Kc);if(drag)FS(7,15,Kc)}
 const ey=(F2,g)=>{F2(10,18,Wt);F2(11,18,'#ffffff');F2(12,18,ID);F2(13,18,ID);F2(10,19,Wt);F2(11,19,IM);F2(12,19,IM);F2(13,19,'#ffffff');F2(10,20,Wt);F2(11,20,IL);F2(12,20,IM);F2(13,20,IL);for(let x=11;x<=13;x++)F2(x,21,lowC);if(drag)F2(10,21,Kc);
  if(g){F2(10,18,'#ffffff');F2(11,18,ID);F2(12,18,ID);F2(13,18,Wt);F2(10,19,IM);F2(11,19,IM);F2(12,19,'#ffffff');F2(13,19,Wt);F2(10,20,IL);F2(11,20,IM);F2(12,20,IL);F2(13,20,Wt)}};
 ey(FL,AT==4);ey(FR,0);
 if((AT==0||AT==2)&&!man){const lid=AT==2?Kc:drag?mixc(ec,KL,.3):S[2];for(let x=10;x<=13;x++)FS(x,18,lid)}
 // bochechas, nariz, boca
 if(!man){FS(8,22,mixc(sk,'#ff4f86',.3));FS(9,22,mixc(sk,'#ff4f86',.48));FS(10,22,mixc(sk,'#ff4f86',.48));FS(11,22,mixc(sk,'#ff4f86',.3));FS(9,23,mixc(sk,'#ff4f86',.25));FS(10,23,mixc(sk,'#ff4f86',.25))}
 F(16,22,S[2]);F(15,22,S[4]);
 if(man){F(15,25,S[1]);F(16,25,S[1])}
 else{const smile=AT==3||civ;F(14,24,LD);F(15,24,lc);F(16,24,lc);F(17,24,LD);F(15,25,LL);F(16,25,lc);F(15,26,mixc(lc,S[2],.5));F(16,26,mixc(lc,S[2],.5));
  if(smile){F(13,23,LD);F(18,23,LD)}else if(AT==1||AT==4)F(18,23,LD);else{F(14,25,LD);F(17,25,LD)}}
 if(bd)for(let y=23;y<=28;y++)for(let x=8;x<=23;x++){if(!FV(x,y))continue;const a=Math.abs(x+.5-CX);if(a<2.6&&y>=24&&y<=25)continue;if(bd==1){if((x+y)%2==0)put(x,y,mixc(COL[y*W+x],H[1],.4),4)}else if(bd==3||(bd==2&&a<2.5&&y>=26))put(x,y,H[1],4)}
 if(gf){const fc=gf==2?gold:gf==4?'#1b1226':mixc(ec,KL,.45),Gp=(x,y,c)=>{put(x,y,c,7);put(31-x,y,c,7)};for(let x=9;x<=14;x++){Gp(x,16,fc);Gp(x,22,fc)}for(let y=17;y<=21;y++){Gp(8,y,fc);Gp(14,y,fc)}put(15,18,fc,7);put(16,18,fc,7);if(gf==4)for(let y=17;y<=21;y++)for(let x=9;x<=13;x++)Gp(x,y,y==17?'#3a2c56':'#1b1226');if(gf==2){Gp(7,15,fc);Gp(8,15,fc)}}
 if(er)[[7,24],[24,24]].forEach(([x,y])=>{put(x,y,gold,7);if(er>=2){const d=x<16?-1:1;put(x,y+1,er==3?ec:gold,7);if(er==2){put(x+d,y+2,gold,7);put(x,y+3,goldD,7);put(x-d,y+2,gold,7)}else put(x,y+2,ec,7)}})}
const putS=put;if(HD.acess)HD.acess((x,y,c,l)=>put(x,y,c,l==null?REG[y*W+x]:l),(x,y)=>COL[y*W+x]);else{
// acessórios (3.7): presos à cabeça. Cada um tem ponto de fixação por vista (frente/costas, perfil);
// coroa, orelhas e cocar assentam na superfície do cabelo (afundando 1–2 px); tiara, faixa e guirlanda
// seguem a linha do cabelo e só pintam sobre a cabeça (nunca no vazio); chapéus apoiam no crânio e
// comprimem o cabelo de cima (o que ficaria acima da aba some), então nunca flutuam nem saem do quadro.
// O lado "visível" no perfil é o esquerdo da queen = lado direito da imagem de frente (e esquerdo nas costas).
{const A=(x,y,c)=>putS(x,y,c,7),isH=(x,y)=>{const r=at(x,y);return r==1||r==5||r==6},
 top=(x0,x1)=>{let m=99;for(let x=Math.round(x0);x<=Math.round(x1);x++)for(let y=0;y<Hh;y++)if(at(x,y)){m=Math.min(m,y);break}return m},
 cut=y0=>{for(let y=0;y<y0;y++)for(let x=0;x<W;x++)if(isH(x,y)){const p=y*W+x;COL[p]=null;REG[p]=0;SUB[p]=-1}},
 on=(x,y,c)=>{if(at(x,y))A(x,y,c)},MX=x=>back?31-x:x,
 SD=side,cx=SD?18.5:15.5,hl=9,
 star=(x,y,c)=>{A(x,y,'#ffffff');A(x-1,y,c);A(x+1,y,c);A(x,y-1,c);A(x,y+1,c);A(x+1,y+1,mixc(c,KL,.35))},
 flower=(x,y,c)=>{const cl=mixc(c,'#ffffff',.35),cd=mixc(c,KL,.3);for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++){const d=Math.hypot(i,j);if(d>2.3||(Math.abs(i)==2&&Math.abs(j)==2))continue;A(x+i,y+j,d<.5?gold:(i+j<0?cl:i+j>1?cd:c))}A(x-2,y+2,'#2f9e5b');A(x-3,y+3,'#1f7a43');A(x-1,y+3,'#2f9e5b')};
 // ---- 1 coroa: aro de 2 linhas + 5 pontas, afunda 2 px no cabelo
 if(ac==1){const w=SD?4.5:6,b=Math.max(6,Math.min(top(cx-w,cx+w)+2,hl-1)),H5=[3,4,5,4,3];
  for(let x=Math.round(cx-w);x<=Math.round(cx+w);x++){A(x,b-1,x<cx-1?goldL:gold);A(x,b,x<cx-1?gold:goldD);A(x,b+1,'#8a5a10')}
  [-1,-.5,0,.5,1].forEach((k,i)=>{const x=Math.round(cx+k*w);for(let y=b-H5[i];y<b;y++)A(x,y,y==b-H5[i]?goldL:i<2?goldL:gold);if(i==2){A(x-1,b-2,gold);A(x+1,b-2,goldD)}});
  A(Math.round(cx),b,'#ff2bd6');A(Math.round(cx-w/2),b,'#8ad4ff');A(Math.round(cx+w/2),b,'#8ad4ff')}
 // ---- 2 tiara: arco na linha do cabelo, pico central com pedra
 if(ac==2){if(SD){[[10,9],[11,8],[12,7],[13,6],[14,6],[15,5],[16,5]].forEach(([x,y],i)=>{const yy=Math.max(y,top(x,x)+1);A(x,yy,i<3?goldL:gold);on(x,yy+1,goldD)});A(11,6,gold);A(11,5,goldL);A(11,4,goldL);A(12,6,goldD);A(11,7,'#8ad4ff');A(14,5,'#8ad4ff')}
  else{for(let x=8;x<=23;x++){const y=hl-1-Math.round(Math.cos((x+.5-cx)/8.5*Math.PI/2)*2);on(x,y,x<cx?goldL:gold);on(x,y+1,goldD);if(x%4==1)on(x,y-1,x%8==1?'#8ad4ff':goldL)}const c=Math.round(cx-.5);A(c,hl-5,goldL);A(c,hl-4,gold);A(c+1,hl-4,gold);A(c,hl-3,'#8ad4ff');A(c+1,hl-3,'#5ab0e0');A(c-3,hl-3,goldL);A(c+4,hl-3,gold)}}
 // ---- 3 flor: grande, na têmpora (perfil: acima e atrás da orelha)
 if(ac==3){if(SD)flower(21,12,'#ff7ab8');else flower(MX(23),hl+1,'#ff7ab8')}
 // ---- 4 laço: no alto, do lado visível
 if(ac==4){const x0=SD?22:MX(21),y0=SD?Math.max(5,top(20,24)+2):Math.max(4,top(19,23)+2),cl=mixc(ec,'#ffffff',.3),cd=mixc(ec,KL,.35);
  [[-3,-1],[-3,0],[-3,1],[-2,-1],[-2,0],[-2,1],[-1,0],[1,0],[2,-1],[2,0],[2,1],[3,-1],[3,0],[3,1]].forEach(([i,j])=>A(x0+i,y0+j,j<0?cl:j>0?cd:ec));A(x0,y0,cd);A(x0-1,y0+2,cd);A(x0+1,y0+2,cd)}
 // ---- 5 faixa: tiara de tecido que passa por cima da cabeça (perfil: desce de cima até atrás da orelha)
 if(ac==5){const c1=ec,c2=mixc(ec,KL,.35),c3=mixc(ec,'#ffffff',.4);
  if(SD){for(let y=0;y<=19;y++){const x=Math.round(13.5+y*.2);if(y<top(x,x+2))continue;on(x,y,c3);on(x+1,y,c1);on(x+2,y,c2)}}
  else for(let x=6;x<=25;x++){const y=hl-3+Math.round(((x+.5-cx)/8)**2*3);on(x,y,(x%3==0)?c3:c1);on(x,y+1,c2)}}
 // ---- 6 estrelas: presilhas no lado visível
 if(ac==6){const L=SD?[[20,8,'#ffd24a'],[23,11,'#ff7ab8'],[22,5,'#8ad4ff']]:[[22,9,'#ffd24a'],[24,12,'#ff7ab8'],[20,6,'#8ad4ff']];L.forEach(([x,y,c])=>star(SD?x:MX(x),Math.max(y,top(x-1,x+1)+1),c))}
 // ---- 7 cartola: aba no alto da testa, copa alta; comprime o cabelo
 if(ac==7){const hb=7,K1='#1e1530',K2='#2e2244',K3='#3a2c56';cut(hb);
  const b0=SD?6:6,b1=SD?29:25,c0=SD?13:11,c1=SD?24:20;
  for(let x=b0;x<=b1;x++){A(x,hb,x<b0+3?K3:K2);A(x,hb+1,K1)}
  for(let y=0;y<hb;y++)for(let x=c0;x<=c1;x++)A(x,y,y>=hb-2?ec:x<c0+2?K3:x>c1-1?K1:K2);
  A(c0+1,0,'#4a3a6a');A(c0+2,0,'#4a3a6a')}
 // ---- 11 pamela: aba larguíssima, copa baixa com fita
 if(ac==11){const hb=8,h2=mixc(oc,'#ffffff',.25),h1=mixc(h2,KL,.25),h3=mixc(h2,'#ffffff',.3);cut(hb);
  if(SD){for(let x=1;x<=31;x++)A(x,hb+(x<5?1:0),x<14?h3:h2);for(let x=6;x<=29;x++)A(x,hb+1-(x<5?1:0),h1);for(let y=3;y<hb;y++)for(let x=12+(y<4?1:0);x<=25-(y<4?1:0);x++)A(x,y,y>=hb-2?ec:x<15?h3:h2)}
  else{for(let x=0;x<=31;x++)A(x,hb,x<cx?h3:h2);for(let x=3;x<=28;x++)A(x,hb+1,h1);for(let y=3;y<hb;y++)for(let x=10+(y<4?1:0);x<=21-(y<4?1:0);x++)A(x,y,y>=hb-2?ec:x<13?h3:h2)}
  flower(SD?22:MX(21),hb-2,'#ff7ab8')}
 // ---- 12 boina: caída para o lado, com pino
 if(ac==12){const b2=mixc(oc,KL,.15),b3=mixc(b2,'#ffffff',.25),b1=mixc(b2,KL,.35),ox=SD?21:MX(17.5),oy=4.5;cut(7);
  for(let y=1;y<=8;y++)for(let x=0;x<W;x++){const d=((x+.5-ox)/9.5)**2+((y+.5-oy)/3.6)**2;if(d<=1)A(x,y,y<=3&&x<ox?b3:d>.75?b1:b2)}
  for(let x=Math.round(ox-7);x<=Math.round(ox+6);x++)A(x,8,b1);A(Math.round(ox),0,b1);A(Math.round(ox),1,b2)}
 // ---- 13 turbante: envolve a cabeça com dobras diagonais e broche na frente
 if(ac==13){const t1=ec,t2=mixc(ec,KL,.3),t3=mixc(ec,'#ffffff',.3);cut(9);
  const cx2=SD?19:15.5,rx=SD?10:9;
  for(let y=0;y<=9;y++)for(let x=0;x<W;x++){const d=((x+.5-cx2)/rx)**2+((y+.5-8.5)/8)**2;if(d>1)continue;A(x,y,((x+y*2)%5==0)?t2:(x<cx2-3&&y<6)?t3:t1)}
  const bx=SD?11:Math.round(cx-.5);A(bx,6,gold);A(bx+1,6,goldD);A(bx,5,goldL);A(bx+1,7,goldD);if(!SD)A(bx,7,gold)}
 // ---- 8 orelhas de gato: triângulos afundados no cabelo
 if(ac==8){const ear=(x0,dk)=>{const b=Math.max(6,top(x0,x0+3)+2);for(let j=0;j<6;j++){const w=Math.max(0,4-Math.floor(j*.8));for(let i=0;i<=w;i++){const x=x0+Math.floor((4-w)/2)+i;A(x,b-j,i==0||i==w?(dk?H[1]:H[2]):j<3&&!dk?'#ff9bd0':H[3])}}};
  if(SD){ear(20,1);ear(14,0)}else{ear(Math.round(cx)-8,0);ear(Math.round(cx)+4,0)}}
 // ---- 9 cocar: leque de plumas atrás de um aro dourado
 if(ac==9){const PC=['#ff2bd6','#ffd24a','#3ddc97','#4a8cff','#ff7a00'],bb=Math.max(7,Math.min(hl-1,top(cx-4,cx+4)+3));
  PC.forEach((c,k)=>{const dx=SD?(k-2)*1.6+3:(k-2)*2.2,h=Math.min(9-Math.abs(k-2)*1.5,bb);for(let j=0;j<h;j++){const x=Math.round(cx+dx+dx*j*.12),y=bb-1-j;if(y<0)break;A(x,y,j>=h-1?'#ffffff':c);if(j>1&&j<h-1)A(x+(dx<0?-1:1),y,mixc(c,KL,.3))}});
  for(let x=Math.round(cx-(SD?4:6));x<=Math.round(cx+(SD?4:6));x++)on(x,bb,x%2?gold:goldL)}
 // ---- 10 guirlanda: florzinhas e folhas seguindo a linha do cabelo
 if(ac==10){const FC=['#ff2bd6','#ffd24a','#ffffff','#ff9bd0'];let k=0;
  const P2=SD?[[10,8],[12,7],[14,6],[16,6],[18,6],[20,6],[22,7],[24,8]]:[...Array(9)].map((_,i)=>{const x=7+i*2;return[x,hl-3+Math.round(((x+.5-cx)/8)**2*3)]});
  P2.forEach(([x,y],i)=>{y=Math.max(y,top(x,x)+1);if(i%2==0){const c=FC[k++%4];A(x,y,gold);A(x-1,y,c);A(x+1,y,c);A(x,y-1,c);A(x,y+1,mixc(c,KL,.3))}else{A(x,y,'#2f9e5b');A(x+1,y-1,'#1f7a43')}})}
 // ===== 4.2 · adereços novos (índices no fim da lista) =====
 // ---- 14 chapéu de palha: aba média trançada e fita colorida
 if(ac==14){const hb=8,S1='#f3dc96',S2='#dcb866',S3='#b88a3e';cut(hb);
  const b0=SD?3:3,b1=SD?30:28,c0=SD?12:10,c1=SD?25:21;
  for(let x=b0;x<=b1;x++){A(x,hb,(x+hb)%2?S1:S2);A(x,hb+1,S3)}
  for(let y=3;y<hb;y++)for(let x=c0+(y<4?1:0);x<=c1-(y<4?1:0);x++)A(x,y,y>=hb-2?(oc=='#ffd24a'?'#e0103a':oc):((x+y)%2?S1:S2));
  if(!back)flower(SD?13:MX(20),hb-2,'#ff7ab8')}
 // ---- 15 viseira futurista: faixa espelhada na altura dos olhos
 if(ac==15){const V1=mixc(ec,'#ffffff',.55),V2=ec,V3=mixc(ec,KL,.4);
  if(SD){for(let x=8;x<=19;x++){A(x,16,x<11?V1:V2);A(x,17,V2);A(x,18,V3)}A(9,16,'#ffffff')}
  else for(let x=7;x<=24;x++){A(x,16,back?V3:x<12?V1:V2);A(x,17,back?V3:V2);A(x,18,V3);if(!back&&x%5==2)A(x,16,'#ffffff')}}
 // ---- 16 véu: o tecido é desenhado no corpo (body.js); aqui só o pente de pérolas no alto
 if(ac==16){if(SD){for(let x=14;x<=19;x++){const y=Math.max(5,top(x,x)+1);A(x,y,x%2?'#ffffff':'#e4def0')}}
  else for(let x=9;x<=22;x++){const y=hl-2-Math.round(Math.cos((x+.5-cx)/8*Math.PI/2)*2);on(x,y,x%2?'#ffffff':'#e4def0')}}
 // ---- 17 chifres: curvos, nascendo do alto da cabeça
 if(ac==17){const H1='#2a1622',H2='#5a3448',H3='#a07a8a',horn=(x0,d)=>{const b=Math.max(6,top(x0-1,x0+1)+2);[[0,0],[0,-1],[d,-2],[d,-3],[d*2,-4],[d*2,-5],[d*2,-6]].forEach(([i,j],n)=>{A(x0+i,b+j,n>4?H3:H2);A(x0+i+d,b+j,n>4?H2:H1)})};
  if(SD)horn(15,-1);else{horn(Math.round(cx)-5,-1);horn(Math.round(cx)+4,1)}}
 // ---- 18 cesta de frutas: turbante de feira tropical no alto
 if(ac==18){const FR=['#ffd24a','#ff7a00','#7b2cff','#e0103a','#3ddc97'],b=Math.max(7,top(cx-6,cx+6)+2);
  for(let j=0;j<7;j++){const w=Math.round(6.5-j*.9);for(let i=-w;i<=w;i++){const x=Math.round(cx+i)+(SD?1:0),y=b-j;if(y<0)continue;A(x,y,j==0?'#c98a3a':j>=5?(i%2?'#2f9e5b':'#1f7a43'):FR[((i+9)*3+j*5)%5])}}
  A(Math.round(cx),Math.max(0,b-4),'#ffffff')}
 // ---- 19 resplendor: raios dourados atrás da cabeça (só onde não há cabelo nem rosto)
 if(ac==19){const ox=SD?19:15.5,oy=14;for(let y=0;y<26;y++)for(let x=0;x<W;x++){if(at(x,y))continue;const dx=x+.5-ox,dy=y+.5-oy,d=Math.hypot(dx,dy);if(d<8.5||d>14.4)continue;const an=Math.atan2(dy,dx);if(dy>2)continue;const ray=Math.cos(an*12);if(ray<.35&&d<13)continue;A(x,y,ray>.85?goldL:d>13.5?'#c0841a':gold)}
  const gx=Math.round(ox-.5);A(gx,Math.max(0,oy-14),'#8ad4ff')}
 // ---- penteados presos (3.7): elástico onde o rabo sai da cabeça; só pinta sobre cabelo (com chapéu, some junto)
 {const wsI=I('ws'),eb=(x,y,k)=>{if(isH(x,y))A(x,y,k?mixc(ec,'#ffffff',.45):mixc(ec,KL,.15))};
  if(wsI==14){if(SD){for(let x=25;x<W;x++){eb(x,16,1);eb(x,17,0)}}else{for(let x=0;x<=5;x++){eb(x,15,1);eb(x,16,0)}for(let x=26;x<W;x++){eb(x,15,1);eb(x,16,0)}}}
  if(wsI==13){if(SD){for(let x=25;x<W;x++){eb(x,15,1);eb(x,16,0)}}else for(let y=0;y<=6;y++){eb(MX(23),y,1);eb(MX(24),y,0)}}
  // franja de perfil: Bob, Chanel e Cleópatra ganham a ponta da franja sobre a testa (1 px para fora) e a sombra dela
  if(SD&&(wsI==1||wsI==9||wsI==16)){const fb=wsI==16?13:12;for(let y=9;y<=fb;y++){let x0=-1;for(let x=0;x<W;x++)if(at(x,y)){x0=x;break}if(x0<0)continue;
    const hc2=COL[y*W+x0+4]&&isH(x0+4,y)?COL[y*W+x0+4]:H[3];for(let x=x0;x<=x0+3;x++)if(at(x,y)==4)putS(x,y,y==fb?H[2]:hc2,6);if(y>=fb-1&&!at(x0-1,y))putS(x0-1,y,H[2],6)}
   for(let x=0;x<W;x++)if(at(x,fb+1)==4&&isH(x,fb))putS(x,fb+1,mixc(COL[(fb+1)*W+x],H[0],.25),4)}}}

// ---- contornos ----
const DEP=[0,1,3,2,4,5,6,7],OUT={1:H[0],6:H[0],2:Cl[0],3:S[0],4:S[1],5:H[0]};

}
if(HO)return{COL,REG,top:HD.top};
// ================= contornos =================
const DEP=[0,1,3,2,4,5,6,7],OUT={1:H[0],6:H[0],2:Cl[0],3:S[1],4:S[1],5:H[0]};
const fin=COL.slice();
for(let p=0;p<N;p++){const r=REG[p];if(!r)continue;const x=p%W,y=(p/W)|0;let e=0;
 for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const q=at(x+a,y+b);if(DEP[q]<DEP[r]&&q!=0)e=1}
 if(r==6&&e){if([[1,0],[-1,0],[0,1],[0,-1]].every(([a,b])=>{const q=at(x+a,y+b);return q==1||q>=6}))e=0}
 if(r==4&&e&&[[1,0],[-1,0],[0,1],[0,-1]].every(([a,b])=>at(x+a,y+b)!=0))e=0;
 if(e)fin[p]=OUT[r]||mixc(COL[p],KL,.6)}
const out=new Uint8ClampedArray(N*4);
for(let p=0;p<N;p++){const c=fin[p];if(!c)continue;const v=hx(c);out[p*4]=v[0];out[p*4+1]=v[1];out[p*4+2]=v[2];out[p*4+3]=255}
const o2=out.slice();for(let y=0;y<Hh;y++)for(let x=0;x<W;x++){const p=y*W+x;if(out[p*4+3])continue;let n=0;[[1,0],[-1,0],[0,1],[0,-1]].forEach(([a,b])=>{const xx=x+a,yy=y+b;if(xx>=0&&yy>=0&&xx<W&&yy<Hh&&out[(yy*W+xx)*4+3])n=1});if(n){o2[p*4]=20;o2[p*4+1]=6;o2[p*4+2]=14;o2[p*4+3]=210}}
return o2}

// ================= WERK ROOM VIVA: sentar, se maquiar, costurar, descansar =================
// pose sentada: compõe a partir do quadro em pé (frente: corpo desce e só as canelas aparecem; costas: pernas somem atrás do banco)
function sitComp(d,view){const W=SPW3,H=SPH3,o=new Uint8ClampedArray(W*H*4),cp=(sy,ty)=>{if(ty<0||ty>=H)return;for(let x=0;x<W;x++){const s=(sy*W+x)*4,t=(ty*W+x)*4;if(!d[s+3])continue;for(let k=0;k<4;k++)o[t+k]=d[s+k]}};
 if(view==0)for(let y=50;y<H;y++)cp(y,y);
 for(let y=0;y<=44;y++)cp(y,y+5);return o}
const WSEATS=()=>WKSEAT.map(s=>Object.assign({},s)); // 10.0: assentos em werk15.js
const SEMO={mk:'💄',sew:'🧵',sofa:'☕'};
const SFALA={mk:['Contorno é tudo, meu amor.','Mais um cílio não faz mal…','Esse batom vai causar!','Base, pó, e muita fé.','Tô pintando uma obra-prima.'],sew:['Essa costura vai segurar… espero.','Paetê por paetê, querida.','Alguém viu minha tesoura?','Cola quente salva vidas.'],sofa:['Só um minutinho de descanso…','Meus pés estão gritando.','Alguém traz um café?','Daqui eu vejo todo o babado.']};
function werkFx(X,t,W){if(!W.seats)return;X.save();X.beginPath();WKM.forEach(c=>X.rect(c-15,20,30,33));X.clip();
 W.seats.forEach(s=>{if(s.k!='mk')return;const e=s.occ!=null&&W.ents.find(x=>x.id===s.occ&&x.sit===s);if(!e)return;const im=sprC(e.q,0,0,e.o2);X.globalAlpha=.85;X.drawImage(im,2,0,28,34,s.x-14,21,28,34);X.globalAlpha=.3;F(X,s.x-14,21,28,2,'#ffffff');X.globalAlpha=1});
 X.restore()}
function meSit(k){const W=WD;if(!W||!W.me)return;if(!W.seats)W.seats=WSEATS();const me=W.me;let b=null,bd=80;W.seats.forEach(s=>{if(s.k!=k||(s.occ!=null&&s.occ!==me.id))return;const d=Math.hypot(s.x-me.x,s.y-me.y);if(d<bd){bd=d;b=s}});if(!b)return;if(me.sit)me.sit.occ=null;b.occ=me.id;me.sit=b;me.x=b.x;me.y=b.y;me.dir=b.dir;me.path=[];W.goal=null;me.sitT=3.5;me.ph=0}
function werkLife(W,dt){if(!W.seats)W.seats=WSEATS();const blk=wblk();const me=W.me;
 if(me&&me.sit){const s=me.sit;const anyK=KEY.arrowright||KEY.d||KEY.arrowleft||KEY.a||KEY.arrowup||KEY.w||KEY.arrowdown||KEY.s;if(anyK||Math.hypot(me.x-s.x,me.y-s.y)>1||(me.path&&me.path.length)){s.occ=null;me.sit=null;me.sfr=0;const t=nearFree(W,...tOf(W,s.x,s.y+(s.dir==3?2:-4)),me);if(t&&!(me.path&&me.path.length)){me.x=t[0]*16+8;me.y=t[1]*16+11}}else{me.ph=(me.ph||0)+dt;me.sfr=s.k=='mk'?(Math.floor(me.ph*2.4)%3==0?6:5):s.k=='sew'?(Math.floor(me.ph*6)%2?6:5):5;if(s.k=='mk'&&Math.random()<dt*3)W.parts.push({x:s.x+R(-6,6),y:R(24,48),vx:R(-3,3),vy:R(-6,-2),l:R(.5,1),c:P(['#ffffff','#ffd24a','#ff9bd0']),k:1})}}
 W.ents.forEach(e=>{if(e.me||!e.q)return;
  if(e.sit){const s=e.sit;e.mov=0;e.ph=(e.ph||0)+dt;
   if(e.watch||(e.path&&e.path.length)||e.sitT<=0){standUp(W,e);return}
   if(!blk)e.sitT-=dt;e.act=SEMO[s.k];
   if(s.k=='mk'){e.sfr=Math.floor(e.ph*2.4)%3==0?6:5;if(Math.random()<dt*2.5)W.parts.push({x:s.x+R(-6,6),y:R(24,48),vx:R(-3,3),vy:R(-6,-2),l:R(.5,1),c:P(['#ffffff','#ffd24a','#ff9bd0',VEC3[(Math.random()*12)|0]]),k:1});
    if(Math.random()<dt*.6)W.parts.push({x:s.x+R(-3,3),y:s.y-46,vx:R(-4,4),vy:R(-8,-3),l:.6,c:'#ffe9f4'})}
   else if(s.k=='sew'){e.sfr=Math.floor(e.ph*6)%2?6:5;if(Math.random()<dt*3)W.parts.push({x:s.x+R(-8,8),y:s.y-38,vx:R(-10,10),vy:R(-14,-4),g:30,l:R(.4,.8),c:P(['#ffd24a','#ff2bd6','#ffffff','#3ddc97'])})}
   else{e.sfr=5;if(Math.random()<dt*.5)W.parts.push({x:s.x+R(-2,2),y:s.y-36,vx:R(-1,1),vy:-6,l:1.2,c:'#e8e0f0'})}
   if(!blk&&Math.random()<dt*.04&&GMODE=='dock')say(e.id,P(SFALA[s.k]),1);return}
  e.sfr=0;
  if(e.goSeat){const s=e.goSeat;if(!e.path.length){if(Math.hypot(e.x-s.x,e.y-s.y)<26&&!e.watch){e.sit=s;e.goSeat=null;e.x=s.x;e.y=s.y;e.dir=s.dir;e.sitT=R(9,18);e.ph=R(0,2);e.wander=0;e.path=[]}else{s.occ=null;e.goSeat=null;e.wt=R(1,3)}}return}
  if(blk||!e.wander||e.watch||e.mov||e.path.length)return;
  if(Math.random()<dt*.18){const fr=W.seats.filter(s=>s.occ==null);if(!fr.length)return;const s=P(fr),tt=nearFree(W,...tOf(W,s.x,s.y+4),e);if(!tt)return;const p=bfs(W,...tOf(W,e.x,e.y),tt[0],tt[1]);if(!p)return;s.occ=e.id;e.goSeat=s;e.path=p.concat([[s.x,s.y]]);e.wt=99}})}
function standUp(W,e){const s=e.sit;if(!s)return;s.occ=null;e.sit=null;e.sfr=0;e.wander=1;e.wt=R(1,3);e.act=null;
 if(s.k=='mk'){const n=k=>OP[k][1].length;e.o2=Object.assign({},e.o2||{},{ec:(Math.random()*n('ec'))|0,lc:(Math.random()*n('lc'))|0});if(GMODE=='dock'&&!wblk())say(e.id,P(['Make nova, quem viu? 💄','Troquei tudo! Gostaram?','Agora sim, pronta pra matar!']),1)}
 const t=nearFree(W,...tOf(W,s.x,s.y+(s.dir==3?2:-4)),e);if(t){e.x=t[0]*16+8;e.y=t[1]*16+11}}
const VEC3=['#ff5fae','#b04aff','#ff8a3d','#ffc83a','#22d6a6','#3a9aff','#8a3cff','#ff2b6a','#ff9bd0','#7a3ac0','#ffd24a','#3ddc97'];

// ================= DESAFIOS NOVOS (mais interativos) =================
// helpers comuns: andar com setas (segurando) ou tocando no chão; cartões clicáveis desenhados no mundo
const gMove=(g,me,dt,sp,bx)=>{let dx=(KEY.arrowright||KEY.d?1:0)-(KEY.arrowleft||KEY.a?1:0),dy=bx.y0==bx.y1?0:(KEY.arrowdown||KEY.s?1:0)-(KEY.arrowup||KEY.w?1:0);if(dx||dy)g.tg=null;else if(g.tg){const ex=g.tg[0]-me.x,ey=bx.y0==bx.y1?0:g.tg[1]-me.y,d=Math.hypot(ex,ey);if(d<2)g.tg=null;else{dx=ex/d;dy=ey/d}}
 if(dx||dy){const l=Math.hypot(dx,dy);me.x=Math.max(bx.x0,Math.min(bx.x1,me.x+dx/l*sp*dt));me.y=Math.max(bx.y0,Math.min(bx.y1,me.y+dy/l*sp*dt));me.mov=1;me.dir=Math.abs(dx)>Math.abs(dy)?(dx<0?1:2):(dy<0?3:0)}else me.mov=0};
const gCard=(X,SP,u,c,hl)=>{const [sx,sy]=SP(c.x-c.w/2,c.y),w=c.w*u,h=c.h*u;X.fillStyle='#12031c';X.fillRect(sx-3,sy-3,w+6,h+6);X.fillStyle=hl?'#ffd24a':c.col||'#ff2bd6';X.fillRect(sx,sy,w,h);X.fillStyle='#1d0630';X.fillRect(sx+3,sy+3,w-6,h-6);if(c.ic){X.font=Math.round(h*.34)+'px VT323, serif';X.textAlign='center';X.fillText(c.ic,sx+w/2,sy+h*.42)}wrapC(X,c.t,sx+w/2,sy+(c.ic?h*.62:h*.38),w-12,c.ic||w<150?Math.max(13,Math.min(19,Math.round(u*5.2))):Math.max(15,Math.min(24,Math.round(u*6.6))),'#ffffff')};
const adopt=L=>{L.forEach(o=>{if(!o)return;const k=WD.ents.findIndex(e=>e.id===o.id);if(k<0)return;const c=WD.ents[k];['path','ft','mov','dir'].forEach(f=>{if(o[f]==null)o[f]=c[f]});WD.ents[k]=o})};
const hitCard=(cs,x,y)=>cs.findIndex(c=>c&&x>=c.x-c.w/2&&x<=c.x+c.w/2&&y>=c.y&&y<=c.y+c.h);

// ---------- 🎤 STAND-UP: monte a piada pegando as falas certas ----------
const STJ={reading:[['{n}, querida,','esse delineado','tá pedindo socorro!'],['Olha a {n}:','até o espelho','pediu demissão!'],['{n} é tão fina','que a peruca','tem CPF próprio!'],['Eu li a {n}','e o livro','era de colorir!'],['{n}, amor,','esse look','é da temporada passada!']],
 roast:[['A {n} chegou','tão produzida','que o Uber cobrou frete!'],['Dizem que a {n}','tem um coração enorme…','igual à conta do cartão!'],['A {n} ensaiou','a semana inteira','e o salto pediu férias!'],['A peruca da {n}','tem tanto laquê','que dá pra surfar!'],['A {n} brilha tanto','que a NASA','pediu o contato!']],
 comercial:[['Glitter Nº5:','um borrifo','e o crush volta!'],['Com Glitter Nº5','até o boleto','vira purpurina!'],['Glitter Nº5,','o cheiro','de quem já ganhou!'],['Passou Glitter Nº5?','A vizinha','pediu autógrafo!']],
 snatch:[['Como diva do rádio,','eu digo:','alô, alô, Brasil!'],['Minha beleza?','É genética…','e uma boa cola!'],['Um milhão de reais?','Eu gastaria','em lantejoula, óbvio!'],['Ilha deserta?','Eu levo','o meu ring light!']],
 trava:[['O rato roeu','a roupa','do rei de Roma!'],['Três tigres','tristes','pra três pratos!'],['A drag diva','dança dengosa','na disputa divina!'],['Paetê pregado','prega o pano','da passarela!']]};
const STX=['…e foi isso.','Cadê o microfone?','Ai, esqueci!','Toc toc!','Hmm, deixa eu ver…','Batata!','Que calor, né?','Alguém viu meu cílio?','Era uma vez…','Sabe o que é?'];
function gStand(o,cb){const V=STJ[o.v]||STJ.roast,N=o.n||3,T=o.t||(26+N*8),sk=skf('hum'),me=qE(S.me,{x:160,y:150,fixed:1,tag:1}),host={id:'host',q:{o:(typeof PRODQ!='undefined'?PRODQ.o:JG[0].o)},x:34,y:124,dir:2,fixed:1,tag:1,name:'Tina Claquete'},g={tt:-3,title:o.title||'Monte a piada!',j:-1,st:0,cards:[],sp:.5,ok:0,bad:0,done:0,comb:0,mc:0,pause:0},jokes=V.slice().sort(()=>Math.random()-.5);
 const oth=S.qs.filter(i=>i!=S.me),tgtN=()=>{if(!oth.length)return'plateia';g.ti=o.v=='reading'&&S.riv!=null&&S.qs.includes(S.riv)&&Math.random()<.6?S.riv:P(oth);return nm1(g.ti)};
 const next=()=>{g.j++;if(g.j>=N)return fin();g.nm=tgtN();g.fr=jokes[g.j%jokes.length].map(s=>s.replace(/{n}/g,g.nm));g.st=0;g.said='';g.cards.forEach(c=>c.gone=1);say('host',P(['Próxima piada!','Vai, solta mais uma!','A plateia quer mais!']),1)};
 const fin=()=>gFin(g,Math.max(0,g.done/N*78+Math.min(14,g.mc*2.5)-g.bad*4+(g.done>=N?Math.max(0,(T-g.tt))*0.6:0)+8),cb);
 const spawn=()=>{const ln=[64,160,256].filter(x=>!g.cards.some(c=>!c.gone&&Math.abs(c.x-x)<10&&c.y<70));if(!ln.length)return;const has=g.cards.some(c=>!c.gone&&c.ok);const ok=!has&&Math.random()<.55;let t;if(ok)t=g.fr[g.st];else{const pool=STX.concat(V.flat().map(s=>s.replace(/{n}/g,g.nm)).filter(s=>s!=g.fr[g.st]));t=P(pool)}g.cards.push({x:P(ln),y:6,t,ok,w:86,h:26,v:(20+(S.dif||0)*3+g.j*2)*(1-sk*.18)})};
 const catchC=c=>{c.gone=1;if(c.t==g.fr[g.st]){g.st++;g.comb++;g.mc=Math.max(g.mc,g.comb);snd('hit');g.said=g.fr.slice(0,g.st).join(' ');say(S.me,g.said,1);me.pose=3;me.pt=.5;
   if(g.st>=3){g.done++;g.pause=1.6;gFB(g,P(['😂 RISADAS!','🤣 A PLATEIA CHOROU DE RIR!','💀 LENDÁRIO!']),'#ffd24a',1.2);confetti(WD,30,0,320,150);setTimeout(()=>{if(WD&&WD.g===g)say('host',P(['HAHAHA! Morri!','Que língua afiada!','Essa foi boa!']),1)},900);
    if(o.v=='reading'&&g.ti!=null){S.rel[g.ti]=Math.max(0,S.rel[g.ti]-30);S.fame[S.me]=Math.min(100,S.fame[S.me]+2)}}}
  else{g.bad++;g.comb=0;snd('miss');gFB(g,P(['😬 Climão!','🦗 Cri-cri…','😐 Riso amarelo']),'#ff9f43',.9);W0().flash=.12}};
 const W0=()=>WD;
 world({kind:'game',cine:1,bg:bgStage,fx:fxStage,top:topStage,spots:()=>[[me.x,me.y]],ents:[host,me],hint:'',
  onKey:k=>0,tap:x=>{g.tg=[x,me.y]},
  tick:(W,dt)=>{if(gTick(g,dt))return;if(g.tt<0)return;if(g.j<0)next();gMove(g,me,dt,95*(1+sk*.25),{x0:30,x1:290,y0:150,y1:150});if(me.pt>0){me.pt-=dt;if(me.pt<=0)me.pose=0}
   if(g.pause>0){g.pause-=dt;if(g.pause<=0)next();}else{g.sp-=dt;if(g.sp<=0){g.sp=R(.7,1.1)*(1-sk*.15);spawn()}}
   g.cards.forEach(c=>{if(c.gone)return;const b0=c.y+c.h;c.y+=c.v*dt;const L=me.y-42;if(b0<L&&c.y+c.h>=L&&Math.abs(c.x-me.x)<c.w/2)catchC(c);else if(c.y>me.y-30)c.gone=1});g.cards=g.cards.filter(c=>!c.gone);
   if(g.tt>=T&&g.endT==null)fin()},
  ui:(X,W,SP,u)=>{const v=gVis();txtC(X,`piada ${Math.min(N,g.j+1)}/${N} · ⏱ ${Math.max(0,T-Math.max(0,g.tt)).toFixed(0)}s · combo ${g.comb}`,v.cw/2,v.t+34,'#ffd24a',18);
   if(g.fr){const w=Math.min(620,v.cw-30),x0=v.cw/2-w/2,y0=v.t+46;X.fillStyle='#0b0214d8';X.fillRect(x0,y0,w,34);g.fr.forEach((s,k)=>{const cx=x0+w*(k+.5)/3;X.fillStyle=k<g.st?'#3ddc97':k==g.st?'#ffd24a':'#ffffff22';X.fillRect(x0+w*k/3+4,y0+30,w/3-8,3);txtC(X,k<g.st?s:k==g.st?'pegue: “'+s+'”':'…',cx,y0+22,k<g.st?'#3ddc97':k==g.st?'#ffd24a':'#ffffff88',k==g.st?16:15)})}
   g.cards.forEach(c=>gCard(X,SP,u,c,false));gOver(X,g)}});adopt([me,host]);WD.g=g}

// ---------- 💡 ENSAIO DE LUZ: fique no holofote e pose no flash ----------
function gLuz(o,cb){const T=o.t||24,sk=skf('pas'),me=qE(S.me,{x:160,y:140,fixed:1,tag:1}),ph={id:'ph',q:{o:JG[2].o},x:292,y:178,dir:1,fixed:1,tag:1,name:'Fotógrafa'},g={tt:-3,title:o.title||'Fique na luz e pose no flash!',lx:160,ly:130,lt:[160,130],inL:0,tot:0,shots:[],fl:2.4,cd:0,pp:0};
 const R0=26*(1+sk*.2),inside=()=>((me.x-g.lx)/R0)**2+((me.y-g.ly)/(R0*.55))**2<=1;
 const pose=()=>{if(g.tt<0||g.endT!=null)return 1;if(g.cd>0&&g.cd<.6){g.pz=1;const dv=Math.abs(g.cd-.15);g.pend=Math.max(0,1-dv/.5)}else if(!g.cd){gFB(g,'Calma, espera o flash!','#ff9f43',.6)}me.pose=Math.random()<.5?3:4;me.pt=.6;return 1};
 world({kind:'game',cine:1,ttl:'ENSAIO DE LUZ',bg:bgSet,fx:(X,t,W)=>{fxSet(X,t,W);X.globalAlpha=.45;F(X,0,40,320,160,'#0a0214');X.globalAlpha=1;for(let k=3;k>=0;k--){X.globalAlpha=.12+k*.05;X.fillStyle=k?'#fff2c0':'#ffffff';X.beginPath();X.ellipse(g.lx,g.ly,R0*(1+k*.18),R0*.55*(1+k*.18),0,0,6.283);X.fill()}X.globalAlpha=.1;X.fillStyle='#fff6d0';X.beginPath();X.moveTo(g.lx-6,0);X.lineTo(g.lx+6,0);X.lineTo(g.lx+R0,g.ly);X.lineTo(g.lx-R0,g.ly);X.fill();X.globalAlpha=1;
   F(X,276,160,14,10,'#1b1226');F(X,280,157,6,3,'#333344');F(X,279,162,6,6,'#7fb8d8');const bl=g.cd>0&&Math.sin(t*30)>0;F(X,286,161,3,3,bl?'#ff2d55':'#550011');F(X,282,170,2,14,'#555566')},
  ents:[me,ph],hint:'',onKey:k=>(k=='e'||k==' '||k=='enter')?pose():0,tap:(x,y)=>{if(Math.hypot(x-me.x,y-(me.y-24))<20)return pose();g.tg=[x,y]},
  tick:(W,dt)=>{if(gTick(g,dt))return;if(g.tt<0)return;gMove(g,me,dt,72*(1+sk*.2),{x0:24,x1:296,y0:96,y1:176});if(me.pt>0){me.pt-=dt;if(me.pt<=0)me.pose=0}
   const sp=(30+g.tt*1.4+(S.dif||0)*5)*(1-sk*.15),dx=g.lt[0]-g.lx,dy=g.lt[1]-g.ly,d=Math.hypot(dx,dy);if(d<3)g.lt=[R(40,280),R(104,170)];else{g.lx+=dx/d*sp*dt;g.ly+=dy/d*sp*dt}
   g.tot+=dt;if(inside()){g.inL+=dt;if(Math.random()<dt*4)W.parts.push({x:me.x+R(-8,8),y:me.y-R(10,50),vx:0,vy:-8,l:.5,c:'#ffffff',k:1})}
   if(g.cd>0){g.cd-=dt;if(g.cd<=0){g.cd=0;W.flash=.25;snd('tick');const v=g.pz?Math.round((inside()?100:40)*(.55+.45*g.pend)):0;g.shots.push(v);me.badge=v;me.bcol=v>70?'#3ddc97':v>40?'#ffd24a':'#ff2d55';gFB(g,!g.pz?'😑 Sem pose!':v>70?P(['📸 CAPA DE REVISTA!','📸 ICÔNICA!']):v>40?'📸 Boa!':'📸 No escuro…',v>70?'#ffd24a':'#ff9f43',.7);g.pz=0;g.fl=R(1.6,2.6)}}
   else{g.fl-=dt;if(g.fl<=0){g.cd=1.3;say('ph',P(['Três, dois, um…','Olha pra mim!','Segura… agora!']),1)}}
   if(g.tt>=T){const sh=g.shots.length?g.shots.reduce((a,b)=>a+b,0)/g.shots.length:0;gFin(g,g.inL/Math.max(1,g.tot)*55+sh*.45,cb)}},
  ui:(X,W,SP)=>{const v=gVis();txtC(X,`⏱ ${Math.max(0,T-Math.max(0,g.tt)).toFixed(0)}s · na luz ${Math.round(g.inL/Math.max(.01,g.tot)*100)}% · fotos ${g.shots.length}`,v.cw/2,v.t+34,'#ffd24a',18);
   if(g.cd>0&&g.endT==null){const [x,y]=SP(me.x,me.y-72);txtC(X,g.cd<.6?'POSE!':String(Math.min(3,Math.ceil((g.cd-.6)/.24))),x,y,g.cd<.6?'#ff2bd6':'#ffffff',g.cd<.6?36:30)}
   const ok=inside();txtC(X,ok?'✨ na luz':('🌑 fora da luz! ande com as setas até o holofote'),v.cw/2,v.b-20,ok?'#3ddc97':'#ff9f43',20);gOver(X,g)}});adopt([me,ph]);WD.g=g}

// ---------- 🛋️ ENTREVISTA: leia o humor da Tina (diretora de cena) e responda no tom certo ----------
const TONE={riso:['😂','Engraçada'],cor:['💖','Sincera'],shade:['💅','Shade'],ousa:['🤯','Ousada']};
const MOOD=[['entediada','ousa','Tina boceja discretamente…','🥱'],['emotiva','cor','Tina enxuga uma lágrima…','🥹'],['provocadora','shade','Tina arqueia a sobrancelha…','🤨'],['animada','riso','Tina está rindo à toa!','😆']];
const TQ={pergunta:[['Qual foi a última mentira que você contou?',[['Que eu tinha ensaiado. Ops.','riso'],['Que eu tava bem. Não tava.','cor'],['Que o look da {n} tava lindo.','shade'],['Que eu era a mais humilde daqui.','ousa']]],
 ['Você já chorou por causa de uma peruca?',[['Já, e ela me consolou depois.','riso'],['Chorei porque era da minha avó.','cor'],['Chorei de pena de quem usou depois.','shade'],['Joguei ela na plateia e chorei de alegria.','ousa']]],
 ['Qual é o seu maior defeito?',[['Ser perfeita demais. Cansa.','riso'],['Me cobrar demais.','cor'],['Ser sincera com a {n}.','shade'],['Não ter defeito nenhum, querida.','ousa']]],
 ['Quem aqui você levaria pra uma ilha deserta?',[['A {n}, pra ter com quem brigar.','riso'],['Minha família, sem pensar.','cor'],['Ninguém daqui sobreviveria.','shade'],['Eu levo a ilha comigo.','ousa']]],
 ['O que você faria com um milhão de reais?',[['Compraria um espelho maior.','riso'],['Uma casa pra minha mãe.','cor'],['Pagaria aulas de costura pra {n}.','shade'],['Compraria esse programa.','ousa']]]],
 carta:[['Diga ao Brasil por que você merece a coroa.',[['Porque eu já comprei a roupa da coroação!','riso'],['Porque cada lantejoula aqui custou uma lágrima.','cor'],['Porque as outras não chegam aos meus pés.','shade'],['Porque sem mim esse programa não tem audiência!','ousa']]],
 ['Uma mensagem para a sua versão criança.',[['Esconde o batom da vó melhor!','riso'],['Você vai brilhar, eu prometo.','cor'],['Não liga pro que falam, eles têm inveja.','shade'],['Seja escandalosa, ninguém vai te apagar!','ousa']]],
 ['O que a drag mudou na sua vida?',[['Meu saldo bancário, principalmente.','riso'],['Me deu coragem de ser eu.','cor'],['Me ensinou a ler gente falsa de longe.','shade'],['Tudo. Eu renasci de salto 15.','ousa']]]],
 snatch:[['Quem é você hoje, querida?',[['Sou a vizinha fofoqueira do Brasil!','riso'],['Uma cantora esquecida que voltou.','cor'],['A única estrela de verdade aqui.','shade'],['A presidenta da República do Glitter!','ousa']]],
 ['Qual o segredo da sua fama?',[['Fofoca de qualidade, meu bem.','riso'],['Nunca esquecer de onde eu vim.','cor'],['Não andar com gente como a {n}.','shade'],['Eu inventei a fama.','ousa']]],
 ['Me conta um babado!',[['A {n} usa cinta até pra dormir!','riso'],['Eu chorei no camarim hoje.','cor'],['Alguém aqui colou a peruca com Super Bonder.','shade'],['Eu vou ganhar e todo mundo sabe.','ousa']]],
 ['O que você acha das juradas?',[['Lindas! Me deem nota dez.','riso'],['Eu admiro muito vocês.','cor'],['A peruca da Dona Lacre já viu dias melhores.','shade'],['Um dia eu vou sentar aí.','ousa']]],
 ['Cante um trecho do seu sucesso!',[['🎵 Lá-lá-lá… esqueci a letra!','riso'],['🎵 A minha terra tem palmeiras…','cor'],['🎵 Essa música não é pra você, {n}…','shade'],['🎵 EU SOU A RAINHA DO BRASIL!','ousa']]]]};
// 8.0 · Conquiste o Brasil (final): não existe resposta certa escondida. Cada tom vale pelo quanto combina com
// quem responde: temperamento (40%), o atributo que sustenta o tom (30%), o que a pergunta pede (20%) e a
// trajetória (vitórias deixam a ousadia crível; a virada dá peso à emoção). Repetir o mesmo tom cansa; responder
// rápido soa espontâneo.
const TTMP={debochada:{riso:1,shade:.9,ousa:.5,cor:.3},'dramática':{cor:1,ousa:.8,shade:.4,riso:.3},vaidosa:{ousa:1,shade:.8,riso:.4,cor:.3},misteriosa:{cor:.7,shade:.7,ousa:.6,riso:.3},festeira:{riso:1,ousa:.8,cor:.5,shade:.3},raiz:{cor:.9,riso:.7,shade:.5,ousa:.4},doce:{cor:1,riso:.7,ousa:.3,shade:.1}};
const TQW=[{ousa:.7,cor:.6,riso:.6,shade:.3},{cor:.9,riso:.6,ousa:.6,shade:.2},{cor:.8,ousa:.7,riso:.5,shade:.4}];
const TATR={riso:['hum'],cor:['atu'],ousa:['pas'],shade:['hum','lip']};
function talkFit(tn,qi){const tp=typeof psT=='function'?psT(S.me):'doce',T=TTMP[tp]||TTMP.doce,s=Q[S.me].s||{},at=TATR[tn].reduce((a,k)=>a+(s[k]||50),0)/TATR[tn].length/100,qw=(TQW[qi]||TQW[0])[tn],
 tv=typeof trkV=='function'?trkV(S.me):0,tg=typeof trkG=='function'?trkG(S.me):0,tj=tn=='ousa'||tn=='shade'?Math.max(-1,Math.min(1,tv/2.5)):tn=='cor'?Math.max(0,Math.min(1,tg-tv/2.5)):0;
 const P_={tmp:.4*T[tn],atr:.3*at,q:.2*qw,trj:.1*tj};return{f:P_.tmp+P_.atr+P_.q+P_.trj+.05,P:P_,tp}}
function gTalk(o,cb){const B=TQ[o.v]||TQ.pergunta,N=Math.min(o.n||4,B.length+2),sk=skf('hum'),host={id:'host',q:{o:(typeof PRODQ!='undefined'?PRODQ.o:JG[0].o)},x:126,y:134,dir:0,fixed:1,tag:1,name:'Tina Claquete',sfr:5},me=qE(S.me,{x:194,y:134,dir:0,fixed:1,tag:1,sfr:5}),g={tt:-3,title:o.title||'Leia o humor da Tina!',k:-1,sum:0,ph:'',pt:0,last:null,aud:50,cards:null},qs=B.slice().sort(()=>Math.random()-.5);
 const oth=S.qs.filter(i=>i!=S.me),nmO=()=>oth.length?nm1(P(oth)):'Madame';
 const carta=o.v=='carta';const next=()=>{g.k++;if(g.k>=N)return gFin(g,g.sum/N,cb);const [q,ans]=qs[g.k%qs.length],nm=nmO();g.mood=carta?null:P(MOOD);g.qi=B.findIndex(x=>x[0]==q);g.q=q;g.ans=ans.map(([t,tn])=>[t.replace(/{n}/g,nm),tn]).sort(()=>Math.random()-.5);g.ph='tell';g.pt=90;g.hl=carta?'Fala com o Brasil, querida. Do seu jeito: o que soa verdadeiro em você é o que conquista.':g.mood[2];host.emo=()=>carta?'🎙️':'';g.cards=null};
 const ask=()=>{g.ph='ans';g.at=0;g.lim=(13-(S.dif||0)*.8)*(1+sk*.3);g.hl='“'+g.q+'”'+(carta?' · o seu estilo: '+(typeof psT=='function'?psT(S.me):'doce'):'');g.cards=g.ans.map(([t,tn],k)=>({x:40+k*80,y:144,w:76,h:46,t,ic:'',tn,col:'#b98cff'}))};
 const answer=k=>{if(g.ph!='ans'||k<0||k>=g.cards.length)return 1;const c=g.cards[k];let v,why=null;if(carta){const F=talkFit(c.tn,g.qi),top=Object.entries(F.P).sort((a,b)=>b[1]-a[1])[0][0];v=25+75*F.f+R(-5,5)+(g.at<3?5:0);why=F.f>=.62?{tmp:'Isso é a sua cara!',atr:'Que entrega: você sustenta esse tom.',q:'Respondeu exatamente o que a pergunta pedia.',trj:'A sua trajetória dá peso a cada palavra.'}[top]:F.f>=.45?'Boa, mas dava pra ser mais você.':'Soou ensaiado: não combina com quem a gente conheceu aqui.';if(c.tn==g.last){v-=12;gFB(g,'Mesmo tom de novo…','#ff9f43',.8)}}else{const R7=p17Resp({tn:c.tn,hot:g.mood[1],at:g.at,last:g.last});v=R7.v;why=R7.why}v=Math.max(0,Math.min(100,v-Math.max(0,g.at-8)*2));g.last=c.tn;g.sum+=v;g.aud=Math.max(0,Math.min(100,g.aud+(v-50)*.5));say(S.me,c.t,1);me.badge=v;me.bcol=v>=80?'#3ddc97':v>=50?'#ffd24a':'#ff2d55';me.sfr=v>=80?6:5;g.cards=null;g.ph='react';g.pt=90;g.my=c.t;snd(v>=80?'win':v>=50?'tick':'miss');g.hl=why?why:v>=80?P(['HAHA, adorei!','Isso, querida! Era isso!','Você me pegou!','Que resposta!']):v>=50?P(['Hm, interessante.','Ok, ok…','Seguimos.']):P(['…que climão.','Não era bem isso, meu bem.','Credo.']);if(v>=80)confetti(WD,22,90,230,120);return 1};
 world({kind:'game',cine:1,ttl:'SOFÁ DA MADAME',bg:bgStage,fx:(X,t,W)=>{fxStage(X,t,W);F(X,100,112,120,4,'#c01f5a');F(X,100,116,120,16,'#a01a48');F(X,100,112,120,1,'#ff8ab0');F(X,96,110,8,24,'#8a1840');F(X,216,110,8,24,'#8a1840');F(X,104,132,4,4,'#2a0a20');F(X,212,132,4,4,'#2a0a20');F(X,150,136,20,6,'#ffd24a');F(X,152,130,3,6,'#ffffff');F(X,157,129,3,7,'#ff9bd0')},
  ents:[host,me],hint:'',onKey:k=>{if(g.ph!='ans')return(k=='e'||k==' '||k=='enter')&&g17Segue(g),GK[k]!=null||/^[1-4]$/.test(k)?1:0;const m={arrowleft:0,a:0,'1':0,arrowup:1,w:1,'2':1,arrowdown:2,s:2,'3':2,arrowright:3,d:3,'4':3}[k];return m==null?0:answer(m)},tap:(x,y)=>{if(g.cards)answer(hitCard(g.cards,x,y));else g17Segue(g)},
  tick:(W,dt)=>{if(gTick(g,dt))return;if(g.tt<0)return;g17Tempo(g,dt);if(g.k<0)next();if(g.ph=='tell'){g.pt-=dt;if(g.pt<=0)ask()}else if(g.ph=='ans'){g.at+=dt;if(g.at>=g.lim){g.sum+=10;g.aud=Math.max(0,g.aud-12);gFB(g,'🦗 Silêncio constrangedor…','#ff9f43',1);g.hl='Vai responder ou não, querida?';g.my='…';g.last=null;g.cards=null;g.ph='react';g.pt=90}}else if(g.ph=='react'){g.pt-=dt;if(g.pt<=0){me.sfr=5;me.badge=null;next()}}},
  ui:(X,W,SP,u)=>{const v=gVis();txtC(X,`pergunta ${Math.max(1,Math.min(N,g.k+1))}/${N} · 👏 plateia ${Math.round(g.aud)}%`,v.cw/2,v.t+34,'#ffd24a',18);
   if(g.hl){/* 3.7.2: caixa logo abaixo do letreiro (y 47 do mundo), compacta, sem balões por cima */delete BUB.host;delete BUB[S.me];const pw=Math.min(620,v.cw-30),px=v.cw/2-pw/2,py=Math.max(v.t+46,SP(0,47)[1]),hh=g.ph=='react'&&g.my?76:56;X.fillStyle='#0b0214ec';X.fillRect(px,py,pw,hh);X.fillStyle='#ff2bd6';X.fillRect(px,py,pw,3);txtC(X,'🎙️ Tina Claquete',px+pw/2,py+18,'#ffd24a',15);wrapC(X,g.hl,px+pw/2,py+38,pw-24,19,'#ffffff');if(g.ph=='react'&&g.my)wrapC(X,'Você: '+g.my,px+pw/2,py+62,pw-24,16,'#ff9bd0')}
   if(g.mood&&g.ph=='ans'){const [hx,hy]=SP(host.x,host.y-70);txtC(X,g.mood[2].replace(/^Tina /,''),hx,hy,'#ffd24a',16)}
   if(g.cards){g.cards.forEach((c,k)=>gCard(X,SP,u,{...c,t:((AR[k]+' '))+c.t}));const [x0,y0]=SP(30,138),[x1]=SP(290,138),f=Math.max(0,1-g.at/g.lim);X.fillStyle='#12031c';X.fillRect(x0,y0,x1-x0,8);X.fillStyle=f>.35?'#3ddc97':'#ff2d55';X.fillRect(x0,y0,(x1-x0)*f,8)}gOver(X,g)}});adopt([host,me]);WD.g=g}

// ---------- 🎬 CENA: chegue na marcação e entregue a emoção certa ----------
const EMOC=[['😭','Drama'],['😡','Fúria'],['😱','Choque'],['😏','Deboche']];
const CENL=[['Eu sou a sua mãe!',2],['Você nunca foi minha irmã!',1],['Ele me deixou… por uma peruca loira!',0],['Vai, chora, que eu adoro ver.',3],['O testamento está comigo!',2],['Você roubou o meu marido!',1],['Eu perdi tudo, até o cílio!',0],['Coitada, achou que ia ganhar.',3],['A fazenda pegou fogo!',2],['Some da minha frente!',1],['Ninguém nunca me amou…',0],['Esse vestido? Achei no lixo. Igual você.',3]];
const CENT=[['Tem alguém atrás de você!',2],['Por que você me deixou no pântano?',1],['Ela… ela não está mais entre nós.',0],['O zumbi tem mais estilo que você.',3],['A porta trancou sozinha!',2],['Você me trancou aqui!',1]];
function gCena(o,cb){const N=o.n||5,ter=!!o.terror,sk=skf('atu'),L=(ter?CENT:CENL).slice().sort(()=>Math.random()-.5),oth=S.qs.filter(i=>i!=S.me),pid=oth.length?P(oth):S.me,me=qE(S.me,{x:160,y:150,fixed:1,tag:1}),pa=qE(pid,{id:'pa',x:96,y:120,fixed:1,tag:1,spd:40}),dir={id:'dir',q:{o:JG[1].o},x:296,y:176,dir:1,fixed:1,tag:1,name:'Diretora'},mon=ter?{id:'mon',q:{o:Object.assign(ro(),{k:13,wc:9,ws:3,oc:9,ft:8,ec:0,et:0})},x:20,y:110,fixed:1,tag:1,name:'🧟',gray:1,spd:1}:null,
  g={tt:-3,title:o.title||(ter?'Corra pras marcações e não leve susto!':'Chegue na marca e atue!'),k:-1,sum:0,ph:'',mk:null,t0:0,cards:null,hits:0};
 const next=()=>{g.k++;if(g.k>=N)return gFin(g,g.sum/N-g.hits*5,cb);let x,y,t=0;do{x=R(40,280);y=R(104,172);t++}while(Math.hypot(x-me.x,y-me.y)<70&&t<20);g.mk=[x,y];g.ph='go';g.t0=0;g.cards=null;say('dir',P(['Marcação!','Vai pra marca, querida!','Ação!','Posição!']),1)};
 const arrive=()=>{g.ph='line';g.tm=Math.max(0,1-Math.max(0,g.t0-1.2)/4);g.line=L[g.k%L.length];pa.path=[[Math.max(30,Math.min(290,g.mk[0]+(g.mk[0]>160?-26:26))),g.mk[1]]];me.dir=g.mk[0]>160?1:2;g.pt=.7};
 const showL=()=>{g.ph='emo';g.at=0;g.lim=(7-(S.dif||0)*.4)*(1+sk*.3);g.cards=EMOC.map(([ic,t],k)=>({x:40+k*80,y:152,w:70,h:38,ic,t,col:['#4a8cff','#ff2d55','#ffd24a','#9b6fff'][k]}))};
 const emo=k=>{if(g.ph!='emo'||k<0||k>3)return 1;const ok=k==g.line[1],v=Math.round((ok?72:14)+g.tm*28*(ok?1:.3)-Math.max(0,g.at-3.5)*3);g.sum+=Math.max(0,v);g.cards=null;g.ph='cut';g.pt=2;me.badge=Math.max(0,v);me.bcol=ok?'#3ddc97':'#ff2d55';me.pose=ok?(k==3?4:3):0;say(S.me,[P(['NÃÃÃO!','Como você pôde?!','Eu não acredito…']),P(['SAI DAQUI!','Você me paga!','Eu te odeio!']),P(['O QUÊ?!','Meu Deus!','Mentira!']),P(['Hm. Que pena.','Querida, por favor.','Ah, é?'])][k],1);snd(ok?'win':'miss');gFB(g,ok?P(['🎬 CORTA! Perfeito!','🏆 Digna de prêmio!','🎬 Que entrega!']):'🎬 Corta… emoção errada.',ok?'#ffd24a':'#ff9f43',1);if(ok)confetti(WD,18,me.x-30,me.x+30,80);return 1};
 world({kind:'game',cine:1,ttl:ter?'A NOIVA DO BREJO':'NOVELA DAS 9',bg:bgSet,fx:(X,t,W)=>{fxSet(X,t,W);if(ter){X.globalAlpha=.35;F(X,0,30,320,170,'#0a1a10');X.globalAlpha=1}if(g.mk&&g.ph=='go'){const [x,y]=g.mk,b=Math.sin(t*8)>0;F(X,x-6,y-1,13,3,b?'#ffd24a':'#ff2bd6');F(X,x-1,y-6,3,13,b?'#ffd24a':'#ff2bd6');glow(X,x,y,10,'#ffd24a',.3)}},
  ents:[pa,me,dir].concat(mon?[mon]:[]),hint:'',onKey:k=>{if(g.ph=='emo'){const m={arrowleft:0,a:0,'1':0,arrowup:1,w:1,'2':1,arrowdown:2,s:2,'3':2,arrowright:3,d:3,'4':3}[k];return m==null?0:emo(m)}return 0},tap:(x,y)=>{if(g.cards)return emo(hitCard(g.cards,x,y));g.tg=[x,y]},
  tick:(W,dt)=>{if(gTick(g,dt))return;if(g.tt<0)return;if(g.k<0)next();if(g.ph=='go'){g.t0+=dt;gMove(g,me,dt,80*(1+sk*.2),{x0:24,x1:296,y0:100,y1:176});if(Math.hypot(me.x-g.mk[0],(me.y-g.mk[1])*1.3)<9){me.mov=0;arrive()}else if(g.t0>7){g.sum+=8;gFB(g,'Perdeu a marcação!','#ff9f43',.8);next()}}else me.mov=0;
   if(g.ph=='line'){g.pt-=dt;if(g.pt<=0)showL()}if(g.ph=='emo'){g.at+=dt;if(g.at>g.lim){g.sum+=5;g.cards=null;g.ph='cut';g.pt=1.2;gFB(g,'🎬 Travou na cena!','#ff9f43',.9)}}if(g.ph=='cut'){g.pt-=dt;if(g.pt<=0){me.pose=0;me.badge=null;next()}}
   if(mon&&g.ph=='go'){const dx=me.x-mon.x,dy=me.y-mon.y,d=Math.hypot(dx,dy),sp=(26+g.k*4+(S.dif||0)*4)*(1-sk*.2);mon.x+=dx/d*sp*dt;mon.y+=dy/d*sp*dt;mon.mov=1;mon.dir=Math.abs(dx)>Math.abs(dy)?(dx<0?1:2):(dy<0?3:0);mon.ft=(mon.ft||0)+dt;if(d<12&&!(g.ic>0)){g.hits++;g.ic=1.4;W.flash=.25;snd('miss');gFB(g,'😱 SUSTO!','#ff2d55',.8);say(S.me,'AAAAAH!',1);mon.x-=dx/d*40;mon.y-=dy/d*30}}if(g.ic>0)g.ic-=dt},
  ui:(X,W,SP,u)=>{const v=gVis();txtC(X,`cena ${Math.max(1,Math.min(N,g.k+1))}/${N}${ter?' · sustos '+g.hits:''}`,v.cw/2,v.t+34,'#ffd24a',18);
   if(g.ph=='go')txtC(X,'Ande até a marcação ✚ com as setas',v.cw/2,v.b-22,'#ffffff',18);
   if(g.line&&(g.ph=='emo'||g.ph=='cut')){const pw=Math.min(620,v.cw-30),px=v.cw/2-pw/2,py=v.t+92;X.fillStyle='#0b0214e8';X.fillRect(px,py,pw,62);X.fillStyle='#2fd4c4';X.fillRect(px,py,pw,3);txtC(X,'🎬 '+(W.ents.find(e=>e.id=='pa')||{}).name+' diz:',px+pw/2,py+22,'#ffd24a',17);wrapC(X,'“'+g.line[0]+'”',px+pw/2,py+44,pw-24,20,'#ffffff')}
   if(g.cards){txtC(X,'Como você reage?',v.cw/2,v.t+176,'#ffd24a',20);g.cards.forEach((c,k)=>gCard(X,SP,u,{...c,t:((AR[k]+' '))+c.t}));const [x0,y0]=SP(30,146),[x1]=SP(290,146),f=Math.max(0,1-g.at/g.lim);X.fillStyle='#12031c';X.fillRect(x0,y0,x1-x0,7);X.fillStyle=f>.35?'#3ddc97':'#ff2d55';X.fillRect(x0,y0,(x1-x0)*f,7)}gOver(X,g)}});adopt([pa,me,dir,mon]);WD.g=g}

// registra os jogos novos e distribui pelos episódios
Object.assign(GAMES,{stand:gStand,luz:gLuz,talk:gTalk,cena:gCena});
Object.assign(SKMAP,{stand:['hum','as falas caem mais devagar e você anda mais rápido'],luz:['pas','o holofote é maior e anda mais devagar'],talk:['hum','você tem mais tempo para responder'],cena:['atu','você anda mais rápido e tem mais tempo para reagir']});
{const GH0=GH;GH=function(k,o){return{stand:`Ande ${'com ← →'} e pegue as falas que caem <b>na ordem certa</b> para montar a piada. Fala errada = climão!`,luz:`Fique dentro do holofote ${'com as setas'}. Quando a fotógrafa contar e aparecer <b>POSE!</b>, ${'aperte E'}.`,talk:`Antes de cada pergunta, veja o <b>humor da Tina</b> (entediada, emotiva, provocadora ou animada) e responda no tom que combina com ela. Não repita o mesmo tom!`,cena:`${o&&o.terror?'Fuja do zumbi e ':''}ande até a marcação ✚; quando a colega disser a fala, escolha a emoção que combina com a cena.`}[k]||GH0(k,o)}}

// mini challenges e maxis: menos barrinha/seta, mais interação
MINIK[0]=['luz',{}];MINIK[1]=['talk',{v:'pergunta',n:3}];MINIK[5]=['stand',{v:'trava',n:2,title:'Trava-língua: monte a frase!'}];MINIK[7]=['talk',{v:'carta',n:3,title:'Conquiste o Brasil!'}];
MAXIK[1]=['talk',{v:'snatch',n:5,title:'Show de Imitações!'}];MAXIK[3]=['cena',{n:5}];MAXIK[5]=['stand',{v:'roast',n:4,title:'Roast ao vivo!'}];
EPN.forEach(e=>{if(e.t=='Veneno na Língua')e.xk=['stand',{v:'reading',n:4,title:'Leia as colegas!'}];if(e.t=='Comercial de TV')e.xk=['stand',{v:'comercial',n:3,title:'Venda o perfume!'}];if(e.t=='Filme de Terror')e.xk=['cena',{n:5,terror:1}];if(e.t=='Cozinha da Diva')e.mk=['luz',{title:'Foto relâmpago na luz!'}]});

// ================= GRANDE FINAL: conversas com a Madame, Top 4 e Duelo Final de Lip Sync =================
LB.EXP='E';PT.EXP=0;FM.EXP=-10;
{const st0=start;start=function(me){st0(me);if(!S.as)S.top4=Math.random()<.4}}
// no clássico, às vezes a temporada termina com Top 4 (a regra de brilho duplo mira 4 finalistas)
evt=function(w,l){const goal=S.top4&&!S.as?4:3,n=S.qs.length,left=6-S.ep,diff=(n-1)-left-goal;let t=0;if(diff>0&&n>=goal+2)t='dx';else if(diff<0&&n>=goal+1)t='ds';else if(diff==0&&S.ep>=1&&S.ep<=4&&n>=6){const r=Math.random();t=r<.1?'ds':r<.2?'dx':0}elim(w,l,t)};
const cnt=(i,p)=>S.hist[i].filter(x=>x==p).length;
function finLines(i){const b=bio(i),me=i==S.me,nm=nm1(i),w=cnt(i,'WIN'),h=cnt(i,'HIGH'),bt=cnt(i,'BOTTOM'),L=[];
 L.push(['host',P([`${nm}, olha só onde você chegou. Lembra de quando entrou nessa Werk Room?`,`${nm}, querida, senta aqui comigo. Vamos relembrar a sua jornada.`,`${nm}… a Grande Final. Como você está se sentindo?`])]);
 L.push([i,me?'Eu ainda não acredito, Madame. Parece um sonho.':P(['Eu tô tremendo, Madame.','Parece que foi ontem que eu cheguei aqui.','Eu chorei a noite inteira. De felicidade.'])]);
 if(w)L.push(['host',`${w} ${w>1?'vitórias':'vitória'} na temporada. ${w>=3?'Você dominou essa competição.':w==2?'Você mostrou que não foi sorte.':'E que vitória!'}`]);else if(h)L.push(['host',`Nenhuma vitória, mas ${h} vezes entre as melhores. Consistência também é talento.`]);
 if(bt)L.push(['host',`E não foi fácil: ${bt}x no Bottom. Você encarou o Lip Sync de Sobrevivência e ficou. Isso diz muito sobre você.`]);
 L.push(['host',`Você me contou que ${b.hist}. ${P(['Que história.','Eu me emocionei.','Isso é drag.'])}`]);
 if(S.riv===i)L.push(['host',`E a rivalidade com ${nm1(S.me)}? A Werk Room inteira sentiu o calor.`]);
 if(me&&S.riv!=null&&S.qs.includes(S.riv))L.push(['host',`E a ${nm1(S.riv)}… vocês duas chegaram até aqui se estranhando. Isso é que é final!`]);
 if(me){const rm=Object.keys(S.rom||{}).map(Number).filter(x=>S.rom[x]>=70);if(rm.length)L.push(['host',`Teve até romance com ${rm.map(nm1).join(' e ')}. Não pense que a produção não viu, viu?`])}
 else if((S.rom[i]||0)>=70)L.push(['host',`E esse romance com ${nm1(S.me)}? O Brasil inteiro está shippando.`]);
 if(!me&&S.rel[i]>780)L.push([i,`A ${nm1(S.me)} virou família pra mim aqui dentro.`]);
 L.push(['host',`Qual é o seu sonho, ${nm}?`]);L.push([i,me?null:`Meu sonho é ${b.son}.`]);
 return L}
const FQA=[['💖 “Mostrar pra minha família que valeu a pena.”',{mo:8,f:2,b:4},'Isso me tocou, querida.'],['👑 “Provar que a coroa sempre foi minha.”',{mo:0,f:6,b:6},'Ousada! Eu gosto.'],['😂 “Comprar um salto que não machuque, se existir.”',{mo:4,f:4,b:3},'HAHAHA! Ninguém nunca achou, meu bem.']];
function finale(){gm('dock');const fs=S.qs.slice().sort((a,b)=>S.res[a].t-S.res[b].t),four=fs.length>=4;S.fin={q:fs,k:-1,four};
 A.innerHTML=`<div class=dhd>👑 A Grande Final · ${four?'TOP 4':'TOP 3'}</div><p class=sm>Antes do veredito, a Madame Lantejoula chama cada finalista para uma conversa sobre a jornada na temporada.</p><div id=st></div><div class=c id=nb></div>`;finTalk()}
function finTalk(){const F2=S.fin;F2.k++;if(F2.k>=F2.q.length)return finAfter();const i=F2.q[F2.k],L=finLines(i);
 world({kind:'ftalk',cine:1,bg:bgStage,fx:(X,t,W)=>{fxStage(X,t,W);F(X,108,114,32,4,'#ffd24a');F(X,108,118,32,14,'#a8801a');F(X,184,114,32,4,'#c01f5a');F(X,184,118,32,14,'#8a1840')},top:topStage,spots:()=>[[124,132],[200,132]],ents:[{id:'host',q:{o:JG[0].o},x:124,y:134,dir:0,fixed:1,tag:1,name:'Madame Lantejoula',sfr:5},qE(i,{x:200,y:134,dir:0,fixed:1,tag:1,sfr:5})]});SCN='ftalk'+i;SAYT=0;
 A.innerHTML=`<div class=dhd>👑 Conversa com a Madame · ${F2.k+1}/${F2.q.length}</div><div class=jc>${av(Q[i],64,1)}<div class=jcb><b>${Q[i].n}</b>${trk(i)}</div></div><div id=st></div><div class=c id=nb><button class="btn ghost sm" onclick=skip()>Pular ⏩</button></div>`;
 const LL=L.filter(x=>x[1]),rd=t=>Math.min(4200,1100+t.length*38),st=LL.map(([w,t],k)=>[k?rd(LL[k-1][1]):900,el=>{say(w==='host'?'host':w,t,1);ap(el,`<p class=sm><b>${w==='host'?'Madame Lantejoula':Q[w].n.split(' ')[0]}:</b> ${t}</p>`)}]);
 const lastD=LL.length?rd(LL[LL.length-1][1]):900;if(i==S.me&&!S.spec)st.push([lastD,()=>{$('#nb').innerHTML=`<p class=sm>Responda à Madame:</p>${FQA.map((a,k)=>`<button class="btn sm" onclick="finAns(${k})">${a[0]}</button>`).join('')}`}]);
 else st.push([lastD,()=>{$('#nb').innerHTML='<button class=btn onclick=finTalk()>Continuar</button>'}]);seq(st)}
function finAns(k){const [t,e,r]=FQA[k];S.mo=Math.min(100,S.mo+e.mo);S.fame[S.me]=Math.min(100,S.fame[S.me]+e.f);S.lsb=(S.lsb||0)+e.b;say(S.me,t.replace(/^\S+ /,''),1);setTimeout(()=>say('host',r,1),1400);const el=$('#st');if(el)ap(el,`<p class=sm><b>Você:</b> ${t.replace(/^\S+ /,'')}</p><p class=sm><b>Madame Lantejoula:</b> ${r}</p>`);$('#nb').innerHTML='<button class=btn onclick=finTalk()>Continuar</button>'}
function finAfter(){if(S.fin.four)return smk();judge0()}
