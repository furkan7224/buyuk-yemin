/* =====================================================================
   v61 · Hikâye modlarında elle oynanan çatışmalar
   Hikâyedeki çatışma seçenekleri ("fight") seçilince oyuncu ister 3D
   savaşa girip sonucu kendisi belirler, ister komutayı devredip zar atar.
   Savaş motoru: v58fps.js (fpsStart58(cfg)). Dost tim savaşta yanında olur.
   ===================================================================== */
const FIGHT61={
 efsane:{
  a3:{0:{ti:'Taşköprü pususu',d:'Zırhlı keşif araçları köprüye yaklaşıyor. Bölüğünle birlikte pusuyu sen kur, araçları ve piyadeyi durdur.',arena:'kopru',allies:4,
       q:[['rifle','kneel','rifle','truck'],['rifle','rpg','kneel','truck','rifle']],sn:['Köprü başı','Doğu yolu']}},
  b2:{0:{ti:'Tank avı',d:'Can ve Emre yan yoldan dolaşırken sen ön hattı tut. Piyadeyi temizle, tankı roketatarla vur.',arena:'kopru',allies:4,
       q:[['rifle','kneel','rifle','rpg'],['rifle','rpg','kneel','tank']],sn:['Ön hat','Zırhlı saldırı']},
      2:{ti:'Molotof hattı',d:'Tanklar köprüye kadar gelsin. Siperde bekle, yakına girdiklerinde vur.',arena:'kopru',allies:4,
       q:[['rifle','rifle','kneel','truck'],['rifle','rpg','tank','kneel']],sn:['Siper','Köprü ağzı']}},
  c2:{0:{ti:'Gece baskını',d:'Hızır\'la ormanın içinden düşmanın yakıt kamyonlarına sızıyorsun. Nöbetçileri sustur, kamyonları yak.',arena:'orman',allies:1,
       q:[['rifle','kneel','rifle'],['rifle','truck','kneel','truck','rifle']],sn:['Orman sırtı','Yakıt kamyonları']}},
  d1:{0:{ti:'Depo baskını',d:'Mühimmat bitmek üzere. Hızır\'la düşmanın ileri deposunu bas, cephaneyi al.',arena:'karakol',allies:1,
       q:[['rifle','kneel','rifle','rpg'],['rifle','rpg','kneel','rifle','truck']],sn:['Tel örgü','Depo']}},
  e1:{0:{ti:'Son sabah',d:'Yetmiş ikinci saat. Doğu yakasında son mermiye kadar köprüyü tut. Bölük arkanda.',arena:'kopru',allies:4,tier:2,
       q:[['rifle','kneel','rifle','rpg','rifle'],['rifle','rpg','truck','kneel','rifle'],['rifle','rpg','kneel','tank','rpg']],sn:['Doğu siperi','Köprü başı','Son hat']}}},
 esir:{
  p3:{0:{ti:'Kartal Sırtı',d:'Aydınlatma fişekleri gökyüzünü yaktı. Selim ve Mert kayalığa koşarken sen ateşle düşmanı oyala.',arena:'dag',allies:0,
       q:[['rifle','kneel','rifle','rifle','kneel']],sn:['Sırt']}},
  f1:{1:{ti:'Köprü karakolu',d:'Kaçışın son engeli köprüdeki karakol. Ele geçirdiğiniz silahlarla karakolu basın.',arena:'karakol',allies:2,wl:['rifle'],
       q:[['rifle','kneel','rifle'],['rifle','rpg','kneel','rifle']],sn:['Nöbet kulübesi','Köprü']}}}};
