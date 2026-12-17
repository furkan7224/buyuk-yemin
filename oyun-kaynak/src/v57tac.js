/* =====================================================================
   v57 · Taktik kumanda: harekâtı elle oynama modu
   Kuşbakışı Gemini haritası, üstten birim görselleri. Birime dokun → seç,
   haritaya dokun → ilerle, düşmana dokun → saldır. ATEŞ / SİPER / DESTEK /
   GERİ ÇEKİL. Sonuç mevcut harekât akışına (opFinish) bağlanır.
   ===================================================================== */
const TAC57={
 U:{frigate:{img:'tu_frigate',sz:.21,hp:260,rng:.40,dmg:24,rate:1.2,spd:.035,d:'sea',sh:'shell'},
    boat:{img:'tu_boat',sz:.085,hp:70,rng:.21,dmg:7,rate:.38,spd:.095,d:'sea',sh:'mg'},
    tank:{img:'tu_tank',sz:.11,hp:190,rng:.29,dmg:21,rate:1.35,spd:.05,d:'land',sh:'shell'},
    apc:{img:'tu_apc',sz:.10,hp:125,rng:.22,dmg:8,rate:.42,spd:.07,d:'land',sh:'mg'},
    squad:{img:'tu_squad',sz:.095,hp:85,rng:.19,dmg:5,rate:.3,spd:.045,d:'land',sh:'mg'},
    jet:{img:'tu_jet',sz:.115,hp:110,rng:.27,dmg:28,rate:1.7,spd:.17,d:'air',sh:'msl'},
    heli:{img:'tu_heli',sz:.11,hp:125,rng:.25,dmg:12,rate:.5,spd:.085,d:'air',sh:'rkt'}},
 E:{eboat:{img:'te_boat',sz:.08,hp:70,rng:.21,dmg:6,rate:.55,spd:.055,sh:'mg'},
    battery:{img:'te_battery',sz:.10,hp:140,rng:.36,dmg:15,rate:1.9,spd:0,sh:'msl',obj:1},
    etank:{img:'te_tank',sz:.105,hp:160,rng:.27,dmg:14,rate:1.6,spd:.028,sh:'shell'},
    bunker:{img:'te_bunker',sz:.11,hp:210,rng:.25,dmg:8,rate:.55,spd:0,sh:'mg',obj:1},
    sam:{img:'te_sam',sz:.10,hp:115,rng:.38,dmg:19,rate:1.7,spd:0,sh:'msl',obj:1,aa:1},
    radar:{img:'te_radar',sz:.11,hp:125,rng:0,dmg:0,rate:9,spd:0,obj:1}},
 OWN:{deniz:[['boat','boat'],['boat','boat','boat'],['frigate','boat','boat'],['frigate','boat','boat','heli'],['frigate','frigate','boat','boat','heli']],
      kara:[['squad','squad','squad'],['apc','squad','squad'],['apc','squad','squad'],['tank','apc','squad'],['tank','tank','apc','heli']],
      hava:[['heli'],['heli','heli'],['jet','jet'],['jet','jet','heli'],['jet','jet','jet','jet']]},
 FOE:{deniz:[['battery',.3,.11],['battery',.72,.13],['eboat',.22,.32],['eboat',.55,.36],['eboat',.82,.29],['eboat',.4,.24,2],['battery',.5,.07,3]],
      kara:[['bunker',.34,.11],['bunker',.66,.13],['etank',.28,.33],['etank',.72,.31],['etank',.5,.25,2],['bunker',.5,.06,3]],
      hava:[['radar',.5,.08],['sam',.24,.16],['sam',.76,.18],['etank',.4,.36],['etank',.62,.33,2],['sam',.5,.26,3]]},
 SUP:{yok:['Ateş desteği',1],topcu:['Topçu atışı',2],iha:['İHA vuruşu',2],hava:['Hava taarruzu',2],deniz:['Deniz top atışı',2]},
 NAME:{frigate:'Fırkateyn',boat:'Hücumbot',tank:'Tank',apc:'Zırhlı araç',squad:'Tim',jet:'Jet',heli:'Helikopter'}
};
let G57=null;
function tacKind57(){const k=(typeof B==='function'&&B().k)||'kara';return k==='sahil'?'deniz':k==='hava'?'hava':k==='deniz'?'deniz':'kara'}
function tacTier57(){try{return Math.min(4,S.rank>=RANKS.length-1?4:TIER(S.rank))}catch(e){return 0}}
function tacAvail57(){const o=S&&S.op;return !!(o&&o.prep&&!S.mDone&&o.steps&&o.st<o.steps.length&&!G57)}

