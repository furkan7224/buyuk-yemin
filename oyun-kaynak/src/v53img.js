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

/* ---------- olay pencereleri ve brifing çizimi ---------- */
scene=function(t){if(typeof UI!=='undefined'&&UI._sc53)return pimg53(UI._sc53,'sc op53');return pimg53(SC53[t]||'sc_kisla','sc')};

/* ---------- harekât aşaması görseli (kuvvete göre) ---------- */
function opImg53(o,def){
 let g=o.g;if(!g){try{g=grp51(def)}catch(e){g='kara'}}if(!['kara','deniz','hava','masa'].includes(g))g='kara';
 const k=brK53();
 const nm=ph=>{if(g==='kara'&&(k==='jan'||k==='ozel')&&(ph==='yak'||ph==='hed'))return 'op_'+k+'_'+ph;return 'op_'+g+'_'+ph};
 if(!o.prep)return nm('int');
 if(S.mDone){const r=(S.mRes||{}).res;return nm(r===0?'krz':'thl')}
 const s=(o.steps||[])[o.st];if(!s)return nm('yak');
 if(s.t==='int')return nm('int');
 if(s.t==='thl')return nm('thl');
 if(s.t==='cmd')return 'op_masa_'+(['int','yak','krz','hed'][Math.min(3,(s.lv||2)-1)]);
 if(s.t==='krz'||s.t==='mod')return nm('krz');
 if(s.t==='core')return nm(s.k==='yak'?'yak':s.k==='kri'?'krz':'hed');
 return nm('yak')}
if(typeof vMission==='function'){const _vM53=vMission;vMission=function(){
 try{const o=S.op;if(o&&(UI.msub||'op')==='op'&&!S.izin){const def=OPS.find(x=>x.id===o.id);UI._sc53=opImg53(o,def)}}catch(e){UI._sc53=null}
 try{return _vM53.apply(this,arguments)}finally{UI._sc53=null}}}

/* ---------- intikal sahnesi: birlik kendi yoluyla harekâta gider ---------- */
function transit53(){const o=S.op;if(!o)return;const def=OPS.find(x=>x.id===o.id);
 let g=o.g;if(!g){try{g=grp51(def)}catch(e){g='kara'}}const k=brK53();
 const img=g==='kara'&&(k==='jan'||k==='ozel')?'op_'+k+'_yak':'op_'+(['kara','deniz','hava','masa'].includes(g)?g:'kara')+'_yak';
 const cap={kara:'Birliğin harekât bölgesine intikal ediyor',deniz:'Görev grubu harekât bölgesine seyrediyor',hava:'Filo harekât bölgesine uçuyor',masa:'Karargâh harekâtı yönetiyor'}[g]||'Birliğin harekât bölgesine intikal ediyor';
 const el=document.createElement('div');el.className='tr53';
 el.innerHTML=`<img src="${IMG53(img)}" alt=""><div class="tr53c"><small>Harekât ${esc(o.code||'')}</small><b>${cap}</b><span>${esc((o.city&&o.city[0])||'')}</span><i>Geçmek için dokun</i></div>`;
 document.body.appendChild(el);let gone=false;const end=()=>{if(gone)return;gone=true;el.classList.add('out');setTimeout(()=>el.remove(),500)};
 el.addEventListener('click',end);setTimeout(end,3200)}
if(typeof opPrep==='function'){const _op53=opPrep;opPrep=function(v){const had=!!(S.op&&S.op.prep);const r=_op53.apply(this,arguments);try{if(!had&&S.op&&S.op.prep&&!RM())transit53()}catch(e){}return r}}

/* ---------- devlet makamları ---------- */
if(typeof vState==='function'){const _vS53=vState;vState=function(){let h=_vS53.apply(this,arguments);try{
 const P=S.pol;let top='st_office';try{const cur=gov().o[P.i][0];if(/Genelkurmay|Kuvvet Komutan/.test(cur))top='op_masa_int'}catch(e){}
 h=h.replace('<div class="card hero gov">',`<div class="card hero gov">${pimg53(P?top:'st_cabinet','hero53 in')}`);
 const M={'SAVUNMA SANAYİİ':'st_economy','SAVUNMA':'st_war','İÇ İŞLERİ':'sc_sehir','EKONOMİ':'st_economy','DIŞ POLİTİKA':'st_diplo','DEVLET':'st_cabinet'};
 h=h.replace(/<div class="card dos"><div class="dz-top"><span>DEVLET DOSYASI · ([^<]+?)<\/span>/g,(m,c)=>`<div class="card dos">${pimg53(M[c.trim()]||'st_cabinet','strip53')}`+m.slice('<div class="card dos">'.length))}catch(e){}return h}}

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
.tr53 img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;animation:kz53 3.4s ease-out forwards}
.tr53::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.35),transparent 30%,transparent 55%,rgba(0,0,0,.85))}
.tr53c{position:relative;z-index:1;padding:0 20px calc(env(safe-area-inset-bottom,0px) + 34px);display:flex;flex-direction:column;gap:4px;animation:up53 .8s ease .2s both}
.tr53c small{font:700 12px var(--font-c);letter-spacing:.24em;text-transform:uppercase;color:var(--acc)}
.tr53c b{font:700 26px/1.05 var(--font-c);text-transform:uppercase;letter-spacing:.02em}
.tr53c span{font:600 14px var(--font-c);opacity:.85}
.tr53c i{font-style:normal;font:600 11px var(--font-c);opacity:.55;margin-top:8px;letter-spacing:.12em;text-transform:uppercase}
.tr53.out{opacity:0;transition:opacity .45s}
@keyframes fi53{from{opacity:0}}@keyframes kz53{from{transform:scale(1.18)}to{transform:scale(1.02)}}@keyframes up53{from{opacity:0;transform:translateY(14px)}}
@media (prefers-reduced-motion:reduce){.p53 img,.tr53 img,.title .bg53,.cer .cbg53{animation:none}}
`;document.head.appendChild(st)})();

/* ---------- çeviriler (tr|en|ja|es|fr|de) ---------- */
i18Add(`
Birliğin harekât bölgesine intikal ediyor|Your unit is moving to the operation area|部隊が作戦地域へ移動中|Tu unidad se despliega a la zona de operaciones|Ton unité fait mouvement vers la zone d'opération|Deine Einheit verlegt ins Einsatzgebiet
Görev grubu harekât bölgesine seyrediyor|The task group is sailing to the operation area|任務部隊が作戦海域へ航行中|El grupo de combate navega hacia la zona de operaciones|Le groupe aéronaval fait route vers la zone d'opération|Der Kampfverband läuft ins Einsatzgebiet
Filo harekât bölgesine uçuyor|The squadron is flying to the operation area|飛行隊が作戦空域へ飛行中|El escuadrón vuela hacia la zona de operaciones|L'escadron vole vers la zone d'opération|Die Staffel fliegt ins Einsatzgebiet
Karargâh harekâtı yönetiyor|Headquarters is directing the operation|司令部が作戦を指揮中|El cuartel general dirige la operación|Le QG dirige l'opération|Das Hauptquartier leitet den Einsatz
Geçmek için dokun|Tap to skip|タップでスキップ|Toca para saltar|Touchez pour passer|Tippen zum Überspringen
`);
