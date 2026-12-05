/* =====================================================================
   v55 · Harekâta gidiş: Gemini görselleriyle hareketli intikal sahnesi
   Fotoğraf gerçekliğinde arka plan + dekupe gemi / uçak / araç görselleri
   tuvalde canlandırılır: gemiler dalgada yalpalayarak seyreder, köpük izi
   bırakır; jetler iz bırakarak uçar; konvoy toz kaldırarak ilerler.
   Gemi direklerinde ve araç antenlerinde oyuncunun ülkesinin bayrağı dalgalanır.
   ===================================================================== */
const CK55=n=>`img/g/${n}.webp`;
function t2dRun55(kind,tier,host,flagSvg,onCap,onDone){
 const cv=document.createElement('canvas');host.appendChild(cv);const g=cv.getContext('2d');
 let W=1,H=1,DPR=Math.min(devicePixelRatio||1,2);
 const rs=()=>{W=host.clientWidth||innerWidth;H=host.clientHeight||innerHeight;cv.width=W*DPR;cv.height=H*DPR;cv.style.width=W+'px';cv.style.height=H+'px';g.setTransform(DPR,0,0,DPR,0,0)};rs();addEventListener('resize',rs);
 const rnd=(a,b)=>a+Math.random()*(b-a),lerp=(a,b,k)=>a+(b-a)*k,cl=(v,a,b)=>Math.max(a,Math.min(b,v));
 /* görseller */
 const IM={};
 const fl=new Image();let flOK=false;fl.onload=()=>flOK=true;fl.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 20" width="120" height="80" preserveAspectRatio="none">${flagSvg||'<rect width="30" height="20" fill="#e30a17"/>'}</svg>`);
 const HZM={bg_deniz:.43,bg_deniz_gece:.45,bg_hava:.36,bg_kara:.62,bg_gece:.5,bg_dag:.55,bg_pist:.6};let curBg='bg_kara';
 let bgR={x:0,y:0,w:1,h:1};
 function drawBg(t,zoom=1.08,px=0){const b=IM[curBg];if(!b)return;const k=Math.max(W/b.width,H/b.height)*zoom;const w=b.width*k,h=b.height*k;const x=(W-w)/2+px,y=(H-h)/2;bgR={x,y,w,h};g.drawImage(b,x,y,w,h)}
 const hzY=()=>bgR.y+bgR.h*(HZM[curBg]||.5);
 /* dalgalanan bayrak */
 function flag(x,y,w,t,pole){if(!flOK)return;const h=w*.66;if(pole){g.strokeStyle='rgba(220,220,215,.9)';g.lineWidth=Math.max(1,w*.06);g.beginPath();g.moveTo(x,y+pole);g.lineTo(x,y-h*.1);g.stroke()}
  const N=10;for(let i=0;i<N;i++){const u=i/N;const off=Math.sin(u*5-t*9)*h*.12*u;g.drawImage(fl,u*120,0,120/N+.5,80,x+u*w,y+off,w/N+.8,h)}}
 /* parçacıklar */
 const P=[];function part(o){if(P.length<700)P.push(Object.assign({vx:0,vy:0,a:0,l:1,s:3,s1:null,c:'255,255,255',o:.6,g:0},o))}
 function stepP(dt){for(let i=P.length-1;i>=0;i--){const p=P[i];p.a+=dt;const k=p.a/p.l;if(k>=1){P.splice(i,1);continue}p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;const s=p.s1!=null?lerp(p.s,p.s1,Math.sqrt(k)):p.s;const o=p.o*(1-k);
  const gr=g.createRadialGradient(p.x,p.y,0,p.x,p.y,s);gr.addColorStop(0,`rgba(${p.c},${o})`);gr.addColorStop(1,`rgba(${p.c},0)`);g.fillStyle=gr;g.beginPath();g.arc(p.x,p.y,s,0,7);g.fill()}}
 /* sprite: d derinlik (0 yakın, 1 ufuk) → ekran y ve ölçek */
 const base=()=>Math.max(W,H*.9);
 function place(d,ground){const y=lerp(ground??(bgR.y+bgR.h*.97),hzY(),Math.pow(d,.75));const sc=lerp(1,.07,Math.pow(d,.9));return [y,sc]}
 const U=()=>Math.min(W,H*.75);
 function ship(n,x,wy,w,t,sp){const im=IM[n];if(!im)return;const h=w*im.height/im.width;
  const bob=Math.sin(t*1.3+x*.01)*h*.02,rot=Math.sin(t*.9+w)*.01;const cut=n==='ck_sub'?.62:.86;
  g.save();g.translate(x,wy+bob);g.rotate(rot);g.save();g.globalAlpha=.22;g.scale(1,-.45);g.drawImage(im,0,0,im.width,im.height*cut,-w/2,-h*cut,w,h*cut);g.restore();g.drawImage(im,0,0,im.width,im.height*cut,-w/2,-h*cut,w,h*cut);const wg=g.createLinearGradient(0,-h*.16,0,h*.02);wg.addColorStop(0,'rgba(40,40,38,0)');wg.addColorStop(1,'rgba(40,36,30,.55)');g.fillStyle=wg;g.fillRect(-w/2,-h*.16,w,h*.18);
  if(n!=='ck_sub')flag(w*.4,-h*(n==='ck_lhd'?.66:.6),Math.max(8,w*.06),t,h*.34);g.restore();
  g.fillStyle='rgba(240,246,248,.55)';g.beginPath();g.ellipse(x-w*.02,wy+bob,w*.5,Math.max(1.2,h*.03),0,0,7);g.fill();
  const sc=w/U();if(Math.random()<.6)part({x:x-w*.47,y:wy+bob-h*.03,vx:-rnd(10,30)*sc,vy:-rnd(20,45)*sc,l:rnd(.5,.9),s:Math.max(1.5,w*.008),c:'245,250,252',o:.7,g:90*sc});
  if(Math.random()<.95)part({x:x+w*.5+rnd(-3,3),y:wy+bob+rnd(-1,1),vx:sp*.15,vy:0,l:rnd(1.6,2.4),s:Math.max(1.5,w*.01),s1:Math.max(4,w*.035),c:'238,244,246',o:.4})}
 function veh(n,x,gy,w,t,dust){const im=IM[n];if(!im)return;const h=w*im.height/im.width;const bob=Math.abs(Math.sin(t*9+x))*h*.012;
  g.drawImage(im,x-w/2,gy-h+bob,w,h);flag(x+w*(n==='ck_truck'?-.05:.22),gy-h*(n==='ck_tank'?1.05:1.08),Math.max(8,w*.08),t,h*.3);
  if(dust&&Math.random()<.8)part({x:x+w*.45+rnd(-5,5),y:gy-h*.05,vx:rnd(10,40)*w/U(),vy:-rnd(8,30)*w/U(),l:rnd(1.5,2.6),s:w*.05,s1:w*.2,c:kind==='ozel'?'60,60,70':'176,150,112',o:.42})}
 function air(n,x,y,ww,t,rot,trail){const im=IM[n];if(!im)return;const w=ww;const h=w*im.height/im.width;
  g.save();g.translate(x,y+Math.sin(t*1.7+x*.01)*h*.06);g.rotate(rot||0);g.drawImage(im,-w/2,-h/2,w,h);
  if(n==='ck_jet'||n==='ck_jet2'){const ax=w*.46,ay=n==='ck_jet'?h*.03:h*.05;const gr=g.createRadialGradient(ax,ay,0,ax,ay,w*.08);gr.addColorStop(0,'rgba(255,220,150,.95)');gr.addColorStop(.4,'rgba(255,140,60,.5)');gr.addColorStop(1,'rgba(255,120,40,0)');g.fillStyle=gr;g.beginPath();g.arc(ax,ay,w*.08,0,7);g.fill();
   if(flOK){g.globalAlpha=.9;g.drawImage(fl,w*(n==='ck_jet'?.36:.2),-h*(n==='ck_jet'?.36:.28),w*.06,w*.04);g.globalAlpha=1}}
  if((n==='ck_heli'||n==='ck_attack')&&flOK){g.drawImage(fl,w*.12,-h*.08,w*.06,w*.04)}if(n==='ck_transport'&&flOK){g.drawImage(fl,w*.38,-h*.42,w*.06,w*.04)}g.restore();
  if(trail&&Math.random()<.9)part({x:x+w*.5,y:y,vx:0,vy:0,l:1.4,s:w*.012,s1:w*.03,c:'245,245,245',o:.5})}
 /* çekimler */
 function walk(n,x,gy,w,t){const im=IM[n];if(!im)return;const h=w*im.height/im.width;const bob=Math.abs(Math.sin(t*7))*h*.025;g.drawImage(im,x-w/2,gy-h-bob,w,h);
  if(Math.random()<.3)part({x:x+w*.4,y:gy-h*.02,vx:rnd(5,15),vy:-rnd(3,10),l:1.2,s:w*.02,s1:w*.06,c:'150,130,100',o:.25})}
 const SHIPS=['ck_lhd','ck_frigate','ck_corvette','ck_sub','ck_rhib','ck_patrol'],VEH=['ck_tank','ck_apc','ck_truck','ck_howitzer','ck_jeep'],WALK=['ck_squad','ck_commandos'];
 /* öğe: [görsel, x başlangıç, x bitiş, y, genişlik (U birimi), dönüş] — x ve y ekran oranı */
 function item(it,t,D){const [n,x0,x1,y,w,rot]=it;const k=t/D,x=W*lerp(x0,x1,k),u=U();const sp=(x1-x0)*W/D;
  if(SHIPS.includes(n))return ship(n,x,H*y,u*w,t,sp);if(VEH.includes(n))return veh(n,x,H*y,u*w,t,1);if(WALK.includes(n))return walk(n,x,H*y,u*w,t);
  return air(n,x,H*y,u*w,t,rot||0,n==='ck_jet'||n==='ck_jet2'||n==='ck_transport')}
 const SH=buildShots55(kind,tier);
 const shots=SH;const total=shots.reduce((a,s)=>a+s.d,0);
 const need=new Set();shots.forEach(sh=>{need.add(sh.bg);sh.items.forEach(it=>need.add(it[0]))});
 const loads=[...need].map(n=>new Promise(r=>{const i=new Image();i.onload=()=>{IM[n]=i;r()};i.onerror=()=>r();i.src=CK55(n)}));
 let T=0,alive=true,last=0,ci=-1,shake=0;
 function frame(now){if(!alive)return;if(!last)last=now;const dt=Math.min((now-last)/1000,.05);last=now;T+=dt;
  let acc=0,si=0;for(;si<shots.length;si++){if(T<acc+shots[si].d)break;acc+=shots[si].d}if(si>=shots.length){alive=false;onDone&&onDone();return}
  const S_=shots[si],t=T-acc,k=t/S_.d;if(si!==ci){ci=si;P.length=0;curBg=S_.bg;onCap&&onCap(S_.cap,si,shots.length)}
  g.save();const sh=S_.shake?S_.shake*(.6+.4*Math.sin(T*23)):0;if(sh)g.translate(rnd(-1,1)*sh,rnd(-1,1)*sh);
  g.fillStyle='#000';g.fillRect(-10,-10,W+20,H+20);drawBg(t,lerp(S_.z[0],S_.z[1],k),-k*W*.02);
  S_.items.forEach(it=>item(it,t,S_.d));stepP(dt);
  if(S_.bg==='bg_gece'||S_.bg==='bg_deniz_gece'){g.globalCompositeOperation='multiply';g.fillStyle='rgba(120,140,190,1)';g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over'}
  const fi=Math.min(1,t/.45),fo=Math.min(1,(S_.d-t)/.45);const a=1-Math.min(fi,fo);if(a>0){g.fillStyle=`rgba(0,0,0,${a})`;g.fillRect(0,0,W,H)}
  g.restore();requestAnimationFrame(frame)}
 Promise.all(loads).then(()=>{if(alive)requestAnimationFrame(frame)});
 return {stop(){alive=false;removeEventListener('resize',rs)},dur:total}}


/* ---------- rütbeye ve kuvvete göre çekimler ---------- */
function buildShots55(kind,tier){const T5=Math.min(4,tier);const sh=(bg,cap,z,items,shake)=>({bg,cap,d:3.6,z,items,shake});
 const Z1=[1.08,1.12],Z2=[1.12,1.17],Z3=[1.16,1.24];
 const C1={deniz:['SAT botları gece suya indi','Hücumbot harekât bölgesine seyrediyor','Fırkateyn harekât bölgesine seyrediyor','Fırkateyn filosu harekât bölgesine seyrediyor','Görev grubu limandan çıktı'],
  kara:['Tim yaya intikalde','Takım zırhlı araçla yola çıktı','Bölük zırhlı araçlarla yola çıktı','Tabur tank ve topçusuyla yola çıktı','Kolordu harekât bölgesine intikal ediyor'],
  hava:['Nakliye uçağı kalkışa geçti','Helikopterle harekât bölgesine','İki jetlik kol kalkış yaptı','Filo kalkış yaptı','Hava görev kuvveti havalandı'],
  jan:['Jandarma timi dağ yolunda yaya intikalde','Zırhlı jiplerle yola çıkıldı','Jandarma bölüğü yola çıktı','Jandarma taburu helikopter desteğiyle yolda','Jandarma kuvvetleri bölgeye intikal ediyor'],
  ozel:['Tim gece sızma yürüyüşünde','Tim helikoptere bindi','Helikopterler havalandı','Özel kuvvet görev grubu havada','Özel harekât görev kuvveti yolda']};
 const c1=(C1[kind]||C1.kara)[T5];
 if(kind==='deniz'){
  if(T5===0)return [sh('bg_deniz_gece',c1,Z1,[['ck_frigate',.95,.65,.46,.32],['ck_rhib',1.6,.75,.56,.6],['ck_rhib',1.2,.25,.64,.85]]),
   sh('bg_deniz_gece','Botlar kıyıya sessizce yaklaşıyor',Z2,[['ck_rhib',.7,.4,.5,.35],['ck_rhib',1.4,-.45,.78,1.7]],.6),
   sh('bg_deniz_gece','Hedef kıyı ufukta',Z3,[['ck_rhib',.6,.35,.5,.3],['ck_rhib',.95,.68,.53,.32]])];
  const F={1:[['ck_rhib',.55,-.05,.57,.4],['ck_patrol',1.15,.35,.67,1.0]],2:[['ck_corvette',1.45,.95,.54,.5],['ck_frigate',1.1,.4,.67,1.1]],
   3:[['ck_corvette',.4,.0,.5,.36],['ck_frigate',1.4,1.0,.53,.5],['ck_frigate',1.0,.55,.58,.62],['ck_frigate',1.05,.4,.69,1.05]],
   4:[['ck_corvette',.35,-.05,.5,.38],['ck_frigate',1.15,.78,.55,.6],['ck_sub',.15,-.12,.585,.42],['ck_lhd',1.0,.45,.68,1.15]]}[T5];
  const close={1:'ck_patrol',2:'ck_frigate',3:'ck_frigate',4:'ck_frigate'}[T5];
  const far={1:[['ck_patrol',.5,.35,.49,.28],['ck_rhib',.85,.7,.5,.18]],2:[['ck_frigate',.4,.25,.48,.3],['ck_corvette',.85,.7,.47,.22]],3:[['ck_frigate',.15,0,.47,.26],['ck_frigate',.5,.35,.49,.3],['ck_frigate',.85,.7,.48,.28],['ck_corvette',1.05,.9,.465,.2]],
   4:[['ck_frigate',.1,-.05,.47,.26],['ck_lhd',.45,.3,.5,.42],['ck_frigate',.8,.65,.48,.28],['ck_corvette',1.05,.9,.465,.2],['ck_frigate',.25,.1,.53,.34]]}[T5];
  return [sh('bg_deniz',c1,Z1,F),sh('bg_deniz','Harekât bölgesine seyir',Z2,[['ck_corvette',.6,.3,.5,.3],[close,1.25,-.25,.76,close==='ck_patrol'?1.5:1.9]],.6),sh('bg_deniz','Hedef kıyı ufukta',Z3,far)]}
 if(kind==='hava'){
  if(T5===0)return [sh('bg_pist',c1,Z1,[['ck_transport',1.3,.15,.5,1.5,-.05]]),sh('bg_hava','Harekât bölgesine uçuş',Z2,[['ck_transport',1.4,-.4,.5,1.9,-.01]],.3),sh('bg_hava','Hedef bölgesine giriliyor',Z3,[['ck_transport',1.0,.5,.45,.5],['ck_jet',.7,.2,.38,.2],['ck_jet',.95,.45,.36,.18]])];
  if(T5===1)return [sh('bg_hava',c1,Z1,[['ck_heli',1.3,.45,.46,.8,.04],['ck_heli',1.7,.85,.36,.55,.04]]),sh('bg_hava','Harekât bölgesine uçuş',Z2,[['ck_heli',1.4,-.4,.5,1.6,.06]],.4),sh('bg_hava','Hedef bölgesine giriliyor',Z3,[['ck_heli',.9,.5,.46,.3,.04],['ck_heli',1.1,.7,.42,.25,.04]])];
  const n=T5===2?2:4,list=[];for(let i=0;i<n;i++)list.push(['ck_jet',1.1+i*.18,.15+i*.18,.36+i*.07,.62,-.02]);
  if(T5===4){list.push(['ck_transport',1.6,.9,.26,.7,-.01]);list.push(['ck_attack',.4,-.2,.72,.6,.03])}
  const far=[];for(let i=0;i<n+(T5===4?2:0);i++)far.push(['ck_jet',.8+i*.2,.4+i*.2,.42+(i%3)*.04,.3-i*.02,-.01]);
  return [sh(T5===2?'bg_pist':'bg_hava',c1,Z1,list),sh('bg_hava','Harekât bölgesine uçuş',Z2,[['ck_jet',.6,.3,.3,.32],['ck_jet2',1.4,-.3,.48,1.65,-.05]],.4),sh('bg_hava','Hedef bölgesine giriliyor',Z3,far)]}
 const nightOz=kind==='ozel';
 if(nightOz){
  if(T5===0)return [sh('bg_gece',c1,Z1,[['ck_commandos',1.0,.3,.76,1.0]]),sh('bg_gece','Hedefe sessizce yaklaşılıyor',Z2,[['ck_commandos',1.3,-.35,.86,1.8]],.3),sh('bg_gece','İniş noktasına yaklaşılıyor',Z3,[['ck_heli',.9,.5,.4,.3,.04]])];
  const hs=[];const nh=Math.min(3,T5);for(let i=0;i<nh;i++)hs.push(['ck_heli',1.2+i*.4,.45+i*.38,.44-i*.08,.9-i*.2,.05]);if(T5>=3)hs.push(['ck_attack',.5,-.2,.66,.55,.03]);if(T5>=4)hs.push(['ck_jet',1.3,.2,.2,.3,-.02]);
  return [sh('bg_gece',c1,Z1,hs),sh('bg_gece','Gece alçak uçuş · dağların arasından',Z2,[['ck_heli',1.4,-.4,.52,1.9,.07]],.5),sh('bg_gece','İniş noktasına yaklaşılıyor',Z3,[['ck_heli',.9,.5,.5,.38,.04],['ck_heli',1.1,.7,.46,.3,.04],['ck_heli',1.3,.9,.42,.25,.04]].slice(0,Math.max(1,nh)))]}
 /* kara ve jandarma */
 const jan=kind==='jan';
 if(T5===0)return [sh('bg_dag',c1,Z1,[['ck_squad',1.0,.3,.76,1.0]]),sh('bg_dag',jan?'Dağ yolunda intikal':'Tim sırtı aşıyor',Z2,[['ck_squad',1.3,-.35,.86,1.8]],.3),sh('bg_kara',jan?'Harekât bölgesine yaklaşılıyor':'Hedef bölgesi ufukta',Z3,[['ck_squad',.55,.3,.68,.32],[jan?'ck_jeep':'ck_truck',.95,.7,.66,.3]])];
 const conv={1:jan?['ck_jeep','ck_jeep']:['ck_apc','ck_apc'],2:jan?['ck_jeep','ck_apc','ck_jeep']:['ck_apc','ck_tank','ck_apc'],3:jan?['ck_apc','ck_truck','ck_apc','ck_truck']:['ck_tank','ck_apc','ck_howitzer','ck_truck'],4:jan?['ck_jeep','ck_apc','ck_truck','ck_apc','ck_truck']:['ck_tank','ck_tank','ck_howitzer','ck_apc','ck_truck']}[T5];
 const L1=[];const sp=.95;conv.forEach((n,i)=>L1.push([n,1.05+i*sp*.6,1.05+i*sp*.6-(1+conv.length*.55),.76,.82]));
 if(T5===1)L1.push(['ck_squad',.35,-.15,.79,.5]);if(T5>=3)L1.push(['ck_heli',1.1,.2,.27,.5,.03]);if(T5>=4&&!jan)L1.push(['ck_attack',1.5,.5,.18,.45,.03]);
 const close={1:jan?'ck_jeep':'ck_apc',2:jan?'ck_apc':'ck_tank',3:jan?'ck_apc':'ck_howitzer',4:jan?'ck_apc':'ck_tank'}[T5];
 const L2=[[conv[0],.7,.35,.66,.35],[close,1.4,-.5,.82,1.8]];if(T5>=4&&!jan)L2.push(['ck_attack',1.3,-.2,.25,.7,.04]);
 const L3=conv.slice(0,4).map((n,i)=>[n,.2+i*.28,.08+i*.28,.66,.3]);if(T5>=2)L3.push(['ck_heli',1.2,.4,.32,.9,.04]);if(T5>=3)L3.push(['ck_heli',1.5,.75,.22,.65,.04]);if(T5>=4)L3.push(['ck_jet',1.2,-.1,.14,.35,-.02]);
 return [sh('bg_kara',c1,Z1,L1),sh('bg_kara',jan?'Dağ yolunda intikal':'Harekât bölgesine intikal',Z2,L2,.8),sh('bg_kara',jan?'Harekât bölgesine yaklaşılıyor':'Hedef bölgesi ufukta',Z3,L3)]}
/* ---------- oyun bağlantısı ---------- */
async function transit55(){const o=S.op;if(!o)return;const key=S.day+'|'+o.id;if(o._tr53===key)return;
 const def=OPS.find(x=>x.id===o.id);let g=o.g;if(!g){try{g=grp51(def)}catch(e){g='kara'}}
 let k=brK53();if(g==='deniz')k='deniz';else if(g==='hava')k='hava';
 o._tr53=key;try{save()}catch(e){}
 const el=document.createElement('div');el.className='tr53 t2d55';el.innerHTML=`<div class="t2host"></div><div class="grain55"></div>${flag53()}<div class="tr53c"><small>Harekât ${esc(o.code||'')} · ${esc((o.city&&o.city[0])||'')}</small><b id="tr53b"></b><div class="tr53p"><i></i><i></i><i></i></div><em>Geçmek için dokun</em></div>`;
 document.body.appendChild(el);let run=null,gone=false;
 const end=()=>{if(gone)return;gone=true;el.classList.add('out');setTimeout(()=>{try{run&&run.stop()}catch(e){}el.remove()},500)};
 el.addEventListener('click',end);
 run=t2dRun55(k,(S.rank>=RANKS.length-1?5:TIER(S.rank)),el.querySelector('.t2host'),typeof flagInner==='function'?flagInner(S.nation):'',(txt,i)=>{const b=el.querySelector('#tr53b');if(b)b.textContent=txt;el.querySelectorAll('.tr53p i').forEach((d,j)=>d.classList.toggle('on',j<=i))},end)}
(function(){const st=document.createElement('style');st.textContent=`.t2d55{background:#000}.t2d55 .t2host{position:absolute;inset:0}.t2d55 .t2host canvas{display:block}.t2d55::after{z-index:1}.t2d55 .tr53c,.t2d55 .flag53{z-index:3}
.grain55{position:absolute;inset:-50%;z-index:2;pointer-events:none;opacity:.07;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");animation:gr55 1s steps(6) infinite}
@keyframes gr55{0%{transform:translate(0,0)}25%{transform:translate(-6%,4%)}50%{transform:translate(5%,-3%)}75%{transform:translate(-3%,-6%)}100%{transform:translate(0,0)}}`;document.head.appendChild(st)})();

i18Add(`
Görev grubu limandan çıktı|The task group has left port|任務部隊が出港|El grupo de combate zarpó|Le groupe naval a quitté le port|Der Kampfverband hat den Hafen verlassen
Harekât bölgesine seyir|Sailing to the operation area|作戦海域へ航行|Rumbo a la zona de operaciones|Cap sur la zone d'opération|Kurs auf das Einsatzgebiet
Hedef kıyı ufukta|The target coast is on the horizon|目標の海岸が水平線に|La costa objetivo en el horizonte|La côte cible à l'horizon|Die Zielküste am Horizont
Filo kalkış yaptı|The squadron has taken off|飛行隊が離陸|El escuadrón despegó|L'escadron a décollé|Die Staffel ist gestartet
Harekât bölgesine uçuş|Flying to the operation area|作戦空域へ飛行|Vuelo a la zona de operaciones|Vol vers la zone d'opération|Flug ins Einsatzgebiet
Hedef bölgesine giriliyor|Entering the target area|目標空域へ進入|Entrando en la zona objetivo|Entrée dans la zone cible|Einflug ins Zielgebiet
Tim helikopterlere bindi|The team has boarded the helicopters|チームがヘリに搭乗|El equipo subió a los helicópteros|L'équipe a embarqué dans les hélicoptères|Das Team ist in die Hubschrauber gestiegen
Gece alçak uçuş · dağların arasından|Low night flight · through the mountains|夜間低空飛行 · 山間を抜けて|Vuelo nocturno bajo · entre montañas|Vol de nuit à basse altitude · entre les montagnes|Nächtlicher Tiefflug · durch die Berge
İniş noktasına yaklaşılıyor|Approaching the landing zone|降下地点に接近中|Cerca de la zona de aterrizaje|Approche de la zone d'atterrissage|Annäherung an die Landezone
Zırhlı araçlar yola çıktı|The armored vehicles have set off|装甲車が出発|Los blindados se pusieron en marcha|Les blindés sont partis|Die Panzerfahrzeuge sind aufgebrochen
Dağ yolunda intikal|Moving along the mountain road|山道を移動中|Avance por la carretera de montaña|Progression sur la route de montagne|Verlegung auf der Bergstraße
Harekât bölgesine yaklaşılıyor|Approaching the operation area|作戦地域に接近中|Cerca de la zona de operaciones|Approche de la zone d'opération|Annäherung an das Einsatzgebiet
Zırhlı birlik yola çıktı|The armored unit has set off|機甲部隊が出発|La unidad blindada se puso en marcha|L'unité blindée est partie|Die Panzereinheit ist aufgebrochen
Harekât bölgesine intikal|Moving to the operation area|作戦地域へ移動|Despliegue a la zona de operaciones|Mouvement vers la zone d'opération|Verlegung ins Einsatzgebiet
Hedef bölgesi ufukta|The target area is on the horizon|目標地域が水平線に|La zona objetivo en el horizonte|La zone cible à l'horizon|Das Zielgebiet am Horizont
`);
i18Add(`
SAT botları gece suya indi|The SAT boats hit the water at night|夜、SATボートが着水|Las lanchas SAT al agua de noche|Les embarcations SAT mises à l'eau de nuit|Die SAT-Boote gehen nachts zu Wasser
Hücumbot harekât bölgesine seyrediyor|The fast attack boat is sailing to the operation area|高速艇が作戦海域へ航行中|La lancha rápida navega hacia la zona de operaciones|La vedette rapide fait route vers la zone d'opération|Das Schnellboot läuft ins Einsatzgebiet
Fırkateyn harekât bölgesine seyrediyor|The frigate is sailing to the operation area|フリゲートが作戦海域へ航行中|La fragata navega hacia la zona de operaciones|La frégate fait route vers la zone d'opération|Die Fregatte läuft ins Einsatzgebiet
Fırkateyn filosu harekât bölgesine seyrediyor|The frigate squadron is sailing to the operation area|フリゲート戦隊が作戦海域へ航行中|La escuadrilla de fragatas navega hacia la zona de operaciones|L'escadre de frégates fait route vers la zone d'opération|Das Fregattengeschwader läuft ins Einsatzgebiet
Tim yaya intikalde|The team is moving on foot|チームが徒歩で移動中|El equipo avanza a pie|L'équipe progresse à pied|Das Team verlegt zu Fuß
Takım zırhlı araçla yola çıktı|The section has set off in an armored vehicle|分隊が装甲車で出発|La sección partió en un blindado|La section est partie en blindé|Der Trupp ist im Panzerfahrzeug aufgebrochen
Bölük zırhlı araçlarla yola çıktı|The company has set off in armored vehicles|中隊が装甲車で出発|La compañía partió en blindados|La compagnie est partie en blindés|Die Kompanie ist in Panzerfahrzeugen aufgebrochen
Tabur tank ve topçusuyla yola çıktı|The battalion has set off with its tanks and artillery|大隊が戦車と砲兵を率いて出発|El batallón partió con sus tanques y artillería|Le bataillon est parti avec ses chars et son artillerie|Das Bataillon ist mit Panzern und Artillerie aufgebrochen
Kolordu harekât bölgesine intikal ediyor|The corps is moving to the operation area|軍団が作戦地域へ移動中|El cuerpo de ejército se despliega a la zona de operaciones|Le corps d'armée fait mouvement vers la zone d'opération|Das Korps verlegt ins Einsatzgebiet
Nakliye uçağı kalkışa geçti|The transport aircraft is taking off|輸送機が離陸|El avión de transporte despega|L'avion de transport décolle|Das Transportflugzeug hebt ab
Helikopterle harekât bölgesine|By helicopter to the operation area|ヘリで作戦地域へ|En helicóptero hacia la zona de operaciones|En hélicoptère vers la zone d'opération|Mit dem Hubschrauber ins Einsatzgebiet
İki jetlik kol kalkış yaptı|A two-jet flight has taken off|2機編隊が離陸|Una patrulla de dos cazas despegó|Une patrouille de deux chasseurs a décollé|Eine Zweierrotte ist gestartet
Hava görev kuvveti havalandı|The air task force is airborne|航空任務部隊が離陸|La fuerza aérea de tarea despegó|La force aérienne d'intervention a décollé|Der Luftkampfverband ist in der Luft
Jandarma timi dağ yolunda yaya intikalde|The gendarmerie team is moving on foot along the mountain road|憲兵チームが山道を徒歩で移動中|El equipo de gendarmería avanza a pie por el camino de montaña|L'équipe de gendarmerie progresse à pied sur la route de montagne|Das Gendarmerieteam verlegt zu Fuß auf der Bergstraße
Zırhlı jiplerle yola çıkıldı|Setting off in armored jeeps|装甲ジープで出発|Partimos en jeeps blindados|Départ en jeeps blindées|Aufbruch in gepanzerten Jeeps
Jandarma bölüğü yola çıktı|The gendarmerie company has set off|憲兵中隊が出発|La compañía de gendarmería partió|La compagnie de gendarmerie est partie|Die Gendarmeriekompanie ist aufgebrochen
Jandarma taburu helikopter desteğiyle yolda|The gendarmerie battalion is on the move with helicopter support|憲兵大隊がヘリの支援を受けて移動中|El batallón de gendarmería avanza con apoyo de helicópteros|Le bataillon de gendarmerie avance avec un appui hélicoptère|Das Gendarmeriebataillon ist mit Hubschrauberunterstützung unterwegs
Jandarma kuvvetleri bölgeye intikal ediyor|Gendarmerie forces are moving into the area|憲兵部隊が地域へ移動中|Las fuerzas de gendarmería se despliegan en la zona|Les forces de gendarmerie se déploient dans la zone|Gendarmeriekräfte verlegen in das Gebiet
Tim gece sızma yürüyüşünde|The team is on a night infiltration march|チームが夜間潜入行軍中|El equipo realiza una marcha nocturna de infiltración|L'équipe mène une marche d'infiltration de nuit|Das Team ist auf nächtlichem Infiltrationsmarsch
Tim helikoptere bindi|The team has boarded the helicopter|チームがヘリに搭乗|El equipo subió al helicóptero|L'équipe a embarqué dans l'hélicoptère|Das Team ist in den Hubschrauber gestiegen
Helikopterler havalandı|The helicopters are airborne|ヘリが離陸|Los helicópteros despegaron|Les hélicoptères ont décollé|Die Hubschrauber sind in der Luft
Özel kuvvet görev grubu havada|The special forces task group is airborne|特殊部隊任務群が空中に|El grupo de fuerzas especiales está en el aire|Le groupe des forces spéciales est en vol|Die Spezialkräfte-Einsatzgruppe ist in der Luft
Özel harekât görev kuvveti yolda|The special operations task force is on its way|特殊作戦任務部隊が移動中|La fuerza de operaciones especiales está en camino|La force d'opérations spéciales est en route|Der Spezialeinsatzverband ist unterwegs
Botlar kıyıya sessizce yaklaşıyor|The boats are quietly closing on the shore|ボートが静かに海岸へ接近中|Las lanchas se acercan en silencio a la costa|Les embarcations approchent la côte en silence|Die Boote nähern sich leise der Küste
Tim sırtı aşıyor|The team is crossing the ridge|チームが尾根を越えている|El equipo cruza la cresta|L'équipe franchit la crête|Das Team überquert den Kamm
Hedefe sessizce yaklaşılıyor|Closing in on the target quietly|静かに目標へ接近中|Nos acercamos en silencio al objetivo|Approche silencieuse de la cible|Leise Annäherung an das Ziel
`);
