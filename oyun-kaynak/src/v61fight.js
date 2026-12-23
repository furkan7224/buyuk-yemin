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
  b2:{1:{ti:'Subay avı',d:'Zeynep subayları seçerken sen ve bölük piyadeyi siperde tutun. Başsız kalan saldırıyı dağıt.',arena:'kopru',allies:4,cv:{p:.65,ok:{moral:8,saygi:6},no:{moral:-8,muhimmat:-8}},
       q:[['rifle','kneel','rifle','rifle'],['rifle','rpg','kneel','truck']],sn:['Siper hattı','Köprü yolu']},
      0:{ti:'Tank avı',d:'Can ve Emre yan yoldan dolaşırken sen ön hattı tut. Piyadeyi temizle, tankı roketatarla vur.',arena:'kopru',allies:4,
       q:[['rifle','kneel','rifle','rpg'],['rifle','rpg','kneel','tank']],sn:['Ön hat','Zırhlı saldırı']},
      2:{ti:'Molotof hattı',d:'Tanklar köprüye kadar gelsin. Siperde bekle, yakına girdiklerinde vur.',arena:'kopru',allies:4,
       q:[['rifle','rifle','kneel','truck'],['rifle','rpg','tank','kneel']],sn:['Siper','Köprü ağzı']}},
  c2:{0:{ti:'Gece baskını',d:'Hızır\'la ormanın içinden düşmanın yakıt kamyonlarına sızıyorsun. Nöbetçileri sustur, kamyonları yak.',arena:'orman',allies:1,
       q:[['rifle','kneel','rifle'],['rifle','truck','kneel','truck','rifle']],sn:['Orman sırtı','Yakıt kamyonları']}},
  d1:{0:{ti:'Depo baskını',d:'Mühimmat bitmek üzere. Hızır\'la düşmanın ileri deposunu bas, cephaneyi al.',arena:'karakol',allies:1,
       q:[['rifle','kneel','rifle','rpg'],['rifle','rpg','kneel','rifle','truck']],sn:['Tel örgü','Depo']}},
  e1:{1:{ti:'Köprü tuzağı',d:'Emre köprünün ortasına patlayıcı döşerken düşmanı köprüye çekmen lazım. Geri çekilir gibi yap, tanklar peşinden gelsin.',arena:'kopru',allies:4,tier:2,cv:{p:.6,ok:{moral:10,saygi:8},no:{moral:-10,muhimmat:-10}},
       q:[['rifle','kneel','rifle','rpg'],['rifle','rpg','tank','kneel','tank']],sn:['Geri çekiliş','Köprü ortası']},
      0:{ti:'Son sabah',d:'Yetmiş ikinci saat. Doğu yakasında son mermiye kadar köprüyü tut. Bölük arkanda.',arena:'kopru',allies:4,tier:2,
       q:[['rifle','kneel','rifle','rpg','rifle'],['rifle','rpg','truck','kneel','rifle'],['rifle','rpg','kneel','tank','rpg']],sn:['Doğu siperi','Köprü başı','Son hat']}}},
 esir:{
  e3:{1:{ti:'Kanal kaçışı',d:'Arda\'nın adamları kanalın ağzını tuttu. Karanlık kolda sen öne geç, peşinizdeki nöbetçileri durdur.',arena:'tunel',allies:1,wl:['rifle'],
       q:[['rifle','kneel','rifle'],['rifle','rifle','kneel','rifle']],sn:['Kanal kolu','Çıkış ızgarası']}},
  p3:{0:{ti:'Kartal Sırtı',d:'Aydınlatma fişekleri gökyüzünü yaktı. Selim ve Mert kayalığa koşarken sen ateşle düşmanı oyala.',arena:'dag',allies:0,
       q:[['rifle','kneel','rifle','rifle','kneel']],sn:['Sırt']}},
  f1:{1:{ti:'Köprü karakolu',d:'Kaçışın son engeli köprüdeki karakol. Ele geçirdiğiniz silahlarla karakolu basın.',arena:'karakol',allies:2,wl:['rifle'],
       q:[['rifle','kneel','rifle'],['rifle','rpg','kneel','rifle']],sn:['Nöbet kulübesi','Köprü']}}},
 kostebek:{
  m2:{2:{ti:'Gece gözaltısı',d:'Kriptografın evine gece yarısı giriyorsun. Kardeşinin adamları silahlı; zarfları yakmadan önce içeri gir.',arena:'yerleske',allies:2,cv:{p:.65,ok:{kanit:12},no:{kanit:-6,gizlilik:-10}},
       q:[['rifle','kneel','rifle'],['rifle','rifle','kneel','rifle']],sn:['Bahçe kapısı','Ev']}},
  y2:{0:{ti:'Lojman baskını',d:'Kaan\'ı lojmanında yakalamalısın. Vaskar\'ın iki koruması onu kaçırmak için bekliyor.',arena:'sehir',allies:2,cv:{p:.65,ok:{kanit:10,guven:4},no:{gizlilik:-12,guven:-6}},
       q:[['rifle','kneel','rifle'],['rifle','truck','kneel','rifle']],sn:['Sokak','Lojman girişi']}},
  v1:{2:{ti:'Postane önü',d:'Kaan zarfı postaneye bırakmak üzere. Vaskar\'ın adamları sokağı tutmuş. Zarfı almadan bırakma.',arena:'sehir',allies:1,cv:{p:.6,ok:{kanit:14},no:{kanit:-6,gizlilik:-12}},
       q:[['rifle','kneel','rifle','rifle'],['rifle','truck','rifle','kneel']],sn:['Meydan','Postane']}},
  z1:{0:{ti:'Demir Kapı gecesi',d:'Bahçıvan\'ı tutuklama emri sende. Vaskar\'ın kaçış ekibi yerleşkeye sızdı. Onu kaçırmadan yakala.',arena:'yerleske',allies:3,tier:2,
       q:[['rifle','kneel','rifle','rifle'],['rifle','rpg','kneel','truck','rifle']],sn:['Yerleşke kapısı','Arşiv binası']}}},
 kriz:{
  r1:{0:{ti:'Drone üssü',d:'Tuna\'nın özel kuvvet timi sınırın ötesindeki drone üssüne giriyor. Operasyonu sahadaki timin gözünden sen yönet.',arena:'radar',allies:3,cv:{p:.65,ok:{hazirlik:8,halk:4},no:{halk:-6,diplomasi:-6}},
       q:[['rifle','kneel','rifle','truck'],['rifle','rpg','kneel','truck']],sn:['Çit hattı','Kontrol kulesi']}},
  s2:{2:{ti:'Nokta operasyonu',d:'Morav\'ın komuta merkezi bir dağ köşkünde. Tim gece iniyor; Morav\'ın kanıt arşivini ele geçir.',arena:'hvt',allies:3,cv:{p:.6,ok:{hazirlik:10,halk:6},no:{diplomasi:-10,halk:-6}},
       q:[['rifle','kneel','rifle'],['rifle','rpg','kneel','rifle','truck']],sn:['Dış avlu','Köşk']}},
  t2:{0:{ti:'Batarya baskını',d:'Sınırdaki batarya sivil köylere ateş açıyor. Sadece bataryayı sustur; savaşı büyütme.',arena:'dag',allies:3,cv:{p:.65,ok:{halk:8,hazirlik:6},no:{halk:-8,diplomasi:-6}},
       q:[['rifle','kneel','rifle','truck'],['rifle','rpg','kneel','truck']],sn:['Sırt','Batarya mevzisi']}},
  u1:{2:{ti:'Sınır tankları',d:'Morav\'ın tankları sınırda toplanıyor. Tank avcısı timle hattı tut, zırhlıları vur.',arena:'cephe',allies:4,tier:2,cv:{p:.6,ok:{hazirlik:10,halk:4},no:{hazirlik:-10,halk:-6}},
       q:[['rifle','rpg','kneel','truck'],['rifle','rpg','tank','kneel','tank']],sn:['Ön hat','Zırhlı kol']}}}};
