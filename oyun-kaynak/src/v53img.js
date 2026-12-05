/* =====================================================================
   v53 · Premium görseller (Gemini ile üretildi)
   Olay pencereleri, harekât aşamaları (kuvvete göre), intikal sahnesi,
   sekme başlıkları, devlet makamları, bölgeler, cephanelik ve rütbe portreleri.
   Görseller www/img/g/*.webp; bayrak ve yazı içermez (her ülkede kullanılabilir).
   ===================================================================== */
const IMG53=n=>`img/g/${n}.webp`;
function pimg53(n,cls){return `<div class="p53 ${cls||''}"><img src="${IMG53(n)}" alt="" decoding="async"></div>`}
function brK53(){try{const k=B().k;return k==='sahil'?'deniz':['kara','deniz','hava','jan','ozel'].includes(k)?k:'kara'}catch(e){return 'kara'}}
function tierN53(r){r=r==null?(S&&S.rank)||0:r;if(r>=RANKS.length-1)return 'maresal';return ['er','astsubay','subay','ustsubay','general'][TIER(r)]}
const rankImg53=r=>'r_'+brK53()+'_'+tierN53(r);
const SC53={gece:'sc_gece',dag:'sc_dag',sehir:'sc_sehir',deniz:'sc_deniz',hava:'sc_hava',masa:'sc_masa',kisla:'sc_kisla',atis:'sc_atis'};

/* ---------- bayrak rozeti: oyuncunun ülkesi ve kuvveti ---------- */
function flag53(){let nm='',br='';try{nm=NAT[S.nation].n;br=String(B().n||'').split('·')[0].trim()}catch(e){}
 return `<div class="flag53"><svg viewBox="0 0 30 20" preserveAspectRatio="none" aria-hidden="true">${typeof flagInner==='function'?flagInner(S.nation):''}</svg><span><b>${esc(nm)}</b>${br?`<small>${esc(br)}</small>`:''}</span></div>`}
const TR53=()=>S&&S.nation==='TR';
/* ---------- olay pencereleri ve brifing çizimi ---------- */
scene=function(t){if(typeof UI!=='undefined'&&UI._sc53)return `<div class="p53 sc op53"><img src="${IMG53(UI._sc53)}" alt="" decoding="async">${flag53()}</div>`;return pimg53(SC53[t]||'sc_kisla','sc')};

/* ---------- harekât aşaması görseli: kuvvete göre, intikal ağırlıklı ---------- */
/* her kuvvet: ic = araçta/gemide askerler, yak = yola çıkış (bayraklı), kri = hedefe yanaşma, krz = temas, hed = hedef, thl = dönüş */
const SEQ53={
 deniz:{brief:'op_deniz_int',int:'op_deniz_yak',yak:'op_deniz_ic',kri:'op_deniz_bot',krz:'op_deniz_krz',hed:'op_deniz_hed',thl:'op_deniz_thl',tr:{int:'tr_deniz_yak',yak:'tr_deniz_ic',kri:'tr_deniz_pruva'}},
 kara:{brief:'op_kara_int',int:'op_kara_yak',yak:'op_kara_ic',kri:'sc_dag',krz:'op_kara_krz',hed:'op_kara_hed',thl:'op_kara_thl',tr:{int:'tr_kara_yak',yak:'tr_kara_ic',thl:'tr_zafer'}},
 hava:{brief:'op_hava_int',int:'op_hava_yak',yak:'op_hava_kok',kri:'op_hava_ic',krz:'op_hava_krz',hed:'op_hava_hed',thl:'op_hava_thl',tr:{int:'tr_hava_yak',kri:'tr_hava_ic'}},
 jan:{brief:'op_kara_int',int:'op_jan_yak',yak:'op_jan_ic',kri:'sc_dag',krz:'op_kara_krz',hed:'op_jan_hed',thl:'op_kara_thl',tr:{int:'tr_jan_yak',thl:'tr_zafer'}},
 ozel:{brief:'op_kara_int',int:'op_ozel_ic',yak:'op_ozel_yak',kri:'sc_gece',krz:'op_kara_krz',hed:'op_ozel_hed',thl:'op_kara_thl',tr:{yak:'tr_ozel_yak',thl:'tr_zafer'}}};
