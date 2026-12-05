/* =====================================================================
   v56 · Hikâye modları: Gemini ile üretilmiş sinematik sahne görselleri
   Kapaklar kare, sahneler 9:5. Görseli olmayan sahne eski çizimi kullanır.
   ===================================================================== */
const TALEIMG56={
 esir:'cover ridge bait ambush truck rehn cell tobas plan canal trap forest river home dark deal',
 efsane:'cover dusk camp bridge night smoke sniper refugees radio dawn ash grave',
 kostebek:'cover office meeting archive street night radio station tea cell dawn',
 kriz:'cover room strike press phone border crowd lab video palace dawn war empty'};
const TALESET56=new Set(Object.entries(TALEIMG56).flatMap(([id,ks])=>ks.split(' ').map(k=>id+'_'+k)));
if(typeof taleArt32==='function'){const _ta56=taleArt32;taleArt32=function(k,t){
 try{if(t&&k&&TALESET56.has(t.id+'_'+k))return `<img class="ta56 ${k==='cover'?'cv':'sc'}" src="img/t/t_${t.id}_${k}.webp" alt="" decoding="async">`}catch(e){}
 return _ta56.apply(this,arguments)}}
(function(){const st=document.createElement('style');st.textContent=`
.ta56{display:block;width:100%;height:auto;aspect-ratio:9/5;object-fit:cover}
.ta56.cv{aspect-ratio:1/1}
.tart32 .ta56{transform-origin:60% 50%;animation:kb52 18s ease-in-out infinite alternate}
.tp-art .ta56,.ti2-art .ta56,.tpw-bg .ta56,.tc-art .ta56,.ti-art .ta56,.tpk-mini .ta56{width:100%;height:100%;aspect-ratio:auto;object-fit:cover}
.ti2-art .ta56,.tpw-bg .ta56{animation:kb52 24s ease-in-out infinite alternate}
@media (prefers-reduced-motion:reduce){.ta56{animation:none!important}}
`;document.head.appendChild(st)})();
