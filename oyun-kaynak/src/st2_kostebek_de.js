/* KÖSTEBEK · deutsche Ebene */
(function(){
TALE_DE.kostebek={
meta:{ti:'Der Maulwurf',genre:'Spionage · Thriller',sub:'Im Hauptquartier sitzt ein Verräter. Und er weiß, wer du bist.',
 pitch:'Euer wertvollster Agent wurde getötet; nur fünf Personen kannten den Treffpunkt. In fünf Tagen beginnt die Operation Eisentor mit zwölftausend Soldaten. Ein verschuldeter Oberst, eine verschlossene Kryptografin, ein eifriger Adjutant und eine stille Angestellte, die allen Tee bringt. Finde den Maulwurf. Aber Vorsicht: Er beobachtet auch dich.',
 chapters:[{ti:'Das Leck',sub:'Kranich ist tot'},{ti:'Die Verdächtigen',sub:'Jeder hat ein Geheimnis'},{ti:'Der Köder',sub:'Die Kanarienfalle'},{ti:'Die Jagd',sub:'Die Freitagspost'},{ti:'Eisentor',sub:'Die letzte Nacht'}],
 statDefs:[['kanit','Beweise','var(--acc)'],['gizlilik','Tarnung','var(--blue)'],['guven','Vertrauen','var(--green)']]},
medal:'Orden des Schattenjägers',
end:{kapan:'Die Falle',cifte:'Doppeltes Spiel',yanlis:'Die falsche Person',kacis:'Die Flucht',yanik:'Verbrannt'},
scenes:{
k1:{ti:'Kranich',b:`Um 04:10 Uhr klingelt dein Telefon.

— Kranich ist tot.

*Kranich* war euer wertvollster Agent in Vaskar. Gestern Abend um 21 Uhr fand im Hauptquartier der Nordarmee eine geheime Sitzung statt, und Kranichs nächster Treffpunkt wurde besprochen. Um Mitternacht wurde Kranich genau dort gefunden, mit einer Kugel im Kopf.

Am Morgen ruft dich *General Orhan Bilgin* in sein Büro. Er schließt die Tür eigenhändig ab.

— In diesem Raum waren vier Personen, Hauptmann. Dazu die Angestellte, die das Protokoll ins Archiv brachte. Eine davon arbeitet für den Feind. In fünf Tagen beginnt *Eisentor*. Zwölftausend Soldaten. Wenn der Plan durchsickert…

Er beendet den Satz nicht.

— Sie haben fünf Tage. Niemand wird wissen, wer Sie sind. Offiziell sind Sie zur Revision hier.`,
 ch:['Verlange die Sitzungsprotokolle und die Archivunterlagen.','Besorg dir heimlich die Telefon- und Zutrittsdaten aller Beteiligten.','„Herr General, außer Ihnen darf niemand davon wissen. Nicht einmal Ihr Adjutant."']},
k2:{ti:'Der Revisor',b:(st,fl)=>`${fl.logs?'Die Daten sind interessant: Oberst Erim hat um Mitternacht ein langes Ferngespräch geführt.\n\n':''}${fl.minutes?'Beim Lesen des Protokolls fällt dir ein Detail auf: Die Archivkopie wurde nur zwanzig Minuten nach der Sitzung entgegengenommen.\n\n':''}Bei der Mittagsbesprechung wirst du als Revisor vorgestellt. Am Tisch sitzen vier Personen:

*Oberst Nevzat Erim*, Leiter der Operationen. Er spricht laut und schaut ständig auf die Uhr.

*Major Leyla Sarp*, Kryptografin. Sie lächelt nie. Sie sieht dich einmal lange an und wendet sich wieder ihren Notizen zu.

*Leutnant Kaan Demir*, Adjutant des Generals. Sechsundzwanzig, eifrig, schenkt allen Kaffee ein.

Und an der Tür, mit einem Tablett Tee, *Sevim Akın*. Archivangestellte, seit zweiundzwanzig Jahren hier. Die Art Mensch, die niemand bemerkt.

Wen beobachtest du zuerst genauer?`,
 ch:['Oberst Erim. Irgendetwas beunruhigt ihn.','Major Sarp. In ihrem Blick lag etwas.','Leutnant Demir. Er hat Zugang zu allem, was der General hat.']},
k3:{ti:'Erste Spur',b:(st,fl)=>`${fl.watch==='nevzat'?'In der Mittagspause geht Oberst Erim zum Parkplatz und telefoniert in seinem Auto. Das Fenster ist einen Spalt offen. „Ich hab dir gesagt, du kriegst dein Geld am Freitag! Halt dich von meiner Familie fern!", schreit er.\n\nEr schuldet jemandem Geld. Viel Geld.':fl.watch==='leyla'?'Um 20 Uhr verlässt Major Sarp das Hauptquartier und geht zu Fuß, statt den Bus zu nehmen. Im Café gegenüber dem Bahnhof trifft sie einen Mann. Auf dem Tisch wechselt ein Umschlag den Besitzer.\n\nDas Gesicht des Mannes kannst du nicht sehen.':'Jeden Freitagnachmittag fährt Leutnant Demir in die Stadt. Er geht zur Post und gibt die persönlichen Briefe des Generals auf. Diesen Freitag hat er einen Umschlag mehr dabei; die Handschrift ist nicht seine.\n\nDer Postbeamte kennt ihn; sie scherzen miteinander.'}

Zurück im Hauptquartier begegnest du Sevim an deiner Bürotür. Lächelnd reicht sie dir ein Glas Tee.

— Sie sehen müde aus, Herr Hauptmann. Ich bringe allen welchen, da dachte ich, Sie möchten auch einen.`,
 ch:['Leg eine Akte über die Person an, die du verfolgt hast.','Plaudere ein wenig mit Sevim. Archivare wissen alles.','Lass dir nichts anmerken. Beobachte weiter.']},
k4:{ti:'Nächtlicher Besucher',b:(st,fl)=>`${fl.teaTalk?'Sevim erzählt von ihrem verstorbenen Mann; er war Pilot und stürzte vor zehn Jahren bei einem Übungsflug ab. „Sie wussten von dem defekten Teil", sagt sie ruhig. „Niemand wurde je angeklagt." Dann wechselt sie das Thema.\n\n':''}Um Mitternacht kehrst du in dein Büro zurück. Etwas stimmt nicht.

Die Reihenfolge der Akten hat sich verändert. Nur ein wenig; so wenig, dass es niemandem auffallen würde. Das Rad deines Tresors steht zwei Rasten weiter rechts, als du es verlassen hast.

Jemand hat hier etwas gesucht.

Auf der Schreibtischecke steht ein Glas Tee. Noch lauwarm.`,
 ch:['Bring in deinem Büro eine versteckte Staubfalle und eine Kamera an.','Melde es sofort dem General.','Tu so, als hättest du nichts bemerkt.']},
k5:{ti:'Der Gärtner',b:(st,fl)=>`07:00 Uhr. Major Sarp ruft dich ins Abhörzentrum. Sie ist noch blasser als sonst.

— Heute Nacht haben wir eine Nachricht des vaskarischen Geheimdienstes entschlüsselt. Ich möchte, dass Sie sie lesen.

Sie reicht dir das Blatt:

*„QUELLE GÄRTNER MELDET: SPIONAGEABWEHR HAT EINEN HAUPTMANN EINGESETZT. ALS REVISOR GETARNT. QUELLE NICHT IN GEFAHR. EISENTOR-DOKUMENTE FREITAG."*

Das Papier wird schwer in deiner Hand.

Der Maulwurf weiß, wer du bist. Er wusste es schon vor deiner Ankunft.

Leyla senkt die Stimme:

— Diese Nachricht haben nur Sie und ich gesehen, Herr Hauptmann. Bis jetzt.`,
 ch:['Weiter']},
m1:{ti:'Der Oberst',b:(st,fl)=>`Das erste Gespräch führst du mit Oberst Erim. Unter dem Vorwand der Revision.

Nach fünf Minuten explodiert er:

— Verhören Sie mich etwa? Ich diene seit dreißig Jahren!

${fl.watch==='nevzat'||fl.logs?'Du hast sein Telefonat. Schulden. Drohungen. Ein perfektes Motiv für einen Maulwurf.':'Er verbirgt etwas. Aber was?'}`,
 ch:['Halt ihm seine Schulden vor. Setz ihn unter Druck.','Prüf in aller Stille seine Kontoauszüge.','Lass ihn. Das alles könnte Theater sein.']},
m2:{ti:'Die Kryptografin',b:(st,fl)=>`${fl.nevzatClear?'Oberst Erim schuldet einem Kredithai Geld. Glücksspiel. Peinlich, aber kein Verrat. Der Kredithai hat keine Verbindung zum Feind. Außerdem war der Oberst in der Nacht der Kranich-Sitzung im Krankenhaus, am Bett seiner Tochter.\n\n':''}Als Nächste ist Major Sarp dran. Sie willigt in das Gespräch ein, macht aber nach der ersten Frage dicht.

In ihrer Akte steht eine Zeile: Ihr Bruder ist vor zehn Jahren nach Vaskar ausgewandert. ${fl.watch==='leyla'?'Und du hast gesehen, wie sie einen Umschlag entgegennahm.':''}

— Wo ich meine Abende verbringe, geht Sie nichts an, Herr Hauptmann.`,
 ch:['Folge ihr heute Nacht.','Frag den General nach ihr. Wenn jemand etwas weiß, dann er.','Lass sie sofort festnehmen. Ihr Bruder ist dort, es gibt Umschläge.']},
m3:{ti:'Tee und Post',b:(st,fl)=>`${fl.leylaClear?'Der General schweigt lange, dann gibt er es zu: Mit seinem Wissen wirbt Leyla Sarp einen vaskarischen Agenten für unsere Seite an. Deckname „Schwan". Die Umschläge sind für Schwan. „Wenn Sie sie anrühren, verbrennen Sie ein Jahr Arbeit."\n\n':fl.followLeyla?'Nachts trifft Leyla am Bahnhof denselben Mann. Wieder wechselt der Umschlag den Besitzer. Doch beim Abschied schüttelt der Mann Leyla die Hand, setzt zu einem militärischen Gruß an und hält im letzten Moment inne. Ein seltsamer Maulwurf.\n\n':fl.arrestLeyla?'Leyla wird wortlos in Gewahrsam genommen. Das Abhörzentrum steht ohne Leiterin da.\n\n':''}Dein Gespräch mit Kaan ist kurz. Eifrig, hilfsbereit und ein bisschen angeberisch:

— Der General vertraut mir alles an, Herr Hauptmann. Ich gebe sogar seine persönlichen Briefe auf. Manchmal gibt mir Sevim auch ihre Briefe mit, für ihre Tante. Eine alte Dame, versteht nichts vom Internet.

Als du hinausgehst, steht Sevim im Flur. Ein Tablett Tee in den Händen. Sie lächelt Kaan an, als wäre er ihr Sohn.

In deinem Kopf beginnt sich etwas zu drehen. Die Uhrzeit, zu der das Protokoll ins Archiv kam. Der lauwarme Tee in deinem Büro. Die Umschläge, die Kaan trägt.`,
 ch:['Fordere die Personalakte von Sevim Akın an.','Beobachte Kaan genau. Die Briefe gehen durch seine Hände.','Recherchiere Leylas Bruder.'],
 why:[null,null,'Du weißt jetzt, warum Leyla sauber ist']},
y1:{ti:'Die Kanarienfalle',b:(st,fl)=>`${fl.arrestLeyla?'Während Leyla in Gewahrsam ist, fängt das Abhörzentrum eine neue Nachricht ab: „GÄRTNER: REVISOR HAT SARP FESTNEHMEN LASSEN. ER MACHT FEHLER." Der Maulwurf ist noch drinnen. Und verhöhnt dich. Leyla wird freigelassen. Der Blick des Generals auf dich verändert sich.\n\n':''}${fl.sevimFile?'Sevim Akıns Akte: Ihr Mann, Hauptmann Cemil Akın, starb vor zehn Jahren bei einem Übungsflug. Die Untersuchung wurde als „Pilotenfehler" abgeschlossen. In jenem Jahr reichte Sevim drei Eingaben ein. Keine wurde beantwortet.\n\n':''}Du entscheidest dich für eine klassische Methode: *die Kanarienfalle.*

Du bereitest ein gefälschtes Dokument mit dem Startdatum von Eisentor vor. Jeder Verdächtige bekommt eine Kopie mit einem anderen Datum. Welches Datum beim Feind ankommt, verrät dir, wer der Maulwurf ist.

Oberst Erim: 12. März. Major Sarp: 14. März. Leutnant Demir: 16. März.

Aber alle Dokumente laufen zuerst durch das Archiv.`,
 ch:['Leg auch im Archiv eine eigene Kopie ab: 18. März.','Beschränk dich auf die drei Offiziere. Das Archiv trägt nur Papier.','Lass die Falle. Gib das echte Datum heraus und beobachte, wer nervös wird.'],
 why:['Du hast keinen Grund, das Archiv zu verdächtigen',null,null]},
y2:{ti:'Achtundvierzig Stunden',b:(st,fl)=>`${fl.trap?'Nachts zeichnet deine Kamera etwas auf: eine Silhouette, die dein Büro betritt. Das Gesicht ist nicht zu sehen, aber sie trägt ein Tablett.\n\n':''}Du wartest zwei Tage. Ohne Schlaf.

In der dritten Nacht ruft dich Leyla ins Abhörzentrum. In der Hand eine frisch entschlüsselte Nachricht:

${fl.noTrap?'„GÄRTNER: ECHTES DATUM EISENTOR BESTÄTIGT."\n\nDer Maulwurf hat das echte Datum geschickt. Und du weißt nicht, wer. Die Operation ist jetzt in Gefahr.':fl.archiveCopy?'„GÄRTNER: EISENTOR 18. MÄRZ."\n\n*Achtzehn.* Die Kopie des Archivs.':'„GÄRTNER: EISENTOR 16. MÄRZ."\n\n*Sechzehn.* Die Kopie von Leutnant Kaan Demir.'}`,
 ch:['Lass Kaan sofort festnehmen.','Rühr niemanden an. Verfolge es bis zur Quelle.','Geh zum General und bitte ihn, das Datum der Operation zu ändern.','Durchsuche heimlich nachts das Archiv.']},
y3:{ti:'Die Wahrheit',b:(st,fl)=>`${fl.arrestKaan?'Kaan weint im Verhörraum. „Ich habe nichts getan! Ich habe nur Briefe getragen!" Er schwört, das Dokument niemandem gegeben zu haben. Die Kopie auf seinem Schreibtisch, sagt er, bringe er jeden Abend ins Archiv zurück.\n\nJeden Abend. Ins Archiv.':fl.microfilm?'In der untersten Schublade des Archivs, in einem Schreibmaschinenkarton, findest du eine kleine Kamera und drei Rollen Mikrofilm. Auf einer ist das Protokoll der Kranich-Sitzung.':fl.alerted?'Im Archiv quietscht die Tür eines Aktenschranks. Am Ende des Flurs geht ein Licht an und wieder aus. Jemand hat dich gesehen.':fl.dateChanged?'Der General verschiebt die Operation um eine Woche. Die Pläne für zwölftausend Soldaten landen im Papierkorb. Aber der Maulwurf ist noch drinnen.':'Etwas fügt sich zusammen: Kaan bringt seine Dokumente jeden Abend ins Archiv zurück. Ins Archiv. Zu Sevim.'}

${fl.alerted?'':'In deinem Kopf setzen sich die Teile zusammen. Das Protokoll kam zwanzig Minuten nach der Sitzung ins Archiv. In deinem Büro stand lauwarmer Tee. Kaan trägt Briefe „für Sevims Tante".'}

Morgen ist Freitag. Kaan wird die Briefe zur Post bringen.`,
 ch:['Weiter']},
v1:{ti:'Freitag',b:(st,fl)=>`${fl.arrestKaan?'Du lässt Kaan frei und bittest ihn um eines: so zu tun, als wäre alles normal. Er willigt ein; seine Hände zittern.\n\n':''}Freitag, 14:20 Uhr. Kaan verlässt das Hauptquartier. In der Hand die Briefe des Generals und ein weiterer Umschlag. Blau, handbeschrieben: *„Frau Saniye, Yalı-Viertel Nr. 14."*

Es beginnt zu regnen. Kaan betritt die Post. Du stehst auf dem gegenüberliegenden Gehweg.

${fl.alerted?'Aber Sevim ist heute Morgen nicht zur Arbeit gekommen. Sie hat sich krankgemeldet.':''}`,
 ch:['Einige dich mit dem Postamtsleiter und stell den Umschlag vor dem Versand sicher.','Rühr den Umschlag nicht an. Lass Frau Saniyes Adresse überwachen.','Halte Kaan sofort an und nimm ihm den Umschlag ab.']},
v2:{ti:'Frau Saniye',b:(st,fl)=>`${fl.letter?'Im Umschlag steckt eine Grußkarte. Eine Blume, von einem Enkelkind gemalt. Und im dicken Karton eingeklebt ein Mikrofilm, so groß wie ein Fingernagel.':fl.watchAddr?'Yalı-Viertel Nr. 14 ist ein leeres Haus. Aber jeden Freitagabend, immer zur selben Zeit, leert ein Mann den Briefkasten. Mit einem Wagen, der auf den vaskarischen Handelsattaché zugelassen ist.':'Der Umschlag wurde verschickt. Du hast ihn verpasst.'}

${fl.loud?'In der Post schreit Kaan: „Was machen Sie da, Herr Hauptmann?" Alle hören es. Die Nachricht wird binnen einer Stunde im Hauptquartier sein.':''}

Als du abends in dein Büro zurückkommst, steht wieder ein Tee auf deinem Tisch. Diesmal kalt. Darunter ein gefalteter Zettel:

*„Die Männer, die Cemil getötet haben, werden immer noch befördert. Wen beschützen Sie, Herr Hauptmann?"*

Sevim Akın versteckt sich nicht mehr.`,
 ch:['Bring alle Beweise zum General.','Behalt die Beweise für dich. Stell zuerst Sevim zur Rede.']},
z1:{ti:'Die letzte Nacht',b:(st,fl)=>fl.alerted||fl.loud?`Sevim Akın ist nicht zu Hause. Nicht im Archiv. Ihr Telefon ist aus.

Leylas Team fängt etwas ab: ein Ticket für den Grenzzug um 23:40 Uhr, auf einen falschen Namen.

Regen am Bahnhof. Der Zug fährt in zehn Minuten. Auf dem Bahnsteig, mit einem Rucksack, eine alte Frau mit gefärbten Haaren. Sevim.

Sie sieht dich. Sie flieht nicht. Sie wartet nur.`:`22:00 Uhr. Im Archiv brennt eine einzige Lampe.

Sevim Akın sitzt an ihrem Schreibtisch. Vor ihr zwei Gläser Tee. Als hätte sie dich erwartet.

— Setzen Sie sich, Herr Hauptmann. Sie sehen müde aus.

Du hast ${st.kanit>=60?'genug Beweise: den Mikrofilm, die Briefe, die verschlüsselten Nachrichten.':'einige Beweise, aber vor Gericht reichen sie vielleicht nicht.'}

— Sie wussten von dem defekten Teil in Cemils Maschine. Ich habe den Bericht archiviert, Herr Hauptmann. Mit eigenen Händen. Dann wurde der General, der ihn unterschrieben hatte, befördert. Vaskar hat mir nur eines angeboten: dass eines Tages alle den Namen dieses Generals hören.

Eisentor beginnt morgen um 05:00 Uhr.`,
 ch:['Verhafte sie.','Biete ihr einen Handel an: Sie schickt Vaskar einen letzten falschen Bericht.','Verhafte Kaan. Jeder Brief ging durch seine Hände.','Verhafte Leyla Sarp. Ihr Bruder, die Umschläge…'],
 why:[null,'Dafür hast du nicht genug in der Hand','Du weißt jetzt, dass Kaan unschuldig ist','Du weißt jetzt, dass Leyla unschuldig ist']},
end_kapan:{b:(st,fl)=>`${fl.alerted||fl.loud?'Zwei Minuten vor Abfahrt des Zuges schließen sich die Handschellen um Sevims Handgelenke. Sie wehrt sich nicht. „Sie sind spät dran", sagt sie, „aber nicht sehr."':'Sevim Akın steht auf und streckt die Handgelenke vor. Ihren Tee hat sie nicht angerührt.'}

Um 05:00 Uhr beginnt Eisentor. Die vaskarischen Divisionen haben sich auf das falsche Datum vorbereitet; ihre Verteidigungslinie ist halb leer. Zwölftausend Soldaten erreichen ihre Ziele ohne Verluste.

Innerhalb einer Woche bricht das Netz des Gärtners zusammen: der Briefkasten im Yalı-Viertel, der Handelsattaché, zwei Kuriere.

Bei Sevims Prozess kommt noch etwas ans Licht: die Akte des Übungsunfalls von vor zehn Jahren. Das defekte Teil. Die Unterschrift. Der Militärstaatsanwalt rollt den Fall neu auf.

Als General Bilgin dir den Orden ansteckt, beugt er sich zu deinem Ohr:

— Sie haben den Maulwurf gefasst, Hauptmann. Aber vergessen wir nicht die, die sie dazu gemacht haben.

*Kranich ist gerächt. Und zum ersten Mal hat die Wahrheit das Archiv verlassen.*`},
end_cifte:{b:`Sevim starrt lange auf ihren Tee. Dann nimmt sie Papier und Stift.

Um 23:10 Uhr geht ein letzter Bericht des Gärtners an den vaskarischen Geheimdienst: *„EISENTOR ABGESAGT. KRÄFTE WERDEN NACH SÜDEN VERLEGT."*

Um 05:00 Uhr trifft der Angriff aus dem Norden Vaskar völlig unvorbereitet. Drei nach Süden verlegte Divisionen sind in den ersten beiden Tagen außer Gefecht, ohne einen Schuss abgegeben zu haben.

Wie vereinbart schickt Sevim jahrelang die Berichte an Vaskar, die du schreibst. Im Gegenzug wird die Akte ihres Mannes neu aufgerollt. Der pensionierte General, der unterschrieben hatte, wird zur Aussage geladen.

Eines Tages schaust du im Archiv vorbei. Sevim stellt dir ein Glas Tee hin.

— Diesmal ist es nur Tee, Herr Hauptmann, sagt sie. Sie lächelt nicht. Aber ihre Augen sind zum ersten Mal nicht müde.

*Einen Maulwurf zu fangen ist ein Sieg. Ihn umzudrehen heißt, einen Krieg zu gewinnen.*`},
end_yanlis:{b:`Als du den Haftbefehl unterschreibst, sagt dir eine innere Stimme, dass du aufhören sollst. Du hörst nicht hin.

Um 05:00 Uhr beginnt Eisentor. Die vaskarischen Divisionen warten genau am richtigen Ort, zur richtigen Stunde. Die erste Welle erleidet schwere Verluste. Am dritten Tag wird die Operation abgebrochen.

Eine Woche später fängt das Abhörzentrum eine neue Nachricht ab:

*„GÄRTNER: REVISOR HAT DIE FALSCHE PERSON VERHAFTET. TÄTIGKEIT WIRD FORTGESETZT."*

Ein unschuldiger Mensch hat seine Karriere verloren, vielleicht sein Leben. Du wirst vom Dienst abgezogen.

Als du das Hauptquartier verlässt, kommst du am Archiv vorbei. Sevim steht in der Tür. Ein Tablett in den Händen.

— Gute Reise, Herr Hauptmann. Sie gehen, ohne einen Tee zu trinken?`},
end_kacis:{b:(st,fl)=>`${fl.alerted||fl.loud?'Auf dem vollen Bahnsteig verlierst du sie einen Moment aus den Augen. Der Zug fährt an. Ein Gesicht am Fenster des letzten Wagens.':'Deine Beweise reichen nicht. Am Morgen erwirkt Sevims Anwalt ihre Freilassung. Am Nachmittag steht ihre Haustür offen, das Haus ist leer.'}

Drei Tage später sendet das vaskarische Staatsfernsehen ein Interview. Sevim Akın hält die Akte über den Tod ihres Mannes in die Kamera und spricht. Sie erzählt alles.

Eisentor wird wegen des Risikos eines Lecks um einen Monat verschoben. Das Zeitfenster schließt sich.

Aber eines hat sich verändert: Die Akte des Übungsunfalls von vor zehn Jahren ist jetzt in aller Hände. Das Parlament setzt einen Untersuchungsausschuss ein.

*Der Maulwurf ist entkommen. Aber die Frage, die sie zurückließ, bleibt: Wen haben wir beschützt?*`},
end_yanik:{b:(st,fl)=>`${st.guven<=0?'Der General ruft dich in sein Büro. Auf seinem Tisch liegt eine Akte: über dich. Eine anonyme Anzeige, gefälschte Kontoauszüge, Korrespondenz mit Vaskar. Alles erfunden, alles makellos.':'Eines Morgens funktioniert dein Ausweis am Tor nicht mehr. Der Wachdienst begleitet dich hinaus, höflich, aber bestimmt.'}

Der Maulwurf hat dich gefunden, bevor du ihn gefunden hast. Und dich mit deiner eigenen Waffe erschossen: dem Verdacht.

Du wirst von den Ermittlungen abgezogen. Der Offizier, der dich ersetzt, beginnt mit deinen Notizen. Die Notizen gehen durch das Archiv.

Eine Woche später kommt ein Umschlag zu dir nach Hause. Darin ein Teebeutel und eine einzige Zeile:

*„Viel Erfolg, Herr Hauptmann. — G."*`}
}};
})();