function tacStart57(){
 if(!tacAvail57())return;const o=S.op;const kind=tacKind57(),tier=tacTier57();const night=(typeof B==='function'&&B().k==='ozel')||(S.wx&&S.wx.n==='Sisli');
 const sup=TAC57.SUP[(o.prep&&o.prep.s)||'yok']||TAC57.SUP.yok;
 const own=TAC57.OWN[kind][tier].map((t,i,a)=>{const d=TAC57.U[t];const x=(i+1)/(a.length+1);return {t,own:1,d,x,y:d.d==='air'?.86:.88+(i%2)*.04,a:0,hp:Math.round(d.hp*1.25),mx:Math.round(d.hp*1.25),cd:Math.random()*.5,sel:1,hide:0,tx:null,ty:null,tgt:null,ph:Math.random()*6}});
 const hk=1.2+.1*tier;
 const foe=TAC57.FOE[kind].filter(f=>!(f[3]>tier)).map(([t,x,y])=>{const d=TAC57.E[t];return {t,own:0,d,x,y,a:Math.PI,hp:Math.round(d.hp*hk),mx:Math.round(d.hp*hk),cd:1+Math.random()*1.5,ox:x,oy:y,ph:Math.random()*6}});
 const imgs={};const need=new Set(['tm_'+kind,...own.map(u=>u.d.img),...foe.map(u=>u.d.img)]);
 G57={kind,tier,night,own,foe,fx:[],pr:[],imgs,t:0,lim:110,sup:{n:sup[0],c:sup[1]},supMode:0,strikes:[],salvoCd:0,ret:0,done:0,last:0,marks:[],hint:1};
 need.forEach(n=>{const im=new Image();im.decoding='async';im.src='img/g/'+n+'.webp';imgs[n]=im});
 tacUI57();requestAnimationFrame(tacLoop57);
}
function tacFlag57(){let f='';try{f=`<svg viewBox="0 0 30 20" preserveAspectRatio="none">${flagInner(S.nation)}</svg>`}catch(e){}let nm='',bn='';try{nm=NAT[S.nation].n}catch(e){}try{bn=String(B().n||'').split('·')[0].trim()}catch(e){}if(!S){try{f=`<svg viewBox="0 0 30 20" preserveAspectRatio="none">${flagInner('TR')}</svg>`}catch(e){}nm='Türkiye';bn=(F58&&F58.story&&F58.story.ti)||''}return `<div class="tf57">${f}<div><b>${esc(nm)}</b><i>${esc(bn)}</i></div></div>`}
function tacUI57(){
 const g=G57;const el=document.createElement('div');el.className='tac57';el.id='tac57';
 el.innerHTML=`<canvas id="tc57"></canvas>
 <div class="tt57">${tacFlag57()}<div class="tinfo57"><div class="tlab57">TAKTİK KUMANDA</div><div class="tobj57" id="tobj57"></div></div><div class="ttim57" id="ttim57">0:00</div></div>
 <div class="thint57" id="thint57">Birimine dokun, sonra haritada hedefe dokun. Kırmızı işaretli hedefleri yok et.</div>
 <div class="tbot57"><div class="tunits57" id="tunits57"></div>
  <div class="tbtns57">
   <button data-t="fire" id="tb_fire"><b>ATEŞ</b><i>Yaylım</i></button>
   <button data-t="hide" id="tb_hide"><b>SİPER</b><i>Korun</i></button>
   <button data-t="sup" id="tb_sup"><b>DESTEK</b><i id="tsup57"></i></button>
   <button data-t="ret" id="tb_ret"><b>GERİ ÇEKİL</b><i>Harekâtı bitir</i></button>
  </div></div>
 <div class="tend57" id="tend57" hidden></div>`;
 document.body.appendChild(el);
 const cv=el.querySelector('#tc57');const fit=()=>{const r=cv.getBoundingClientRect(),dp=Math.min(window.LOWFX?1.25:2,window.devicePixelRatio||1);cv.width=Math.round(r.width*dp);cv.height=Math.round(r.height*dp);g.dp=dp;const tt=el.querySelector('.tt57').getBoundingClientRect(),tb=el.querySelector('.tbot57').getBoundingClientRect();g.y0=(tt.bottom-r.top+4)*dp;g.y1=(tb.top-r.top+26)*dp};fit();g.cv=cv;g.cx=cv.getContext('2d');g.fit=fit;window.addEventListener('resize',fit);
 cv.addEventListener('pointerdown',tacTap57);
 el.querySelector('.tbtns57').addEventListener('click',e=>{const b=e.target.closest('button[data-t]');if(b)tacBtn57(b.dataset.t)});
 el.querySelector('#tunits57').addEventListener('click',e=>{const b=e.target.closest('[data-u]');if(!b)return;const v=b.dataset.u;if(v==='all'){g.own.forEach(u=>u.sel=u.hp>0?1:0)}else{const u=g.own[+v];if(u&&u.hp>0){const only=g.own.filter(x=>x.sel).length===1&&u.sel;g.own.forEach(x=>x.sel=0);u.sel=only?0:1;if(only)g.own.forEach(x=>x.sel=x.hp>0?1:0)}}tacHud57(1)});
 tacHud57(1);
}
/* ---- geometry: world is 0..1 in x, 0..1 in y over the canvas ---- */
function tacW57(){const g=G57;return {W:g.cv.width,H:g.cv.height,Y0:g.y0||0,PH:(g.y1||g.cv.height)-(g.y0||0)}}
function tacPx57(x,y){const {W,Y0,PH}=tacW57();return [x*W,Y0+y*PH]}
function tacSz57(s){const {W,PH}=tacW57();return s*Math.min(W,PH*.62)}
function dist57(a,b){const {W,PH}=tacW57();const dx=(a.x-b.x)*W,dy=(a.y-b.y)*PH;return Math.hypot(dx,dy)/Math.min(W,PH*.62)}
function tacTap57(e){
 const g=G57;if(!g||g.done)return;const r=g.cv.getBoundingClientRect();const x=(e.clientX-r.left)/r.width,y=((e.clientY-r.top)*g.dp-g.y0)/(g.y1-g.y0);if(y<-.05||y>1.05)return;
 if(g.hint){g.hint=0;const h=document.getElementById('thint57');if(h)h.classList.add('off')}
 if(g.supMode){g.supMode=0;g.sup.c--;g.strikes.push({x,y,t:1.3});g.marks.push({x,y,t:1.3,k:'sup'});tacHud57(1);return}
 const p={x,y};
 const own=g.own.filter(u=>u.hp>0).find(u=>dist57(u,p)<u.d.sz*.6);
 if(own){const was=own.sel&&g.own.filter(u=>u.sel).length===1;g.own.forEach(u=>u.sel=0);own.sel=was?0:1;if(was)g.own.forEach(u=>u.sel=u.hp>0?1:0);tacHud57(1);return}
 const sel=g.own.filter(u=>u.sel&&u.hp>0);if(!sel.length)return;
 const foe=g.foe.filter(u=>u.hp>0).find(u=>dist57(u,p)<u.d.sz*.7);
 if(foe){sel.forEach(u=>{u.tgt=foe;u.tx=null;u.hide=0});g.marks.push({x:foe.x,y:foe.y,t:.8,k:'atk'});}
 else{const n=sel.length;sel.forEach((u,i)=>{u.tgt=null;u.hide=0;const off=(i-(n-1)/2)*.07;u.tx=Math.max(.05,Math.min(.95,x+off));u.ty=Math.max(.04,Math.min(.95,y+(u.d.d==='air'?0:Math.abs(off)*.4)))});g.marks.push({x,y,t:.8,k:'mv'})}
 tacHud57(1);
}
function tacBtn57(t){const g=G57;if(!g||g.done)return;const sel=g.own.filter(u=>u.sel&&u.hp>0);const grp=sel.length?sel:g.own.filter(u=>u.hp>0);
 if(t==='fire'){if(g.salvoCd>0)return;g.salvoCd=7;grp.forEach(u=>{const e=u.tgt&&u.tgt.hp>0?u.tgt:tacNear57(u,g.foe,u.d.rng*1.15);if(e){tacShoot57(u,e,1.6);setTimeout(()=>{if(G57&&e.hp>0&&u.hp>0)tacShoot57(u,e,1.2)},180)}})}
 if(t==='hide'){const on=!grp.every(u=>u.hide);grp.forEach(u=>{u.hide=on?1:0;if(on){u.tx=null;u.tgt=null}})}
 if(t==='sup'){if(g.sup.c<=0)return;g.supMode=!g.supMode}
 if(t==='ret'){if(g.ret){tacEnd57('ret');return}g.ret=1;setTimeout(()=>{if(G57)G57.ret=0;tacHud57(1)},2500)}
 tacHud57(1)}
