/* =====================================================================
   HİKÂYE · ESİR (v52 yeniden yazım)
   Sen: Çavuş · Onbaşı Selim Kara (38, kızı Elif) · Er Mert Aydın (20, telsizci)
   Binbaşı Rehn (sorgucu) · Tobas (yaşlı gardiyan) · Yüzbaşı Arda Tekin (esir pilot, aslında muhbir)
   Düşman: kurgusal Vaskar Cumhuriyeti
   ===================================================================== */
(function(){
const NIGHT=['#03050b','#0a1322','#18263a','#2c3546'],GR=['#2a6a8a','#c98a3a',.22,.26];
const ARTS={
 cover:()=>cover52({seed:11,sky:NIGHT,grade:GR,layers:[['stars',{n:90,top:.6}],['moon',{x:262,y:78,r:15}],['mtn',{y:.62,amp:.16,c:'#16202c',n:9,smooth:1}],['fog',{y:.62,n:4,o:.16}],['mtn',{y:.72,amp:.1,c:'#0c121a',n:16}],['cone',{x:300,y:150,x2:120,y2:360,w:70,o:.28}],['tower',{x:300,y:.62,s:1.05,light:1}],['wire',{y:.9,ph:52,c:'#141a22'}],['ground',{y:.86,c:'#050709'}],['men',{list:[['walk',120,318,1.25],['walk',158,316,1.15],['stand',86,320,1.3,1]],rim:'#7a9cc0'}],['fog',{y:.88,n:3,o:.1}]]}),
 ridge:()=>scene52({seed:21,sky:NIGHT,grade:GR,layers:[['stars',{n:70}],['moon',{x:290,y:40,r:11}],['mtn',{y:.6,amp:.22,c:'#141d29',n:8,smooth:1}],['fog',{y:.66,n:3,o:.14}],['mtn',{y:.8,amp:.18,c:'#080c12',n:18,jag:1}],['men',{list:[['walk',96,176,1],['walk',128,174,.95],['walk',156,175,.9]],rim:'#8fb0d6'}]]}),
 bait:()=>scene52({seed:22,sky:['#04060a','#0b1018','#151a20'],grade:GR,layers:[['stars',{n:40}],['mtn',{y:.55,amp:.12,c:'#10161e',smooth:1}],['ground',{y:.7,c:'#07090c'}],['truck',{x:150,y:.74,s:.9,lights:1}],['truck',{x:250,y:.75,s:.8,lights:1,flip:1}],['fog',{y:.72,n:3,o:.12}],['men',{list:[['kneel',40,196,1.1]],rim:'#8fb0d6'}]]}),
 ambush:()=>scene52({seed:23,sky:['#120d08','#2a1e12','#3a2a1a'],grade:['#ff9a3a','#203040',.2,.3],layers:[['flare',{x:220,y:30,r:120}],['flare',{x:90,y:50,r:70}],['mtn',{y:.6,amp:.15,c:'#1a140e',smooth:1}],['ground',{y:.78,c:'#070504'}],['tracer',{list:[[360,90,200,150],[360,110,240,160],[340,70,150,140]]}],['men',{list:[['kneel',80,190,1.05],['kneel',130,188,1],['stand',176,192,1.05]],rim:'#ffc078'}]]}),
 truck:()=>scene52({seed:24,sky:['#050403','#0d0b08','#1a140c'],grade:GR,layers:[['rect',{x:0,y:0,w:360,h:200,c:'#0a0907'}],['shaft',{x0:150,y0:0,x1:90,y1:200,w0:60,w1:180,o:.18}],['heads',{list:[[90,150,1.4],[180,140,1.5],[270,150,1.4]],c:'#020202',rim:'#c9a46a'}],['rect',{x:0,y:178,w:360,h:22,c:'#050403'}]]}),
 rehn:()=>scene52({seed:25,sky:['#060504','#0e0c09','#14110c'],grade:['#e0a050','#1a2a3a',.2,.3],layers:[['lamp',{x:180,y:28,w:130}],['heads',{list:[[180,142,1.6,'cap']],c:'#020202',rim:'#ffd98a'}],['table',{x0:60,x1:300,y:.8,c:'#050403',top:'#ffd98a'}],['paper',{list:[[150,158,30,10,-6],[196,160,26,9,8]]}]]}),
 cell:()=>scene52({seed:26,sky:['#050607','#0b0d10','#111418'],grade:GR,layers:[['rect',{x:120,y:20,w:120,h:60,c:'#1c2a40'}],['moon',{x:210,y:42,r:7}],['bars',{x0:132,x1:236,y0:20,y1:80,gap:16}],['shaft',{x0:120,y0:80,x1:60,y1:200,w0:120,w1:240,o:.14,c:'#cfd8ff'}],['men',{list:[['seat',90,190,1.1],['seat',280,192,1.05,1]],rim:'#9fb4d8'}]]}),
 tobas:()=>scene52({seed:27,sky:['#070605','#120f0b','#1a150f'],grade:GR,layers:[['glow',{x:250,y:120,r:90,c:'#ffb04a',o:.4}],['rect',{x:240,y:112,w:20,h:20,c:'#ffcf7a',o:.85,rx:3}],['bars',{x0:20,x1:200,y0:0,y1:200,gap:22,w:5}],['men',{list:[['civ',260,196,1.2,1]],rim:'#ffc078'}]]}),
 plan:()=>scene52({seed:28,sky:['#060504','#0d0b08','#14100c'],grade:GR,layers:[['glow',{x:180,y:150,r:120,c:'#ffb85a',o:.35}],['rect',{x:150,y:150,w:60,h:3,c:'#ffcf7a',o:.6}],['heads',{list:[[90,160,1.3],[180,150,1.4,'cap'],[270,160,1.3]],c:'#020202',rim:'#ffb85a'}]]}),
 canal:()=>scene52({seed:29,layers:[['tunnel',{x:180,y:.42,r:42,c:'#060708',st:'#2b3038',lc:'#9fb8d8'}],['water',{y:.82,c1:'#0d1720',c2:'#030508',hl:'#8fb0d6',n:20}],['men',{list:[['walk',150,178,.9],['walk',196,176,.85]],rim:'#9fb8d8'}]]}),
 trap:()=>scene52({seed:30,sky:['#020305','#0a0e14','#1a1e24'],grade:['#e8f0ff','#203040',.15,.2],layers:[['cone',{x:60,y:10,x2:200,y2:200,w:90,o:.4}],['cone',{x:320,y:16,x2:170,y2:200,w:70,o:.3}],['wire',{y:.8,ph:40}],['ground',{y:.82,c:'#040506'}],['men',{list:[['stand',150,190,1.05],['stand',190,188,1,1],['officer',250,186,1,1]],rim:'#e8f0ff'}]]}),
 forest:()=>scene52({seed:31,sky:['#04070a','#0a1418','#14222a'],grade:GR,layers:[['moon',{x:70,y:34,r:9}],['trees',{y:.62,n:22,h:70,c:'#0b1418'}],['fog',{y:.7,n:4,o:.16}],['trees',{y:.86,n:16,h:110,c:'#040709',sp:14}],['men',{list:[['walk',150,186,1],['walk',186,184,.95]],rim:'#9fc0c8'}]]}),
 river:()=>scene52({seed:32,sky:['#1a2030','#4a5060','#c08a60','#f0b070'],grade:['#ffb070','#203048',.22,.24],layers:[['sun',{x:270,y:118,r:16,c:'#ffb070'}],['mtn',{y:.6,amp:.1,c:'#2a2a34',smooth:1}],['water',{y:.62,c1:'#5a5060',c2:'#141820',hl:'#ffd0a0',n:34}],['path',{d:'M220 122 L360 120',s:'#0a0a0e',sw:5}],['rect',{x:236,y:100,w:22,h:22,c:'#0a0a0e'}],['fog',{y:.64,n:3,o:.18,c:'#ffd6b0'}],['men',{list:[['walk',70,196,1.15],['walk',104,194,1.05]],rim:'#ffc890'}]]}),
 home:()=>scene52({seed:33,sky:['#2a3850','#6a7890','#e0b080','#ffd8a0'],grade:['#ffcf90','#30405a',.2,.2],layers:[['sun',{x:180,y:150,r:22,c:'#ffc070'}],['rays',{x:180,y:150,a0:200,a1:340,n:9,o:.12,len:240}],['mtn',{y:.72,amp:.08,c:'#3a3a40',smooth:1}],['ground',{y:.8,c:'#141416'}],['men',{list:[['stand',150,182,1.05],['walk',186,182,1],['stand',220,182,1,1]],rim:'#ffd8a0',c:'#0a0a0c'}]]}),
 dark:()=>scene52({seed:34,sky:['#010101','#060606','#0c0b0a'],layers:[['lamp',{x:180,y:20,w:70,o:.25}],['bars',{x0:40,x1:330,y0:0,y1:200,gap:24,w:5}]]}),
 deal:()=>scene52({seed:35,sky:['#0a0806','#14100c','#1e1812'],grade:['#e0a050','#1a2a3a',.2,.3],layers:[['lamp',{x:180,y:24,w:120}],['table',{x0:70,x1:290,y:.66,c:'#050403',top:'#ffd98a'}],['paper',{list:[[160,128,40,26,0]],c:'#efe6cc',o:.95}],['path',{d:'M206 150 L236 120',s:'#111',sw:2.5}]]})
};
const S={
/* ---------------- 1. BÖLÜM · PUSU (ücretsiz) ---------------- */
p1:{c:0,art:'ridge',ti:'02.40',b:`Kartal Sırtı'nın eteklerindesin. Sınır hattına altı yüz metre var ve gece, nefes alışını bile duyacağın kadar sessiz.

Görev basit: sırtın ardındaki vadiyi gözetle, araçları say, gün ağarmadan dön. Çatışmaya girmek kesinlikle yasak.

Arkanda iki kişi var. *Onbaşı Selim Kara* on altı yıllık asker; cebinde kızı Elif'in çizdiği bir kâğıt taşır. *Er Mert Aydın* yirmi yaşında, telsizci, bu onun ilk gece görevi.

Selim yanına sokulup fısıldıyor:

— Çavuşum, kuşlar sustu. Bu saatte hep öterlerdi.

Önünde iki yol var. Dere yatağı gizli ama yavaş. Sırt yolu hızlı ama ay ışığında açıkta kalıyorsun.`,
 ch:[{t:'Dere yatağından ilerle. Yavaş ama görünmez.',set:{route:'dere'},fx:{saglik:-5},go:'p2'},
     {t:'Sırt yolundan git. Erken varıp erken dönersiniz.',set:{route:'sirt'},fx:{moral:5},go:'p2'},
     {t:'Selim\'in sezgisine güven: on dakika bekleyip dinleyin.',set:{waited:1},fx:{bag:8},go:'p2'}]},
p2:{c:0,art:'bait',ti:'Boş Konvoy',b:(st,fl)=>`${fl.waited?'On dakika boyunca hiçbir şey kıpırdamıyor. Sonra uzakta bir motor çalışıyor. Selim başıyla onaylıyor: haklıydı.\n\n':''}Gözetleme noktasına vardığınızda vadide on iki kamyon var. Motorları çalışıyor, farları yanıyor.

Ama dürbünle bakınca tuhaf bir şey fark ediyorsun: kasalar boş. Şoför mahallinde kimse yok. Kamyonlar sanki birileri görsün diye oraya dizilmiş.

Mert'in yüzü bembeyaz. Kulaklığı tutarken fısıldıyor:

— Komutanım… telsizde bizim frekansta biri konuştu. Bizim çağrı kodumuzu söyledi. *Kartal-3.* Bizim adımızı biliyorlar.

Bu bir yem. Ve sizin burada olduğunuzu biliyorlar.`,
 ch:[{t:'Hemen geri çekil. Hiçbir şey yapmadan, hemen.',set:{fast:1},go:'p3'},
     {t:'Merkeze kısa bir uyarı geç: "Hat sızdırılmış."',set:{warned:1},fx:{moral:5},go:'p3'},
     {t:'Kanıt için kamyonların fotoğrafını çek.',p:.6,okset:{photo:1},okfx:{moral:8},nofx:{saglik:-8},ok:'p3',no:'p3'}]},
p3:{c:0,art:'ambush',ti:'Işık',b:(st,fl)=>`${fl.warned?'Uyarın merkeze ulaşıyor. Tam "Anlaşıldı" cevabı gelirken gökyüzü bembeyaz oluyor.':fl.photo?'Son kareyi çektiğin anda flaşın değil, onların aydınlatma fişeğinin ışığı vuruyor yüzüne.':'Daha on adım atmışken gökyüzü bembeyaz oluyor.'}

Üç aydınlatma fişeği aynı anda yükseliyor ve gece, gündüze dönüyor. ${fl.route==='dere'?'Dere yatağında suyun içindesiniz; botların ağırlaşmış, koşamıyorsun.':fl.route==='sirt'?'Sırtın tepesindesiniz; saklanacak tek bir kaya bile yok.':'Kayalığın dibindesiniz; bekleyişiniz size birkaç metre siper kazandırmış.'}

Sol tarafta bir makineli tüfek çalışmaya başlıyor. Mermiler başınızın üstünden geçiyor. İsabet ettirmek için değil, sizi yere yapıştırmak için ateş ediyorlar.

*Sizi canlı istiyorlar.*

Selim omzunu tutuyor: kurşun sıyırmış. Mert yere kapanmış, telsizi göğsüne bastırıyor. Üç saniyen var.`,
 ch:[{t:'İkisini kayalığa gönder, sen ateşle düşmanı oyala.',set:{covered:1},fx:{bag:15,saglik:-22},go:'p4'},
     {t:'Hep birlikte kayalığa doğru sürünün.',p:(st,fl)=>fl.waited?.75:.5,okfx:{bag:6},nofx:{saglik:-14},noset:{mertHurt:1},ok:'p4',no:'p4'},
     {t:'Silahı bırak, ellerini kaldır. Burada ölmenin anlamı yok.',set:{surrender:1},fx:{moral:-14,bag:-8},go:'p4'}]},
p4:{c:0,art:'truck',ti:'Çuval',b:(st,fl)=>`${fl.surrender?'Ellerini kaldırdığında ateş anında kesiliyor. Sanki bunu bekliyorlarmış.':fl.covered?'Şarjörün bitene kadar ateş ediyorsun. Selim ve Mert kayalığa ulaşıyor, ama kayalığın arkasında da onlar var. Biri tüfeğinin dipçiğiyle şakağına vuruyor.':'Kayalığa ulaşıyorsunuz ama arkasında köpekli bir tim bekliyor. Kaçacak yer yok.'}

Yirmiden fazla asker. Köpekler. Gece görüş dürbünleri. Bu, rastgele bir devriye değil. Haftalardır hazırlanmış bir tuzak.

Başına kaba bir çuval geçiriyorlar. Bir kamyonun kasasına atılıyorsun. Yanında Selim'in hırıltılı nefesi var. ${fl.mertHurt?'Mert ayağından vurulmuş, dişlerini sıkarak inliyor.':'Mert titriyor ama sesini çıkarmıyor.'}

Kamyon hareket ediyor. Elinde tek bir şey var: zaman. Bu yolculuk uzun sürecek.`,
 ch:[{t:'Mert\'e fısılda: "Ne sorarlarsa sorsunlar, sadece adını söyle."',fx:{bag:10,moral:5},go:'p5'},
     {t:'Kamyonun dönüşlerini say, yolu ezberle.',set:{mapKnow:1},fx:{moral:4},go:'p5'},
     {t:'Selim\'in yarasını bulup bastır, kanamayı durdur.',set:{selimOK:1},fx:{bag:6},go:'p5'}]},
p5:{c:0,art:'rehn',ti:'Sizi Bekliyordum',b:(st,fl)=>`${fl.mapKnow?'Sol, sol, uzun bir düzlük, köprü sesi, sağ. Kırk dakika. Hepsini aklına kazıyorsun.\n\n':''}Çuval başından çekildiğinde çıplak bir ampulün altındasın. Karşında, ütülü üniformalı, gözlüklü bir adam oturuyor. Sesi yumuşak, neredeyse kibar.

— Ben Binbaşı Rehn. Hoş geldiniz.

Önündeki dosyayı açıyor ve hiç bakmadan okuyor:

— Çavuş. Onbaşı Selim Kara. Er Mert Aydın, telsizci, ilk görevi. Onbaşı… kızın Elif bu yıl okula başladı, değil mi?

Selim'in nefesi kesiliyor.

Rehn gülümsüyor:

— Şaşırmayın. Siz yola çıkmadan iki gün önce adlarınızı biliyordum. Biri sizi bana sattı, Çavuş. Ve o kişi şu an çok yakınınızda.

Kapı açılıyor. Seni karanlık bir koridora sürüklüyorlar.`,
 ch:[{t:'Devam et',go:'k1'}]},

/* ---------------- 2. BÖLÜM · SORGU ---------------- */
k1:{c:1,art:'cell',ti:'Koğuş 4',b:(st,fl)=>`Karataş Kampı. Taş duvarlı bir koğuş, tavana yakın parmaklıklı küçük bir pencere.

İçeride biri daha var: kırk yaşlarında, sakallı ama dinç bir adam. Elini uzatıyor.

— Yüzbaşı Arda Tekin. Pilot. Üç hafta önce düştüm. Hoş geldiniz… gerçi buraya hoş gelinmez.

Cebinden bir parça ekmek çıkarıp Mert'e veriyor. Kampın düzenini anlatıyor: gardiyanlar kaçta değişir, hangisi sert, hangisi yaşlı ve yorgundur.

Ama gözünden kaçmayan şeyler var. Üç haftadır esir olan bir adamın tırnakları temiz. Çorapları yeni. Ve elinde ekmek var; burada ekmeği kimse saklamaz, hemen yer.

${fl.selimOK?'Selim\'in kanaması durmuş ama ateşi var.':'Selim\'in yarası hâlâ sızıyor. Yüzü kül gibi.'}`,
 ch:[{t:'Arda\'ya güven. Kim olduğunuzu ve nasıl yakalandığınızı anlat.',set:{toldArda:1},fx:{moral:6},go:'k2'},
     {t:'Kibar ol ama az konuş. Arda\'yı izle.',set:{clue1:1},go:'k2'},
     {t:'Önce Selim. Gömleğini yırtıp yarasını sar.',set:{selimOK:1},fx:{bag:8,saglik:-4},go:'k2'}]},
k2:{c:1,art:'rehn',ti:'Lamba',b:(st,fl)=>`Gece yarısı seni alıyorlar. Aynı ampul, aynı kibar ses.

Rehn önüne bir harita koyuyor.

— Tabur cephaneliğinizi taşıdınız. Yenisi nerede? Sadece bir işaret. Karşılığında Onbaşı Selim'i bu gece cerraha götürürüm. ${fl.selimOK?'Yarası temiz ama ateşi yükseliyor. Bir enfeksiyon onu bir haftada öldürür.':'Yarası mikrop kaptı. Ameliyat olmazsa bacağını, belki de hayatını kaybedecek.'}

${fl.toldArda?'Sonra ekliyor: "Kartal-3\'ün rotasını çok iyi bildiğini anlattın arkadaşına. Demek ki cephaneliği de biliyorsun."\n\nKanın donuyor. Bunu sadece Arda\'ya anlatmıştın.':'Bekliyor. Kalemi haritanın üstüne bırakıyor.'}`,
 ch:[{t:'Reddet. "Adım, rütbem, sicil numaram. Başka bir şey yok."',fx:{moral:10,saglik:-18},set:{refused:1,selimWorse:1},go:'k3'},
     {t:'Yanlış bir yeri işaretle. İnandırıcı olmalı.',p:st=>Math.min(.85,.35+st.moral/200),okset:{fakeIntel:1},okfx:{moral:6},nofx:{saglik:-22,moral:-6},noset:{lieCaught:1},ok:'k3',no:'k3'},
     {t:'Doğru yeri göster. Selim\'in hayatı bir depodan değerli.',set:{traitor:1,selimOK:1,selimSaved:1},fx:{moral:-26},go:'k3'}]},
k3:{c:1,art:'tobas',ti:'Yaşlı Gardiyan',b:(st,fl)=>`${fl.traitor?'Selim\'i o gece götürüyorlar ve sabah sarılı bir bacakla geri getiriyorlar. Neyin karşılığında yaşadığını tahmin etmesi uzun sürmüyor. Sana bir daha bakmıyor.':fl.fakeIntel?'İki gün sonra kamp karışıyor. Rehn\'in birlikleri senin işaretlediğin vadiyi basmış ve boş bulmuşlar. O öğleden sonra Arda sorguya çağrılıyor. Bir saat sonra dönüyor. Yüzünde tek bir çizik yok.':fl.lieCaught?'Yalanını ilk bakışta yakaladı. İki gün boyunca seni karanlık bir hücrede tuttular. Döndüğünde Arda sana bir parça ekmek uzatıyor ve "Söyleseydin keşke" diyor.':'Seni sabah koğuşa geri atıyorlar. Kaburgaların ağrıyor. Selim\'in ateşi yükseliyor ve geceleri Elif\'in adını sayıklıyor.'}

O gece kapının mazgalı açılıyor. Yaşlı gardiyan *Tobas* bir matara su uzatıyor. Altmışında var yok; elleri titriyor.

— Benim oğlum da esir düştü, sizin tarafta, dört yıl önce. Döndüğünde bana "Bana insan gibi davrandılar" dedi.

Fenerini kapatıyor ve bekliyor.`,
 ch:[{t:'Tobas\'tan yardım iste: "Bir gece, bir kapı. Gerisini biz hallederiz."',p:st=>Math.min(.9,.3+st.bag/150),okset:{tobas:1},okfx:{moral:10},nofx:{moral:-6},ok:'m1',no:'m1'},
     {t:'Selim için ilaç iste. Önce o yaşamalı.',set:{selimOK:1,meds:1},fx:{bag:8},go:'m1'},
     {t:'Teşekkür et ama bir şey isteme. Kimseye güvenemezsin.',fx:{moral:3},set:{tobasNeutral:1},go:'m1'}]},

/* ---------------- 3. BÖLÜM · PLAN ---------------- */
m1:{c:2,art:'plan',ti:'Arda\'nın Planı',b:(st,fl)=>`Bir hafta sonra Arda sizi koğuşun köşesine topluyor ve sesini alçaltıyor.

— Mutfağın altından eski bir yağmur kanalı geçiyor. Perşembe gecesi erzak kamyonu gelir. Jeneratöre yakıt basılırken ışıklar dört dakika söner. Dört dakika, beyler. Kanal tel örgünün dışındaki dereye çıkıyor.

Mert'in gözleri parlıyor. Selim ise Arda'ya uzun uzun bakıyor ve sana dönüyor:

— Üç haftada bir pilot bu kadar şeyi nasıl öğrenir, Çavuşum?

${fl.fakeIntel?'Aklına o gün geliyor: Arda sorgudan tek çizik almadan dönmüştü.':''}${fl.toldArda?'Aklına Rehn\'in sözleri geliyor: Kartal-3\'ün rotasını sadece Arda\'ya anlatmıştın.':''}${fl.clue1?'Temiz tırnaklar. Yeni çoraplar. Saklanmış ekmek.':''}`,
 ch:[{t:'Plan iyi. Arda\'yla birlikte perşembe gecesi kaçılacak.',set:{planArda:1},fx:{moral:8},go:'m2'},
     {t:'Arda\'yı plandan çıkar. Gün ve saati sadece üçünüz bilin.',set:{secret:1},fx:{bag:8},go:'m2'},
     {t:'Arda\'yı sına: ona perşembe de, siz salı gecesi gidin.',req:(st,fl)=>fl.clue1||fl.fakeIntel||fl.toldArda,why:'Arda\'dan şüphelenmek için elinde bir ipucu yok',set:{test:1},fx:{moral:6},go:'m2'}]},
m2:{c:2,art:'cell',ti:'Tel',b:`Kanalın ağzında paslı bir ızgara var ve kilitli. Kilidi açmak için ince, sert bir tel gerekiyor. Böyle bir tel sadece atölyede var. Atölyede ise her gün iki saat zorla çalıştırılıyorsunuz.

Mert hemen atılıyor:

— Ben alırım komutanım. Benden kimse şüphelenmez.

Selim başını sallıyor:

— Çocuğu harcama.`,
 ch:[{t:'Mert\'e izin ver. Genç ve hızlı.',p:.6,okset:{wire:1},okfx:{bag:8,moral:5},nofx:{bag:-4,moral:-10},noset:{mertBeaten:1},ok:'m3',no:'m3'},
     {t:'Teli sen al. Risk senin olmalı.',p:st=>Math.min(.85,.25+st.saglik/150),okset:{wire:1},okfx:{bag:6},nofx:{saglik:-20},ok:'m3',no:'m3'},
     {t:'Tobas\'tan iste. Kimse yaşlı gardiyanı aramaz.',req:(st,fl)=>fl.tobas,why:'Tobas sana henüz bu kadar güvenmiyor',set:{wire:1},fx:{moral:6},go:'m3'}]},
m3:{c:2,art:'rehn',ti:'Son Sorgu',b:(st,fl)=>`${fl.mertBeaten?'Mert\'i atölyede yakaladılar. Teli bulamadılar ama iki gün yürüyemedi. Kilidi artık sivriltilmiş bir kaşıkla açmak zorundasınız; bu çok daha uzun sürecek.\n\n':fl.wire?'Tel, Selim\'in yatağının tahtasının altında. Elini her uzattığında orada olduğunu kontrol ediyorsun.\n\n':'Teli alamadın. Kilidi sivriltilmiş bir kaşıkla açmanız gerekecek.\n\n'}Kaçıştan bir gece önce Rehn seni bir kez daha çağırıyor. Bu sefer ampul yok, harita yok. Sadece bir sandalye ve bir bardak çay.

— Yakında bir esir değişimi olacak, Çavuş. Listeyi ben yazıyorum. Kameraya kısa bir açıklama okursan, "Bu savaşı sizin komutanlarınız başlattı" diye, sabah evindesin.

Çay bardağını sana doğru itiyor.

— Ya da… bir şey mi planlıyorsunuz? Söyle, kimse cezalandırılmasın.`,
 ch:[{t:'Gözünü kırpmadan inkâr et.',p:st=>Math.min(.9,.4+st.moral/180),okfx:{moral:8},nofx:{saglik:-16},noset:{suspect:1},ok:'e1',no:'e1'},
     {t:'Açıklamayı okumayı kabul et. Eve dönmek her şeyden önemli.',fx:{moral:-40},go:'end_anlasma'},
     {t:'Ona Arda\'yı sor: "Sana bilgi taşıyan pilotun adını söylesene."',req:(st,fl)=>fl.test||fl.fakeIntel,why:'Arda hakkında elinde yeterli kanıt yok',set:{shook:1},fx:{moral:10},go:'e1'}]},

/* ---------------- 4. BÖLÜM · KAÇIŞ ---------------- */
e1:{c:3,art:'cell',ti:'Dört Dakika',b:(st,fl)=>`${fl.shook?'Rehn bir an duraksamıştı; gözlüklerini çıkarıp sildi ve "Ne pilotu?" dedi. O duraksama sana her şeyi söyledi.\n\n':''}${fl.test?'Salı gecesi. Arda perşembeyi bekliyor; muhtemelen Rehn de öyle.':fl.planArda?'Perşembe gecesi. Arda yanında, heyecanlı. Belki fazla heyecanlı.':'Gece. Arda uyuyor ya da uyuyor gibi yapıyor. Siz üçünüz ayaktasınız.'}

Avluda jeneratör hırıldıyor, sonra susuyor. Kamp zifiri karanlığa gömülüyor.

${fl.tobas?'Koğuşun kapısı tıkırdıyor. Tobas kilidi açık bırakmış.':fl.wire?'Teli kilide sokuyorsun. Bir, iki, üç… klik.':'Kaşıkla kilidi kurcalıyorsun. Saniyeler akıp gidiyor. Bir dakika… bir buçuk…'}`,
 ch:[{t:'Mutfağa koşun. Kanal oradan başlıyor.',fx:{saglik:(st,fl)=>fl.wire||fl.tobas?0:-10},go:'e2'}]},
e2:{c:3,art:'canal',ti:'Kanal',b:(st,fl)=>`Izgara açılıyor. İçeride bel boyu soğuk, kokuşmuş su var. Tavan o kadar alçak ki sırtın taşa sürtüyor.

${fl.selimSaved||fl.meds?'Selim\'in bacağı tedavi gördü ama hâlâ topallıyor.':fl.selimWorse?'Selim\'in bacağı şiş ve ateşi var. Her adımda dişlerini sıkıyor; tek başına yüzlerce metre yürüyemez.':'Selim\'in bacağı onu yavaşlatıyor.'} ${fl.mertHurt||fl.mertBeaten?'Mert de aksıyor.':''}

Kanal yüz seksen metre. Işıklar üç dakika sonra geri gelecek.

Selim duruyor ve sana dönüyor:

— Çavuşum. Beni bırakın. Siz çıkın, sonra yardım getirin.`,
 ch:[{t:'"Kimse kalmıyor." Selim\'i sırtına al.',fx:{saglik:-18,bag:12},go:'e3'},
     {t:'Mert\'le birlikte, iki koldan Selim\'i taşıyın.',p:st=>Math.min(.85,.35+st.bag/140),okfx:{bag:8},nofx:{saglik:-12,moral:-6},ok:'e3',no:'e3'},
     {t:'Selim\'in teklifini kabul et. Sonra dönersiniz… belki.',set:{leftSelim:1},fx:{bag:-30,moral:-14},go:'e3'}]},
e3:{c:3,art:(st,fl)=>fl.planArda?'trap':'forest',ti:'Çıkış',b:(st,fl)=>fl.planArda?`Kanalın ağzından başını çıkardığın anda iki projektör aynı anda yanıyor.

Tel örgünün dışında, tam çıkışta, on asker bekliyor. Hoparlörden Rehn'in kibar sesi geliyor:

— Tebrikler, Çavuş. Tam zamanında.

Arda bir adım geri çekiliyor. Ellerini kaldırmıyor bile. Askerlerden biri ona bir sigara uzatıyor.

— Üzgünüm, diyor Arda. Gerçekten. Ama ben eve gitmek istiyorum.

Her şey bir saniyeye sığıyor.`:fl.test?`Kanaldan dereye çıkıyorsunuz. Etraf bomboş.

Uzakta, kampın öbür ucunda bir şey dikkatini çekiyor: kuzey kapısının dibinde, perşembe gecesi pusu kurulacak noktada, bir kamyonun kasasında projektörler bekliyor. Tuzak hazırdı. Ama yanlış geceye.

Arda gerçekten de muhbirmiş. Ve onun yalanı şimdi sizi koruyor.

Mert'in yüzünde bir gülümseme beliriyor ilk defa.`:`Kanaldan dereye çıkıyorsunuz. Tam o anda kampın sirenleri ötmeye başlıyor.

Arda boş yatakları fark etmiş olmalı. Ya da Rehn'e anlatmış. Köpek havlamaları gecenin içinde yayılıyor.

Ama çıkış temiz. On dakikalık bir avantajınız var.`,
 ch:[{t:'Arda\'nın üstüne atıl, onu rehine al.',req:(st,fl)=>fl.planArda,p:st=>Math.min(.8,.3+st.saglik/200),okset:{hostage:1},okfx:{moral:10},nofx:{saglik:-30},ok:'e4',no:'e4'},
     {t:'Kanalın karanlığına geri dal, başka bir kola kaç.',req:(st,fl)=>fl.planArda,p:.45,okfx:{saglik:-10},ok:'e4',no:'end_karanlik'},
     {t:'Ormana koşun. Durmadan.',req:(st,fl)=>!fl.planArda,fx:{moral:(st,fl)=>fl.test?15:-4},set:{chased:1},go:'e4'}]},
e4:{c:3,art:'forest',ti:'Orman',b:(st,fl)=>`${fl.hostage?'Arda\'nın boynunu kolunla kavrıyorsun. Askerler ateş edemiyor; Rehn adamını kaybetmek istemiyor. Onu kalkan yaparak ormana kadar geri çekiliyorsunuz. Ağaçların arasında onu yere itiyorsun. Hıçkırıyor.\n\n':''}Ormanın içi zifiri karanlık. ${fl.test?'Arkanızda hiçbir ses yok; yokluğunuz sabaha kadar fark edilmeyecek.':'Arkanızda köpekler var, giderek yaklaşıyorlar.'}

${fl.mapKnow?'Kamyon yolculuğunu hatırlıyorsun: köprü sesi, sonra uzun düzlük. Kara Su nehri güneyde, en fazla altı kilometre.':'Nehrin nerede olduğunu kestiremiyorsun. Sadece yıldızlar var.'}`,
 ch:[{t:'Kestirmeden, eski köy yolundan git.',p:(st,fl)=>fl.mapKnow?.85:.5,okfx:{moral:6},nofx:{saglik:-14},noset:{patrol:1},ok:'f1',no:'f1'},
     {t:'Ormanın derinliğinden dolan. Yavaş ama güvenli.',fx:{saglik:-14},go:'f1'},
     {t:'Dereye gir, suyun içinden yürüyün. Köpekler izi kaybetsin.',req:(st,fl)=>fl.chased||!fl.test,fx:{saglik:-10,moral:6},go:'f1'}]},

/* ---------------- 5. BÖLÜM · KARA SU ---------------- */
f1:{c:4,art:'river',ti:'Kara Su',b:(st,fl)=>`Şafak sökerken nehre varıyorsunuz. Kara Su bahar sularıyla kabarmış, hızlı ve buz gibi. Karşı kıyı yüz metre ötede. Orası sizin toprağınız.

Yüz metre sağda bir köprü var. Köprünün başında bir nöbet kulübesi ve iki asker.

${fl.patrol?'Arkada, ağaçların arasında bir devriyenin fenerleri yanıp sönüyor. Sizi gördüler.':'Arkanızda şimdilik kimse yok.'} ${fl.leftSelim?'Selim\'i kanalda bıraktığından beri Mert tek kelime etmedi.':'Selim bir ağaca yaslanmış, bacağı titriyor. Bu akıntıda yüzemez.'}

Mert cebinden bir şey çıkarıyor: kamptan yürüttüğü kırmızı bir işaret fişeği.`,
 ch:[{t:'Kemerleri birbirine bağlayın, hep birlikte yüzün.',p:st=>Math.min(.85,.2+st.saglik/220+st.bag/250),okset:{swam:1},noset:{lost:1},ok:'f2',no:'f2'},
     {t:'Köprüdeki karakolu bastırın.',p:(st,fl)=>fl.hostage?.75:.35,okset:{bridge:1},noset:{lost:1},nofx:{saglik:-25},ok:'f2',no:'f2'},
     {t:'Fişeği karşı kıyıya at. Bizimkiler görsün.',p:.55,okset:{flare:1},noset:{flareFail:1},nofx:{saglik:-15},ok:'f2',no:'f2'}]},
f2:{c:4,art:(st,fl)=>fl.lost?'river':'home',ti:'Son Metreler',b:(st,fl)=>`${fl.swam?'Akıntı sizi aşağı sürüklüyor. Selim\'in kemeri ellerinden kayıyor, sen bir kez daha yakalıyorsun. Ve sonunda dizlerin çamura değiyor.':fl.bridge?'Hızlı ve sessiz. İki nöbetçi silahlarını bırakıyor. Köprüyü koşarak geçiyorsunuz; botlarınızın sesi tahtalarda yankılanıyor.':fl.flare?'Kırmızı ışık gökyüzünde açılıyor. Bir dakika sonra karşı kıyıdan bir makineli tüfek nöbet kulübesini susturuyor ve bir bot suya iniyor.':fl.flareFail?'Fişek suya düşüyor ve sönüyor. Karakoldaki askerler başlarını çeviriyor. Koşmaktan başka çare yok.':'Akıntı sandığından da güçlü.'}

${fl.lost?'Bir şey ters gidiyor. Bir el ayağını kavrıyor ve sonra bırakıyor.':'Karşı kıyıdan biri bağırıyor: "Kimsiniz?"\n\nCevap vermeye çalışıyorsun ama sesin çıkmıyor. Sonunda Mert bağırıyor:\n\n— Kartal-3! Kartal-3 eve döndü!'}`,
 ch:[{t:'Devam et',go:(st,fl)=>fl.traitor?'end_kirli':(fl.lost||fl.leftSelim)?'end_bedel':'end_eve'}]},

/* ---------------- SONLAR ---------------- */
end_eve:{c:4,art:'home',end:{k:'eve',ti:'Eve Dönüş',tone:'good',medal:'Demir İrade Madalyası'},b:(st,fl)=>`Üçünüz de sağsınız.

Selim bir hafta sonra askeri hastanede bacağını kurtaran ameliyattan uyanıyor. Elif bir buket kır çiçeği ile geliyor ve babasının yatağına tırmanıyor. Selim sana bakıp sadece başını sallıyor. Bu yeterli.

Mert raporunda her ayrıntıyı yazıyor: frekans, çağrı kodu, boş kamyonlar. ${fl.photo?'Çektiğin fotoğraflar karargâhta bir bombaya dönüşüyor.':''} İki hafta sonra karargâhta bir muhabere subayı tutuklanıyor. Kartal-3'ü satan oydu.

${fl.hostage?'Arda Tekin bir esir değişiminde geri veriliyor ve tutuklanıyor. Mahkemede Rehn\'in ona "eve gidiş" sözü verdiğini anlatıyor.':fl.test?'Arda Tekin\'in muhbir olduğunu raporuna sen yazıyorsun. Kamp listesinde adının yanına bir not düşülüyor.':'Arda Tekin\'den bir daha haber alamıyorsun.'}

Törende göğsüne madalya takılırken aklında tek bir şey var: Kara Su'nun buz gibi suyu ve karşı kıyıdan gelen o ses.

*Kimse geride kalmadı.*`},
end_bedel:{c:4,art:'river',end:{k:'bedel',ti:'Bedel',tone:'mid'},b:(st,fl)=>`Karşı kıyıya çıkıyorsun. ${fl.leftSelim?'Ama Selim seninle değil.':'Ama biri eksik.'}

${fl.leftSelim?'Bir ay sonra Selim\'in adı bir esir değişimi listesinde çıkıyor. Kanalda yakalanmış. Bacağını kaybetmiş. Değişimde seninle göz göze geliyor ve hiçbir şey söylemiyor.':'Akıntı Selim\'i sizden aldı. Cesedi üç gün sonra, aşağıda bir köyün değirmen bendinde bulundu. Cebinde, ıslanmış ve dağılmış, Elif\'in çizdiği bir resim vardı.'}

Mert sana hiçbir zaman bir şey demiyor. Ama bir dahaki göreve başka bir timle çıkmak için dilekçe veriyor.

Raporlar Kartal-3'ü satanın kim olduğunu ortaya çıkarıyor. Adalet yerini buluyor. Ama her gece aynı rüyayı görüyorsun: kayıp bir el, bir kanal, karanlık su.

*Hayatta kaldın. Bedelini her gün ödüyorsun.*`},
end_kirli:{c:4,art:'deal',end:{k:'kirli',ti:'Kirli Özgürlük',tone:'bad'},b:(st,fl)=>`Eve dönüyorsun. Ama seni bir kahraman gibi karşılamıyorlar.

Kaçışınızdan iki gün önce Vaskar topçusu, tabur cephaneliğinin yeni yerini vurdu. Senin Rehn'e işaretlediğin yeri. Dört asker öldü.

Rehn bu bilgiyi kimden aldığını gizlemedi; esir değişimi görüşmelerinde, masaya senin imzalı ifadeni koydu.

Askeri mahkemede Selim tanık kürsüsüne çıkıyor. Bacağını kurtaran ameliyatın neyin bedeli olduğunu biliyor. Sana bakmadan konuşuyor:

— Çavuşum benim hayatımı kurtarmak için yaptı. Ama ben bunu istemezdim.

*Selim yaşadı. Dört aile yas tutuyor. Her ikisinin de sebebi sensin.*`},
end_anlasma:{c:2,art:'deal',end:{k:'anlasma',ti:'Rehn\'in Teklifi',tone:'bad'},b:(st,fl)=>`Kameranın kırmızı ışığı yanıyor. Önüne konan kâğıttaki cümleleri okuyorsun. Sesin titremiyor; bu seni en çok korkutan şey.

Ertesi sabah bir esir değişimi gerçekleşiyor. Listede sadece senin adın var.

Selim ve Mert kampta kalıyor. Videon Vaskar devlet televizyonunda bir hafta boyunca her saat başı yayınlanıyor.

Evde seni karşılayan kimse yok. Sadece bir zarf: ordudan ihraç kararın.

Altı ay sonra bir mektup geliyor, Mert'ten, değişimle dönmüş. Tek bir cümle:

*"Selim kanalda öldü. Kaçmayı denedi. Size söylememi istedi: Elif'e iyi bakın."*`},
end_karanlik:{c:3,art:'dark',end:{k:'karanlik',ti:'Karanlık',tone:'bad'},b:(st,fl)=>`${st.saglik<=0?'Vücudun daha fazla dayanamıyor. Dizlerin bükülüyor ve toprak yüzüne yaklaşıyor.':'Kanalın karanlık kolu bir duvarla bitiyor. Arkanda fenerler yaklaşıyor.'}

Gözlerini açtığında yine Karataş'tasın. Bu sefer koğuşta değil, tek kişilik, penceresiz bir hücrede.

Rehn kapıda duruyor.

— Bir daha denemeyeceksiniz, Çavuş. Bunu ikimiz de biliyoruz.

Haftalar aylara dönüyor. Selim'i ve Mert'i bir daha görmüyorsun.

Bir gün, mazgaldan bir matara su uzanıyor. Tobas.

— Savaş bitince, diyor. Dayan. Savaş bir gün biter.

*Bu, hikâyenin sonu değil. Ama senin için başka bir hikâye başlıyor.*`}
};
registerTale({id:'esir',ti:'Esir',genre:'Hayatta kalma · Kaçış',color:'#c9a64a',cover:'cover',
 sub:'Biri sizi sattı. Ve o kişi çok yakınınızda.',
 pitch:'Gece keşfinde tuzağa düşen timin esir alınır. Sorgucu adlarınızı, ailelerinizi, rotanızı biliyor. Hücrede size yardım eden pilot fazla şey biliyor. Bir kanal, dört dakikalık karanlık ve buz gibi bir nehir. Kime güveneceğine sen karar vereceksin.',
 chapters:[{ti:'Pusu',sub:'Boş bir konvoy ve bilinen bir çağrı kodu'},{ti:'Sorgu',sub:'Rehn\'in kibar soruları'},{ti:'Plan',sub:'Dört dakikalık karanlık'},{ti:'Kaçış',sub:'Kanal ve projektörler'},{ti:'Kara Su',sub:'Son yüz metre'}],
 stats:{saglik:80,moral:65,bag:50},statDefs:[['saglik','Sağlık','var(--green)'],['moral','Moral','var(--acc)'],['bag','Tim bağı','var(--blue)']],
 fail:(st,fl,c)=>st.saglik<=0?'end_karanlik':(st.moral<=0&&c>=1?'end_anlasma':null),start:'p1',arts:ARTS,scenes:S});
})();
