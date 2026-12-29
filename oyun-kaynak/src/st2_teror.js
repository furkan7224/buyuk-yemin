/* =====================================================================
   HİKÂYE · SON HÜCRE (v71 · 1.1.27) · Terörle mücadele
   Sen: Yarbay, Karaşehir Ortak Harekât Merkezi komutanı
   Komiser Selin Aydın (emniyet istihbarat) · Yüzbaşı Burak Yalçın (özel harekât timi)
   Muhbir "Kuzen" · Emre Yıldız (19, kandırılmış genç) · annesi Nermin Hanım
   Hücre lideri: "Doktor" · Kurgusal şehir ve örgüt.
   ===================================================================== */
(function(){
const S={
/* ---------------- 1. BÖLÜM · İHBAR ---------------- */
t1:{c:0,art:'room',ti:'İhbar',b:`Saat 05.30. Telefon çalıyor. Komiser Selin Aydın, emniyet istihbaratından:

— Yarbayım, sanayi sitesindeki bir inşaat deposundan dün gece patlayıcı malzeme çalınmış. Kamera kayıtları silinmiş. Bir de şu var: iki saat önce yakaladığımız bir mesaj. Tek cümle: *"Bayram sabahı, meydanda."*

Bayrama üç gün var. Cumhuriyet Meydanı'nda tören yapılacak: protokol, bando, okullar, binlerce aile.

Sen Karaşehir Ortak Harekât Merkezi'nin komutanısın. Jandarma özel harekât, emniyet istihbaratı ve savcılık senin masanda buluşuyor.

Yarım saat sonra merkezdesin. Duvardaki ekranda Karaşehir haritası, masada soğumuş çaylar.

— Ne yapıyoruz? diye soruyor Selin.`,
 ch:[{t:"Tehdit seviyesini açıkça yükselt. Halkı uyar.",set:{public:1},fx:{halk:6,iz:-6},go:'t2'},
     {t:"Sessiz soruşturma. Bu bilgi bu odadan çıkmayacak.",set:{quiet:1},fx:{iz:8,halk:-2},go:'t2'},
     {t:"Eski muhbirimiz Kuzen'e ulaş.",set:{kuzen:1},fx:{iz:10,tim:-4},go:'t2'}]},
t2:{c:0,art:'desk',ti:'Yüz',b:(st,fl)=>`${fl.public?'Valilik açıklaması öğle haberlerinde. Karaşehir tedirgin; okullar velilere mesaj atıyor. Ama Selin\'in yüzü asık: "Şimdi onlar da biliyor ki biz biliyoruz."\n\n':fl.kuzen?'Kuzen telefonu üçüncü çalışta açıyor. "Akşam, eski yerde," deyip kapatıyor.\n\n':''}Öğleden sonra teknik ekip silinen kayıtların bir parçasını kurtarıyor. Depodan çıkan iki kişiden birinin yüzü net: genç, zayıf, kapüşonlu.

Yüz tanıma iki dakika sürüyor. *Emre Yıldız.* On dokuz yaşında. Yeşiltepe mahallesinden. Üniversiteyi birinci sınıfta bırakmış.

Selin bir dosya daha açıyor:

— İki ay önce annesi Nermin Hanım kayıp başvurusu yapmış. "Oğlum yeni arkadaşlar edindi, sonra kayboldu" demiş. Kimse peşine düşmemiş.`,
 ch:[{t:"Annesiyle konuş.",set:{mother:1},fx:{halk:8,iz:6},go:'t3'},
     {t:"Aile evine şafak baskını yap.",set:{homeRaid:1},fx:{iz:6,halk:-12,tim:4},go:'t3'},
     {t:"Emre'nin eski telefon kayıtlarını çıkar.",set:{phone:1},fx:{iz:10},go:'t3'}]},
t3:{c:0,art:'night',ti:'Kuzen',b:(st,fl)=>`${fl.mother?'Nermin Hanım\'ın evi küçük ve tertemiz. Duvarda Emre\'nin lise mezuniyet fotoğrafı. Kadın sana uzun uzun bakıyor: "Oğlum kötü biri değil. Onu kandırdılar. Ne olur onu öldürmeyin." Ayrılırken sana Emre\'nin eski telefon numarasını veriyor.\n\n':fl.homeRaid?'Şafakta kapı kırılıyor. Ev boş; sadece Nermin Hanım ve küçük kızı var. Kadın çığlık atıyor, komşular pencerelerde. Bir saat sonra baskının videosu internette: "Yaşlı kadının evini bastılar."\n\n':'Emre\'nin eski kayıtları ilginç: son iki ayda hep aynı numarayla konuşmuş. Numara artık kapalı, ama son sinyal eski Dokuma Fabrikası\'nın çevresinden.\n\n'}Gece yarısı. Eski otogarın arkasında, kapalı bir çay ocağı. ${fl.kuzen?'Kuzen seni bekliyor.':'Kuzen kendisi aradı. Seni bekliyor.'}

Bir zamanlar örgüt üyesiydi; yıllar önce ayrıldı, o günden beri arada sırada bilgi veriyor. Elleri titriyor, sigarası sönmüş.

— Doktor diyorlar ona, diyor. Gerçek doktor değil, ama herkesi iyileştirdiğini söyler. Dört kişilik bir hücre. Biri çocuk, yeni katılmış, şoför olacakmış. Eski Dokuma'daki bloklardan birindeler.

Sigarasını yakmaya çalışıyor, beceremiyor.

— Bunu söylediğimi öğrenirlerse beni öldürürler Yarbayım. Bana ne vereceksiniz?`,
 ch:[{t:"Ona tam koruma sözü ver.",set:{protect:1},fx:{iz:8},go:'u1'},
     {t:"Para ver, ama koruma yok.",set:{paid:1},fx:{iz:4},go:'u1'},
     {t:"Konuşmazsa tutuklanacağını söyle.",set:{threat:1},fx:{iz:2,halk:-4},go:'u1'}]},

/* ---------------- 2. BÖLÜM · HÜCRE ---------------- */
u1:{c:1,art:'city',ti:'Eski Dokuma',b:(st,fl)=>`${fl.threat?'Kuzen korkuyla konuşuyor ama eksik. Bloğun adını vermiyor; sadece "fabrikanın arkası" diyor. Ekip iki gün boyunca kapı kapı geziyor.\n\n':''}Eski Dokuma Fabrikası'nın arkasındaki işçi blokları. Yarısı boş, yarısında yaşlı kiracılar. Sivil ekipler karşı binanın çatısına yerleşiyor.

İkinci gün öğlen Selin telsize sarılıyor:

— Hedef görüldü. C Blok, üçüncü kat. Emre markete indi. Ekmek, su, sigara aldı. Yalnız.

Akşamüstü bloğun önüne gri bir sedan yanaşıyor. İnen adam kırklı yaşlarda, gözlüklü, elinde bir doktor çantası. Merdivenlerden hızla çıkıyor, yirmi dakika sonra ayrılıyor.

— Doktor, diyor Selin. Bayrama iki gün var.

Yüzbaşı Burak Yalçın, özel harekât timinin komutanı, telsizde:

— Timim hazır Yarbayım. Söyleyin, bu gece gireriz.`,
 ch:[{t:"Savcıdan dinleme kararı iste.",set:{tap:1},fx:{iz:12,tim:-2},go:'u2'},
     {t:"Doktor'un arabasını takip ettir.",p:(st,fl)=>fl.protect?.7:.55,okset:{follow:1},okfx:{iz:12},noset:{burned:1},nofx:{iz:-8,tim:-6},ok:'u2',no:'u2'},
     {t:"Emre markete indiğinde onu sessizce al.",p:(st,fl)=>fl.mother?.8:.6,okset:{grabbed:1},okfx:{iz:10},noset:{grabFail:1},nofx:{iz:-6,halk:-4},ok:'u2',no:'u2'}]},
u2:{c:1,art:(st,fl)=>fl.grabbed?'desk':'van',ti:'Plan',b:(st,fl)=>`${fl.tap?'Dinleme kararı gece yarısı çıkıyor. Sabaha karşı kayıtta Doktor\'un sesi: "Minibüs hazır. Bayram sabahı saat dokuzda, bando meydana girerken. Çocuk sürecek."':fl.follow?'Gri sedan şehrin öbür ucundaki sanayi sitesine gidiyor. Bir garaja giriyor. Kapı kapanmadan önce ekip içeriyi görüyor: beyaz bir minibüs ve yanında sandıklar.':fl.burned?'Doktor üçüncü kavşakta takibi fark ediyor. Araba bir alışveriş merkezinin otoparkında terk edilmiş halde bulunuyor. Hücre sessizliğe gömülüyor. Selin dişlerini sıkıyor: "Bir şey hazırlıyorlar ve artık biz de körüz."':fl.grabbed?'Emre sorgu odasında. Ellerini dizlerinin arasına sıkıştırmış, titriyor. Uzun süre konuşmuyor. Sonra fısıldıyor: "Minibüs sanayideki garajda. Doktor beni şoför yapacaktı. Bayram sabahı. Ben, ben ne taşıdığımı bilmiyordum."':'Emre marketin kapısında ekibi fark ediyor, ekmeği yere atıp ara sokağa koşuyor. On dakika sonra C Blok\'un ışıkları sönüyor. Hücre her şeyi biliyor artık.'}

Gece valilikte bir toplantı. Vali, emniyet müdürü, garnizon komutanı. Hepsi sana bakıyor.

— Yarbay, diyor vali. Tören yapılacak mı?`,
 ch:[{t:"Töreni iptal ettir.",set:{cancel:1},fx:{halk:-14,tim:4},go:'v1'},
     {t:"Tören sürsün. Meydanı gizlice güvenliğe al.",set:{secret:1},fx:{halk:6},go:'v1'},
     {t:"Töreni sessizce başka meydana taşıt.",set:{moved:1},fx:{halk:-4,iz:4},go:'v1'}]},

/* ---------------- 3. BÖLÜM · SIZINTI ---------------- */
v1:{c:2,art:'night',ti:'Sızıntı',b:(st,fl)=>`${fl.cancel?'İptal kararı sabah açıklanıyor. Sosyal medya kaynıyor: "Teröre boyun eğdik!" Muhalefet de, iktidar da seni suçluyor.\n\n':''}Sabah 06.00. Kuzen'in numarasından bir mesaj geliyor. Ama yazan Kuzen değil: bir fotoğraf. ${fl.protect?'Kuzen\'in güvenli evinin kapısı. Kapı açık, ev boş, Kuzen yok. Yarım saat sonra Kuzen\'in kendisi arıyor, nefes nefese: "Beni almaya geldiler. Arka pencereden kaçtım. Aranızda biri var Yarbayım. Kimseye söylemediğim adresi biliyorlardı."':'Kuzen, bir hastane yatağında, yüzü mosmor. Altında tek bir cümle: "Muhbirlerin akıbeti budur."'}

Selin kapıyı kapatıyor. Sesini alçaltıyor:

— Kuzen'in yerini bilen beş kişi vardı. Biri bilgi sızdırıyor. Komiser Muavini Okan'dan şüpheleniyorum; son iki haftada üç kez gece mesaisine kaldı ve kayıtlara girmedi. Ama elimde kanıt yok.

Burak omuz silkiyor:

— Benim timimden kimse değil. Bundan eminim.`,
 ch:[{t:"Ekibi küçült. Planı sadece Selin ve Burak bilsin.",set:{small:1},fx:{tim:6,iz:-2},go:'v2'},
     {t:"Okan'a sahte bir bilgi ver, sızıntıyı yakala.",p:(st,fl)=>st.iz>=50?.65:.5,okset:{moleFound:1},okfx:{iz:12,tim:6},noset:{moleWarned:1},nofx:{iz:-10},ok:'v2',no:'v2'},
     {t:"Herkesi iç soruşturmaya al.",set:{probe:1},fx:{tim:-12,iz:4},go:'v2'}]},
v2:{c:2,art:(st,fl)=>fl.grabbed?'desk':'night',ti:'Gece telefonu',b:(st,fl)=>`${fl.moleFound?'Sahte bilgi iki saat içinde örgütün kanalına düşüyor. Okan, gece otoparkta gözaltına alınıyor; telefonunda Doktor\'la yazışmalar var. Sızıntı kapandı.\n\n':fl.moleWarned?'Okan tuzağı sezmiş olmalı; sahte bilgi hiçbir yere ulaşmıyor. Ertesi gün rapor alıp ortadan kayboluyor.\n\n':fl.probe?'İç soruşturma merkezi felç ediyor. Kimse kimseye güvenmiyor; iki komiser tayin istiyor.\n\n':''}${fl.grabbed?'Gece saat ikide Emre gözaltı odasından seni çağırtıyor. Gözleri kıpkırmızı.\n\n— Doktor beni arayacak, diyor. Telefonumu açmazsam şüphelenir. Açarsam... onu bir yere çağırabilirim. Garaja. Gelir. Bana güvenir.\n\nSelin kulağına eğiliyor: "Ya bizi tuzağa çekiyorsa?"':fl.mother?'Gece saat ikide telefonun çalıyor. Nermin Hanım ağlıyor:\n\n— Emre aradı. Gizli numaradan. "Anne beni affet" dedi. Sonra sustu. Sesi çok korkmuş geliyordu. Bir daha arayacağını söyledi. Ne yapayım? Ona ne diyeyim?':fl.phone?'Gece saat ikide teknik ekip arıyor: Emre\'nin eski numarasına bağlı yeni bir hat bir dakikalığına açıldı. Annesinin evini aramış. Sinyal Eski Dokuma\'dan.':'Gece saat ikide hiçbir şey olmuyor. Merkezde sadece ekranların uğultusu var. Bayrama bir gün kaldı.'}`,
 ch:[{t:"Emre'yi yem olarak kullan: Doktor'u garaja çağırsın.",req:(st,fl)=>!!fl.grabbed,p:(st,fl)=>fl.moleFound||fl.small?.75:.55,okset:{docTrap:1},okfx:{iz:10},noset:{docWarned:1},nofx:{iz:-8,tim:-4},ok:'w1',no:'w1'},
     {t:"Annesi onu teslim olmaya ikna etsin.",req:(st,fl)=>!fl.grabbed&&!!fl.mother,p:(st,fl)=>fl.homeRaid?.4:.65,okset:{emreTurn:1},okfx:{halk:8},noset:{emreLost:1},nofx:{halk:-4},ok:'w1',no:'w1'},
     {t:"Aramanın yerini tespit et, gece baskınına hazırlan.",req:(st,fl)=>!fl.grabbed,set:{locate:1},fx:{iz:8},go:'w1'},
     {t:"Emre'yi koruma altında tut, baskına hazırlan.",req:(st,fl)=>!!fl.grabbed,set:{locate:1},fx:{tim:4},go:'w1'}]},

/* ---------------- 4. BÖLÜM · GECE OPERASYONU ---------------- */
w1:{c:3,art:'van',ti:'Saat 04.00',b:(st,fl)=>`${fl.docTrap?'Emre telefonu açıyor. Sesi titremiyor bile: "Abi, minibüste bir sorun var, garaja gelebilir misin?" Kısa bir sessizlik. Sonra: "Geliyorum." Sanayi sitesinde bir garaj, saat 04.00.':fl.docWarned?'Emre telefonu açıyor ama Doktor ilk cümlede susuyor. Sonra hat kapanıyor. Biliyor. Ekip yine de C Blok\'a yöneliyor; ya oradalar, ya da çoktan gittiler.':fl.emreTurn?'Sabaha karşı Nermin Hanım arıyor: "Emre teslim olacak. Ama sadece size. Bloğun arka kapısından çıkacak, saat dörtte." Selin derin bir nefes alıyor.':'Teknik ekip sinyali doğruluyor: C Blok, üçüncü kat. İçeride dört kişi. Isı kamerası bir de yan dairede yaşlı bir çifti gösteriyor.'}

Saat 03.40. Burak'ın timi zırhlı araçlarda, motorlar kapalı. Sokak lambaları söndürülmüş. Yağmur başlıyor.

Burak telsizde:

— Yarbayım, timim yerinde. Emrinizi bekliyoruz.

${fl.burned||fl.grabFail?'Selin ekliyor: "Bu kadar dikkatli olduklarına göre kapıya bir şey kurmuş olabilirler."\n\n':''}Bayram sabahına beş saat var.`,
 ch:[{t:"Burak'ın timiyle şimdi gir.",okset:{raidOk:1},noset:{raidBad:1},go:'w2'},
     {t:"Doktor'un gelmesini bekle.",p:(st,fl)=>Math.min(.85,.5+(fl.moleFound?.2:0)+(fl.small?.1:0)+(fl.docTrap?.1:0)),okset:{raidOk:1,docHere:1},okfx:{iz:8},noset:{docMissed:1},nofx:{iz:-8},ok:'w2',no:'w2'},
     {t:"Önce yandaki daireleri tahliye et, sonra gir.",p:(st,fl)=>fl.emreTurn?.75:.55,okset:{raidOk:1,evac:1},okfx:{halk:10},noset:{docMissed:1,evac:1},nofx:{halk:4,iz:-6},ok:'w2',no:'w2'}]},
w2:{c:3,art:(st,fl)=>terorDoc71(fl)?'desk':'city',ti:'Sabah',b:(st,fl)=>{const doc=terorDoc71(fl),em=terorEmre71(fl),out=terorOut71(fl);
 return `${fl.raidBad?'Kapıya kurulu tuzak patlıyor. İki özel harekât polisi yaralı. Çatışma yirmi dakika sürüyor.':fl.docMissed?'Saatler geçiyor. Doktor gelmiyor. Sabah altıda içeri girdiğinizde daire boş: arka merdivenden çıkmışlar. Sadece bir harita ve bir bayram programı kalmış.':'Tim kapıyı on saniyede açıyor. Kimse silahına uzanamıyor.'}

${doc?'*Doktor yakalandı.* Kelepçelenirken gözlüklerini düzeltiyor ve kameraya bakıyor: "Bir hücre yakaladınız. Fikirleri yakalayamazsınız."':'*Doktor kaçtı.* Kameralar onu en son bir şehirlerarası otobüsün kapısında gösteriyor.'}

${em==='safe'?'Emre güvende. Annesiyle aynı odada, battaniyeye sarılı. Konuşmuyorlar, sadece el ele tutuşuyorlar.':em==='dead'?'Emre çatışmada hayatını kaybetti. On dokuz yaşındaydı. Yanında bulunan tek şey cebindeki bir fotoğraftı: annesi ve küçük kız kardeşi.':em==='arrested'?'Emre gözaltında. Ağlıyor, sürekli aynı şeyi söylüyor: "Ben sadece şoför olacaktım."':'Emre de yok. Doktor onu da yanında götürmüş.'}

${out?'Ama garajdaki minibüs de yok. Selin\'in sesi çatallaşıyor: "Minibüs yolda Yarbayım. Bayram sabahı geldi."':'Sanayideki garaj basıldı. Beyaz minibüs ve sandıklar ele geçirildi. Meydana giden yol kapandı.'}`},
 ch:[{t:"Devam et",go:'x1'}]},

/* ---------------- 5. BÖLÜM · BAYRAM SABAHI ---------------- */
x1:{c:4,art:'podium',ti:'Bayram sabahı',b:(st,fl)=>{const out=terorOut71(fl);
 return `Saat 08.30. ${fl.cancel?'Meydan bomboş; tören iptal edildi. Ama şehrin ana caddesinde kendiliğinden toplanan binlerce insan bayraklarla yürüyor.':fl.moved?'Tören, son anda Kale Meydanı\'na taşındı. Halk şaşkın ama orada.':'Cumhuriyet Meydanı dolu. Bando hazırlanıyor, okul çocukları ellerinde bayraklarla sıra olmuş.'}

${out?'Merkezin büyük ekranında trafik kameraları. Selin bağırıyor:\n\n— Buldum! Beyaz minibüs, çevre yolundan meydana doğru geliyor. Dört dakika!\n\nBurak\'ın timi kontrol noktasında. Keskin nişancılar çatılarda.':'Ekranlar sakin. Kontrol noktalarından gelen raporlar tek kelime: "Temiz."\n\nBando ilk marşı çalmaya başlıyor. Selin sandalyesinde ilk kez geriye yaslanıyor.'}`},
 ch:[{t:"Minibüsü kontrol noktasında durdur.",req:(st,fl)=>terorOut71(fl),okset:{stopped:1},noset:{hit:1},go:(st,fl)=>terorEnd71(st,fl)},
     {t:"Meydanı hemen tahliye ettir.",req:(st,fl)=>terorOut71(fl),p:(st,fl)=>fl.cancel?.9:fl.moved?.75:.55,okset:{stopped:1},okfx:{halk:-4},noset:{hit:1},nofx:{halk:-10},ok:(st,fl)=>terorEnd71(st,fl),no:(st,fl)=>terorEnd71(st,fl)},
     {t:"Minibüsü boş caddeye yönlendir, keskin nişancılar beklesin.",req:(st,fl)=>terorOut71(fl)&&(!!fl.moved||!!fl.cancel),p:.8,okset:{stopped:1},okfx:{tim:6},noset:{hit:1},ok:(st,fl)=>terorEnd71(st,fl),no:(st,fl)=>terorEnd71(st,fl)},
     {t:"Törene git.",req:(st,fl)=>!terorOut71(fl),go:(st,fl)=>terorEnd71(st,fl)}]},

/* ---------------- SONLAR ---------------- */
end_onlendi:{c:4,art:'flag',end:{k:'onlendi',ti:'Bayram Sabahı',tone:'good',medal:'Terörle Mücadele Üstün Hizmet Madalyası'},b:(st,fl)=>`Bando marşı bitirdiğinde meydanda bir alkış kopuyor. Kimse neden bu kadar uzun alkışladığını bilmiyor. Sen biliyorsun.

Doktor üç hafta sonra mahkemede. Hücrenin bağlantıları tek tek çözülüyor; iki şehirde daha operasyon yapılıyor.${fl.moleFound?' Okan\'ın davası da aynı gün başlıyor.':''}

Emre, örgütten ayrılanlara yönelik yasadan yararlanıyor. Mahkeme ona eğitimini tamamlama şartı koyuyor. Bir yıl sonra sana bir mektup geliyor:

*"Yarbayım, üniversiteye geri döndüm. Annem her akşam sizin için dua ediyor. Ben de ediyorum. Beni öldürebilirdiniz. Öldürmediniz."*

Mektubu çerçeveletip merkezdeki odanın duvarına asıyorsun. Selin her geçişte ona bakıp gülümsüyor.

*Bir saldırıyı önledin. Ve bir hayatı geri kazandın.*`},
end_emre:{c:4,art:'night',end:{k:'emre',ti:'Kayıp Bir Genç',tone:'mid'},b:`Tören sorunsuz geçiyor. Akşam haberlerinde "büyük bir saldırı önlendi" diye yazıyor. Vali seni tebrik ediyor, bakanlıktan bir plaket geliyor.

Doktor mahkemede. Hücre çökertildi.

Ama Yeşiltepe'de bir evde perdeler kapalı. Emre'nin cenazesine az kişi geliyor. Mahalle sessiz, kimse ne diyeceğini bilmiyor.

Bir hafta sonra Nermin Hanım merkeze geliyor. Bağırmıyor, ağlamıyor. Sadece masana bir fotoğraf bırakıyor: lise mezuniyetinde gülümseyen bir çocuk.

— Onu ilk kandıranlar onlardı, diyor. Ama son kurşun sizdendi. Bunu bilin.

Fotoğrafı çekmecene koyuyorsun. Atamıyorsun.

*Saldırıyı önledin. Ama birini kurtarmak için geç kaldın.*`},
end_kacti:{c:4,art:'city',end:{k:'kacti',ti:'Doktor Kaçtı',tone:'mid'},b:(st,fl)=>`Tören sorunsuz geçiyor. Meydan bayraklar içinde. Kimse ne kadar yaklaştığını bilmiyor.

Ama Doktor kayıp. Bir ay sonra sınır kapısındaki bir kamera onu sahte pasaportla yakalıyor. Fotoğraf merkeze ulaştığında çoktan öbür taraftadır.

${terorEmre71(fl)==='safe'?'Emre ifade veriyor. Doktor\'un bütün ağını anlatıyor; iki ilde daha hücreler çökertiliyor.':terorEmre71(fl)==='lost'?'Emre de onunla gitmiş. Nermin Hanım her gece kapının önünde bekliyor.':'Hücrenin geri kalanı yakalandı.'}

Doktor'un fotoğrafı merkezin duvarında, kırmızı bir çerçevenin içinde asılı. Her sabah ona bakıyorsun.

Selin bir gün yanına geliyor:

— Bir gün geri gelecek, diyor. O gün biz de burada olacağız.

*Bu sabahı kurtardın. Ama savaş bitmedi.*`},
end_saldiri:{c:4,art:'attack',end:{k:'saldiri',ti:'Kara Sabah',tone:'bad'},b:`Saat 08.56. Minibüs kontrol noktasını yarıp geçiyor. Keskin nişancılar ateş ediyor, araç meydana yüz metre kala bir duvara çarpıyor.

Patlama ana caddeyi sarsıyor. Meydan kurtuldu. Ama caddedeki bir otobüs durağı kurtulamadı.

Akşama kadar televizyonlar aynı görüntüyü gösteriyor. Hastanelerin önünde kan bağışı için kuyruklar.

Bir hafta sonra soruşturma başlıyor. Basın her kararını tartışıyor. Haklı oldukların da, yanlış yaptıkların da.

Selin istifa dilekçesini masana koyuyor. Sen yırtıyorsun.

— Daha işimiz bitmedi, diyorsun. Sesin kendine bile inandırıcı gelmiyor.

*Her şeyi doğru yapmaya çalıştın. Ama düşmanın bir kez şanslı olması yetti.*`},
end_ifsa:{c:2,art:'press',end:{k:'ifsa',ti:'İfşa',tone:'bad'},b:`Sabah gazetelerinin manşeti senin adın.

Kuzen'in kimliği, baskın görüntüleri, iç yazışmalar. Hepsi bir gecede internete düşüyor. Halk öfkeli, siyasetçiler daha da öfkeli. Herkes bir suçlu arıyor.

Öğlen valilik seni görevden alıyor. Operasyon başka bir ekibe devrediliyor; dosyayı sıfırdan okumaları üç gün sürecek.

Bayram sabahı evinde, televizyonun karşısında oturuyorsun. Tören canlı yayında. Her geçen dakika ellerin daha çok terliyor.

Hiçbir şey olmuyor. Belki de Doktor sadece bekliyor.

*Bir terör soruşturmasında güven, delil kadar değerlidir. Seninki tükendi.*`}
};
/* hücrenin durumu */
window.terorDoc71=fl=>!!((fl.docTrap&&fl.raidOk)||((fl.raidOk||fl.raidBad)&&(fl.docHere||fl.tap||fl.follow)));
window.terorEmre71=fl=>fl.grabbed||fl.emreTurn?'safe':(fl.raidBad&&!fl.docTrap)?'dead':(!terorDoc71(fl)&&!fl.raidOk)?'lost':'arrested';
window.terorOut71=fl=>!(terorDoc71(fl)&&(fl.tap||fl.follow||fl.grabbed));
window.terorEnd71=function(st,fl){if(fl.hit)return 'end_saldiri';if(!terorDoc71(fl))return 'end_kacti';if(terorEmre71(fl)==='dead')return 'end_emre';return 'end_onlendi'};
registerTale({id:'teror',ti:'Son Hücre',genre:'Terörle mücadele · Gerilim',color:'#c0392b',cover:'cover',isNew:1,
 sub:'Bayram sabahına üç gün var. Bir hücre meydanı hedefliyor.',
 pitch:'Bir depodan patlayıcı malzeme çalındı ve tek cümlelik bir mesaj yakalandı: "Bayram sabahı, meydanda." Karaşehir\'deki ortak harekât merkezinin komutanı sensin. Elinde bir muhbir, kandırılmış on dokuz yaşında bir genç ve içeride bir yerde bilgi sızdıran biri var. Yetmiş iki saat içinde hücreyi bulacaksın. Kimi kurtaracağına ve kime güveneceğine de sen karar vereceksin.',
 chapters:[{ti:'İhbar',sub:'Bayram sabahı, meydanda'},{ti:'Hücre',sub:'Eski Dokuma blokları'},{ti:'Sızıntı',sub:'Aramızdaki biri'},{ti:'Saat 04.00',sub:'Gece operasyonu'},{ti:'Bayram sabahı',sub:'Meydan'}],
 stats:{iz:35,halk:55,tim:60},statDefs:[['iz','İstihbarat','var(--blue)'],['halk','Kamu güveni','var(--acc)'],['tim','Ekip uyumu','var(--green)']],
 fail:(st,fl,c)=>st.halk<=0&&c>=1?'end_ifsa':null,start:'t1',arts:{},scenes:S});
})();
