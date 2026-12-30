/* =====================================================================
   v71 · 1.1.27 · Yorumlardan gelen istekler
   1) Rütbeye göre olaylar: üst rütbede er/koğuş olayları gelmez,
      üst subay/general ve devlet zirvesine özel olaylar gelir.
      General ve üstünde koğuş yerine kurmay heyeti.
   2) Telsiz: taktik kumanda ve 3D çatışmada birliğe telsizle emir.
   3) Deniz Kuvvetleri: harekât kıyı şehrinde geçer.
   4) Harekât çeşitliliği: en uzun süredir oynanmayan görev önce gelir.
   ===================================================================== */

/* ---------- 1) RÜTBEYE GÖRE OLAYLAR ---------- */
(function(){
 /* v48 bunların 11–17 arası komutan sürümlerini veriyor; devlet zirvesinde hiç gelmesin */
 const LOW={'Koğuşta provokasyon':18,'Yağmurda talim':18,'Birlikler arası atış yarışması':18,'Koğuş arkadaşı':18,'Gece alarmı':18,'Sürpriz teftiş':18,'Takdir':18,'Bayram izni':18,'Silah bakım denetimi':18};
 if(typeof EV!=='undefined')EV.forEach(e=>{const s=String(e.f0||e.f);for(const t in LOW){if(s.includes("ti:'"+t+"'")){const lim=LOW[t],c0=e.c;e.c=()=>S.rank<lim&&c0();break}}});
 const tr=n=>()=>{S.trust=clamp(S.trust+n)};
 const HI=[
  ['Kurmay toplantısı','Haftalık kurmay toplantısında iki albayın harekât planları çatıştı. Son söz sende.',[['Planları birleştir, iki ekibi ortak çalıştır',{lider:2,strat:1}],['Daha cesur planı seç',{strat:2,hirs:2}]]],
  ['Şehit ailesi ziyareti','Birliğinden bir askerin ailesini ziyaret ettin. Babası elini sıkıp uzun süre bırakmadı.',[['Aileye her zaman ulaşabilecekleri bir numara bırak',{mental:-3,lider:2},tr(3)],['Kısa tut, duygularının seni dağıtmasına izin verme',{mental:-6,disiplin:1}]]],
  ['Basına sızan rapor','Bir gazete, karargâhındaki bir tatbikat raporunu yayımladı. Bilgi içeriden çıkmış olmalı.',[['Sessiz bir iç soruşturma başlat',{strat:2}],['Basın açıklaması yap, şeffaf ol',{lider:2,mental:-2}]]],
  ['Sınır karakolu teftişi','Helikopterle uzak bir sınır karakoluna indin. Askerler seni görünce toparlandı, ama erzak deposu yarı boş.',[['Lojistik komutanını hemen ara, sorunu bugün çöz',{lider:2},tr(4)],['Askerlerle birlikte yemek ye, dertlerini dinle',{mental:5,lider:1}]]],
  ['Yabancı askerî heyet','Müttefik bir ülkenin generalleri ortak tatbikat önerisiyle karargâhına geldi.',[['Kabul et, ayrıntıları kurmaylar çalışsın',{strat:1,lider:1}],['Önce kendi hazırlığımızı tamamlayalım',{disiplin:2}]]],
  ['Bütçe kesintisi','Bakanlık, komutanlığının bütçesinden yüzde on kesinti istiyor.',[['Tatbikatlardan kıs, teçhizata dokunma',{strat:2}],['Başkente git, kesintiye itiraz et',{hirs:3,lider:1}]]],
  ['Gece brifingi','Saat 02:40\'ta istihbarat başkanı aradı: sınırın ötesinde olağan dışı bir telsiz trafiği var.',[['Birlikleri teyakkuza al',{disiplin:2},()=>{S.fatigue=clamp(S.fatigue+8)}],['İzlemeye devam edin, panik yok',{strat:2}]]],
  ['Genç subayın raporu','Bir teğmen, birliğindeki bir yolsuzluğu doğrudan sana yazdı. Komuta zincirini atladığı için ona kızanlar var.',[['Teğmeni koru, iddiayı soruştur',{lider:2,disiplin:1},tr(2)],['Raporu komuta zincirine geri gönder',{disiplin:2,mental:-2}]]],
 ];
 const TOP=[
  ['Kabine krizi','Savunma ve maliye bakanları toplantıda birbirine girdi. İkisi de senden destek bekliyor.',[['Savunmadan yana ol',{hirs:2,strat:1}],['İkisini de dinle, orta yol bul',{lider:3}]]],
  ['Uluslararası zirve','Bir uluslararası zirvede yabancı bir lider kameraların önünde ülkeni eleştirdi.',[['Sakin ama sert bir cevap ver',{lider:2,disiplin:1}],['Görmezden gel, ikili görüşmede konuş',{strat:2}]]],
  ['Şehit cenazesi','Sınırda iki asker şehit oldu. Cenaze törenine katılıp katılmayacağın soruluyor.',[['Törene katıl, ailelerle tek tek görüş',{mental:-5,lider:3}],['Bir bakanı gönder, sen kriz masasında kal',{strat:2,mental:-2}]]],
  ['Darbe söylentisi','İstihbarat, bazı üst rütbeli subayların gizli toplantılar yaptığını bildirdi.',[['Sessizce izlemeye al',{strat:2}],['İsimleri derhal görevden al',{hirs:3,disiplin:1}]]],
  ['Canlı yayında soru','Canlı yayında bir gazeteci sınır ötesi harekâtların maliyetini sordu.',[['Rakamları açıkça paylaş',{lider:2}],['Güvenlik gerekçesiyle ayrıntı verme',{disiplin:2,mental:-1}]]],
  ['Savunma sanayii projesi','Yerli insansız hava aracı projesi için ek bütçe isteniyor.',[['Onayla, yerli üretim önceliğimiz',{strat:2,hirs:1}],['Önce test sonuçlarını görelim',{disiplin:2}]]],
  ['Gece yarısı telefonu','Gece yarısı komşu ülkenin lideri seni aradı. Sınırdaki gerginliği düşürmek istiyor.',[['Görüşmeyi kabul et, kanal açık kalsın',{lider:2,mental:3}],['Önce somut bir adım atsınlar',{hirs:2,strat:1}]]],
  ['Bayram ziyareti','Bayramda sınır birliklerini ziyaret ettin ve askerlerle aynı sofraya oturdun.',null,{mental:8,lider:1}],
 ];
 const mk=(L,cond)=>L.forEach(([ti,b,ch,e])=>EV.push({c:cond,f:()=>(ch?{ti,body:'<p>'+b+'</p>',ch}:{ti,body:'<p>'+b+'</p>',e})}));
 if(typeof EV!=='undefined'){mk(HI,()=>S.rank>=11&&S.rank<18);mk(TOP,()=>S.rank>=18);}
})();

/* yemekhane/koğuş planları subaydan sonra gelmez */
if(typeof kplanEvent==='function'){const _kp=kplanEvent;kplanEvent=function(){if(S&&S.rank>=8)return;return _kp.apply(this,arguments)}}

/* General ve üstü: koğuş yerine kurmay heyeti */
const KUR71=[['yemek','Kurmay yemeği','Ruh hali · Liderlik',800],['ziyaret','Birlik ziyareti','Güven · Ruh hali',0],['harp','Harp oyunu oturumu','Strateji +',0],['kosu','Sabah koşusu','Güç · Dayanıklılık',0]];
{const _lk=lifeKogus;lifeKogus=function(){if(!S||S.rank<14)return _lk.apply(this,arguments);S.kd=S.kd||{};
 return `<div class="card hero"><div class="sec-h"><h2>Kurmay heyetin</h2></div><p class="small muted">Artık koğuşun değil, kurmay heyetin var. Onlarla geçirdiğin zaman stratejini, liderliğini ve birliklerin sana güvenini etkiler.</p></div>
 <div class="sec-t">Kurmay etkinlikleri · 1 eylem</div><div class="tiles">${KUR71.map(([k,n,d,c])=>`<button class="tile" data-a="kog" data-v="k71${k}|0" ${S.kd['k71'+k]===S.day||(c&&S.money<c)?'disabled':''}><b>${esc(n)}</b><small>${esc(d)}${c?' · '+money(c):''}</small></button>`).join('')}</div>`}}
{const _ka=kogusAct;kogusAct=function(v){const a=String(v).split('|')[0];if(!a.startsWith('k71'))return _ka.apply(this,arguments);
 S.kd=S.kd||{};if(S.kd[a]===S.day)return toast('Bunu bugün zaten yaptın.');const k=a.slice(3);const it=KUR71.find(x=>x[0]===k);if(!it)return;if(it[3]&&S.money<it[3])return toast('Paran yetmiyor.');if(!useAP())return;S.kd[a]=S.day;
 if(k==='yemek'){S.money-=it[3];addSt('mental',4);addSt('lider',.6);toast('Kurmaylarınla uzun bir akşam yemeği. Masada ilk kez açık açık konuşuldu.')}
 else if(k==='ziyaret'){S.trust=clamp(S.trust+3);addSt('mental',2);S.fatigue=clamp(S.fatigue+8);toast('Habersiz bir birlik ziyareti. Askerlerin gözündeki şaşkınlık ve gurur görülmeye değerdi.')}
 else if(k==='harp'){addSt('strat',1);S.fatigue=clamp(S.fatigue+4);toast('Harita masasında üç senaryo oynadınız. Zayıf noktaları önceden gördün.')}
 else if(k==='kosu'){addSt('guc',.6);addSt('dayan',.6);S.fatigue=clamp(S.fatigue+6);toast('Muhafız timiyle sabah koşusu. Rütbe değişse de nefes aynı.')}
 save();render()}}