const TRF53={deniz:[['ic','yak'],['int','int'],['kri','kri']],kara:[['brief','brief'],['int','int'],['ic','yak']],hava:[['brief','brief'],['int','int'],['yak','yak']],jan:[['brief','brief'],['int','int'],['ic','yak']],ozel:[['brief','brief'],['int','int'],['yak','yak']]};
const CAP53={
 deniz:{brief:'Harekât merkezi · görev brifingi',int:'Görev grubu harekât bölgesine seyrediyor',yak:'Gemideyiz · tim teçhizatını hazırlıyor',kri:'Botlar suya indi · kıyıya yanaşıyoruz',krz:'Temas! Gemiden ateş desteği',hed:'Hedef ateş altında',thl:'Görev grubu üsse dönüyor'},
 kara:{brief:'Harekât çadırı · görev brifingi',int:'Birlik harekât bölgesine intikal ediyor',yak:'Zırhlı araçtayız · hedefe yaklaşıyoruz',kri:'Araçlardan indik · yaya ilerleyiş',krz:'Temas! Mevzi alın',hed:'Hedef ateş altında',thl:'Bölge kontrol altında'},
 hava:{brief:'Brifing odası · görev planı',int:'Filo harekât bölgesine uçuyor',yak:'Kokpitteyiz · hedef bölgesine yaklaşılıyor',kri:'Hedef bölgesine giriliyor',krz:'Tehdit! Karşı tedbir',hed:'Hedef vuruldu',thl:'Filo üsse dönüyor'},
 jan:{brief:'Harekât çadırı · görev brifingi',int:'Birlik harekât bölgesine intikal ediyor',yak:'Zırhlı araçtayız · hedefe yaklaşıyoruz',kri:'Araçlardan indik · yaya ilerleyiş',krz:'Temas! Mevzi alın',hed:'Hedef kuşatıldı',thl:'Bölge kontrol altında'},
 ozel:{brief:'Harekât çadırı · görev brifingi',int:'Helikopterdeyiz · iniş noktasına uçuş',yak:'Tim helikopterden iniş noktasına indi',kri:'Gece · hedefe sızılıyor',krz:'Temas! Mevzi alın',hed:'Baskın başladı',thl:'Tim tahliye ediliyor'},
 masa:{int:'Karargâh · harekât merkezi',yak:'Birlikler sahada · canlı yayın',kri:'Kritik an · karargâh izliyor',krz:'Alarm! Karargâh müdahale ediyor',hed:'Hedef ekranda',thl:'Harekât tamamlandı'}};
function phase53(o){if(!o.prep)return 'brief';if(S.mDone){const r=(S.mRes||{}).res;return r===0?'krz':'thl'}
 const s=(o.steps||[])[o.st];if(!s)return 'yak';if(s.t==='int')return 'int';if(s.t==='thl')return 'thl';if(s.t==='cmd')return 'cmd';if(s.t==='krz'||s.t==='mod')return 'krz';
 if(s.t==='core')return s.k==='yak'?'yak':s.k==='kri'?'kri':'hed';return 'yak'}
function opPick53(o,def){let g=o.g;if(!g){try{g=grp51(def)}catch(e){g='kara'}}
 const ph=phase53(o);let k=brK53();
 if(g==='masa'||ph==='cmd'){const m={brief:'int',int:'int',yak:'yak',kri:'krz',krz:'krz',hed:'hed',thl:'thl',cmd:'krz'}[ph];return {img:'op_masa_'+m,cap:CAP53.masa[m==='krz'?'krz':m]||''}}
 if(g==='deniz'&&k!=='deniz')k='deniz';else if(g==='hava'&&k!=='hava')k='hava';
 const Q=SEQ53[k]||SEQ53.kara;let img=(TR53()&&Q.tr&&Q.tr[ph])||Q[ph]||Q.yak;
 return {img,cap:(CAP53[k]||CAP53.kara)[ph]||''}}
