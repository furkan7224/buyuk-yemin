/* =====================================================================
   v55 · Harekâta gidiş: Gemini görselleriyle hareketli intikal sahnesi
   Fotoğraf gerçekliğinde arka plan + dekupe gemi / uçak / araç görselleri
   tuvalde canlandırılır: gemiler dalgada yalpalayarak seyreder, köpük izi
   bırakır; jetler iz bırakarak uçar; konvoy toz kaldırarak ilerler.
   Gemi direklerinde ve araç antenlerinde oyuncunun ülkesinin bayrağı dalgalanır.
   ===================================================================== */
const CK55=n=>`img/g/${n}.webp`;
function t2dRun55(kind,host,flagSvg,onCap,onDone){
 const cv=document.createElement('canvas');host.appendChild(cv);const g=cv.getContext('2d');
 let W=1,H=1,DPR=Math.min(devicePixelRatio||1,2);
 const rs=()=>{W=host.clientWidth||innerWidth;H=host.clientHeight||innerHeight;cv.width=W*DPR;cv.height=H*DPR;cv.style.width=W+'px';cv.style.height=H+'px';g.setTransform(DPR,0,0,DPR,0,0)};rs();addEventListener('resize',rs);
 const rnd=(a,b)=>a+Math.random()*(b-a),lerp=(a,b,k)=>a+(b-a)*k,cl=(v,a,b)=>Math.max(a,Math.min(b,v));
 /* görseller */
 const names={deniz:['bg_deniz','ck_lhd','ck_frigate','ck_corvette','ck_sub'],hava:['bg_hava','ck_jet','ck_jet2'],kara:['bg_kara','ck_tank','ck_apc','ck_truck','ck_heli'],jan:['bg_kara','ck_apc','ck_truck','ck_heli'],ozel:['bg_gece','ck_heli']}[kind]||['bg_kara','ck_tank','ck_apc','ck_truck','ck_heli'];
 const IM={};const loads=names.map(n=>new Promise(r=>{const i=new Image();i.onload=()=>{IM[n]=i;r()};i.onerror=()=>r();i.src=CK55(n)}));
 const fl=new Image();let flOK=false;fl.onload=()=>flOK=true;fl.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 20" width="120" height="80" preserveAspectRatio="none">${flagSvg||'<rect width="30" height="20" fill="#e30a17"/>'}</svg>`);
 /* sahne geometrisi: arka planın ufuk çizgisi (görsel oranı) */
 const HZ={bg_deniz:.43,bg_hava:.36,bg_kara:.62,bg_gece:.5}[names[0]]||.5;
 let bgR={x:0,y:0,w:1,h:1};
 function drawBg(t,zoom=1.08,px=0){const b=IM[names[0]];if(!b)return;const k=Math.max(W/b.width,H/b.height)*zoom;const w=b.width*k,h=b.height*k;const x=(W-w)/2+px,y=(H-h)/2;bgR={x,y,w,h};g.drawImage(b,x,y,w,h)}
 const hzY=()=>bgR.y+bgR.h*HZ;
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
 function air(n,x,y,sc,t,rot,trail){const im=IM[n];if(!im)return;const w=U()*1.6*sc*(n==='ck_heli'?.62:.7);const h=w*im.height/im.width;
  g.save();g.translate(x,y+Math.sin(t*1.7+x*.01)*h*.06);g.rotate(rot||0);g.drawImage(im,-w/2,-h/2,w,h);
  if(n==='ck_jet'||n==='ck_jet2'){const ax=w*.46,ay=n==='ck_jet'?h*.03:h*.05;const gr=g.createRadialGradient(ax,ay,0,ax,ay,w*.08);gr.addColorStop(0,'rgba(255,220,150,.95)');gr.addColorStop(.4,'rgba(255,140,60,.5)');gr.addColorStop(1,'rgba(255,120,40,0)');g.fillStyle=gr;g.beginPath();g.arc(ax,ay,w*.08,0,7);g.fill();
   if(flOK){g.globalAlpha=.9;g.drawImage(fl,w*(n==='ck_jet'?.36:.2),-h*(n==='ck_jet'?.36:.28),w*.06,w*.04);g.globalAlpha=1}}
  if(n==='ck_heli'&&flOK){g.drawImage(fl,w*.12,-h*.08,w*.06,w*.04)}g.restore();
  if(trail&&Math.random()<.9)part({x:x+w*.5,y:y,vx:0,vy:0,l:1.4,s:w*.012,s1:w*.03,c:'245,245,245',o:.5})}
 /* çekimler */
 const mv=(t,d,a,b)=>lerp(a,b,t/d);
 const SH={
  deniz:[{cap:'Görev grubu limandan çıktı',d:3.6,z:[1.08,1.13],draw(t){const u=U(),D=3.6;
    ship('ck_corvette',W*mv(t,D,.35,-.05),H*.5,u*.38,t,-30);ship('ck_frigate',W*mv(t,D,1.15,.78),H*.55,u*.6,t,-40);ship('ck_sub',W*mv(t,D,.15,-.12),H*.585,u*.42,t,-40);ship('ck_lhd',W*mv(t,D,1.0,.45),H*.68,u*1.15,t,-60)}},
   {cap:'Harekât bölgesine seyir',d:3.6,z:[1.12,1.16],shake:.6,draw(t){const u=U(),D=3.6;ship('ck_corvette',W*mv(t,D,.6,.3),H*.5,u*.3,t,-20);ship('ck_frigate',W*mv(t,D,1.25,-.25),H*.76,u*1.9,t,-140)}},
   {cap:'Hedef kıyı ufukta',d:3.6,z:[1.16,1.24],draw(t){const u=U(),D=3.6;[['ck_frigate',.1,.47,.26],['ck_lhd',.45,.5,.42],['ck_frigate',.8,.48,.28],['ck_corvette',1.05,.465,.2],['ck_frigate',.25,.53,.34]].forEach(([n,x0,y,w])=>ship(n,W*(x0-t/D*.15),H*y,u*w,t,-15))}}],
  hava:[{cap:'Filo kalkış yaptı',d:3.6,z:[1.08,1.12],draw(t){const D=3.6;[[0,.0,.36],[1,.18,.43],[2,.36,.5],[3,.54,.57]].forEach(([i,x0,y0])=>air('ck_jet',W*mv(t,D,1.1+x0,.15+x0),H*y0,.42,t,-.02,1))}},
   {cap:'Harekât bölgesine uçuş',d:3.6,z:[1.12,1.18],shake:.4,draw(t){const D=3.6;air('ck_jet',W*mv(t,D,.6,.3),H*.3,.2,t,0,1);air('ck_jet2',W*mv(t,D,1.4,-.3),H*.48-t*H*.02,1.05,t,-.05+t*.015,1)}},
   {cap:'Hedef bölgesine giriliyor',d:3.6,z:[1.18,1.26],draw(t){const D=3.6;[[.3,.42,.2],[.5,.46,.17],[.7,.5,.15],[.9,.44,.13]].forEach(([x0,y0,s])=>air('ck_jet',W*mv(t,D,x0+.5,x0-.1),H*y0,s,t,-.01,1))}}],
  kara:[{cap:'Zırhlı birlik yola çıktı',d:3.6,z:[1.08,1.12],draw(t){const u=U(),D=3.6,gy=H*.76,list=['ck_tank','ck_apc','ck_truck','ck_apc','ck_tank'];const span=W+list.length*u*.95;list.forEach((n,i)=>veh(n,W*1.05+i*u*.95-span*t/D*.85,gy,u*.82,t,1));air('ck_heli',W*mv(t,D,1.1,.2),H*.27,.3,t,.03)}},
   {cap:'Harekât bölgesine intikal',d:3.6,z:[1.12,1.16],shake:.8,draw(t){const u=U(),D=3.6;veh('ck_apc',W*mv(t,D,.7,.35),H*.66,u*.35,t,1);veh('ck_tank',W*mv(t,D,1.4,-.5),H*.82,u*1.8,t,1)}},
   {cap:'Hedef bölgesi ufukta',d:3.6,z:[1.16,1.22],draw(t){const u=U(),D=3.6,gy=H*.66;['ck_apc','ck_tank','ck_truck','ck_apc'].forEach((n,i)=>veh(n,W*(.2+i*.28-t/D*.12),gy,u*.32,t,1));air('ck_heli',W*mv(t,D,1.2,.4),H*.32,.62,t,.04);air('ck_heli',W*mv(t,D,1.5,.75),H*.22,.42,t,.04)}}],
  jan:[{cap:'Zırhlı araçlar yola çıktı',d:3.6,z:[1.08,1.12],draw(t){const u=U(),D=3.6,gy=H*.76,list=['ck_apc','ck_truck','ck_apc','ck_truck'];const span=W+list.length*u*.95;list.forEach((n,i)=>veh(n,W*1.05+i*u*.95-span*t/D*.85,gy,u*.8,t,1))}},
   {cap:'Dağ yolunda intikal',d:3.6,z:[1.12,1.16],shake:.6,draw(t){const u=U(),D=3.6;veh('ck_apc',W*mv(t,D,1.4,-.5),H*.82,u*1.7,t,1)}},
   {cap:'Harekât bölgesine yaklaşılıyor',d:3.6,z:[1.16,1.22],draw(t){const u=U(),D=3.6,gy=H*.66;['ck_apc','ck_truck','ck_apc'].forEach((n,i)=>veh(n,W*(.25+i*.3-t/D*.12),gy,u*.32,t,1));air('ck_heli',W*mv(t,D,1.2,.45),H*.3,.55,t,.04)}}],
  ozel:[{cap:'Tim helikopterlere bindi',d:3.6,z:[1.08,1.12],draw(t){const D=3.6;air('ck_heli',W*mv(t,D,1.2,.45),H*.44,.6,t,.05);air('ck_heli',W*mv(t,D,1.6,.85),H*.34,.42,t,.05)}},
   {cap:'Gece alçak uçuş · dağların arasından',d:3.6,z:[1.12,1.18],shake:.5,draw(t){const D=3.6;air('ck_heli',W*mv(t,D,1.4,-.4),H*.52,1.2,t,.07)}},
   {cap:'İniş noktasına yaklaşılıyor',d:3.6,z:[1.18,1.26],draw(t){const D=3.6;[[.5,.5,.24],[.7,.46,.2],[.9,.42,.16]].forEach(([x0,y0,s])=>air('ck_heli',W*mv(t,D,x0+.35,x0-.05),H*y0,s,t,.04))}}]};
 const shots=SH[kind]||SH.kara;const total=shots.reduce((a,s)=>a+s.d,0);
 let T=0,alive=true,last=0,ci=-1,shake=0;
 function frame(now){if(!alive)return;if(!last)last=now;const dt=Math.min((now-last)/1000,.05);last=now;T+=dt;
  let acc=0,si=0;for(;si<shots.length;si++){if(T<acc+shots[si].d)break;acc+=shots[si].d}if(si>=shots.length){alive=false;onDone&&onDone();return}
  const S_=shots[si],t=T-acc,k=t/S_.d;if(si!==ci){ci=si;P.length=0;onCap&&onCap(S_.cap,si,shots.length)}
  g.save();const sh=S_.shake?S_.shake*(.6+.4*Math.sin(T*23)):0;if(sh)g.translate(rnd(-1,1)*sh,rnd(-1,1)*sh);
  g.fillStyle='#000';g.fillRect(-10,-10,W+20,H+20);drawBg(t,lerp(S_.z[0],S_.z[1],k),-k*W*.02);
  S_.draw(t);stepP(dt);
  if(kind==='ozel'){g.globalCompositeOperation='multiply';g.fillStyle='rgba(70,95,150,1)';g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over'}
  const fi=Math.min(1,t/.45),fo=Math.min(1,(S_.d-t)/.45);const a=1-Math.min(fi,fo);if(a>0){g.fillStyle=`rgba(0,0,0,${a})`;g.fillRect(0,0,W,H)}
  g.restore();requestAnimationFrame(frame)}
 Promise.all(loads).then(()=>{if(alive)requestAnimationFrame(frame)});
 return {stop(){alive=false;removeEventListener('resize',rs)},dur:total}}

/* ---------- oyun bağlantısı ---------- */
async function transit55(){const o=S.op;if(!o)return;const key=S.day+'|'+o.id;if(o._tr53===key)return;
 const def=OPS.find(x=>x.id===o.id);let g=o.g;if(!g){try{g=grp51(def)}catch(e){g='kara'}}
 let k=brK53();if(g==='deniz')k='deniz';else if(g==='hava')k='hava';
 if(g==='masa')return transit53();
 o._tr53=key;try{save()}catch(e){}
 const el=document.createElement('div');el.className='tr53 t2d55';el.innerHTML=`<div class="t2host"></div><div class="grain55"></div>${flag53()}<div class="tr53c"><small>Harekât ${esc(o.code||'')} · ${esc((o.city&&o.city[0])||'')}</small><b id="tr53b"></b><div class="tr53p"><i></i><i></i><i></i></div><em>Geçmek için dokun</em></div>`;
 document.body.appendChild(el);let run=null,gone=false;
 const end=()=>{if(gone)return;gone=true;el.classList.add('out');setTimeout(()=>{try{run&&run.stop()}catch(e){}el.remove()},500)};
 el.addEventListener('click',end);
 run=t2dRun55(k,el.querySelector('.t2host'),typeof flagInner==='function'?flagInner(S.nation):'',(txt,i)=>{const b=el.querySelector('#tr53b');if(b)b.textContent=txt;el.querySelectorAll('.tr53p i').forEach((d,j)=>d.classList.toggle('on',j<=i))},end)}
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