/* Esir · p3: "ikisini kayalığa gönder, sen oyala" seçeneği artık sonucu savaşla belirlenen bir seçenek */
function fight61Patch(){try{const t=tale32('esir');const o=t&&t.scenes.p3&&t.scenes.p3.ch&&t.scenes.p3.ch[0];
 if(o&&o.p==null&&o.go){o.p=.55;o.ok=o.no=o.go;o.okset=o.noset=o.set||{covered:1};o.okfx={bag:15,saglik:-12};o.nofx={bag:8,saglik:-28};delete o.go;delete o.set;delete o.fx}}catch(e){}
 for(const tid in FIGHT61){const t=tale32(tid);if(!t)continue;for(const sid in FIGHT61[tid]){const sc=t.scenes[sid];if(!sc||!sc.ch)continue;for(const i in FIGHT61[tid][sid]){const o=sc.ch[+i];if(o&&o.p!=null)o.fight=FIGHT61[tid][sid][i]}}}}
const fight61Can=()=>typeof fpsStart58==='function'&&!F58;
function fight61Open(i,o){const f=o.fight;const R=tp32(T32.id).run;const p=Math.round(val32(o.p,R.st,R.fl)*100);
 const el=document.createElement('div');el.className='fg61';el.id='fg61';
 el.innerHTML=`<div class="fg61b"><div class="fg61k">ÇATIŞMA</div><h3>${esc(f.ti)}</h3><p>${esc(f.d)}</p>
  <div class="fg61i"><span>${f.allies?`Yanında ${f.allies} asker`:'Tek başınasın'}</span><span>${f.q.length} hat</span></div>
  <button class="btn block fg61go" data-fg61="go">🎯 Savaşa gir · elle oyna</button>
  <button class="btn ghost block" data-fg61="roll">Komutayı devret · şans %${p}</button>
  <button class="mini fg61x" data-fg61="x">Vazgeç</button></div>`;
 document.body.appendChild(el);
 el.addEventListener('click',e=>{const b=e.target.closest('[data-fg61]');if(!b)return;const a=b.dataset.fg61;el.remove();
  if(a==='roll')return taleChoose32(i);
  if(a==='go'){if(!fight61Can())return taleChoose32(i);const tid=T32.id,sid=R.sc;
   fpsStart58({kind:'kara',arena:f.arena,q:f.q,sn:f.sn,allies:f.allies,tier:f.tier||1,wl:f.wl,cb:r=>{const P=tp32(tid);if(T32.id!==tid||!P.run||P.run.sc!==sid){render();return}
    const ok=!!r.win||r.p>=.62;taleChoose32(i,ok);try{toast(ok?'Çatışmayı kazandın.':'Çatışma kötü geçti.')}catch(e){}}})}})}