function tacNear57(u,list,rng,pref){let b=null,bd=1e9;for(const e of list){if(e.hp<=0)continue;let d=dist57(u,e);if(pref)d*=pref(e);if(d<bd){bd=d;b=e}}return b&&(rng==null||dist57(u,b)<=rng)?b:null}
function tacShoot57(u,e,mul=1){const g=G57;const sh=u.d.sh;const sp=sh==='mg'?2.4:sh==='shell'?1.4:sh==='msl'?1.1:1.8;
 g.pr.push({x:u.x,y:u.y,sx:u.x,sy:u.y,e,own:u.own,dmg:u.d.dmg*mul*(u.hide?.6:1)*(.85+Math.random()*.3)*(u.own?1:.66*(e.d.d==='air'&&!u.d.aa?.55:1))*(u.d.aa&&e.d.d!=='air'?.35:1),sh,t:0,dur:Math.max(.12,dist57(u,e)/sp),arc:sh==='shell'?.04:0});
 g.fx.push({k:'flash',x:u.x,y:u.y,a:u.a,t:.12,s:u.d.sz})}
function tacBoom57(x,y,s,big){const g=G57;g.fx.push({k:'boom',x,y,t:big?.9:.55,T:big?.9:.55,s});for(let i=0;i<(big?14:6);i++)g.fx.push({k:'smoke',x:x+(Math.random()-.5)*s*.3,y:y+(Math.random()-.5)*s*.3,vx:(Math.random()-.5)*.02,vy:-.01-Math.random()*.02,t:1.6+Math.random(),T:2.4,s:s*(.3+Math.random()*.4)})}
function tacHit57(e,dmg){const g=G57;if(e.hp<=0)return;const d=dmg*(e.hide?.4:1);e.hp=Math.max(0,e.hp-d);g.fx.push({k:'num',x:e.x,y:e.y,t:.9,v:Math.round(d),own:e.own});
 if(e.hp<=0){tacBoom57(e.x,e.y,e.d.sz*1.4,1);g.shake=.35;if(!e.own&&e.d.obj)g.fx.push({k:'txt',x:e.x,y:e.y,t:1.6,v:'HEDEF İMHA'})}}
