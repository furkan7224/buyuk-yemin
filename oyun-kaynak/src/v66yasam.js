/* ============ v66: PREMIUM YAŞAM GÖRSELLERİ ============
   Ev, araç, tatil, yatırım, alışveriş ve evcil hayvan kartlarındaki çizimler
   Gemini ile üretilmiş sinematik görsellerle değiştirilir (www/img/y/*.webp). */
const YIMG66=new Set(['lojman','kira','daire','mustakil','villa','motor','sedan','suv','spor','dag','sahil','sehir','mevduat','altin','savunma','endeks',
 'tisort','ceket','takim','saat','kulaklik','telefon','konsol','laptop','kitap','gitar','dambil','kamp','mobilya','tv',
 'kedi_tekir','kedi_van','kedi_british','kedi_siyam','at']);
const DOG66={'Kangal':'k_kangal','Golden Retriever':'k_golden','Alman Çoban Köpeği':'k_alman','Sibirya Husky':'k_husky','Labrador':'k_labrador','Shar Pei':'k_sharpei',
 'Fransız Çoban Köpeği (Briard)':'k_briard','Shiba Inu':'k_shiba','Bully Kutta':'k_bully','Maremma Çoban Köpeği':'k_maremma','Saluki':'k_saluki',
 'Orta Asya Çoban Köpeği':'k_alabai','Kafkas Çoban Köpeği':'k_kafkas','Kenan Köpeği':'k_kenan','Çoban köpeği':'k_kangal'};
function yimg66(f,cls){return `<div class="yimg66 ${cls||''}"><img src="img/y/${f}.webp" alt="" decoding="async" loading="lazy"></div>`}
function yfile66(id){
 if(id==='kedi')return 'kedi_tekir';
 if(YIMG66.has(id))return id;
 const P=(typeof PETS!=='undefined'?PETS:[]).find(p=>p[0]===id);
 if(P&&P[7]==='kopek'){const n=typeof P[1]==='function'?P[1]():P[1];return DOG66[n]||'k_kangal'}
 if(id==='kopek'){const n=(typeof DOGB!=='undefined'&&typeof S!=='undefined'&&S&&DOGB[S.nation])||'Kangal';return DOG66[n]||'k_kangal'}
 return null}
function wrap66(){
 Object.keys(ART).forEach(k=>{const f=yfile66(k);if(f&&!ART[k].__y66){const o=ART[k];ART[k]=()=>yimg66(f);ART[k].__y66=1;ART[k].__o=o}});
 if(typeof IART!=='undefined')Object.keys(IART).forEach(k=>{const f=yfile66(k);if(f&&!IART[k].__y66){IART[k]=()=>yimg66(f,'sq');IART[k].__y66=1}})}
wrap66();
if(typeof rebuildPets==='function'){const _rp=rebuildPets;rebuildPets=function(){const r=_rp.apply(this,arguments);wrap66();return r}}
{const _r=render;render=function(){wrap66();return _r.apply(this,arguments)}}
(function(){const st=document.createElement('style');st.textContent=`
.yimg66{position:relative;width:100%;aspect-ratio:320/150;border-radius:12px;overflow:hidden;background:#0d0d0b;box-shadow:inset 0 0 0 1px rgba(255,255,255,.06)}
.yimg66 img{display:block;width:100%;height:100%;object-fit:cover}
.yimg66::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,transparent 55%,rgba(0,0,0,.45));pointer-events:none}
.yimg66.sq{aspect-ratio:4/3;border-radius:0}
.sitem .yimg66{border-radius:10px 10px 0 0}
#modal .yimg66{border-radius:14px}`;document.head.appendChild(st)})();
if(typeof i18Add==='function')i18Add(`Bu oyundaki ülkeler gerçektir; ancak senaryo, olaylar, kişiler ve silah sistemleri tamamen kurgusaldır. Gerçek kurum ve kişilerle benzerlik tesadüftür.|The countries in this game are real, but the scenario, events, characters and weapon systems are entirely fictional. Any resemblance to real institutions or people is coincidental.|このゲームの国々は実在しますが、シナリオ、出来事、人物、兵器システムは完全に架空です。実在の機関や人物との類似は偶然です。|Los países de este juego son reales, pero el escenario, los sucesos, los personajes y los sistemas de armas son totalmente ficticios. Cualquier parecido con instituciones o personas reales es coincidencia.|Les pays de ce jeu sont réels, mais le scénario, les événements, les personnages et les systèmes d'armes sont entièrement fictifs. Toute ressemblance avec des institutions ou des personnes réelles est fortuite.|Die Länder in diesem Spiel sind real, Szenario, Ereignisse, Figuren und Waffensysteme sind jedoch frei erfunden. Ähnlichkeiten mit realen Institutionen oder Personen sind zufällig.
Senaryo başladı. Ülkeler gerçektir; olaylar ve ittifak gelişmeleri kurgusaldır.|The scenario has begun. The countries are real; events and alliance developments are fictional.|シナリオ開始。国々は実在し、出来事や同盟の展開は架空です。|El escenario ha comenzado. Los países son reales; los sucesos y las alianzas son ficticios.|Le scénario commence. Les pays sont réels ; les événements et les alliances sont fictifs.|Das Szenario hat begonnen. Die Länder sind real; Ereignisse und Bündnisentwicklungen sind fiktiv.`)