if(typeof A32!=='undefined'){const _tch=A32.tch;A32.tch=function(i){try{const t=tale32(T32.id),R=tp32(T32.id).run,sc=t.scenes[R.sc];const o=taleOpts32(sc,R)[+i];if(o&&o.fight&&!o._locked)return fight61Open(+i,o)}catch(e){}return _tch(i)}}
fight61Patch();
(function(){const st=document.createElement('style');st.textContent=`
.fg61{position:fixed;inset:0;z-index:60;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(5,6,4,.78);backdrop-filter:blur(3px)}
.fg61b{width:100%;max-width:400px;border-radius:18px;padding:20px 18px 14px;background:linear-gradient(180deg,#1c1d15,#11120d);border:1px solid rgba(226,191,99,.45);box-shadow:0 20px 60px rgba(0,0,0,.7);text-align:center}
.fg61k{font-family:'Barlow Condensed',sans-serif;letter-spacing:.25em;font-size:12px;color:#ff6a4a}
.fg61b h3{font-family:'Saira Stencil One','Barlow Condensed',sans-serif;font-size:28px;margin:6px 0 8px;color:#f3ead2}
.fg61b p{font-size:14px;line-height:1.45;opacity:.88;margin:0 0 12px}
.fg61i{display:flex;justify-content:center;gap:14px;font-size:13px;opacity:.85;margin-bottom:14px}.fg61i b{color:#e2bf63}
.fg61b .btn{margin-top:8px}.fg61go{background:linear-gradient(180deg,#d9573c,#a63a26)!important;border-color:#ff8a6a!important;color:#fff!important}
.fg61x{margin-top:10px;opacity:.7}
.opt .tag.fg61t{background:rgba(217,87,60,.22);border-color:rgba(255,120,90,.6);color:#ffb39e}`;document.head.appendChild(st)})();
if(typeof i18Add==='function')i18Add(`ÇATIŞMA|COMBAT|戦闘|COMBATE|COMBAT|KAMPF
🎯 Savaşa gir · elle oyna|🎯 Enter combat · play it yourself|🎯 戦闘に参加 · 自分でプレイ|🎯 Entrar en combate · juégalo tú|🎯 Entrer au combat · joue-le toi-même|🎯 In den Kampf · selbst spielen
Komutayı devret · şans %#|Hand over command · $1% chance|指揮を委ねる · 成功率$1%|Ceder el mando · $1% de probabilidad|Céder le commandement · $1% de chances|Kommando abgeben · $1% Chance
Vazgeç|Cancel|やめる|Cancelar|Annuler|Abbrechen
Yanında # asker|$1 soldiers with you|同行 $1 名|$1 soldados contigo|$1 soldats avec toi|$1 Soldaten bei dir
Tek başınasın|You're alone|単独行動|Estás solo|Tu es seul|Du bist allein
# hat|$1 lines|$1 戦線|$1 líneas|$1 lignes|$1 Linien
Çatışmayı kazandın.|You won the fight.|戦闘に勝利した。|Ganaste el combate.|Tu as gagné le combat.|Du hast den Kampf gewonnen.
Çatışma kötü geçti.|The fight went badly.|戦闘は不利に終わった。|El combate salió mal.|Le combat a mal tourné.|Der Kampf lief schlecht.
🎯 Elle oynanır|🎯 Playable|🎯 プレイ可能|🎯 Jugable|🎯 Jouable|🎯 Spielbar
Hikâyeye dön|Back to the story|物語に戻る|Volver a la historia|Retour à l'histoire|Zurück zur Geschichte
SAVAŞI BİTİR ▸|FINISH THE FIGHT ▸|戦闘終了 ▸|TERMINAR EL COMBATE ▸|FINIR LE COMBAT ▸|KAMPF BEENDEN ▸
Taşköprü pususu|Stonebridge ambush|タシュキョプリュの待ち伏せ|Emboscada en Puentepiedra|Embuscade de Pont-de-Pierre|Hinterhalt an der Steinbrücke
Tank avı|Tank hunt|戦車狩り|Caza de tanques|Chasse aux chars|Panzerjagd
Molotof hattı|Molotov line|火炎瓶の線|Línea de molotovs|Ligne de cocktails Molotov|Molotow-Linie
Gece baskını|Night raid|夜襲|Asalto nocturno|Raid nocturne|Nachtangriff
Depo baskını|Depot raid|補給所襲撃|Asalto al depósito|Raid sur le dépôt|Überfall aufs Depot
Son sabah|The last morning|最後の朝|La última mañana|Le dernier matin|Der letzte Morgen
Kartal Sırtı|Eagle Ridge|鷲の尾根|Cresta del Águila|Crête de l'Aigle|Adlerkamm
Köprü karakolu|Bridge outpost|橋の哨所|Puesto del puente|Poste du pont|Brückenposten
Zırhlı keşif araçları köprüye yaklaşıyor. Bölüğünle birlikte pusuyu sen kur, araçları ve piyadeyi durdur.|Armoured scout cars are closing on the bridge. Set the ambush with your company and stop the vehicles and infantry.|装甲偵察車が橋に迫る。中隊と待ち伏せを仕掛け、車両と歩兵を止めろ。|Blindados de reconocimiento se acercan al puente. Tiende la emboscada con tu compañía y detén vehículos e infantería.|Des blindés de reconnaissance approchent du pont. Tends l'embuscade avec ta compagnie et arrête véhicules et fantassins.|Gepanzerte Spähwagen nähern sich der Brücke. Leg mit deiner Kompanie den Hinterhalt und stopp Fahrzeuge und Infanterie.
Can ve Emre yan yoldan dolaşırken sen ön hattı tut. Piyadeyi temizle, tankı roketatarla vur.|While Can and Emre flank by the side road, hold the front line. Clear the infantry and hit the tank with the rocket launcher.|ジャンとエムレが側道から回り込む間、前線を守れ。歩兵を排除し、戦車をロケットで撃て。|Mientras Can y Emre flanquean por el camino lateral, mantén la primera línea. Limpia la infantería y alcanza el tanque con el lanzacohetes.|Pendant que Can et Emre contournent par la route latérale, tiens la ligne de front. Nettoie l'infanterie et frappe le char au lance-roquettes.|Während Can und Emre über den Seitenweg flankieren, hältst du die Front. Säubere die Infanterie und triff den Panzer mit dem Raketenwerfer.
Tanklar köprüye kadar gelsin. Siperde bekle, yakına girdiklerinde vur.|Let the tanks come up to the bridge. Wait in the trench and strike when they're close.|戦車を橋まで引きつけろ。塹壕で待ち、近づいたら撃て。|Deja que los tanques lleguen al puente. Espera en la trinchera y golpea cuando estén cerca.|Laisse les chars venir jusqu'au pont. Attends dans la tranchée et frappe quand ils sont proches.|Lass die Panzer bis zur Brücke kommen. Warte im Graben und schlag zu, wenn sie nah sind.
Hızır'la ormanın içinden düşmanın yakıt kamyonlarına sızıyorsun. Nöbetçileri sustur, kamyonları yak.|With Hızır you slip through the forest to the enemy fuel trucks. Silence the sentries, burn the trucks.|ヒズルと森を抜け、敵の燃料トラックに潜入する。歩哨を黙らせ、トラックを焼け。|Con Hızır te infiltras por el bosque hasta los camiones de combustible. Silencia a los centinelas y quema los camiones.|Avec Hızır, tu t'infiltres par la forêt jusqu'aux camions-citernes. Fais taire les sentinelles, brûle les camions.|Mit Hızır schleichst du durch den Wald zu den Tanklastern. Schalte die Wachen aus, verbrenne die Laster.
Mühimmat bitmek üzere. Hızır'la düşmanın ileri deposunu bas, cephaneyi al.|Ammo is nearly gone. Raid the enemy's forward depot with Hızır and take the ammunition.|弾薬が尽きかけている。ヒズルと敵の前線補給所を襲い、弾薬を奪え。|La munición casi se acaba. Asalta con Hızır el depósito avanzado enemigo y toma la munición.|Les munitions sont presque épuisées. Attaque avec Hızır le dépôt avancé ennemi et prends les munitions.|Die Munition geht zur Neige. Überfall mit Hızır das vorgeschobene Depot und nimm die Munition.
Yetmiş ikinci saat. Doğu yakasında son mermiye kadar köprüyü tut. Bölük arkanda.|Hour seventy-two. Hold the bridge on the east bank to the last bullet. The company is behind you.|72時間目。東岸で最後の一弾まで橋を守れ。中隊が背後にいる。|Hora setenta y dos. Mantén el puente en la orilla este hasta la última bala. La compañía está contigo.|Soixante-douzième heure. Tiens le pont sur la rive est jusqu'à la dernière balle. La compagnie est derrière toi.|Stunde zweiundsiebzig. Halte die Brücke am Ostufer bis zur letzten Kugel. Die Kompanie steht hinter dir.
Aydınlatma fişekleri gökyüzünü yaktı. Selim ve Mert kayalığa koşarken sen ateşle düşmanı oyala.|Flares have lit up the sky. While Selim and Mert run for the rocks, pin the enemy down with your fire.|照明弾が空を照らした。セリムとメルトが岩場へ走る間、射撃で敵を足止めしろ。|Las bengalas han iluminado el cielo. Mientras Selim y Mert corren hacia las rocas, inmoviliza al enemigo con tu fuego.|Les fusées éclairantes ont embrasé le ciel. Pendant que Selim et Mert courent vers les rochers, cloue l'ennemi sous ton feu.|Leuchtraketen erhellen den Himmel. Während Selim und Mert zu den Felsen rennen, hältst du den Feind mit deinem Feuer nieder.
Kaçışın son engeli köprüdeki karakol. Ele geçirdiğiniz silahlarla karakolu basın.|The last obstacle to escape is the outpost on the bridge. Storm it with the weapons you seized.|脱出の最後の障害は橋の哨所だ。奪った武器で哨所を急襲しろ。|El último obstáculo de la huida es el puesto del puente. Asaltadlo con las armas capturadas.|Le dernier obstacle de l'évasion est le poste du pont. Prenez-le d'assaut avec les armes saisies.|Das letzte Hindernis der Flucht ist der Brückenposten. Stürmt ihn mit den erbeuteten Waffen.
Köprü başı|Bridgehead|橋頭|Cabeza de puente|Tête de pont|Brückenkopf
Doğu yolu|East road|東の道|Camino del este|Route de l'est|Ostweg
Ön hat|Front line|前線|Primera línea|Ligne de front|Frontlinie
Zırhlı saldırı|Armoured assault|機甲突撃|Asalto blindado|Assaut blindé|Panzerangriff
Siper|Trench|塹壕|Trinchera|Tranchée|Graben
Köprü ağzı|Bridge mouth|橋口|Boca del puente|Entrée du pont|Brückeneingang
Orman sırtı|Forest ridge|森の尾根|Cresta del bosque|Crête boisée|Waldkamm
Yakıt kamyonları|Fuel trucks|燃料トラック|Camiones de combustible|Camions-citernes|Tanklaster
Tel örgü|Wire fence|鉄条網|Alambrada|Barbelés|Drahtzaun
Depo|Depot|補給所|Depósito|Dépôt|Depot
Doğu siperi|East trench|東の塹壕|Trinchera este|Tranchée est|Ostgraben
Son hat|Last line|最終線|Última línea|Dernière ligne|Letzte Linie
Sırt|Ridge|尾根|Cresta|Crête|Kamm
Nöbet kulübesi|Guard hut|番小屋|Garita|Guérite|Wachhäuschen
Köprü|Bridge|橋|Puente|Pont|Brücke`);

