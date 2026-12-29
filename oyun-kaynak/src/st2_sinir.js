/* =====================================================================
   HİKÂYE · SINIR ÖTESİ (v71 · 1.1.27)
   Sen: Binbaşı, Bora Komando Taburu komutanı · Yüzbaşı Kaan Demirel
   Kıdemli Başçavuş Mehmet Arslan ("Hoca") · Teğmen Elif Tunç (İHA) · Er Yusuf (Sarıkayalı)
   Örgüt: Gölge Cephesi · sahadaki lideri "Akrep" · esir: yol mühendisi Cem Kaya
   Gerçek bir örgüt, ülke ya da olay anlatılmaz; yerler kurgusaldır.
   ===================================================================== */
(function(){
const S={
/* ---------------- 1. BÖLÜM · SARIKAYA ---------------- */
a1:{c:0,art:'attack',ti:'Sarıkaya',b:`Saat 01.40. Telsizin cızırtısıyla uyanıyorsun.

— Komutanım, Sarıkaya'ya roket düşüyor!

Lojmanın penceresinden gökyüzündeki izleri görüyorsun. Sınırın öte yanındaki Karadağ'dan kalkıp kasabanın üstüne iniyorlar. Biri ilkokulun çatısına düşüyor.

Sabaha karşı tablo netleşiyor: iki sivil hayatını kaybetti. Okulun bekçisi Rıza amca ve gece nöbetindeki fırıncı. On bir yaralı. Roketler sınırın ötesindeki Zerdeli vadisinden atılmış. Saldırıyı *Gölge Cephesi* üstlendi.

Sen Bora Komando Taburu'nun komutanısın. Telsizde Tugay Komutanı Tuğgeneral Selçuk Er:

— Kırk sekiz saat içinde sınır ötesi harekât onayı çıkacak. Planı sen hazırlayacaksın. Ama önce bu gece ne yapacağına karar ver.`,
 ch:[{t:"Topçuya karşılık ateşi emri ver. Rampaları hemen sustur.",set:{retal:1},fx:{moral:8,sivil:-6,istihbarat:-4},go:'a2'},
     {t:"Teğmen Elif'in İHA'sını kaldır. Atış noktalarını izle.",set:{drone:1},fx:{istihbarat:12},go:'a2'},
     {t:"Kasabaya in. Yaralılarla ve ailelerle konuş.",set:{town:1},fx:{sivil:10,moral:4},go:'a2'}]},
a2:{c:0,art:'brief',ti:'Harita masası',b:(st,fl)=>`${fl.retal?'Topçu yarım saat boyunca vadiyi dövdü. Rampalar sustu, ama sabah gelen keşif raporu soğuk: rampalar boş tarlalara kurulmuştu ve atanlar çoktan kaçmıştı.\n\n':fl.drone?'Elif\'in İHA\'sı bütün gece vadiyi izledi. Sabah ekranda üç pikap ve dağın yamacında bir mağara ağzı vardı. Örgütün "Kartal Yuvası" dediği yer.\n\n':'Okulun bahçesinde Rıza amcanın oğluyla konuştun. "Komutanım," dedi, "biz bu kasabadan gitmeyeceğiz. Siz de bizi bırakmayın." Bütün kasaba seni izliyor.\n\n'}Öğlen, harekât çadırında harita masasının başındasınız.

*Yüzbaşı Kaan Demirel*, yardımcın, parmağını Karadağ'ın sırtına koyuyor:

— Bu gece helikopterle sırta inelim, şafakta Zerdeli'ye yürüyelim. Hızlı ve sert.

*Kıdemli Başçavuş Mehmet Arslan*, herkesin "Hoca" dediği yirmi iki yıllık keskin nişancı, başını sallıyor:

— Helikopter sesi vadide yankılanır komutanım. Yaya geçelim, dere yatağından. Yavaş ama sessiz.

*Teğmen Elif Tunç*, İHA operatörü, ekranı çeviriyor:

— Örgütün sahadaki lideri, kod adı Akrep, büyük ihtimalle Kartal Yuvası'nda. Yerini kesinleştirmem için bir gün daha lazım.

Köşede Sarıkayalı er Yusuf sessizce çay dağıtıyor. Ailesi o kasabada.`,
 ch:[{t:"Kaan'ın planı: bu gece helikopterle sırta inin.",set:{heli:1},fx:{moral:6,istihbarat:-4},go:'a3'},
     {t:"Hoca'nın planı: yaya, dere yatağından sızın.",set:{foot:1},fx:{istihbarat:4,moral:-4},go:'a3'},
     {t:"Elif'e bir gün daha ver.",set:{wait:1,foot:1},fx:{istihbarat:12,sivil:-8},go:'a3'}]},
a3:{c:0,art:'outpost',ti:'Son gece',b:(st,fl)=>`${fl.wait?'Bekleme gecesinde kasabaya iki roket daha düştü. Kimse ölmedi, ama sabah meydanda kalabalık toplandı: "Ordu ne bekliyor?" Elif ise sabah elinde kesin koordinatlarla geldi.\n\n':''}Harekâttan önceki son gece. Karakolun nöbet kulesinde sınırın ötesine bakıyorsun. Karadağ simsiyah.

Arkandan biri öksürüyor. Er Yusuf.

— Komutanım, beni de götürün. Zerdeli'yi bilirim. Dayım oradan koyun getirirdi; çocukken yaz aylarını o köyde geçirdim. Dillerini konuşurum, keçi yollarını bilirim.

Yirmi yaşında. Askerliğinin dördüncü ayında. Gözleri kararlı.

Kaan yanına geliyor, alçak sesle:

— Komutanım, o bir acemi. Ama haklı: o köyü bizden iyi bilen yok.`,
 ch:[{t:"Yusuf'u tima al. Yolları biliyor.",set:{yusuf:1},fx:{istihbarat:6,moral:4},go:'b1'},
     {t:"Hayır. Acemi bir eri sınır ötesine götürmem.",set:{noYusuf:1},fx:{moral:-2},go:'b1'}]},

/* ---------------- 2. BÖLÜM · ZERDELİ ---------------- */
b1:{c:1,art:(st,fl)=>fl.heli?'heli':'ridge',ti:'Sınırın ötesi',b:(st,fl)=>`${fl.heli?'Helikopterler sırtın yüz metre altından süzülüyor. Kapı açılıyor, halatlar düşüyor. Doksan saniyede herkes yerde. İniş bölgesi sessiz.\n\nYarım saat sonra Elif telsizden fısıldıyor: "Vadide hareket var. Helikopter sesini duymuş olabilirler."':'Dere yatağında altı saat. Buz gibi su dizlerinize kadar. Kimse konuşmuyor, sadece nefesler ve suyun sesi. Şafaktan önce sırta çıkıyorsunuz. Kimse sizi görmedi.'}

Gün ağarırken sis vadiden yükseliyor. Hoca birden elini kaldırıyor. Herkes yere yapışıyor.

Yirmi metre ötede bir çoban çocuk. On iki yaşında ya var ya yok. Keçilerinin arasında durmuş, size bakıyor. Elinde ucuz bir cep telefonu var.

Kimse kıpırdamıyor. Çocuk da.`,
 ch:[{t:"Çocuğu bırak. Telefonunu al, ona ekmek ver.",set:{boyFree:1},fx:{sivil:10,istihbarat:-4},go:'b2'},
     {t:"Çocuğu operasyon bitene kadar yanınızda tut.",set:{boyHeld:1},fx:{istihbarat:4,sivil:-6,moral:-2},go:'b2'},
     {t:"Yusuf onunla kendi şivesinde konuşsun.",req:(st,fl)=>!!fl.yusuf,why:"Yusuf timde olmalı",set:{boyTalk:1},fx:{istihbarat:10,sivil:6},go:'b2'}]},
b2:{c:1,art:'valley',ti:'Zerdeli',b:(st,fl)=>`${fl.boyTalk?'Çocuğun adı Mirza. Yusuf\'la on dakika konuştu, önce ürkek, sonra hızlı hızlı. Sonra parmağıyla köyün üst mahallesini gösterdi: "Silahlı adamlar Hacı Nuri\'nin ambarında. Köylüler onlardan korkuyor."':fl.boyHeld?'Çocuk bütün gün tek kelime etmedi. Akşamüstü annesinin adını sayıklamaya başladı. Hoca ona kendi kumanyasını verdi ve bir daha kimseye bakmadı.':'Çocuk keçileriyle tepenin ardında kayboldu. Bir saat sonra köyden bir pikap tozu dumana katarak dağa doğru çıktı.'}

Zerdeli kırk evlik bir köy. Taş duvarlar, düz damlar, ortada bir çeşme. Elif'in İHA'sı köyün üst tarafındaki büyük bir ambarı gösteriyor. Önünde iki silahlı nöbetçi var, kapının önünde de bir kamyon.

— Termal görüntüde içeride sandıklar var, diyor Elif. Roketler orada olabilir. Ama komutanım, köyde kadınlar ve çocuklar da var.

Kaan şarjörünü kontrol ediyor. Hoca dürbününü indiriyor.

— Köyün muhtarı Hacı Nuri, diyor Elif. Ambar onun. Örgütle mi, yoksa onların elinde mi, bilmiyoruz.`,
 ch:[{t:"Gece ambara sessiz baskın yap.",set:{raid:1},okset:{raid:1,map:1},noset:{raid:1,raidFail:1},go:'b3'},
     {t:"Hacı Nuri'yle gizlice görüş.",p:(st,fl)=>fl.boyTalk?.78:fl.town?.55:.45,okset:{nuri:1,map:1},okfx:{sivil:12,istihbarat:8},noset:{nuriFail:1},nofx:{sivil:-6,moral:-6},ok:'b3',no:'b3'},
     {t:"Ambarı havadan vurdur.",set:{air:1},fx:{istihbarat:-6,sivil:-14,moral:4},go:'b3'}]},
b3:{c:1,art:(st,fl)=>fl.air?'attack':'fire',ti:'Ambar',b:(st,fl)=>`${fl.raid&&!fl.raidFail?'Ambarın kapısı kırıldığında içeride dört roket rampası, mühimmat sandıkları ve duvara asılı bir harita vardı. Haritada kırmızı bir işaret ve yanında el yazısıyla iki kelime: *Kartal Yuvası.* Köyde tek bir sivil yara almadı.':fl.raidFail?'Çatışma uzadı. Ambarın arka kapısından bir kamyon karanlığa kaçtı. İçeride yalnızca boş sandıklar ve yırtılmış bir harita kaldı. Parçalardan biri Kartal Yuvası\'na çıkan keçi yolunu gösteriyor.':fl.nuri?'Hacı Nuri seni ahırın arkasında karşıladı. Elleri titriyordu. "Oğlumu zorla götürdüler," dedi. "Yirmi yaşında. Ambar artık onların. Her gece yarısı kamyon gelip roketleri dağa taşıyor." Sonra katlanmış bir kâğıt uzattı: Kartal Yuvası\'na giden keçi yolunun elle çizilmiş haritası.':fl.nuriFail?'Hacı Nuri kapıyı açmadı. Bir saat sonra köyün bir ucundan ıslık sesleri yükseldi. Bir uyarıydı bu. Ambar boşaltıldı, nöbetçiler kamyonla dağa kaçtı.':'Bomba ambarı yerle bir etti. İkincil patlamalar yarım saat sürdü, cephane gerçekten oradaydı. Ama ateş yandaki iki eve sıçradı. Sabah köylüler enkazdan yaşlı bir kadını çıkardılar. Yaralıydı, ama yaşıyordu. Köyün kadınları size bakmıyor bile.'}

Gece yarısı Elif dinlediği telsiz konuşmalarından birini sana getiriyor. Yüzü bembeyaz:

— Komutanım, üç hafta önce sınırda kaçırılan yol mühendisi Cem Kaya'yı hatırlıyor musunuz? Yaşıyor. Kartal Yuvası'nda tutuyorlar. Akrep de orada.

Kaan haritaya eğiliyor:

— Dört saatlik tırmanış. Bu gece ya da hiç.`,
 ch:[{t:"Bütün tim keçi yolundan tırmansın.",req:(st,fl)=>!!fl.map,why:"Yolun haritası gerekli",set:{goat:1},fx:{istihbarat:8},go:'c1'},
     {t:"Ana patikadan hızlı ilerleyin.",set:{fast:1},fx:{moral:4,istihbarat:-6},go:'c1'},
     {t:"Hoca karşı sırta keskin nişancı olarak çıksın, siz alttan yaklaşın.",set:{sniper:1},fx:{moral:2,istihbarat:4},go:'c1'}]},

/* ---------------- 3. BÖLÜM · KARTAL YUVASI ---------------- */
c1:{c:2,art:'cave',ti:'Kartal Yuvası',b:(st,fl)=>`${fl.fast?'Ana patikanın ortasında Kaan birden duruyor. Ayağının yirmi santim önünde yarı gömülü bir tel. Sabaha kadar üç mayın daha buluyorsunuz. Tırmanış iki saat uzuyor, herkes tükenmiş.':fl.goat?'Keçi yolu dar ve dik ama boş. Hacı Nuri\'nin çizimi ya da ambardaki harita taş taş doğru çıkıyor. Gece üçte mağaranın tam üstündesiniz.':'Hoca karşı sırta yerleşiyor. Telsizden sakin sesi geliyor: "Girişte iki nöbetçi, birinin elinde telsiz var. İkisi de benim."'}

Mağaranın ağzında bir jeneratör uğulduyor. Elif'in termal kamerası içeride on beş kadar kişi sayıyor. Ve bir yan odada, duvara zincirlenmiş biri. Kıpırdamıyor ama sıcak. *Cem Kaya.*

Telsizde örgütün frekansından bir ses. Sakin, alaycı:

— Askerler dağda üşümesin. Yukarı gelsinler, çay hazır.

Elif başını kaldırıyor:

— Akrep bu. Bizi bekliyorlar mı, yoksa blöf mü, bilmiyorum.

Kaan:

— Girersek esiri kurtarabiliriz ama içerisi labirent komutanım.

Tuğgeneral Selçuk telsizde:

— Hava unsuru hazır. Tek bir bomba girişi kapatır. Ama esir de içeride kalır. Karar senin.`,
 ch:[{t:"İçeri girin. Önce esir.",set:{inside:1},okset:{rescued:1},noset:{rescueFail:1},go:'c2'},
     {t:"Girişi bombalat. Kaçanları dışarıda karşıla.",set:{bomb:1},fx:{moral:4,sivil:-4,istihbarat:-6},go:'c2'},
     {t:"Hoca nöbetçileri sessizce indirsin, içeri sızın.",req:(st,fl)=>!!fl.sniper,why:"Hoca karşı sırtta olmalı",p:(st,fl)=>fl.boyTalk?.78:.68,okset:{rescued:1,quiet:1},okfx:{moral:10,istihbarat:6},noset:{rescueFail:1},nofx:{moral:-10},ok:'c2',no:'c2'}]},
c2:{c:2,art:(st,fl)=>fl.bomb?'attack':'tunnel',ti:'Tüneller',b:(st,fl)=>`${fl.rescued?'Cem Kaya\'yı yan odada buluyorsunuz. Zayıflamış, sakalları uzamış, bilekleri yara içinde, ama yaşıyor. Ağzından çıkan ilk kelime: "Annem. Annem biliyor mu yaşadığımı?"':fl.rescueFail?'Yan oda boş. Zincirler duvarda asılı, yerdeki battaniye hâlâ sıcak. Esiri başka bir tünelden götürmüşler. Duvarda tebeşirle yazılmış bir isim var: *Cem.* Altında bir tarih.':'Bomba girişi çökertiyor. Toz dağıldığında termal kamerada içeride hiçbir hareket yok. Cem Kaya\'nın annesine bunun nasıl anlatılacağını düşünmek istemiyorsun.'}

${fl.yusuf&&!fl.bomb?'Çıkışta bir kurşun Yusuf\'un omzuna saplanıyor. Kaan onu sırtına alıyor. Yusuf dişlerini sıkıyor: "İyiyim komutanım, iyiyim."\n\n':''}Elif'in sesi telsizde:

— Komutanım, arka tünelden bir grup çıktı! Üç kişi, dağın öbür yüzüne iniyorlar. Biri telsizle konuşuyor. Ses analizi: Akrep.

Kaan'ın yüzü terden parlıyor. Timde yorgunluk var, yaralı var${fl.rescued?', kurtarılmış bir esir var':''}. Helikopter iniş bölgesi bir saat geride.`,
 ch:[{t:"Akrep'in peşine düş.",set:{chase:1},fx:{moral:-4,istihbarat:6},go:'d1'},
     {t:"Önce yaralıları ve esiri iniş bölgesine götür.",set:{evac:1},fx:{moral:8},go:'d1'}]},

/* ---------------- 4. BÖLÜM · AKREP ---------------- */
d1:{c:3,art:'drone',ti:'Çoban kulübesi',b:(st,fl)=>`${fl.chase?'Arka tünelin izini sürüyorsunuz. Şafak sökerken Elif\'in İHA\'sı onu buluyor.':'Yaralıları iniş bölgesine taşırken Elif\'in İHA\'sı onu buluyor.'}

Dağın öbür yüzünde, bir dere kıyısında taş bir çoban kulübesi. Akrep ve iki koruması içeride. Kulübenin önünde bir kadın çamaşır asıyor. İki küçük çocuk kapının önünde oynuyor.

— Kimin ailesi olduğu belli değil, diyor Elif. Çobanın ailesi olabilir. Akrep onları kalkan olarak kullanıyor olabilir.

Tuğgeneral Selçuk:

— Hava unsuru on dakika uzakta. Bu adam iki yılda kırk roket attı. Sarıkaya'yı unutma. Ama karar senin.

${fl.nuri?'Telsizde Hacı Nuri\'nin sesi, Elif\'in verdiği yedek telsizden: "Komutan, o kulübe Halil çobanın. Kadın gelini, çocuklar torunları. Akrep onları rehin tutuyor."':''}`,
 ch:[{t:"Kulübeyi kuşat, teslim olması için çağrı yap.",p:(st,fl)=>Math.min(.85,.45+(fl.nuri?.15:0)+(fl.boyTalk?.1:0)+(fl.yusuf?.05:0)),okset:{caught:1,called:1},okfx:{sivil:10,moral:6},noset:{caught:1,kaanHurt:1},nofx:{moral:-10},ok:'d2',no:'d2'},
     {t:"Hava saldırısı emri ver.",set:{strike:1},fx:{moral:4,sivil:-24},go:'d2'},
     {t:"Kadın ve çocuklar uzaklaşana kadar bekle.",p:.55,okset:{caught:1,waited:1},okfx:{sivil:12},noset:{escaped:1},nofx:{moral:-8},ok:'d2',no:'d2'}]},
d2:{c:3,art:(st,fl)=>fl.strike?'attack':fl.escaped?'ridge':'dawn',ti:'Akrep',b:(st,fl)=>`${fl.strike?'Bomba kulübeyi yerle bir ediyor. Akrep ölüyor. Kadın ve iki çocuk da. Akşam haberlerinde örgütün kanalları çocukların fotoğraflarını yayınlıyor. Saldırıyı "katliam" diye duyuruyorlar. Sarıkaya\'da kimse sevinmiyor.':fl.escaped?'Akşam karanlığında kulübeden dört kişinin çıktığını görüyorsunuz. Ama kadın ve çocuklar ortada. Hoca nişan alıyor, sonra yavaşça parmağını tetikten çekiyor. Ateş edemiyorsunuz. Akrep dere boyunca karanlığa karışıyor.':fl.kaanHurt?'Çağrıya kurşunla cevap veriyorlar. Çatışma on dakika sürüyor. Korumalardan biri öldürülüyor, Akrep yaralı ele geçiriliyor. Kadın ve çocuklar kurtuluyor. Ama Kaan bacağından vuruldu. Kan kaybediyor.':fl.waited?'Öğleden sonra kadın çocukları alıp dereye iniyor. Gelmeyecekler. Hoca kapıdaki korumayı tek atışla indiriyor, tim içeri dalıyor. Akrep silahına uzanamadan yerde. Ellerinde kelepçe, yüzü aylardır afişlerde gördüğünden yaşlı.':'Hoca çağrıyı yöre dilinde yapıyor. Yarım saat hiçbir şey olmuyor. Sonra kapı açılıyor. Önce kadın ve çocuklar çıkıyor. Ardından korumalar, silahlarını yere atarak. En son Akrep, elleri başının üstünde. Yüzü aylardır afişlerde gördüğünden yaşlı.'}

Elif telsizde:

— Komutanım, vadiden yukarı en az otuz kişi çıkıyor. Kartal Yuvası'ndan kaçanlar ve köylerden toplananlar. Helikopterler yirmi dakika uzakta.`,
 ch:[{t:"Devam et",go:'e1'}]},

/* ---------------- 5. BÖLÜM · DÖNÜŞ ---------------- */
e1:{c:4,art:'ridge',ti:'Dönüş',b:(st,fl)=>`İniş bölgesi sırtın düzlüğünde. Çevrede kayalar, aşağıda vadi. Militanların sesi yükseliyor, ilk kurşunlar kayalara çarpıyor.

${fl.caught?'Akrep kelepçeli halde bir kayanın dibinde oturuyor ve gülümsüyor: "Beni buradan sağ çıkaramazsınız binbaşı."\n\n':''}${fl.rescued?'Cem Kaya battaniyeye sarılmış, titriyor ama gözlerini senden ayırmıyor.\n\n':''}${fl.kaanHurt?'Kaan\'ın bacağına turnike bağlı. Yüzü kireç gibi.\n\n':''}${fl.yusuf?'Yusuf yaralı omzuyla tüfeğini kayaya dayamış.\n\n':''}Hoca yanına sokuluyor:

— Komutanım, yirmi dakika. Ya burayı tutarız, ya da başka bir yol buluruz.`,
 ch:[{t:"İniş bölgesini savun. Herkes birlikte dönecek.",okset:{held:1},noset:{lost:1},go:(st,fl)=>sinirEnd71(st,fl)},
     {t:"Köye in, Hacı Nuri'nin evinde helikopteri bekleyin.",req:(st,fl)=>!!fl.nuri,why:"Hacı Nuri'yle görüşmüş olmalısın",set:{village:1,held:1},fx:{sivil:8},go:(st,fl)=>sinirEnd71(st,fl)},
     {t:"Yaralıları helikoptere bindir, sen timle artçı kal.",p:(st,fl)=>Math.min(.85,.55+(fl.sniper?.15:0)+(st.moral>=60?.1:0)),okset:{held:1,rear:1},okfx:{moral:10},noset:{lost:1,rear:1},nofx:{moral:-10},ok:(st,fl)=>sinirEnd71(st,fl),no:(st,fl)=>sinirEnd71(st,fl)}]},

/* ---------------- SONLAR ---------------- */
end_zafer:{c:4,art:'flag',end:{k:'zafer',ti:'Kartal Yuvası',tone:'good',medal:'Sınır Ötesi Üstün Cesaret Madalyası'},b:(st,fl)=>`Helikopterler sırtın üstünden alçalırken son militan grubu vadiye geri çekiliyor. Herkes biniyor. Herkes. ${fl.village?'Hacı Nuri kapının önünde elini kalbine koyup sizi uğurluyor.':''}

Sarıkaya'ya indiğinizde kasaba meydanda. Cem Kaya'nın annesi kalabalığı yarıp oğluna sarılıyor ve uzun süre bırakmıyor.

Akrep bir hafta sonra mahkemede. Örgütün sınırdaki ağını o anlatıyor: depolar, yollar, isimler. Gölge Cephesi'nin Karadağ'daki varlığı üç ay içinde çöküyor.

${fl.yusuf?'Yusuf\'un omzu iyileşiyor. Taburcu olduğu gün sana bir fotoğraf getiriyor: Mirza ve keçileri. "Köyden gönderdiler komutanım."\n\n':''}Okulun yeni çatısı bahar gelmeden bitiyor. Açılışta çocuklar bir pankart açıyor: *Bizi bırakmadığınız için teşekkürler.*

*Sınırın ötesine gittin. Ve herkesi geri getirdin.*`},
end_yarim:{c:4,art:'dawn',end:{k:'yarim',ti:'Yarım Zafer',tone:'mid'},b:(st,fl)=>`Helikopterler sizi sırttan alıyor. Akrep kelepçeli, başı önünde.

Sarıkaya'da sizi alkışlarla karşılıyorlar. Akrep'in yakalanması akşam haberlerinin ilk sırasında.

Ama bir ev var ki ışıkları yanmıyor. Cem Kaya'nın annesi kapıyı açmıyor.

${fl.bomb?'Üç gün sonra Kartal Yuvası\'nın enkazında arama ekibi Cem\'i buluyor.':'Bir ay sonra Akrep ifadesinde Cem\'i başka bir gruba "sattıklarını" söylüyor. İzini süren ekipler hâlâ dağda.'}

Bir akşam o kapıyı sen çalıyorsun. Kadın uzun süre sana bakıyor, sonra tek bir şey söylüyor:

— Siz elinizden geleni yaptınız. Biliyorum. Ama ben oğlumu istiyorum.

*Hedefi vurdun. Ama birini geride bıraktın ve bunu hiç unutmayacaksın.*`},
end_sehit:{c:4,art:'outpost',end:{k:'sehit',ti:'Şehit',tone:'mid'},b:(st,fl)=>`Helikopterler sırtın üstüne alçaldığında çatışma son anına gelmişti. ${fl.yusuf?'Yusuf, yaralı omzuna rağmen sonuna kadar kayanın arkasından ateş etti. Son helikoptere biner binmez gözlerini kapattı ve bir daha açmadı.':'Hoca, herkes binene kadar kayanın arkasından ateş etti. Son helikoptere en son o bindi. Göğsünde bir kurşun vardı. Sarıkaya\'ya varmadan gözlerini kapattı.'}

${fl.caught?'Akrep yakalandı. ':''}${fl.rescued?'Cem Kaya annesine kavuştu. ':''}Gazeteler harekâtı "başarılı" diye yazdı.

Cenaze töreni Sarıkaya'da yapılıyor. Bütün kasaba orada. Bayrağa sarılı tabutu sen de omzunda taşıyorsun.

${fl.yusuf?'Yusuf\'un annesi seni bir kenara çekiyor: "O sizinle gitmek istedi komutanım. Hep sizden bahsederdi." Sana Yusuf\'un askerlik fotoğrafını veriyor.':'Hoca\'nın yirmi iki yıllık dürbününü masanda saklıyorsun. Her sabah ona bakıyorsun.'}

*Görevi tamamladın. Ama bedelini bir isimle ödedin.*`},
end_kacti:{c:4,art:'ridge',end:{k:'kacti',ti:'Akrep Kaçtı',tone:'mid'},b:(st,fl)=>`Helikopterler sizi alıyor. Herkes sağ. ${fl.rescued?'Cem Kaya da sizinle.':''}

Ama Akrep yok.

Bir hafta sonra örgütün kanalında bir video yayınlanıyor. Akrep, arkasında Karadağ, kameraya gülümsüyor: "Askerler dağımıza geldi ve eli boş döndü."

Ama aynı videonun yorumlarında başka bir şey var. Zerdeli'den biri yazmış: "Asker kadını ve çocukları kurtarmak için ateş etmedi. Sen onların arkasına saklandın."

O yorum bir gecede binlerce kez paylaşılıyor. Vadide örgüte verilen destek eriyor. ${fl.nuri?'Hacı Nuri\'nin oğlu bir ay sonra örgütten kaçıp karakola teslim oluyor.':''}

*Akrep'i yakalayamadın. Ama bir vadinin gözünde onu yendin.*`},
end_bedel:{c:4,art:'attack',end:{k:'bedel',ti:'Ağır Bedel',tone:'bad'},b:(st,fl)=>`Helikopterler sizi alıyor. Akrep öldü. Resmî açıklama kısa: "Sınır ötesinde etkisiz hale getirildi."

Ama dağda kalan fotoğraflar daha uzun yaşıyor. İki çocuk, bir kadın, yıkılmış bir çoban kulübesi. Fotoğraflar dünyanın her yerinde manşet oluyor.

Uluslararası soruşturma başlıyor. Tugay komutanlığı senden yazılı ifade istiyor. Gölge Cephesi'ne bir ayda yüzlerce yeni militan katılıyor; afişlerinde o iki çocuğun yüzü var.

Sarıkaya'ya bir sonraki roket kırk gün sonra düşüyor.

Bir gece Hoca kapını çalıyor. Elinde iki çay.

— Komutanım, diyor, bazen düşmanı vurmak onu yenmek değildir.

*Akrep'i öldürdün. Ama yerine yüz tane Akrep doğdu.*`},
end_cekilme:{c:2,art:'outpost',end:{k:'cekilme',ti:'Geri Çekilme',tone:'bad'},b:`Tim tükendi. Yaralılar taşınamıyor, cephane azalıyor, telsizde Kaan'ın sesi titriyor.

Tuğgeneral Selçuk'un emri kısa: "Harekâtı iptal et. Geri dön."

Gece boyunca dere yatağından geri çekiliyorsunuz. Sabah sınırı geçtiğinizde kimse konuşmuyor.

Sarıkaya'da gazeteciler karakolun önünde bekliyor. Örgütün kanalı "askerleri dağdan kovduk" diye bağırıyor.

Bir hafta sonra yerine yeni bir tabur komutanı atanıyor. Sana bir masa görevi veriyorlar.

Bazı geceler hâlâ Karadağ'ın sırtını rüyanda görüyorsun.

*Bir timi savaşa götürmek için önce onların sana inanması gerekir.*`}
};
/* final karar: sonucu bayraklar belirler */
window.sinirEnd71=function(st,fl){if(fl.strike)return 'end_bedel';if(fl.lost)return 'end_sehit';if(fl.escaped)return 'end_kacti';if(!fl.rescued)return 'end_yarim';return 'end_zafer'};
registerTale({id:'sinir',ti:'Sınır Ötesi',genre:'Sınır ötesi harekât · Aksiyon',color:'#c8783a',cover:'cover',isNew:1,
 sub:'Kasabaya roket düştü. Fail sınırın ötesinde, bir esir de onların elinde.',
 pitch:'Gece yarısı sınırdaki Sarıkaya kasabasına roketler yağdı. Saldırıyı Gölge Cephesi üstlendi. Lideri Akrep, sınırın ötesindeki dağlarda, Kartal Yuvası denen bir mağarada saklanıyor ve üç hafta önce kaçırılan bir mühendisi de orada tutuyor. Komando taburunun komutanı sensin. Sınırı geçeceksin, bir köyün güvenini kazanacak ya da kaybedeceksin. Sonunda da kimin eve döneceğine karar vereceksin.',
 chapters:[{ti:'Sarıkaya',sub:'Roketler gece düştü'},{ti:'Zerdeli',sub:'Sınırın ötesindeki köy'},{ti:'Kartal Yuvası',sub:'Mağaradaki esir'},{ti:'Akrep',sub:'Çoban kulübesi'},{ti:'Dönüş',sub:'Kimse geride kalmayacak'}],
 stats:{moral:60,istihbarat:40,sivil:50},statDefs:[['moral','Tim morali','var(--green)'],['istihbarat','İstihbarat','var(--blue)'],['sivil','Sivil güven','var(--acc)']],
 fail:(st,fl,c)=>st.moral<=0&&c>=1?'end_cekilme':null,start:'a1',arts:{},scenes:S});
})();
