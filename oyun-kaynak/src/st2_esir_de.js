/* ESİR · deutsche Ebene (Logik in st2_esir.js) */
(function(){
TALE_DE.esir={
meta:{ti:'Gefangen',genre:'Überleben · Flucht',sub:'Jemand hat euch verraten. Und er ist ganz nah.',
 pitch:'Dein Trupp gerät bei einer Nachtaufklärung in eine Falle und wird gefangen genommen. Der Verhörer kennt eure Namen, eure Familien, eure Route. Der Pilot, der euch in der Zelle hilft, weiß zu viel. Ein Abwasserkanal, vier Minuten Dunkelheit und ein eiskalter Fluss. Du entscheidest, wem du vertraust.',
 chapters:[{ti:'Hinterhalt',sub:'Ein leerer Konvoi und ein bekanntes Rufzeichen'},{ti:'Verhör',sub:'Rehns höfliche Fragen'},{ti:'Der Plan',sub:'Vier Minuten Dunkelheit'},{ti:'Flucht',sub:'Kanal und Suchscheinwerfer'},{ti:'Schwarzwasser',sub:'Die letzten hundert Meter'}],
 statDefs:[['saglik','Gesundheit','var(--green)'],['moral','Moral','var(--acc)'],['bag','Zusammenhalt','var(--blue)']]},
medal:'Medaille des eisernen Willens',
end:{eve:'Heimkehr',bedel:'Der Preis',kirli:'Schmutzige Freiheit',anlasma:'Rehns Angebot',karanlik:'Dunkelheit'},
scenes:{
p1:{ti:'02:40',b:`Du bist am Fuß des Adlerkamms. Bis zur Grenze sind es sechshundert Meter, und die Nacht ist so still, dass du deinen eigenen Atem hörst.

Der Auftrag ist einfach: das Tal hinter dem Kamm beobachten, Fahrzeuge zählen, vor Sonnenaufgang zurück sein. Feindkontakt ist streng verboten.

Hinter dir zwei Männer. *Obergefreiter Selim Kara* ist seit sechzehn Jahren Soldat; in seiner Tasche trägt er eine Zeichnung seiner Tochter Elif. *Gefreiter Mert Aydın* ist zwanzig, Funker, und das ist sein erster Nachteinsatz.

Selim beugt sich zu dir und flüstert:

— Feldwebel, die Vögel sind verstummt. Um diese Zeit singen sie sonst immer.

Es gibt zwei Wege. Das Bachbett ist verdeckt, aber langsam. Der Kammweg ist schnell, aber im Mondlicht bist du ungeschützt.`,
 ch:['Durch das Bachbett vorrücken. Langsam, aber unsichtbar.','Den Kammweg nehmen. Früh da, früh zurück.','Selims Instinkt vertrauen: zehn Minuten warten und lauschen.']},
p2:{ti:'Leerer Konvoi',b:(st,fl)=>`${fl.waited?'Zehn Minuten lang bewegt sich nichts. Dann springt in der Ferne ein Motor an. Selim nickt: Er hatte recht.\n\n':''}Als ihr den Beobachtungspunkt erreicht, stehen zwölf Lastwagen im Tal. Motoren laufen, Scheinwerfer brennen.

Aber durch das Fernglas bemerkst du etwas Seltsames: Die Ladeflächen sind leer. In den Kabinen sitzt niemand. Als hätte man die Lastwagen dort aufgereiht, damit jemand sie sieht.

Mert ist kreidebleich. Er hält seinen Kopfhörer und flüstert:

— Feldwebel… jemand hat auf unserer Frequenz gesprochen. Er hat unser Rufzeichen gesagt. *Adler-3.* Sie wissen, wer wir sind.

Das ist ein Köder. Und sie wissen, dass ihr hier seid.`,
 ch:['Sofort zurückziehen. Nichts anfassen, einfach weg.','Eine kurze Warnung an das Hauptquartier: „Die Route ist verraten."','Die Lastwagen als Beweis fotografieren.']},
p3:{ti:'Licht',b:(st,fl)=>`${fl.warned?'Deine Warnung erreicht das Hauptquartier. Gerade als das „Verstanden" zurückkommt, wird der Himmel weiß.':fl.photo?'Als du das letzte Foto machst, trifft dich ein Licht ins Gesicht. Nicht dein Blitz. Ihre Leuchtrakete.':'Du hast kaum zehn Schritte gemacht, als der Himmel weiß wird.'}

Drei Leuchtraketen steigen gleichzeitig auf, und die Nacht wird zum Tag. ${fl.route==='dere'?'Ihr steht im Wasser des Bachbetts; deine Stiefel sind schwer, du kannst nicht rennen.':fl.route==='sirt'?'Ihr seid oben auf dem Kamm; kein einziger Felsen, hinter dem ihr euch verstecken könntet.':'Ihr seid am Fuß der Felsen; euer Warten hat euch ein paar Meter Deckung verschafft.'}

Links eröffnet ein Maschinengewehr das Feuer. Die Kugeln fliegen über eure Köpfe. Sie schießen nicht, um zu treffen, sondern um euch am Boden festzunageln.

*Sie wollen euch lebend.*

Selim hält sich die Schulter: ein Streifschuss. Mert liegt flach auf dem Boden, das Funkgerät an die Brust gepresst. Du hast drei Sekunden.`,
 ch:['Schick die beiden zu den Felsen und halte den Feind mit deinem Feuer auf.','Gemeinsam zu den Felsen kriechen.','Waffe weg, Hände hoch. Hier zu sterben hat keinen Sinn.']},
p4:{ti:'Der Sack',b:(st,fl)=>`${fl.surrender?'Sobald du die Hände hebst, hört das Feuer auf. Als hätten sie darauf gewartet.':fl.covered?'Du schießt, bis dein Magazin leer ist. Selim und Mert erreichen die Felsen, aber auch dahinter warten sie. Jemand schlägt dir den Gewehrkolben gegen die Schläfe.':'Ihr erreicht die Felsen, doch dahinter wartet ein Trupp mit Hunden. Es gibt keinen Ausweg.'}

Mehr als zwanzig Soldaten. Hunde. Nachtsichtgeräte. Das war keine zufällige Patrouille. Das war eine Falle, wochenlang vorbereitet.

Sie ziehen dir einen groben Sack über den Kopf. Du wirst auf die Ladefläche eines Lastwagens geworfen. Neben dir Selims rasselnder Atem. ${fl.mertHurt?'Mert wurde ins Bein getroffen und stöhnt mit zusammengebissenen Zähnen.':'Mert zittert, aber er gibt keinen Laut von sich.'}

Der Lastwagen fährt an. Dir bleibt nur eines: Zeit. Diese Fahrt wird lang.`,
 ch:['Flüstere Mert zu: „Egal was sie fragen, sag nur deinen Namen."','Zähl die Kurven des Lastwagens und merk dir die Route.','Finde Selims Wunde und drück darauf, um die Blutung zu stoppen.']},
p5:{ti:'Ich habe euch erwartet',b:(st,fl)=>`${fl.mapKnow?'Links, links, eine lange Gerade, das Geräusch einer Brücke, rechts. Vierzig Minuten. Du brennst dir alles ins Gedächtnis.\n\n':''}Als der Sack heruntergezogen wird, sitzt du unter einer nackten Glühbirne. Dir gegenüber ein Mann mit Brille in gebügelter Uniform. Seine Stimme ist sanft, fast höflich.

— Ich bin Major Rehn. Willkommen.

Er schlägt die Akte vor sich auf und liest, ohne hinzusehen:

— Feldwebel. Obergefreiter Selim Kara. Gefreiter Mert Aydın, Funker, erster Einsatz. Obergefreiter… Ihre Elif ist dieses Jahr eingeschult worden, nicht wahr?

Selim stockt der Atem.

Rehn lächelt:

— Seien Sie nicht überrascht. Ich kannte Ihre Namen zwei Tage bevor Sie aufgebrochen sind. Jemand hat Sie mir verkauft, Feldwebel. Und diese Person ist Ihnen gerade sehr nah.

Die Tür geht auf. Man schleift dich in einen dunklen Gang.`,
 ch:['Weiter']},
k1:{ti:'Baracke 4',b:(st,fl)=>`Lager Karataş. Eine Baracke mit Steinwänden, ein kleines vergittertes Fenster knapp unter der Decke.

Drinnen ist noch jemand: ein bärtiger Mann um die vierzig, aber kräftig. Er streckt dir die Hand entgegen.

— Hauptmann Arda Tekin. Pilot. Vor drei Wochen abgeschossen. Willkommen… auch wenn hier niemand willkommen ist.

Er holt ein Stück Brot aus der Tasche und gibt es Mert. Er erklärt euch das Lager: wann die Wachen wechseln, wer hart ist, wer alt und müde.

Aber manches entgeht dir nicht. Ein Mann, der seit drei Wochen gefangen ist, hat saubere Fingernägel. Seine Socken sind neu. Und er hat Brot in der Hand; hier hebt niemand Brot auf, man isst es sofort.

${fl.selimOK?'Selims Blutung hat aufgehört, aber er hat Fieber.':'Selims Wunde nässt immer noch. Sein Gesicht ist aschgrau.'}`,
 ch:['Vertrau Arda. Erzähl ihm, wer ihr seid und wie ihr gefangen wurdet.','Sei höflich, aber sag wenig. Beobachte Arda.','Zuerst Selim. Zerreiß dein Hemd und verbinde seine Wunde.']},
k2:{ti:'Die Lampe',b:(st,fl)=>`Um Mitternacht holen sie dich. Dieselbe Glühbirne, dieselbe höfliche Stimme.

Rehn legt dir eine Karte hin.

— Sie haben das Munitionsdepot Ihres Bataillons verlegt. Wo ist das neue? Nur eine Markierung. Dafür bringe ich Obergefreiten Selim heute Nacht zu einem Chirurgen. ${fl.selimOK?'Seine Wunde ist sauber, aber das Fieber steigt. Eine Infektion würde ihn in einer Woche töten.':'Seine Wunde hat sich entzündet. Ohne Operation verliert er das Bein, vielleicht das Leben.'}

${fl.toldArda?'Dann fügt er hinzu: „Sie haben Ihrem Freund erzählt, dass Sie die Route von Adler-3 sehr gut kannten. Also kennen Sie auch das Depot."\n\nDir gefriert das Blut. Das hast du nur Arda erzählt.':'Er wartet. Er legt den Stift auf die Karte.'}`,
 ch:['Verweigere. „Name, Dienstgrad, Personenkennziffer. Sonst nichts."','Markiere einen falschen Ort. Es muss glaubwürdig sein.','Zeig den echten Ort. Selims Leben ist mehr wert als ein Depot.']},
k3:{ti:'Der alte Wächter',b:(st,fl)=>`${fl.traitor?'Sie holen Selim in dieser Nacht und bringen ihn am Morgen mit verbundenem Bein zurück. Er braucht nicht lange, um zu erraten, wofür sein Leben eingetauscht wurde. Er sieht dich nie wieder an.':fl.fakeIntel?'Zwei Tage später herrscht Unruhe im Lager. Rehns Truppen haben das Tal gestürmt, das du markiert hast, und es leer vorgefunden. Am selben Nachmittag wird Arda zum Verhör gerufen. Eine Stunde später kommt er zurück. Kein Kratzer im Gesicht.':fl.lieCaught?'Er hat deine Lüge sofort durchschaut. Zwei Tage hielten sie dich in einer dunklen Zelle. Als du zurückkommst, reicht dir Arda ein Stück Brot und sagt: „Hättest du es ihm doch gesagt."':'Am Morgen werfen sie dich zurück in die Baracke. Deine Rippen schmerzen. Selims Fieber steigt, und nachts murmelt er Elifs Namen.'}

In dieser Nacht öffnet sich die Klappe in der Tür. Der alte Wächter *Tobas* reicht eine Feldflasche Wasser herein. Er ist gut sechzig; seine Hände zittern.

— Mein Sohn war auch in Gefangenschaft, auf eurer Seite, vor vier Jahren. Als er zurückkam, sagte er zu mir: „Sie haben mich wie einen Menschen behandelt."

Er schaltet seine Taschenlampe aus und wartet.`,
 ch:['Bitte Tobas um Hilfe: „Eine Nacht, eine Tür. Den Rest machen wir."','Bitte um Medikamente für Selim. Zuerst muss er überleben.','Bedank dich, aber bitte um nichts. Du kannst niemandem trauen.']},
m1:{ti:'Ardas Plan',b:(st,fl)=>`Eine Woche später holt Arda euch in eine Ecke der Baracke und senkt die Stimme.

— Unter der Küche verläuft ein alter Regenwasserkanal. Donnerstagnacht kommt der Versorgungslaster. Während der Generator betankt wird, geht das Licht für vier Minuten aus. Vier Minuten, meine Herren. Der Kanal mündet in den Bach außerhalb des Zauns.

Merts Augen leuchten. Selim dagegen sieht Arda lange an und wendet sich dann an dich:

— Wie erfährt ein Pilot das alles in drei Wochen, Feldwebel?

${fl.fakeIntel?'Du erinnerst dich an jenen Tag: Arda kam ohne einen Kratzer aus dem Verhör zurück.':''}${fl.toldArda?'Du erinnerst dich an Rehns Worte: Von der Route von Adler-3 hast du nur Arda erzählt.':''}${fl.clue1?'Saubere Fingernägel. Neue Socken. Aufgehobenes Brot.':''}`,
 ch:['Der Plan ist gut. Ihr flieht mit Arda am Donnerstagabend.','Lass Arda außen vor. Nur ihr drei kennt Tag und Uhrzeit.','Teste Arda: Sag ihm Donnerstag, aber geht am Dienstagabend.'],
 why:[null,null,'Du hast keinen Hinweis, um Arda zu verdächtigen']},
m2:{ti:'Der Draht',b:`Am Eingang des Kanals ist ein rostiges Gitter, und es ist abgeschlossen. Um das Schloss zu knacken, braucht man einen dünnen, festen Draht. Solchen Draht gibt es nur in der Werkstatt, wo ihr täglich zwei Stunden Zwangsarbeit leistet.

Mert meldet sich sofort:

— Ich hole ihn, Feldwebel. Mich verdächtigt keiner.

Selim schüttelt den Kopf:

— Verheiz den Jungen nicht.`,
 ch:['Lass Mert gehen. Er ist jung und schnell.','Hol den Draht selbst. Das Risiko sollte deins sein.','Frag Tobas. Den alten Wächter durchsucht niemand.'],
 why:[null,null,'Tobas vertraut dir noch nicht genug']},
m3:{ti:'Letztes Verhör',b:(st,fl)=>`${fl.mertBeaten?'Sie haben Mert in der Werkstatt erwischt. Den Draht fanden sie nicht, aber er konnte zwei Tage nicht gehen. Jetzt müsst ihr das Schloss mit einem angeschliffenen Löffel öffnen, und das dauert viel länger.\n\n':fl.wire?'Der Draht liegt unter dem Brett von Selims Pritsche. Jedes Mal, wenn du die Hand ausstreckst, prüfst du, ob er noch da ist.\n\n':'Du hast den Draht nicht bekommen. Ihr müsst das Schloss mit einem angeschliffenen Löffel öffnen.\n\n'}In der Nacht vor der Flucht lässt Rehn dich noch einmal holen. Diesmal keine Glühbirne, keine Karte. Nur ein Stuhl und ein Glas Tee.

— Bald gibt es einen Gefangenenaustausch, Feldwebel. Die Liste schreibe ich. Lesen Sie vor der Kamera eine kurze Erklärung, „Eure Kommandeure haben diesen Krieg begonnen", und morgen früh sind Sie zu Hause.

Er schiebt dir das Teeglas hin.

— Oder… planen Sie etwas? Sagen Sie es, und niemand wird bestraft.`,
 ch:['Streite es ab, ohne mit der Wimper zu zucken.','Willige ein, die Erklärung zu lesen. Nach Hause zu kommen ist wichtiger als alles.','Frag ihn nach Arda: „Nennen Sie mir doch den Namen des Piloten, der Ihnen Informationen bringt."'],
 why:[null,null,'Du hast nicht genug Beweise gegen Arda']},
e1:{ti:'Vier Minuten',b:(st,fl)=>`${fl.shook?'Rehn hatte kurz innegehalten; er nahm die Brille ab, putzte sie und sagte: „Welcher Pilot?" Diese Pause hat dir alles verraten.\n\n':''}${fl.test?'Dienstagnacht. Arda wartet auf Donnerstag; Rehn vermutlich auch.':fl.planArda?'Donnerstagnacht. Arda ist neben dir, aufgeregt. Vielleicht zu aufgeregt.':'Nacht. Arda schläft, oder tut so. Ihr drei seid auf den Beinen.'}

Im Hof hustet der Generator, dann verstummt er. Das Lager versinkt in völliger Dunkelheit.

${fl.tobas?'Die Barackentür klickt. Tobas hat das Schloss offen gelassen.':fl.wire?'Du schiebst den Draht ins Schloss. Eins, zwei, drei… Klick.':'Du stocherst mit dem Löffel im Schloss. Die Sekunden verrinnen. Eine Minute… anderthalb…'}`,
 ch:['Lauft zur Küche. Dort beginnt der Kanal.']},
e2:{ti:'Der Kanal',b:(st,fl)=>`Das Gitter geht auf. Drinnen hüfthohes, kaltes, stinkendes Wasser. Die Decke ist so niedrig, dass dein Rücken über den Stein schrammt.

${fl.selimSaved||fl.meds?'Selims Bein wurde behandelt, aber er hinkt noch.':fl.selimWorse?'Selims Bein ist geschwollen und er hat Fieber. Bei jedem Schritt beißt er die Zähne zusammen; allein schafft er keine hundert Meter.':'Selims Bein bremst ihn.'} ${fl.mertHurt||fl.mertBeaten?'Auch Mert hinkt.':''}

Der Kanal ist hundertachtzig Meter lang. In drei Minuten geht das Licht wieder an.

Selim bleibt stehen und dreht sich zu dir um:

— Feldwebel. Lasst mich hier. Ihr kommt raus und holt dann Hilfe.`,
 ch:['„Niemand bleibt zurück." Nimm Selim auf den Rücken.','Tragt Selim gemeinsam, Mert und du.','Nimm Selims Angebot an. Ihr kommt zurück… vielleicht.']},
e3:{ti:'Der Ausgang',b:(st,fl)=>fl.planArda?`Kaum steckst du den Kopf aus dem Kanal, flammen zwei Suchscheinwerfer gleichzeitig auf.

Außerhalb des Zauns, genau am Ausgang, warten zehn Soldaten. Aus dem Lautsprecher kommt Rehns höfliche Stimme:

— Glückwunsch, Feldwebel. Pünktlich auf die Minute.

Arda tritt einen Schritt zurück. Er hebt nicht einmal die Hände. Einer der Soldaten bietet ihm eine Zigarette an.

— Es tut mir leid, sagt Arda. Wirklich. Aber ich will nach Hause.

Alles passt in eine einzige Sekunde.`:fl.test?`Ihr kommt aus dem Kanal in den Bach. Niemand weit und breit.

In der Ferne, am anderen Ende des Lagers, fällt dir etwas auf: am Nordtor, wo der Hinterhalt am Donnerstag stattfinden sollte, warten Suchscheinwerfer auf einem Lastwagen. Die Falle war bereit. Aber für die falsche Nacht.

Arda war tatsächlich der Spitzel. Und jetzt schützt euch seine Lüge.

Zum ersten Mal erscheint ein Lächeln auf Merts Gesicht.`:`Ihr kommt aus dem Kanal in den Bach. Im selben Moment heulen die Sirenen des Lagers los.

Arda muss die leeren Pritschen bemerkt haben. Oder es Rehn gesagt haben. Hundegebell breitet sich in der Nacht aus.

Aber der Ausgang ist frei. Ihr habt zehn Minuten Vorsprung.`,
 ch:['Stürz dich auf Arda und nimm ihn als Geisel.','Tauch zurück in den dunklen Kanal und flieh durch einen anderen Arm.','Lauft in den Wald. Ohne anzuhalten.']},
e4:{ti:'Der Wald',b:(st,fl)=>`${fl.hostage?'Du legst den Arm um Ardas Hals. Die Soldaten können nicht schießen; Rehn will seinen Mann nicht verlieren. Mit ihm als Schild weicht ihr bis in den Wald zurück. Zwischen den Bäumen stößt du ihn zu Boden. Er schluchzt.\n\n':''}Im Wald ist es stockfinster. ${fl.test?'Hinter euch kein Laut; euer Fehlen wird bis zum Morgen niemandem auffallen.':'Hinter euch sind die Hunde, und sie kommen näher.'}

${fl.mapKnow?'Du erinnerst dich an die Lastwagenfahrt: das Geräusch der Brücke, dann die lange Gerade. Der Fluss Schwarzwasser liegt im Süden, höchstens sechs Kilometer entfernt.':'Du weißt nicht, wo der Fluss ist. Es gibt nur die Sterne.'}`,
 ch:['Nehmt die Abkürzung über den alten Dorfweg.','Umgeht es durch den tiefen Wald. Langsam, aber sicher.','Steigt in den Bach und lauft im Wasser. Die Hunde sollen die Spur verlieren.']},
f1:{ti:'Schwarzwasser',b:(st,fl)=>`Im Morgengrauen erreicht ihr den Fluss. Das Schwarzwasser ist vom Schmelzwasser angeschwollen, reißend und eiskalt. Das andere Ufer ist hundert Meter entfernt. Dort ist euer Land.

Hundert Meter rechts gibt es eine Brücke. An ihrem Anfang ein Wachhäuschen und zwei Soldaten.

${fl.patrol?'Hinter euch, zwischen den Bäumen, blinken die Lampen einer Patrouille. Sie haben euch gesehen.':'Hinter euch ist vorerst niemand.'} ${fl.leftSelim?'Mert hat kein Wort gesagt, seit ihr Selim im Kanal zurückgelassen habt.':'Selim lehnt an einem Baum, sein Bein zittert. In dieser Strömung kann er nicht schwimmen.'}

Mert zieht etwas aus der Tasche: eine rote Signalrakete, die er im Lager gestohlen hat.`,
 ch:['Bindet eure Gürtel zusammen und schwimmt gemeinsam hinüber.','Stürmt den Wachposten an der Brücke.','Schieß die Rakete zum anderen Ufer. Unsere Leute sollen sie sehen.']},
f2:{ti:'Die letzten Meter',b:(st,fl)=>`${fl.swam?'Die Strömung reißt euch flussabwärts. Selims Gürtel rutscht dir aus den Händen, und du packst ihn noch einmal. Endlich berühren deine Knie den Schlamm.':fl.bridge?'Schnell und lautlos. Die beiden Wachen lassen die Waffen fallen. Ihr rennt über die Brücke, eure Stiefel hallen auf den Planken.':fl.flare?'Das rote Licht zerplatzt am Himmel. Eine Minute später bringt ein Maschinengewehr am anderen Ufer das Wachhäuschen zum Schweigen, und ein Boot wird zu Wasser gelassen.':fl.flareFail?'Die Rakete fällt ins Wasser und erlischt. Die Soldaten am Posten drehen die Köpfe. Es bleibt nur noch Rennen.':'Die Strömung ist stärker, als du dachtest.'}

${fl.lost?'Etwas geht schief. Eine Hand packt deinen Fuß und lässt dann los.':'Jemand ruft vom anderen Ufer: „Wer da?"\n\nDu versuchst zu antworten, aber es kommt kein Ton. Schließlich ruft Mert:\n\n— Adler-3! Adler-3 ist zu Hause!'}`,
 ch:['Weiter']},
end_eve:{b:(st,fl)=>`Ihr alle drei lebt.

Eine Woche später wacht Selim im Militärkrankenhaus nach der Operation auf, die sein Bein rettet. Elif kommt mit einem Strauß Wildblumen und klettert auf das Bett ihres Vaters. Selim sieht dich an und nickt nur. Das genügt.

Mert schreibt jedes Detail in seinen Bericht: die Frequenz, das Rufzeichen, die leeren Lastwagen. ${fl.photo?'Deine Fotos schlagen im Hauptquartier ein wie eine Bombe.':''} Zwei Wochen später wird ein Fernmeldeoffizier im Hauptquartier verhaftet. Er hatte Adler-3 verkauft.

${fl.hostage?'Arda Tekin wird bei einem Gefangenenaustausch zurückgegeben und verhaftet. Vor Gericht sagt er, Rehn habe ihm „den Weg nach Hause" versprochen.':fl.test?'Du bist es, der in den Bericht schreibt, dass Arda Tekin der Spitzel war. Neben seinem Namen auf der Lagerliste wird ein Vermerk eingetragen.':'Von Arda Tekin hörst du nie wieder.'}

Als man dir bei der Zeremonie die Medaille ansteckt, denkst du nur an eines: das eiskalte Wasser des Schwarzwassers und die Stimme vom anderen Ufer.

*Niemand wurde zurückgelassen.*`},
end_bedel:{b:(st,fl)=>`Du kletterst ans andere Ufer. ${fl.leftSelim?'Aber Selim ist nicht bei dir.':'Aber einer fehlt.'}

${fl.leftSelim?'Einen Monat später taucht Selims Name auf einer Austauschliste auf. Man hat ihn im Kanal gefasst. Er hat sein Bein verloren. Beim Austausch treffen sich eure Blicke, und er sagt nichts.':'Die Strömung hat euch Selim genommen. Seine Leiche wurde drei Tage später am Mühlwehr eines Dorfes flussabwärts gefunden. In seiner Tasche, durchnässt und zerfallen, eine Zeichnung von Elif.'}

Mert sagt nie etwas zu dir. Aber er beantragt, seinen nächsten Einsatz mit einem anderen Trupp zu machen.

Die Berichte enthüllen, wer Adler-3 verkauft hat. Der Gerechtigkeit wird Genüge getan. Aber jede Nacht träumst du denselben Traum: eine verlorene Hand, ein Kanal, dunkles Wasser.

*Du hast überlebt. Den Preis zahlst du jeden Tag.*`},
end_kirli:{b:(st,fl)=>`Du kommst nach Hause. Aber man empfängt dich nicht wie einen Helden.

Zwei Tage vor eurer Flucht traf die Artillerie Vaskars das neue Munitionsdepot des Bataillons. Den Ort, den du Rehn markiert hattest. Vier Soldaten starben.

Rehn verheimlichte nicht, woher die Information kam; bei den Austauschverhandlungen legte er deine unterschriebene Erklärung auf den Tisch.

Vor dem Kriegsgericht tritt Selim in den Zeugenstand. Er weiß, was die Operation gekostet hat, die sein Bein rettete. Er spricht, ohne dich anzusehen:

— Der Feldwebel hat es getan, um mein Leben zu retten. Aber ich hätte das nie gewollt.

*Selim hat überlebt. Vier Familien trauern. Du bist der Grund für beides.*`},
end_anlasma:{b:(st,fl)=>`Das rote Licht der Kamera geht an. Du liest die Sätze auf dem Papier vor dir. Deine Stimme zittert nicht; das macht dir am meisten Angst.

Am nächsten Morgen findet ein Gefangenenaustausch statt. Auf der Liste steht nur dein Name.

Selim und Mert bleiben im Lager. Dein Video läuft eine Woche lang jede Stunde im Staatsfernsehen von Vaskar.

Zu Hause wartet niemand auf dich. Nur ein Umschlag: deine Entlassung aus der Armee.

Sechs Monate später kommt ein Brief von Mert, der bei einem Austausch zurückkam. Ein einziger Satz:

*„Selim ist im Kanal gestorben. Er hat versucht zu fliehen. Er bat mich, dir zu sagen: Pass auf Elif auf."*`},
end_karanlik:{b:(st,fl)=>`${st.saglik<=0?'Dein Körper kann nicht mehr. Deine Knie geben nach, und der Boden kommt deinem Gesicht entgegen.':'Der dunkle Arm des Kanals endet an einer Mauer. Hinter dir kommen die Lampen näher.'}

Als du die Augen öffnest, bist du wieder in Karataş. Diesmal nicht in der Baracke, sondern in einer fensterlosen Einzelzelle.

Rehn steht in der Tür.

— Sie werden es nicht noch einmal versuchen, Feldwebel. Das wissen wir beide.

Aus Wochen werden Monate. Selim und Mert siehst du nie wieder.

Eines Tages schiebt sich eine Feldflasche Wasser durch die Klappe. Tobas.

— Wenn der Krieg vorbei ist, sagt er. Halte durch. Kriege enden irgendwann.

*Das ist nicht das Ende der Geschichte. Aber für dich beginnt eine andere.*`}
}};
})();