/* ---- görünürlük: hikâye girişinde çatışma listesi (doğrudan oynanabilir), kapakta rozet ---- */
function fight61List(tid){const t=tale32(tid);const F=FIGHT61[tid];if(!t||!F)return [];const L=[];
 for(const sid in F)for(const i in F[sid]){const sc=t.scenes[sid];if(sc)L.push({sid,i:+i,c:sc.c||0,f:F[sid][i]})}return L.sort((a,b)=>a.c-b.c)}
function fight61Practice(v){const [tid,sid,i]=String(v).split('|');const it=fight61List(tid).find(x=>x.sid===sid&&x.i===+i);if(!it||!fight61Can())return;
 if(it.c>0&&!hasStory32()){try{A.store33('p')}catch(e){}return}const f=it.f;
 fpsStart58({kind:'kara',arena:f.arena,q:f.q,sn:f.sn,allies:f.allies,tier:f.tier||1,wl:f.wl,ti:f.ti,cb:r=>{try{toast(r.win?'Çatışmayı kazandın.':'Çatışma kötü geçti.')}catch(e){}render()}})}
if(typeof A32!=='undefined')A32.fg61p=v=>fight61Practice(v);
if(typeof vTaleIntro32==='function'){const _vi61=vTaleIntro32;vTaleIntro32=function(t){let h=_vi61.apply(this,arguments);try{const L=fight61List(t.id);if(!L.length)return h;
 const pk=hasStory32();const blk=`<div class="fl61"><div class="fl61h"><b>🎯 Elle oynanan çatışmalar</b><small>Hikâyede bu anlara geldiğinde savaşa kendin girersin. Buradan da hemen deneyebilirsin.</small></div>
  ${L.map(x=>{const lk=x.c>0&&!pk;return `<button class="fl61r${lk?' lk':''}" data-a="fg61p" data-v="${t.id}|${x.sid}|${x.i}"><span class="fl61c">${x.c+1}. bölüm</span><span class="grow"><b>${esc(x.f.ti)}</b><small>${x.f.allies?`Yanında ${x.f.allies} asker`:'Tek başınasın'} · ${x.f.q.length} hat</small></span><em>${lk?'🔒 Paket':'Oyna ›'}</em></button>`}).join('')}</div>`;
 const k=h.indexOf('<button class="btn');if(k>=0)h=h.slice(0,k)+blk+h.slice(k);else h+=blk}catch(e){}return h}}
