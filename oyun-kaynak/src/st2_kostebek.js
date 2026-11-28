/* =====================================================================
   HİKÂYE · KÖSTEBEK (v52 yeniden yazım, standart anlatı motoru)
   Sen: Yüzbaşı, karşı istihbarat · Orgeneral Orhan Bilgin (komutan)
   Şüpheliler: Albay Nevzat Erim (harekât) · Binbaşı Leyla Sarp (kriptograf)
   Teğmen Kaan Demir (yaver) · Sevim Akın (sivil arşiv memuru, gerçek köstebek, kod adı "Bahçıvan")
   Düşman: kurgusal Vaskar istihbaratı
   ===================================================================== */
(function(){
const NOIR=['#07080b','#121418','#1c1a1a'],GR=['#b0202a','#103040',.18,.32];
const ARTS={
 cover:()=>cover52({seed:9,sky:NOIR,grade:GR,layers:[['blinds',{x0:.12,x1:.88,y0:.08,y1:.62,gap:9,c:'#ffdca0',o:.55,bg:'#0d0c0b'}],['shaft',{x0:44,y0:30,x1:-40,y1:360,w0:270,w1:420,o:.2}],['rain',{n:60,o:.18}],['heads',{list:[[180,214,2.2,'hat']],c:'#030304',rim:'#ffdca0'}],['path',{d:'M214 150 Q230 120 220 90 Q212 60 232 30',s:'#bfb8a8',sw:3,o:.12}],['table',{x0:30,x1:330,y:.78,c:'#050506',top:'#c9a46a'}],['paper',{list:[[70,282,40,22,-8],[220,284,46,24,6],[150,276,30,18,2]],c:'#d8ccb0',o:.6}],['rect',{x:196,y:286,w:14,h:18,c:'#a01a1f',o:.9}],['glow',{x:180,y:120,r:200,c:'#ffcf8a',o:.12}]]}),
 office:()=>scene52({seed:61,sky:NOIR,grade:GR,layers:[['blinds',{x0:.55,x1:.95,y0:.08,y1:.7,gap:7,c:'#ffdca0',o:.5,bg:'#0d0c0b'}],['shaft',{x0:200,y0:20,x1:40,y1:200,w0:140,w1:220,o:.16}],['lamp',{x:110,y:40,w:80}],['table',{x0:40,x1:260,y:.74,c:'#050506',top:'#c9a46a'}],['heads',{list:[[150,140,1.2,'cap']],c:'#030304',rim:'#ffdca0'}],['paper',{list:[[80,146,30,10,-4],[190,148,26,9,6]]}]]}),
 meeting:()=>scene52({seed:62,sky:['#08090c','#101318','#171a20'],grade:GR,layers:[['lamp',{x:180,y:20,w:150,c:'#e8e0c8',o:.3}],['table',{x0:30,x1:330,y:.7,c:'#06070a',top:'#e8e0c8'}],['heads',{list:[[60,150,1.1,'cap'],[130,140,1.1,'hair'],[230,140,1.1,'cap'],[300,150,1.1]],c:'#020203',rim:'#e8e0c8'}],['paper',{list:[[150,132,30,9,0],[190,134,30,9,4]],o:.7}]]}),
 archive:()=>scene52({seed:63,sky:['#0a0908','#141210','#1c1814'],grade:['#e0b060','#203040',.2,.3],layers:[...[0,1,2,3,4,5,6].map(i=>['rect',{x:10+i*50,y:20,w:40,h:180,c:'#0c0a08'}]),...[0,1,2,3,4,5,6].flatMap(i=>[0,1,2,3,4].map(j=>['rect',{x:13+i*50,y:28+j*34,w:34,h:24,c:'#3a2e20',o:.55}])),['lamp',{x:250,y:30,w:90,c:'#ffcf7a'}],['men',{list:[['civ',250,196,1.1,1]],rim:'#ffcf7a'}]]}),
 street:()=>scene52({seed:64,sky:['#05060a','#0c1018','#141a24'],grade:GR,layers:[['city',{y:.7,c:'#090b10',min:40,max:110,win:.12,wc:'#ffcf8a'}],['rain',{n:120,o:.3}],['ground',{y:.86,c:'#06070a'}],['glow',{x:290,y:120,r:60,c:'#ffcf8a',o:.5}],['path',{d:'M288 172 L288 110',s:'#0a0a0c',sw:3}],['men',{list:[['civ',200,184,1.1],['civ',90,186,1,1]],rim:'#ffcf8a'}],['band',{y:.86,h:.14,c:'#ffcf8a',o1:.08,o2:0}]]}),
 night:()=>scene52({seed:65,sky:['#030406','#08090c','#0c0e12'],grade:GR,layers:[['rect',{x:150,y:40,w:60,h:90,c:'#111318'}],['rect',{x:170,y:60,w:20,h:30,c:'#1a1d24'}],['glow',{x:180,y:150,r:30,c:'#ffd08a',o:.6}],['paper',{list:[[120,160,40,14,-8],[190,166,34,12,10]],o:.6}],['path',{d:'M175 148 Q170 130 182 120 Q190 110 180 96',s:'#c0b8a8',sw:2,o:.18}]]}),
 radio:()=>scene52({seed:66,sky:['#040608','#0a0e14','#10161e'],grade:['#3aa0ff','#b0202a',.18,.25],layers:[['screens',{list:[[30,30,140,80,'#3aa0ff'],[190,30,140,80,'#ff3a3a']]}],['table',{x0:20,x1:340,y:.7,c:'#040507',top:'#3aa0ff'}],['heads',{list:[[110,160,1.3,'hair'],[250,160,1.3,'cap']],c:'#020203',rim:'#3aa0ff'}]]}),
 station:()=>scene52({seed:67,sky:['#06070a','#0e1218','#1a2028'],grade:GR,layers:[['rect',{x:0,y:20,w:360,h:6,c:'#1a1d22'}],...[0,1,2,3,4,5].map(i=>['rect',{x:20+i*64,y:26,w:6,h:150,c:'#0e1014'}]),['glow',{x:100,y:30,r:50,c:'#e8f0ff',o:.4}],['glow',{x:260,y:30,r:50,c:'#e8f0ff',o:.4}],['fog',{y:.6,n:4,o:.14,c:'#c8d0e0'}],['ground',{y:.88,c:'#050608'}],['men',{list:[['civ',140,176,1],['officer',220,176,1,1]],rim:'#e8f0ff'}]]}),
 tea:()=>scene52({seed:68,sky:['#0a0908','#141210','#1c1814'],grade:['#e0b060','#203040',.2,.3],layers:[['glow',{x:180,y:120,r:110,c:'#ffcf7a',o:.25}],['table',{x0:40,x1:320,y:.66,c:'#070605',top:'#ffcf7a'}],['path',{d:'M168 132 L192 132 L189 108 L171 108Z',c:'#c08a3a',o:.85}],['path',{d:'M171 108 L189 108',s:'#ffe0a0',sw:1.4}],['path',{d:'M176 104 Q172 92 180 84 Q186 76 178 66',s:'#e0d8c8',sw:1.6,o:.3}],['paper',{list:[[90,128,46,12,-6],[230,128,40,12,8]],o:.7}]]}),
 cell:()=>scene52({seed:69,sky:['#050506','#0a0a0c','#101012'],grade:GR,layers:[['lamp',{x:180,y:24,w:100,c:'#e8e0c8',o:.3}],['table',{x0:100,x1:260,y:.7,c:'#050506'}],['heads',{list:[[180,150,1.3,'hair']],c:'#020203',rim:'#e8e0c8'}]]}),
 dawn:()=>scene52({seed:70,sky:['#1a2030','#4a5060','#a08070','#e0b080'],grade:['#ffc890','#203048',.18,.24],layers:[['sun',{x:290,y:150,r:16,c:'#ffb070'}],['city',{y:.8,c:'#141820',min:30,max:80}],['ground',{y:.86,c:'#0a0c10'}],['men',{list:[['officer',170,176,1.05]],rim:'#ffd0a0',c:'#0a0a0e'}]]})
};
const S={
/* ---------------- 1. BÖLÜM · SIZINTI (ücretsiz) ---------------- */
k1:{c:0,art:'office',ti:'Turna',b:`Saat 04.10'da telefonun çalıyor.

— Turna öldü.

*Turna*, Vaskar'ın içindeki en değerli ajanınızdı. Dün akşam saat 21.00'de Kuzey Ordu Karargâhı'nda gizli bir toplantı yapıldı ve Turna'nın bir sonraki buluşma yeri konuşuldu. Gece yarısı Turna, tam o buluşma yerinde, kafasına sıkılmış bir kurşunla bulundu.

Sabah *Orgeneral Orhan Bilgin* seni odasına çağırıyor. Kapıyı kendi eliyle kilitliyor.

— O odada dört kişi vardı, Yüzbaşı. Bir de tutanakları arşive götüren memur. Bunlardan biri düşmana çalışıyor. Beş gün sonra *Demir Kapı* harekâtı başlıyor. On iki bin asker. Plan sızarsa…

Cümlesini bitirmiyor.

— Beş günün var. Kimse senin kim olduğunu bilmeyecek. Resmî olarak buraya denetim için geldin.`,
 ch:[{t:'Toplantı tutanaklarını ve arşiv kayıtlarını iste.',set:{minutes:1},fx:{kanit:6},go:'k2'},
     {t:'Herkesin telefon ve giriş kayıtlarını gizlice çek.',fx:{kanit:10,gizlilik:-10},set:{logs:1},go:'k2'},
     {t:'"Komutanım, bu işi sizden başka kimse bilmesin. Yaveriniz bile."',set:{quiet:1},fx:{guven:10,gizlilik:6},go:'k2'}]},
k2:{c:0,art:'meeting',ti:'Denetçi',b:(st,fl)=>`${fl.logs?'Kayıtlar ilginç: Albay Erim\'in gece yarısı yaptığı uzun bir şehir dışı araması var.\n\n':''}${fl.minutes?'Tutanakları okurken bir ayrıntı dikkatini çekiyor: arşiv nüshası, toplantıdan sadece yirmi dakika sonra teslim alınmış.\n\n':''}Öğle toplantısında denetçi olarak tanıtılıyorsun. Masada dört kişi var:

*Albay Nevzat Erim*, harekât başkanı. Yüksek sesle konuşuyor, sürekli saatine bakıyor.

*Binbaşı Leyla Sarp*, kriptograf. Hiç gülümsemiyor. Sana bir kez, uzun uzun bakıyor ve sonra notlarına dönüyor.

*Teğmen Kaan Demir*, generalin yaveri. Yirmi altı yaşında, hevesli, herkese kahve dolduruyor.

Ve kapının yanında, elinde bir tepsi çayla, *Sevim Akın*. Arşiv memuru, yirmi iki yıldır burada. Kimsenin fark etmediği türden biri.

İlk kimi yakından izleyeceksin?`,
 ch:[{t:'Albay Erim. Bir şeyden endişe ediyor.',set:{watch:'nevzat'},go:'k3'},
     {t:'Binbaşı Sarp. Sana bakışında bir şey vardı.',set:{watch:'leyla'},go:'k3'},
     {t:'Teğmen Demir. Generalin her şeyine erişimi var.',set:{watch:'kaan'},go:'k3'}]},
k3:{c:0,art:(st,fl)=>fl.watch==='kaan'?'street':'office',ti:'İlk İz',b:(st,fl)=>`${fl.watch==='nevzat'?'Albay Erim öğle arasında otoparka iniyor ve arabasında telefonla konuşuyor. Pencere aralık. "Paranı cuma alacaksın dedim! Aileme yaklaşma!" diye bağırıyor.\n\nBirine borcu var. Hem de büyük.':fl.watch==='leyla'?'Binbaşı Sarp akşam saat 20.00\'de karargâhtan çıkıyor ve otobüse binmek yerine yürüyor. İstasyonun karşısındaki kafede bir adamla buluşuyor. Masada bir zarf el değiştiriyor.\n\nAdamın yüzünü göremiyorsun.':'Teğmen Demir her cuma öğleden sonra şehre iniyor. Postaneye uğruyor, generalin kişisel mektuplarını postalıyor. Bu cuma elinde fazladan bir zarf var; kendi el yazısı değil.\n\nPostane memuru onu tanıyor, şakalaşıyorlar.'}

Karargâha döndüğünde odanın kapısında Sevim Hanım'la karşılaşıyorsun. Gülümseyerek bir bardak çay uzatıyor.

— Yorulmuşsunuz Yüzbaşım. Herkese getiriyorum, size de getireyim dedim.`,
 ch:[{t:'İzini sürdüğün kişiyle ilgili dosya aç.',fx:{kanit:10},go:'k4'},
     {t:'Sevim Hanım\'la biraz sohbet et. Arşivciler her şeyi bilir.',set:{teaTalk:1},fx:{kanit:4},go:'k4'},
     {t:'Kimseye bir şey belli etme. Gözlemeye devam.',fx:{gizlilik:8},go:'k4'}]},
k4:{c:0,art:'night',ti:'Gece Ziyaretçisi',b:(st,fl)=>`${fl.teaTalk?'Sevim Hanım rahmetli eşinden bahsediyor; bir pilotmuş, on yıl önce bir eğitim uçuşunda düşmüş. "Arızalı parçayı biliyorlardı" diyor, sesi sakin. "Kimse yargılanmadı." Sonra konuyu değiştiriyor.\n\n':''}Gece yarısı ofisine dönüyorsun. Bir şey yanlış.

Dosyaların sırası değişmiş. Çok az; kimsenin fark etmeyeceği kadar. Kasanın kadranı, bıraktığın numaradan iki çentik sağa dönmüş.

Biri burada bir şey aradı.

Masanın köşesinde bir bardak çay duruyor. Hâlâ ılık.`,
 ch:[{t:'Ofisine gizli bir toz tuzağı ve bir kamera kur.',set:{trap:1},fx:{kanit:6},go:'k5'},
     {t:'Hemen generale bildir.',fx:{guven:8,gizlilik:-8},go:'k5'},
     {t:'Hiçbir şey fark etmemiş gibi davran.',fx:{gizlilik:10},set:{calm:1},go:'k5'}]},
k5:{c:0,art:'radio',ti:'Bahçıvan',b:(st,fl)=>`Sabah 07.00. Binbaşı Sarp seni dinleme merkezine çağırıyor. Yüzü her zamankinden de solgun.

— Gece Vaskar istihbaratının bir mesajını çözdük. Okumanızı istiyorum.

Kâğıdı uzatıyor:

*"KAYNAK BAHÇIVAN RAPORLUYOR: KARŞI İSTİHBARAT BİR YÜZBAŞI GÖREVLENDİRDİ. DENETÇİ KILIĞINDA. KAYNAK TEHLİKEDE DEĞİL. DEMİR KAPI BELGELERİ CUMA."*

Kâğıt elinde ağırlaşıyor.

Köstebek, senin kim olduğunu biliyor. Sen gelmeden önce biliyordu.

Leyla sesini alçaltıyor:

— Bu mesajı sadece ben ve siz gördük, Yüzbaşı. Şimdilik.`,
 ch:[{t:'Devam et',go:'m1'}]},

/* ---------------- 2. BÖLÜM · ŞÜPHELİLER ---------------- */
m1:{c:1,art:'office',ti:'Albay',b:(st,fl)=>`İlk görüşmeyi Albay Erim'le yapıyorsun. Denetim bahanesiyle.

Daha beşinci dakikada patlıyor:

— Beni mi sorguluyorsunuz? Otuz yıllık askerim!

${fl.watch==='nevzat'||fl.logs?'Elinde onun telefon görüşmesi var. Borç. Tehdit. Bir köstebek için mükemmel bir sebep.':'Bir şey saklıyor. Ama ne?'}`,
 ch:[{t:'Borcunu yüzüne vur, baskı yap.',p:st=>Math.min(.85,.35+st.kanit/120),okset:{nevzatClear:1},okfx:{kanit:12},nofx:{guven:-14,gizlilik:-8},ok:'m2',no:'m2'},
     {t:'Banka kayıtlarını sessizce incele.',set:{nevzatClear:1},fx:{kanit:8,gizlilik:-4},go:'m2'},
     {t:'Onu bırak. Hepsi tiyatro olabilir.',fx:{gizlilik:6},go:'m2'}]},
m2:{c:1,art:'station',ti:'Kriptograf',b:(st,fl)=>`${fl.nevzatClear?'Albay Erim\'in borcu bir tefeciye. Kumar. Utanç verici ama ihanet değil. Tefecinin düşmanla hiçbir bağlantısı yok. Ayrıca Turna toplantısının olduğu gece Albay hastanede, kızının başındaymış.\n\n':''}Sıra Binbaşı Sarp'ta. Görüşmeye gelmeyi kabul ediyor ama ilk sorundan sonra duvar örüyor.

Dosyasında bir satır var: kardeşi on yıl önce Vaskar'a göç etmiş. ${fl.watch==='leyla'?'Ve sen onu bir zarf alırken gördün.':''}

— Akşamlarımı nerede geçirdiğim sizi ilgilendirmez, Yüzbaşı.`,
 ch:[{t:'Bu gece onu takip et.',set:{followLeyla:1},fx:{kanit:8,gizlilik:-12},go:'m3'},
     {t:'Generale onu sor. Bir şey bilen varsa odur.',set:{leylaClear:1},fx:{guven:10},go:'m3'},
     {t:'Onu hemen gözaltına aldır. Kardeşi orada, zarflar var.',set:{arrestLeyla:1},fx:{guven:-10},go:'m3'}]},
m3:{c:1,art:'tea',ti:'Çay ve Posta',b:(st,fl)=>`${fl.leylaClear?'General uzun süre susuyor, sonra itiraf ediyor: Leyla Sarp, onun bilgisiyle, Vaskar\'ın bir ajanını bizim tarafımıza çeviriyor. Kod adı "Kuğu". Zarflar Kuğu\'ya. "Ona dokunursan yıllık emeği yakarsın."\n\n':fl.followLeyla?'Leyla gece istasyonda aynı adamla buluşuyor. Zarf yine el değiştiriyor. Ama adam ayrılırken Leyla\'nın elini sıkıyor ve askerî selam vermeye yeltenip son anda vazgeçiyor. Tuhaf bir köstebek.\n\n':fl.arrestLeyla?'Leyla tek kelime etmeden gözaltına alınıyor. Dinleme merkezi şefsiz kaldı.\n\n':''}Kaan'la görüşmen kısa sürüyor. Hevesli, yardımsever, biraz da övünmeyi seviyor:

— General bana her şeyi emanet eder Yüzbaşım. Kişisel mektuplarını bile ben postalarım. Sevim Abla bazen kendi mektuplarını da verir, teyzesine. Yaşlı kadın, internetten anlamıyor.

Odadan çıkarken Sevim Hanım koridorda. Elinde bir tepsi çay. Kaan'a gülümsüyor; sanki oğluymuş gibi.

Bir şey kafanda dönmeye başlıyor. Tutanakların arşive teslim saati. Ofisindeki ılık çay. Kaan'ın taşıdığı zarflar.`,
 ch:[{t:'Sevim Akın\'ın personel dosyasını iste.',set:{sevimFile:1},fx:{kanit:12,gizlilik:-4},go:'y1'},
     {t:'Kaan\'ı yakından izle. Mektuplar onun elinde.',set:{suspectKaan:1},fx:{kanit:6},go:'y1'},
     {t:'Leyla\'nın kardeşini araştır.',req:(st,fl)=>!fl.leylaClear,why:'Leyla\'nın neden temiz olduğunu artık biliyorsun',set:{leylaDeep:1},fx:{gizlilik:-6},go:'y1'}]},

/* ---------------- 3. BÖLÜM · YEM ---------------- */
y1:{c:2,art:'archive',ti:'Kanarya Tuzağı',b:(st,fl)=>`${fl.arrestLeyla?'Leyla gözaltındayken dinleme merkezi yeni bir mesaj yakalıyor: "BAHÇIVAN: DENETÇİ SARP\'I GÖZALTINA ALDIRDI. HATA YAPIYOR." Köstebek hâlâ içeride. Ve seninle alay ediyor. Leyla serbest bırakılıyor. Generalin sana bakışı değişiyor.\n\n':''}${fl.sevimFile?'Sevim Akın\'ın dosyası: eşi Yüzbaşı Cemil Akın, on yıl önce bir eğitim uçuşunda öldü. Soruşturma "pilot hatası" diye kapatıldı. Sevim Hanım o yıl üç dilekçe vermiş. Hepsi cevapsız.\n\n':''}Klasik bir yöntem kullanmaya karar veriyorsun: *kanarya tuzağı.*

Demir Kapı'nın başlama tarihini içeren sahte bir belge hazırlayacaksın. Her şüpheliye farklı bir tarih yazılı kopya gidecek. Hangi tarih düşmana ulaşırsa, köstebeğin kim olduğunu o söyleyecek.

Albay Erim'e 12 Mart. Binbaşı Sarp'a 14 Mart. Teğmen Demir'e 16 Mart.

Ama belgelerin hepsi önce arşivden geçecek.`,
 ch:[{t:'Arşive de ayrı bir kopya koy: 18 Mart.',req:(st,fl)=>fl.sevimFile||fl.teaTalk||fl.trap,why:'Arşivden şüphelenmen için bir sebebin yok',set:{archiveCopy:1},fx:{kanit:6},go:'y2'},
     {t:'Üç subayla sınırlı tut. Arşiv sadece kâğıt taşır.',go:'y2'},
     {t:'Tuzağı atla. Gerçek tarihi ver ve kimin telaşlandığını izle.',fx:{gizlilik:-15,guven:-8},set:{noTrap:1},go:'y2'}]},
y2:{c:2,art:'radio',ti:'Kırk Sekiz Saat',b:(st,fl)=>`${fl.trap?'Gece kameran bir şey kaydediyor: ofisine giren bir silüet. Yüzü görünmüyor ama elinde bir tepsi var.\n\n':''}İki gün bekliyorsun. Uyku yok.

Üçüncü gece Leyla seni dinleme merkezine çağırıyor. Elinde yeni çözülmüş bir mesaj:

${fl.noTrap?'"BAHÇIVAN: DEMİR KAPI GERÇEK TARİH TEYİT EDİLDİ."\n\nKöstebek gerçek tarihi gönderdi. Ve sen kimin gönderdiğini bilmiyorsun. Harekât artık tehlikede.':fl.archiveCopy?'"BAHÇIVAN: DEMİR KAPI 18 MART."\n\n*On sekiz.* Arşivin kopyası.':'"BAHÇIVAN: DEMİR KAPI 16 MART."\n\n*On altı.* Teğmen Kaan Demir\'in kopyası.'}`,
 ch:[{t:'Kaan\'ı hemen gözaltına al.',req:(st,fl)=>!fl.archiveCopy&&!fl.noTrap,set:{arrestKaan:1},fx:{guven:6},go:'y3'},
     {t:'Kimseye dokunma. Kaynağa kadar izle.',fx:{gizlilik:8},go:'y3'},
     {t:'Generale git, harekât tarihini değiştirmesini iste.',req:(st,fl)=>fl.noTrap,fx:{guven:-15},set:{dateChanged:1},go:'y3'},
     {t:'Arşivi gece gizlice ara.',req:(st,fl)=>fl.archiveCopy,p:.65,okset:{microfilm:1},okfx:{kanit:25},nofx:{gizlilik:-25},noset:{alerted:1},ok:'y3',no:'y3'}]},
y3:{c:2,art:(st,fl)=>fl.arrestKaan?'cell':'archive',ti:'Gerçek',b:(st,fl)=>`${fl.arrestKaan?'Kaan sorgu odasında ağlıyor. "Ben bir şey yapmadım! Ben sadece mektup taşıdım!" Belgeyi kimseye vermediğine yemin ediyor. Masasında duran kopyayı, her akşam arşive iade ettiğini söylüyor.\n\nHer akşam. Arşive.':fl.microfilm?'Arşivin en alt çekmecesinde, bir yazım makinesi kutusunun içinde küçük bir kamera ve üç rulo mikrofilm buluyorsun. Rulolardan birinde Turna toplantısının tutanakları var.':fl.alerted?'Arşivde bir dosya dolabının kapağı gıcırdıyor. Koridorun ucunda bir ışık yanıyor ve sönüyor. Biri seni gördü.':fl.dateChanged?'General harekât tarihini bir hafta erteliyor. On iki bin askerin planı çöpe gidiyor. Ama köstebek hâlâ içeride.':'Bir şey yerine oturuyor: Kaan belgelerini her akşam arşive iade ediyor. Arşive. Sevim Hanım\'a.'}

${fl.alerted?'':'Kafandaki parçalar birleşiyor. Tutanaklar toplantıdan yirmi dakika sonra arşive girdi. Ofisine ılık bir çay bırakıldı. Kaan, "Sevim Abla\'nın teyzesine" mektup taşıyor.'}

Yarın cuma. Kaan mektupları postaya götürecek.`,
 ch:[{t:'Devam et',go:'v1'}]},

/* ---------------- 4. BÖLÜM · AV ---------------- */
v1:{c:3,art:'street',ti:'Cuma',b:(st,fl)=>`${fl.arrestKaan?'Kaan\'ı serbest bırakıyorsun ve ondan bir şey istiyorsun: her şey normalmiş gibi davranmasını. Kabul ediyor; elleri titriyor.\n\n':''}Cuma, 14.20. Kaan karargâhtan çıkıyor. Elinde generalin mektupları ve bir zarf daha. Mavi, el yazısıyla: *"Saniye Hanım, Yalı Mahallesi, 14."*

Yağmur başlıyor. Kaan postaneye giriyor. Sen karşı kaldırımdasın.

${fl.alerted?'Ama Sevim Hanım bu sabah işe gelmedi. Hasta olduğunu söyledi.':''}`,
 ch:[{t:'Postane müdürüyle anlaş, zarfı gönderilmeden ele geçir.',p:st=>Math.min(.85,.4+st.guven/200),okset:{letter:1},okfx:{kanit:30},nofx:{gizlilik:-15},noset:{letterLost:1},ok:'v2',no:'v2'},
     {t:'Zarfa dokunma. Saniye Hanım\'ın adresini izlet.',set:{watchAddr:1},fx:{kanit:15},go:'v2'},
     {t:'Kaan\'ı orada durdur, zarfı al.',fx:{kanit:20,gizlilik:-25},set:{letter:1,loud:1},go:'v2'}]},
v2:{c:3,art:'tea',ti:'Saniye Hanım',b:(st,fl)=>`${fl.letter?'Zarfın içinde bir bayram kartı. Bir torunun çizdiği bir çiçek. Ve kartın kalın kâğıdının içine yapıştırılmış, tırnak büyüklüğünde bir mikrofilm.':fl.watchAddr?'Yalı Mahallesi 14 numara boş bir ev. Ama posta kutusu her cuma akşamı, aynı saatte, bir adam tarafından boşaltılıyor. Plakası Vaskar ticaret ataşeliğine kayıtlı bir araçla.':'Zarf postaya verildi. Kaçırdın.'}

${fl.loud?'Kaan postanede bağırarak "Ne yapıyorsunuz Yüzbaşım?" diye soruyor. Etraftaki herkes duyuyor. Haber bir saatte karargâha ulaşır.':''}

Akşam ofisine döndüğünde masanda bir çay daha var. Bu sefer soğumuş. Altında katlanmış bir kâğıt:

*"Cemil'i öldürenler hâlâ terfi alıyor. Siz kimi koruyorsunuz, Yüzbaşım?"*

Sevim Akın artık saklanmıyor.`,
 ch:[{t:'Generale bütün delilleri götür.',fx:{guven:15},go:'z1'},
     {t:'Delilleri kendinde tut. Önce Sevim\'le yüzleş.',fx:{gizlilik:6},set:{solo:1},go:'z1'}]},

/* ---------------- 5. BÖLÜM · DEMİR KAPI ---------------- */
z1:{c:4,art:(st,fl)=>fl.alerted||fl.loud?'station':'archive',ti:'Son Gece',b:(st,fl)=>fl.alerted||fl.loud?`Sevim Akın evinde değil. Arşivde değil. Telefonu kapalı.

Leyla'nın ekibi bir şey yakalıyor: gece 23.40 sınır trenine bir bilet, sahte bir isimle.

Garda yağmur. Tren on dakika sonra kalkıyor. Peronda, sırtında bir sırt çantasıyla, saçlarını boyamış yaşlı bir kadın. Sevim.

Seni görüyor. Kaçmıyor. Sadece bekliyor.`:`Gece 22.00. Arşivde tek bir lamba yanıyor.

Sevim Akın masasında oturuyor. Önünde iki bardak çay. Seni bekliyormuş gibi.

— Oturun Yüzbaşım. Yorulmuşsunuz.

Elinde ${st.kanit>=60?'yeterince delil var: mikrofilm, mektuplar, şifreli mesajlar.':'bazı deliller var ama mahkemede yetmeyebilir.'}

— Cemil'in uçağındaki arızalı parçayı biliyorlardı. Raporu ben arşivledim, Yüzbaşım. Kendi elimle. Sonra imzalayan general terfi aldı. Vaskar bana sadece bir şey teklif etti: o generalin adını bir gün herkesin duyması.

Demir Kapı yarın sabah 05.00'te başlıyor.`,
 ch:[{t:'Onu tutukla.',p:(st,fl)=>Math.min(.95,(fl.alerted||fl.loud?.3:.2)+st.kanit/110),ok:'end_kapan',no:'end_kacis'},
     {t:'Ona bir anlaşma teklif et: Vaskar\'a son bir sahte rapor gönderecek.',req:(st,fl)=>!fl.alerted&&!fl.loud&&st.kanit>=50,why:'Bunu yapmak için yeterli kozun yok',p:st=>Math.min(.9,.3+st.guven/150),ok:'end_cifte',no:'end_kacis'},
     {t:'Kaan\'ı tutukla. Bütün mektuplar onun elinden geçti.',req:(st,fl)=>fl.suspectKaan&&!fl.sevimFile&&!fl.archiveCopy,why:'Artık Kaan\'ın masum olduğunu biliyorsun',go:'end_yanlis'},
     {t:'Leyla Sarp\'ı tutukla. Kardeşi, zarflar…',req:(st,fl)=>fl.leylaDeep&&!fl.archiveCopy,why:'Artık Leyla\'nın masum olduğunu biliyorsun',go:'end_yanlis'}]},

/* ---------------- SONLAR ---------------- */
end_kapan:{c:4,art:'dawn',end:{k:'kapan',ti:'Kapan',tone:'good',medal:'Gölge Avcısı Nişanı'},b:(st,fl)=>`${fl.alerted||fl.loud?'Tren kalkmadan iki dakika önce Sevim\'in bileğine kelepçe takılıyor. Direnmiyor. "Geç kaldınız" diyor, "ama çok değil."':'Sevim Akın ayağa kalkıyor ve bileklerini uzatıyor. Çayına dokunmamış.'}

Sabah 05.00'te Demir Kapı başlıyor. Vaskar tümenleri yanlış tarihe hazırlanmış; savunma hattı yarı boş. On iki bin asker hedeflerine kayıpsız ulaşıyor.

Bir hafta içinde Bahçıvan'ın ağı çöküyor: Yalı Mahallesi'ndeki posta kutusu, ticaret ataşeliği, iki aracı.

Sevim'in mahkemesinde bir şey daha ortaya çıkıyor: on yıl önceki eğitim kazası dosyası. Arızalı parça. İmza. Askerî savcı, dosyayı yeniden açıyor.

General Bilgin sana nişanını takarken kulağına eğiliyor:

— Köstebeği yakaladın Yüzbaşı. Ama onu bu hâle getirenleri de unutmayalım.

*Turna'nın intikamı alındı. Ve gerçek, ilk kez arşivden çıktı.*`},
end_cifte:{c:4,art:'dawn',end:{k:'cifte',ti:'Çifte Oyun',tone:'good'},b:`Sevim uzun süre çayına bakıyor. Sonra kâğıdı ve kalemi alıyor.

Gece 23.10'da Vaskar istihbaratına Bahçıvan'dan son bir rapor gidiyor: *"DEMİR KAPI İPTAL. KUVVETLER GÜNEYE KAYDIRILIYOR."*

Sabah 05.00'te kuzeyden gelen saldırı Vaskar'ı tamamen hazırlıksız yakalıyor. Güneye kaydırılmış üç tümen, harekâtın ilk iki gününde hiç savaşmadan devre dışı kalıyor.

Sevim, anlaşma gereği, yıllarca Vaskar'a senin yazdığın raporları gönderiyor. Karşılığında eşinin dosyası yeniden açılıyor. İmzayı atan emekli general ifadeye çağrılıyor.

Bir gün arşive uğruyorsun. Sevim önüne bir bardak çay koyuyor.

— Bu sefer sadece çay, Yüzbaşım, diyor. Gülmüyor. Ama gözleri, ilk kez, yorgun değil.

*Bir köstebeği yakalamak bir zaferdir. Onu geri çevirmek, bir savaşı kazanmaktır.*`},
end_yanlis:{c:4,art:'cell',end:{k:'yanlis',ti:'Yanlış Kişi',tone:'bad'},b:`Gözaltı kararını imzaladığında içinden bir ses durmanı söylüyor. Dinlemiyorsun.

Sabah 05.00'te Demir Kapı başlıyor. Vaskar tümenleri tam olarak doğru noktada, doğru saatte bekliyor. İlk dalga ağır kayıp veriyor. Harekât üçüncü gün durduruluyor.

Bir hafta sonra dinleme merkezi yeni bir mesaj yakalıyor:

*"BAHÇIVAN: DENETÇİ YANLIŞ KİŞİYİ TUTUKLADI. FAALİYETE DEVAM EDİLİYOR."*

Masum biri kariyerini, belki hayatını kaybetti. Sen görevden alındın.

Karargâhtan ayrılırken arşivin önünden geçiyorsun. Sevim Hanım kapıda. Elinde bir tepsi.

— Yolunuz açık olsun Yüzbaşım. Çay içmeden mi gidiyorsunuz?`},
end_kacis:{c:4,art:'station',end:{k:'kacis',ti:'Kaçış',tone:'mid'},b:(st,fl)=>`${fl.alerted||fl.loud?'Kalabalık peronda bir an onu gözden kaybediyorsun. Tren kalkıyor. Son vagonun penceresinde bir yüz.':'Delillerin yetersiz. Sevim\'in avukatı sabah onu serbest bıraktırıyor. Öğleden sonra evinin kapısı açık, içi boş.'}

Üç gün sonra Vaskar devlet televizyonunda bir röportaj yayınlanıyor. Sevim Akın, eşinin ölüm dosyasını kameraya tutuyor ve konuşuyor. Her şeyi anlatıyor.

Demir Kapı, sızıntı riski yüzünden bir ay ertelendi. Fırsat penceresi kapandı.

Ama bir şey değişti: on yıl önceki eğitim kazası dosyası artık herkesin elinde. Parlamento bir soruşturma komisyonu kuruyor.

*Köstebek kaçtı. Ama arkasında bıraktığı soru hâlâ burada: kimi koruyorduk?*`},
end_yanik:{c:2,art:'night',end:{k:'yanik',ti:'Yanık',tone:'bad'},b:(st,fl)=>`${st.guven<=0?'General seni odasına çağırıyor. Masasında bir dosya var: senin hakkında. İsimsiz bir şikâyet, sahte banka kayıtları, Vaskar ile yazışmalar. Hepsi uydurma, ama hepsi kusursuz.':'Bir sabah kimliğin giriş kapısında çalışmıyor. Güvenlik seni nazikçe ama kararlılıkla dışarı çıkarıyor.'}

Köstebek seni senden önce buldu. Ve seni kendi silahınla vurdu: şüpheyle.

Soruşturmadan alınıyorsun. Yerine gelen subay işe senin bıraktığın notlarla başlıyor. Notlar arşivden geçiyor.

Bir hafta sonra bir zarf geliyor evine. İçinde bir poşet çay ve tek bir satır:

*"Kolay gelsin, Yüzbaşım. — B."*`}
};
registerTale({id:'kostebek',ti:'Köstebek',genre:'Casusluk · Gerilim',color:'#c0393b',cover:'cover',
 sub:'Karargâhta bir hain var. Ve senin kim olduğunu biliyor.',
 pitch:'En değerli ajanınız öldürüldü; buluşma yerini sadece beş kişi biliyordu. Beş gün sonra on iki bin askerin katılacağı Demir Kapı harekâtı başlıyor. Borçlu bir albay, sır saklayan bir kriptograf, hevesli bir yaver ve herkese çay getiren sessiz bir memur. Köstebeği bul. Ama dikkat et: o da seni izliyor.',
 chapters:[{ti:'Sızıntı',sub:'Turna öldü'},{ti:'Şüpheliler',sub:'Herkesin bir sırrı var'},{ti:'Yem',sub:'Kanarya tuzağı'},{ti:'Av',sub:'Cuma postası'},{ti:'Demir Kapı',sub:'Son gece'}],
 stats:{kanit:10,gizlilik:70,guven:60},statDefs:[['kanit','Kanıt','var(--acc)'],['gizlilik','Gizlilik','var(--blue)'],['guven','Güven','var(--green)']],
 fail:(st,fl,c)=>(st.gizlilik<=0||st.guven<=0)&&c>=1?'end_yanik':null,start:'k1',arts:ARTS,scenes:S});
})();
