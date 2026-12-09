/* =====================================================================
   v60 · Hikâye modlarını öne çıkar: ana ekranda ve karargâhın en üstünde
   kapak görselli vitrin; harekât bittiğinde "bir hikâye oyna" önerisi.
   ===================================================================== */
function storyShow60(where){
 if(typeof TALES==='undefined'||!TALES.length)return '';
 const pk=typeof hasStory32==='function'&&hasStory32();
 const cards=TALES.map(t=>{let P={run:null,done:[]};try{P=tp32(t.id)}catch(e){}
  const tag=P.run?'<em class="go">Devam et</em>':(pk?'<em>Oyna</em>':'<em class="fr">🔒 Hikâye Paketi</em>');
  return `<button class="sv60c" data-a="tale" data-v="${t.id}" style="--tc:${t.color||'#e2bf63'}"><img src="img/t/t_${t.id}_cover.webp" alt="" decoding="async" loading="lazy"><span class="sv60g"></span><span class="sv60t"><small>${esc(t.genre||'')}</small><b class="stencil">${esc(t.ti)}</b>${tag}</span></button>`}).join('');
 const head=where==='done'?'Günün harekâtı bitti. Şimdi bir hikâye oyna.':'Kararlarınla şekillenen sinematik hikâyeler';
 return `<div class="sv60 sv60-${where}"><div class="sv60h"><span><b class="stencil">HİKÂYE MODU</b><small>${head}</small></span><button class="sv60all" data-a="tales">Tümü ›</button></div><div class="sv60r">${cards}</div>${pk?'':'<div class="sv60f">4 sinematik hikâye · elle oynanan 3D çatışmalar · Hikâye Paketi ile</div>'}</div>`}
// title screen: replace the plain row with the cover showcase
if(typeof vTitleX==='function'){const _t60=vTitleX;vTitleX=function(){let h=_t60.apply(this,arguments);
 try{const i=h.indexOf('<button class="mrow tmrow32" data-a="tales">');if(i>=0){const j=h.indexOf('</button>',i)+9;h=h.slice(0,i)+storyShow60('title')+h.slice(j)}}catch(e){}return h}}
// HQ: showcase near the top instead of the bottom card
if(typeof tales45==='function'){tales45=function(){return ''}}
if(typeof vHQ==='function'){const _hq60=vHQ;vHQ=function(){let h=_hq60.apply(this,arguments);try{
 const k=h.indexOf('</button>');const p=h.indexOf('class="card ptop36');// premium teaser first if present
 if(p>=0&&p<200&&k>0)h=h.slice(0,k+9)+storyShow60('hq')+h.slice(k+9);else h=storyShow60('hq')+h}catch(e){}return h}}
// mission tab after the day's operation is done
if(typeof vMission==='function'){const _vm60=vMission;vMission=function(){let h=_vm60.apply(this,arguments);try{if(S&&S.mDone&&(UI.msub||'op')==='op')h=h.replace(/(<\/div>\s*)$/,storyShow60('done')+'$1')}catch(e){}return h}}
(function(){const st=document.createElement('style');st.textContent=`
.sv60{margin:4px 0 14px;padding:12px 0 10px;border-radius:16px;background:linear-gradient(160deg,rgba(226,191,99,.16),rgba(14,15,11,.85) 55%);border:1px solid rgba(226,191,99,.45);box-shadow:0 10px 30px rgba(0,0,0,.35)}
.sv60h{display:flex;align-items:flex-end;gap:10px;padding:0 14px 10px}.sv60h span{flex:1;min-width:0}.sv60h b{display:block;font-size:19px;letter-spacing:.04em;color:#f3ead2}.sv60h small{display:block;font-size:12px;opacity:.8;margin-top:2px}
.sv60all{flex:none;font-size:12px;padding:6px 10px;border-radius:9px;border:1px solid rgba(226,191,99,.5);background:rgba(10,11,8,.5);color:#e2bf63}
.sv60r{display:flex;gap:10px;overflow-x:auto;padding:0 14px 4px;scroll-snap-type:x mandatory;scrollbar-width:none;-webkit-overflow-scrolling:touch}.sv60r::-webkit-scrollbar{display:none}
.sv60c{position:relative;flex:0 0 148px;height:200px;border-radius:14px;overflow:hidden;border:1px solid rgba(255,255,255,.12);padding:0;background:#111;scroll-snap-align:start;box-shadow:0 6px 18px rgba(0,0,0,.45);color:#fff;text-align:left}
.sv60c img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transform:scale(1.02);transition:transform .4s}.sv60c:active img{transform:scale(1.07)}
.sv60g{position:absolute;inset:0;background:linear-gradient(0deg,rgba(0,0,0,.92) 8%,rgba(0,0,0,.25) 55%,rgba(0,0,0,0));border-bottom:3px solid var(--tc)}
.sv60t{position:absolute;left:10px;right:10px;bottom:10px;display:flex;flex-direction:column;gap:3px}.sv60t small{font-size:10px;letter-spacing:.08em;text-transform:uppercase;color:var(--tc);font-weight:700}.sv60t b{font-size:17px;line-height:1.05}
.sv60t em{align-self:flex-start;margin-top:4px;font-style:normal;font-size:11px;font-weight:700;padding:3px 8px;border-radius:7px;background:rgba(255,255,255,.14)}.sv60t em.fr{background:#e2bf63;color:#17130a}.sv60t em.go{background:#8fd16a;color:#10170a}
.sv60f{padding:8px 14px 0;font-size:11px;opacity:.75}
.sv60-title{margin:0 0 10px;text-align:left}.sv60-title .sv60c{flex-basis:132px;height:178px}
.sv60-done{margin-top:14px}
`;document.head.appendChild(st)})();
if(typeof i18Add==='function')i18Add(`HİKÂYE MODU|STORY MODE|ストーリーモード|MODO HISTORIA|MODE HISTOIRE|STORY-MODUS
Kararlarınla şekillenen sinematik hikâyeler|Cinematic stories shaped by your choices|選択で変わるシネマティックな物語|Historias cinematográficas que dependen de tus decisiones|Des histoires cinématiques façonnées par tes choix|Filmreife Geschichten, die deine Entscheidungen formen
Günün harekâtı bitti. Şimdi bir hikâye oyna.|Today's operation is done. Play a story now.|今日の作戦は完了。物語をプレイしよう。|La operación de hoy terminó. Juega una historia.|L'opération du jour est finie. Joue une histoire.|Der heutige Einsatz ist vorbei. Spiel jetzt eine Geschichte.
Tümü ›|All ›|すべて ›|Todas ›|Toutes ›|Alle ›
Devam et|Continue|続ける|Continuar|Continuer|Weiter
Oyna|Play|プレイ|Jugar|Jouer|Spielen
1. bölüm ücretsiz|Chapter 1 free|第1章無料|Capítulo 1 gratis|Chapitre 1 gratuit|Kapitel 1 gratis
Her hikâyenin ilk bölümü ücretsiz · Tamamı Hikâye Paketi ile|The first chapter of every story is free · All of it with the Story Pack|各物語の第1章は無料 · 全編はストーリーパックで|El primer capítulo de cada historia es gratis · Todo con el Pack de Historias|Le premier chapitre de chaque histoire est gratuit · Tout avec le Pack Histoires|Das erste Kapitel jeder Geschichte ist gratis · Alles mit dem Story-Paket`);
