/* ============ v65: PREMIUM KİMLİK PORTRELERİ ============
   Gemini ile üretilmiş 80 gerçekçi portre (www/img/k/*.webp).
   Görünüm seçimi (cinsiyet, ten, saç modeli, saç rengi, sakal) en yakın portreyi seçer.
   Oyuncu, komutanlar ve tim arkadaşları bu portrelerle görünür;
   birlik/kuvvet tanıtım kartları üniformayı gösterdiği için çizim olarak kalır. */
function face65(lk){
 lk=lk||DEFLOOK;const sk=Math.max(0,Math.min(4,+lk.skin||0));
 if(lk.g==='k'){const col=(lk.hc===3||lk.hc===4?2:0)+((lk.hs==='uzun'||lk.hs==='dalgali')?1:0);return 'f'+sk+col}
 const c={yok:0,kirli:1,biyik:2,sakal:3}[lk.beard]??0;
 if(lk.hs==='kel')return 'h'+(sk<=2?3:4)+c;
 if(lk.hc===4)return 'h0'+c;
 if(lk.hc===3)return 'h1'+c;
 if(lk.hc>=5)return 'h2'+c;
 if(lk.hs==='dalgali'||lk.hs==='uzun'||lk.hs==='topuz')return 'w'+sk+c;
 return 'm'+sk+c}
function portrait65(sz,lk,nat,big){
 const f=face65(lk);const fl=big&&nat&&typeof flagInner==='function'?`<svg class="fl65" viewBox="0 0 30 20" preserveAspectRatio="none">${flagInner(nat)}</svg>`:'';
 return `<span class="pt65${big?' big':''}" style="width:${sz}px;height:${sz}px"><img src="img/k/${f}.webp" alt="" decoding="async">${fl}</span>`}
{const _av=avatar;avatar=function(sz,br,rk,lk,nat,n){
 const showcase=(br&&lk===undefined&&rk===undefined)||(typeof UI!=='undefined'&&UI.scr==='create'&&sz<100);
 if(showcase||sz<36)return _av(sz,br,rk,lk,nat,n);
 let L=lk||(typeof S!=='undefined'&&S&&S.look)||DEFLOOK;
 if(!lk&&typeof S!=='undefined'&&S&&S.look&&typeof ageF31==='function'&&ageF31()>=46)L=Object.assign({},S.look,{hc:5});
 return portrait65(sz,L,nat||(typeof S!=='undefined'&&S?S.nation:UI.d&&UI.d.nation),sz>=90)}}
/* Kimlik ekranı: artık portrede görünmeyen başlık ve göz rengi seçenekleri gizlenir */
{const _vc=vCreate;vCreate=function(){let h=_vc();
 h=h.replace(/<button class="mini[^"]*" data-a="look" data-v="hat\|[01]">[^<]*<\/button>/,'<span class="small muted">Gerçekçi portre</span>');
 h=h.replace(/<div class="field"><div class="lbl">Göz rengi<\/div>[\s\S]*?<\/div><\/div>/,'');
 return h}}
