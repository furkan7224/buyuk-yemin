/* KRİZ MASASI · deutsche Ebene */
(function(){
TALE_DE.kriz={
meta:{ti:'Krisenstab',genre:'Politik · Thriller',sub:'Neun Zivilisten sind tot. Alle wollen Rache. Was, wenn es der falsche Feind ist?',
 pitch:'Um Mitternacht wurde eine Grenzstadt angegriffen. Die Drohne stammt aus Vaskar, das Video ist im Netz, das Volk ist auf der Straße und die Armee wartet auf deinen Befehl. Doch die Spuren im Wrack erzählen etwas anderes, und Vaskars Präsident schickt dir eine geheime Nachricht: „Ich war es nicht." Zweiundsiebzig Stunden. Du wirst einen Krieg entweder beginnen oder verhindern.',
 chapters:[{ti:'03:12',sub:'Grüntal wird getroffen'},{ti:'Beweise',sub:'Spuren im Wrack'},{ti:'Der Handel',sub:'Kessels Angebot'},{ti:'Der Putsch',sub:'Die Hauptstadt brennt'},{ti:'Der Morgen',sub:'Die Entscheidung am Pult'}],
 statDefs:[['halk','Volk','var(--acc)'],['diplomasi','Diplomatie','var(--blue)'],['hazirlik','Bereitschaft','var(--green)']]},
medal:'Staatsorden für Krisenführung',
end:{baris:'Architekt des Friedens',soguk:'Kalter Frieden',savas:'Krieg',zafer:'Blutiger Sieg',dusus:'Der Sturz'},
scenes:{
r1:{ti:'03:12',b:`Das Telefon weckt dich. Es ist 03:12 Uhr.

— Herr Präsident, sie haben Grüntal angegriffen.

Zwanzig Minuten später bist du im Krisenstab. Auf den Bildschirmen ein brennender Marktplatz. Eine Drohne hat eine Rakete auf die Grenzstadt Grüntal abgefeuert. Neun Zivilisten tot. Drei davon Kinder.

Vier Personen am Tisch:

*General Tuna Kara*, Generalstabschef, die Faust auf dem Tisch:

— Die Drohne stammt aus Vaskar. Wir wissen, von welcher Basis sie gestartet ist. In zwei Stunden kann ich sie von der Landkarte tilgen.

*Aylin Er*, Außenministerin:

— Wenn wir ohne Beweise zuschlagen, beginnen wir den Krieg.

*Kerem Aksoy*, Geheimdienstchef, blickt schweigend auf seine Notizen. *Deniz Yalın*, Kommunikationschefin, hält ihr Handy hoch: Der Angriff ist seit Stunden Thema Nummer eins in den sozialen Medien.

Alle sehen dich an.`,
 ch:['Gib Tuna grünes Licht: Er soll die Drohnenbasis angreifen.','Versetz die Armee in Alarmbereitschaft, aber kein Feuer.','Ruf Vaskars Präsidenten Kessel über die Notleitung an.']},
r2:{ti:'Das Video',b:(st,fl)=>`${fl.strike1?'Um 05:40 Uhr treffen unsere Raketen die Drohnenbasis. Vaskars Staatsfernsehen zeigt die brennenden Hangars und schreit von einem „feigen Angriff".\n\n':fl.called?'Kessel nimmt beim ersten Klingeln ab. Seine Stimme klingt müde. „Wir haben sie nicht geschickt", sagt er. „Ich schwöre es." Dann bricht die Leitung ab.\n\n':''}07:00 Uhr. Deniz spielt ein Video ab. Soldaten in vaskarischen Uniformen sehen Grüntal brennen, lachen und erheben ihre Gläser. Es wurde schon vierzig Millionen Mal angesehen.

— Die Menschen sind auf der Straße, Herr Präsident. Sie versammeln sich vor dem Parlament. Sie wollen Rache.

Deniz senkt die Stimme:

— Aber da ist etwas. Unser technisches Team hält das Video für möglicherweise gefälscht. Die Schatten passen nicht. Sie sind sich noch nicht sicher.

In einer Stunde sprichst du zur Nation.`,
 ch:['Sprich hart: „Dafür werden sie bezahlen."','Sprich ruhig: „Die Ermittlungen laufen, niemand wird überstürzt handeln."','Erklär, dass das Video gefälscht sein könnte.']},
r3:{ti:'Das Wrack',b:(st,fl)=>`${fl.fakeFail?'Deine Erklärung geht nach hinten los. Die Opposition sagt: „Der Präsident verteidigt den Feind." In den Umfragen verlierst du zehn Punkte.\n\n':fl.fakeOk?'Das technische Team findet und veröffentlicht noch am selben Tag den Beweis: Die Uniformen im Video wurden vor drei Jahren ausgetauscht. Die Öffentlichkeit ist gespalten, aber die Wut kühlt um einen Grad ab.\n\n':''}Am Nachmittag legt Kerem die ersten Fotos des Drohnenwracks auf den Tisch.

— Kestrel-7. Ja, die Armee von Vaskar benutzt sie. Aber sehen Sie: Die Seriennummern wurden abgeschliffen. Bei einer offiziellen Operation macht sich niemand diese Mühe. Und dieses Modell gibt es nur in einer Einheit: *General Moravs 3. Armee.*

— Wer ist Morav? fragt Aylin.

— Kessels größter Rivale. Seit einem Jahr gibt es Putschgerüchte. Und er ist der einzige vaskarische General, der Krieg will.`,
 ch:['Kerem, schick das Wrack ins Labor. Ich will jede Schraube.','Bring mir alles, was du über Morav hast.','Teile die Informationen sofort mit unseren Verbündeten.']},
r4:{ti:'Die Grenze',b:(st,fl)=>`Die zweite Nacht. Tunas Stimme war noch nie so angespannt:

— Vaskarische Panzer rücken zur Grenze vor. Sechzig Panzer, zwei mechanisierte Brigaden. ${fl.strike1?'Unseren Angriff auf die Basis nehmen sie als Vorwand; sie sagen, „sie haben zuerst angegriffen".':'Sie behaupten, wir hätten einen Angriff vorbereitet.'}

Kerem schaltet sich ein:

— Raten Sie, welche Einheiten. *Die 3. Armee.* Moravs Truppen. Sie bewegen sich womöglich ohne Kessels Befehl.

Tuna schlägt auf den Tisch:

— Egal auf wessen Befehl, diese Panzer stehen an unserer Grenze!`,
 ch:['Schick zwei Divisionen an die Grenze. Zeig Stärke.','Zieh deine Truppen zehn Kilometer von der Grenze zurück. Eine Pufferzone.','Beruf eine Dringlichkeitssitzung des UN-Sicherheitsrats ein.']},
r5:{ti:'Private Leitung',b:(st,fl)=>`04:50 Uhr. Du hast nicht geschlafen. Du bist allein im Krisenstab; auf den Bildschirmen Wärmebilder der Panzer an der Grenze.

Die Tür geht auf. Kerem, ein Blatt in der Hand, außer Atem:

— Herr Präsident. Eine Nachricht von Vaskars Präsident Kessel, über seinen privaten Kanal. Nur für Sie.

Du nimmst das Blatt:

*„Ich habe diese Drohne nicht geschickt. Die Panzer an der Grenze sind nicht auf meinen Befehl dort. Ich kann meine eigene Armee nicht kontrollieren. Morav will einen Krieg, denn ein Krieg bringt ihn an die Macht. Innerhalb von achtundvierzig Stunden gibt es einen Putsch oder einen Krieg. Vielleicht beides. Helfen Sie mir. — I.K."*

Kerem flüstert:

— Es könnte auch eine Falle sein, Herr Präsident.`,
 ch:['Weiter']},
s1:{ti:'Vertrauen',b:`Am Morgen liest du Kessels Nachricht im Krisenstab vor. Es wird still im Raum.

Tuna spricht als Erster:

— Das ist eine Verzögerungstaktik. Sie wollen uns hinhalten, während sie den Angriff vorbereiten.

Aylin schüttelt den Kopf:

— Oder er bittet wirklich um Hilfe. Ich kenne Kessel. Er will keinen Krieg.

Deniz sieht auf ihr Handy:

— Wenn wir die Nachricht durchstechen, sieht die Öffentlichkeit, dass Vaskar gespalten ist. Aber wir verbrennen Kessel.`,
 ch:['Aylin trifft Kessels Gesandten heimlich in einem neutralen Land.','Ich glaube niemandem, ohne Beweise zu sehen.','Gib die Nachricht an die Presse weiter.']},
s2:{ti:'Das Labor',b:(st,fl)=>`${fl.secretTalk?'Aylin kommt am Abend zurück: „Kessel meint es ernst. Er will den Standort von Moravs Kommandozentrale. Im Gegenzug, sagt er, lässt er Morav verhaften."\n\n':fl.leaked?'Die Nachricht ist weltweit Schlagzeile. In Vaskar wird Kessel zum „Verräter, der mit dem Feind kollaboriert" erklärt. Du hast Moravs Hand gestärkt.\n\n':''}Kerems Team hat die ganze Nacht gearbeitet.

${fl.debris?'— Die Treibstoffreste im Wrack stimmen exakt mit dem Treibstofflager von Moravs Basis Schwarzebene überein. Im Flugcomputer der Drohne hat unser Team eine Route gefunden: Start in Schwarzebene, eine gerade Linie nach Grüntal. Das war Morav.':fl.morav?'— Morav hat letzten Monat eine große Zahlung von einer ausländischen Rüstungsfirma erhalten. Und die Hälfte der Konten, die das Video zuerst geteilt haben, gehört zu Moravs Propagandaeinheit. Sie wurden zwei Tage vor dem Angriff auf Grüntal angelegt.':'— Wir haben nichts Sicheres, Herr Präsident. Nur einen starken Verdacht.'}

Tuna hört schweigend zu. Dann:

— Wenn es Morav war, wird niemand etwas dagegen haben, dass wir Morav angreifen.`,
 ch:['Leg die Beweise der Welt offen.','Gib die Beweise heimlich an Kessel.','Lass einen gezielten Schlag gegen Moravs Kommandozentrale vorbereiten.']},
s3:{ti:'Das Parlament',b:(st,fl)=>`Tag drei. Hunderttausend Menschen vor dem Parlament. Auf den Plakaten die Fotos der in Grüntal getöteten Kinder.

Deniz liest die neueste Umfrage vor: ${st.halk>=55?'deine Zustimmung ist hoch, aber brüchig.':st.halk>=35?'achtunddreißig Prozent. Das Volk ist unentschlossen.':'neunundzwanzig Prozent. Das Volk vertraut dir nicht.'}

Im Fernsehen sagt der Oppositionsführer „Der Präsident hat Angst" und kündigt ein Misstrauensvotum an. Abgestimmt wird in vier Tagen.

Ein Brief aus Grüntal kommt an. Geschrieben von der Mutter eines der getöteten Kinder. Eine einzige Zeile:

*„Ich will keine Rache für meinen Sohn. Ich will, dass keine andere Mutter das erleben muss."*`,
 ch:['Zeig dem Parlament die Beweise in geschlossener Sitzung.','Fahr nach Grüntal. Triff die Familien einzeln.','Ruf den Ausnahmezustand aus und verbiete die Proteste.']},
t1:{ti:'Kessel',b:(st,fl)=>`${fl.visited?'In Grüntal nimmt ein alter Mann deine Hand und sagt: „Führen Sie keinen Krieg, wir wollen nicht auch noch unsere Kinder verlieren." Die Kameras filmen alles.\n\n':fl.emergency?'Polizeiketten auf den Straßen. Die Proteste werden aufgelöst. Die Auslandspresse schreibt von einer „autoritären Wende".\n\n':''}Mitternacht, eine verschlüsselte Videoleitung. Auf dem Bildschirm Ivar Kessel. Er sieht aus wie sechzig, aber seine Augen sind müde wie die eines Achtzigjährigen.

— Ich sage Ihnen die Wahrheit. Moravs Einheiten bereiten die Einkreisung der Hauptstadt vor. Ich habe noch zwei loyale Divisionen. Wenn ich den genauen Standort von Moravs Kommandozentrale kenne, kann ich ihn heute Nacht verhaften lassen.

Er hält inne.

— Aber ich will noch etwas. Morav wird an der Grenze eine weitere Provokation inszenieren. Bitte… antworten Sie nicht. Wenn Sie einen einzigen Schuss abgeben, stellt sich mein Volk hinter ihn.`,
 ch:['Gib ihm den Standort von Moravs Kommandozentrale.','Zuerst will ich eine Entschuldigung. Für Grüntal, öffentlich.','Versprich nichts. Leg auf.'],
 why:['Du weißt nicht, wo Morav ist; du hast Kerem noch um nichts gebeten',null,null]},
t2:{ti:'Provokation',b:(st,fl)=>`${fl.apology?'Am nächsten Morgen tritt Kessel im Fernsehen auf und entschuldigt sich für Grüntal. „Das war nicht das Volk von Vaskar", sagt er. Moravs Sender erklären ihn zum Verräter.\n\n':''}Am nächsten Tag, 14:20 Uhr. Der Grenzposten Hügeldorf liegt unter Artilleriefeuer. Drei unserer Soldaten fallen.

Kerem bestätigt sofort: Das Feuer kam von Moravs Batterien. Genau wie Kessel gesagt hat.

Tuna steht auf. Seine Augen sind gerötet:

— Herr Präsident, drei unserer Soldaten sind tot. Wenn diese Armee das Feuer nicht erwidert, nimmt uns nie wieder jemand ernst. Geben Sie mir die Erlaubnis.`,
 ch:['Begrenzte Antwort: nur die Batterie ausschalten, die gefeuert hat.','Nicht antworten. Halte dein Wort gegenüber Kessel.','Starte eine großangelegte Luftoffensive. Vernichte Moravs Armee.']},
u1:{ti:'Die Hauptstadt brennt',b:(st,fl)=>`${fl.fullWar?'Unsere Flugzeuge bombardieren Moravs Stellungen bis zum Morgen. Morav tritt im Fernsehen auf und brüllt: „Volk von Vaskar! Der Feind greift uns an!" Das Volk schart sich um ihn. Sogar Kessels loyale Divisionen schließen sich ihm an.\n\n':''}02:00 Uhr. Live-Bilder aus Vaskars Hauptstadt: Panzer in den Straßen, Kämpfe rund um den Präsidentenpalast.

Morav hat den Putsch begonnen.

${fl.gaveLoc?'Aber für ihn läuft etwas schief: Seine Kommandozentrale ist von Kessels loyalen Einheiten umstellt. Morav ist im Feld, aber ohne Kopf.':'Kessel sitzt im Palast fest. Seine loyalen Einheiten sind verstreut.'}

Kessels private Leitung blinkt. Seine Stimme kommt nur mühsam durch, im Hintergrund Schüsse:

— Moravs Luftwaffe bereitet die Bombardierung der Hauptstadt vor. Wenn Sie Ihren Luftraum für seine Flugzeuge sperren, können sie nicht über die Grenze ausweichen. Dann gewinne ich heute Nacht. Ich stehe in Ihrer Schuld.`,
 ch:['Sperr unseren Luftraum für Moravs Flugzeuge. Notfalls abfangen.','Warte ab. Du sprichst mit dem, der gewinnt.','Das ist die Gelegenheit: Greif Moravs Panzer an der Grenze an.']},
u2:{ti:'Vor dem Morgengrauen',b:(st,fl)=>`${fl.helpKessel?'03:30 Uhr. Sechs Kampfjets von Morav nähern sich unserer Grenze. Vor ihnen unsere Flugzeuge. Eine einzige Warnung über Funk. Moravs Piloten drehen ab.':fl.wait?'Bis 05:00 Uhr ist unklar, wer gewinnt. In der Hauptstadt wird bis zum Morgen gekämpft.':'Die Kämpfe an der Grenze weiten sich aus. Vaskars zwei Armeen, die Kessels und die Moravs, vereinen sich gegen denselben Feind: dich.'}

${fl.fullWar?'Tuna zeigt eine Karte auf dem Bildschirm. „In drei Tagen können wir bis Schwarzebene vorrücken", sagt er. Aylin vergräbt das Gesicht in den Händen.':fl.helpKessel&&fl.gaveLoc?'06:10 Uhr. Kessels Stimme in der Leitung, diesmal ruhig: „Morav ist verhaftet. Es ist vorbei."':fl.helpKessel?'Kessel hält den Palast. Aber Morav ist noch frei; seine Einheiten ziehen sich nach Norden zurück.':'Am Morgen ist Vaskar zweigeteilt. Kessel hält den Süden, Morav den Norden.'}

Um 09:00 Uhr wirst du eine Erklärung an die Welt abgeben. Alle Kameras werden auf dich gerichtet sein.`,
 ch:['Weiter']},
v1:{ti:'Das Pult',b:(st,fl)=>`09:00 Uhr. Der Presseraum ist voll. Korrespondenten aus vierzig Ländern. Hinter dir die Flagge.

${fl.fullWar?'In der Bildschirmecke Live-Bilder: brennende Dörfer an der Grenze. Auf beiden Seiten.':'In der Bildschirmecke der Marktplatz von Grüntal. Aufgeräumt, aber noch geschwärzt.'}

Du hältst die Rede, die Deniz vorbereitet hat. Aber sie hat drei verschiedene Schlüsse; du entscheidest, welchen du vorliest.

${st.halk<35?'Das Misstrauensvotum ist in zwei Tagen. Deine Mehrheit im Parlament schmilzt.':''}`,
 ch:['Zeig alle Beweise: Morav hat Grüntal angegriffen, das Video war gefälscht. Biete Frieden an.','Verkünde den Sieg: „Unser Feind hat den Preis bezahlt."','„Wir brechen alle Beziehungen zu Vaskar ab." Schließ die Grenze.','Weite den Krieg aus: „Wir gehen bis nach Schwarzebene."'],
 why:['Ein Friedensangebot mitten im Krieg überzeugt niemanden',null,null,null]},
end_baris:{b:(st,fl)=>`Auf den Bildschirmen erscheinen die Flugroute der Drohne, die Treibstoffanalyse, die Quelle des gefälschten Videos. Ein Raunen geht durch den Saal.

${fl.gaveLoc?'Zur selben Stunde beginnt in Vaskar der Prozess gegen Morav.':'Eine Woche später wird Morav im Norden von seinen eigenen Offizieren ausgeliefert.'}

Einen Monat später triffst du Kessel in Grüntal. Auf dem Marktplatz wird ein Denkmal errichtet. Kessel liest die Namen der neun Toten einzeln vor und schüttelt jeder Familie die Hand.

${fl.restraint?'Du besuchst persönlich die Familien der drei in Hügeldorf gefallenen Soldaten. Ein Vater sagt zu dir: „Der Tod meines Sohnes ist kein Krieg geworden. Das genügt."':''}

Das Misstrauensvotum wird zurückgezogen. Zum ersten Mal liegst du in den Umfragen über sechzig Prozent.

Die Mutter aus Grüntal schreibt noch einen Brief. Diesmal zwei Zeilen:

*„Keine andere Mutter musste das erleben. Danke."*`},
end_soguk:{b:(st,fl)=>`Der Krieg bricht nicht aus. Aber der Frieden kommt auch nicht.

${fl.wait?'Vaskar ist zweigeteilt; im Norden Morav, im Süden Kessel. Beide Seiten geben dir die Schuld.':'Die Grenze wird geschlossen. Die Botschafter werden zurückgerufen.'} Auf beiden Seiten der Grenze werden sich Soldaten jahrelang gegenüberstehen.

Der Marktplatz von Grüntal öffnet wieder, aber er ist nie mehr so belebt wie früher. Die jungen Leute ziehen in die großen Städte.

Das Misstrauensvotum überstehst du nur knapp. Jeden Tag spricht die Opposition von „halber Gerechtigkeit".

Eines Nachts sitzt du im leeren Krisenstab. Die Bildschirme sind aus. Kessels private Leitung klingelt nie.

*Du hast einen Krieg verhindert. Aber die Brücke, die den nächsten verhindern würde, konntest du nicht bauen.*`},
end_savas:{b:`Noch bevor deine Rede zu Ende ist, brechen an drei Stellen der Grenze Kämpfe aus.

Vaskars zwei Armeen stehen jetzt unter einer einzigen Flagge: der Moravs. Eine Woche später wird Kessel für „vermisst" erklärt.

Der Krieg dauert neun Monate. Ihr erreicht Schwarzebene, könnt es aber nicht halten. Am Ende wird die Grenze dort gezogen, wo sie vor dem Krieg verlief.

In Grüntal starben neun Menschen. In diesem Krieg elftausend.

Jahre später schreibt ein Geschichtsbuch, der Angriff auf Grüntal sei die Inszenierung eines Putschgenerals gewesen. Dass du genau das getan hast, was Morav wollte. Der letzte Satz des Buches:

*„Die Beweise waren da. Aber niemand wollte warten."*`},
end_zafer:{b:`Innerhalb von drei Wochen bricht Moravs Armee zusammen. Morav wird in einem Dorfhaus gefasst. Kessel kehrt in einer verwüsteten Hauptstadt an die Macht zurück, aber er ist jetzt ein schwacher Mann.

Im Land herrscht Siegesstimmung. Deine Umfragewerte schießen in die Höhe. Fahnen auf den Plätzen.

Aber die Zahlen sind kalt: viertausenddreihundert Soldaten, auf beiden Seiten. Tausende Zivilisten in den Grenzdörfern. Zehnmal Grüntal.

Eines Tages liegt der zweite Brief der Mutter aus Grüntal auf deinem Tisch:

*„Sie haben meinen Sohn gerächt. Wie viele Mütter sind jetzt wie ich?"*

Du legst den Brief in deine Schublade. Jeden Morgen nimmst du ihn heraus und liest ihn.

*Du hast gewonnen. Aber du weißt nicht mehr, was Gewinnen bedeutet.*`},
end_dusus:{b:`Während das Parlament über das Misstrauensvotum abstimmt, schaltest du den Fernseher aus. Das Ergebnis kennst du schon.

Das Volk hat aufgehört, dir zu vertrauen. Die Straßen sind explodiert, das Kabinett ist zerfallen, deine Berater sind einer nach dem anderen zurückgetreten.

Die erste Entscheidung der Übergangsregierung, die dich ablöst, ist der Marsch an die Grenze. Tuna Karas Plan. Genau das, worauf Morav gewartet hat.

Als du den Palast verlässt, begleitet dich Aylin bis zur Tür.

— Sie haben versucht, das Richtige zu tun, sagt sie. Aber Sie konnten den Menschen das Richtige nicht erklären.

*In einer Krise reicht es nicht, recht zu haben. Die Menschen müssen dir zuhören.*`}
}};
})();