function opImg53(o,def){return opPick53(o,def).img}
if(typeof vMission==='function'){const _vM53=vMission;vMission=function(){
 let pk=null;try{const o=S.op;if(o&&(UI.msub||'op')==='op'&&!S.izin){const def=OPS.find(x=>x.id===o.id);pk=opPick53(o,def);UI._sc53=pk.img}}catch(e){UI._sc53=null}
 let h;try{h=_vM53.apply(this,arguments)}finally{UI._sc53=null}
 try{if(pk&&h.indexOf('<section id="evc"')>=0){h=h.replace(/(<section id="evc"[^>]*>\s*<div class="evc-bar">[\s\S]*?<\/div>)/,`$1<div class="p53 evimg53"><img src="${IMG53(pk.img)}" alt="" decoding="async">${flag53()}<div class="cap53">${esc(pk.cap)}</div></div>`)}}catch(e){}
 return h}}

/* ---------- intikal sahnesi: üç kare, kuvvete ve ülkeye göre ---------- */
function transit53(){const o=S.op;if(!o)return;const key=S.day+'|'+o.id;if(o._tr53===key)return;o._tr53=key;try{save()}catch(e){}
 const def=OPS.find(x=>x.id===o.id);let g=o.g;if(!g){try{g=grp51(def)}catch(e){g='kara'}}
 let k=brK53();if(g==='deniz')k='deniz';else if(g==='hava')k='hava';
 const Q=SEQ53[k]||SEQ53.kara,C=CAP53[k]||CAP53.kara,T_=x=>(TR53()&&Q.tr&&Q.tr[x])||Q[x]||(x==='ic'?Q.yak:Q.int);
 const fr=g==='masa'?[['op_masa_int',CAP53.masa.int],['op_masa_yak',CAP53.masa.yak]]:(TRF53[k]||TRF53.kara).map(([im,cp])=>[T_(im),C[cp]]);
 const el=document.createElement('div');el.className='tr53';
 el.innerHTML=fr.map(([im],i)=>`<img class="f${i}" src="${IMG53(im)}" alt="">`).join('')+flag53()+`<div class="tr53c"><small>Harekât ${esc(o.code||'')} · ${esc((o.city&&o.city[0])||'')}</small><b id="tr53b">${esc(fr[0][1])}</b><div class="tr53p">${fr.map(()=>'<i></i>').join('')}</div><em>Geçmek için dokun</em></div>`;
 document.body.appendChild(el);let gone=false,i=0;const imgs=el.querySelectorAll('img'),dots=el.querySelectorAll('.tr53p i');imgs[0].classList.add('on');dots[0].classList.add('on');
 const nx=()=>{if(gone)return;i++;if(i>=fr.length)return end();imgs.forEach((m,j)=>m.classList.toggle('on',j===i));dots.forEach((m,j)=>m.classList.toggle('on',j<=i));const b=el.querySelector('#tr53b');if(b)b.textContent=fr[i][1];setTimeout(nx,2000)};
 const end=()=>{if(gone)return;gone=true;el.classList.add('out');setTimeout(()=>el.remove(),500)};
 el.addEventListener('click',end);setTimeout(nx,2000)}
if(typeof opPrep==='function'){const _op53=opPrep;opPrep=function(v){const had=!!(S.op&&S.op.prep);const r=_op53.apply(this,arguments);try{if(!had&&S.op&&S.op.prep)(typeof transit55==='function'?transit55:transit53)()}catch(e){}return r}}

/* ---------- devlet makamları: makama göre oda, makam yolu, seçim ---------- */
if(typeof vState==='function'){const _vS53=vState;vState=function(){let h=_vS53.apply(this,arguments);try{
 const P=S.pol;const top=P?'off_'+Math.max(0,Math.min(4,P.i)):'st_cabinet';
 h=h.replace('<div class="card hero gov">',`<div class="card hero gov"><div class="p53 hero53 in"><img src="${IMG53(top)}" alt="" decoding="async">${flag53()}</div>`);
 let gi=0;h=h.replace(/<div class="gl">([\s\S]*?)<\/div><\/div>(?=\s*<|$)/,m=>m);
 h=h.replace(/<div class="(ok|now|lock)"><i>/g,(m,c)=>{const n=Math.min(4,gi++);return `<div class="${c} g53" style="--im:url(${IMG53('off_'+n)})"><i>`});
 const M={'SAVUNMA SANAYİİ':'st_economy','SAVUNMA':'st_war','İÇ İŞLERİ':'off_2','EKONOMİ':'st_economy','DIŞ POLİTİKA':'st_diplo','DEVLET':'st_cabinet'};
 h=h.replace(/<div class="card dos"><div class="dz-top"><span>DEVLET DOSYASI · ([^<]+?)<\/span>/g,(m,c)=>`<div class="card dos">${pimg53(M[c.trim()]||'st_cabinet','strip53')}`+m.slice('<div class="card dos">'.length))}catch(e){}return h}}
