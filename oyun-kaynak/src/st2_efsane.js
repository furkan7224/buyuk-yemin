/* =====================================================================
   HİKÂYE · EFSANE BİRLİK (v52 yeniden yazım)
   Sen: Teğmen, 3. Bölük'ün yeni komutanı · Başçavuş Hızır Demirtaş · Çavuş Zeynep Aral (keskin nişancı)
   Onbaşı Can (telsizci) · Er Emre "Profesör" (patlayıcı) · Albay Sezer (karargâh, telsiz)
   Düşman: kurgusal Vaskar 4. Zırhlı Tümeni
   ===================================================================== */
(function(){
const EMB=['#1a0a06','#4a1a0c','#a5401a','#e2843a'],GR=['#ff9a4a','#2a1a10',.22,.32];
const ARTS={
 cover:()=>cover52({seed:5,sky:EMB,grade:GR,layers:[['sun',{x:180,y:236,r:34,c:'#ff8a3a',c2:'#ffd28a'}],['rays',{x:180,y:236,a0:190,a1:350,n:11,o:.12,len:300,wd:14}],['embers',{n:50,y0:.1,sp:.8}],['mtn',{y:.7,amp:.12,c:'#3a1608',n:7,smooth:1}],['fire',{x:60,y:.74,s:1.1,smoke:1}],['fire',{x:310,y:.72,s:.8,smoke:1}],['bridge',{y:.76,sp:90,ah:42,c:'#120604',x0:-20}],['ground',{y:.8,c:'#0b0403'}],['men',{list:[['stand',180,300,1.55],['kneel',120,296,1.3],['stand',236,298,1.4,1],['walk',80,292,1.1],['kneel',270,292,1.15,1]],rim:'#ffb070',c:'#070302'}],['band',{y:.8,h:.2,o1:0,o2:.9}]]}),
 dusk:()=>scene52({seed:41,sky:['#1a1420','#4a2a30','#b0603a','#e8a05a'],grade:GR,layers:[['sun',{x:290,y:130,r:18,c:'#ff9a4a'}],['mtn',{y:.66,amp:.12,c:'#3a2026',smooth:1}],['bridge',{y:.72,sp:80,ah:30,c:'#140a08',x0:10}],['water',{y:.76,c1:'#4a2a28',c2:'#120808',hl:'#ffb070',n:24}],['men',{list:[['officer',70,186,1.05],['stand',104,186,1,1]],rim:'#ffb070',c:'#080404'}]]}),
 camp:()=>scene52({seed:42,sky:['#0a0806','#1a120c','#2a1c10'],grade:GR,layers:[['stars',{n:30,top:.35}],['fire',{x:180,y:.86,s:.8}],['embers',{n:24,y0:.3,sp:.5}],['men',{list:[['seat',120,186,1.1],['seat',240,188,1.1,1],['stand',290,190,1.05,1],['seat',80,190,1]],rim:'#ffb070',c:'#060302'}],['ground',{y:.94,c:'#050302'}]]}),
 bridge:()=>scene52({seed:43,sky:['#2a2420','#5a4030','#a06a40'],grade:GR,layers:[['mtn',{y:.55,amp:.1,c:'#4a3428',smooth:1}],['fog',{y:.6,n:3,o:.12,c:'#ffd0a0'}],['bridge',{y:.62,sp:70,ah:34,c:'#1a0e08',x0:-10}],['water',{y:.68,c1:'#5a3a28',c2:'#1a0e08',hl:'#ffc890',n:26}],['men',{list:[['kneel',60,120,.7],['stand',300,122,.7,1]],c:'#0a0604'}]]}),
 night:()=>scene52({seed:44,sky:['#03040a','#0a0e1a','#141826'],grade:['#7aa0ff','#ff9a4a',.15,.25],layers:[['stars',{n:60}],['flare',{x:250,y:40,r:90}],['mtn',{y:.6,amp:.12,c:'#10141c',smooth:1}],['ground',{y:.76,c:'#06070a'}],['tank',{x:250,y:.78,s:.9,lights:1,flip:1}],['tank',{x:320,y:.76,s:.7,lights:1,flip:1}],['tracer',{list:[[80,150,240,130],[100,140,300,138]]}],['men',{list:[['kneel',60,170,1.1],['kneel',110,172,1.05]],rim:'#ffd08a'}]]}),
 smoke:()=>scene52({seed:45,sky:['#2a2420','#3a3028','#5a4434'],grade:GR,layers:[['fire',{x:300,y:.7,s:1.2,smoke:1}],['fire',{x:60,y:.74,s:.8,smoke:1}],['ground',{y:.74,c:'#120c08'}],['tank',{x:200,y:.76,s:1.2,flip:1}],['embers',{n:30}],['men',{list:[['walk',100,180,1],['kneel',140,184,1]],rim:'#ffb070',c:'#060302'}]]}),
 sniper:()=>scene52({seed:46,sky:['#1a1418','#3a2a2a','#7a4a34'],grade:GR,layers:[['sun',{x:80,y:150,r:14,c:'#ff8a4a'}],['city',{y:.86,c:'#1a100c',min:20,max:50,bw:20}],['mtn',{y:.9,amp:.08,c:'#0c0806',smooth:1}],['path',{d:'M0 200 L0 150 Q90 132 200 150 L360 156 L360 200Z',c:'#060403'}],['men',{list:[['kneel',230,152,1.15]],rim:'#ffb070',c:'#050302'}]]}),
 refugees:()=>scene52({seed:47,sky:['#3a3a40','#6a5a50','#b08a60'],grade:GR,layers:[['sun',{x:300,y:80,r:12,c:'#ffc080'}],['mtn',{y:.6,amp:.1,c:'#4a4040',smooth:1}],['fire',{x:330,y:.6,s:.6,smoke:1}],['ground',{y:.66,c:'#2a2018'}],['path',{d:'M360 132 Q200 140 0 200 L120 200 Q240 150 360 138Z',c:'#3a2c20'}],['men',{list:[['civ',310,136,.5],['civ',290,140,.55],['civ',262,146,.6],['civ',236,150,.66],['civ',204,158,.74],['civ',176,164,.8],['civ',140,174,.9],['civ',104,186,1],['civ',72,196,1.1]],c:'#140e0a'}]]}),
 radio:()=>scene52({seed:48,sky:['#060504','#100c08','#1a140c'],grade:GR,layers:[['lamp',{x:180,y:26,w:120,c:'#ffb85a'}],['table',{x0:80,x1:280,y:.74,c:'#060403',top:'#ffb85a'}],['rect',{x:150,y:118,w:60,h:30,c:'#1a1a14'}],['rect',{x:156,y:124,w:22,h:8,c:'#7aff9a',o:.6}],['path',{d:'M205 118 L215 60',s:'#1a1a14',sw:2}],['heads',{list:[[110,150,1.2,'cap'],[260,150,1.2]],c:'#020202',rim:'#ffb85a'}]]}),
 dawn:()=>scene52({seed:49,sky:['#2a3040','#7a6a6a','#e09a6a','#ffd09a'],grade:['#ffc890','#30304a',.2,.24],layers:[['sun',{x:180,y:150,r:20,c:'#ffb070'}],['rays',{x:180,y:150,a0:200,a1:340,n:9,o:.12,len:240}],['mtn',{y:.7,amp:.08,c:'#3a3036',smooth:1}],['bridge',{y:.74,sp:90,ah:36,c:'#140c0a',x0:-20}],['men',{list:[['stand',150,146,.9],['stand',180,145,.95],['stand',212,146,.9,1],['kneel',120,146,.8]],rim:'#ffd09a',c:'#0a0606'}]]}),
 ash:()=>scene52({seed:50,sky:['#1a1816','#2a2622','#3a342e'],grade:['#a0a0a0','#3a2a20',.15,.3],layers:[['fog',{y:.5,n:4,o:.2,c:'#8a8070'}],['path',{d:'M0 150 L120 150 L140 170 M220 172 L240 150 L360 150',s:'#0a0806',sw:7}],['water',{y:.78,c1:'#2a2420',c2:'#0a0806',hl:'#8a8070',n:16}],['embers',{n:18,c:'#c0a080'}]]}),
 grave:()=>scene52({seed:51,sky:['#2a2a34','#4a4a54','#8a8090'],grade:['#c0c0d0','#2a2a3a',.15,.25],layers:[['mtn',{y:.68,amp:.06,c:'#3a3a44',smooth:1}],['ground',{y:.78,c:'#1a1a20'}],['path',{d:'M176 160 L176 110 L184 110 L184 160Z M160 124 L200 124 L200 132 L160 132Z',c:'#0c0c10'}],['path',{d:'M172 108 C 172 100 188 100 188 108Z',c:'#0c0c10'}],['men',{list:[['stand',110,180,1],['stand',250,180,1,1]],c:'#0c0c10'}]]})
};
const S={
/* ---------------- 1. BÖLÜM · LANETLİ BÖLÜK ---------------- */
a1:{c:0,art:'dusk',ti:'Taşköprü',b:`Gün batarken Taşköprü'ye varıyorsun. Sarp Nehri'nin üzerinde, iki yüz yıllık taş bir köprü. Ülkenin doğusunu batısına bağlayan son sağlam geçit.

Seni burada *3. Bölük* bekliyor. Altmış dört asker. Ordunun geri kalanı onlara başka bir ad takmış: *Lanetli Bölük.*

Bir yıl önce Sarıçay'da bir köprüyü kaybettiler. Komutanları Yüzbaşı Kaya askeri mahkemeye çıkarıldı ve cezaevinde öldü. O günden beri bölüğe gelen her teğmen ya tayin istedi ya da yaralanıp gitti.

Karşılamaya bir kişi çıkıyor: *Başçavuş Hızır Demirtaş.* Elli iki yaşında, otuz yıllık asker. Selam veriyor ama gözleri gülmüyor.

— Hoş geldiniz Teğmenim. Bir önceki teğmenimiz üç gün dayandı. Sizin için bahis açtılar.

Arkada, siperlerin içinde askerler kâğıt oynuyor. Kimse başını kaldırıp sana bakmıyor.`,
 ch:[{t:'Hemen içtima borusu çaldır. Kim olduğunu en baştan göster.',p:.5,okfx:{saygi:12,moral:-4},nofx:{saygi:-10,moral:-8},ok:'a2',no:'a2'},
     {t:'Hızır\'ı bir kenara çek: "Bana bu bölüğü anlat."',set:{hizirTalk:1},fx:{saygi:10},go:'a2'},
     {t:'Askerlerin yanına otur, bir el de sen oyna.',fx:{moral:12,saygi:4},go:'a2'}]},
a2:{c:0,art:'bridge',ti:'Kemerler',b:(st,fl)=>`${fl.hizirTalk?'Hızır bir sigara yakıyor. "Bu bölük iyi askerdir Teğmenim. Ama artık kimseye inanmıyorlar." Sonra seni köprüye götürüyor.\n\n':''}Köprünün ayaklarında istihkâmcıların döşediği patlayıcılar var. Kabloları *Er Emre* kontrol ediyor; bölükte ona "Profesör" diyorlar, inşaat mühendisliğini yarıda bırakıp gelmiş.

— Üç ayağa kırk kilo, Teğmenim. Bir düğmeye basarsanız iki yüz yıl on saniyede nehre gider.

Tepede, kayaların arasında bir dürbün parlıyor: *Çavuş Zeynep Aral*, bölüğün keskin nişancısı. Doğuya, düşmanın geleceği yola bakıyor.

Savunmayı nasıl kuracağına karar vermelisin.`,
 ch:[{t:'Doğu yakasında, köprünün önünde siper kazdır. Yolu oradan tutarsın.',set:{fwd:1},fx:{saygi:5},go:'a3'},
     {t:'Batı yakasına çekil. Köprüyü karşıdan ateş altında tut.',set:{back:1},fx:{moral:5},go:'a3'},
     {t:'Yola mayın döşet, Zeynep tepeden kollasın.',set:{mines:1},fx:{muhimmat:-10,saygi:6},go:'a3'}]},
a3:{c:0,art:'night',ti:'Yoklama',b:(st,fl)=>`Gece yarısı. Zeynep'in sesi telsizde:

— İki zırhlı araç, yola çıktılar. Keşif. Bizi yokluyorlar.

Farlar kapalı, yavaşça yaklaşıyorlar. ${fl.mines?'Mayınlı bölgeye üç yüz metre var.':fl.fwd?'Doğu siperlerine dört yüz metre var.':'Köprünün doğu ucuna beş yüz metre var.'}

Askerler sana bakıyor. Bu, bu bölükle ilk sınavın.`,
 ch:[{t:'Ateşi tut. Yakına gelsinler, sonra pusuya düşür.',p:(st,fl)=>fl.mines?.8:fl.fwd?.65:.5,okfx:{moral:15,saygi:12,muhimmat:-8},nofx:{moral:-12,saygi:-6,muhimmat:-12},okset:{firstWin:1},ok:'a4',no:'a4'},
     {t:'Zeynep\'e serbest ateş: önce sürücüleri vursun.',p:.7,okfx:{moral:10,saygi:8,muhimmat:-4},nofx:{moral:-6},okset:{zeynepTrust:1},ok:'a4',no:'a4'},
     {t:'Hiç ateş etme. Mevzilerini görmesinler.',set:{hidden:1},fx:{saygi:-4,moral:-4},go:'a4'}]},
a4:{c:0,art:'camp',ti:'Sarıçay',b:(st,fl)=>`${fl.firstWin?'İki araç da yanıyor. Siperlerde ilk kez bir kahkaha duyuyorsun.':fl.hidden?'Araçlar köprüye kadar gelip geri dönüyor. Ne gördüklerini bilmiyorsun.':'Araçlar geri çekiliyor. İlk karşılaşma berabere.'}

Sabaha karşı Hızır yanına oturuyor. Uzun bir sessizlikten sonra konuşuyor:

— Sarıçay'ı merak ediyorsunuz, biliyorum. Anlatayım. Köprünün üstünde üç yüz sivil vardı. Kadınlar, çocuklar. Karargâh "Uçurun" dedi. Yüzbaşı Kaya uçurmadı. Siviller geçti, ama düşman tankları da geçti. Karargâh bize "köprüyü kaybeden bölük" dedi. Kaya'yı mahkemeye verdiler.

Sigarasını söndürüyor.

— Bu bölük lanetli değil Teğmenim. Bu bölük, vicdanının bedelini ödüyor.`,
 ch:[{t:'"Kaya doğru olanı yapmış."',fx:{saygi:15},set:{kayaRight:1},go:'a5'},
     {t:'"Emir emirdir, Başçavuş. Burada öyle olacak."',fx:{saygi:-10,moral:-4},set:{strict:1},go:'a5'},
     {t:'Bir şey söyleme. Sadece dinle.',fx:{saygi:6,moral:5},go:'a5'}]},
a5:{c:0,art:'radio',ti:'72 Saat',b:(st,fl)=>`Şafakta telsiz cızırdıyor. *Albay Sezer*, karargâh:

— Teğmen, dinle. Vaskar 4. Zırhlı Tümeni yola çıktı. Kırk tank, iki piyade alayı. Hedefleri senin köprün.

Bir an sessizlik.

— Takviye birliklerimiz yetmiş iki saat sonra orada olabilir. O zamana kadar o köprüden tek bir tank geçmeyecek. Tutamazsan uçur. Anlaşıldı mı?

— Anlaşıldı, komutanım.

— Bir şey daha. Tümenin önünde bir mülteci kafilesi var. Binlerce sivil. Senin köprüne doğru yürüyorlar.

Telsiz kapanıyor. Hızır'la göz göze geliyorsunuz. İkiniz de aynı şeyi düşünüyorsunuz.

*Sarıçay.*`,
 ch:[{t:'Devam et',go:'b1'}]},

/* ---------------- 2. BÖLÜM · BİRİNCİ GÜN ---------------- */
b1:{c:1,art:'bridge',ti:'Hazırlık',b:`Tümenin öncüleri öğlene kadar burada olur. Elinde altı saat ve altmış dört asker var. Her şeyi yapamazsın.

Hızır listeyi okuyor:

— Siperler sığ. Tanksavar roketimiz on iki tane. Mayın iki sandık. Köyde terk edilmiş bir benzin istasyonu var. Ve Profesör'ün bir fikri var.

Emre heyecanla atılıyor:

— Köprünün doğusundaki yol iki kayanın arasından geçiyor. Oraya mayın döşersek ilk tank yolu tıkar, arkadakiler sıkışır.`,
 ch:[{t:'Siperleri derinleştir. Önce askerlerini koru.',set:{trench:1},fx:{saygi:6,moral:6},go:'b2'},
     {t:'Emre\'nin planı: kayaların arasına mayın.',set:{choke:1},fx:{muhimmat:-12,saygi:4},go:'b2'},
     {t:'Benzin istasyonundan yakıt ve şişe topla. Molotof yapın.',set:{molotov:1},fx:{moral:8},go:'b2'}]},
b2:{c:1,art:'smoke',ti:'Öğle',b:(st,fl)=>`Saat 12.10'da ilk top mermisi nehre düşüyor. Sonra bir tane daha. Sonra yer sarsılmaya başlıyor.

Altı tank ve arkalarında piyade, doğudan yaklaşıyor. ${fl.choke?'İlk tank iki kayanın arasına girdiği anda Emre\'nin mayını patlıyor. Tank yolu tıkıyor; arkadakiler duruyor.':fl.trench?'Askerlerin derin siperlerin içinde, top ateşini kayıpsız atlatıyor.':fl.molotov?'Şişeler hazır. Ama tanklar henüz menzilde değil.':'Top ateşi siperleri dövüyor.'}

Telsizci *Onbaşı Can* bağırıyor:

— Teğmenim, öndeki tank köprüye üç yüz metre!`,
 ch:[{t:'Can ve Emre yan yoldan dolaşsın, tankı roketle vursun.',p:(st,fl)=>fl.choke?.85:fl.trench?.6:.5,okfx:{moral:15,saygi:10,muhimmat:-10},nofx:{moral:-10,muhimmat:-10},noset:{canHurt:1},ok:'b3',no:'b3'},
     {t:'Zeynep subayları vursun. Başsız kalan saldırı dağılır.',p:(st,fl)=>fl.zeynepTrust?.75:.55,okfx:{moral:10,saygi:6,muhimmat:-4},nofx:{moral:-8,muhimmat:-8},ok:'b3',no:'b3'},
     {t:'Tankları yakına bırak, molotoflarla karşıla.',req:(st,fl)=>fl.molotov,why:'Molotof hazırlamadın',p:.7,okfx:{moral:18,saygi:12},nofx:{moral:-12,muhimmat:-6},ok:'b3',no:'b3'}]},
b3:{c:1,art:'sniper',ti:'Kurşun',b:(st,fl)=>`${fl.canHurt?'Can kolundan yaralandı, ama tank geri çekildi. Saldırı püskürtüldü; bedeli ağır oldu.':'Saldırı püskürtüldü. Doğu yolunda iki tank yanıyor.'}

Öğleden sonra yeni bir sorun: karşı yamaçtaki yıkık köyden bir keskin nişancı ateş ediyor. İki asker kaybettin. Kimse siperden başını çıkaramıyor.

Zeynep yanına sürünüyor:

— Teğmenim, o benim. Hava kararınca köye gireyim. Yalnız. Onu bulurum.

Hızır kaşlarını çatıyor:

— Yalnız gitmesin.`,
 ch:[{t:'Zeynep\'e izin ver. O en iyisi.',p:.6,okfx:{moral:16,saygi:8},nofx:{moral:-14},okset:{zeynepHero:1},noset:{zeynepHurt:1},ok:'b4',no:'b4'},
     {t:'Hızır onunla gitsin. İki göz bir gözden iyidir.',p:.75,okfx:{moral:14,saygi:10},nofx:{moral:-12},okset:{zeynepHero:1},noset:{hizirHurt:1},ok:'b4',no:'b4'},
     {t:'Kimseyi riske atma. Duman at, mevzi değiştirin.',fx:{muhimmat:-10,moral:-6},go:'b4'}]},
b4:{c:1,art:'refugees',ti:'İlk Işıklar',b:(st,fl)=>`${fl.zeynepHero?'Gece yarısı tek bir el silah sesi. Sonra Zeynep\'in sesi telsizde: "Tamam." Bölükte ona artık "Kartal" diyorlar.':fl.zeynepHurt?'Zeynep\'i omzundan yaralı hâlde geri getiriyorlar. Nişancıyı vuramadı. Tüfeğini bir başkasına vermeyi reddediyor.':fl.hizirHurt?'Nişancı susturuldu ama Hızır bacağından yaralandı. "Sıyrık" diyor. Değil.':'Gece boyunca nişancı ara ara ateş ediyor.'}

Saat 02.00. Doğudaki yolda yüzlerce küçük ışık beliriyor. Fenerler. Mum ışıkları. Araba farları.

Mülteciler geliyor.

Köprünün başına ilk varan, kucağında torunuyla yaşlı bir adam. Arkasında bir kalabalık. Hepsi korku içinde arkalarına bakıyor.

Hızır kulağına eğiliyor:

— Düşman aralarına adam sokar Teğmenim. Hep yaparlar.`,
 ch:[{t:'Köprüyü aç. Kontrol noktası kur, herkes geçsin.',set:{open:1},fx:{moral:8,muhimmat:-5},go:'c1'},
     {t:'Köprüyü aç ama herkesi tek tek ara.',set:{open:1,searched:1},p:.55,okset:{spyCaught:1},okfx:{saygi:10},nofx:{moral:-4},ok:'c1',no:'c1'},
     {t:'Köprüyü kapat. Risk alamazsın.',set:{closed:1},fx:{saygi:-15,moral:-12},go:'c1'}]},

/* ---------------- 3. BÖLÜM · KALABALIK ---------------- */
c1:{c:2,art:'radio',ti:'Saat 18.00',b:(st,fl)=>`${fl.spyCaught?'Aramada bir adamın paltosunun astarında küçük bir telsiz buldunuz. Topçu gözcüsü. Mevzilerinizin koordinatlarını gönderecekti.\n\n':''}${fl.closed?'Köprünün başında binlerce insan birikti. Bağırıyorlar, yalvarıyorlar. Askerlerin sana bakmamaya çalışıyor.\n\n':''}İkinci gün öğlen. Albay Sezer telsizde, sesi sert:

— Teğmen, tümenin ana gücü senin karşında toplanıyor. Gece saldıracaklar. Bu akşam saat 18.00'de köprüyü uçur ve batıya çekil.

Saatine bakıyorsun. Kafileyi hesaplıyorsun. Saat 18.00'de köprünün üstünde hâlâ en az iki bin kişi olacak.

Hızır hiçbir şey söylemiyor. Sadece bekliyor. Bir yıl önce bir başka komutanın aynı telsizin başında ne yaptığını hatırlıyor.`,
 ch:[{t:'"Emir anlaşıldı, komutanım."',set:{obey:1},fx:{saygi:(st,fl)=>fl.strict?0:-18,moral:-8},go:'c2'},
     {t:'"Altı saat daha istiyorum. Siviller geçsin, köprüyü ben tutarım."',p:st=>Math.min(.8,.25+st.saygi/150),okset:{extended:1},okfx:{saygi:12},noset:{argued:1},nofx:{saygi:6},ok:'c2',no:'c2'},
     {t:'Telsizi kapat. "Bağlantı koptu, komutanım."',set:{defy:1},fx:{saygi:20,moral:8},go:'c2'}]},
c2:{c:2,art:'night',ti:'Zaman Kazanmak',b:(st,fl)=>`${fl.extended?'Uzun bir sessizlik. Sonra Sezer: "Altı saat. Bir dakika fazlası değil. Ve tek bir tank geçerse, Kaya\'nın yanına gidersin."':fl.argued?'"Hayır, Teğmen. Saat 18.00." Telsiz kapanıyor.':fl.defy?'Askerlerin ne yaptığını görüyor. Hızır başını sallıyor. Bir şey değişiyor bölükte.':fl.obey?'Emre fünyeleri kontrol etmeye gidiyor. Hızır sırtını dönüyor.':''}

Ne karar verirsen ver, düşmanı yavaşlatman gerek. Tümen ilerlerse kafilenin son kısmını ezer.

Haritaya bakıyorsun. Üç seçenek var.`,
 ch:[{t:'Hızır\'la gece baskını: düşmanın yakıt kamyonlarını yak.',p:(st,fl)=>fl.hizirHurt?.4:.6,okfx:{moral:14,muhimmat:-8},okset:{fuelHit:1},nofx:{moral:-14,muhimmat:-12},noset:{raidFail:1},ok:'c3',no:'c3'},
     {t:'Emre doğudaki geçidi patlatıp kapatsın.',p:.65,okfx:{muhimmat:-18,moral:10},okset:{pass:1},nofx:{muhimmat:-18,moral:-8},ok:'c3',no:'c3'},
     {t:'Bölüğün araçlarıyla mültecileri taşı. Kafileyi hızlandır.',set:{trucks:1},fx:{moral:10,muhimmat:-6},go:'c3'}]},
c3:{c:2,art:'refugees',ti:'Köprünün Üstü',b:(st,fl)=>`${fl.fuelHit?'Gece göğü turuncuya boyanıyor. Tümenin yakıt kamyonları yanıyor. Bu onları en az bir gün durdurur.':fl.pass?'Geçidin iki yanındaki kayalar yola iniyor. Tanklar dolanmak zorunda kalacak.':fl.trucks?'Kamyonların kasaları çocuklarla dolu. Kafile hızlanıyor.':'Baskın başarısız oldu. Üç asker dönmedi.'}

${fl.spyCaught?'Gece boyunca düşman topçusu hedef bulamadan rastgele ateş ediyor.':fl.closed?'Köprüyü sonunda açmak zorunda kalıyorsun; kalabalık kontrol noktasını yarıp geçmek üzereydi.':'Gece yarısı düşman topçusu kontrol noktasını tam isabetle vuruyor. Biri koordinatları vermiş. Siviller ve askerler arasında kayıplar var.'}

Saat 17.40. ${fl.extended?'Uzatılmış süre gece yarısında bitiyor.':'Saat 18.00\'e yirmi dakika var.'}

Emre fünyenin başında. Elleri titriyor. Köprünün üstünde altı yüz kişi var; arkalarından yüzlerce kişi daha geliyor. Doğuda, ufukta tankların tozu yükseliyor.

— Emir bekliyorum Teğmenim.`,
 ch:[{t:'"Uçur."',go:'end_kul'},
     {t:'"Bekle. Son sivil geçene kadar köprüyü biz tutacağız."',fx:{saygi:15,moral:10},set:{held:1},go:'d1'}]},

/* ---------------- 4. BÖLÜM · KUŞATMA ---------------- */
d1:{c:3,art:'smoke',ti:'Doğu Yakası',b:(st,fl)=>`Son sivil gece saat 03.00'te köprüden geçiyor. Kucağında bir bebekle genç bir kadın. Arkasına dönüp askerlerine bakıyor ve sadece "Allah razı olsun" diyor.

Sonra tümen saldırıyor.

Doğu yakasında bütün gece savaşıyorsunuz. ${fl.fuelHit||fl.pass?'Düşman yavaş ve dağınık geliyor; kazandığın zaman işe yarıyor.':'Düşman tam güçle geliyor.'} Şafakta siperlerin yarısı yıkılmış, mühimmat neredeyse bitmiş.

Hızır yanına geliyor${fl.hizirHurt?', bacağını sürüyerek':''}:

— Teğmenim. Gölbaşı köyünde düşmanın bir cephane deposu var. Yirmi kişilik nöbet. Gece gidersek…`,
 ch:[{t:'Hızır\'la birlikte depoya baskın yap.',p:(st,fl)=>fl.hizirHurt?.45:.6,okfx:{muhimmat:35,moral:12},okset:{depot:1},nofx:{muhimmat:5,moral:-15},noset:{hizirDead:1},ok:'d2',no:'d2'},
     {t:'Köprüyü uçur ve batıya çekil. Siviller kurtuldu; bu yeter.',go:'end_geri'},
     {t:'Mevzide kal. Her mermiyi say.',fx:{muhimmat:-12,moral:-8},go:'d2'}]},
d2:{c:3,art:(st,fl)=>fl.hizirDead?'grave':'camp',ti:'Kurtlar',b:(st,fl)=>`${fl.depot?'Depodan sırtınızda roket ve mermi sandıklarıyla dönüyorsunuz. Askerler sevinçten bağırıyor.':fl.hizirDead?'Hızır baskından dönmüyor. Son gördüğünde seni ve yaralı bir eri korumak için geri kalmıştı. Cebinde bir mektup buluyorsun. Zarfın üstünde tek kelime: "Teğmenime."\n\n"Kaya\'yı kurtaramadım. Sizi kurtarın. Bu çocuklar lanetli değil."':'Gün boyu düşman saldırıyı tekrarlıyor. Her saldırıda biraz daha az asker ayakta kalıyor.'}

Üçüncü gecenin başında askerler ateşin etrafında toplanıyor. Kırk bir kişi kaldınız. Biri, eski bölük marşını mırıldanmaya başlıyor. Sonra bir başkası.

Sarıçay'dan beri ilk kez kendilerine eski adlarıyla sesleniyorlar: *Kurtlar.*

Hepsi sana bakıyor. Bir şey söylemeni bekliyorlar.`,
 ch:[{t:'"Sarıçay\'ı bize yazdılar. Taşköprü\'yü biz yazacağız."',fx:{moral:(st,fl)=>st.saygi>=50?22:6,saygi:6},go:'e1'},
     {t:'"Gitmek isteyen gitsin. Kimseyi suçlamam."',fx:{moral:10,saygi:12},set:{freeChoice:1},go:'e1'},
     {t:'Bir şey söyleme. Marşa katıl.',fx:{moral:14,saygi:8},go:'e1'}]},

/* ---------------- 5. BÖLÜM · SON SABAH ---------------- */
e1:{c:4,art:'night',ti:'Yetmiş İkinci Saat',b:(st,fl)=>`${fl.freeChoice?'Kimse gitmiyor. Bir er "Nereye gideyim Teğmenim, burası evim" diyor.\n\n':''}Son sabah. Takviyenin gelmesine altı saat var.

Tümen son kez toplanıyor: yirmi tank, arkalarında bir alay piyade. Bu sefer hepsi aynı anda gelecek.

Emre fünyeyi tutuyor:

— Teğmenim, bir fikrim var. Tankları köprüye kadar bırakırız. Tam ortaya geldiklerinde uçururum. İkisini nehre götürürüz, gerisi karşıda kalır.

Can telsizden başını kaldırıyor:

— Ama karargâh, takviye geldiğinde karşı saldırı için köprüye ihtiyaç duyacaklarını söyledi. Sağlam kalırsa savaşı biz çeviririz.

Zeynep tüfeğini dolduruyor. Son kararı sen vereceksin.`,
 ch:[{t:'Köprüyü ayakta tut. Doğu yakasında son mermiye kadar savun.',p:st=>Math.min(.8,.1+st.moral/200+st.muhimmat/200+st.saygi/400),okset:{intact:1},ok:'e2',no:'end_sonduras'},
     {t:'Emre\'nin planı: tankları köprüye çek, ortada uçur.',p:st=>Math.min(.9,.35+st.moral/250+st.muhimmat/300),okset:{trapBlow:1},ok:'e2',no:'end_sonduras'},
     {t:'Şimdi uçur ve çekil. Kalan askerlerini yaşat.',go:'end_geri'}]},
e2:{c:4,art:'dawn',ti:'Toz Bulutu',b:(st,fl)=>`${fl.intact?'Dört saat boyunca köprünün doğu ucunda direniyorsunuz. Bir tank kemerin ortasına kadar geliyor; Zeynep sürücünün görüş yarığından tek kurşunla durduruyor. Diğerleri yanan tankın arkasında sıkışıyor.':'İlk iki tank köprünün ortasına geldiğinde Emre düğmeye basıyor. İki yüz yıllık taş, tanklarla birlikte nehre gömülüyor. Karşı yakada kalan tümen ilerleyemiyor.'}

Saat 09.12. Batıdan bir uğultu geliyor. Önce helikopterler, sonra uzun bir zırhlı kolon.

Takviye geldi. Yetmiş iki saat oldu.

Telsizden Albay Sezer'in sesi geliyor. Bu kez sesi farklı:

— Teğmen… köprü hâlâ senin mi?`,
 ch:[{t:'"Köprü Kurtlar\'ın, komutanım."',go:'end_efsane'}]},

/* ---------------- SONLAR ---------------- */
end_efsane:{c:4,art:'dawn',end:{k:'efsane',ti:'Efsane',tone:'good',medal:'Taşköprü Altın Madalyası'},b:(st,fl)=>`${fl.intact?'Takviye birlikleri senin tuttuğun köprüden geçerek karşı saldırıya başlıyor. Bir hafta içinde Vaskar tümeni sınırın ötesine itiliyor.':'Takviye birlikleri Emre\'nin tasarladığı geçici köprüden üç gün sonra geçiyor. Taşköprü yok artık, ama tümen de yok.'}

Mülteci kafilesinden on iki bin kişi sağ salim batıya ulaştı. Gazeteler onlara "Taşköprü'nün çocukları" diyor.

Bir ay sonra Ankara'da bir tören yapılıyor. 3. Bölük'ün sancağına bir şerit takılıyor. Sonra bir subay kürsüye çıkıp, uzun süredir beklenen bir kararı okuyor: Yüzbaşı Kaya'nın mahkûmiyeti bozuldu. Sarıçay dosyası yeniden açıldı.

${fl.hizirDead?'Hızır\'ın mektubunu cebinde taşıyorsun. Törende, onun yerine sancağı tutuyorsun.':'Hızır törende sancağı tutuyor. Sana dönüp göz kırpıyor. Otuz yılda ilk defa.'}

Ordunun geri kalanı bölüğe artık başka bir ad takıyor.

*Efsane Birlik.*`},
end_sonduras:{c:4,art:'grave',end:{k:'sonduras',ti:'Son Duruş',tone:'mid'},b:(st,fl)=>`Son saldırı köprünün doğu ucunu yutuyor. Bir patlama seni yere seriyor. Gökyüzü dönüyor, sesler uzaklaşıyor.

Son duyduğun şey Emre'nin bağırışı ve köprünün yıkılan taşlarının gürültüsü oluyor.

Takviye birlikleri iki saat sonra geliyor. Köprü yok, ama tümen de geçemedi. Batı yakasında kırk bir değil, on dokuz Kurt hayatta.

Seni nehrin kenarındaki küçük bir tepeye gömüyorlar. ${fl.hizirDead?'Hızır\'ın yanına.':'Hızır mezarının başında bir saat hiç kıpırdamadan duruyor.'} Mezar taşına askerler kendi elleriyle bir cümle kazıyor:

*"Bizi lanetli sandılar. O bize inandı."*

Mülteci kafilesinden on iki bin kişi kurtuldu. Hiçbiri adını bilmiyor. Ama her yıl o gün, birileri tepeye çiçek bırakıyor.`},
end_geri:{c:3,art:'ash',end:{k:'geri',ti:'Geri Çekilme',tone:'mid'},b:(st,fl)=>`Emre düğmeye basıyor. Taşköprü sessiz bir gürültüyle nehre çöküyor. Siviller çoktan karşıya geçmişti.

Batıya çekiliyorsunuz. Arkanızda tümen nehrin kıyısında duruyor; köprü olmadan ilerleyemiyor. Ama karşı saldırı için gereken geçit de artık yok. Savaş aylarca uzayacak.

Karargâh raporunda bir cümle var: "3. Bölük, mevziyi emir süresi dolmadan terk etti."

Bölük yine "Lanetli". Ama sen biliyorsun: bu sefer kimse geride kalmadı. Siviller de, askerler de.

${fl.hizirDead?'Hızır\'ın mektubu cebinde.':'Hızır yanında yürüyor. "Kaya da böyle yapardı" diyor. İyi mi kötü mü, söylemiyor.'}

*Efsane olamadınız. Ama yaşıyorsunuz.*`},
end_kul:{c:2,art:'ash',end:{k:'kul',ti:'Kül',tone:'bad'},b:(st,fl)=>`Emre bir an duraksıyor. Sonra gözlerini kapatıp düğmeye basıyor.

Saatler sonra bile o sesi duymaya devam ediyorsun.

Tümen nehrin karşısında kalıyor. Albay Sezer seni telsizden kutluyor. Görevin başarıyla tamamlandığını söylüyor. Raporda sivil kayıplardan tek bir satırla bahsediliyor.

O gece Emre bölükten kayboluyor. Üç gün sonra onu nehrin kıyısında, köprünün yıkıntılarının başında oturur hâlde buluyorlar.

${fl.strict?'Hızır sana bir daha "Teğmenim" demiyor. Sadece "Komutan".':'Hızır sana tek bir şey söylüyor: "Kaya bunu yapmadı. Siz yaptınız."'}

Bir yıl sonra yeni bir teğmen bölüğe geliyor. Askerler kâğıt oynuyor; kimse başını kaldırmıyor.

*Bölük hâlâ lanetli. Ve artık bunun sebebi sensin.*`},
end_dagilma:{c:3,art:'ash',end:{k:'dagilma',ti:'Dağılma',tone:'bad'},b:`Bir sabah uyandığında siperlerin yarısı boş.

Askerler gece sessizce gitmişler. Bazıları batıya, bazıları kim bilir nereye. Geriye kalanlar sana bakmıyor bile.

Hızır son kez yanına geliyor:

— Onlara bir neden veremediniz Teğmenim. İnsan inanmadığı bir şey için ölmez.

O gün öğlen tümen köprüye ulaşıyor. Emre fünyeye basıyor, ama çok geç. Üç tank çoktan karşıya geçmiş.

Askeri mahkeme bir ay sürüyor. Dosyanın kapağında tanıdık bir başlık var: *3. Bölük.*

*Lanet bir kez daha kazandı.*`}
};
registerTale({id:'efsane',ti:'Efsane Birlik',genre:'Dram · Savaş',color:'#d9893a',cover:'cover',
 sub:'Kimsenin istemediği bölük. Kimsenin tutamayacağı köprü.',
 pitch:'"Lanetli Bölük"ün başına geçiyorsun. Kırk tanklık bir tümen yolda ve köprüyü yetmiş iki saat tutman gerekiyor. Ama köprüye binlerce sivil de yürüyor ve karargâhın emri açık: tutamazsan uçur. Bu bölük bir kez vicdanının bedelini ödedi. Bu sefer kararı sen vereceksin.',
 chapters:[{ti:'Lanetli Bölük',sub:'Kimsenin inanmadığı askerler'},{ti:'Birinci Gün',sub:'Tanklar ve keskin nişancı'},{ti:'Kalabalık',sub:'Saat 18.00 emri'},{ti:'Kuşatma',sub:'Mühimmat bitiyor'},{ti:'Son Sabah',sub:'Yetmiş ikinci saat'}],
 stats:{moral:50,muhimmat:70,saygi:25},statDefs:[['moral','Moral','var(--acc)'],['muhimmat','Mühimmat','var(--red)'],['saygi','Saygı','var(--blue)']],
 fail:(st,fl,c)=>st.moral<=0&&c>=1?'end_dagilma':(st.muhimmat<=0&&c>=3?'end_sonduras':null),start:'a1',arts:ARTS,scenes:S});
})();