(function(){const st=document.createElement('style');st.textContent=`
.pt65{position:relative;display:inline-block;flex:none;border-radius:12px;overflow:hidden;background:#111;box-shadow:0 0 0 1px rgba(255,255,255,.08),0 6px 18px rgba(0,0,0,.45);vertical-align:middle}
.pt65 img{display:block;width:100%;height:100%;object-fit:cover;object-position:50% 30%}
.pt65::after{content:"";position:absolute;inset:0;background:radial-gradient(120% 90% at 50% 30%,transparent 55%,rgba(0,0,0,.55));pointer-events:none}
.pt65.big{border-radius:16px;box-shadow:0 0 0 1.5px color-mix(in srgb,var(--acc) 70%,transparent),0 10px 28px rgba(0,0,0,.55)}
.pt65 .fl65{position:absolute;left:8px;bottom:8px;width:26px;height:17px;border-radius:3px;z-index:2;box-shadow:0 1px 4px rgba(0,0,0,.6)}
.top .face .pt65{width:100%!important;height:100%!important;border-radius:50%;box-shadow:none}
.pv .pt65.big{width:132px!important;height:132px!important}`;document.head.appendChild(st)})();
if(typeof i18Add==='function')i18Add(`Gerçekçi portre|Realistic portrait|リアルな肖像|Retrato realista|Portrait réaliste|Realistisches Porträt
Kel|Bald|スキンヘッド|Calvo|Chauve|Glatze
Topuz|Bun|お団子|Moño|Chignon|Dutt
Sınır köyüne sızan hücreyi gece görüşüyle temizle.|Clear the cell that infiltrated the border village using night vision.|暗視装置で国境の村に潜入したセルを掃討せよ。|Limpia con visión nocturna la célula infiltrada en la aldea fronteriza.|Neutralise la cellule infiltrée dans le village frontalier à la vision nocturne.|Säubere das Grenzdorf mit Nachtsicht von der eingedrungenen Zelle.
Yerleşkede tutulan iki mühendisi kurtar. Rehinelere zarar verme.|Rescue the two engineers held in the compound. Don't harm the hostages.|施設に拘束された技術者2名を救出せよ。人質を傷つけるな。|Rescata a los dos ingenieros retenidos en el complejo. No hieras a los rehenes.|Libère les deux ingénieurs détenus dans le complexe. Épargne les otages.|Befreie die zwei Ingenieure im Gelände. Verletze keine Geiseln.
Mühimmat taşıyan düşman konvoyunu dağ yolunda durdur.|Stop the enemy ammunition convoy on the mountain road.|山道で敵の弾薬輸送車列を阻止せよ。|Detén el convoy enemigo de munición en la carretera de montaña.|Arrête le convoi de munitions ennemi sur la route de montagne.|Stoppe den feindlichen Munitionskonvoi auf der Bergstraße.
Kaçak silah yüklü gemiyi limandan çıkmadan ele geçir.|Seize the smuggled-weapons ship before it leaves port.|密輸武器を積んだ船を出港前に確保せよ。|Captura el barco de armas de contrabando antes de que zarpe.|Saisis le navire d'armes de contrebande avant son départ.|Bring das Schmuggelwaffenschiff vor dem Auslaufen unter Kontrolle.
Hava savunmasını kör etmek için radar istasyonunu sustur.|Silence the radar station to blind the air defenses.|防空網を無力化するためレーダー基地を沈黙させよ。|Silencia la estación de radar para cegar la defensa aérea.|Neutralise la station radar pour aveugler la défense aérienne.|Schalte die Radarstation aus, um die Luftabwehr zu blenden.
Sınırın altındaki tünel ağına gir, cephaneliği imha et.|Enter the tunnel network under the border and destroy the armory.|国境下のトンネル網に潜入し弾薬庫を破壊せよ。|Entra en la red de túneles bajo la frontera y destruye el arsenal.|Entre dans les tunnels sous la frontière et détruis l'arsenal.|Dringe in das Tunnelnetz unter der Grenze ein und zerstöre das Waffenlager.
Ana yolu kesen düşman kontrol noktasını ele geçir.|Capture the enemy checkpoint blocking the main road.|幹線道路を封鎖する敵検問所を制圧せよ。|Toma el puesto de control enemigo que corta la carretera principal.|Prends le poste de contrôle ennemi qui bloque la route principale.|Erobere den feindlichen Kontrollpunkt an der Hauptstraße.
Sokak sokak ilerle, mahalleyi düşmandan temizle.|Advance street by street and clear the district of enemies.|一街ずつ前進し、地区から敵を一掃せよ。|Avanza calle a calle y limpia el barrio de enemigos.|Avance rue par rue et nettoie le quartier.|Rücke Straße für Straße vor und säubere das Viertel.
Dağ köşkündeki komutanı yakala. Korumaları ağır silahlı.|Capture the commander at the mountain lodge. His guards are heavily armed.|山荘の司令官を捕らえよ。護衛は重武装だ。|Captura al comandante en el refugio de montaña. Sus guardias van muy armados.|Capture le commandant au chalet de montagne. Ses gardes sont lourdement armés.|Fasse den Kommandanten in der Berghütte. Seine Wachen sind schwer bewaffnet.
Tank birliğinin hattı yarmasını engelle. Roketatarını hazır tut.|Stop the tank unit from breaking the line. Keep your rocket launcher ready.|戦車部隊の突破を阻止せよ。ロケットランチャーを準備せよ。|Impide que la unidad de tanques rompa la línea. Ten listo el lanzacohetes.|Empêche les chars de percer la ligne. Garde ton lance-roquettes prêt.|Verhindere den Durchbruch der Panzer. Halte den Raketenwerfer bereit.`)