/* Esir · p3: "ikisini kayalığa gönder, sen oyala" seçeneği artık sonucu savaşla belirlenen bir seçenek */
function fight61Patch(){try{const t=tale32('esir');const o=t&&t.scenes.p3&&t.scenes.p3.ch&&t.scenes.p3.ch[0];
 if(o&&o.p==null&&o.go){o.p=.55;o.ok=o.no=o.go;o.okset=o.noset=o.set||{covered:1};o.okfx={bag:15,saglik:-12};o.nofx={bag:8,saglik:-28};delete o.go;delete o.set;delete o.fx}}catch(e){}
 for(const tid in FIGHT61){const t=tale32(tid);if(!t)continue;for(const sid in FIGHT61[tid]){const sc=t.scenes[sid];if(!sc||!sc.ch)continue;for(const i in FIGHT61[tid][sid]){const o=sc.ch[+i],F=FIGHT61[tid][sid][i];if(!o)continue;
   if(o.p==null&&o.go!=null&&F.cv){o.p=F.cv.p;o.ok=o.no=o.go;o.okfx=F.cv.ok;o.nofx=F.cv.no;delete o.go}
   if(o.p!=null)o.fight=F}}}}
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
Hikâye Paketi ile oynanır|Played with the Story Pack|ストーリーパックでプレイ|Se juega con el Paquete de Historias|Se joue avec le Pack Histoires|Mit dem Story-Paket spielbar
🔒 Hikâye Paketi|🔒 Story Pack|🔒 ストーリーパック|🔒 Paquete de Historias|🔒 Pack Histoires|🔒 Story-Paket
🔒 Hikâye Paketi ile|🔒 With the Story Pack|🔒 ストーリーパックで|🔒 Con el Paquete de Historias|🔒 Avec le Pack Histoires|🔒 Mit dem Story-Paket
🔒 Hikâye Paketi ile oyna|🔒 Play with the Story Pack|🔒 ストーリーパックでプレイ|🔒 Juega con el Paquete de Historias|🔒 Joue avec le Pack Histoires|🔒 Mit dem Story-Paket spielen
Hikâye Paketi ile oyna|Play with the Story Pack|ストーリーパックでプレイ|Juega con el Paquete de Historias|Joue avec le Pack Histoires|Mit dem Story-Paket spielen
4 sinematik hikâye · elle oynanan 3D çatışmalar · Hikâye Paketi ile|4 cinematic stories · 3D battles you play yourself · with the Story Pack|4つのシネマティックストーリー · 自分で戦う3D戦闘 · ストーリーパックで|4 historias cinematográficas · combates 3D que juegas tú · con el Paquete de Historias|4 histoires cinématiques · combats 3D à jouer toi-même · avec le Pack Histoires|4 filmische Geschichten · 3D-Kämpfe zum Selbstspielen · mit dem Story-Paket
Kanal kaçışı|Canal escape|運河からの脱出|Huida por el canal|Fuite par le canal|Flucht durch den Kanal
Subay avı|Officer hunt|将校狩り|Caza de oficiales|Chasse aux officiers|Offiziersjagd
Köprü tuzağı|Bridge trap|橋の罠|Trampa en el puente|Piège du pont|Brückenfalle
Gece gözaltısı|Night arrest|夜間拘束|Detención nocturna|Arrestation de nuit|Nächtliche Festnahme
Lojman baskını|Quarters raid|宿舎急襲|Asalto a la residencia|Raid sur le logement|Razzia in der Unterkunft
Postane önü|Outside the post office|郵便局前|Frente a la oficina de correos|Devant la poste|Vor der Post
Demir Kapı gecesi|Night of Iron Gate|鉄の門の夜|La noche de Puerta de Hierro|La nuit de Porte de Fer|Nacht des Eisernen Tors
Drone üssü|Drone base|ドローン基地|Base de drones|Base de drones|Drohnenbasis
Nokta operasyonu|Precision operation|ピンポイント作戦|Operación quirúrgica|Opération ciblée|Gezielte Operation
Batarya baskını|Battery raid|砲台急襲|Asalto a la batería|Raid sur la batterie|Angriff auf die Batterie
Sınır tankları|Border tanks|国境の戦車|Tanques fronterizos|Chars à la frontière|Grenzpanzer
Bu hikâye seni bekliyor.|This story is waiting for you.|この物語があなたを待っている。|Esta historia te espera.|Cette histoire t'attend.|Diese Geschichte wartet auf dich.
Her kararın bambaşka bir sona götürdüğü bölümler ve elle oynanan 3D çatışmalar. Paketi aç, hemen başla.|Chapters where every choice leads to a different ending, and 3D battles you play yourself. Unlock the pack and start now.|選択ごとに異なる結末へ導く章と、自分で戦う3D戦闘。パックを解放して今すぐ始めよう。|Capítulos donde cada decisión lleva a otro final y combates 3D que juegas tú. Desbloquea el paquete y empieza ya.|Des chapitres où chaque choix mène à une autre fin et des combats 3D à jouer toi-même. Débloque le pack et commence maintenant.|Kapitel, in denen jede Entscheidung zu einem anderen Ende führt, und 3D-Kämpfe zum Selbstspielen. Schalte das Paket frei und leg los.
Bu hikâye ve diğer tüm sinematik hikâyeler Hikâye Paketi'nde. Her kararın bambaşka bir sona götürdüğü bölümler, elle oynanan 3D çatışmalar ve gizli sonlar seni bekliyor.|This story and every other cinematic story are in the Story Pack. Chapters where every choice leads to a different ending, 3D battles you play yourself and hidden endings await you.|この物語とすべてのシネマティックストーリーはストーリーパックに含まれています。選択ごとに異なる結末へ導く章、自分で戦う3D戦闘、隠しエンディングが待っています。|Esta historia y todas las demás historias cinematográficas están en el Paquete de Historias. Te esperan capítulos donde cada decisión lleva a un final distinto, combates 3D que juegas tú y finales ocultos.|Cette histoire et toutes les autres histoires cinématiques sont dans le Pack Histoires. Des chapitres où chaque choix mène à une fin différente, des combats 3D à jouer toi-même et des fins cachées t'attendent.|Diese und alle anderen filmischen Geschichten sind im Story-Paket. Kapitel, in denen jede Entscheidung zu einem anderen Ende führt, 3D-Kämpfe zum Selbstspielen und versteckte Enden warten auf dich.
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
 if(!hasStory32()){try{A.store33('p')}catch(e){}return}const f=it.f;
 fpsStart58({kind:'kara',arena:f.arena,q:f.q,sn:f.sn,allies:f.allies,tier:f.tier||1,wl:f.wl,ti:f.ti,cb:r=>{try{toast(r.win?'Çatışmayı kazandın.':'Çatışma kötü geçti.')}catch(e){}render()}})}
