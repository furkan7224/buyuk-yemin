/* =====================================================================
   v58 · Savaşa gir: birinci şahıs siper savaşı (Cover Fire tarzı)
   Arka plan Gemini panoramaları, düşman asker/araç Gemini kesmeleri,
   birinci şahıs silah görselleri. Kaydırarak nişan al, ATEŞ'e basılı tut
   (siperden çıkar), bırak (sipere gir). 3 aşama, İLERLE ile sonraki siper.
   Sonuç mevcut harekât akışına bağlanır.
   ===================================================================== */
const FPS58={
 W:{rifle:{n:'Tüfek',img:'fp_rifle',rate:.11,dmg:34,mag:30,res:150,rel:1.6,spr:.006,kick:.012,veh:.05},
    mg:{n:'Makineli',img:'fp_mg',rate:.075,dmg:30,mag:80,res:240,rel:3,spr:.012,kick:.009,veh:.1},
    rpg:{n:'Roketatar',img:'fp_rpg',rate:1.1,dmg:260,mag:1,res:4,rel:2.2,spr:.002,kick:.05,veh:1,aoe:.07},
    mini:{n:'Minigun',img:'fp_minigun',rate:.05,dmg:28,mag:999,res:0,rel:0,spr:.014,kick:.006,veh:.22,heat:1},
    rkt:{n:'Roket',img:'fp_minigun',rate:.9,dmg:240,mag:1,res:6,rel:1.4,spr:.004,kick:.03,veh:1,aoe:.08}},
 E:{rifle:{img:'fe_rifle',hp:100,h:.30,dmg:5,aim:[1.5,2.5],kind:'inf'},
    kneel:{img:'fe_kneel',hp:100,h:.22,dmg:5,aim:[1.3,2.3],kind:'inf'},
    rpg:{img:'fe_rpg',hp:100,h:.30,dmg:15,aim:[2.6,3.6],kind:'inf'},
    truck:{img:'fe_truck',hp:320,h:.26,dmg:4,aim:[1.6,2.4],kind:'veh',burst:4},
    tank:{img:'fe_tank',hp:720,h:.27,dmg:20,aim:[3.4,4.4],kind:'veh',boss:1},
    boat:{img:'fe_truck',hp:340,h:.26,dmg:4,aim:[1.6,2.4],kind:'veh',burst:4},
    heli:{img:'fe_heli',hp:520,h:.24,dmg:12,aim:[2.6,3.4],kind:'veh',boss:1,fly:1}},
 // stage plans: [pano, foreground, waves, boss]
 ST:{kara:[['fps_kara1','fg_sandbag',['rifle','rifle','kneel','rifle','kneel'],null],
           ['fps_kara2','fg_concrete',['rifle','rpg','kneel','rifle','truck','rifle'],null],
           ['fps_kara3','fg_sandbag',['rifle','kneel','rpg','rifle','rpg'],'tank']],
     deniz:[['fps_deniz1','fg_sandbag',['kneel','rifle','kneel','rifle','rpg'],null],
            ['fps_deniz2','fg_concrete',['rifle','rifle','rpg','kneel','truck','rifle'],null],
            ['fps_deniz3','fg_concrete',['rifle','rpg','kneel','rifle','rifle'],'heli']],
     hava:[['fps_hava1','heli',['rifle','truck','rifle','kneel','rifle'],null],
           ['fps_hava2','heli',['rifle','rpg','truck','rifle','tank','kneel'],null],
           ['fps_hava3','heli',['rifle','rpg','rifle','truck'],'heli']]},
 STAGEN:['Giriş hattı','Ara hedef','Ana hedef'],
 // operation → 3D battlefield
 OPA:{devriye:'orman',pusu:'orman',kesif:'dag',karakol:'karakol',kontrol:'kontrol',konvoy:'konvoy',koy:'sehir',tepe:'dag',hat:'cephe',kusatma:'cephe',
  onleme:'gemi',denizalti:'gemi',cikarma:'sahil',kurtarma:'gemi',onleme_hava:'hava_us',yhd:'hava_cephe',radar:'radar',kacak:'dag',hvt:'hvt',kopru:'kopru',
  csar:'dag',tunel:'tunel',avci:'sehir',elcilik:'yerleske',liman:'liman',havaalani:'havaalani',kesif_ucus:'hava_us',us_savunma:'hava_us',sead:'hava_us',
  hava_kopru:'hava_us',tanker:'hava_us',mayin:'gemi',abluka:'gemi',batan_tekne:'gemi'},
 // stage-2 vehicle and final boss per battlefield
 ARV:{sehir:['truck','tank'],kontrol:['truck','truck'],yerleske:['truck','truck'],hvt:['truck','truck'],orman:['truck','truck'],karakol:['truck','truck'],kopru:['truck','truck'],
  radar:['truck','heli'],dag:['truck','heli'],konvoy:['truck','tank'],tunel:[null,null],sahil:['truck','heli'],liman:['truck','heli'],gemi:['boat','heli'],
  hava_us:['truck','heli'],hava_cephe:['truck','tank'],havaalani:['truck','heli'],cephe:['truck','tank']},
 ARN:{sehir:'Şehir',kontrol:'Kontrol noktası',yerleske:'Elçilik yerleşkesi',hvt:'Gece baskını',orman:'Gece ormanı',karakol:'Karakol',kopru:'Köprü',radar:'Radar tesisi',
  dag:'Dağ geçidi',konvoy:'Konvoy yolu',tunel:'Tünel',sahil:'Çıkarma sahili',liman:'Liman',gemi:'Gemi güvertesi',hava_us:'Hava üssü',hava_cephe:'Cephe üstü',havaalani:'Havaalanı',cephe:'Siper hattı'},
 // panorama ground geometry: horizon, feet band, size factor, horizontal band
 PM:{fps_kara1:[.52,.64,.86,1.25,.03,.97],fps_kara2:[.5,.64,.86,1.25,.03,.97],fps_kara3:[.62,.74,.9,1.25,.05,.95],
     fps_deniz1:[.34,.4,.56,1.55,.02,.6],fps_deniz2:[.48,.62,.86,1.25,.03,.97],fps_deniz3:[.55,.66,.86,1.25,.15,.85],
     fps_hava1:[.3,.45,.84,.4,.2,.85],fps_hava2:[.3,.45,.84,.4,.2,.85],fps_hava3:[.3,.45,.84,.4,.2,.85]},
 HM:{rifle:1,kneel:.62,rpg:1,truck:1.2,tank:1.3,heli:1}
};
let F58=null;
function fpsKind58(){const k=(typeof B==='function'&&B().k)||'kara';return k==='hava'?'hava':(k==='deniz'||k==='sahil')?'deniz':'kara'}
function fpsAvail58(){return typeof tacAvail57==='function'?tacAvail57()&&!F58:false}
/* ---- tiny synthesized sound effects ---- */
const SND58=(function(){let ctx=null,nb=null,on=true;try{if(localStorage.getItem('by_music')==='0')on=false}catch(e){}
 function init(){if(ctx||!on)return;try{ctx=new (window.AudioContext||window.webkitAudioContext)();nb=ctx.createBuffer(1,ctx.sampleRate*.6,ctx.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}catch(e){on=false}}
 function nz(dur,fq,vol,type){if(!ctx)return;const t=ctx.currentTime,s=ctx.createBufferSource();s.buffer=nb;const f=ctx.createBiquadFilter();f.type=type||'lowpass';f.frequency.value=fq;const g=ctx.createGain();g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(f);f.connect(g);g.connect(ctx.destination);s.start(t);s.stop(t+dur+.02)}
 return {init,shot(w){if(w==='rpg'||w==='rkt'){nz(.5,900,.5);nz(1.1,200,.5)}else nz(w==='mini'?.07:.14,w==='mg'?1600:2200,w==='mini'?.18:.28)},boom(){nz(1.4,160,.7);nz(.5,700,.35)},hit(){nz(.06,3500,.12,'highpass')},rel(){nz(.05,4000,.1,'highpass');setTimeout(()=>nz(.05,3000,.12,'highpass'),260)},hurt(){nz(.2,400,.25)}}})();

function fpsStart58(cfg){
 if(cfg){if(F58)return}else if(!fpsAvail58())return;const kind=cfg&&cfg.kind||fpsKind58();let tier=0;try{tier=cfg?(cfg.tier||1):(typeof tacTier57==='function'?tacTier57():0)}catch(e){}
 const o=S&&S.op;const arena=cfg&&cfg.arena||fpsArena58(kind);const air=/^hava_/.test(arena);
 const wl=cfg&&cfg.wl||(air?['mini','rkt']:(tier>=2?['rifle','mg','rpg']:['rifle','rpg']));
 const ammo={};wl.forEach(k=>{const w=FPS58.W[k];ammo[k]={m:w.mag,r:w.res+(k==='rpg'||k==='rkt'?tier:0)}});
 const imgs={};const need=new Set();FPS58.ST[kind].forEach(s=>{need.add(s[0]);if(s[1]!=='heli')need.add(s[1]);s[2].forEach(e=>need.add(FPS58.E[e].img));if(s[3])need.add(FPS58.E[s[3]].img)});wl.forEach(k=>need.add(FPS58.W[k].img));
 need.forEach(n=>{const im=new Image();im.decoding='async';const kis=typeof window.kisOn69==='function'&&window.kisOn69()&&n==='fp_rifle';im.src='img/g/'+n+(kis?'_kis':'')+'.webp';imgs[n]=im});
 F58={kind,arena,tier,air,wl,w:wl[0],ammo,imgs,stage:0,en:[],queue:[],fx:[],t:0,st:0,hp:100,cam:.35,camT:.35,aimY:.12,ads:0,expose:0,firing:0,cd:0,relT:0,heat:0,hurt:0,shots:0,hits:0,heads:0,kills:0,total:0,lastHit:-9,phase:'fight',trans:0,shake:0,bob:0,drift:0,done:0,maxCon:2+Math.floor(tier/2),tk:0,allyLost:0,story:cfg||null,nst:cfg&&cfg.q?cfg.q.length:3,auto:(()=>{try{return localStorage.getItem('by_fps_auto')!=='0'}catch(e){return true}})()};
 SND58.init();try{const fs=fpsFlagSvg58();if(fs){const im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(fs);F58.flagImg=im;F58.flagSvg=fs}}catch(e){}
 const go2d=()=>{fpsUI58();fpsStage58(0);requestAnimationFrame(fpsLoop58)};
 if(fpsGL58()){F58.mode3=1;F58.loading=1;fpsUI58();fpsLoad3D58(()=>{const g=F58;if(!g)return;try{g.m3=window.FPS3D.create({canvas:document.getElementById('fc58'),base:'img/g/',model:'models/soldier.json',flagSvg:g.flagSvg,allies:g.air?0:Math.min(6,(g.story&&g.story.allies!=null?g.story.allies:4)+(typeof eliteN63==='function'?eliteN63():0)),allyBoost:(typeof eliteB63==='function'?eliteB63():null),onAllyHit:(e,dm,head)=>fpsTeamDmg58(e,dm,head),onAllyDown:()=>{const g2=F58;if(!g2)return;g2.allyLost++;g2.toast={s:'Tim arkadaşın vuruldu!',t:1.8};fpsHud58(1)},kind:g.kind,tier:g.tier,arena:g.arena,low:!!window.LOWFX,
   onReady:()=>{if(!F58)return;F58.loading=0;const ld=document.getElementById('fld58');if(ld)ld.remove();fpsStage58(0)},onError:()=>{fpsFallback58()},onHurt:(dm,a)=>{SND58.hurt();if(F58){(F58.dirHits=F58.dirHits||[]).push({a:a||0,t:1.2})}},onBoom:()=>SND58.boom()});if(!g.m3)return fpsFallback58();g.fit()}catch(e){fpsFallback58()}},()=>fpsFallback58());requestAnimationFrame(fpsLoop58)}
 else go2d()}
function fpsArena58(kind){let a=null;try{a=FPS58.OPA[S.op&&S.op.id]}catch(e){}
 const k=(typeof B==='function'&&B().k)||'kara';
 if(S&&S.op&&S.op.id==='cephe')a=k==='hava'?'hava_cephe':(k==='deniz'||k==='sahil')?'sahil':'cephe';
 if(S&&S.op&&S.op.id==='kacak'&&k==='sahil')a='liman';
 if(S&&S.op&&S.op.id==='havaalani'&&k==='hava')a='hava_us';
 return a||(kind==='hava'?'hava_us':kind==='deniz'?'sahil':'sehir')}
function fpsFlagSvg58(){let f='';try{f=flagInner(S&&S.nation||'TR')}catch(e){try{f=flagInner('TR')}catch(_){}}return f?`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 20" preserveAspectRatio="none">${f}</svg>`:''}
function fpsGL58(){try{if(window.__gl58!=null)return window.__gl58;const c=document.createElement('canvas');const x=window.WebGLRenderingContext&&(c.getContext('webgl2')||c.getContext('webgl'));try{const l=x&&x.getExtension('WEBGL_lose_context');if(l)l.loseContext()}catch(e){}c.width=c.height=0;return window.__gl58=!!x}catch(e){return false}}
function fpsLoad3D58(ok,bad){if(window.FPS3D)return ok();const sc=document.createElement('script');sc.src='fps3d.js';sc.onload=()=>window.FPS3D?ok():bad();sc.onerror=bad;document.head.appendChild(sc)}
function fpsFallback58(){const g=F58;if(!g)return;const el=document.getElementById('fps58');if(el)el.remove();g.mode3=0;g.m3=null;g.loading=0;fpsUI58();fpsStage58(0)}
function fpsStage58(i){const g=F58;const s=FPS58.ST[g.kind][i];g.stage=i;g.en=[];g.queue=s[2].slice();
 if(g.mode3&&g.story&&g.story.q){g.queue=g.story.q[i].slice();g.total+=g.queue.length;g.spawnT=1.2;g.phase='fight';if(g.m3){g.m3.setStage(i);g.cam=g.camT=.5;g.aimY=0}fpsHud58(1);return}
 if(g.mode3){const v=FPS58.ARV[g.arena]||['truck','tank'];g.queue=[['rifle','rifle','kneel','rifle','kneel'],['rifle','rpg','kneel','rifle',v[0]||'rpg','rifle'],['rifle','kneel','rpg','rifle','rpg']][i].slice();if(i===2&&v[1])g.queue.push(v[1]);if(i===2&&!v[1])g.queue.push('rpg','rpg');
  const extra=Math.min(3,g.tier);for(let k=0;k<extra;k++)g.queue.push(['rifle','kneel','rpg'][k%3]);g.total+=g.queue.length;g.spawnT=1.2;g.phase='fight';if(g.m3){g.m3.setStage(i);g.cam=g.camT=.5;g.aimY=0}fpsHud58(1);return}const extra=Math.min(3,g.tier);for(let k=0;k<extra;k++)g.queue.push(['rifle','kneel','rpg'][k%3]);
 if(s[3])g.queue.push(s[3]);g.total+=g.queue.length;g.spawnT=1.2;g.phase='fight';if(g.m3){g.m3.setStage(i);g.cam=g.camT=.5;g.aimY=0}else g.cam=g.camT=.35;fpsHud58(1)}
function fpsUI58(){const g=F58;const el=document.createElement('div');el.className='fps58';el.id='fps58';
 el.innerHTML=`<div class="fpsr58" id="fpsr58"><canvas id="fc58"></canvas>${g.mode3?'<canvas id="fo58" class="fo58"></canvas><div class="fld58" id="fld58"><div class="fldi58"><b>Cephe hazırlanıyor…</b><i></i></div></div>':''}
 <div class="ft58">${typeof tacFlag57==='function'?tacFlag57():''}<div class="finfo58"><div class="flab58">SAVAŞ · <span id="fstg58"></span></div><div class="fobj58" id="fobj58"></div></div><div class="fhp58"><i id="fhpb58"></i><span id="fhpt58">100</span></div><button id="fquit58" class="fquit58">Geri çekil</button></div>
 <div class="fhint58" id="fhint58">Ekranı kaydırarak nişan al, düşmana dokununca nişan ona döner. Nişangâh düşmanın üstündeyken OTO ATEŞ kendiliğinden ateş eder. Timin yanında savaşıyor.</div>
 <div class="fcross58" id="fcross58"><i></i><b></b><s></s></div>
 <div class="fwl58" id="fwl58"></div>
 <button id="fadv58" class="fadv58"><b id="fadvt58">İLERLE</b></button>
 <button id="fads58" class="fsm58 fads58"><b>NİŞAN</b></button><button id="fauto58" class="fsm58 fauto58"><b>OTO</b><i>ATEŞ</i></button><button id="frel58" class="fsm58 frel58"><b>ŞARJÖR</b><i id="fam58"></i></button>
 <button id="ffire58" class="ffire58"><b>ATEŞ</b></button>
 <div class="fend58" id="fend58" hidden></div></div>`;
 document.body.appendChild(el);const stg=el.querySelector('#fpsr58');const cv=el.querySelector('#fc58');
 const fit=()=>{const iw=window.innerWidth,ih=window.innerHeight;const rot=ih>iw;g.rot=rot;el.classList.toggle('rot',rot);const sw=rot?ih:iw,sh=rot?iw:ih;stg.style.width=sw+'px';stg.style.height=sh+'px';const dp=Math.min(window.LOWFX?1:2,window.devicePixelRatio||1);g.dp=dp;g.sw=sw;g.sh=sh;if(g.mode3){const ov=document.getElementById('fo58');ov.width=Math.round(sw*dp);ov.height=Math.round(sh*dp);g.ov=ov;if(g.m3)g.m3.resize(sw,sh)}else{cv.width=Math.round(sw*dp);cv.height=Math.round(sh*dp)}};
 g.cv=cv;fit();g.cx=g.mode3?g.ov.getContext('2d'):cv.getContext('2d');g.fit=fit;window.addEventListener('resize',fit);
 try{if(screen.orientation&&screen.orientation.lock)screen.orientation.lock('landscape').then(()=>setTimeout(fit,300)).catch(()=>{})}catch(e){}
 const loc=e=>g.rot?{x:e.clientY,y:window.innerWidth-e.clientX}:{x:e.clientX,y:e.clientY};
 const aimMove=(d,p)=>{const lx=d.lx==null?d.x:d.lx,ly=d.ly==null?d.y:d.ly,mx=p.x-lx,my=p.y-ly;d.lx=p.x;d.ly=p.y;if(!mx&&!my)return;if(Math.abs(mx)>g.sw*.25||Math.abs(my)>g.sh*.25)return;g.aimT=performance.now();if(g.mode3){const z=g.ads?1.9:1;g.camT=Math.max(0,Math.min(1,g.camT+mx/g.sw*.85/z));g.aimY=Math.max(-.35,Math.min(.35,(g.aimY||0)+my/g.sh*.75/z));return}const V=fpsView58();const range=Math.max(1,V.pw0-V.W);g.camT=Math.max(0,Math.min(1,g.camT+mx*g.dp/range/V.z*1.1));g.aimY=Math.max(-.3,Math.min(.33,(g.aimY||0)+my/g.sh*1.0))};
 const tcv=g.mode3?g.ov:cv;let drag=null;tcv.addEventListener('pointerdown',e=>{if(drag&&drag.id!==e.pointerId)return;const p=loc(e);drag={id:e.pointerId,x:p.x,y:p.y,c:g.camT,ay:g.aimY||0,t0:performance.now(),mv:0};g.dragging=1;g.snap=null;try{tcv.setPointerCapture(e.pointerId)}catch(_){}fpsHint58();SND58.init()});
 tcv.addEventListener('pointermove',e=>{if(drag&&drag.id===e.pointerId){const p=loc(e);drag.mv=Math.max(drag.mv,Math.hypot(p.x-drag.x,p.y-drag.y));aimMove(drag,p)}});
 const dEnd=e=>{if(drag&&drag.id!==e.pointerId)return;if(drag&&g.m3&&drag.mv<10&&performance.now()-drag.t0<320){const p=loc(e);const tx=p.x/g.sw,ty=p.y/g.sh;let best=null,bd=.13;for(const en of g.en){if(en.hp<=0)continue;const q=g.m3.project(en);if(!q||!q.front)continue;const d=Math.hypot(q.x-tx,(q.y+.04-ty)*g.sh/g.sw);if(d<bd){bd=d;best=en}}if(best)g.snap={e:best,t:.8}}drag=null;g.dragging=0};
 tcv.addEventListener('pointerup',dEnd);tcv.addEventListener('pointercancel',e=>{if(drag&&drag.id!==e.pointerId)return;drag=null;g.dragging=0});
 const fire=el.querySelector('#ffire58');let fd=null;
 const on=e=>{e.preventDefault();if(fd&&fd.id!==e.pointerId)return;g.firing=1;g.snap=null;const p=loc(e);fd={id:e.pointerId,x:p.x,y:p.y,c:g.camT,ay:g.aimY||0};try{fire.setPointerCapture(e.pointerId)}catch(_){}fpsHint58();SND58.init()},off=e=>{e&&e.preventDefault();if(e&&fd&&fd.id!==e.pointerId)return;g.firing=0;fd=null};
 fire.addEventListener('pointerdown',on);fire.addEventListener('pointerup',off);fire.addEventListener('pointercancel',off);fire.addEventListener('pointermove',e=>{if(g.firing&&fd&&fd.id===e.pointerId)aimMove(fd,loc(e))});
 el.querySelector('#fads58').addEventListener('click',()=>{g.ads=!g.ads;fpsHud58(1)});
 el.querySelector('#fauto58').addEventListener('click',()=>{g.auto=!g.auto;try{localStorage.setItem('by_fps_auto',g.auto?'1':'0')}catch(e){}fpsHud58(1)});
 el.querySelector('#frel58').addEventListener('click',()=>fpsReload58());
 el.querySelector('#fadv58').addEventListener('click',()=>{if(g.phase!=='clear'){const t=document.getElementById('fadvt58');if(t){g.advMsg=g.t+1.6;t.innerHTML='<span>Önce bu hattı temizle</span>'}return}fpsAdvance58()});
 el.querySelector('#fquit58').addEventListener('click',()=>{if(g.qArm){fpsEnd58('ret');return}g.qArm=1;el.querySelector('#fquit58').textContent='Emin misin?';setTimeout(()=>{if(F58){F58.qArm=0;const b=document.getElementById('fquit58');if(b)b.textContent='Geri çekil'}},2500)});
 el.querySelector('#fwl58').addEventListener('click',e=>{const b=e.target.closest('[data-w]');if(!b)return;if(g.w!==b.dataset.w){g.w=b.dataset.w;g.relT=0;g.cd=.35;g.swap=.35}fpsHud58(1)});
 setTimeout(()=>{const h=document.getElementById('fhint58');if(h)h.classList.add('off')},6000);
 fpsHud58(1)}
function fpsHint58(){const h=document.getElementById('fhint58');if(h&&!h.classList.contains('off')){setTimeout(()=>h.classList.add('off'),1500)}}
function fpsPano58(){const g=F58;return g.imgs[FPS58.ST[g.kind][g.stage][0]]}
/* panorama geometry (landscape stage): pano drawn a bit taller than the screen so it can pan */
function fpsView58(){const g=F58;const H=g.cv.height,W=g.cv.width;const im=fpsPano58();const ar=im&&im.naturalWidth?im.naturalWidth/im.naturalHeight:2.36;
 let ph0=H*1.3,pw0=ph0*ar;if(pw0<W*1.3){pw0=W*1.3;ph0=pw0/ar}const top0=-(ph0-H)*.5;const camX0=g.cam*(pw0-W);const z=g.ads?1.7:1;const cx=W/2,cyA=H*(.5+(g.aimY||0));
 const yOff=H*.05*(1-g.expose);const bob=g.air?Math.sin(g.t*1.6)*5*g.dp:0;return {W,H,ar,ph0,pw0,top0,camX0,z,cx,cyA,yOff,bob}}
function fpsToScr58(u,v){const V=fpsView58();const X0=u*V.pw0-V.camX0,Y0=V.top0+v*V.ph0;return [V.cx+(X0-V.cx)*V.z,V.cyA+(Y0-V.cyA)*V.z-V.yOff+V.bob,V.z*V.ph0/V.H]}
function fpsCrossUV58(){const V=fpsView58();const u=(V.cx+V.camX0)/V.pw0;const Y0=V.cyA+(V.yOff-V.bob)/V.z;return [u,(Y0-V.top0)/V.ph0,V.cx,V.cyA]}
function fpsViewU58(){const V=fpsView58();return (V.cx+V.camX0)/V.pw0}
function fpsSpawn58(){const g=F58;if(!g.queue.length)return;const t=g.queue.shift();const d=FPS58.E[t];
 if(g.m3){const e={t,d,hp:d.hp*(1+.08*g.tier),mx:d.hp*(1+.08*g.tier),st:'rise',k:0,aim:0,aimT:d.aim[0]+Math.random()*(d.aim[1]-d.aim[0])+1.2,u:.5,vG:.7,h:.2,depth:1};g.en.push(e);g.m3.spawn(e);return}
 // spawn slots spread across the panorama, near the current view half the time
 const pm=FPS58.PM[FPS58.ST[g.kind][g.stage][0]]||[.5,.64,.86,1,.05,.95];const [hz,va,vb,kf,ua,ub]=pm;
 const vu=fpsViewU58();const near=Math.random()<.6;let u=near?Math.max(ua,Math.min(ub,vu+(Math.random()-.5)*.3)):ua+Math.random()*(ub-ua);
 for(let k=0;k<6;k++){if(!g.en.some(e=>e.hp>0&&Math.abs(e.u-u)<.06))break;u=ua+Math.random()*(ub-ua)}
 let vG,h;if(d.fly){vG=.26+Math.random()*.1;h=.15+Math.random()*.05}else{vG=va+Math.random()*(vb-va)*(d.kind==='veh'?.6:1);h=(vG-hz)*.95*kf*FPS58.HM[t]}
 const depth=vG;
 const e={t,d,u,vG,depth,h,hp:d.hp*(1+.08*g.tier),mx:d.hp*(1+.08*g.tier),st:'rise',k:0,aim:0,aimT:d.aim[0]+Math.random()*(d.aim[1]-d.aim[0]),dir:Math.random()<.5?-1:1,ph:Math.random()*6,burst:0,ua,ub};
 if(d.kind==='veh'&&!d.fly){e.u=Math.random()<.5?ua+.01:ub-.01;e.dir=e.u<.5?1:-1}
 if(d.fly){e.u=vu+(Math.random()<.5?-.25:.25);e.dir=e.u<vu?1:-1}
 g.en.push(e)}
function fpsShoot58(){const g=F58;const wk=g.w,w=FPS58.W[wk],am=g.ammo[wk];if(g.relT>0||g.cd>0||(g.swap||0)>0)return;
 if(w.heat){if(g.heat>=1)return;g.heat=Math.min(1,g.heat+.035)}else{if(am.m<=0){fpsReload58();return}am.m--}
 g.cd=w.rate;g.shots++;g.shake=Math.max(g.shake,w.kick*14);g.kick=(g.kick||0)+w.kick;g.flash=.06;SND58.shot(wk);
 if(g.m3){const sp=w.spr*(g.ads?.35:1)*(1+(g.kick||0)*4)*7;let ox=0,oy=0;const lk=g.lock;if(lk&&lk.d<.05&&!w.aoe){ox=lk.dx*2*.75;oy=-lk.dy*2*.75}const r=g.m3.raycast(ox+(Math.random()-.5)*sp,oy+(Math.random()-.5)*sp*1.3);
  if(w.aoe){setTimeout(()=>{if(!F58||!F58.m3)return;F58.m3.blast(r.point,7).forEach(x=>fpsDmg58(x.e,w.dmg*x.f,false));SND58.boom();F58.shake=1},280);g.hits++;fpsHud58(1);return}
  if(g.shots%2===0||wk!=='mini')g.m3.playerTracer(r.point);if(r.e){const dm=w.dmg*(r.veh?w.veh:1)*(r.head?2.6:1)*(.9+Math.random()*.2);fpsDmg58(r.e,dm,r.head);g.hits++;g.lastShotHit=g.t;g.hitKill=r.e.hp<=0;g.m3.hitFlash(r.e);r.veh?g.m3.impact(r.point,1):g.m3.blood(r.point)}else g.m3.impact(r.point,!!r.wall);fpsHud58();return}
 const [u0,v0]=fpsCrossUV58();const sp=w.spr*(g.ads?.4:1)*(1+(g.kick||0)*8);const u=u0+(Math.random()-.5)*sp,v=v0+(Math.random()-.5)*sp*1.6-(g.kick||0)*.4;
 if(w.aoe){g.fx.push({k:'rocket',u0:g.cam,u,v,t:0,T:.35,w:wk});setTimeout(()=>{if(!F58)return;fpsBlast58(u,v,w)},350);fpsHud58(1);return}
 // hit test, nearest (largest depth) first
 const live=g.en.filter(e=>e.hp>0&&e.st!=='down').sort((a,b)=>b.depth-a.depth);let hit=null,head=false;
 for(const e of live){const r=fpsRect58(e);if(!r)continue;const pu=(r.u1-r.u0)*.12,pv=(r.v1-r.v0)*.06;if(u>=r.u0-pu&&u<=r.u1+pu&&v>=r.v0-pv&&v<=r.v1+pv){hit=e;head=e.d.kind==='inf'&&v<r.v0+(r.v1-r.v0)*.2;break}}
 if(hit){const dm=w.dmg*(hit.d.kind==='veh'?w.veh:1)*(head?2.6:1)*(.9+Math.random()*.2);fpsDmg58(hit,dm,head);g.hits++;g.fx.push({k:'spark',u,v,t:.18,T:.18,veh:hit.d.kind==='veh'})}
 else g.fx.push({k:'dust',u,v,t:.35,T:.35});
 fpsHud58()}
function fpsRect58(e){const g=F58;const im=g.imgs[e.d.img];const ar=im&&im.naturalWidth?im.naturalWidth/im.naturalHeight:.5;const h=e.h*(e.st==='rise'?Math.min(1,e.k/.35):1);const pim=fpsPano58();const par=pim&&pim.naturalWidth?pim.naturalWidth/pim.naturalHeight:2.36;const hw=h*ar/par/2;
 const top=e.vG-e.h+(e.d.kind==='inf'&&e.st==='rise'?e.h*(1-Math.min(1,e.k/.35))*.0:0);const shrink=e.d.kind==='inf'?.55:.82;return {u0:e.u-hw*shrink,u1:e.u+hw*shrink,v0:e.vG-h,v1:e.vG}}
function fpsDmg58(e,dm,head){const g=F58;if(e.hp<=0)return;e.hp-=dm;e.hitT=.12;SND58.hit();g.fx.push(g.m3?{k:'n3',e,t:.8,T:.8,v2:Math.round(dm),head}:{k:'num',u:e.u,v:e.vG-e.h,t:.8,T:.8,v2:Math.round(dm),head});
 if(e.hp<=0){e.hp=0;e.st='down';e.k=0;g.kills++;if(head)g.heads++;if(e.d.kind==='veh'){if(!g.m3)fpsBoom58(e.u,e.vG-e.h*.45,e.h*1.2);SND58.boom()}g.fx.push(g.m3?{k:'t3',e,t:1.2,T:1.2,s:head?'KAFADAN!':e.d.boss?'HEDEF İMHA':'ETKİSİZ'}:{k:'txt',u:e.u,v:e.vG-e.h,t:1.2,T:1.2,s:head?'KAFADAN!':e.d.boss?'HEDEF İMHA':'ETKİSİZ'})}}
function fpsBlast58(u,v,w){const g=F58;fpsBoom58(u,v,.16);SND58.boom();g.shake=1;g.en.forEach(e=>{if(e.hp<=0)return;const r=fpsRect58(e);const cu=(r.u0+r.u1)/2,cv=(r.v0+r.v1)/2;const d=Math.hypot((cu-u)*2.2,cv-v);if(d<w.aoe+.06+(r.u1-r.u0)/2)fpsDmg58(e,w.dmg*(d<.05?1:.6),false)});g.hits++}
function fpsBoom58(u,v,s){const g=F58;g.fx.push({k:'boom',u,v,t:.8,T:.8,s});for(let i=0;i<10;i++)g.fx.push({k:'smoke',u:u+(Math.random()-.5)*s*.25,v:v+(Math.random()-.5)*s*.4,du:(Math.random()-.5)*.01,dv:-.02-Math.random()*.03,t:2+Math.random(),T:3,s:s*(.3+Math.random()*.3)})}
function fpsReload58(){const g=F58;const wk=g.w,w=FPS58.W[wk],am=g.ammo[wk];if(w.heat||g.relT>0||am.m>=w.mag||am.r<=0)return;g.relT=w.rel;SND58.rel();fpsHud58(1)}
function fpsAdvance58(){const g=F58;if(g.phase!=='clear')return;if(g.stage>=g.nst-1)return fpsEnd58('win');g.phase='move';g.trans=0;g.firing=0;fpsHud58(1)}
function fpsAssist58(dt){const g=F58;g.lock=null;if(!g.m3||g.phase!=='fight')return;
 const cl=(v,a,b)=>Math.max(a,Math.min(b,v));const ar=(g.sh||1)/(g.sw||1);let best=null,bd=.1;
 for(const e of g.en){if(e.hp<=0||!e._o||(e._o.state==='enter'&&e.d.kind!=='veh'))continue;if(e.st==='duck'&&e.d.kind!=='veh')continue;const p=g.m3.project(e);if(!p||!p.front)continue;const ty=p.y+(e.d.kind==='veh'?.07:.045);const dx=p.x-.5,dy=ty-.5;const d=Math.hypot(dx,dy*ar);const dd=(g.aaE===e)?d*.6:d;if(dd<bd){bd=dd;best={e,dx,dy,d}}}
 g.lock=best;g.aaE=best?best.e:null;
 if(g.snap){const e=g.snap.e;g.snap.t-=dt;const p=e.hp>0&&g.m3.project(e);if(!p||!p.front||g.snap.t<=0){g.snap=null}else{const dx=p.x-.5,dy=p.y+(e.d.kind==='veh'?.07:.045)-.5;const k=Math.min(1,dt*9);g.camT=cl(g.camT+dx*.62*k,0,1);g.aimY=cl(g.aimY+dy*.5*k,-.35,.35);if(Math.abs(dx)<.012&&Math.abs(dy)<.02)g.snap=null}return}
 if(best&&best.d<.075&&(g.dragging||g.firing||g.autoF||g.ads)){const act=g.aimT&&performance.now()-g.aimT<180;const k=Math.min(1,dt*(g.ads?3.2:2.4))*(1-best.d/.075)*(act?.25:1);g.camT=cl(g.camT+best.dx*.62*k,0,1);g.aimY=cl(g.aimY+best.dy*.5*k,-.35,.35)}}
function fpsUpd58(dt){const g=F58;g.t+=dt;if(g.mode3)fpsAssist58(dt);g.cam+=(g.camT-g.cam)*Math.min(1,dt*14);if(g.air){g.drift=(g.drift||0)+dt*.004}
 {const w0=FPS58.W[g.w];const on=g.auto&&!w0.aoe&&g.lock&&g.lock.d<.04&&g.phase==='fight';if(on)g.autoHold=.3;else g.autoHold=Math.max(0,(g.autoHold||0)-dt);g.autoF=g.autoHold>0?1:0}
 g.shake=Math.max(0,g.shake-dt*3);g.kick=Math.max(0,(g.kick||0)-dt*.5);g.flash=Math.max(0,(g.flash||0)-dt);g.hurt=Math.max(0,g.hurt-dt*1.5);g.swap=Math.max(0,(g.swap||0)-dt);
 const want=g.firing||g.autoF||g.ads?1:0;g.expose+=(want-g.expose)*Math.min(1,dt*9);
 if(g.cd>0)g.cd-=dt;if(g.relT>0){g.relT-=dt;if(g.relT<=0){const w=FPS58.W[g.w],am=g.ammo[g.w];const n=Math.min(w.mag-am.m,am.r);am.m+=n;am.r-=n;fpsHud58(1)}}
 if(FPS58.W[g.w].heat){g.heat=Math.max(0,g.heat-dt*(g.firing?.12:.45))}
 if((g.firing||g.autoF)&&g.expose>.6&&g.phase==='fight')fpsShoot58();
 if(g.phase==='move'){g.trans+=dt;if(g.trans>=1.1){fpsStage58(g.stage+1)}return}
 // regen in cover
 if(g.expose<.3&&g.t-g.lastHit>2.2)g.hp=Math.min(100,g.hp+dt*10);
 // spawning
 const alive=g.en.filter(e=>e.hp>0);g.spawnT-=dt;if(g.queue.length&&alive.length<g.maxCon+(g.stage===2?1:0)&&g.spawnT<=0){fpsSpawn58();g.spawnT=1.1+Math.random()*1.4}
 if(g.m3)g.m3.update(g,dt);else for(const e of g.en){e.ph+=dt;e.k+=dt;if(e.hitT)e.hitT=Math.max(0,e.hitT-dt);
  if(e.st==='down')continue;
  if(e.st==='rise'&&e.k>.35){e.st='aim';e.k=0;e.aim=0}
  if(e.d.kind==='veh'&&!e.d.fly){e.u+=e.dir*dt*.012;if(e.u<e.ua||e.u>e.ub)e.dir*=-1}
  if(e.d.fly){const tu=fpsViewU58()+Math.sin(e.ph*.4)*.15;e.u+=(tu-e.u)*dt*.35}
  if(e.st==='aim'){e.aim+=dt;if(e.aim>=e.aimT){// fire at the player
    const n=e.d.burst||1;e.aim=0;e.aimT=e.d.aim[0]+Math.random()*(e.d.aim[1]-e.d.aim[0]);g.fx.push({k:'mflash',u:e.u,v:e.vG-e.h*(e.d.kind==='veh'?.55:.72),t:.12,T:.12});
    if(g.expose>.45){const acc=e.d.kind==='veh'?.85:.62-.04*g.stage+.03*g.tier;let dm=0;for(let i=0;i<n;i++)if(Math.random()<acc)dm+=e.d.dmg*(n>1?.5:1);if(dm>0){g.hp-=dm*(1-.25*(g.ads?0:0));g.hurt=1;g.lastHit=g.t;g.shake=Math.max(g.shake,.6);SND58.hurt()}}
    else if(e.d.dmg>=20){g.fx.push({k:'boomC',t:.4,T:.4})}
    if(e.d.kind==='inf'&&Math.random()<.35){e.st='duck';e.k=0}}}
  if(e.st==='duck'&&e.k>1+Math.random()){e.st='rise';e.k=0}}
 g.en=g.m3?g.en.filter(e=>!(e.hp<=0&&e._o&&e._o.removed)):g.en.filter(e=>!(e.st==='down'&&e.k>2.5));
 for(const f of g.fx){f.t-=dt;if(f.du){f.u+=f.du*dt;f.v+=f.dv*dt}}g.fx=g.fx.filter(f=>f.t>0);
 if(g.hp<=0){g.hp=0;return fpsEnd58('lost')}
 if(!g.queue.length&&!g.en.some(e=>e.hp>0)&&g.phase==='fight'){g.phase='clear';g.firing=0;fpsHud58(1);if(g.stage>=g.nst-1)setTimeout(()=>{if(F58&&!F58.done)fpsEnd58('win')},1200)}}
function fpsDraw58(){const g=F58,c=g.cx,V=fpsView58();const {W,H}=V;c.save();c.clearRect(0,0,W,H);
 if(g.shake)c.translate((Math.random()-.5)*10*g.shake*g.dp,(Math.random()-.5)*10*g.shake*g.dp);
 const im=fpsPano58();if(im&&im.naturalWidth){const [x0,y0]=fpsToScr58(0,0),[x1,y1]=fpsToScr58(1,1);c.drawImage(im,x0,y0,x1-x0,y1-y0)}else{c.fillStyle='#2a2a22';c.fillRect(0,0,W,H)}
 // enemies (far first)
 g.en.slice().sort((a,b)=>a.depth-b.depth).forEach(e=>{const sp=g.imgs[e.d.img];if(!sp||!sp.naturalWidth)return;const [x,yb,z]=fpsToScr58(e.u,e.vG);const h=e.h*H*z;const w=h*sp.naturalWidth/sp.naturalHeight;
  let rise=e.st==='rise'?Math.min(1,e.k/.35):e.st==='duck'?Math.max(0,1-e.k/.25):1;let a=1,rot=0;if(e.st==='down'){a=Math.max(0,1-e.k/2.2);rot=e.d.kind==='inf'?Math.min(1.2,e.k*2.5)*(e.dir):0;if(e.d.kind==='veh'){c.filter='brightness(.35) saturate(.4)'}}
  c.save();c.globalAlpha=a;c.beginPath();c.rect(x-w,0,w*2,yb+(e.d.fly?H:2*g.dp));c.clip();c.translate(x,yb+h*(1-rise)*(e.d.fly?0:1));c.rotate(rot);if(e.hitT)c.filter='brightness(2.2)';
  if(e.d.fly)c.translate(0,Math.sin(e.ph*2)*6*g.dp);c.drawImage(sp,-w/2,-h,w,h);c.restore();c.filter='none';
  if(e.hp>0&&e.st!=='duck'){// aim indicator
   if(e.st==='aim'&&e.aim/e.aimT>.45){const k=(e.aim/e.aimT-.45)/.55;const r=Math.max(10*g.dp,w*.18);c.strokeStyle=`rgba(255,${Math.round(200-160*k)},60,${.5+.5*k})`;c.lineWidth=3*g.dp;c.beginPath();c.arc(x,yb-h*.72,r,-Math.PI/2,-Math.PI/2+k*Math.PI*2);c.stroke()}
   if(e.d.kind==='veh'||e.hp<e.mx){const bw=Math.max(30*g.dp,w*.5);c.fillStyle='rgba(0,0,0,.55)';c.fillRect(x-bw/2,yb-h-10*g.dp,bw,4*g.dp);c.fillStyle='#e0503c';c.fillRect(x-bw/2,yb-h-10*g.dp,bw*e.hp/e.mx,4*g.dp)}}});
 // fx in world
 for(const f of g.fx){if(f.u==null)continue;const [x,y,z]=fpsToScr58(f.u,f.v);const k=f.t/f.T;
  if(f.k==='spark'){c.fillStyle=f.veh?`rgba(255,230,150,${k})`:`rgba(200,40,30,${k*.8})`;c.beginPath();c.arc(x,y,(f.veh?6:5)*g.dp*(1.5-k),0,7);c.fill()}
  if(f.k==='dust'){c.fillStyle=`rgba(190,170,130,${k*.6})`;c.beginPath();c.arc(x,y,7*g.dp*(1.6-k),0,7);c.fill()}
  if(f.k==='mflash'){c.fillStyle=`rgba(255,220,140,${k})`;c.beginPath();c.arc(x,y,7*g.dp*z,0,7);c.fill()}
  if(f.k==='smoke'){c.fillStyle=`rgba(35,33,30,${.5*k})`;c.beginPath();c.arc(x,y,f.s*H*z*(1.6-k),0,7);c.fill()}
  if(f.k==='boom'){const kk=1-k;const r=f.s*H*z*(.25+kk*.6);const gr=c.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,`rgba(255,250,220,${1-kk})`);gr.addColorStop(.4,`rgba(255,160,50,${.9-kk*.8})`);gr.addColorStop(1,'rgba(120,40,10,0)');c.fillStyle=gr;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
  if(f.k==='rocket'){const kk=1-k;const [sx,sy]=[W*.6,H*.78];const tx=x,ty=y;const px=sx+(tx-sx)*kk,py=sy+(ty-sy)*kk;c.strokeStyle='rgba(230,230,230,.6)';c.lineWidth=4*g.dp;c.beginPath();c.moveTo(sx+(tx-sx)*Math.max(0,kk-.3),sy+(ty-sy)*Math.max(0,kk-.3));c.lineTo(px,py);c.stroke();c.fillStyle='#ffd27a';c.beginPath();c.arc(px,py,5*g.dp,0,7);c.fill()}}
 c.textAlign='center';for(const f of g.fx){if(f.k!=='num'&&f.k!=='txt')continue;const [x,y]=fpsToScr58(f.u,f.v);const lift=(1-f.t/f.T)*40*g.dp;c.globalAlpha=Math.min(1,f.t*2.5);c.font=`700 ${(f.k==='txt'?20:15)*g.dp}px "Barlow Condensed",sans-serif`;c.lineWidth=4*g.dp;c.strokeStyle='rgba(0,0,0,.8)';const s=f.k==='txt'?f.s:String(f.v2);c.strokeText(s,x,y-lift-14*g.dp);c.fillStyle=f.k==='txt'?'#ffd36b':(f.head?'#ff6b5a':'#fff');c.fillText(s,x,y-lift-14*g.dp);c.globalAlpha=1}
 // cover foreground
 const fgN=FPS58.ST[g.kind][g.stage][1];const cov=1-g.expose;
 if(fgN==='heli'){if(cov>.05){c.fillStyle=`rgba(10,11,12,${cov*.7})`;c.fillRect(0,0,W,H)}}
 else{const fg=g.imgs[fgN];if(fg&&fg.naturalWidth){const fw=W*1.02,fh=fw*fg.naturalHeight/fg.naturalWidth;c.drawImage(fg,(W-fw)/2+(g.cam-.5)*-W*.05,H-fh*(.3+.4*cov),fw,fh)}}
 // first-person weapon
 const wi=g.imgs[FPS58.W[g.w].img];if(wi&&wi.naturalWidth){const ww=W*(g.air?.46:.42),wh=ww*wi.naturalHeight/wi.naturalWidth;const bob=Math.sin(g.t*2)*3*g.dp;const k=(g.kick||0)*600*g.dp;const sw=(g.swap||0)*H*.8;const low=g.relT>0?H*.12:0;const down=(1-g.expose)*H*.1;
  const wx=W*.88-ww+k*.3,wy=H*1.02-wh+bob+k+sw+low+down;c.drawImage(wi,wx,wy,ww,wh);if(g.flash>0){const fx=wx+ww*.1,fy=wy+wh*.2;c.save();c.globalCompositeOperation='lighter';const gr=c.createRadialGradient(fx,fy,0,fx,fy,26*g.dp);gr.addColorStop(0,'rgba(255,240,200,.95)');gr.addColorStop(.35,'rgba(255,170,60,.55)');gr.addColorStop(1,'rgba(255,120,30,0)');c.fillStyle=gr;c.beginPath();c.arc(fx,fy,26*g.dp,0,7);c.fill();c.restore()}}
 // off-screen threat arrows
 for(const e of g.en){if(e.hp<=0||e.st!=='aim')continue;const [x]=fpsToScr58(e.u,e.vG);if(x>-10&&x<W+10)continue;const k=e.aim/e.aimT;const L=x<0;const ax=L?16*g.dp:W-16*g.dp,ay=H*.42;c.fillStyle=`rgba(255,${Math.round(190-150*k)},60,${.55+.45*k})`;c.beginPath();if(L){c.moveTo(ax-8*g.dp,ay);c.lineTo(ax+10*g.dp,ay-14*g.dp);c.lineTo(ax+10*g.dp,ay+14*g.dp)}else{c.moveTo(ax+8*g.dp,ay);c.lineTo(ax-10*g.dp,ay-14*g.dp);c.lineTo(ax-10*g.dp,ay+14*g.dp)}c.fill()}
 // damage vignette
 if(g.hurt>0||g.hp<35){const a=Math.max(g.hurt*.6,g.hp<35?(.25+.15*Math.sin(g.t*5)):0);const vg=c.createRadialGradient(W/2,H/2,H*.25,W/2,H/2,H*.7);vg.addColorStop(0,'rgba(120,0,0,0)');vg.addColorStop(1,`rgba(150,0,0,${a})`);c.fillStyle=vg;c.fillRect(0,0,W,H)}
 for(const f of g.fx)if(f.k==='boomC'){c.fillStyle=`rgba(255,200,120,${f.t/f.T*.25})`;c.fillRect(0,0,W,H)}
 if(g.phase==='move'){const k=g.trans/1.1;c.fillStyle=`rgba(0,0,0,${k<.5?k*2:2-k*2})`;c.fillRect(0,0,W,H)}
 c.restore();
 const cr=document.getElementById('fcross58');if(cr){cr.style.top=((.47+(g.aimY||0))*100)+'%';cr.style.opacity=g.expose>.3?1:.35;cr.classList.toggle('ads',!!g.ads);cr.classList.toggle('hit',g.t-(g.lastShotHit||-9)<.1)}}
function fpsTeamDmg58(e,dm,head){const g=F58;if(!g||e.hp<=0)return;e.hp-=dm;e.hitT=.12;if(e.hp<=0){e.hp=0;e.st='down';e.k=0;g.tk++;if(e.d.kind==='veh')SND58.boom();g.fx.push({k:'t3',e,t:1.1,T:1.1,s:e.d.boss?'TİM: HEDEF İMHA':'TİM VURDU',team:1})}}
function fpsHud58(force){const g=F58;if(!g)return;if(!force&&g.t-(g.lh||0)<.15)return;g.lh=g.t;
 const s=FPS58.ST[g.kind][g.stage];const left=g.queue.length+g.en.filter(e=>e.hp>0).length;
 const sg=document.getElementById('fstg58');if(sg)sg.innerHTML=(g.mode3&&FPS58.ARN[g.arena]?`<span>${FPS58.ARN[g.arena]}</span> · `:'')+`<span>${g.story&&g.story.sn?g.story.sn[g.stage]:FPS58.STAGEN[g.stage]}</span> ${g.stage+1}/${g.nst}`;
 const ob=document.getElementById('fobj58');if(ob)ob.innerHTML=g.phase==='clear'?'<b class="g58">Bölge temizlendi</b>':`Düşman <b>${left}</b> · Etkisiz <b>${g.kills}</b>`+(g.m3&&g.m3.allyCount?` · Tim <b>${g.m3.alliesAlive()}/${g.m3.allyCount}</b>`:'');
 const hb=document.getElementById('fhpb58');if(hb){hb.style.width=g.hp+'%';hb.style.background=g.hp>50?'#8fd16a':g.hp>25?'#e0b84a':'#e0503c'}const ht=document.getElementById('fhpt58');if(ht)ht.textContent=Math.ceil(g.hp);
 const w=FPS58.W[g.w],am=g.ammo[g.w];const ae=document.getElementById('fam58');if(ae)ae.textContent=w.heat?('Isı %'+Math.round(g.heat*100)):g.relT>0?'Dolduruluyor':(am.m+' / '+am.r);
 const wl=document.getElementById('fwl58');if(wl)wl.innerHTML=g.wl.map(k=>{const x=FPS58.W[k],a=g.ammo[k];return `<button data-w="${k}" class="${k===g.w?'on':''}"><img src="img/g/${x.img}.webp" alt=""><span>${x.n}</span><em>${x.heat?'∞':a.m+a.r}</em></button>`}).join('');
 const adv=document.getElementById('fadv58');if(adv){const ok=g.phase==='clear';adv.classList.toggle('ready',ok);const t=document.getElementById('fadvt58');if(t&&!(g.advMsg>g.t))t.innerHTML=ok?(g.stage>=g.nst-1?(g.story?'SAVAŞI BİTİR ▸':'HAREKÂTI BİTİR ▸'):'İLERLE ▸'):`<span>İLERLE</span> <em style="font-style:normal;opacity:.8">· ${left}</em>`}
 const ad=document.getElementById('fads58');if(ad)ad.classList.toggle('on',!!g.ads);const au=document.getElementById('fauto58');if(au)au.classList.toggle('on',!!g.auto)}
function fpsLoop58(ts){const g=F58;if(!g||g.done===2)return;const dt=Math.min(.05,g.lt?(ts-g.lt)/1000:0);g.lt=ts;if(g.loading||!g.cx){requestAnimationFrame(fpsLoop58);return}if(!g.done&&!document.hidden)fpsUpd58(dt);if(F58){g.mode3&&g.m3?fpsDraw3D58(dt):fpsDraw58();fpsHud58()}requestAnimationFrame(fpsLoop58)}
function fpsDraw3D58(dt){const g=F58;g.m3.render(g,dt);const c=g.cx,W=g.ov.width,H=g.ov.height;c.save();c.clearRect(0,0,W,H);
 if(g.air){c.fillStyle='#121418';const fw=W*.06;c.fillRect(0,0,fw,H);c.fillRect(W-fw,0,fw,H);c.fillRect(0,0,W,H*.04);c.fillStyle='#1d2126';c.fillRect(0,H*.93,W,H*.07);c.fillStyle='rgba(255,255,255,.05)';for(let i=1;i<5;i++)c.fillRect(0,H*i*.2,fw,2*g.dp);const fi=g.flagImg;if(fi&&fi.complete&&fi.naturalWidth!==0){const w2=fw*.78,h2=w2*2/3;[[fw*.11,H*.46],[W-fw*.89,H*.46]].forEach(([x,y])=>{c.globalAlpha=.92;c.drawImage(fi,x,y,w2,h2);c.globalAlpha=1})}}
 const wi=g.imgs[FPS58.W[g.w].img];if(wi&&wi.naturalWidth){const ww=W*(g.air?.46:.42),wh=ww*wi.naturalHeight/wi.naturalWidth;const bob=Math.sin(g.t*2)*3*g.dp+(g.phase==='move'?Math.sin(g.t*9)*8*g.dp:0);const k=(g.kick||0)*600*g.dp;const sw=(g.swap||0)*H*.8;const low=g.relT>0?H*.14:0;const down=(1-g.expose)*H*.06;const wx=W*.88-ww+k*.3,wy=H*1.02-wh+bob+k+sw+low+down;c.drawImage(wi,wx,wy,ww,wh);
  if(g.flash>0){const fx=wx+ww*.1,fy=wy+wh*.2;c.save();c.globalCompositeOperation='lighter';const gr=c.createRadialGradient(fx,fy,0,fx,fy,30*g.dp);gr.addColorStop(0,'rgba(255,240,200,.95)');gr.addColorStop(.35,'rgba(255,170,60,.55)');gr.addColorStop(1,'rgba(255,120,30,0)');c.fillStyle=gr;c.beginPath();c.arc(fx,fy,30*g.dp,0,7);c.fill();c.restore()}}
 for(const e of g.en){if(e.hp<=0||e.st==='duck')continue;const p=g.m3.project(e);if(!p||!p.front||p.x<0||p.x>1||p.y<0||p.y>1)continue;const x=p.x*W,y=p.y*H-8*g.dp;c.fillStyle=e.d.boss?'rgba(255,70,50,.95)':'rgba(255,90,70,.85)';c.beginPath();c.moveTo(x-6*g.dp,y-8*g.dp);c.lineTo(x+6*g.dp,y-8*g.dp);c.lineTo(x,y);c.fill()}
 // threat arrows & aim rings via projection
 for(const e of g.en){if(e.hp<=0||e.st!=='aim')continue;const p=g.m3.project(e);if(!p)continue;const k=Math.min(1,e.aim/e.aimT);const on=p.front&&p.x>0&&p.x<1&&p.y>0&&p.y<1;
  if(on){if(k>.45){const kk=(k-.45)/.55;c.strokeStyle=`rgba(255,${Math.round(200-160*kk)},60,${.5+.5*kk})`;c.lineWidth=3*g.dp;c.beginPath();c.arc(p.x*W,p.y*H-10*g.dp,12*g.dp,-Math.PI/2,-Math.PI/2+kk*Math.PI*2);c.stroke()}}
  else{const L=!p.front?(p.x>.5):(p.x<.5);const ax=L?16*g.dp:W-16*g.dp,ay=H*.45;c.fillStyle=`rgba(255,${Math.round(190-150*k)},60,${.55+.45*k})`;c.beginPath();if(L){c.moveTo(ax-8*g.dp,ay);c.lineTo(ax+10*g.dp,ay-14*g.dp);c.lineTo(ax+10*g.dp,ay+14*g.dp)}else{c.moveTo(ax+8*g.dp,ay);c.lineTo(ax-10*g.dp,ay-14*g.dp);c.lineTo(ax-10*g.dp,ay+14*g.dp)}c.fill()}}
 c.textAlign='center';for(const f of g.fx){if(f.k!=='n3'&&f.k!=='t3')continue;const p=g.m3.project(f.e);if(!p||!p.front)continue;const lift=(1-f.t/f.T)*40*g.dp;c.globalAlpha=Math.min(1,f.t*2.5);c.font=`700 ${(f.k==='t3'?20:15)*g.dp}px "Barlow Condensed",sans-serif`;c.lineWidth=4*g.dp;c.strokeStyle='rgba(0,0,0,.8)';const s=f.k==='t3'?f.s:String(f.v2);c.strokeText(s,p.x*W,p.y*H-lift-6*g.dp);c.fillStyle=f.k==='t3'?(f.team?'#9fe08a':'#ffd36b'):(f.head?'#ff6b5a':'#fff');c.fillText(s,p.x*W,p.y*H-lift-6*g.dp);c.globalAlpha=1}
 if(g.dirHits){g.dirHits=g.dirHits.filter(d=>(d.t-=dt)>0);for(const d of g.dirHits){const R=H*.36,a=d.a-Math.PI/2;c.strokeStyle=`rgba(255,40,30,${Math.min(1,d.t)*.9})`;c.lineWidth=10*g.dp;c.lineCap='round';c.beginPath();c.arc(W/2,H/2,R,a-.32,a+.32);c.stroke();c.fillStyle=`rgba(255,40,30,${Math.min(1,d.t)*.9})`;const tx=W/2+Math.cos(a)*(R+16*g.dp),ty=H/2+Math.sin(a)*(R+16*g.dp);c.save();c.translate(tx,ty);c.rotate(a+Math.PI/2);c.beginPath();c.moveTo(0,-10*g.dp);c.lineTo(9*g.dp,4*g.dp);c.lineTo(-9*g.dp,4*g.dp);c.fill();c.restore()}}
 if(g.t-(g.lastShotHit||-9)<.15){const s2=9*g.dp,o2=6*g.dp,cx=W/2,cy=H/2;c.strokeStyle=g.hitKill?'#ff4a3a':'#fff';c.lineWidth=2.5*g.dp;c.beginPath();[[1,1],[1,-1],[-1,1],[-1,-1]].forEach(([a,b])=>{c.moveTo(cx+a*o2,cy+b*o2);c.lineTo(cx+a*(o2+s2),cy+b*(o2+s2))});c.stroke()}
 for(const e of g.en){if(e.hp<=0||e.st!=='aim'||e.aim/e.aimT<.55)continue;const p=g.m3.project(e);if(!p||!p.front||p.x<0||p.x>1)continue;c.font=`800 ${20*g.dp}px "Barlow Condensed",sans-serif`;c.textAlign='center';c.lineWidth=4*g.dp;c.strokeStyle='rgba(0,0,0,.8)';c.strokeText('!',p.x*W,p.y*H-22*g.dp);c.fillStyle=Math.sin(g.t*20)>0?'#ff3b2f':'#ffd36b';c.fillText('!',p.x*W,p.y*H-22*g.dp)}
 if(g.hurt>0||g.hp<35){const a=Math.max(g.hurt*.6,g.hp<35?(.25+.15*Math.sin(g.t*5)):0);const vg=c.createRadialGradient(W/2,H/2,H*.3,W/2,H/2,H*.8);vg.addColorStop(0,'rgba(120,0,0,0)');vg.addColorStop(1,`rgba(150,0,0,${a})`);c.fillStyle=vg;c.fillRect(0,0,W,H)}
 if(g.phase==='move'){const k=g.trans/1.1;c.fillStyle=`rgba(0,0,0,${Math.max(0,(k-.75)*2.5)*(1-k)*3})`;c.fillRect(0,0,W,H)}
 if(g.m3.allyMarks){for(const a of g.m3.allyMarks()){if(!a.front||a.x<-.05||a.x>1.05||a.y<0||a.y>1)continue;const x=a.x*W,y=a.y*H;const u=g.dp;if(a.dead){c.strokeStyle='rgba(200,200,200,.6)';c.lineWidth=3*u;c.beginPath();c.moveTo(x-6*u,y-6*u);c.lineTo(x+6*u,y+6*u);c.moveTo(x+6*u,y-6*u);c.lineTo(x-6*u,y+6*u);c.stroke();continue}
  c.fillStyle='rgba(120,220,110,.95)';c.beginPath();c.moveTo(x-8*u,y-10*u);c.lineTo(x,y-3*u);c.lineTo(x+8*u,y-10*u);c.lineTo(x+8*u,y-6*u);c.lineTo(x,y+1*u);c.lineTo(x-8*u,y-6*u);c.fill();c.fillStyle='rgba(0,0,0,.6)';c.fillRect(x-12*u,y-17*u,24*u,4*u);c.fillStyle=a.hp>.5?'#8fd16a':a.hp>.25?'#e0b84a':'#e0503c';c.fillRect(x-12*u,y-17*u,24*u*a.hp,4*u)}}
 if(g.toast&&(g.toast.t-=dt)>0){c.globalAlpha=Math.min(1,g.toast.t*2);c.font=`700 ${17*g.dp}px "Barlow Condensed",sans-serif`;c.textAlign='center';c.lineWidth=4*g.dp;c.strokeStyle='rgba(0,0,0,.8)';c.strokeText(g.toast.s,W/2,H*.28);c.fillStyle='#ffb04a';c.fillText(g.toast.s,W/2,H*.28);c.globalAlpha=1}
 c.restore();const cr=document.getElementById('fcross58');if(cr){const lk=!!(g.lock&&g.lock.d<.04);cr.style.top='50%';cr.style.opacity=g.expose>.3?1:.55;cr.classList.toggle('ads',!!g.ads||lk);cr.classList.toggle('lock',lk)}}
function fpsEnd58(why){const g=F58;if(!g||g.done)return;g.done=1;g.firing=0;
 const stagesDone=g.stage+(why==='win'?1:0);const kf=g.total?g.kills/g.total:0;const prog=Math.min(1,(g.stage+(g.phase==='clear'||why==='win'?1:Math.min(.9,kf*0)))/g.nst);
 const acc=g.shots?g.hits/g.shots:0;const hf=g.hp/100;const win=why==='win';
 let p=.5*(win?1:Math.min(.85,(g.stage/g.nst)+(g.en.length?0:0)+kf*.4))+.25*hf+.15*Math.min(1,acc*2.2)+.1*Math.min(1,g.heads/Math.max(1,g.kills)*3);if(why==='ret')p*=.8;if(why==='lost')p=Math.min(p,.35);p=Math.max(0,Math.min(1,p));
 g.res={p,win,why,hf,kills:g.kills,acc,heads:g.heads,dur:g.t,stages:stagesDone};
 const band=p>=.74?2:p>=.5?1:0;const title=['HAREKÂT BAŞARISIZ','KISMİ BAŞARI','HEDEF ALINDI'][band];
 const why2={win:'Tüm hatlar temizlendi.',ret:'Birlik geri çekildi.',lost:'Ağır yaralandın, tahliye edildin.'}[why];
 const en=document.getElementById('fend58');if(en){en.hidden=false;en.innerHTML=`<div class="te57 b${band}"><div class="tek57">SAVAŞ RAPORU</div><h2>${title}</h2><p>${why2}</p>
  <div class="tst57"><div><b>${g.kills}</b><i>Etkisiz düşman</i></div><div><b>%${Math.round(acc*100)}</b><i>İsabet</i></div><div><b>${g.heads}</b><i>Kafadan vuruş</i></div><div><b>${stagesDone}/${g.nst}</b><i>Hat</i></div></div>${g.m3&&g.m3.allyCount?`<p style="margin-top:8px;opacity:.85">Timin <b>${g.tk}</b> düşmanı etkisiz bıraktı · Ayakta kalan asker <b>${g.m3.alliesAlive()}/${g.m3.allyCount}</b></p>`:''}
  <button class="btn" id="fgo58">${g.story?'Hikâyeye dön':'Harekât raporunu gör'}</button></div>`;en.querySelector('#fgo58').addEventListener('click',fpsApply58)}}
function fpsApply58(){const g=F58;if(!g)return;const r=g.res;g.done=2;try{g.m3&&g.m3.dispose()}catch(e){}const el=document.getElementById('fps58');if(el)el.remove();window.removeEventListener('resize',g.fit);F58=null;
 if(g.story){try{g.story.cb&&g.story.cb(r)}catch(e){console.error(e)}return}
 const o=S.op;if(!o||S.mDone)return render();try{if(typeof upgradeOp==='function')upgradeOp()}catch(e){}
 const def=OPS.find(x=>x.id===o.id);const p=r.p;
 for(let i=o.st;i<o.steps.length;i++){const q=p>=.74?.9:p>=.5?.6:.3;const ok=Math.random()<.35+.6*p;o.notes.push([stepLabel(o,i),'Cephede savaş',q,ok,false,'cesaret']);o.picks.push(q*(ok?1:.6))}
 try{addSt('cesaret',.8);addSt('lider',.3)}catch(e){}
 o.hp=Math.max(5,Math.round(100*r.hf));o.mom=Math.round(30+70*p);o.amm=Math.max(10,(o.amm||100)-35);o.clk=(o.clk||0)+Math.round(r.dur*.5)+25;o.fps58={p,win:r.win,kills:r.kills};
 try{o.logs.push({c:typeof clk8==='function'?clk8(o.clk):'',w:'Cephe',t:`Harekâta bizzat katıldın: ${r.kills} düşman etkisiz, isabet %${Math.round(r.acc*100)}.`,k:p>=.74?'g':p>=.5?'m':'b',d:{hp:0,mom:0,giz:0}})}catch(e){}
 o.st=o.steps.length;o.ph=2;S.fpsN58=(S.fpsN58||0)+1;opFinish(def);try{save()}catch(e){}render()}
/* third option in the mission chooser */
if(typeof vMission==='function'){const _vm58=vMission;vMission=function(){let h=_vm58.apply(this,arguments);
 try{if(fpsAvail58()&&h.indexOf('class="tchb57"')>=0){h=h.replace(/(<div class="tchb57">[\s\S]*?)(<\/div><\/div>)/,`$1<button class="tfps58" data-fps58="1">🎯 Savaşa gir</button>$2`)}}catch(e){}return h}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-fps58]');if(!b)return;e.stopPropagation();fpsStart58()},true);
(function(){const st=document.createElement('style');st.textContent=`
.tchb57{flex-wrap:wrap}.tchb57 button{min-width:calc(33% - 6px)}
.tchb57 .tfps58{background:linear-gradient(180deg,#d9573f,#9e2f1f);color:#fff;border:0}
.fps58{position:fixed;inset:0;z-index:9000;background:#000;touch-action:none;user-select:none;-webkit-user-select:none;overflow:hidden}
.fpsr58{position:absolute;left:0;top:0;overflow:hidden;background:#0b0c09}
.fps58.rot .fpsr58{transform:rotate(90deg) translateY(-100%);transform-origin:top left}
.fps58 canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.fld58{position:absolute;inset:0;z-index:4;display:flex;align-items:center;justify-content:center;background:#0b0c09}.fldi58{text-align:center}.fldi58 b{display:block;font-family:'Barlow Condensed',sans-serif;letter-spacing:.14em;font-size:18px;color:#e2bf63;margin-bottom:10px}.fldi58 i{display:block;width:160px;height:3px;margin:0 auto;background:linear-gradient(90deg,transparent,#e2bf63,transparent);background-size:200% 100%;animation:ld58 1s linear infinite}@keyframes ld58{to{background-position:-200% 0}}
.ft58{position:absolute;left:0;right:0;top:0;z-index:2;display:flex;align-items:center;gap:10px;padding:8px max(12px,env(safe-area-inset-left,0px)) 14px;background:linear-gradient(180deg,rgba(8,9,6,.75),rgba(8,9,6,0));pointer-events:none}
.ft58 button{pointer-events:auto}
.finfo58{flex:1;min-width:0}.flab58{font-family:'Barlow Condensed',sans-serif;letter-spacing:.14em;font-size:12px;color:#e2bf63}.fobj58{font-size:13px}.fobj58 .g58{color:#9fd27a}
.fhp58{position:relative;width:120px;height:22px;border-radius:7px;background:rgba(0,0,0,.6);border:1px solid rgba(243,234,210,.25);overflow:hidden}.fhp58 i{position:absolute;left:0;top:0;bottom:0;transition:width .2s}.fhp58 span{position:relative;display:block;text-align:center;font-weight:700;font-size:12px;line-height:20px;text-shadow:0 1px 3px #000}
.fquit58{font-size:11px;padding:5px 9px;border-radius:7px;border:1px solid rgba(243,234,210,.25);background:rgba(10,11,8,.6);color:inherit;white-space:nowrap}
.fhint58{position:absolute;z-index:2;left:50%;transform:translateX(-50%);top:48px;max-width:70%;text-align:center;font-size:12px;background:rgba(10,11,8,.8);border:1px solid rgba(226,191,99,.4);border-radius:10px;padding:7px 12px;transition:opacity .5s;pointer-events:none}.fhint58.off{opacity:0}
.fcross58{position:absolute;z-index:2;left:50%;top:50%;width:38px;height:38px;margin:-19px 0 0 -19px;pointer-events:none;transition:opacity .15s}
.fcross58 i,.fcross58 b{position:absolute;filter:drop-shadow(0 0 2px #000)}.fcross58 i{left:18px;top:0;width:2px;height:38px;background:linear-gradient(180deg,#fff 0 34%,transparent 34% 66%,#fff 66%)}.fcross58 b{top:18px;left:0;height:2px;width:38px;background:linear-gradient(90deg,#fff 0 34%,transparent 34% 66%,#fff 66%)}
.fcross58 s{position:absolute;left:17px;top:17px;width:4px;height:4px;border-radius:50%;background:#ff5a46}
.fcross58.ads i{background:linear-gradient(180deg,#ff5a46 0 34%,transparent 34% 66%,#ff5a46 66%)}.fcross58.ads b{background:linear-gradient(90deg,#ff5a46 0 34%,transparent 34% 66%,#ff5a46 66%)}
.fwl58{position:absolute;z-index:2;left:max(10px,env(safe-area-inset-left,0px));bottom:10px;display:flex;flex-direction:column;gap:6px}
.fwl58 button{display:flex;align-items:center;gap:6px;padding:4px 10px 4px 4px;border-radius:10px;border:1px solid rgba(243,234,210,.2);background:rgba(10,11,8,.72);color:inherit;font-size:12px;min-width:132px}
.fwl58 button img{width:50px;height:28px;object-fit:contain}.fwl58 button span{flex:1;text-align:left}.fwl58 button em{font-style:normal;opacity:.75;font-size:11px}.fwl58 button.on{border-color:#e2bf63;background:rgba(226,191,99,.22)}
.fsm58{position:absolute;z-index:2;width:70px;height:46px;border-radius:12px;border:1px solid rgba(243,234,210,.25);background:rgba(10,11,8,.72);color:inherit}.fsm58 b{display:block;font-family:'Barlow Condensed',sans-serif;letter-spacing:.1em;font-size:13px}.fsm58 i{display:block;font-style:normal;font-size:10px;opacity:.85}.fsm58.on{border-color:#ff5a46;background:rgba(255,90,70,.22)}
.fads58{right:calc(max(16px,env(safe-area-inset-right,0px)) + 116px);bottom:66px}.fauto58{right:calc(max(16px,env(safe-area-inset-right,0px)) + 116px);bottom:120px}.fauto58.on{border-color:#8fd16a;background:rgba(143,209,106,.22)}.fcross58.lock i,.fcross58.lock b{filter:drop-shadow(0 0 3px #ff3b2f)}.fcross58.lock s{width:8px;height:8px;left:15px;top:15px}.frel58{right:calc(max(16px,env(safe-area-inset-right,0px)) + 116px);bottom:12px}
.ffire58{position:absolute;z-index:2;right:max(16px,env(safe-area-inset-right,0px));bottom:14px;width:100px;height:100px;border-radius:50%;border:3px solid rgba(255,255,255,.35);background:radial-gradient(circle at 50% 40%,rgba(224,85,60,.92),rgba(158,47,31,.92));color:#fff;box-shadow:0 8px 24px rgba(0,0,0,.6)}.ffire58 b{font-family:'Barlow Condensed',sans-serif;font-size:21px;letter-spacing:.12em}.ffire58:active{transform:scale(.95)}
.fadv58{position:absolute;z-index:2;left:50%;transform:translateX(-50%);bottom:12px;height:44px;padding:0 20px;border-radius:12px;border:1px solid rgba(243,234,210,.2);background:rgba(10,11,8,.7);color:rgba(243,234,210,.6)}
.fadv58 b{font-family:'Barlow Condensed',sans-serif;font-size:16px;letter-spacing:.1em;white-space:nowrap}
.fadv58.ready{border:0;background:linear-gradient(180deg,#e9c86d,#c79d3e);color:#17130a;height:54px;animation:pulse58 1.1s infinite}.fadv58.ready b{font-size:20px}
@keyframes pulse58{50%{transform:translateX(-50%) scale(1.06)}}
.fend58{position:absolute;inset:0;z-index:5;display:flex;align-items:center;justify-content:center;background:rgba(6,7,5,.72);padding:16px}
.fend58 .te57{max-height:100%;overflow:auto}
`;document.head.appendChild(st)})();
if(typeof i18Add==='function')i18Add(`🎯 Savaşa gir|🎯 Enter combat|🎯 戦闘に参加|🎯 Entrar en combate|🎯 Entrer au combat|🎯 In den Kampf
SAVAŞ|COMBAT|戦闘|COMBATE|COMBAT|KAMPF
Ekranı kaydırarak nişan al, düşmana dokununca nişan ona döner. Nişangâh düşmanın üstündeyken OTO ATEŞ kendiliğinden ateş eder. Timin yanında savaşıyor.|Swipe to aim; tap an enemy to turn to it. AUTO fires on its own when the crosshair is on an enemy. Your squad fights beside you.|スワイプで照準、敵をタップで向きを合わせる。照準が敵に重なるとAUTOが自動射撃。分隊が共に戦う。|Desliza para apuntar; toca un enemigo para girar hacia él. AUTO dispara solo cuando la mira está sobre un enemigo. Tu escuadra lucha a tu lado.|Glisse pour viser ; touche un ennemi pour pivoter vers lui. AUTO tire seul quand le viseur est sur un ennemi. Ton escouade combat à tes côtés.|Wischen zum Zielen; Feind antippen, um dich zu ihm zu drehen. AUTO feuert selbst, wenn das Fadenkreuz auf einem Feind ist. Dein Trupp kämpft an deiner Seite.
OTO|AUTO|自動|AUTO|AUTO|AUTO
ATEŞ|FIRE|射撃|FUEGO|FEU|FEUER
Tim|Squad|分隊|Escuadra|Escouade|Trupp
Timin |Your squad took down |分隊の撃破: |Tu escuadra abatió a |Ton escouade a neutralisé |Dein Trupp schaltete 
 düşmanı etkisiz bıraktı · Ayakta kalan asker | enemies · Soldiers standing | 人 · 生存兵 | enemigos · Soldados en pie | ennemis · Soldats debout | Feinde aus · Soldaten stehend 
Giriş hattı|Entry line|突入線|Línea de entrada|Ligne d'entrée|Eingangslinie
Ara hedef|Midpoint|中間目標|Objetivo intermedio|Objectif intermédiaire|Zwischenziel
Ana hedef|Main objective|主目標|Objetivo principal|Objectif principal|Hauptziel
Sol tarafta parmağını kaydırarak nişan al. ATEŞ'e basılı tut: siperden çık ve ateş et. Bırak: sipere gir.|Swipe on the screen to aim. Hold FIRE to leave cover and shoot. Release to take cover.|画面をドラッグして照準。射撃を長押しで遮蔽から出て撃つ。離すと遮蔽に戻る。|Desliza para apuntar. Mantén FUEGO para salir y disparar. Suelta para cubrirte.|Glisse pour viser. Maintiens FEU pour sortir et tirer. Relâche pour te couvrir.|Wische zum Zielen. FEUER halten: aus der Deckung schießen. Loslassen: Deckung.
NİŞAN|AIM|照準|APUNTAR|VISER|ZIELEN
ŞARJÖR|RELOAD|リロード|RECARGAR|RECHARGER|NACHLADEN
İLERLE|ADVANCE|前進|AVANZAR|AVANCER|VORRÜCKEN
İLERLE ▸|ADVANCE ▸|前進 ▸|AVANZAR ▸|AVANCER ▸|VORRÜCKEN ▸
HAREKÂTI BİTİR ▸|FINISH OPERATION ▸|作戦完了 ▸|TERMINAR ▸|TERMINER ▸|EINSATZ BEENDEN ▸
Önce bu hattı temizle|Clear this line first|先にこの線を制圧|Despeja esta línea primero|Nettoie d'abord cette ligne|Erst diese Linie säubern
Emin misin?|Sure?|本当に？|¿Seguro?|Sûr ?|Sicher?
Geri çekil|Withdraw|撤退|Retirarse|Se replier|Rückzug
Bölge temizlendi|Area cleared|区域制圧|Zona despejada|Zone nettoyée|Gebiet gesäubert
Dolduruluyor|Reloading|リロード中|Recargando|Rechargement|Lädt nach
Tüfek|Rifle|ライフル|Fusil|Fusil|Gewehr
Makineli|Machine gun|機関銃|Ametralladora|Mitrailleuse|MG
Roketatar|Rocket launcher|ロケットランチャー|Lanzacohetes|Lance-roquettes|Raketenwerfer
Minigun|Minigun|ミニガン|Minigun|Minigun|Minigun
Roket|Rockets|ロケット|Cohetes|Roquettes|Raketen
SAVAŞ RAPORU|COMBAT REPORT|戦闘報告|INFORME DE COMBATE|RAPPORT DE COMBAT|KAMPFBERICHT
Tüm hatlar temizlendi.|All lines cleared.|全戦線を制圧した。|Todas las líneas despejadas.|Toutes les lignes nettoyées.|Alle Linien gesäubert.
Ağır yaralandın, tahliye edildin.|You were badly wounded and evacuated.|重傷を負い後送された。|Herido grave, evacuado.|Gravement blessé, évacué.|Schwer verwundet, evakuiert.
Etkisiz düşman|Enemies down|撃破数|Enemigos abatidos|Ennemis neutralisés|Feinde ausgeschaltet
İsabet|Accuracy|命中率|Precisión|Précision|Treffer
Kafadan vuruş|Headshots|ヘッドショット|Tiros a la cabeza|Tirs à la tête|Kopftreffer
Hat|Lines|戦線|Líneas|Lignes|Linien
Şehir|City|市街地|Ciudad|Ville|Stadt
Kontrol noktası|Checkpoint|検問所|Puesto de control|Point de contrôle|Kontrollpunkt
Elçilik yerleşkesi|Embassy compound|大使館敷地|Recinto de la embajada|Enceinte de l'ambassade|Botschaftsgelände
Gece baskını|Night raid|夜襲|Asalto nocturno|Raid nocturne|Nachtangriff
Gece ormanı|Night forest|夜の森|Bosque nocturno|Forêt de nuit|Nachtwald
Karakol|Outpost|前哨基地|Puesto avanzado|Avant-poste|Außenposten
Köprü|Bridge|橋|Puente|Pont|Brücke
Radar tesisi|Radar site|レーダー施設|Estación de radar|Site radar|Radarstation
Dağ geçidi|Mountain pass|山道|Paso de montaña|Col de montagne|Gebirgspass
Konvoy yolu|Convoy road|輸送路|Ruta del convoy|Route du convoi|Konvoistraße
Tünel|Tunnel|トンネル|Túnel|Tunnel|Tunnel
Çıkarma sahili|Landing beach|上陸海岸|Playa de desembarco|Plage de débarquement|Landungsstrand
Liman|Harbour|港|Puerto|Port|Hafen
Gemi güvertesi|Ship deck|甲板|Cubierta del barco|Pont du navire|Schiffsdeck
Hava üssü|Air base|空軍基地|Base aérea|Base aérienne|Luftwaffenstützpunkt
Cephe üstü|Over the front|前線上空|Sobre el frente|Au-dessus du front|Über der Front
Havaalanı|Airport|空港|Aeropuerto|Aéroport|Flughafen
Siper hattı|Trench line|塹壕線|Línea de trincheras|Ligne de tranchées|Schützengraben
Cephe hazırlanıyor…|Preparing the front…|前線を準備中…|Preparando el frente…|Préparation du front…|Front wird vorbereitet…`);