if(typeof storyShow60==='function'){const _ss61=storyShow60;storyShow60=function(){let h=_ss61.apply(this,arguments);try{for(const tid in FIGHT61)h=h.replace(new RegExp(`(<button class="sv60c" data-a="tale" data-v="${tid}"[^>]*>)`),`$1<span class="sv61b">🎯 3D çatışma</span>`)}catch(e){}return h}}
(function(){const st=document.createElement('style');st.textContent=`
.fl61{margin:14px 0;padding:12px;border-radius:14px;border:1px solid rgba(255,120,90,.45);background:linear-gradient(160deg,rgba(217,87,60,.18),rgba(14,15,11,.85) 60%)}
.fl61h b{display:block;font-size:15px;color:#ffcfbf}.fl61h small{display:block;font-size:12px;opacity:.8;margin:3px 0 8px}
.fl61r{display:flex;align-items:center;gap:10px;width:100%;text-align:left;margin-top:6px;padding:9px 10px;border-radius:10px;border:1px solid rgba(243,234,210,.15);background:rgba(10,11,8,.6);color:inherit}
.fl61r .grow{flex:1;min-width:0}.fl61r b{display:block;font-size:14px}.fl61r small{display:block;font-size:11px;opacity:.75}
.fl61c{font-size:11px;font-family:'Barlow Condensed',sans-serif;letter-spacing:.08em;color:#e2bf63;white-space:nowrap}
.fl61r em{font-style:normal;font-size:12px;color:#ff9a7a;white-space:nowrap}.fl61r.lk{opacity:.7}.fl61r.lk em{color:#e2bf63}
.sv60c{position:relative}.sv61b{position:absolute;top:6px;left:6px;z-index:2;font-size:10px;font-weight:700;padding:3px 7px;border-radius:8px;background:rgba(217,87,60,.92);color:#fff;letter-spacing:.03em}`;document.head.appendChild(st)})();
if(typeof i18Add==='function')i18Add(`🎯 Elle oynanan çatışmalar|🎯 Playable battles|🎯 プレイ可能な戦闘|🎯 Combates jugables|🎯 Combats jouables|🎯 Spielbare Gefechte
Hikâyede bu anlara geldiğinde savaşa kendin girersin. Buradan da hemen deneyebilirsin.|When the story reaches these moments you fight them yourself. You can also try them right here.|物語がこの場面に来たら自分で戦う。ここからすぐ試すこともできる。|Cuando la historia llegue a estos momentos, lucharás tú. También puedes probarlos aquí.|Quand l'histoire arrive à ces moments, tu combats toi-même. Tu peux aussi les essayer ici.|Wenn die Geschichte diese Momente erreicht, kämpfst du selbst. Du kannst sie auch hier ausprobieren.
# hat|$1 lines|$1 戦線|$1 líneas|$1 lignes|$1 Linien
#. bölüm|Chapter $1|第$1章|Capítulo $1|Chapitre $1|Kapitel $1
Oyna ›|Play ›|プレイ ›|Jugar ›|Jouer ›|Spielen ›
🔒 Paket|🔒 Pack|🔒 パック|🔒 Paquete|🔒 Pack|🔒 Paket
🎯 3D çatışma|🎯 3D combat|🎯 3D戦闘|🎯 Combate 3D|🎯 Combat 3D|🎯 3D-Kampf
Yanında # asker · # hat|$1 soldiers with you · $2 lines|同行 $1 名 · $2 戦線|$1 soldados contigo · $2 líneas|$1 soldats avec toi · $2 lignes|$1 Soldaten bei dir · $2 Linien
Tek başınasın · # hat|You're alone · $1 lines|単独行動 · $1 戦線|Estás solo · $1 líneas|Tu es seul · $1 lignes|Du bist allein · $1 Linien`);

