/* =====================================================================
   HİKÂYE · KRİZ MASASI (v52 yeniden yazım)
   Sen: Cumhurbaşkanı · Orgeneral Tuna Kara (Genelkurmay) · Dışişleri Bakanı Aylin Er
   İstihbarat Başkanı Kerem Aksoy · İletişim Başkanı Deniz Yalın
   Vaskar: Cumhurbaşkanı Ivar Kessel · General Morav (3. Ordu, darbeci)
   ===================================================================== */
(function(){
const STEEL=['#03060c','#07101c','#0c1a2c'],GR=['#3a7ab0','#c02a2a',.2,.24];
const ARTS={
 cover:()=>cover52({seed:3,sky:STEEL,grade:GR,layers:[['screens',{list:[[20,40,100,62,'#3aa0ff','map'],[130,30,100,72,'#ff3a3a','face'],[240,40,100,62,'#3aa0ff','bars'],[40,112,80,48,'#5ac0ff'],[240,112,80,48,'#ff7a3a','bars'],[130,112,100,48,'#3aa0ff','map']]}],['glow',{x:180,y:110,r:220,c:'#3a8aff',o:.18}],['table',{x0:20,x1:340,y:.74,c:'#04060a',top:'#3aa0ff'}],['heads',{list:[[90,252,1.5,'cap'],[270,252,1.5,'hair'],[180,236,1.9]],c:'#020305',rim:'#5ab0ff'}],['band',{y:.75,h:.25,o1:0,o2:.95,c:'#010204'}]]}),
 room:()=>scene52({seed:81,sky:STEEL,grade:GR,layers:[['screens',{list:[[20,20,100,56,'#3aa0ff','map'],[130,14,100,62,'#ff3a3a','face'],[240,20,100,56,'#3aa0ff','bars']]}],['table',{x0:20,x1:340,y:.68,c:'#04060a',top:'#3aa0ff'}],['heads',{list:[[70,150,1.2,'cap'],[150,140,1.2],[220,140,1.2,'hair'],[300,150,1.2]],c:'#020305',rim:'#5ab0ff'}]]}),
 strike:()=>scene52({seed:82,sky:['#0a0606','#1a0c0a','#3a160e'],grade:['#ff7a3a','#203050',.2,.3],layers:[['city',{y:.8,c:'#0c0806',min:20,max:60,win:.1,wc:'#ffb060'}],['fire',{x:200,y:.8,s:1.4,smoke:1}],['fire',{x:110,y:.82,s:.7,smoke:1}],['embers',{n:40}],['plane',{x:300,y:.2,s:.5,rot:12,flip:1}]]}),
 press:()=>scene52({seed:83,sky:['#060810','#0e1220','#161c2c'],grade:GR,layers:[['rect',{x:0,y:0,w:360,h:130,c:'#0e1a30'}],['emblem',{x:180,y:58,s:1.4,o:.45}],['rect',{x:150,y:110,w:60,h:70,c:'#04060a'}],['glow',{x:60,y:40,r:40,c:'#ffffff',o:.6}],['glow',{x:300,y:40,r:40,c:'#ffffff',o:.6}],['heads',{list:[[180,104,1.3]],c:'#020305',rim:'#ffffff'}],['heads',{list:[[40,200,1.3],[110,206,1.4],[250,206,1.4],[320,200,1.3]],c:'#010102'}]]}),
 phone:()=>scene52({seed:84,sky:['#05060a','#0a0e16','#10141e'],grade:GR,layers:[['lamp',{x:180,y:24,w:110,c:'#e8e0c8',o:.32}],['table',{x0:40,x1:320,y:.7,c:'#05060a',top:'#e8e0c8'}],['rect',{x:200,y:126,w:40,h:12,c:'#7a1a1a',rx:2}],['path',{d:'M206 126 Q220 112 234 126',s:'#7a1a1a',sw:4}],['heads',{list:[[140,150,1.4]],c:'#020305',rim:'#e8e0c8'}]]}),
 border:()=>scene52({seed:85,sky:['#0a0c10','#1a1e26','#3a3a40'],grade:GR,layers:[['mtn',{y:.6,amp:.12,c:'#1a1e24',smooth:1}],['ground',{y:.72,c:'#0c0e12'}],['tank',{x:90,y:.8,s:.9,lights:1}],['tank',{x:170,y:.78,s:.7,lights:1}],['tank',{x:240,y:.76,s:.55,lights:1}],['tank',{x:300,y:.75,s:.45,lights:1}],['fog',{y:.75,n:3,o:.12}]]}),
 crowd:()=>scene52({seed:86,sky:['#0a0a12','#1a1624','#2a1e2a'],grade:GR,layers:[['city',{y:.7,c:'#0c0a10',min:30,max:90,win:.12}],['glow',{x:180,y:140,r:140,c:'#ff4a3a',o:.2}],['heads',{list:[[20,190,.9],[60,186,1],[100,192,.9],[140,184,1],[180,190,.95],[220,184,1],[260,192,.9],[300,186,1],[340,190,.9]],c:'#030204'}],['rect',{x:150,y:120,w:60,h:24,c:'#c62828',o:.85}]]}),
 lab:()=>scene52({seed:87,sky:['#04080a','#08121a','#0c1a24'],grade:['#3aa0ff','#1a3040',.2,.25],layers:[['lamp',{x:180,y:20,w:140,c:'#cfe8ff',o:.3}],['table',{x0:40,x1:320,y:.66,c:'#04060a',top:'#cfe8ff'}],['path',{d:'M120 132 L180 118 L250 126 L230 132 L170 132Z',c:'#1a222a'}],['path',{d:'M150 124 L130 104 L140 104 L168 122Z M200 120 L220 100 L230 100 L212 122Z',c:'#1a222a'}],['heads',{list:[[80,170,1.1],[290,170,1.1,'hair']],c:'#020305',rim:'#cfe8ff'}]]}),
 video:()=>scene52({seed:88,sky:['#030408','#060a12','#0a101a'],grade:GR,layers:[['screens',{list:[[40,20,280,140,'#3aa0ff','face']]}],['glow',{x:180,y:90,r:180,c:'#3a8aff',o:.15}]]}),
 palace:()=>scene52({seed:89,sky:['#0a0a10','#1a1420','#3a1a1a','#6a2a1a'],grade:['#ff7a3a','#203050',.2,.3],layers:[['fire',{x:60,y:.78,s:.8,smoke:1}],['fire',{x:310,y:.78,s:.7,smoke:1}],['dome',{x:180,y:.8,s:1.1,c:'#060608',c2:'#0e0e14',flag:'#3a5a9a'}],['tracer',{list:[[0,140,120,120],[360,130,240,118]]}],['ground',{y:.8,c:'#050506'}],['tank',{x:90,y:.86,s:.6}],['tank',{x:280,y:.86,s:.6,flip:1}]]}),
 dawn:()=>scene52({seed:90,sky:['#1a2438','#4a5a70','#c09070','#f0c090'],grade:['#ffc890','#203048',.18,.22],layers:[['sun',{x:180,y:160,r:20,c:'#ffb070'}],['rays',{x:180,y:160,a0:200,a1:340,n:9,o:.12,len:240}],['dome',{x:180,y:.86,s:1,c:'#141418',c2:'#1e1e24',flag:'#c62828'}],['ground',{y:.86,c:'#0a0a0e'}]]}),
 war:()=>scene52({seed:91,sky:['#1a0806','#3a1008','#6a2010'],grade:['#ff6a2a','#1a1a2a',.22,.3],layers:[['plane',{x:90,y:.25,s:.6,trail:80,rot:-6}],['plane',{x:160,y:.18,s:.5,trail:70,rot:-6}],['mtn',{y:.7,amp:.12,c:'#1a0a06',smooth:1}],['fire',{x:120,y:.74,s:1,smoke:1}],['fire',{x:260,y:.72,s:1.3,smoke:1}],['embers',{n:40}],['ground',{y:.78,c:'#080403'}]]}),
 empty:()=>scene52({seed:92,sky:['#08080a','#101014','#18181c'],grade:['#a0a0b0','#1a1a2a',.15,.25],layers:[['shaft',{x0:220,y0:0,x1:120,y1:200,w0:80,w1:200,o:.14,c:'#e8e8f0'}],['table',{x0:60,x1:300,y:.7,c:'#050506'}],['rect',{x:170,y:120,w:24,h:20,c:'#1a1a20'}]]})
};
const S={
/* ---------------- 1. BÖLÜM · 03.12 (ücretsiz) ---------------- */
r1:{c:0,art:'strike',ti:'03.12',b:`Telefonun sesiyle uyanıyorsun. Saat 03.12.

— Sayın Cumhurbaşkanım, Yeşilova'yı vurdular.

Yirmi dakika sonra Kriz Masası'ndasın. Ekranlarda yanan bir pazar yeri. Sınırdaki Yeşilova kasabasına bir insansız hava aracı füze atmış. Dokuz sivil ölü. Üçü çocuk.

Masanın etrafında dört kişi:

*Orgeneral Tuna Kara*, Genelkurmay Başkanı. Yumruğunu masaya dayamış:

— Drone Vaskar yapımı. Kalktığı üssü biliyoruz. İki saat içinde orayı haritadan silebilirim.

*Aylin Er*, Dışişleri Bakanı:

— Kanıt olmadan vurursak savaşı biz başlatmış oluruz.

*Kerem Aksoy*, İstihbarat Başkanı, sessizce notlarına bakıyor. *Deniz Yalın*, İletişim Başkanı, telefonunu gösteriyor: olay saatlerdir sosyal medyanın bir numaralı gündemi.

Herkes sana bakıyor.`,
 ch:[{t:'Tuna\'ya yetki ver: drone üssünü vursun.',set:{strike1:1},fx:{hazirlik:12,halk:10,diplomasi:-18},go:'r2'},
     {t:'Orduyu alarma geçir ama ateş açma.',set:{alert:1},fx:{hazirlik:10},go:'r2'},
     {t:'Vaskar Cumhurbaşkanı Kessel\'i acil hattan ara.',set:{called:1},fx:{diplomasi:12,halk:-4},go:'r2'}]},
r2:{c:0,art:'video',ti:'Video',b:(st,fl)=>`${fl.strike1?'Saat 05.40\'ta füzelerimiz drone üssünü vuruyor. Vaskar devlet televizyonu yanan hangarları gösteriyor ve "alçakça bir saldırı" diye bağırıyor.\n\n':fl.called?'Kessel telefonu ilk çalışta açıyor. Sesi yorgun. "Biz göndermedik" diyor. "Yemin ederim." Sonra hat kesiliyor.\n\n':''}Sabah 07.00. Deniz bir video açıyor. Vaskar üniformalı askerler, Yeşilova'nın yanışını izleyip gülüyor ve kadeh kaldırıyor. Video şimdiden kırk milyon kez izlendi.

— Halk sokakta, efendim. Meclis önünde toplanıyorlar. İntikam istiyorlar.

Deniz sesini alçaltıyor:

— Ama bir şey var. Bizim teknik ekip videonun sahte olabileceğini düşünüyor. Gölgeler tutmuyor. Henüz emin değiller.

Bir saat sonra ulusa sesleneceksin.`,
 ch:[{t:'Sert konuş: "Bunun hesabı sorulacak."',set:{hardSpeech:1},fx:{halk:15,diplomasi:-10},go:'r3'},
     {t:'Sakin konuş: "Soruşturma sürüyor, kimse acele etmeyecek."',fx:{halk:-10,diplomasi:10},go:'r3'},
     {t:'Videonun sahte olabileceğini açıkla.',p:.45,okset:{fakeOk:1},okfx:{halk:6,diplomasi:10},noset:{fakeFail:1},nofx:{halk:-16},ok:'r3',no:'r3'}]},
r3:{c:0,art:'lab',ti:'Enkaz',b:(st,fl)=>`${fl.fakeFail?'Açıklaman ters tepiyor. Muhalefet "Cumhurbaşkanı düşmanı savunuyor" diyor. Anketlerde on puan düştün.\n\n':fl.fakeOk?'Teknik ekip aynı gün kanıtı bulup yayınlıyor: videodaki askerlerin üniformaları üç yıl önce değişmiş. Halk ikiye bölünüyor ama öfke bir derece soğuyor.\n\n':''}Öğleden sonra Kerem drone enkazının ilk fotoğraflarını masaya koyuyor.

— Kestrel-7. Vaskar ordusu kullanıyor, evet. Ama bakın: seri numaraları kazınmış. Resmî bir operasyonda kimse bununla uğraşmaz. Ve bu model sadece bir birlikte var: *General Morav'ın 3. Ordusu.*

— Morav kim? diye soruyor Aylin.

— Kessel'in en büyük rakibi. Bir yıldır darbe söylentileri var. Ve savaş isteyen tek Vaskarlı general o.`,
 ch:[{t:'Kerem, enkazı laboratuvara gönder. Her vidayı istiyorum.',set:{debris:1},fx:{diplomasi:4},go:'r4'},
     {t:'Morav hakkında elindeki her şeyi getir.',set:{morav:1},fx:{hazirlik:4},go:'r4'},
     {t:'Bilgiyi müttefiklerimizle hemen paylaş.',set:{allies:1},fx:{diplomasi:12,halk:-4},go:'r4'}]},
r4:{c:0,art:'border',ti:'Sınır',b:(st,fl)=>`İkinci gece. Tuna'nın sesi hiç bu kadar gergin olmamıştı:

— Vaskar tankları sınıra yürüyor. Altmış tank, iki mekanize tugay. ${fl.strike1?'Üssü vurmamızı bahane ediyorlar; "ilk saldıran onlar" diyorlar.':'Bize saldırı hazırlığı yaptığımızı iddia ediyorlar.'}

Kerem araya giriyor:

— Hangi birlikler olduğunu tahmin edin. *3. Ordu.* Morav'ın birlikleri. Kessel'in emri olmadan hareket ediyor olabilirler.

Tuna masaya vuruyor:

— Kimin emriyle olursa olsun, tanklar bizim sınırımızda!`,
 ch:[{t:'Sınıra iki tümen gönder. Güç göster.',fx:{hazirlik:16,halk:6,diplomasi:-10},set:{troops:1},go:'r5'},
     {t:'Birliklerini sınırdan on kilometre geri çek. Tampon bölge.',fx:{diplomasi:16,halk:-14},set:{buffer:1},go:'r5'},
     {t:'Birleşmiş Milletler Güvenlik Konseyi\'ni acil toplantıya çağır.',fx:{diplomasi:10,hazirlik:4},set:{un:1},go:'r5'}]},
r5:{c:0,art:'phone',ti:'Özel Hat',b:(st,fl)=>`Saat 04.50. Uyumadın. Kriz Masası'nda tek başınasın; ekranlarda sınırdaki tankların termal görüntüleri.

Kapı açılıyor. Kerem, elinde bir kâğıtla, nefes nefese:

— Efendim. Vaskar Cumhurbaşkanı Kessel'in özel kanalından bir mesaj. Sadece size.

Kâğıdı alıyorsun:

*"O drone'u ben göndermedim. Sınırdaki tanklar benim emrimle gitmedi. Ben kendi ordumu kontrol edemiyorum. Morav bir savaş istiyor, çünkü savaş onu iktidara taşıyacak. Kırk sekiz saat içinde ya bir darbe olacak ya bir savaş. Belki ikisi birden. Bana yardım edin. — I.K."*

Kerem fısıldıyor:

— Bu bir tuzak da olabilir efendim.`,
 ch:[{t:'Devam et',go:'s1'}]},

/* ---------------- 2. BÖLÜM · KANIT ---------------- */
s1:{c:1,art:'room',ti:'Güven',b:`Sabah Kriz Masası'nda Kessel'in mesajını okuyorsun. Oda sessizleşiyor.

Tuna ilk konuşan:

— Bu bir oyalama taktiği. Bizi bekletip saldırıya hazırlanıyorlar.

Aylin başını sallıyor:

— Ya da gerçekten yardım istiyor. Kessel'i tanırım. Savaş istemez.

Deniz telefonuna bakıyor:

— Bu mesajı basına sızdırırsak halk Vaskar'ın bölündüğünü görür. Ama Kessel'i yakarız.`,
 ch:[{t:'Aylin, tarafsız bir ülkede Kessel\'in adamıyla gizlice görüşsün.',set:{secretTalk:1},fx:{diplomasi:12},go:'s2'},
     {t:'Kanıt görmeden kimseye inanmayacağım.',set:{distrust:1},fx:{hazirlik:8},go:'s2'},
     {t:'Mesajı basına sızdır.',set:{leaked:1},fx:{halk:14,diplomasi:-20},go:'s2'}]},
s2:{c:1,art:'lab',ti:'Laboratuvar',b:(st,fl)=>`${fl.secretTalk?'Aylin akşam dönüyor: "Kessel ciddi. Morav\'ın komuta merkezinin yerini istiyor. Karşılığında Morav\'ı tutuklayacağını söylüyor."\n\n':fl.leaked?'Mesaj bütün dünyada manşet. Vaskar\'da Kessel "düşmanla iş birliği yapan hain" ilan ediliyor. Morav\'ın elini güçlendirdin.\n\n':''}Kerem'in ekibi gece boyu çalıştı.

${fl.debris?'— Enkazdaki yakıt kalıntıları Morav\'ın Kara Ova üssünün yakıt deposuyla birebir eşleşiyor. Drone\'un uçuş bilgisayarında bir rota buldu ekibimiz: Kara Ova\'dan kalkış, Yeşilova\'ya düz bir hat. Bu iş Morav\'ın.':fl.morav?'— Morav geçen ay yurtdışındaki bir silah şirketinden büyük bir ödeme almış. Ve videonun ilk paylaşıldığı hesapların yarısı, Morav\'ın propaganda birimine bağlı. Yeşilova saldırısından iki gün önce kurulmuşlar.':'— Elimizde kesin bir şey yok, efendim. Sadece güçlü bir şüphe.'}

Tuna sessizce dinliyor. Sonra:

— Eğer Morav'sa, Morav'ı vurmamıza kimse karşı çıkmaz.`,
 ch:[{t:'Kanıtları dünyaya açıkla.',p:(st,fl)=>fl.debris||fl.morav?.75:.35,okset:{proof:1},okfx:{halk:12,diplomasi:12},nofx:{halk:-14,diplomasi:-8},ok:'s3',no:'s3'},
     {t:'Kanıtları gizlice Kessel\'e ver.',set:{toKessel:1},fx:{diplomasi:14,halk:-4},go:'s3'},
     {t:'Morav\'ın komuta merkezine bir nokta operasyonu hazırlat.',set:{opPlan:1},fx:{hazirlik:14,diplomasi:-6},go:'s3'}]},
s3:{c:1,art:'crowd',ti:'Meclis',b:(st,fl)=>`Üçüncü gün. Meclis önünde yüz bin kişi var. Pankartlarda Yeşilova'da ölen çocukların fotoğrafları.

Deniz son anketi okuyor: ${st.halk>=55?'desteğin yüksek ama kırılgan.':st.halk>=35?'yüzde otuz sekiz. Halk kararsız.':'yüzde yirmi dokuz. Halk sana güvenmiyor.'}

Muhalefet lideri televizyonda "Cumhurbaşkanı korkuyor" diyor ve bir güvensizlik önergesi hazırladıklarını açıklıyor. Oylama dört gün sonra.

Yeşilova'dan bir mektup geliyor. Ölen çocuklardan birinin annesi yazmış. Tek bir satır:

*"Oğlumun intikamını değil, başka hiçbir annenin bunu yaşamamasını istiyorum."*`,
 ch:[{t:'Meclise kapalı oturumda kanıtları göster.',p:(st,fl)=>fl.proof||fl.debris||fl.morav?.8:.4,okfx:{halk:14},nofx:{halk:-12},ok:'t1',no:'t1'},
     {t:'Yeşilova\'ya git. Ailelerle tek tek görüş.',set:{visited:1},fx:{halk:16,hazirlik:-6},go:'t1'},
     {t:'Olağanüstü hâl ilan et, gösterileri yasakla.',set:{emergency:1},fx:{halk:-22,hazirlik:14},go:'t1'}]},

/* ---------------- 3. BÖLÜM · PAZARLIK ---------------- */
t1:{c:2,art:'video',ti:'Kessel',b:(st,fl)=>`${fl.visited?'Yeşilova\'da yaşlı bir adam elini tutup "Savaşmayın, evlatlarımızı da kaybetmeyelim" diyor. Kameralar her şeyi çekiyor.\n\n':fl.emergency?'Sokaklarda polis kordonu. Gösteriler dağıtılıyor. Yurtdışı basını "otoriter dönüş" diye yazıyor.\n\n':''}Gece yarısı, şifreli bir video hattı. Ekranda Ivar Kessel. Altmış yaşında görünüyor ama gözleri seksenlik bir adamın gözleri gibi yorgun.

— Size doğruyu söyleyeceğim. Morav'ın birlikleri başkenti kuşatmaya hazırlanıyor. Sadık kalan iki tümenim var. Morav'ın komuta merkezinin tam yerini bilirsem, onu bu gece tutuklatabilirim.

Bir an duruyor.

— Ama bir şey daha istiyorum. Morav sınıra bir provokasyon daha yapacak. Lütfen… karşılık vermeyin. Bir tek mermi atarsanız, halkım onun arkasında birleşir.`,
 ch:[{t:'Ona Morav\'ın komuta merkezinin yerini ver.',req:(st,fl)=>fl.debris||fl.morav||fl.opPlan,why:'Morav\'ın yerini bilmiyorsun; Kerem\'den henüz bir şey istemedin',set:{gaveLoc:1},fx:{diplomasi:14,hazirlik:-6},go:'t2'},
     {t:'Önce özür istiyorum. Yeşilova için, kamuoyu önünde.',fx:{halk:10,diplomasi:-8},set:{apology:1},go:'t2'},
     {t:'Hiçbir söz verme. Hattı kapat.',fx:{hazirlik:8,diplomasi:-12},set:{hungUp:1},go:'t2'}]},
t2:{c:2,art:'border',ti:'Provokasyon',b:(st,fl)=>`${fl.apology?'Kessel ertesi sabah televizyona çıkıyor ve Yeşilova için özür diliyor. "Bunu yapan Vaskar halkı değil" diyor. Morav\'ın kanalları onu hain ilan ediyor.\n\n':''}Ertesi gün saat 14.20. Sınırdaki Tepeköy karakolu topçu ateşi altında. Üç askerimiz şehit.

Kerem anında teyit ediyor: ateş Morav'ın bataryalarından geldi. Tam Kessel'in dediği gibi.

Tuna ayağa kalkıyor. Gözleri kıpkırmızı:

— Sayın Cumhurbaşkanım, üç askerimiz öldü. Bu ordu ateşe cevap vermezse bir daha kimse bizi ciddiye almaz. Bana izin verin.`,
 ch:[{t:'Sınırlı karşılık: sadece ateş eden bataryayı sustur.',set:{limited:1},fx:{halk:10,hazirlik:6,diplomasi:-6},go:'u1'},
     {t:'Karşılık verme. Kessel\'e verdiğin söze sadık kal.',set:{restraint:1},fx:{halk:-18,diplomasi:16},go:'u1'},
     {t:'Tam ölçekli hava harekâtı başlat. Morav\'ın ordusunu yok et.',set:{fullWar:1},fx:{halk:14,hazirlik:12,diplomasi:-30},go:'u1'}]},

/* ---------------- 4. BÖLÜM · DARBE ---------------- */
u1:{c:3,art:'palace',ti:'Başkent Yanıyor',b:(st,fl)=>`${fl.fullWar?'Uçaklarımız sabaha kadar Morav\'ın mevzilerini vuruyor. Morav televizyona çıkıp bağırıyor: "Vaskar halkı! Düşman bizi vuruyor!" Halk onun arkasında toplanıyor. Kessel\'in sadık tümenleri bile ona katılıyor.\n\n':''}Gece 02.00. Vaskar'ın başkentinden canlı görüntüler: tanklar sokaklarda, cumhurbaşkanlığı sarayının çevresinde çatışma.

Morav darbeyi başlattı.

${fl.gaveLoc?'Ama bir şey ters gidiyor onun için: komuta merkezi, Kessel\'in sadık birlikleri tarafından kuşatılmış. Morav sahada, ama beyni yok.':'Kessel sarayda mahsur. Sadık birlikleri dağınık.'}

Kessel'in özel hattı yanıp sönüyor. Sesi zor geliyor, arkada silah sesleri:

— Morav'ın hava kuvvetleri başkenti bombalamaya hazırlanıyor. Hava sahanızı onların uçaklarına kapatırsanız, sınır tarafından dolanamazlar. Bu gece kazanırım. Size borçlu olurum.`,
 ch:[{t:'Hava sahamızı Morav\'ın uçaklarına kapat. Gerekirse önle.',set:{helpKessel:1},fx:{diplomasi:14,hazirlik:-8},go:'u2'},
     {t:'Bekle. Kim kazanırsa onunla konuşursun.',set:{wait:1},fx:{diplomasi:-10},go:'u2'},
     {t:'Fırsat bu: Morav\'ın sınırdaki tanklarını vur.',set:{fullWar:1},fx:{hazirlik:10,diplomasi:-20,halk:8},go:'u2'}]},
u2:{c:3,art:(st,fl)=>fl.fullWar?'war':'palace',ti:'Şafaktan Önce',b:(st,fl)=>`${fl.helpKessel?'Saat 03.30. Morav\'ın altı savaş uçağı sınırımıza yaklaşıyor. Önlerinde bizim uçaklarımız. Telsizden tek bir uyarı. Morav\'ın pilotları geri dönüyor.':fl.wait?'Saat 05.00\'e kadar kimin kazanacağı belli değil. Başkentte sabaha kadar savaş sürüyor.':'Sınırdaki çatışma büyüyor. Vaskar\'ın iki ordusu, Kessel\'in ve Morav\'ın, aynı düşmana karşı birleşiyor: sana.'}

${fl.fullWar?'Tuna ekranda bir harita gösteriyor. "Üç gün içinde Kara Ova\'ya kadar ilerleyebiliriz" diyor. Aylin yüzünü ellerinin arasına alıyor.':fl.helpKessel&&fl.gaveLoc?'Saat 06.10. Kessel\'in sesi hatta, bu kez sakin: "Morav tutuklandı. Bitti."':fl.helpKessel?'Kessel sarayı tutuyor. Ama Morav hâlâ serbest; birlikleri kuzeye çekiliyor.':'Sabah Vaskar ikiye bölünmüş durumda. Güneyi Kessel, kuzeyi Morav tutuyor.'}

Saat 09.00'da dünyaya bir açıklama yapacaksın. Bütün kameralar sende.`,
 ch:[{t:'Devam et',go:'v1'}]},

/* ---------------- 5. BÖLÜM · SABAH ---------------- */
v1:{c:4,art:'press',ti:'Kürsü',b:(st,fl)=>`Saat 09.00. Basın salonu dolu. Kırk ülkeden muhabir. Arkada bayrak.

${fl.fullWar?'Ekranın köşesinde canlı görüntüler: sınırda yanan köyler. İki tarafın da.':'Ekranın köşesinde Yeşilova\'nın pazar yeri. Temizlenmiş, ama hâlâ kararmış.'}

Deniz'in hazırladığı konuşma metni elinde. Ama metin üç farklı sonla bitiyor; hangisini okuyacağına sen karar vereceksin.

${st.halk<35?'Güvensizlik oylaması iki gün sonra. Meclisteki çoğunluğun eriyor.':''}`,
 ch:[{t:'Bütün kanıtları göster: Yeşilova\'yı Morav vurdu, video sahteydi. Barış öner.',req:(st,fl)=>!fl.fullWar,why:'Savaşın ortasında barış önerisi kimseyi ikna etmez',p:(st,fl)=>Math.min(.95,.2+(fl.helpKessel?.3:0)+(fl.proof||fl.debris||fl.morav?.2:0)+st.diplomasi/300+st.halk/400),ok:'end_baris',no:'end_soguk'},
     {t:'Zaferi ilan et: "Düşmanımız bedelini ödedi."',req:(st,fl)=>fl.fullWar,p:st=>Math.min(.8,.2+st.hazirlik/160),ok:'end_zafer',no:'end_savas'},
     {t:'"Vaskar\'la bütün ilişkileri kesiyoruz." Sınırı kapat.',go:'end_soguk'},
     {t:'Savaşı genişlet: "Kara Ova\'ya kadar gideceğiz."',req:(st,fl)=>fl.fullWar,go:'end_savas'}]},

/* ---------------- SONLAR ---------------- */
end_baris:{c:4,art:'dawn',end:{k:'baris',ti:'Barışın Mimarı',tone:'good',medal:'Kriz Yönetimi Devlet Nişanı'},b:(st,fl)=>`Ekranlarda drone'un uçuş rotası, yakıt analizi, sahte videonun kaynağı beliriyor. Salonda bir uğultu yükseliyor.

${fl.gaveLoc?'Aynı saatte Vaskar\'da Morav\'ın mahkemesi başlıyor.':'Bir hafta sonra Morav, kuzeyde kendi subayları tarafından teslim ediliyor.'}

Bir ay sonra Kessel ile Yeşilova'da buluşuyorsunuz. Pazar yerine bir anıt dikiliyor. Kessel ölen dokuz kişinin adını tek tek okuyor ve her birinin ailesiyle tokalaşıyor.

${fl.restraint?'Tepeköy\'de şehit olan üç askerin ailelerine bizzat gidiyorsun. Bir baba sana "Oğlumun ölümü bir savaşa dönüşmedi. Bu yeter" diyor.':''}

Güvensizlik önergesi geri çekiliyor. Anketlerde ilk kez yüzde altmışın üzerindesin.

Yeşilova'daki anne bir mektup daha yazıyor. Bu sefer iki satır:

*"Başka hiçbir anne bunu yaşamadı. Teşekkür ederim."*`},
end_soguk:{c:4,art:'empty',end:{k:'soguk',ti:'Soğuk Barış',tone:'mid'},b:(st,fl)=>`Savaş çıkmıyor. Ama barış da gelmiyor.

${fl.wait?'Vaskar ikiye bölünmüş durumda; kuzeyde Morav, güneyde Kessel. İki taraf da seni suçluyor.':'Sınır kapanıyor. Büyükelçiler geri çağrılıyor.'} Sınırın iki yanında askerler yıllarca birbirine bakacak.

Yeşilova'nın pazar yeri yeniden açılıyor ama kimse eskisi gibi kalabalık değil. Kasabanın gençleri büyük şehirlere taşınıyor.

Güvensizlik önergesinden kıl payı kurtuluyorsun. Muhalefet her gün "yarım kalmış adalet" diyor.

Bir gece Kriz Masası'nın boş odasında oturuyorsun. Ekranlar kapalı. Kessel'in özel hattı hiç çalmıyor.

*Bir savaşı önledin. Ama bir sonrakini önleyecek köprüyü kuramadın.*`},
end_savas:{c:4,art:'war',end:{k:'savas',ti:'Savaş',tone:'bad'},b:`Konuşman bitmeden sınırın üç noktasında çatışma başlıyor.

Vaskar'ın iki ordusu artık tek bir bayrak altında: Morav'ın bayrağı. Kessel bir hafta sonra "kayıp" ilan ediliyor.

Savaş dokuz ay sürüyor. Kara Ova'ya ulaşıyorsunuz ama orada tutunamıyorsunuz. Sınır, sonunda, savaştan önceki yerine geri çiziliyor.

Yeşilova'da dokuz kişi öldü. Bu savaşta on bir bin.

Yıllar sonra bir tarih kitabı, Yeşilova saldırısının bir darbeci generalin tezgâhı olduğunu yazıyor. Morav'ın tam istediği şeyi yaptığını. Kitabın son cümlesi:

*"Kanıt oradaydı. Ama kimse beklemek istemedi."*`},
end_zafer:{c:4,art:'war',end:{k:'zafer',ti:'Kanlı Zafer',tone:'mid'},b:`Üç hafta içinde Morav'ın ordusu çöküyor. Morav bir köy evinde yakalanıyor. Kessel, harap olmuş bir başkentte yeniden iktidara geliyor, ama artık zayıf bir adam.

Ülkede bir zafer havası var. Anketler tavan yapıyor. Meydanlarda bayraklar.

Ama sayılar soğuk: dört bin üç yüz asker, iki taraftan. Sınır köylerinde binlerce sivil. Yeşilova'nın on katı.

Bir gün Yeşilova'daki annenin ikinci mektubu masana geliyor:

*"Oğlumun intikamını aldınız. Şimdi kaç anne benim gibi?"*

Mektubu çekmecene koyuyorsun. Her sabah açıp okuyorsun.

*Kazandın. Ama kazanmanın ne olduğunu artık bilmiyorsun.*`},
end_dusus:{c:2,art:'crowd',end:{k:'dusus',ti:'Düşüş',tone:'bad'},b:`Meclis güvensizlik önergesini oylarken televizyonu kapatıyorsun. Sonucu zaten biliyorsun.

Halk sana güvenmeyi bıraktı. Sokaklar karıştı, kabine dağıldı, yardımcıların birer birer istifa etti.

Yerine geçen geçici hükümetin ilk kararı sınıra yürüyüş oluyor. Tuna Kara'nın planı. Morav tam olarak bunu bekliyordu.

Sarayı terk ederken Aylin seni kapıya kadar geçiriyor.

— Doğru şeyleri yapmaya çalıştınız, diyor. Ama doğru olanı halka anlatamadınız.

*Bir krizde haklı olmak yetmez. İnsanların seni dinlemesi gerekir.*`}
};
registerTale({id:'kriz',ti:'Kriz Masası',genre:'Siyaset · Gerilim',color:'#4a9ad8',cover:'cover',
 sub:'Dokuz sivil öldü. Herkes intikam istiyor. Ya yanlış düşmansa?',
 pitch:'Gece yarısı bir sınır kasabası vuruldu. Drone Vaskar yapımı, video internette, halk sokakta, ordu emrini bekliyor. Ama enkazdaki izler başka bir şey söylüyor ve Vaskar Cumhurbaşkanı sana gizli bir mesaj gönderiyor: "Ben göndermedim." Yetmiş iki saat. Bir savaşı ya başlatacaksın ya önleyeceksin.',
 chapters:[{ti:'03.12',sub:'Yeşilova vuruldu'},{ti:'Kanıt',sub:'Enkazdaki izler'},{ti:'Pazarlık',sub:'Kessel\'in teklifi'},{ti:'Darbe',sub:'Başkent yanıyor'},{ti:'Sabah',sub:'Kürsüdeki karar'}],
 stats:{halk:55,diplomasi:50,hazirlik:45},statDefs:[['halk','Halk','var(--acc)'],['diplomasi','Diplomasi','var(--blue)'],['hazirlik','Hazırlık','var(--green)']],
 fail:(st,fl,c)=>st.halk<=0&&c>=1?'end_dusus':null,start:'r1',arts:ARTS,scenes:S});
})();