if(typeof campCard==='function'){const _cc53=campCard;campCard=function(){return pimg53('st_campaign','strip53')+_cc53.apply(this,arguments)}}

/* ---------- haritalar: uydu görüntüsü üstünde taktik ızgara ---------- */
function map53(h){if(typeof h!=='string')return h;
 return h.replace(/<rect x="([-\d.]+)" y="([-\d.]+)" width="([\d.]+)" height="([\d.]+)" fill="#0[ac]1[24]1[68]"\/>/,(m,x,y,w,hh)=>`<image href="${IMG53('map_bg')}" x="${x}" y="${y}" width="${w}" height="${hh}" preserveAspectRatio="xMidYMid slice"/><rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="#06121a" fill-opacity=".35"/>`)
  .replace(/fill-opacity="0?\.45"/g,'fill-opacity=".3"').replace(/fill-opacity="0?\.95"/g,'fill-opacity=".62"')}
if(typeof regMap49==='function'){const _rm53=regMap49;regMap49=function(){return map53(_rm53.apply(this,arguments))}}
if(typeof mapSVG==='function'){const _ms53=mapSVG;mapSVG=function(){return map53(_ms53.apply(this,arguments))}}

/* ---------- ekran süsleme: sekme başlıkları, bölgeler, kürsü, ekonomi ---------- */
function hero53(scr,n){if(!scr)return;const f=scr.firstElementChild;if(f&&f.classList.contains('hero53')&&f.dataset.n===n)return;if(f&&f.classList.contains('hero53'))f.remove();
 const d=document.createElement('div');d.className='p53 hero53';d.dataset.n=n;d.innerHTML=`<img src="${IMG53(n)}" alt="" decoding="async">`;scr.insertBefore(d,scr.firstChild)}
const RG53=['rg_city','rg_coast','rg_mountain','rg_plain','rg_desert','rg_forest','rg_port','rg_capital'];
function rgImg53(c){let h=0;for(const ch of String(c))h=(h*31+ch.charCodeAt(0))>>>0;return RG53[h%RG53.length]}
function deco53(){
 if(UI.scr==='title'){const t=document.querySelector('.title');if(t&&!t.querySelector('.bg53')){const i=document.createElement('img');i.className='bg53';i.src=IMG53('ui_title');i.alt='';t.insertBefore(i,t.firstChild)}return}
 if(UI.scr!=='game'&&UI.scr)return;
 const scr=document.getElementById('scr');if(!scr)return;const tab=UI.tab;let n=null;
 if(tab==='hq')n='tab_hq';else if(tab==='train')n='tab_train';else if(tab==='life')n='tab_life';else if(tab==='prof')n=rankImg53();
 else if(tab==='world'){const s=UI.wsub||'strateji';n={strateji:'tab_world',diplo:'st_diplo',haber:'st_press',bolge:'rg_capital'}[s]}
 else if(tab==='mission'){const s=UI.msub||'op';if(s==='unit'){const k=brK53();n=k==='deniz'?'op_deniz_yak':k==='hava'?'op_hava_yak':k==='jan'?'op_jan_yak':k==='ozel'?'op_ozel_yak':'op_kara_yak'}}
 try{const o=S.op;if(tab==='mission'&&(UI.msub||'op')==='op'&&o&&o.prep&&!S.mDone&&(o.st||0)<=1&&o._tr53!==S.day+'|'+o.id&&!document.querySelector('.tr53'))setTimeout(typeof transit55==='function'?transit55:transit53,50)}catch(e){}
 if(n)hero53(scr,n);else{const f=scr.firstElementChild;if(f&&f.classList.contains('hero53'))f.remove()}
 /* bölgeler */
 scr.querySelectorAll('button[data-a="reg"]').forEach(b=>{const card=b.closest('.card');if(!card||card.querySelector('.rg53'))return;const c=(b.dataset.v||'').split('|')[0];const d=document.createElement('div');d.className='p53 rg53';d.innerHTML=`<img src="${IMG53(rgImg53(c))}" alt="" decoding="async"><span class="tk53">${ico('pin',12)}</span>`;card.insertBefore(d,card.firstChild)});
 /* halka sesleniş kürsüsü, ekonomi masası */
 const sp=document.getElementById('pspeech');if(sp){const c=sp.closest('.card');if(c&&!c.querySelector('.strip53'))c.insertAdjacentHTML('afterbegin',pimg53('st_podium','strip53'))}
 scr.querySelectorAll('.eco51').forEach(c=>{if(!c.querySelector('.strip53'))c.insertAdjacentHTML('afterbegin',pimg53('st_economy','strip53'))});
}
{const _r53=render;render=function(){const r=_r53.apply(this,arguments);try{deco53()}catch(e){}return r}}