/* ---- Premium kartı: oyuncunun ülkesinin bayrağıyla "devlet makamları açılır" bilgisi ---- */
function premGov61(){try{if(!S||isPrem33())return '';let f='';try{f=flagInner(S.nation)}catch(e){}let nm='';try{nm=NAT[S.nation].n}catch(e){}
 let offs=[];try{const G=GOV[S.nation];if(G&&G.o)offs=G.o.slice(-3).map(x=>x[0])}catch(e){}if(!offs.length)offs=['Savunma Bakanı','Başbakan','Devlet Başkanı'];
 return `<span class="pg61"><span class="pg61f"><svg viewBox="0 0 30 20" preserveAspectRatio="none">${f}</svg></span><span class="pg61t"><b>Devlet makamları açılır</b><span class="pg61n">${esc(nm)}</span><span class="pg61o">${offs.map(o=>`<i>${esc(o)}</i>`).join('')}</span></span></span>`}catch(e){return ''}}
if(typeof premTop36==='function'){const _pt61=premTop36;premTop36=function(){let h=_pt61.apply(this,arguments);try{if(h){const k=h.indexOf('<span class="pt36-l">');if(k>=0)h=h.slice(0,k)+premGov61()+h.slice(k)}}catch(e){}return h}}
(function(){const st=document.createElement('style');st.textContent=`
.pg61{display:flex;align-items:center;gap:10px;margin:8px 0 6px;padding:8px 10px;border-radius:12px;background:rgba(10,11,8,.45);border:1px solid rgba(226,191,99,.35);text-align:left}
.pg61f{flex:none;width:46px;height:31px;border-radius:5px;overflow:hidden;box-shadow:0 2px 10px rgba(0,0,0,.5),0 0 0 1px rgba(255,255,255,.2);animation:pg61w 3s ease-in-out infinite}
.pg61f svg{display:block;width:100%;height:100%}
@keyframes pg61w{50%{transform:perspective(80px) rotateY(-14deg) skewY(2deg)}}
.pg61t{flex:1;min-width:0;display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 8px}.pg61t b{font-size:14px;color:#f3d98a}.pg61n{font-size:12px;opacity:.85}
.pg61o{flex-basis:100%;display:flex;flex-wrap:wrap;gap:4px;margin-top:3px}.pg61o i{font-style:normal;font-size:11px;padding:2px 7px;border-radius:7px;background:rgba(226,191,99,.16);border:1px solid rgba(226,191,99,.3);color:#f3ead2}`;document.head.appendChild(st)})();
if(typeof i18Add==='function')i18Add(`Devlet makamları açılır|State offices unlock|国家の要職が開放|Se abren los cargos de Estado|Les hautes fonctions de l'État s'ouvrent|Staatsämter werden freigeschaltet`);
