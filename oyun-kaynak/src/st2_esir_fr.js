/* ESİR · couche française (la logique est dans st2_esir.js) */
(function(){
TALE_FR.esir={
meta:{ti:'Captif',genre:'Survie · Évasion',sub:'Quelqu\'un vous a vendus. Et il est tout proche.',
 pitch:'Ton équipe tombe dans un piège lors d\'une reconnaissance de nuit et se fait capturer. L\'interrogateur connaît vos noms, vos familles, votre itinéraire. Le pilote qui vous aide dans la cellule en sait trop. Un égout, quatre minutes d\'obscurité et une rivière glacée. À toi de décider à qui faire confiance.',
 chapters:[{ti:'Embuscade',sub:'Un convoi vide et un indicatif connu'},{ti:'Interrogatoire',sub:'Les questions polies de Rehn'},{ti:'Le plan',sub:'Quatre minutes de noir'},{ti:'Évasion',sub:'L\'égout et les projecteurs'},{ti:'Eau Noire',sub:'Les cent derniers mètres'}],
 statDefs:[['saglik','Santé','var(--green)'],['moral','Moral','var(--acc)'],['bag','Cohésion','var(--blue)']]},
medal:'Médaille de la Volonté de fer',
end:{eve:'Retour au pays',bedel:'Le prix',kirli:'Liberté souillée',anlasma:'L\'offre de Rehn',karanlik:'Ténèbres'},
scenes:{
p1:{ti:'02 h 40',b:`Tu es au pied de la Crête de l'Aigle. La frontière est à six cents mètres et la nuit est si calme que tu entends ta propre respiration.

La mission est simple : observer la vallée derrière la crête, compter les véhicules, rentrer avant l'aube. Tout engagement est strictement interdit.

Deux hommes te suivent. Le *caporal Selim Kara* a seize ans de service ; il garde dans sa poche un dessin de sa fille Elif. Le *soldat Mert Aydın* a vingt ans, c'est l'opérateur radio, et c'est sa première mission de nuit.

Selim se penche et murmure :

— Sergent, les oiseaux se sont tus. À cette heure-ci, ils chantent toujours.

Deux chemins s'offrent à toi. Le lit du ruisseau est caché mais lent. Le sentier de crête est rapide, mais à découvert sous la lune.`,
 ch:['Avance par le lit du ruisseau. Lent mais invisible.','Prends le sentier de crête. Arriver tôt, repartir tôt.','Fais confiance à l\'instinct de Selim : attendez dix minutes en écoutant.']},
p2:{ti:'Convoi vide',b:(st,fl)=>`${fl.waited?'Pendant dix minutes, rien ne bouge. Puis, au loin, un moteur démarre. Selim hoche la tête : il avait raison.\n\n':''}Au poste d'observation, il y a douze camions dans la vallée. Moteurs en marche, phares allumés.

Mais à la jumelle tu remarques quelque chose d'étrange : les bennes sont vides. Personne dans les cabines. Comme si on les avait alignés là pour qu'on les voie.

Mert est livide. La main sur son casque, il chuchote :

— Sergent… quelqu'un a parlé sur notre fréquence. Il a dit notre indicatif. *Aigle-3.* Ils savent qui nous sommes.

C'est un appât. Et ils savent que vous êtes là.`,
 ch:['Repli immédiat. Ne touche à rien, pars.','Envoie un bref avertissement au QG : « L\'itinéraire a fuité. »','Photographie les camions comme preuve.']},
p3:{ti:'Lumière',b:(st,fl)=>`${fl.warned?'Ton message atteint le QG. Au moment où le « Reçu » revient, le ciel devient blanc.':fl.photo?'Au moment de la dernière photo, une lumière te frappe le visage. Pas ton flash. Leur fusée éclairante.':'Tu as à peine fait dix pas quand le ciel devient blanc.'}

Trois fusées éclairantes montent en même temps et la nuit devient jour. ${fl.route==='dere'?'Vous êtes dans l\'eau du ruisseau ; tes bottes sont lourdes, impossible de courir.':fl.route==='sirt'?'Vous êtes au sommet de la crête ; pas un seul rocher pour vous abriter.':'Vous êtes au pied des rochers ; votre attente vous a donné quelques mètres de couvert.'}

Une mitrailleuse se met à tirer sur la gauche. Les balles passent au-dessus de vos têtes. Ils ne tirent pas pour toucher, mais pour vous clouer au sol.

*Ils vous veulent vivants.*

Selim se tient l'épaule : une balle l'a éraflé. Mert est à plat ventre, la radio serrée contre lui. Tu as trois secondes.`,
 ch:['Envoie-les aux rochers et retiens l\'ennemi avec ton tir.','Rampez ensemble jusqu\'aux rochers.','Lâche ton arme, lève les mains. Mourir ici n\'a aucun sens.']},
p4:{ti:'La cagoule',b:(st,fl)=>`${fl.surrender?'Dès que tu lèves les mains, le tir cesse. Comme s\'ils n\'attendaient que ça.':fl.covered?'Tu tires jusqu\'à vider ton chargeur. Selim et Mert atteignent les rochers, mais ils sont aussi derrière les rochers. Quelqu\'un te frappe la tempe d\'un coup de crosse.':'Vous atteignez les rochers, mais une équipe cynophile attend derrière. Aucune issue.'}

Plus de vingt soldats. Des chiens. Des lunettes de vision nocturne. Ce n'était pas une patrouille au hasard. C'était un piège préparé depuis des semaines.

On te met un sac rugueux sur la tête. On te jette à l'arrière d'un camion. À côté de toi, la respiration rauque de Selim. ${fl.mertHurt?'Mert a été touché à la jambe et gémit en serrant les dents.':'Mert tremble mais ne dit rien.'}

Le camion démarre. Il ne te reste qu'une chose : le temps. Le trajet sera long.`,
 ch:['Chuchote à Mert : « Quoi qu\'ils demandent, donne juste ton nom. »','Compte les virages du camion et mémorise le trajet.','Trouve la plaie de Selim et appuie dessus pour arrêter le saignement.']},
p5:{ti:'Je vous attendais',b:(st,fl)=>`${fl.mapKnow?'Gauche, gauche, une longue ligne droite, le bruit d\'un pont, droite. Quarante minutes. Tu graves tout dans ta mémoire.\n\n':''}Quand on t'enlève le sac, tu es sous une ampoule nue. En face, un homme à lunettes en uniforme repassé. Sa voix est douce, presque courtoise.

— Je suis le commandant Rehn. Bienvenue.

Il ouvre le dossier devant lui et lit sans baisser les yeux :

— Sergent. Caporal Selim Kara. Soldat Mert Aydın, opérateur radio, première mission. Caporal… votre Elif est entrée à l'école cette année, n'est-ce pas ?

Selim cesse de respirer.

Rehn sourit :

— Ne soyez pas surpris. Je connaissais vos noms deux jours avant votre départ. Quelqu'un vous a vendus, sergent. Et cette personne est en ce moment tout près de vous.

La porte s'ouvre. On te traîne dans un couloir obscur.`,
 ch:['Continuer']},
k1:{ti:'Baraque 4',b:(st,fl)=>`Camp de Karataş. Une baraque aux murs de pierre, une petite fenêtre grillagée près du plafond.

Il y a quelqu'un d'autre : un homme d'une quarantaine d'années, barbu mais vigoureux. Il te tend la main.

— Capitaine Arda Tekin. Pilote. Abattu il y a trois semaines. Bienvenue… même si personne n'est bienvenu ici.

Il sort un morceau de pain de sa poche et le donne à Mert. Il vous explique le fonctionnement du camp : quand les gardes changent, lequel est dur, lequel est vieux et fatigué.

Mais certaines choses ne t'échappent pas. Un homme prisonnier depuis trois semaines a les ongles propres. Ses chaussettes sont neuves. Et il a du pain à la main ; ici personne ne garde son pain, on le mange tout de suite.

${fl.selimOK?'Le saignement de Selim s\'est arrêté, mais il a de la fièvre.':'La plaie de Selim suinte toujours. Son visage est gris cendre.'}`,
 ch:['Fais confiance à Arda. Raconte-lui qui vous êtes et comment vous avez été pris.','Sois poli mais parle peu. Observe Arda.','D\'abord Selim. Déchire ta chemise et panse sa plaie.']},
k2:{ti:'La lampe',b:(st,fl)=>`On vient te chercher à minuit. La même ampoule, la même voix courtoise.

Rehn pose une carte devant toi.

— Vous avez déplacé le dépôt de munitions de votre bataillon. Où est le nouveau ? Juste une marque. En échange, j'emmène le caporal Selim chez un chirurgien ce soir. ${fl.selimOK?'Sa plaie est propre, mais sa fièvre monte. Une infection le tuerait en une semaine.':'Sa plaie s\'est infectée. Sans opération, il perdra la jambe, peut-être la vie.'}

${fl.toldArda?'Puis il ajoute : « Vous avez dit à votre ami que vous connaissiez très bien l\'itinéraire d\'Aigle-3. Donc vous connaissez aussi le dépôt. »\n\nTon sang se glace. Tu ne l\'as dit qu\'à Arda.':'Il attend. Il pose le stylo sur la carte.'}`,
 ch:['Refuse. « Nom, grade, matricule. Rien d\'autre. »','Marque un faux emplacement. Il doit être crédible.','Montre le vrai emplacement. La vie de Selim vaut plus qu\'un dépôt.']},
k3:{ti:'Le vieux gardien',b:(st,fl)=>`${fl.traitor?'Ils emmènent Selim cette nuit-là et le ramènent au matin, la jambe bandée. Il ne lui faut pas longtemps pour deviner contre quoi sa vie a été échangée. Il ne te regarde plus jamais.':fl.fakeIntel?'Deux jours plus tard, le camp est en effervescence. Les troupes de Rehn ont investi la vallée que tu as marquée et l\'ont trouvée vide. L\'après-midi même, Arda est convoqué pour un interrogatoire. Il revient une heure plus tard. Pas une égratignure.':fl.lieCaught?'Il a repéré ton mensonge du premier coup d\'œil. Pendant deux jours, on t\'a gardé dans une cellule noire. À ton retour, Arda te tend un morceau de pain : « Tu aurais dû lui dire. »':'Au matin, on te rejette dans la baraque. Tes côtes te font mal. La fièvre de Selim monte et la nuit il murmure le prénom d\'Elif.'}

Cette nuit-là, le guichet de la porte s'ouvre. Le vieux gardien *Tobas* glisse une gourde d'eau. Il a soixante ans bien sonnés ; ses mains tremblent.

— Mon fils aussi a été fait prisonnier, de votre côté, il y a quatre ans. À son retour, il m'a dit : « Ils m'ont traité comme un être humain. »

Il éteint sa lampe et attend.`,
 ch:['Demande de l\'aide à Tobas : « Une nuit, une porte. On s\'occupe du reste. »','Demande des médicaments pour Selim. Il doit d\'abord survivre.','Remercie-le sans rien demander. Tu ne peux faire confiance à personne.']},
m1:{ti:'Le plan d\'Arda',b:(st,fl)=>`Une semaine plus tard, Arda vous réunit dans un coin de la baraque et baisse la voix.

— Un vieil égout pluvial passe sous la cuisine. Jeudi soir, le camion de ravitaillement arrive. Pendant qu'on fait le plein du groupe électrogène, les lumières s'éteignent quatre minutes. Quatre minutes, messieurs. L'égout débouche sur le ruisseau, hors de la clôture.

Les yeux de Mert brillent. Selim, lui, fixe longuement Arda puis se tourne vers toi :

— Comment un pilote apprend-il tout ça en trois semaines, sergent ?

${fl.fakeIntel?'Tu te souviens de ce jour-là : Arda est revenu de l\'interrogatoire sans une égratignure.':''}${fl.toldArda?'Tu te souviens des mots de Rehn : tu n\'avais parlé de l\'itinéraire d\'Aigle-3 qu\'à Arda.':''}${fl.clue1?'Des ongles propres. Des chaussettes neuves. Du pain mis de côté.':''}`,
 ch:['Le plan est bon. Évasion avec Arda jeudi soir.','Écarte Arda. Vous trois seuls connaissez le jour et l\'heure.','Teste Arda : dis-lui jeudi, mais partez mardi soir.'],
 why:[null,null,'Tu n\'as aucun indice pour soupçonner Arda']},
m2:{ti:'Le fil de fer',b:`À l'entrée de l'égout, une grille rouillée, cadenassée. Pour la crocheter, il faut un fil fin et rigide. Ce genre de fil n'existe qu'à l'atelier, où on vous force à travailler deux heures par jour.

Mert se propose aussitôt :

— Je m'en charge, sergent. Personne ne se méfie de moi.

Selim secoue la tête :

— Ne sacrifie pas le petit.`,
 ch:['Laisse faire Mert. Il est jeune et rapide.','Récupère le fil toi-même. Le risque doit être le tien.','Demande à Tobas. Personne ne fouille le vieux gardien.'],
 why:[null,null,'Tobas ne te fait pas encore assez confiance']},
m3:{ti:'Dernier interrogatoire',b:(st,fl)=>`${fl.mertBeaten?'Ils ont surpris Mert à l\'atelier. Ils n\'ont pas trouvé le fil, mais il n\'a pas pu marcher pendant deux jours. Il faudra crocheter le cadenas avec une cuillère aiguisée, ce sera bien plus long.\n\n':fl.wire?'Le fil est sous la planche de la couchette de Selim. Chaque fois que tu tends la main, tu vérifies qu\'il est toujours là.\n\n':'Tu n\'as pas pu avoir le fil. Il faudra crocheter le cadenas avec une cuillère aiguisée.\n\n'}La veille de l'évasion, Rehn te convoque une dernière fois. Cette fois, ni ampoule ni carte. Juste une chaise et un verre de thé.

— Il y aura bientôt un échange de prisonniers, sergent. C'est moi qui écris la liste. Lisez une courte déclaration devant la caméra, « Vos commandants ont commencé cette guerre », et demain matin vous êtes chez vous.

Il pousse le verre vers toi.

— Ou alors… vous préparez quelque chose ? Dites-le, et personne ne sera puni.`,
 ch:['Nie sans ciller.','Accepte de lire la déclaration. Rentrer chez toi compte plus que tout.','Interroge-le sur Arda : « Et si vous me donniez le nom du pilote qui vous renseigne ? »'],
 why:[null,null,'Tu n\'as pas assez de preuves contre Arda']},
e1:{ti:'Quatre minutes',b:(st,fl)=>`${fl.shook?'Rehn s\'était arrêté un instant ; il avait ôté ses lunettes, les avait essuyées et avait dit : « Quel pilote ? » Ce silence t\'a tout appris.\n\n':''}${fl.test?'Mardi soir. Arda attend jeudi ; Rehn aussi, sans doute.':fl.planArda?'Jeudi soir. Arda est à côté de toi, fébrile. Peut-être trop.':'La nuit. Arda dort, ou fait semblant. Vous trois êtes debout.'}

Dans la cour, le groupe électrogène tousse, puis se tait. Le camp plonge dans le noir complet.

${fl.tobas?'La porte de la baraque cliquette. Tobas a laissé le verrou ouvert.':fl.wire?'Tu glisses le fil dans le cadenas. Un, deux, trois… clic.':'Tu tritures le cadenas avec la cuillère. Les secondes filent. Une minute… une minute et demie…'}`,
 ch:['Courez à la cuisine. L\'égout commence là.']},
e2:{ti:'L\'égout',b:(st,fl)=>`La grille s'ouvre. À l'intérieur, une eau froide et puante jusqu'à la taille. Le plafond est si bas que ton dos frotte la pierre.

${fl.selimSaved||fl.meds?'La jambe de Selim a été soignée, mais il boite encore.':fl.selimWorse?'La jambe de Selim est enflée et il a de la fièvre. Il serre les dents à chaque pas ; seul, il ne peut pas faire des centaines de mètres.':'La jambe de Selim le ralentit.'} ${fl.mertHurt||fl.mertBeaten?'Mert boite aussi.':''}

L'égout fait cent quatre-vingts mètres. Les lumières reviendront dans trois minutes.

Selim s'arrête et se tourne vers toi :

— Sergent. Laissez-moi. Sortez, puis ramenez de l'aide.`,
 ch:['« Personne ne reste. » Prends Selim sur ton dos.','Portez Selim à deux, Mert et toi.','Accepte l\'offre de Selim. Vous reviendrez le chercher… peut-être.']},
e3:{ti:'La sortie',b:(st,fl)=>fl.planArda?`Dès que ta tête sort de l'égout, deux projecteurs s'allument en même temps.

Hors de la clôture, juste à la sortie, dix soldats attendent. Dans le haut-parleur, la voix courtoise de Rehn :

— Félicitations, sergent. Pile à l'heure.

Arda recule d'un pas. Il ne lève même pas les mains. Un soldat lui tend une cigarette.

— Je suis désolé, dit Arda. Vraiment. Mais je veux rentrer chez moi.

Tout tient en une seconde.`:fl.test?`Vous sortez de l'égout dans le ruisseau. Personne alentour.

Au loin, à l'autre bout du camp, quelque chose attire ton regard : au pied de la porte nord, là où l'embuscade de jeudi devait avoir lieu, des projecteurs attendent sur un camion. Le piège était prêt. Mais pour la mauvaise nuit.

Arda était bien l'indicateur. Et c'est son mensonge qui vous protège maintenant.

Pour la première fois, un sourire apparaît sur le visage de Mert.`:`Vous sortez de l'égout dans le ruisseau. Au même instant, les sirènes du camp se mettent à hurler.

Arda a dû remarquer les couchettes vides. Ou prévenir Rehn. Les aboiements se répandent dans la nuit.

Mais la sortie est libre. Vous avez dix minutes d'avance.`,
 ch:['Jette-toi sur Arda et prends-le en otage.','Replonge dans le noir de l\'égout et fuis par une autre branche.','Courez vers la forêt. Sans vous arrêter.']},
e4:{ti:'La forêt',b:(st,fl)=>`${fl.hostage?'Tu serres le cou d\'Arda avec ton bras. Les soldats ne peuvent pas tirer ; Rehn ne veut pas perdre son homme. En te servant de lui comme bouclier, tu recules jusqu\'à la forêt. Entre les arbres, tu le pousses à terre. Il sanglote.\n\n':''}La forêt est d'un noir d'encre. ${fl.test?'Derrière vous, aucun bruit ; votre absence ne sera pas remarquée avant le matin.':'Derrière vous, les chiens se rapprochent.'}

${fl.mapKnow?'Tu te souviens du trajet en camion : le bruit du pont, puis la longue ligne droite. La rivière Eau Noire est au sud, à six kilomètres au plus.':'Tu ne sais pas où est la rivière. Il n\'y a que les étoiles.'}`,
 ch:['Prends le raccourci par la vieille route du village.','Contourne par le cœur de la forêt. Lent mais sûr.','Entrez dans le ruisseau et marchez dans l\'eau. Que les chiens perdent la piste.']},
f1:{ti:'Eau Noire',b:(st,fl)=>`Vous atteignez la rivière à l'aube. L'Eau Noire est gonflée par la fonte des neiges, rapide et glacée. L'autre rive est à cent mètres. C'est votre pays.

Cent mètres à droite, un pont. À son entrée, une guérite et deux soldats.

${fl.patrol?'Derrière, entre les arbres, les lampes d\'une patrouille clignotent. Ils vous ont vus.':'Pour l\'instant, personne derrière vous.'} ${fl.leftSelim?'Mert n\'a pas dit un mot depuis que vous avez laissé Selim dans l\'égout.':'Selim est adossé à un arbre, la jambe tremblante. Il ne peut pas nager dans ce courant.'}

Mert sort quelque chose de sa poche : une fusée de signalisation rouge volée au camp.`,
 ch:['Attachez vos ceintures ensemble et traversez à la nage.','Prenez d\'assaut la guérite du pont.','Lance la fusée vers l\'autre rive. Que les nôtres la voient.']},
f2:{ti:'Les derniers mètres',b:(st,fl)=>`${fl.swam?'Le courant vous emporte vers l\'aval. La ceinture de Selim glisse de tes mains, tu la rattrapes une fois encore. Et enfin tes genoux touchent la boue.':fl.bridge?'Vite et en silence. Les deux sentinelles lâchent leurs armes. Vous traversez le pont en courant, vos bottes résonnent sur les planches.':fl.flare?'La lumière rouge éclate dans le ciel. Une minute plus tard, une mitrailleuse sur l\'autre rive fait taire la guérite et un canot est mis à l\'eau.':fl.flareFail?'La fusée tombe dans l\'eau et s\'éteint. Les soldats de la guérite tournent la tête. Il ne reste qu\'à courir.':'Le courant est plus fort que tu ne le pensais.'}

${fl.lost?'Quelque chose tourne mal. Une main agrippe ton pied, puis lâche.':'Quelqu\'un crie depuis l\'autre rive : « Qui va là ? »\n\nTu essaies de répondre mais aucun son ne sort. Finalement, c\'est Mert qui crie :\n\n— Aigle-3 ! Aigle-3 est rentré !'}`,
 ch:['Continuer']},
end_eve:{b:(st,fl)=>`Vous êtes vivants tous les trois.

Une semaine plus tard, Selim se réveille à l'hôpital militaire après l'opération qui sauve sa jambe. Elif arrive avec un bouquet de fleurs des champs et grimpe sur le lit de son père. Selim te regarde et hoche simplement la tête. Ça suffit.

Mert consigne chaque détail dans son rapport : la fréquence, l'indicatif, les camions vides. ${fl.photo?'Tes photos font l\'effet d\'une bombe au quartier général.':''} Deux semaines plus tard, un officier des transmissions du QG est arrêté. C'est lui qui avait vendu Aigle-3.

${fl.hostage?'Arda Tekin est rendu lors d\'un échange de prisonniers et arrêté. À son procès, il raconte que Rehn lui avait promis « un retour chez lui ».':fl.test?'C\'est toi qui écris dans ton rapport qu\'Arda Tekin était l\'indicateur. Une note est ajoutée à côté de son nom sur la liste du camp.':'Tu n\'entends plus jamais parler d\'Arda Tekin.'}

Pendant qu'on t'épingle la médaille, une seule chose occupe ton esprit : l'eau glacée de l'Eau Noire, et cette voix venue de l'autre rive.

*Personne n'a été laissé derrière.*`},
end_bedel:{b:(st,fl)=>`Tu sors sur l'autre rive. ${fl.leftSelim?'Mais Selim n\'est pas avec toi.':'Mais il manque quelqu\'un.'}

${fl.leftSelim?'Un mois plus tard, le nom de Selim apparaît sur une liste d\'échange de prisonniers. Il a été repris dans l\'égout. Il a perdu sa jambe. Lors de l\'échange, son regard croise le tien et il ne dit rien.':'Le courant vous a pris Selim. Son corps a été retrouvé trois jours plus tard, au barrage d\'un moulin en aval. Dans sa poche, trempé et en lambeaux, un dessin d\'Elif.'}

Mert ne te dit jamais rien. Mais il demande à partir en mission avec une autre équipe.

Les rapports révèlent qui a vendu Aigle-3. Justice est faite. Mais chaque nuit, tu fais le même rêve : une main perdue, un égout, une eau noire.

*Tu as survécu. Tu en paies le prix chaque jour.*`},
end_kirli:{b:(st,fl)=>`Tu rentres. Mais on ne t'accueille pas en héros.

Deux jours avant votre évasion, l'artillerie de Vaskar a frappé le nouveau dépôt de munitions du bataillon. L'endroit que tu avais marqué pour Rehn. Quatre soldats sont morts.

Rehn n'a pas caché d'où venait l'information ; lors des négociations d'échange, il a posé ta déclaration signée sur la table.

En cour martiale, Selim vient à la barre. Il sait ce qu'a coûté l'opération qui a sauvé sa jambe. Il parle sans te regarder :

— Le sergent l'a fait pour me sauver la vie. Mais je ne l'aurais jamais voulu.

*Selim a vécu. Quatre familles sont en deuil. Tu es la cause des deux.*`},
end_anlasma:{b:(st,fl)=>`Le voyant rouge de la caméra s'allume. Tu lis les phrases du papier posé devant toi. Ta voix ne tremble pas ; c'est ce qui t'effraie le plus.

Le lendemain matin a lieu un échange de prisonniers. Seul ton nom figure sur la liste.

Selim et Mert restent au camp. Ta vidéo passe toutes les heures pendant une semaine à la télévision d'État de Vaskar.

Personne ne t'attend chez toi. Juste une enveloppe : ta radiation de l'armée.

Six mois plus tard arrive une lettre de Mert, rentré lors d'un échange. Une seule phrase :

*« Selim est mort dans l'égout. Il a tenté de s'évader. Il m'a demandé de te dire : prends soin d'Elif. »*`},
end_karanlik:{b:(st,fl)=>`${st.saglik<=0?'Ton corps n\'en peut plus. Tes genoux cèdent et le sol se rapproche de ton visage.':'La branche obscure de l\'égout se termine sur un mur. Derrière toi, les lampes se rapprochent.'}

Quand tu rouvres les yeux, tu es de nouveau à Karataş. Cette fois pas dans la baraque, mais dans une cellule d'isolement sans fenêtre.

Rehn se tient sur le seuil.

— Vous n'essaierez plus, sergent. Nous le savons tous les deux.

Les semaines deviennent des mois. Tu ne revois jamais Selim ni Mert.

Un jour, une gourde d'eau passe par le guichet. Tobas.

— Quand la guerre sera finie, dit-il. Tiens bon. Les guerres finissent toujours.

*Ce n'est pas la fin de l'histoire. Mais pour toi, une autre histoire commence.*`}
}};
})();