/* ---------- cephanelik ---------- */
const W53=new Set(['tufek','karabina','mg','dmr','tabanca','atgm','sniper','tank','topcu','gemi','jet','iha','pompali','bombaatar','havan','fpv','zpt','heli','hsa','denizalti','seyir','ew','balistik']);
{const _w53=wpnSVG;wpnSVG=function(id,w){if(!W53.has(id))return _w53.apply(this,arguments);w=w||150;const ww=Math.round(w*1.3);return `<img class="w53" src="${IMG53('w_'+id)}" alt="" style="width:${ww}px;height:${Math.round(ww*.58)}px" decoding="async">`}}

/* ---------- terfi töreni: rütbe ve kuvvete göre portre ---------- */
if(typeof ceremony==='function'){const _c53=ceremony;ceremony=function(old,neu){window.__cer53=neu;return _c53.apply(this,arguments)}}
new MutationObserver(()=>{const c=document.querySelector('.cer');if(c&&!c.querySelector('.cbg53')){const i=document.createElement('img');i.className='cbg53';i.alt='';i.src=IMG53(rankImg53(window.__cer53!=null?window.__cer53:S.rank));c.insertBefore(i,c.firstChild)}}).observe(document.documentElement,{childList:true,subtree:true});

/* ---------- stil ---------- */
(function(){const st=document.createElement('style');st.textContent=`
.p53{position:relative;overflow:hidden;background:#0b0c0a}
.p53 img{display:block;width:100%;height:100%;object-fit:cover}
.p53.sc{aspect-ratio:8/3;border-radius:10px}
.p53.sc::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,transparent 55%,rgba(0,0,0,.35));pointer-events:none}
.dossier .p53.sc{aspect-ratio:16/8;border-radius:0}
.p53.op53 img{animation:kb53 14s ease-in-out infinite alternate}
@keyframes kb53{from{transform:scale(1.02)}to{transform:scale(1.1) translate(-1%,-1%)}}
.hero53{aspect-ratio:16/7;border-radius:14px;margin:0 0 12px;box-shadow:0 10px 30px rgba(0,0,0,.35)}
.hero53::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,0) 45%,rgba(0,0,0,.55));pointer-events:none}
.hero53 img{animation:kb53 18s ease-in-out infinite alternate}
.hero53.in{margin:-2px -2px 12px;border-radius:12px}
.strip53{aspect-ratio:16/5;border-radius:10px;margin:0 0 10px}
.rg53{aspect-ratio:16/6;border-radius:10px;margin:0 0 10px}
.tk53{position:absolute;left:8px;top:8px;display:grid;place-items:center;width:24px;height:24px;border-radius:50%;background:rgba(0,0,0,.55);color:var(--acc)}
.wpn .wimg{padding:0;overflow:hidden;border-radius:10px;background:#0b0c0a}
.w53{display:block;object-fit:cover;border-radius:10px;filter:brightness(1.35) contrast(1.05)}
.wpn.lock .w53{filter:grayscale(1) brightness(.5)}
.title .bg53{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:0;opacity:.75;animation:kb53 30s ease-in-out infinite alternate;pointer-events:none}
.title{position:relative;overflow:hidden}.title>*:not(.bg53):not(canvas){position:relative;z-index:1}
.cer .cbg53{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.5;z-index:1;animation:kb53 20s ease-in-out infinite alternate}
.cer .cin{position:relative;z-index:4}
.tr53{position:fixed;inset:0;z-index:9000;background:#000;display:flex;align-items:flex-end;animation:fi53 .5s ease;cursor:pointer}
.tr53 img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;animation:kz53 6s ease-out forwards}
.tr53::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.35),transparent 30%,transparent 55%,rgba(0,0,0,.85))}
.tr53c{position:relative;z-index:1;padding:0 20px calc(env(safe-area-inset-bottom,0px) + 34px);display:flex;flex-direction:column;gap:4px;animation:up53 .8s ease .2s both}
.tr53c small{font:700 12px var(--font-c);letter-spacing:.24em;text-transform:uppercase;color:var(--acc)}
.tr53c b{font:700 26px/1.05 var(--font-c);text-transform:uppercase;letter-spacing:.02em}
.tr53c span{font:600 14px var(--font-c);opacity:.85}
.tr53c em{font-style:normal;font:600 11px var(--font-c);opacity:.55;margin-top:8px;letter-spacing:.12em;text-transform:uppercase}
.tr53.out{opacity:0;transition:opacity .45s}
@keyframes fi53{from{opacity:0}}@keyframes kz53{from{transform:scale(1.18)}to{transform:scale(1.02)}}@keyframes up53{from{opacity:0;transform:translateY(14px)}}
.flag53{position:absolute;left:10px;top:10px;z-index:3;display:flex;align-items:center;gap:7px;padding:5px 9px 5px 6px;border-radius:9px;background:rgba(6,7,5,.62);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);border:1px solid rgba(255,255,255,.12)}
.flag53 svg{width:30px;height:20px;border-radius:2px;box-shadow:0 1px 4px rgba(0,0,0,.5);transform-origin:left center;animation:wv53 2.6s ease-in-out infinite}
.flag53 span{display:flex;flex-direction:column;line-height:1.05}.flag53 b{font:700 12px var(--font-c);letter-spacing:.06em;text-transform:uppercase}.flag53 small{font:600 10px var(--font-c);letter-spacing:.08em;opacity:.75;text-transform:uppercase}
@keyframes wv53{50%{transform:skewY(-3deg) scaleX(.96)}}
.evimg53{aspect-ratio:16/8;margin:0 0 4px}
.evimg53 img{animation:kb53 14s ease-in-out infinite alternate}
.evimg53::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.05) 50%,rgba(4,14,22,.85));pointer-events:none}
.cap53{position:absolute;left:12px;right:12px;bottom:9px;z-index:2;font:700 14px var(--font-c);letter-spacing:.08em;text-transform:uppercase;text-shadow:0 1px 8px #000}
.tr53 img{opacity:0;transition:opacity .8s}.tr53p{display:flex;gap:6px;margin-top:8px}.tr53p i{width:26px;height:3px;border-radius:2px;background:rgba(255,255,255,.25)}.tr53p i.on{background:var(--acc)}.tr53 img.on{opacity:1}
.tr53 .flag53{top:calc(env(safe-area-inset-top,0px) + 16px);left:16px}
.gl>div.g53{background:linear-gradient(90deg,rgba(12,12,9,.94) 35%,rgba(12,12,9,.55)),var(--im) center/cover no-repeat}
.rg49-map,.mapwrap svg{border-radius:10px}
@media (prefers-reduced-motion:reduce){.p53 img,.tr53 img,.title .bg53,.cer .cbg53{animation:none}}
`;document.head.appendChild(st)})();