if(typeof A32!=='undefined')A32.fg61p=v=>fight61Practice(v);
if(typeof vTaleIntro32==='function'){const _vi61=vTaleIntro32;vTaleIntro32=function(t){let h=_vi61.apply(this,arguments);try{const L=fight61List(t.id);if(!L.length)return h;
 const pk=hasStory32();const blk=`<div class="fl61"><div class="fl61h"><b>🎯 Elle oynanan çatışmalar</b><small>Hikâyede bu anlara geldiğinde savaşa kendin girersin. Buradan da hemen deneyebilirsin.</small></div>
  ${L.map(x=>{const lk=!pk;return `<button class="fl61r${lk?' lk':''}" data-a="fg61p" data-v="${t.id}|${x.sid}|${x.i}"><span class="fl61c">${x.c+1}. bölüm</span><span class="grow"><b>${esc(x.f.ti)}</b><small>${x.f.allies?`Yanında ${x.f.allies} asker`:'Tek başınasın'} · ${x.f.q.length} hat</small></span><em>${lk?'🔒 Paket':'Oyna ›'}</em></button>`}).join('')}</div>`;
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

/* ---- v61r · Çatışma sonucu hikâyeye yansısın ----
   İki sonucu da aynı sahneye giden çatışmalarda kazan/kaybet ayrı bir sonuç metniyle anlatılır. */
const FR61={
 efsane:{b2:{1:["Zeynep'in kurşunları subayları birer birer buluyor. Komutasız kalan piyade dağılıyor, tanklar geri dönüyor.","Zeynep iki subayı vurdu ama piyade dağılmadı; siperde göğüs göğüse çatıştınız. Saldırı durdu, bedeli ağır oldu."],
  2:["Tanklar köprü ağzına girer girmez molotoflar uçuyor. Öndeki iki tank alev alıyor, arkadakiler geri çekiliyor.","Molotoflar geç atıldı. Bir tankı yaktınız ama diğeri siperi taradı; yaralıların var, cephane azaldı."]}},
 kostebek:{m2:{2:["Kapıyı kırdığınızda kardeşi zarfları sobaya atmak üzereydi. Zarfların hepsini yanmadan aldın, Leyla gözaltında.","İçeri girdiğinde soba harıl harıl yanıyordu. Leyla gözaltında ama zarflar kül oldu; kardeşi arka kapıdan kaçtı."]},
  y2:{0:["Vaskar'ın korumaları etkisiz hale getirildi. Kaan'ı arabaya binmek üzereyken yakaladın; kimse kaçamadı.","Kaan'ı yakaladın ama korumalardan biri kaçtı. Vaskar artık peşinde olduğunu biliyor."]},
  v1:{2:["Kaan'ı postane kapısında durdurdun, zarf elinde. Vaskar'ın adamları geri çekildi.","Çatışma uzadı. Kaan kalabalığa karıştı ve zarf postaya verildi. Bütün sokak olanları gördü."]}},
 kriz:{r1:{0:["Operasyon başarılı. Tuna'nın timi kontrol kulesini ele geçirdi, dronları hangarlarında yaktı ve üssün kayıtlarını alıp kayıpsız döndü.","Tim üssü yaktı ama çıkışta ağır ateş altında kaldı; iki asker yaralı döndü. Üssün kayıtları alınamadı."]},
  s2:{2:["Tim gece köşke indi. Morav'ın kanıt arşivi ele geçirildi; Kerem dosyaları incelemeye başladı. Morav son anda kaçtı.","Köşk boştu; Morav'ın adamları arşivi yakmıştı. Tim çatışarak çekildi ve Vaskar operasyonu dünyaya duyurdu."]},
  t2:{0:["Batarya susturuldu. Tim sadece topları vurdu, tek bir sivile zarar gelmedi. Köylüler ilk kez geceyi rahat geçiriyor.","Batarya sustu ama tim çekilirken bir köy evi ateş altında kaldı. Vaskar sivil kayıp olduğunu iddia ediyor."]},
  u1:{2:["Tank avcıları sınırdaki zırhlı kolu durdurdu. Yedi tank yanıyor; Morav'ın kuzey kanadı çöktü.","Zırhlı kol durdu ama ağır kayıp verdik. Tank avcısı timden dört asker yaralı."]}}};
for(const tid in FR61)for(const sid in FR61[tid])for(const i in FR61[tid][sid]){const F=FIGHT61[tid]&&FIGHT61[tid][sid]&&FIGHT61[tid][sid][i];if(F){F.w=FR61[tid][sid][i][0];F.l=FR61[tid][sid][i][1]}}
/* Köstebek · postane: çatışma kaybedilirse zarf da kaçar */
(function(){try{const t=tale32('kostebek');const o=t&&t.scenes.v1&&t.scenes.v1.ch&&t.scenes.v1.ch[2];if(o&&o.p!=null){o.noset=Object.assign({},o.noset||{},{letter:0,letterLost:1})}}catch(e){}})();
if(typeof taleChoose32==='function'){const _tc61=taleChoose32;taleChoose32=function(i,forced){let F=null;
 try{const t=tale32(T32.id),R=tp32(T32.id).run,sc=t.scenes[R.sc];const o=taleOpts32(sc,R)[+i];if(o&&o.fight&&o.fight.w)F=o.fight}catch(e){}
 const r=_tc61.apply(this,arguments);
 try{const R=tp32(T32.id).run;if(F&&R&&R.last&&R.last.roll){R.last.f61={ok:!!R.last.roll.ok,ti:F.ti,tx:R.last.roll.ok?F.w:F.l};tpSave32();render()}}catch(e){}
 return r}}
if(typeof vTale32==='function'){const _vt61=vTale32;vTale32=function(){let h=_vt61.apply(this,arguments);
 try{const R=tp32(T32.id).run;const f=R&&R.last&&R.last.f61;if(f){const k=h.indexOf('<div class="tbody32">');
  const blk=`<div class="fr61 ${f.ok?'w':'l'}"><div class="fr61k">${f.ok?'Çatışma kazanıldı':'Çatışma kaybedildi'}</div><b>${esc(f.ti)}</b><p>${esc(f.tx)}</p></div>`;
  if(k>=0)h=h.slice(0,k)+blk+h.slice(k)}}catch(e){}return h}}
(function(){const st=document.createElement('style');st.textContent=`
.fr61{margin:10px 0 12px;padding:12px 14px;border-radius:14px;border:1px solid rgba(110,200,120,.5);background:linear-gradient(160deg,rgba(70,150,80,.22),rgba(14,15,11,.85) 70%)}
.fr61.l{border-color:rgba(255,110,80,.55);background:linear-gradient(160deg,rgba(200,70,50,.22),rgba(14,15,11,.85) 70%)}
.fr61k{font-family:'Barlow Condensed',sans-serif;letter-spacing:.2em;font-size:12px;text-transform:uppercase;color:#8fe08f}.fr61.l .fr61k{color:#ff8a6a}
.fr61 b{display:block;font-size:17px;margin:3px 0 4px;color:#f3ead2}.fr61 p{margin:0;font-size:14px;line-height:1.5;opacity:.92}`;document.head.appendChild(st)})();
if(typeof i18Add==='function')i18Add(`Çatışma kazanıldı|Battle won|戦闘に勝利|Combate ganado|Combat gagné|Kampf gewonnen
Çatışma kaybedildi|Battle lost|戦闘に敗北|Combate perdido|Combat perdu|Kampf verloren
Zeynep'in kurşunları subayları birer birer buluyor. Komutasız kalan piyade dağılıyor, tanklar geri dönüyor.|Zeynep's bullets find the officers one by one. Leaderless, the infantry scatters and the tanks turn back.|ゼイネプの弾丸が将校を一人ずつ仕留める。指揮官を失った歩兵は散り、戦車は引き返す。|Las balas de Zeynep encuentran a los oficiales uno a uno. Sin mando, la infantería se dispersa y los tanques dan media vuelta.|Les balles de Zeynep trouvent les officiers un à un. Sans chefs, l'infanterie se disperse et les chars font demi-tour.|Zeyneps Kugeln finden die Offiziere einen nach dem anderen. Führungslos zerstreut sich die Infanterie, die Panzer drehen ab.
Zeynep iki subayı vurdu ama piyade dağılmadı; siperde göğüs göğüse çatıştınız. Saldırı durdu, bedeli ağır oldu.|Zeynep hit two officers but the infantry held together; you fought hand to hand in the trench. The attack stopped, at a heavy price.|ゼイネプは将校二人を撃ったが歩兵は崩れず、塹壕で白兵戦になった。攻撃は止まったが、代償は大きかった。|Zeynep abatió a dos oficiales, pero la infantería no se dispersó; lucharon cuerpo a cuerpo en la trinchera. El ataque se detuvo a un alto precio.|Zeynep a abattu deux officiers, mais l'infanterie a tenu ; vous vous êtes battus au corps à corps dans la tranchée. L'attaque s'est arrêtée, à un prix lourd.|Zeynep traf zwei Offiziere, doch die Infanterie hielt zusammen; ihr habt im Graben Mann gegen Mann gekämpft. Der Angriff stoppte, zu einem hohen Preis.
Tanklar köprü ağzına girer girmez molotoflar uçuyor. Öndeki iki tank alev alıyor, arkadakiler geri çekiliyor.|The moment the tanks reach the bridge mouth, the Molotovs fly. The two lead tanks catch fire and the rest pull back.|戦車が橋口に入った瞬間、火炎瓶が飛ぶ。先頭の二両が炎上し、後続は退却する。|En cuanto los tanques entran en la boca del puente, vuelan los molotovs. Los dos primeros arden y los demás retroceden.|Dès que les chars atteignent l'entrée du pont, les cocktails Molotov volent. Les deux chars de tête prennent feu, les autres reculent.|Kaum erreichen die Panzer den Brückeneingang, fliegen die Molotows. Die beiden vorderen Panzer brennen, der Rest zieht sich zurück.
Molotoflar geç atıldı. Bir tankı yaktınız ama diğeri siperi taradı; yaralıların var, cephane azaldı.|The Molotovs came too late. You burned one tank, but the other raked the trench; you have wounded and ammo is low.|火炎瓶が遅すぎた。一両は燃やしたが、もう一両が塹壕を掃射した。負傷者が出て、弾薬も減った。|Los molotovs llegaron tarde. Quemaron un tanque, pero el otro barrió la trinchera; tienes heridos y poca munición.|Les cocktails sont partis trop tard. Un char a brûlé, mais l'autre a balayé la tranchée ; tu as des blessés et peu de munitions.|Die Molotows kamen zu spät. Ein Panzer brannte, doch der andere bestrich den Graben; du hast Verwundete und kaum Munition.
Kapıyı kırdığınızda kardeşi zarfları sobaya atmak üzereydi. Zarfların hepsini yanmadan aldın, Leyla gözaltında.|When you broke down the door, her brother was about to throw the envelopes into the stove. You seized every one unburned, and Leyla is in custody.|扉を破ったとき、弟は封筒をストーブに投げ込もうとしていた。封筒はすべて無傷で押収し、レイラを拘束した。|Al derribar la puerta, su hermano estaba a punto de echar los sobres a la estufa. Los recuperaste todos intactos y Leyla está detenida.|Quand vous avez enfoncé la porte, son frère allait jeter les enveloppes dans le poêle. Tu les as toutes récupérées intactes, et Leyla est en garde à vue.|Als ihr die Tür eingetreten habt, wollte ihr Bruder die Umschläge gerade in den Ofen werfen. Du hast alle unversehrt sichergestellt, Leyla ist in Gewahrsam.
İçeri girdiğinde soba harıl harıl yanıyordu. Leyla gözaltında ama zarflar kül oldu; kardeşi arka kapıdan kaçtı.|When you got inside, the stove was roaring. Leyla is in custody, but the envelopes are ash and her brother escaped out the back.|中に入るとストーブが燃え盛っていた。レイラは拘束したが封筒は灰になり、弟は裏口から逃げた。|Cuando entraste, la estufa ardía con fuerza. Leyla está detenida, pero los sobres son ceniza y su hermano huyó por la puerta trasera.|Quand tu es entré, le poêle ronflait. Leyla est en garde à vue, mais les enveloppes sont en cendres et son frère s'est enfui par l'arrière.|Als du hineinkamst, loderte der Ofen. Leyla ist in Gewahrsam, doch die Umschläge sind Asche und ihr Bruder ist durch die Hintertür geflohen.
Vaskar'ın korumaları etkisiz hale getirildi. Kaan'ı arabaya binmek üzereyken yakaladın; kimse kaçamadı.|Vaskar's bodyguards were neutralised. You caught Kaan just as he was getting into the car; nobody got away.|ヴァスカルの護衛は無力化された。車に乗り込む寸前のカーンを確保し、誰も逃がさなかった。|Los escoltas de Vaskar fueron neutralizados. Atrapaste a Kaan justo cuando subía al coche; nadie escapó.|Les gardes du corps de Vaskar ont été neutralisés. Tu as attrapé Kaan au moment où il montait en voiture ; personne ne s'est échappé.|Vaskars Leibwächter wurden ausgeschaltet. Du hast Kaan erwischt, als er gerade ins Auto stieg; niemand ist entkommen.
Kaan'ı yakaladın ama korumalardan biri kaçtı. Vaskar artık peşinde olduğunu biliyor.|You caught Kaan, but one of the bodyguards got away. Vaskar now knows you're onto them.|カーンは確保したが、護衛の一人が逃げた。ヴァスカルはこちらの動きに気づいた。|Atrapaste a Kaan, pero uno de los escoltas escapó. Vaskar ya sabe que vas tras ellos.|Tu as attrapé Kaan, mais l'un des gardes s'est échappé. Vaskar sait maintenant que tu es sur leur piste.|Du hast Kaan erwischt, aber einer der Leibwächter ist entkommen. Vaskar weiß jetzt, dass du ihnen auf der Spur bist.
Kaan'ı postane kapısında durdurdun, zarf elinde. Vaskar'ın adamları geri çekildi.|You stopped Kaan at the post office door with the envelope in his hand. Vaskar's men pulled back.|郵便局の入口で封筒を手にしたカーンを止めた。ヴァスカルの手下は退いた。|Detuviste a Kaan en la puerta de correos con el sobre en la mano. Los hombres de Vaskar se retiraron.|Tu as arrêté Kaan à la porte de la poste, l'enveloppe à la main. Les hommes de Vaskar ont reculé.|Du hast Kaan an der Tür der Post gestoppt, den Umschlag in der Hand. Vaskars Männer zogen sich zurück.
Çatışma uzadı. Kaan kalabalığa karıştı ve zarf postaya verildi. Bütün sokak olanları gördü.|The fight dragged on. Kaan slipped into the crowd and the envelope was posted. The whole street saw what happened.|戦闘は長引いた。カーンは人混みに紛れ、封筒は投函された。通り中が一部始終を見ていた。|El combate se alargó. Kaan se perdió entre la multitud y el sobre fue enviado. Toda la calle vio lo ocurrido.|Le combat s'est éternisé. Kaan s'est fondu dans la foule et l'enveloppe est partie. Toute la rue a tout vu.|Der Kampf zog sich hin. Kaan tauchte in der Menge unter und der Umschlag wurde verschickt. Die ganze Straße hat alles gesehen.
Operasyon başarılı. Tuna'nın timi kontrol kulesini ele geçirdi, dronları hangarlarında yaktı ve üssün kayıtlarını alıp kayıpsız döndü.|Operation successful. Tuna's team seized the control tower, burned the drones in their hangars and came back with the base's records and no losses.|作戦成功。トゥナのチームは管制塔を制圧し、格納庫のドローンを焼き払い、基地の記録を持って無傷で帰還した。|Operación exitosa. El equipo de Tuna tomó la torre de control, quemó los drones en sus hangares y volvió con los registros de la base y sin bajas.|Opération réussie. L'équipe de Tuna a pris la tour de contrôle, brûlé les drones dans leurs hangars et est revenue avec les archives de la base, sans pertes.|Operation erfolgreich. Tunas Team nahm den Kontrollturm ein, verbrannte die Drohnen in ihren Hangars und kehrte ohne Verluste mit den Aufzeichnungen der Basis zurück.
Tim üssü yaktı ama çıkışta ağır ateş altında kaldı; iki asker yaralı döndü. Üssün kayıtları alınamadı.|The team burned the base but came under heavy fire on the way out; two soldiers came back wounded. The base's records couldn't be taken.|チームは基地を焼いたが、撤収時に激しい砲火を浴び、兵士二人が負傷して戻った。基地の記録は回収できなかった。|El equipo quemó la base, pero quedó bajo fuego intenso al salir; dos soldados volvieron heridos. No se pudieron llevar los registros.|L'équipe a brûlé la base mais a essuyé un feu nourri à la sortie ; deux soldats sont revenus blessés. Les archives n'ont pas pu être récupérées.|Das Team brannte die Basis nieder, geriet beim Rückzug aber unter schweres Feuer; zwei Soldaten kamen verwundet zurück. Die Aufzeichnungen konnten nicht mitgenommen werden.
Tim gece köşke indi. Morav'ın kanıt arşivi ele geçirildi; Kerem dosyaları incelemeye başladı. Morav son anda kaçtı.|The team landed at the lodge by night. Morav's evidence archive was seized and Kerem has started going through the files. Morav escaped at the last moment.|チームは夜間に山荘へ降下した。モラヴの証拠記録を押収し、ケレムが資料の分析を始めた。モラヴは直前に逃げた。|El equipo descendió de noche sobre la casa. Se capturó el archivo de pruebas de Morav y Kerem empezó a revisarlo. Morav escapó en el último momento.|L'équipe s'est posée de nuit au chalet. Les archives de Morav ont été saisies et Kerem a commencé à les éplucher. Morav s'est échappé au dernier moment.|Das Team landete nachts an der Berghütte. Moravs Beweisarchiv wurde sichergestellt, Kerem sichtet bereits die Akten. Morav entkam im letzten Moment.
Köşk boştu; Morav'ın adamları arşivi yakmıştı. Tim çatışarak çekildi ve Vaskar operasyonu dünyaya duyurdu.|The lodge was empty; Morav's men had burned the archive. The team fought its way out, and Vaskar announced the operation to the world.|山荘はもぬけの殻で、モラヴの部下が記録を焼いていた。チームは交戦しながら撤退し、ヴァスカルは作戦を世界に公表した。|La casa estaba vacía; los hombres de Morav habían quemado el archivo. El equipo se retiró combatiendo y Vaskar anunció la operación al mundo.|Le chalet était vide ; les hommes de Morav avaient brûlé les archives. L'équipe s'est repliée en combattant, et Vaskar a dénoncé l'opération au monde entier.|Die Hütte war leer; Moravs Leute hatten das Archiv verbrannt. Das Team kämpfte sich frei, und Vaskar machte die Operation weltweit publik.
Batarya susturuldu. Tim sadece topları vurdu, tek bir sivile zarar gelmedi. Köylüler ilk kez geceyi rahat geçiriyor.|The battery is silenced. The team hit only the guns and not a single civilian was harmed. For the first time the villagers sleep in peace.|砲台は沈黙した。チームは砲だけを狙い、民間人に一人の被害も出なかった。村人たちは初めて安心して夜を過ごしている。|La batería fue silenciada. El equipo solo atacó los cañones y ningún civil resultó herido. Por primera vez los aldeanos duermen tranquilos.|La batterie est réduite au silence. L'équipe n'a visé que les canons, aucun civil n'a été touché. Pour la première fois, les villageois dorment en paix.|Die Batterie schweigt. Das Team traf nur die Geschütze, kein einziger Zivilist kam zu Schaden. Zum ersten Mal schlafen die Dorfbewohner ruhig.
Batarya sustu ama tim çekilirken bir köy evi ateş altında kaldı. Vaskar sivil kayıp olduğunu iddia ediyor.|The battery went quiet, but a village house was caught in the fire as the team withdrew. Vaskar claims civilian casualties.|砲台は沈黙したが、撤収中に村の家が砲火に巻き込まれた。ヴァスカルは民間人の犠牲を主張している。|La batería calló, pero una casa del pueblo quedó bajo el fuego durante la retirada. Vaskar denuncia víctimas civiles.|La batterie s'est tue, mais une maison du village a été prise sous le feu pendant le repli. Vaskar affirme qu'il y a des victimes civiles.|Die Batterie verstummte, doch beim Rückzug geriet ein Dorfhaus unter Beschuss. Vaskar behauptet, es gebe zivile Opfer.
Tank avcıları sınırdaki zırhlı kolu durdurdu. Yedi tank yanıyor; Morav'ın kuzey kanadı çöktü.|The tank hunters stopped the armoured column at the border. Seven tanks are burning; Morav's northern flank has collapsed.|対戦車チームが国境の機甲部隊を食い止めた。戦車七両が炎上し、モラヴの北翼は崩壊した。|Los cazatanques detuvieron la columna blindada en la frontera. Siete tanques arden; el flanco norte de Morav se derrumbó.|Les chasseurs de chars ont stoppé la colonne blindée à la frontière. Sept chars brûlent ; le flanc nord de Morav s'est effondré.|Die Panzerjäger stoppten die Panzerkolonne an der Grenze. Sieben Panzer brennen; Moravs Nordflanke ist zusammengebrochen.
Zırhlı kol durdu ama ağır kayıp verdik. Tank avcısı timden dört asker yaralı.|The armoured column stopped, but we took heavy losses. Four soldiers from the tank-hunter team are wounded.|機甲部隊は止まったが、こちらの損害も大きい。対戦車チームの兵士四人が負傷した。|La columna blindada se detuvo, pero sufrimos graves pérdidas. Cuatro soldados del equipo cazatanques están heridos.|La colonne blindée s'est arrêtée, mais nos pertes sont lourdes. Quatre soldats de l'équipe antichar sont blessés.|Die Panzerkolonne kam zum Stehen, doch wir hatten schwere Verluste. Vier Soldaten des Panzerjägerteams sind verwundet.`);
