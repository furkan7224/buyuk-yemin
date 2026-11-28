/* EFSANE BİRLİK · deutsche Ebene */
(function(){
TALE_DE.efsane={
meta:{ti:'Legendäre Kompanie',genre:'Drama · Krieg',sub:'Die Kompanie, die keiner will. Die Brücke, die keiner halten kann.',
 pitch:'Du übernimmst die „verfluchte Kompanie". Eine Division mit vierzig Panzern rückt an, und du musst die Brücke zweiundsiebzig Stunden halten. Doch auch Tausende Zivilisten ziehen auf die Brücke zu, und der Befehl des Hauptquartiers ist klar: Wenn du sie nicht halten kannst, spreng sie. Diese Kompanie hat schon einmal für ihr Gewissen bezahlt. Diesmal entscheidest du.',
 chapters:[{ti:'Die verfluchte Kompanie',sub:'Soldaten, an die keiner glaubt'},{ti:'Der erste Tag',sub:'Panzer und ein Scharfschütze'},{ti:'Die Menge',sub:'Der Befehl für 18 Uhr'},{ti:'Die Belagerung',sub:'Die Munition geht aus'},{ti:'Der letzte Morgen',sub:'Die zweiundsiebzigste Stunde'}],
 statDefs:[['moral','Moral','var(--acc)'],['muhimmat','Munition','var(--red)'],['saygi','Respekt','var(--blue)']]},
medal:'Goldmedaille von Steinbrück',
end:{efsane:'Legende',sonduras:'Das letzte Gefecht',geri:'Rückzug',kul:'Asche',dagilma:'Zerfall'},
scenes:{
a1:{ti:'Steinbrück',b:`Bei Sonnenuntergang erreichst du Steinbrück. Eine zweihundert Jahre alte Steinbrücke über den Fluss Sarp. Der letzte intakte Übergang zwischen dem Osten und dem Westen des Landes.

Hier wartet die *3. Kompanie* auf dich. Vierundsechzig Soldaten. Der Rest der Armee hat einen anderen Namen für sie: *die verfluchte Kompanie.*

Vor einem Jahr haben sie bei Sarıçay eine Brücke verloren. Ihr Kommandeur, Hauptmann Kaya, kam vor das Kriegsgericht und starb im Gefängnis. Seitdem hat jeder Leutnant, der hierher versetzt wurde, entweder um Versetzung gebeten oder ist verwundet gegangen.

Ein einziger Mann kommt dir entgegen: *Stabsfeldwebel Hızır Demirtaş.* Zweiundfünfzig, dreißig Jahre Dienst. Er grüßt, aber seine Augen lächeln nicht.

— Willkommen, Herr Leutnant. Unser letzter Leutnant hat drei Tage durchgehalten. Sie haben schon Wetten auf Sie abgeschlossen.

Hinter ihm, in den Gräben, spielen Soldaten Karten. Niemand blickt auf.`,
 ch:['Sofort antreten lassen. Von Anfang an zeigen, wer du bist.','Hızır beiseitenehmen: „Erzählen Sie mir von dieser Kompanie."','Setz dich zu den Soldaten und spiel eine Runde mit.']},
a2:{ti:'Die Bögen',b:(st,fl)=>`${fl.hizirTalk?'Hızır zündet sich eine Zigarette an. „Das sind gute Soldaten, Herr Leutnant. Aber sie glauben niemandem mehr." Dann führt er dich zur Brücke.\n\n':''}An den Brückenpfeilern liegen Sprengladungen der Pioniere. *Gefreiter Emre* prüft die Kabel; die Kompanie nennt ihn „Professor", er hat sein Bauingenieurstudium abgebrochen, um herzukommen.

— Vierzig Kilo an drei Pfeilern, Herr Leutnant. Ein Knopfdruck, und zweihundert Jahre liegen in zehn Sekunden im Fluss.

Oben auf dem Hügel, zwischen den Felsen, blitzt ein Fernglas: *Feldwebel Zeynep Aral*, die Scharfschützin der Kompanie. Sie beobachtet die Straße nach Osten, auf der der Feind kommen wird.

Du musst entscheiden, wie du die Verteidigung aufbaust.`,
 ch:['Gräben am Ostufer vor der Brücke ausheben. Die Straße von dort halten.','Ans Westufer zurückziehen. Die Brücke von drüben unter Feuer halten.','Die Straße verminen und Zeynep vom Hügel aus sichern lassen.']},
a3:{ti:'Abtasten',b:(st,fl)=>`Mitternacht. Zeyneps Stimme im Funk:

— Zwei Spähpanzer auf der Straße. Aufklärung. Sie tasten uns ab.

Ohne Licht kriechen sie näher. ${fl.mines?'Noch dreihundert Meter bis zum Minenfeld.':fl.fwd?'Noch vierhundert Meter bis zu den Ostgräben.':'Noch fünfhundert Meter bis zum Ostende der Brücke.'}

Die Soldaten sehen dich an. Das ist deine erste Probe mit dieser Kompanie.`,
 ch:['Feuer halten. Nah herankommen lassen, dann aus dem Hinterhalt zuschlagen.','Zeynep, Feuer frei: zuerst die Fahrer.','Gar nicht schießen. Sie dürfen eure Stellungen nicht sehen.']},
a4:{ti:'Sarıçay',b:(st,fl)=>`${fl.firstWin?'Beide Fahrzeuge brennen. Zum ersten Mal hörst du in den Gräben jemanden lachen.':fl.hidden?'Die Fahrzeuge kommen bis zur Brücke und drehen um. Du weißt nicht, was sie gesehen haben.':'Die Fahrzeuge ziehen sich zurück. Die erste Begegnung endet unentschieden.'}

Gegen Morgen setzt sich Hızır neben dich. Nach langem Schweigen spricht er:

— Sie wollen wissen, was in Sarıçay war. Ich erzähle es Ihnen. Auf der Brücke waren dreihundert Zivilisten. Frauen, Kinder. Das Hauptquartier sagte: „Sprengen." Hauptmann Kaya hat nicht gesprengt. Die Zivilisten kamen hinüber, aber die feindlichen Panzer auch. Das Hauptquartier nannte uns „die Kompanie, die die Brücke verloren hat". Kaya wurde vor Gericht gestellt.

Er drückt die Zigarette aus.

— Diese Kompanie ist nicht verflucht, Herr Leutnant. Sie bezahlt für ihr Gewissen.`,
 ch:['„Kaya hat das Richtige getan."','„Befehl ist Befehl, Stabsfeldwebel. So wird es hier sein."','Sag nichts. Hör nur zu.']},
a5:{ti:'72 Stunden',b:(st,fl)=>`Im Morgengrauen knistert das Funkgerät. *Oberst Sezer*, Hauptquartier:

— Leutnant, hören Sie zu. Vaskars 4. Panzerdivision ist im Anmarsch. Vierzig Panzer, zwei Infanterieregimenter. Ihr Ziel ist Ihre Brücke.

Einen Moment Stille.

— Unsere Verstärkung kann in zweiundsiebzig Stunden dort sein. Bis dahin kommt kein einziger Panzer über diese Brücke. Wenn Sie sie nicht halten können, sprengen Sie sie. Verstanden?

— Verstanden, Herr Oberst.

— Noch etwas. Vor der Division zieht ein Flüchtlingstreck. Tausende Zivilisten. Sie marschieren auf Ihre Brücke zu.

Der Funk verstummt. Du und Hızır seht euch an. Ihr denkt beide dasselbe.

*Sarıçay.*`,
 ch:['Weiter']},
b1:{ti:'Vorbereitung',b:`Die Vorhut der Division wird bis Mittag hier sein. Du hast sechs Stunden und vierundsechzig Soldaten. Alles geht nicht.

Hızır liest die Liste vor:

— Die Gräben sind flach. Wir haben zwölf Panzerabwehrraketen. Zwei Kisten Minen. Im Dorf gibt es eine verlassene Tankstelle. Und der Professor hat eine Idee.

Emre meldet sich eifrig:

— Östlich der Brücke führt die Straße zwischen zwei Felsen hindurch. Wenn wir dort verminen, blockiert der erste Panzer die Straße, und die anderen stecken fest.`,
 ch:['Gräben vertiefen. Zuerst die eigenen Soldaten schützen.','Emres Plan: Minen zwischen den Felsen.','Treibstoff und Flaschen von der Tankstelle holen. Molotowcocktails bauen.']},
b2:{ti:'Mittag',b:(st,fl)=>`Um 12:10 Uhr schlägt die erste Granate im Fluss ein. Dann noch eine. Dann beginnt der Boden zu beben.

Sechs Panzer, dahinter Infanterie, aus dem Osten. ${fl.choke?'Sobald der erste Panzer zwischen die Felsen fährt, geht Emres Mine hoch. Der Panzer blockiert die Straße; die dahinter halten an.':fl.trench?'In den tiefen Gräben überstehen deine Soldaten den Beschuss ohne Verluste.':fl.molotov?'Die Flaschen sind bereit. Aber die Panzer sind noch nicht in Reichweite.':'Das Artilleriefeuer hämmert auf die Gräben.'}

Funker *Obergefreiter Can* schreit:

— Herr Leutnant, der vorderste Panzer ist dreihundert Meter vor der Brücke!`,
 ch:['Can und Emre umgehen über den Seitenweg und treffen den Panzer mit einer Rakete.','Zeynep schaltet die Offiziere aus. Ein führungsloser Angriff zerfällt.','Lass die Panzer herankommen und empfang sie mit Molotowcocktails.'],
 why:[null,null,'Du hast keine Molotowcocktails vorbereitet']},
b3:{ti:'Die Kugel',b:(st,fl)=>`${fl.canHurt?'Can wurde am Arm getroffen, aber der Panzer zog sich zurück. Der Angriff ist abgewehrt, zu einem hohen Preis.':'Der Angriff ist abgewehrt. Auf der Oststraße brennen zwei Panzer.'}

Am Nachmittag ein neues Problem: Aus dem zerstörten Dorf am gegenüberliegenden Hang feuert ein Scharfschütze. Du hast zwei Soldaten verloren. Niemand kann den Kopf aus dem Graben heben.

Zeynep robbt zu dir:

— Herr Leutnant, der gehört mir. Wenn es dunkel wird, gehe ich ins Dorf. Allein. Ich finde ihn.

Hızır runzelt die Stirn:

— Sie sollte nicht allein gehen.`,
 ch:['Lass Zeynep gehen. Sie ist die Beste.','Hızır geht mit ihr. Zwei Augenpaare sind besser als eins.','Riskier niemanden. Nebel werfen, Stellung wechseln.']},
b4:{ti:'Erste Lichter',b:(st,fl)=>`${fl.zeynepHero?'Um Mitternacht ein einzelner Schuss. Dann Zeyneps Stimme im Funk: „Erledigt." Die Kompanie nennt sie jetzt „Adler".':fl.zeynepHurt?'Sie bringen Zeynep mit einer Schulterwunde zurück. Den Scharfschützen hat sie nicht erwischt. Ihr Gewehr will sie niemand anderem geben.':fl.hizirHurt?'Der Scharfschütze ist ausgeschaltet, aber Hızır ist am Bein verwundet. „Ein Kratzer", sagt er. Ist es nicht.':'Die ganze Nacht feuert der Scharfschütze ab und zu.'}

02:00 Uhr. Auf der Straße im Osten tauchen Hunderte kleiner Lichter auf. Taschenlampen. Kerzen. Scheinwerfer.

Die Flüchtlinge kommen.

Als Erster erreicht ein alter Mann die Brücke, seinen Enkel auf dem Arm. Hinter ihm eine Menge. Alle blicken sich ängstlich um.

Hızır beugt sich zu deinem Ohr:

— Der Feind schmuggelt Leute unter sie, Herr Leutnant. Das macht er immer.`,
 ch:['Öffne die Brücke. Richte einen Kontrollpunkt ein und lass alle durch.','Öffne die Brücke, aber durchsuche jeden einzeln.','Sperr die Brücke. Du kannst das Risiko nicht eingehen.']},
c1:{ti:'18 Uhr',b:(st,fl)=>`${fl.spyCaught?'Bei der Durchsuchung habt ihr ein kleines Funkgerät im Mantelfutter eines Mannes gefunden. Ein Artilleriebeobachter. Er sollte die Koordinaten eurer Stellungen durchgeben.\n\n':''}${fl.closed?'Am Brückenkopf haben sich Tausende Menschen gestaut. Sie schreien, sie flehen. Deine Soldaten versuchen, dich nicht anzusehen.\n\n':''}Zweiter Tag, Mittag. Oberst Sezer am Funk, mit harter Stimme:

— Leutnant, die Hauptmacht der Division sammelt sich Ihnen gegenüber. Sie greifen heute Nacht an. Sprengen Sie die Brücke heute um 18 Uhr und ziehen Sie sich nach Westen zurück.

Du siehst auf die Uhr. Du rechnest den Treck durch. Um 18 Uhr werden noch mindestens zweitausend Menschen auf der Brücke sein.

Hızır sagt nichts. Er wartet nur. Er erinnert sich, was ein anderer Kommandeur vor einem Jahr an genau diesem Funkgerät getan hat.`,
 ch:['„Befehl verstanden, Herr Oberst."','„Ich brauche sechs Stunden mehr. Lassen Sie die Zivilisten hinüber, ich halte die Brücke."','Schalt das Funkgerät aus. „Verbindung abgerissen, Herr Oberst."']},
c2:{ti:'Zeit gewinnen',b:(st,fl)=>`${fl.extended?'Langes Schweigen. Dann Sezer: „Sechs Stunden. Keine Minute länger. Und wenn ein einziger Panzer durchkommt, folgen Sie Kaya."':fl.argued?'„Nein, Leutnant. 18 Uhr." Der Funk verstummt.':fl.defy?'Deine Soldaten sehen, was du getan hast. Hızır nickt. Etwas verändert sich in der Kompanie.':fl.obey?'Emre geht die Zünder prüfen. Hızır dreht dir den Rücken zu.':''}

Wie auch immer du dich entscheidest, du musst den Feind bremsen. Wenn die Division vorrückt, überrollt sie das Ende des Trecks.

Du siehst auf die Karte. Es gibt drei Möglichkeiten.`,
 ch:['Nachtangriff mit Hızır: die Tanklaster des Feindes in Brand setzen.','Emre sprengt den Pass im Osten und schließt ihn.','Mit den Lastwagen der Kompanie Flüchtlinge transportieren. Den Treck beschleunigen.']},
c3:{ti:'Auf der Brücke',b:(st,fl)=>`${fl.fuelHit?'Der Nachthimmel färbt sich orange. Die Tanklaster der Division brennen. Das hält sie mindestens einen Tag auf.':fl.pass?'Die Felsen zu beiden Seiten des Passes stürzen auf die Straße. Die Panzer müssen einen Umweg fahren.':fl.trucks?'Die Ladeflächen sind voller Kinder. Der Treck wird schneller.':'Der Angriff ist gescheitert. Drei Soldaten sind nicht zurückgekehrt.'}

${fl.spyCaught?'Die ganze Nacht feuert die feindliche Artillerie wahllos, ohne ein Ziel zu finden.':fl.closed?'Am Ende musst du die Brücke doch öffnen; die Menge war kurz davor, den Kontrollpunkt zu durchbrechen.':'Um Mitternacht trifft die feindliche Artillerie den Kontrollpunkt genau. Jemand hat die Koordinaten verraten. Es gibt Opfer unter Zivilisten und Soldaten.'}

17:40 Uhr. ${fl.extended?'Die verlängerte Frist läuft um Mitternacht ab.':'Noch zwanzig Minuten bis 18 Uhr.'}

Emre sitzt am Zünder. Seine Hände zittern. Auf der Brücke sind sechshundert Menschen; dahinter kommen noch Hunderte. Im Osten steigt der Staub der Panzer am Horizont auf.

— Erwarte Befehle, Herr Leutnant.`,
 ch:['„Sprengen."','„Warte. Wir halten die Brücke, bis der letzte Zivilist drüben ist."']},
d1:{ti:'Das Ostufer',b:(st,fl)=>`Der letzte Zivilist überquert die Brücke um 03:00 Uhr. Eine junge Frau mit einem Baby auf dem Arm. Sie dreht sich um, sieht deine Soldaten an und sagt nur: „Gott segne euch."

Dann greift die Division an.

Die ganze Nacht kämpft ihr am Ostufer. ${fl.fuelHit||fl.pass?'Der Feind kommt langsam und verstreut; die gewonnene Zeit zahlt sich aus.':'Der Feind kommt mit voller Wucht.'} Im Morgengrauen ist die Hälfte der Gräben zerstört und die Munition fast aufgebraucht.

Hızır kommt zu dir${fl.hizirHurt?', das Bein nachziehend':''}:

— Herr Leutnant. Im Dorf Gölbaşı hat der Feind ein Munitionslager. Zwanzig Wachen. Wenn wir heute Nacht gehen…`,
 ch:['Mit Hızır das Lager überfallen.','Die Brücke sprengen und nach Westen zurückziehen. Die Zivilisten sind gerettet; das genügt.','In Stellung bleiben. Jede Patrone zählen.']},
d2:{ti:'Die Wölfe',b:(st,fl)=>`${fl.depot?'Ihr kehrt aus dem Lager zurück, Kisten mit Raketen und Munition auf dem Rücken. Die Soldaten jubeln.':fl.hizirDead?'Hızır kehrt von dem Überfall nicht zurück. Zuletzt hast du ihn gesehen, als er zurückblieb, um dich und einen verwundeten Gefreiten zu decken. In seiner Tasche findest du einen Brief. Auf dem Umschlag ein einziges Wort: „Meinem Leutnant."\n\n„Kaya konnte ich nicht retten. Retten Sie sich. Diese Jungs sind nicht verflucht."':'Den ganzen Tag wiederholt der Feind den Angriff. Nach jedem Sturm stehen weniger Soldaten.'}

Zu Beginn der dritten Nacht versammeln sich die Soldaten ums Feuer. Ihr seid noch einundvierzig. Jemand beginnt, den alten Kompaniemarsch zu summen. Dann ein anderer.

Zum ersten Mal seit Sarıçay nennen sie sich bei ihrem alten Namen: *die Wölfe.*

Alle sehen dich an. Sie warten darauf, dass du etwas sagst.`,
 ch:['„Sarıçay haben andere über uns geschrieben. Steinbrück schreiben wir selbst."','„Wer gehen will, soll gehen. Ich werfe es niemandem vor."','Sag nichts. Stimm in den Marsch ein.']},
e1:{ti:'Die zweiundsiebzigste Stunde',b:(st,fl)=>`${fl.freeChoice?'Niemand geht. Ein Gefreiter sagt: „Wo soll ich denn hin, Herr Leutnant? Hier bin ich zu Hause."\n\n':''}Der letzte Morgen. Noch sechs Stunden bis zur Verstärkung.

Die Division sammelt sich ein letztes Mal: zwanzig Panzer, dahinter ein Infanterieregiment. Diesmal kommen alle gleichzeitig.

Emre hält den Zünder:

— Herr Leutnant, ich habe eine Idee. Wir lassen die Panzer auf die Brücke. Wenn sie genau in der Mitte sind, sprenge ich. Zwei nehmen wir mit in den Fluss, der Rest bleibt drüben stecken.

Can blickt vom Funkgerät auf:

— Aber das Hauptquartier sagt, wenn die Verstärkung kommt, braucht sie die Brücke für den Gegenangriff. Bleibt sie stehen, wenden wir den Krieg.

Zeynep lädt ihr Gewehr. Die letzte Entscheidung liegt bei dir.`,
 ch:['Die Brücke stehen lassen. Das Ostufer bis zur letzten Patrone verteidigen.','Emres Plan: die Panzer auf die Brücke locken und in der Mitte sprengen.','Jetzt sprengen und zurückziehen. Die verbliebenen Soldaten am Leben halten.']},
e2:{ti:'Staubwolke',b:(st,fl)=>`${fl.intact?'Vier Stunden lang haltet ihr das Ostende der Brücke. Ein Panzer schafft es bis zur Mitte des Bogens; Zeynep stoppt ihn mit einem einzigen Schuss durch den Sehschlitz des Fahrers. Die anderen stecken hinter dem brennenden Panzer fest.':'Als die ersten beiden Panzer die Mitte der Brücke erreichen, drückt Emre den Knopf. Zweihundert Jahre Stein versinken mit den Panzern im Fluss. Die Division am anderen Ufer kann nicht weiter.'}

09:12 Uhr. Aus dem Westen kommt ein Dröhnen. Zuerst Hubschrauber, dann eine lange Panzerkolonne.

Die Verstärkung ist da. Zweiundsiebzig Stunden sind vergangen.

Oberst Sezers Stimme kommt über Funk. Diesmal klingt sie anders:

— Leutnant… ist die Brücke noch Ihre?`,
 ch:['„Die Brücke gehört den Wölfen, Herr Oberst."']},
end_efsane:{b:(st,fl)=>`${fl.intact?'Die Verstärkung startet den Gegenangriff über die Brücke, die du gehalten hast. Innerhalb einer Woche wird Vaskars Division über die Grenze zurückgedrängt.':'Die Verstärkung setzt drei Tage später über eine von Emre entworfene Behelfsbrücke über. Steinbrück gibt es nicht mehr, die Division aber auch nicht.'}

Zwölftausend Menschen aus dem Flüchtlingstreck haben den Westen sicher erreicht. Die Zeitungen nennen sie „die Kinder von Steinbrück".

Einen Monat später findet in der Hauptstadt eine Zeremonie statt. An die Fahne der 3. Kompanie wird ein Band geknüpft. Dann tritt ein Offizier ans Pult und verliest eine lang erwartete Entscheidung: Das Urteil gegen Hauptmann Kaya ist aufgehoben. Die Akte Sarıçay wird neu aufgerollt.

${fl.hizirDead?'Hızırs Brief trägst du in der Tasche. Bei der Zeremonie hältst du an seiner Stelle die Fahne.':'Hızır hält bei der Zeremonie die Fahne. Er dreht sich zu dir und zwinkert. Zum ersten Mal seit dreißig Jahren.'}

Der Rest der Armee hat jetzt einen neuen Namen für die Kompanie.

*Die Legendäre Kompanie.*`},
end_sonduras:{b:(st,fl)=>`Der letzte Sturm verschlingt das Ostende der Brücke. Eine Explosion wirft dich zu Boden. Der Himmel dreht sich, die Geräusche entfernen sich.

Das Letzte, was du hörst, ist Emres Schrei und das Donnern der einstürzenden Brückensteine.

Die Verstärkung trifft zwei Stunden später ein. Die Brücke gibt es nicht mehr, aber die Division ist nicht durchgekommen. Am Westufer leben nicht einundvierzig, sondern neunzehn Wölfe.

Sie begraben dich auf einem kleinen Hügel am Fluss. ${fl.hizirDead?'Neben Hızır.':'Hızır steht eine Stunde lang reglos an deinem Grab.'} Mit eigenen Händen meißeln die Soldaten einen Satz in den Grabstein:

*„Sie hielten uns für verflucht. Er glaubte an uns."*

Zwölftausend Menschen aus dem Flüchtlingstreck wurden gerettet. Keiner von ihnen kennt deinen Namen. Aber jedes Jahr an diesem Tag legt jemand Blumen auf den Hügel.`},
end_geri:{b:(st,fl)=>`Emre drückt den Knopf. Steinbrück stürzt mit dumpfem Donnern in den Fluss. Die Zivilisten waren längst drüben.

Ihr zieht euch nach Westen zurück. Hinter euch hält die Division am Ufer; ohne Brücke kommt sie nicht weiter. Aber auch der Übergang für einen Gegenangriff ist verloren. Der Krieg wird sich über Monate hinziehen.

Im Bericht des Hauptquartiers steht ein Satz: „Die 3. Kompanie hat ihre Stellung vor Ablauf der befohlenen Frist geräumt."

Die Kompanie ist wieder „verflucht". Aber du weißt: Diesmal wurde niemand zurückgelassen. Weder Zivilisten noch Soldaten.

${fl.hizirDead?'Hızırs Brief steckt in deiner Tasche.':'Hızır geht neben dir. „Kaya hätte es genauso gemacht", sagt er. Ob das gut oder schlecht ist, sagt er nicht.'}

*Eine Legende seid ihr nicht geworden. Aber ihr lebt.*`},
end_kul:{b:(st,fl)=>`Emre zögert einen Moment. Dann schließt er die Augen und drückt den Knopf.

Noch Stunden später hörst du dieses Geräusch.

Die Division bleibt auf der anderen Flussseite. Oberst Sezer gratuliert dir über Funk. Er sagt, der Auftrag sei erfüllt. Im Bericht werden die zivilen Opfer in einer einzigen Zeile erwähnt.

In dieser Nacht verschwindet Emre aus der Kompanie. Drei Tage später finden sie ihn am Ufer sitzend, vor den Trümmern der Brücke.

${fl.strict?'Hızır nennt dich nie wieder „Herr Leutnant". Nur noch „Kommandant".':'Hızır sagt nur einen Satz zu dir: „Kaya hat das nicht getan. Sie schon."'}

Ein Jahr später kommt ein neuer Leutnant zur Kompanie. Die Soldaten spielen Karten; niemand blickt auf.

*Die Kompanie ist noch immer verflucht. Und jetzt bist du der Grund.*`},
end_dagilma:{b:`Eines Morgens wachst du auf, und die Hälfte der Gräben ist leer.

Die Soldaten sind nachts leise gegangen. Manche nach Westen, manche wer weiß wohin. Die Übrigen sehen dich nicht einmal an.

Hızır kommt ein letztes Mal zu dir:

— Sie konnten ihnen keinen Grund geben, Herr Leutnant. Niemand stirbt für etwas, woran er nicht glaubt.

Am Mittag erreicht die Division die Brücke. Emre drückt den Zünder, aber zu spät. Drei Panzer sind schon drüben.

Das Kriegsgericht dauert einen Monat. Auf dem Aktendeckel steht ein vertrauter Titel: *3. Kompanie.*

*Der Fluch hat wieder gesiegt.*`}
}};
})();