/* ---------- çeviriler (tr|en|ja|es|fr|de) ---------- */
i18Add(`
Birliğin harekât bölgesine intikal ediyor|Your unit is moving to the operation area|部隊が作戦地域へ移動中|Tu unidad se despliega a la zona de operaciones|Ton unité fait mouvement vers la zone d'opération|Deine Einheit verlegt ins Einsatzgebiet
Görev grubu harekât bölgesine seyrediyor|The task group is sailing to the operation area|任務部隊が作戦海域へ航行中|El grupo de combate navega hacia la zona de operaciones|Le groupe aéronaval fait route vers la zone d'opération|Der Kampfverband läuft ins Einsatzgebiet
Filo harekât bölgesine uçuyor|The squadron is flying to the operation area|飛行隊が作戦空域へ飛行中|El escuadrón vuela hacia la zona de operaciones|L'escadron vole vers la zone d'opération|Die Staffel fliegt ins Einsatzgebiet
Karargâh harekâtı yönetiyor|Headquarters is directing the operation|司令部が作戦を指揮中|El cuartel general dirige la operación|Le QG dirige l'opération|Das Hauptquartier leitet den Einsatz
Gemideyiz · tim teçhizatını hazırlıyor|Aboard ship · the team is preparing its gear|艦上 · チームが装備を準備中|A bordo · el equipo prepara su equipo|À bord · l'équipe prépare son matériel|An Bord · das Team bereitet die Ausrüstung vor
Botlar suya indi · kıyıya yanaşıyoruz|Boats in the water · closing in on the shore|ボート着水 · 海岸へ接近中|Botes al agua · nos acercamos a la costa|Embarcations à l'eau · approche de la côte|Boote im Wasser · wir nähern uns der Küste
Temas! Gemiden ateş desteği|Contact! Fire support from the ship|交戦！艦から火力支援|¡Contacto! Apoyo de fuego desde el buque|Contact ! Appui-feu depuis le navire|Feindkontakt! Feuerunterstützung vom Schiff
Hedef ateş altında|Target under fire|目標を攻撃中|Objetivo bajo fuego|Cible sous le feu|Ziel unter Beschuss
Görev grubu üsse dönüyor|The task group is returning to base|任務部隊が帰投中|El grupo de combate regresa a la base|Le groupe naval rentre à la base|Der Kampfverband kehrt zur Basis zurück
Zırhlı araçtayız · harekât bölgesine intikal|In the armored vehicle · moving to the operation area|装甲車内 · 作戦地域へ移動中|En el blindado · rumbo a la zona de operaciones|Dans le blindé · en route vers la zone d'opération|Im Panzerfahrzeug · auf dem Weg ins Einsatzgebiet
Hedef bölgesine yaklaşıldı|Approaching the target area|目標地域に接近|Nos acercamos a la zona objetivo|Approche de la zone cible|Annäherung an das Zielgebiet
Temas! Mevzi alın|Contact! Take cover|交戦！遮蔽を取れ|¡Contacto! ¡A cubierto!|Contact ! À couvert !|Feindkontakt! In Deckung!
Bölge kontrol altında|Area secured|地域を制圧|Zona asegurada|Zone sécurisée|Gebiet gesichert
Brifing odası · görev planı|Briefing room · mission plan|ブリーフィング室 · 作戦計画|Sala de briefing · plan de misión|Salle de briefing · plan de mission|Besprechungsraum · Einsatzplan
Hedef bölgesine giriliyor|Entering the target area|目標空域へ進入|Entrando en la zona objetivo|Entrée dans la zone cible|Einflug ins Zielgebiet
Tehdit! Karşı tedbir|Threat! Countermeasures|脅威！対抗手段|¡Amenaza! Contramedidas|Menace ! Contre-mesures|Bedrohung! Gegenmaßnahmen
Hedef vuruldu|Target hit|目標命中|Objetivo alcanzado|Cible touchée|Ziel getroffen
Filo üsse dönüyor|The squadron is returning to base|飛行隊が帰投中|El escuadrón regresa a la base|L'escadron rentre à la base|Die Staffel kehrt zur Basis zurück
Hedef kuşatıldı|Target surrounded|目標を包囲|Objetivo rodeado|Cible encerclée|Ziel umstellt
Tim helikopterden iniş noktasına indi|The team has fast-roped into the landing zone|チームがヘリから降下地点へ降下|El equipo descendió del helicóptero a la zona|L'équipe est descendue de l'hélicoptère sur la zone|Das Team hat sich aus dem Hubschrauber abgeseilt
Tim hedefe doğru ilerliyor|The team is advancing on the target|チームが目標へ前進中|El equipo avanza hacia el objetivo|L'équipe progresse vers la cible|Das Team rückt auf das Ziel vor
Uçaktayız · atlama noktasına yaklaşılıyor|On the aircraft · nearing the jump point|機内 · 降下地点に接近中|En el avión · cerca del punto de salto|Dans l'avion · approche du point de saut|Im Flugzeug · Annäherung an den Absprungpunkt
Hedefe sızılıyor|Infiltrating the target|目標へ潜入中|Infiltrándonos en el objetivo|Infiltration vers la cible|Infiltration zum Ziel
Baskın başladı|The raid has begun|強襲開始|Comenzó el asalto|L'assaut a commencé|Der Zugriff hat begonnen
Tim tahliye ediliyor|The team is being extracted|チームを撤収中|El equipo está siendo evacuado|L'équipe est exfiltrée|Das Team wird ausgeflogen
Karargâh · harekât merkezi|Headquarters · operations center|司令部 · 作戦センター|Cuartel general · centro de operaciones|QG · centre des opérations|Hauptquartier · Operationszentrale
Birlikler sahada · canlı yayın|Units in the field · live feed|部隊展開中 · ライブ映像|Unidades sobre el terreno · en directo|Unités sur le terrain · en direct|Einheiten im Feld · Live-Bild
Kritik an · karargâh izliyor|Critical moment · HQ is watching|重大局面 · 司令部が監視中|Momento crítico · el cuartel observa|Moment critique · le QG observe|Kritischer Moment · das HQ beobachtet
Alarm! Karargâh müdahale ediyor|Alert! HQ is stepping in|警報！司令部が介入|¡Alerta! El cuartel interviene|Alerte ! Le QG intervient|Alarm! Das HQ greift ein
Hedef ekranda|Target on screen|目標を画面に捕捉|Objetivo en pantalla|Cible à l'écran|Ziel auf dem Schirm
Harekât tamamlandı|Operation complete|作戦完了|Operación completada|Opération terminée|Einsatz abgeschlossen
Harekât merkezi · görev brifingi|Operations center · mission briefing|作戦センター · 任務ブリーフィング|Centro de operaciones · briefing de misión|Centre des opérations · briefing de mission|Operationszentrale · Einsatzbesprechung
Harekât çadırı · görev brifingi|Command tent · mission briefing|指揮テント · 任務ブリーフィング|Tienda de mando · briefing de misión|Tente de commandement · briefing de mission|Gefechtszelt · Einsatzbesprechung
Zırhlı araçtayız · hedefe yaklaşıyoruz|In the armored vehicle · closing on the target|装甲車内 · 目標へ接近中|En el blindado · nos acercamos al objetivo|Dans le blindé · approche de la cible|Im Panzerfahrzeug · Annäherung an das Ziel
Araçlardan indik · yaya ilerleyiş|Dismounted · advancing on foot|下車 · 徒歩で前進|Desembarcados · avance a pie|Débarqués · progression à pied|Abgesessen · Vormarsch zu Fuß
Uçaktayız · hedef bölgesine yaklaşılıyor|On the aircraft · nearing the target area|機内 · 目標空域に接近中|En el avión · cerca de la zona objetivo|Dans l'avion · approche de la zone cible|Im Flugzeug · Annäherung an das Zielgebiet
Gece · hedefe sızılıyor|Night · infiltrating the target|夜間 · 目標へ潜入中|Noche · infiltración hacia el objetivo|Nuit · infiltration vers la cible|Nacht · Infiltration zum Ziel
Kokpitteyiz · hedef bölgesine yaklaşılıyor|In the cockpit · nearing the target area|コックピット · 目標空域に接近中|En la cabina · cerca de la zona objetivo|Dans le cockpit · approche de la zone cible|Im Cockpit · Annäherung an das Zielgebiet
Helikopterdeyiz · iniş noktasına uçuş|In the helicopter · flying to the landing zone|ヘリ内 · 降下地点へ飛行中|En el helicóptero · rumbo a la zona de aterrizaje|Dans l'hélicoptère · vol vers la zone d'atterrissage|Im Hubschrauber · Flug zur Landezone
Geçmek için dokun|Tap to skip|タップでスキップ|Toca para saltar|Touchez pour passer|Tippen zum Überspringen
`);