function tacUpd57(dt){
 const g=G57;g.t+=dt;g.salvoCd=Math.max(0,g.salvoCd-dt);if(g.shake)g.shake=Math.max(0,g.shake-dt);
 const aliveF=g.foe.filter(u=>u.hp>0),aliveO=g.own.filter(u=>u.hp>0);
 for(const u of aliveO){u.ph+=dt;const d=u.d;let mv=null;
  if(u.tgt&&u.tgt.hp<=0)u.tgt=null;
  const e=u.tgt||tacNear57(u,aliveF,d.rng);
  if(u.tgt&&dist57(u,u.tgt)>d.rng*.85&&!u.hide)mv=[u.tgt.x,u.tgt.y];
  else if(u.tx!=null){mv=[u.tx,u.ty];if(Math.hypot(u.tx-u.x,u.ty-u.y)<.012){u.tx=null;mv=null}}
  if(d.d==='air'&&!mv&&!u.hide){const c=u.cx==null?(u.cx=u.x,u.cy=u.y):0;const r=d.t==='heli'||u.t==='heli'?.012:.07;const w=u.t==='jet'?1.4:.6;mv=null;const ang=u.ph*w;const nx=u.cx+Math.cos(ang)*r*.8,ny=u.cy+Math.sin(ang)*r*.5;u.a=Math.atan2(nx-u.x,-(ny-u.y))||u.a;u.x=nx;u.y=ny}
  else if(mv){u.cx=null;const dx=mv[0]-u.x,dy=mv[1]-u.y,l=Math.hypot(dx,dy)||1;const s=d.spd*dt*(u.t==='jet'?1:1);u.x+=dx/l*Math.min(s,l);u.y+=dy/l*Math.min(s,l)*1;const ta=Math.atan2(dx,-dy);u.a+=((ta-u.a+Math.PI*3)%(Math.PI*2)-Math.PI)*Math.min(1,dt*(u.t==='jet'?4:3));
   if(d.d==='sea'&&Math.random()<dt*14)g.fx.push({k:'wake',x:u.x-Math.sin(u.a)*d.sz*.12,y:u.y+Math.cos(u.a)*d.sz*.2,t:1.2,T:1.2,s:d.sz*.11});
   if(d.d==='land'&&Math.random()<dt*8)g.fx.push({k:'dust',x:u.x,y:u.y+d.sz*.15,t:1,T:1,s:d.sz*.3})}
  else if(e){const ta=Math.atan2(e.x-u.x,-(e.y-u.y));u.a+=((ta-u.a+Math.PI*3)%(Math.PI*2)-Math.PI)*Math.min(1,dt*3)}
  u.cd-=dt*(u.hide?.6:1);if(e&&u.cd<=0&&dist57(u,e)<=d.rng){tacShoot57(u,e);u.cd=d.rate*(.85+Math.random()*.3)}}
 for(const u of aliveF){u.ph+=dt;const d=u.d;if(!d.rng)continue;
  const e=tacNear57(u,aliveO,null,x=>d.aa?(x.d.d==='air'?.5:1.6):(x.d.d==='air'?1.25:1));
  if(e&&d.spd){const dd=dist57(u,e);if(dd>d.rng*.8){const dx=e.x-u.x,dy=e.y-u.y,l=Math.hypot(dx,dy)||1;const s=d.spd*dt;let nx=u.x+dx/l*s,ny=u.y+dy/l*s;if(ny<.62&&Math.hypot(nx-u.ox,ny-u.oy)<.3){u.x=nx;u.y=ny}const ta=Math.atan2(dx,-dy);u.a+=((ta-u.a+Math.PI*3)%(Math.PI*2)-Math.PI)*Math.min(1,dt*2)}}
  else if(e){const ta=Math.atan2(e.x-u.x,-(e.y-u.y));if(u.t!=='bunker')u.a+=((ta-u.a+Math.PI*3)%(Math.PI*2)-Math.PI)*Math.min(1,dt*2)}
  u.cd-=dt;if(e&&u.cd<=0&&dist57(u,e)<=d.rng&&g.t>2.5){tacShoot57(u,e);u.cd=d.rate*(.9+Math.random()*.4)}}
 for(const p of g.pr){p.t+=dt;const k=Math.min(1,p.t/p.dur);p.x=p.sx+(p.e.x-p.sx)*k;p.y=p.sy+(p.e.y-p.sy)*k-(p.arc?Math.sin(k*Math.PI)*p.arc:0);
  if(p.sh==='msl'&&Math.random()<dt*40)g.fx.push({k:'trail',x:p.x,y:p.y,t:.5,T:.5});if(k>=1){p.dead=1;tacHit57(p.e,p.dmg);g.fx.push({k:'hit',x:p.e.x+(Math.random()-.5)*.02,y:p.e.y+(Math.random()-.5)*.02,t:.25,T:.25,s:p.sh==='mg'?.025:.06})}}
 g.pr=g.pr.filter(p=>!p.dead);
 for(const s of g.strikes){s.t-=dt;if(s.t<=0&&!s.done){s.done=1;const R=.13;for(let i=0;i<5;i++)setTimeout(()=>{if(G57)tacBoom57(s.x+(Math.random()-.5)*R,s.y+(Math.random()-.5)*R*.7,.09,1)},i*110);g.shake=.6;[...g.foe,...g.own].forEach(u=>{if(u.hp>0&&Math.hypot(u.x-s.x,(u.y-s.y)*1.4)<R)tacHit57(u,u.own?28:120)})}}
 g.strikes=g.strikes.filter(s=>!s.done);
 for(const f of g.fx){f.t-=dt;if(f.vx){f.x+=f.vx*dt;f.y+=f.vy*dt}}g.fx=g.fx.filter(f=>f.t>0);for(const m of g.marks)m.t-=dt;g.marks=g.marks.filter(m=>m.t>0);
 const objs=g.foe.filter(u=>u.d.obj);if(objs.every(u=>u.hp<=0))return tacEnd57('win');if(!g.own.some(u=>u.hp>0))return tacEnd57('lost');if(g.t>=g.lim)return tacEnd57('time');
}
function tacDraw57(){
 const g=G57,c=g.cx,{W,H}=tacW57();c.save();c.clearRect(0,0,W,H);
 if(g.shake){c.translate((Math.random()-.5)*14*g.shake*g.dp,(Math.random()-.5)*14*g.shake*g.dp)}
 const m=g.imgs['tm_'+g.kind];if(m&&m.complete&&m.naturalWidth){const k=Math.max(W/m.naturalWidth,H/m.naturalHeight);const w=m.naturalWidth*k,h=m.naturalHeight*k;c.drawImage(m,(W-w)/2,(H-h)/2,w,h)}else{c.fillStyle='#1d2418';c.fillRect(0,0,W,H)}
 if(g.kind==='deniz'){c.globalAlpha=.08+.04*Math.sin(g.t*1.3);c.fillStyle='#bfe3ff';for(let i=0;i<6;i++){const y=((g.t*.012+i/6)%1)*H;c.fillRect(0,y,W,2*g.dp)}c.globalAlpha=1}
 if(g.night){c.fillStyle='rgba(10,20,45,.45)';c.fillRect(0,0,W,H)}
 const vg=c.createRadialGradient(W/2,H/2,H*.3,W/2,H/2,H*.75);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.45)');c.fillStyle=vg;c.fillRect(0,0,W,H);
 // range rings for selected
 for(const u of g.own)if(u.sel&&u.hp>0){const [x,y]=tacPx57(u.x,u.y);c.strokeStyle='rgba(140,220,120,.25)';c.setLineDash([6*g.dp,8*g.dp]);c.lineWidth=1.5*g.dp;c.beginPath();c.arc(x,y,tacSz57(u.d.rng),0,7);c.stroke();c.setLineDash([]);if(u.tx!=null){const [tx,ty]=tacPx57(u.tx,u.ty);c.strokeStyle='rgba(140,220,120,.5)';c.beginPath();c.moveTo(x,y);c.lineTo(tx,ty);c.stroke()}}
 for(const f of g.fx)if(f.k==='wake'||f.k==='dust'){const [x,y]=tacPx57(f.x,f.y);const k=f.t/f.T;c.fillStyle=f.k==='wake'?`rgba(235,245,255,${.5*k})`:`rgba(190,170,130,${.35*k})`;c.beginPath();c.arc(x,y,tacSz57(f.s)*(1.6-k),0,7);c.fill()}
 const drawU=u=>{const im=g.imgs[u.d.img];const [x,y]=tacPx57(u.x,u.y);const s=tacSz57(u.d.sz);const air=u.d.d==='air';
  if(u.hp<=0){c.globalAlpha=.55;c.fillStyle='rgba(20,15,10,.6)';c.beginPath();c.arc(x,y,s*.35,0,7);c.fill();c.globalAlpha=1;return}
  if(!u.own&&u.d.obj){const p=.5+.5*Math.sin(g.t*4);c.strokeStyle=`rgba(255,70,60,${.55+.35*p})`;c.lineWidth=2.5*g.dp;const r=s*.62+p*4*g.dp;c.beginPath();c.arc(x,y,r,0,7);c.stroke();for(let i=0;i<4;i++){const a=i*Math.PI/2;c.beginPath();c.moveTo(x+Math.cos(a)*r*.75,y+Math.sin(a)*r*.75);c.lineTo(x+Math.cos(a)*r*1.18,y+Math.sin(a)*r*1.18);c.stroke()}}
  if(u.own&&u.sel){c.strokeStyle='rgba(150,235,120,.9)';c.lineWidth=2.5*g.dp;c.beginPath();c.arc(x,y,s*.58,0,7);c.stroke()}
  if(u.hide){c.strokeStyle='rgba(120,190,255,.85)';c.lineWidth=3*g.dp;c.beginPath();c.arc(x,y,s*.66,-2.4,-.7);c.stroke();c.beginPath();c.arc(x,y,s*.66,.7,2.4);c.stroke()}
  if(im&&im.complete&&im.naturalWidth){const ar=im.naturalHeight/im.naturalWidth;let w=s,h=s;if(ar>1){w=s/ar}else{h=s*ar}
   if(air){c.save();c.translate(x+s*.22,y+s*.32);c.rotate(u.a);c.globalAlpha=.35;c.filter='brightness(0) blur(3px)';c.drawImage(im,-w/2,-h/2,w,h);c.restore();c.filter='none';c.globalAlpha=1}
   else{c.save();c.translate(x+s*.04,y+s*.05);c.rotate(u.a);c.globalAlpha=.35;c.filter='brightness(0) blur(2px)';c.drawImage(im,-w/2,-h/2,w,h);c.restore();c.filter='none';c.globalAlpha=1}
   c.save();c.translate(x,y+(air?Math.sin(u.ph*2)*2*g.dp:0));c.rotate(u.a);if(u.flash>0)c.filter='brightness(1.8)';c.drawImage(im,-w/2,-h/2,w,h);c.restore();c.filter='none';
   if(u.t==='heli'){c.save();c.translate(x,y);c.fillStyle='rgba(40,40,40,.18)';c.beginPath();c.arc(0,0,s*.5,0,7);c.fill();c.rotate(u.ph*25);c.strokeStyle='rgba(20,20,20,.28)';c.lineWidth=4*g.dp;c.beginPath();c.moveTo(-s*.5,0);c.lineTo(s*.5,0);c.stroke();c.restore()}}
  else{c.fillStyle=u.own?'#6f8f4a':'#8a3a30';c.beginPath();c.arc(x,y,s*.3,0,7);c.fill()}
  const bw=s*.7,bh=5*g.dp,by=y-s*.62;c.fillStyle='rgba(0,0,0,.6)';c.fillRect(x-bw/2,by,bw,bh);c.fillStyle=u.own?(u.hp/u.mx>.35?'#8fd16a':'#e0b84a'):'#e0503c';c.fillRect(x-bw/2,by,bw*u.hp/u.mx,bh)};
 g.foe.forEach(drawU);g.own.filter(u=>u.d.d!=='air').forEach(drawU);
 for(const p of g.pr){const [x,y]=tacPx57(p.x,p.y);if(p.sh==='mg'){const k=Math.min(1,p.t/p.dur);const [sx,sy]=tacPx57(p.sx+(p.e.x-p.sx)*Math.max(0,k-.15),p.sy+(p.e.y-p.sy)*Math.max(0,k-.15));c.strokeStyle=p.own?'rgba(255,240,170,.95)':'rgba(255,150,110,.95)';c.lineWidth=2*g.dp;c.beginPath();c.moveTo(sx,sy);c.lineTo(x,y);c.stroke()}else{c.fillStyle=p.sh==='msl'?'#fff':'#ffd27a';c.beginPath();c.arc(x,y,(p.sh==='shell'?3.5:3)*g.dp,0,7);c.fill();c.fillStyle='rgba(255,200,120,.35)';c.beginPath();c.arc(x,y,8*g.dp,0,7);c.fill()}}
 for(const f of g.fx){const [x,y]=tacPx57(f.x,f.y);
  if(f.k==='trail'){c.fillStyle=`rgba(230,230,230,${.5*f.t/f.T})`;c.beginPath();c.arc(x,y,4*g.dp*(2-f.t/f.T),0,7);c.fill()}
  if(f.k==='smoke'){const k=f.t/f.T;c.fillStyle=`rgba(40,38,34,${.45*k})`;c.beginPath();c.arc(x,y,tacSz57(f.s)*(1.8-k),0,7);c.fill()}
  if(f.k==='boom'){const k=1-f.t/f.T;const r=tacSz57(f.s)*(.3+k*.8);const gr=c.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,`rgba(255,250,220,${1-k})`);gr.addColorStop(.35,`rgba(255,170,60,${.9-k*.8})`);gr.addColorStop(1,'rgba(120,40,10,0)');c.fillStyle=gr;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
  if(f.k==='hit'){const k=f.t/f.T;c.fillStyle=`rgba(255,220,140,${k})`;c.beginPath();c.arc(x,y,tacSz57(f.s)*(1.2-k*.5),0,7);c.fill()}
  if(f.k==='flash'){c.save();c.translate(x,y);c.rotate(f.a);c.fillStyle='rgba(255,235,170,.9)';c.beginPath();c.arc(0,-tacSz57(f.s)*.5,5*g.dp,0,7);c.fill();c.restore()}}
 g.own.filter(u=>u.d.d==='air').forEach(drawU);
 for(const s of g.strikes){const [x,y]=tacPx57(s.x,s.y);const p=.5+.5*Math.sin(g.t*14);c.strokeStyle=`rgba(255,90,60,${.6+.4*p})`;c.lineWidth=3*g.dp;const r=tacSz57(.13);c.beginPath();c.arc(x,y,r,0,7);c.stroke();c.beginPath();c.moveTo(x-r,y);c.lineTo(x+r,y);c.moveTo(x,y-r);c.lineTo(x,y+r);c.stroke()}
 for(const mk of g.marks){if(mk.k==='sup')continue;const [x,y]=tacPx57(mk.x,mk.y);const k=mk.t/.8;c.strokeStyle=mk.k==='atk'?`rgba(255,90,70,${k})`:`rgba(150,235,120,${k})`;c.lineWidth=3*g.dp;c.beginPath();c.arc(x,y,(1.4-k)*22*g.dp,0,7);c.stroke()}
 c.textAlign='center';for(const f of g.fx){if(f.k!=='num'&&f.k!=='txt')continue;const [x,y]=tacPx57(f.x,f.y);const lift=(1-f.t/(f.k==='txt'?1.6:.9))*40*g.dp;c.globalAlpha=Math.min(1,f.t*2);c.font=`700 ${(f.k==='txt'?18:14)*g.dp}px "Barlow Condensed",sans-serif`;c.lineWidth=4*g.dp;c.strokeStyle='rgba(0,0,0,.75)';const s=f.k==='txt'?f.v:'-'+f.v;c.strokeText(s,x,y-lift-20*g.dp);c.fillStyle=f.k==='txt'?'#ffd36b':(f.own?'#ff9b8a':'#fff');c.fillText(s,x,y-lift-20*g.dp);c.globalAlpha=1}
 if(g.supMode){c.fillStyle='rgba(255,60,40,.08)';c.fillRect(0,0,W,H)}
 c.restore();
}
function tacHud57(force){const g=G57;if(!g)return;const t=Math.max(0,g.lim-g.t);const tm=document.getElementById('ttim57');if(tm){tm.textContent=Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');tm.classList.toggle('low',t<20)}
 const objs=g.foe.filter(u=>u.d.obj),dn=objs.filter(u=>u.hp<=0).length;const ob=document.getElementById('tobj57');if(ob)ob.innerHTML=`Hedef <b>${dn}/${objs.length}</b> · Düşman <b>${g.foe.filter(u=>u.hp>0).length}</b>`;
 if(!force&&g.t-g.last<.25)return;g.last=g.t;
 const un=document.getElementById('tunits57');if(un)un.innerHTML=`<button data-u="all" class="${g.own.every(u=>u.sel||u.hp<=0)?'on':''}">Tümü</button>`+g.own.map((u,i)=>`<button data-u="${i}" class="${u.sel?'on':''} ${u.hp<=0?'dead':''} ${u.hide?'hid':''}"><img src="img/g/${u.d.img}.webp" alt=""><span>${TAC57.NAME[u.t]}</span><em><b style="width:${Math.round(100*u.hp/u.mx)}%"></b></em></button>`).join('');
 const sp=document.getElementById('tsup57');if(sp)sp.textContent=g.sup.n+' ×'+g.sup.c;
 const bs=document.getElementById('tb_sup');if(bs){bs.disabled=g.sup.c<=0;bs.classList.toggle('arm',!!g.supMode)}
 const bf=document.getElementById('tb_fire');if(bf){bf.disabled=g.salvoCd>0;bf.style.setProperty('--cd',(g.salvoCd/7*100)+'%')}
 const bh=document.getElementById('tb_hide');if(bh)bh.classList.toggle('arm',g.own.some(u=>u.sel&&u.hide));
 const br=document.getElementById('tb_ret');if(br){br.classList.toggle('arm',!!g.ret);br.querySelector('i').textContent=g.ret?'Emin misin? Tekrar dokun':'Harekâtı bitir'}
 const h=document.getElementById('thint57');if(h&&g.supMode){h.classList.remove('off');h.textContent=g.sup.n+': vurulacak yere dokun.'}else if(h&&!g.hint)h.classList.add('off')}
function tacLoop57(ts){const g=G57;if(!g||g.done===2)return;const dt=Math.min(.05,g.lt?(ts-g.lt)/1000:0);g.lt=ts;if(!g.done&&!document.hidden)tacUpd57(dt);if(G57)tacDraw57();tacHud57();requestAnimationFrame(tacLoop57)}
function tacEnd57(why){const g=G57;if(!g||g.done)return;g.done=1;
 const objs=g.foe.filter(u=>u.d.obj);const of=objs.filter(u=>u.hp<=0).length/objs.length;const fm=g.foe.reduce((a,u)=>a+u.mx,0),fl=g.foe.reduce((a,u)=>a+u.mx-u.hp,0);const kf=fl/fm;
 const om=g.own.reduce((a,u)=>a+u.mx,0),oh=g.own.reduce((a,u)=>a+u.hp,0);const hf=oh/om;const tf=Math.max(0,1-g.t/g.lim);const win=why==='win';
 let p=.45*of+.2*kf+.25*hf+.1*tf+(win?.12:0);if(why==='ret')p*=.75;if(why==='lost')p=Math.min(p,.3);p=Math.max(0,Math.min(1,p));
 g.res={p,win,why,of,kf,hf,kills:g.foe.filter(u=>u.hp<=0).length,lost:g.own.filter(u=>u.hp<=0).length,dur:g.t};
 const band=p>=.74?2:p>=.5?1:0;const title=['HAREKÂT BAŞARISIZ','KISMİ BAŞARI','HEDEF ALINDI'][band];
 const why2={win:'Tüm hedefler imha edildi.',time:'Süre doldu.',ret:'Birlik geri çekildi.',lost:'Birlik ağır kayıp verdi.'}[why];
 const en=document.getElementById('tend57');if(en){en.hidden=false;en.innerHTML=`<div class="te57 b${band}"><div class="tek57">TAKTİK KUMANDA</div><h2>${title}</h2><p>${why2}</p>
  <div class="tst57"><div><b>${g.res.kills}/${g.foe.length}</b><i>Düşman unsuru</i></div><div><b>${objs.filter(u=>u.hp<=0).length}/${objs.length}</b><i>Hedef</i></div><div><b>%${Math.round(hf*100)}</b><i>Birlik gücü</i></div><div><b>${Math.floor(g.t/60)}:${String(Math.floor(g.t%60)).padStart(2,'0')}</b><i>Süre</i></div></div>
  <button class="btn" id="tgo57">Harekât raporunu gör</button></div>`;en.querySelector('#tgo57').addEventListener('click',tacApply57)}}
function tacApply57(){const g=G57;if(!g)return;const r=g.res;g.done=2;const el=document.getElementById('tac57');if(el)el.remove();window.removeEventListener('resize',g.fit);G57=null;
 const o=S.op;if(!o||S.mDone)return render();try{if(typeof upgradeOp==='function')upgradeOp()}catch(e){}
 const def=OPS.find(x=>x.id===o.id);const p=r.p;
 for(let i=o.st;i<o.steps.length;i++){const q=p>=.74?.9:p>=.5?.6:.3;const ok=Math.random()<.35+.6*p;o.notes.push([stepLabel(o,i),'Taktik kumanda',q,ok,false,'lider']);o.picks.push(q*(ok?1:.6));try{addSt('lider',.25)}catch(e){}}
 o.hp=Math.max(5,Math.round(100*r.hf));o.mom=Math.round(30+70*p);o.amm=Math.max(10,(o.amm||100)-25);o.clk=(o.clk||0)+Math.round(r.dur*.6)+20;o.tac57={p,win:r.win,kills:r.kills,lost:r.lost};
 try{o.logs.push({c:typeof clk8==='function'?clk8(o.clk):'',w:'Taktik kumanda',t:`Harekât elle yönetildi: ${r.kills} düşman unsuru etkisiz, birlik gücü %${Math.round(r.hf*100)}.`,k:p>=.74?'g':p>=.5?'m':'b',d:{hp:0,mom:0,giz:0}})}catch(e){}
 o.st=o.steps.length;o.ph=2;S.tacN57=(S.tacN57||0)+1;
 opFinish(def);try{save()}catch(e){}render()}
/* ---- mission screen: "Kararla yönet / Elle oyna" chooser ---- */
if(typeof vMission==='function'){const _vm57=vMission;vMission=function(){let h=_vm57.apply(this,arguments);
 try{if(tacAvail57()&&h.indexOf('<section id="evc"')>=0){const o=S.op;const lab=o.st>0?'Kalan aşamaları elle oyna':'Harekâtı elle oyna';
  const card=`<div class="tch57"><div class="tchi57"><b>Harekât yöntemi</b><span>Kararla yönet ya da birliğini haritada kendin komuta et.</span></div><div class="tchb57"><button class="tdec57" onclick="document.querySelector('#evc .opts,#evc .evc-opts,#evc button')&&document.querySelector('#evc').scrollIntoView({behavior:'smooth'})">Kararla yönet</button><button class="tman57" data-tac57="1">🎮 ${lab}</button></div></div>`;
  h=h.replace(/(<section id="evc"[^>]*>)/,card+'$1')}}catch(e){}return h}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-tac57]');if(!b)return;e.stopPropagation();tacStart57()},true);
(function(){const st=document.createElement('style');st.textContent=`
.tch57{display:flex;flex-direction:column;gap:10px;margin:10px 0 12px;padding:14px;border-radius:14px;background:linear-gradient(135deg,rgba(226,191,99,.14),rgba(20,21,16,.6));border:1px solid rgba(226,191,99,.45)}
.tchi57 b{display:block;font-family:'Barlow Condensed',sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#e2bf63;font-size:14px}
.tchi57 span{font-size:13px;opacity:.85}
.tchb57{display:flex;gap:8px}.tchb57 button{flex:1;padding:12px 8px;border-radius:12px;font-weight:700;font-size:14px;border:1px solid rgba(243,234,210,.25);background:rgba(255,255,255,.05);color:inherit}
.tchb57 .tman57{background:linear-gradient(180deg,#e9c86d,#c79d3e);color:#17130a;border:0}
.tac57{position:fixed;inset:0;z-index:9000;background:#0b0c09;display:flex;flex-direction:column;touch-action:none;user-select:none;-webkit-user-select:none}
.tac57 canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.tt57{position:relative;z-index:2;display:flex;align-items:center;gap:10px;padding:calc(env(safe-area-inset-top,0px) + 10px) 12px 10px;background:linear-gradient(180deg,rgba(8,9,6,.85),rgba(8,9,6,0))}
.tf57{display:flex;align-items:center;gap:8px;background:rgba(10,11,8,.7);border:1px solid rgba(226,191,99,.5);border-radius:10px;padding:5px 9px 5px 5px}
.tf57 svg{width:34px;height:23px;border-radius:3px}.tf57 b{display:block;font-size:12px;line-height:1.1}.tf57 i{display:block;font-style:normal;font-size:10px;color:#e2bf63;letter-spacing:.06em;text-transform:uppercase}
.tinfo57{flex:1;min-width:0}.tlab57{font-family:'Barlow Condensed',sans-serif;letter-spacing:.16em;font-size:12px;color:#e2bf63}.tobj57{font-size:13px}
.ttim57{font-family:'Barlow Condensed',sans-serif;font-size:22px;font-weight:700;background:rgba(10,11,8,.7);border-radius:10px;padding:4px 10px;border:1px solid rgba(243,234,210,.2)}.ttim57.low{color:#ff7a62;border-color:#ff7a62}
.thint57{position:relative;z-index:2;margin:6px 16px 0;align-self:center;max-width:520px;text-align:center;font-size:13px;background:rgba(10,11,8,.75);border:1px solid rgba(150,235,120,.35);border-radius:10px;padding:8px 12px;transition:opacity .4s}.thint57.off{opacity:0;pointer-events:none}
.tbot57{position:absolute;left:0;right:0;bottom:0;z-index:2;padding:30px 10px calc(env(safe-area-inset-bottom,0px) + 10px);background:linear-gradient(0deg,rgba(8,9,6,.92) 60%,rgba(8,9,6,0))}
.tunits57{display:flex;gap:6px;overflow-x:auto;padding-bottom:8px;scrollbar-width:none}
.tunits57 button{flex:none;display:flex;align-items:center;gap:6px;padding:5px 9px 5px 5px;border-radius:10px;border:1px solid rgba(243,234,210,.18);background:rgba(255,255,255,.05);color:inherit;font-size:12px;position:relative}
.tunits57 button img{width:28px;height:28px;object-fit:contain}.tunits57 button em{position:absolute;left:5px;right:5px;bottom:2px;height:3px;background:rgba(0,0,0,.5);border-radius:2px}.tunits57 button em b{display:block;height:100%;background:#8fd16a;border-radius:2px}
.tunits57 button.on{border-color:#8fd16a;background:rgba(143,209,106,.14)}.tunits57 button.dead{opacity:.35}.tunits57 button.hid{box-shadow:inset 0 0 0 1px #78beff}
.tbtns57{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}
.tbtns57 button{position:relative;overflow:hidden;padding:10px 4px;border-radius:12px;border:1px solid rgba(243,234,210,.22);background:rgba(28,29,22,.9);color:inherit;text-align:center}
.tbtns57 button b{display:block;font-family:'Barlow Condensed',sans-serif;letter-spacing:.1em;font-size:15px}.tbtns57 button i{display:block;font-style:normal;font-size:10px;opacity:.75;margin-top:2px}
.tbtns57 #tb_fire{border-color:rgba(255,160,90,.6)}.tbtns57 #tb_fire::after{content:'';position:absolute;left:0;bottom:0;height:3px;width:var(--cd,0%);background:#ffa05a}
.tbtns57 button.arm{background:rgba(226,191,99,.25);border-color:#e2bf63}.tbtns57 #tb_ret.arm{background:rgba(255,90,70,.25);border-color:#ff5a46}.tbtns57 button:disabled{opacity:.45}
.tend57{position:absolute;inset:0;z-index:5;display:flex;align-items:center;justify-content:center;background:rgba(6,7,5,.72);padding:20px}
.te57{width:100%;max-width:380px;background:#14150f;border:1px solid rgba(226,191,99,.55);border-radius:18px;padding:22px;text-align:center;box-shadow:0 20px 60px rgba(0,0,0,.7)}
.te57 .tek57{font-family:'Barlow Condensed',sans-serif;letter-spacing:.16em;font-size:12px;color:#e2bf63}.te57 h2{font-family:'Saira Stencil One',sans-serif;font-size:30px;margin:6px 0}.te57.b2 h2{color:#9fd27a}.te57.b0 h2{color:#ff7a62}
.tst57{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:14px 0}.tst57 div{background:rgba(255,255,255,.05);border-radius:10px;padding:8px}.tst57 b{display:block;font-size:20px}.tst57 i{font-style:normal;font-size:11px;opacity:.75}
.te57 .btn{width:100%}
`;document.head.appendChild(st)})();
if(typeof i18Add==='function')i18Add(`Harekât yöntemi|Operation method|作戦方式|Método de operación|Méthode d'opération|Einsatzmethode
Kararla yönet ya da birliğini haritada kendin komuta et.|Lead by decisions or command your unit on the map yourself.|判断で指揮するか、地図上で部隊を自ら指揮しよう。|Dirige con decisiones o comanda tu unidad en el mapa.|Dirige par décisions ou commande ton unité sur la carte.|Führe per Entscheidung oder befehlige deine Einheit selbst auf der Karte.
Kararla yönet|Lead by decisions|判断で指揮|Dirigir con decisiones|Diriger par décisions|Per Entscheidung führen
🎮 Harekâtı elle oyna|🎮 Play the operation manually|🎮 作戦を手動でプレイ|🎮 Jugar la operación manualmente|🎮 Jouer l'opération manuellement|🎮 Einsatz manuell spielen
🎮 Kalan aşamaları elle oyna|🎮 Play remaining stages manually|🎮 残りを手動でプレイ|🎮 Jugar las fases restantes|🎮 Jouer les étapes restantes|🎮 Restliche Phasen manuell spielen
TAKTİK KUMANDA|TACTICAL COMMAND|戦術指揮|MANDO TÁCTICO|COMMANDEMENT TACTIQUE|TAKTISCHES KOMMANDO
Birimine dokun, sonra haritada hedefe dokun. Kırmızı işaretli hedefleri yok et.|Tap your unit, then tap a target on the map. Destroy the red-marked targets.|部隊をタップし、地図上の目標をタップ。赤い目標を破壊せよ。|Toca tu unidad y luego un objetivo en el mapa. Destruye los objetivos rojos.|Touche ton unité puis une cible sur la carte. Détruis les cibles rouges.|Tippe deine Einheit, dann ein Ziel auf der Karte. Zerstöre die roten Ziele.
ATEŞ|FIRE|射撃|FUEGO|FEU|FEUER
Yaylım|Volley|一斉射撃|Andanada|Salve|Salve
SİPER|COVER|遮蔽|CUBRIRSE|COUVERT|DECKUNG
Korun|Take cover|身を守る|Protegerse|Se protéger|In Deckung
DESTEK|SUPPORT|支援|APOYO|SOUTIEN|UNTERSTÜTZUNG
GERİ ÇEKİL|WITHDRAW|撤退|RETIRADA|REPLI|RÜCKZUG
Harekâtı bitir|End operation|作戦終了|Terminar operación|Terminer l'opération|Einsatz beenden
Emin misin? Tekrar dokun|Sure? Tap again|本当に？もう一度タップ|¿Seguro? Toca otra vez|Sûr ? Touche encore|Sicher? Erneut tippen
Tümü|All|全部隊|Todos|Tous|Alle
HAREKÂT BAŞARISIZ|OPERATION FAILED|作戦失敗|OPERACIÓN FALLIDA|OPÉRATION ÉCHOUÉE|EINSATZ GESCHEITERT
KISMİ BAŞARI|PARTIAL SUCCESS|部分的成功|ÉXITO PARCIAL|SUCCÈS PARTIEL|TEILERFOLG
HEDEF ALINDI|TARGET SECURED|目標確保|OBJETIVO TOMADO|OBJECTIF PRIS|ZIEL GESICHERT
Tüm hedefler imha edildi.|All targets destroyed.|全目標を破壊した。|Todos los objetivos destruidos.|Toutes les cibles détruites.|Alle Ziele zerstört.
Süre doldu.|Time is up.|時間切れ。|Se acabó el tiempo.|Temps écoulé.|Zeit abgelaufen.
Birlik geri çekildi.|The unit withdrew.|部隊は撤退した。|La unidad se retiró.|L'unité s'est repliée.|Die Einheit zog sich zurück.
Birlik ağır kayıp verdi.|The unit took heavy losses.|部隊は大損害を受けた。|La unidad sufrió grandes bajas.|L'unité a subi de lourdes pertes.|Die Einheit erlitt schwere Verluste.
Düşman unsuru|Enemy units|敵部隊|Unidades enemigas|Unités ennemies|Feindeinheiten
Hedef|Target|目標|Objetivo|Cible|Ziel
Birlik gücü|Unit strength|部隊戦力|Fuerza de la unidad|Force de l'unité|Einheitsstärke
Süre|Time|時間|Tiempo|Temps|Zeit
Harekât raporunu gör|View operation report|作戦報告を見る|Ver informe|Voir le rapport|Einsatzbericht ansehen
Fırkateyn|Frigate|フリゲート|Fragata|Frégate|Fregatte
Hücumbot|Assault boat|強襲艇|Lancha de asalto|Vedette d'assaut|Sturmboot
Tank|Tank|戦車|Tanque|Char|Panzer
Zırhlı araç|Armoured vehicle|装甲車|Vehículo blindado|Blindé|Panzerwagen
Tim|Team|チーム|Equipo|Équipe|Trupp
Jet|Jet|ジェット機|Caza|Chasseur|Jet
Helikopter|Helicopter|ヘリコプター|Helicóptero|Hélicoptère|Hubschrauber
Ateş desteği|Fire support|火力支援|Apoyo de fuego|Appui-feu|Feuerunterstützung
Topçu atışı|Artillery strike|砲撃|Ataque de artillería|Frappe d'artillerie|Artillerieschlag
İHA vuruşu|Drone strike|ドローン攻撃|Ataque con dron|Frappe de drone|Drohnenschlag
Hava taarruzu|Air strike|空爆|Ataque aéreo|Frappe aérienne|Luftschlag
Deniz top atışı|Naval gunfire|艦砲射撃|Fuego naval|Tir naval|Schiffsartillerie`);