/* ---------- 2) TELSİZ ---------- */
const RD71={
 tac:[['moral','Moral konuşması','Birlik hasarı +%25 · 15 sn',35],['baski','Baskı ateşi','Düşman ateşi yavaşlar · 10 sn',30],['kanat','Yandan dolaş','Seçili birlikler hedefi yandan sarar',25],['kesif','Keşif raporu','Hedefler işaretlenir · hasar +%15',40],['sihhiye','Sıhhiye!','Birliklere %25 can · 1 kez',0],['teslim','Düşmana: Teslim ol!','Zayıflamış düşman teslim olabilir',45]],
 fps:[['moral','Moral konuşması','Tim hasarı +%60 · 15 sn',35],['havan','Havan desteği','Hattaki düşmanlara üç atım · hat başına 1',0],['sihhiye','Sıhhiye!','Can +40 · 1 kez',0],['teslim','Düşmana: Teslim ol!','Zayıflamış düşman teslim olabilir',40]],
 L:{moral:['Herkes beni dinlesin! Bu hattı geri vermiyoruz. Yanınızdayım!','Emredersiniz komutanım! Sonuna kadar!'],
  baski:['Tüm birlikler, hedefe baskı ateşi! Başlarını kaldırmasınlar!','Anlaşıldı, baskı ateşi açılıyor!'],
  kanat:['Seçili birlikler yandan dolaşsın, hedefi yandan sarın!','Anlaşıldı, yan tarafa kayıyoruz.'],
  kesif:['Keşif, hedeflerin yerini teyit edin!','Hedefler işaretlendi komutanım, koordinatlar sizde.'],
  sihhiye:['Sıhhiye! Yaralıları hemen geri taşıyın!','Sıhhiye yolda, yaralılar toplanıyor.'],
  havan:['Havan ekibi, önümüzdeki hatta üç atım ateş!','Anlaşıldı, mermiler yolda!'],
  teslim:['Düşman birliklerine! Kuşatıldınız, silahları bırakın!','Ateş etmeyin! Teslim oluyoruz!','Teslim olmayacağız!']}
};
const SND71=(function(){let ctx=null,nb=null;const on=()=>{try{return localStorage.getItem('by_music')!=='0'}catch(e){return true}};
 function init(){if(ctx||!on())return;try{ctx=new (window.AudioContext||window.webkitAudioContext)();nb=ctx.createBuffer(1,ctx.sampleRate*.5,ctx.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}catch(e){ctx=null}}
 function cr(dur,v){init();if(!ctx)return;try{const t=ctx.currentTime,s=ctx.createBufferSource();s.buffer=nb;const f=ctx.createBiquadFilter();f.type='bandpass';f.frequency.value=1700;f.Q.value=1.2;const g=ctx.createGain();g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(f);f.connect(g);g.connect(ctx.destination);s.start(t);s.stop(t+dur+.02)}catch(e){}}
 function beep(){init();if(!ctx)return;try{const t=ctx.currentTime,o=ctx.createOscillator(),g=ctx.createGain();o.type='square';o.frequency.value=1250;g.gain.setValueAtTime(.05,t);g.gain.exponentialRampToValueAtTime(.0001,t+.09);o.connect(g);g.connect(ctx.destination);o.start(t);o.stop(t+.1)}catch(e){}}
 return {key(){beep();cr(.22,.18)},rx(){cr(.3,.14);setTimeout(beep,260)}}})();
function rdT71(s){try{return (typeof tr1==='function'&&typeof LANG!=='undefined'&&LANG!=='tr')?(tr1(s,['tr','en','ja','es','fr','de'].indexOf(LANG))||s):s}catch(e){return s}}
function rdSay71(host,who,txt,who2,txt2){let el=host.querySelector('.rds71');if(!el){el=document.createElement('div');el.className='rds71';host.appendChild(el)}
 clearTimeout(el._t);clearTimeout(el._t2);SND71.key();el.innerHTML=`<div><b>${esc(rdT71(who))}:</b> ${esc(rdT71(txt))}</div>`;el.classList.add('on');
 if(txt2)el._t2=setTimeout(()=>{SND71.rx();el.innerHTML+=`<div class="r2"><b>${esc(rdT71(who2))}:</b> ${esc(rdT71(txt2))}</div>`},1100);
 el._t=setTimeout(()=>el.classList.remove('on'),txt2?4600:3200)}
function rdPanel71(host,mode,g){let p=host.querySelector('.rdp71');if(p){p.remove();return}
 p=document.createElement('div');p.className='rdp71';const L=RD71[mode];
 p.innerHTML=`<div class="rdh71"><b>TELSİZ</b><button class="rdx71" data-rx="1">✕</button></div>`+L.map(([k,n,d])=>`<button class="rdc71" data-rc="${k}"><b>${esc(rdT71(n))}</b><i>${esc(rdT71(d))}</i><s class="rdcd71" data-cd="${k}"></s></button>`).join('');
 host.appendChild(p);SND71.key();
 p.addEventListener('click',e=>{if(e.target.closest('[data-rx]')){p.remove();return}const b=e.target.closest('[data-rc]');if(!b||b.disabled)return;(mode==='tac'?rdTac71:rdFps71)(b.dataset.rc,host,g);rdRefresh71(host,mode,g);setTimeout(()=>{const q=host.querySelector('.rdp71');if(q)q.remove()},350)});
 rdRefresh71(host,mode,g)}
function rdRefresh71(host,mode,g){const p=host.querySelector('.rdp71');if(!p||!g)return;g.rd=g.rd||{cd:{},used:{}};
 RD71[mode].forEach(([k,n,d,cd])=>{const b=p.querySelector(`[data-rc="${k}"]`);const s=p.querySelector(`[data-cd="${k}"]`);if(!b)return;const left=g.rd.cd[k]||0;const used=(cd===0)&&g.rd.used[k];
  b.disabled=!!(left>0||used);if(s)s.textContent=used?rdT71('Kullanıldı'):left>0?Math.ceil(left)+' sn':rdT71('Hazır')})}
function rdTick71(g,dt){if(!g||!g.rd)return;const c=g.rd.cd;for(const k in c){c[k]=Math.max(0,c[k]-dt)}const B=g.rd.b||(g.rd.b={});for(const k in B)B[k]=Math.max(0,B[k]-dt)}

/* taktik kumanda */
function rdTac71(k,host,g){g.rd=g.rd||{cd:{},used:{}};const def=RD71.tac.find(x=>x[0]===k);if(def[3])g.rd.cd[k]=def[3];else g.rd.used[k]=1;const B=g.rd.b||(g.rd.b={});const Lx=RD71.L[k];
 const alive=g.own.filter(u=>u.hp>0),foes=g.foe.filter(u=>u.hp>0);
 if(k==='moral')B.moral=15;
 if(k==='baski')B.baski=10;
 if(k==='kesif'){B.kesif=12;[0,800,1600].forEach(ms=>setTimeout(()=>{if(G57===g)foes.filter(u=>u.d.obj&&u.hp>0).forEach(u=>g.marks.push({x:u.x,y:u.y,t:.8,k:'atk'}))},ms))}
 if(k==='sihhiye')alive.forEach(u=>{u.hp=Math.min(u.mx,u.hp+u.mx*.25);g.fx.push({k:'txt',x:u.x,y:u.y,t:1.2,v:'+'+Math.round(u.mx*.25)})});
 if(k==='kanat'){const sel=alive.filter(u=>u.sel&&u.d.d!=='air');const grp=sel.length?sel:alive.filter(u=>u.d.d!=='air');const obj=foes.find(u=>u.d.obj)||foes[0];
  if(obj)grp.forEach((u,i)=>{const side=u.x<obj.x?-1:1;u.tx=Math.max(.05,Math.min(.95,obj.x+side*(.17+i*.03)));u.ty=Math.max(.05,Math.min(.95,obj.y+.06));u.tgt=null;u.hide=0;u.fl71=10});
  if(obj)g.marks.push({x:obj.x,y:obj.y+.06,t:.8,k:'mv'})}
 if(k==='teslim'){const oh=alive.reduce((a,u)=>a+u.hp,0),fh=foes.reduce((a,u)=>a+u.hp,0)||1;const p=Math.max(.1,Math.min(.8,oh/(oh+fh)*1.2-.15));
  const weak=foes.filter(u=>!u.d.obj&&u.hp<u.mx*.55);let n=0;weak.forEach(u=>{if(Math.random()<p){u.hp=0;n++;g.fx.push({k:'txt',x:u.x,y:u.y,t:1.8,v:'TESLİM OLDU'})}});
  if(n){rdSay71(host,'KOMUTAN',Lx[0],'DÜŞMAN',Lx[1]);return}B.enr=8;rdSay71(host,'KOMUTAN',Lx[0],'DÜŞMAN',Lx[2]);return}
 rdSay71(host,'KOMUTAN',Lx[0],'TİM',Lx[1])}
if(typeof tacUI57==='function'){
 const _ui=tacUI57;tacUI57=function(){_ui.apply(this,arguments);const el=document.getElementById('tac57');if(!el)return;const bt=el.querySelector('.tbtns57');if(!bt)return;
  bt.classList.add('t5');const b=document.createElement('button');b.id='tb_rd71';b.innerHTML='<b>TELSİZ</b><i>'+esc(rdT71('Emir ver'))+'</i>';bt.insertBefore(b,bt.querySelector('#tb_ret'));
  b.addEventListener('click',e=>{e.stopPropagation();rdPanel71(el,'tac',G57)})};
 const _sh=tacShoot57;tacShoot57=function(u,e,mul){_sh.apply(this,arguments);const g=G57;if(!g||!g.rd||!g.rd.b)return;const B=g.rd.b;const p=g.pr[g.pr.length-1];if(!p)return;
  if(u.own){if(B.moral>0)p.dmg*=1.25;if(B.kesif>0)p.dmg*=1.15}else if(B.enr>0)p.dmg*=1.1};
 const _up=tacUpd57;tacUpd57=function(dt){const g=G57;if(g&&g.rd){rdTick71(g,dt);const B=g.rd.b||{};if(B.baski>0)g.foe.forEach(u=>{if(u.hp>0)u.cd+=dt*.55});
   if(!g._rdr||(g._rdr-=dt)<=0){g._rdr=.5;const el=document.getElementById('tac57');if(el)rdRefresh71(el,'tac',g)}}
  const r=_up.apply(this,arguments);const g2=G57;
  if(g2&&!g2.done)g2.own.forEach(u=>{if(u.fl71>0){u.fl71-=dt;if(u.hp>0&&u.tx!=null&&!u.hide){const dx=u.tx-u.x,dy=u.ty-u.y,l=Math.hypot(dx,dy)||1;const s=u.d.spd*dt*.9;u.x+=dx/l*Math.min(s,l);u.y+=dy/l*Math.min(s,l)}}});
  return r};
}

/* 3D çatışma */
function rdFps71(k,host,g){g.rd=g.rd||{cd:{},used:{}};const def=RD71.fps.find(x=>x[0]===k);const Lx=RD71.L[k];const B=g.rd.b||(g.rd.b={});
 if(k==='havan'){if(g.rd.hv===g.stage)return;g.rd.hv=g.stage}else if(def[3])g.rd.cd[k]=def[3];else g.rd.used[k]=1;
 if(k==='moral'){B.moral=15;g.hp=Math.min(100,g.hp+10)}
 if(k==='sihhiye')g.hp=Math.min(100,g.hp+40);
 if(k==='havan'){setTimeout(()=>{const G=F58;if(!G||G.done)return;const L=G.en.filter(e=>e.hp>0).slice(0,3);L.forEach((e,i)=>setTimeout(()=>{if(F58&&e.hp>0){try{SND58.boom()}catch(_){}G.shake=Math.max(G.shake||0,.8);fpsTeamDmg58(e,e.d&&e.d.kind==='veh'?e.hp*.6:e.hp+1,0)}},i*420))},2200)}
 if(k==='teslim'){const al=g.en.filter(e=>e.hp>0&&!(e.d&&(e.d.kind==='veh'||e.d.boss)));const p=Math.max(.15,Math.min(.75,g.hp/100*.6+(g.tk||0)*.03));let n=0;
  al.forEach(e=>{const mx=(e.d&&e.d.hp)||e.mx||100;if(e.hp<mx*.75&&Math.random()<p&&n<2){n++;fpsTeamDmg58(e,e.hp+1,0);g.toast={s:rdT71('TESLİM OLDU'),t:1.6}}});
  if(!n&&al.length&&Math.random()<p*.6){const e=al[0];fpsTeamDmg58(e,e.hp+1,0);n=1;g.toast={s:rdT71('TESLİM OLDU'),t:1.6}}
  rdSay71(host,'KOMUTAN',Lx[0],'DÜŞMAN',n?Lx[1]:Lx[2]);return}
 rdSay71(host,'KOMUTAN',Lx[0],'TİM',Lx[1])}
if(typeof fpsUI58==='function'){
 const _fu=fpsUI58;fpsUI58=function(){_fu.apply(this,arguments);const st=document.getElementById('fpsr58');if(!st)return;const b=document.createElement('button');b.id='frd71';b.className='fsm58 frd71';b.innerHTML='<b>TELSİZ</b><i>'+esc(rdT71('Emir ver'))+'</i>';st.appendChild(b);
  b.addEventListener('click',e=>{e.stopPropagation();rdPanel71(st,'fps',F58)})};
 const _td=fpsTeamDmg58;fpsTeamDmg58=function(e,dm,head){const g=F58;if(g&&g.rd&&g.rd.b&&g.rd.b.moral>0)dm*=1.6;return _td.call(this,e,dm,head)};
 const _fp=fpsUpd58;fpsUpd58=function(dt){const g=F58;if(g&&g.rd){rdTick71(g,dt);if(!g._rdr||(g._rdr-=dt)<=0){g._rdr=.5;const st=document.getElementById('fpsr58');if(st)rdRefresh71(st,'fps',g)}}return _fp.apply(this,arguments)};
}
(function(){const css=`.tbtns57.t5{grid-template-columns:repeat(5,1fr)}.tbtns57.t5 button b{font-size:13px;letter-spacing:.06em}
#tb_rd71{border-color:rgba(143,209,106,.6)}
.rdp71{position:absolute;z-index:6;right:10px;bottom:calc(env(safe-area-inset-bottom,0px) + 118px);width:min(330px,calc(100% - 20px));max-height:70%;overflow:auto;background:rgba(10,12,8,.94);border:1px solid rgba(143,209,106,.5);border-radius:14px;padding:8px;display:flex;flex-direction:column;gap:6px;box-shadow:0 8px 30px rgba(0,0,0,.6)}
.fps58 .rdp71{bottom:60px;right:calc(max(16px,env(safe-area-inset-right,0px)) + 196px);width:300px;max-height:calc(100% - 70px)}
.rdh71{display:flex;align-items:center;justify-content:space-between;padding:2px 4px}.rdh71 b{font-family:'Barlow Condensed',sans-serif;letter-spacing:.16em;color:#8fd16a}
.rdx71{background:none;border:0;color:inherit;font-size:16px;padding:2px 8px}
.rdc71{position:relative;text-align:left;padding:8px 10px;border-radius:10px;border:1px solid rgba(243,234,210,.18);background:rgba(28,29,22,.92);color:inherit}
.rdc71 b{display:block;font-size:14px}.rdc71 i{display:block;font-style:normal;font-size:11px;opacity:.7;margin-top:1px}
.rdc71 s{position:absolute;right:10px;top:9px;text-decoration:none;font-size:11px;color:#8fd16a}.rdc71:disabled{opacity:.45}.rdc71:disabled s{color:#e2bf63}
.rds71{position:absolute;z-index:7;left:50%;top:calc(env(safe-area-inset-top,0px) + 64px);transform:translate(-50%,-8px);width:min(520px,calc(100% - 24px));background:rgba(8,10,6,.9);border-left:3px solid #8fd16a;border-radius:8px;padding:8px 12px;font-size:13px;opacity:0;transition:opacity .25s,transform .25s;pointer-events:none}
.rds71.on{opacity:1;transform:translate(-50%,0)}.rds71 b{color:#8fd16a;font-family:'Barlow Condensed',sans-serif;letter-spacing:.08em}.rds71 .r2{margin-top:4px}.rds71 .r2 b{color:#e2bf63}
.fps58 .rds71{top:54px}
.frd71{right:calc(max(16px,env(safe-area-inset-right,0px)) + 116px);bottom:174px;border-color:rgba(143,209,106,.6)}`;
 try{const s=document.createElement('style');s.textContent=css;document.head.appendChild(s)}catch(e){}})();

/* ---------- 3) DENİZ KUVVETLERİ: KIYI ŞEHİRLERİ ---------- */
const KIYI71={TR:['İstanbul','İzmir','Antalya','Trabzon'],ABD:['New York','Houston','Los Angeles','Seattle','Norfolk'],RUS:['St. Petersburg','Murmansk','Rostov','Vladivostok'],CIN:['Şanghay','Guangzhou'],ALM:['Hamburg','Kiel'],
 IGB:['Londra','Glasgow','Edinburgh','Cardiff','Belfast','Plymouth','Newcastle','Aberdeen'],FRA:['Marsilya','Brest','Bordeaux','Nantes','Toulon'],JPN:['Tokyo','Osaka','Nagoya','Sapporo','Fukuoka','Hiroşima','Sendai','Niigata','Kagoşima'],
 PAK:['Karaçi','Gwadar'],ISR:['Tel Aviv (Kirya)','Hayfa','Eilat','Aşdod'],ITA:['Napoli','Venedik','Bari','Palermo','Cagliari','La Spezia'],SUR:['Lazkiye','Tartus'],AZE:['Bakü','Sumgayıt','Lenkeran']};
if(typeof threatInfo==='function'){const _ti=threatInfo;threatInfo=function(){const r=_ti.apply(this,arguments);try{if(B().k!=='deniz')return r;
  const coast=n=>(KIYI71[n]||[]);const isC=(n,c)=>coast(n).includes(c[0]);
  if(isC(r.cn,r.city))return r;
  let cn=r.cn;if(!coast(cn).length){cn=S.nation;r.saha='yurtici'}if(!coast(cn).length)return r;
  const C=NAT[cn].cities.filter(c=>isC(cn,c));const fresh=C.filter(c=>!(S.citySeen||[]).includes(c[0]));const city=pick(fresh.length?fresh:C);
  r.cn=cn;r.city=city;r.th=[city[0]+' açıkları',city[1]+(R()-.5)*.6,city[2]+(R()-.5)*.6];if(r.saha!=='yurtici')r.th=[NAT[cn].n+' kıyıları',city[1]+(R()-.5)*.6,city[2]+(R()-.5)*.6];
  S.citySeen=[...(S.citySeen||[]).filter(x=>x!==r.city[0]),city[0]].slice(-5)}catch(e){}return r}}

/* ---------- 4) HAREKÂT ÇEŞİTLİLİĞİ ---------- */
if(typeof pickOp==='function'){const _po=pickOp;pickOp=function(){if(!S)return _po.apply(this,arguments);
 try{const H=S.opHist=S.opHist||(S.opSeen||[]).slice();const t=T(),k=B().k;let pool=OPS.filter(o=>o.k.includes(k)&&t>=o.t[0]&&t<=o.t[1]);if(!pool.length)pool=OPS.filter(o=>t>=o.t[0]&&t<=o.t[1]);
  const last=id=>{const i=H.lastIndexOf(id);return i<0?-1:i};const ord=pool.slice().sort((a,b)=>last(a.id)-last(b.id));const keep=Math.max(1,Math.ceil(ord.length/2));
  S.opSeen=ord.slice(keep).map(o=>o.id)}catch(e){}
 const r=_po.apply(this,arguments);
 try{if(S.op&&S.op.id){S.opHist=[...(S.opHist||[]).filter(x=>x!==S.op.id),S.op.id].slice(-60)}}catch(e){}
 /* zincir harekâtı da kıyıda geçsin */
 try{const o=S.op;if(o&&B().k==='deniz'&&o.city&&KIYI71[o.cn]&&!KIYI71[o.cn].includes(o.city[0])){const C=NAT[o.cn].cities.filter(c=>KIYI71[o.cn].includes(c[0]));if(C.length){const c=pick(C);o.city=c;o.thr=[(o.cn===S.nation?c[0]+' açıkları':NAT[o.cn].n+' kıyıları'),c[1]+(R()-.5)*.6,c[2]+(R()-.5)*.6]}}}catch(e){}
 return r}}

i18Add(`
Kurmay toplantısı|Staff meeting|幕僚会議|Reunión del Estado Mayor|Réunion d'état-major|Stabsbesprechung
Haftalık kurmay toplantısında iki albayın harekât planları çatıştı. Son söz sende.|At the weekly staff meeting, two colonels' operation plans clashed. The final word is yours.|週例の幕僚会議で、二人の大佐の作戦計画が対立した。最終判断は君に委ねられている。|En la reunión semanal del Estado Mayor chocaron los planes de dos coroneles. La última palabra es tuya.|Lors de la réunion hebdomadaire d'état-major, les plans de deux colonels se sont opposés. Le dernier mot te revient.|In der wöchentlichen Stabsbesprechung prallten die Einsatzpläne zweier Oberste aufeinander. Das letzte Wort hast du.
Planları birleştir, iki ekibi ortak çalıştır|Merge the plans and make both teams work together|計画を統合し、両チームを協力させる|Combina los planes y haz que ambos equipos trabajen juntos|Fusionne les plans et fais travailler les deux équipes ensemble|Pläne zusammenführen, beide Teams gemeinsam arbeiten lassen
Daha cesur planı seç|Choose the bolder plan|より大胆な計画を選ぶ|Elige el plan más audaz|Choisis le plan le plus audacieux|Den kühneren Plan wählen
Şehit ailesi ziyareti|Visiting a fallen soldier's family|戦死者の遺族を訪問|Visita a la familia de un caído|Visite à la famille d'un soldat tombé|Besuch bei der Familie eines Gefallenen
Birliğinden bir askerin ailesini ziyaret ettin. Babası elini sıkıp uzun süre bırakmadı.|You visited the family of a soldier from your unit. His father shook your hand and held on for a long time.|部隊の兵士の遺族を訪ねた。父親は君の手を握り、長い間離さなかった。|Visitaste a la familia de un soldado de tu unidad. Su padre te estrechó la mano y no la soltó en mucho rato.|Tu as rendu visite à la famille d'un soldat de ton unité. Son père t'a serré la main longtemps sans la lâcher.|Du hast die Familie eines Soldaten deiner Einheit besucht. Sein Vater drückte dir die Hand und ließ sie lange nicht los.
Aileye her zaman ulaşabilecekleri bir numara bırak|Leave the family a number they can always reach|いつでも連絡できる番号を家族に渡す|Deja a la familia un número al que siempre puedan llamar|Laisse à la famille un numéro qu'elle pourra toujours joindre|Der Familie eine Nummer geben, unter der sie dich immer erreicht
Kısa tut, duygularının seni dağıtmasına izin verme|Keep it short; don't let your emotions break you|手短に済ませ、感情に飲まれないようにする|Sé breve; no dejes que las emociones te desarmen|Fais court ; ne laisse pas tes émotions te submerger|Kurz halten, die Gefühle nicht überhandnehmen lassen
Basına sızan rapor|Report leaked to the press|報道に漏れた報告書|Informe filtrado a la prensa|Rapport divulgué à la presse|An die Presse durchgesickerter Bericht
Bir gazete, karargâhındaki bir tatbikat raporunu yayımladı. Bilgi içeriden çıkmış olmalı.|A newspaper published an exercise report from your headquarters. The leak must have come from inside.|ある新聞が君の司令部の演習報告を掲載した。情報は内部から漏れたに違いない。|Un periódico publicó un informe de maniobras de tu cuartel general. La filtración tuvo que salir de dentro.|Un journal a publié un rapport d'exercice de ton quartier général. La fuite vient forcément de l'intérieur.|Eine Zeitung hat einen Übungsbericht aus deinem Hauptquartier veröffentlicht. Das Leck muss von innen kommen.
Sessiz bir iç soruşturma başlat|Start a quiet internal investigation|内密に内部調査を始める|Inicia una investigación interna discreta|Lance une enquête interne discrète|Eine stille interne Untersuchung einleiten
Basın açıklaması yap, şeffaf ol|Make a press statement and be transparent|記者発表を行い、透明性を示す|Haz una declaración a la prensa y sé transparente|Fais une déclaration à la presse, sois transparent|Eine Presseerklärung abgeben, transparent sein
Sınır karakolu teftişi|Border outpost inspection|国境哨所の視察|Inspección de un puesto fronterizo|Inspection d'un poste frontière|Inspektion eines Grenzpostens
Helikopterle uzak bir sınır karakoluna indin. Askerler seni görünce toparlandı, ama erzak deposu yarı boş.|You landed by helicopter at a remote border outpost. The soldiers straightened up when they saw you, but the supply store is half empty.|ヘリで辺境の国境哨所に降り立った。兵士たちは君を見て姿勢を正したが、糧食庫は半分空だ。|Aterrizaste en helicóptero en un remoto puesto fronterizo. Los soldados se cuadraron al verte, pero el almacén de víveres está medio vacío.|Tu as atterri en hélicoptère sur un poste frontière isolé. Les soldats se sont redressés en te voyant, mais le dépôt de vivres est à moitié vide.|Du bist mit dem Hubschrauber an einem abgelegenen Grenzposten gelandet. Die Soldaten nahmen Haltung an, aber das Proviantlager ist halb leer.
Lojistik komutanını hemen ara, sorunu bugün çöz|Call the logistics commander now and fix it today|すぐに兵站司令官に電話し、今日中に解決する|Llama ya al jefe de logística y resuélvelo hoy|Appelle tout de suite le commandant logistique et règle le problème aujourd'hui|Sofort den Logistikkommandeur anrufen und es heute lösen
Askerlerle birlikte yemek ye, dertlerini dinle|Eat with the soldiers and listen to their troubles|兵士たちと食事をし、悩みを聞く|Come con los soldados y escucha sus problemas|Mange avec les soldats et écoute leurs soucis|Mit den Soldaten essen und ihnen zuhören
Yabancı askerî heyet|Foreign military delegation|外国軍事代表団|Delegación militar extranjera|Délégation militaire étrangère|Ausländische Militärdelegation
Müttefik bir ülkenin generalleri ortak tatbikat önerisiyle karargâhına geldi.|Generals from an allied country came to your headquarters proposing a joint exercise.|同盟国の将官たちが合同演習を提案しに司令部を訪れた。|Generales de un país aliado llegaron a tu cuartel general proponiendo unas maniobras conjuntas.|Des généraux d'un pays allié sont venus à ton quartier général proposer un exercice conjoint.|Generäle eines verbündeten Landes kamen mit dem Vorschlag einer gemeinsamen Übung in dein Hauptquartier.
Kabul et, ayrıntıları kurmaylar çalışsın|Accept and let the staff work out the details|受け入れ、詳細は幕僚に詰めさせる|Acepta y que el Estado Mayor prepare los detalles|Accepte et laisse l'état-major régler les détails|Annehmen, die Details soll der Stab ausarbeiten
Önce kendi hazırlığımızı tamamlayalım|Let's finish our own preparations first|まず自軍の準備を整えよう|Primero terminemos nuestra propia preparación|Terminons d'abord nos propres préparatifs|Erst unsere eigene Vorbereitung abschließen
Bütçe kesintisi|Budget cut|予算削減|Recorte presupuestario|Coupe budgétaire|Budgetkürzung
Bakanlık, komutanlığının bütçesinden yüzde on kesinti istiyor.|The ministry wants a ten percent cut to your command's budget.|省が君の司令部の予算を10%削減するよう求めている。|El ministerio quiere recortar un diez por ciento el presupuesto de tu mando.|Le ministère exige une coupe de dix pour cent dans le budget de ton commandement.|Das Ministerium will das Budget deines Kommandos um zehn Prozent kürzen.
Tatbikatlardan kıs, teçhizata dokunma|Cut exercises, don't touch equipment|演習を削り、装備には手をつけない|Recorta maniobras, no toques el equipo|Réduis les exercices, ne touche pas à l'équipement|Bei Übungen sparen, die Ausrüstung nicht antasten
Başkente git, kesintiye itiraz et|Go to the capital and fight the cut|首都へ行き、削減に異議を唱える|Ve a la capital y oponte al recorte|Va dans la capitale et conteste la coupe|In die Hauptstadt fahren und der Kürzung widersprechen
Gece brifingi|Night briefing|深夜のブリーフィング|Informe nocturno|Briefing de nuit|Nächtliches Briefing
Saat 02:40'ta istihbarat başkanı aradı: sınırın ötesinde olağan dışı bir telsiz trafiği var.|At 02:40 the intelligence chief called: there's unusual radio traffic across the border.|午前2時40分、情報部長から電話があった。国境の向こうで異常な無線交信がある。|A las 02:40 llamó el jefe de inteligencia: hay un tráfico de radio inusual al otro lado de la frontera.|À 2 h 40, le chef du renseignement a appelé : trafic radio inhabituel de l'autre côté de la frontière.|Um 02:40 rief der Geheimdienstchef an: ungewöhnlicher Funkverkehr jenseits der Grenze.
Birlikleri teyakkuza al|Put the units on alert|部隊を警戒態勢に置く|Pon a las unidades en alerta|Mets les unités en alerte|Die Einheiten in Alarmbereitschaft versetzen
İzlemeye devam edin, panik yok|Keep monitoring, no panic|監視を続けろ、慌てるな|Seguid vigilando, sin pánico|Continuez à surveiller, pas de panique|Weiter beobachten, keine Panik
Genç subayın raporu|A young officer's report|若い将校の報告|El informe de un joven oficial|Le rapport d'un jeune officier|Der Bericht eines jungen Offiziers
Bir teğmen, birliğindeki bir yolsuzluğu doğrudan sana yazdı. Komuta zincirini atladığı için ona kızanlar var.|A lieutenant wrote to you directly about corruption in his unit. Some are angry that he skipped the chain of command.|ある少尉が部隊内の不正を直接君に報告してきた。指揮系統を飛び越えたことに腹を立てる者もいる。|Un teniente te escribió directamente sobre una corrupción en su unidad. Algunos están molestos porque se saltó la cadena de mando.|Un lieutenant t'a écrit directement au sujet d'une affaire de corruption dans son unité. Certains lui en veulent d'avoir court-circuité la chaîne de commandement.|Ein Leutnant hat dir direkt über Korruption in seiner Einheit geschrieben. Manche sind verärgert, dass er den Dienstweg übergangen hat.
Teğmeni koru, iddiayı soruştur|Protect the lieutenant and investigate|少尉を守り、疑惑を調査する|Protege al teniente e investiga la denuncia|Protège le lieutenant et enquête|Den Leutnant schützen und der Sache nachgehen
Raporu komuta zincirine geri gönder|Send the report back down the chain of command|報告を指揮系統に差し戻す|Devuelve el informe a la cadena de mando|Renvoie le rapport à la chaîne de commandement|Den Bericht an den Dienstweg zurückgeben
Kabine krizi|Cabinet crisis|内閣の危機|Crisis de gabinete|Crise gouvernementale|Kabinettskrise
Savunma ve maliye bakanları toplantıda birbirine girdi. İkisi de senden destek bekliyor.|The defense and finance ministers clashed in the meeting. Both expect your support.|国防相と財務相が会議で衝突した。二人とも君の支持を期待している。|Los ministros de Defensa y Hacienda se enfrentaron en la reunión. Ambos esperan tu apoyo.|Les ministres de la Défense et des Finances se sont affrontés en réunion. Tous deux attendent ton soutien.|Verteidigungs- und Finanzminister sind in der Sitzung aneinandergeraten. Beide erwarten deine Unterstützung.
Savunmadan yana ol|Side with defense|国防側につく|Ponte del lado de Defensa|Prends le parti de la Défense|Dich auf die Seite der Verteidigung stellen
İkisini de dinle, orta yol bul|Hear both out and find a middle way|両者の話を聞き、妥協点を探る|Escucha a ambos y busca un término medio|Écoute-les tous les deux et trouve un compromis|Beide anhören und einen Mittelweg finden
Uluslararası zirve|International summit|国際サミット|Cumbre internacional|Sommet international|Internationaler Gipfel
Bir uluslararası zirvede yabancı bir lider kameraların önünde ülkeni eleştirdi.|At an international summit, a foreign leader criticized your country in front of the cameras.|国際サミットで、外国の指導者がカメラの前で君の国を批判した。|En una cumbre internacional, un líder extranjero criticó a tu país ante las cámaras.|Lors d'un sommet international, un dirigeant étranger a critiqué ton pays devant les caméras.|Auf einem internationalen Gipfel kritisierte ein ausländischer Staatschef dein Land vor laufenden Kameras.
Sakin ama sert bir cevap ver|Give a calm but firm reply|冷静だが毅然と応じる|Responde con calma pero con firmeza|Réponds calmement mais fermement|Ruhig, aber deutlich antworten
Görmezden gel, ikili görüşmede konuş|Ignore it and raise it in a bilateral meeting|無視して、二国間会談で話す|Ignóralo y háblalo en una reunión bilateral|Ignore-le et parles-en en tête-à-tête|Ignorieren und im bilateralen Gespräch ansprechen
Şehit cenazesi|Funeral of the fallen|戦死者の葬儀|Funeral de los caídos|Funérailles des soldats tombés|Beerdigung der Gefallenen
Sınırda iki asker şehit oldu. Cenaze törenine katılıp katılmayacağın soruluyor.|Two soldiers fell at the border. You are asked whether you will attend the funeral.|国境で兵士二人が戦死した。葬儀に参列するかどうか問われている。|Dos soldados cayeron en la frontera. Te preguntan si asistirás al funeral.|Deux soldats sont tombés à la frontière. On te demande si tu assisteras aux funérailles.|Zwei Soldaten sind an der Grenze gefallen. Man fragt dich, ob du zur Trauerfeier kommst.
Törene katıl, ailelerle tek tek görüş|Attend and meet each family personally|葬儀に参列し、遺族一人ひとりと話す|Asiste y habla con cada familia en persona|Assiste à la cérémonie et rencontre chaque famille|Teilnehmen und mit jeder Familie einzeln sprechen
Bir bakanı gönder, sen kriz masasında kal|Send a minister; stay at the crisis desk|大臣を派遣し、自分は危機対策室に残る|Envía a un ministro y quédate en la mesa de crisis|Envoie un ministre, reste à la cellule de crise|Einen Minister schicken, selbst am Krisentisch bleiben
Darbe söylentisi|Coup rumors|クーデターの噂|Rumores de golpe|Rumeurs de coup d'État|Putschgerüchte
İstihbarat, bazı üst rütbeli subayların gizli toplantılar yaptığını bildirdi.|Intelligence reports that some senior officers have been holding secret meetings.|情報機関が、一部の高級将校が秘密会合を開いていると報告した。|Inteligencia informa de que algunos altos oficiales celebran reuniones secretas.|Le renseignement signale que des officiers supérieurs tiennent des réunions secrètes.|Der Geheimdienst meldet, dass einige hohe Offiziere geheime Treffen abhalten.
Sessizce izlemeye al|Quietly put them under surveillance|密かに監視下に置く|Ponlos bajo vigilancia discretamente|Place-les discrètement sous surveillance|Sie still überwachen lassen
İsimleri derhal görevden al|Remove them from duty at once|名前の挙がった者を直ちに解任する|Destitúyelos de inmediato|Relève-les immédiatement de leurs fonctions|Die Genannten sofort absetzen
Canlı yayında soru|A question on live TV|生放送での質問|Una pregunta en directo|Une question en direct|Eine Frage live im Fernsehen
Canlı yayında bir gazeteci sınır ötesi harekâtların maliyetini sordu.|On live TV, a journalist asked about the cost of cross-border operations.|生放送で記者が越境作戦の費用について質問した。|En directo, un periodista preguntó por el coste de las operaciones transfronterizas.|En direct, un journaliste a demandé le coût des opérations transfrontalières.|Live im Fernsehen fragte ein Journalist nach den Kosten der grenzüberschreitenden Einsätze.
Rakamları açıkça paylaş|Share the figures openly|数字を率直に公表する|Comparte las cifras abiertamente|Partage les chiffres ouvertement|Die Zahlen offen nennen
Güvenlik gerekçesiyle ayrıntı verme|Give no details, citing security|安全保障を理由に詳細を伏せる|No des detalles por motivos de seguridad|Ne donne pas de détails, pour raisons de sécurité|Aus Sicherheitsgründen keine Details nennen
Savunma sanayii projesi|Defense industry project|防衛産業プロジェクト|Proyecto de industria de defensa|Projet d'industrie de défense|Rüstungsprojekt
Yerli insansız hava aracı projesi için ek bütçe isteniyor.|Extra funding is requested for the domestic drone project.|国産無人機プロジェクトに追加予算が求められている。|Se pide presupuesto adicional para el proyecto de dron nacional.|Un budget supplémentaire est demandé pour le projet de drone national.|Für das heimische Drohnenprojekt wird zusätzliches Geld beantragt.
Onayla, yerli üretim önceliğimiz|Approve it; domestic production comes first|承認する。国産化が最優先だ|Apruébalo; la producción nacional es prioridad|Approuve ; la production nationale est notre priorité|Genehmigen, heimische Produktion hat Vorrang
Önce test sonuçlarını görelim|Let's see the test results first|まず試験結果を見よう|Veamos primero los resultados de las pruebas|Voyons d'abord les résultats des essais|Erst die Testergebnisse sehen
Gece yarısı telefonu|Midnight phone call|真夜中の電話|Llamada de medianoche|Appel de minuit|Anruf um Mitternacht
Gece yarısı komşu ülkenin lideri seni aradı. Sınırdaki gerginliği düşürmek istiyor.|At midnight the neighboring country's leader called you. He wants to ease tension on the border.|真夜中、隣国の指導者から電話があった。国境の緊張を和らげたいという。|A medianoche te llamó el líder del país vecino. Quiere rebajar la tensión en la frontera.|À minuit, le dirigeant du pays voisin t'a appelé. Il veut apaiser les tensions à la frontière.|Um Mitternacht rief dich der Staatschef des Nachbarlandes an. Er will die Spannungen an der Grenze abbauen.
Görüşmeyi kabul et, kanal açık kalsın|Accept the talk; keep the channel open|対話を受け入れ、窓口を開いておく|Acepta la conversación; que el canal siga abierto|Accepte l'échange, garde le canal ouvert|Das Gespräch annehmen, den Kanal offen halten
Önce somut bir adım atsınlar|Let them take a concrete step first|まず具体的な行動を示させる|Que den primero un paso concreto|Qu'ils fassent d'abord un geste concret|Sie sollen zuerst einen konkreten Schritt machen
Bayram ziyareti|Holiday visit|祝日の訪問|Visita festiva|Visite de fête|Feiertagsbesuch
Bayramda sınır birliklerini ziyaret ettin ve askerlerle aynı sofraya oturdun.|On the holiday you visited the border units and sat at the same table as the soldiers.|祝日に国境部隊を訪れ、兵士たちと同じ食卓を囲んだ。|En la fiesta visitaste a las unidades fronterizas y te sentaste a la mesa con los soldados.|Pour la fête, tu as rendu visite aux unités frontalières et partagé la table des soldats.|Am Feiertag hast du die Grenzeinheiten besucht und mit den Soldaten an einem Tisch gesessen.
Kurmay heyetin|Your staff|君の幕僚団|Tu Estado Mayor|Ton état-major|Dein Stab
Artık koğuşun değil, kurmay heyetin var. Onlarla geçirdiğin zaman stratejini, liderliğini ve birliklerin sana güvenini etkiler.|You no longer have a barracks — you have a staff. Time spent with them shapes your strategy, leadership and your units' trust in you.|もう兵舎ではなく、幕僚団がいる。彼らと過ごす時間が戦略、統率力、部隊からの信頼を左右する。|Ya no tienes barracón, tienes un Estado Mayor. El tiempo con ellos influye en tu estrategia, tu liderazgo y la confianza de tus unidades.|Tu n'as plus de chambrée, tu as un état-major. Le temps passé avec eux influe sur ta stratégie, ton leadership et la confiance de tes unités.|Du hast keine Stube mehr, sondern einen Stab. Die Zeit mit ihm prägt deine Strategie, deine Führung und das Vertrauen deiner Truppen.
Kurmay etkinlikleri · 1 eylem|Staff activities · 1 action|幕僚との活動 · 行動1|Actividades del Estado Mayor · 1 acción|Activités d'état-major · 1 action|Stabsaktivitäten · 1 Aktion
Kurmay yemeği|Staff dinner|幕僚との会食|Cena con el Estado Mayor|Dîner d'état-major|Stabsessen
Birlik ziyareti|Unit visit|部隊訪問|Visita a una unidad|Visite d'unité|Truppenbesuch
Harp oyunu oturumu|War game session|兵棋演習|Sesión de juego de guerra|Séance de jeu de guerre|Planspielsitzung
Sabah koşusu|Morning run|朝のランニング|Carrera matinal|Footing du matin|Morgenlauf
Ruh hali · Liderlik|Mood · Leadership|気分 · 統率|Ánimo · Liderazgo|Moral · Leadership|Stimmung · Führung
Güven · Ruh hali|Trust · Mood|信頼 · 気分|Confianza · Ánimo|Confiance · Moral|Vertrauen · Stimmung
Strateji +|Strategy +|戦略 +|Estrategia +|Stratégie +|Strategie +
Bunu bugün zaten yaptın.|You've already done this today.|今日はもうこれをした。|Ya lo has hecho hoy.|Tu l'as déjà fait aujourd'hui.|Das hast du heute schon gemacht.
Kurmaylarınla uzun bir akşam yemeği. Masada ilk kez açık açık konuşuldu.|A long dinner with your staff. For the first time, people spoke openly at the table.|幕僚たちとの長い夕食。初めて本音で話し合えた。|Una larga cena con tu Estado Mayor. Por primera vez se habló con franqueza en la mesa.|Un long dîner avec ton état-major. Pour la première fois, on a parlé franchement à table.|Ein langes Abendessen mit deinem Stab. Zum ersten Mal wurde offen gesprochen.
Habersiz bir birlik ziyareti. Askerlerin gözündeki şaşkınlık ve gurur görülmeye değerdi.|An unannounced unit visit. The surprise and pride in the soldiers' eyes were worth seeing.|抜き打ちの部隊訪問。兵士たちの驚きと誇らしげな目は見ものだった。|Una visita sin avisar a una unidad. La sorpresa y el orgullo en los ojos de los soldados valieron la pena.|Une visite surprise dans une unité. La surprise et la fierté dans les yeux des soldats valaient le détour.|Ein unangekündigter Truppenbesuch. Überraschung und Stolz in den Augen der Soldaten waren es wert.
Harita masasında üç senaryo oynadınız. Zayıf noktaları önceden gördün.|You played three scenarios at the map table. You spotted the weak points in advance.|作戦地図の上で三つのシナリオを検討した。弱点を事前に見抜けた。|Jugasteis tres escenarios en la mesa de mapas. Viste los puntos débiles de antemano.|Vous avez joué trois scénarios sur la table des cartes. Tu as repéré les points faibles à l'avance.|Am Kartentisch habt ihr drei Szenarien durchgespielt. Du hast die Schwachstellen früh erkannt.
Muhafız timiyle sabah koşusu. Rütbe değişse de nefes aynı.|A morning run with your guard team. The rank changes, the breathing doesn't.|護衛チームと朝のランニング。階級が変わっても息遣いは同じだ。|Carrera matinal con tu escolta. Cambia el rango, no la respiración.|Footing matinal avec ton équipe de protection. Le grade change, le souffle reste le même.|Morgenlauf mit deinem Begleitschutz. Der Rang ändert sich, der Atem nicht.
TELSİZ|RADIO|無線|RADIO|RADIO|FUNK
Emir ver|Give orders|命令する|Dar órdenes|Donner des ordres|Befehle geben
Hazır|Ready|準備完了|Listo|Prêt|Bereit
Kullanıldı|Used|使用済み|Usado|Utilisé|Verwendet
KOMUTAN|COMMANDER|指揮官|COMANDANTE|COMMANDANT|KOMMANDEUR
TİM|SQUAD|分隊|EQUIPO|ÉQUIPE|TRUPP
DÜŞMAN|ENEMY|敵|ENEMIGO|ENNEMI|FEIND
TESLİM OLDU|SURRENDERED|投降|SE RINDIÓ|S'EST RENDU|ERGEBEN
Moral konuşması|Morale speech|士気演説|Arenga|Discours de motivation|Moralansprache
Baskı ateşi|Suppressive fire|制圧射撃|Fuego de supresión|Tir de suppression|Niederhaltefeuer
Yandan dolaş|Flank them|側面へ回り込め|Flanquear|Contourner par le flanc|Flankieren
Keşif raporu|Recon report|偵察報告|Informe de reconocimiento|Rapport de reconnaissance|Aufklärungsbericht
Sıhhiye!|Medic!|衛生兵！|¡Sanitario!|Infirmier !|Sanitäter!
Düşmana: Teslim ol!|To the enemy: Surrender!|敵へ：投降せよ！|Al enemigo: ¡Ríndanse!|À l'ennemi : Rendez-vous !|An den Feind: Ergebt euch!
Havan desteği|Mortar support|迫撃砲支援|Apoyo de morteros|Appui mortier|Mörserunterstützung
Birlik hasarı +%25 · 15 sn|Unit damage +25% · 15 s|部隊の与ダメージ+25% · 15秒|Daño de la unidad +25 % · 15 s|Dégâts des unités +25 % · 15 s|Einheitenschaden +25 % · 15 s
Düşman ateşi yavaşlar · 10 sn|Enemy fire slows · 10 s|敵の射撃が鈍る · 10秒|El fuego enemigo se ralentiza · 10 s|Le tir ennemi ralentit · 10 s|Feindfeuer verlangsamt · 10 s
Seçili birlikler hedefi yandan sarar|Selected units close in from the side|選択した部隊が側面から目標を包囲する|Las unidades seleccionadas rodean el objetivo por el flanco|Les unités sélectionnées encerclent l'objectif par le flanc|Ausgewählte Einheiten umfassen das Ziel von der Seite
Hedefler işaretlenir · hasar +%15|Targets marked · damage +15%|目標をマーク · ダメージ+15%|Objetivos marcados · daño +15 %|Cibles marquées · dégâts +15 %|Ziele markiert · Schaden +15 %
Birliklere %25 can · 1 kez|Units +25% health · once|部隊の体力+25% · 1回|Unidades +25 % de vida · 1 vez|Unités +25 % de vie · 1 fois|Einheiten +25 % Leben · einmal
Zayıflamış düşman teslim olabilir|Weakened enemies may surrender|弱った敵が投降することがある|Los enemigos debilitados pueden rendirse|Les ennemis affaiblis peuvent se rendre|Geschwächte Feinde können sich ergeben
Tim hasarı +%60 · 15 sn|Squad damage +60% · 15 s|分隊の与ダメージ+60% · 15秒|Daño del equipo +60 % · 15 s|Dégâts de l'équipe +60 % · 15 s|Truppschaden +60 % · 15 s
Hattaki düşmanlara üç atım · hat başına 1|Three rounds on the enemy line · once per line|前線の敵に3発 · 各戦線1回|Tres disparos sobre la línea enemiga · 1 por línea|Trois obus sur la ligne ennemie · 1 par ligne|Drei Schuss auf die feindliche Linie · einmal pro Linie
Can +40 · 1 kez|Health +40 · once|体力+40 · 1回|Vida +40 · 1 vez|Vie +40 · 1 fois|Leben +40 · einmal
Herkes beni dinlesin! Bu hattı geri vermiyoruz. Yanınızdayım!|Everyone listen! We are not giving up this line. I'm right here with you!|全員聞け！この戦線は渡さない。俺はお前たちと共にいる！|¡Escuchadme todos! No vamos a ceder esta línea. ¡Estoy con vosotros!|Écoutez-moi tous ! On ne cède pas cette ligne. Je suis avec vous !|Alle herhören! Diese Linie geben wir nicht her. Ich bin bei euch!
Emredersiniz komutanım! Sonuna kadar!|Yes, sir! To the very end!|了解しました！最後まで！|¡A sus órdenes, mi comandante! ¡Hasta el final!|À vos ordres, mon commandant ! Jusqu'au bout !|Jawohl! Bis zum Ende!
Tüm birlikler, hedefe baskı ateşi! Başlarını kaldırmasınlar!|All units, suppressive fire on the target! Keep their heads down!|全部隊、目標に制圧射撃！頭を上げさせるな！|¡Todas las unidades, fuego de supresión sobre el objetivo! ¡Que no levanten la cabeza!|Toutes les unités, tir de suppression sur l'objectif ! Qu'ils ne relèvent pas la tête !|Alle Einheiten, Niederhaltefeuer aufs Ziel! Köpfe unten halten!
Anlaşıldı, baskı ateşi açılıyor!|Copy, opening suppressive fire!|了解、制圧射撃開始！|¡Recibido, abrimos fuego de supresión!|Bien reçu, tir de suppression !|Verstanden, Niederhaltefeuer eröffnet!
Seçili birlikler yandan dolaşsın, hedefi yandan sarın!|Selected units, go around and hit the target from the flank!|選択した部隊は回り込み、側面から目標を包囲しろ！|¡Unidades seleccionadas, rodead y atacad el objetivo por el flanco!|Unités sélectionnées, contournez et prenez l'objectif par le flanc !|Ausgewählte Einheiten, umgehen und das Ziel von der Flanke fassen!
Anlaşıldı, yan tarafa kayıyoruz.|Copy, moving to the flank.|了解、側面へ移動する。|Recibido, nos desplazamos al flanco.|Bien reçu, on se déplace sur le flanc.|Verstanden, wir weichen zur Flanke aus.
Keşif, hedeflerin yerini teyit edin!|Recon, confirm the target positions!|偵察班、目標位置を確認せよ！|¡Reconocimiento, confirmad la posición de los objetivos!|Reconnaissance, confirmez la position des cibles !|Aufklärung, Zielpositionen bestätigen!
Hedefler işaretlendi komutanım, koordinatlar sizde.|Targets marked, sir; you have the coordinates.|目標をマークしました。座標を送ります。|Objetivos marcados, mi comandante; tiene las coordenadas.|Cibles marquées, mon commandant, vous avez les coordonnées.|Ziele markiert, die Koordinaten haben Sie.
Sıhhiye! Yaralıları hemen geri taşıyın!|Medic! Get the wounded back now!|衛生兵！負傷者をすぐ後方へ運べ！|¡Sanitario! ¡Llevad a los heridos atrás ya!|Infirmier ! Évacuez les blessés tout de suite !|Sanitäter! Verwundete sofort nach hinten!
Sıhhiye yolda, yaralılar toplanıyor.|Medic on the way, gathering the wounded.|衛生兵が向かっている。負傷者を収容中。|El sanitario va en camino, recogiendo a los heridos.|L'infirmier arrive, on regroupe les blessés.|Sanitäter unterwegs, Verwundete werden gesammelt.
Havan ekibi, önümüzdeki hatta üç atım ateş!|Mortar team, three rounds on the line ahead!|迫撃砲班、前方の戦線に3発撃て！|¡Equipo de morteros, tres disparos sobre la línea de delante!|Équipe mortier, trois obus sur la ligne devant nous !|Mörsertrupp, drei Schuss auf die Linie vor uns!
Anlaşıldı, mermiler yolda!|Copy, rounds on the way!|了解、弾着まもなく！|¡Recibido, proyectiles en camino!|Bien reçu, obus en route !|Verstanden, Schuss unterwegs!
Düşman birliklerine! Kuşatıldınız, silahları bırakın!|To the enemy units! You are surrounded, lay down your arms!|敵部隊に告ぐ！包囲されている、武器を捨てろ！|¡A las unidades enemigas! ¡Estáis rodeados, deponed las armas!|Aux unités ennemies ! Vous êtes encerclés, déposez les armes !|An die feindlichen Einheiten! Ihr seid umzingelt, legt die Waffen nieder!
Ateş etmeyin! Teslim oluyoruz!|Don't shoot! We surrender!|撃つな！投降する！|¡No disparen! ¡Nos rendimos!|Ne tirez pas ! On se rend !|Nicht schießen! Wir ergeben uns!
Teslim olmayacağız!|We will not surrender!|投降などしない！|¡No nos rendiremos!|Nous ne nous rendrons pas !|Wir ergeben uns nicht!
{} açıkları|Off $1|$1沖|Frente a $1|Au large de $1|Vor $1
{} kıyıları|$1 coast|$1沿岸|Costa de $1|Côtes de $1|Küste von $1
`);

/* ---------- 5) YENİ HİKÂYELER: Sınır Ötesi ve Son Hücre ---------- */
(function(){
 try{TALEIMG56.sinir='cover attack brief outpost heli ridge valley fire cave tunnel drone dawn flag';TALEIMG56.teror='cover room desk night city van podium press attack flag';
  ['sinir','teror'].forEach(id=>TALEIMG56[id].split(' ').forEach(k=>TALESET56.add(id+'_'+k)))}catch(e){}
 /* yeni hikâyeler listenin başına */
 try{const nw=TALES.filter(t=>t.isNew);for(let i=nw.length-1;i>=0;i--){TALES.splice(TALES.indexOf(nw[i]),1);TALES.unshift(nw[i])}}catch(e){}
 /* elle oynanan çatışmalar */
 try{
  FIGHT61.sinir={
   b2:{0:{ti:'Ambar baskını',d:'Gece yarısı köyün üst mahallesindeki ambara giriyorsun. Nöbetçileri sustur, cephaneliği ele geçir. Sivillere zarar gelmesin.',arena:'yerleske',allies:3,cv:{p:.65,ok:{istihbarat:10,moral:8},no:{moral:-10,sivil:-6}},
       q:[['rifle','kneel','rifle'],['rifle','rpg','kneel','truck']],sn:['Köy yolu','Ambar'],
       w:'Nöbetçiler tek kurşun sesi köye yayılmadan susturuldu. Ambar senin elinde.',l:'Çatışma uzadı, köy uyandı. Bir kamyon ambarın arka kapısından kaçtı.'}},
   c1:{0:{ti:'Kartal Yuvası',d:'Mağaranın içi dar ve karanlık. Timinle tünelleri temizle, esirin tutulduğu odaya ulaş.',arena:'tunel',allies:3,cv:{p:.6,ok:{moral:10,istihbarat:6},no:{moral:-12}},
       q:[['rifle','kneel','rifle'],['rifle','rpg','rifle','kneel']],sn:['Mağara ağzı','Derin tüneller'],
       w:'Tüneller temizlendi. Yan odanın kapısı açıldığında zincirli adam başını kaldırdı.',l:'Tünellerde ilerlemek çok uzun sürdü. Yan odaya vardığınızda geç kalmıştınız.'}},
   e1:{0:{ti:'İniş bölgesi',d:'Helikopterler yirmi dakika uzakta. Vadiden çıkan militanlara karşı sırtı tut. Kimse geride kalmayacak.',arena:'dag',allies:4,tier:2,cv:{p:.6,ok:{moral:10},no:{moral:-14}},
       q:[['rifle','kneel','rifle','truck'],['rifle','rpg','kneel','rifle','truck']],sn:['Sırt','İniş bölgesi'],
       w:'Sırt tutuldu. Helikopterler indiğinde son militan grubu vadiye çekiliyordu.',l:'Sırt tutuldu ama bedeli ağır oldu. Son helikoptere biri sedyeyle bindi.'}}};
  FIGHT61.teror={
   w1:{0:{ti:'C Blok baskını',d:'Saat 04.00. Burak\'ın timiyle üçüncü kata çıkıyorsun. Hücreyi etkisiz hale getir, kimse kaçmasın.',arena:'sehir',allies:3,cv:{p:.62,ok:{iz:10,tim:8},no:{tim:-12,halk:-6}},
       q:[['rifle','kneel','rifle'],['rifle','rpg','kneel','rifle']],sn:['Merdiven boşluğu','Üçüncü kat'],
       w:'Kapı on saniyede açıldı. Hücre silahlarına uzanamadan yerdeydi.',l:'Kapıya kurulu tuzak patladı. Çatışma uzadı, iki polis yaralandı.'}},
   x1:{0:{ti:'Kontrol noktası',d:'Beyaz minibüs meydana dört dakika uzakta. Kontrol noktasında Burak\'ın timiyle aracı durdur.',arena:'sehir',allies:2,tier:2,cv:{p:.65,ok:{tim:10,halk:6},no:{halk:-14}},
       q:[['rifle','truck','rifle'],['rifle','rpg','truck','kneel']],sn:['Çevre yolu','Kontrol noktası'],
       w:'Minibüs kontrol noktasının yüz metre önünde durduruldu. Meydan hiçbir şey fark etmedi.',l:'Minibüs bariyeri yarıp geçti. Keskin nişancılar son anda ateş açtı.'}}};
  if(typeof fight61Patch==='function')fight61Patch();
 }catch(e){}
 /* "YENİ" etiketi: hikâye kartlarında */
 const NEWID=()=>TALES.filter(t=>t.isNew).map(t=>t.id);
 function badge(){try{NEWID().forEach(id=>document.querySelectorAll(`[data-a="tale"][data-v="${id}"]`).forEach(b=>{if(b.querySelector('.new71'))return;const s=document.createElement('span');s.className='new71';s.textContent=rdT71('YENİ');b.appendChild(s)}))}catch(e){}}
 {const _r=render;render=function(){const r=_r.apply(this,arguments);badge();return r}}
 /* bir kerelik duyuru */
 window.newTales71=function(){try{if(localStorage.getItem('by_nt71'))return true;if(typeof pushModal!=='function')return true;localStorage.setItem('by_nt71','1');
  const pk=typeof hasStory32==='function'&&hasStory32();
  pushModal({k:'Hikâye modu',ti:'İki yeni hikâye geldi',art:`<div class="nt71">${['sinir','teror'].map(id=>`<img src="img/t/t_${id}_cover.webp" alt="">`).join('')}</div>`,
   body:`<p><b>Sınır Ötesi:</b> Sınır kasabasına roket yağdı. Komando taburuyla sınırı geç, dağdaki mağarada tutulan esiri kurtar.</p><p><b>Son Hücre:</b> Bayram sabahına üç gün var. Şehirdeki terör hücresini bul ve saldırıyı önle.</p><p class="small muted">${pk?'Hikâye Paketin olduğu için ikisi de hemen açık.':'Hikâye Paketi ile 6 hikâyenin tamamı açılır.'}</p>`,
   ch:[{t:pk?'Hemen oyna':'Hikâyelere bak',fn:()=>{try{UI.prev=UI.scr;UI.scr='tales';render()}catch(e){}}},{t:'Daha sonra',fn:()=>{}}]});return true}catch(e){return true}};
 {const _r2=render;let shown=0,pend=0;render=function(){const r=_r2.apply(this,arguments);try{if(!shown&&!pend&&S&&UI.scr==='game'&&!MO){pend=1;setTimeout(()=>{pend=0;if(!MO&&UI.scr==='game'&&newTales71())shown=1},1500)}}catch(e){}return r}}
 /* "4 hikâye" yazan yerler */
 try{const _pl=premList33;premList33=function(){return _pl.apply(this,arguments).map(s=>String(s).replace('4 hikâyenin','6 hikâyenin'))}}catch(e){}
 try{const _ss=storyShow60;storyShow60=function(){return String(_ss.apply(this,arguments)).replace('4 sinematik hikâye','6 sinematik hikâye')}}catch(e){}
 try{const s=document.createElement('style');s.textContent=`.new71{position:absolute;top:8px;right:8px;z-index:3;background:#e2bf63;color:#17130a;font:800 11px/1 'Barlow Condensed',sans-serif;letter-spacing:.12em;padding:4px 7px;border-radius:6px;box-shadow:0 2px 8px rgba(0,0,0,.5)}
 [data-a="tale"]{position:relative}.tposter .new71{top:46px;right:12px}.tcont-r .new71{top:50%;transform:translateY(-50%);right:12px}.nt71{display:grid;grid-template-columns:1fr 1fr;gap:8px}.nt71 img{width:100%;aspect-ratio:1/1;object-fit:cover;border-radius:10px}`;document.head.appendChild(s)}catch(e){}
})();
i18Add(`
YENİ|NEW|NEW|NUEVO|NOUVEAU|NEU
KIŞA ÖZEL|WINTER SPECIAL|冬季限定|ESPECIAL DE INVIERNO|SPÉCIAL HIVER|WINTER-SPEZIAL
KIŞ DÖNEMİNE ÖZEL · SINIRLI SÜRE|WINTER SPECIAL · LIMITED TIME|冬季限定・期間限定|ESPECIAL DE INVIERNO · TIEMPO LIMITADO|SPÉCIAL HIVER · DURÉE LIMITÉE|WINTER-SPEZIAL · BEGRENZTE ZEIT
Kış Özel Paketi|Winter Special Pack|冬季限定パック|Pack especial de invierno|Pack spécial hiver|Winter-Spezialpaket
Kışa Özel|Winter Special|冬季限定|Especial de invierno|Spécial hiver|Winter-Spezial
kış dönemi boyunca|throughout the winter|冬の期間中|durante todo el invierno|pendant tout l'hiver|den ganzen Winter über
Bu paket yalnızca kış dönemi boyunca satışta. Bitmesine|This pack is only on sale throughout the winter. Time left:|このパックは冬の期間中のみ販売。残り|Este paquete solo está a la venta durante el invierno. Quedan|Ce pack n'est en vente que pendant l'hiver. Il reste|Dieses Paket gibt es nur im Winter. Noch
Sınırlı süre herkese|For everyone, limited time|期間限定で全員に|Para todos, por tiempo limitado|Pour tous, durée limitée|Für alle, begrenzte Zeit
Premium ve Hikâye Paketi'nde. Süre bitince fiyatlar normale döner.|On Premium and the Story Pack. Prices return to normal when time runs out.|プレミアムとストーリーパックが対象。期間終了後は通常価格に戻ります。|En Premium y el paquete de historias. Al terminar, los precios vuelven a la normalidad.|Sur Premium et le Pack d'histoires. Les prix reviennent à la normale à la fin.|Für Premium und das Story-Paket. Danach gelten wieder normale Preise.
Sınırlı süre %20 indirim|20% off for a limited time|期間限定20%オフ|20% de descuento por tiempo limitado|-20 % pour une durée limitée|20 % Rabatt für begrenzte Zeit
Yılbaşına özel: Premium ve Hikâye Paketi kampanya süresince herkese %20 indirimli. Süre bitince fiyatlar normale döner.|New Year special: Premium and the Story Pack are 20% off for everyone during the campaign. Prices return to normal when it ends.|新年限定：キャンペーン期間中、プレミアムとストーリーパックが全員20%オフ。終了後は通常価格に戻ります。|Especial de Año Nuevo: Premium y el paquete de historias con un 20 % de descuento para todos durante la campaña. Después, los precios vuelven a la normalidad.|Spécial Nouvel An : Premium et le Pack d'histoires à -20 % pour tous pendant la campagne. Ensuite, les prix reviennent à la normale.|Neujahrs-Spezial: Premium und das Story-Paket sind während der Aktion für alle 20 % günstiger. Danach gelten wieder normale Preise.
Kış Harekâtı Paketi zaten sende.|You already own the Winter Operation Pack.|冬季作戦パックはすでに所持しています。|Ya tienes el paquete Operación Invierno.|Tu possèdes déjà le pack Opération Hiver.|Du hast das Winteroperation-Paket bereits.
6 hikâye, 23 elle oynanan çatışma|6 stories, 23 battles you play yourself|6つの物語、自分で戦う23の戦闘|6 historias, 23 combates que juegas tú|6 histoires, 23 combats à jouer toi-même|6 Geschichten, 23 selbst gespielte Gefechte
İki yeni hikâye geldi|Two new stories are here|新しい物語が2つ登場|Llegan dos historias nuevas|Deux nouvelles histoires|Zwei neue Geschichten
Hikâye modu|Story mode|ストーリーモード|Modo historia|Mode histoire|Story-Modus
Sınır Ötesi:|Across the Border:|国境の向こう：|Al otro lado de la frontera:|Au-delà de la frontière :|Jenseits der Grenze:
Son Hücre:|The Last Cell:|最後の細胞：|La última célula:|La dernière cellule :|Die letzte Zelle:
Sınır kasabasına roket yağdı. Komando taburuyla sınırı geç, dağdaki mağarada tutulan esiri kurtar.|Rockets rained on a border town. Cross the border with your commando battalion and rescue the hostage held in a mountain cave.|国境の町にロケット弾が降り注いだ。コマンド大隊を率いて国境を越え、山の洞窟に囚われた人質を救え。|Cohetes sobre un pueblo fronterizo. Cruza la frontera con tu batallón de comandos y rescata al rehén retenido en una cueva de la montaña.|Des roquettes se sont abattues sur une ville frontalière. Passe la frontière avec ton bataillon de commandos et libère l'otage retenu dans une grotte.|Raketen auf eine Grenzstadt. Überquere mit deinem Kommandobataillon die Grenze und befreie die Geisel aus der Berghöhle.
Bayram sabahına üç gün var. Şehirdeki terör hücresini bul ve saldırıyı önle.|Three days until the holiday morning. Find the terror cell in the city and stop the attack.|祝日の朝まであと3日。市内のテロ細胞を見つけ、攻撃を阻止せよ。|Faltan tres días para la mañana festiva. Encuentra la célula terrorista en la ciudad y detén el ataque.|Trois jours avant le matin de la fête. Trouve la cellule terroriste en ville et empêche l'attentat.|Drei Tage bis zum Feiertagsmorgen. Finde die Terrorzelle in der Stadt und verhindere den Anschlag.
Hikâye Paketin olduğu için ikisi de hemen açık.|You own the Story Pack, so both are unlocked right away.|ストーリーパックをお持ちなので、どちらもすぐに遊べます。|Tienes el paquete de historias, así que ambas ya están desbloqueadas.|Tu as le Pack d'histoires : les deux sont déjà débloquées.|Du hast das Story-Paket, beide sind sofort freigeschaltet.
Hikâye Paketi ile 6 hikâyenin tamamı açılır.|The Story Pack unlocks all 6 stories.|ストーリーパックで全6話が解放されます。|El paquete de historias desbloquea las 6 historias.|Le Pack d'histoires débloque les 6 histoires.|Das Story-Paket schaltet alle 6 Geschichten frei.
Hemen oyna|Play now|今すぐ遊ぶ|Jugar ahora|Jouer maintenant|Jetzt spielen
Hikâyelere bak|See the stories|物語を見る|Ver las historias|Voir les histoires|Geschichten ansehen
6 hikâyenin tamamı|All 6 stories|6つの物語すべて|Las 6 historias|Les 6 histoires|Alle 6 Geschichten
Hikâye Paketi dahil: 6 hikâyenin tamamı|Story Pack included: all 6 stories|ストーリーパック込み：全6話|Incluye el paquete de historias: las 6 historias|Pack d'histoires inclus : les 6 histoires|Story-Paket inklusive: alle 6 Geschichten
6 sinematik hikâye · elle oynanan 3D çatışmalar · Hikâye Paketi ile|6 cinematic stories · hands-on 3D battles · with the Story Pack|6つのシネマティックな物語 · 手動で戦う3D戦闘 · ストーリーパックで|6 historias cinematográficas · combates 3D manuales · con el paquete de historias|6 histoires cinématiques · combats 3D jouables · avec le Pack d'histoires|6 filmische Geschichten · selbst gespielte 3D-Gefechte · mit dem Story-Paket
Ambar baskını|Barn raid|納屋への急襲|Asalto al granero|Raid sur la grange|Überfall auf die Scheune
Gece yarısı köyün üst mahallesindeki ambara giriyorsun. Nöbetçileri sustur, cephaneliği ele geçir. Sivillere zarar gelmesin.|At midnight you move on the barn in the upper village. Silence the guards and seize the arms cache. No harm to civilians.|深夜、村の上手にある納屋に突入する。見張りを黙らせ、武器庫を押さえろ。民間人に危害を加えるな。|A medianoche entras en el granero de la parte alta del pueblo. Neutraliza a los guardias y toma el arsenal. Sin daños a civiles.|À minuit, tu entres dans la grange du haut du village. Neutralise les gardes et saisis l'arsenal. Aucun civil ne doit être blessé.|Um Mitternacht dringst du in die Scheune im oberen Dorf ein. Schalte die Wachen aus und sichere das Waffenlager. Keine Zivilisten verletzen.
Köy yolu|Village road|村道|Camino del pueblo|Route du village|Dorfweg
Ambar|Barn|納屋|Granero|Grange|Scheune
Nöbetçiler tek kurşun sesi köye yayılmadan susturuldu. Ambar senin elinde.|The guards were silenced before a single shot echoed through the village. The barn is yours.|銃声が村に響く前に見張りは制圧された。納屋は君のものだ。|Los guardias cayeron antes de que un solo disparo resonara en el pueblo. El granero es tuyo.|Les gardes ont été neutralisés avant qu'un seul coup de feu ne résonne. La grange est à toi.|Die Wachen waren ausgeschaltet, bevor ein Schuss durchs Dorf hallte. Die Scheune gehört dir.
Çatışma uzadı, köy uyandı. Bir kamyon ambarın arka kapısından kaçtı.|The fight dragged on and the village woke up. A truck escaped through the barn's back door.|戦闘が長引き、村が目を覚ました。トラックが納屋の裏口から逃げた。|El combate se alargó y el pueblo despertó. Un camión huyó por la puerta trasera del granero.|Le combat s'est éternisé et le village s'est réveillé. Un camion s'est enfui par l'arrière de la grange.|Das Gefecht zog sich hin, das Dorf erwachte. Ein Lkw floh durch das Hintertor der Scheune.
Kartal Yuvası|Eagle's Nest|鷲の巣|Nido del Águila|Nid d'Aigle|Adlerhorst
Mağaranın içi dar ve karanlık. Timinle tünelleri temizle, esirin tutulduğu odaya ulaş.|The cave is narrow and dark. Clear the tunnels with your team and reach the room where the hostage is held.|洞窟は狭く暗い。チームと共にトンネルを制圧し、人質のいる部屋にたどり着け。|La cueva es estrecha y oscura. Limpia los túneles con tu equipo y llega a la sala del rehén.|La grotte est étroite et sombre. Nettoie les tunnels avec ton équipe et atteins la salle de l'otage.|Die Höhle ist eng und dunkel. Säubere mit deinem Trupp die Tunnel und erreiche den Raum der Geisel.
Mağara ağzı|Cave mouth|洞窟の入口|Boca de la cueva|Entrée de la grotte|Höhleneingang
Derin tüneller|Deep tunnels|奥のトンネル|Túneles profundos|Tunnels profonds|Tiefe Tunnel
Tüneller temizlendi. Yan odanın kapısı açıldığında zincirli adam başını kaldırdı.|The tunnels are clear. When the side room's door opened, the chained man raised his head.|トンネルは制圧された。脇部屋の扉が開くと、鎖につながれた男が顔を上げた。|Túneles despejados. Al abrirse la puerta lateral, el hombre encadenado levantó la cabeza.|Les tunnels sont nettoyés. Quand la porte s'est ouverte, l'homme enchaîné a levé la tête.|Die Tunnel sind frei. Als die Tür aufging, hob der Angekettete den Kopf.
Tünellerde ilerlemek çok uzun sürdü. Yan odaya vardığınızda geç kalmıştınız.|Moving through the tunnels took too long. By the time you reached the side room, you were too late.|トンネルの前進に時間がかかりすぎた。脇部屋に着いた時には遅すぎた。|Avanzar por los túneles llevó demasiado. Cuando llegasteis a la sala, era tarde.|La progression dans les tunnels a pris trop de temps. Arrivés à la salle, il était trop tard.|Der Vorstoß durch die Tunnel dauerte zu lange. Als ihr ankamt, war es zu spät.
İniş bölgesi|Landing zone|着陸地点|Zona de aterrizaje|Zone d'atterrissage|Landezone
Helikopterler yirmi dakika uzakta. Vadiden çıkan militanlara karşı sırtı tut. Kimse geride kalmayacak.|The helicopters are twenty minutes out. Hold the ridge against the militants climbing from the valley. No one gets left behind.|ヘリは20分後に到着する。谷から登ってくる武装勢力から尾根を守れ。誰も置き去りにしない。|Los helicópteros están a veinte minutos. Mantén la cresta frente a los milicianos que suben del valle. Nadie se queda atrás.|Les hélicoptères sont à vingt minutes. Tiens la crête face aux militants qui montent de la vallée. Personne ne reste derrière.|Die Hubschrauber sind zwanzig Minuten entfernt. Halte den Kamm gegen die Kämpfer aus dem Tal. Niemand bleibt zurück.
Sırt|Ridge|尾根|Cresta|Crête|Bergkamm
Sırt tutuldu. Helikopterler indiğinde son militan grubu vadiye çekiliyordu.|The ridge held. When the helicopters landed, the last militants were falling back into the valley.|尾根は守られた。ヘリが着陸した時、最後の武装集団は谷へ退いていた。|La cresta resistió. Cuando aterrizaron los helicópteros, los últimos milicianos se retiraban al valle.|La crête a tenu. À l'atterrissage, les derniers militants se repliaient dans la vallée.|Der Kamm hielt. Als die Hubschrauber landeten, zogen sich die letzten Kämpfer ins Tal zurück.
Sırt tutuldu ama bedeli ağır oldu. Son helikoptere biri sedyeyle bindi.|The ridge held, but at a heavy price. Someone boarded the last helicopter on a stretcher.|尾根は守られたが、代償は大きかった。最後のヘリには担架で運ばれる者がいた。|La cresta resistió, pero a un alto precio. Alguien subió al último helicóptero en camilla.|La crête a tenu, mais à un prix lourd. Quelqu'un est monté dans le dernier hélicoptère sur une civière.|Der Kamm hielt, aber zu einem hohen Preis. Jemand wurde auf einer Trage in den letzten Hubschrauber gebracht.
C Blok baskını|Block C raid|C棟への急襲|Asalto al bloque C|Assaut du bloc C|Zugriff auf Block C
Saat 04.00. Burak'ın timiyle üçüncü kata çıkıyorsun. Hücreyi etkisiz hale getir, kimse kaçmasın.|04:00. You climb to the third floor with Burak's team. Neutralize the cell; nobody escapes.|午前4時。ブラクのチームと3階へ上がる。細胞を制圧し、誰も逃がすな。|04:00. Subes al tercer piso con el equipo de Burak. Neutraliza la célula; que nadie escape.|4 h 00. Tu montes au troisième étage avec l'équipe de Burak. Neutralise la cellule, personne ne s'échappe.|04:00 Uhr. Mit Buraks Trupp steigst du in den dritten Stock. Schalte die Zelle aus, niemand entkommt.
Merdiven boşluğu|Stairwell|階段|Hueco de la escalera|Cage d'escalier|Treppenhaus
Üçüncü kat|Third floor|3階|Tercer piso|Troisième étage|Dritter Stock
Kapı on saniyede açıldı. Hücre silahlarına uzanamadan yerdeydi.|The door was open in ten seconds. The cell was on the floor before reaching their weapons.|扉は10秒で開いた。細胞は武器に手を伸ばす前に制圧された。|La puerta se abrió en diez segundos. La célula cayó antes de alcanzar sus armas.|La porte a cédé en dix secondes. La cellule était au sol avant d'atteindre ses armes.|Die Tür war in zehn Sekunden offen. Die Zelle lag am Boden, bevor sie an ihre Waffen kam.
Kapıya kurulu tuzak patladı. Çatışma uzadı, iki polis yaralandı.|A trap rigged on the door went off. The fight dragged on; two officers were wounded.|扉の罠が爆発した。戦闘は長引き、警官2人が負傷した。|Estalló una trampa en la puerta. El combate se alargó; dos agentes resultaron heridos.|Un piège sur la porte a explosé. Le combat s'est prolongé, deux policiers blessés.|Eine Falle an der Tür explodierte. Das Gefecht zog sich hin, zwei Polizisten wurden verletzt.
Kontrol noktası|Checkpoint|検問所|Control|Point de contrôle|Kontrollpunkt
Beyaz minibüs meydana dört dakika uzakta. Kontrol noktasında Burak'ın timiyle aracı durdur.|The white minibus is four minutes from the square. Stop it at the checkpoint with Burak's team.|白いミニバスは広場まであと4分。ブラクのチームと検問所で車両を止めろ。|El minibús blanco está a cuatro minutos de la plaza. Detenlo en el control con el equipo de Burak.|Le minibus blanc est à quatre minutes de la place. Arrête-le au point de contrôle avec l'équipe de Burak.|Der weiße Kleinbus ist vier Minuten vom Platz entfernt. Stoppe ihn mit Buraks Trupp am Kontrollpunkt.
Çevre yolu|Ring road|環状道路|Circunvalación|Périphérique|Ringstraße
Minibüs kontrol noktasının yüz metre önünde durduruldu. Meydan hiçbir şey fark etmedi.|The minibus was stopped a hundred meters before the checkpoint. The square noticed nothing.|ミニバスは検問所の100メートル手前で止められた。広場は何も気づかなかった。|El minibús fue detenido cien metros antes del control. La plaza no notó nada.|Le minibus a été arrêté cent mètres avant le point de contrôle. La place n'a rien remarqué.|Der Kleinbus wurde hundert Meter vor dem Kontrollpunkt gestoppt. Der Platz bemerkte nichts.
Minibüs bariyeri yarıp geçti. Keskin nişancılar son anda ateş açtı.|The minibus crashed through the barrier. The snipers opened fire at the last moment.|ミニバスはバリアを突破した。狙撃手が最後の瞬間に発砲した。|El minibús rompió la barrera. Los francotiradores abrieron fuego en el último momento.|Le minibus a forcé la barrière. Les tireurs d'élite ont ouvert le feu au dernier moment.|Der Kleinbus durchbrach die Schranke. Die Scharfschützen feuerten im letzten Moment.
`);
